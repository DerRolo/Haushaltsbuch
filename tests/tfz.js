// Finanzplaner screen test: boots www/finanz.html in jsdom with fake local data (no network) and clicks through the main flows.
// Needs the npm package jsdom (npm i jsdom). Without it the test is skipped.
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function page(store,lang){
  let html=fs.readFileSync(path.join(W,'finanz.html'),'utf8');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
  const dom=new JSDOM(html,{url:'https://example.test/finanz.html',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
    Object.keys(store).forEach(k=>w.localStorage.setItem(k,store[k]));if(lang)w.localStorage.setItem('app-lang',lang);
    w.fetch=async()=>{throw new TypeError('offline')};w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;}});
  return dom;
}
const doc=(d)=>JSON.stringify({d,s:null,x:0,v:1});
const rule=(id,n,typ,b,iv,extra)=>Object.assign({id,n,typ,b,iv,k:'Fixkosten'},extra||{});
const baseStore=(rules,plan)=>{const s={'hb-gh':JSON.stringify({owner:'o',repo:'r',token:'t'}),'hbd:config/main':doc({regeln:rules,konten:[]}),'hbd:monate/2026-12':doc({e:[{i:'e1',d:'2026-12-01',v:'Giro',n:'Rewe',b:10,k:'Essen'}]})};
  const idx=['config/main','monate/2026-12'];if(plan){s['hbd:finanz/plan']=doc(plan);idx.push('finanz/plan')}s.hbidx=JSON.stringify(idx);return s};
