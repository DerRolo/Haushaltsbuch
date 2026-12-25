/* Finanzplaner: document names, schema version and migrations. All planner data lives in the household repository under data/finanz/. */
(function(root){
'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./fp-core.js'):root.FPCORE;
const VER=1;
const DOCS={plan:'finanz/plan',extra:'finanz/extra'};
const emptyPlan=()=>({v:VER,items:[]});
/* Brings a stored plan document to the current schema without losing unknown fields. */
function migratePlan(d){
  if(!d||typeof d!=='object')return emptyPlan();
  const items=(Array.isArray(d.items)?d.items:[]).map(C.normPos).filter(Boolean);
  return Object.assign({},d,{v:VER,items});
}
/* Second document: goals, reserves, loans, scenarios and the profile. Kept apart from the plan so older app versions keep working with the plan. */
const emptyExtra=()=>({v:1,ziele:[],ruecklagen:[],kredite:[],szenarien:[],profil:{veranlagung:'einzel',kirche:0,fonds:'aktien',rendite:5,ter:0.2,infl:2,dynamik:0},sp:{start:0,rate:200,jahre:20}});
function migrateExtra(d){
  const K=typeof module!=='undefined'&&module.exports?require('./fp-calc.js'):root.FPCALC,e=emptyExtra();
  if(!d||typeof d!=='object')return e;
  const arr=x=>Array.isArray(x)?x:[];
  return Object.assign({},d,{v:1,ziele:arr(d.ziele).map(K.normZiel),ruecklagen:arr(d.ruecklagen).map(K.normRuecklage),kredite:arr(d.kredite).map(K.normKredit),szenarien:arr(d.szenarien).map(K.normSzenario),
    profil:Object.assign({},e.profil,d.profil||{}),sp:Object.assign({},e.sp,d.sp||{})});
}
const API={VER,DOCS,emptyPlan,migratePlan,emptyExtra,migrateExtra};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.FPDATA=API;
})(typeof window!=='undefined'?window:globalThis);
