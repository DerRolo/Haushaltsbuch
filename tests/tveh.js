// Vehicle statistics: running costs vs. acquisition, detail lists, sums (extracts the real functions from www/index.html)
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','www','index.html'),'utf8');
const scripts=[...src.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const main=scripts.reduce((a,b)=>b.length>a.length?b:a,'');
const cut=(a,b)=>{const i=main.indexOf(a);if(i<0)throw new Error('missing '+a);const j=main.indexOf(b,i+a.length);if(j<0)throw new Error('missing end '+b);return main.slice(i,j)};
const code=[
  cut('const esc=','function addM'),
  cut('const AK=','const IV='),
  cut('function vehSplit','const svEntries='),
  cut('function monthsSpan','\nV.auto='),
  cut('function autoUeb(','function nextDue(v,a,e)'),
  cut('function amtCell(','const V={}')
].join('\n');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
function mk(entries,fills){
  const S={sprit:new Map([['v1',fills]]),asc:entries,byId:new Map(entries.map(e=>[e.i,e])),sv:{year:'all',mode:'ges'},vdet:null};
  let opened='';
  const ctx={S,typOf:e=>e.k==='Einnahme'?'ein':'aus',vehicles:()=>[{id:'v1',n:'Fabia'}],spritCalc:()=>[],openModal:h=>{opened=h},$:()=>null,console};
  vm.createContext(ctx);
  vm.runInContext(code+'\nthis.api={vehItems,vehSplit,vehPick,autoUeb,vDetailOpen,S};',ctx);
  return {api:ctx.api,S,opened:()=>opened};
}
const E=(i,d,b,ak,extra)=>Object.assign({i,d,v:'Giro',n:'Werkstatt '+i,b,k:'Fixkosten',fz:'v1',ak},extra||{});
const fills=[{d:'2025-03-01',p:60,ppl:1.8,km:1000},{d:'2025-04-01',p:55,ppl:1.7,km:1500}];
const ent=[E('e1','2025-05-10',300,'Reparatur'),E('e2','2024-02-02',120,'Reparatur'),E('e3','2025-01-05',400,'Versicherung'),
  E('e4','2024-01-15',9000,'Kaufpreis'),E('e5','2024-01-16',250,'Anschaffungsnebenkosten'),E('e6','2025-06-01',20,undefined),
  E('e7','2025-06-02',15,'Waschanlage'),E('e8','2025-03-01',60,'Sprit'),E('e9','2025-06-03',77,'Reparatur',{fz:'v2'})];
const t=mk(ent,fills),v={id:'v1',n:'Fabia'};
const items=t.api.vehItems(v);
// 1 items
ok(!items.some(i=>i.art==='Sprit'&&!i.sp),'Sprit bookings are not counted twice (only the fuel log)');
ok(items.filter(i=>i.art==='Sprit').length===2,'both fuel log entries present');
ok(!items.some(i=>i.b===77),'other vehicle excluded');
ok(items.find(i=>i.art==='Sonstiges'),'booking without art falls back to Sonstiges');
// 2 split
const sp=t.api.vehSplit(items);
const round=x=>Math.round(x*100)/100;
ok(round(sp.tRun+sp.tAns)===round(sp.tAll),'running + acquisition = total');
ok(round(sp.tAns)===9250,'acquisition sum 9250');
ok(round(sp.tRun)===round(60+55+300+120+400+20+15),'running sum = old total without acquisition');
// legacy data without acquisition: unchanged
const legacy=mk(ent.filter(e=>!['Kaufpreis','Anschaffungsnebenkosten'].includes(e.ak)),fills).api;
const sl=legacy.vehSplit(legacy.vehItems(v));
ok(sl.tAns===0&&round(sl.tRun)===round(sl.tAll),'data without acquisition: same total as before');
// 3 sum of detail lists = list sums per art
const arts=[...new Set(items.map(i=>i.art))];
let allDetail=0;for(const a of arts){const d=t.api.vehPick(items,{a,y:'',m:0});allDetail+=d.reduce((s,i)=>s+i.b,0);ok(d.length===items.filter(i=>i.art===a).length,'detail count '+a)}
ok(round(allDetail)===round(sp.tAll),'sum of all detail lists = total');
ok(t.api.vehPick(items,{a:'Reparatur',y:'2025',m:0}).length===1,'filter by year');
ok(t.api.vehPick(items,{a:'Reparatur',y:'2024',m:2}).length===1&&t.api.vehPick(items,{a:'Reparatur',y:'2024',m:3}).length===0,'filter by month');
const pk=t.api.vehPick(items,{a:'Reparatur',y:'',m:0});ok(pk[0].d>pk[1].d,'newest first');
// 4 rendered overview
const bal=h=>{const c=(re)=>(h.match(re)||[]).length;return c(/<div[ >]/g)===c(/<\/div>/g)&&c(/<button[ >]/g)===c(/<\/button>/g)&&c(/<table[ >]/g)===c(/<\/table>/g)&&c(/<tbody[ >]/g)===c(/<\/tbody>/g)};
for(const mode of ['ges','jaehr','mon']){
  for(const year of ['all','2025']){
    t.S.sv.mode=mode;t.S.sv.year=year;const h=t.api.autoUeb(v,items);
    ok(bal(h),'balanced tags '+mode+'/'+year);
    ok(/Gesamt inkl\. Anschaffung/.test(h)===(year==='all'||mode==='jaehr'),'acquisition lines only where acquisition exists ('+mode+'/'+year+')');
    ok(/data-act="vCat"/.test(h),'clickable categories '+mode+'/'+year);
  }
}
t.S.sv.mode='ges';t.S.sv.year='all';
let h=t.api.autoUeb(v,items);
const nf=new Intl.NumberFormat('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});
ok(h.includes(nf.format(sp.tRun)+' €'),'running total shown');
ok(h.includes(nf.format(sp.tAll)+' €'),'total incl. acquisition shown');
ok(h.includes('Waschanlage'),'custom art listed (list sum = total)');
const l2=legacy.autoUeb(v,legacy.vehItems(v));ok(!/Gesamt inkl\. Anschaffung|Anschaffung<\/h3>/.test(l2),'no acquisition block without acquisition data');
// 5 detail sheet
t.S.vdet={vid:'v1',a:'Reparatur',y:'',m:0};t.api.vDetailOpen();let o=t.opened();
ok((o.match(/data-act="edit"/g)||[]).length===2,'2 clickable bookings (edit/delete via existing dialog)');
ok(o.includes(nf.format(420)+' €'),'detail sum 420');ok(bal(o),'detail balanced');
t.S.vdet={vid:'v1',a:'Sprit',y:'2025',m:3};t.api.vDetailOpen();o=t.opened();
ok((o.match(/data-act="sEdit"/g)||[]).length===1&&o.includes(nf.format(60)+' €'),'fuel detail: 1 entry in March, opens fuel edit');
t.S.vdet={vid:'v1',a:'Kaufpreis',y:'',m:0};t.api.vDetailOpen();ok(t.opened().includes(nf.format(9000)+' €'),'acquisition detail works');
t.S.vdet={vid:'v1',a:'Reparatur',y:'2030',m:0};t.api.vDetailOpen();ok(/Keine Buchungen/.test(t.opened()),'empty detail');
console.log(fails?('FEHLER: '+fails):'ALLE TESTS OK');process.exit(fails?1:0);
