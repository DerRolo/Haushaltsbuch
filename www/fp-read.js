/* Finanzplaner: access layer on top of the sync database. Reading the household book is allowed, writing is only allowed under finanz/.
   The planner never receives the raw database object, so it cannot create bookings or change balances. */
(function(root){
'use strict';
const RD_DOC=/^(config|monate|sprit|steuer|finanz)\/[^\/]+$/,RD_COL=/^(monate|sprit|steuer|finanz)$/,WR_DOC=/^finanz\/[A-Za-z0-9_-]+$/;
function makeAccess(db){
  return{
    read:{
      doc:p=>{if(!RD_DOC.test(p))throw new Error('Lesen nicht erlaubt: '+p);return{get:()=>db.doc(p).get(),onSnapshot:fn=>db.doc(p).onSnapshot(fn)}},
      collection:c=>{if(!RD_COL.test(c))throw new Error('Lesen nicht erlaubt: '+c);return{onSnapshot:fn=>db.collection(c).onSnapshot(fn)}}
    },
    write:{doc:p=>{if(!WR_DOC.test(p))throw new Error('Schreiben nur unter finanz/ erlaubt: '+p);return{set:d=>db.doc(p).set(d)}}},
    sync:()=>db.sync(),startSync:()=>db.startSync(),pending:()=>db.pending()
  };
}
const API={makeAccess};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.FPREAD=API;
})(typeof window!=='undefined'?window:globalThis);
