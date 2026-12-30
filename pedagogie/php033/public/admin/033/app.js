'use strict'
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),unique=a=>[...new Set(a)],idx=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x]))
let d,imgs,B,E,S,N,U,C,deck=[],pos=0,busy=false,editing=false,ref='',search={},prev='',trail=[],scrolls={}
const auth='../../api/v1/index.php?action=',url='../../api/v1/coulisses33.php'
async function api(path,body){
 const res=await fetch(path,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(25000),...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':path===url?'033':'010'},body:JSON.stringify(body)}:{})})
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
 for(const b of d.books)b.ids=unique(b.ids)
}
function message(t){$('alert').textContent=t}
async function load(){
 if(busy||editing)return
 busy=true;message('');$('status').textContent='Lecture MySQL…'
 try{
 const r=await api(url);prepare(r.data,r.images);ref=r.ref
 $('login').hidden=true;$('main').hidden=false
 $('status').textContent='✓ MySQL · 033 · '+ref;render()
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
 return '<a class="tile" href="#book/'+b.id+'"><div class="art">'+cover+'</div><small>'+esc(b.code_atlas||'Collection éditoriale')+' · '+b.steps.length+' étapes</small><strong>'+esc(b.titre)+'</strong><meter value="'+n+'" max="'+(n+m||1)+'"></meter><div>'+(n+m?badge(n+' sens')+' '+badge(m+' à créer',!!m):badge('À préparer'))+'</div></a>'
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
function render(){
 if(!d)return
 const [tab,a,k]=(location.hash.slice(1)||'books').split('/'),id=Number(a),main=$('main')
 const page=({book:'books',step:'books',need:'needs',sense:'lex',node:'garden'})[tab]||tab
 for(const x of document.querySelectorAll('nav a'))x.classList.toggle('active',x.hash==='#'+page)
 deck=[]
 if(tab==='books'){
 const active=d.books.filter(b=>b.steps.length)
 main.innerHTML=h('Mes collections 📚',d.books.length+' collections · '+active.length+' parcours avec étapes · '+d.steps.length+' étapes',link('needs','🌱 '+d.needs.length+' besoins lexicaux'))+filterBox(opt('','Toutes')+opt('yes','Avec étapes')+opt('no','À préparer'),'Titre, code ou nom dans une collection…')
 searchable([...active,...d.books.filter(b=>!b.steps.length)],bookTile,(b,t,f)=>(!f||!!b.steps.length===(f==='yes'))&&(!t||norm([b.titre,b.code_atlas,...b.ids.map(i=>S[i].forme),...b.todo.map(u=>u.item.forme)].join(' ')).includes(t)))
 }else if(tab==='book'&&B[id]){
 const b=B[id];buildDeck(b.ids,b.steps.map(e=>e.id))
 const children=d.groups.filter(g=>g.groupe_id===id).map(g=>bookTile(B[g.parcours_id]))
 main.innerHTML=h(b.titre,b.steps.length+' étapes · '+b.ids.length+' sens jouables · '+b.todo.length+' entrées à compléter',playing())+'<div class="grid">'+children.join('')+b.steps.map((e,i)=>'<a class="tile" href="#step/'+e.id+'"><small>Étape '+(i+1)+'</small><strong>'+esc(e.titre)+'</strong><div>'+badge(e.ids.length+' sens')+' '+badge(e.uses.filter(u=>u.besoin_id).length+' à créer',true)+'</div></a>').join('')+'</div>'+(!children.length&&!b.steps.length?'<article>Cette collection de l’Atlas attend sa première étape. '+link('books','Revenir à la bibliothèque')+'</article>':'')
 }else if(tab==='step'&&E[id]){
 const e=E[id];buildDeck(e.ids,[id])
 main.innerHTML=h(e.titre,B[e.parcours_id].titre,'<div class="row">'+link('book/'+e.parcours_id,'← Étapes')+playing()+'</div>')+e.uses.map(usage).join('')+'<div class="grid">'+e.ids.filter(i=>!e.uses.some(u=>u.sens_id===i)).map(i=>itemTile(S[i])).join('')+'</div>'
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
 if(busy)return
 const val=$('draft').value.trim()
 if(!val){$('err').textContent='La phrase est vide.';return}
 if(val===x.phrase){closeDialog();return}
 busy=true;$('save').disabled=$('draft').disabled=$('close').disabled=true
 try{
 const r=await api(url,{id,rang,avant:x.phrase,phrase:val})
 if(r.phrase!==val)throw Error('Écriture non confirmée. Actualise avant une nouvelle tentative.')
 x.phrase=r.phrase;ref=r.ref;editing=false;$('dlg').close();render();$('status').textContent='✓ Phrase enregistrée · '+ref;message('')
 }catch(e){$('err').textContent=e.message+' · Conserve ton texte et vérifie avant de réessayer.'}
 finally{busy=false;$('save').disabled=$('draft').disabled=$('close').disabled=false}
 }
}
function closeDialog(){if(!busy){editing=false;$('dlg').close()}}
function guide(){
 modal('<h2>Les Coulisses · 033</h2><h3>Explorer</h3>Les parcours alimentés apparaissent en premier. Ouvre une vignette puis une étape. Retour conserve ta recherche.<h3>Tester</h3>Un seul tirage par sens. Une étape privilégie son propre exemple. Le Jardin pioche parmi tous les usages du sens. Aucun score sauvegardé.<h3>Corriger</h3>Le bouton Corriger modifie une seule phrase en base après validation. Fermer abandonne le brouillon. Les titres, besoins et classements restent en consultation.<h3>Dépanner</h3>Actualise pour relire MySQL. Si la session expire, copie ta phrase avant de te reconnecter. Note la référence en cas d’erreur. La 028 et son Studio utilisent encore l’ancienne base.')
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
 let btn=e.target.closest('[data-act]');if(!btn||busy)return
 const {act,id,rang}=btn.dataset
 if(act==='play'){pos=0;quiz()}
 if(act==='next'){if(++pos===deck.length){closeDialog();render()}else quiz()}
 if(act==='M'||act==='F')answer(act)
 if(act==='edit')edit(+id,+rang)
 })
 load()
}
start()
