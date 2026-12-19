// Gate.io (kg.js) with simulated answers: Euro deposits must become Euro bookings, not a coin "EUR"
const fs=require('fs'),vm=require('vm');
const load=f=>{const ctx={console,TextEncoder,TextDecoder,btoa:s=>Buffer.from(s,'binary').toString('base64'),setTimeout,Date,JSON,Promise,Map,Set,Math,crypto:globalThis.crypto};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(f,'utf8'),ctx);return ctx};
const KG=load(__dirname+'/../www/kg.js'),BN=load(__dirname+'/../www/bn.js');
let ok=true;const ck=(c,m)=>{console.log((c?'OK  ':'FAIL')+' '+m);if(!c)ok=false};
const NOW=Date.parse('2026-12-18T12:00:00Z'),T=s=>Math.floor(Date.parse(s)/1000);
function fakeFetch(data){return async(url)=>{const u=new URL(url),p=u.pathname.replace(/^\/(gt|ge)/,''),q=u.searchParams;let j=[];
  if(p.endsWith('/spot/time'))j={server_time:NOW};
  else if(p.endsWith('/spot/accounts'))j=data.acc;
  else if(p.endsWith('/wallet/deposits')||p.endsWith('/wallet/withdrawals')){const k=p.endsWith('deposits')?data.dep:data.wd,f=+q.get('from'),t=+q.get('to');j=k.filter(x=>x.timestamp>=f&&x.timestamp<=t)}
  else if(p.endsWith('/spot/my_trades'))j=[];
  return{status:200,json:async()=>j,headers:{forEach(){}}}}}
async function run(eu,data,parts){const api=eu?KG.GEAPI:KG.GTAPI,c=api.create({key:'k',secret:'s',fetch:fakeFetch(data),subtle:globalThis.crypto.subtle,now:()=>NOW,pace:0,proxy:'https://p.example'});
  return c.run({from:NOW-60*864e5,parts:parts||{money:true,trades:false}})}
(async()=>{
 const dep=[{id:'1',timestamp:T('2026-12-01T10:00:00Z'),amount:'500',currency:'EUR',status:'DONE',txid:'',chain:''},
            {id:'2',timestamp:T('2026-12-02T10:00:00Z'),amount:'0.01',currency:'BTC',status:'DONE',txid:'abc',chain:'BTC'},
            {id:'3',timestamp:T('2026-12-03T10:00:00Z'),amount:'100',currency:'EUR',status:'PEND',txid:'',chain:''}];
 const wd=[{id:'9',timestamp:T('2026-12-05T10:00:00Z'),amount:'50',currency:'EUR',status:'DONE',txid:'',chain:'',fee:'0'}];
 for(const eu of[false,true]){
  const R=await run(eu,{acc:[{currency:'EUR',available:'450',locked:'0'}],dep,wd});
  const n=eu?'Gate.io EU':'Gate.io';
  ck(R.fiat.filter(x=>x.ty===0).length===1&&R.fiat.find(x=>x.ty===0).amount===500,n+': Euro-Einzahlung landet in fiat (nur DONE)');
  ck(R.fiat.filter(x=>x.ty===1).length===1,n+': Euro-Auszahlung landet in fiat');
  ck(R.deposits.length===1&&R.deposits[0].coin==='BTC',n+': Coin-Einzahlung bleibt Coin-Einzahlung, kein Coin „EUR“');
  ck(R.withdrawals.length===0,n+': keine Coin-Auszahlung „EUR“');
  ck(!R.warn.some(w=>/Euro-Einzahlungen geliefert/.test(w)),n+': keine Warnung, wenn Euro-Einzahlungen kamen');
  const D=BN.BNAPI.toDrafts(R,()=>({tx:[],st:{}}),{p:eu?'ge':'gt',n});
  const e=D.tx.filter(t=>t.a==='€');
  ck(e.length===2&&e.some(t=>t.t==='ein'&&t.as===500&&t.eur===500)&&e.some(t=>t.t==='aus'&&t.as===50),n+': Buchungen „ein 500 €“ und „aus 50 €“');
  ck(new Set(D.tx.map(t=>t.src)).size===D.tx.length,n+': eindeutige Quellen-IDs (Import zweimal = keine Doppelbuchung)');
  ck(!D.tx.some(t=>t.a==='EUR'||t.b==='EUR'),n+': kein Coin „EUR“ in den Entwürfen');
 }
 const R2=await run(true,{acc:[{currency:'EUR',available:'450',locked:'0'}],dep:[],wd:[]});
 ck(R2.warn.some(w=>/Euro-Einzahlungen geliefert/.test(w)),'Warnung, wenn Euro-Guthaben da ist, aber keine Euro-Einzahlung kam');
 const R3=await run(true,{acc:[{currency:'EUR',available:'0',locked:'0'}],dep:[],wd:[]});
 ck(!R3.warn.some(w=>/Euro-Einzahlungen geliefert/.test(w)),'keine Warnung ohne Euro-Guthaben');
 console.log(ok?'ALLES OK':'FEHLER');process.exit(ok?0:1)})().catch(e=>{console.log('FAIL '+(e&&e.stack||e));process.exit(1)});
