/* Finanzplaner: tax and planning rules. They ship with the app (updates of the app bring new values).
   Every value has a source note. "stand" is the day the values were checked; the app warns when they are old. */
(function(root){
'use strict';
const RULES={
  v:1,
  stand:'2026-12-25',
  jahr:2026,
  /* Capital gains tax (Abgeltungsteuer, § 32d EStG): 25 %, solidarity surcharge 5.5 % of it, church tax 8 % or 9 % of it. */
  kest:{satz:0.25,soli:0.055},
  /* Saver's allowance (Sparer-Pauschbetrag, § 20 Abs. 9 EStG): 1,000 € single, 2,000 € jointly assessed. */
  pausch:{einzel:1000,zusammen:2000},
  /* Partial exemption for investment funds (Teilfreistellung, § 20 InvStG). */
  teilfrei:{aktien:0.30,misch:0.15,immo:0.60,sonst:0},
  /* Base rate for the advance lump sum (Vorabpauschale) of 2026, published by the Bundesbank. */
  basiszins:{2026:0.0253},
  /* Defaults for planning assumptions. These are assumptions, not promises. */
  annahmen:{inflation:0.02,rendite:0.05,ter:0.002,notgroschenMonate:3},
  /* Only values that were compared with a source are listed as checked. The rest is long-standing law and marked as such. */
  quellen:[
    {n:'Börse Online: Steueränderungen 2026 für Anleger (Pauschbetrag, Soli, Basiszins 2,53 %)',u:'https://www.boerse-online.de/nachrichten/geld-und-vorsorge/alles-neu-die-7-wichtigsten-steueraenderungen-2026-fuer-anleger-20392012.html',geprueft:true},
    {n:'Abgeltungsteuer 25 % (§ 32d EStG) und Teilfreistellung (§ 20 InvStG): geltendes Gesetz, nicht erneut gegen eine Seite abgeglichen',u:'',geprueft:false}
  ]
};
/* Age of the rules in days and a verdict: ok (same year, younger than 400 days) or alt. */
function pruefen(heute,r){
  r=r||RULES;const a=Date.parse(r.stand+'T00:00:00Z'),b=Date.parse((heute||new Date().toISOString().slice(0,10))+'T00:00:00Z');
  const tage=Math.floor((b-a)/864e5),jahr=+String(heute||'').slice(0,4)||new Date().getFullYear();
  return{tage,alt:tage>400||jahr>r.jahr+1,neuesJahr:jahr>r.jahr,stand:r.stand,jahr:r.jahr};
}
const API={RULES,pruefen};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.FPRULES=API;
})(typeof window!=='undefined'?window:globalThis);
