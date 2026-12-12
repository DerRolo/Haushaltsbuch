/* Finanzplaner: pure calculation logic (no DOM, no storage). Tested in tests/tfp.js.
   Amounts are in euros as numbers; every value that is shown or summed is rounded to cents first,
   so that the sum of the displayed parts always equals the displayed total. */
(function(root){
'use strict';
/* Interval table: f = factor to get the monthly comparison value. "einmalig" has no monthly share, it is reported separately. */
const IV={einmalig:{n:'Einmalig',f:0},woechentlich:{n:'Wöchentlich',f:52/12},monatlich:{n:'Monatlich',f:1},quartal:{n:'Vierteljährlich',f:1/3},halbjahr:{n:'Halbjährlich',f:1/6},jahr:{n:'Jährlich',f:1/12}};
const IVKEYS=Object.keys(IV);
const r2=x=>{const v=Math.round((Math.abs(+x)+Number.EPSILON)*100)/100;return (+x<0?-v:v)||0};
const isoDay=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?s:'';
const uid=p=>(p||'p')+Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* Monthly comparison value of an amount with an interval. */
function monatswert(betrag,iv){const f=IV[iv];return f?r2((+betrag||0)*f.f):0}
/* A plan position counts on a day when the day lies inside [start, ende] (empty = open). */
function aktiv(p,tag){return (!p.start||p.start<=tag)&&(!p.ende||p.ende>=tag)}
/* Bookkeeping rules of the household book use intervals in months (1, 3, 6, 12). */
function ivVonMonaten(m){return {1:'monatlich',3:'quartal',6:'halbjahr',12:'jahr'}[m]||null}
function regelMonat(rule){return r2((+rule.b||0)/(+rule.iv||1))}

/* Cleans a plan position. Unknown fields are kept (newer versions of the app may add fields). */
function normPos(p){
  if(!p||typeof p!=='object')return null;
  const refs=Array.isArray(p.refs)?p.refs.filter(r=>r&&r.rid).map(r=>({rid:String(r.rid),b:+r.b||0,iv:+r.iv||1,typ:r.typ==='in'?'in':'out',n:String(r.n||'')})):[];
  return Object.assign({},p,{id:p.id||uid('p'),name:String(p.name||'').trim(),betrag:Math.max(0,+p.betrag||0),art:p.art==='ein'?'ein':'aus',
    kategorie:String(p.kategorie||''),iv:IV[p.iv]?p.iv:'monatlich',start:isoDay(p.start),ende:isoDay(p.ende),refs,herkunft:refs.length?'regeln':'manuell'});
}

/* Status of one assignment against the live rule: missing (deleted), changed (amount/interval/type differ from the remembered state), paused. */
function refStatus(ref,rule){
  if(!rule)return{fehlt:true,geaendert:false,pausiert:false};
  return{fehlt:false,geaendert:(+rule.b!==+ref.b)||((+rule.iv||1)!==(+ref.iv||1))||((rule.typ==='in'?'in':'out')!==ref.typ),pausiert:rule.a===false};
}
/* Monthly value of one assignment. The live rule wins, a deleted rule keeps counting with the remembered state, a paused rule counts 0. */
function refWert(ref,rule){
  const s=rule?{b:rule.b,iv:rule.iv,typ:rule.typ,a:rule.a}:{b:ref.b,iv:ref.iv,typ:ref.typ,a:true};
  return{wert:s.a===false?0:r2((+s.b||0)/(+s.iv||1)),art:s.typ==='in'?'ein':'aus',status:refStatus(ref,rule),name:rule?rule.n:ref.n};
}
/* Value of a plan position: monthly value, one-off amount, and for assigned positions the single parts. */
function positionWert(p,regeln){
  if(p.refs&&p.refs.length){
    const teile=p.refs.map(r=>Object.assign({rid:r.rid},refWert(r,regeln&&regeln[r.rid])));
    return{monat:r2(teile.reduce((s,t)=>s+t.wert,0)),einmal:0,teile,quelle:'regeln'};
  }
  return{monat:monatswert(p.betrag,p.iv),einmal:p.iv==='einmalig'?r2(p.betrag):0,teile:[],quelle:'manuell'};
}
/* Summary for a day: monthly income and expenses, balance, and one-off amounts of positions that are active that day. */
function uebersicht(items,regeln,tag){
  const o={ein:0,aus:0,saldo:0,einmalEin:0,einmalAus:0,anzahl:0,warn:0};
  (items||[]).forEach(p=>{
    if(!aktiv(p,tag))return;
    const w=positionWert(p,regeln);o.anzahl++;
    if(p.art==='ein'){o.ein=r2(o.ein+w.monat);o.einmalEin=r2(o.einmalEin+w.einmal)}else{o.aus=r2(o.aus+w.monat);o.einmalAus=r2(o.einmalAus+w.einmal)}
    w.teile.forEach(t=>{if(t.status.fehlt||t.status.geaendert)o.warn++});
  });
  o.saldo=r2(o.ein-o.aus);return o;
}
/* Rules of the household book as a map by id (read only). */
function regelnMap(list){const m={};(list||[]).forEach(r=>{if(r&&r.id)m[r.id]=r});return m}

const API={IV,IVKEYS,r2,uid,isoDay,monatswert,aktiv,ivVonMonaten,regelMonat,normPos,refStatus,refWert,positionWert,uebersicht,regelnMap};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.FPCORE=API;
})(typeof window!=='undefined'?window:globalThis);
