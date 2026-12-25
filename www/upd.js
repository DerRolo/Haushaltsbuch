/* Version, Update-Suche (APK) – gemeinsam für Haushaltsbuch und Krypto-Buch */
(function(){
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const U=window.UPD={info:null,res:null,busy:false,ver:{}};
U.isApk=()=>{try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform())return true}catch(e){}return /; wv\)/.test(navigator.userAgent)||(location.hostname==='localhost'&&location.protocol==='https:'&&/Android/.test(navigator.userAgent))};
U.plat=()=>U.isApk()?'Android-App (APK)':(window.matchMedia&&matchMedia('(display-mode: standalone)').matches?'Web-App (zum Startbildschirm hinzugefügt)':'Web-Version im Browser');
U.repo=()=>{const r=(U.info&&U.info.repo)||LS('upd-repo')||'';if(r)return r;const m=location.hostname.match(/^([^.]+)\.github\.io$/),p=location.pathname.split('/')[1];return m&&p?m[1]+'/'+p:''};
U.load=()=>fetch('app-info.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{U.info=j;U.patch()}).catch(()=>{});
U.setVer=(name,ver)=>{U.ver={name,ver};const add=()=>{const s=document.getElementById('sync');if(s&&!s.querySelector('.vtag')){const e=document.createElement('em');e.className='vtag';e.style.cssText='font-style:normal;margin-left:8px;opacity:.7';e.textContent='v'+ver;s.appendChild(e)}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();setTimeout(add,500)};
U.DON='https://ko-fi.com/derrolo';
U.donHtml=()=>U.DON?`<a class="btn sm" href="${U.DON}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">☕ Projekt unterstützen</a>`:'';
U.html=(name,ver,date)=>{U.ver={name,ver,date};const i=U.info||{},apk=U.isApk(),auto=LS('upd-auto')!=='0';
  return`<details class="card" id="upd-det" ${LS('upd-open')==='1'?'open':''}><summary style="cursor:pointer;list-style:none"><b>Version ${esc(ver)}</b> <span class="muted small">· ${esc(name)} · Details und Updates ▾</span></summary>
  <div class="dg" style="margin-top:8px"><div><span class="muted small">App-Version</span><b>${esc(ver)}${date?' ('+esc(date)+')':''}</b></div><div><span class="muted small">Gebaut als</span><b id="upd-build">${i.name?'Build '+esc(i.name)+(i.built?' · '+esc(String(i.built).slice(0,16).replace('T',' '))+' UTC':''):(apk?'unbekannt (älterer Build)':'nur in der APK sichtbar')}</b></div><div><span class="muted small">Läuft als</span><b>${esc(U.plat())}</b></div><div><span class="muted small">Repository</span><b>${esc(U.repo()||'nicht bekannt')}</b></div></div>
  ${U.logHtml()}
  <div class="btns" style="margin-top:8px"><button class="btn pri" data-upd="check" ${U.busy?'disabled':''}>${U.busy?'Suche …':'Nach Update suchen'}</button></div>
  <div id="upd-res" class="small" style="margin-top:8px">${U.resHtml()}</div>
  ${apk?`<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" data-upd="auto" ${auto?'checked':''}> Beim Start automatisch nach Updates suchen</label>`:'<div class="small muted" style="margin-top:8px">Die Web-Version prüft beim Start selbst. „Neu laden“ holt den neuesten Stand.</div>'}
  ${!(U.info&&U.info.repo)?`<div class="field" style="margin-top:10px"><label for="upd-repo">GitHub-Repository dieser App (Name/Repo)</label><input id="upd-repo" data-upd="repo" placeholder="z. B. meinname/haushaltsbuch" value="${esc(LS('upd-repo')||'')}"></div>`:''}</details>${U.DON?`<div class="small muted" style="margin:-4px 0 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${U.donHtml()}<span>Gefällt dir die App? Freiwillig, die App bleibt gleich.</span></div>`:''}`};
U.logHtml=()=>{const L=window.CHANGELOG||[];if(!L.length)return'';const H={neu:'Neu',besser:'Besser',fix:'Behoben'},one=e=>`<div style="margin-top:8px"><b>${esc(e.v)}</b> <span class="muted small">${esc(e.d||'')}</span>${['neu','besser','fix'].filter(k=>e[k]&&e[k].length).map(k=>`<div class="small"><span class="muted">${H[k]}:</span> ${e[k].map(esc).join(' · ')}</div>`).join('')}</div>`;
  return`<div style="margin-top:12px"><b>Was ist neu</b>${L.slice(0,3).map(one).join('')}${L.length>3?`<details style="margin-top:8px"><summary class="small muted" style="cursor:pointer">Ältere Versionen</summary>${L.slice(3).map(one).join('')}</details>`:''}</div>`};
U.resHtml=()=>{const r=U.res;if(!r)return'';if(r.err)return`<span class="neg">${esc(r.err)}</span>`;if(r.nw){const nat=!!U.native();return`<b>Update verfügbar: ${esc(r.tag)}</b> <button class="btn sm pri" data-upd="${r.web?'reload':nat?'install':'get'}" style="margin-left:6px">${r.web?'Neu laden':nat?'Installieren':'Herunterladen'}</button><div id="upd-prog" class="muted">${esc(U.stat||(nat?'Die App lädt das Update selbst und startet die Installation. Du bestätigst nur noch einmal. Deine Daten bleiben erhalten.':'Danach die heruntergeladene Datei antippen und „Installieren“ wählen. Deine Daten bleiben erhalten.'))}</div>`};return`<span class="pos">${esc(r.msg||'Du hast die neueste Version.')}</span>`};
U.patch=()=>{try{U.btn()}catch(e){}document.querySelectorAll('.vtag').forEach(t=>{const v='v'+(U.ver.ver||'');t.textContent=U.res&&U.res.nw?v+' ⬆':t.textContent.replace(' ⬆','')});const e=document.getElementById('upd-res');if(e)e.innerHTML=U.resHtml();const b=document.getElementById('upd-build');if(b&&U.info&&U.info.name)b.textContent='Build '+U.info.name;document.querySelectorAll('[data-upd=check]').forEach(x=>{x.disabled=U.busy;x.textContent=U.busy?'Suche …':'Nach Update suchen'})};
U.btn=()=>{const bell=document.getElementById('bell');if(!bell)return;let b=document.getElementById('updbtn');if(!(U.res&&U.res.nw)){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='updbtn';b.type='button';b.className=bell.className;b.dataset.upd='go';b.setAttribute('aria-label','Update verfügbar');b.title='Update verfügbar: '+(U.res.tag||'');b.style.cssText='background:#0f6b3a;color:#fff;border-color:#0f6b3a';
    b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';bell.parentNode.insertBefore(b,bell)}};
setInterval(()=>{try{U.btn()}catch(e){}},1500);
U.vnum=v=>String(v||'0').split('.').map(x=>+x||0);
U.vgt=(a,b)=>{const x=U.vnum(a),y=U.vnum(b);for(let i=0;i<Math.max(x.length,y.length);i++){if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0)}return false};
U.webCheck=async()=>{if(U.busy)return;U.busy=true;U.patch();
  try{const r=await fetch(location.href.split('#')[0].split('?')[0]+'?_='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('Server antwortet mit '+r.status);
    const m=(await r.text()).match(/APP_VER\s*=\s*'([^']+)'/),cur=U.ver&&U.ver.ver;if(!m)throw new Error('Version nicht lesbar');
    U.res=U.vgt(m[1],cur)?{nw:true,web:true,tag:'v'+m[1]}:{msg:'Du hast die neueste Version (v'+cur+').'};if(U.res.nw)U.banner()}
  catch(e){U.res={err:'Suche fehlgeschlagen: '+(e&&e.message||e)}}
  U.busy=false;U.patch()};
U.reload=async()=>{try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()))}if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}location.reload()};
U.check=async(manual)=>{if(!U.isApk())return U.webCheck();if(U.busy)return;const repo=U.repo();if(!repo){U.res={err:'Das Repository ist nicht bekannt. Trage unten „Name/Repo“ ein, z. B. meinname/haushaltsbuch.'};U.patch();return}
  U.busy=true;U.patch();
  try{const r=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error(r.status===404?'Kein Release gefunden. Stimmt „'+repo+'“ und ist das Repository öffentlich?':'GitHub antwortet mit '+r.status);
    const j=await r.json(),m=String(j.body||'').match(/Build-Code:\s*(\d+)/),code=m?+m[1]:0,own=U.info&&U.info.code?+U.info.code:0,a=(j.assets||[]).find(x=>/\.apk$/i.test(x.name));
    if(!a)throw new Error('Im neuesten Release ist keine APK-Datei.');
    const nw=code&&(!own||code>own);U.res=nw?{nw:true,tag:j.tag_name||j.name,url:a.browser_download_url}:{msg:own?'Du hast die neueste Version ('+(U.info.name||'')+').':'Neueste Version: '+(j.tag_name||'')+'. Diese Installation kennt ihre Build-Nummer nicht.'};
    LS('upd-last',String(Date.now()));if(nw)U.banner()}
  catch(e){U.res={err:'Suche fehlgeschlagen: '+(e&&e.message||e)}}
  U.busy=false;U.patch()};
U.native=()=>{try{const C=window.Capacitor;return(C&&C.Plugins&&C.Plugins.Updater)||(C&&U.isApk()?(C.registerPlugin?C.registerPlugin('Updater'):(C.Plugins&&C.Plugins.Updater)||null):null)}catch(e){return null}};
U.say=t=>{U.stat=t;const e=document.getElementById('upd-prog'),b=document.getElementById('upd-bt');if(e)e.textContent=t;if(b)b.textContent=t};
U.install=async()=>{const r=U.res;if(!r||!r.url)return;const P=U.native();if(!P||!P.install){U.get();return}
  try{const c=await P.canInstall();if(c&&c.ok===false){U.say('Bitte erlaube dieser App einmalig „Apps installieren“ und komm dann zurück.');await P.openSettings();return}}catch(e){U.get();return}
  try{if(P.addListener&&!U.lis){U.lis=true;P.addListener('progress',e=>U.say('Lade … '+(e&&e.pct!=null?e.pct+' %':'')))}
    U.busy2=true;U.say('Lade … 0 %');await P.install({url:r.url});U.say('Fertig geladen. Bestätige jetzt die Installation.')}
  catch(e){U.say('Fehler: '+(e&&e.message||e)+'. Ich öffne den Download im Browser.');setTimeout(U.get,1500)}
  U.busy2=false};
U.get=()=>{const r=U.res;if(!r||!r.url)return;const a=document.createElement('a');a.href=r.url;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()};
U.banner=()=>{const r=U.res;if(!r||!r.nw||U.snz===r.tag||document.getElementById('upd-ban'))return;const d=document.createElement('div'),nat=!!U.native();d.id='upd-ban';d.style.cssText='position:fixed;left:12px;right:12px;bottom:76px;z-index:60;background:#0f6b55;color:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 6px 20px rgba(0,0,0,.3);display:flex;gap:10px;align-items:center;font:14px system-ui,sans-serif';d.innerHTML=`<span style="flex:1">Update ${esc(r.tag)} verfügbar</span><button id="upd-bt" data-upd="${r.web?'reload':nat?'install':'get'}" style="background:#fff;color:#0f6b55;border:0;border-radius:8px;padding:8px 12px;font-weight:700">${r.web?'Neu laden':nat?'Installieren':'Herunterladen'}</button><button data-upd="later" style="background:transparent;color:#fff;border:1px solid #fff;border-radius:8px;padding:8px 10px">Später</button>`;document.body.appendChild(d)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-upd]');if(!b)return;const a=b.dataset.upd;if(a==='check')U.check(true);else if(a==='get')U.get();else if(a==='reload')U.reload();else if(a==='go'){const r=U.res;if(r&&r.web)U.reload();else if(U.native())U.install();else U.get()}else if(a==='install')U.install();else if(a==='later'){const r=U.res;if(r&&r.tag)U.snz=r.tag;const d=document.getElementById('upd-ban');if(d)d.remove()}});
document.addEventListener('change',e=>{const b=e.target;if(!b.dataset||!b.dataset.upd)return;if(b.dataset.upd==='auto')LS('upd-auto',b.checked?'1':'0');else if(b.dataset.upd==='repo'){LS('upd-repo',b.value.trim().replace(/^https?:\/\/github\.com\//,'').replace(/\/$/,''))}});
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.id==='upd-det')LS('upd-open',d.open?'1':'0')},true);
/* One-time "what's new" window: shown once, on the first start after this update (web and app), never again.
   For the next update: change key, title and items. The key decides whether the window was already seen on this device. */
U.WN={key:'4.156',
  title:'Neu in Version 4.156',titleEn:'New in version 4.156',
  items:[
    ['Finanzplan: Ziele, Rücklagen und Machbarkeit','Finanzplan: goals, reserves and feasibility','Die App rechnet die nötige Monatsrate aus und prüft, ob dein Überschuss reicht.','The app works out the monthly rate and checks whether your surplus is enough.'],
    ['Kredit- und Sparplan-Rechner','Loan and savings plan calculators','Mit Kosten, Steuer und Inflation. Szenarien zeigen, was sich ändert, ohne deinen Plan anzufassen.','Including costs, tax and inflation. Scenarios show what changes without touching your plan.'],
    ['Steuern und Inflation','Taxes and inflation','Die Inflation holt die App einmal im Monat selbst. Die Steuerregeln kommen mit den App-Updates.','The app fetches inflation once a month by itself. Tax rules come with app updates.'],
    ['Soll-Ist und Erinnerungen','Plan vs. actual and reminders','Plan gegen Buchungen im Haushaltsbuch. Die Glocke sammelt Erinnerungen, in der Android-App kommen sie auch als Benachrichtigung.','Plan against bookings in the household book. The bell collects reminders; in the Android app they also arrive as notifications.'],
    ['Krypto-Buch','Crypto book','Käufe sortieren und ausklappen, Euro-Zahlungen mit Betrag, Börsen-Schlüssel verschlüsselt sichern. Leertaste übernimmt Vorschläge in allen Feldern.','Sort and expand purchases, euro payments with amount, back up exchange keys encrypted. Space accepts suggestions in all fields.']
  ]};
U.whatsNew=()=>{
  try{
    const W=U.WN;if(!W||LS('wn-'+W.key)==='1'||document.getElementById('wn-ov'))return;
    const en=window.I18N&&I18N.lang&&I18N.lang()==='en';
    const o=document.createElement('div');o.id='wn-ov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
    o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px';
    o.innerHTML='<div style="background:var(--surface,#fff);color:var(--text,inherit);border-radius:16px;max-width:460px;width:100%;max-height:88vh;overflow:auto;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,.3)"><div style="font-size:20px;font-weight:700;margin-bottom:12px">'+esc(en?W.titleEn:W.title)+'</div>'+
      W.items.map(i=>'<div style="margin:0 0 12px"><div style="font-weight:600">'+esc(en?i[1]:i[0])+'</div><div style="opacity:.75;font-size:14px">'+esc(en?i[3]:i[2])+'</div></div>').join('')+
      '<button type="button" id="wn-ok" style="width:100%;margin-top:6px;padding:14px;border:0;border-radius:12px;background:var(--accent,#0b6b4d);color:var(--accent-ink,#fff);font:inherit;font-weight:600;cursor:pointer">'+(en?'Got it':'Verstanden')+'</button></div>';
    document.body.appendChild(o);
    const done=()=>{LS('wn-'+W.key,'1');o.remove()};
    o.querySelector('#wn-ok').addEventListener('click',done);
    o.addEventListener('click',e=>{if(e.target===o)done()});
    o.querySelector('#wn-ok').focus();
  }catch(e){}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(U.whatsNew,900));else setTimeout(U.whatsNew,900);

U.load().then(()=>{if(U.isApk()){if(LS('upd-auto')!=='0')setTimeout(()=>U.check(false),2500)}else{setTimeout(U.webCheck,1500);let t=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-t>3e5){t=Date.now();U.webCheck()}})}});
})();
