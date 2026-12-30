// Transfer mit unbekannter Seite: nie dasselbe Wallet auf beiden Seiten. Braucht jsdom.
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
let html=fs.readFileSync(path.join(W,'krypto.html'),'utf8');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>/vendor\//.test(f)?'':'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
const d=new JSDOM(html,{url:'https://example.test/krypto.html',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){w.fetch=async()=>{throw new TypeError('offline')};w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}))}});
setTimeout(()=>{const w=d.window;w.eval("S.wallets=[{id:'b',n:'Binance',st:'aktiv',addrs:[]},{id:'g',n:'Gate',st:'aktiv',addrs:[]}]");
 const f=(t)=>w.eval('txFT('+JSON.stringify(t)+')');
 const out={i:'1',t:'transfer',d:'2026-12-30T12:55:00',w:'b',w2:'',a:'TRX',as:173,b:'TRX',bs:173};
 ok(f(out).i.w===''&&f(out).i.lbl==='Ziel unbekannt','Auszahlung: Ziel unbekannt, nicht Binance');
 ok(f(Object.assign({},out,{w:'',w2:'g'})).o.lbl==='Herkunft unbekannt','Einzahlung: Herkunft unbekannt');
 ok(f(Object.assign({},out,{w2:'g'})).i.w==='g','bekanntes Ziel bleibt');
 w.eval('S.tx=['+JSON.stringify(out)+'];E=toE(S.tx[0])');
 const box=w.document.createElement('div');box.innerHTML=w.eval("wsel('w2','Nach Wallet')");
 ok(box.querySelector('select').value==='','Bearbeiten: Ziel bleibt leer');
 const run=(tx)=>{w.eval('S.tx='+JSON.stringify(tx));w.eval('pairHalves()');return JSON.parse(w.eval('JSON.stringify(S.tx)'))};
 const o={i:'o',t:'transfer',d:'2026-12-30T12:55:00',w:'b',w2:'',a:'TRX',as:173,b:'TRX',bs:173,fc:'TRX',fs:2,src:'bnw:1'};
 const n={i:'n',t:'transfer',d:'2026-12-30T13:20:00',w:'',w2:'g',a:'TRX',as:173,b:'TRX',bs:173,src:'gtd:7'};
 let r=run([o,n]);ok(r.length===1&&r[0].w==='b'&&r[0].w2==='g','Abgang + Eingang = ein Transfer');
 ok(w.eval('sameTx(S.tx[0],'+JSON.stringify(Object.assign({},n,{d:'2026-12-31T09:00:00'}))+')'),'erneuter Gate-Abruf bucht nicht doppelt');
 r=run([o,Object.assign({},n,{as:175,bs:175})]);ok(r.length===1&&r[0].as===175,'Menge netto+Gebühr: angekommene Menge zählt');
 ok(run([o,n,Object.assign({},n,{i:'n2',src:'gtd:8'})]).length===3,'zwei mögliche Partner: nichts verbinden');
 ok(run([o,Object.assign({},n,{as:100,bs:100})]).length===2,'andere Menge: nichts');
 ok(run([o,Object.assign({},n,{d:'2027-01-05T13:00:00'})]).length===2,'zu spät: nichts');
 const B=require(path.join(W,'bn.js'));
 const D=B.toDrafts({deposits:[],withdrawals:[{net:true,coin:'TRX',amount:'173',transactionFee:'2',completeTime:'2026-12-30 12:55:00',id:'1'}],fiat:[],pay:[],convert:[],dust:[],rewards:[],fills:[]},()=>({tx:[],st:{}}));
 ok(D.tx[0].as===173&&D.tx[0].fs===2&&D.tx[0].fk===1,'Binance: Gebühr nur einmal');
 w.confirm=()=>true;w.eval('S.tx='+JSON.stringify([{i:'a',t:'transfer',d:'2026-12-30T12:55:00',w:'b',w2:'',a:'TRX',as:171,b:'TRX',bs:171,fc:'TRX',fs:2,src:'bnw:1'}])+';feeFix();feeFix()');
 ok(w.eval('S.tx[0].as')===173&&w.eval('feeFixL().length')===0,'alte Buchung wird genau einmal korrigiert');
 // Ganzer Weg mit echten Mengen: erst Binance, dann Gate (alte Buchungen ohne und neue mit Gebührenkorrektur)
 const R=[['ETH',.0006,.0002],['BTC',.00006,.00002],['ETH',1.20297721,.0002],['XRP',120.6,.2],['TRX',173,2],['BNB',.57952911,.00001],['BTC',.07520072,.00002],['ADA',1268.345204,1.5]];
 const sum=(x)=>Math.round((x[1]+x[2])*1e8)/1e8,dep=R.map((x,i)=>({t:'transfer',d:'2026-12-30T12:50:00',w:'',w2:'$W',a:x[0],as:sum(x),b:x[0],bs:sum(x),src:'gtd:'+i}));
 for(const neu of[false,true]){const wd=R.map((x,i)=>({t:'transfer',d:'2026-12-30T12:55:00',w:'$W',w2:'',a:x[0],as:neu?sum(x):x[1],b:x[0],bs:neu?sum(x):x[1],fc:x[0],fs:x[2],fk:neu?1:undefined,src:'bnw:'+i}));
  w.eval('S.tx=[];applyImport('+JSON.stringify(wd)+",'b',true);applyImport("+JSON.stringify(dep)+",'g',true)");const s=JSON.parse(w.eval('JSON.stringify(S.tx)'));
  ok(s.length===8&&s.every(t=>t.w==='b'&&t.w2==='g'),(neu?'neu':'alt')+': 8 Auszahlungen + 8 Eingänge = 8 Transfers ('+s.length+')');
  w.eval('applyImport('+JSON.stringify(dep)+",'g',true)");ok(w.eval('S.tx.length')===8,'zweiter Abruf bucht nichts doppelt')}
 // Gebühren-Einstellung hin und zurück
 ok(w.eval("(()=>{const t={t:'transfer',a:'TRX',as:173,fc:'TRX',fs:2,src:'kcw:1'};feeApply(t,'top');const a=t.as;feeApply(t,'top');const b=t.as;feeApply(t,'in');return [a,b,t.as].join()})()")==='175,175,173','Gebühr je Börse umrechnen');
 console.log(fails?'FEHLER':'ALLE TESTS OK');process.exit(fails?1:0)},500);
