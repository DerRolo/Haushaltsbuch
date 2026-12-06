/* calcin.js v4.112 – Rechnen in Betragsfeldern (wie Excel): "14+6,5", "0,0006587+0,0007875", "12*3", "(20-5)/3".
   Auswertung bei Enter oder beim Verlassen des Feldes. Vorschau "= Ergebnis" unter dem Feld, Esc verwirft.
   Sicherer Parser, kein eval. Dezimalkomma; Punkt nur wenn es kein Tausenderpunkt ist. */
(function(){
'use strict';
function num(s){s=s.replace(/\s/g,'');
 if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');
 else s=s.replace(',','.');
 return parseFloat(s)}
function calc(src){
 var t=String(src).replace(/×|·/g,'*').replace(/÷|:/g,'/').replace(/−|–/g,'-').replace(/€|\$|%/g,'').trim();
 if(!/[0-9]/.test(t)||!/[+\-*/()]/.test(t.replace(/^\s*[-+]/,'')))return null;
 if(/[^0-9+\-*\/().,\s]/.test(t))return null;
 var toks=[],re=/\s*(\d+(?:[.,]\d+)*|[,.]\d+|[+\-*\/()])/y,m,i=0;
 while(i<t.length){re.lastIndex=i;m=re.exec(t);if(!m){if(/^\s*$/.test(t.slice(i)))break;return null}
  toks.push(m[1]);i=re.lastIndex}
 var p=0;
 function peek(){return toks[p]}
 function expr(){var v=term();while(peek()==='+'||peek()==='-'){var o=toks[p++],r=term();v=o==='+'?v+r:v-r}return v}
 function term(){var v=fac();while(peek()==='*'||peek()==='/'){var o=toks[p++],r=fac();if(o==='/'&&r===0)throw 0;v=o==='*'?v*r:v/r}return v}
 function fac(){var x=toks[p++];if(x===undefined)throw 0;
  if(x==='-')return -fac();if(x==='+')return fac();
  if(x==='('){var v=expr();if(toks[p++]!==')')throw 0;return v}
  var n=num(x);if(isNaN(n))throw 0;return n}
 try{var r=expr();if(p!==toks.length||!isFinite(r))return null;return Math.round(r*1e10)/1e10}catch(e){return null}}
function fmt(r,el){var d=(window.calcDec&&window.calcDec(el,r));if(d!=null)return d;
 var s=String(r);if(/e/i.test(s))s=r.toFixed(10).replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
var tip=null,cur=null;
function hide(){if(tip){tip.remove();tip=null}cur=null}
function show(el,r){if(!tip){tip=document.createElement('div');tip.style.cssText='position:absolute;z-index:99999;background:#1b1b1f;color:#e8d9a8;border:1px solid #8a7a45;border-radius:8px;padding:3px 9px;font:600 13px system-ui;pointer-events:none;box-shadow:0 2px 8px #0008';document.body.appendChild(tip)}
 var b=el.getBoundingClientRect();tip.textContent='= '+fmt(r,el);tip.style.left=(b.left+scrollX)+'px';tip.style.top=(b.bottom+scrollY+3)+'px'}
function ok(el){return el&&el.tagName==='INPUT'&&(el.type==='text'||el.type==='')&&/decimal/.test(el.getAttribute('inputmode')||'')&&!el.readOnly&&!el.disabled&&el.dataset.nocalc===undefined}
function commit(el){var v=el.value,r=calc(v);if(r==null)return false;
 el.value=fmt(r,el);hide();
 el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));
 el.classList.add('calc-ok');setTimeout(function(){el.classList.remove('calc-ok')},900);return true}
document.addEventListener('input',function(e){var el=e.target;if(!ok(el))return;var r=calc(el.value);if(r==null){hide();return}cur=el;show(el,r)},true);
document.addEventListener('keydown',function(e){var el=e.target;if(!ok(el))return;
 if(e.key==='Enter'&&calc(el.value)!=null){e.preventDefault();e.stopPropagation();commit(el)}
 else if(e.key==='Escape'&&tip){hide();e.stopPropagation()}},true);
document.addEventListener('focusout',function(e){var el=e.target;if(!ok(el))return;if(calc(el.value)!=null)commit(el);else if(cur===el)hide()},true);
var st=document.createElement('style');st.textContent='.calc-ok{outline:2px solid #8a7a45!important;transition:outline .3s}';document.head.appendChild(st);
window.calcEval=calc;
})();
