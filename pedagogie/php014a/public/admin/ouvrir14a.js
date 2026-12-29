'use strict';
async function requestTQG(route,body){
 const res=await fetch('../api/v1/'+(['corpus','write'].includes(route)?'redaction.php':'index.php?action='+route),{
  cache:'no-store',credentials:'same-origin',mode:'same-origin',signal:AbortSignal.timeout(20000),
  ...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':route==='write'?'012':'010'},body:JSON.stringify(body)}:{})
 });
 const obj=await res.json();
 if(!res.ok)throw Object.assign(Error(obj.erreur+' · Réf. '+obj.ref),{status:res.status});
 return obj;
}
async function quitTQG(){
 if(typeof canLeave13==='function'&&!canLeave13())return;if(pending12)return alert('Attends la confirmation de la base.');if(!confirm('Quitter les Coulisses ? Les brouillons non enregistrés seront perdus.'))return;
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
   if(payload.mission!=='TQG-PED-012'||!payload.data.cards.length)throw Error('Corpus incompatible.');
   const view=document.querySelector('#layout').content.cloneNode(true);
   document.body.replaceChildren(view);
   const script=document.createElement('script');script.src='coulisses14a.js';
   script.onerror=()=>{document.body.textContent='Fichier coulisses14a.js introuvable. Vérifie le transfert FTP.'};
   document.body.append(script);
  }catch(e){notice.textContent=e.name==='Error'?e.message:'API indisponible. Vérifie le diagnostic.';form.hidden=false}
 }
 form.onsubmit=e=>{e.preventDefault();start(true)};
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 await start(false);
})();

