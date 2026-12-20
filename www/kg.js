/* KuCoin- und Gate.io-Anbindung: nur lesende Abfragen, Schlüssel bleibt auf dem Gerät.
   Gibt Rohdaten im gleichen Format wie bn.js zurück (deposits, withdrawals, fills, bal), damit
   BNAPI.toDrafts sie in Buchungen umwandeln kann. Im Web braucht es den Proxy (siehe crypto-proxy.js). */
(function(root){
'use strict';
const DAY=864e5,iso=ms=>new Date(ms).toISOString().slice(0,19),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const enc=s=>new TextEncoder().encode(s),hex=b=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join(''),b64=b=>{let s='';new Uint8Array(b).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
const qs=p=>Object.keys(p).filter(k=>p[k]!==undefined&&p[k]!==null&&p[k]!=='').map(k=>k+'='+encodeURIComponent(p[k])).join('&');
const wins=(a,b,d)=>{const L=[];for(let s=a;s<b;s+=d*DAY)L.push([s,Math.min(s+d*DAY-1,b)]);return L};
const lower=h=>{const o={};for(const k in(h||{}))o[k.toLowerCase()]=h[k];return o};
async function transport(F,url,method,hd,body){
  const C=root.Capacitor,cap=C&&C.Plugins&&C.Plugins.CapacitorHttp,native=C&&C.isNativePlatform&&C.isNativePlatform();
  const viaCap=async()=>{const r=await cap.request(body!==undefined?{url,method,headers:hd,data:JSON.parse(body)}:{url,method,headers:hd});let d=r.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(e){}}return{status:r.status,h:lower(r.headers),j:d}};
  if(native&&cap)return viaCap();
  try{const r=await F(url,body!==undefined?{method,headers:hd,body}:{method,headers:hd});let j=null;try{j=await r.json()}catch(e){}const h={};if(r.headers&&r.headers.forEach)r.headers.forEach((v,k)=>h[k.toLowerCase()]=v);return{status:r.status,h,j}}
  catch(e){if(cap)return viaCap();throw e}}
function setup(o,def,pfx,name){
  const subtle=o.subtle||(root.crypto&&root.crypto.subtle),F=o.fetch||(root.fetch&&root.fetch.bind(root)),now=o.now||Date.now,prog=o.onProg||(()=>{}),stop=o.stop||(()=>false);
  const px=String(o.proxy||'').trim(),base=px?(/^https?:\/\//i.test(px)?'':'https://')+px.replace(/\/+$/,'')+pfx:def;
  const web=()=>!(root.Capacitor&&root.Capacitor.isNativePlatform&&root.Capacitor.isNativePlatform());
  async function get(path,q,hd,tries){tries=tries||0;if(stop())throw Object.assign(new Error('Abgebrochen'),{stopped:true});
    let r;try{r=await transport(F,base+path+(q?'?'+q:''),'GET',hd)}catch(e){throw new Error(px?'Proxy nicht erreichbar. Prüfe die Adresse und ob der Worker mit dem neuen Proxy-Code (Version mit '+name+') deployt ist.':(web()?name+' lässt im Browser keine direkte Abfrage zu. Nutze die App (APK) oder trage in den Einstellungen unter „Proxy für Börsen“ einen Proxy ein.':'Keine Verbindung zu '+name+' ('+(e&&e.message||e)+').'))}
    if(r.status===429){if(tries>=3)throw new Error(name+': zu viele Abfragen. Bitte in ein paar Minuten nochmal.');await sleep(Math.min(Math.max(parseInt(r.h['retry-after']||'0',10)*1000,4000),30000));return get(path,q,hd,tries+1)}
    await sleep(o.pace===undefined?120:o.pace);return r}
  async function post(path,body,hd,tries){tries=tries||0;if(stop())throw Object.assign(new Error('Abgebrochen'),{stopped:true});
    let r;try{r=await transport(F,base+path,'POST',Object.assign({'Content-Type':'application/json',Accept:'application/json'},hd||{}),JSON.stringify(body))}catch(e){throw new Error(px?'Proxy nicht erreichbar. Prüfe die Adresse und ob der Worker mit dem neuen Proxy-Code (Version mit '+name+') deployt ist.':(web()?name+' lässt im Browser keine direkte Abfrage zu. Nutze die App (APK) oder trage in den Einstellungen unter „Proxy für Börsen“ einen Proxy ein.':'Keine Verbindung zu '+name+' ('+(e&&e.message||e)+').'))}
    if(r.status===429||(r.j&&r.j.code===10006)){if(tries>=4)throw new Error(name+': zu viele Abfragen. Bitte in ein paar Minuten nochmal.');await sleep(2500*(tries+1));return post(path,Object.assign({},body,{nonce:Date.now()}),hd,tries+1)}
    await sleep(o.pace===undefined?120:o.pace);return r}
  return{subtle,now,prog,get,post,base}}
const part=(warn,prog)=>async(nm,f)=>{prog(nm+' …');try{return await f()}catch(e){if(e.stopped||e.fatal)throw e;warn.push(nm+': '+(e&&e.message||e));return null}};

/* ---------- KuCoin ---------- */
const KCM={'400003':'KuCoin: Der API-Schlüssel existiert nicht. Prüfe den Schlüssel.','400004':'KuCoin: Die Passphrase stimmt nicht. Das ist das Passwort, das du beim Anlegen des API-Schlüssels vergeben hast.','400005':'KuCoin: Die Signatur stimmt nicht. Prüfe Secret und Passphrase.','400006':'KuCoin: Die IP-Adresse ist beim Schlüssel nicht freigegeben.','400007':'KuCoin: Dem Schlüssel fehlen Rechte (General/Lesen).','400002':'KuCoin: Zeitstempel ungültig. Prüfe die Uhrzeit des Geräts.'};
function createKC(o){
  const key=String(o.key||'').trim(),sec=String(o.secret||'').trim(),pass=String(o.pass||'').trim(),E=setup(o,'https://api.kucoin.com','/kc','KuCoin');let off=0,kp=null;
  const mac=async s=>{if(!kp)kp=E.subtle.importKey('raw',enc(sec),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(await E.subtle.sign('HMAC',await kp,enc(s)))};
  async function call(path,p,signed){const q=qs(p||{}),rp=path+(q?'?'+q:''),hd={Accept:'application/json'};
    if(signed){const ts=String(Math.round(E.now()+off));Object.assign(hd,{'KC-API-KEY':key,'KC-API-SIGN':await mac(ts+'GET'+rp),'KC-API-TIMESTAMP':ts,'KC-API-PASSPHRASE':await mac(pass),'KC-API-KEY-VERSION':'2'})}
    const r=await E.get(path,q,hd),j=r.j;
    if(j&&j.code&&String(j.code)!=='200000'){const c=String(j.code);if(c==='400002'&&signed&&!call.tr){call.tr=1;await sync();const x=await call(path,p,signed);call.tr=0;return x}const e=new Error(KCM[c]||('KuCoin: '+(j.msg||j.code)+' ('+c+')'));e.api=true;e.code=c;if(KCM[c])e.fatal=true;throw e}
    if(r.status>=400)throw Object.assign(new Error('KuCoin antwortet mit Status '+r.status),{status:r.status,fatal:r.status===401||r.status===403});
    if(!j)throw new Error('KuCoin: leere Antwort (Status '+r.status+')');return j.data}
  async function sync(){const t0=E.now(),j=await call('/api/v1/timestamp',{},false);if(j)off=+j-(t0+E.now())/2}
  async function pages(path,p,size){const out=[];for(let pg=1;pg<60;pg++){const d=await call(path,Object.assign({},p,{currentPage:pg,pageSize:size}),true),it=(d&&d.items)||[];out.push(...it);if(!d||pg>=(d.totalPage||1))break}return out}
  async function run(op){const from=op.from||Date.parse('2021-01-01T00:00:00Z'),to=E.now(),warn=[],pt=part(warn,E.prog),R={deposits:[],withdrawals:[],fiat:[],pay:[],convert:[],dust:[],rewards:[],fills:[],bal:{},warn,coins:new Set(),syms:0};
    if(!key||!sec||!pass)throw Object.assign(new Error('KuCoin braucht Schlüssel, Secret und Passphrase.'),{fatal:true});
    await sync();E.prog('Bestände');
    const acc=await call('/api/v1/accounts',{},true),hf=[];
    (acc||[]).forEach(a=>{const v=parseFloat(a.balance);if(a.currency&&v>0){R.bal[a.currency]=(R.bal[a.currency]||0)+v;R.coins.add(a.currency);if(a.type==='trade_hf')hf.push(a.currency)}});
    for(const c in R.bal)R.bal[c]=Math.round(R.bal[c]*1e8)/1e8;
    if(hf.length)warn.push('KuCoin: Im HF-Handelskonto liegen Coins ('+hf.slice(0,5).join(', ')+'). Dessen Trades werden noch nicht abgefragt; der Bestandscheck zeigt Abweichungen.');
    if(op.parts.money!==false){
      await pt('Einzahlungen',async()=>{const L=wins(from,to,90);for(let i=0;i<L.length;i++){E.prog('Einzahlungen '+(i+1)+'/'+L.length);(await pages('/api/v1/deposits',{startAt:L[i][0],endAt:L[i][1],status:'SUCCESS'},500)).forEach(x=>{R.deposits.push({coin:x.currency,amount:x.amount,insertTime:x.updatedAt||x.createdAt,txId:x.isInner?'':String(x.walletTxId||'').split('@')[0],id:String(x.walletTxId||x.createdAt),network:x.chain});R.coins.add(x.currency)})}});
      await pt('Auszahlungen',async()=>{const L=wins(from,to,90);for(let i=0;i<L.length;i++){E.prog('Auszahlungen '+(i+1)+'/'+L.length);(await pages('/api/v1/withdrawals',{startAt:L[i][0],endAt:L[i][1],status:'SUCCESS'},500)).forEach(x=>{const fee=+x.fee||0;R.withdrawals.push({coin:x.currency,amount:String((+x.amount||0)+fee),transactionFee:fee,completeTime:iso(x.updatedAt||x.createdAt),applyTime:iso(x.createdAt),txId:x.isInner?'':String(x.walletTxId||'').split('@')[0],id:String(x.id||x.walletTxId||x.createdAt),network:x.chain});R.coins.add(x.currency)})}})}
    if(op.parts.trades!==false){const lim=to-360*DAY,f2=Math.max(from,lim);if(from<lim)warn.push('KuCoin liefert Trades nur für das letzte Jahr. Ältere Trades fehlen und müssen anders eingetragen werden.');
      await pt('Trades',async()=>{const L=wins(f2,to,7);for(let i=0;i<L.length;i++){E.prog('Trades '+(i+1)+'/'+L.length);(await pages('/api/v1/fills',{startAt:L[i][0],endAt:L[i][1]},500)).forEach(x=>{const [b,q]=String(x.symbol).split('-');if(!b||!q)return;R.fills.push({no:String(x.orderId),t:iso(x.createdAt),side:String(x.side).toUpperCase()==='BUY'?'BUY':'SELL',base:b,q,ex:+x.size,am:+x.funds,p:+x.price,fc:x.feeCurrency,fs:+x.fee,id:String(x.tradeId)});R.coins.add(b);R.coins.add(q)})}})}
    warn.push('KuCoin: Staking, Earn und Rewards werden noch nicht abgefragt.');return R}
  return{run,call,sync}}

/* ---------- Gate.io ---------- */
const FIAT=/^(EUR|USD|GBP|CHF)$/;
/* Spot-Kontobuch-Zeile = Bank-Ein-/Auszahlung? Gate nennt sie je nach Version "dw", "deposit", "withdraw" oder schreibt es in den Text. Handel, Gebühren, Umbuchungen und Earn zählen nie. */
const GTLEDGER=x=>{const s=[x.code,x.type,x.text].map(v=>String(v||'').toLowerCase()).join(' ');return /(^|[^a-z])(dw|deposit|withdraw|withdrawal|fiat|sepa|bank)([^a-z]|$)/.test(s)&&!/trade|fee|rebate|commission|bonus|earn|stak|margin|futures|delivery|option|sub_account|convert|dust/.test(s)};
const GTM={INVALID_KEY:'Gate.io: Der API-Schlüssel ist ungültig.',INVALID_SIGNATURE:'Gate.io: Die Signatur stimmt nicht. Prüfe das Secret.',REQUEST_EXPIRED:'Gate.io: Zeitstempel abgelaufen. Prüfe die Uhrzeit des Geräts.',FORBIDDEN:'Gate.io: Dem Schlüssel fehlen Rechte (Lesen) oder die IP ist nicht freigegeben.',IP_FORBIDDEN:'Gate.io: Die IP-Adresse ist beim Schlüssel nicht freigegeben.',READ_ONLY:'Gate.io: Schlüssel ist nur zum Lesen (das ist richtig).'};
function createGT(o,eu){
  /* eu=true: Gate.io EU is a separate entity with its own host, accounts and keys (keys of one do not work on the other) */
  const name0=eu?'Gate.io EU':'Gate.io',key=String(o.key||'').trim(),sec=String(o.secret||'').trim(),E=setup(o,eu?'https://api.gateeu.com':'https://api.gateio.ws',eu?'/ge':'/gt',name0);let off=0,kp=null;
  const mac=async s=>{if(!kp)kp=E.subtle.importKey('raw',enc(sec),{name:'HMAC',hash:'SHA-512'},false,['sign']);return hex(await E.subtle.sign('HMAC',await kp,enc(s)))};
  async function call(path,p,signed){const q=qs(p||{}),full='/api/v4'+path,hd={Accept:'application/json'};
    if(!signed&&eu)hd.Timestamp=String(Math.round(E.now()/1000)); /* Gate EU rejects even public calls without a Timestamp header */
    if(signed){const ts=String(Math.round((E.now()+off)/1000)),bh=hex(await E.subtle.digest('SHA-512',enc('')));Object.assign(hd,{KEY:key,Timestamp:ts,SIGN:await mac('GET\n'+full+'\n'+q+'\n'+bh+'\n'+ts)})}
    const r=await E.get('/api/v4'+path,q,hd),j=r.j;
    if(j&&!Array.isArray(j)&&typeof j==='object'&&j.label){const e=new Error(GTM[j.label]?GTM[j.label]+(j.message?' (Antwort der Börse: '+String(j.message).slice(0,160)+')':''):('Gate.io: '+(j.message||j.label)+' ('+j.label+')'));e.api=true;e.code=j.label;if(GTM[j.label])e.fatal=true;throw e}
    if(r.status>=400)throw Object.assign(new Error('Gate.io antwortet mit Status '+r.status),{status:r.status,fatal:r.status===401||r.status===403});
    return j}
  async function sync(){try{const t0=E.now(),j=await call('/spot/time',{},false);if(j&&j.server_time)off=+j.server_time-(t0+E.now())/2}catch(e){if(e&&e.stopped)throw e;off=0}} /* time sync is optional: continue with offset 0, the signed calls report real errors */
  async function list(path,p,lim,maxp){const out=[];for(let pg=0;pg<(maxp||60);pg++){const a=await call(path,Object.assign({},p,{limit:lim,offset:pg*lim}),true);if(!Array.isArray(a))break;out.push(...a);if(a.length<lim)break}return out}
  async function run(op){const from=op.from||Date.parse('2021-01-01T00:00:00Z'),to=E.now(),warn=[],pt=part(warn,E.prog),R={deposits:[],withdrawals:[],fiat:[],pay:[],convert:[],dust:[],rewards:[],fills:[],bal:{},warn,coins:new Set(),syms:0},sec1=ms=>Math.floor(ms/1000);
    if(!key||!sec)throw Object.assign(new Error('Gate.io braucht Schlüssel und Secret.'),{fatal:true});
    await sync();E.prog('Bestände');
    const acc=await call('/spot/accounts',{},true);
    (acc||[]).forEach(a=>{const v=(parseFloat(a.available)||0)+(parseFloat(a.locked)||0);if(a.currency&&v>0){R.bal[a.currency]=Math.round(v*1e8)/1e8;R.coins.add(a.currency)}});
    let nFiatIn=0;const DG={dep:0,depE:0,wd:0,wdE:0,led:0,codes:new Map(),err:[]};
    if(op.parts.money!==false){
      /* Euro (und andere Fiat-Währungen) sind keine Coins: sie gehen als Fiat-Zahlung (R.fiat) durch, wie bei Binance und Crypto.com, und werden als Euro-Einzahlung gebucht, nicht als Transfer eines Coins „EUR“ */
      await pt('Einzahlungen',async()=>{const L=wins(from,to,30);for(let i=0;i<L.length;i++){E.prog('Einzahlungen '+(i+1)+'/'+L.length);(await list('/wallet/deposits',{from:sec1(L[i][0]),to:sec1(L[i][1])},500,20)).forEach(x=>{DG.dep++;if(FIAT.test(x.currency||''))DG.depE++;if(x.status&&x.status!=='DONE')return;if(FIAT.test(x.currency||'')){R.fiat.push({currency:x.currency,amount:+x.amount,status:'success',ty:0,updateTime:(+x.timestamp||0)*1000,orderNo:String(x.id),method:'SEPA/Bank'});nFiatIn++;return}R.deposits.push({coin:x.currency,amount:x.amount,insertTime:(+x.timestamp||0)*1000,txId:/^(GATE|internal|off)/i.test(x.txid||'')?'':x.txid,id:String(x.id),network:x.chain});R.coins.add(x.currency)})}});
      await pt('Auszahlungen',async()=>{const L=wins(from,to,30);for(let i=0;i<L.length;i++){E.prog('Auszahlungen '+(i+1)+'/'+L.length);(await list('/wallet/withdrawals',{from:sec1(L[i][0]),to:sec1(L[i][1])},500,20)).forEach(x=>{DG.wd++;if(FIAT.test(x.currency||''))DG.wdE++;if(x.status&&x.status!=='DONE')return;if(FIAT.test(x.currency||'')){R.fiat.push({currency:x.currency,amount:+x.amount,status:'success',ty:1,updateTime:(+x.timestamp||0)*1000,orderNo:String(x.id),method:'SEPA/Bank'});return}const fee=+x.fee||0;R.withdrawals.push({coin:x.currency,amount:String(+x.amount||0),transactionFee:fee,completeTime:iso((+x.timestamp||0)*1000),applyTime:iso((+x.timestamp||0)*1000),txId:/^(GATE|internal|off)/i.test(x.txid||'')?'':x.txid,id:String(x.id),network:x.chain});R.coins.add(x.currency)})}});
      /* Bank-Einzahlungen (SEPA) liefert Gate nicht über /wallet/deposits (bei Gate EU belegt: Einzahlung fehlte, Bestand stimmte). Sie stehen als Zeile im Spot-Kontobuch. Dort alle Euro-Zeilen lesen: Ein-/Auszahlung erkennt GTLEDGER an Code, Typ und Text. Alles andere (Käufe, Gebühren) steckt schon in den Trades. Was nicht erkannt wird und kein Trade ist, steht als Warnung im Sync, damit man sieht, was Gate dort liefert. */
      await pt('Euro-Kontobuch',async()=>{const seen=new Map(),L=wins(Math.max(from,Date.parse('2021-01-01T00:00:00Z')),to,30);let n=0;
        for(let i=0;i<L.length;i++){E.prog('Euro-Kontobuch '+(i+1)+'/'+L.length);const a=[];for(let pg=1;pg<40;pg++){const b=await call('/spot/account_book',{currency:'EUR',from:sec1(L[i][0]),to:sec1(L[i][1]),limit:500,page:pg},true);if(!Array.isArray(b)||!b.length)break;a.push(...b);if(b.length<500)break}
          a.forEach(x=>{DG.led++;{const g0=[x.code,x.type].map(v=>String(v||'?')).join('/'),d=DG.codes.get(g0)||{n:0,sum:0};d.n++;d.sum+=(+x.change||0);DG.codes.set(g0,d)}const c=+x.change||0;if(!c||!x.id)return;const k=GTLEDGER(x);let t=+x.time_ms||+x.time||0;if(t&&t<1e12)t*=1000;
            if(k){const ty=c>0?0:1,am=Math.abs(c);if(R.fiat.some(f=>f.ty===ty&&Math.abs(f.amount-am)<1e-6&&Math.abs((f.updateTime||0)-t)<3*DAY))return;R.fiat.push({currency:'EUR',amount:am,status:'success',ty,updateTime:t,orderNo:'ab'+x.id,method:'SEPA/Bank'});if(ty===0)nFiatIn++;n++;return}
            const g=String(x.code||x.type||'?').toLowerCase();if(/trade|fee/.test(g))return;const s=seen.get(g)||{n:0,sum:0};s.n++;s.sum+=c;seen.set(g,s)})}
        if(seen.size)warn.push(name0+': Im Euro-Kontobuch stehen Bewegungen, die ich nicht als Bank-Ein-/Auszahlung erkannt habe (Code: Anzahl, Summe): '+[...seen].map(([g,s])=>g+': '+s.n+', '+(Math.round(s.sum*100)/100)+' €').join(' · ')+'. Fehlt dir noch eine Einzahlung, schick mir diese Zeile.')})}
    if(op.parts.trades!==false)await pt('Trades',async()=>{const L=wins(from,to,30);for(let i=0;i<L.length;i++){E.prog('Trades '+(i+1)+'/'+L.length);const a=[];for(let pg=1;pg<60;pg++){const b=await call('/spot/my_trades',{from:sec1(L[i][0]),to:sec1(L[i][1]),limit:1000,page:pg},true);if(!Array.isArray(b)||!b.length)break;a.push(...b);if(b.length<1000)break}
      a.forEach(x=>{const [b,q]=String(x.currency_pair).split('_');if(!b||!q)return;const ex=+x.amount,p=+x.price;R.fills.push({no:String(x.order_id),t:iso(+x.create_time_ms||(+x.create_time*1000)),side:String(x.side).toLowerCase()==='buy'?'BUY':'SELL',base:b,q,ex,am:ex*p,p,fc:x.fee_currency,fs:+x.fee,id:String(x.id)});R.coins.add(b);R.coins.add(q)})}});
    if(op.parts.money!==false&&(R.bal.EUR||0)>0.005&&!nFiatIn)warn.push(name0+': Auf der Börse liegt Euro-Guthaben, aber die Schnittstelle hat weder in den Einzahlungen noch im Euro-Kontobuch eine Euro-Einzahlung geliefert. Importiere sie bei Bedarf per CSV (Spot-Kontobuch). Der Bestandscheck zeigt die Differenz bis dahin.');
    if(op.parts.money!==false)warn.push(name0+' Diagnose: Einzahlungen '+DG.dep+' (davon Euro '+DG.depE+'), Auszahlungen '+DG.wd+' (davon Euro '+DG.wdE+'), Euro-Kontobuch '+DG.led+' Zeilen'+(DG.codes.size?' [Code/Typ: Anzahl, Summe] '+[...DG.codes].map(([g,d])=>g+': '+d.n+', '+(Math.round(d.sum*100)/100)).join(' · '):'')+', als Euro-Zahlung erkannt '+R.fiat.filter(f=>/^(EUR)$/.test(f.currency)).length+'.');
    warn.push('Gate.io: Earn, Staking, Rewards und Futures werden noch nicht abgefragt.');return R}
  return{run,call,sync}}


/* ---------- Crypto.com (Exchange-API v1, nur Lesen) ---------- */
const CDM={'40101':'Crypto.com: Schlüssel oder Secret stimmen nicht (Authentifizierung fehlgeschlagen).','40102':'Crypto.com: Zeitstempel ungültig. Prüfe die Uhrzeit des Geräts.','40103':'Crypto.com: Die IP-Adresse ist beim Schlüssel nicht freigegeben.','10002':'Crypto.com: Keine Berechtigung. Prüfe die Rechte des Schlüssels (Lesen).','10003':'Crypto.com: Die IP-Adresse ist beim Schlüssel nicht freigegeben.','40001':'Crypto.com: Ungültige Anfrage (Parameter).'};
const cdStr=v=>v===null||v===undefined?'null':Array.isArray(v)?v.map(cdStr).join(''):typeof v==='object'?Object.keys(v).sort().map(k=>k+cdStr(v[k])).join(''):String(v);
function createCD(o){
  const key=String(o.key||'').trim(),sec=String(o.secret||'').trim(),E=setup(o,'https://api.crypto.com/exchange/v1','/cd','Crypto.com');let kp=null,seq=0;
  const mac=async s=>{if(!kp)kp=E.subtle.importKey('raw',enc(sec),{name:'HMAC',hash:'SHA-256'},false,['sign']);return hex(await E.subtle.sign('HMAC',await kp,enc(s)))};
  async function call(method,params){params=params||{};const id=Math.floor(E.now())%1e9*10+(seq++%10),nonce=Math.round(E.now());
    const body={id,method,api_key:key,params,nonce};body.sig=await mac(method+id+key+cdStr(params)+nonce);
    const r=await E.post('/'+method,body,{}),j=r.j;
    if(j&&j.code!==undefined&&Number(j.code)!==0){const c=String(j.code);const e=new Error(CDM[c]||('Crypto.com: '+(j.message||j.msg||'Fehler')+' ('+c+')'));e.api=true;e.code=c;if(CDM[c])e.fatal=true;throw e}
    if(r.status>=400)throw Object.assign(new Error('Crypto.com antwortet mit Status '+r.status),{status:r.status,fatal:r.status===401||r.status===403});
    if(!j)throw new Error('Crypto.com: leere Antwort (Status '+r.status+')');return j.result||{}}
  async function hist(method,list,from,to,days){const out=[];const L=wins(from,to,days);for(let i=0;i<L.length;i++){E.prog(method.replace('private/get-','').replace('-history','')+' '+(i+1)+'/'+L.length);for(let pg=0;pg<50;pg++){const d=await call(method,{start_ts:L[i][0],end_ts:L[i][1],page_size:200,page:pg}),a=d[list]||[];out.push(...a);if(a.length<200)break}}return out}
  async function trades(from,to,step){const out=[],seen=new Set(),L=wins(from,to,step);for(let i=0;i<L.length;i++){E.prog('Trades '+(i+1)+'/'+L.length);let end=L[i][1];for(let n=0;n<200;n++){const d=await call('private/get-trades',{start_time:L[i][0],end_time:end,limit:100}),a=d.data||[];let add=0;a.forEach(x=>{const k=String(x.trade_id||x.trade_match_id||x.create_time_ns||x.create_time);if(!seen.has(k)){seen.add(k);out.push(x);add++}});if(a.length<100||!add)break;end=Math.min.apply(null,a.map(x=>+x.create_time||end))-1;if(end<L[i][0])break}}return out}
  async function run(op){const from=op.from||Date.parse('2021-01-01T00:00:00Z'),to=E.now(),warn=[],pt=part(warn,E.prog),R={deposits:[],withdrawals:[],fiat:[],pay:[],convert:[],dust:[],rewards:[],fills:[],bal:{},warn,coins:new Set(),syms:0};
    if(!key||!sec)throw Object.assign(new Error('Crypto.com braucht Schlüssel und Secret (Exchange-API).'),{fatal:true});
    E.prog('Bestände');const b=await call('private/user-balance',{});
    ((b.data||[])[0]&&(b.data[0].position_balances)||[]).forEach(a=>{const v=parseFloat(a.quantity);if(a.instrument_name&&v>0){R.bal[a.instrument_name]=Math.round(((R.bal[a.instrument_name]||0)+v)*1e8)/1e8;R.coins.add(a.instrument_name)}});
    if(op.parts.money!==false){
      await pt('Einzahlungen',async()=>{(await hist('private/get-deposit-history','deposit_list',from,to,90)).forEach(x=>{if(String(x.status)!=='1')return;if(/^(EUR|USD|GBP|CHF)$/.test(x.currency)){R.fiat.push({currency:x.currency,amount:+x.amount,status:'success',ty:0,updateTime:+x.create_time||0,orderNo:String(x.id||x.create_time),method:'SEPA/Bank'});return}R.deposits.push({coin:x.currency,amount:String(x.amount),insertTime:+x.create_time||0,txId:/^(internal|off)/i.test(x.txid||'')?'':String(x.txid||''),id:String(x.id||x.txid||x.create_time),network:x.network_id});R.coins.add(x.currency)})});
      await pt('Auszahlungen',async()=>{(await hist('private/get-withdrawal-history','withdrawal_list',from,to,90)).forEach(x=>{if(String(x.status)!=='5')return;const fee=+x.fee||0;if(/^(EUR|USD|GBP|CHF)$/.test(x.currency)){R.fiat.push({currency:x.currency,amount:+x.amount,status:'success',ty:1,updateTime:+x.create_time||0,orderNo:String(x.id||x.create_time),method:'SEPA/Bank'});return}R.withdrawals.push({coin:x.currency,amount:String((+x.amount||0)+fee),transactionFee:fee,completeTime:iso(+x.create_time||0),applyTime:iso(+x.create_time||0),txId:/^(internal|off)/i.test(x.txid||'')?'':String(x.txid||''),id:String(x.id||x.txid||x.create_time),network:x.network_id});R.coins.add(x.currency)})})}
    if(op.parts.trades!==false)await pt('Trades',async()=>{let a;try{a=await trades(from,to,30)}catch(e){if(e.stopped||e.fatal||!e.api)throw e;a=await trades(from,to,1)}
      a.forEach(x=>{const [bs,q]=String(x.instrument_name||'').split('_');if(!bs||!q||/PERP|-/.test(x.instrument_name))return;const ex=+x.traded_quantity,p=+x.traded_price;R.fills.push({no:String(x.order_id),t:iso(+x.create_time||0),side:String(x.side).toUpperCase()==='BUY'?'BUY':'SELL',base:bs,q,ex,am:ex*p,p,fc:x.fee_instrument_name,fs:Math.abs(+x.fees||0),id:String(x.trade_id||x.trade_match_id)});R.coins.add(bs);R.coins.add(q)})});
    warn.push('Crypto.com: Gilt nur für das Exchange-Konto (die Crypto.com App hat keine API). Earn, Staking, Rewards, Karte und Futures werden nicht abgefragt.');return R}
  return{run,call}}

const createGE=o=>createGT(o,true);
const API={createKC,createGT,createGE,createCD};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else{root.KCAPI={create:createKC};root.GTAPI={create:createGT};root.GEAPI={create:createGE};root.CDAPI={create:createCD}}
})(typeof window!=='undefined'?window:globalThis);
