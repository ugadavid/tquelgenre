'use strict'
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),unique=a=>[...new Set(a)],idx=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x]))
let d,imgs,B,E,S,N,U,C,deck=[],pos=0,busy=false,editing=false,ref='',search={},prev='',trail=[],scrolls={}
const auth='../../api/v1/index.php?action=',url='../../api/v1/coulisses34.php'
async function api(path,body){
 const res=await fetch(path,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(25000),...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':path===url?'034':'010'},body:JSON.stringify(body)}:{})})
 let r
 try{r=await res.json()}catch{throw Error('Réponse illisible · HTTP '+res.status)}
 if(!res.ok)throw Object.assign(Error((r.erreur||'Erreur')+' · '+res.status+' · Réf. '+(r.ref||'?')),{status:res.status})
 return r
}
function prepare(data,images){
 // Normaliser également les connexions PDO qui renvoient les entiers sous forme de chaînes.
 for(const rows of Object.values(data))for(const r of rows)for(const k of ['id','rang','parcours_id','groupe_id','usage_id','etape_id','sens_id','besoin_id','accepte_m','accepte_f','parcours','emplois','manuel'])if(r[k]!=null)r[k]=Number(r[k])
 d=data;imgs=images;B=idx(d.books);E=idx(d.steps);S=idx(d.senses);N=idx(d.needs);U=idx(d.uses);C=idx(d.cards,'usage_id')
 const pool=new Set(d.pool.map(x=>x.usage_id+'-'+x.rang))
 for(const b of d.books){b.steps=[];b.ids=[];b.todo=[]}
 for(const s of [...d.senses,...d.needs])s.uses=[]
 for(const e of d.steps){e.uses=[];e.ids=[];B[e.parcours_id].steps.push(e)}
 for(const u of d.uses){
  u.x=[];u.step=E[u.etape_id];u.book=B[u.step.parcours_id];u.step.uses.push(u)
  u.item=u.sens_id?S[u.sens_id]:N[u.besoin_id];u.item.uses.push(u)
  if(u.besoin_id)u.book.todo.push(u)
 }
 for(const x of d.examples){x.valid=pool.has(x.usage_id+'-'+x.rang);U[x.usage_id].x.push(x)}
 for(const a of d.selection){let e=E[a.etape_id];e.ids.push(a.sens_id);B[e.parcours_id].ids.push(a.sens_id)}
 for(const b of d.books){b.ids=unique(b.ids);b.children=d.groups.filter(g=>g.groupe_id===b.id).map(g=>B[g.parcours_id])}
 for(const b of d.books.filter(t=>t.nature==='G')){b.ids=unique(b.children.flatMap(x=>x.ids));b.todo=b.children.flatMap(x=>x.todo)}
}
function message(t){$('alert').textContent=t}
async function load(){
 if(busy||editing)return
 busy=true;message('');$('status').textContent='Lecture MySQL…'
 try{
 const r=await api(url);revision=r.revision;dirtyView=false;prepare(r.data,r.images);ref=r.ref
 $('login').hidden=true;$('main').hidden=false
 $('status').textContent='✓ MySQL · 034 · '+ref;render()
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
const pic=u=>{let src=imgs[C[u?.id]?.image_ref];return src?'<img loading="lazy" src="data:image/webp;base64,'+src+'" alt="">':''}
const mainPic=s=>pic(s.uses.find(u=>C[u.id]))
const gender=s=>[...(s.accepte_m?['M']:[]),...(s.accepte_f?['F']:[])].join(' / ')
const needGender=n=>d.proposals.filter(x=>x.besoin_id===n.id).map(x=>x.genre).join(' / ')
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
function bookTile(b){
 const n=b.ids.length,m=b.todo.length,cover=({1306:'🪠',1709:'🚗',6001:'🔧',6002:'🍳',6003:'🏠',6004:'🍽️'})[b.id]||'🌱'
 return '<a class="tile" href="#book/'+b.id+'"><div class="art">'+cover+'</div><small>'+(b.nature==='G'?'Regroupement · '+b.children.length+' parcours':esc(b.code_atlas||'Collection éditoriale')+' · '+b.steps.length+' étapes')+'</small><strong>'+esc(b.titre)+'</strong><meter value="'+n+'" max="'+(n+m||1)+'"></meter><div>'+(n+m?badge(n+' sens')+' '+badge(m+' à créer',!!m):badge('À préparer'))+'</div></a>'
}
function itemTile(s){
 const pending='emplois' in s
 return '<a class="tile" href="#'+(pending?'need':'sense')+'/'+s.id+'">'+(!pending?'<div class="art">'+(mainPic(s)||'🌱')+'</div>':'')+'<strong>'+esc(s.forme)+' '+badge(pending?needGender(s):gender(s))+'</strong><small>'+esc(pending?s.precision_sens:s.libelle)+'</small><div>'+badge(unique(s.uses.map(u=>u.book.id)).length+' parcours')+' '+s.uses.length+' usages</div></a>'
}
function usage(u){
 return '<article><div class="row">'+pic(u)+'<div>'+link('book/'+u.book.id,u.book.titre)+'<p>'+link('step/'+u.step.id,u.step.titre)+'</p>'+link((u.sens_id?'sense/':'need/')+u.item.id,u.item.forme)+' '+badge(u.sens_id?gender(u.item):'À créer',!u.sens_id)+'</div></div>'+u.x.map(x=>'<div class="phrase"><span>'+esc(x.phrase)+'</span><button data-act="edit" data-id="'+u.id+'" data-rang="'+x.rang+'">✎ Corriger</button></div>').join('')+'</article>'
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
 const group=b.nature==='G',items=group?b.children:b.steps
 buildDeck(b.ids,group?items.flatMap(t=>t.steps.map(e=>e.id)):items.map(e=>e.id))
 const bar='<div class="row">'+action(group?'join':'addStep',group?'＋ Ajouter un parcours':'＋ Étape',b.id,0,0,'hot')+playing()+action('rename','Renommer',b.id)+action('copy','Dupliquer',b.id)+action('delete','Supprimer',b.id,0,0,'danger')+'</div>'
 const parents=d.groups.filter(g=>g.parcours_id===b.id).map(g=>link('book/'+g.groupe_id,'↗ '+B[g.groupe_id].titre)).join(' ')
 return h(b.titre,(group?'Regroupement · ':'')+items.length+(group?' parcours':' étapes')+' · '+b.ids.length+' sens jouables · '+b.todo.length+' entrées à compléter',bar)+parents+
 (items.length?'<div class="grid">'+items.map((t,i)=>{
 const todo=group?t.todo.length:t.uses.filter(u=>u.besoin_id).length
 return '<article class="organize"><a href="#'+(group?'book/':'step/')+t.id+'"><small>'+(group?'Parcours ':'Étape ')+(i+1)+'</small><strong>'+esc(t.titre)+' →</strong>'+badge(t.ids.length+' sens')+' '+badge(todo+' à créer',todo>0)+'</a><div class="row">'+(group?arrows('moveChild',b.id,0,t.id,i,items.length)+action('leave','Détacher',b.id,0,t.id):arrows('moveStep',b.id,t.id,0,i,items.length)+action('renameStep','Renommer',b.id,t.id))+'</div></article>'
 }).join('')+'</div>':'<article>🌱 '+(group?'Ajoute un parcours de la bibliothèque.':'Crée ta première étape pour y ajouter des noms ou des règles.')+'</article>')
}
const criteria={GENRE:'Genre admis',TERMINAISON:'Terminaison',BRANCHE:'Branche du Jardin',GENRES_DISTINCTS:'Même mot, autre genre',DOUBLE_GENRE:'Deux genres admis'}
function editorStep(e){
 const b=e.parcours_id,z=e.id, rules=d.rules.filter(r=>r.etape_id===z),excluded=d.excluded.filter(x=>x.etape_id===z)
 buildDeck(e.ids,[z])
 const btn=(op,text,id=0,cls='')=>action(op,text,b,z,id,cls)
 return h(e.titre,B[b].titre+' · '+(rules.length?(e.uses.length?'Hybride':'Dynamique'):'Manuelle')+' · '+deck.length+' sens jouables',
 '<div class="row">'+link('book/'+b,'← Étapes')+playing()+btn('renameStep','Renommer')+btn('copyStep','Dupliquer')+btn('deleteStep','Supprimer',0,'danger')+'</div>')+
 '<div class="row">'+btn('attach','＋ Sens du dictionnaire',0,'hot')+btn('need','＋ Besoin existant')+btn('rule','⚡ Ajouter une règle')+'</div>'+
 (rules.length?'<article><h3>Règles de sélection</h3>'+rules.map(r=>'<div class="phrase"><span>Groupe '+r.groupe+' · '+esc(criteria[r.critere])+' '+esc(r.valeur??d.nodes.find(n=>n.axe===r.axe&&n.code===r.code)?.titre)+'</span>'+btn('unrule','Retirer',r.id)+'</div>').join('')+'</article>':'')+
 (excluded.length?'<article><h3>Exclusions</h3>'+excluded.map(x=>btn('include','Réintégrer · '+S[x.sens_id].forme,x.sens_id)).join(' ')+'</article>':'')+
 e.uses.map((u,i)=>usage(u).replace('</article>','<div class="row tools">'+arrows('moveUse',b,z,u.id,i,e.uses.length)+btn('removeUse','Retirer de cette étape',u.id,'danger')+'</div></article>')).join('')+
 '<div class="grid">'+e.ids.filter(i=>!e.uses.some(u=>u.sens_id===i)).map(i=>'<div>'+itemTile(S[i])+btn('exclude','Exclure de cette étape',i)+'</div>').join('')+'</div>'
}
async function send34(cmd){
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
 if($('dlg').open&&$('bad34'))$('bad34').textContent=msg
 else message(msg)
 }finally{busy=false;$('close').disabled=false;if(form)form.inert=false}
}
function edit34(btn){
 if(busy)return
 if(dirtyView){message('Actualise les données avant de continuer.');return}
 const {op,b,e,i,d:jump}=btn.dataset
 const cmd={op,book:+b,step:+e,target:+i,delta:+jump},book=B[b],step=E[e]
 if(op.startsWith('move')||op==='include')return send34(cmd)
 const titles={create:'Nouvelle collection',rename:'Renommer la collection',copy:'Dupliquer la collection',addStep:'Nouvelle étape',renameStep:'Renommer l’étape',copyStep:'Dupliquer l’étape',delete:'Supprimer la collection',deleteStep:'Supprimer l’étape',join:'Associer un parcours',leave:'Détacher ce parcours',attach:'Ajouter un sens',need:'Ajouter un besoin existant',rule:'Ajouter une règle',unrule:'Retirer cette règle',exclude:'Exclure ce sens',removeUse:'Retirer cet usage'}
 const input=(name,text,val='',max=200)=>'<label>'+text+'<input autocomplete="off" name="'+name+'" required maxlength="'+max+'" value="'+esc(val)+'"></label>'
 const select=(name,text,list)=>'<label>'+text+'<select name="'+name+'" required>'+list+'</select></label>'
 let html='',list,searchable=false
 if(['create','rename','copy','addStep','renameStep','copyStep'].includes(op)){
 if(op==='create')html+=select('nature','Type',opt('P','Parcours avec étapes')+opt('G','Regroupement de parcours'))
 const title=op==='create'||op==='addStep'?'':(op.startsWith('copy')?'Copie · ':'')+(step||book).titre
 html+=input('title','Titre',title,op.endsWith('Step')?200:220)
 if(op==='copy'||op==='copyStep')html+='<p>Les phrases sont copiées, les sens et besoins restent partagés. Un regroupement garde les mêmes parcours. Le classement du parcours et le code Atlas ne sont pas copiés.</p>'
 }else if(['attach','need','join'].includes(op)){
 const values=op==='join'?d.books.filter(x=>x.nature==='P'&&!book.children.includes(x)): (op==='need'?d.needs:d.senses).filter(x=>!step.uses.some(u=>u.item===x))
 list=values.map(x=>[x.id,op==='join'?x.titre+' · '+(x.code_atlas||x.id):x.forme+' · '+(op==='need'?needGender(x)+' · '+x.precision_sens:gender(x)+' · '+x.libelle)])
 searchable=true
 if(op!=='join')html+=input('title','Exemple dans cette étape','',2000)
 }else if(op==='rule'){
 html='<p>Dans un groupe, tous les critères s’appliquent (ET). Un autre groupe ajoute une alternative (OU).</p><label>Groupe<input type="number" min="1" max="999" value="1" name="group" required></label>'+select('criterion','Critère',Object.entries(criteria).map(([v,t])=>opt(v,t)).join(''))+'<div id="args"></div>'
 }else{
 let info=({leave:'Le parcours reste dans la bibliothèque.',unrule:'La sélection dynamique sera recalculée.',exclude:'Le sens reste dans le dictionnaire.'})[op]||''
 if(['delete','deleteStep','removeUse'].includes(op)){
 const rows=op==='removeUse'?[U[i]]:step?step.uses:book.steps.flatMap(x=>x.uses)
 cmd.confirm=+(op==='removeUse'?i:step?e:b)
 const target=op==='removeUse'?U[i].item.forme:(step||book).titre
 info='Supprimer définitivement « '+target+' » ici ? '+rows.length+' usages et '+rows.reduce((n,x)=>n+x.x.length,0)+' exemples seront supprimés. Les règles liées aux étapes supprimées disparaissent également. Les autres parcours sont conservés. Une sélection dynamique peut changer si un sens perd son dernier exemple.'
 }
 html='<p>'+esc(info)+'</p><label><input type="checkbox" required> Je confirme cette opération.</label>'
 }
 if(searchable)html='<label>Rechercher<input id="find34" type="search"></label><label>Choisir<select name="target" id="pick34" required></select></label>'+html
 editing=true;modal('<h2>'+titles[op]+'</h2><form id="editorForm">'+html+'<p class="error" id="bad34" role="alert"></p><button class="hot">Enregistrer dans MySQL</button></form>')
 if(searchable){
 const update=()=>{$('pick34').innerHTML=opt('','Choisir…')+list.filter(x=>norm(x[1]).includes(norm($('find34').value))).map(x=>opt(...x)).join('')}
 $('find34').oninput=update;update()
 }
 const f=$('editorForm')
 if(op==='rule'){
 const c=f.elements.criterion
 c.onchange=()=>{$('args').innerHTML=c.value==='GENRE'?select('title','Genre',opt('M','Masculin')+opt('F','Féminin')):c.value==='TERMINAISON'?input('title','Terminaison sans tiret','',160):c.value==='BRANCHE'?select('branch','Branche et descendants',d.nodes.filter(n=>n.axe!=='ATL').map(n=>opt(n.axe+'/'+n.code,n.axe+' · '+n.code+' · '+n.titre)).join('')):''}
 c.onchange()
 }
 f.onsubmit=event=>{
 event.preventDefault()
 const values=Object.fromEntries(new FormData(f))
 for(const key of ['target','group'])if(key in values)values[key]=Number(values[key])
 if(values.branch)[values.axis,values.code]=values.branch.split('/')
 send34({...cmd,...values})
 }
}

function render(){
 if(!d)return
 const [tab,a,k]=(location.hash.slice(1)||'books').split('/'),id=Number(a),main=$('main')
 const page=({book:'books',step:'books',need:'needs',sense:'lex',node:'garden'})[tab]||tab
 for(const x of document.querySelectorAll('nav a'))x.classList.toggle('active',x.hash==='#'+page)
 deck=[]
 if(tab==='books'){
 const active=d.books.filter(b=>b.steps.length)
 main.innerHTML=h('Mes collections 📚',d.books.length+' collections · '+active.length+' parcours avec étapes · '+d.steps.length+' étapes',action('create','＋ Collection',0,0,0,'hot')+' '+link('needs','🌱 '+d.needs.length+' besoins lexicaux'))+filterBox(opt('','Toutes')+opt('groups','Regroupements')+opt('yes','Avec étapes')+opt('no','À préparer'),'Titre, code ou nom dans une collection…')
 searchable([...d.books].sort((a,b)=>Number(b.id>=10000000)-Number(a.id>=10000000)||b.id>=10000000&&b.id-a.id||Number(!!b.steps.length)-Number(!!a.steps.length)),bookTile,(b,t,f)=>(!f||(f==='groups'?b.nature==='G':b.nature==='P'&&!!b.steps.length===(f==='yes')))&&(!t||norm([b.titre,b.code_atlas,...b.ids.map(i=>S[i].forme),...b.todo.map(u=>u.item.forme)].join(' ')).includes(t)))
 }else if(tab==='book'&&B[id]){
 main.innerHTML=editorBook(B[id])
 }else if(tab==='step'&&E[id]){
 main.innerHTML=editorStep(E[id])
 }else if(tab==='lex'||tab==='needs'){
 const pending=tab==='needs',items=pending?d.needs:d.senses
 main.innerHTML=h(pending?'Besoins lexicaux 🔭':'Dictionnaire 📖',pending?items.length+' besoins distincts · '+items.reduce((s,n)=>s+Number(n.emplois),0)+' usages à compléter · priorité aux plus partagés':unique(items.map(s=>s.forme)).length+' graphies représentées · '+items.length+' sens')+filterBox(opt('','Tous')+(pending?opt('2','Partagés')+opt('3','Trois parcours ou plus'):opt('M','Masculin')+opt('F','Féminin')+opt('MF','Deux genres')))
 searchable(items,itemTile,(s,t,f)=>(!f||(pending?s.parcours>=Number(f):[...f].every(g=>gender(s).includes(g))))&&(!t||norm([s.forme,s.libelle,s.precision_sens,...s.uses.flatMap(u=>u.x.map(x=>x.phrase))].join(' ')).includes(t)))
 }else if((tab==='sense'&&S[id])||(tab==='need'&&N[id])){
 const pending=tab==='need',s=pending?N[id]:S[id]
 if(!pending)buildDeck([id])
 const tags=pending?[]:d.tags.filter(t=>t.sens_id===id).map(t=>d.nodes.find(n=>n.axe===t.axe&&n.code===t.code)).filter(Boolean)
 main.innerHTML=h(s.forme+' · '+(pending?needGender(s):gender(s)),s.uses.length+' usages '+(s.api?' · /'+s.api+'/':''),playing())+(pending?'<p>'+esc(s.precision_sens)+'</p>':'<details><summary>Définition et branches</summary><p>'+esc(s.definition||s.libelle)+'</p><div class="grid">'+tags.map(nodeTile).join('')+'</div></details>')+s.uses.map(usage).join('')
 }else if(tab==='garden'){
 const children=new Set(d.edges.map(e=>e.axe+'/'+e.enfant_code))
 main.innerHTML=h('Le Jardin 🌱','Explore les racines ou cherche une branche. Les classements initiaux sont des propositions.')+filterBox(opt('','Tous les axes')+opt('M01','Nature')+opt('M02','Thèmes')+opt('M03','Lieux')+opt('ATL','Univers de l’Atlas'),'Chercher dans les racines et les branches…')
 searchable(d.nodes,nodeTile,(n,t,f)=>(!f||n.axe===f)&&(t?norm(n.titre+' '+n.code).includes(t):!children.has(n.axe+'/'+n.code)))
 }else if(tab==='node'&&d.nodes.some(n=>n.axe===a&&n.code===k)){
 const n=d.nodes.find(n=>n.axe===a&&n.code===k),r=branch(a,k),kids=d.edges.filter(e=>e.axe===a&&e.parent_code===k).map(e=>d.nodes.find(z=>z.axe===a&&z.code===e.enfant_code))
 buildDeck(r.ids)
 main.innerHTML=h(n.titre,r.ids.length+' sens · '+r.books.length+' collections · descendants inclus',playing())+'<div class="grid">'+kids.map(nodeTile).join('')+r.books.map(i=>bookTile(B[i])).join('')+r.ids.map(i=>itemTile(S[i])).join('')+'</div>'
 }else if(tab==='stats'){
 main.innerHTML=h('Tableau de bord 📊','Lecture directe de la 032 · Réf. '+ref)+ '<div class="grid">'+[['Collections',d.books.length],['Étapes',d.steps.length],['Usages',d.uses.length],['Usages jouables',d.cards.length],['Sens jouables',unique(d.cards.map(c=>U[c.usage_id].sens_id)).length],['Exemples',d.examples.length],['Besoins partagés',d.needs.filter(n=>n.parcours>1).length],['Nœuds du Jardin',d.nodes.length],['Miniatures chargées',Object.keys(imgs).length]].map(([t,n])=>'<article><small>'+t+'</small><h1>'+n+'</h1></article>').join('')+'</div><h2>Parcours avec étapes</h2><div class="grid">'+d.books.filter(b=>b.steps.length).map(bookTile).join('')+'</div>'
 }else main.innerHTML=link('books','Retour à la bibliothèque')
}
function modal(html){
 $('panel').innerHTML=html;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0
}
function quiz(){
 const {u}=deck[pos]
 modal('<h2>Essai · '+(pos+1)+' / '+deck.length+'</h2><div class="quiz">'+(pic(u)||'<p>Illustration indisponible</p>')+'<h1>'+esc(u.item.forme)+'</h1><details><summary>Définition</summary>'+esc(u.item.definition||u.item.libelle)+'</details><div id="answer">'+(pic(u)?'<button class="hot" data-act="M">Masculin</button><button class="hot" data-act="F">Féminin</button>':'<button data-act="next">Passer</button>')+'</div></div>')
}
function answer(g){
 const {u,x}=deck[pos],s=u.item,ok=gender(s).includes(g)
 let lines=[x.phrase]
 if(s.accepte_m&&s.accepte_f){
 const all=[x,...s.uses.flatMap(z=>z.x)].filter(t=>t.valid)
 lines=[g,g==='M'?'F':'M'].map(v=>all.find(t=>t.genre_illustre===v)?.phrase).filter(Boolean)
 }
 $('answer').innerHTML=badge(ok?'Bravo !':'Réponse attendue · '+gender(s),!ok)+(s.accepte_m&&s.accepte_f?' Les deux genres sont admis.':'')+lines.map(y=>'<p>'+esc(y)+'</p>').join('')+'<button data-act="next">'+(pos+1===deck.length?'Terminer':'Suivant →')+'</button>'
}
function edit(id,rang){
 const u=U[id],x=u.x.find(t=>t.rang===rang)
 editing=true
 modal('<h2>Corriger une phrase</h2><p>'+esc(u.book.titre)+' · '+esc(u.step.titre)+'</p><label>'+esc(u.item.forme)+'<textarea id="draft" maxlength="2000">'+esc(x.phrase)+'</textarea></label><p>Seul cet exemple sera modifié.</p><p class="error" id="err" role="alert"></p><button id="save" class="hot">Enregistrer dans MySQL</button>')
 $('draft').focus()
 $('save').onclick=async()=>{
 if(busy||dirtyView)return
 const val=$('draft').value.trim()
 if(!val){$('err').textContent='La phrase est vide.';return}
 if(val===x.phrase){closeDialog();return}
 busy=true;$('save').disabled=$('draft').disabled=$('close').disabled=true
 try{
 const r=await api(url,{id,rang,avant:x.phrase,phrase:val})
 if(r.phrase!==val)throw Error('Écriture non confirmée. Actualise avant une nouvelle tentative.')
 editing=false;$('dlg').close();dirtyView=true;busy=false;await load();if(!dirtyView)$('status').textContent='✓ Phrase enregistrée · '+r.ref
 }catch(e){$('err').textContent=e.message+' · Conserve ton texte et vérifie avant de réessayer.'}
 finally{busy=false;$('save').disabled=$('draft').disabled=$('close').disabled=false}
 }
}
function closeDialog(){if(!busy){editing=false;$('dlg').close()}}
function guide(){
 modal('<h2>Les Coulisses · 034</h2><h3>Explorer</h3>Les parcours alimentés apparaissent en premier. Ouvre une vignette puis une étape. Retour conserve ta recherche.<h3>Tester</h3>Un seul tirage par sens. Une étape privilégie son propre exemple. Le Jardin pioche parmi tous les usages du sens. Aucun score sauvegardé.<h3>Corriger</h3>Le bouton Corriger modifie une seule phrase en base après validation. Fermer abandonne le brouillon. Crée un parcours puis une étape, ajoute des sens avec leurs exemples ou une règle. Une règle peut renvoyer zéro carte. Les exclusions priment. Les noms et les classements du Jardin restent en consultation. Un regroupement réunit des parcours sur un seul niveau. Les flèches enregistrent immédiatement chaque déplacement. Les suppressions confirmées sont définitives.<h3>Dépanner</h3>Actualise pour relire MySQL. Si la session expire, copie ta phrase avant de te reconnecter. Note la référence en cas d’erreur. La 028 et son Studio utilisent encore l’ancienne base.')
}
function start(){
 if(window.top!==window.self){document.body.replaceChildren();return}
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
 const op=e.target.closest('[data-op]');if(op)return edit34(op)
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