const click=(w,sel)=>{const e=w.document.querySelector(sel);if(!e)throw new Error('missing '+sel);e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))};
const setv=(w,sel,v)=>{const e=w.document.querySelector(sel);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}))};
const submit=(w,sel)=>w.document.querySelector(sel).dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
const txt=w=>w.document.querySelector('#main').textContent.replace(/\s+/g,' ');
const stored=(w,k)=>{const r=w.localStorage.getItem('hbd:'+k);return r?JSON.parse(r).d:null};
(async()=>{
  const rules=[rule('r1','Kfz-Versicherung','out',600,12),rule('r2','Haftpflicht','out',60,12),rule('r3','Gehalt','in',2500,1),rule('r4','Netflix','out',13,1,{a:false})];
  // 1 boot, empty plan
  let d=page(baseStore(rules));await wait(80);let w=d.window;
  ok(/Übrig pro Monat/.test(w.document.querySelector('#hsum').textContent),'header shows the monthly balance');
  ok(/Bereiche/.test(txt(w))&&/noch keine Positionen/.test(txt(w)),'overview with areas');
  ok(w.document.querySelectorAll('#tabs button').length===5,'five tabs');
  click(w,'[data-act="go"][data-v="mehr"]');ok(/Rücklagen/.test(txt(w))&&/Szenarien/.test(txt(w)),'"Mehr" lists the other areas');
  click(w,'[data-act="go"][data-v="ziele"]');ok(/Ziel hinzufügen/.test(txt(w))&&/Machbarkeit/.test(txt(w)),'goals area is built (feasibility card, add button)');
  // 2 manual position
  click(w,'[data-act="go"][data-v="plan"]');click(w,'[data-act="pNew"][data-v="aus"]');
  ok(w.document.querySelector('#modal').classList.contains('open')&&w.document.querySelector('#p-n'),'edit window opens');
  setv(w,'#p-n','Spotify');setv(w,'#p-b','12,99');submit(w,'[data-form="posSave"]');await wait(30);
  let plan=stored(w,'finanz/plan');ok(plan&&plan.items.length===1&&plan.items[0].betrag===12.99&&plan.items[0].herkunft==='manuell','manual position saved as finanz/plan');
  ok(/12,99 €/.test(txt(w)),'position shown with its monthly value');
  // weekly + one-off conversion
  click(w,'[data-act="pNew"][data-v="aus"]');setv(w,'#p-n','Zeitung');setv(w,'#p-b','13');setv(w,'#p-iv','woechentlich');submit(w,'[data-form="posSave"]');await wait(30);
  ok(/56,33 €/.test(txt(w)),'weekly 13 EUR shown as 56,33 per month');
  click(w,'[data-act="pNew"][data-v="aus"]');setv(w,'#p-n','Urlaub');setv(w,'#p-b','1.200');setv(w,'#p-iv','einmalig');submit(w,'[data-form="posSave"]');await wait(30);
  ok(/1\.200,00 € einmalig/.test(txt(w))&&/Einmalig geplant: Einnahmen 0,00 €, Ausgaben 1\.200,00 €/.test(txt(w)),'one-off shown separately');
  // validation
  click(w,'[data-act="pNew"][data-v="aus"]');submit(w,'[data-form="posSave"]');ok(/Namen/.test(w.document.querySelector('#toast').textContent),'name required');
  setv(w,'#p-n','X');submit(w,'[data-form="posSave"]');ok(/Betrag/.test(w.document.querySelector('#toast').textContent),'amount required');
  click(w,'[data-act="close"]');
  // 3 assignment of household rules
  click(w,'[data-act="pNew"][data-v="aus"]');setv(w,'#p-n','Versicherungen');click(w,'[data-act="pPick"]');
  let rows=[...w.document.querySelectorAll('#pk-list input[type=checkbox]')];
  ok(rows.length===3&&!rows.some(r=>r.dataset.rid==='r3'),'picker lists only expense rules (not income)');
  setv(w,'#pk-q','haft');ok(w.document.querySelectorAll('#pk-list input').length===1,'search filters');
  setv(w,'#pk-q','');rows=[...w.document.querySelectorAll('#pk-list input[type=checkbox]')];
  for(const r of rows.filter(r=>r.dataset.rid==='r1'||r.dataset.rid==='r2')){r.checked=true;r.dispatchEvent(new w.Event('change',{bubbles:true}))}
  ok(/Zuordnen \(2\)/.test(w.document.querySelector('#pk-ok').textContent),'selection counter');
  click(w,'#pk-ok');ok(/Summe: 55,00 € pro Monat/.test(w.document.querySelector('#sheet').textContent),'assigned rules summed (600/12 + 60/12)');
  ok(!w.document.querySelector('#p-b'),'manual amount fields hidden when rules are assigned');
  submit(w,'[data-form="posSave"]');await wait(30);plan=stored(w,'finanz/plan');
  const vp=plan.items.find(p=>p.name==='Versicherungen');ok(vp&&vp.refs.length===2&&vp.herkunft==='regeln'&&vp.refs[0].rid==='r1','assignment saved by rule id (no copies)');
  // 4 a rule can only be assigned once
  click(w,'[data-act="pNew"][data-v="aus"]');click(w,'[data-act="pPick"]');
  ok(/schon zugeordnet in „Versicherungen“/.test(w.document.querySelector('#pk-list').textContent)&&[...w.document.querySelectorAll('#pk-list input:disabled')].length===2,'already assigned rules are marked and disabled');
  click(w,'[data-act="pPickNo"]');click(w,'[data-act="close"]');
  // 5 nothing of the household book was touched
  const cfgRaw=JSON.parse(w.localStorage.getItem('hbd:config/main'));ok(cfgRaw.x===0&&cfgRaw.v===1,'config/main untouched (no pending write)');
  ok(JSON.parse(w.localStorage.getItem('hbd:monate/2026-12')).x===0,'monate untouched');
  ok(JSON.parse(w.localStorage.getItem('hbidx')).filter(p=>!/^(config|monate|finanz)\//.test(p)).length===0,'no other documents created');
  const saved={};for(let i=0;i<w.localStorage.length;i++){const k=w.localStorage.key(i);saved[k]=w.localStorage.getItem(k)}
  // 6 rule changes in the household book are followed and flagged
  const rules2=rules.map(r=>r.id==='r1'?Object.assign({},r,{b:720}):r).filter(r=>r.id!=='r2');
  const st2=Object.assign({},saved,{'hbd:config/main':doc({regeln:rules2,konten:[]})});
  d=page(st2);await wait(80);w=d.window;click(w,'[data-act="go"][data-v="plan"]');
  ok(/prüfen/.test(txt(w))&&/weichen ab oder fehlen/.test(txt(w)),'changed / deleted rules are flagged');
  ok(/65,00 €/.test(txt(w)),'position follows the live rule (720/12 + remembered 60/12)');
  click(w,'[data-act="pEdit"][data-id="'+vp.id+'"]');
  ok(/im Haushaltsbuch gelöscht/.test(w.document.querySelector('#sheet').textContent)&&/geändert/.test(w.document.querySelector('#sheet').textContent),'window shows both flags');
  click(w,'[data-act="rAcc"][data-rid="r1"]');click(w,'[data-act="rDel"][data-rid="r2"]');
  submit(w,'[data-form="posSave"]');await wait(30);const p2=stored(w,'finanz/plan').items.find(p=>p.id===vp.id);
  ok(p2.refs.length===1&&p2.refs[0].b===720,'accepting a change remembers the new state, removing drops the assignment');
  ok(!/weichen ab oder fehlen/.test(txt(w)),'warning gone');
  // 7 delete with confirmation
  click(w,'[data-act="pEdit"][data-id="'+vp.id+'"]');click(w,'[data-act="pDel"]');ok(w.document.querySelector('#sheet').textContent.includes('Wirklich löschen?'),'delete asks again');
  click(w,'[data-act="pDel"]');await wait(30);ok(!stored(w,'finanz/plan').items.some(p=>p.id===vp.id),'position deleted');
  // 8 module menu
  click(w,'[data-act="modMenu"]');ok(/Haushaltsbuch/.test(w.document.querySelector('#sheet').textContent)&&/Krypto/.test(w.document.querySelector('#sheet').textContent)&&w.document.querySelectorAll('#sheet a[href]').length===3,'module menu lists three modules');
  ok(w.localStorage.getItem('last-app')==='finanz','last app remembered');
  // 9 not connected
  d=page({});await wait(40);ok(/Zuerst verbinden/.test(d.window.document.querySelector('#main').textContent),'without connection a clear hint appears');
  console.log(fails?('FEHLER: '+fails):'ALLE TESTS OK');process.exit(fails?1:0);
})().catch(e=>{console.log('ERROR',e&&e.stack||e);process.exit(1)});
