'use strict'
let page28='library',origin28='library'
function screen28(p){
 if(p==='editor'&&page28!=='editor')origin28=page28
 page28=p
 $('editor28').hidden=p!=='editor'
 $('dash28').hidden=p==='editor'
 $('shelf28').hidden=p!=='library'
 $('impact28').hidden=p!=='impact'
 $('back28').hidden=p!=='editor'
 $('back28').textContent=origin28==='impact'?'← Observatoire':'← Bibliothèque'
 $('lib28').className=p==='library'?'on':''
 $('obs28').className=p==='impact'?'on':''
 if(p==='impact'&&mode!==2)view(2)
 else draw28()
 if(typeof window.scrollTo==='function')window.scrollTo(0,0)
}
function draw28(){
 if(page28==='editor')return
 const books=db.cols.map((c,i)=>({...stats(sets[i]),i,title:c.title}))
 const pending=books.reduce((s,b)=>s+b.total-b.ready,0)
 const pct=b=>b.total?100*b.ready/b.total:0
 const hits=(v,q)=>norm(v).includes(norm(q.trim()))
 if(page28==='library'){
 const q=$('find28').value, order=$('sort28').value
 const list=books.filter(b=>hits(b.title,q)||[...sets[b.i].keys()].some(k=>hits(catalog.get(k)?.w||'',q)))
 if(order==='az')list.sort((a,b)=>a.title.localeCompare(b.title,'fr'))
 if(order==='todo')list.sort((a,b)=>(b.total-b.ready)-(a.total-a.ready))
 if(order==='rate')list.sort((a,b)=>pct(b)-pct(a))
 $('summary28').textContent=list.length+' / '+books.length+' collections'
 $('covers28').innerHTML=list.map(b=>{
 const emoji=/plomb/i.test(b.title)?'🔧':/appartement/i.test(b.title)?'🏡':/restaurant/i.test(b.title)?'🍽️':/cuisine/i.test(b.title)?'🍳':'📚'
 const words=[...sets[b.i].keys()].slice(0,3).map(k=>catalog.get(k)?.w).join(' · ')
 return '<button class="cover28" onclick="pick('+b.i+')"><span class="art28" aria-hidden="true">'+emoji+'</span><strong>'+esc(b.title)+'</strong><small>'+esc(words)+'</small><span>'+b.ready+' / '+b.total+' cartes disponibles · '+b.rate+' %</span><meter min="0" max="100" value="'+pct(b)+'"></meter><span class="row">'+(b.total-b.ready)+' à créer <b>Ouvrir →</b></span></button>'
 }).join('')||'<p>Aucune collection trouvée. Essaie un autre titre ou un nom.</p>'
 return
 }
 const q=$('term28').value,target=$('which28').value,kind=$('multi28').value
 $('which28').innerHTML=opt('','Toutes les collections')+books.map(b=>opt(b.i,b.title)).join('')
 $('which28').value=books[+target]?target:''
 const shared=rows.filter(r=>r.uses.length>1)
 $('totals28').innerHTML=[rows.length+' besoins distincts',shared.length+' partagés',pending+' entrées à compléter'].map(t=>'<span class="pill">'+t+'</span>').join('')
 const result=rows.map(({id,uses},i)=>({id,uses,i,n:catalog.get(id)})).filter(r=>
 (!$('which28').value||r.uses.includes(+$('which28').value))&&(!kind||(kind==='one'?r.uses.length===1:r.uses.length>=+kind))&&
 hits([r.id,name26(r.n),...r.uses.map(j=>sets[j].get(r.id).ex)].join(' '),q))
 result.sort((a,b)=>($('order28').value==='az'?0:b.uses.length-a.uses.length)||a.n.w.localeCompare(b.n.w,'fr'))
 const top=result.slice(0,10)
 $('score28').textContent=result.length+(result.length===1?' résultat · ':' résultats · ')+top.length+' premiers besoins → '+top.reduce((s,r)=>s+r.uses.length,0)+' entrées concernées, toutes collections confondues'
 $('rank28').innerHTML=result.map(({id,uses,i,n})=>'<details class="panel"><summary><strong>'+esc(name26(n))+'</strong> · '+uses.length+' / '+books.length+' collections <meter min="0" max="'+books.length+'" value="'+uses.length+'"></meter></summary><small>'+esc(id)+'</small>'+uses.map(j=>excerpt(sets[j].get(id),books[j].title)+'<button onclick="pick('+j+')">Ouvrir ce parcours →</button>').join('')+'<div class="row"><button class="primary" onclick="linkNeed('+i+')">Rattacher une carte</button><button onclick="need(\''+id+'\')">Corriger le nom</button></div></details>').join('')||'<p>Aucun besoin pour cette sélection.</p>'
}

