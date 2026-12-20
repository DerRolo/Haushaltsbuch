// Übersicht: Käufe eines Coins sortierbar, „weitere“ ausklappbar, schlichte Haltefrist. Braucht jsdom.
let JSDOM;try{JSDOM=require('jsdom').JSDOM}catch(e){console.log('jsdom fehlt, Test übersprungen');process.exit(0)}
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
let html=fs.readFileSync(path.join(W,'krypto.html'),'utf8');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>/vendor\//.test(f)?'':'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/g,'<\\/script>')+'</script>');
const d=new JSDOM(html,{url:'https://example.test/krypto.html',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){w.fetch=async()=>{throw new TypeError('offline')};w.scrollTo=()=>{};w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.matchMedia=w.matchMedia||(()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}))}});
setTimeout(()=>{const w=d.window;
 const day=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
 // 12 Käufe BTC in einem Wallet, unterschiedliche Mengen, alt bis neu
 w.eval(`S.wallets=[{id:'w1',n:'Gate.io EU',k:'boerse',st:'aktiv'}];S.tx=[];for(let i=0;i<12;i++)S.tx.push({i:'k'+i,t:'kauf',d:'${day(0)}'.slice(0,10).replace(/^/,'')+'T10:00:00',w:'w1',a:'€',as:100,b:'BTC',bs:0.001*(i+1),eur:100})`);
 // Datums-Staffelung: i=0 am ältesten
 w.eval(`S.tx.forEach((t,i)=>{t.d=new Date(Date.now()-(400-i*30)*864e5).toISOString().slice(0,19)})`);
 const open=()=>{w.eval("XS.add('BTC')");return w.eval("(()=>{const R=calc(S.cfg.meth),P=PXM(),o=holdings(R).ok.find(x=>x.c==='BTC');return detail(o,R,P)})()")};
 let h=open();const cnt=x=>(x.match(/class="lot"/g)||[]).length;
 ok(cnt(h)===8,'Standard: 8 Käufe sichtbar');
 ok(/12 - 8|4 weitere Käufe anzeigen/.test(h.replace(/&nbsp;/g,' ')),'Knopf „4 weitere Käufe anzeigen“');
 ok(/lsort/.test(h)&&/älteste zuerst/.test(h),'Sortierleiste vorhanden');
 const first=x=>{const m=x.match(/class="lot"><div><b>([^<]+)<\/b>/);return m&&m[1]};
 const f0=first(h);
 w.eval("LOT.r=1");h=open();ok(first(h)!==f0&&/neueste zuerst/.test(h),'Umdrehen: neueste zuerst');
 w.eval("LOT.r=0;LOT.m='m'");h=open();ok(/0[.,]001/.test(first(h)),'Menge aufsteigend: kleinster Kauf zuerst');
 w.eval("LOT.m='d';LOT.n['w1|BTC']=28");h=open();ok(cnt(h)===12&&/Weniger anzeigen/.test(h),'Ausgeklappt: alle 12, „Weniger anzeigen“');
 ok(/lf/.test(h)&&!/tag wn/.test(h),'Haltefrist als schlichter Text statt Pille');
 w.eval("LOT.n={};LOT.m='d';LOT.r=0");
 // Klick-Handler über die echte Oberfläche
 w.eval("XS.add('BTC');view='uebersicht';render()");const D=w.document,clk=sel=>{const b=D.querySelector(sel);if(b)b.click();return !!b};
 ok(clk('[data-act=lmore]'),'Klick „weitere“ gefunden');ok(D.querySelectorAll('.lot').length===12,'Klick „weitere“ zeigt alle 12');
 ok(clk('[data-act=lsort][data-m=r]')&&/neueste zuerst/.test(D.body.innerHTML),'Klick Umdrehen wirkt');
 ok(clk('[data-act=lless]')&&D.querySelectorAll('.lot').length===8,'Klick „Weniger“ klappt wieder zu');
 w.eval("LOT.n={};LOT.m='d';LOT.r=0");
 console.log(fails?'FEHLER':'ALLE TESTS OK');process.exit(fails?1:0)},600);
