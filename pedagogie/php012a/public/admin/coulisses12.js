
const data=window.payload.data;
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),body=$('#body'), C=data.cards,S=data.sc,N=['Atlas','Dictionnaire','Atelier','Studio','Galerie','Observatoire','Diffusion'],colors=['#7751f0','#238aed','#e74e90','#fc8054','#19ad91','#8860dc','#347cdb'];
const paths={map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17',book:'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',edit:'M15 5l4 4M3 21l5-1L21 7q2-2-4-5L4 15z M13 21h8',mic:'M9 5a3 3 0 016 0v7a3 3 0 01-6 0zM5 10v2a7 7 0 0014 0v-2M12 19v3M9 22h6',img:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM3 17l6-6 5 5 3-3 4 4M16 7a1.5 1.5 0 100 3 1.5 1.5 0 100-3',obs:'M2 9l15-6 3 7-16 5zM9 14l-4 8M12 13l5 9M12 5l2 7M20 5l2-1M21 7l1-.3',send:'M2 10l20-8-7 20-4-9zM11 13L22 2',search:'M10 3a7 7 0 100 14 7 7 0 100-14M15 15l6 6',heart:'M12 21L3 12C-2 5 7-1 12 6c5-7 14-1 9 6z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',spark:'M10 4l2.5 7L20 14l-7.5 2L10 23l-2-7-7-2 7-3zM19 1v6M16 4h6',home:'M3 10l9-8 9 8v11h-7v-7h-4v7H3z',play:'M6 3l14 9-14 9z',save:'M4 3h13l4 4v14H3V3zM7 3v6h9V3M7 21v-8h10v8',cloud:'M6 19a5 5 0 010-10 7 7 0 0114 1 4.5 4.5 0 01-1 9H6M9 13l2 2 4-4'};
const icons=['map','book','edit','mic','img','obs','send'],ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('’',"'"),match=(s,q)=>norm(s).includes(norm(q)),sprite=n=>'<span aria-hidden="true" class="sprite" style="--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*100/3+'%"></span>',btn=(s,fn,cl='')=>'<button class="btn '+cl+'" onclick="'+fn+'">'+s+'</button>',goBtn=(i,t=N[i])=>btn(ic(icons[i])+t,'go('+i+')'),f=c=>c.genre==='M'?'mas':'fem',tag=c=>'<span class="tag '+f(c)+'">'+esc(c.a)+'</span>',empty='<div class="empty">Aucun résultat pour cette recherche.</div>';
let db=structuredClone(window.payload.book),persist=false;
let page=0,idx=6,list=false,only=false,genre='',q='',unit=13,recordIndex=0,recorder,stream,takeURL='',draftAudio=null,pending=false,sceneCtx=-1;
const word=i=>({...C[i],...db.ed[i]}),all=()=>C.map((_,i)=>word(i)),count=()=>all().reduce((n,c)=>n+c.x.length,0);
let chain12=Promise.resolve(),pending12=0,busy12=false,problem12='',status12='MySQL · À jour'
function statusBar12(message){
 status12=message
 const label=$('#sync12')
 if(label)label.textContent=demo?'✦ Démo · aucune écriture':message
}
function dirty12(){
 if(demo||page!==2||!draft)return false
 const source=word(C.findIndex(c=>c.id===draft.id))
 return draft.d!==source.d||JSON.stringify(draft.x)!==JSON.stringify(source.x)
}
window.addEventListener('beforeunload',event=>{
 if(pending12||dirty12()){event.preventDefault();event.returnValue=true}
})
function sync12(command,manual=false){
 if(demo)return Promise.resolve(false)
 if(problem12){if(manual)alert(problem12);return Promise.resolve(false)}
 if(manual&&busy12)return Promise.resolve(false)
 const shield=manual?document.createElement('dialog'):null
 if(manual){
  busy12=true;shield.className='saving12';shield.textContent='Enregistrement en cours…'
  shield.oncancel=e=>e.preventDefault();document.body.append(shield);shield.showModal()
 }
 pending12++;statusBar12('Enregistrement…')
 const send=async()=>{
  let confirmed=false
  try{
   if(problem12)return false
   const response=await requestTQG('write',{...command,stamp:payload.stamp})
   if(response.mission!=='TQG-PED-012'||!response.book||!response.stamp)throw Error('Réponse incomplète')
   confirmed=true;Object.assign(payload,response)
   Object.assign(real,structuredClone(response.book))
   if(command.id)real.last=command.id
   if(!demo){indexBook();paint();if(page===5&&!rv.open)obs();else if(page===0&&!dlg.open&&!rv.open)atlas()}
   return true
  }catch(e){
   if(e.status===422){alert(e.message);return false}
   problem12='Enregistrement non confirmé. '+e.message+'\nCopie les textes en cours avant de recharger pour vérifier la base. Les prochains envois sont suspendus.'
   statusBar12('⚠ Écriture suspendue · recharge la page')
   alert(problem12);return false
  }finally{
   pending12--
   if(manual){busy12=false;shield.close();shield.remove()}
   if(!pending12&&!problem12)statusBar12(confirmed?'✓ MySQL · Enregistré à '+new Date().toLocaleTimeString('fr-FR'):'Refusé · vérifie la saisie')
  }
 }
 chain12=chain12.then(send,send);return chain12
}
async function decision12(id,s,note){
 if(demo){decide(id,s,note);save();paint();return true}
 const ok=await sync12({op:'decision',id,s,note},true)
 if(ok)undoList.push([id])
 return ok
}

