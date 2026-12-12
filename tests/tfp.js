// Finanzplaner: calculations, schema migration and the read-only guard (fp-core.js, fp-data.js, fp-read.js)
const C=require('../www/fp-core.js'),D=require('../www/fp-data.js'),R=require('../www/fp-read.js');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const eq=(a,b,m)=>ok(Math.abs(a-b)<1e-9,m+' ('+a+' = '+b+')');
// intervals -> monthly value
eq(C.monatswert(100,'monatlich'),100,'monthly stays');
eq(C.monatswert(300,'quartal'),100,'quarterly / 3');
eq(C.monatswert(600,'halbjahr'),100,'half-yearly / 6');
eq(C.monatswert(1200,'jahr'),100,'yearly / 12');
eq(C.monatswert(100,'woechentlich'),433.33,'weekly * 52 / 12, rounded to cents');
eq(C.monatswert(500,'einmalig'),0,'one-off has no monthly share');
eq(C.monatswert(100,'unbekannt'),0,'unknown interval is 0');
eq(C.r2(1.005+1e-9),1.01,'rounding to cents');eq(C.r2(-2.345),-2.35,'rounding negative');
// activity window
ok(C.aktiv({start:'2026-01-01',ende:''},'2026-06-01'),'open end');
ok(!C.aktiv({start:'2026-07-01',ende:''},'2026-06-30'),'not yet started');
ok(C.aktiv({start:'2026-01-01',ende:'2026-06-30'},'2026-06-30'),'end day counts');
ok(!C.aktiv({start:'2026-01-01',ende:'2026-06-30'},'2026-07-01'),'after end');
// rules of the household book
eq(C.regelMonat({b:120,iv:12}),10,'rule 120 per 12 months = 10');eq(C.regelMonat({b:90,iv:3}),30,'rule 90 per 3 months = 30');
ok(C.ivVonMonaten(6)==='halbjahr'&&C.ivVonMonaten(5)===null,'months to interval name');
// normalisation
const p=C.normPos({name:' Miete ',betrag:-5,art:'x',iv:'kaputt',start:'kaputt',extra:{a:1}});
ok(p.name==='Miete'&&p.betrag===0&&p.art==='aus'&&p.iv==='monatlich'&&p.start===''&&p.extra.a===1&&p.id,'normPos cleans values, keeps unknown fields, adds id');
ok(C.normPos(null)===null,'normPos(null)');
// assignments
const regeln=C.regelnMap([{id:'r1',n:'Kfz-Versicherung',typ:'out',b:600,iv:12},{id:'r2',n:'Haftpflicht',typ:'out',b:60,iv:12},{id:'r3',n:'Gehalt',typ:'in',b:2500.50,iv:1},{id:'r4',n:'Pausiert',typ:'out',b:50,iv:1,a:false}]);
const ref=(id,b,iv,typ,n)=>({rid:id,b,iv,typ,n});
const vers=C.normPos({name:'Versicherungen',art:'aus',refs:[ref('r1',600,12,'out','Kfz-Versicherung'),ref('r2',60,12,'out','Haftpflicht'),ref('r9',120,12,'out','Hausrat')]});
let w=C.positionWert(vers,regeln);
eq(w.monat,50+5+10,'sum of assigned rules (deleted rule keeps remembered value)');
ok(w.teile[2].status.fehlt&&!w.teile[0].status.geaendert,'deleted rule flagged, unchanged rule fine');
const before=JSON.stringify(regeln);
regeln.r1.b=720;w=C.positionWert(vers,regeln);
eq(w.monat,60+5+10,'rule changed in the household book is followed live');ok(w.teile[0].status.geaendert,'change flagged');
ok(JSON.stringify(regeln)!==before,'(test changed the rule itself, not the planner)');regeln.r1.b=600;
const pa=C.normPos({name:'x',art:'aus',refs:[ref('r4',50,1,'out','Pausiert')]});w=C.positionWert(pa,regeln);
eq(w.monat,0,'paused rule counts 0');ok(w.teile[0].status.pausiert,'paused flagged');
ok(vers.herkunft==='regeln'&&C.normPos({name:'a'}).herkunft==='manuell','origin derived from assignments');
// summary
const items=[C.normPos({name:'Gehalt',art:'ein',refs:[ref('r3',2500.5,1,'in','Gehalt')]}),vers,
  C.normPos({name:'Spotify',art:'aus',betrag:12.99,iv:'monatlich'}),C.normPos({name:'Urlaub',art:'aus',betrag:1200,iv:'einmalig'}),
  C.normPos({name:'Zeitung',art:'aus',betrag:13,iv:'woechentlich'}),C.normPos({name:'Alt',art:'aus',betrag:99,iv:'monatlich',ende:'2025-12-31'}),
  C.normPos({name:'Bonus',art:'ein',betrag:1000,iv:'einmalig'})];
