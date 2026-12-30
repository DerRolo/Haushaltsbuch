/* Binance-Anbindung: nur lesende Abfragen, Schlüssel bleibt auf dem Gerät.
   Gibt Rohdaten zurück (Trades, Ein-/Auszahlungen, Convert, Staub, Rewards, Bestände).
   Die Umrechnung in Buchungen und EUR-Werte macht die App. */
(function(root){
'use strict';
const HOSTS=['https://api.binance.com','https://api1.binance.com','https://api2.binance.com','https://api3.binance.com'];
const DAY=864e5,iso=ms=>new Date(ms).toISOString().slice(0,19);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const MSG={'-2015':'Der Schlüssel wurde abgelehnt. Prüfe Schlüssel, Rechte (nur Lesen) und eine eventuelle IP-Beschränkung.','-2014':'Der API-Schlüssel hat ein ungültiges Format.','-1022':'Die Signatur stimmt nicht. Prüfe das Secret.','-1021':'Die Uhrzeit des Geräts weicht zu stark von Binance ab.','-2008':'Binance kennt diesen Schlüssel nicht.','-1003':'Zu viele Abfragen. Bitte später erneut versuchen.'};
function hex(buf){return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('')}
function create(o){
  const key=String(o.key||'').trim(),sec=String(o.secret||'').trim(),subtle=o.subtle||(root.crypto&&root.crypto.subtle),nowF=o.now||Date.now,F=o.fetch||(root.fetch&&root.fetch.bind(root)),prog=o.onProg||(()=>{}),stop=o.stop||(()=>false);
  let off=0,hostI=0,used=0,keyP=null;
  const hmac=async s=>{if(!keyP)keyP=subtle.importKey('raw',new TextEncoder().encode(sec),{name:'HMAC',hash:'SHA-256'},false,['sign']);const k=await keyP;return hex(await subtle.sign('HMAC',k,new TextEncoder().encode(s)))};
  const qs=p=>Object.keys(p).filter(k=>p[k]!==undefined&&p[k]!==null&&p[k]!=='').map(k=>k+'='+encodeURIComponent(p[k])).join('&');
  async function transport(url,method,hd){
    const cap=root.Capacitor&&root.Capacitor.Plugins&&root.Capacitor.Plugins.CapacitorHttp,native=root.Capacitor&&root.Capacitor.isNativePlatform&&root.Capacitor.isNativePlatform();
    const viaCap=async()=>{const r=await cap.request({url,method,headers:hd});let d=r.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(e){}}const h={};for(const k in(r.headers||{}))h[k.toLowerCase()]=r.headers[k];return{status:r.status,h,j:d}};
    if(native&&cap)return viaCap();
    try{const r=await F(url,{method,headers:hd});let j=null;try{j=await r.json()}catch(e){}const h={};if(r.headers&&r.headers.forEach)r.headers.forEach((v,k)=>h[k.toLowerCase()]=v);return{status:r.status,h,j}}
    catch(e){if(cap)return viaCap();throw e}}
  async function call(path,p,signed,method,tries){p=Object.assign({},p||{});method=method||'GET';tries=tries||0;
    if(stop())throw Object.assign(new Error('Abgebrochen'),{stopped:true});
    if(signed){p.timestamp=Math.round(nowF()+off);p.recvWindow=10000}
    let q=qs(p);if(signed)q+='&signature='+await hmac(q);
    const hd=key?{'X-MBX-APIKEY':key}:{};let r,last;
    const HS=o.proxy?[(/^https?:\/\//i.test(String(o.proxy).trim())?'':'https://')+String(o.proxy).trim().replace(/\/+$/,'')]:HOSTS;for(let h=0;h<HS.length;h++){const host=HS[(hostI+h)%HS.length];
      try{r=await transport(host+path+'?'+q,method,hd);hostI=(hostI+h)%HS.length;break}catch(e){last=e}}
    if(!r){const web=!(root.Capacitor&&root.Capacitor.isNativePlatform&&root.Capacitor.isNativePlatform());throw new Error(o.proxy?'Proxy nicht erreichbar. Prüfe die Adresse und ob der Worker mit dem Proxy-Code deployt ist (Test: Adresse + /api/v3/time im Browser).':web?'Binance erlaubt den Abruf aus dem Browser nicht. Nutze die Android-App oder trage in den Einstellungen unter „Proxy für Börsen“ einen eigenen Proxy ein.':'Keine Verbindung zu Binance ('+(last&&last.message||last)+')')}
    const w=parseInt(r.h['x-mbx-used-weight-1m']||'0',10);if(w)used=w;
    const j=r.j;
    if(r.status===429||r.status===418){if(tries>=3)throw new Error(MSG['-1003']);const ra=parseInt(r.h['retry-after']||'0',10);await sleep(Math.min(Math.max(ra*1000,5000),60000));return call(path,p,signed,method,tries+1)}
    if(j&&typeof j==='object'&&!Array.isArray(j)&&j.code&&j.code<0&&j.msg!==undefined){
      if(j.code===-1021&&signed&&tries<1){await sync();delete p.timestamp;return call(path,p,signed,method,tries+1)}
      const e=new Error(MSG[String(j.code)]||('Binance: '+j.msg+' ('+j.code+')'));e.code=j.code;e.api=true;throw e}
    if(r.status>=400)throw Object.assign(new Error('Binance antwortet mit Status '+r.status),{status:r.status});
    if(used>4800){prog('Warte wegen Abfragegrenze …');await sleep(20000);used=0}
    await sleep(o.pace===undefined?60:o.pace);return j}
  async function sync(){const t0=nowF(),j=await call('/api/v3/time',{},false);off=j.serverTime-(t0+nowF())/2}
  const wins=(a,b,d)=>{const L=[];for(let s=a;s<b;s+=d*DAY)L.push([s,Math.min(s+d*DAY-1,b)]);return L};
  /* optionale Abschnitte: Fehler → Warnung, nicht Abbruch */
  const warn=[],errs=[];
  const part=async(nm,f)=>{prog(nm+' …');try{return await f()}catch(e){if(e.stopped)throw e;if(e.api&&(e.code===-2015||e.code===-1022||e.code===-2014))throw e;warn.push(nm+': '+(e&&e.message||e));return null}};

  async function run(op){
    const from=op.from||Date.parse('2021-01-01T00:00:00Z'),from0=op.from0||from,CUR=Object.assign({},op.cur||{}),inc=!op.full&&Object.keys(CUR).length>0,known=new Set(op.known||[]),NC=Object.assign({},CUR),to=nowF(),R={deposits:[],withdrawals:[],fiat:[],pay:[],convert:[],dust:[],rewards:[],earnMoves:[],fills:[],bal:{},warn,coins:new Set(),syms:0};
    await sync();
    /* 1 Bestände (prüft zugleich den Schlüssel) */
    const bal={};const add=(c,v)=>{v=parseFloat(v);if(c&&v>0)bal[c]=(bal[c]||0)+v};
    prog('Bestände');const acc=await call('/api/v3/account',{omitZeroBalances:'true'},true);
    (acc.balances||[]).forEach(b=>{if(/^LD/.test(b.asset)&&b.asset.length>3)return;add(b.asset,+b.free+ +b.locked)});
    await part('Funding-Wallet',async()=>{const f=await call('/sapi/v1/asset/get-funding-asset',{},true,'POST');(f||[]).forEach(b=>add(b.asset,+b.free+ +b.locked+ +b.freeze))});
    await part('Earn-Bestände',async()=>{for(let pg=1;pg<20;pg++){const f=await call('/sapi/v1/simple-earn/flexible/position',{size:100,current:pg},true);(f.rows||[]).forEach(x=>add(x.asset,x.totalAmount));if((f.rows||[]).length<100)break}
      for(let pg=1;pg<20;pg++){const f=await call('/sapi/v1/simple-earn/locked/position',{size:100,current:pg},true);(f.rows||[]).forEach(x=>add(x.asset,x.amount));if((f.rows||[]).length<100)break}});
    for(const c in bal)bal[c]=Math.round(bal[c]*1e8)/1e8;R.bal=bal;Object.keys(bal).forEach(c=>R.coins.add(c));
    /* 2 Einzahlungen / Auszahlungen */
    if(op.parts.money!==false){
      await part('Einzahlungen',async()=>{const L=wins(from,to,90);for(let i=0;i<L.length;i++){prog('Einzahlungen '+(i+1)+'/'+L.length);const a=await call('/sapi/v1/capital/deposit/hisrec',{startTime:L[i][0],endTime:L[i][1],limit:1000,status:1},true);(a||[]).forEach(x=>{R.deposits.push(x);R.coins.add(x.coin)})}});
      await part('Auszahlungen',async()=>{const L=wins(from,to,90);for(let i=0;i<L.length;i++){prog('Auszahlungen '+(i+1)+'/'+L.length);const a=await call('/sapi/v1/capital/withdraw/history',{startTime:L[i][0],endTime:L[i][1],limit:1000,status:6},true);(a||[]).forEach(x=>{R.withdrawals.push(Object.assign({net:true},x));R.coins.add(x.coin)})}});
      await part('Euro-Ein-/Auszahlungen',async()=>{const L=wins(from,to,30);for(const ty of[0,1])for(let i=0;i<L.length;i++){prog('Euro '+(ty?'Auszahlungen ':'Einzahlungen ')+(i+1)+'/'+L.length);const f=await call('/sapi/v1/fiat/orders',{transactionType:ty,beginTime:L[i][0],endTime:L[i][1],rows:500,page:1},true);(f&&f.data||[]).forEach(x=>R.fiat.push(Object.assign({ty},x)))}});
      await part('Kartenkäufe',async()=>{const L=wins(from,to,30);for(const ty of[0,1])for(let i=0;i<L.length;i++){prog('Karten-/Bankkäufe '+(i+1)+'/'+L.length);const f=await call('/sapi/v1/fiat/payments',{transactionType:ty,beginTime:L[i][0],endTime:L[i][1],rows:500,page:1},true);(f&&f.data||[]).forEach(x=>{R.pay.push(Object.assign({ty},x));R.coins.add(x.cryptoCurrency)})}})}
    /* 3 Convert, Staub */
    if(op.parts.convert!==false){
      await part('Convert',async()=>{const L=wins(from,to,30);for(let i=0;i<L.length;i++){prog('Convert '+(i+1)+'/'+L.length);const f=await call('/sapi/v1/convert/tradeFlow',{startTime:L[i][0],endTime:L[i][1],limit:1000},true);(f&&f.list||[]).forEach(x=>{R.convert.push(x);R.coins.add(x.fromAsset);R.coins.add(x.toAsset)})}});
      await part('Kleinstbeträge (Dust)',async()=>{const L=wins(from,to,180);for(let i=0;i<L.length;i++){const f=await call('/sapi/v1/asset/dribblet',{startTime:L[i][0],endTime:L[i][1]},true);((f&&f.userAssetDribblets)||[]).forEach(x=>(x.userAssetDribbletDetails||[]).forEach(d=>{R.dust.push(Object.assign({op:x.operateTime},d));R.coins.add(d.fromAsset)}))}})}
    /* 4 Earn und Rewards */
    if(op.parts.earn!==false){
      await part('Rewards und Airdrops',async()=>{const L=wins(from,to,90);for(let i=0;i<L.length;i++){prog('Rewards '+(i+1)+'/'+L.length);const f=await call('/sapi/v1/asset/assetDividend',{startTime:L[i][0],endTime:L[i][1],limit:500},true);(f&&f.rows||[]).forEach(x=>{R.rewards.push({k:'dv',id:x.tranId||x.id,t:x.divTime,c:x.asset,q:+x.amount,info:x.enInfo||''});R.coins.add(x.asset)})}});
      await part('Simple Earn (flexibel)',async()=>{const L=wins(from,to,90);for(const ty of['REWARDS','BONUS'])for(let i=0;i<L.length;i++){prog('Earn flexibel '+(i+1)+'/'+L.length);for(let pg=1;pg<30;pg++){const f=await call('/sapi/v1/simple-earn/flexible/history/rewardsRecord',{type:ty,startTime:L[i][0],endTime:L[i][1],size:100,current:pg},true),rw=f&&f.rows||[];rw.forEach(x=>{R.rewards.push({k:'fx'+ty,id:x.asset+'|'+x.time,t:x.time,c:x.asset,q:+x.rewards,info:'Simple Earn flexibel'+(ty==='BONUS'?' (Bonus)':'')});R.coins.add(x.asset)});if(rw.length<100)break}}});
      await part('Earn: Ein- und Auszahlungen',async()=>{const L=wins(from,to,90),EP=[['flexible/history/subscriptionRecord','in','fx'],['flexible/history/redemptionRecord','out','fx'],['locked/history/subscriptionRecord','in','lk'],['locked/history/redemptionRecord','out','lk']];
        for(const [path,dir,k] of EP)for(let i=0;i<L.length;i++){prog('Earn '+(dir==='in'?'Einzahlungen ':'Auszahlungen ')+(i+1)+'/'+L.length);for(let pg=1;pg<30;pg++){const f=await call('/sapi/v1/simple-earn/'+path,{startTime:L[i][0],endTime:L[i][1],size:100,current:pg},true),rw=f&&f.rows||[];
          rw.forEach(x=>{if(x.status&&!/SUCCESS|DONE|COMPLET/i.test(x.status))return;R.earnMoves.push({k:k+dir,id:(x.purchaseId||x.redeemId||x.positionId||'')+'|'+x.asset+'|'+x.time,t:x.time,c:x.asset,q:+x.amount,dir,info:'Simple Earn '+(k==='fx'?'flexibel':'fest')+(x.lockPeriod?' '+x.lockPeriod+' Tage':'')+(x.type?' ('+x.type+')':'')});R.coins.add(x.asset)});if(rw.length<100)break}}});
      await part('Simple Earn (fest)',async()=>{const L=wins(from,to,90);for(let i=0;i<L.length;i++){prog('Earn fest '+(i+1)+'/'+L.length);for(let pg=1;pg<30;pg++){const f=await call('/sapi/v1/simple-earn/locked/history/rewardsRecord',{startTime:L[i][0],endTime:L[i][1],size:100,current:pg},true),rw=f&&f.rows||[];rw.forEach(x=>{R.rewards.push({k:'lk',id:x.positionId+'|'+x.time,t:x.time,c:x.asset,q:+x.amount,info:'Simple Earn fest'});R.coins.add(x.asset)});if(rw.length<100)break}}})}
    /* 5 Trades: nur Paare, die zu bekannten Coins passen */
    if(op.parts.trades!==false){
      const ex=await part('Handelspaare',async()=>call('/api/v3/exchangeInfo',{},false));
      if(ex&&ex.symbols){
        const info={};ex.symbols.forEach(s=>info[s.symbol]=s);
        (op.extra||[]).forEach(c=>R.coins.add(String(c).trim().toUpperCase()));
        const QUO=['USDT','BUSD','USDC','FDUSD','TUSD','EUR','BTC','ETH','BNB','TRY','USD'],done=new Set(),fillsBy=new Map();
        const cand=s=>(R.coins.has(s.baseAsset)&&(QUO.includes(s.quoteAsset)||R.coins.has(s.quoteAsset)))||(op.deep&&['EUR','USDT'].includes(s.quoteAsset))||(R.coins.has(s.quoteAsset)&&R.coins.has(s.baseAsset));
        /* Folge-Abruf: nur bekannte Paare (ab letzter Trade-ID) und Paare zu neuen Coins; sonst alles */
        const pick=()=>ex.symbols.filter(s=>!done.has(s.symbol)&&(inc?(CUR[s.symbol]!==undefined||(cand(s)&&(!known.has(s.baseAsset)||!known.has(s.quoteAsset)))):cand(s))).map(s=>s.symbol);
        for(let round=0;round<4;round++){const L=pick();if(!L.length)break;
          for(let i=0;i<L.length;i++){const sy=L[i];done.add(sy);prog('Trades '+done.size+' Paare geprüft (Runde '+(round+1)+')');
            const hasCur=inc&&CUR[sy]!==undefined;let id=hasCur?CUR[sy]+1:0,got=0,mx=-1;
            try{for(let pg=0;pg<200;pg++){const a=await call('/api/v3/myTrades',{symbol:sy,fromId:id,limit:1000},true);if(!a||!a.length)break;a.forEach(x=>{if(x.id>mx)mx=x.id;if(hasCur||x.time>=(inc?from0:from)){const s=info[sy];R.fills.push({no:String(x.orderId),t:iso(x.time),side:x.isBuyer?'BUY':'SELL',base:s.baseAsset,q:s.quoteAsset,ex:+x.qty,am:+x.quoteQty,p:+x.price,fc:x.commissionAsset,fs:+x.commission,id:x.id});got++}});id=a[a.length-1].id+1;if(a.length<1000)break}}
            catch(e){if(e.stopped)throw e;if(e.api&&e.code===-1121)continue;if(e.api&&(e.code===-2015))throw e;warn.push('Trades '+sy+': '+(e.message||e));continue}
            if(mx>=0)NC[sy]=mx;if(mx>=0){const s=info[sy];R.coins.add(s.baseAsset);R.coins.add(s.quoteAsset)}}}
        R.syms=done.size;R.cur=NC;R.inc=inc}}
    return R}
  return{run,call,sync}}
/* Rohdaten → Buchungsentwürfe (ohne EUR-Werte, est:2 = noch zu bewerten) */
function toDrafts(R,agg,opt){opt=opt||{};const P=opt.p||'bn',N=opt.n||'Binance';
  const tx=[],st={skipped:0,fiatSkip:0};
  const hxOk=h=>h&&!/^off-?chain/i.test(h)&&!/internal/i.test(h);
  for(const x of R.deposits){const h=hxOk(x.txId)?String(x.txId):'';tx.push({t:'transfer',d:iso(x.insertTime||x.completeTime),a:x.coin,as:+x.amount,b:x.coin,bs:+x.amount,eur:0,w:'',w2:'$W',url:h,src:P+'d:'+(x.id||x.txId),note:N+' Einzahlung'+(x.network?' ('+x.network+')':'')+(x.address?' von Adresse '+x.address:''),cp:x.address||undefined})}
  for(const x of R.withdrawals){const fee=+x.transactionFee||0,net=x.net?+x.amount:Math.max(0,+x.amount-fee),h=hxOk(x.txId)?String(x.txId):'';
    const t={t:'transfer',d:String(x.completeTime||x.applyTime).replace(' ','T').slice(0,19),a:x.coin,as:net,b:x.coin,bs:net,eur:0,w:'$W',w2:'',url:h,src:P+'w:'+(x.id||x.txId),note:N+' Auszahlung'+(x.network?' ('+x.network+')':'')+(x.address?' an Adresse '+x.address:''),cp:x.address||undefined};
    if(fee>0){t.fc=x.coin;t.fs=fee;t.fe=0;t.fest=2}if(x.net)t.fk=1;tx.push(t)}
  for(const x of R.fiat){if(String(x.fiatCurrency||x.currency||'').toUpperCase()!=='EUR'){st.fiatSkip++;continue}if(!/success|complet|finish/i.test(x.status||''))continue;
    const am=+(x.amount||x.indicatedAmount);if(!(am>0))continue;tx.push({t:x.ty?'aus':'ein',d:iso(x.updateTime||x.createTime),a:'€',as:am,eur:am,src:P+'f:'+x.orderNo,note:N+' Euro '+(x.ty?'Auszahlung':'Einzahlung')+(x.method?' ('+x.method+')':'')})}
  for(const x of R.pay){if(!/success|complet/i.test(x.status||''))continue;if(String(x.fiatCurrency||'').toUpperCase()!=='EUR'){st.fiatSkip++;continue}
    const src=+x.sourceAmount,fee=+x.totalFee||0,ob=+x.obtainAmount;if(!(src>0&&ob>0))continue;
    const t={d:iso(x.updateTime||x.createTime),src:P+'p:'+x.orderNo,note:N+' '+(x.ty?'Verkauf':'Kauf')+' per Karte/Bank'};
    if(!x.ty)Object.assign(t,{t:'kauf',a:'€',as:Math.max(0,src-fee),b:x.cryptoCurrency,bs:ob,eur:Math.max(0,src-fee)});
    else Object.assign(t,{t:'verkauf',a:x.cryptoCurrency,as:src,b:'€',bs:ob,eur:ob});
    if(fee>0){t.fc='EUR';t.fs=fee;t.fe=fee}tx.push(t)}
  for(const x of R.convert){if(!/success/i.test(x.orderStatus||''))continue;const a=x.fromAsset,b=x.toAsset,as=+x.fromAmount,bs=+x.toAmount;if(!(as>0&&bs>0))continue;
    const t={t:'tausch',d:iso(x.createTime),a,as,b,bs,eur:0,est:2,src:P+'c:'+x.orderId,note:N+' Convert'};
    if(a==='EUR'){t.t='kauf';t.a='€';t.eur=as;t.est=0}else if(b==='EUR'){t.t='verkauf';t.b='€';t.eur=bs;t.est=0}tx.push(t)}
  for(const x of R.dust){const as=+x.amount,bs=+x.transferedAmount;if(!(as>0&&bs>0))continue;tx.push({t:'tausch',d:iso(x.operateTime||x.op),a:x.fromAsset,as,b:'BNB',bs,eur:0,est:2,src:P+'x:'+x.transId+':'+x.fromAsset,note:N+' Kleinstbeträge → BNB'})}
  /* Rewards: gleiche Zahlung aus zwei Quellen nur einmal */
  const seen=new Set();for(const x of R.rewards.slice().sort((a,b)=>a.k==='dv'?-1:1)){if(!(x.q>0))continue;const sg=x.c+'|'+x.q+'|'+iso(x.t).slice(0,10);if(seen.has(sg)){st.skipped++;continue}seen.add(sg);
    tx.push({t:'reward',d:iso(x.t),b:x.c,bs:x.q,eur:0,est:2,tag:'Bonus Reward',src:P+'r:'+x.k+':'+x.id,note:'Quelle: '+N+' · '+(x.info||'Reward')})}
  for(const x of (R.earnMoves||[])){if(!(x.q>0))continue;const inn=x.dir==='in';tx.push({t:'transfer',d:iso(x.t),a:x.c,as:x.q,b:x.c,bs:x.q,eur:0,w:inn?'$W':'$L',w2:inn?'$L':'$W',tag:inn?'Staking':'Stop Staking',src:P+'e:'+x.k+':'+x.id,note:N+' '+x.info+(inn?' (ins Lager)':' (aus dem Lager)')})}
  const g=agg(R.fills,P,N);g.tx.forEach(t=>tx.push(t));
  tx.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  return{tx,st,agg:g.st}}
const API={create,toDrafts,hosts:HOSTS};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.BNAPI=API;
})(typeof window!=='undefined'?window:globalThis);