function save(){local()}
function local(){$('#local').innerHTML=ic('cloud')+(demo?'Six mois fictifs':'MySQL · Édition')+'<small>TQG-PED-012a</small>'}
function toast(s){let e=$('.toast');e.textContent=s;e.hidden=false;clearTimeout(e.t);e.t=setTimeout(()=>e.hidden=true,3200)}
function box(title,html){$('#ttl').textContent=title;body.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;let z=body.querySelector('[autofocus]');if(z)z.focus()}
const trail=[]
let overlay=null, restoring=false
function remember(){
 if(restoring)return
 trail.push({page,idx,list,only,unit,recordIndex,y:scrollY,overlay,dy:dlg.scrollTop,details:!!body.querySelector('details[open]'),needle:$('#needle')?.value,filter:$('#filter')?.value,gender:$('#genre')?.value,stQ:$('#stQ')?.value,stType:$('#stType')?.value,top:$('#queue')?.scrollTop,edit:page===2?structuredClone(draft):null})
 $('#prev').disabled=false
}
function enter(fn,...args){if(restoring)return;remember();overlay=[fn,...args]}
function closeBox(){while(trail.length&&trail.at(-1).overlay)trail.pop();if(overlay&&trail.length)idx=trail.pop().idx;overlay=null;dlg.close();$('#prev').disabled=!trail.length}
dlg.oncancel=e=>{e.preventDefault();closeBox()}
function previous(){
 if(page===2&&!dlg.open&&dirty12()&&!confirm('Quitter la fiche sans enregistrer ?'))return
 if(!trail.length)return
 if(page===3&&(pending||recorder?.state==='recording'))return toast('Termine la prise en cours.')
 const h=trail.pop(),same=!!overlay&&page===h.page
 restoring=true
 try{
 if(dlg.open)dlg.close()
 if(!same&&page===3)stopAudio()
 ;({page,idx,list,only,unit,recordIndex,overlay}=h)
 if(!same){
 render()
 if(page===1){$('#filter').value=h.filter;$('#genre').value=h.gender;lex()}
 if(page===2&&h.edit&&h.edit.id===word(idx).id){draft=h.edit;$('.panel textarea').value=draft.d;examples();$('#preview').textContent=draft.x[0]?.[2]||''}
 if(page===3){$('#stQ').value=h.stQ;$('#stType').value=h.stType;queue();$('#queue').scrollTop=h.top}
 }
 if(overlay){let [fn,...args]=overlay;fn(...args);if(fn===searchAll){$('#needle').value=h.needle;results()}if(h.details&&body.querySelector('details'))body.querySelector('details').open=true;dlg.scrollTop=h.dy}
 window.scrollTo({top:h.y,behavior:'instant'})
 }finally{restoring=false;$('#prev').disabled=!trail.length}
}
function go(p,i){if(page===2&&(p!==2||i!==undefined)&&dirty12()&&!confirm('Quitter la fiche sans enregistrer ?'))return;if(!dlg.open&&p===page&&i===undefined)return;remember();if(dlg.open)dlg.close();overlay=null;if(page===3&&p!==3)stopAudio();page=p;if(i!==undefined)idx=i;q='';genre='';render();scrollTo(0,0);if(innerWidth<951)$('.nav.active').scrollIntoView({block:'nearest',inline:'center'})}
function render(){banner();$('nav').innerHTML=N.map((n,i)=>'<button class="nav '+(page===i?'active':'')+'" style="--c:'+colors[i]+'" onclick="go('+i+')">'+ic(icons[i])+n+'</button>').join('');$('#crumb').innerHTML=ic('home')+' Les coulisses <span style="opacity:.45">/</span> <b style="color:#6041ca">'+N[page]+'</b>';local();[atlas,dico,atelier,studio,galerie,obs,diff][page]()}
function head(n,s){return '<div class="row" style="margin:5px 0 25px"><span class="iconball" style="height:55px;width:55px;color:'+colors[page]+'">'+ic(icons[page])+'</span><div><h1 style="font-size:35px">'+n+'</h1><p class="quiet">'+s+'</p></div></div>'}
const palettes=['#d0f7ff,#96ddff','#e7dfff,#c8afff','#ffe1ec,#ffb5d4','#fff3ba,#ffd882','#e7e1ff,#cbd1ff','#ffdfcc,#ffbe9d','#c8faf0,#8ae6d2','#cef0ff,#a7d7ff','#fce0ff,#ecc5ff','#fff1c6,#ffd6a2','#f8e1ff,#d6c3ff','#d5fad7,#9be4c4'];
function atlas(){main.innerHTML='<section class="hero"><svg class="cloud" viewBox="0 0 1000 130" preserveAspectRatio="none"><path fill="#ffffff60" d="M0 94q40-56 95-8Q185 40 256 112Q350 70 415 105Q490 39 548 83Q588 9 660 72Q770 9 828 68Q926 88 946 35Q970 10 1000 14V130H0Z"/><path fill="#ffffffa0" d="M0 125Q55 98 99 118Q149 88 223 122Q372 85 436 126Q490 92 545 109Q610 45 703 102Q822 42 892 102Q920 65 959 80Q970 52 1000 56V135H0Z"/></svg><div class="duo"></div>'+[[44,12],[51,72],[92,8],[95,63],[77,9],[39,53]].map(([x,y],i)=>'<span class="spark '+(i===2||i===1?'star':'')+'" style="left:'+x+'%;top:'+y+'%">'+(i===2||i===1?'★':'✦')+'</span>').join('')+[[48,34,32],[44,85,13],[89,76,25],[95,29,16],[36,9,10]].map(([x,y,w])=>'<b class="bubble" style="left:'+x+'%;top:'+y+'%;width:'+w+'px;height:'+w+'px"></b>').join('')+'<div class="herotext"><button class="tag" onclick="openAtlas()">'+ic('map')+' Situation 13.06</button><h1>La fuite d’eau</h1><div class="row stats">12 scènes<i></i>72 mots<i></i>'+count()+' exemples</div>'+btn(ic('map')+'Explorer l’Atlas','openAtlas()','primary')+'</div></section>'+controls()+'<div class="rflex">'+badge('u0')+btn('Reprendre · '+esc(txt(db.last||'c6')).slice(0,39),'resumeR()')+btn('Surprends-moi !','randomR()')+'</div><div class="between section"><h2>Les scènes <span class="tag">'+(only?db.fav.length:12)+'</span></h2><div class="row"><button class="mini row '+(only?'liked':'')+'" onclick="only=!only;atlas()">'+ic('heart')+' Favoris</button><div class="switch">'+['grid','list'].map((n,i)=>'<button aria-label="'+(i?'Liste':'Grille')+'" class="'+(+list===i?'on':'')+'" onclick="list='+!!i+';atlas()">'+ic(n)+'</button>').join('')+'</div></div></div><div class="grid '+(list?'list':'')+'">'+S.map((s,i)=>{let liked=db.fav.includes(i),[l,d]=palettes[i].split(',');return only&&!liked?'':'<article class="tile" style="--light:'+l+';--dark:'+d+'"><button class="scene" onclick="scene('+i+')"><div class="art">'+sprite(i)+'<span class="num">Scène '+esc(s[0])+'</span></div><div class="caption"><h3>'+esc(s[1])+'</h3><div class="between"><small>6 mots</small><span class="dots">'+C.slice(i*6,i*6+6).map(c=>'<i class="'+(f(c)==='mas'?'m':'')+'"></i>').join('')+'</span></div><div data-gauge="'+i+'">'+gauge(cards(i))+'</div>'+mark('s'+i)+'</div></button><button class="fav '+(liked?'liked':'')+'" aria-label="Favori scène '+esc(s[0])+'" aria-pressed="'+liked+'" onclick="fav('+i+')">'+ic('heart')+'</button></article>'}).join('')+'</div>'+(only&&!db.fav.length?'<p class="empty">Clique sur un cœur pour retrouver ici tes scènes préférées.</p>':'')}
function fav(i){db.fav=db.fav.includes(i)?db.fav.filter(j=>j!==i):[...db.fav,i];save();atlas()}
function scene(i){enter(scene,i);seen('s'+i);let s=S[i];sceneCtx=i;box(s[1],badge('s'+i)+gauge(cards(i))+'<span class="code">SCÈNE '+esc(s[0])+' · 6 MOTS</span><p class="lead">'+esc(s[2])+'</p><p class="cardTxt">'+esc(s[3])+'</p><div class="two">'+C.slice(i*6,i*6+6).map((c,j)=>'<button class="line" onclick="fiche('+(i*6+j)+','+i+')">'+tag(c)+mark('c'+(i*6+j))+'<small>'+word(i*6+j).x.length+' ex.</small></button>').join('')+'</div><details><summary>Déroulé et notes de genre</summary><p>'+esc(s[4])+'</p><p>'+esc(s[5])+'</p></details><div class="between">'+btn('Précédente','scene('+((i+11)%12)+')')+btn('Scène suivante','scene('+((i+1)%12)+')','primary')+'</div>')}
function openAtlas(){enter(openAtlas);box('Explorer l’Atlas','<p>30 univers · 300 situations · 1 situation peuplée</p><select id="univers" onchange="unit=+this.value;universe()">'+data.uni.map(([n,t])=>'<option value="'+n+'" '+(+n===unit?'selected':'')+'>'+n+' · '+esc(t)+'</option>').join('')+'</select><div id="situ" class="stack"></div>');universe()}
function universe(){$('#situ').innerHTML=data.sit.filter(([n])=>parseInt(n)===unit).map(([n,t])=>n==='13.06'?btn('13.06 · '+esc(t)+' · 72 mots','only=false;go(0)','primary'):'<div class="line"><small>'+n+'</small><div class="grow">'+esc(t)+'</div><small>À écrire</small></div>').join('')}
function line(i){let c=word(i);return '<button class="line" onclick="fiche('+i+')"><div class="grow">'+tag(c)+mark('c'+i)+'<small style="margin-top:5px">'+c.id+' · '+c.x.length+' exemples</small></div>'+ic('book')+'</button>'}
function searchAll(){enter(searchAll);box('Chercher dans le corpus','<input class="field" placeholder="Mot, phrase, scène…" id="needle" autofocus oninput="results()"><div class="stack" id="results"></div>');results()}
function results(){let t=$('#needle').value;$('#results').innerHTML=S.map((s,i)=>t&&match(s[1],t)?btn(esc(s[1]),'scene('+i+')'):'').join('')+(all().map((c,i)=>[c,i]).filter(([c])=>match([c.w,c.id,c.d,...c.x.map(x=>x[2])],t)).sort(([c],[d])=>+match(d.w,t)-+match(c.w,t)).map(([,i])=>line(i)).join('')||empty)}
function fiche(i,j=-1){enter(fiche,i,j);seen('c'+i);let c=word(i);idx=i;box(c.a,reviewNav('c'+i)+'<div class="row wrap">'+(j>=0?btn('Scène '+S[j][0],'scene('+j+')'):'')+tag(c)+'<small>'+c.id+' · '+(f(c)==='mas'?'Masculin':'Féminin')+'</small><b>'+c.api.map(t=>'/'+esc(t)+'/').join(' · ')+'</b></div><div class="row wrap">'+btn(ic('edit')+'Modifier','go(2,'+i+')','primary')+btn(ic('mic')+'Studio','recordIndex=data.rec.findIndex(r=>r[2]===word('+i+').id&&r[3]==\'mot\');go(3,'+i+')')+'</div><h3>'+c.x.length+' exemples d’usage</h3>'+c.x.map(([ctx,scope,t,id])=>'<div class="cardTxt">'+badge(id)+' <small>'+esc(scope)+' · '+esc(ctx)+'</small><p class="lead">'+esc(t)+'</p></div>').join('')+'<details><summary>Définition</summary>'+badge('d'+i)+'<p>'+esc(c.d)+'</p></details>'+btn('Voir la scène','scene('+Math.floor(i/6)+')'))}
function dico(){main.innerHTML=controls()+head('Dictionnaire','72 noms · '+C.filter(c=>c.genre==='F').length+' féminins et '+C.filter(c=>c.genre==='M').length+' masculins')+'<div class="row wrap"><input type="search" class="field grow" placeholder="Filtrer les mots" id="filter" oninput="lex()"><select id="genre" onchange="lex()"><option value="">Tous les genres</option><option value="fem">Féminin</option><option value="mas">Masculin</option></select></div><div class="rflex group"><select aria-label="État des cartes" onchange="filterD=this.value;lex()">'+opts(statesList,filterD)+'</select><select aria-label="Tri des cartes" onchange="sortD=this.value;lex()">'+opts(sortList,sortD)+'</select></div><div id="words" class="grid group"></div>';lex()}
function lex(){let ids=cards().filter(id=>match(txt(id),$('#filter').value)&&f(word(items[id].i)).includes($('#genre').value)&&includeR(id,filterD));$('#words').innerHTML=sorted(ids,sortD).map(id=>line(items[id].i)).join('')||empty}
let draft
function atelier(){seen('c'+idx);draft=JSON.parse(JSON.stringify(word(idx)));main.innerHTML=head('Atelier',''+(demo?'Simulation privée':'Enregistre ta fiche pour créer une nouvelle version.')+'')+controls()+reviewNav('c'+idx)+'<div class="split group"><div class="panel stack"><label>Mot à travailler</label><select class="full" onchange="if(dirty12()&&!confirm(&quot;Abandonner le brouillon ?&quot;)){this.value=idx;return}remember();idx=+this.value;atelier()">'+C.map((c,i)=>'<option value="'+i+'" '+(i===idx?'selected':'')+'>'+c.id+' · '+esc(c.a)+'</option>').join('')+'</select><div class="cover '+f(draft)+'"><h2>'+esc(draft.a)+'</h2><p id="preview">'+esc(draft.x[0][2])+'</p></div>'+badge('d'+idx)+'<label>Définition à la demande<textarea oninput="draft.d=this.value">'+esc(draft.d)+'</textarea></label><div class="row wrap">'+btn(demo?'Essayer':'Enregistrer','commitEdit()','primary')+btn('Annuler','atelier()')+'</div>'+btn('Revenir à la fiche originale','resetOne()','danger')+'</div><div class="stack"><div class="between"><h3>Exemples d’usage</h3>'+btn('+ Ajouter','addEx()')+'</div><div id="examples" class="stack"></div></div></div>';examples()}
function examples(){$('#examples').innerHTML=draft.x.map(([ctx,scope,t,id],i)=>'<div class="panel">'+(items[id]?badge(id):'<small>Essai</small>')+'<div class="between"><small>'+esc(ctx)+' · '+esc(scope)+'</small>'+(i?'<button class="mini" onclick="first('+i+')">En premier</button>':'<b class="tag">Principal</b>')+'</div><textarea aria-label="Phrase '+i+'" oninput="draft.x['+i+'][2]=this.value;if(!'+i+')$(\'#preview\').textContent=this.value">'+esc(t)+'</textarea>'+(draft.x.length>1?'<button class="mini danger" onclick="draft.x.splice('+i+',1);examples()">Retirer</button>':'')+'</div>').join('');$('#preview').textContent=draft.x[0][2]}
function addEx(){draft.x.push(['ajout','scène','','xN'+Date.now()+draft.x.length]);examples();$('#examples').lastChild.querySelector('textarea').focus()}
function first(i){draft.x.unshift(...draft.x.splice(i,1));examples()}
function resetOne(){if(confirm('Charger la fiche initiale dans le brouillon ? Enregistre ensuite pour la rétablir.')){draft=structuredClone(C[idx]);$('.panel textarea').value=draft.d;examples()}}
async function commitEdit(){
 if(!draft.d.trim()||draft.x.some(x=>!x[2].trim()))return toast('Complète les champs vides.')
 if(demo){saveChanges();save()}
 else {
  if(draft.id!==word(idx).id)return alert('Rouvre la fiche avant de la modifier.');if(!await sync12({op:'fiche',id:'c'+idx,d:draft.d,x:draft.x.map(x=>({key:x[3],text:x[2]}))},true))return
  draft=structuredClone(word(idx));undoList=[]
  for(const entry of trail)if(entry.idx===idx)entry.edit=null
 }
 if(trail.at(-1)?.overlay?.[0]===fiche&&trail.at(-1).idx===idx)previous();else{go(1);fiche(idx)}
 body.insertAdjacentHTML('afterbegin','<b class="tag">'+(demo?'Simulation':'✓ Fiche enregistrée dans MySQL')+'</b>')
}
function studio(){main.innerHTML=controls()+head('Studio',''+data.rec.length+' textes MySQL · prises temporaires et privées')+'<div class="split"><div class="panel stack"><input class="field" placeholder="Filtrer les textes…" id="stQ" oninput="queue()"><select id="stType" onchange="queue()"><option value="">Toutes les lectures</option><option value="1">Mots et articles</option><option value="2">Groupes complémentaires</option><option value="3">Phrases et expressions</option></select><div class="listarea" id="queue"></div></div><div class="panel stack" id="booth"></div></div>';queue();booth()}
function queue(){let firstHit=-1;$('#queue').innerHTML=data.rec.map(([t,p,c,k],i)=>{if(!match(t+' '+c,$('#stQ').value)||($('#stType').value&&+$('#stType').value!==p))return '';if(firstHit<0)firstHit=i;return '<button class="line" style="'+(i===recordIndex?'background:#efeaff':'')+'" onclick="chooseRec('+i+')"><div><small>'+esc(c)+' · '+esc(k)+'</small><b>'+esc(t)+'</b>'+mark('a'+i)+'</div></button>'}).join('')||empty}
function chooseRec(i){if(recorder?.state==='recording'||pending)return toast('Termine la prise en cours.');stopAudio();recordIndex=i;queue();booth()}
function booth(){seen('a'+recordIndex);let [t,p,c,k]=data.rec[recordIndex];$('#booth').innerHTML=badge('a'+recordIndex)+'<div class="cover" style="background:#fff0f5"><div>'+sprite(13)+'</div><small>'+esc(c)+' · '+esc(k)+'</small><h2 style="font-size:28px">'+esc(t)+'</h2><p>'+esc(C.find(w=>w.w===t)?.api.join(' · ')||'')+'</p></div><p class="quiet" id="info">Prise d’essai. Télécharge-la avant de changer de texte ou de quitter le studio.</p>'+btn(ic('mic')+' <span id="miclabel">Enregistrer ma voix</span>','mic()','micro')+'<div id="take" class="stack"></div><div class="between">'+btn('Précédent','chooseRec('+(recordIndex+data.rec.length-1)%data.rec.length+')')+btn('Suivant','chooseRec('+(recordIndex+1)%data.rec.length+')')+'</div>'}
function stopAudio(){if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;if(takeURL)URL.revokeObjectURL(takeURL);takeURL=''}
async function mic(){if(pending)return;if(recorder?.state==='recording'){recorder.stop();return}let label=$('#miclabel'),info=$('#info');try{pending=true;info.textContent='En attente du micro…';let input=await navigator.mediaDevices.getUserMedia({audio:true});if(!label.isConnected){input.getTracks().forEach(t=>t.stop());return}stream=input;let r=recorder=new MediaRecorder(input),chunks=[];r.ondataavailable=e=>chunks.push(e.data);let startTime=now();r.onstop=()=>{input.getTracks().forEach(t=>t.stop());if(!label.isConnected)return;if(chunks.some(c=>c.size)){const seconds=Math.round((now()-startTime)/1000);if(demo)log('a'+recordIndex,'take',{seconds});else sync12({op:'prise',id:'a'+recordIndex,seconds});save()}label.textContent='Refaire une prise';info.textContent='Écoute ta prise et télécharge-la pour la garder.';if(takeURL)URL.revokeObjectURL(takeURL);takeURL=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));$('#take').innerHTML='<audio controls class="full" src="'+takeURL+'"></audio><a class="btn" href="'+takeURL+'" download="TQG-'+(recordIndex+1)+'.'+(r.mimeType.includes('mp4')?'mp4':'webm')+'">Télécharger la prise</a>'};r.start();label.textContent='Arrêter';info.textContent='Enregistrement en cours…'}catch{stream?.getTracks().forEach(t=>t.stop());info.textContent='Micro indisponible. Ouvre le fichier dans Chrome ou Edge et vérifie l’autorisation du micro.'}finally{pending=false}}
function galerie(){main.innerHTML=controls()+head('Galerie','10 illustrations à préparer · clique pour essayer une image.')+'<div class="grid">'+data.pics.map(([d,w,s,c],i)=>'<button class="tile scene" onclick="picture('+i+')"><div class="art" style="--light:#eee4ff;--dark:#d6e8ff">'+(db.pics[i]?'<img class="pic" src="'+db.pics[i]+'">':'<div style="opacity:.65">'+ic('img')+' Ajouter</div>')+'</div><div class="caption"><h3>'+esc(d)+'</h3><small>'+esc(w)+'</small>'+mark('p'+i)+'</div></button>').join('')+'</div>'}
function picture(i){enter(picture,i);seen('p'+i);let [d,w,s,c]=data.pics[i],j=C.findIndex(r=>r.id===c);box(w,badge('p'+i)+'<p class="lead">'+esc(d)+'</p><p>'+esc(s)+'</p>'+(db.pics[i]?'<img class="pic" src="'+db.pics[i]+'">'+btn('Retirer cette image','removePic('+i+');save();closeBox();galerie()'):'')+'<label>Essayer une image locale (400 Ko max.)<input class="field" type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadPic(this,'+i+')"></label><small id="warning"></small>'+(j>=0?btn('Fiche du mot','fiche('+j+')'):'<small>Fiche témoin du patrimoine.</small>'))}
function uploadPic(el,i){let f=el.files[0];if(!f)return;if(f.size>400000||!['image/png','image/jpeg','image/webp'].includes(f.type))return $('#warning').textContent='Choisis une image PNG, WEBP ou JPEG de moins de 400 Ko.';let r=new FileReader;r.onload=()=>{if(demo)changed('p'+i,'Image précédente','Nouvelle image');db.pics[i]=r.result;save();closeBox();galerie();toast(persist?'Image ajoutée ici':'Image gardée en mémoire seulement')};r.readAsDataURL(f)}
function baseObs(){let a=all(),n=Object.keys(db.ed).length;main.innerHTML=head('Observatoire','La situation 13.06 en un coup d’œil')+'<div class="grid">'+[['72','mots jouables',1],[count(),'exemples',2],[Object.keys(db.pics).length+' / 10','images locales',4],[n,'fiches modifiées',6]].map(([v,s,p])=>'<button class="panel" onclick="go('+p+')"><strong class="big">'+v+'</strong>'+s+'</button>').join('')+'</div><div class="two group"><div class="panel stack"><h3>Le genre par scène</h3><small>Rose • féminin &nbsp; Bleu • masculin</small>'+S.map((s,i)=>'<button class="between" onclick="scene('+i+')">'+esc(s[0])+' · '+esc(s[1])+' <span class="dots">'+a.slice(i*6,i*6+6).map(c=>'<i class="'+(f(c)==='mas'?'m':'')+'"></i>').join('')+'</span></button>').join('')+'</div><div class="panel"><h3>Nos six cartes réintégrées</h3><p class="quiet">Les articles, pronoms et accords aident à mémoriser le genre.</p><div class="stack group">'+['02A','04C','07A','08E','08F','10F'].map(k=>line(a.findIndex(c=>c.id===k))).join('')+'</div></div></div>'}
function diff(){main.innerHTML=controls()+head('Diffusion',''+payload.publications+' publications en base · Export local. Rien n’est envoyé au Labo.')+'<div class="two"><div class="panel stack"><div class="cover" style="background:#edeaff"><div>'+sprite(15)+'</div><h2>La fuite d’eau</h2><p>72 mots · '+count()+' exemples</p></div><p>Le fichier JSON contient les fiches et les exemples actuels, sans les prises vocales ni les images d’essai.</p>'+btn(ic('save')+'Exporter le corpus JSON','download()','primary')+btn(ic('play')+'Essayer une carte','tryCard(idx)')+'</div><div class="panel"><h2>Mes modifications</h2><div class="stack group">'+(Object.keys(db.ed).map(i=>line(+i)).join('')||'<p class="quiet">Tu n’as encore modifié aucune fiche.</p>')+goBtn(2,'Ouvrir l’atelier')+'</div></div></div>'}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({situation:'13.06',scenes:S,cartes:all(),demonstration:demo,etats:db.states,journal:db.logs,minutes:db.minutes},null,2)],{type:'application/json'}));a.download='TQuelGenre-13-06.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function tryCard(i){enter(tryCard,i);let c=word(i);box('Essai sans score',badge('c'+i)+'<div class="cover" style="background:#eef1ff"><div>'+sprite(Math.floor(i/6))+'</div><h2>'+esc(c.w)+'</h2><p>'+esc(c.x[0][2])+'</p></div><div class="row">'+btn('Féminin','answer('+i+',0)','fem grow')+btn('Masculin','answer('+i+',1)','mas grow')+'</div><div id="answer"></div>'+btn('Autre carte','tryCard('+(i+1)%72+')'))}
function answer(i,b){let c=word(i);$('#answer').innerHTML=(+(f(c)==='mas')===b?'Bravo ! ':'À retenir · ')+tag(c)}
// TQG-PED-012a · Guide indépendant de la navigation et du journal de relecture.
const helpRelease='TQG-PED-012a'
const guide=document.createElement('dialog')
guide.id='guide12'
guide.setAttribute('aria-labelledby','guideTitle')
const guideStyle=document.createElement('style')
guideStyle.textContent=`
#guide12{width:min(735px,96vw);overscroll-behavior:contain;overflow-wrap:anywhere;line-height:1.45}
#guide12 .gh{position:sticky;top:0;background:white;z-index:2;padding:14px 20px 12px;border-bottom:1px solid var(--edge)}
#guide12 .gt{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px}
#guide12 .gt button{padding:9px 3px;border-radius:13px;font-size:15px;background:#f2efff;color:#5e42ba}
#guide12 .gt button[aria-pressed=true]{color:white;background:#7050ed}
#guide12 .gc{padding:18px 22px 24px}
#guide12 h2{font-size:23px;margin:0}
#guide12 h3{margin:18px 0 7px;font-size:19px}
#guide12 p{margin:6px 0 11px}
#guide12 .try{background:linear-gradient(125deg,#e8f5ff,#f1ebff);padding:16px;border-radius:19px}
#guide12 .try h3{margin:0 0 7px}
#guide12 summary{cursor:pointer;font-weight:850;padding:11px 0;color:#5638b4}
#guide12 details{border-bottom:1px solid var(--edge);margin:0;padding:0 3px}
#guide12 .try button{font-size:15px;min-height:40px;padding:8px 14px;border:1px solid currentColor}
#guide12 .try .rv{background:white}
#guide12 .try label{display:block;font-weight:bold;margin:10px 0}
#guide12 kbd{font:800 14px Nu,system-ui;background:#f1edff;border-radius:8px;padding:4px 8px;display:inline-block}
#guide12 .gline{display:grid;grid-template-columns:minmax(112px,30%) 1fr;gap:12px;align-items:start;padding:9px 0;border-bottom:1px solid var(--edge)}
#guide12 .gline span{min-width:0}
#guide12 :focus-visible{outline:3px solid #236bc2;outline-offset:2px}
#guide12 [hidden]{display:none}
#guide12 a{color:#5430b3;text-decoration:underline}
@media(max-width:540px){#guide12 .gt{grid-template-columns:1fr 1fr;margin-top:6px}#guide12 .gh{padding:10px 12px}#guide12 .gc{padding:12px}#guide12 h2{font-size:19px}#guide12 .gline{grid-template-columns:1fr;gap:4px}}
@media(max-height:500px){#guide12 .gh{position:static}}
`
document.head.append(guideStyle)
document.body.append(guide)
const guideNames=['Présentation','Raccourcis','Version','Outils']
const guideRooms=[
 'Choisis un univers puis une situation. Dans 13.06, ouvre une scène et clique sur un mot pour lire ses exemples. Le cœur garde la scène en favori dans cet onglet.',
 'Filtre par mot, genre ou état. Dans la liste, la couleur indique où tu en es. Ouvre la fiche pour changer son état. Chaque exemple et la définition ont leur propre pastille.',
 'Ouvre une fiche et choisis <b>Modifier</b>. Change la définition ou une phrase, utilise <b>En premier</b> pour choisir l’exemple principal, puis <b>Enregistrer</b>. Attends la confirmation MySQL. Retirer un exemple le laisse dans les anciennes versions. Revenir à la fiche originale prépare un brouillon à enregistrer.',
 'Filtre les textes, choisis une ligne et autorise le micro. Arrête la prise, écoute-la et télécharge-la avant de changer de texte. Seule la durée de la prise terminée est journalisée. Le catalogue sonore conserve les textes de départ.',
 'Ouvre une illustration et essaie une image PNG, JPEG ou WebP de moins de 400 Ko. L’aperçu disparaît au rechargement. Sa pastille de relecture se sauvegarde séparément.',
 'Compare les cartes vues et validées dans <b>Mon corpus</b>. Dans <b>Mon activité</b>, choisis une période puis Jour, Semaine, Mois ou Année. Ouvre une date du calendrier pour retrouver les gestes de cette journée. La démo de six mois reste indépendante de ton journal.',
 'Exporte un fichier JSON avec les fiches, états, notes et statistiques. Garde ce fichier privé. Il ne contient ni sons ni images. Rien n’est publié dans le jeu.'
]
function guideRows(rows){
 return rows.map(([a,b])=>'<div class="gline"><span>'+a+'</span><span>'+b+'</span></div>').join('')
}
function guideIntro(){
 const room=rv.open?'Relecture':overlay?.[0]===fiche?'Fiche du mot':N[page]
 const tip=rv.open?'Écris ta note puis clique sur un état pour la conserver.':overlay?.[0]===fiche?'La pastille tout en haut concerne le mot. Celle d’une phrase ne concerne que cette phrase.':guideRooms[page]
 return `<div class="try"><h3>Le test du siphon</h3>
 <p>Dans le <b>Dictionnaire</b>, cherche « siphon » et ouvre <b>07A · un siphon</b>. En haut de la fiche, à gauche des flèches, <b>clique sur la pastille</b>. Son nom indique l’état actuel.</p>
 <p>Essaie ici, sans modifier la fiche ni ton journal.</p>
 <div class="rflex"><b>un siphon</b><button type="button" id="gChip" aria-expanded="false" aria-controls="gChoices" class="rv" style="${style(1)}"><i></i>Consulté ▾</button></div>
 <div id="gChoices" hidden><label>Note d’entraînement<input class="field" id="gNote" maxlength="160" placeholder="Vérifier la tournure avec le plombier"></label>
 <div class="rflex">${[0,1,2,3,5].map(i=>'<button class="rv" data-test-state="'+i+'" style="'+style(i)+'"><i></i>'+labels[i]+'</button>').join('')}</div></div>
 <p id="gResult" role="status">Choisis « À revoir » pour essayer.</p></div>
 <h3>Ici · ${room}</h3><p>${tip}</p>
 <details><summary>Que signifient les six couleurs ?</summary>${guideRows(labels.map((label,i)=>[chip(i),[
 'Tu peux commencer ou remettre l’élément à zéro. Le journal reste disponible.',
 'La première consultation est enregistrée. Tu n’as encore rien validé.',
 'Tu veux y revenir. Ajoute une note avant de choisir cet état.',
 'Cette version te convient.',
 'Le texte a changé après ta validation. Ouvre sa pastille pour comparer les versions. Ce statut est automatique.',
 'Tu veux en reparler avec GPTouille. Précise ta question dans la note.'
 ][i]]))}</details>
 <details><summary>Retrouver mes notes et préparer une relecture</summary><p>Clique sur <b>Relecture</b>, choisis le type de contenu et l’état <b>À revoir</b>. Tu peux chercher un mot de ta note, filtrer par scène et cliquer sur <b>Commencer</b>.</p><p>Pour me soumettre une sélection, ouvre <b>GPTouille</b> puis <b>Télécharger pour GPTouille</b> et joins le fichier à notre conversation. Le bouton apparaît si la sélection contient des éléments.</p></details>
 <details><summary>Que faire si la sauvegarde échoue ?</summary><p>La connexion est nécessaire. Si une saisie est refusée, corrige-la. Si les écritures sont suspendues, copie le brouillon et les notes avant de recharger. Reconnecte-toi si nécessaire et vérifie le journal de l’élément avant de recommencer.</p><p>Une autre fenêtre a pu enregistrer entre-temps. En cas de doute, relève le message et sa référence, sans partager ta clé.</p></details>
 <h3>Les sept espaces</h3>${N.map((n,i)=>'<details><summary>'+n+'</summary><p>'+guideRooms[i]+'</p></details>').join('')}`
}
function guideKeys(){
 return '<p>Dans une zone de saisie, les touches servent à écrire. Sur un écran tactile, touche les mêmes boutons qu’à la souris.</p><h3>Circuler</h3>'+guideRows([
 ['F1','Ouvrir ou fermer cette aide, même depuis une fiche.'],
 ['/','Ouvrir la recherche depuis un espace, hors fenêtre et hors saisie.'],
 ['Retour','Revenir à la vue précédente. La croix ferme la fenêtre active.'],
 ['Échap','Fermer le dialogue au premier plan.'],
 ['← ou →','Parcourir les éléments dans une fiche, l’Atelier ou une sélection en relecture. Enregistre ton brouillon avant de changer de mot.']
 ].map(([k,t])=>['<kbd>'+k+'</kbd>',t]))+'<h3>Relire hors saisie</h3><p>Sur la fiche, dans l’Atelier ou dans la fenêtre de relecture, les touches 1 à 4 appliquent directement la décision. Dans la fenêtre de relecture, la note est incluse.</p>'+guideRows([
 ['1',chip(0)],['2',chip(1)],['3',chip(2)],['4',chip(3)],['5','Ouvrir la note pour GPTouille. Clique ensuite sur la pastille rose pour confirmer.'],
 ['Ctrl + Entrée','Valider et passer à la suite.'],
 ['Ctrl + Z','Annuler la dernière décision de relecture de cet onglet. Enregistrer une fiche vide cette pile.']
 ].map(([k,t])=>['<kbd>'+k+'</kbd>',t]))+'<p>Si les chiffres de ton clavier exigent Maj, utilise Maj ou le pavé numérique.</p>'
}
function guideVersion(){
 return '<h3>TQuel Genre ? · Les Coulisses</h3>'+guideRows([
 ['Interface',helpRelease+' · 29 décembre 2026'],
 ['Espace',demo?'Démo de six mois · essais en mémoire':'Personnel · '+esc(status12)],
 ['API',esc(payload.mission)],['Dernière réponse',esc(new Date(payload.utc).toLocaleString('fr-FR'))+' · réf. '+esc(payload.ref)],
 ['Corpus chargé',S.length+' scènes · '+C.length+' cartes · '+count()+' exemples'],
 ['Journal personnel',payload.book.logs.length+' événements en base']
 ])+'<p>Cette mise à jour ajoute le guide et son exercice. Le diagnostic 010 compare toujours les compteurs à l’import initial. Ils évoluent dès que tu travailles.</p>'
}
function guideTools(){
 return '<h3>Comment fonctionnent les Coulisses ?</h3>'+guideRows([
 ['Navigateur','HTML, CSS et JavaScript affichent les sept espaces, les pastilles et les graphiques.'],
 ['Micro','MediaRecorder capture ta voix dans le navigateur, avec ton autorisation.'],
 ['API PHP','PHP et PDO contrôlent les demandes et enregistrent les changements sur le serveur OVH.'],
 ['MySQL 8.4','Le schéma 009 conserve les versions, les décisions et le journal.'],
 ['Typographie','Nunito · © 2014 The Nunito Project Authors · <a href="OFL.txt" target="_blank" rel="noopener">SIL Open Font License 1.1 ↗</a>']
 ])+'<p>Pour consulter les versions exactes de PHP et MySQL, ouvre le <a href="diagnostic/" target="_blank" rel="noopener">diagnostic dans un autre onglet ↗</a>.</p>'
}
function helpBox(){
 if(guide.open||busy12)return
 guide.innerHTML='<div class="gh"><div class="between"><h2 id="guideTitle">Aide des Coulisses</h2><button class="tool" aria-label="Fermer l’aide" autofocus>✕</button></div><div class="gt" role="group" aria-label="Rubriques">'+guideNames.map((name,i)=>'<button data-guide="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+'</div></div>'+[guideIntro,guideKeys,guideVersion,guideTools].map((fn,i)=>'<section class="gc" aria-label="'+guideNames[i]+'" '+(i?'hidden':'')+'>'+fn()+'</section>').join('')
 guide.showModal()
 guide.scrollTop=0
}
guide.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 if(button.classList.contains('tool')){guide.close();return}
 if(button.hasAttribute('data-guide')){
  guide.querySelectorAll('[data-guide]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  guide.querySelectorAll('.gc').forEach((el,i)=>el.hidden=i!==Number(button.dataset.guide))
  guide.scrollTop=0
  return
 }
 const chipButton=guide.querySelector('#gChip'),choices=guide.querySelector('#gChoices')
 if(button===chipButton){
  choices.hidden=!choices.hidden
  chipButton.setAttribute('aria-expanded',String(!choices.hidden))
 }else if(button.hasAttribute('data-test-state')){
  const i=Number(button.dataset.testState)
  chipButton.setAttribute('style',style(i))
  chipButton.innerHTML='<i></i>'+labels[i]+' ▾'
  const note=guide.querySelector('#gNote').value.trim()
  guide.querySelector('#gResult').textContent=(i===2?'Bravo, le siphon est à revoir !':'Essai · '+labels[i])+(note?' — '+note:'')+' · Aucun enregistrement.'
  choices.hidden=true
  chipButton.setAttribute('aria-expanded','false')
  chipButton.focus({preventScroll:true})
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='F1'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
  e.preventDefault();e.stopImmediatePropagation()
  if(!e.repeat){if(guide.open)guide.close();else helpBox()}
 }else if(guide.open)e.stopImmediatePropagation()
},true)
$('#help').title='Aide des Coulisses (F1)'

