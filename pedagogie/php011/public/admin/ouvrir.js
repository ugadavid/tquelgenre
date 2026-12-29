'use strict';
async function requestTQG(route,body){
 const res=await fetch('../api/v1/'+(route==='corpus'?'coulisses.php':'index.php?action='+route),{
  cache:'no-store',credentials:'same-origin',mode:'same-origin',signal:AbortSignal.timeout(20000),
  ...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':'010'},body:JSON.stringify(body)}:{})
 });
 const obj=await res.json();
 if(!res.ok)throw Error(obj.erreur+' · Réf. '+obj.ref);
 return obj;
}
async function quitTQG(){
 if(!confirm('Quitter et perdre les essais temporaires ?'))return;
 try{await requestTQG('logout',{});location.reload()}
 catch{alert('Déconnexion non confirmée. Réessaie ou ferme le navigateur.')}
}
(async()=>{
 if(window.top!==window.self){document.body.replaceChildren();return}
 const form=document.querySelector('form'),field=form.querySelector('input'),notice=document.querySelector('#notice');
 async function start(login){
  form.hidden=true;
  try{
   const result=login?requestTQG('login',{cle:field.value}):requestTQG('session');
   field.value='';
   if(!(await result).connecte){notice.textContent='Bienvenue David !';form.hidden=false;field.focus();return}
   window.payload=await requestTQG('corpus');
   if(payload.mission!=='TQG-PED-011'||!payload.data.cards.length)throw Error('Corpus incompatible.');
   const view=document.querySelector('#layout').content.cloneNode(true);
   document.body.replaceChildren(view);
   const script=document.createElement('script');script.src='coulisses.js';
   script.onerror=()=>{document.body.textContent='Fichier coulisses.js introuvable. Vérifie le transfert FTP.'};
   document.body.append(script);
   const deadline=payload.until=Date.now()+1800000;
   setTimeout(()=>location.reload(),1800000);
   document.addEventListener('visibilitychange',async()=>{
    if(document.hidden)return;
    try{if(Date.now()>=deadline||!(await requestTQG('session')).connecte)location.reload()}catch{location.reload()}
   });
  }catch(e){notice.textContent=e.name==='Error'?e.message:'API indisponible. Vérifie le diagnostic.';form.hidden=false}
 }
 form.onsubmit=e=>{e.preventDefault();start(true)};
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 await start(false);
})();
