const $=s=>document.querySelector(s),q=$('#q'),panel=$('aside'),area=$('section'),dlg=$('dialog')
let edits={},id,mode='Recherche',context='',timer,wide=false
let D,raw,books,steps,words,dirty={},busy=false
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const code=(k,n)=>k+'-'+String(n).padStart(4,'0'),index=a=>Object.fromEntries(a.map(x=>[x.id,x]))
function init(r){raw=r;D=r.data;edits={};dirty={};for(const rows of Object.values(D))for(const x of rows)for(const k of ["id","image_id","sens_id","etape_id","carte_id","collection_id","groupe_id","rang","accepte_m","accepte_f"])if(x[k]!=null)x[k]=Number(x[k]);books=index(D.books);steps=index(D.steps);words=index(D.senses);for(let [i,a] of Object.entries(r.extra)){for(let k of ["picture","audio"])if(a[k+"Mime"])a[k]=url+"?media="+k+"&id="+i+"&v="+r.revision}state37()}
const uses=i=>D.uses.filter(u=>u.sens_id==i),book=u=>books[steps[u.etape_id].collection_id]
const refs=i=>[...new Set(uses(i).map(u=>D.cards.find(c=>c.carte_id==u.id)?.image_ref).filter(Boolean))]
function data(i){
 const s=words[i]
 return {name:s.forme,genre:(+s.accepte_m?'M':'')+(+s.accepte_f?'F':''),definition:s.definition,api:s.api||'',relecture:false,...raw.extra[i],...edits[i]}
}
function img(i,u){const n=(u||uses(i).find(x=>x.image_id))?.image_id;return n?url+"?img="+Number(n):""}
function pic(i,u){const src=img(i,u);return src?'<img loading="lazy" src="'+src+'" alt="'+esc(D.illustrations.find(x=>x.id==(u||uses(i).find(x=>x.image_id))?.image_id)?.texte_alt||"")+'">':""}
function examples(u){return edits[u.sens_id]?.['u'+u.id]??D.examples.filter(x=>x.carte_id==u.id).map(x=>x.phrase)}
function notify(t){$('#msg').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',3200)}


function save(k,v,i=id){
 (edits[i]??={})[k]=v;dirty[i]=true;state37()

}
const labels={name:'Mot',genre:'Genre',definition:'Définition · 150 caractères',api:'API · commune aux sens du mot',alt:'Texte alternatif',credit:'Crédit',note:'Note · 64 caractères',picture:'Illustration',pin:'Favori',audio:'Voix'}
const tabs=['Recherche','Dictionnaire','Groupes','Collections','Étapes','Exemples','Favoris','À relire']
function search(query,tab){
 let z=norm(query),match=(...ss)=>!z||ss.some(v=>v!=null&&norm(v).includes(z))
 let W=D.senses.filter(s=>match(data(s.id).name,code('MOT',s.id))),ids=W.map(s=>s.id)
 let X=D.uses.filter(u=>u.sens_id).flatMap(u=>examples(u).map((text,j)=>({u,text,j}))).filter(x=>match(x.text,code('CAR',x.u.id),code('USG',x.u.id)))
 let U=D.uses.filter(u=>match(code('CAR',u.id))||ids.includes(u.sens_id)||X.some(x=>x.u.id==u.id))
 let E=D.steps.filter(e=>match(e.titre,code('ETP',e.id))||U.some(u=>u.etape_id==e.id)||D.selection.some(row=>row.etape_id==e.id&&ids.includes(row.sens_id)))
 let number55=/^\d{2}\.\d{2}$/.test(z)?Number(z.replace('.','')):null
 let B=D.books.filter(b=>match(b.titre,code('COL',b.id))||b.id===number55||E.some(e=>e.collection_id==b.id))
 let G=D.groups.filter(g=>match(g.titre,code('GRP',g.id))||B.some(b=>b.groupe_id==g.id))
 return [W,B,E,X,G]
}
function filter37(tab){if(!guard())return;mode=tab;context='';closeSheet();draw();scrollTo(0,0)}
function go(tab){if(!guard())return;history.replaceState({...history.state,mode,context,q:q.value},'',location.href);history.pushState(null,'','#home');mode=tab;context='';q.value='';closeSheet();draw();scrollTo(0,0)}
function openWord(i,part=''){if(!guard(i))return;if(mode==='Bibliothèque'){mode='Dictionnaire';context=''}history.replaceState({...history.state,mode,context,q:q.value},'',location.href);wide=false;history.pushState({mode,context,q:q.value},'','#sense/'+i);id=+i;panel.scrollTop=0;show(part);draw()}
function closeSheet(){if(!guard())return;wide=false;id=null;history.replaceState({mode,context,q:q.value},'','#home');show()}
function route(){if(!D)return;
 if(!editor62.leave())return
 if(location.hash.startsWith('#edition/')){
  if(!guard()){history.replaceState(null,'','#sense/'+id);return}
  return enter62(location.hash.slice(9),null,true)
 }
 if(mode==='Bibliothèque')mode='Recherche'
 if(!guard(Number(location.hash.split('/')[1]))){history.replaceState(null,'','#sense/'+id);return}if(typeof history!='undefined'&&history.state?.mode){mode=history.state.mode;context=history.state.context;q.value=history.state.q}let i=Number(location.hash.split('/')[1]);id=words[i]?i:null;wide=false;show();draw()}
function view(k,i){if(!guard())return;history.replaceState({...history.state,mode,context,q:q.value},'',location.href);history.pushState({mode:k,context:i,q:''},'','#home');mode=k;context=i;q.value='';closeSheet();draw();scrollTo(0,0)}
const grid=items=>'<div class=grid>'+items.join('')+'</div>'
const tile=(action,title,sub='',extra='')=>'<button data-kind="'+(({GRP:'group',COL:'book',ETP:'step',CAR:'card',MOT:'sense'})[sub.match(/(?:GRP|COL|ETP|CAR|MOT)-[0-9]+/)?.[0].slice(0,3)]||'books')+'" class="tile row"  onclick="'+action+'">'+extra+'<div class=grow>'+esc(title)+'<small>'+esc(sub)+'</small></div>↗</button>'
function word(i,u){let a=data(i);return tile('openWord('+i+')',a.name+' · '+a.genre,code('MOT',i)+' · '+uses(i).length+' cartes'+(a.relecture?' · 👀 À relire':''),pic(i,u))}
function draw(){
 if(mode!=='Bibliothèque'&&!tabs.includes(mode)){mode='Recherche';context=''}
 $('nav').innerHTML=tabs.map((t,j)=>'<button class="'+(mode==t?'on':'')+'" onclick="go(\''+t+'\')">'+['🔎','📖','🗂️','📚','🪜','💬','⭐','👀'][j]+' '+t+'</button>').join('') +'<button onclick="work38(false)">🎙️ Studio</button><button onclick="work38(true)">🖼️ Galerie</button><a href="../diagnostic/">↗ Diagnostic</a><button onclick="logout()">Déconnexion</button><small>039 · MySQL</small>'
 const active62=mode==='Bibliothèque'
 const btn=document.createElement('button')
 btn.textContent='📚 Bibliothèque'
 btn.className=active62?'on':''
 btn.onclick=()=>enter62('books')
 $('nav').children[0].after(btn)
 area.hidden=active62
 $('#edition62').hidden=!active62
 if(active62){editor62.open(location.hash.slice(9));return}
 editor62.hide()
 let [W,B,E,X,G]=search(q.value,mode)
 const currentGroup=D.groups.find(g=>g.id==context)
 if(context&&!(mode=='Groupes'?currentGroup:mode=='Collections'?books[context]:mode=='Étapes'?steps[context]:null))context=''
 let title=context?(mode=='Groupes'?currentGroup.titre:mode=='Collections'?books[context].titre:mode=='Étapes'?steps[context].titre:mode):mode=='Recherche'?(q.value?'« '+q.value+' »':'Que cherches-tu ?'):mode
 const kind=({Groupes:'group',Collections:'book','Étapes':'step',Dictionnaire:'sense',Favoris:'sense','À relire':'sense',Exemples:'card'})[mode]||'books'
 theme63(kind)
 let out=(context?trail63(D,kind,context):'')+'<div class="hero box">'+(context?mark63(kind,context):'<small>LES COULISSES</small>')+'<h1>'+esc(title)+'</h1>'+(context?'<button onclick="go(mode)">← Liste</button>':mode=='Recherche'?W.length+' fiches · '+B.length+' collections · '+E.length+' étapes · '+X.length+' exemples':'Recherche universelle disponible en haut de page')+'</div>'
 let groups=0
 function group(k,arr,fn,force=false){
 if(!force&&mode=='Recherche'&&['Favoris','À relire'].includes(k))return; if(!force&&mode!='Recherche'&&mode!=k||!arr.length)return
 groups++;let lim=mode=='Recherche'?6:40
 out+='<h2>'+(k=='Dictionnaire'?'Fiches':k)+' <span class=pill>'+arr.length+'</span></h2>'+grid(arr.slice(0,lim).map(fn))+(arr.length>lim&&mode==='Recherche'?'<p><button onclick="filter37(\''+k+'\')">Tout voir · '+arr.length+'</button></p>':arr.length>lim?'<details><summary>Voir les '+(arr.length-lim)+' autres</summary>'+grid(arr.slice(lim).map(fn))+'</details>':'')
 }
 const step=e=>tile("view('Étapes',"+e.id+")",e.titre,code('ETP',e.id)+' · '+books[e.collection_id].titre+' · '+code('COL',e.collection_id))
 const displayBook=b=>tile("view('Collections',"+b.id+")",b.titre,code('COL',b.id)+' · '+count63(D.steps.filter(e=>e.collection_id==b.id).length,'étape')+' · '+(D.groups.find(g=>g.id==b.groupe_id)?.titre||'Sans groupe'))
 if(!context&&['Groupes','Collections','Étapes','Dictionnaire'].includes(mode)){
  const lex=mode==='Dictionnaire', dest=lex?'lex':'books'
  const create=lex?'createSense':mode==='Groupes'?'createGroup':'create'
  out+='<div class=row>'+(mode==='Étapes'?'':'<button class=primary onclick="enter62(\''+dest+'\',\''+create+'\')">＋ '+(lex?'Nouveau sens':mode==='Groupes'?'Groupe':'Collection')+'</button>')+'<button onclick="enter62(\''+dest+'\')">'+(lex?'Parcourir les sens':'Organiser la bibliothèque')+'</button></div>'
 }
 if(context){
  const dest=({Groupes:'group',Collections:'book','Étapes':'step'})[mode]+'/'+Number(context)
  out+='<div class=row><button class=primary onclick="enter62(\''+dest+'\')">✎ '+({Groupes:'Organiser le groupe',Collections:'Modifier la collection','Étapes':'Modifier l’étape'})[mode]+'</button></div>'
 }
 if(context){
 if(mode=='Groupes')group('Collections',D.books.filter(b=>b.groupe_id==context).sort((a,b)=>a.rang-b.rang),displayBook,true)
 else if(mode=='Collections')group('Étapes',D.steps.filter(e=>e.collection_id==context),step,true)
 else {group('Contenu',D.uses.filter(u=>u.etape_id==context),u=>tile('openWord('+u.sens_id+')',data(u.sens_id).name,code('CAR',u.id)+' · '+code('MOT',u.sens_id),pic(u.sens_id,u)),true)}
 }else{
 group('Dictionnaire',W,s=>word(s.id))
 group('Groupes',G,g=>tile("view('Groupes',"+g.id+")",g.titre,code('GRP',g.id)+' · '+count63(D.books.filter(b=>b.groupe_id==g.id).length,'collection')))
 group('Collections',B,displayBook)
 group('Étapes',E,step)
 group('Exemples',X,x=>tile("openWord("+x.u.sens_id+",'u"+x.u.id+"')",x.text,book(x.u).titre+' · '+code('CAR',x.u.id)))
 group('À relire',W.filter(s=>data(s.id).relecture),s=>word(s.id))
 group('Favoris',W.filter(s=>data(s.id).pin),s=>word(s.id))
 }
 if(mode==='Recherche'&&!q.value&&words[37])out+='<div class="box row"><button class=primary onclick="q.value=words[37].forme;q.oninput();openWord(37)">💧 Retrouver le siphon</button><button onclick="go(\'À relire\')">À relire</button></div>'
 area.innerHTML=out+(groups?'':'<p class=box>Aucun élément ici. <button onclick="go(\'Recherche\')">Tout afficher</button></p>')
}
function show(part=''){
 $('main').className=wide?'wide':''
 panel.dataset.kind='sense';panel.hidden=!id;if(!id)return
 let a=data(id),U=uses(id),C=new Set(U.map(u=>book(u).id)),count=U.reduce((n,u)=>n+examples(u).length,0)
 let opened=[...panel.querySelectorAll('details[open]')].map(e=>e.id)
 function fold(k,t,body){return '<details id="'+k+'" '+(opened.includes(k)||k==part||(!part&&k=='identity')?'open':'')+'><summary>'+t+'</summary>'+body+'</details>'}
 function field(k,opts){let ch=(k==='name'?' maxlength=40':k==='definition'?' required maxlength=150':['api','note'].includes(k)?' maxlength=64':'')+' onchange="save(\''+k+'\',this.value)"'
 return '<label class=grow>'+labels[k]+(opts?'<select'+ch+'>'+opts.map(o=>'<option '+(o==a[k]?'selected':'')+'>'+o+'</option>').join('')+'</select>':k==='note'?'<textarea'+ch+'>'+esc(a[k])+'</textarea>':'<input'+ch+' value="'+esc(a[k])+'">')+'</label>'}
 panel.innerHTML=`<div class=row><button onclick="closeSheet()">← Fermer</button><button onclick="wide=!wide;show()">${wide?'Réduire':'Agrandir'}</button><button onclick="save('pin',!data(${id}).pin);show()" aria-pressed="${!!a.pin}">${a.pin?'★':'☆'} Favori</button><button aria-pressed="${!!a.relecture}" class="${a.relecture?'on':''}" onclick="save('relecture',!data(${id}).relecture);show('review')">${a.relecture?'✓ ':''}👀 À relire</button></div>
 <div class="row hero box" style="margin-top:12px">${pic(id)}<div class=grow>${mark63('sense',id)}<h1>${esc(a.name)} · ${a.genre}</h1>${C.size} collections · ${count} exemples<br><button onclick="play()">▶ Tester la carte</button></div></div>
 <div class=row><button onclick="work38(false)">🎙️ Studio</button><button onclick="work38(true)">🖼️ Galerie</button><button onclick="copyCode()">Copier le code</button><button onclick="jump('examples')">💬 Exemples</button></div>`+
 fold('identity','🪪 Identité · partagée entre '+U.length+' cartes',
 '<div class=row>'+field('name')+field('genre',['M','F','MF'])+'</div><small>M et F sont acceptés avec MF.</small>'+field('definition')+'<div class=row>'+field('api')+'</div>')+
 fold("gallery","🖼️ Galerie · "+U.filter(u=>u.image_id).length+" / "+U.length+" cartes illustrées",links46(U))+
 fold('voice','🎙️ Studio · '+(a.audio?'avec son':'sans son'),(a.audio?'<audio controls src="'+esc(a.audio)+'"></audio>':'')+'<button class=primary onclick="work38(false)">Ouvrir le Studio</button> <button onclick="speak(0)">Synthèse</button>')+
 fold('examples','💬 Exemples · '+count,U.map(u=>fold('u'+u.id,esc(book(u).titre)+' · '+examples(u).length,examples(u).map((t,j)=>`<textarea maxlength="150" aria-label="Exemple ${j+1}" onchange="editPhrase(${u.id},${j},this.value)">${esc(t)}</textarea><button onclick="say(examples(D.uses.find(u=>u.id==${u.id}))[${j}])">▶ Écouter</button>`).join('')+`<button onclick="addPhrase(${u.id})">＋ Ajouter</button>`)).join(''))+
 fold('collections','📚 Collections · '+C.size,U.map(u=>tile("view('Étapes',"+u.etape_id+")",book(u).titre,steps[u.etape_id].titre)).join(''))+
 fold('review',a.relecture?'👀 À relire · note':'Note'+(a.note?' · '+esc(a.note):''),field('note'))+
 '<div class=bar><div id=saveError role=alert></div><div class=row><button class=primary onclick="commit37()">Enregistrer dans MySQL</button><button onclick="discard()">Annuler</button><small id=pending></small></div></div>';state37()
 if(part)jump(part)
}
function jump(k){if(k.startsWith('u'))$('#examples').open=true;let el=$('#'+k);if(el){el.open=true;el.scrollIntoView({block:'nearest'})}}
function editPhrase(u,j,v){if([...v].length>150)return alert("150 caractères maximum par exemple.");let a=[...examples(D.uses.find(x=>x.id==u))];a[j]=v;save('u'+u,a)}
function addPhrase(u){let t=prompt('Nouvel exemple');if(t?.trim()){editPhrase(u,examples(D.uses.find(x=>x.id==u)).length,t);show('u'+u)}}
async function copyCode(){let c=code('MOT',id);try{await navigator.clipboard.writeText(c);notify('Code copié')}catch{prompt('Copier',c)}}
function say(t){if(!window.speechSynthesis||!t)return notify('Voix ou texte indisponible');let s=new SpeechSynthesisUtterance(t);s.lang='fr-FR';speechSynthesis.cancel();speechSynthesis.speak(s)}
function speak(j){let a=data(id);say([a.name,(a.genre=='F'?'une ':'un ')+a.name][j])}
function play(){
 let a=data(id),cards=uses(id).filter(u=>D.cards.some(c=>c.carte_id==u.id)),u=cards[Math.floor(Math.random()*cards.length)],ex=u?examples(u):[];if(!u)return notify("Aucune carte jouable pour cette fiche.")
 dlg.innerHTML=`<button onclick="dlg.close()">Fermer ×</button><p>Quel genre ?</p>${pic(id,u)}<h1>${esc(a.name)}</h1><details><summary>Définition</summary>${esc(a.definition)}</details><p><button class=primary onclick="answer('M')">Masculin</button> <button class=primary onclick="answer('F')">Féminin</button></p><div id=result hidden class=mint><b></b><p>${esc(ex[Math.floor(Math.random()*ex.length)])}</p><button onclick="play()">Autre exemple</button></div>`
 if(a.audio)$('#result').insertAdjacentHTML('beforeend','<audio controls src="'+esc(a.audio)+'"></audio>')
 if(!dlg.open)dlg.showModal()
}
function answer(g){$('#result').hidden=false;$('#result b').textContent=(data(id).genre.includes(g)?'Bravo ! ':'Encore un essai ! ')+({M:'Masculin',F:'Féminin',MF:'Les deux sont admis'})[data(id).genre]}
q.oninput=()=>{if(mode==="Bibliothèque"){history.pushState(null,"","#home")}if((innerWidth<=780||wide)&&!guard())return;mode='Recherche';context='';if(innerWidth<=780||wide)closeSheet();draw();scrollTo(0,0)}
document.onkeydown=e=>{if(!D)return;if(editor62.modalOpen()||dlg.open||$("#atelier").open)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();q.focus();q.select()}if(e.key=='Escape')closeSheet()}
window.onpopstate=route


