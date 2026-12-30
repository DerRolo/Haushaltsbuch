// Finanzplan: Ziele, Rücklagen, Kredite, Sparplan, Szenarien, Steuern, Soll-Ist, Glocke per Klick (jsdom, ohne Netz)
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const now=new Date(),pad=n=>String(n).padStart(2,'0'),MON=now.getFullYear()+'-'+pad(now.getMonth()+1),DAY=MON+'-10';
function page(store,fetchImpl){
  let html=fs.readFileSync(path.join(W,'finanz.html'),'utf8');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
  return new JSDOM(html,{url:'https://example.test/finanz.html',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
    Object.keys(store).forEach(k=>w.localStorage.setItem(k,store[k]));w.fetch=fetchImpl||(async()=>{throw new TypeError('offline')});w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;}});
}
const doc=d=>JSON.stringify({d,s:null,x:0,v:1});
const plan={v:1,items:[{id:'g',name:'Gehalt',art:'ein',betrag:3000,iv:'monatlich'},{id:'e',name:'Essen',art:'aus',betrag:300,iv:'monatlich',kategorie:'Lebensmittel'},{id:'m',name:'Miete',art:'aus',betrag:1000,iv:'monatlich'}]};
const store=()=>({'hb-gh':JSON.stringify({owner:'o',repo:'r',token:'t'}),'hbd:config/main':doc({regeln:[],konten:[],kats:[{n:'Lebensmittel',typ:'aus'},{n:'Gehalt',typ:'ein'}]}),['hbd:monate/'+MON]:doc({e:[{i:'1',d:DAY,v:'Giro',n:'Rewe',b:120,k:'Lebensmittel'},{i:'2',d:DAY,v:'Giro',n:'Aldi',b:250,k:'Lebensmittel'}]}),'hbd:finanz/plan':doc(plan),hbidx:JSON.stringify(['config/main','monate/'+MON,'finanz/plan'])});
const click=(w,sel)=>{const e=w.document.querySelector(sel);if(!e)throw new Error('fehlt '+sel);e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))};
const setv=(w,sel,v)=>{const e=w.document.querySelector(sel);if(!e)throw new Error('fehlt '+sel);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}));e.dispatchEvent(new w.Event('change',{bubbles:true}))};
const submit=(w,sel)=>w.document.querySelector(sel).dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
const txt=w=>w.document.querySelector('#main').textContent.replace(/\s+/g,' ');
const sheet=w=>w.document.querySelector('#sheet').textContent.replace(/\s+/g,' ');
const stored=(w,k)=>{const r=w.localStorage.getItem('hbd:'+k);return r?JSON.parse(r).d:null};
const go=(w,v)=>{if(!w.document.querySelector('[data-act="go"][data-v="'+v+'"]'))click(w,'[data-act="go"][data-v="mehr"]');click(w,'[data-act="go"][data-v="'+v+'"]')};
const ez={dataSets:[{series:{'0:0:0:0:0:0':{observations:{'0':[2.3]}}}}],structure:{dimensions:{observation:[{values:[{id:'2026-11'}]}]}}};
(async()=>{
  const d=page(store(),async u=>{if(/data-api\.ecb/.test(u))return{ok:true,status:200,json:async()=>ez};throw new TypeError('offline')});await wait(150);const w=d.window;
  // Übersicht: Soll-Ist
  ok(/Soll-Ist/.test(txt(w))&&/370,00/.test(txt(w)),'Übersicht zeigt Soll-Ist mit 370 € gebucht');
  go(w,'soll');ok(/Lebensmittel/.test(txt(w))&&/123 %/.test(txt(w)),'Soll-Ist: Lebensmittel 123 %');
  // Ziele
  go(w,'ziele');click(w,'[data-act="zNew"]');setv(w,'#z-n','Urlaub');setv(w,'#z-z','1200');setv(w,'#z-g','0');
  const t=new Date(now.getFullYear()+1,now.getMonth(),now.getDate());setv(w,'#z-t',t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate()));
  submit(w,'[data-form="zSave"]');await wait(40);
  const ex=stored(w,'finanz/extra');ok(ex&&ex.ziele.length===1&&ex.ziele[0].ziel===1200,'Ziel wird als finanz/extra gespeichert');
  ok(/Urlaub/.test(txt(w))&&/100,00/.test(txt(w)),'Ziel zeigt 100 € pro Monat');
  ok(/Machbar/.test(txt(w))&&/1\.600,00|1.600,00/.test(txt(w)),'Machbarkeit: 1.700 € Überschuss − 100 € Rate = 1.600 € frei');
  // Rücklage
  go(w,'ruecklagen');ok(/Notgroschen/.test(txt(w))&&/3\.900,00/.test(txt(w)),'Notgroschen = 3 × 1.300 € = 3.900 €');
  click(w,'[data-act="rNew"]');setv(w,'#r-n','Auto');setv(w,'#r-b','200');setv(w,'#r-s','1000');submit(w,'[data-form="rSave"]');await wait(40);
  ok(stored(w,'finanz/extra').ruecklagen.length===1&&/20 %/.test(txt(w)),'Rücklage gespeichert, 20 % erreicht');
  // Kredit
  go(w,'finanzierungen');click(w,'[data-act="kNew"]');setv(w,'#k-n','Auto');setv(w,'#k-b','10000');setv(w,'#k-z','6');setv(w,'#k-m','12');click(w,'[data-act="kCalc"]');
  ok(/860,66/.test(sheet(w)),'Kreditrechner: Rate 860,66 €');
  submit(w,'[data-form="kSave"]');await wait(40);ok(stored(w,'finanz/extra').kredite.length===1&&/860,66/.test(txt(w)),'Kredit gespeichert und in der Liste');
  // Sparplan
  go(w,'invest');ok(/Sparplan-Rechner/.test(txt(w))&&/Nach Steuern/.test(txt(w)),'Sparplan-Rechner zeigt Ergebnis');
  const before=w.document.querySelector('#sp-res').textContent;setv(w,'#sp-rate','500');ok(w.document.querySelector('#sp-res').textContent!==before,'Sparplan rechnet live neu');
  await wait(30);ok(stored(w,'finanz/extra').sp.rate===500,'Sparplan-Eingabe wird gespeichert');
  // Szenario
  go(w,'szenarien');click(w,'[data-act="sNew"]');setv(w,'#s-n','Mehr Gehalt');setv(w,'#s-p0','10');submit(w,'[data-form="sSave"]');await wait(40);
  ok(stored(w,'finanz/extra').szenarien[0].aend[0].pct===10&&/\+300,00/.test(txt(w)),'Szenario „+10 % Gehalt“: +300 € zum Plan');
  // Steuern und Inflation (Abruf)
  go(w,'steuern');await wait(60);
  ok(/Aktuell 2,3 %/.test(txt(w))&&/EZB/.test(txt(w)),'Inflation wurde von der (simulierten) EZB geholt: 2,3 %');
  ok(JSON.parse(w.localStorage.getItem('fp-infl')).m===MON,'Abruf wird für den Monat gemerkt (nur einmal pro Monat)');
  ok(/26,375 %/.test(txt(w)),'Steuersatz 26,375 % im Profil');
  setv(w,'#st-g','3000');ok(/290,13/.test(w.document.querySelector('#st-res').textContent),'Steuerrechner: 290,13 €');
  setv(w,'#kk-b','1000');setv(w,'#kk-j','10');ok(/796,/.test(w.document.querySelector('#kk-res').textContent),'Kaufkraft mit 2,3 % Inflation');
  // Glocke
  const bd=w.document.querySelector('#bdg');ok(bd&&!bd.hidden&&bd.textContent==='1','Glocke: Zähler 1 (Rücklage „Auto“ unter der Hälfte)');
  click(w,'#bell');ok(/Rücklage „Auto“/.test(sheet(w)),'Glocke öffnet die Liste mit der Rücklagen-Erinnerung');ok(w.document.querySelector('#bdg').hidden,'Nach dem Öffnen ist der Zähler weg (gesehen)');click(w,'[data-act="close"]');
  // Info mit Update-Bereich und Tutorial
  click(w,'[data-act="info"]');ok(/Version 4\.1\d\d/.test(sheet(w)),'Info zeigt Version und Update-Bereich');
  console.log(fails?'FEHLER: '+fails:'ALLE TESTS OK');process.exit(fails?1:0);
})().catch(e=>{console.log('ABBRUCH',e.message);process.exit(1)});
