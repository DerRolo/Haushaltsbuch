// Euro-Ein-/Auszahlung: Zeile zeigt Betrag und „Bank / extern“, auch bei alten Ausgleichsbuchungen ohne Währungsfeld. Braucht jsdom.
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
let html=fs.readFileSync(path.join(W,'krypto.html'),'utf8');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>/vendor\//.test(f)?'':'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
const d=new JSDOM(html,{url:'https://example.test/krypto.html',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){w.fetch=async()=>{throw new TypeError('offline')};w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}))}});
setTimeout(()=>{const w=d.window;const row=t=>w.eval('koiRow('+JSON.stringify(t)+')');
 const old=row({i:'a',t:'ein',d:'2026-12-18T11:21:00',w:'w1',as:1700,eur:1700,tag:'Ausgleich'});
 ok(/1[.,]700[.,]00/.test(old),'alte Ausgleichs-Einzahlung ohne Währungsfeld zeigt den Betrag');
 ok(/Bank \/ extern/.test(old),'Einzahlung: Quelle „Bank / extern“');
 const neu=row({i:'b',t:'ein',d:'2026-12-18T11:21:00',w:'w1',a:'€',as:1700,eur:1700});
 ok(/Bank \/ extern/.test(neu)&&/1[.,]700[.,]00/.test(neu),'Einzahlung mit Währungsfeld ebenso');
 const aus=row({i:'c',t:'aus',d:'2026-12-18T11:21:00',w:'w1',a:'€',as:250,eur:250});
 ok(/Bank \/ extern/.test(aus)&&/250/.test(aus),'Auszahlung: Ziel „Bank / extern“');
 const kauf=row({i:'d',t:'kauf',d:'2026-12-18T11:21:00',w:'w1',a:'€',as:100,b:'BTC',bs:0.001,eur:100});
 ok(!/Bank \/ extern/.test(kauf),'Kauf bleibt unverändert');
 console.log(fails?'FEHLER':'ALLE TESTS OK');process.exit(fails?1:0)},500);
