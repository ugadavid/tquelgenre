'use strict';
const site20=new URLSearchParams(location.search).get('sit')||'13.06'
async function requestTQG(route,body){
 const res=await fetch('../api/v1/'+(['corpus','write'].includes(route)?'redaction20.php?sit='+encodeURIComponent(site20):'index.php?action='+route),{
  cache:'no-store',credentials:'same-origin',mode:'same-origin',signal:AbortSignal.timeout(20000),
  ...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':route==='write'?'020':'010'},body:JSON.stringify(body)}:{})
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
   window.payload=await requestTQG('write',{op:'ouvrir',stamp:'0'});
   if(payload.mission!=='TQG-PED-020'||!payload.data.cards.length)throw Error('Corpus incompatible.');
   const view=document.querySelector('#layout').content.cloneNode(true);
   document.body.replaceChildren(view);
   const script=document.createElement('script');script.src='coulisses24.js';
   script.onerror=()=>{document.body.textContent='Fichier coulisses24.js introuvable. Vérifie le transfert FTP.'};
   document.body.append(script);
  }catch(e){notice.textContent=e.name==='Error'?e.message:'API indisponible. Vérifie le diagnostic.';form.hidden=false;if(site20!=='13.06'){let a=document.createElement('a');a.href=location.pathname;a.textContent='Retour à l’Atlas';notice.append(' ',a)}}
 }
 form.onsubmit=e=>{e.preventDefault();start(true)};
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 await start(false);
})();

