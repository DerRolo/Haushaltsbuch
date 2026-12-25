// Finanzplaner: Ziele, Kredite, Steuern, Sparplan, Szenarien, Machbarkeit, Soll-Ist, Erinnerungen (reine Rechenlogik)
const K=require('../www/fp-calc.js'),C=require('../www/fp-core.js'),R=require('../www/fp-rules.js');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};const near=(a,b,e)=>Math.abs(a-b)<=(e||0.011);
const H='2026-12-25';
// Ziele
let z=K.normZiel({name:'Urlaub',ziel:1200,gespart:0,termin:'2027-12-25'});let s=K.zielStatus(z,H);
ok(s.status==='ok'&&s.monate===12&&s.rate===100&&s.pct===0,'Ziel: 1200 € in 12 Monaten = 100 €/Monat');
s=K.zielStatus(K.normZiel({ziel:1000,gespart:250,termin:'2027-06-10'}),H);ok(s.rest===750&&s.monate===6&&s.rate===125,'Ziel: Restmonat zählt voll (6 Monate, 125 €)');
ok(K.zielStatus(K.normZiel({ziel:100,gespart:100,termin:'2027-01-01'}),H).status==='erreicht','Ziel erreicht');
ok(K.zielStatus(K.normZiel({ziel:100,gespart:10,termin:'2026-12-01'}),H).status==='ueberfaellig','Ziel überfällig');
ok(K.zielStatus(K.normZiel({ziel:100,gespart:10}),H).status==='ohneTermin','Ziel ohne Termin: keine Rate');
ok(K.notgroschen(2000)===6000,'Notgroschen = 3 Monatsausgaben');
// Kredit
ok(K.kreditRate(10000,6,12)===860.66,'Kreditrate 10.000 € / 6 % / 12 Monate = 860,66 €');
ok(K.kreditRate(1200,0,12)===100,'Kreditrate ohne Zins');
let kp=K.kreditPlan(10000,6,{monate:12});ok(kp.ok&&kp.monate===12&&near(kp.zinsen,327.97,0.2)&&kp.jahre.length===1&&near(kp.jahre[0].rest,0,0.01),'Tilgungsplan 12 Monate: Zinsen ≈ 327,97 €, Restschuld 0');
kp=K.kreditPlan(10000,6,{rate:860.66,sonder:100});ok(kp.ok&&kp.monate<12,'Sondertilgung verkürzt die Laufzeit');
ok(!K.kreditPlan(100000,6,{rate:100}).ok,'Rate unter den Zinsen wird erkannt');
const kr=K.normKredit({name:'Auto',betrag:12000,zins:5,monate:48,start:'2026-06-15'});const rh=K.kreditRestHeute(kr,H);ok(rh.monate===6&&rh.rest<12000&&rh.rest>9000,'Restschuld heute nach 6 Raten');
// Steuer
ok(near(K.kestFaktor(0)*100,26.375,1e-9),'Steuerfaktor ohne Kirche = 26,375 %');
ok(near(K.kestFaktor(0.09)*100,27.995,0.001),'Steuerfaktor mit 9 % Kirche ≈ 27,995 %');
let t=K.kapitalSteuer(3000,{fonds:'aktien',veranlagung:'einzel',kirche:0});ok(t.steuerpflichtig===2100&&t.zuVersteuern===1100&&t.steuer===290.13,'Steuer: 3.000 € Gewinn, Aktienfonds, 1.000 € Pauschbetrag → 290,13 €');
t=K.kapitalSteuer(500,{fonds:'sonst',veranlagung:'einzel'});ok(t.steuer===0&&t.pauschGenutzt===500,'Unter dem Pauschbetrag keine Steuer');
t=K.kapitalSteuer(3000,{fonds:'sonst',veranlagung:'zusammen'});ok(t.zuVersteuern===1000,'Zusammenveranlagung: 2.000 € Pauschbetrag');
t=K.kapitalSteuer(3000,{fonds:'sonst',pauschGenutzt:1000});ok(t.zuVersteuern===3000,'Pauschbetrag schon aufgebraucht');
ok(K.kaufkraft(1000,2,10).real===820.35&&K.kaufkraft(1000,2,10).noetig===1218.99,'Kaufkraft: 1.000 € in 10 Jahren bei 2 % Inflation');
// Sparplan
let sp=K.sparplan({start:1000,rate:100,jahre:10,rendite:0,ter:0});ok(sp.brutto===13000&&sp.eingezahlt===13000&&sp.steuer===0&&sp.monate===120&&sp.verlauf.length===10,'Sparplan ohne Rendite: 13.000 €, keine Steuer');
sp=K.sparplan({start:0,rate:100,jahre:10,rendite:5,ter:0.2,fonds:'aktien',infl:2});ok(sp.brutto>15000&&sp.brutto<16500&&sp.gewinn>0&&sp.steuer>=0&&sp.netto<=sp.brutto&&sp.real<sp.netto,'Sparplan mit Rendite: plausibel, real < netto < brutto');
ok(near(K.sparplan({rate:100,jahre:1,rendite:12,ter:0}).brutto,1200+((Math.pow(1.12,1/12)-1)*0)+K.sparplan({rate:100,jahre:1,rendite:12,ter:0}).gewinn,0.05),'Sparplan: Summe = Einzahlungen + Gewinn');
sp=K.sparplan({rate:100,jahre:2,rendite:0,dynamik:10});ok(sp.eingezahlt===100*12+110*12,'Dynamik 10 % pro Jahr erhöht die Rate');
// Szenario + Machbarkeit
const items=[C.normPos({id:'g',name:'Gehalt',art:'ein',betrag:3000,iv:'monatlich'}),C.normPos({id:'m',name:'Miete',art:'aus',betrag:1000,iv:'monatlich'}),C.normPos({id:'a',name:'Abo',art:'aus',betrag:20,iv:'monatlich'})];
let sz=K.normSzenario({name:'Mehr Gehalt',aend:[{pid:'g',pct:10},{pid:'a',weg:true}],neu:[{name:'Sparplan',art:'aus',betrag:200,iv:'monatlich'}]});
let su=K.szenarioUebersicht(items,sz,{},H);ok(su.ein===3300&&su.aus===1200&&su.saldo===2100,'Szenario: +10 % Gehalt, Abo weg, 200 € neu → Saldo 2.100 €');
ok(C.uebersicht(items,{},H).saldo===1980,'Basis-Plan unverändert (1.980 €)');
const ex={ziele:[K.normZiel({id:'z1',name:'Urlaub',ziel:1200,termin:'2027-12-25'})],ruecklagen:[K.normRuecklage({id:'r1',name:'Auto',betrag:100,soll:1000,monat:50})],kredite:[K.normKredit({id:'k1',name:'Kredit',betrag:1200,zins:0,monate:12,start:'2026-12-01',rate:100})]};
let mb=K.machbarkeit(1980,ex,H);ok(mb.summe===250&&mb.frei===1730&&mb.ok&&mb.posten.length===3,'Machbarkeit: 1.980 − (100+50+100) = 1.730 € frei');
ex.ziele[0].imPlan=true;mb=K.machbarkeit(1980,ex,H);ok(mb.summe===150,'„Im Plan enthalten“ wird nicht doppelt abgezogen');
mb=K.machbarkeit(100,ex,H);ok(!mb.ok&&mb.frei<0,'Machbarkeit: nicht machbar bei zu wenig Überschuss');
// Soll-Ist
const typOf=k=>({Lebensmittel:'aus',Gehalt:'ein',Übertrag:'int'}[k]||null);
const it2=[C.normPos({id:'l',name:'Essen',art:'aus',betrag:300,iv:'monatlich',kategorie:'Lebensmittel'}),C.normPos({id:'o',name:'Ohne',art:'aus',betrag:50,iv:'monatlich'})];
let si=K.sollIst(it2,{},[{k:'Lebensmittel',b:120},{k:'Lebensmittel',b:250},{k:'Übertrag',b:999},{k:'Sonst',b:5}],H,typOf);
ok(si.rows.length===1&&si.rows[0].soll===300&&si.rows[0].ist===370&&si.rows[0].diff===70&&si.rows[0].pct===123,'Soll-Ist: 370 € gebucht bei 300 € Plan (+70 €, 123 %)');
ok(si.soll===300&&si.ist===370,'Soll-Ist: Summen nur Ausgaben mit Kategorie');
// Erinnerungen
const er=K.erinnerungen({extra:{ziele:[K.normZiel({id:'z',name:'Urlaub',ziel:1000,gespart:0,termin:'2027-01-10'})],ruecklagen:ex.ruecklagen,kredite:[K.normKredit({id:'k',name:'Kredit',betrag:1200,zins:0,monate:12,start:'2026-12-27',rate:100})]},items:[C.normPos({id:'e',name:'Vertrag',art:'aus',betrag:10,ende:'2027-01-05'})],warn:2},H);
const keys=er.map(e=>e.key);
ok(keys.includes('z:z:30')&&keys.includes('r:r1:half')&&keys.includes('k:k:2026-12')&&keys.includes('p:e:end')&&keys.includes('w:2'),'Erinnerungen: Ziel, Rücklage, Kreditrate, Planende, Warnungen');
ok(!K.erinnerungen({extra:{},items:[],warn:0},'2026-12-25').some(e=>e.typ==='regeln'),'Regeln im Jahr des Stands: keine Warnung');
ok(K.erinnerungen({extra:{},items:[],warn:0},'2027-02-01').some(e=>e.typ==='regeln'),'Neues Jahr: Hinweis auf Regel-Update');
ok(R.pruefen('2026-12-25').tage===0&&!R.pruefen('2026-12-25').alt&&R.pruefen('2028-06-01').alt,'Regeln-Alter wird erkannt');
// Systembenachrichtigungen
const pl=K.erinnerungsPlan({extra:{ziele:[K.normZiel({id:'z',name:'Urlaub',ziel:1000,termin:'2027-01-10'})]},items:[],warn:0},H,14);
ok(pl.filter(e=>e.typ==='ziel').length===1&&pl[0].key==='z:z:30'&&pl[0].tag===H,'Erinnerungsplan: Ziel taucht an einem Tag nur einmal auf');
const pl2=K.erinnerungsPlan({extra:{ziele:[K.normZiel({id:'z',name:'Urlaub',ziel:1000,termin:'2027-02-15'})]},items:[],warn:0},H,40);
const z2=pl2.filter(e=>e.typ==='ziel');ok(z2.length===1&&z2[0].tag==='2027-01-16','Erinnerungsplan: Erinnerung liegt am ersten Tag, an dem sie gilt (Termin − 30 Tage)');
// Inflation
const ez={dataSets:[{series:{'0:0:0:0:0:0':{observations:{'0':[2.14]}}}}],structure:{dimensions:{observation:[{values:[{id:'2026-11'}]}]}}};
ok(JSON.stringify(K.parseInflation(ez))==='{"v":2.1,"per":"2026-11"}','Inflation: EZB-Antwort wird gelesen (2,14 → 2,1 %, Monat 2026-11)');
ok(K.parseInflation({})===null&&K.parseInflation(null)===null&&K.parseInflation({dataSets:[{series:{a:{observations:{0:['x']}}}}],structure:{dimensions:{observation:[{values:[{id:'2026-11'}]}]}}})===null,'Inflation: Unerwartetes ergibt null statt Fehler');
ok(K.inflFaellig(null,'2026-12-25')&&K.inflFaellig({m:'2026-11',v:2},'2026-12-25')&&!K.inflFaellig({m:'2026-12',v:2},'2026-12-25'),'Inflation: nur einmal pro Monat abrufen');
console.log(fails?'FEHLER':'ALLE TESTS OK');process.exit(fails?1:0);