function settings(){enter(settings);box('Bonjour David !','<p>Lecture MySQL du '+new Date(payload.utc).toLocaleString('fr-FR')+' · Réf. '+esc(payload.ref)+'</p><p>'+payload.book.logs.length+' événements en base · '+payload.publications+' publications en cours.</p><p>Les fiches, états, notes et consultations sont conservés dans MySQL. Favoris, images et prises restent temporaires. La démo est isolée.</p>'+btn('Exporter les fiches','download()','primary')+btn('Relire la base','resetAll()')+'<a href="diagnostic/" target="_blank" rel="noopener">Diagnostic 010 ↗</a><small>TQG-PED-012a · 13.06</small>')}
function resetAll(){if(confirm('Relire la base et abandonner les brouillons ?'))location.reload()}
const labels=['À découvrir','Consulté','À revoir','Validé','Modifié depuis','À resoumettre à GPTouille'], sw=['#bcc1d4','#309bf2','#ff9a29','#16be92','#9b62ec','#ed528e'],ink=['#515977','#095cad','#964400','#00674c','#6433ac','#ac1758'],kinds={c:'Carte',d:'Définition',x:'Exemple',s:'Scène',p:'Illustration',a:'Texte audio',u:'Situation'},actions={view:'Consultations',first:'Premières lectures',ok:'Validations',edit:'Corrections',hold:'À revoir',ask:'À resoumettre',take:'Prises audio',image:'Images examinées',new:'Créations',pub:'Diffusions',undo:'Annulations',clear:'Remises à zéro',time:'Minutes actives',made:'Produits',checked:'Relus',released:'Diffusés'}
const day=t=>{let d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')},now=()=>Date.now(),dateOf=s=>new Date(s+'T12:00:00'),shift=(s,n)=>{let d=dateOf(s);d.setDate(d.getDate()+n);return day(d)},today=()=>day(now()),fr=s=>dateOf(s).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}),stamp=t=>new Date(t).toLocaleString('fr-FR'),sum=a=>a.reduce((n,x)=>n+x,0),range=n=>Array.from({length:n},(_,i)=>i)
let real=db,demo=false,sandbox,items={},focusId='',undoList=[],tabR=0,mode='week',period='6',fromR='',toR='',series=['first','ok','take'],selectedDay='',reviewSet=[],filterD='',sortD='alpha',work={type:'c',state:'',gender:'',age:0,scene:'',sort:'natural',q:''},workOpen=false,task='',lastPulse=now(),lastAction=now(),session=now(),activeSeconds=0
function initBook(b){b.states??={};b.logs??=[];b.ed??={};b.pics??={};b.fav??=[];b.minutes??={}}
initBook(real)
const state=id=>db.states[id]?.s||0,txt=id=>items[id]?.title||id,style=s=>'--dot:'+sw[s]+';--deep:'+ink[s]+';--pale:'+sw[s]+'21',chip=s=>'<span class="rv" style="'+style(s)+'"><i></i>'+labels[s]+'</span>',badge=id=>'<button type="button" class="rv" data-r="'+id+'" style="'+style(state(id))+'" onclick="event.stopPropagation();editReview(this.dataset.r)"><i></i>'+labels[state(id)]+'</button>',mark=id=>'<span data-mark="'+id+'">'+chip(state(id))+'</span>'
function indexBook(){
 items={u0:{title:'13.06 · La fuite d’eau'}}
 S.forEach((s,j)=>items['s'+j]={title:s[1],j})
 all().forEach((c,i)=>{const a={i,j:Math.floor(i/6),gender:f(c)}
 items['c'+i]={...a,title:c.a};items['d'+i]={...a,title:c.a+' · '+c.d}
 c.x.forEach((x,n)=>items[x[3]]={...a,title:c.a+' · '+x[2],n})})
 data.pics.forEach((p,i)=>items['p'+i]={title:p[0]});data.rec.forEach((r,i)=>items['a'+i]={title:r[0]})
}
function log(id,a,extra={},t=now()){db.logs.push({id,a,t,...extra})}
function decide(id,s,note='',manual=true,t=now()){
 let old=db.states[id]||{},before={...old}
 if(manual)undoList.push([id,before])
 let a=['clear','view','hold','ok','edit','ask'][s]
 if(!old.read&&s&&!db.logs.some(e=>e.id===id&&e.a==='first')){log(id,'first',{},t);if(id[0]==='p')log(id,'image',{},t)}
 db.states[id]={...old,s,note,t,read:old.read||!!s,ok:s===3?t:old.ok,snapshot:s===3?content(id):old.snapshot}
 log(id,a,{s,note},t)
}
function content(id){let o=items[id];if(!o)return '';if(id[0]==='d')return word(o.i).d;if(id[0]==='x')return word(o.i).x[o.n][2];if(id[0]==='c'){let c=word(o.i);return [c.d,...c.x.map(x=>x[2])].join('\n')}return o.title}
function seen(id){if(restoring||!items[id])return; if(!demo){sync12({op:'voir',id});return}
 db.last=id
 if(!db.states[id]?.read&&!db.states[id]?.t)decide(id,1,'',false);else log(id,'view')
 save();paint()}
function changed(id,before,after){if(before===after)return
 undoList=undoList.filter(u=>u[0]!==id)
 let st=db.states[id];if(st?.s===3)st.s=4
 if(st)st.t=now()
 log(id,'edit',{before,after,s:state(id)})}
function saveChanges(){
 let before=word(idx),b=content('c'+idx)
 db.ed[idx]=structuredClone(draft);indexBook()
 changed('d'+idx,before.d,draft.d)
 for(let x of draft.x){let old=before.x.find(z=>z[3]===x[3]);if(old)changed(x[3],old[2],x[2]);else log(x[3],'new',{after:x[2]})}
 for(let x of before.x)if(!draft.x.some(z=>z[3]===x[3]))changed(x[3],x[2],'')
 if(b!==content('c'+idx)){if(state('c'+idx)===3)db.states['c'+idx].s=4;log('c'+idx,'revision',{before:b,after:content('c'+idx),s:state('c'+idx)});undoList=undoList.filter(u=>u[0]!=='c'+idx)}
}
function populate(){
 let seed=807,rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)],ids=Object.keys(items).sort((a,b)=>a.localeCompare(b,'fr',{numeric:true})),start=day(new Date(new Date().getFullYear(),new Date().getMonth()-5,1))
 for(let j=ids.length-1;j>0;j--){let i=Math.floor(rand()*(j+1));[ids[j],ids[i]]=[ids[i],ids[j]]}
 for(let d=start;d<=today();d=shift(d,1)){
 let t=Math.min(+dateOf(d)-10800000,now()-4000000)
 for(let k=0;k<6;k++)if(ids.length)log(ids.shift(),'new',{},t)
 if(rand()<.21&&d<shift(today(),-2))continue
 let batch=4+Math.floor(rand()*21),pool=db.logs.filter(e=>e.a==='new').map(e=>e.id)
 db.minutes[d]=Math.round(batch*2+rand()*22)
 for(let k=0;k<batch;k++){t+=90000;let id=pick(pool),r=rand()
 let s=r<.58?3:r<.73?2:r<.82?5:1
 decide(id,s,s===5?'Peux-tu proposer une variante plus naturelle dans cette situation ?':'',false,t)
 if(rand()<.17)log(id,'edit',{demo:true},t)
 if(s===3&&id[0]==='c'&&rand()<.55&&!db.logs.some(e=>e.id===id&&e.a==='pub'))log(id,'pub',{},t)
 }
 for(let k=0,m=1+Math.floor(rand()*12);k<m;k++)log('a'+Math.floor(rand()*data.rec.length),'take',{seconds:8+Math.floor(rand()*28)},t+k*1000)
 }
 for(let i of [0,1,2,3,4,5,8,19,32])decide('c'+i,3,'',false)
 for(let i of [8,19,32]){let id='c'+i;db.states[id].snapshot=word(i).x[0][2];db.states[id].s=4;log(id,'revision',{s:4,before:db.states[id].snapshot,after:content(id)})}
 decide('c36',5,'GPTouille, peux-tu me proposer une version plus familière avec ce foutu siphon ?',false)
 decide('c9',2,'Vérifier le contexte.',false);db.last='c36'
}
function switchDemo(){
 if(pending12)return toast('Attends la confirmation de MySQL.')
 if(dirty12()&&!confirm('Abandonner la fiche non enregistrée ?'))return
 if(recorder?.state==='recording'||pending)return toast('Termine la prise en cours.')
 stopAudio();demo=!demo;let fresh=demo&&!sandbox
 db=demo?(sandbox??={}):real;initBook(db);indexBook();if(fresh)populate()
 undoList=[];trail.length=0;$('#prev').disabled=true;overlay=null;dlg.close();rv.close();workOpen=false;focusId='';only=false;idx=6;recordIndex=0;activeSeconds=0;lastPulse=now();session=now()
 page=5;tabR=demo?1:0;period='6';mode='week';selectedDay='';filterD='';render();scrollTo(0,0)
}
const idsOf=t=>Object.keys(items).filter(id=>!t||id[0]===t),cards=j=>idsOf('c').filter(id=>j==null||items[id].j===j),counts=ids=>labels.map((_,s)=>ids.filter(id=>state(id)===s).length)
function gauge(ids){let a=counts(ids);return '<div class="meter" title="'+a.map((n,s)=>n+' · '+labels[s]).join(' / ')+'">'+a.map((n,s)=>'<i style="width:'+100*n/(ids.length||1)+'%;background:'+sw[s]+'"></i>').join('')+'</div><small>'+a[3]+'/'+ids.length+' validées · '+(ids.length-a[0])+' vues</small>'}
function controls(){return '<div class="rbar"><div class="grow"><b>Ma relecture</b>'+gauge(cards())+'</div>'+btn('Relecture','openWork()')+btn('GPTouille · '+idsOf().filter(id=>state(id)===5).length,'requests()')+btn('Mes courbes','activity()','primary')+'</div>'}
function activity(){tabR=1;if(page!==5)go(5);else obs()}
function banner(){
 document.querySelectorAll('.demoFlag').forEach(x=>x.remove())
 main.insertAdjacentHTML('beforebegin','<div class="demoFlag">'+(demo?'✦ Démo · six mois fictifs · aucun envoi':'<span role="status" id="sync12">'+esc(status12)+'</span>')+'<button onclick="switchDemo()">'+(demo?'Quitter la démo':'Voir la démo')+'</button><button onclick="settings()">Connexion</button><button onclick="quitTQG()">Déconnexion</button></div>')
}
function paint(){
 document.querySelectorAll('[data-mark]').forEach(el=>el.innerHTML=chip(state(el.dataset.mark)))
 document.querySelectorAll('[data-r]').forEach(el=>el.outerHTML=badge(el.dataset.r))
 document.querySelectorAll('[data-gauge]').forEach(el=>el.innerHTML=gauge(cards(+el.dataset.gauge)))
 document.querySelectorAll('.rbar').forEach(el=>el.outerHTML=controls())
}
const rv=document.createElement('dialog');rv.className='reviewbox';document.body.append(rv)
function pop(title,html){rv.innerHTML='<div class="between modalhead"><h2 id="revHead">'+esc(title)+'</h2><button class="tool" aria-label="Fermer la relecture" onclick="rv.close()">✕</button></div><div class="body stack">'+html+'</div>';if(!rv.open)rv.showModal();rv.scrollTop=0}
function historyRows(rows){return rows.slice().reverse().map(e=>'<div class="rItem"><div class="grow"><small>'+stamp(e.t)+' · '+(actions[e.a]||'Révision')+'</small>'+esc(e.note||'')+(e.before!=null?'<details><summary>Voir les différences</summary><p>Avant · '+esc(e.before)+'</p><p>Après · '+esc(e.after)+'</p></details>':'')+'</div></div>').join('')||'<small>Aucun événement</small>'}
function editReview(id){
 if(!state(id)&&!db.states[id]?.t)seen(id);task=id;let st=db.states[id]||{},s=state(id)
 pop(kinds[id[0]]+' · Relecture', (workOpen?btn('← Ma sélection','openWork()'):'')+'<p class="lead">'+esc(txt(id))+'</p><div>'+chip(s)+' '+(st.ok?'Validé le '+stamp(st.ok):'')+'</div>'+(s===4?'<details open><summary>Modifié depuis la validation</summary><p style="white-space:pre-line">Avant · '+esc(st.snapshot)+'</p><p style="white-space:pre-line">Maintenant · '+esc(content(id))+'</p></details>':'')+'<label>Note pour moi ou pour GPTouille<textarea id="noteR" placeholder="Qu’est-ce qui te chiffonne ?">'+esc(st.note||'')+'</textarea></label><div class="rflex">'+labels.map((l,i)=>i===4?'':'<button class="rv" style="'+style(i)+';padding:11px" onclick="applyR('+i+')"><i></i>'+l+'</button>').join('')+'</div><small>'+(demo?'Simulation privée':'Clique sur un état pour enregistrer ta note. Aucun envoi à GPTouille.')+'</small><div class="rflex">'+btn('Valider et continuer','applyR(3,true)','primary')+btn('Annuler ma dernière décision','undoR()')+'</div><details><summary>Journal de cet élément</summary>'+historyRows(db.logs.filter(e=>e.id===id))+'</details>')
}
async function applyR(s,next=false){
 let id=task,previousCount=counts(cards())[3];if(!await decision12(id,s,$('#noteR')?.value||''))return
 if(next){stepR(1,id);return}
 if(workOpen)openWork();else rv.close()
 let n=counts(cards())[3]
 if(n>previousCount&&(n===72||cards(items[id]?.j).every(k=>state(k)===3)))celebrate(n===72?'Les 72 cartes sont validées !':'Scène entièrement validée !')
}
async function undoR(){
 if(!demo&&undoList.length){
  const id=undoList.at(-1)[0]
  if(await sync12({op:'annuler',id},true)){undoList.pop();if(rv.open){if(workOpen)openWork();else editReview(id)}else refresh()}
  return
 }
 let u=undoList.pop();if(!u)return rv.open?rv.querySelector('.body').insertAdjacentHTML('afterbegin','<small>Aucune décision à annuler</small>'):toast('Aucune décision à annuler')
 db.states[u[0]]={...u[1],read:true};log(u[0],'undo',{s:state(u[0])});save();paint();if(rv.open){if(workOpen)openWork();else editReview(u[0])}else refresh()
}
function celebrate(t){let x=document.createElement('div');x.className='rflash';x.innerHTML='<div class="duo"></div>✦ '+t;(rv.open?rv:dlg.open?dlg:document.body).append(x);setTimeout(()=>x.remove(),2500)}
function refresh(){paint();if(page===5)obs();if(page===1)lex();if(page===0)atlas();if(page===6)diff()}
rv.onclose=()=>{workOpen=false;task='';refresh()}
function opts(arr,val){return arr.map(([k,t])=>'<option value="'+k+'" '+(String(val)===String(k)?'selected':'')+'>'+esc(t)+'</option>').join('')}
const statesList=[['','Tous les états'],['todo','En attente'],...labels.map((s,i)=>[i,s])],sortList=[['natural','Ordre du corpus'],['alpha','A → Z'],['old','En attente depuis le plus longtemps'],['recent','Dernière décision'],['view','Dernière consultation'],['ok','Dernière validation'],['edit','Dernière modification'],['new','Création récente'],['progress','Progression']]
function includeR(id,s){return s===''|| (s==='todo'?state(id)!==3:state(id)===+s)}
function sorted(list,by){if(by==='natural')return list
 let times={}
 for(let e of db.logs)if(by==='view'?['first','view'].includes(e.a):by==='edit'?['edit','revision'].includes(e.a):e.a===by)times[e.id]=e.t
 let value=id=>by==='progress'?state(id)===3?10:state(id):['old','recent'].includes(by)?db.states[id]?.t||0:times[id]||0
 return list.sort((a,b)=>by==='alpha'?txt(a).localeCompare(txt(b),'fr'):(value(b)-value(a))*(by==='old'?-1:1))}
