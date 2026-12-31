'use strict'
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),unique=a=>[...new Set(a)],idx=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x]))
let d,imgs,B,E,S,U,C,deck=[],pos=0,busy=false,editing=false,ref='',search={},prev='',trail=[],scrolls={}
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
async function load(){
 if(busy||editing)return
 busy=true;message('');$('status').textContent='Lecture MySQL…'
 try{
 const r=await api(url);revision=r.revision;dirtyView=false;prepare(r.data,r.images);ref=r.ref
 $('login').hidden=true;$('main').hidden=false
 $('status').textContent='✓ MySQL · 035 · '+ref;render()
 let missed=unique(d.cards.map(c=>c.image_ref).filter(k=>!imgs[k])).length
 if(missed)message(missed+' miniatures manquent. Vérifie le transfert privé dans images33.')
 }catch(err){
 $('status').textContent='Lecture interrompue'
 if(err.status===401){d=null;$('main').replaceChildren();$('login').hidden=false;$('main').hidden=true;$('key').focus()}
 else message(err.message+' · Vérifie la 032 et actualise.')
 }finally{busy=false}
}
const h=(title,desc,more='')=>'<section class="hero"><small>TQuel Genre ?　/　LES COULISSES</small><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'+more+'</section>'
const link=(route,title)=>'<a class="btn" href="#'+route+'">'+esc(title)+'</a>'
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
 const key=location.hash||'#books',state=search[key]||['',''];$('q').value=state[0];if($('f'))$('f').value=state[1]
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
 return '<a class="tile" href="#'+(b.children?'group':'book')+'/'+b.id+'"><div class="art">'+(b.children?'🗂️':cover)+'</div><small>'+(!!b.children?'Groupe · '+b.children.length+' collections':esc(bookCode55(b))+' · '+b.steps.length+' étapes · '+esc(d.groups.find(g=>g.id===b.groupe_id)?.titre||'Sans groupe'))+'</small><strong>'+esc(b.titre)+'</strong><meter value="'+n+'" max="'+(n+m||1)+'"></meter><div>'+(n+m?badge(n+' sens')+' '+badge(m+' à compléter',!!m):badge('À préparer'))+'</div></a>'
}
function itemTile(s){
 return '<a class="tile" href="#'+'sense'+'/'+s.id+'">'+'<div class="art">'+(mainPic(s)||'🌱')+'</div>'+'<strong>'+esc(s.forme)+' '+badge(gender(s))+'</strong><small>'+esc(s.definition)+'</small><div>'+badge(unique(s.uses.map(u=>u.book.id)).length+' collections')+' '+s.uses.length+' cartes '+(!ready(s)?badge('Hors jeu',true):'')+'</div></a>'
}
function usage(u,inStep=false){
 const extra=u.x.length-1
 const row=x=>'<div class="phrase"><span>'+esc(x.phrase)+'</span><button data-act="edit" data-id="'+u.id+'" data-rang="'+x.rang+'">✎ Corriger</button></div>'
 const context='<a class="context" href="#book/'+u.book.id+'">'+esc(u.book.titre)+'</a><a class="word" href="#step/'+u.step.id+'">'+esc(u.step.titre)+' →</a>'
 const name='<a class="word" href="#'+'sense/'+u.item.id+'">'+esc(u.item.forme)+' ↗</a>'+badge(gender(u.item))
 return '<article class="use35"><div class="head35">'+(pic(u)||'<div class="bud">🌱</div>')+'<div>'+(inStep?name:context)+(u.sens_id&&!C[u.id]?badge('Non jouable',true):'')+'</div></div>'+u.x.slice(0,1).map(row).join('')+(extra>0?'<details><summary>Voir '+extra+' autre'+(extra>1?'s exemples':' exemple')+'</summary>'+u.x.slice(1).map(row).join('')+'</details>':'')+'</article>'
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
 const toggle=document.body.classList.toggle('wide35')
 try{localStorage.setItem('tqg35-wide',toggle?'yes':'no')}catch{}
 $('density').textContent=toggle?'↔ Trois colonnes':'↔ Deux colonnes'
}
function branch(ax,k){
 const codes=new Set([k]);let prevSize
 do{prevSize=codes.size;for(const e of d.edges)if(e.axe===ax&&codes.has(e.parent_code))codes.add(e.enfant_code)}while(prevSize!==codes.size)
 return {ids:unique(d.tags.filter(t=>t.axe===ax&&codes.has(t.code)).map(t=>t.sens_id)),books:unique(d.labels.filter(t=>t.axe===ax&&codes.has(t.code)).map(t=>t.collection_id))}
}
function nodeTile(n){
 return '<a class="tile" href="#node/'+encodeURIComponent(n.axe)+'/'+encodeURIComponent(n.code)+'"><small>'+esc(n.axe)+' · '+esc(n.code)+'</small><strong>'+esc(n.titre)+'</strong></a>'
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
 return '<article class="organize"><a href="#'+(group?'book/':'step/')+t.id+'"><small>'+(group?'Collection ':'Étape ')+(i+1)+'</small><strong>'+esc(t.titre)+' →</strong>'+badge(t.ids.length+' sens')+' '+badge(todo+' à compléter',todo>0)+'</a><div class="row">'+(group?arrows('moveChild',b.id,0,t.id,i,items.length)+action('leave','Détacher',b.id,0,t.id):arrows('moveStep',b.id,t.id,0,i,items.length)+action('renameStep','Renommer',b.id,t.id))+'</div></article>'
 }).join('')+'</div>':'<article>🌱 '+(group?'Ajoute une collection de la bibliothèque.':'Crée ta première étape pour y ajouter des noms ou des règles.')+'</article>')
}
const criteria={GENRE:'Genre admis',TERMINAISON:'Terminaison',BRANCHE:'Branche du Jardin',GENRES_DISTINCTS:'Même mot, autre genre',DOUBLE_GENRE:'Deux genres admis'}
function editorStep(e){
 const b=e.collection_id,z=e.id, rules=d.rules.filter(r=>r.etape_id===z),excluded=d.excluded.filter(x=>x.etape_id===z)
 buildDeck(e.ids,[z])
 const btn=(op,text,id=0,cls='')=>action(op,text,b,z,id,cls)
 return h(e.titre,B[b].titre+' · '+(rules.length?(e.uses.length?'Hybride':'Dynamique'):'Manuelle')+' · '+deck.length+' sens jouables',
 '<div class="row">'+link('book/'+b,'← Étapes')+playing()+btn('renameStep','Renommer')+btn('copyStep','Dupliquer')+btn('deleteStep','Supprimer',0,'danger')+'</div>')+
 '<div class="row">'+btn('attach','＋ Sens du dictionnaire',0,'hot')+btn('rule','⚡ Ajouter une règle')+'</div>'+
 (rules.length?'<article><h3>Règles de sélection</h3>'+rules.map(r=>'<div class="phrase"><span>Groupe '+r.groupe+' · '+esc(criteria[r.critere])+' '+esc(r.valeur??d.nodes.find(n=>n.axe===r.axe&&n.code===r.code)?.titre)+'</span>'+btn('unrule','Retirer',r.id)+'</div>').join('')+'</article>':'')+
 (excluded.length?'<article><h3>Exclusions</h3>'+excluded.map(x=>btn('include','Réintégrer · '+S[x.sens_id].forme,x.sens_id)).join(' ')+'</article>':'')+
 '<div class="uses35">'+e.uses.map((u,i)=>usage(u,true).replace('</article>','<div class="row tools">'+arrows('moveUse',b,z,u.id,i,e.uses.length)+btn('removeUse','Retirer de cette étape',u.id,'danger')+'</div></article>')).join('')+'</div>'+
 '<div class="grid">'+e.ids.filter(i=>!e.uses.some(u=>u.sens_id===i)).map(i=>'<div>'+itemTile(S[i])+btn('exclude','Exclure de cette étape',i)+'</div>').join('')+'</div>'
}
async function send35(cmd){
 if(busy||dirtyView)return
 busy=true;$('close').disabled=true
 const form=$('editorForm')
 if(form)form.inert=true
 let saved
 try{
 saved=await api(url,{...cmd,revision})
 dirtyView=true;editing=false;$('dlg').close()
 $('status').textContent='Enregistré · Relecture…'
 const r=await api(url)
 revision=r.revision;prepare(r.data,r.images);ref=r.ref;dirtyView=false
 $('status').textContent='✓ MySQL · Enregistré · '+saved.ref
 message('')
 const route='#'+saved.dest
 if(route!==location.hash){if(['delete','deleteStep'].includes(cmd.op)){trail=[];prev=route;history.replaceState(null,'',route);render();window.scrollTo(0,0)}else location.hash=route}
 else render()
 }catch(err){
 const msg=(saved?'Écriture confirmée, actualise pour relire. ':'Enregistrement non confirmé. ')+err.message
 if($('dlg').open&&$('bad35'))$('bad35').textContent=msg
 else message(msg)
 }finally{busy=false;$('close').disabled=false;if(form)form.inert=false}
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
 const titles={assign:'Changer de groupe',createGroup:'Nouveau groupe',renameGroup:'Renommer le groupe',copyGroup:'Dupliquer le groupe',deleteGroup:'Supprimer le groupe',create:'Nouvelle collection',rename:'Renommer la collection',copy:'Dupliquer la collection',addStep:'Nouvelle étape',renameStep:'Renommer l’étape',copyStep:'Dupliquer l’étape',delete:'Supprimer la collection',deleteStep:'Supprimer l’étape',join:'Associer une collection',leave:'Détacher cette collection',attach:'Ajouter un sens',rule:'Ajouter une règle',unrule:'Retirer cette règle',exclude:'Exclure ce sens',removeUse:'Retirer cette carte'}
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
 if(op==='copyGroup')html+='<p>Création de '+book.children.length+' nouvelles collections avec leurs étapes et cartes. Les fiches et images restent partagées. Les classements du Jardin ne sont pas copiés.</p><label><input required type="checkbox"> Confirmer la copie des collections</label>'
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
 }else if(op==='rule'){
 html='<p>Dans un groupe, tous les critères s’appliquent (ET). Un autre groupe ajoute une alternative (OU).</p><label>Groupe<input type="number" min="1" max="999" value="1" name="group" required></label>'+select('criterion','Critère',Object.entries(criteria).map(([v,t])=>opt(v,t)).join(''))+'<div id="args"></div>'
 }else{
 let info=({leave:'La collection reste dans la bibliothèque.',unrule:'La sélection dynamique sera recalculée.',exclude:'Le sens reste dans le dictionnaire.'})[op]||''
 if(['delete','deleteStep','removeUse'].includes(op)){
 const rows=op==='removeUse'?[U[i]]:step?step.uses:book.steps.flatMap(x=>x.uses)
 cmd.confirm=+(op==='removeUse'?i:step?e:b)
 const target=op==='removeUse'?U[i].item.forme:(step||book).titre
 info='Supprimer définitivement « '+target+' » ici ? '+rows.length+' cartes et '+rows.reduce((n,x)=>n+x.x.length,0)+' exemples seront supprimés. Les règles liées aux étapes supprimées disparaissent également. Les autres collections sont conservées. Une sélection dynamique peut changer si un sens perd son dernier exemple.'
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
 if(op==='rule'){
 const c=f.elements.criterion
 c.onchange=()=>{$('args').innerHTML=c.value==='GENRE'?select('title','Genre',opt('M','Masculin')+opt('F','Féminin')):c.value==='TERMINAISON'?input('title','Terminaison sans tiret','',160):c.value==='BRANCHE'?select('branch','Branche et descendants',d.nodes.filter(n=>n.axe!=='ATL').map(n=>opt(n.axe+'/'+n.code,n.axe+' · '+n.code+' · '+n.titre)).join('')):''}
 c.onchange()
 }
 f.onsubmit=event=>{
 event.preventDefault()
 if(field&&!validateTitle54(field,$('count54')))return
 const values=Object.fromEntries(new FormData(f))
 for(const key of ['target','group'])if(key in values)values[key]=Number(values[key])
 if(values.branch)[values.axis,values.code]=values.branch.split('/')
 send35({...cmd,...values})
 }
}

function render(){
 if(!d)return
 const [tab,a,k]=(location.hash.slice(1)||'books').split('/'),id=Number(a),main=$('main')
 const page=({group:'books',book:'books',step:'books',sense:'lex',node:'garden'})[tab]||tab
 for(const x of document.querySelectorAll('nav a'))x.classList.toggle('active',x.hash==='#'+page)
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
 const tags=d.tags.filter(t=>t.sens_id===id).map(t=>d.nodes.find(n=>n.axe===t.axe&&n.code===t.code)).filter(Boolean)
 main.innerHTML=h(s.forme+' · '+gender(s),s.uses.length+' cartes '+(s.api?' · /'+s.api+'/':''),lexBtn('editSense','Modifier la fiche',id)+playing()+(ready(s)?'':badge('Hors jeu',true)))+'<p>'+esc(s.definition)+'</p><div class=grid>'+tags.map(nodeTile).join('')+'</div><div class=uses35>'+s.uses.map(u=>usage(u)).join('')+'</div>'
 }else if(tab==='garden'){
 const children=new Set(d.edges.map(e=>e.axe+'/'+e.enfant_code))
 main.innerHTML=h('Le Jardin 🌱','Explore les racines ou cherche une branche. Les classements initiaux sont des propositions.')+filterBox(opt('','Tous les axes')+opt('M01','Nature')+opt('M02','Thèmes')+opt('M03','Lieux')+opt('ATL','Univers de l’Atlas'),'Chercher dans les racines et les branches…')
 searchable(d.nodes,nodeTile,(n,t,f)=>(!f||n.axe===f)&&(t?norm(n.titre+' '+n.code).includes(t):!children.has(n.axe+'/'+n.code)))
 }else if(tab==='node'&&d.nodes.some(n=>n.axe===a&&n.code===k)){
 const n=d.nodes.find(n=>n.axe===a&&n.code===k),r=branch(a,k),kids=d.edges.filter(e=>e.axe===a&&e.parent_code===k).map(e=>d.nodes.find(z=>z.axe===a&&z.code===e.enfant_code))
 buildDeck(r.ids)
 main.innerHTML=h(n.titre,r.ids.length+' sens · '+r.books.length+' collections · descendants inclus',playing())+'<div class="grid">'+kids.map(nodeTile).join('')+r.books.map(i=>bookTile(B[i])).join('')+r.ids.map(i=>itemTile(S[i])).join('')+'</div>'
 }else if(tab==='stats'){
 main.innerHTML=h('Tableau de bord 📊','Lecture directe de la 032 · Réf. '+ref)+ '<div class="grid">'+[['Collections',d.books.length],['Étapes',d.steps.length],['Cartes',d.uses.length],['Cartes jouables',d.cards.length],['Sens jouables',unique(d.cards.map(c=>U[c.carte_id].sens_id)).length],['Exemples',d.examples.length],['Nœuds du Jardin',d.nodes.length],['Miniatures chargées',Object.keys(imgs).length]].map(([t,n])=>'<article><small>'+t+'</small><h1>'+n+'</h1></article>').join('')+'</div><h2>Collection</h2><div class="grid">'+d.books.filter(b=>b.steps.length).map(bookTile).join('')+'</div>'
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
 busy=true;$('save').disabled=$('draft').disabled=$('close').disabled=true
 try{
 const r=await api(url,{id,rang,avant:x.phrase,phrase:val,revision})
 if(r.phrase!==val)throw Error('Écriture non confirmée. Actualise avant une nouvelle tentative.')
 editing=false;$('dlg').close();dirtyView=true;busy=false;await load();if(!dirtyView)$('status').textContent='✓ Phrase enregistrée · '+r.ref
 }catch(e){$('err').textContent=e.message+' · Conserve ton texte et vérifie avant de réessayer.'}
 finally{busy=false;$('save').disabled=$('draft').disabled=$('close').disabled=false}
 }
}
function closeDialog(){if(!busy){editing=false;$('dlg').close()}}
function guide(){
 modal('<h2>Les Coulisses · 035</h2><h3>Explorer</h3>Les collections alimentées apparaissent en premier. Recherche par code (COL-1306 ou 13.06). Ouvre une vignette puis une étape. Titres des groupes, collections et étapes limités à 64 caractères, préfixe de copie compris. Retour conserve ta recherche.<h3>Tester</h3>Un seul tirage par sens. Une étape privilégie son propre exemple. Le Jardin pioche parmi toutes les cartes du sens. Aucun score sauvegardé.<h3>Corriger</h3>Le bouton Corriger modifie une seule phrase en base après validation. Fermer abandonne le brouillon. Crée une collection puis une étape, ajoute des sens avec leurs exemples ou une règle. Une règle peut renvoyer zéro carte. Les exclusions priment. Une fiche sans illustration est hors jeu. Les classements restent en consultation. Chaque collection appartient à zéro ou un groupe. Utilise Changer de groupe pour la déplacer ou la détacher. Supprimer un groupe conserve ses collections. Les flèches enregistrent immédiatement chaque déplacement. Les suppressions confirmées sont définitives.<h3>Dépanner</h3>Actualise pour relire MySQL. Si la session expire, copie ta phrase avant de te reconnecter. Note la référence en cas d’erreur.')
}
function start(){
 if(window.top!==window.self){document.body.replaceChildren();return}
 $('density').onclick=density35;try{if(localStorage.getItem('tqg35-wide')==='yes')density35()}catch{}
 prev=location.hash||'#books'
 $('form').onsubmit=async e=>{
 e.preventDefault();if(busy)return
 busy=true
 const cle=$('key').value;$('key').value=''
 try{await api(auth+'login',{cle})}catch(err){message(err.message);return}finally{busy=false}
 await load()
 }
 $('reload').onclick=load;$('help').onclick=guide
 $('quit').onclick=async()=>{if(busy)return;try{await api(auth+'logout',{});location.reload()}catch(err){message(err.message)}}
 $('back').onclick=()=>{const dest=trail.pop()||'#books';goBack=true;if(dest===prev){goBack=false;return}location.hash=dest}
 $('close').onclick=closeDialog
 $('dlg').oncancel=e=>{e.preventDefault();closeDialog()}
 let goBack=false
 window.addEventListener('hashchange',()=>{
 const next=location.hash||'#books'
 if(busy&&editing){history.replaceState(null,'',prev);return}
 if(editing&&!confirm('Abandonner la correction ?')){history.replaceState(null,'',prev);return}
 closeDialog()
 scrolls[prev]=window.scrollY
 if(!goBack){if(trail.at(-1)===next)trail.pop();else trail.push(prev)}
 goBack=false;prev=next;render();window.scrollTo(0,scrolls[next]||0)
 })
 window.addEventListener('beforeunload',e=>{if(editing){e.preventDefault();e.returnValue=''}})
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 document.addEventListener('keydown',e=>{if(e.key==='F1'){e.preventDefault();if(!$('dlg').open)guide()}})
 document.addEventListener('click',e=>{
 const lx=e.target.closest('[data-lex]');if(lx)return lexical35(lx.dataset.lex,+lx.dataset.id)
 const op=e.target.closest('[data-op]');if(op)return edit35(op)
 let btn=e.target.closest('[data-act]');if(!btn||busy)return
 const {act,id,rang}=btn.dataset
 if(act==='play'){pos=0;quiz()}
 if(act==='next'){if(++pos===deck.length){closeDialog();render()}else quiz()}
 if(act==='M'||act==='F')answer(act)
 if(act==='edit'){if(dirtyView)message('Actualise les données.');else edit(+id,+rang)}
 })
 load()
}
start()

