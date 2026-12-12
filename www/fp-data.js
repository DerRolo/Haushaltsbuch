/* Finanzplaner: document names, schema version and migrations. All planner data lives in the household repository under data/finanz/. */
(function(root){
'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./fp-core.js'):root.FPCORE;
const VER=1;
const DOCS={plan:'finanz/plan'};
const emptyPlan=()=>({v:VER,items:[]});
/* Brings a stored plan document to the current schema without losing unknown fields. */
function migratePlan(d){
  if(!d||typeof d!=='object')return emptyPlan();
  const items=(Array.isArray(d.items)?d.items:[]).map(C.normPos).filter(Boolean);
  return Object.assign({},d,{v:VER,items});
}
const API={VER,DOCS,emptyPlan,migratePlan};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.FPDATA=API;
})(typeof window!=='undefined'?window:globalThis);
