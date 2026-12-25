// Neuerungen-Meldung: erscheint beim ersten Öffnen nach dem Update (alle drei Seiten, Web), danach nie wieder. Braucht jsdom.
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const mk=(file,store)=>{let html=fs.readFileSync(path.join(W,file),'utf8');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>/vendor\//.test(f)?'':'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
  return new JSDOM(html,{url:'https://example.test/'+file,runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){Object.keys(store||{}).forEach(k=>w.localStorage.setItem(k,store[k]));w.fetch=async()=>{throw new TypeError('offline')};w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}))}})};
(async()=>{
  for(const f of ['finanz.html','index.html','krypto.html']){
    const d=mk(f);await wait(1400);const w=d.window,ov=w.document.getElementById('wn-ov');
    ok(!!ov&&/Neu in Version 4\.156/.test(ov.textContent)&&/Finanzplan/.test(ov.textContent),f+': Meldung beim ersten Öffnen');
    if(ov){ov.querySelector('#wn-ok').click();ok(!w.document.getElementById('wn-ov')&&w.localStorage.getItem('wn-4.156')==='1','Schließen merkt sich „gesehen“')}
    const d2=mk(f,{'wn-4.156':'1'});await wait(1400);ok(!d2.window.document.getElementById('wn-ov'),f+': beim zweiten Öffnen keine Meldung mehr');
  }
  console.log(fails?'FEHLER':'ALLE TESTS OK');process.exit(fails?1:0)})();
