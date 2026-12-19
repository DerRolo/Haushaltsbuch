// Suggestion lists: space bar takes the highlighted suggestion (Von/Nach, Coin, Tag), Info/Notiz suggest earlier texts.
// Boots index.html and krypto.html in jsdom with fake local data (no network). Needs jsdom, otherwise skipped.
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function page(file,store){
  let html=fs.readFileSync(path.join(W,file),'utf8');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>/vendor\//.test(f)?'':'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
  return new JSDOM(html,{url:'https://example.test/'+file,runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
    Object.keys(store).forEach(k=>w.localStorage.setItem(k,store[k]));w.fetch=async()=>{throw new TypeError('offline')};w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},addEventListener(){}}))}});
}
const doc=d=>JSON.stringify({d,s:null,x:0,v:1});
const now=new Date(),iso=(n)=>{const d=new Date(now.getTime()-n*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mon=iso(0).slice(0,7);
const E=[{i:'e1',d:iso(3),v:'Giro',n:'Rewe Markt',b:10,k:'Essen',t:'Rewe Wocheneinkauf'},
         {i:'e2',d:iso(2),v:'Giro',n:'Aldi',b:20,k:'Essen',t:'Aldi Wochenendeinkauf'},
         {i:'e3',d:iso(1),v:'Giro',n:'Rewe Markt',b:12,k:'Essen',t:'Rewe Wocheneinkauf'}].filter(e=>e.d.slice(0,7)===mon);
const store={'hb-gh':JSON.stringify({owner:'o',repo:'r',token:'t'}),'hbd:config/main':doc({konten:[{n:'Giro',a:true}],regeln:[],kats:[]}),['hbd:monate/'+mon]:doc({e:E}),hbidx:JSON.stringify(['config/main','monate/'+mon])};
const key=(w,el,k,o)=>{const ev=new w.KeyboardEvent('keydown',Object.assign({key:k,bubbles:true,cancelable:true},o||{}));el.dispatchEvent(ev);return ev};
const type=(w,el,v)=>{el.focus();el.value=v;el.setSelectionRange(v.length,v.length);el.dispatchEvent(new w.Event('input',{bubbles:true}))};
(async()=>{
  // ---- Haushaltsbuch
  const d=page('index.html',store);await wait(300);const w=d.window,D=w.document;
  ok(E.length===3,'Testdaten liegen im aktuellen Monat (Test läuft sonst um den Monatswechsel nicht)');
  w.eval('S.qf=S.qf||{}');D.body.insertAdjacentHTML('beforeend','<div id="host">'+w.eval('quickForm()')+'</div>');
  const nach=D.getElementById('q-nach'),info=D.getElementById('q-info');
  ok(nach&&nach.dataset.ac==='1'&&info&&info.dataset.ac==='t','Eintragen: Nach hat Vorschläge (1), Info jetzt auch (t)');
  type(w,nach,'Rew');ok(w.eval('AC.items[0]')==='Rewe Markt'&&w.eval('AC.idx')===0,'Nach: „Rew“ markiert „Rewe Markt“');
  let ev=key(w,nach,' ',{shiftKey:true});ok(!ev.defaultPrevented&&nach.value==='Rew','Umschalt+Leertaste tippt ein normales Leerzeichen');
  nach.setSelectionRange(1,1);ev=key(w,nach,' ');ok(!ev.defaultPrevented&&nach.value==='Rew','Leertaste mitten im Wort bleibt ein Leerzeichen');
  type(w,nach,'Rew');ev=key(w,nach,' ');ok(ev.defaultPrevented&&nach.value==='Rewe Markt','Leertaste übernimmt „Rewe Markt“ (wie Excel)');
  ok(w.eval('S.qf.n')==='Rewe Markt'&&D.activeElement===info,'Übernahme setzt Empfänger und springt zu Info');
  type(w,nach,'Rewe Markt');ok(w.eval('AC.items.indexOf("Rewe Markt")')===-1,'Ganz getippter Name wird nicht noch einmal vorgeschlagen');
  ev=key(w,nach,' ');ok(!ev.defaultPrevented,'… Leertaste bleibt dann ein Leerzeichen');
  type(w,nach,'Rew');key(w,nach,'Enter');ok(nach.value==='Rewe Markt','Enter übernimmt weiterhin');
  // Info: Vorschläge, Leertaste bleibt Leerzeichen
  type(w,info,'Woche');ok(w.eval('AC.items').includes('Rewe Wocheneinkauf')&&w.eval('AC.items').includes('Aldi Wochenendeinkauf'),'Info: auch Treffer in der Wortmitte werden vorgeschlagen');
  type(w,info,'Rewe');ok(w.eval('AC.items[0]')==='Rewe Wocheneinkauf','Info: „Rewe“ schlägt „Rewe Wocheneinkauf“ vor');
  ev=key(w,info,' ');ok(!ev.defaultPrevented&&info.value==='Rewe','Info: Leertaste bleibt ein Leerzeichen (Freitext)');
  key(w,info,'Enter');ok(info.value==='Rewe Wocheneinkauf'&&D.activeElement===info,'Info: Enter übernimmt und bleibt im Feld');
  nach.value='Aldi';type(w,info,'');ok(w.eval('AC.items[0]')==='Aldi Wochenendeinkauf','Info: Text zum Empfänger im Feld Nach steht oben');
  nach.value='Rewe Markt';type(w,info,'');ok(w.eval('AC.items[0]')==='Rewe Wocheneinkauf','Info: wechselt mit dem Empfänger');
  // ---- Krypto-Buch
  const k=page('krypto.html',{});await wait(300);const kw=k.window,KD=kw.document;
  KD.body.insertAdjacentHTML('beforeend','<div><input id="t1" data-ac="1" list="dl-x"><input id="t2" data-ac="t" list="dl-x"><datalist id="dl-x"><option value="Staking Ertrag"><option value="Staking"><option value="Bonus Reward"></datalist></div>');
  const t1=KD.getElementById('t1'),t2=KD.getElementById('t2');
  type(kw,t1,'Bon');ev=key(kw,t1,' ');ok(ev.defaultPrevented&&t1.value==='Bonus Reward','Krypto Tag/Coin: Leertaste vervollständigt „Bon“ zu „Bonus Reward“');
  type(kw,t1,'Bon');ev=key(kw,t1,' ',{shiftKey:true});ok(!ev.defaultPrevented&&t1.value==='Bon','Krypto: Umschalt+Leertaste tippt ein Leerzeichen');
  type(kw,t1,'Staking Ertrag');ev=key(kw,t1,' ');ok(!ev.defaultPrevented&&t1.value==='Staking Ertrag','Krypto: schon vollständig, Leertaste bleibt Leerzeichen');
  type(kw,t1,'xyz');ev=key(kw,t1,' ');ok(!ev.defaultPrevented&&t1.value==='xyz','Krypto: ohne Treffer bleibt die Leertaste normal');
  type(kw,t1,'Bon');ev=key(kw,t1,'Tab');ok(!ev.defaultPrevented&&t1.value==='Bonus Reward','Krypto: Tab vervollständigt weiter und lässt den Fokus wandern');
  type(kw,t1,'Bon');ev=key(kw,t1,'Enter');ok(ev.defaultPrevented&&t1.value==='Bonus Reward','Krypto: Enter vervollständigt weiter');
  type(kw,t2,'Bon');ev=key(kw,t2,' ');ok(!ev.defaultPrevented&&t2.value==='Bon','Krypto Notiz: Freitext, Leertaste wird nie ersetzt');
  type(kw,t2,'Bon');ev=key(kw,t2,'Enter');ok(t2.value==='Bon','Krypto Notiz: Enter vervollständigt nichts');
  console.log(fails?'FEHLER: '+fails:'ALLE TESTS OK');process.exit(fails?1:0);
})().catch(e=>{console.log('FAIL (Ausnahme)',e&&e.stack||e);process.exit(1)});
