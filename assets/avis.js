/* Affiche les avis de assets/avis.json. Tant que la liste est vide, la section reste cachée. */
(function(){
  var s=document.getElementById('avis');if(!s)return;
  fetch(s.dataset.src).then(function(r){return r.json()}).then(function(l){
    if(!l.length)return;
    var u=s.querySelector('.avl');
    l.forEach(function(a){
      var li=document.createElement('li'),p=document.createElement('p'),b=document.createElement('b');
      p.textContent=a.avis;if(a.langue)p.lang=a.langue;
      b.textContent=[a.prenom,a.lieu,a.date].filter(Boolean).join(', ');
      li.append(p,b);u.append(li);
    });
    s.hidden=false;
  }).catch(function(){});
})();
