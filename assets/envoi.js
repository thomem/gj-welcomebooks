// Envoi des formulaires. En cas de panne, on passe par Web3Forms.
var GJ_URL='https://script.google.com/macros/s/AKfycbxhziGV6bRtZtNQmPreBXPc1Qx8nCwLNJciZX1QHy51yvU-dySe4cuj8lVkEJyWpSuF/exec';
function gjEnvoi(o){
  var w=function(){return fetch('https://api.web3forms.com/submit',o)};
  if(!GJ_URL)return w();
  var b=JSON.parse(o.body),s=document.getElementById('f-offre'),t=b.avis?'avis':b.recapitulatif?'digital':'devis';
  var d={type:t,name:b.name,email:b.email,telephone:b.telephone=='-'?'':b.telephone,logement:b.logement||b.lieu||'',langue:document.documentElement.lang,offre_index:s?s.selectedIndex:null,
    impression:/^OUI/.test(b.impression_envoi||''),style:b.style=='-'?'':b.style,message:b.message,avis:b.avis,contenu:t=='digital'?b.recapitulatif+'\n\n'+b.etape_2_coller_ce_contenu:''};
  return fetch(GJ_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;return{json:function(){return j}}}).catch(w);
}
