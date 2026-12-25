/* Finanzplaner: calculations for goals, reserves, loans, savings plans, taxes, inflation, scenarios, feasibility,
   plan vs. actual and reminders. Pure functions (no DOM, no storage). Tested in tests/tfp2.js.
   All shown amounts are rounded to cents; results are estimates based on assumptions, not promises. */
(function(root){
'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./fp-core.js'):root.FPCORE;
const R=typeof module!=='undefined'&&module.exports?require('./fp-rules.js'):root.FPRULES;
const r2=C.r2;
const iso=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?s:'';
const dayNum=s=>Math.floor(Date.parse(s+'T00:00:00Z')/864e5);
const tageBis=(heute,tag)=>dayNum(tag)-dayNum(heute);
/* Whole months from a to b (b later than a), counted by calendar month; the rest of a month counts as one more. */
function monateBis(a,b){const y=+b.slice(0,4)-+a.slice(0,4),m=+b.slice(5,7)-+a.slice(5,7),d=+b.slice(8,10)-+a.slice(8,10);return y*12+m+(d>0?1:0)}

/* ---------- Goals ---------- */
function normZiel(z){z=z||{};return Object.assign({},z,{id:z.id||C.uid('z'),name:String(z.name||'').trim(),ziel:Math.max(0,+z.ziel||0),gespart:Math.max(0,+z.gespart||0),termin:iso(z.termin),imPlan:!!z.imPlan,notiz:String(z.notiz||'')})}
/* Needed monthly rate to reach a goal by its date. No date: no rate. */
function zielStatus(z,heute){
  const rest=r2(Math.max(0,z.ziel-z.gespart)),pct=z.ziel>0?Math.min(100,Math.round(z.gespart/z.ziel*100)):0;
  if(z.ziel>0&&rest===0)return{rest:0,pct:100,rate:0,monate:0,status:'erreicht'};
  if(!z.termin)return{rest,pct,rate:0,monate:0,status:'ohneTermin'};
  if(z.termin<=heute)return{rest,pct,rate:rest,monate:0,status:'ueberfaellig'};
  const m=Math.max(1,monateBis(heute,z.termin));
  return{rest,pct,rate:r2(Math.ceil(rest/m*100)/100),monate:m,status:'ok'};
}

/* ---------- Reserves ---------- */
function normRuecklage(x){x=x||{};return Object.assign({},x,{id:x.id||C.uid('r'),name:String(x.name||'').trim(),betrag:Math.max(0,+x.betrag||0),soll:Math.max(0,+x.soll||0),monat:Math.max(0,+x.monat||0),imPlan:!!x.imPlan})}
function notgroschen(ausgabenMonat,monate){const m=monate||R.RULES.annahmen.notgroschenMonate;return r2(ausgabenMonat*m)}

/* ---------- Loans (annuity) ---------- */
function normKredit(k){k=k||{};return Object.assign({},k,{id:k.id||C.uid('k'),name:String(k.name||'').trim(),betrag:Math.max(0,+k.betrag||0),zins:Math.max(0,+k.zins||0),monate:Math.max(0,Math.round(+k.monate||0)),rate:Math.max(0,+k.rate||0),start:iso(k.start),imPlan:!!k.imPlan})}
/* Rate for an amount P, nominal interest p.a. (in percent) and n months. */
function kreditRate(P,zins,n){if(!(P>0)||!(n>0))return 0;const i=(+zins||0)/100/12;if(i===0)return r2(P/n);return r2(P*i/(1-Math.pow(1+i,-n)))}
/* Schedule: either by months (rate computed) or by rate (months computed). Optional extra payment per month. Returns totals and a yearly summary. */
function kreditPlan(P,zins,opt){
  opt=opt||{};const i=(+zins||0)/100/12,extra=Math.max(0,+opt.sonder||0);
  let rate=opt.rate>0?+opt.rate:kreditRate(P,zins,opt.monate);
  const out={rate:r2(rate),monate:0,zinsen:0,gesamt:0,jahre:[],ok:true,restNach:{}};
  if(!(P>0)||!(rate>0)){out.ok=false;return out}
  if(i>0&&rate+extra<=P*i+0.005){out.ok=false;return out} /* the rate does not even cover the interest */
  let rest=P,m=0,jz=0,jt=0,jy=1;
  while(rest>0.005&&m<1200){
    m++;const z=rest*i;let t=rate+extra-z;if(t>rest||(opt.monate&&!(opt.rate>0)&&m>=opt.monate)){t=rest}
    rest-=t;out.zinsen+=z;jz+=z;jt+=t;
    if(m%12===0||rest<=0.005){out.jahre.push({jahr:jy,zinsen:r2(jz),tilgung:r2(jt),rest:r2(Math.max(0,rest))});jz=0;jt=0;jy++}
    if(m===12||m===60||m===120)out.restNach[m]=r2(Math.max(0,rest));
  }
  out.monate=m;out.zinsen=r2(out.zinsen);out.gesamt=r2(P+out.zinsen);if(rest>0.005)out.ok=false;return out;
}
/* Remaining debt after a number of months of a loan that started on "start". */
function kreditRestHeute(k,heute){
  if(!k.start||!(k.betrag>0))return{rest:k.betrag,gezahlt:0,monate:0};
  const rate=k.rate>0?k.rate:kreditRate(k.betrag,k.zins,k.monate),i=k.zins/100/12;
  const dm=(+heute.slice(0,4)-+k.start.slice(0,4))*12+(+heute.slice(5,7)-+k.start.slice(5,7))-(heute.slice(8,10)>=k.start.slice(8,10)?0:1),gem=Math.max(0,Math.min(k.monate||1200,dm));
  let rest=k.betrag;for(let m=0;m<gem&&rest>0.005;m++){const t=Math.min(rest,rate-rest*i);rest-=t}
  return{rest:r2(Math.max(0,rest)),gezahlt:gem,monate:gem};
}

/* ---------- Taxes ---------- */
/* Effective tax factor on capital gains: church tax k (0, 0.08, 0.09) is part of the formula (25 % / (1 + 0.25 k)). */
function kestFaktor(kirche,rules){const r=(rules||R.RULES).kest,k=+kirche||0;const est=r.satz/(1+r.satz*k);return est*(1+r.soli+k)}
/* Tax on gains of one year or a payout: exemption share of the fund type, allowance already used, church tax. */
function kapitalSteuer(gewinn,opt,rules){
  rules=rules||R.RULES;opt=opt||{};
  const tf=rules.teilfrei[opt.fonds||'aktien']!=null?rules.teilfrei[opt.fonds||'aktien']:0;
  const pb=(opt.veranlagung==='zusammen'?rules.pausch.zusammen:rules.pausch.einzel)-(+opt.pauschGenutzt||0);
  const steuerpfl=Math.max(0,gewinn*(1-tf));
  const nachPb=Math.max(0,steuerpfl-Math.max(0,pb));
  const f=kestFaktor(opt.kirche,rules),st=nachPb*f;
  return{gewinn:r2(gewinn),steuerpflichtig:r2(steuerpfl),pauschGenutzt:r2(Math.min(steuerpfl,Math.max(0,pb))),zuVersteuern:r2(nachPb),steuer:r2(st),satz:f};
}
/* Purchasing power of an amount after n years at an inflation rate in percent, and the amount needed later to match today. */
function kaufkraft(betrag,infl,jahre){const f=Math.pow(1+(+infl||0)/100,+jahre||0);return{real:r2(betrag/f),noetig:r2(betrag*f),faktor:f}}

/* ---------- Savings plan (investing) ---------- */
/* Monthly compounding with the net return (return minus yearly cost). Payments at the end of each month.
   The tax is only an estimate at the end (all gains in one go, partial exemption, allowance, church tax). */
function sparplan(o,rules){
  o=o||{};rules=rules||R.RULES;
  const jahre=Math.max(0,+o.jahre||0),n=Math.round(jahre*12),start=Math.max(0,+o.start||0),rate=Math.max(0,+o.rate||0),dyn=(+o.dynamik||0)/100;
  const net=(+o.rendite||0)/100-(+o.ter||0)/100,im=Math.pow(1+net,1/12)-1;
  let wert=start,ein=start,verlauf=[];
  for(let m=1;m<=n;m++){
    const r=rate*Math.pow(1+dyn,Math.floor((m-1)/12));
    wert=wert*(1+im)+r;ein+=r;
    if(m%12===0)verlauf.push({jahr:m/12,wert:r2(wert),eingezahlt:r2(ein)});
  }
  const gewinn=wert-ein,st=kapitalSteuer(gewinn,{fonds:o.fonds,veranlagung:o.veranlagung,kirche:o.kirche},rules);
  const netto=wert-st.steuer,ka=kaufkraft(netto,o.infl,jahre);
  return{brutto:r2(wert),eingezahlt:r2(ein),gewinn:r2(gewinn),steuer:st.steuer,netto:r2(netto),real:ka.real,verlauf,satz:st.satz,monate:n};
}

/* ---------- Scenarios and feasibility ---------- */
function normSzenario(s){s=s||{};return Object.assign({},s,{id:s.id||C.uid('s'),name:String(s.name||'').trim(),
  aend:(Array.isArray(s.aend)?s.aend:[]).filter(a=>a&&a.pid).map(a=>({pid:String(a.pid),pct:+a.pct||0,weg:!!a.weg})),
  neu:(Array.isArray(s.neu)?s.neu:[]).map(p=>C.normPos(p)).filter(Boolean)})}
/* Plan positions with the changes of a scenario applied (percent change of a position, position dropped, extra positions). */
function szenarioItems(items,sz){
  const ch=new Map((sz.aend||[]).map(a=>[a.pid,a]));
  const out=[];(items||[]).forEach(p=>{const a=ch.get(p.id);if(a&&a.weg)return;
    if(a&&a.pct&&!(p.refs&&p.refs.length))out.push(Object.assign({},p,{betrag:r2(p.betrag*(1+a.pct/100))}));
    else if(a&&a.pct&&p.refs&&p.refs.length)out.push(Object.assign({},p,{faktor:1+a.pct/100}));
    else out.push(p)});
  return out.concat(sz.neu||[]);
}
/* Summary of a scenario. Assigned positions follow the rules; a percent change scales their monthly value. */
function szenarioUebersicht(items,sz,regeln,tag){
  const its=szenarioItems(items,sz);let ein=0,aus=0;
  its.forEach(p=>{if(!C.aktiv(p,tag))return;const w=C.positionWert(p,regeln).monat*(p.faktor||1);if(p.art==='ein')ein+=w;else aus+=w});
  return{ein:r2(ein),aus:r2(aus),saldo:r2(ein-aus)};
}
/* Feasibility: monthly surplus of the plan minus the rates of goals, reserves and loans that are not yet part of the plan. */
function machbarkeit(saldo,extra,heute){
  const ziele=(extra.ziele||[]).map(z=>({z,s:zielStatus(z,heute)})).filter(x=>x.s.status==='ok'||x.s.status==='ueberfaellig');
  const posten=[];
  ziele.forEach(({z,s})=>{if(!z.imPlan&&s.rate>0)posten.push({typ:'ziel',id:z.id,name:z.name,monat:s.rate})});
  (extra.ruecklagen||[]).forEach(x=>{if(!x.imPlan&&x.monat>0&&(x.soll===0||x.betrag<x.soll))posten.push({typ:'ruecklage',id:x.id,name:x.name,monat:x.monat})});
  (extra.kredite||[]).forEach(k=>{if(k.imPlan)return;const rate=k.rate>0?k.rate:kreditRate(k.betrag,k.zins,k.monate);const rest=kreditRestHeute(k,heute);if(rate>0&&(rest.rest>0.005||!k.start))posten.push({typ:'kredit',id:k.id,name:k.name,monat:rate})});
  const summe=r2(posten.reduce((a,p)=>a+p.monat,0)),frei=r2(saldo-summe);
  return{saldo:r2(saldo),posten,summe,frei,ok:frei>=0,knapp:frei>=0&&frei<Math.max(50,summe*0.1)};
}

/* ---------- Plan vs. actual ---------- */
/* entries: bookings of one month of the household book ({k:category,b:amount}); typOf(category) gives 'ein', 'aus', 'rue', 'int'.
   Per category of the plan: planned monthly value and what was booked in the month. Only positions with a category are compared. */
function sollIst(items,regeln,entries,tag,typOf){
  const rows=new Map();
  (items||[]).forEach(p=>{if(!p.kategorie||!C.aktiv(p,tag))return;const w=C.positionWert(p,regeln).monat;if(!w)return;
    const k=p.art+'|'+p.kategorie,o=rows.get(k)||{kat:p.kategorie,art:p.art,soll:0,ist:0};o.soll=r2(o.soll+w);rows.set(k,o)});
  (entries||[]).forEach(e=>{if(!e||!e.k)return;const t=typOf?typOf(e.k):null;const art=t==='ein'?'ein':t==='aus'?'aus':null;if(!art)return;
    const o=rows.get(art+'|'+e.k);if(o)o.ist=r2(o.ist+(+e.b||0))});
  const list=[...rows.values()].map(o=>Object.assign(o,{diff:r2(o.ist-o.soll),pct:o.soll>0?Math.round(o.ist/o.soll*100):0}));
  list.sort((a,b)=>Math.abs(b.diff)-Math.abs(a.diff));
  return{rows:list,soll:r2(list.filter(x=>x.art==='aus').reduce((a,x)=>a+x.soll,0)),ist:r2(list.filter(x=>x.art==='aus').reduce((a,x)=>a+x.ist,0))};
}

/* ---------- Reminders ---------- */
/* Reminders that depend on the day (and the data); the key is stable per day-event so "seen" can be remembered. */
function erinnerungen(state,heute){
  const out=[],add=(key,typ,text,tage)=>out.push({key,typ,text,tage});
  const ex=state.extra||{};
  (ex.ziele||[]).forEach(z=>{const s=zielStatus(z,heute);
    if(s.status==='ueberfaellig')add('z:'+z.id+':due','ziel','Ziel „'+z.name+'“ ist überfällig, es fehlen '+s.rest.toFixed(2).replace('.',',')+' €',tageBis(heute,z.termin));
    else if(s.status==='ok'){const t=tageBis(heute,z.termin);if(t<=30)add('z:'+z.id+':30','ziel','Ziel „'+z.name+'“ in '+t+' Tag'+(t===1?'':'en')+', es fehlen '+s.rest.toFixed(2).replace('.',',')+' €',t)}});
  (ex.ruecklagen||[]).forEach(x=>{if(x.soll>0&&x.betrag<x.soll*0.5)add('r:'+x.id+':half','ruecklage','Rücklage „'+x.name+'“ ist unter der Hälfte des Solls',null)});
  (ex.kredite||[]).forEach(k=>{if(!k.start)return;const d=+k.start.slice(8,10),t=+heute.slice(8,10);const diff=(d-t+31)%31;const rest=kreditRestHeute(k,heute);
    if(rest.rest>0.005&&diff<=3&&diff>=0)add('k:'+k.id+':'+heute.slice(0,7),'kredit','Rate für „'+k.name+'“ ist '+(diff===0?'heute':'in '+diff+' Tag'+(diff===1?'':'en'))+' fällig',diff)});
  (state.items||[]).forEach(p=>{if(p.ende&&p.ende>=heute){const t=tageBis(heute,p.ende);if(t<=30)add('p:'+p.id+':end','plan','Planposition „'+p.name+'“ endet in '+t+' Tag'+(t===1?'':'en'),t)}});
  if(state.warn>0)add('w:'+state.warn,'plan',state.warn+' zugeordnete Buchung'+(state.warn>1?'en':'')+' im Plan prüfen',null);
  const pr=R.pruefen(heute);if(pr.alt||pr.neuesJahr)add('regeln:'+heute.slice(0,4),'regeln','Steuerregeln sind vom '+pr.stand.split('-').reverse().join('.')+'. Auf App-Update prüfen',null);
  return out;
}

/* For system notifications: reminders of the next days, each key only on the first day it appears. */
function addTage(d,n){return new Date((dayNum(d)+n)*864e5).toISOString().slice(0,10)}
function erinnerungsPlan(state,heute,tage){
  const seen=new Set(),out=[];
  for(let n=0;n<=(tage==null?14:tage);n++){const d=addTage(heute,n);erinnerungen(state,d).forEach(e=>{if(!seen.has(e.key)){seen.add(e.key);out.push(Object.assign({},e,{tag:d}))}})}
  return out;
}
/* ---------- Inflation (fetched at most once per month) ---------- */
/* Source: ECB data portal, series ICP/M.DE.N.000000.4.ANR (HICP Germany, annual rate of change in %). SDMX-JSON answer. */
const INFL_URL='https://data-api.ecb.europa.eu/service/data/ICP/M.DE.N.000000.4.ANR?lastNObservations=1&format=jsondata';
/* Reads the latest value and its month out of the answer. Returns null for anything unexpected (never throws). */
function parseInflation(j){
  try{
    const ds=j.dataSets[0],ser=ds.series[Object.keys(ds.series)[0]],obs=ser.observations,k=Object.keys(obs).map(Number).sort((a,b)=>b-a)[0];
    const v=obs[String(k)][0],per=j.structure.dimensions.observation[0].values[k].id;
    if(typeof v!=='number'||!isFinite(v)||v<-10||v>50||!/^\d{4}-\d\d$/.test(per))return null;
    return{v:Math.round(v*10)/10,per};
  }catch(e){return null}
}
/* True when the stored value was not fetched in the current month. */
function inflFaellig(stored,heute){return !(stored&&stored.m===String(heute).slice(0,7)&&typeof stored.v==='number')}
const API={addTage,erinnerungsPlan,INFL_URL,parseInflation,inflFaellig,iso,tageBis,monateBis,normZiel,zielStatus,normRuecklage,notgroschen,normKredit,kreditRate,kreditPlan,kreditRestHeute,kestFaktor,kapitalSteuer,kaufkraft,sparplan,normSzenario,szenarioItems,szenarioUebersicht,machbarkeit,sollIst,erinnerungen};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.FPCALC=API;
})(typeof window!=='undefined'?window:globalThis);