const $=id=>document.getElementById(id),esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),opt=(v,t)=>'<option value="'+esc(v)+'">'+esc(t)+'</option>'
let db,cards,axes,revision,current=0,second=1,mode=0,dirty=false,busy=false,history26=[],timer,sets=[],rows=[],catalog=new Map(),filter='all'
const col=()=>db.cols[current],labels={situation:'Situation',scene:'Scène',M01:'Nature',M02:'Domaine',M03:'Lieu'}
function matches(c,r){
 if(r.axis==='situation'||r.axis==='scene')return c.id.startsWith(r.key)
 const d=axes[r.axis],seen=new Set()
 function hit(k){if(seen.has(k))return false;seen.add(k);return k===r.key||d.n[k][1].some(hit)}
 return Object.entries(d.l[c.id]||{}).some(([k,v])=>v!=='Refusé'&&hit(k))
}
function resolve(c){
 let m=new Map(c.items.map(i=>[i.id,i])),skip=new Set(c.exclude)
 if(c.rules.length)for(const card of cards)if(!skip.has(card.id)&&!m.has(card.id)&&c.rules.some(r=>matches(card,r)))m.set(card.id,{id:card.id,stage:'Sélection dynamique',ex:card.x[0]||card.a,auto:true})
 return m
}
function stats(m){const total=m.size,ready=[...m.keys()].filter(k=>!k.startsWith('N')).length;return {total,ready,rate:total?(100*ready/total).toLocaleString('fr-FR',{maximumFractionDigits:1}):'0'}}
function note(t){$('alert').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('alert').textContent='',4200)}
function setStatus26(t){$('status').textContent=t;$('save').disabled=!dirty||busy;$('undo').disabled=!history26.length||busy;$('export').disabled=!db}
function change(fn){
 if(busy)return
 let copy=structuredClone(db);fn(copy);history26.push([db,current]);if(history26.length>40)history26.shift();db=copy;dirty=true;$('dlg').close();render();setStatus26('🟠 Brouillon · v'+revision)
}
function undo(){if(busy||!history26.length)return;[db,current]=history26.pop();dirty=true;if(page28==='editor')pick(current);else render();setStatus26('🟠 Annulation à enregistrer')}
async function api(body){
 const r=await fetch('../api/v1/collections26.php',{credentials:'same-origin',mode:'same-origin',cache:'no-store',signal:AbortSignal.timeout(60000),...(body?{method:'POST',headers:{'X-TQG':'026','Content-Type':'application/json'},body:JSON.stringify(body)}:{})})
 let j;try{j=await r.json()}catch{throw Error('Réponse illisible · HTTP '+r.status)}
 if(!r.ok||j.mission!=='TQG-PED-026')throw Error((j.erreur||'Version incompatible')+' · Réf. '+(j.ref||r.status))
 return j
}
async function start(){
 try{
 if(self!==top)throw Error('Ouvre les collections dans leur onglet.')
 let j=await api()
 if(j.installer){$('welcome').textContent='Après sauvegarde, crée la table des collections et charge les deux parcours. Le Jardin et les cartes restent inchangés.';$('install').hidden=false;setStatus26('Première ouverture');return}
 db=j.data;cards=j.cards;axes=j.axes;revision=j.revision;render();screen28("library");setStatus26('✓ MySQL · v'+revision+' · '+j.ref);$('main').hidden=false;$('start').hidden=true
 }catch(e){setStatus26('Lecture impossible');$('welcome').textContent=e.message}
}
async function install(){
 if(!confirm('Créer la bibliothèque éditoriale dans la base des Coulisses ?'))return
 $('install').disabled=true;try{await api({op:'installer'});location.reload()}catch(e){$('welcome').textContent=e.message;$('install').disabled=false}
}
function canonical(v){return Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v}
async function save(){
 if(busy||!dirty)return;busy=true;$('main').inert=true;setStatus26('Enregistrement…')
 let t
 try{let j=await api({op:'enregistrer',revision,data:db});if(j.revision!==revision+1||JSON.stringify(canonical(db))!==JSON.stringify(canonical(j.data)))throw Error('Relecture différente')
 revision=j.revision;dirty=false;t='✓ MySQL · v'+revision+' · '+j.ref
 }catch(e){t='⚠ '+e.message+' · Exporte le brouillon avant de recharger.'}
 busy=false;$('main').inert=false;setStatus26(t)
}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:'026',revision,data:db},null,2)],{type:'application/json'}));a.download='Collections-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function modal(t){$('dlg').innerHTML='<button style="float:right" onclick="$(\'dlg\').close()">Fermer ×</button>'+t;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
function pick(i){screen28("editor");current=i;second=i===0?1:0;view(0)}
function view(m){mode=m;filter='all';$('q').value='';$('stage').value='';render()}
function render(){
 const count27=pack27.cols.filter(c=>!existing27(db,c)).length
 $('pack27btn').disabled=!count27;$('pack27btn').textContent=['✓ Deux parcours présents','📦 Ajouter le parcours manquant','📦 Ajouter les deux parcours'][count27]
 catalog=new Map([...cards,...db.needs].map(c=>[c.id,c]));sets=db.cols.map(resolve)
 if(current>=sets.length)current=0
 if(second>=sets.length||second===current)second=current===0?1:0
 const {total,ready,rate}=stats(sets[current])
 $('numbers').innerHTML=[ready+' cartes disponibles',total-ready+' à créer',rate+' % de couverture',col().rules.length?(col().items.length?'Hybride':'Dynamique'):'Manuelle'].map(t=>'<span class="pill">'+t+'</span>').join(' ')
 $('ratio').value=total?ready*100/total:0
 $('active').innerHTML=db.cols.map((c,i)=>opt(i,c.title)).join('');$('active').value=current
 $('tabs').innerHTML=['📚 Parcours','⇄ Comparer','🌱 À créer · toutes','⚙ Règles'].map((t,i)=>'<button class="'+(i===mode?'on':'')+'" onclick="view('+i+')">'+t+'</button>').join('')
 const a=sets[current],b=sets[second]
 let tools=''
 if(mode===0){
 tools='<div class="row"><button class="primary" onclick="addItems()">＋ Ajouter des cartes</button><button onclick="need()">＋ Nom à créer</button><button onclick="view(3)">Règles et exclusions</button><button onclick="removeCollection()" class="rose">Supprimer la collection</button></div>'
 rows=[...a.values()]
 }else if(mode===1&&b){
 let same=[...a.keys()].filter(k=>b.has(k)).length
 tools='<div class="panel"><b>Comparer avec</b> <select aria-label="Seconde collection" onchange="second=+this.value;view(1)">'+db.cols.map((c,i)=>i===current?'':'<option value="'+i+'" '+(i===second?'selected':'')+'>'+esc(c.title)+'</option>').join('')+'</select><div class="row">'+[['all','Union',a.size+b.size-same],['both','En commun',same],['a','Première seule',a.size-same],['b','Seconde seule',b.size-same]].map(([v,t,n])=>'<button class="'+(filter===v?'on':'')+'" onclick="filter=\''+v+'\';render()">'+t+' · '+n+'</button>').join('')+'</div><small>Comparaison par identifiant de carte ou de besoin partagé, propositions comprises.</small></div>'
 rows=[...new Set([...a.keys(),...b.keys()])].filter(k=>filter==='all'||(filter==='both'?a.has(k)&&b.has(k):filter==='a'?a.has(k)&&!b.has(k):b.has(k)&&!a.has(k))).map(k=>({id:k}))
 }else if(mode===2){
 rows=db.needs.map(n=>({id:n.id,uses:sets.flatMap((m,i)=>m.has(n.id)?[i]:[])})).filter(r=>r.uses.length).sort((a,b)=>b.uses.length-a.uses.length)
 tools='<div class="box"><b>'+rows.length+' besoins distincts · '+rows.filter(r=>r.uses.length>1).length+' partagés</b><p>Priorité au nombre de collections concernées. Relie une carte existante après vérification du sens.</p><button onclick="need()">＋ Proposer pour la collection active</button></div>'
 }else if(mode===3){tools=rulePanel();rows=[...a.values()]}
 else{tools='Crée une deuxième collection pour comparer.';rows=[]}
 $('tools').innerHTML=tools
 const prev=$('stage').value,stages=[...new Set(rows.map(i=>i.stage).filter(Boolean))]
 $('stage').innerHTML=opt('','Toutes les étapes')+stages.map(t=>opt(t,t)).join('');$('stage').hidden=!stages.length;$('stage').value=stages.includes(prev)?prev:''
 if(page28==='editor')display();else draw28()
}
function excerpt(i,title,cls=''){return i?'<div class="box '+cls+'"><small>'+esc(title)+' · '+esc(i.stage)+'</small><br>'+esc(i.ex)+'</div>':''}
function name26(c){return c.a||((c.g==='F'?'une ':'un ')+c.w)}
function display(){
 const q=norm($('q').value),stage=$('stage').value
 let parts=rows.map(({id,uses,...r},index)=>{
 const c=catalog.get(id),item=sets[current].get(id)
 if(!c||stage&&r.stage!==stage||!norm([id,c.w,r.stage||'',r.ex||''].join(' ')).includes(q))return ''
 let text=mode===1?excerpt(item,col().title)+excerpt(sets[second].get(id),db.cols[second].title,'pink'):mode===2?uses.map(i=>excerpt(sets[i].get(id),db.cols[i].title)).join(''):excerpt(item,item.auto?'Règle':'Sélection')
 let buttons=mode===1?'':mode===2?'<button onclick="linkNeed('+index+')">Rattacher une carte</button><button onclick="need(\''+id+'\')">Corriger le nom</button>':'<button onclick="editItem('+index+')">'+(item.auto?'Personnaliser':'Modifier')+'</button><button class="rose" onclick="removeItem('+index+')">Retirer</button>'
 return '<article><div class="row">'+(c.pic?'<img loading="lazy" alt="" src="'+esc(c.pic)+'" onerror="this.hidden=true">':'')+'<div class="grow"><small>'+esc(id)+(id.startsWith('N')?' · 🌱 À créer':'')+(uses?' · '+uses.length+' parcours':'')+'</small><h2>'+esc(name26(c))+'</h2></div></div>'+text+'<div class="row">'+buttons+'</div></article>'
 }).filter(Boolean)
 $('count').textContent=parts.length+' / '+rows.length;$('grid').innerHTML=parts.join('')||'<p>Aucun résultat pour cette sélection.</p>'
}
function titleBox(duplicate){
 const adding=duplicate!==false
 modal('<h2>'+(adding?'Nouvelle collection':'Renommer')+'</h2><label>Titre<input id="title" maxlength="160" value="'+esc(duplicate===null?'':col().title+(duplicate?' · copie':''))+'"></label><button id="ok" class="primary">Confirmer</button>')
 $('ok').onclick=()=>{let title=$('title').value.trim();if(!title)return
 change(d=>{if(adding)d.cols.push(duplicate?{...structuredClone(d.cols[current]),title}:{title,items:[],rules:[],exclude:[]});else d.cols[current].title=title})
 pick(adding?db.cols.length-1:current)}
}
function prune(d){let used=new Set(d.cols.flatMap(c=>c.items.map(i=>i.id)));d.needs=d.needs.filter(n=>used.has(n.id))}
function removeCollection(){
 if(db.cols.length===1)return note('Garde au moins une collection.')
 if(confirm('Supprimer « '+col().title+' » et ses besoins non partagés ? Les cartes du corpus restent intactes.')){
 change(d=>{d.cols.splice(current,1);prune(d)});pick(0)}
}
function searchList(source,radio=false){
 let chosen=new Set()
 function draw(){
 const q=norm($('search').value)
 $('choices').innerHTML=source.filter(c=>norm(c.id+' '+c.w+' '+(c.d||'')).includes(q)).map(c=>'<label><input type="'+(radio?'radio':'checkbox')+'" name="choice" value="'+c.id+'" '+(chosen.has(c.id)?'checked':'')+'> '+esc(name26(c))+' · '+esc(c.id)+'<br><small>'+esc(c.d||'Nom en attente')+'</small></label>').join('')||'Aucune correspondance.'
 }
 $('choices').onchange=e=>{if(radio)chosen.clear();e.target.checked?chosen.add(e.target.value):chosen.delete(e.target.value);$('nb').textContent=chosen.size+' sélection(s)'}
 $('search').oninput=draw;draw();return chosen
}
const picker='<input id="search" type="search" placeholder="Nom, sens, code…"> <small id="nb"></small><div class="list" id="choices"></div>'
function attach(c,i){c.items=c.items.filter(a=>a.id!==i.id);c.items.push({...i});c.exclude=c.exclude.filter(id=>id!==i.id)}
function addItems(){
 modal('<h2>Ajouter au parcours</h2><label>Étape<input maxlength="160" id="part" value="À organiser"></label>'+picker+'<button class="primary" id="ok">Ajouter la sélection</button>')
 let chosen=searchList([...catalog.values()].filter(c=>!sets[current].has(c.id)))
 $('ok').onclick=()=>{let stage=$('part').value.trim();if(!stage||!chosen.size)return
 change(d=>{for(let id of chosen){let c=catalog.get(id);attach(d.cols[current],{id,stage,ex:c.x?.[0]||d.cols.flatMap(b=>b.items).find(i=>i.id===id)?.ex||name26(c)})}});view(0)}
}
function editItem(i){
 let item=sets[current].get(rows[i].id)
 modal('<h2>'+esc(name26(catalog.get(item.id)))+'</h2><label>Étape<input id="part" maxlength="160" value="'+esc(item.stage)+'"></label><label>Exemple propre à ce parcours<textarea id="sentence" rows="4" maxlength="1800">'+esc(item.ex)+'</textarea></label><button id="ok" class="primary">Appliquer</button>')
 $('ok').onclick=()=>{let stage=$('part').value.trim(),ex=$('sentence').value.trim();if(!stage||!ex)return
 change(d=>{let c=d.cols[current],old=c.items.find(t=>t.id===item.id);if(old)Object.assign(old,{stage,ex});else attach(c,{id:item.id,stage,ex})})}
}
function removeItem(i){
 const id=rows[i].id
 change(d=>{let c=d.cols[current];c.items=c.items.filter(t=>t.id!==id);if(!id.startsWith('N')&&!c.exclude.includes(id))c.exclude.push(id);prune(d)})
}
function need(id){
 const n=catalog.get(id)
 modal('<h2>'+ (n?'Corriger dans tous les parcours concernés':'Proposer un nom')+'</h2><label>Nom sans article<input id="word" maxlength="150" value="'+esc(n?.w||'')+'"></label><label>Genre proposé<select id="genre">'+opt('M','Masculin')+opt('F','Féminin')+'</select></label>'+(n?'':'<label>Étape<input id="part" maxlength="160" value="À organiser"></label><label>Exemple<textarea id="sentence" maxlength="1800"></textarea></label>')+'<p id="warning" class="warn"></p><button class="primary" id="ok">Confirmer</button>')
 $('genre').value=n?.g||'M'
 $('ok').onclick=()=>{let w=$('word').value.trim(),g=$('genre').value;if(!w)return
 const same=[...catalog.values()].filter(c=>c.id!==id&&norm(c.w)===norm(w))
 if(same.length&&!confirm('Déjà présent · '+same.map(c=>c.id).join(', ')+'. Créer ou garder un sens distinct ? Pour réutiliser le même, annule et choisis Ajouter des cartes.'))return
 if(n)return change(d=>Object.assign(d.needs.find(a=>a.id===id),{w,g}))
 const stage=$('part').value.trim(),ex=$('sentence').value.trim();if(!stage||!ex){$('warning').textContent='Précise une étape et un exemple.';return}
 id='N'+Date.now();change(d=>{d.needs.push({id,w,g});attach(d.cols[current],{id,stage,ex})});view(0)}
}
function linkNeed(i){
 const {id,uses}=rows[i],n=catalog.get(id)
 modal('<h2>'+esc(name26(n))+'</h2><p>Vérifie le sens et le genre. La carte remplacera le besoin dans les '+uses.length+' parcours concernés. Les exemples restent propres à chaque parcours.</p>'+picker+'<p class="warn" id="warning"></p><button id="ok" class="primary">Rattacher dans tous ces parcours</button>')
 let chosen=searchList(cards.filter(c=>c.g===n.g),true);$('search').value=n.w;$('search').oninput()
 $('ok').onclick=()=>{let k=[...chosen][0];if(!k)return
 if(uses.some(j=>db.cols[j].items.some(a=>a.id===k))){$('warning').textContent='Carte déjà sélectionnée dans un de ces parcours. Vérifie les exemples avant de retirer le doublon.';return}
 if(confirm('Confirmer le lien avec '+k+' · '+name26(catalog.get(k))+' ?'))change(d=>{for(let j of uses){let c=d.cols[j];c.items.find(a=>a.id===id).id=k;c.exclude=c.exclude.filter(a=>a!==k)}prune(d)})}
}
function options26(axis){
 if(axes[axis])return Object.entries(axes[axis].n).map(([k,v])=>[k,v[0]])
 const scene=axis==='scene'
 return [...new Map(cards.map(c=>[c.id.slice(0,scene?8:5),scene?c.s:c.id.startsWith('13.06')?'Fuite d’eau':c.id.startsWith('17.09')?'Faire réparer un véhicule':'Situation'])).entries()]
}
function ruleChoices(){$('key').innerHTML=options26($('axis').value).map(([k,t])=>opt(k,k+' · '+t)).join('')}
function rulePanel(){
 const c=col()
 return '<section class="panel"><h2>Ajouter les cartes qui répondent à au moins une règle</h2><p>Descendants compris, liens refusés exclus. Une sélection manuelle garde son exemple. Retirer une carte crée une exclusion durable.</p><div class="row"><select aria-label="Source" id="axis" onchange="ruleChoices()">'+Object.entries(labels).map(([k,t])=>opt(k,t)).join('')+'</select><select id="key" aria-label="Critère" class="grow">'+options26('situation').map(([k,t])=>opt(k,k+' · '+t)).join('')+'</select><button onclick="ruleAdd()" class="primary">＋ Règle</button></div>'+c.rules.map((r,j)=>'<div class="row"><b class="grow">'+esc(labels[r.axis]+' · '+r.key+' · '+(options26(r.axis).find(([k])=>k===r.key)?.[1]||'Introuvable'))+'</b><button onclick="change(d=>d.cols[current].rules.splice('+j+',1))">Retirer la règle</button></div>').join('')+'<details><summary>Exclusions · '+c.exclude.length+'</summary>'+c.exclude.map((id,j)=>'<button onclick="change(d=>d.cols[current].exclude.splice('+j+',1))">Autoriser '+esc(name26(catalog.get(id)))+' · '+id+'</button>').join('')+'</details></section>'
}
function ruleAdd(){
 let axis=$('axis').value,key=$('key').value
 if(!key||col().rules.some(r=>r.axis===axis&&r.key===key))return
 change(d=>d.cols[current].rules.push({axis,key}))
}
function existing27(d,c){
 const key=c.items.find(i=>/^N27\d\d$/.test(i.id))
 return d.cols.some(x=>norm(x.title.trim())===norm(c.title)||(key&&x.items.some(i=>i.id===key.id&&i.ex===key.ex))||x.items.filter(i=>c.items.some(v=>v.stage===i.stage&&v.ex===i.ex)).length>=28)
}
function prepare27(d,choices={}){
 const next=structuredClone(d),add=pack27.cols.filter(c=>!existing27(d,c)),flags=[],missing=[],needed=new Set(add.flatMap(c=>c.items.map(i=>i.id))),map=new Map(),created=[]
 for(const n of pack27.needs.filter(n=>needed.has(n.id))){
  const prior=d.needs.find(a=>a.id===n.id)
  if(prior&&prior.w===n.w&&prior.g===n.g){map.set(n.id,n.id);continue}
  const candidates=[...d.needs,...cards].filter(c=>c.g===n.g&&norm(c.w)===norm(n.w))
  const choice=choices[n.id]
  if(candidates.some(a=>a.id===choice)){map.set(n.id,choice);continue}
  if((prior||candidates.length||Number(n.id.slice(1))<=35)&&choice!=='new'){flags.push({n,candidates});continue}
  const fresh={...n}
  if(prior){let k=Date.now();while(next.needs.some(a=>a.id==='N'+k))k++;fresh.id='N'+k}
  map.set(n.id,fresh.id);created.push(fresh);next.needs.push(fresh)
 }
 for(const source of add){
  const c=structuredClone(source),seen=new Set()
  for(let i of c.items){
   if(i.id.startsWith('N'))i.id=map.get(i.id)||i.id
   else if(!cards.some(a=>a.id===i.id&&norm(a.w)===norm(pack27.cards[i.id])))missing.push(i.id)
   if(seen.has(i.id))missing.push(i.id+' en double')
   seen.add(i.id)
  }
  next.cols.push(c)
 }
 return {next,add,flags,missing,created}
}
function import27(){
 const {add,flags,missing,created}=prepare27(db)
 if(!add.length)return note('Les deux parcours sont déjà présents.')
 modal('<h2>📦 Appartement et restaurant</h2><p>Ajout au brouillon sans remplacer les parcours existants. '+created.length+' nouveaux besoins identifiés avant arbitrage.</p>'+add.map(c=>'<div class="box"><b>'+esc(c.title)+'</b> · '+c.items.length+' noms</div>').join('')+(missing.length?'<p class="warn">Codes absents ou modifiés · '+esc(missing.join(', '))+'</p>':'')+flags.map(({n,candidates})=>'<label>'+esc(name26(n))+' · vérifie le sens<select id="choose'+n.id+'">'+opt('','Choisir…')+opt('new','Garder un besoin distinct')+candidates.map(c=>opt(c.id,c.id+' · '+name26(c)+' · '+(c.d||'besoin existant'))).join('')+'</select></label>').join('')+'<p class="warn" id="err27"></p><button id="apply27" class="primary" '+(missing.length?'disabled':'')+'>Ajouter au brouillon</button>')
 $('apply27').onclick=()=>{
 const r=prepare27(db,Object.fromEntries(flags.map(({n})=>[n.id,$('choose'+n.id).value])))
 if(r.flags.length||r.missing.length){$('err27').textContent='Vérifie tous les rapprochements et les doublons.';return}
 const first=db.cols.length
 change(d=>Object.assign(d,r.next));pick(first);note(r.add.length+' parcours ajoutés. Pense à enregistrer dans MySQL.')
 }
}
function report27(){
 const baseline=pack27.needs.slice(0,35)
 const groups=[[],[],[],[]]
 for(const n of baseline){
 const mask=pack27.cols.reduce((m,c,i)=>m+(c.items.some(a=>a.id===n.id)?1<<i:0),0)
 groups[mask].push(n)
 }
 modal('<h2>🌱 Les 35 de la cuisine</h2><p>Comparaison des sélections initiales. Le suivi actuel de tes propres parcours figure dans À créer.</p>'+[3,1,2,0].map(m=>'<div class="box"><b>'+['Cuisine seule','Appartement uniquement','Restaurant uniquement','Les deux nouveaux parcours'][m]+' · '+groups[m].length+'</b>'+groups[m].map(n=>'<details><summary>'+esc(name26(n))+'</summary>'+pack27.cols.map(c=>{const i=c.items.find(x=>x.id===n.id);return i?excerpt(i,c.title):''}).join('')+'</details>').join('')+'</div>').join(''))
}

