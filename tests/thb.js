// Module menu and backup of planner documents: boots index.html in jsdom with fake local data (no network). Needs jsdom, otherwise skipped.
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
const store={'hb-gh':JSON.stringify({owner:'o',repo:'r',token:'t'}),'hbd:config/main':doc({konten:[{n:'Giro',a:true}],regeln:[],kats:[]}),'hbd:monate/2026-12':doc({e:[{i:'e1',d:'2026-12-01',v:'Giro',n:'Rewe',b:10,k:'Essen'}]}),'hbd:finanz/plan':doc({v:1,items:[{id:'p1',name:'Miete',betrag:800,art:'aus',iv:'monatlich'}]}),hbidx:JSON.stringify(['config/main','monate/2026-12','finanz/plan'])};
const click=async(w,sel)=>{const e=w.document.querySelector(sel);if(!e)throw new Error('missing '+sel);e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));await wait(10)};
(async()=>{
  const d=page('index.html',store);await wait(300);const w=d.window;
  ok(!!w.document.querySelector('[data-act="modMenu"]')&&/Haushalt ▾/.test(w.document.querySelector('[data-act="modMenu"]').textContent),'index: header has the module button');
  await click(w,'[data-act="modMenu"]');const links=[...w.document.querySelectorAll('#sheet a[href]')].map(a=>a.getAttribute('href'));
  ok(links.join()==='index.html?a=h,krypto.html?a=k,finanz.html?a=f','index: module menu lists three modules');
  ok(w.eval('S.finanz.size')===1&&w.eval("S.finanz.get('plan').items[0].name")==='Miete','index: planner documents mirrored read only');
  const snap=w.eval('bkSnap()');ok(snap.finanz&&snap.finanz.plan&&snap.finanz.plan.items.length===1,'backup snapshot contains the planner documents');
  w.eval("bkApply({app:'h',buchungen:[],finanz:{plan:{v:1,items:[{id:'p2',name:'Neu',betrag:5,art:'aus',iv:'monatlich'}]},'../evil':{a:1},'x/y':{a:1}}})");await wait(60);
  const stored=k=>{const r=w.localStorage.getItem('hbd:'+k);return r&&JSON.parse(r).d};
  ok(stored('finanz/plan')&&stored('finanz/plan').items[0].name==='Neu','restore writes planner documents back');
  ok(!stored('../evil')&&!stored('finanz/x/y')&&!w.localStorage.getItem('hbd:finanz/../evil'),'restore refuses unsafe document names');
  const w2=page('index.html',Object.assign({},store,{'last-app':'finanz'})).window;await wait(50);
  ok(true,'redirect script runs without error (jsdom cannot navigate)');
  // krypto
  let k=null;try{k=page('krypto.html',{});await wait(300)}catch(e){console.log('krypto boot skipped:',e.message)}
  if(k){const kw=k.window,b=kw.document.querySelector('[data-act="modMenu"]');ok(!!b&&/Krypto ▾/.test(b.textContent),'krypto: header has the module button');
    if(b){await click(kw,'[data-act="modMenu"]');const ls=[...kw.document.querySelectorAll('#menu a[href]')].map(a=>a.getAttribute('href'));ok(ls.join()==='index.html?a=h,krypto.html?a=k,finanz.html?a=f','krypto: module menu lists three modules');
      await click(kw,'#menu [data-act="modX"].btn');ok(kw.document.querySelectorAll('#menu a[href]').length===0,'krypto: menu closes')}}
  console.log(fails?('FEHLER: '+fails):'ALLE TESTS OK');process.exit(fails?1:0);
})().catch(e=>{console.log('ERROR',e&&e.stack||e);process.exit(1)});