function filtered(){return sorted(idsOf(work.type).filter(id=>{let o=items[id];return includeR(id,work.state)&&(!work.gender||o.gender===work.gender)&&(work.scene===''||o.j===+work.scene)&&(!+work.age||(db.states[id]?.t||now())<=now()-86400000*work.age)&&match(txt(id)+' '+(db.states[id]?.note||''),work.q)}),work.sort)}
function pickR(k,values){return '<select aria-label="'+k+'" onchange="work.'+k+'=this.value;workRows()">'+opts(values,work[k])+'</select>'}
function openWork(){
 workOpen=true;task=''
 pop('Ma sélection','<div class="rflex">'+pickR('type',[['','Tous les contenus'],...Object.entries(kinds)])+pickR('state',statesList)+pickR('gender',[['','Tous les genres'],['fem','Féminin'],['mas','Masculin']])+pickR('scene',[['','Toutes les scènes'],...S.map((s,i)=>[i,s[1]])])+pickR('age',[[0,'Sans délai'],[7,'Depuis 7 jours'],[15,'Depuis 15 jours'],[30,'Depuis 30 jours']])+pickR('sort',sortList)+'<input class="field grow" placeholder="Mot, phrase ou note" value="'+esc(work.q)+'" oninput="work.q=this.value;workRows()"></div><div id="workRows"></div>');workRows()
}
function requests(){work={type:'',state:'5',gender:'',scene:'',age:0,sort:'old',q:''};openWork()}
function workRows(){reviewSet=filtered();$('#workRows').innerHTML='<div class="rflex"><b class="grow">'+reviewSet.length+' résultat(s)</b>'+(reviewSet.length?btn('Surprends-moi !','randomR()')+btn('Commencer','editReview(reviewSet[0])','primary'):'')+(work.state==='5'&&reviewSet.length?btn('Télécharger pour GPTouille','sendList()'):'')+'</div>'+reviewSet.map(rowR).join('')}
function rowR(id){return '<div class="rItem"><button data-id="'+id+'" onclick="visit(this.dataset.id)"><small>'+kinds[id[0]]+(items[id].j!=null?' · '+esc(S[items[id].j][1]):'')+'</small>'+esc(txt(id))+'<small>'+esc(db.states[id]?.note||'')+'</small></button>'+badge(id)+'</div>'}
function sendList(){let a=document.createElement('a');a.download='TQG-'+(demo?'DEMO-':'')+'GPTouille.txt';a.href=URL.createObjectURL(new Blob(['TQuel Genre · 13.06 · '+(demo?'DÉMONSTRATION':'Relecture')+'\nMerci de proposer des corrections pour ces éléments.\n\n'+reviewSet.map(id=>[id,kinds[id[0]],items[id].j!=null?S[items[id].j][1]:'',content(id),db.states[id]?.note||''].join('\n')).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function randomR(){let ids=(workOpen?reviewSet:cards().filter(id=>state(id)!==3));if(!ids.length)return toast('Tout est validé !');visit(ids[Math.floor(Math.random()*ids.length)])}
function visit(id){
 if(!items[id])return
 if(rv.open)rv.close()
 let i=+id.slice(1),o=items[id];switch(id[0]){
 case 'c':fiche(i,o.j);break
 case 's':scene(i);break
 case 'a':if(page!==3)go(3);chooseRec(i);break
 case 'p':picture(i);break
 case 'u':seen('u0');go(0);break
 default:fiche(o.i,o.j);let el=body.querySelector('[data-r="'+id+'"]');if(el){let de=el.closest('details');if(de)de.open=true;el.scrollIntoView({block:'center'});el.focus();seen(id)}
 }}
function stepR(n,id=task||focusId){let ids=workOpen?reviewSet:idsOf(id[0]),j=ids.indexOf(id)+n;if(!ids[j]){if(workOpen)openWork();else rv.close();return toast('Fin de la sélection')}if(rv.open)editReview(ids[j]);else if(!dlg.open&&page===2){if(dirty12()&&!confirm('Abandonner la fiche non enregistrée ?'))return;remember();idx=items[ids[j]].i;atelier();scrollTo(0,0)}else visit(ids[j])}
const paletteR=['#7350eb','#00a987','#f24f95','#f48b22','#237bed','#a54aba','#258a9b','#ac5872','#75839e','#3b479c','#a38927','#885951']
function scores(a){return '<div class="scores">'+a.map(([n,s])=>'<div><strong class="score">'+n+'</strong><small>'+s+'</small></div>').join('')+'</div>'}
function bucket(d){let dt=dateOf(d);return mode==='week'?shift(d,-((dt.getDay()+6)%7)):mode==='month'?d.slice(0,7):mode==='year'?d.slice(0,4):d}
function bounds(){
 let end=today(),start=period==='all'?day(db.logs[0]?.t||now()):period==='6'?day(new Date(new Date().getFullYear(),new Date().getMonth()-5,1)):shift(end,1-Number(period||1))
 if(period==='custom'){start=fromR||shift(end,-29);end=toR||end}
 return [start,end]
}
function graph(){
 let [start,end]=bounds(),groups=new Map()
 let fields='<div class="rflex"><select aria-label="Période" onchange="period=this.value;graph()">'+opts([[1,'Aujourd’hui'],[7,'7 jours'],[30,'30 jours'],[6,'6 mois'],[365,'12 mois'],['all','Depuis toujours'],['custom','Personnalisé']],period)+'</select><select aria-label="Regrouper par" onchange="mode=this.value;graph()">'+opts([['day','Jour'],['week','Semaine'],['month','Mois'],['year','Année']],mode)+'</select>'+(period==='custom'?'<input type="date" value="'+start+'" onchange="fromR=this.value;graph()"><input type="date" value="'+end+'" onchange="toR=this.value;graph()">':'')+'</div>'
 if(end<start||dateOf(end)-dateOf(start)>86400000*10000){$('#chart').innerHTML=fields+'<p>Choisis un intervalle croissant de moins de 10 000 jours.</p>';return}
 let hist=db.logs.filter(e=>day(e.t)>=start&&day(e.t)<=end)
 for(let d=start;d<=end;d=shift(d,1)){let key=bucket(d);if(!groups.has(key))groups.set(key,{start:d,end:d,time:0});let g=groups.get(key);g.end=d;g.time+=db.minutes[d]||0}
 for(let e of hist){let g=groups.get(bucket(day(e.t)));g[e.a]=(g[e.a]||0)+1}
 let rows=[...groups.values()]
 let sets={made:new Set(demo?[]:idsOf()),checked:new Set(),released:new Set()},events=db.logs.slice().sort((a,b)=>a.t-b.t),ptr=0
 for(let r of rows){while(ptr<events.length&&day(events[ptr].t)<=r.end){let e=events[ptr++];if(e.a==='new')sets.made.add(e.id);if(e.a==='ok')sets.checked.add(e.id);if(e.a==='pub')sets.released.add(e.id)}
 for(let k in sets)r[k]=sets[k].size}
 let max=Math.max(1,...rows.map(r=>Math.max(0,...series.map(a=>r[a]||0)))),top=Math.ceil(max/4)*4,w=860,x=i=>rows.length===1?440:46+i*786/(rows.length-1),y=n=>220-(n||0)*193/top
 let out='<svg class="rChart" viewBox="0 0 860 258" role="img" aria-label="Activité du '+fr(start)+' au '+fr(end)+'">'+range(5).map(i=>'<path stroke="#e9e5fa" d="M42 '+y(i*top/4)+'H842"/><text x="34" y="'+(y(i*top/4)+5)+'" text-anchor="end" fill="#655c89" font-size="13">'+i*top/4+'</text>').join('')
 const color=a=>({made:'#3068dc',checked:'#009371',released:'#d82b86'})[a]||paletteR[Object.keys(actions).indexOf(a)%paletteR.length]
 for(let a of series){let pts=rows.map((r,i)=>x(i)+','+y(r[a])).join(' ');out+='<polyline fill="none" stroke="'+color(a)+'" stroke-width="3.5" stroke-linejoin="round" points="'+pts+'"/>'+rows.map((r,i)=>'<circle cx="'+x(i)+'" cy="'+y(r[a])+'" r="'+(rows.length<55?4:1.6)+'" fill="'+color(a)+'"/>').join('')}
 out+=rows.map((r,i)=>{let label=fr(r.start).replace(/ 20\d\d$/,'');return (i%Math.ceil(rows.length/8)?'':'<text x="'+x(i)+'" y="246" text-anchor="middle" fill="#62577e" font-size="13">'+label+'</text>')+'<rect x="'+(x(i)-393/Math.max(1,rows.length-1))+'" width="'+786/Math.max(1,rows.length-1)+'" height="226" fill="transparent" style="cursor:pointer" onclick="detailsR(\''+r.start+'\',\''+r.end+'\')"><title>'+fr(r.start)+' – '+fr(r.end)+' · '+series.map(a=>actions[a]+' '+(r[a]||0)).join(' · ')+'</title></rect>'}).join('')+'</svg>'
 $('#chart').innerHTML=fields+scores([[new Set(hist.map(e=>e.id)).size,'Éléments distincts'],[hist.filter(e=>e.a==='ok').length,'Validations'],[hist.filter(e=>e.a==='take').length,'Prises audio'],[sum(rows.map(r=>r.time)),'Minutes actives']])+'<div class="rflex">'+btn('Activité','series=[&quot;first&quot;,&quot;ok&quot;,&quot;take&quot;];graph()')+btn('Production · relecture · diffusion','series=[&quot;made&quot;,&quot;checked&quot;,&quot;released&quot;];graph()')+'</div><div class="rflex group">'+Object.keys(actions).filter(a=>!['undo','clear','made','checked','released'].includes(a)).map(a=>'<button class="rv" style="--deep:'+ (series.includes(a)?'#362b55':'#706684')+';--pale:'+(series.includes(a)?color(a)+'21':'#f6f5fb')+';--dot:'+color(a)+'" aria-pressed="'+series.includes(a)+'" onclick="toggleR(\''+a+'\')"><i></i>'+(series.includes(a)?'✓ ':'')+actions[a]+'</button>').join('')+'</div><div class="plot">'+out+'</div><small>'+fr(start)+' – '+fr(end)+' · Clique sur la courbe pour examiner une période. Les trois courbes de production comptent les contenus distincts créés, validés ou diffusés au moins une fois en cumul. Les autres séries comptent les actions sur chaque période.</small><details class="rpad"><summary>Chiffres par période</summary>'+rows.slice().reverse().map(r=>'<button class="rItem full" onclick="detailsR(\''+r.start+'\',\''+r.end+'\')">'+fr(r.start)+' · '+series.map(a=>actions[a]+' '+(r[a]||0)).join(' · ')+'</button>').join('')+'</details>'
}
function toggleR(a){series=series.includes(a)?series.filter(k=>k!==a):series.concat(a);graph()}
function detailsR(start,end=start){
 let events=db.logs.filter(e=>day(e.t)>=start&&day(e.t)<=end),tot=Object.entries(actions).filter(([a])=>events.some(e=>e.a===a)).map(([a,l])=>[events.filter(e=>e.a===a).length,l])
 pop(fr(start)+(start===end?'':' – '+fr(end)),scores([...tot,[sum(Object.keys(db.minutes).filter(d=>d>=start&&d<=end).map(d=>db.minutes[d])),'Minutes actives']])+'<h3>Éléments concernés</h3><div>'+([...new Set(events.map(e=>e.id))].map(id=>items[id]?rowR(id):'<small>Élément retiré · '+esc(id)+'</small>').join('')||empty)+'</div>')
}
let calendarOffset=0
function calendar(){
 let end=shift(today(),calendarOffset*182),start=shift(end,-181),countsD={}
 for(let e of db.logs){let d=day(e.t);countsD[d]=(countsD[d]||0)+1}
 let out='',ds=range(182).map(i=>shift(start,i)),peak=Math.max(1,...ds.map(d=>countsD[d]||0))
 ds.forEach((d,i)=>{let n=countsD[d]||0;out+='<button style="'+(!i?'grid-row:'+((dateOf(d).getDay()+6)%7+1)+';':'')+'background:'+(n?'rgba(115,72,235,'+(.22+.78*n/peak)+')':'#eef0fa')+'" title="'+fr(d)+' · '+n+' événements" aria-label="'+fr(d)+' · '+n+' événements" onclick="detailsR(\''+d+'\')"></button>'})
 return '<div class="panel stack"><div class="between wrap">'+btn('← Avant','calendarOffset--;obs()')+'<b>'+fr(start)+' – '+fr(end)+'</b>'+(calendarOffset?btn('Après →','calendarOffset++;obs()'):'')+'</div><div class="days">'+out+'</div><small>Du lundi au dimanche, de haut en bas. Plus le violet est intense, plus il y a d’événements. Clique sur un jour pour en voir le détail.</small>'+[0,1,2].map(n=>{let d=shift(end,-n);return btn(fr(d)+' · '+(countsD[d]||0)+' événements · '+db.logs.filter(e=>e.a==='take'&&day(e.t)===d).length+' prises','detailsR(\''+d+'\')')}).join('')+'</div>'
}
function victories(){
 let ds=[...new Set(db.logs.filter(e=>e.a!=='new').map(e=>day(e.t)))].sort(),streak=0,best=0,prev
 for(let d of ds){streak=prev&&shift(prev,1)===d?streak+1:1;best=Math.max(best,streak);prev=d}
 let n=counts(cards())[3],ex=counts(idsOf('x'))[3],secs=sum(db.logs.map(e=>e.seconds||0)),sc=S.filter((_,i)=>cards(i).every(id=>state(id)===3))
 return '<div class="panel"><h2>Mes petites victoires ✦</h2>'+scores([[ds.length,'Jours actifs'],[best,'Jours consécutifs · record'],[sc.length+'/12','Scènes aux six cartes validées'],[Math.round(secs/60)+' min','Prises cumulées'],[new Set(db.logs.filter(e=>e.a==='take'&&data.rec[+e.id.slice(1)]?.[3]==='mot').map(e=>e.id)).size,'Mots enregistrés']])+[[n,72,'Cartes du plombier'],[ex,1000,'Mille exemples validés'],[secs,3600,'Une heure de voix']].map(([a,b,l])=>'<div class="rpad">'+(a>=b?'🏆 ':'✦ ')+l+' · '+a+' / '+b+'<div class="meter"><i style="background:#13be98;width:'+Math.min(100,a/b*100)+'%"></i></div></div>').join('')+'<p>'+sc.map(s=>s[1]).join(' · ')+'</p></div>'
}
function report(){
 let ids=cards(),n=counts(ids)
 return '<div class="panel"><h2>La fuite d’eau · 13.06</h2>'+scores([[72-n[0],'Cartes vues'],[n[0],'À découvrir'],[n[3],'Validées'],[Math.round(n[3]/72*100)+' %','Validation']])+gauge(ids)+'<div class="rflex group">'+n.map((v,s)=>'<button class="rv" style="'+style(s)+'" onclick="byType(\'c\', '+s+')"><i></i>'+v+' '+labels[s]+'</button>').join('')+'</div><h3 class="group">Par contenu</h3>'+Object.entries(kinds).map(([k,l])=>{let a=counts(idsOf(k));return '<button class="rItem full" onclick="byType(\''+k+'\')"><b class="grow">'+l+'</b><small>'+a[3]+' validé(s) · '+a[0]+' à découvrir sur '+sum(a)+'</small></button>'}).join('')+'<h3 class="group">Les 12 scènes</h3><div class="two group">'+S.map((s,i)=>'<button class="rpad" onclick="scene('+i+')">'+esc(s[1])+gauge(cards(i))+'</button>').join('')+'</div></div>'
}
function byType(type,state=''){work={...work,type,state,scene:'',gender:'',q:'',age:0};openWork()}
function obs(){
 baseObs();let old=main.innerHTML.slice(main.innerHTML.indexOf('<div class="grid">'))
 main.innerHTML=head('Observatoire',demo?'Simulation · aucune statistique personnelle':'Ton journal de bord · MySQL')+controls()+'<div class="rTabs">'+['Mon corpus','Mon activité','Calendrier','Mes victoires'].map((l,i)=>'<button class="'+(tabR===i?'active':'')+'" onclick="tabR='+i+';obs()">'+l+'</button>').join('')+'</div>'+(tabR===0?report()+'<div class="group">'+old+'</div>':tabR===1?'<div class="panel stack" id="chart"></div>':tabR===2?calendar():victories())
 if(tabR===1)graph()
}
function removePic(i){if(demo)changed('p'+i,'Image','Retirée');delete db.pics[i]}
function resumeR(){visit(items[db.last]?db.last:'c6')}
function reviewNav(id){return '<div class="rflex">'+badge(id)+btn('←','stepR(-1,&quot;'+id+'&quot;)')+btn('→','stepR(1,&quot;'+id+'&quot;)')+btn('Valider et continuer','quickR(&quot;'+id+'&quot;,3,true)')+'</div>'}
async function quickR(id,s,next){if(s===5){editReview(id);$('#noteR').focus();return}if(!await decision12(id,s,db.states[id]?.note||''))return;if(next)stepR(1,id)}
document.addEventListener('keydown',e=>{
 if(busy12||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.altKey||e.metaKey||e.repeat)return
 let id=rv.open?task:overlay?.[0]===fiche?'c'+overlay[1]:!dlg.open&&page===2?'c'+idx:''
 if(e.ctrlKey&&e.key==='z'){e.preventDefault();undoR();return}
 if(!id)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stepR(e.key==='ArrowRight'?1:-1,id);return}
 let next=e.ctrlKey&&e.key==='Enter',s=next?3:({'1':0,'2':1,'3':2,'4':3,'5':5})[e.key]
 if(s==null)return;e.preventDefault();if(rv.open&&s!==5)applyR(s,next);else quickR(id,s,next)
})
for(let a of ['pointerdown','keydown','scroll','input'])document.addEventListener(a,()=>{if(!guide.open)lastAction=now()},true)
setInterval(()=>{let t=now();if(!guide.open&&!document.hidden&&t-lastAction<60000&&t-lastPulse<16000)activeSeconds+=(t-lastPulse)/1000;lastPulse=t;if(activeSeconds>=60){if(demo)db.minutes[today()]=(db.minutes[today()]||0)+1;else if(!pending12)sync12({op:'minute'});activeSeconds-=60;save()}},5000)
indexBook()

$('#lens').innerHTML=ic('search');document.addEventListener('keydown',e=>{if(e.key==='/'&&!rv.open&&!dlg.open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();searchAll()}});window.addEventListener('pagehide',stopAudio);render()

