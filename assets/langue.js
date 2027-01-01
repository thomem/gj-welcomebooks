/* Langue du site selon l'appareil du visiteur.
   - Ne joue que sur la première page de la visite et si la page existe dans la langue voulue.
   - Un clic sur FR, EN, IT ou DE est retenu et passe avant la langue de l'appareil.
   - Les robots (Google, Bing...) ne sont jamais redirigés : ils doivent pouvoir lire chaque langue. */
(function(){
  var d=document,cur=d.documentElement.lang.slice(0,2),K='gj-langue',A='gj-auto',alt={},i;
  function get(s,k){try{return window[s].getItem(k)}catch(e){return null}}
  function set(s,k,v){try{window[s].setItem(k,v)}catch(e){}}
  var l=d.querySelectorAll('link[rel="alternate"][hreflang]');
  for(i=0;i<l.length;i++)alt[l[i].hreflang]=new URL(l[i].href).pathname;

  d.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.langs a,.lgbar a');
    if(a&&a.lang)set('localStorage',K,a.lang);
  });

  var bot=/bot|crawl|spider|slurp|google-inspection|googleother|bingpreview|lighthouse|facebookexternalhit|whatsapp|embedly|preview/i.test(navigator.userAgent);
  var interne=d.referrer&&d.referrer.indexOf(location.origin+'/')===0;
  if(!bot&&!interne&&alt[cur]){
    var v=[get('localStorage',K)].concat(navigator.languages||[navigator.language]),but=null;
    for(i=0;i<v.length&&!but;i++){var c=(v[i]||'').slice(0,2).toLowerCase();if(alt[c])but=c}
    if(!but){for(i in alt)if(i!=='x-default'&&alt[i]===alt['x-default'])but=i}
    if(but&&but!==cur){
      set('sessionStorage',A,cur);
      location.replace(alt[but]+location.search+location.hash);
      return;
    }
  }

  /* après un changement automatique : un petit bandeau pour revenir en arrière */
  var de=get('sessionStorage',A);
  if(!de||de===cur||!alt[de])return;
  try{sessionStorage.removeItem(A)}catch(e){}
  var T={
    fr:['Site affiché en français, la langue de votre appareil.','Fermer'],
    en:['You are reading the English version.','Close'],
    it:['Sito in italiano, la lingua del vostro dispositivo.','Chiudere'],
    de:['Auf Deutsch angezeigt, passend zur Sprache Ihres Geräts.','Schließen']
  }[cur],N={fr:'Voir en français',en:'View in English',it:'Vedere in italiano',de:'Auf Deutsch ansehen'};
  if(!T)return;
  d.addEventListener('DOMContentLoaded',function(){
    var b=d.createElement('div'),p=d.createElement('p'),a=d.createElement('a'),x=d.createElement('button');
    b.className='lgbar';b.setAttribute('role','status');
    p.textContent=T[0];a.textContent=N[de];a.href=alt[de];a.lang=de;
    x.type='button';x.textContent=T[1];x.onclick=function(){b.remove()};
    b.append(p,a,x);d.body.append(b);
  });
})();
