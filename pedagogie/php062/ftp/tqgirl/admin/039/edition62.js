'use strict'
const editor62=(()=>{
const host=document.querySelector('#edition62'),root=host.attachShadow({mode:'open'})
root.innerHTML=`<link rel="stylesheet" href="edition62.css?v=062">
<header><button id="back62">← Retour</button><button data-page="books">Collections et groupes</button><button data-page="lex">Dictionnaire</button><button data-page="stats">Tableau de bord</button>
<span id="status" role="status"></span><button id="density">↔ Deux colonnes</button><button id="reload" aria-label="Actualiser la bibliothèque">↻</button><button id="help">? Guide</button></header>
<p id="alert" role="alert"></p><main id="main"></main>
<dialog id="dlg"><button class="close" id="close">Fermer ×</button><div id="panel"></div></dialog>`
let snapshot=null,current='',pending=null,serial=0
'use strict'
const $=id=>root.getElementById(id),esc=v=>String(v??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),unique=a=>[...new Set(a)],idx=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x]))
let d,imgs,B,E,S,U,C,deck=[],pos=0,busy=false,editing=false,ref='',search={},scrolls={}
const auth='../../api/v1/index.php?action=',url='../../api/v1/coulisses35.php'
async function api(path,body){
 const res=await fetch(path,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(25000),...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':path===url?'035':'010'},body:JSON.stringify(body)}:{})})
 let r
 try{r=await res.json()}catch{throw Error('Réponse illisible · HTTP '+res.status)}
 if(!res.ok)throw Object.assign(Error((r.erreur||'Erreur')+' · '+res.status+' · Réf. '+(r.ref||'?')),{status:res.status})
 return r
}
function prepare(data,images){
 // Normaliser également les connexions PDO qui renvoient les entiers sous forme de chaînes.
 for(const rows of Object.values(data))for(const r of rows)for(const k of ['id','rang','collection_id','groupe_id','carte_id','etape_id','sens_id','accepte_m','accepte_f','manuel'])if(r[k]!=null)r[k]=Number(r[k])
 d=data;imgs=images;B=idx(d.books);E=idx(d.steps);S=idx(d.senses);U=idx(d.uses);C=idx(d.cards,'carte_id')
 const pool=new Set(d.pool.map(x=>x.carte_id+'-'+x.rang))
 for(const b of d.books){b.steps=[];b.ids=[]}
 for(const s of d.senses)s.uses=[]
 for(const e of d.steps){e.uses=[];e.ids=[];B[e.collection_id].steps.push(e)}
 for(const u of d.uses){
  u.x=[];u.step=E[u.etape_id];u.book=B[u.step.collection_id];u.step.uses.push(u)
  u.item=S[u.sens_id];u.item.uses.push(u)
 }
 for(const x of d.examples){x.valid=pool.has(x.carte_id+'-'+x.rang);U[x.carte_id].x.push(x)}
 for(const a of d.selection){let e=E[a.etape_id];e.ids.push(a.sens_id);B[e.collection_id].ids.push(a.sens_id)}
 for(const b of d.books)b.ids=unique(b.ids)
 for(const g of d.groups){g.children=d.books.filter(b=>b.groupe_id===g.id).sort((a,b)=>a.rang-b.rang);g.ids=unique(g.children.flatMap(x=>x.ids))}
}
function message(t){$('alert').textContent=t}

async function load(sync=false){
 if(busy||editing)return
 const token=++serial
 busy=true;message('');$('status').textContent='Lecture MySQL…'
 $('main').inert=true
 try{
  if(sync){const fresh=await request62();if(token!==serial)return;init(fresh)}
  const r=await api(url)
  if(token!==serial)return
  snapshot=raw;revision=r.revision;prepare(r.data,r.images);ref=r.ref;dirtyView=false
  $('status').textContent='✓ MySQL · '+ref;render()
  busy=false;$('main').inert=false
  const action=pending;pending=null
  if(!action&&scrolls[current])window.scrollTo(0,scrolls[current])
  if(action==='createSense')lexical35(action,0)
  else if(action)root.querySelector('[data-op="'+action+'"]')?.click()
 }catch(err){
  if(token!==serial)return
  $('status').textContent='Lecture interrompue'
  message(err.message+(err.status===401?' · Recharge la page pour te reconnecter.':' · Actualise pour réessayer.'))
  dirtyView=true
 }finally{if(token===serial){busy=false;$('main').inert=dirtyView}}
}
const h=(title,desc,more='')=>'<section class="hero"><small>TQuel Genre ?　/　LES COULISSES</small><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'+more+'</section>'
const link=(route,title)=>'<a class="btn" href="#edition/'+route+'">'+esc(title)+'</a>'
const badge=(s,p=false)=>'<span class="pill '+(p?'pink':'')+'">'+esc(s)+'</span>'
const pic=u=>u?.image_id?'<img loading="lazy" src="../../api/v1/coulisses38a.php?img='+Number(u.image_id)+'" alt="'+esc(d.illustrations.find(i=>i.id==u.image_id)?.texte_alt)+'">':''
const mainPic=s=>pic(s.uses.find(u=>C[u.id]))
const gender=s=>[...(s.accepte_m?['M']:[]),...(s.accepte_f?['F']:[])].join(' / ')
const opt=(k,v)=>'<option value="'+esc(k)+'">'+esc(v)+'</option>'
const playing=()=>deck.length?'<button class="hot" data-act="play">▶ Tester · '+deck.length+' sens</button>':''
function buildDeck(ids,steps){
 deck=[]
 for(const id of unique(ids)){
 const all=S[id].uses.filter(u=>C[u.id]&&u.x.some(x=>x.valid))
 const here=steps?all.filter(u=>steps.includes(u.etape_id)):[]
 const options=(here.length?here:all).flatMap(u=>u.x.filter(x=>x.valid).map(x=>({u,x})))
 if(options.length)deck.push(options[Math.floor(Math.random()*options.length)])
 }
}
function filterBox(options='',hint='Nom, exemple, code…'){
 return '<div class="row"><input id="q" type="search" aria-label="Recherche" placeholder="'+esc(hint)+'">'+(options?'<select id="f" aria-label="Filtre">'+options+'</select>':'')+'<small id="count"></small></div><div class="grid" id="list"></div>'
}
function searchable(items,draw,accept){
 const key=current||'#books',state=search[key]||['',''];$('q').value=state[0];if($('f'))$('f').value=state[1]
 function update(){
 const term=$('q').value,k=$('f')?.value||'';search[key]=[term,k]
 const list=items.filter(x=>accept(x,norm(term.trim()),k));$('count').textContent=list.length+' / '+items.length
 $('list').innerHTML=list.map(draw).join('')||'<p>Aucun résultat avec ces filtres.</p>'
 }
 $('q').oninput=update;if($('f'))$('f').onchange=update;update()
}
function blocked35(b){return (!!b.children?b.children.flatMap(x=>x.steps):b.steps).flatMap(x=>x.uses).filter(u=>u.sens_id&&!C[u.id]).length}
const bookCode55=b=>(b.children?'GRP-':'COL-')+String(b.id).padStart(4,'0')
const number55=t=>/^\d{2}\.\d{2}$/.test(t)?Number(t.replace('.','')):null
function bookTile(b){
 const n=b.ids.length,m=blocked35(b),cover=({1306:'🪠',1709:'🚗',6001:'🔧',6002:'🍳',6003:'🏠',6004:'🍽️'})[b.id]||'🌱'
 return '<a class="tile" href="#edition/'+(b.children?'group':'book')+'/'+b.id+'"><div class="art">'+(b.children?'🗂️':cover)+'</div><small>'+(!!b.children?'Groupe · '+b.children.length+' collections':esc(bookCode55(b))+' · '+b.steps.length+' étapes · '+esc(d.groups.find(g=>g.id===b.groupe_id)?.titre||'Sans groupe'))+'</small><strong>'+esc(b.titre)+'</strong><meter value="'+n+'" max="'+(n+m||1)+'"></meter><div>'+(n+m?badge(n+' sens')+' '+badge(m+' à compléter',!!m):badge('À préparer'))+'</div></a>'
}
function itemTile(s){
 return '<a class="tile" href="#edition/'+'sense'+'/'+s.id+'">'+'<div class="art">'+(mainPic(s)||'🌱')+'</div>'+'<strong>'+esc(s.forme)+' '+badge(gender(s))+'</strong><small>'+esc(s.definition)+'</small><div>'+badge(unique(s.uses.map(u=>u.book.id)).length+' collections')+' '+s.uses.length+' cartes '+(!ready(s)?badge('Hors jeu',true):'')+'</div></a>'
}
function usage(u,inStep=false){
 const extra=u.x.length-1
 const row=x=>'<div class="phrase"><span>'+esc(x.phrase)+'</span><button data-act="edit" data-id="'+u.id+'" data-rang="'+x.rang+'">✎ Corriger</button></div>'
 const context='<a class="context" href="#edition/book/'+u.book.id+'">'+esc(u.book.titre)+'</a><a class="word" href="#edition/step/'+u.step.id+'">'+esc(u.step.titre)+' →</a>'
 const name='<a class="word" href="#edition/'+'sense/'+u.item.id+'">'+esc(u.item.forme)+' ↗</a>'+badge(gender(u.item))
 return '<article class="use35"><div class="head35">'+(pic(u)||'<div class="bud">🌱</div>')+'<div>'+(inStep?name:context)+(u.sens_id&&!C[u.id]?badge('Non jouable',true):'')+'</div></div>'+u.x.slice(0,1).map(row).join('')+'<button data-photo="'+u.id+'">'+(u.image_id?'🖼 Galerie':'🖼 Illustrer')+'</button>'+(extra>0?'<details><summary>Voir '+extra+' autre'+(extra>1?'s exemples':' exemple')+'</summary>'+u.x.slice(1).map(row).join('')+'</details>':'')+'</article>'
}
const lexBtn=(mode,title,id=0)=>'<button class="hot" data-lex="'+mode+'" data-id="'+id+'">'+title+'</button>'
const ready=s=>s.uses.some(u=>C[u.id])
const similar=w=>d.senses.filter(s=>norm(s.forme)===norm(w))
const examples35=n=>n.uses.map(u=>'<p><b>'+esc(u.book.titre)+'</b> · '+esc(u.step.titre)+'<br>'+u.x.map(x=>esc(x.phrase)).join('<br>')+'</p>').join('')
function lexical35(mode,id){
 if(dirtyView||busy){message('Actualise les données avant de continuer.');return}
 const s=mode==='editSense'?S[id]:null
 const w=s?.forme||''
 const gen=(s?gender(s):'').replace(' / ','')
 const input=(key,title,val,max,attrs='')=>'<label>'+title+'<input '+attrs+' maxlength="'+max+'" id="lx'+key+'" value="'+esc(val)+'"></label>'
 editing=true
 modal('<h2>'+({editSense:'Modifier le sens',createSense:'Nouveau sens'})[mode]+'</h2>'+
 (s?'<details><summary>'+esc(w)+' · '+(s).uses.length+' cartes concernées</summary>'+examples35(s)+'</details>':'')+
 '<form id="editorForm">'+(
 input('Word','Graphie sans article',w,40,'required')+'<div id="twins"></div>'+
 '<label>Genre admis<select id="lxGender" required>'+opt('','Choisir…')+opt('M','Masculin')+opt('F','Féminin')+opt('MF','Masculin et féminin')+'</select></label>'+
 '<label>Définition · 150 caractères<input id="lxDef" required maxlength="150" value="'+esc(s?.definition||'')+'"></label>'+
 input('Api','API · partagée par tous les sens du mot, sans barres',s?.api||'',64)+
 '<p class="notice">'+(s?'Cette modification concerne toutes les cartes de ce sens. Les autres sens de la même graphie restent inchangés.':'Les fiches sans illustration restent hors jeu.')+'</p>')+
 '<p class="error" id="bad35" role="alert"></p><button class="hot">Enregistrer dans MySQL</button></form>')
 {
 $('lxGender').value=gen
 const warn=()=>{
 const similarWords=similar($('lxWord').value.trim()).filter(x=>x.id!==s?.id)
 $('twins').innerHTML=similarWords.length?'<div class="notice">'+similarWords.map(t=>'<p>'+esc(t.forme)+' · '+gender(t)+' · '+esc(t.definition)+'</p>').join('')+'<label><input type="checkbox" required id="lxDistinct"> Je confirme que ce sens est distinct.</label></div>':''
 }
 $('lxWord').oninput=warn;warn()
 }
 $('editorForm').onsubmit=event=>{
 event.preventDefault()
 send35({op:mode,sense:s?.id||0,forme:$('lxWord').value.trim(),genres:$('lxGender').value,definition:$('lxDef').value.trim(),api:$('lxApi').value.trim(),distinct:!!$('lxDistinct')?.checked})
 }
}
function density35(){
 const toggle=host.classList.toggle('wide35')
 try{localStorage.setItem('tqg35-wide',toggle?'yes':'no')}catch{}
 $('density').textContent=toggle?'↔ Trois colonnes':'↔ Deux colonnes'
}
let revision='',dirtyView=false
const action=(op,text,b=0,e=0,id=0,cls='',delta=0)=>'<button class="'+cls+'" data-op="'+op+'" data-b="'+b+'" data-e="'+e+'" data-i="'+id+'" data-d="'+delta+'">'+esc(text)+'</button>'
function arrows(op,b,e,i,index,len){
 return (index>0?action(op,'↑ Monter',b,e,i,'',-1):'')+(index<len-1?action(op,'↓ Descendre',b,e,i,'',1):'')
}
function editorBook(b){
 const group=!!b.children,items=group?b.children:b.steps
 buildDeck(b.ids,group?items.flatMap(t=>t.steps.map(e=>e.id)):items.map(e=>e.id))
 const bar='<div class="row">'+action(group?'join':'addStep',group?'＋ Ajouter une collection':'＋ Étape',b.id,0,0,'hot')+playing()+(group?'':action('assign','Changer de groupe',b.id))+action(group?'renameGroup':'rename','Renommer',b.id)+action(group?'copyGroup':'copy','Dupliquer',b.id)+action(group?'deleteGroup':'delete','Supprimer',b.id,0,0,'danger')+'</div>'
 const parents=group?link('books','← Bibliothèque'):b.groupe_id?link('group/'+b.groupe_id,'↗ '+d.groups.find(g=>g.id===b.groupe_id).titre):badge('Sans groupe')
 return h(b.titre,(group?'Groupe · ':'')+items.length+(group?' collections':' étapes')+' · '+b.ids.length+' sens jouables · '+(blocked35(b))+' entrées à compléter',bar)+parents+
 (items.length?'<div class="grid">'+items.map((t,i)=>{
 const todo=group?blocked35(t):t.uses.filter(u=>!C[u.id]).length
 return '<article class="organize"><a href="#edition/'+(group?'book/':'step/')+t.id+'"><small>'+(group?'Collection ':'Étape ')+(i+1)+'</small><strong>'+esc(t.titre)+' →</strong>'+badge(t.ids.length+' sens')+' '+badge(todo+' à compléter',todo>0)+'</a><div class="row">'+(group?arrows('moveChild',b.id,0,t.id,i,items.length)+action('leave','Détacher',b.id,0,t.id):arrows('moveStep',b.id,t.id,0,i,items.length)+action('renameStep','Renommer',b.id,t.id))+'</div></article>'
 }).join('')+'</div>':'<article>🌱 '+(group?'Ajoute une collection de la bibliothèque.':'Crée ta première étape pour y ajouter des noms.')+'</article>')
}
function editorStep(e){
 const b=e.collection_id,z=e.id
 buildDeck(e.ids,[z])
 const btn=(op,text,id=0,cls='')=>action(op,text,b,z,id,cls)
 return h(e.titre,B[b].titre+' · '+deck.length+' sens jouables',
 '<div class="row">'+link('book/'+b,'← Étapes')+playing()+btn('renameStep','Renommer')+btn('copyStep','Dupliquer')+btn('deleteStep','Supprimer',0,'danger')+'</div>')+
 '<div class="row">'+btn('attach','＋ Sens du dictionnaire',0,'hot')+'</div>'+
 '<div class="uses35">'+e.uses.map((u,i)=>usage(u,true).replace('</article>','<div class="row tools">'+arrows('moveUse',b,z,u.id,i,e.uses.length)+btn('removeUse','Retirer de cette étape',u.id,'danger')+'</div></article>')).join('')+'</div>'
}
async function send35(cmd){
 if(busy||dirtyView)return
 busy=true;lock(true);$('close').disabled=true
 const form=$('editorForm')
 if(form)form.inert=true
 let saved
 try{
 saved=await api(url,{...cmd,revision})
 dirtyView=true;editing=false;$('dlg').close()
 $('status').textContent='Enregistré · Relecture…'
 await refresh62()
 const r=await api(url)
 snapshot=raw;revision=r.revision;prepare(r.data,r.images);ref=r.ref;dirtyView=false
 $('status').textContent='✓ MySQL · Enregistré · '+saved.ref
 message('')
 const route='#edition/'+saved.dest
 if(route!==location.hash){
  if(['delete','deleteStep','deleteGroup'].includes(cmd.op))history.replaceState(history.state,'',route)
  else history.pushState({from62:true},'',route)
  current='#'+saved.dest;window.scrollTo(0,0)
 }
 render()
 }catch(err){
 const msg=(saved?'Écriture confirmée, actualise pour relire. ':'Enregistrement non confirmé. ')+err.message
 if($('dlg').open&&$('bad35'))$('bad35').textContent=msg
 else message(msg)
 }finally{busy=false;lock(false);$('close').disabled=false;if(form)form.inert=false}
}
function validateTitle54(field,count){
 const size=Array.from(field.value).length
 const error=size>64?'Retire '+(size-64)+' caractère(s) pour enregistrer.':!field.value.trim()?'Saisis un titre.':''
 field.setCustomValidity(error)
 count.textContent=size+' / 64'+(size>64?' · '+error:'')
 count.className=size>64?'error':''
 return !error
}
function edit35(btn){
 if(busy)return
 if(dirtyView){message('Actualise les données avant de continuer.');return}
 const {op,b,e,i,d:jump}=btn.dataset
 const cmd={op,book:+b,step:+e,target:+i,delta:+jump},book=['renameGroup','copyGroup','deleteGroup','join','leave','moveChild'].includes(op)?d.groups.find(g=>g.id==b):B[b],step=E[e]
 if(op.startsWith('move')||op==='include')return send35(cmd)
 const titles={assign:'Changer de groupe',createGroup:'Nouveau groupe',renameGroup:'Renommer le groupe',copyGroup:'Dupliquer le groupe',deleteGroup:'Supprimer le groupe',create:'Nouvelle collection',rename:'Renommer la collection',copy:'Dupliquer la collection',addStep:'Nouvelle étape',renameStep:'Renommer l’étape',copyStep:'Dupliquer l’étape',delete:'Supprimer la collection',deleteStep:'Supprimer l’étape',join:'Associer une collection',leave:'Détacher cette collection',attach:'Ajouter un sens',removeUse:'Retirer cette carte'}
 const input=(name,text,val='',max=64)=>'<label>'+text+'<input autocomplete="off" name="'+name+'" required maxlength="'+max+'" value="'+esc(val)+'"></label>'
 const select=(name,text,list)=>'<label>'+text+'<select name="'+name+'" required>'+list+'</select></label>'
 const titleInput=value=>'<label>Titre<input id="title54" name="title" required autocomplete="off" aria-describedby="count54" value="'+esc(value)+'"></label><small aria-live="polite" id="count54"></small>'
 let html='',list,searchable=false
 const chooseGroup=()=>select('target','Groupe',opt(0,'Sans groupe')+d.groups.map(g=>opt(g.id,g.titre)).join(''))
 if(op==='assign')html=chooseGroup()+'<p>La collection rejoint la fin du groupe choisi. Ses étapes restent intactes.</p>'
 else if(op==='deleteGroup'){
 cmd.confirm=+b
 html='<p>Les '+book.children.length+' collections de « '+esc(book.titre)+' » resteront dans la bibliothèque, sans groupe.</p><label><input type="checkbox" required> Supprimer le groupe uniquement</label>'
 }else if(['createGroup','renameGroup','copyGroup'].includes(op)){
 html=titleInput(op==='createGroup'?'':op==='copyGroup'?'Copie · '+book.titre:book.titre)
 if(op==='copyGroup')html+='<p>Création de '+book.children.length+' nouvelles collections avec leurs étapes et cartes. Les fiches et images restent partagées.</p><label><input required type="checkbox"> Confirmer la copie des collections</label>'
 }else  if(['create','rename','copy','addStep','renameStep','copyStep'].includes(op)){
 if(op==='create')html+=chooseGroup()
 const title=op==='create'||op==='addStep'?'':(op.startsWith('copy')?'Copie · ':'')+(step||book).titre
 html+=titleInput(title)
 if(op==='copy'||op==='copyStep')html+='<p>Les phrases sont copiées, les sens restent partagés. Le classement de la collection n’est pas copié.</p>'
 }else if(['attach','join'].includes(op)){
 const values=op==='join'?d.books.filter(x=>x.groupe_id==null): d.senses.filter(x=>!step.uses.some(u=>u.item===x))
 if(op==='join')html='<p>Seules les collections sans groupe sont proposées. Pour déplacer une collection déjà classée, ouvre-la et choisis « Changer de groupe ».</p>'
 list=values.map(x=>[x.id,op==='join'?x.titre+' · '+bookCode55(x):x.forme+' · '+(gender(x)+' · '+x.definition)])
 searchable=true
 if(op!=='join')html+=input('title','Exemple dans cette étape','',150)
 }else{
 let info=({leave:'La collection reste dans la bibliothèque.'})[op]||''
 if(['delete','deleteStep','removeUse'].includes(op)){
 const rows=op==='removeUse'?[U[i]]:step?step.uses:book.steps.flatMap(x=>x.uses)
 cmd.confirm=+(op==='removeUse'?i:step?e:b)
 const target=op==='removeUse'?U[i].item.forme:(step||book).titre
 info='Supprimer définitivement « '+target+' » ici ? '+rows.length+' cartes et '+rows.reduce((n,x)=>n+x.x.length,0)+' exemples seront supprimés. Les autres collections sont conservées.'
 }
 html='<p>'+esc(info)+'</p><label><input type="checkbox" required> Je confirme cette opération.</label>'
 }
 if(searchable)html='<label>Rechercher<input id="find35" type="search"></label><label>Choisir<select name="target" id="pick35" required></select></label>'+html
 editing=true;modal('<h2>'+titles[op]+'</h2><form id="editorForm">'+html+'<p class="error" id="bad35" role="alert"></p><button class="hot">Enregistrer dans MySQL</button></form>')
 if(searchable){
 const update=()=>{$('pick35').innerHTML=opt('','Choisir…')+list.filter(x=>norm(x[1]).includes(norm($('find35').value))).map(x=>opt(...x)).join('')}
 $('find35').oninput=update;update()
 }
 const f=$('editorForm')
 const field=$('title54')
 if(field){field.oninput=()=>validateTitle54(field,$('count54'));field.oninput()}
 if(op==='assign')f.elements.target.value=String(book.groupe_id||0)
 f.onsubmit=event=>{
 event.preventDefault()
 if(field&&!validateTitle54(field,$('count54')))return
 const values=Object.fromEntries(new FormData(f))
 for(const key of ['target','group'])if(key in values)values[key]=Number(values[key])
 send35({...cmd,...values})
 }
}

function render(){
 if(!d)return
 const [tab,a,k]=(current.slice(1)||'books').split('/'),id=Number(a),main=$('main')
 const page=({group:'books',book:'books',step:'books',sense:'lex'})[tab]||tab
 for(const x of root.querySelectorAll('[data-page]'))x.classList.toggle('active',x.dataset.page===page)
 deck=[]
 if(tab==='books'){
 const active=d.books.filter(b=>b.steps.length)
 main.innerHTML=h('Mes collections 📚',d.groups.length+' groupes · '+d.books.length+' collections · '+active.length+' collections avec étapes · '+d.steps.length+' étapes',action('create','＋ Collection',0,0,0,'hot')+action('createGroup','＋ Groupe'))+filterBox(opt('','Toutes')+opt('groups','Groupes')+opt('free','Sans groupe')+opt('yes','Avec étapes')+opt('no','À préparer'),'Titre, COL-1306 ou mot de la collection…')
 searchable([...d.groups,...[...d.books].sort((a,b)=>Number(!!b.steps.length)-Number(!!a.steps.length))],bookTile,(b,t,f)=>(!f||(f==='groups'?!!b.children:!b.children&&(f==='free'?b.groupe_id==null:!!b.steps.length===(f==='yes'))))&&(!t||(!b.children&&b.id===number55(t))||norm([b.titre,bookCode55(b),...b.ids.map(i=>S[i].forme),...(b.children||[]).map(x=>x.titre)].join(' ')).includes(t)))
 }else if(tab==='group'&&d.groups.some(g=>g.id===id)){
 main.innerHTML=editorBook(d.groups.find(g=>g.id===id))
 }else if(tab==='book'&&B[id]){
 main.innerHTML=editorBook(B[id])
 }else if(tab==='step'&&E[id]){
 main.innerHTML=editorStep(E[id])
 }else if(tab==='lex'||tab==='needs'){
 const items=d.senses
 main.innerHTML=h('Dictionnaire 📖',unique(items.map(s=>s.forme)).length+' graphies · '+items.length+' sens',lexBtn('createSense','＋ Nouveau sens'))+filterBox(opt('','Tous')+opt('M','Masculin')+opt('F','Féminin')+opt('MF','Deux genres')+opt('wait','Hors jeu'))
 searchable(items,itemTile,(s,t,f)=>(!f||(f==='wait'?!ready(s):[...f].every(g=>gender(s).includes(g))))&&(!t||norm([s.forme,s.definition,...s.uses.flatMap(u=>u.x.map(x=>x.phrase))].join(' ')).includes(t)))
 }else if(tab==='sense'&&S[id]){
 const s=S[id]
 buildDeck([id])
 main.innerHTML='<button data-full="'+id+'">Ouvrir la fiche complète →</button>'+h(s.forme+' · '+gender(s),s.uses.length+' cartes '+(s.api?' · /'+s.api+'/':''),lexBtn('editSense','Modifier la fiche',id)+playing()+(ready(s)?'':badge('Hors jeu',true)))+'<p>'+esc(s.definition)+'</p><div class=uses35>'+s.uses.map(u=>usage(u)).join('')+'</div>'
 }else if(tab==='stats'){
 main.innerHTML=h('Tableau de bord 📊','Bibliothèque · Réf. '+ref)+ '<div class="grid">'+[['Collections',d.books.length],['Étapes',d.steps.length],['Cartes',d.uses.length],['Cartes jouables',d.cards.length],['Sens jouables',unique(d.cards.map(c=>U[c.carte_id].sens_id)).length],['Exemples',d.examples.length],['Miniatures chargées',Object.keys(imgs).length]].map(([t,n])=>'<article><small>'+t+'</small><h1>'+n+'</h1></article>').join('')+'</div><h2>Collection</h2><div class="grid">'+d.books.filter(b=>b.steps.length).map(bookTile).join('')+'</div>'
 }else main.innerHTML=link('books','Retour à la bibliothèque')
}
function modal(html){
 $('panel').innerHTML=html;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0
}
function quiz(){
 const {u}=deck[pos]
 modal('<h2>Essai · '+(pos+1)+' / '+deck.length+'</h2><div class="quiz">'+(pic(u)||'<p>Illustration indisponible</p>')+'<h1>'+esc(u.item.forme)+'</h1><details><summary>Définition</summary>'+esc(u.item.definition)+'</details><div id="answer">'+(pic(u)?'<button class="hot" data-act="M">Masculin</button><button class="hot" data-act="F">Féminin</button>':'<button data-act="next">Passer</button>')+'</div></div>')
}
function answer(g){
 const {u,x}=deck[pos],s=u.item,ok=gender(s).includes(g)
 let lines=[x.phrase]
 $('answer').innerHTML=badge(ok?'Bravo !':'Réponse attendue · '+gender(s),!ok)+(s.accepte_m&&s.accepte_f?' Les deux genres sont admis.':'')+lines.map(y=>'<p>'+esc(y)+'</p>').join('')+'<button data-act="next">'+(pos+1===deck.length?'Terminer':'Suivant →')+'</button>'
}
function edit(id,rang){
 const u=U[id],x=u.x.find(t=>t.rang===rang)
 editing=true
 modal('<h2>Corriger une phrase</h2><p>'+esc(u.book.titre)+' · '+esc(u.step.titre)+'</p><label>'+esc(u.item.forme)+'<textarea id="draft" maxlength="150">'+esc(x.phrase)+'</textarea></label>'+'<p>150 caractères maximum. Seul cet exemple sera modifié.</p><p class="error" id="err" role="alert"></p><button id="save" class="hot">Enregistrer dans MySQL</button>')
 $('draft').focus()
 $('save').onclick=async()=>{
 if(busy||dirtyView)return
 const val=$('draft').value.trim()
 if(!val){$('err').textContent='La phrase est vide.';return}
 if(val===x.phrase){closeDialog();return}
 busy=true;lock(true);$('save').disabled=$('draft').disabled=$('close').disabled=true
 try{
 const r=await api(url,{id,rang,avant:x.phrase,phrase:val,revision})
 if(r.phrase!==val)throw Error('Écriture non confirmée. Actualise avant une nouvelle tentative.')
 editing=false;$('dlg').close();dirtyView=true;busy=false;await load(true);if(!dirtyView)$('status').textContent='✓ Phrase enregistrée · '+r.ref
 }catch(e){$('err').textContent=e.message+' · Conserve ton texte et vérifie avant de réessayer.'}
 finally{busy=false;lock(false);$('save').disabled=$('draft').disabled=$('close').disabled=false}
 }
}
function closeDialog(){if(!busy){editing=false;$('dlg').close()}}
function guide(){
 modal('<h2>Bibliothèque</h2><h3>Explorer</h3>Les collections avec étapes apparaissent en premier. Recherche par code (COL-1306 ou 13.06). Ouvre une vignette puis une étape. Titres des groupes, collections et étapes limités à 64 caractères, préfixe de copie compris. Retour conserve ta recherche.<h3>Tester</h3>Un seul tirage par sens. Une étape privilégie son propre exemple. Aucun score sauvegardé.<h3>Corriger</h3>Le bouton Corriger modifie une seule phrase en base après validation. Fermer abandonne le brouillon. Crée une collection puis une étape, ajoute des sens avec leurs exemples. Une fiche sans illustration est hors jeu. Chaque collection appartient à zéro ou un groupe. Utilise Changer de groupe pour la déplacer ou la détacher. Supprimer un groupe conserve ses collections. Les flèches enregistrent immédiatement chaque déplacement. Les suppressions confirmées sont définitives.<h3>Dépanner</h3>Actualise pour relire MySQL. Si la session expire, copie ta phrase avant de te reconnecter. Note la référence en cas d’erreur.')
}

 $('density').onclick=density35;try{if(localStorage.getItem('tqg35-wide')==='yes')density35()}catch{}
$('back62').onclick=()=>history.state?.from62?history.back():enter62('books')
$('reload').onclick=()=>load(true);$('help').onclick=guide
$('close').onclick=closeDialog
$('dlg').oncancel=e=>{e.preventDefault();closeDialog()}
window.addEventListener('beforeunload',e=>{if(editing){e.preventDefault();e.returnValue=''}})
root.addEventListener('click',e=>{
 const anchor=e.target.closest('a[href^="#edition/"]')
 if(anchor&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();enter62(anchor.hash.slice(9));return
 }
 const page=e.target.closest('[data-page]')
 if(page)return enter62(page.dataset.page)
 const photo=e.target.closest('[data-photo]')
 if(photo)return gallery46(+photo.dataset.photo)
 const full=e.target.closest('[data-full]')
 if(full){mode='Dictionnaire';openWord(Number(full.dataset.full));return}

 const lx=e.target.closest('[data-lex]');if(lx)return lexical35(lx.dataset.lex,+lx.dataset.id)
 const op=e.target.closest('[data-op]');if(op)return edit35(op)
 let btn=e.target.closest('[data-act]');if(!btn||busy)return
 const {act,id,rang}=btn.dataset
 if(act==='play'){pos=0;quiz()}
 if(act==='next'){if(++pos===deck.length){closeDialog();render()}else quiz()}
 if(act==='M'||act==='F')answer(act)
 if(act==='edit'){if(dirtyView)message('Actualise les données.');else edit(+id,+rang)}
 })

return {
 queue(action){pending=action},
 modalOpen(){return $('dlg').open},
 leave(){
  if(!current)return true
  if(windowBusy62()||(editing&&!confirm('Abandonner les modifications en cours ?'))){
   history.replaceState(null,'','#edition/'+current.slice(1));return false
  }
  closeDialog();return true
 },
 hide(){
  if(!current)return
  ++serial;current='';busy=false;pending=null;d=null
  $('main').replaceChildren()
 },
 open(dest){
  const next='#'+dest
  if(current)scrolls[current]=window.scrollY
  const reuse=current&&d&&!dirtyView&&!busy&&snapshot===raw
  current=next
  if(reuse&&!pending){render();requestAnimationFrame(()=>{if(current===next)window.scrollTo(0,scrolls[current]||0)});return}
  ++serial;busy=false;$('main').replaceChildren()
  load()
 }
}
})()
function request62(){return request(url)}
function windowBusy62(){return busy}