const u=C.uebersicht(items,regeln,'2026-12-11');
eq(u.ein,2500.5,'income per month');
eq(u.aus,C.r2(65+12.99+C.monatswert(13,'woechentlich')),'expenses per month = sum of the parts');
ok(u.warn===1,'one warning: Hausrat rule is missing');
eq(u.saldo,C.r2(u.ein-u.aus),'balance = income - expenses');
eq(u.einmalAus,1200,'one-off expenses separate');eq(u.einmalEin,1000,'one-off income separate');
ok(u.anzahl===6,'ended position is not counted');
const parts=items.filter(p=>C.aktiv(p,'2026-12-11')&&p.art==='aus').map(p=>C.positionWert(p,regeln).monat);
eq(parts.reduce((a,b)=>C.r2(a+b),0),u.aus,'sum of displayed parts equals the displayed total');
regeln.r2=undefined;delete regeln.r2;const u2=C.uebersicht(items,regeln,'2026-12-11');ok(u2.warn===2,'two warnings after deleting a second rule (Haftpflicht, Hausrat)');
ok(C.uebersicht([],{},'2026-12-11').saldo===0,'empty plan');
// schema
ok(D.migratePlan(null).items.length===0&&D.migratePlan('x').v===D.VER,'migratePlan on garbage');
const mp=D.migratePlan({v:0,items:[{name:'a',betrag:5},null,{name:'b'}],szenarioHinweis:'bleibt'});
ok(mp.items.length===2&&mp.szenarioHinweis==='bleibt'&&mp.v===D.VER,'migratePlan keeps unknown fields, drops broken items');
ok(D.DOCS.plan==='finanz/plan','document name');
// guard
const calls=[];const db={doc:p=>({get:async()=>{calls.push('get '+p)},set:async d=>{calls.push('set '+p)},onSnapshot:f=>{calls.push('snap '+p)}}),collection:c=>({onSnapshot:f=>calls.push('col '+c)}),sync(){},startSync(){},pending:()=>0};
const A=R.makeAccess(db);
const thr=(f)=>{try{f();return false}catch(e){return true}};
ok(!thr(()=>A.write.doc('finanz/plan').set({})),'write finanz/plan allowed');
ok(thr(()=>A.write.doc('config/main')),'write config/main refused');
ok(thr(()=>A.write.doc('monate/2026-12')),'write monate refused');
ok(thr(()=>A.write.doc('sprit/x')),'write sprit refused');
ok(thr(()=>A.write.doc('finanz/../config/main')),'path trick refused');
ok(thr(()=>A.write.doc('finanz/a/b')),'nested path refused');
ok(!thr(()=>A.read.doc('config/main')),'read config/main allowed');
ok(!thr(()=>A.read.collection('monate')),'read monate allowed');
ok(thr(()=>A.read.doc('hschnell/x'))&&thr(()=>A.read.collection('hschnell')),'quick-entry drafts not readable');
ok(thr(()=>A.read.doc('backup/h-1')),'backups not readable');
ok(!('set' in A.read.doc('config/main')),'read objects have no set');
ok(!('collection' in A.write)&&!('get' in A.write.doc('finanz/plan')),'write object offers only set');
ok(!('doc' in A)&&!('db' in A),'raw database not exposed');
console.log(fails?('FEHLER: '+fails):'ALLE TESTS OK');process.exit(fails?1:0);
