'use strict'
const get=id=>document.getElementById(id)
const categories=[
 ['tables','Tables','#77e7cb','<rect x="12" y="14" width="48" height="44" rx="8"/><path d="M12 28h48M12 43h48M28 28v30M44 28v30"/>'],
 ['views','Vues','#b8a0ff','<path d="M8 36Q36-3 64 36Q36 75 8 36Z"/><circle cx="36" cy="36" r="11"/><circle cx="39" cy="32" r="2" fill="currentColor"/>'],
 ['procedures','Procédures stockées','#ffb985','<rect x="11" y="13" width="50" height="46" rx="8"/><path d="M11 25h50M21 34l9 8-9 8M38 50h12"/>'],
 ['functions','Fonctions stockées','#ff95c0','<path d="M44 16Q32 9 29 28L24 48Q21 61 11 55M18 31h20M42 35l16 17M58 35L42 52"/>'],
 ['triggers','Déclencheurs','#ffda7e','<path d="M43 7L14 40h18l-3 25 29-36H40Z" fill="currentColor" fill-opacity=".26"/>'],
 ['events','Événements','#86ceff','<rect x="12" y="17" width="48" height="42" rx="8"/><path d="M12 29h48M24 11v12M48 11v12M27 44l6 6 13-13"/>']
]
const cards=get('cards'),button=get('refresh'),msg=get('status'),owl=get('owl')
let waiting=false,login=false,missing=false
function fallback(){missing=true;owl.onerror=null;owl.src='hibou.svg';get('digits').hidden=true}
owl.onerror=fallback
if(owl.complete&&!owl.naturalWidth)fallback()
function render(values){
 cards.innerHTML=categories.map(([k,label,c,path])=>'<article style="--c:'+c+'"><svg viewBox="0 0 72 72" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.6"><rect x="1" y="1" width="70" height="70" rx="22" fill="currentColor" fill-opacity=".11" stroke="none"/>'+path+'</svg><div><b>'+ (values?values[k+'_count'].toLocaleString('fr-FR'):'—')+'</b><span>'+label+'</span></div></article>').join('')
}
async function load(){
 if(waiting)return
 waiting=button.disabled=true;login=false
 get('stamp').textContent='';get('digits').hidden=true;msg.hidden=true;msg.replaceChildren()
 get('summary').textContent='Gustave fait les comptes…';render()
 try{
  const res=await fetch('api.php',{cache:'no-store',credentials:'same-origin',headers:{'X-Bazar':'001'},signal:AbortSignal.timeout(15000)})
  const body=await res.json().catch(()=>({}))
  login=res.status===401
  if(!res.ok)throw Error(body.error||'Réponse HTTP '+res.status)
  const a=categories.map(([k])=>body.counts?.[k+'_count'])
  if(!a.every(n=>Number.isSafeInteger(n)&&n>=0)||!Number.isFinite(Date.parse(body.time)))throw Error('Réponse incomplète.')
  const total=a.reduce((n,x)=>n+x,0)
  render(body.counts)
  get('summary').innerHTML='<b>'+total.toLocaleString('fr-FR')+'</b> objet'+(total>1?'s':'')+' dans 6 catégories'
  get('digits').textContent=String(total).padStart(3,'0');get('digits').hidden=missing
  get('stamp').textContent='Actualisé à '+new Date(body.time).toLocaleTimeString('fr-FR',{timeZone:'Europe/Paris'})+' · Paris'
 }catch(e){
  get('summary').textContent=login?'Connexion au cockpit requise':'Comptage indisponible'
  msg.hidden=false;msg.textContent=e.name==='TimeoutError'?'Le serveur ne répond pas. Réessaie dans un instant.':e.message
  if(login){let a=document.createElement('a');a.textContent='Se connecter ↗';a.href='../';a.target='_blank';a.rel='noopener';msg.append(a)}
 }finally{waiting=button.disabled=false}
}
button.onclick=load;window.addEventListener('focus',()=>{if(login)load()})
const dialog=get('guide'),titles=['Présentation','Raccourcis','Version','Outils']
const pages=['Le total additionne six familles d’objets de la base de TQuel Genre, tous préfixes confondus. Les tables excluent les vues. Les fonctions sont celles créées dans la base.','F1 ouvre ou ferme cette aide. Échap la ferme. Le bouton Actualiser relance le comptage.','Le Bazar · 0.1.0 · Inventaire MySQL · TQuel Genre','Gustave contrôle la session. L’API PHP lit les métadonnées visibles par le compte MySQL. Un zéro peut aussi refléter des droits limités. Un tiret indique un résultat indisponible.']
function help(i=0){
 dialog.querySelector('nav').replaceChildren(...titles.map((t,j)=>{let b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',j===i);b.onclick=()=>help(j);return b}))
 dialog.querySelector('p').textContent=pages[i];if(!dialog.open)dialog.showModal()
}
get('help').onclick=()=>help();get('close').onclick=()=>dialog.close()
document.onkeydown=e=>{if(e.key==='F1'){e.preventDefault();dialog.open?dialog.close():help()}}
load()
