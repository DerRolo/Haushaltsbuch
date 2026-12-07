// Simulated GitHub, two devices, config conflict merge (ghk.js and gh.js)
const fs=require('fs'),vm=require('vm');
function mkRepo(){const files={};let n=0;return{files,fetch:async(url,o={})=>{const m=url.match(/\/repos\/[^/]+\/[^/]+(\/.*?)(\?|$)/);const p=m?m[1]:'';const meth=o.method||'GET';
 const R=(st,j)=>({status:st,ok:st>=200&&st<300,json:async()=>j,text:async()=>JSON.stringify(j)});
 if(p===''||p==='/')return R(200,{permissions:{push:true},private:true,default_branch:'main'});
 if(p.startsWith('/git/trees/'))return R(200,{tree:Object.keys(files).map(k=>({type:'blob',path:k,sha:files[k].sha}))});
 const cm=p.match(/^\/contents\/(.+)$/);if(cm){const f=cm[1];if(meth==='GET'){if(!files[f])return R(404,{});return R(200,{content:Buffer.from(files[f].c).toString('base64'),sha:files[f].sha})}
  if(meth==='PUT'){const b=JSON.parse(o.body);if(files[f]&&b.sha!==files[f].sha)return R(409,{});if(!files[f]&&b.sha)return R(422,{});files[f]={c:Buffer.from(b.content,'base64').toString(),sha:'s'+(++n)};return R(200,{content:{sha:files[f].sha}})}}
 return R(404,{})}}}
let OFF=0;class DD extends Date{constructor(...a){a.length?super(...a):super(Date.now()+OFF)}static now(){return Date.now()+OFF}}
function dev(file,repo,api){const store={};const ctx={window:{},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]},fetch:repo.fetch,atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),TextEncoder,TextDecoder,setTimeout:()=>0,setInterval:()=>0,clearTimeout:()=>0,document:{addEventListener(){},hidden:false},console,encodeURIComponent,decodeURIComponent,escape,unescape,Date:DD,JSON,Promise,Map,Set};
 ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(file,'utf8'),ctx);const X=ctx[api];return X.ghMake({owner:'o',repo:api==='KBX'?'krypto-daten':'haushaltsbuch-daten',token:'t',branch:'main'},()=>{})}
async function run(file,api,docP){const W=api==='KBX'?'wallets':'konten';const repo=mkRepo();const A=dev(file,api==='KBX'?repo:repo,api),B=dev(file,repo,api);let ok=true;const ck=(c,m)=>{console.log((c?'OK  ':'FAIL')+' '+m);if(!c)ok=false};
 const get=async(D)=>(await D.doc(docP).get()).data();
 await A.doc(docP).set({[W]:[{id:'w1',n:'Binance',cut:'2026-12-07T00:39:08'},{id:'w2',n:'Gate'}],cfg:{dupIgn:['a|b'],meth:'FIFO'}});await A.sync();
 await B.sync();ck(JSON.stringify(await get(B)).includes('w2'),'B hat Stand von A');
 // A: Stichtag weg, neues Passt-so, Wallet w2 gelöscht
 const a=await get(A);delete a[W][0].cut;a[W]=a[W].filter(w=>w.id!=='w2');a.cfg.dupIgn.push('c|d');await A.doc(docP).set(a);await A.sync();
 // B (veraltet): ändert etwas anderes und pusht -> Konflikt
 const b=await get(B);b.cfg.plog=[{t:'x',x:'B war hier'}];b[W][0].n='Binance Main';await B.doc(docP).set(b);await B.sync();
 const fin=JSON.parse(repo.files['data/'+docP+'.json'].c);
 ck(!fin[W][0].cut,'Stichtag bleibt gelöscht (vorher kam er zurück)');
 ck(fin.cfg.dupIgn.includes('c|d')&&fin.cfg.dupIgn.includes('a|b'),'Passt-so von A bleibt erhalten');
 ck(fin.cfg.plog&&fin.cfg.plog[0].x==='B war hier','Änderung von B bleibt erhalten');
 ck(fin[W][0].n==='Binance Main','Umbenennung von B bleibt');
 ck(!fin[W].some(w=>w.id==='w2'),'gelöschtes Wallet kommt nicht wieder');
 // beide ändern denselben Wert: dieses Gerät gewinnt, kein Datenverlust anderer Felder
 OFF+=60000;await A.sync();const a2=await get(A);ck(a2.cfg.plog&&a2[W][0].n==='Binance Main','A sieht nach Sync den zusammengeführten Stand');
 const a3=await get(A);a3.cfg.meth='LIFO';await A.doc(docP).set(a3);const b3=await get(B);b3.cfg.meth='HIFO';b3.cfg.spam=['X'];await B.doc(docP).set(b3);await A.sync();await B.sync();
 const f3=JSON.parse(repo.files['data/'+docP+'.json'].c);ck(f3.cfg.meth==='HIFO'&&f3.cfg.spam[0]==='X','Echter Konflikt: zuletzt schreibendes Gerät gewinnt, Rest bleibt');
 // Doppelter Push ohne Änderung
 await A.sync();await A.sync();ck(true,'doppeltes Pushen ohne Fehler');
 // Monate/Orders weiterhin über mergeMonth
 return ok}
(async()=>{const r1=await run(process.argv[2]+'/ghk.js','KBX','config/main');const r2=await run(process.argv[2]+'/gh.js','HBX','config/main');console.log(r1&&r2?'ALLE TESTS OK':'FEHLER');process.exit(r1&&r2?0:1)})();
