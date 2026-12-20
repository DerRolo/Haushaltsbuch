// Test: verschlüsselte Börsen-Schlüssel gehen über db.bk.keyPut/keyGet ins Repo (nur Chiffretext)
const fs=require('fs'),path=require('path');
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){},key:()=>null,length:0};
const store={};let plain=true;
global.fetch=async(u,o={})=>{const m=(o.method||'GET'),k=u.split('?')[0];
 const r=(st,b)=>({status:st,ok:st<300,json:async()=>b,text:async()=>typeof b==='string'?b:JSON.stringify(b)});
 if(m==='PUT'){const b=JSON.parse(o.body);store[k]=Buffer.from(b.content,'base64').toString();return r(200,{})}
 if(m==='GET'&&store[k]!==undefined)return r(200,{sha:'x'+store[k].length,content:''}) && {status:200,ok:true,json:async()=>({sha:'s'}),text:async()=>store[k]};
 return r(404,{})};
eval(fs.readFileSync(path.join(__dirname,'../www/ghk.js'),'utf8'));
(async()=>{const db=KBX.ghMake({owner:'o',repo:'r',token:'t'},()=>{});
 const o={v:1,ct:'GEHEIM-CHIFFRE'};await db.bk.keyPut('ge_w1',o);
 const g=await db.bk.keyGet('ge_w1');const miss=await db.bk.keyGet('gt_w2');
 const files=Object.keys(store);let ok=true;const t=(c,n)=>{if(!c){ok=false;console.log('FAIL',n)}else console.log('ok',n)};
 t(files.some(f=>f.endsWith('/backup/k-key-ge_w1.json')),'Pfad backup/k-key-<id>.json');
 t(g&&g.ct==='GEHEIM-CHIFFRE','Rundlauf');t(miss===null,'fehlt -> null');
 await db.bk.prevPut({a:1});t((await db.bk.prevGet()).a===1,'prev');
 process.exit(ok?0:1)})().catch(e=>{console.log('ERR',e);process.exit(1)});
