/* Tutorial-Fenster für beide Apps (Haushaltsbuch und Krypto-Buch).
   Neue Einträge: unten in ITEMS ergänzen. Videos als Datei in www/tutorial/ ablegen
   (z. B. www/tutorial/verbinden.mp4) und hier bei v eintragen: v:'tutorial/verbinden.mp4'.
   app: 'h' = nur Haushaltsbuch, 'k' = nur Krypto-Buch, 'f' = nur Finanzplan, '*' = beide.
   Texte: t/h Deutsch, te/he Englisch (h = HTML, nur eigene Texte, nie Nutzereingaben). */
window.TUT=(function(){
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var ITEMS=[
    {id:'verbinden',app:'*',v:'',
     t:'Gerät mit dem Daten-Repository verbinden',
     h:'<p>Deine Daten liegen in einem <b>privaten GitHub-Repository</b>. So sind Handy und PC synchron.</p><p><b>Erstes Gerät:</b> Unter „Oder von Hand“ GitHub-Benutzername, Repository-Name und Zugangs-Token eintragen und „Verbinden“ tippen.</p><p><b>Weitere Geräte:</b> Auf dem verbundenen Gerät in den Einstellungen einen Kopplungscode erzeugen, ihn dir selbst schicken und auf dem neuen Gerät unter „Kopplungscode“ einfügen.</p><p>Haushaltsbuch und Krypto-Buch brauchen je ein <b>eigenes</b> Repository.</p>',
     te:'Connect a device to the data repository',
     he:'<p>Your data lives in a <b>private GitHub repository</b>. This keeps phone and PC in sync.</p><p><b>First device:</b> under “Or manually” enter your GitHub username, repository name and access token, then tap “Connect”.</p><p><b>More devices:</b> create a pairing code in the settings of a connected device, send it to yourself and paste it on the new device under “Pairing code”.</p><p>Household book and crypto book each need their <b>own</b> repository.</p>'},
    {id:'fp-ueberblick',app:'f',v:'',
     t:'Finanzplan: Überblick',
     h:'<p>Der Finanzplan zeigt, was <b>monatlich übrig bleibt</b>. Unter „Plan“ legst du Einnahmen und Ausgaben an oder ordnest regelmäßige Buchungen aus dem Haushaltsbuch zu. „Mehr“ öffnet Ziele, Rücklagen, Finanzierungen, Szenarien und Steuern.</p><p>Die <b>Glocke</b> oben sammelt Erinnerungen, zum Beispiel ein Ziel, das bald fällig ist, oder eine Kreditrate. In der Android-App kommen sie morgens um 9 Uhr auch als Benachrichtigung.</p>',
     te:'Finanzplan: overview',
     he:'<p>The plan shows what is <b>left each month</b>. Under "Plan" you add income and expenses or assign recurring bookings from the household book. "More" opens goals, reserves, loans, scenarios and taxes.</p><p>The <b>bell</b> collects reminders, for example a goal that is due soon or a loan payment. In the Android app they also arrive as a notification at 9 am.</p>'},
    {id:'fp-ziele',app:'f',v:'',
     t:'Ziele, Rücklagen und Machbarkeit',
     h:'<p>Ein <b>Ziel</b> hat einen Betrag und einen Termin. Die App rechnet die nötige Monatsrate aus. Die Karte „Machbarkeit“ zieht alle Raten vom Überschuss ab und sagt, ob es passt.</p><p>Steht eine Rate schon als Position im Plan, hakst du „Steht schon im Plan“ an. Dann wird sie nicht doppelt abgezogen. <b>Szenarien</b> zeigen, was sich ändert, wenn du zum Beispiel mehr verdienst, ohne deinen Plan anzufassen.</p>',
     te:'Goals, reserves and feasibility',
     he:'<p>A <b>goal</b> has an amount and a date. The app works out the monthly rate. The "Feasibility" card subtracts all rates from your surplus and tells you whether it works.</p><p>If a rate is already a position in the plan, tick "Already in the plan" so it is not subtracted twice. <b>Scenarios</b> show what changes if you earn more, for example, without touching your plan.</p>'},
    {id:'fp-rechner',app:'f',v:'',
     t:'Kredit, Sparplan, Steuern und Inflation',
     h:'<p>Der <b>Kreditrechner</b> berechnet Rate, Laufzeit und Zinsen. Der <b>Sparplan-Rechner</b> schätzt, was aus deiner Sparrate wird, nach Kosten, Steuer und Inflation. Die Rendite ist eine Annahme, keine Prognose.</p><p>Die <b>Inflation</b> holt die App einmal im Monat, sobald du sie öffnest. Die <b>Steuerregeln</b> kommen mit den App-Updates. Unter „Steuern und Inflation“ siehst du ihren Stand.</p>',
     te:'Loan, savings plan, taxes and inflation',
     he:'<p>The <b>loan calculator</b> works out rate, term and interest. The <b>savings plan calculator</b> estimates what your savings become after costs, tax and inflation. The return is an assumption, not a forecast.</p><p>The app fetches <b>inflation</b> once a month when you open it. The <b>tax rules</b> come with app updates. See their date under "Taxes and inflation".</p>'},
  ];
  function lang(){try{return window.I18N&&I18N.lang()==='en'?'en':'de'}catch(e){return'de'}}
  function list(app){return ITEMS.filter(function(x){return x.app==='*'||x.app===app})}
  function vid(v){
    if(!v)return'';
    return'<video controls playsinline preload="none" style="width:100%;max-height:60vh;border-radius:10px;background:#000;margin-top:8px" src="'+esc(v)+'"></video>'}
  function html(app,closeAct){
    var en=lang()==='en',L=list(app);
    return'<div style="padding:12px 14px 4px"><b style="font-size:17px">Tutorial</b></div><div style="padding:6px 14px 14px">'+
      (L.length?L.map(function(x,i){
        return'<details'+(L.length===1?' open':'')+' style="border:1px solid var(--line,#e3e6ea);border-radius:12px;padding:10px 12px;margin:0 0 8px"><summary style="cursor:pointer;font-weight:600">'+esc(en&&x.te?x.te:x.t)+'</summary><div class="small" style="margin-top:8px">'+(en&&x.he?x.he:x.h)+vid(x.v)+'</div></details>'}).join(''):
        '<div class="small muted">Noch keine Einträge.</div>')+
      '<div class="btns" style="margin-top:10px"><button type="button" class="btn pri" data-act="'+closeAct+'" style="flex:1">Schließen</button></div></div>'}
  var ic='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/></svg>';
  try{if(window.I18N)I18N.add({"Tutorial":"Tutorial","Noch keine Einträge.":"No entries yet."})}catch(e){}
  return{items:ITEMS,list:list,html:html,ic:ic};
})();
