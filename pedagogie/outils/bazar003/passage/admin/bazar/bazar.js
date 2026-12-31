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
 items=null;show();waiting=button.disabled=true;login=false
 get('stamp').textContent='';get('digits').hidden=true;msg.hidden=true;msg.replaceChildren()
 get('summary').textContent='Gustave fait les comptes…';render()
 try{
  const res=await fetch('api.php',{cache:'no-store',credentials:'same-origin',headers:{'X-Bazar':'003'},signal:AbortSignal.timeout(15000)})
  const body=await res.json().catch(()=>({}))
  login=res.status===401
  if(!res.ok)throw Error(body.error||'Réponse HTTP '+res.status)
  if(!Array.isArray(body.items)||!body.items.every(o=>categories.some(([k])=>k===o.kind)&&typeof o.object_name==='string'))throw Error('Mets à jour les fichiers de Bazar 003.')
  items=body.items
  body.counts=Object.fromEntries(categories.map(([k])=>[k+'_count',items.filter(o=>o.kind===k).length]))
  const a=categories.map(([k])=>body.counts?.[k+'_count'])
  if(!a.every(n=>Number.isSafeInteger(n)&&n>=0)||!Number.isFinite(Date.parse(body.time)))throw Error('Réponse incomplète.')
  const total=a.reduce((n,x)=>n+x,0)
  render(body.counts);show()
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
const pages=['Clique sur un compteur puis sur un préfixe pour voir tous ses objets. Le préfixe est la partie avant le premier souligné. Les cartes comptent les colonnes visibles dans la catégorie choisie. BIGINT inclut UNSIGNED. CHAR détaille les longueurs. VARCHAR, MEDIUMTEXT et les autres variantes sont exclus. Le total additionne six familles d’objets de la base de TQuel Genre, tous préfixes confondus. Les tables excluent les vues. Les fonctions sont celles créées dans la base.','F1 ouvre ou ferme cette aide. Échap la ferme. Le bouton Actualiser relance le comptage.','Le Bazar · 0.3.0 · Inventaire MySQL · TQuel Genre','Gustave contrôle la session. L’API PHP lit les métadonnées visibles par le compte MySQL. Un zéro peut aussi refléter des droits limités. Un tiret indique un résultat indisponible.']
function help(i=0){
 dialog.querySelector('nav').replaceChildren(...titles.map((t,j)=>{let b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',j===i);b.onclick=()=>help(j);return b}))
 dialog.querySelector('p').textContent=pages[i];if(!dialog.open)dialog.showModal()
}
get('help').onclick=()=>help();get('close').onclick=()=>dialog.close()
document.onkeydown=e=>{if(e.key==='F1'){e.preventDefault();dialog.open?dialog.close():help()}}
let items=null
const browse=get('browse'),headline=document.querySelector('.tools h2')
const prefix=o=>o.object_name.match(/^([^_]+)_./s)?.[1]||''
const title=p=>p||'Sans préfixe'
const compare=(a,b)=>a.localeCompare(b,'fr',{numeric:true})
function add(parent,tag,text,href){
 const e=document.createElement(tag);e.textContent=text
 if(href)e.href=href
 parent.append(e);return e
}
function stats(link,objects){
 const box=add(link,'div','')
 box.className='metrics'
 if(objects.some(o=>!o.cols)){
  box.textContent='Colonnes indisponibles'
  return
 }
 const sizes=new Map()
 for(const {cols} of objects)for(const [len,n] of cols.sizes)sizes.set(len,(sizes.get(len)||0)+n)
 for(const [key,label] of [['bigint','BIGINT'],['char','CHAR(n)'],['text','TEXT'],['mediumblob','MEDIUMBLOB']]){
  const n=objects.reduce((sum,o)=>sum+o.cols[key],0)
  const cell=add(box,'div',label)
  add(cell,'strong',String(n))
  if(!n)cell.className='zero'
 }
 if(sizes.size)add(box,'small',[...sizes].sort(([a],[b])=>a-b).map(([l,n])=>'CHAR('+l+') × '+n).join(' · '))
}
function show(){
 const [kind,raw]=location.hash.slice(1).split('/')
 const cat=items&&categories.find(([k])=>k===kind)
 cards.style.display=cat?'none':''
 browse.hidden=!cat;browse.replaceChildren()
 headline.textContent='Objets par catégorie'
 if(!items)return
 if(!cat){
  Array.from(cards.children).forEach((el,i)=>{
   const [key,label]=categories[i]
   if(!el.querySelector('a')){
    const link=add(el,'a','','#'+key)
    link.setAttribute('aria-label',label+' · '+el.querySelector('b').textContent+' · Voir les préfixes')
   }
  });return
 }
 const subset=items.filter(o=>o.kind===kind)
 const groups=new Map()
 for(const o of subset)groups.set(prefix(o),(groups.get(prefix(o))||0)+1)
 const p=[...groups.keys()].find(key=>encodeURIComponent(key)===raw)
 const detail=p!==undefined
 headline.textContent=detail?title(p):cat[1]+' · '+subset.length
 const trail=add(browse,'div','');trail.className='trail'
 add(trail,'a','← Retour',detail?'#'+kind:'#')
 add(trail,'a','Base','#')
 if(detail)add(trail,'a',cat[1],'#'+kind)
 add(trail,'strong',detail?title(p):cat[1])
 if(!detail){
  add(browse,'p',groups.size?'Préfixes détectés · Choisis un groupe pour voir ses objets de toutes catégories.':'Aucun objet visible dans cette catégorie.')
  const grid=add(browse,'div','');grid.className='groups'
  for(const [key,n] of [...groups].sort(([a],[b])=>compare(a,b))){
   const link=add(grid,'a','','#'+kind+'/'+encodeURIComponent(key))
   link.style.setProperty('--tone',cat[2])
   add(link,'code',title(key));add(link,'b',String(n))
   if(kind==='tables'||kind==='views')stats(link,subset.filter(o=>prefix(o)===key))
   add(link,'span','Voir les objets →')
  }
 }else{
  const all=items.filter(o=>prefix(o)===p)
  add(browse,'p',all.length+' objet'+(all.length>1?'s':'')+' · Toutes catégories confondues')
  for(const [k,label,c] of categories){
   const names=all.filter(o=>o.kind===k).map(o=>o.object_name).sort(compare)
   if(!names.length)continue
   add(browse,'h3',label+' · '+names.length).style.color=c
   const list=add(browse,'ul','')
   for(const name of names)add(list,'li',name)
  }
 }
}
window.addEventListener('hashchange',()=>{show();window.scrollTo(0,0);headline.tabIndex=-1;headline.focus({preventScroll:true})})
load()
