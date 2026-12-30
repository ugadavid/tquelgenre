const $=s=>document.querySelector(s),q=$('#q'),panel=$('aside'),area=$('section'),dlg=$('dialog')
let edits={},id,mode='Recherche',context='',timer,wide=false
let D,raw,books,steps,words,nodes,dirty={},busy=false
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const code=(k,n)=>k+'-'+String(n).padStart(4,'0'),index=a=>Object.fromEntries(a.map(x=>[x.id,x]))
const branch=n=>n.axe+'-'+n.code
function init(r){raw=r;D=r.data;edits={};dirty={};for(const rows of Object.values(D))for(const x of rows)for(const k of ["id","sens_id","besoin_id","etape_id","usage_id","parcours_id","rang","accepte_m","accepte_f"])if(x[k]!=null)x[k]=Number(x[k]);books=index(D.books);steps=index(D.steps);words=index(D.senses);nodes=D.nodes.filter(n=>n.axe!="ATL");for(let [i,a] of Object.entries(r.extra)){for(let k of ["picture","audio"])if(a[k+"Mime"])a[k]=url+"?media="+k+"&id="+i+"&v="+r.revision}state37()}
const uses=i=>D.uses.filter(u=>u.sens_id==i),book=u=>books[steps[u.etape_id].parcours_id]
const refs=i=>[...new Set(uses(i).map(u=>D.cards.find(c=>c.usage_id==u.id)?.image_ref).filter(Boolean))]
function data(i){
 const s=words[i]
 return {name:s.forme,genre:(+s.accepte_m?'M':'')+(+s.accepte_f?'F':''),definition:s.definition,sens:s.libelle,api:s.api||'',plural:'',tags:D.tags.filter(t=>t.sens_id==i).map(branch),status:'À découvrir',...raw.extra[i],...edits[i]}
}
function img(i){let a=data(i),ref=a.original?.startsWith('fiche37/')?a.previous:a.original;ref=ref||refs(i)[0];return a.picture||(raw.images[ref]?'data:image/webp;base64,'+raw.images[ref]:'')}
const pic=i=>img(i)?'<img alt="'+esc(data(i).alt||data(i).name)+'" src="'+esc(img(i))+'">':''
function examples(u){return edits[u.sens_id]?.['u'+u.id]??D.examples.filter(x=>x.usage_id==u.id).map(x=>x.phrase)}
function notify(t){$('#msg').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',3200)}


function save(k,v,i=id){
 (edits[i]??={})[k]=v;dirty[i]=true;state37()

}
const labels={name:'Mot',genre:'Genre',sens:'Sens court',definition:'Définition à la demande',plural:'Pluriel',api:'Transcription API',alt:'Texte alternatif',credit:'Crédit',status:'Relecture',note:'Note personnelle',tags:'Jardin',picture:'Illustration',pin:'Favori',audio:'Voix'}
const tabs=['Recherche','Dictionnaire','Collections','Étapes','Exemples','Jardin','Besoins','Favoris']
function search(query,tab){
 let z=norm(query),match=(...ss)=>!z||ss.some(v=>v!=null&&norm(v).includes(z))
 let W=D.senses.filter(s=>match(data(s.id).name,code('MOT',s.id))),ids=W.map(s=>s.id)
 let X=D.uses.filter(u=>u.sens_id).flatMap(u=>examples(u).map((text,j)=>({u,text,j}))).filter(x=>match(x.text,code('USG',x.u.id)))
 let U=D.uses.filter(u=>ids.includes(u.sens_id)||X.some(x=>x.u.id==u.id))
 let E=D.steps.filter(e=>match(e.titre,code('ETP',e.id))||U.some(u=>u.etape_id==e.id)||D.selection.some(row=>row.etape_id==e.id&&ids.includes(row.sens_id)))
 let B=D.books.filter(b=>match(b.titre,code('COL',b.id),b.code_atlas)||E.some(e=>e.parcours_id==b.id))
 B=B.concat(D.books.filter(b=>b.nature=='G'&&!B.includes(b)&&D.groups.some(g=>g.groupe_id==b.id&&B.includes(books[g.parcours_id]))));let linked=new Set(ids.flatMap(i=>data(i).tags));let J=nodes.filter(n=>match(n.titre,branch(n))||linked.has(branch(n)))
 let N=D.needs.filter(n=>match(n.forme,code('BES',n.id)))
 return [W,B,E,X,J,N]
}
function filter37(tab){if(!guard())return;mode=tab;context='';closeSheet();draw();scrollTo(0,0)}
function go(tab){if(!guard())return;history.replaceState({mode,context,q:q.value},'',location.href);history.pushState(null,'','#home');mode=tab;context='';q.value='';closeSheet();draw();scrollTo(0,0)}
function openWord(i,part=''){if(!guard(i))return;history.replaceState({mode,context,q:q.value},'',location.href);wide=false;history.pushState({mode,context,q:q.value},'','#sense/'+i);id=+i;panel.scrollTop=0;show(part);draw()}
function closeSheet(){if(!guard())return;wide=false;id=null;history.replaceState({mode,context,q:q.value},'','#home');show()}
function route(){if(!D)return;if(!guard(Number(location.hash.split('/')[1]))){history.replaceState(null,'','#sense/'+id);return}if(typeof history!='undefined'&&history.state?.mode){mode=history.state.mode;context=history.state.context;q.value=history.state.q}let i=Number(location.hash.split('/')[1]);id=words[i]?i:null;wide=false;show();draw()}
function view(k,i){if(!guard())return;history.replaceState({mode,context,q:q.value},'',location.href);history.pushState({mode:k,context:i,q:''},'','#home');mode=k;context=i;q.value='';closeSheet();draw();scrollTo(0,0)}
const grid=items=>'<div class=grid>'+items.join('')+'</div>'
const tile=(action,title,sub='',extra='')=>'<button class="tile row" onclick="'+action+'">'+extra+'<div class=grow>'+esc(title)+'<small>'+esc(sub)+'</small></div>↗</button>'
function word(i){let a=data(i);return tile('openWord('+i+')',a.name+' · '+a.genre,code('MOT',i)+' · '+uses(i).length+' usages · '+a.status,pic(i))}
function draw(){
 $('nav').innerHTML=tabs.map((t,j)=>'<button class="'+(mode==t?'on':'')+'" onclick="go(\''+t+'\')">'+['🔎','📖','📚','🪜','💬','🌱','🌱','⭐'][j]+' '+t+'</button>').join('') +'<a href="../035/#books">🛠️ Édition 035</a><a href="../historique028.html">🎙️ Studio · Galerie 028</a><button onclick="logout()">Déconnexion</button><small>037 · MySQL</small>'
 let [W,B,E,X,J,N]=search(q.value,mode)
 if(context&&!(mode=='Collections'?books[context]:mode=='Étapes'?steps[context]:nodes[context-1]))context=''
 let title=context?(mode=='Collections'?books[context].titre:mode=='Étapes'?steps[context].titre:nodes[context-1].titre):mode=='Recherche'?(q.value?'« '+q.value+' »':'Que cherches-tu ?'):mode
 let out='<div class="hero box"><small>LES COULISSES　 /　 '+mode.toUpperCase()+'</small><h1>'+esc(title)+'</h1>'+(context?'<button onclick="go(mode)">← Liste</button>':mode=='Recherche'?W.length+' fiches · '+B.length+' collections · '+E.length+' étapes · '+X.length+' exemples':'Recherche universelle disponible en haut de page')+'</div>'
 let groups=0
 function group(k,arr,fn,force=false){
 if(!force&&mode=='Recherche'&&k=='Favoris')return; if(!force&&mode!='Recherche'&&mode!=k||!arr.length)return
 groups++;let lim=mode=='Recherche'?6:40
 out+='<h2>'+(k=='Dictionnaire'?'Fiches':k)+' <span class=pill>'+arr.length+'</span></h2>'+grid(arr.slice(0,lim).map(fn))+(arr.length>lim&&mode==='Recherche'?'<p><button onclick="filter37(\''+k+'\')">Tout voir · '+arr.length+'</button></p>':arr.length>lim?'<details><summary>Voir les '+(arr.length-lim)+' autres</summary>'+grid(arr.slice(lim).map(fn))+'</details>':'')
 }
 const step=e=>tile("view('Étapes',"+e.id+")",e.titre,code('ETP',e.id)+' · '+books[e.parcours_id].titre)
 if(context){
 if(mode=='Collections'&&books[context].nature==='G')group('Parcours',D.groups.filter(g=>g.groupe_id==context),g=>tile("view('Collections',"+g.parcours_id+")",books[g.parcours_id].titre),true)
 else if(mode=='Collections')group('Étapes',D.steps.filter(e=>e.parcours_id==context),step,true)
 else if(mode=='Jardin')group('Dictionnaire',D.senses.filter(s=>data(s.id).tags.includes(branch(nodes[context-1]))),s=>word(s.id),true)
 else {group('Sélection dynamique',D.selection.filter(r=>r.etape_id==context&&!+r.manuel),r=>word(r.sens_id),true);group('Contenu',D.uses.filter(u=>u.etape_id==context),u=>u.sens_id?word(u.sens_id):'<p class=box>À créer · '+esc(D.needs.find(n=>n.id==u.besoin_id)?.forme)+'</p>',true)}
 }else{
 group('Dictionnaire',W,s=>word(s.id))
 group('Collections',B,b=>tile("view('Collections',"+b.id+")",b.titre,code('COL',b.id)+' · '+D.steps.filter(e=>e.parcours_id==b.id).length+' étapes'))
 group('Étapes',E,step)
 group('Exemples',X,x=>tile("openWord("+x.u.sens_id+",'u"+x.u.id+"')",x.text,book(x.u).titre+' · '+code('USG',x.u.id)))
 group('Jardin',J,n=>tile("view('Jardin',"+(nodes.indexOf(n)+1)+")",n.titre,branch(n)))
 group('Besoins',N,n=>'<div class=box>'+esc(n.forme)+'<small>'+code('BES',n.id)+' · À créer · '+n.parcours+' parcours</small></div>')
 group('Favoris',W.filter(s=>data(s.id).pin),s=>word(s.id))
 }
 if(mode==='Recherche'&&!q.value&&words[37])out+='<div class="box row"><button class=primary onclick="q.value=words[37].forme;q.oninput();openWord(37)">💧 Retrouver le siphon</button><a href="../035/#needs">Traiter les besoins</a></div>'
 if(context&&['Collections','Étapes'].includes(mode))out+='<p><a href="../035/#'+(mode=='Collections'?'book':'step')+'/'+context+'">✎ Modifier dans la 035 ↗</a></p>'
 area.innerHTML=out+(groups?'':'<p class=box>Aucun élément ici. <button onclick="go(\'Recherche\')">Tout afficher</button></p>')
}
function show(part=''){
 $('main').className=wide?'wide':''
 panel.hidden=!id;if(!id)return
 let a=data(id),U=uses(id),C=new Set(U.map(u=>book(u).id)),count=U.reduce((n,u)=>n+examples(u).length,0)
 let opened=[...panel.querySelectorAll('details[open]')].map(e=>e.id)
 function fold(k,t,body){return '<details id="'+k+'" '+(opened.includes(k)||k==part||(!part&&k=='identity')?'open':'')+'><summary>'+t+'</summary>'+body+'</details>'}
 function field(k,opts){let ch=' onchange="save(\''+k+'\',this.value)"'
 return '<label class=grow>'+labels[k]+(opts?'<select'+ch+'>'+opts.map(o=>'<option '+(o==a[k]?'selected':'')+'>'+o+'</option>').join('')+'</select>':['note','definition'].includes(k)?'<textarea'+ch+'>'+esc(a[k])+'</textarea>':'<input'+ch+' value="'+esc(a[k])+'">')+'</label>'}
 panel.innerHTML=`<div class=row><button onclick="closeSheet()">← Fermer</button><button onclick="wide=!wide;show()">${wide?'Réduire':'Agrandir'}</button><button onclick="save('pin',!data(${id}).pin);show()">${a.pin?'★':'☆'} Favori</button></div>
 <div class="row hero box" style="margin-top:12px">${pic(id)}<div class=grow><small>${code('MOT',id)} · FICHE</small><h1>${esc(a.name)} · ${a.genre}</h1>${C.size} collections · ${count} exemples<br><button onclick="play()">▶ Tester la carte</button></div></div>
 <div class=row><button onclick="copyCode()">Copier le code</button><button onclick="jump('examples')">💬 Exemples</button><button onclick="jump('review')">${esc(a.status)}</button></div>`+
 fold('identity','🪪 Identité · partagée entre '+U.length+' usages',
 '<div class=row>'+field('name')+field('genre',['M','F','MF'])+'</div><small>M et F sont acceptés avec MF.</small>'+field('sens')+field('definition')+'<div class=row>'+field('plural')+field('api')+'</div>')+
 fold('gallery','🖼️ Illustration · '+(img(id)?1:0),pic(id)+field('alt')+field('credit')+'<label>Remplacer sur la fiche<input type=file accept="image/png,image/jpeg,image/webp" onchange="upload(this,\'picture\')"></label><button onclick="save(\'picture\',null);show(\'gallery\')">Restaurer la miniature</button>')+
 fold('voice','🎙️ Prononciation · '+(a.audio?'1 prise privée':'Synthèse vocale'),
 ['Mot','Avec article','Pluriel'].map((t,j)=>'<button onclick="speak('+j+')">▶ '+t+'</button>').join(' ')+'<label>Importer une prise WAV, MP3, WebM ou Ogg (1 Mo max.)<input type=file accept="audio/*" onchange="upload(this,\'audio\')"></label>'+(a.audio?'<audio controls src="'+esc(a.audio)+'"></audio><button onclick="save(\'audio\',null);show()">Retirer</button>':'')+'<small>Synthèse · voix du navigateur selon disponibilité.</small>')+
 fold('examples','💬 Exemples · '+count,U.map(u=>fold('u'+u.id,esc(book(u).titre)+' · '+examples(u).length,examples(u).map((t,j)=>`<textarea aria-label="Exemple ${j+1}" onchange="editPhrase(${u.id},${j},this.value)">${esc(t)}</textarea><button onclick="say(examples(D.uses.find(u=>u.id==${u.id}))[${j}])">▶ Écouter</button>`).join('')+`<button onclick="addPhrase(${u.id})">＋ Ajouter</button>`)).join(''))+
 fold('collections','📚 Collections · '+C.size,U.map(u=>tile("view('Étapes',"+u.etape_id+")",book(u).titre,steps[u.etape_id].titre)).join(''))+
 fold('garden','🌱 Jardin · '+a.tags.length,a.tags.map((t,j)=>'<div class="row mint"><span class=grow>'+esc(nodes.find(n=>branch(n)==t)?.titre||t)+'<small>'+esc(t)+'</small></span><button onclick="tag('+j+')">Retirer</button></div>').join('')+'<select id=branch>'+nodes.filter(n=>!a.tags.includes(branch(n))).map(n=>'<option value="'+esc(branch(n))+'">'+esc(branch(n)+' · '+n.titre)+'</option>').join('')+'</select><button onclick="tag(-1)">＋ Classer</button>')+
 fold('review','👀 Relecture · '+esc(a.status),field('status',['À découvrir','Consulté','À revoir','À resoumettre au GPTouille','Validé'])+field('note')+'<h3>Historique de la fiche</h3>'+(a.log||[]).map(t=>'<small>'+esc(t)+'</small>').join(''))+
 '<div class=bar><div id=saveError role=alert></div><div class=row><button class=primary onclick="commit37()">Enregistrer dans MySQL</button><button onclick="discard()">Annuler</button><small id=pending></small></div></div>';state37()
 if(part)jump(part)
}
function jump(k){if(k.startsWith('u'))$('#examples').open=true;let el=$('#'+k);if(el){el.open=true;el.scrollIntoView({block:'nearest'})}}
function tag(j){let t=[...data(id).tags];if(j<0)t.push($('#branch').value);else t.splice(j,1);save('tags',t);show('garden')}
function editPhrase(u,j,v){let a=[...examples(D.uses.find(x=>x.id==u))];a[j]=v;save('u'+u,a)}
function addPhrase(u){let t=prompt('Nouvel exemple');if(t?.trim()){editPhrase(u,examples(D.uses.find(x=>x.id==u)).length,t);show('u'+u)}}
async function copyCode(){let c=code('MOT',id);try{await navigator.clipboard.writeText(c);notify('Code copié')}catch{prompt('Copier',c)}}
function upload(input,k){let file=input.files[0],i=id;if(!file)return
 if(file.size>1048576||!(k=='audio'?/^audio\//:/^image\/(png|jpeg|webp)$/).test(file.type))return notify('Format incompatible ou fichier supérieur à 1 Mo')
 let r=new FileReader();lock(true);r.onerror=()=>{lock(false);notify('Lecture impossible')};r.onload=()=>{lock(false);save(k,r.result,i);if(id==i)show(k=='audio'?'voice':'gallery')};r.readAsDataURL(file)}
function say(t){if(!window.speechSynthesis||!t)return notify('Voix ou texte indisponible');let s=new SpeechSynthesisUtterance(t);s.lang='fr-FR';speechSynthesis.cancel();speechSynthesis.speak(s)}
function speak(j){let a=data(id);say([a.name,(a.genre=='F'?'une ':'un ')+a.name,a.plural?'des '+a.plural:''][j])}
function play(){
 let a=data(id),u=uses(id),ex=u.flatMap(examples).filter(Boolean)
 dlg.innerHTML=`<button onclick="dlg.close()">Fermer ×</button><p>Quel genre ?</p>${pic(id)}<h1>${esc(a.name)}</h1><details><summary>Définition</summary>${esc(a.definition)}</details><p><button class=primary onclick="answer('M')">Masculin</button> <button class=primary onclick="answer('F')">Féminin</button></p><div id=result hidden class=mint><b></b><p>${esc(ex[Math.floor(Math.random()*ex.length)])}</p><button onclick="play()">Autre exemple</button></div>`
 if(!dlg.open)dlg.showModal()
}
function answer(g){$('#result').hidden=false;$('#result b').textContent=(data(id).genre.includes(g)?'Bravo ! ':'Encore un essai ! ')+({M:'Masculin',F:'Féminin',MF:'Les deux sont admis'})[data(id).genre]}
q.oninput=()=>{if((innerWidth<=780||wide)&&!guard())return;mode='Recherche';context='';if(innerWidth<=780||wide)closeSheet();draw();scrollTo(0,0)}
document.onkeydown=e=>{if(!D)return;if(dlg.open)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();q.focus();q.select()}if(e.key=='Escape')closeSheet()}
window.onpopstate=route


const url='../../api/v1/coulisses37.php',auth='../../api/v1/index.php?action='
async function request(path,body){
 const res=await fetch(path,{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(30000),...(body?{method:'POST',headers:{'Content-Type':'application/json','X-TQG':path===url?'037':'010'},body:JSON.stringify(body)}:{})})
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
window.addEventListener('beforeunload',e=>{if(busy||Object.keys(dirty).length){e.preventDefault();e.returnValue=true}})
function lock(v){busy=v;$('#app').inert=v;state37()}
async function commit37(){
 document.activeElement?.blur()
 if(!dirty[id]||busy)return
 const i=id,changes=edits[i];lock(true)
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
  init(await request(url));route()
  $('#login').hidden=true;$('#app').hidden=false
 }catch(e){$('#error').textContent=e.message;$('#key').focus()}
}
$('#login').onsubmit=e=>{e.preventDefault();const cle=$('#key').value;$('#key').value='';start(cle)}
async function logout(){if(!guard())return;try{await request(auth+'logout',{});location.reload()}catch(e){notify(e.message)}}
start()
