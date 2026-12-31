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
const format=n=>n.toLocaleString('fr-FR')
function volume(n){
 const u=['o','Kio','Mio','Gio','Tio']
 let i=0
 while(n>=1024&&i<4){i++;n/=1024}
 return n.toLocaleString('fr-FR',{maximumFractionDigits:1})+' '+u[i]
}
function folders(data){
 const panel=get('folders')
 const labels={admin:'admin/',api:'api/',var:'var/',root:'À la racine',other:'Autres dossiers',voix:'voix/ · Studio',images:'images/ · Galerie',images33:'images33/ · Miniatures',medias38a:'medias38a/ · Sons et images'}
 let total=0,size=0,incomplete=false
 for(const [zone,name,path,tone] of [['public','Public','tqgirl/','#74ead1'],['private','Privé','tqg-prive/ · hors médias','#c1a8ff'],['media','Médias','tqg-prive/ · stockage','#ffc17d']]){
  const rows=data[zone]
  const card=add(panel,'section','')
  card.style.setProperty('--tone',tone)
  add(add(card,'h3',''),'a',name+' ›',fileURL([zone]));add(card,'code',path)
  if(!rows){add(card,'p','Racine inaccessible');incomplete=true;continue}
  const entries=Object.entries(rows).sort(([a],[b])=>Object.keys(labels).indexOf(a)-Object.keys(labels).indexOf(b))
  const sum=k=>entries.reduce((s,[,r])=>s+r[k],0)
  const files=sum('files'),dirs=sum('dirs'),bytes=sum('bytes')
  total+=files;size+=bytes
  const partial=entries.some(([,r])=>r.partial)
  incomplete||=partial
  add(card,'b',format(files)+' fichier'+(files===1?'':'s'))
  add(card,'p',dirs+' dossier'+(dirs===1?'':'s')+' · '+volume(bytes))
  if(partial)add(card,'em','Relevé partiel')
  if(!entries.length)add(card,'em','Aucun dossier média détecté')
  for(const [key,r] of entries){
   if(key==='root'&&!r.files&&!r.partial)continue
   const line=add(card,'a','',fileURL(['root','other'].includes(key)?[zone]:[zone,key]))
   line.className='entry'
   add(line,'span',labels[key]+(r.partial?' *':''))
   add(line,'strong',format(r.files)+' · '+volume(r.bytes))
  }
 }
 get('summary').textContent=(incomplete?'Partiel · ':'')+format(total)+' fichiers · '+volume(size)
 get('digits').textContent=String(total).padStart(3,'0')
 get('digits').hidden=missing||incomplete
 if(incomplete){msg.hidden=false;msg.textContent='Relevé incomplet · Vérifie les racines FTP et les droits. Les liens ne sont pas suivis. Une limite de temps ou de volume peut aussi interrompre le relevé.'}
}
const inFiles=()=>location.hash==='#files'||location.hash.startsWith('#files/')
const fileURL=parts=>'#files/'+parts.map(encodeURIComponent).join('/')
function listing(data,parts){
 const panel=get('folders')
 const [zone,...sub]=parts
 const title={public:'Public',private:'Privé',media:'Médias'}[zone]
 const section=add(panel,'section','')
 section.className='listing'
 section.style.setProperty('--tone',zone==='media'?'#ffc17d':zone==='private'?'#c1a8ff':'#74ead1')
 headline.textContent=sub.length?sub.at(-1)+'/':title
 const path=add(section,'nav','')
 path.setAttribute('aria-label','Chemin')
 add(path,'a','← Retour',sub.length?fileURL(parts.slice(0,-1)):'#files')
 add(path,'a','Dossiers','#files')
 parts.forEach((s,i)=>add(path,i===parts.length-1?'strong':'a',i?s:title,i===parts.length-1?null:fileURL(parts.slice(0,i+1))))
 const entries=data.entries
 const bytes=entries.reduce((n,r)=>n+r.bytes,0)
 const files=entries.reduce((n,r)=>n+r.files,0)
 get('summary').textContent=(data.partial?'Partiel · ':'')+format(files)+' fichier'+(files===1?'':'s')+' · '+volume(bytes)
 get('digits').textContent=String(files).padStart(3,'0')
 get('digits').hidden=missing||data.partial
 if(data.partial)add(section,'em','Relevé partiel · Certaines entrées sont inaccessibles ou ignorées.')
 if(!entries.length&&!data.partial)add(section,'p','Ce dossier est vide.')
 for(const isDir of [true,false]){
  const rows=entries.filter(r=>r.folder===isDir).sort((a,b)=>compare(a.name,b.name))
  if(!rows.length)continue
  add(section,'h3',(isDir?'Sous-dossiers':'Fichiers')+' · '+format(rows.length))
  for(const r of rows){
   const line=add(section,isDir?'a':'div','',isDir?fileURL([...parts,r.name]):null)
   line.className='entry'
   add(line,'code',r.name+(isDir?'/':''))
   if(isDir)add(line,'small',format(r.files)+' fichier'+(r.files===1?'':'s'))
   const amount=add(line,'strong',volume(r.bytes)+(r.partial?' *':''))
   amount.title=format(r.bytes)+' octets'
  }
 }
}
let mode=false
async function load(){
 if(waiting)return
 const current=location.hash
 mode=inFiles()
 get('folders').replaceChildren();get('folders').hidden=!mode
 get('dbTab').setAttribute('aria-current',mode?'false':'page')
 get('fileTab').setAttribute('aria-current',mode?'page':'false')
 document.querySelector('h1').textContent=mode?'Les dossiers':'Dans la base'
 document.querySelector('.tag').lastChild.textContent=mode?' Fichiers':' MySQL'
 document.querySelector('footer span:last-child').textContent=mode?'Fichiers visibles par PHP · Lecture seule':'Objets visibles par le compte MySQL · Lecture seule'
 items=null;show();waiting=button.disabled=true;login=false
 get('stamp').textContent='';get('digits').hidden=true;msg.hidden=true;msg.replaceChildren()
 get('summary').textContent='Gustave fait les comptes…';render()
 try{
  const parts=mode&&current.startsWith('#files/')?current.slice(7).split('/').map(decodeURIComponent):null
  const headers=parts?{'X-Bazar':'008','X-Folder':encodeURIComponent(parts.join('/'))}:{'X-Bazar':mode?'007':'003'}
  const res=await fetch('api.php',{cache:'no-store',credentials:'same-origin',headers,signal:AbortSignal.timeout(15000)})
  const body=await res.json().catch(()=>({}))
  login=res.status===401
  if(!res.ok)throw Error(body.error||'Réponse HTTP '+res.status)
  if(mode){
   if(parts&&body.listing)listing(body.listing,parts)
   else if(!parts&&body.zones)folders(body.zones)
   else throw Error('Mets à jour les fichiers de Bazar 008.')
   get('stamp').textContent='Actualisé à '+new Date(body.time).toLocaleTimeString('fr-FR',{timeZone:'Europe/Paris'})+' · Paris'
   return
  }
  if(!Array.isArray(body.items)||!body.items.every(o=>categories.some(([k])=>k===o.kind)&&typeof o.object_name==='string'&&(!o.cols||[o.cols.short,o.cols.extra].every(Number.isInteger))))throw Error('Mets à jour les fichiers de Bazar 006.')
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
 }finally{waiting=button.disabled=false;if(current!==location.hash)load()}
}
button.onclick=load;window.addEventListener('focus',()=>{if(login)load()})
const dialog=get('guide'),titles=['Présentation','Raccourcis','Version','Outils']
const pages=['Ouvre un dossier en cliquant sur son nom. Les tailles incluent les sous-dossiers. Survole une taille pour les octets exacts. Les noms techniques de var sont masqués. Dossiers affiche le nombre de fichiers et leur taille cumulée. Les quatre dossiers médias sont retirés du privé. Les sous-dossiers sont inclus. Un astérisque indique une mesure partielle. Cliquez sur un compteur puis sur un préfixe pour voir tous ses objets. Le préfixe est la partie avant le premier souligné. Les cartes comptent les colonnes visibles dans la catégorie choisie. BIGINT inclut UNSIGNED. Clique sur une table ou une vue pour voir ses colonnes. Le losange signale les types surveillés. Les tailles décrivent le schéma MySQL, sans mesurer les données. Le badge rose signale les noms de moins de trois caractères, sauf id quelle que soit la casse. Le liseré compte chaque colonne une seule fois pour les deux critères (nom court ou type surveillé). Vert à 0, orange de 1 à 15, rouge dès 16. Gris si le comptage est indisponible. Les zéros sont masqués. CHAR regroupe toutes les longueurs. VARCHAR, MEDIUMTEXT et les autres variantes sont exclus. Le total additionne six familles d’objets de la base de TQuel Genre, tous préfixes confondus. Les tables excluent les vues. Les fonctions sont celles créées dans la base.','F1 ouvre ou ferme cette aide. Échap la ferme. Le bouton Actualiser relance le comptage.','Le Bazar · 0.8.0 · Inventaire MySQL · TQuel Genre','Gustave contrôle la session. L’API PHP lit les métadonnées visibles par le compte MySQL. Un zéro peut aussi refléter des droits limités. Un tiret indique un résultat indisponible.']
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
  link.dataset.level='unknown'
  box.textContent='Colonnes indisponibles'
  return
 }
 let total=objects.reduce((sum,o)=>sum+o.cols.extra,0)
 for(const [key,label] of [['bigint','BIGINT'],['char','CHAR'],['text','TEXT'],['mediumblob','MEDIUMBLOB']]){
  const n=objects.reduce((sum,o)=>sum+o.cols[key],0)
  if(!n)continue
  total+=n
  const cell=add(box,'div',label)
  add(cell,'strong',String(n))
 }
 const short=objects.reduce((sum,o)=>sum+o.cols.short,0)
 if(short){
  const cell=add(box,'div',short===1?'Nom court':'Noms courts')
  cell.className='brief'
  add(cell,'strong',String(short))
 }
 link.dataset.level=total===0?'ok':total<=15?'watch':'high'
 link.title=total+' colonne'+(total===1?' surveillée':'s surveillées')
}
function sizeOf(f){
 const t=f.family
 const fmt=n=>Number(n).toLocaleString('fr-FR')
 const bytes={tinyint:1,smallint:2,mediumint:3,int:4,bigint:8,float:4,double:8,date:3,year:1}
 if(Object.hasOwn(bytes,t))return bytes[t]===1?'1 octet':bytes[t]+' octets'
 if(t==='decimal')return f.digits_max+' chiffres dont '+f.decimals_max+' après la virgule'
 if(t==='bit')return f.digits_max+' bit(s)'
 if(['char','varchar'].includes(t))return fmt(f.chars_max)+' car. max.'
 if(f.bytes_max!=null&&/blob$|text$|binary$/.test(t))return fmt(f.bytes_max)+' octets max.'
 if(['time','timestamp','datetime'].includes(t)){
  const n={time:3,timestamp:4,datetime:5}[t]+Math.ceil(Number(f.fraction_digits||0)/2)
  return n+' octets'
 }
 return 'Variable'
}
async function columns(obj){
 const panel=add(browse,'section','')
 const note=add(panel,'p','Lecture des colonnes…')
 note.setAttribute('role','status')
 try{
  const res=await fetch('api.php?object='+encodeURIComponent(obj.object_name),{headers:{'X-Bazar':'005'},cache:'no-store',signal:AbortSignal.timeout(15000)})
  const data=await res.json().catch(()=>({}))
  if(!panel.isConnected)return
  if(res.status===401){load();return}
  if(!res.ok||!Array.isArray(data.fields)||!data.fields.length)throw Error(data.error||'Détail indisponible. Vérifie la mise à jour 005.')
  const watched=f=>['bigint','char','text','mediumblob'].includes(f.family)
  const short=f=>Array.from(f.field_name).length<3&&f.field_name.toLowerCase()!=='id'
  const n=data.fields.length,w=data.fields.filter(f=>watched(f)||short(f)).length
  note.textContent=(obj.kind==='tables'?'Table':'Vue')+' · '+n+' colonne'+(n>1?'s':'')+(w?' · '+w+' surveillée'+(w>1?'s':''):'')
  const table=add(panel,'table','');table.className='fields'
  const head=table.createTHead().insertRow()
  for(const name of ['Colonne','Type MySQL','Taille'])add(head,'th',name).scope='col'
  const body=table.createTBody()
  for(const f of data.fields){
   const tr=body.insertRow()
   const name=add(tr,'th',f.field_name);name.scope='row'
   if(short(f))add(name,'span','Nom court').className='brief'
   const type=add(tr,'td','')
   if(watched(f)){
    tr.className='suspect'
    add(type,'span','◆ ').setAttribute('aria-label','Type surveillé ')
   }
   const decl=f.declaration
   add(type,'code',/^(enum|set)$/.test(f.family)?decl:decl.toUpperCase())
   add(tr,'td',sizeOf(f))
  }
 }catch(e){if(panel.isConnected)note.textContent=e.name==='TimeoutError'?'Délai dépassé. Actualise la page.':e.message}
}
function show(){
 const [kind,raw,field]=location.hash.slice(1).split('/')
 const cat=items&&categories.find(([k])=>k===kind)
 cards.style.display=mode||cat?'none':''
 browse.hidden=!cat;browse.replaceChildren()
 headline.textContent=mode?'Répartition des fichiers':'Objets par catégorie'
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
 const groupUrl='#'+kind+'/'+raw
 if(detail&&field!==undefined){
  const obj=items.find(o=>['tables','views'].includes(o.kind)&&prefix(o)===p&&encodeURIComponent(o.object_name)===field)
  add(trail,'a','← Retour',groupUrl)
  add(trail,'a','Base','#')
  add(trail,'a',cat[1],'#'+kind)
  add(trail,'a',title(p),groupUrl)
  headline.textContent=obj?.object_name||'Objet introuvable'
  if(obj)columns(obj)
  else add(browse,'p','Objet absent de cet inventaire.')
  return
 }
 add(trail,'a','← Retour',detail?'#'+kind:'#')
 add(trail,'a','Base','#')
 if(detail)add(trail,'a',cat[1],'#'+kind)
 add(trail,'strong',detail?title(p):cat[1])
 if(!detail){
  if(!groups.size)add(browse,'p','Aucun objet visible dans cette catégorie.')

  const grid=add(browse,'div','');grid.className='groups'
  for(const [key,n] of [...groups].sort(([a],[b])=>compare(a,b))){
   const link=add(grid,'a','','#'+kind+'/'+encodeURIComponent(key))
   link.style.setProperty('--tone',cat[2])
   add(link,'code',title(key));add(link,'b',String(n))
   if(kind==='tables'||kind==='views')stats(link,subset.filter(o=>prefix(o)===key))

  }
 }else{
  const all=items.filter(o=>prefix(o)===p)
  add(browse,'p',all.length+' objet'+(all.length>1?'s':'')+' · Toutes catégories confondues')

  for(const [k,label,c] of categories){
   const names=all.filter(o=>o.kind===k).sort((a,b)=>compare(a.object_name,b.object_name))
   if(!names.length)continue
   add(browse,'h3',label+' · '+names.length).style.color=c
   const list=add(browse,'ul','')
   for(const obj of names){
    const row=add(list,'li','')
    const target=['tables','views'].includes(k)?add(row,'a','',groupUrl+'/'+encodeURIComponent(obj.object_name)):row
    add(target,'code',obj.object_name)
    row.style.setProperty('--tone',c)
    if(k==='tables'||k==='views')stats(row,[obj])
   }
  }
 }
}
window.addEventListener('hashchange',()=>{if(mode||inFiles())load();else show();window.scrollTo(0,0);headline.tabIndex=-1;headline.focus({preventScroll:true})})
load()