const url='../../api/v1/coulisses38a.php',auth='../../api/v1/index.php?action='
async function request(path,body){
 const res=await fetch(path,{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(30000),...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':path===url?'038a':'010'},body:JSON.stringify(body)}:{})})
 let r
 try{r=await res.json()}catch{throw Error('Réponse illisible · HTTP '+res.status)}
 if(!res.ok)throw Error((r.erreur||'Erreur')+' · HTTP '+res.status+' · Réf. '+r.ref)
 return r
}
function state37(){
 $('#state').textContent=busy?'Synchronisation…':Object.keys(dirty).length?'Brouillon':'✓ MySQL · '+raw.ref
 if($('#pending'))$('#pending').textContent=dirty[id]?'Modifications en attente':'À jour'
}
function discard(){if(!dirty[id]||confirm('Abandonner les changements de cette fiche ?')){delete edits[id];delete dirty[id];show();state37();draw()}}
function guard(next){if(busy)return false;if(!dirty[id]||id==next)return true;discard();return !dirty[id]}
window.addEventListener('beforeunload',e=>{if(busy||Object.keys(dirty).length||window.mediaDirty){e.preventDefault();e.returnValue=true}})
function lock(v){busy=v;$('#app').inert=v;state37()}
async function commit37(){
 document.activeElement?.blur()
 if(!dirty[id]||busy)return
 const i=id,changes=edits[i];lock(true)
 if('definition' in changes&&!changes.definition.trim()){lock(false);$('#saveError').textContent='La définition est obligatoire.';return}
 let ack
 try{
  ack=await request(url,{id:i,changes,revision:raw.revision})
  let r=await request(url)
  if(ack.revision!==r.revision||ack.dest!==i)throw Error('Révision différente après écriture.')
  init(r);draw();show();notify('✓ Fiche enregistrée et relue · '+ack.ref)
 }catch(e){$('#saveError').textContent=(ack?'Écriture reçue · relecture non confirmée. ':'Enregistrement non confirmé. ')+e.message+' · Conserve ton brouillon avant toute actualisation.'}
 finally{lock(false)}
}
async function start(cle){
 $('#error').textContent='Connexion…'
 try{
  if(cle)await request(auth+'login',{cle})
  let r=await request(url)
  init(r);route()
  $('#login').hidden=true;$('#app').hidden=false
 }catch(e){$('#error').textContent=e.message;$('#key').focus()}
}
$('#login').onsubmit=e=>{e.preventDefault();const cle=$('#key').value;$('#key').value='';start(cle)}
async function logout(){if(!guard())return;try{await request(auth+'logout',{});location.reload()}catch(e){notify(e.message)}}


function enter62(dest,action=null,restore=false){
 if(!guard())return
 if(!restore){
  history.replaceState({...history.state,mode,context,q:q.value},'',location.href)
  history.pushState({from62:true},'','#edition/'+dest)
 }
 mode='Bibliothèque';context='';q.value='';wide=false;id=null
 editor62.queue(action);show();draw();scrollTo(0,0)
}
async function refresh62(){
 const result=await request(url)
 init(result)
}