function help(){modal('<h2>Collections · 028</h2><p>La bibliothèque permet de rechercher un titre ou un nom. Dans Besoins lexicaux, filtre les besoins partagés puis ouvre un nom pour lire ses exemples. Le classement mesure le nombre de collections concernées. Après une modification, enregistre dans MySQL. Ajouter les deux parcours complète le brouillon. Une collection présente est ignorée. Si une carte homonyme est proposée, vérifie le sens. Pour la clé du logement, conserve un besoin distinct de la clé de voiture. Enregistre ensuite dans MySQL. Les 35 de la cuisine compare les listes de départ.</p><p>Chaque parcours associe une carte à une étape et à une phrase. Modifier cette phrase laisse le dictionnaire et les autres parcours intacts.</p><p>Comparer rapproche les mêmes identifiants. À créer regroupe les besoins de toutes les collections. Pour partager un besoin, utilise Ajouter des cartes et choisis son code N. Rattacher associe une carte déjà créée et conserve les phrases.</p><p>Les règles utilisent les classements du Jardin lus à l’ouverture. Recharge après sauvegarde pour actualiser ces données. Les exclusions persistent. Personnaliser une carte dynamique la fixe dans la collection.</p><p>Enregistre explicitement dans MySQL et vérifie la référence. Le JSON exporté est une copie de secours sans médias. En cas de conflit, exporte le brouillon et compare avec la dernière version. Le bouton Annuler conserve 40 modifications de la session.</p>')}
window.addEventListener('keydown',e=>{if(e.key==='F1'){e.preventDefault();help()}})
window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue=''}})
start()
