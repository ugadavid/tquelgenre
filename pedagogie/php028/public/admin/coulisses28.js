
const data=window.payload.data;
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),body=$('#body'), C=data.cards,S=data.sc,N=['Atlas','Dictionnaire','Atelier','Studio','Galerie','Observatoire','Diffusion'],colors=['#7751f0','#238aed','#e74e90','#fc8054','#19ad91','#8860dc','#347cdb'];
const paths={map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17M15 5v17',book:'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',edit:'M15 5l4 4M3 21l5-1L21 7q2-2-4-5L4 15z M13 21h8',mic:'M9 5a3 3 0 016 0v7a3 3 0 01-6 0zM5 10v2a7 7 0 0014 0v-2M12 19v3M9 22h6',img:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM3 17l6-6 5 5 3-3 4 4M16 7a1.5 1.5 0 100 3 1.5 1.5 0 100-3',obs:'M2 9l15-6 3 7-16 5zM9 14l-4 8M12 13l5 9M12 5l2 7M20 5l2-1M21 7l1-.3',send:'M2 10l20-8-7 20-4-9zM11 13L22 2',search:'M10 3a7 7 0 100 14 7 7 0 100-14M15 15l6 6',heart:'M12 21L3 12C-2 5 7-1 12 6c5-7 14-1 9 6z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',spark:'M10 4l2.5 7L20 14l-7.5 2L10 23l-2-7-7-2 7-3zM19 1v6M16 4h6',home:'M3 10l9-8 9 8v11h-7v-7h-4v7H3z',play:'M6 3l14 9-14 9z',save:'M4 3h13l4 4v14H3V3zM7 3v6h9V3M7 21v-8h10v8',cloud:'M6 19a5 5 0 010-10 7 7 0 0114 1 4.5 4.5 0 01-1 9H6M9 13l2 2 4-4'};
const icons=['map','book','edit','mic','img','obs','send'],ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('’',"'"),match=(s,q)=>norm(s).includes(norm(q)),sprite=n=>'<span aria-hidden="true" class="sprite" style="--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*100/3+'%"></span>',btn=(s,fn,cl='')=>'<button class="btn '+cl+'" onclick="'+fn+'">'+s+'</button>',goBtn=(i,t=N[i])=>btn(ic(icons[i])+t,'go('+i+')'),f=c=>c.genre==='M'?'mas':'fem',tag=c=>'<span class="tag '+f(c)+'">'+esc(c.a)+'</span>',empty='<div class="empty">Aucun résultat pour cette recherche.</div>';
let db=structuredClone(window.payload.book),persist=false;
let page=0,idx=0,list=false,only=false,genre='',q='',unit=parseInt(data.site),recordIndex=0,recorder,stream,takeURL='',draftAudio=null,pending=false,sceneCtx=-1;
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
 if(pending12||dirty12()||draftAudio||recorder||pending){event.preventDefault();event.returnValue=true}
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
   if(response.mission!=='TQG-PED-020'||!response.book||!response.stamp)throw Error('Réponse incomplète')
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
function local(){$('#local').innerHTML=ic('cloud')+(demo?'Six mois fictifs':'MySQL · Édition')+'<small>TQG-PED-028</small>'}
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
 if(page===3&&!overlay&&!canLeave13())return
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
function go(p,i){if(page===3&&(p!==3||dlg.open||i!==undefined)&&!canLeave13())return;if(page===2&&(p!==2||i!==undefined)&&dirty12()&&!confirm('Quitter la fiche sans enregistrer ?'))return;if(!dlg.open&&p===page&&i===undefined)return;remember();if(dlg.open)dlg.close();overlay=null;if(page===3)stopAudio();page=p;if(i!==undefined)idx=i;q='';genre='';render();scrollTo(0,0);if(innerWidth<951)$('.nav.active').scrollIntoView({block:'nearest',inline:'center'})}
function render(){banner();$('nav').innerHTML=N.map((n,i)=>'<button class="nav '+(page===i?'active':'')+'" style="--c:'+colors[i]+'" onclick="go('+i+')">'+ic(icons[i])+n+'</button>').join('')+'<a class="nav" style="--c:#119478;text-decoration:none" href="jardin25.html" target="_blank" rel="noopener">🌱 Jardin ↗</a><a class="nav" style="--c:#d84585;text-decoration:none" href="collections28.html" target="_blank" rel="noopener">📚 Collections ↗</a>';$('#crumb').innerHTML=ic('home')+' Les coulisses <span style="opacity:.45">/</span> <b style="color:#6041ca">'+N[page]+'</b>';local();[atlas,dico,atelier,studio,galerie,obs,diff][page]()}
function head(n,s){return '<div class="row" style="margin:5px 0 25px"><span class="iconball" style="height:55px;width:55px;color:'+colors[page]+'">'+ic(icons[page])+'</span><div><h1 style="font-size:35px">'+n+'</h1><p class="quiet">'+s+'</p></div></div>'}
const palettes=['#d0f7ff,#96ddff','#e7dfff,#c8afff','#ffe1ec,#ffb5d4','#fff3ba,#ffd882','#e7e1ff,#cbd1ff','#ffdfcc,#ffbe9d','#c8faf0,#8ae6d2','#cef0ff,#a7d7ff','#fce0ff,#ecc5ff','#fff1c6,#ffd6a2','#f8e1ff,#d6c3ff','#d5fad7,#9be4c4'];
function atlas(){main.innerHTML='<section class="hero"><svg class="cloud" viewBox="0 0 1000 130" preserveAspectRatio="none"><path fill="#ffffff60" d="M0 94q40-56 95-8Q185 40 256 112Q350 70 415 105Q490 39 548 83Q588 9 660 72Q770 9 828 68Q926 88 946 35Q970 10 1000 14V130H0Z"/><path fill="#ffffffa0" d="M0 125Q55 98 99 118Q149 88 223 122Q372 85 436 126Q490 92 545 109Q610 45 703 102Q822 42 892 102Q920 65 959 80Q970 52 1000 56V135H0Z"/></svg><div class="duo"></div>'+[[44,12],[51,72],[92,8],[95,63],[77,9],[39,53]].map(([x,y],i)=>'<span class="spark '+(i===2||i===1?'star':'')+'" style="left:'+x+'%;top:'+y+'%">'+(i===2||i===1?'★':'✦')+'</span>').join('')+[[48,34,32],[44,85,13],[89,76,25],[95,29,16],[36,9,10]].map(([x,y,w])=>'<b class="bubble" style="left:'+x+'%;top:'+y+'%;width:'+w+'px;height:'+w+'px"></b>').join('')+'<div class="herotext"><button class="tag" onclick="openAtlas()">'+ic('map')+' Situation '+scope+'</button><h1>'+esc(title20)+'</h1><div class="row stats">'+S.length+' scènes<i></i>'+C.length+' mots<i></i>'+count()+' exemples</div>'+btn(ic('map')+'Explorer l’Atlas','openAtlas()','primary')+'</div></section>'+controls()+'<div class="rflex">'+badge('u0')+btn('Reprendre · '+esc(txt(db.last||'c0')).slice(0,39),'resumeR()')+btn('Surprends-moi !','randomR()')+'</div><div class="between section"><h2>Les scènes <span class="tag">'+(only?db.fav.length:S.length)+'</span></h2><div class="row"><button class="mini row '+(only?'liked':'')+'" onclick="only=!only;atlas()">'+ic('heart')+' Favoris</button><div class="switch">'+['grid','list'].map((n,i)=>'<button aria-label="'+(i?'Liste':'Grille')+'" class="'+(+list===i?'on':'')+'" onclick="list='+!!i+';atlas()">'+ic(n)+'</button>').join('')+'</div></div></div><div class="grid '+(list?'list':'')+'">'+S.map((s,i)=>{let liked=db.fav.includes(i),[l,d]=palettes[i%palettes.length].split(',');return only&&!liked?'':'<article class="tile" style="--light:'+l+';--dark:'+d+'"><button class="scene" onclick="scene('+i+')"><div class="art">'+icon20(i)+'<span class="num">Scène '+esc(s[0])+'</span></div><div class="caption"><h3>'+esc(s[1])+'</h3><div class="between"><small>'+members20(i).length+' mots</small><span class="dots">'+members20(i).map(c=>'<i class="'+(f(c)==='mas'?'m':'')+'"></i>').join('')+'</span></div><div data-gauge="'+i+'">'+gauge(cards(i))+'</div>'+mark('s'+i)+'</div></button><button class="fav '+(liked?'liked':'')+'" aria-label="Favori scène '+esc(s[0])+'" aria-pressed="'+liked+'" onclick="fav('+i+')">'+ic('heart')+'</button></article>'}).join('')+'</div>'+(only&&!db.fav.length?'<p class="empty">Clique sur un cœur pour retrouver ici tes scènes préférées.</p>':'')}
function fav(i){db.fav=db.fav.includes(i)?db.fav.filter(j=>j!==i):[...db.fav,i];save();atlas()}
function scene(i){enter(scene,i);seen('s'+i);let s=S[i];sceneCtx=i;box(s[1],badge('s'+i)+gauge(cards(i))+'<span class="code">SCÈNE '+esc(s[0])+' · '+members20(i).length+' MOTS</span><p class="lead">'+esc(s[2])+'</p><p class="cardTxt">'+esc(s[3])+'</p><div class="two">'+members20(i).map((c,j)=>'<button class="line" onclick="fiche('+(C.indexOf(c))+','+i+')">'+tag(c)+mark('c'+(C.indexOf(c)))+'<small>'+word(C.indexOf(c)).x.length+' ex.</small></button>').join('')+'</div><details><summary>Déroulé et notes de genre</summary><p>'+esc(s[4])+'</p><p>'+esc(s[5])+'</p></details><div class="between">'+btn('Précédente','scene('+((i+S.length-1)%S.length)+')')+btn('Scène suivante','scene('+((i+1)%S.length)+')','primary')+'</div>')}
function openAtlas(){enter(openAtlas);box('Explorer l’Atlas','<p>30 univers · 300 situations · '+data.catalog.length+' situations avec cartes</p><select id="univers" onchange="unit=+this.value;universe()">'+data.uni.map(([n,t])=>'<option value="'+n+'" '+(+n===unit?'selected':'')+'>'+n+' · '+esc(t)+'</option>').join('')+'</select><div id="situ" class="stack"></div>');universe()}
const scope=data.site, title20=data.sit.find(([id])=>id===scope)[1],catalog20=Object.fromEntries(data.catalog)
const group20=i=>S.findIndex(s=>s[0]===C[i].id.slice(0,2)),members20=i=>C.filter(c=>c.id.slice(0,2)===S[i][0])
const media20=(list,keys,prefix)=>Object.fromEntries(keys.map((k,i)=>[prefix+i,list[k]]))
function switch20(code){
 if(code===scope){if(dlg.open)closeBox();go(0);return}
 if(!catalog20[code]||demo)return
 if(problem12)return toast('Recharge avant de changer de situation.')
 if(pending12||busy17||writing16||pending||recorder)return toast('Attends la fin de l’enregistrement.')
 if(page===3&&!canLeave13()||dirty12()&&!confirm('Quitter la fiche sans enregistrer ?'))return
 location.assign(location.pathname+'?sit='+encodeURIComponent(code)+'&espace='+page)
}
function chooser20(){
 return '<div class="select20"><label>Situation active<select aria-label="Situation active" onchange="switch20(this.value);this.value=scope" '+(demo?'disabled':'')+'>'+data.sit.filter(([id])=>catalog20[id]).map(([id,t])=>'<option value="'+id+'" '+(id===scope?'selected':'')+'>'+id+' · '+esc(t)+' ('+catalog20[id]+')</option>').join('')+'</select></label>'+launch19()+'</div>'
}
function universe(){
 $('#situ').innerHTML=data.sit.filter(([id])=>parseInt(id)===unit).map(([id,t])=>catalog20[id]?btn(id+' · '+esc(t)+' · '+catalog20[id]+' mots','switch20(&quot;'+id+'&quot;)','primary'):'<div class="line"><small>'+id+'</small><div class="grow">'+esc(t)+'</div><small>À écrire</small></div>').join('')
}
function icon20(i){
 const p=data.pics.findIndex(r=>r[3]===members20(i)[0]?.id)
 const row=gallery16?.['p'+p],v=row?.versions.find(v=>v.hash===row.fichier)||row?.versions[0]
 if(!demo&&v)return '<img class="thumb20" alt="" src="'+url16(p,v.hash)+'">'
 return scope==='13.06'?sprite(i%16):'<span style="font-size:52px">'+(scope==='17.09'?['🚗','🛞','🔋','🛢️','🛞','🪞','🧰','🧾'][i]||'🚗':'📚')+'</span>'
}
const css20=document.createElement('style')
css20.textContent=`
.hero .herotext h1{max-width:16ch;line-height:1.04;font-size:clamp(28px,4vw,47px);overflow-wrap:anywhere}
.hero .stats{flex-wrap:wrap}
@media(min-width:721px){.hero .herotext{max-width:58%}}
@media(max-width:720px){.hero .herotext h1{max-width:12ch;font-size:26px}}
.select20{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin:15px 0}
.select20 label{flex:1;min-width:0;display:grid;gap:5px;font-size:13px;font-weight:800;color:#6743b2}
.select20 select{width:100%;min-width:0;border:1px solid #dcd5fa;background:white;color:#392977;border-radius:16px;padding:12px;font:inherit;font-size:16px}
.thumb20{height:94%;aspect-ratio:1;object-fit:contain;border-radius:24px}
.quiz20{display:grid;gap:14px;text-align:center;padding:4px 2px 8px}
.quiz20 .track20{height:8px;background:#eeeaff;border-radius:20px;overflow:hidden}
.track20 i{display:block;height:100%;background:linear-gradient(90deg,#7954f9,#06cdb5);border-radius:20px}
.quiz20 figure{margin:0;border-radius:25px;padding:14px;background:radial-gradient(circle,#fff 5%,#f2ebff 65%,#ffe8f3);display:grid;justify-items:center;gap:8px}
.quiz20 img{height:clamp(105px,26vh,225px);max-width:100%;object-fit:contain;border-radius:22%;box-shadow:0 6px 16px #7047b715}
.quiz20 h2{font-size:clamp(24px,4vw,34px);line-height:1.15;margin:0;overflow-wrap:anywhere}
.quiz20 summary{cursor:pointer;font-weight:800;color:#6743b2}
.quiz20 .pair20{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.quiz20 .pair20 button{width:100%;justify-content:center;min-height:54px;font-size:18px;color:white;background:linear-gradient(#359eef,#2274d1);box-shadow:0 4px #175db0;border:0}
.quiz20 .pair20 button+button{background:linear-gradient(#fa68a5,#de3880);box-shadow:0 4px #b52269}
.quiz20 .btn{display:inline-flex;justify-content:center}
.quiz20 .result20{padding:14px;border-radius:18px;background:#defaf0}
.quiz20 .result20 p{margin:6px 0 12px}
.quiz20 .result20.wrong{background:#fff1d9}
.quiz20 .between{gap:8px;flex-wrap:wrap}
@media(max-width:520px){.select20 label{flex-basis:100%}.quiz20 .pair20 button{font-size:15px;padding-inline:5px}}
`
document.head.append(css20)

function line(i){let c=word(i);return '<button class="line" onclick="fiche('+i+')"><div class="grow">'+tag(c)+mark('c'+i)+'<small style="margin-top:5px">'+c.id+' · '+c.x.length+' exemples</small></div>'+ic('book')+'</button>'}
function searchAll(){if(recorder||pending)return toast('Termine la prise en cours.');enter(searchAll);box('Chercher dans le corpus','<input class="field" placeholder="Mot, phrase, scène…" id="needle" autofocus oninput="results()"><div class="stack" id="results"></div>');results()}
function results(){let t=$('#needle').value;$('#results').innerHTML=S.map((s,i)=>t&&match(s[1],t)?btn(esc(s[1]),'scene('+i+')'):'').join('')+(all().map((c,i)=>[c,i]).filter(([c])=>match([c.w,c.id,c.d,...c.x.map(x=>x[2])],t)).sort(([c],[d])=>+match(d.w,t)-+match(c.w,t)).map(([,i])=>line(i)).join('')||empty)}
function fiche(i,j=-1){enter(fiche,i,j);seen('c'+i);let c=word(i);idx=i;box(c.a,reviewNav('c'+i)+'<div class="row wrap">'+(j>=0?btn('Scène '+S[j][0],'scene('+j+')'):'')+tag(c)+'<small>'+c.id+' · '+(f(c)==='mas'?'Masculin':'Féminin')+'</small><b>'+c.api.map(t=>'/'+esc(t)+'/').join(' · ')+'</b></div><div class="row wrap">'+btn(ic('edit')+'Modifier','go(2,'+i+')','primary')+btn(ic('mic')+'Studio','fromCard13('+i+')')+'</div><h3>'+c.x.length+' exemples d’usage</h3>'+c.x.map(([ctx,scope,t,id])=>'<div class="cardTxt">'+badge(id)+' <small>'+esc(scope)+' · '+esc(ctx)+'</small><p class="lead">'+esc(t)+'</p></div>').join('')+'<details><summary>Définition</summary>'+badge('d'+i)+'<p>'+esc(c.d)+'</p></details>'+btn('Voir la scène','scene('+group20(i)+')')+btn('Jouer cette carte','tryCard('+i+')','primary'))}
function dico(){main.innerHTML=controls()+head('Dictionnaire',''+C.length+' noms · '+C.filter(c=>c.genre==='F').length+' féminins et '+C.filter(c=>c.genre==='M').length+' masculins')+'<div class="row wrap"><input type="search" class="field grow" placeholder="Filtrer les mots" id="filter" oninput="lex()"><select id="genre" onchange="lex()"><option value="">Tous les genres</option><option value="fem">Féminin</option><option value="mas">Masculin</option></select></div><div class="rflex group"><select aria-label="État des cartes" onchange="filterD=this.value;lex()">'+opts(statesList,filterD)+'</select><select aria-label="Tri des cartes" onchange="sortD=this.value;lex()">'+opts(sortList,sortD)+'</select></div><div id="words" class="grid group"></div>';lex()}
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
// TQG-PED-015 · Une seule capture, un seul débit et un seul texte par brouillon.
let stock13=null,tempo13='naturel',filter13='',job13=0,listen13='',ticket13=0,ctx13=null,watch13
const css13=document.createElement('style')
css13.textContent=`
#booth,.split>.panel{min-width:0}#booth audio{width:100%;min-width:0}
#booth button{white-space:normal}#booth .cover{padding:14px;background:linear-gradient(125deg,#ffe4ef,#f2ecff)}
#booth .cover .sprite{height:80px}#booth h2{overflow-wrap:anywhere}
#booth #level13{height:9px;border-radius:20px;overflow:hidden;background:#fff;margin:12px auto 0}
#level13 i{display:block;width:0;height:100%;background:linear-gradient(90deg,#28bd9c,#9dd65e,#ffb648)}
#booth .clip13{border:1px solid #e8e1ff;padding:13px;border-radius:18px;background:#fbfaff}
#booth .clip13{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
#tools14:empty,#wizard14:empty,#reading14[hidden]{display:none}
#tools14 summary{color:#55409d;font-weight:800;padding:7px}
#tools14 input{accent-color:#734eea}
#wizard14 strong{font-size:21px;color:#473184;line-height:1.3}
#booth .erase14{color:#a12654;border-color:#ffc4d8;background:#fff2f7}
#booth .erase14:hover{background:#ffdeeb}
#booth .kept13{background:#e2faf1;border-color:#94e4c6}
#booth #info{margin:0;font-weight:700;overflow-wrap:anywhere}
#booth .clip13 small,#queue small{display:block}
#booth #take:empty,#booth #saved13:empty{display:none}
#progress13{border-radius:16px;background:#eeeaff;padding:13px}
#progress13 progress{display:block;width:100%;height:10px;accent-color:#7450ea;margin-top:8px}
#queue .line>div{min-width:0;overflow-wrap:anywhere}
#booth .micro{min-height:54px;font-size:17px}
@media(max-width:950px){.split:has(#booth){grid-template-columns:1fr}.split:has(#booth) #queue{max-height:24vh}}
`
document.head.append(css13)
function info13(message,error=false){
 const el=$('#info')
 if(el){el.textContent=message;el.style.color=error?'#a12654':'#564580'}
}
function canLeave13(){
 if(cal14){toast('Termine ou annule la calibration.');return false}
 if(pending||recorder){toast('Termine la prise ou attends la fin de l’opération.');return false}
 return !draftAudio||confirm('Quitter et perdre la prise locale ? Tu peux d’abord la télécharger.')
}
function fromCard13(i){
 const n=data.rec.findIndex(r=>r[2]===word(i).id&&r[3]==='mot')
 if(n<0)return toast('Texte absent du Studio.')
 if(page===3){if(!canLeave13())return;closeBox();chooseRec(n,true);return}
 const old=recordIndex;recordIndex=n;go(3,i);if(page!==3)recordIndex=old
}
function tracks13(i){
 return demo?[]:(stock13?.['a'+i]?.prises||[]).filter(p=>p.debit===tempo13)
}
function phase13(i){
 const a=tracks13(i)
 return a.some(p=>p.retenue)?'ok':a.length?'listen':'new'
}
function ready13(){
 const current=stock13?.['a'+recordIndex]
 return !demo&&current&&current.texte===data.rec[recordIndex][0]
}
async function api13(op,params={},body){
 const options={mode:'same-origin',credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(45000)}
 if(body){
  options.method='POST'
  options.headers={'X-TQG':'015'}
  if(op==='deposer'){
   const form=new FormData()
   form.append('prise',body.blob,'prise.wav')
   for(const key of ['mode','source','verified'])form.append(key,body[key])
   form.append('mix',JSON.stringify(body.mix));options.body=form
  }else{
   options.headers['Content-Type']='application/json'
   options.body=JSON.stringify(body)
  }
 }
 const res=await fetch('../api/v1/studio15.php?'+new URLSearchParams({op,...params}),options)
 const type=res.headers.get('Content-Type')?.split(';')[0]||'format inconnu'
 if(res.ok&&op==='ecouter'&&type==='audio/wav')return res.blob()
 const result=await res.json().catch(()=>null)
 const ref=result?.ref||res.headers.get('X-TQG-Ref')
 if(!res.ok||!result?.items||result.mission!=='TQG-PED-015'){
  const detail=result?.erreur||'Réponse non reconnue. La cause du refus reste à vérifier.'
  throw Error(detail+' [015 · '+op+' · HTTP '+res.status+' · '+type+' · '+(result?.etape||'étape inconnue')+' · '+(ref?'réf. '+ref:'sans référence PHP')+' · '+new Date().toISOString()+']')
 }
 if(!demo&&op==='liste'&&result.revision!=='015')throw Error('API Studio 015 attendue. Vérifie le transfert de studio15.php.')
 return result
}
const modes15={both:'Les deux sur OVH',mix:'Optimisé seul sur OVH',raw:'Original seul sur OVH',zi:'Original sur ZI · optimisé sur OVH'}
const saved15=read14('storage15')
let mode15=Object.hasOwn(modes15,saved15)?saved15:'both',remember15=mode15===saved15,dir15=null
function policy15(){
 if(draftAudio?.existing)return '<small>Retravail · l’original en ligne est conservé. Pour le déplacer sur ZI, utilise Mes prises après le dépôt du rendu.</small>'
 return '<div class="clip13"><b>💾 Que conservons-nous ?</b>'+Object.entries(modes15).map(([v,label])=>'<label><input type="radio" name="storage15" value="'+v+'" '+(v===mode15?'checked':'')+' onchange="change15(this)"> '+label+'</label>').join('')+
 '<label><input type="checkbox" '+(remember15?'checked':'')+' onchange="change15(this)"> Mémoriser sur ce navigateur</label>'+
 '<small>'+({both:'Deux WAV si le traitement change le son.',mix:'Après dépôt, le Studio ne garde aucune copie de l’original.',raw:'Tu pourras recréer un rendu plus tard.',zi:'Choisis un dossier de ZI. Le WAV sera relu et vérifié avant l’envoi du son traité.'})[mode15]+'</small>'+(mode15==='zi'?folder15():'')+'</div>'
}
function change15(el){
 if(pending||recorder){el.checked=el.type==='checkbox'?remember15:el.value===mode15;return}
 if(el.type==='checkbox')remember15=el.checked
 else mode15=el.value
 try{
  if(remember15)localStorage.setItem('tqg014.storage15',mode15)
  else localStorage.removeItem('tqg014.storage15')
 }catch{remember15=false;info13('Préférence non enregistrée.',true)}
 $('#policy15').innerHTML=policy15()
}
function folder15(){
 return '<small>'+esc(dir15?'Dossier de cette séance · '+dir15.name:'Dossier à choisir sur cet ordinateur')+'</small>'+btn(dir15?'Changer de dossier':'Choisir mon dossier ZI','pick15()')
}
async function pick15(){
 if(pending||recorder||cal14)return
 pending=true
 try{dir15=await open15();saved13();if($('#policy15'))$('#policy15').innerHTML=policy15()}
 catch(e){info13(e.message,true)}
 finally{pending=false}
}
function open15(){
 if(!window.showDirectoryPicker)throw Error('Accès au dossier indisponible. Ouvre le Studio dans Chrome ou Edge sur ZI.')
 return window.showDirectoryPicker({id:'tqg-archives',mode:'readwrite'})
}
async function digest15(blob){
 const bytes=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
}
async function copy15(dir,blob,source,meta){
 const file='TQG-'+source+'.wav'
 async function ensure(name,data,hash){
  const handle=await dir.getFileHandle(name,{create:true})
  const before=await handle.getFile()
  if(before.size===0){
   const w=await handle.createWritable()
   try{await w.write(data);await w.close()}catch(e){try{await w.abort()}catch{}throw e}
  }
  if(await digest15(await handle.getFile())!==hash)throw Error('Copie non conforme ou fichier différent · '+name)
  return handle
 }
 const handle=await ensure(file,blob,source)
 const json=new Blob([JSON.stringify({file,source,...meta},null,2)],{type:'application/json'})
 const key=await digest15(json)
 await ensure('TQG-'+source+'-'+key.slice(0,16)+'.json',json,key)
 const verified=await digest15(await handle.getFile())
 if(verified!==source)throw Error('Vérification finale impossible.')
 return verified
}
function meta15(){return {objet:data.voices[recordIndex],texte:data.rec[recordIndex][0],debit:tempo13,enonce:stock13['a'+recordIndex].enonce}}
async function prepare15(d){
 const mode=d.existing?'both':mode15
 if(mode==='zi'&&!dir15)dir15=await open15()
 const source=await digest15(d.blob)
 const treated=mode==='zi'||mode==='mix'
 let verified=''
 if(mode==='zi'){
  info13('Écriture et relecture sur ZI…')
  verified=await copy15(dir15,d.blob,source,{...meta15(),mix:d.mix,online:await digest15(d.processed)})
 }
 return {mode,source,verified,mix:d.mix,blob:treated?d.processed:d.blob}
}
function deposit15(){
 if(!draftAudio||pending||recorder)return
 if(!draftAudio.existing&&mode15==='mix'&&!confirm('Conserver seulement le WAV optimisé ? Télécharge d’abord A si tu souhaites garder une copie originale.'))return
 write13('deposer',draftAudio)
}
function archiveUI15(p,i){
 if(p.mode==='zi')return '<small>Original archivé · TQG-'+esc(p.source.slice(0,12))+'…wav</small><div class="rflex">'+btn('Écouter sur ZI','listenZI15('+i+')')+btn('Changer de dossier','pick15()')+'</div>'
 if(p.mode==='mix'||!p.rendus.length)return ''
 return '<details><summary style="cursor:pointer">📁 Archiver l’original sur ZI</summary><div class="clip13">'+folder15()+'<small>Choisis le rendu principal à conserver en ligne. Les autres rendus resteront disponibles.</small>'+p.rendus.map((r,j)=>btn('Garder '+r.hash.slice(0,6)+' sur OVH','archive15('+i+','+j+')')).join('')+'</div></details>'
}
async function archive15(i,j){
 if(pending||recorder||cal14||draftAudio||!ready13())return info13('Termine d’abord la prise en cours.')
 const p=tracks13(recordIndex)[i],online=p.rendus[j].hash
 pending=true;job13++;silence13()
 try{
  if(!dir15)dir15=await open15()
  info13('Copie de la prise '+p.numero+' et vérification sur ZI…')
  const blob=await api13('ecouter',{id:p.id})
  if(await digest15(blob)!==p.master)throw Error('Original différent. Actualise les prises.')
  const rendus=p.rendus.map(r=>r.hash)
  const verified=await copy15(dir15,blob,p.master,{...meta15(),id:p.id,online,rendus})
  if(!confirm('Original vérifié dans « '+dir15.name+' ». Retirer définitivement cet original d’OVH pour la prise '+p.numero+' de « '+data.rec[recordIndex][0]+' » ('+tempo13+') ? Le rendu '+online.slice(0,6)+' deviendra principal.'))return info13('Copie locale vérifiée. Original conservé sur OVH.')
  const handle=await dir15.getFileHandle('TQG-'+verified+'.wav')
  if(await digest15(await handle.getFile())!==verified)throw Error('Copie locale modifiée.')
  pending=false
  await write13('archiver',{id:p.id,verified,online,rendus})
 }catch(e){info13('Archivage interrompu. '+e.message,true)}
 finally{pending=false}
}
async function listenZI15(i){
 if(pending||recorder||cal14)return
 const p=tracks13(recordIndex)[i]
 pending=true;silence13()
 try{
  if(!dir15)dir15=await open15()
  const file=await dir15.getFileHandle('TQG-'+p.source+'.wav')
  const blob=await file.getFile()
  if(await digest15(blob)!==p.source)throw Error('Empreinte différente.')
  listen13=URL.createObjectURL(blob)
  $('#listen13-'+i).innerHTML=player13(listen13,'original-ZI-'+p.numero)
  info13('✓ Original local vérifié dans « '+dir15.name+' ».')
  $('#listen13-'+i+' audio').play().catch(()=>{})
 }catch(e){info13('Lecture locale impossible. Vérifie le dossier ZI. '+e.message,true)}
 finally{pending=false}
}

const ref14="Putain, c'est encore ce foutu siphon qui fuit !"
let cal14=null,devices14=[],id14='',mixURL14='',prefs14=defaults14(),probe14='',held14=0
function defaults14(){return {auto:true,target:-20,gain:0,trim:false}}
const db14=x=>20*Math.log10(Math.max(1e-6,x)),limit14=x=>Math.min(30,Math.max(-12,x))
function scan14(pcm,hz){
 const step=hz/100,frames=[]
 let peak=0,loud=0,sum=0
 for(let i=0;i<pcm.length;i+=step){
  let s=0,n=Math.min(step,pcm.length-i)
  for(let j=i;j<i+n;j++){let v=pcm[j]/32768;s+=v*v;peak=Math.max(peak,Math.abs(v))}
  frames.push(s/n);sum+=s;loud=Math.max(loud,s/n)
 }
 let start=frames.findIndex(x=>x>=loud*.0001),last=frames.length-1
 while(last>start&&frames[last]<loud*.0001)last--
 let from=Math.max(0,(start-15)*step),end=Math.min(pcm.length,(last+16)*step)
 const voiced=frames.filter(x=>x>=loud*.003)
 return {peak:db14(peak),rms:db14(Math.sqrt(voiced.reduce((a,b)=>a+b,0)/voiced.length)),noise:db14(Math.sqrt(sum/pcm.length)),from,end}
}
function quant14(samples,native=false){
 return Int16Array.from(samples,x=>Math.min(32767,Math.max(-32768,Math.round(x*(native||x<0?32768:32767)))))
}
function process14(d,p){
 const {pcm,hz,stats:s}=d
 const gain=limit14(Math.min(-1-s.peak,p.auto?p.target-s.rms:p.gain))
 const factor=Math.round(1e6*10**(gain/20)),from=p.trim?s.from:0,end=p.trim?s.end:pcm.length
 const out=new Float32Array(end-from)
 for(let i=0;i<out.length;i++){
  const v=pcm[from+i],y=Math.floor((Math.abs(v)*factor+500000)/1000000)
  out[i]=v<0?-y/32768:y/32767
 }
 return {...wav13(out,hz),mix:{from,end,factor},gain}
}
function graph14(d){
 let path='',n=d.pcm.length
 for(let i=0;i<320;i++){
  let a=0
  for(let j=Math.floor(i*n/320);j<(i+1)*n/320&&j<n;j++)a=Math.max(a,Math.abs(d.pcm[j]))
  let h=Math.max(.35,a/1024)
  path+='M'+i+' '+(33-h).toFixed(1)+'v'+(2*h).toFixed(1)
 }
 return '<svg viewBox="0 0 320 66" style="width:100%;background:#f2ecff;border-radius:12px" aria-label="Amplitude originale"><path stroke="#7051cd" d="'+path+'"/></svg>'
}
function options14(){
 return '<div class="clip13"><b>🎚 Réglages du son traité</b><label><input type="checkbox" '+(prefs14.auto?'checked':'')+' onchange="set14(this,0)"> Normaliser la voix</label><label>Cible RMS · '+prefs14.target+' dBFS<input style="width:100%" type="range" min="-28" max="-14" value="'+prefs14.target+'" onchange="set14(this,1)"></label><label>Gain manuel · '+prefs14.gain+' dB<input style="width:100%" type="range" min="-12" max="30" step=".1" value="'+prefs14.gain+'" onchange="set14(this,2)"></label><small>Déplace le curseur du gain pour passer en manuel. Crêtes limitées à −1 dBFS.</small><label><input type="checkbox" '+(prefs14.trim?'checked':'')+' onchange="set14(this,3)"> Couper les silences aux extrémités</label></div>'
}
function set14(el,k){
 if(!pending&&!recorder&&!cal14){
  prefs14[['auto','target','gain','trim'][k]]=el.type==='checkbox'?el.checked:Number(el.value)
  if(k===1||k===2)prefs14.auto=k===1
  draft13()
 }
 controls14()
}
function read14(key){try{return localStorage.getItem('tqg014.'+key)}catch{return null}}
function store14(remove=false){
 if(!id14||cal14||pending||recorder)return
 try{
  const k='tqg014.'+id14
  if(remove){localStorage.removeItem(k);prefs14=defaults14()}
  else {localStorage.setItem(k,JSON.stringify(prefs14));localStorage.setItem('tqg014.last',id14)}
  controls14();draft13();info13(remove?'Profil local supprimé.':'✓ Profil mémorisé sur ce navigateur.')
 }catch{info13('Stockage local indisponible. Réglages actifs pour cette séance.',true)}
}
function choose14(id){
 if(pending||recorder||cal14)return controls14()
 id14=id;probe14='';prefs14=defaults14()
 try{
  const p=JSON.parse(read14(id))
  if(id&&p&&Number.isFinite(p.gain)&&p.gain>=-12&&p.gain<=30&&Number.isFinite(p.target)&&p.target>=-28&&p.target<=-14)prefs14=p
 }catch{}
 controls14();draft13()
}
async function devicesOpen14(){
 if(pending||recorder||cal14)return
 pending=true
 try{
  const m=navigator.mediaDevices,s=await m.getUserMedia({audio:true})
  let list
  try{list=await m.enumerateDevices()}finally{s.getTracks().forEach(t=>t.stop())}
  devices14=list.filter(x=>x.kind==='audioinput'&&x.deviceId&&!['default','communications'].includes(x.deviceId))
  const last=id14||read14('last')
  pending=false;choose14(devices14.find(x=>x.deviceId===last)?.deviceId||devices14[0]?.deviceId||'')
  info13(id14?'Vérifie le micro sélectionné avant de parler.':'Aucun identifiant stable. Le micro par défaut reste accessible.',!id14)
 }catch{info13('Autorise le micro dans le navigateur et réessaie.',true)}
 finally{pending=false}
}
function controls14(){
 if(!$('#tools14'))return
 const active=devices14.find(x=>x.deviceId===id14)
 $('#tools14').innerHTML=cal14?'':'<div class="rflex">'+btn(id14?'Actualiser les micros':'Autoriser et choisir mon micro','devicesOpen14()')+(id14?btn('Calibrer','begin14(false)','primary'):'')+(prefs14.base&&id14?btn('Test rapide','begin14(true)'):'')+'</div>'+
 (active?'<select class="field" aria-label="Microphone" onchange="choose14(this.value)">'+devices14.map((v,i)=>'<option value="'+esc(v.deviceId)+'" '+(v===active?'selected':'')+'>'+esc(v.label||'Micro '+(i+1))+'</option>').join('')+'</select><small>'+(read14(id14)?'Profil disponible sur cet appareil':'Réglages de séance')+'</small>':'')+
 '<details '+(draftAudio?'open':'')+'><summary style="cursor:pointer">🎛 Son et profil · '+(prefs14.auto?'Auto '+prefs14.target+' dBFS':prefs14.gain+' dB')+'</summary>'+options14()+(id14?'<div class="rflex">'+btn('Mémoriser','store14()')+btn('Recharger','choose14(id14)')+btn('Oublier','store14(true)')+'</div>':'')+'</details>'
}
function meter14(amp){
 held14=Math.max(held14,amp)
 $('#level13 i').style.width=Math.max(0,Math.min(100,(60+db14(amp))*100/60))+'%'
 $('#peak14').textContent=db14(amp).toFixed(1)+' dBFS · max '+db14(held14).toFixed(1)+(held14>=.999?' ⚠ Saturation possible':'')
}
function begin14(quick){
 if(!id14||cal14||pending||recorder||draftAudio)return info13('Dépose ou abandonne ta prise avant la calibration.')
 silence13();cal14={stage:quick?1:0,quick,urls:[]};wizard14()
}
function finish14(accept=false){
 if(!cal14||pending)return
 if(recorder){if(accept)return;closeMic13()}
 const c=cal14
 silence13();c.urls.forEach(u=>URL.revokeObjectURL(u));cal14=null
 if(accept&&!c.quick)prefs14={...prefs14,auto:false,gain:c.gain,base:c.normal.stats.rms,noise:c.noise}
 wizard14()
 if(accept&&!c.quick)store14()
 else info13('Prêt à enregistrer.')
}
function wizard14(){
 const c=cal14
 controls14()
 $('#reading14').hidden=!!c
 $('#mic13').style.display=c?.stage===3?'none':''
 $('#import14').style.display=c?'none':''
 $('#miclabel').textContent=c?'Démarrer la mesure':'Enregistrer ma voix'
 $('#wizard14').innerHTML=c?'<div class="clip13"><b>'+(c.quick?'Test rapide': ['1 / 3 · Garde le silence pendant 3 secondes','2 / 3 · Lis naturellement puis arrête','3 / 3 · Relis avec énergie puis arrête','Écoute et valide ton profil'][c.stage])+'</b>'+(c.stage?'<strong>« '+ref14+' »</strong>':'')+(c.report||'')+btn('Annuler','finish14()')+'</div>':''
 if(c)info13('Essai local · aucun dépôt dans la bibliothèque.')
}
function measured14(samples,hz){
 const c=cal14
 if(samples.length<(c.stage===0?3:.5)*hz)throw Error('Mesure trop courte. Recommence.')
 const pcm=quant14(samples),stats=scan14(pcm,hz),d={pcm,stats,hz}
 if(stats.peak>-.05)throw Error('Saturation possible. Baisse le niveau d’entrée et recommence.')
 if(!c.stage){
  c.noise=stats.noise;c.stage=1;c.report='<small>Bruit moyen '+c.noise.toFixed(1)+' dBFS</small>'
 }else{
  if(stats.rms<Math.max(-75,(c.noise??prefs14.noise??-120)+12))throw Error('Voix trop faible ou bruit trop fort. Rapproche le micro et recommence.')
  if(c.stage===1&&!c.quick){
   c.normal=d;c.stage=2;c.report='<small>Voix normale '+stats.rms.toFixed(1)+' dBFS RMS</small>'
  }else{
   const normal=c.normal||d,s=normal.stats
   c.stage=3
   c.gain=c.quick?prefs14.gain:Math.floor(10*limit14(Math.min(prefs14.target-s.rms,-3-Math.max(s.peak,stats.peak))))/10
   const fx=process14(normal,c.quick?prefs14:{auto:false,gain:c.gain,trim:prefs14.trim})
   c.urls=[wav13(Float32Array.from(normal.pcm,x=>x/(x<0?32768:32767)),normal.hz).blob,fx.blob].map(b=>URL.createObjectURL(b))
   const delta=s.rms-prefs14.base
   c.report='<small>'+(c.quick?'Écart avec la référence '+delta.toFixed(1)+' dB · '+(Math.abs(delta)>4?'Recalibration conseillée':'Niveau proche'):'Bruit '+c.noise.toFixed(1)+' · voix RMS '+s.rms.toFixed(1)+' · crête forte '+stats.peak.toFixed(1)+' dBFS')+'</small><b>Gain '+fx.gain.toFixed(1)+' dB</b>'+graph14(normal)+'Original<audio controls src="'+c.urls[0]+'"></audio>Traité<audio controls src="'+c.urls[1]+'"></audio>'+btn(c.quick?'Terminer':'Valider et mémoriser','finish14(true)','primary')
  }
 }
 wizard14()
}
async function again14(i){
 if(pending||recorder||draftAudio||cal14)return info13('Termine d’abord la prise en cours.')
 silence13();pending=true
 try{
  const blob=await api13('ecouter',{id:tracks13(recordIndex)[i].id})
  pending=false;await import13({files:[blob]});if(draftAudio){draftAudio.existing=true;draft13()}
 }catch(e){pending=false;info13(e.message,true)}
}

document.addEventListener('play',e=>{
 if(e.target.closest?.('#booth'))document.querySelectorAll('#booth audio').forEach(a=>{if(a!==e.target)a.pause()})
},true)
function studio(){
 if(!data.rec.length){main.innerHTML=controls()+head('Studio','Aucun texte disponible.');return}
 main.innerHTML=controls()+head('Studio','David · '+data.rec.length+' textes · Bibliothèque privée')+`
 <div class="split"><div class="panel stack">
 <div class="between wrap"><b>Ma séance</b><button class="btn" onclick="load13()">Actualiser</button></div>
 <label>Débit<select class="field" id="speed13" onchange="speed13(this)"><option value="naturel">Naturel</option><option value="lent">Lent</option></select></label>
 <div id="progress13"></div>
 <input class="field" aria-label="Filtrer les textes" placeholder="Un mot, une phrase, 07A…" id="stQ" oninput="queue()">
 <select aria-label="Priorité" id="stType" onchange="queue()"><option value="">Toutes les lectures</option><option value="1">Mots et articles</option><option value="2">Groupes complémentaires</option><option value="3">Phrases et expressions</option></select>
 <select aria-label="État des prises" id="filter13" onchange="filter13=this.value;queue()"><option value="">Tous les textes</option><option value="new">À enregistrer</option><option value="listen">À écouter</option><option value="ok">Prise retenue</option></select>
 <div class="listarea" id="queue"></div></div><div class="panel stack" id="booth"></div></div>`
 $('#speed13').value=tempo13;$('#filter13').value=filter13
 queue();booth();if(!demo)load13()
}
function visible13(){
 return data.rec.flatMap(([t,p,c],i)=>match(t+' '+c,$('#stQ').value)&&(!$('#stType').value||+$('#stType').value===p)&&(!filter13||phase13(i)===filter13)?[i]:[])
}
function queue(){
 const n=data.rec.length,kept=data.rec.filter((_,i)=>phase13(i)==='ok').length,seenCount=data.rec.filter((_,i)=>phase13(i)!=='new').length
 $('#progress13').innerHTML=demo?'Démo · essais locaux':!stock13?'Catalogue en attente…':'<b>'+kept+' / '+n+' textes avec prise retenue</b><progress value="'+kept+'" max="'+n+'" aria-label="Textes avec prise retenue"></progress><small>'+(n-seenCount)+' à enregistrer · '+(seenCount-kept)+' à écouter</small>'
 $('#queue').innerHTML=visible13().map(i=>{
  const [t,p,c,k]=data.rec[i]
  return '<button class="line" style="'+(i===recordIndex?'background:#efeaff':'')+'" onclick="chooseRec('+i+')"><div><small>'+esc(c)+' · '+esc(k)+'</small><b>'+esc(t)+'</b><small>'+(!stock13||demo?'':({new:'○ À enregistrer',listen:'◉ À écouter',ok:'★ Retenue'})[phase13(i)])+'</small>'+mark('a'+i)+'</div></button>'
 }).join('')||empty
}
function speed13(el){
 if(!canLeave13()){el.value=tempo13;return}
 stopAudio();tempo13=el.value;queue();booth()
}
function chooseRec(i,approved=false){
 if(!data.rec[i]||(!approved&&!canLeave13()))return
 stopAudio();recordIndex=i;queue();booth()
 const row=$('#queue').children[visible13().indexOf(i)]
 if(row)$('#queue').scrollTop+=row.getBoundingClientRect().top-$('#queue').getBoundingClientRect().top
}
function next13(dir,missing=false){
 if(!demo&&!stock13&&missing)return info13('Actualise le catalogue avant de continuer.')
 let list=visible13().filter(i=>!missing||phase13(i)==='new')
 if(!list.length)return info13('Aucun texte correspondant. Vérifie les filtres.')
 if(dir<0)list.reverse()
 const next=list.find(i=>dir*(i-recordIndex)>0)??list[0]
 if(next===recordIndex)return info13('Dernier texte de la sélection.')
 chooseRec(next)
}
function booth(){
 seen('a'+recordIndex)
 const [t,p,c,k]=data.rec[recordIndex]
 $('#booth').innerHTML=badge('a'+recordIndex)+`<div id="tools14" class="stack"></div><div id="wizard14"></div><div class="cover"><div id="reading14"><div>${sprite(13)}</div><small>${esc(c)} · ${esc(k)} · ${tempo13}</small>
 <h2 style="font-size:27px">${esc(t)}</h2><p>${esc(C.find(w=>w.w===t)?.api.join(' · ')||'')}</p>
 </div><div id="level13"><i></i></div><small style="display:flex;justify-content:space-between"><span>−60</span><span>−48</span><span>−36</span><span>−24</span><span>−12</span><span>0</span></small><small id="peak14">Entrée · dBFS</small><br><small id="probe14"></small></div>
 <p id="info" role="status"></p>
 <button class="btn micro" id="mic13" onclick="mic()">${ic('mic')}<span id="miclabel">Enregistrer ma voix</span></button>
 <label class="btn" id="import14">Importer un WAV<input type="file" accept=".wav,audio/wav" hidden onchange="import13(this)"></label>
 <div id="take" class="stack"></div>
 <div class="rflex">${btn('← Précédent','next13(-1)')+btn('Suivant →','next13(1)')+btn('Prochain à enregistrer','next13(1,true)','primary')}</div>
 <div id="saved13" class="stack"></div>`
 controls14();saved13();info13(demo?'Démo · aucune sauvegarde sur le serveur.':'Écoute ta prise avant de la déposer. Maximum 45 secondes.')
}
async function load13(){
 if(demo||pending||recorder)return
 const token=++job13
 silence13()
 try{
  const result=await api13('liste')
  if(job13!==token||page!==3||demo)return
  stock13=media20(result.items,data.voices,'a');queue();saved13();draft13()
  if(!ready13()&&!recorder)info13('Le texte ne correspond plus au catalogue. Recharge les Coulisses.',true)
 }catch(e){if(token===job13)info13(e.message+' Tu peux télécharger ton WAV localement.',true)}
}
function saved13(){
 const takes=tracks13(recordIndex)
 $('#saved13').innerHTML=demo?'':!takes.length?'<small>Aucune prise affichée pour ce débit.</small>':'<b>Mes prises · '+tempo13+'</b>'+takes.map((p,i)=>`<div class="clip13 ${p.retenue?'kept13':''}">
 <b>${p.retenue?'★ Retenue · ':''}Prise ${Number(p.numero)} · ${(p.ms/1000).toFixed(2)} s</b>
 <small>${new Date(p.date).toLocaleString('fr-FR')} · ${Number(p.hz)} Hz</small>
 <div class="rflex">${(['mix','zi'].includes(p.mode)?btn('Optimisé','play13('+i+')'):btn('Original','play13('+i+')')+btn('Retravailler','again14('+i+')'))+p.rendus.map((r,j)=>btn('Rendu '+r.hash.slice(0,6)+' · '+(r.ms/1000).toFixed(2)+' s','play13('+i+','+j+')')).join('')+btn(p.retenue?'Retirer le choix':'Retenir','select13('+i+')',p.retenue?'':'primary')+(p.retenue?'':btn('Effacer','erase14('+i+')','erase14'))}</div>
 ${archiveUI15(p,i)}<div id="listen13-${i}"></div></div>`).join('')
}
function silence13(){
 ticket13++
 document.querySelectorAll('#booth audio').forEach(el=>el.pause())
 if(listen13)URL.revokeObjectURL(listen13)
 listen13=''
 document.querySelectorAll('[id^="listen13-"]').forEach(el=>el.replaceChildren())
}
async function play13(i,j){
 if(cal14)return
 if(pending||recorder)return
 silence13();const token=ticket13,p=tracks13(recordIndex)[i]
 try{
  const blob=await api13('ecouter',{id:p.id,...(j==null?{}:{rendu:p.rendus[j].hash})})
  if(token!==ticket13||tracks13(recordIndex)[i]?.id!==p.id)return
  listen13=URL.createObjectURL(blob)
  $('#listen13-'+i).innerHTML=player13(listen13,'prise-'+p.numero+(j==null?'':'-rendu-'+p.rendus[j].hash.slice(0,8)))
  $('#listen13-'+i+' audio').play().catch(()=>{})
 }catch(e){if(token===ticket13)info13(e.message,true)}
}
function player13(url,name){
 return '<audio controls preload="metadata" src="'+url+'"></audio><a download="TQG-'+('a'+recordIndex)+'-'+tempo13+'-'+name+'.wav" href="'+url+'">Télécharger le WAV</a>'
}
function erase14(i){
 if(pending||recorder||cal14||!ready13())return
 const p=tracks13(recordIndex)[i]
 if(!p||p.retenue)return
 const n=p.rendus.length
 if(confirm('Effacer définitivement la prise '+p.numero+' de « '+data.rec[recordIndex][0]+' » ('+tempo13+') ?\n'+(n?'Le son principal et ses rendus seront supprimés du serveur ('+(n+1)+' WAV).':'Le WAV en ligne sera supprimé du serveur.'))){
  write13('effacer',{id:p.id,rendus:p.rendus.map(r=>r.hash)})
 }
}
async function select13(i){
 const tracks=tracks13(recordIndex),p=tracks[i],prev=tracks.find(t=>t.retenue)
 if(!p||pending||recorder||!ready13())return
 if(prev&&!confirm(p.retenue?'Retirer ce choix et conserver le fichier ?':'Remplacer la prise retenue ? Les deux WAV resteront disponibles.'))return
 await write13('choisir',{id:p.retenue?'':p.id,avant:prev?.id||''})
}
async function write13(op,content){
 if(cal14||!ready13()||pending||recorder||!content)return
 const key='a'+recordIndex,item=stock13[key]
 pending=true;job13++;silence13();info13(op==='effacer'?'Effacement…':'Enregistrement dans la bibliothèque…')
 try{
  if(op==='deposer')content=await prepare15(content)
  await chain12
  const response=await api13(op,{objet:data.voices[recordIndex],enonce:item.enonce,debit:tempo13},content)
  stock13=media20(response.items,data.voices,'a')
  if(op==='deposer'){
   const take=tracks13(recordIndex).find(p=>p.id===response.id)
   if(!take)throw Error('Prise absente du retour du serveur.')
   if(!response.doublon)real.logs.push({id:key,a:'take',seconds:take.ms/1000,t:Date.parse(take.date)})
   clearDraft13()
   info13('✓ Prise '+take.numero+' · '+modes15[take.mode]+(take.mode==='zi'?' · copie locale vérifiée':'')+(take.mode==='both'&&!take.rendus.length?' · WAV identiques':'')+' · Réf. '+response.ref)
  }else if(op==='archiver'){
   info13(response.reste?'Copie vérifiée, nettoyage disque incomplet. Vérifie les fichiers .pending.':'✓ Original sur ZI · rendu conservé en ligne.',!!response.reste)
  }else if(op==='effacer')info13((response.reste?'Prise retirée. Nettoyage disque incomplet, vérifie les fichiers .pending.':'✓ Prise effacée · '+response.nombre+' WAV')+' · Réf. '+response.ref,!!response.reste)
  else info13('✓ Choix enregistré · Réf. '+response.ref)
  queue();saved13()
 }catch(e){info13('Opération non confirmée. '+e.message+(draftAudio?' Ta prise est toujours locale. Télécharge le WAV avant de recharger la page.':'')+' Clique sur Actualiser pour vérifier les prises.',true)}
 finally{pending=false}
}
function wav13(samples,hz){
 const buf=new ArrayBuffer(44+samples.length*2),v=new DataView(buf)
 function str(i,s){for(const c of s)v.setUint8(i++,c.charCodeAt(0))}
 str(0,'RIFF');v.setUint32(4,buf.byteLength-8,true);str(8,'WAVEfmt ')
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true)
 v.setUint32(24,hz,true);v.setUint32(28,2*hz,true);v.setUint16(32,2,true);v.setUint16(34,16,true)
 str(36,'data');v.setUint32(40,buf.byteLength-44,true)
 let peak=0
 for(let i=0;i<samples.length;i++){
  const x=Math.min(1,Math.max(-1,samples[i]));peak=Math.max(peak,Math.abs(x))
  v.setInt16(44+2*i,Math.round(x*(x<0?32768:32767)),true)
 }
 return {blob:new Blob([buf],{type:'audio/wav'}),peak,hz,seconds:samples.length/hz}
}
function clearDraft13(){
 if(mixURL14)URL.revokeObjectURL(mixURL14)
 mixURL14=''
 if(takeURL)URL.revokeObjectURL(takeURL)
 draftAudio=null;takeURL=''
 $('#take')?.replaceChildren()
}
function draft13(){
 if(!draftAudio||!$('#take'))return
 const {peak,hz,seconds}=draftAudio
 const fx=process14(draftAudio,prefs14)
 draftAudio.mix=fx.mix;draftAudio.processed=fx.blob
 if(mixURL14)URL.revokeObjectURL(mixURL14)
 mixURL14=URL.createObjectURL(fx.blob)
 const warning=peak>=.999?'Niveau maximal atteint · vérifie la saturation.':peak<.03?'Niveau faible · vérifie ton micro.':''
 $('#take').innerHTML=`<div class="clip13"><b>A · Original · ${seconds.toFixed(2)} s · ${hz} Hz</b>
 <small>${warning}</small>${graph14(draftAudio)}<small>Crête ${draftAudio.stats.peak.toFixed(1)} dBFS · voix ${draftAudio.stats.rms.toFixed(1)} dBFS RMS</small>${player13(takeURL,'original')}</div>
 <div class="clip13"><b>B · Traité · ${fx.seconds.toFixed(2)} s</b><small>Gain appliqué ${fx.gain.toFixed(1)} dB · crête ${db14(fx.peak).toFixed(1)} dBFS</small>${player13(mixURL14,'traite')}</div>
 <div id="policy15">${ready13()?policy15():''}</div>
 ${ready13()?btn('Déposer dans ma bibliothèque','deposit15()','primary'):'<small>'+ (demo?'Démo sans dépôt.':'Actualise le catalogue pour déposer ce WAV.')+'</small>'}
 ${btn('Abandonner la prise locale','abandon13()')}`
}
function abandon13(){
 if(!pending&&!recorder&&confirm('Abandonner cette prise locale ?')){clearDraft13();info13('Prêt pour une nouvelle prise.')}
}
function native13(v){
 const u=i=>v.getUint32(i,true),w=i=>v.getUint16(i,true)
 return v.byteLength>=44&&v.byteLength%2===0&&v.getUint32(0)===0x52494646&&v.getUint32(8)===0x57415645&&
  u(4)===v.byteLength-8&&v.getUint32(12)===0x666d7420&&u(16)===16&&w(20)===1&&w(22)===1&&
  [44100,48000].includes(u(24))&&u(28)===2*u(24)&&w(32)===2&&w(34)===16&&v.getUint32(36)===0x64617461&&u(40)===v.byteLength-44
}
function newDraft13(samples,hz,original=null){
 if(samples.length<hz*.15||samples.length>hz*45)throw Error('La prise doit durer entre 0,15 et 45 secondes.')
 const result=wav13(samples,hz)
 result.pcm=quant14(samples,!!original);result.stats=scan14(result.pcm,hz)
 if(original)result.blob=original
 if(result.peak<.00002)throw Error('Silence numérique. Vérifie ton micro.')
 clearDraft13();draftAudio=result;takeURL=URL.createObjectURL(result.blob);controls14();draft13()
 info13(demo?'Essai local, sans dépôt.':'Écoute ta voix. Dépose la prise ou recommence.')
}
async function import13(el){
 const file=el.files[0];el.value=''
 if(!file||!canLeave13())return
 if(file.size>18000000)return info13('Fichier trop lourd. Maximum 18 Mo.',true)
 silence13();pending=true
 try{
  const raw=await file.arrayBuffer(),head=new DataView(raw)
  if(head.byteLength<44||head.getUint32(0)!==0x52494646||head.getUint32(8)!==0x57415645)throw Error('Choisis un fichier WAV.')
  // Préserver à l’octet près les WAV émis par le Studio, même après un dépôt incertain.
  if(native13(head)){
   const hz=head.getUint32(24,true),samples=new Float32Array((raw.byteLength-44)/2)
   for(let i=0;i<samples.length;i++)samples[i]=head.getInt16(44+2*i,true)/32768
   newDraft13(samples,hz,new Blob([raw],{type:'audio/wav'}))
   return
  }
  const context=new OfflineAudioContext(1,1,48000)
  const audio=await context.decodeAudioData(raw)
  if(audio.duration>45||audio.numberOfChannels>2)throw Error('WAV mono ou stéréo, 45 secondes maximum.')
  const samples=audio.getChannelData(0)
  if(audio.numberOfChannels===2){
   const b=audio.getChannelData(1)
   for(let i=0;i<samples.length;i++)samples[i]=(samples[i]+b[i])/2
  }
  newDraft13(samples,48000)
 }catch(e){info13('Import impossible. '+e.message,true)}finally{pending=false}
}
function closeMic13(){
 clearTimeout(watch13)
 if(recorder){recorder.onprocessorerror=null;recorder.port.onmessage=null;recorder.disconnect();recorder=null}
 stream?.getTracks().forEach(t=>{t.onended=null;t.stop()});stream=null
 ctx13?.close().catch(()=>{});ctx13=null
 pending=false
 if($('#miclabel'))$('#miclabel').textContent=cal14?'Démarrer la mesure':'Enregistrer ma voix'
 if($('#level13 i'))$('#level13 i').style.width='0%'
}
function stopAudio(){
 if(cal14){cal14.urls.forEach(u=>URL.revokeObjectURL(u));cal14=null}
 job13++;silence13();closeMic13();clearDraft13()
}
async function mic(){
 if(pending||cal14?.stage===3)return
 if(recorder){
  pending=true;clearTimeout(watch13)
  recorder.port.postMessage('stop')
  watch13=setTimeout(()=>{if(recorder)recorder.finish()},1800)
  return
 }
 if(!cal14&&!canLeave13())return
 silence13();pending=true;info13('Ouverture du micro…')
 const token=job13
 try{
  const ctx=ctx13=new AudioContext({sampleRate:48000})
  await ctx.resume()
  await ctx.audioWorklet.addModule('micro14.js')
  if(job13!==token)return
  const source=await navigator.mediaDevices.getUserMedia({audio:{...(id14?{deviceId:{exact:id14}}:{}),channelCount:1,autoGainControl:false,noiseSuppression:false,echoCancellation:false}})
  if(job13!==token){source.getTracks().forEach(t=>t.stop());return}
  stream=source
  const track=stream.getAudioTracks()[0],settings=track.getSettings()
  held14=0
  $('#probe14').textContent=track.label+' · gain automatique '+(settings.autoGainControl==null?'inconnu':settings.autoGainControl?'actif':'désactivé')
  const node=recorder=new AudioWorkletNode(ctx,'micro-david',{channelCount:1,channelCountMode:'explicit',numberOfOutputs:1,outputChannelCount:[1]})
  const frames=[],max=(cal14?.stage===0?3:45)*ctx.sampleRate
  let size=0
  node.finish=()=>{
   if(node!==recorder)return
   const samples=new Float32Array(size);let offset=0
   for(const chunk of frames){samples.set(chunk,offset);offset+=chunk.length}
   closeMic13()
   try{if(cal14)measured14(samples,ctx.sampleRate);else newDraft13(samples,ctx.sampleRate)}catch(e){info13(e.message,true)}
  }
  node.port.onmessage=({data})=>{
   if(node!==recorder)return
   if(data===null)return node.finish()
   const chunk=data.subarray(0,max-size);frames.push(chunk);size+=chunk.length
   let amp=0;for(const x of chunk)amp=Math.max(amp,Math.abs(x))
   meter14(amp)
   $('#miclabel').textContent='Arrêter · '+(size/ctx.sampleRate).toFixed(1)+' s'
   if(size>=max)node.finish()
  }
  node.onprocessorerror=()=>{closeMic13();info13('Capture interrompue. Vérifie ton micro.',true)}
  source.getAudioTracks()[0].onended=()=>{if(cal14)closeMic13();else node.finish();info13('Micro déconnecté. Vérifie la durée avant tout dépôt.',true)}
  ctx.createMediaStreamSource(stream).connect(node);node.connect(ctx.destination)
  clearDraft13();pending=false;info13(cal14?.stage===0?'Silence · arrêt automatique après 3 secondes.':'Micro ouvert · arrêt automatique à 45 secondes.')
  $('#miclabel').textContent='Arrêter'
  watch13=setTimeout(()=>{if(node===recorder)mic()},45000)
 }catch(e){
  if(token===job13){closeMic13();info13('Micro indisponible. Vérifie l’autorisation, le périphérique et micro14.js. Tu peux aussi importer un WAV. '+e.name,true)}
 }
}
let gallery16=null,loading16=false,writing16=false,filter16='',serial16=0
const css16=document.createElement('style')
css16.textContent='.g16{display:grid;gap:12px;padding:15px;margin-top:12px;border:1px solid #e4dff8;background:#fbfaff;border-radius:20px;min-width:0}.g16.chosen16{background:#e2faf1;border-color:#94e4c6}.g16 img{width:100%;height:210px;object-fit:contain;display:block;border-radius:15px;background:linear-gradient(140deg,#ffe6ef,#ede8ff)}.g16 .field{width:100%;min-width:0}.g16 .pink16{background:#fff1f6;color:#a12654}.g16 small,.g16 b{overflow-wrap:anywhere}.g16 input[type=file]{max-width:100%}.g16cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px}.g16 .btn{white-space:normal}.g16 .field:focus{outline:2px solid #8969de}.g16 img[hidden]{display:none}.g16 summary{cursor:pointer;font-weight:800}.g16 img:hover{background:#fff}'
document.head.append(css16)
async function request16(op,i,b){
 const qs=new URLSearchParams({op,objet:typeof i==='string'?i:data.picKeys[i]})
 const opts={credentials:'same-origin',mode:'same-origin',cache:'no-store',signal:AbortSignal.timeout(45000)}
 if(b){
  opts.method='POST';opts.headers={'X-TQG':'020'}
  if(b instanceof FormData)opts.body=b
  else {opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(b)}
 }
 const res=await fetch('../api/v1/galerie20.php?'+qs,opts)
 const out=await res.json().catch(()=>null)
 if(!res.ok||out?.mission!=='TQG-PED-020'||!out.items)throw Error((out?.erreur||'Réponse Galerie invalide')+' · HTTP '+res.status+' · '+(out?.ref||'sans référence'))
 return out
}
function url16(i,h){return '../api/v1/galerie20.php?op=voir&objet='+data.picKeys[i]+'&hash='+h}
function img16(i,v,cl=''){
 return '<img loading="lazy" class="'+cl+'" alt="'+esc(v.alt)+'" src="'+url16(i,v.hash)+'" onerror="this.alt=\'Image inaccessible · actualise la Galerie\'">'
}
// TQG-PED-020 · ZIP Galerie, lecture locale, sans extraction sur disque.
const decoder17=new TextDecoder('utf-8',{fatal:true})
const table17=Uint32Array.from({length:256},(_,c)=>{
 for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1
 return c>>>0
})
function crc17(a){
 let c=0xffffffff
 for(const x of a)c=table17[(c^x)&255]^(c>>>8)
 return (c^0xffffffff)>>>0
}
function need17(ok,why='Archive incomplète ou incompatible.'){if(!ok)throw Error(why)}
async function zip17(file){
 need17(file.size>=22&&file.size<=180000000,'Choisis un ZIP Galerie de 180 Mo maximum.')
 const bytes=new Uint8Array(await file.arrayBuffer()),d=new DataView(bytes.buffer)
 const u=i=>d.getUint32(i,true),w=i=>d.getUint16(i,true)
 let end=bytes.length-22
 while(end>=Math.max(0,bytes.length-65557)&&(u(end)!==0x06054b50||end+22+w(end+20)!==bytes.length))end--
 need17(end>=0&&u(end)===0x06054b50&&u(end+4)===0&&w(end+8)===w(end+10))
 const count=w(end+10),start=u(end+16),entries=new Map()
 need17(count>=2&&count<=101&&start+u(end+12)===end,'Archive attendue · 1 à 100 PNG et Textes-alternatifs.txt.')
 let pos=start,total=0
 for(let k=0;k<count;k++){
  need17(pos+46<=end&&u(pos)===0x02014b50)
  const flags=w(pos+8),method=w(pos+10),crc=u(pos+16),packed=u(pos+20),size=u(pos+24),n=w(pos+28),offset=u(pos+42)
  const name=decoder17.decode(bytes.subarray(pos+46,pos+46+n))
  need17(/^(galerie\.json|Textes-alternatifs\.txt|[a-zA-Z0-9_-]+\.png)$/.test(name)&&!entries.has(name),'Noms simples et uniques attendus à la racine du ZIP.')
  need17(!(flags&~0x80e)&&[0,8].includes(method)&&w(pos+34)===0,'Utilise un ZIP standard sans mot de passe.')
  need17(offset+30<=start&&u(offset)===0x04034b50&&w(offset+6)===flags&&w(offset+8)===method&&w(offset+26)===n&&decoder17.decode(bytes.subarray(offset+30,offset+30+n))===name)
  const begin=offset+30+n+w(offset+28)
  total+=size
  need17(size>0&&size<=(!name.endsWith('.png')?200000:12000000)&&total<=180000000&&begin+packed<=start,'Taille de fichier non admise.')
  entries.set(name,async()=>{
   let raw=bytes.subarray(begin,begin+packed)
   if(method===8){
    const reader=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
    raw=new Uint8Array(size);let p=0
    try{
     for(;;){
      const {done,value}=await reader.read()
      if(done)break
      need17(p+value.length<=size);raw.set(value,p);p+=value.length
     }
     need17(p===size)
    }finally{await reader.cancel().catch(()=>{})}
   }
   need17(raw.length===size&&crc17(raw)===crc,'Fichier endommagé · '+name)
   return raw
  })
  pos+=46+n+w(pos+30)+w(pos+32)
 }
 if(entries.has('galerie.json')){
  need17(pos===end)
  const m=JSON.parse(decoder17.decode(await entries.get('galerie.json')()))
  need17(['TQG-019','TQG-020'].includes(m.format)&&m.style==='Jouet 3D'&&Array.isArray(m.images)&&m.images.length===count-1&&typeof m.auteur==='string'&&typeof m.source==='string','Manifeste incompatible.')
  const names=new Set(),codes=new Set(),scenes=new Map()
  const rows=m.images.map(meta=>{
   const {code,fichier:name,alt,scene}=meta
   need17(['code','fichier','mot','sens','description','genre','scene','alt','reponse','exemple','sha256'].every(k=>typeof meta[k]==='string'&&meta[k].trim()&&meta[k]===meta[k].trim()&&new TextEncoder().encode(meta[k]).length<=800))
   need17(/^[0-9]{2}\.[0-9]{2}-[0-9]{2}[A-Z]$/.test(code)&&code.slice(0,5)!=='13.06'&&data.sit.some(([id])=>id===code.slice(0,5))&&['M','F'].includes(meta.genre)&&(meta.genre==='M'?['le','un']:['la','une']).some(a=>meta.reponse===a+' '+meta.mot),'Repère ou déterminant incorrect.')
   need17(!codes.has(code)&&!names.has(name)&&name.endsWith('.png')&&entries.has(name),'Image ou identifiant en double ou absent.')
   const sc=code.slice(0,-1);need17(!scenes.has(sc)||scenes.get(sc)===scene)
   scenes.set(sc,scene);names.add(name);codes.add(code)
   return {meta,key:code,name,alt,read:entries.get(name)}
  })
  return {rows,author:m.auteur,origin:m.source}
 }

 need17(pos===end&&entries.has('Textes-alternatifs.txt'),'Textes-alternatifs.txt manquant.')
 const text=decoder17.decode(await entries.get('Textes-alternatifs.txt')()).replace(/\r\n?/g,'\n')
 const author=text.match(/^Crédit suggéré — (.+)$/m)?.[1].trim(),origin=text.match(/^Provenance — (.+)$/m)?.[1].trim()
 need17(author&&origin,'Crédit ou provenance manquants.')
 const rows=[],used=new Set()
 for(const m of text.matchAll(/^(p(?:0|[1-9]\d{0,5})) · ([\w-]+\.png)\n([^\n]+)$/gm)){
  const [,key,name,alt]=m
  need17(entries.has(name)&&!used.has(name)&&!used.has(key)&&alt.trim(),'Correspondance absente ou répétée · '+key)
  used.add(name);used.add(key)
  rows.push({key,name,alt:alt.trim(),read:entries.get(name)})
 }
 need17(rows.length===count-1,'Il faut une correspondance et un texte alternatif pour chaque PNG.')
 return {author,origin,rows}
}
// Normalisation sans réencodage des PNG du lot, identique à galerie20.php.
function png17(raw){
 const d=new DataView(raw.buffer,raw.byteOffset,raw.byteLength)
 need17(raw.length>44&&d.getUint32(0)===0x89504e47&&d.getUint32(4)===0x0d0a1a0a&&d.getUint32(8)===13&&d.getUint32(12)===0x49484452,'PNG illisible.')
 const w=d.getUint32(16),h=d.getUint32(20)
 need17(w&&h&&Math.max(w,h)<=1536&&raw[24]===8&&[2,6].includes(raw[25])&&!raw[26]&&!raw[27]&&!raw[28],'PNG RVB 8 bits non entrelacé, 1536 px maximum.')
 let p=8,done=false,len=0
 const parts=[]
 while(p+12<=raw.length){
  const n=d.getUint32(p),end=p+12+n
  need17(end<=raw.length&&d.getUint32(end-4)===crc17(raw.subarray(p+4,end-4)),'Bloc PNG invalide.')
  const tag=String.fromCharCode(...raw.subarray(p+4,p+8))
  if(tag==='IDAT'){parts.push(raw.subarray(p+8,end-4));len+=n}
  else if(tag==='IEND'){need17(!n&&end===raw.length);done=true;break}
  else if(p!==8)need17((raw[p+4]&32)&&!['acTL','tRNS'].includes(tag),'PNG animé ou mode de transparence non pris en charge.')
  p=end
 }
 need17(done&&len>0&&len+57<=1900000,'PNG incomplet ou trop lourd pour le lot. Utilise le dépôt individuel.')
 const a=new Uint8Array(len+12),v=new DataView(a.buffer)
 v.setUint32(0,len);v.setUint32(4,0x49444154)
 let j=8
 for(const part of parts){a.set(part,j);j+=part.length}
 v.setUint32(j,crc17(a.subarray(4,j)))
 return new Blob([raw.subarray(0,33),a,raw.subarray(-12)],{type:'image/png'})
}
async function check17(r,items){
 if(r.meta){
  const found=Object.values(items).find(v=>v.id==='img-fr-'+r.meta.code)
  const c=garage19[r.meta.code]
  need17(found&&c?['mot','sens','genre','reponse','exemple','scene'].every(k=>c[k]===r.meta[k]):!found&&!c,'Correspondance à vérifier. Aucune modification.')
  if(found)r.key=found.objet
  else r.fresh=true
 }else if(+r.key.slice(1)>=10)need17(items[r.key]?.id==='img-fr-'+r.name.substring(0,3),'Ancienne référence différente.')
 const item=r.fresh?{description:r.meta.description,versions:[]}:items[r.key]
 need17(item&&(r.meta||item.description===data.pics[data.picKeys.indexOf(r.key)]?.[0]),'Fiche inconnue ou catalogue différent.')
 r.id=item.id;r.rev=item.rev;r.title=item.description
 const raw=await r.read()
 if(r.meta)need17(await digest15(new Blob([raw]))===r.meta.sha256,'Image différente du manifeste.')
 r.blob=png17(raw)
 const bitmap=await createImageBitmap(r.blob)
 bitmap.close()
 r.hash=await digest15(r.blob)
 r.done=item.versions.some(v=>v.hash===r.hash)
 r.selected=!r.done&&!item.versions.length
 r.state=r.fresh?'Nouvelle fiche et carte à créer':r.done?'Déjà déposée':item.fichier?'Choix protégé · nouvelle proposition possible':item.versions.length?'Fiche déjà illustrée · vérifie la proposition':'Prête'
}
async function submit17(r,author,origin){
 const form=new FormData()
 for(const [k,val] of Object.entries({id:r.id,rev:r.rev,auteur:author,source:origin,alt:r.alt}))form.append(k,val)
 form.append('image',r.blob,'image.png')
 if(r.meta)form.append('style','Jouet 3D')
 if(r.fresh)form.append('nouvelle',JSON.stringify(r.meta))
 const result=await request16('deposer',r.fresh?'p0':r.key,form)
 r.key=result.key
 need17(result.items[r.key]?.versions.some(v=>v.hash===r.hash&&v.alt===r.alt&&v.author===author&&v.origin===origin),'Dépôt à vérifier dans la Galerie.')
 return result
}
const zipDialog17=document.createElement('dialog')
zipDialog17.id='zip17'
zipDialog17.setAttribute('aria-label','Importer un ZIP Galerie')
document.body.append(zipDialog17)
const style17=document.createElement('style')
style17.textContent=`
#zip17{width:min(820px,96vw);background:#faf9ff}
#zip17 .section17{padding:18px;display:grid;gap:12px}
#zip17 header,#zip17 footer{position:sticky;z-index:2;padding:14px 18px;background:linear-gradient(115deg,#eae5ff,#ffeaf5)}
#zip17 header{top:0}#zip17 footer{bottom:0;background:#fff;border-top:1px solid #e6def9}
#zip17 h2,#zip17 p{margin:0}#zip17 small{display:block;overflow-wrap:anywhere}
#zip17 article{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:center;gap:14px;padding:12px;border:1px solid #e4dff8;border-radius:20px;background:white}
#zip17 article:has(input:checked){border-color:#a693f9;background:#f4f1ff}
#zip17 article img{width:100%;border-radius:16px}
#zip17 input[type=checkbox]{accent-color:#7449dc;width:18px;height:18px;vertical-align:middle}
#zip17 .field{width:100%;font-size:15px;margin-top:5px}
#zip17 [data-state]{font-weight:800;color:#6743b2}
#zip17 progress{width:100%;height:8px;accent-color:#0a9e77}
@media(max-width:540px){#zip17 article{grid-template-columns:68px minmax(0,1fr);gap:8px}#zip17 .section17{padding:10px}#zip17 header,#zip17 footer{padding:10px}#zip17 h2{font-size:19px}}
`
document.head.append(style17)
let batch17=null,busy17=false,stop17=false
zipDialog17.addEventListener('cancel',e=>{if(busy17)e.preventDefault()})
zipDialog17.addEventListener('close',()=>{
 for(const r of batch17?.rows||[])if(r.url)URL.revokeObjectURL(r.url)
 batch17=null;zipDialog17.replaceChildren();if(needs19)location.reload()
})
window.addEventListener('beforeunload',event=>{if(busy17){event.preventDefault();event.returnValue=''}})
function zipButton17(){
 return '<label class="btn primary" style="position:relative;cursor:pointer">'+ic('img')+' Importer un ZIP<input aria-label="Importer un ZIP" style="position:absolute;inset:0;opacity:0;width:100%;cursor:pointer" type="file" accept=".zip,application/zip" onchange="open17(this)"></label>'
}
async function open17(el){
 const file=el.files[0];el.value=''
 if(!file||demo||busy17||writing16||zipDialog17.open)return
 if(loading16)return toast('Attends la fin du chargement de la Galerie.')
 busy17=true
 zipDialog17.innerHTML='<div class="section17"><h2>📦 Lecture du ZIP</h2><p id="reading17" role="status">Vérification locale…</p><progress id="progress17"></progress></div>'
 zipDialog17.showModal()
 try{
  batch17=await zip17(file)
  const out19=await request16('liste',0);gallery16=media20(out19.items,data.picKeys,'p');garage19=out19.cards
  const meter=$('#progress17');meter.max=batch17.rows.length
  for(const [j,r] of batch17.rows.entries()){
   $('#reading17').textContent=r.name
   try{
    await check17(r,out19.items)
    r.url=URL.createObjectURL(r.blob)
   }catch(e){r.invalid=true;r.state='Ignorée · '+e.message}
   delete r.read
   meter.value=j+1
  }
  render17()
 }catch(e){
  zipDialog17.innerHTML='<div class="section17"><h2>ZIP non importé</h2><p>'+esc(e.message)+'</p><small>Utilise le ZIP Galerie contenant les PNG et galerie.json ou Textes-alternatifs.txt à la racine. Aucune écriture.</small>'+btn('Fermer','zipDialog17.close()')+'</div>'
 }finally{busy17=false}
}
function render17(){
 const {author,origin,rows}=batch17
 zipDialog17.innerHTML='<header><h2>🎨 Importer mes illustrations</h2><small>Vérifie chaque correspondance. Les propositions restent privées et tes choix sont conservés.</small></header>'+
 '<div class="section17" id="fields17"><label>Auteur ou créateur<input class="field" id="author17" value="'+esc(author)+'"></label><label>Provenance<input class="field" id="origin17" value="'+esc(origin)+'"></label>'+
 '<small>Les fiches déjà illustrées sont décochées. Coche-les pour y ajouter une variante. Un doublon exact est ignoré.</small>'+
 rows.map((r,j)=>'<article id="line17-'+j+'">'+(r.url?'<img alt="" src="'+r.url+'">':'<b>⚠</b>')+
 '<div><label><input type="checkbox" '+(r.selected?'checked ':'')+(r.invalid||r.done?'disabled ':'')+'onchange="summary17()"> <b>'+esc(r.title||r.key)+'</b></label><small>'+esc(r.key+' · '+r.name)+'</small>'+(r.meta?'<details><summary>'+esc(r.meta.reponse+' · '+r.meta.scene)+'</summary>'+esc(r.meta.sens)+'<br>'+esc(r.meta.exemple)+'</details>':'')+'<textarea aria-label="Texte alternatif '+r.key+'" class="field" rows="2" '+(r.done||r.invalid?'disabled':'')+'>'+esc(r.alt)+'</textarea><small data-state>'+esc(r.state)+'</small></div></article>').join('')+
 '</div><footer><div id="report17" role="status"></div><div class="rflex" id="actions17"></div></footer>'
 summary17()
}
function line17(j){return $('#line17-'+j)}
function pending17(){
 return batch17.rows.map((r,j)=>j).filter(j=>line17(j).querySelector('input').checked&&!batch17.rows[j].done&&!batch17.rows[j].invalid)
}
function summary17(prefix=''){
 const n=pending17().length,rows=batch17.rows,done=rows.filter(r=>r.done).length
 $('#report17').textContent=prefix+n+' sélection(s) · '+rows.filter(r=>r.fresh&&!r.done&&!r.invalid).length+' à créer · '+rows.filter(r=>!r.fresh&&!r.done&&!r.invalid).length+' propositions · '+done+' en base · '+rows.filter(r=>r.invalid).length+' à vérifier'
 $('#actions17').innerHTML=(n?btn('Importer la sélection ('+n+')','send17()','primary'):'')+btn('Rapport','report19()')+btn(needs19?'Recharger les Coulisses':'Fermer','zipDialog17.close()')
}
async function send17(){
 if(busy17||demo||writing16)return
 const chosen=pending17(),author=$('#author17').value.trim(),origin=$('#origin17').value.trim()
 const valid=(v,n)=>v&&new TextEncoder().encode(v).length<=n
 if(!chosen.length)return
 if(!valid(author,64)||!valid(origin,500)){summary17('Crédit ou provenance vide ou trop long. ');return}
 for(const j of chosen){
  const r=batch17.rows[j];r.alt=line17(j).querySelector('textarea').value.trim()
  if(!valid(r.alt,800)){summary17('Vérifie le texte alternatif de '+r.name+'. ');line17(j).scrollIntoView({block:'center'});return}
 }
 busy17=writing16=true;stop17=false
 $('#fields17').inert=true
 $('#actions17').innerHTML=btn('Arrêter après cette image','stop17=true')
 let success=0,error=''
 try{
  await chain12
  for(const j of chosen){
   if(stop17)break
   const r=batch17.rows[j],line=line17(j)
   $('#report17').textContent=(success+1)+' / '+chosen.length+' · '+r.name
   try{
    const result=await submit17(r,author,origin)
    gallery16=media20(result.items,data.picKeys,'p')
    r.ref=result.ref;if(r.fresh)needs19=true
    r.done=true;success++
    const input=line.querySelector('input');input.checked=false;input.disabled=true
    line.querySelector('textarea').disabled=true
    line.querySelector('[data-state]').textContent='✓ Déposée · réf. '+result.ref
   }catch(e){
    error=r.name+' · '+e.message+' Ferme puis rouvre le ZIP pour vérifier et reprendre. '
    line.querySelector('[data-state]').textContent=error
    break
   }
  }
 }finally{
  busy17=writing16=false
  $('#fields17').inert=false
  if(page===4&&!demo&&!needs19)draw16()
  summary17(error||(stop17?'Arrêt demandé. ':'')+success+' dépôt(s) confirmé(s). ')
 }
}

let only19=false,garage19={},needs19=false,round19=[],pos19=0,score19=0,answered19=false

function report19(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(batch17.rows.map((r,j)=>({image:r.name,code:r.meta?.code,fiche:r.key,etat:line17(j).querySelector('[data-state]').textContent,reference:r.ref})),null,2)],{type:'application/json'}))
 a.download='TQG-rapport-Galerie.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function launch19(){return demo?'':btn('▶ Jouer','start19()','primary')}
async function start19(i=-1){
 if(demo)return
 try{
  const out=await request16('liste',0)
  gallery16=media20(out.items,data.picKeys,'p')
  enter(menu20)
  if(i>=0)playScene19(-1,i);else menu20()
 }catch(e){toast(e.message)}
}
function menu20(){
 box('🎲 '+title20,'<div class="stack">'+btn('Tout jouer · '+C.length+' cartes','playScene19(-1)','primary')+S.map((s,i)=>btn(esc(s[0]+' · '+s[1])+' · '+members20(i).length,'playScene19('+i+')')).join('')+'</div>')
}
function playScene19(i,one=-1){
 round19=C.map((c,n)=>n).filter(n=>one>=0?n===one:i<0||group20(n)===i)
 pos19=score19=0;show19()
}
function replay20(){pos19=score19=0;show19()}
function show19(){
 answered19=false
 if(pos19===round19.length)return box('Partie terminée','<section class="quiz20"><figure><h2>🏆 '+score19+' / '+pos19+'</h2></figure>'+btn('Rejouer','replay20()','primary')+btn('Choisir une scène','menu20()')+'</section>')
 const n=round19[pos19],c=word(n),s=S[group20(n)],p=data.pics.findIndex(r=>r[3]===c.id)
 const row=gallery16?.['p'+p],v=row?.versions.find(v=>v.hash===row.fichier)||row?.versions[0]
 box(title20,'<section class="quiz20"><div class="between">'+btn('← Scènes','menu20()')+'<b>'+(pos19+1)+' / '+round19.length+'　★ '+score19+'</b></div><div class="track20"><i style="width:'+100*(pos19+1)/round19.length+'%"></i></div><small>'+esc(s[0]+' · '+s[1])+'</small><figure>'+
 (v?'<img alt="'+esc(c.w)+'" src="'+url16(p,v.hash)+'">':'')+'<h2>'+esc(c.w)+'</h2></figure><details><summary>Définition</summary>'+esc(c.d)+'</details><div id="reply19" aria-live="polite"><div class="pair20">'+btn('Masculin','answer19(0)')+btn('Féminin','answer19(1)')+'</div></div></section>')
}
function answer19(f){
 if(answered19)return
 answered19=true
 const c=word(round19[pos19++]),ok=c.genre===(f?'F':'M')
 if(ok)score19++
 $('#reply19').innerHTML='<div class="result20 '+(ok?'':'wrong')+'"><b>'+(ok?'✨ Bravo ! ':'À retenir · ')+esc(c.a)+'</b><p>'+esc(c.x[0][2])+'</p>'+btn(pos19===round19.length?'Voir mon score':'Suivant →','show19()','primary')+'</div>'
}

function galerie(){
 if(demo)return demoGallery16()
 draw16()
 if(!loading16&&!writing16)load16()
}
async function load16(){
 if(loading16||writing16||demo)return
 loading16=true
 try{
  const out=await request16('liste',0),items=media20(out.items,data.picKeys,'p');garage19=out.cards
  if(!data.pics.every((p,i)=>items['p'+i]?.description===p[0]))throw Error('Catalogue différent. Recharge les Coulisses.')
  gallery16=items
  if(page===4&&!demo)draw16()
  if(page===5&&!demo&&tabR===0)obs()
  if(dlg.open&&!demo&&$('#wait16'))view16(Number($('#wait16').dataset.i))
 }catch(e){if(!demo){toast(e.message);for(let id of ['#wait16','#status16'])if($(id))$(id).textContent=e.message}}
 finally{loading16=false}
}
function draw16(){
 const rows=data.pics.map((p,i)=>gallery16?.['p'+i])
 const count=rows.filter(r=>r?.fichier).length
 main.innerHTML=controls()+head('Galerie','Mes illustrations privées · '+count+' sur '+rows.length+' retenues')+
 '<div class="rflex">'+zipButton17()+'<select id="filter16" aria-label="État des illustrations" class="field" onchange="filter16=this.value;draw16()"><option value="">Toutes les illustrations</option><option value="prevue">À illustrer</option><option value="brouillon">À choisir</option><option value="validee">Retenues</option></select>'+btn('Actualiser','load16()')+'<small id="status16" role="status">'+(gallery16?'':'Connexion à la Galerie…')+'</small></div><div class="grid">'+
 data.pics.map(([d,w],i)=>{
  const row=rows[i],v=row?.versions.find(v=>v.hash===row.fichier)||row?.versions[0]
  
  if(filter16&&row?.statut!==filter16)return ''
  return '<button class="tile scene" onclick="picture('+i+')"><div class="art" style="--light:'+(row?.fichier?'#dcfff2;--dark:#b2eada':'#ffe6f1;--dark:#dfd7ff')+'">'+(v?img16(i,v,'pic'):'<div>'+ic('img')+' Ajouter</div>')+'</div><div class="caption"><h3>'+esc(d)+'</h3><small>'+esc(w)+'</small><small style="display:block">'+(row?.fichier?'★ Retenue':v?'À choisir':'À illustrer')+(v?' · '+row.versions.length+' image'+(row.versions.length>1?'s':''):'')+'</small>'+mark('p'+i)+'</div></button>'
 }).join('')+'</div>'
 $('#filter16').value=filter16
 if(!$('.grid .tile'))$('#status16').textContent='Aucune illustration pour ce filtre.'
}
function picture(i){
 if(demo)return demoPicture16(i)
 enter(picture,i);seen('p'+i)
 if(!gallery16||loading16){box(data.pics[i][1],'<p id="wait16" data-i="'+i+'">Lecture des illustrations…</p>'+btn('Réessayer','load16()'));load16();return}
 view16(i)
}
function view16(i){
 const [desc,word,context,c]=data.pics[i],j=C.findIndex(r=>r.id===c),row=gallery16['p'+i]
 serial16++
 const versions=row.versions.map((v,n)=>{
  const picked=row.fichier===v.hash
  return '<div class="g16 '+(picked?'chosen16':'')+'"><b>'+(picked?'★ Retenue':'Proposition')+' · '+v.w+' × '+v.h+'</b>'+img16(i,v)+
  '<small>'+esc(v.author)+' · '+esc(v.origin)+'</small><label>Texte alternatif<textarea maxlength="190" class="field" id="alt16-'+n+'">'+esc(v.alt)+'</textarea></label>'+
  '<div class="rflex">'+btn('Corriger le texte','save16('+i+','+n+',1)')+btn(picked?'Retirer le choix':'Retenir','save16('+i+','+n+',2)',picked?'':'primary')+
  (picked?'':btn('Effacer','save16('+i+','+n+',3)','pink16'))+'</div><a download="TQG-p'+i+'-'+v.hash.slice(0,10)+'.png" href="'+url16(i,v.hash)+'">Télécharger le PNG</a></div>'
 }).join('')
 box(word,badge('p'+i)+'<div id="panel16" data-i="'+i+'"><p class="lead">'+esc(desc)+'</p><p>'+esc(context)+'</p>'+
 '<div class="g16"><b>🎨 Ajouter une proposition</b><label>PNG, JPEG ou WebP · 12 Mo maximum<input type="file" class="field" accept="image/png,image/jpeg,image/webp" onchange="preview16(this)"></label>'+
 '<small role="status" id="note16">Une copie PNG privée sera créée. Ton fichier source reste chez toi.</small><div class="stack" id="upload16" style="display:none"><img id="preview16" alt="Aperçu de la proposition"><label>Texte alternatif<input class="field" maxlength="190" id="desc16" value="'+esc(desc)+'"></label><label>Auteur ou créateur<input class="field" maxlength="64" id="author16" placeholder="Nom ou pseudonyme"></label><label>Provenance<input class="field" id="origin16" maxlength="120" placeholder="Photo personnelle, dessin, génération…"></label>'+btn('Déposer dans ma galerie','save16('+i+',-1,0)','primary')+'</div></div>'+
 '<div class="g16cols">'+versions+'</div>'+(j>=0?btn('Fiche du mot','fiche('+j+')'):'<small>Fiche témoin du patrimoine.</small>')+'</div>')
}
async function preview16(input){
 const f=input.files[0],ticket=++serial16,box=$('#upload16'),note=$('#note16')
 box.style.display='none';box.blob=null
 if(!f)return
 let bitmap
 try{
  if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>12000000)throw Error('Choisis un PNG, JPEG ou WebP de 12 Mo maximum.')
  note.textContent='Préparation du PNG…'
  bitmap=await createImageBitmap(f)
  if(bitmap.width*bitmap.height>40000000)throw Error('Image trop grande. Limite de 40 mégapixels.')
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  let side=1536,blob
  do{
   const ratio=Math.min(1,side/Math.max(bitmap.width,bitmap.height))
   canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio))
   ctx.imageSmoothingQuality='high';ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
   blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
   side=Math.floor(side*.8)
  }while(blob&&blob.size>1900000&&side>=400)
  if(ticket!==serial16||!box.isConnected)return
  if(!blob||blob.size>1900000)throw Error('Réduis les dimensions de l’image.')
  box.blob=blob
  $('#preview16').src=canvas.toDataURL('image/png')
  note.textContent='Aperçu local · '+canvas.width+' × '+canvas.height+' · '+Math.ceil(blob.size/1000)+' Ko · vérifie la description avant dépôt.'
  box.style.display='grid'
 }catch(e){note.textContent='Import impossible. '+e.message}
 finally{bitmap?.close()}
}
async function save16(i,n,action){
 if(demo||writing16||loading16)return
 const panel=$('#panel16'),row=gallery16['p'+i],v=row.versions[n],note=$('#note16')
 if(!panel||panel.dataset.i!==String(i))return
 const op=['deposer','texte',row.fichier===v?.hash?'retirer':'choisir','effacer'][action]
 let b={id:row.id,rev:row.rev,hash:v?.hash}
 if(action&&$('#upload16').blob&&!confirm('Cette action fermera l’aperçu local non déposé. Continuer ?'))return
 if(action===2&&row.fichier&&row.fichier!==v.hash&&!confirm('Remplacer le choix actuel ? Les deux propositions resteront disponibles.'))return
 if(action===3&&!confirm('Effacer cette proposition de la Galerie ? Le fichier privé sera supprimé si aucune autre fiche ne l’utilise.'))return
 if(action===2&&$('#alt16-'+n).value.trim()!==v.alt)return toast('Clique sur Corriger le texte avant de modifier le choix.')
 if(action===1)b.alt=$('#alt16-'+n).value.trim()
 if(!action){
  const blob=$('#upload16').blob
  if(!blob)return
  b=new FormData()
  for(const [k,val] of Object.entries({id:row.id,rev:row.rev,alt:$('#desc16').value.trim(),auteur:$('#author16').value.trim(),source:$('#origin16').value.trim()})){
   if(!val){note.textContent='Renseigne le texte alternatif, l’auteur et la provenance.';return}
   b.append(k,val)
  }
  b.append('image',blob,'image.png')
 }
 writing16=true
 panel.inert=true
 note.textContent='Enregistrement privé…'
 try{
  await chain12
  const result=await request16(op,i,b)
  gallery16=media20(result.items,data.picKeys,'p')
  if(!demo&&page===4)draw16()
  const msg=result.reste?'Nettoyage disque incomplet · vérifie les fichiers .pending.':result.partage?'Retirée ici, conservée sur l’autre fiche.':['✓ Image déposée','✓ Texte corrigé',op==='choisir'?'★ Illustration retenue':'Choix retiré','Image effacée'][action]
  if(!demo&&dlg.open&&panel.isConnected){view16(i);$('#note16').textContent=msg+' · Réf. '+result.ref}
  else toast(msg)
 }catch(e){panel.inert=false;note.textContent=e.message+' · Actualise pour vérifier.';note.scrollIntoView({block:'center'});toast(e.message)}
 finally{writing16=false}
}

function demoGallery16(){main.innerHTML=controls()+head('Galerie',data.pics.length+' illustrations à préparer · clique pour essayer une image.')+'<div class="grid">'+data.pics.map(([d,w,s,c],i)=>'<button class="tile scene" onclick="picture('+i+')"><div class="art" style="--light:#eee4ff;--dark:#d6e8ff">'+(db.pics[i]?'<img class="pic" src="'+db.pics[i]+'">':'<div style="opacity:.65">'+ic('img')+' Ajouter</div>')+'</div><div class="caption"><h3>'+esc(d)+'</h3><small>'+esc(w)+'</small>'+mark('p'+i)+'</div></button>').join('')+'</div>'}
function demoPicture16(i){enter(picture,i);seen('p'+i);let [d,w,s,c]=data.pics[i],j=C.findIndex(r=>r.id===c);box(w,badge('p'+i)+'<p class="lead">'+esc(d)+'</p><p>'+esc(s)+'</p>'+(db.pics[i]?'<img class="pic" src="'+db.pics[i]+'">'+btn('Retirer cette image','removePic('+i+');save();closeBox();galerie()'):'')+'<label>Essayer une image locale (400 Ko max.)<input class="field" type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadPic(this,'+i+')"></label><small id="warning"></small>'+(j>=0?btn('Fiche du mot','fiche('+j+')'):'<small>Fiche témoin du patrimoine.</small>'))}
function uploadPic(el,i){let f=el.files[0];if(!f)return;if(f.size>400000||!['image/png','image/jpeg','image/webp'].includes(f.type))return $('#warning').textContent='Choisis une image PNG, WEBP ou JPEG de moins de 400 Ko.';let r=new FileReader;r.onload=()=>{if(demo)changed('p'+i,'Image précédente','Nouvelle image');db.pics[i]=r.result;save();closeBox();galerie();toast(persist?'Image ajoutée ici':'Image gardée en mémoire seulement')};r.readAsDataURL(f)}
function baseObs(){let a=all(),n=Object.keys(db.ed).length;main.innerHTML=head('Observatoire','La situation '+scope+' en un coup d’œil')+'<div class="grid">'+[[C.length,'mots jouables',1],[count(),'exemples',2],[demo?Object.keys(db.pics).length+' / 10':gallery16?Object.values(gallery16).filter(r=>r.fichier).length+' / '+data.pics.length:'…',demo?'images locales':'illustrations retenues',4],[n,'fiches modifiées',6]].map(([v,s,p])=>'<button class="panel" onclick="go('+p+')"><strong class="big">'+v+'</strong>'+s+'</button>').join('')+'</div><div class="two group"><div class="panel stack"><h3>Le genre par scène</h3><small>Rose • féminin &nbsp; Bleu • masculin</small>'+S.map((s,i)=>'<button class="between" onclick="scene('+i+')">'+esc(s[0])+' · '+esc(s[1])+' <span class="dots">'+members20(i).map(c=>'<i class="'+(f(c)==='mas'?'m':'')+'"></i>').join('')+'</span></button>').join('')+'</div><div class="panel"><h3>'+(scope==='13.06'?'Nos six cartes réintégrées':'Quelques mots à essayer')+'</h3><p class="quiet">Les articles, pronoms et accords aident à mémoriser le genre.</p><div class="stack group">'+(scope==='13.06'?['02A','04C','07A','08E','08F','10F'].map(k=>a.findIndex(c=>c.id===k)).filter(i=>i>=0):a.slice(0,6).map((_,i)=>i)).map(i=>line(i)).join('')+'</div></div></div>'}
function diff(){main.innerHTML=controls()+head('Diffusion',''+payload.publications+' publications en base · Export local. Rien n’est envoyé au Labo.')+'<div class="two"><div class="panel stack"><div class="cover" style="background:#edeaff"><div>'+sprite(15)+'</div><h2>'+esc(title20)+'</h2><p>'+C.length+' mots · '+count()+' exemples</p></div><p>Le fichier JSON contient les fiches et les exemples actuels, sans les prises vocales ni les images d’essai.</p>'+btn(ic('save')+'Exporter le corpus JSON','download()','primary')+btn(ic('play')+'Essayer une carte','tryCard(idx)')+'</div><div class="panel"><h2>Mes modifications</h2><div class="stack group">'+(Object.keys(db.ed).map(i=>line(+i)).join('')||'<p class="quiet">Tu n’as encore modifié aucune fiche.</p>')+goBtn(2,'Ouvrir l’atelier')+'</div></div></div>'}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({situation:scope,scenes:S,cartes:all(),demonstration:demo,etats:db.states,journal:db.logs,minutes:db.minutes},null,2)],{type:'application/json'}));a.download='TQuelGenre-'+scope+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function tryCard(i){if(!demo)return start19(i);enter(tryCard,i);let c=word(i);box('Essai sans score',badge('c'+i)+'<div class="cover" style="background:#eef1ff"><div>'+sprite(group20(i))+'</div><h2>'+esc(c.w)+'</h2><p>'+esc(c.x[0][2])+'</p></div><div class="row">'+btn('Féminin','answer('+i+',0)','fem grow')+btn('Masculin','answer('+i+',1)','mas grow')+'</div><div id="answer"></div>'+btn('Autre carte','tryCard('+(i+1)%C.length+')'))}
function answer(i,b){let c=word(i);$('#answer').innerHTML=(+(f(c)==='mas')===b?'Bravo ! ':'À retenir · ')+tag(c)}
// TQG-PED-015 · Guide indépendant de la navigation et du journal de relecture.
const helpRelease='TQG-PED-028'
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
 'Choisis un univers puis une situation. Dans la situation active, ouvre une scène et clique sur un mot pour lire ses exemples. Le cœur garde la scène en favori dans cet onglet.',
 'Filtre par mot, genre ou état. Dans la liste, la couleur indique où tu en es. Ouvre la fiche pour changer son état. Chaque exemple et la définition ont leur propre pastille.',
 'Ouvre une fiche et choisis <b>Modifier</b>. Change la définition ou une phrase, utilise <b>En premier</b> pour choisir l’exemple principal, puis <b>Enregistrer</b>. Attends la confirmation MySQL. Retirer un exemple le laisse dans les anciennes versions. Revenir à la fiche originale prépare un brouillon à enregistrer.',
 '<b>Calibrer</b> · Autorise le micro, choisis son nom puis lance les trois mesures. Écoute les deux versions et valide pour mémoriser le gain sur ce navigateur. Au retour, autorise le micro puis lance Test rapide. Son et profil permet de choisir le gain manuel ou une cible RMS adaptée à chaque prise. Vérifie les consonnes si tu coupes les silences. Une entrée saturée demande une nouvelle prise. Retravailler repart de l’original. Le dépôt conserve les rendus distincts. Retenir concerne toute la prise.<br><br><b>Stockage</b> · Sous les deux lecteurs, choisis les deux WAV, le traité seul, l’original seul ou ZI. Le choix peut être mémorisé sur ce navigateur. Avec ZI, ouvre le Studio sur ton PC et sélectionne ton dossier dans Chrome ou Edge. L’original et sa fiche JSON y sont vérifiés avant le dépôt du traité. Dans Mes prises, Archiver l’original sur ZI permet aussi de déplacer un ancien original ayant un rendu. Vérifie le dossier et confirme le retrait après copie. Sans rendu, utilise d’abord Retravailler. Écouter sur ZI vérifie et lit le WAV local. Effacer agit uniquement sur les fichiers du serveur.<br><br>Choisis Naturel ou Lent et le texte à lire. Clique sur Enregistrer ma voix, autorise le micro, parle puis clique sur Arrêter. Écoute et clique sur <b>Déposer dans ma bibliothèque</b>. Pour remplacer un essai, relance le micro. Tu peux aussi importer tes propres WAV (mono ou stéréo, 18 Mo, 45 s maximum, convertis en mono 48 kHz sauf WAV natifs). En cas de refus, télécharge le WAV avant de quitter la page. Rouvre le même texte et le même débit, clique sur Importer un WAV puis dépose la prise. Les WAV natifs sont conservés sans réencodage. Télécharge la prise locale en cas de panne.<br><br>Après dépôt, clique sur Original ou Rendu puis Retenir. Une seule prise est retenue par débit. Retirer le choix conserve le fichier. Dans Mes prises, <b>Effacer</b> supprime définitivement la prise et tous ses rendus après confirmation. Pour une prise retenue, retire d’abord le choix. La pastille concerne le texte. Le filtre À écouter affiche les textes enregistrés sans prise retenue. Prochain à enregistrer suit tes filtres. En démo, les essais restent locaux. Le catalogue conserve les textes de départ.',
 '<b>Changer de situation</b> · Utilise Situation active dans chacun des sept espaces. Les situations sans carte restent dans l’Atlas. Le suivi et les exports concernent la sélection. Les minutes de travail et les sons partagés restent communs. Clique sur Jouer pour choisir une scène ou toute la série.<br><br><b>Importer un ZIP</b> · Dans Galerie, choisis directement le ZIP Jouet 3D. Le navigateur lit galerie.json ou les textes de la 017. Chaque nouvelle carte est créée avec son image. Après import, recharge les Coulisses et choisis Jouer dans la Galerie ou l’Atelier. Vérifie les vignettes, les fiches, le crédit et la provenance. Corrige les textes puis clique sur Importer la sélection. Les fiches déjà illustrées sont décochées. Les doublons exacts sont ignorés. Après une coupure, rouvre le ZIP. Les dépôts confirmés restent en base. Retenir reste un choix manuel.<br><br><b>Galerie privée</b> · Ouvre une fiche et choisis un PNG, JPEG ou WebP de 12 Mo maximum. Vérifie le texte alternatif, ajoute le crédit et la provenance puis clique sur Déposer dans ma galerie. Une copie PNG de 1536 px maximum sur le grand côté est enregistrée. Conserve la source. Compare les propositions et clique sur <b>Retenir</b>. Retirer le choix garde les images. Pour modifier une description, utilise Corriger le texte. Effacer retire une proposition non retenue. Un PNG partagé reste disponible ailleurs. Les filtres À illustrer, À choisir et Retenues sont indépendants des pastilles de relecture. Aucune publication automatique. En démo, les essais de moins de 400 Ko restent locaux.',
 'Compare les cartes vues et validées dans <b>Mon corpus</b>. Dans <b>Mon activité</b>, choisis une période puis Jour, Semaine, Mois ou Année. Ouvre une date du calendrier pour retrouver les gestes de cette journée. La démo de six mois reste indépendante de ton journal.',
 'Exporte un fichier JSON avec les fiches, états, notes et statistiques. Garde ce fichier privé. Il ne contient ni sons ni images. Rien n’est publié dans le jeu.'
]
function guideRows(rows){
 return rows.map(([a,b])=>'<div class="gline"><span>'+a+'</span><span>'+b+'</span></div>').join('')
}
function guideIntro(){
 const room=rv.open?'Relecture':overlay?.[0]===fiche?'Fiche du mot':N[page]
 const tip=rv.open?'Écris ta note puis clique sur un état pour la conserver.':overlay?.[0]===fiche?'La pastille tout en haut concerne le mot. Celle d’une phrase ne concerne que cette phrase.':guideRooms[page]
 return `<div class="try"><h3>📚 Collections · 028</h3><p>Ouvre une vignette dans la Bibliothèque ou clique sur Besoins lexicaux pour repérer les noms partagés. Déplie un nom pour comparer les exemples. Enregistre tes changements dans MySQL. F1 ouvre le guide.</p><h3>🌱 Jardin · 025</h3><p>Croise Nature, Domaine et Lieux dans le Jardin. Le huitième espace ouvre toutes les situations dans un nouvel onglet. Clique sur Enregistrer dans MySQL après modification. Les liens du Jardin ont leur propre relecture.</p><h3>Le test du siphon</h3>
 <p>Dans le <b>Dictionnaire</b>, cherche « siphon » et ouvre <b>07A · un siphon</b>. En haut de la fiche, à gauche des flèches, <b>clique sur la pastille</b>. Son nom indique l’état actuel.</p>
 <p>Essaie ici, sans modifier la fiche ni ton journal.</p>
 <div class="rflex"><b>un siphon</b><button type="button" id="gChip" aria-expanded="false" aria-controls="gChoices" class="rv" style="${style(1)}"><i></i>Consulté ▾</button></div>
 <div id="gChoices" hidden><label>Note d’entraînement<input class="field" id="gNote" maxlength="160" placeholder="Vérifier cette tournure en contexte"></label>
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
 ['Interface',helpRelease+' · 30 décembre 2026'],
 ['Espace',demo?'Démo de six mois · essais en mémoire':'Personnel · '+esc(status12)],
 ['API de relecture',esc(payload.mission)],['Import ZIP','020 · import intelligent'],['Galerie',gallery16?'020 · catalogue chargé':'020 · catalogue non chargé'],['Studio',stock13?'015 · catalogue chargé':'015 · catalogue non chargé'],['Dernière réponse',esc(new Date(payload.utc).toLocaleString('fr-FR'))+' · réf. '+esc(payload.ref)],
 ['Corpus chargé',S.length+' scènes · '+C.length+' cartes · '+count()+' exemples'],
 ['Journal personnel',payload.book.logs.length+' événements en base']
 ])+'<p>Le Studio 015 conserve les WAV selon ton choix. Les originaux natifs sont copiés sans réencodage. La relecture utilise l’API 020. Le diagnostic 010 compare toujours les compteurs à l’import initial. Ils évoluent dès que tu travailles.</p>'
}
function guideTools(){
 return '<h3>Comment fonctionnent les Coulisses ?</h3>'+guideRows([
 ['Navigateur','HTML, CSS et JavaScript affichent les sept espaces, les pastilles et les graphiques.'],
 ['Galerie','Le navigateur prépare un PNG privé. PHP vérifie le fichier et MySQL conserve les crédits, les propositions et les choix.'],
 ['Micro','Web Audio et AudioWorklet capturent ta voix. Les fichiers déposés sont des WAV PCM mono 16 bits, stockés hors du site public.'],
 ['API PHP','PHP et PDO contrôlent les demandes et enregistrent les changements sur le serveur OVH.'],
 ['MySQL 8.4','Le schéma 009 conserve les versions, les décisions et le journal.'],
 ['Typographie','Nunito · © 2014 The Nunito Project Authors · <a href="OFL.txt" target="_blank" rel="noopener">SIL Open Font License 1.1 ↗</a>']
 ])+'<p>Pour consulter les versions exactes de PHP et MySQL, ouvre le <a href="diagnostic/" target="_blank" rel="noopener">diagnostic dans un autre onglet ↗</a>.</p>'
}
function helpBox(){
 if(guide.open||busy12||recorder)return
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
document.addEventListener('keydown',e=>{if(zipDialog17.open)return;
 if(e.key==='F1'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
  e.preventDefault();e.stopImmediatePropagation()
  if(!e.repeat){if(guide.open)guide.close();else helpBox()}
 }else if(guide.open)e.stopImmediatePropagation()
},true)
$('#help').title='Aide des Coulisses (F1)'

function settings(){enter(settings);box('Bonjour David !','<p>Lecture MySQL du '+new Date(payload.utc).toLocaleString('fr-FR')+' · Réf. '+esc(payload.ref)+'</p><p>'+payload.book.logs.length+' événements en base · '+payload.publications+' publications en cours.</p><p>Les fiches et décisions sont dans MySQL. Les images et WAV déposés restent privés sur le serveur. Les favoris et aperçus non déposés restent temporaires. La démo est isolée.</p>'+btn('Exporter les fiches','download()','primary')+btn('Relire la base','resetAll()')+'<a href="diagnostic/" target="_blank" rel="noopener">Diagnostic 010 ↗</a><small>TQG-PED-020 · '+scope+'</small>')}
function resetAll(){if(confirm('Relire la base et abandonner les brouillons ?'))location.reload()}
const labels=['À découvrir','Consulté','À revoir','Validé','Modifié depuis','À resoumettre à GPTouille'], sw=['#bcc1d4','#309bf2','#ff9a29','#16be92','#9b62ec','#ed528e'],ink=['#515977','#095cad','#964400','#00674c','#6433ac','#ac1758'],kinds={c:'Carte',d:'Définition',x:'Exemple',s:'Scène',p:'Illustration',a:'Texte audio',u:'Situation'},actions={view:'Consultations',first:'Premières lectures',ok:'Validations',edit:'Corrections',hold:'À revoir',ask:'À resoumettre',take:'Prises audio',image:'Images examinées',new:'Créations',pub:'Diffusions',undo:'Annulations',clear:'Remises à zéro',time:'Minutes actives',made:'Produits',checked:'Relus',released:'Diffusés'}
const day=t=>{let d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')},now=()=>Date.now(),dateOf=s=>new Date(s+'T12:00:00'),shift=(s,n)=>{let d=dateOf(s);d.setDate(d.getDate()+n);return day(d)},today=()=>day(now()),fr=s=>dateOf(s).toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}),stamp=t=>new Date(t).toLocaleString('fr-FR'),sum=a=>a.reduce((n,x)=>n+x,0),range=n=>Array.from({length:n},(_,i)=>i)
let real=db,demo=false,sandbox,items={},focusId='',undoList=[],tabR=0,mode='week',period='6',fromR='',toR='',series=['first','ok','take'],selectedDay='',reviewSet=[],filterD='',sortD='alpha',work={type:'c',state:'',gender:'',age:0,scene:'',sort:'natural',q:''},workOpen=false,task='',lastPulse=now(),lastAction=now(),session=now(),activeSeconds=0
function initBook(b){b.states??={};b.logs??=[];b.ed??={};b.pics??={};b.fav??=[];b.minutes??={}}
initBook(real)
const state=id=>db.states[id]?.s||0,txt=id=>items[id]?.title||id,style=s=>'--dot:'+sw[s]+';--deep:'+ink[s]+';--pale:'+sw[s]+'21',chip=s=>'<span class="rv" style="'+style(s)+'"><i></i>'+labels[s]+'</span>',badge=id=>'<button type="button" class="rv" data-r="'+id+'" style="'+style(state(id))+'" onclick="event.stopPropagation();editReview(this.dataset.r)"><i></i>'+labels[state(id)]+'</button>',mark=id=>'<span data-mark="'+id+'">'+chip(state(id))+'</span>'
function indexBook(){
 items={u0:{title:scope+' · '+title20}}
 S.forEach((s,j)=>items['s'+j]={title:s[1],j})
 all().forEach((c,i)=>{const a={i,j:group20(i),gender:f(c)}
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
 if(C.length<37)return toast('La démonstration nécessite 37 cartes.')
 if(pending12)return toast('Attends la confirmation de MySQL.')
 if(dirty12()&&!confirm('Abandonner la fiche non enregistrée ?'))return
 if(!canLeave13())return
 stopAudio();demo=!demo;let fresh=demo&&!sandbox
 db=demo?(sandbox??={}):real;initBook(db);indexBook();if(fresh)populate()
 undoList=[];trail.length=0;$('#prev').disabled=true;overlay=null;dlg.close();rv.close();workOpen=false;focusId='';only=false;idx=0;recordIndex=0;activeSeconds=0;lastPulse=now();session=now()
 page=5;tabR=demo?1:0;period='6';mode='week';selectedDay='';filterD='';render();scrollTo(0,0)
}
const idsOf=t=>Object.keys(items).filter(id=>!t||id[0]===t),cards=j=>idsOf('c').filter(id=>j==null||items[id].j===j),counts=ids=>labels.map((_,s)=>ids.filter(id=>state(id)===s).length)
function gauge(ids){let a=counts(ids);return '<div class="meter" title="'+a.map((n,s)=>n+' · '+labels[s]).join(' / ')+'">'+a.map((n,s)=>'<i style="width:'+100*n/(ids.length||1)+'%;background:'+sw[s]+'"></i>').join('')+'</div><small>'+a[3]+'/'+ids.length+' validées · '+(ids.length-a[0])+' vues</small>'}
function controls(){return chooser20()+'<div class="rbar"><div class="grow"><b>Ma relecture</b>'+gauge(cards())+'</div>'+btn('Relecture','openWork()')+btn('GPTouille · '+idsOf().filter(id=>state(id)===5).length,'requests()')+btn('Mes courbes','activity()','primary')+'</div>'}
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
 if(n>previousCount&&(n===C.length||cards(items[id]?.j).every(k=>state(k)===3)))celebrate(n===C.length?'Toutes les cartes sont validées !':'Scène entièrement validée !')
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
function sendList(){let a=document.createElement('a');a.download='TQG-'+(demo?'DEMO-':'')+'GPTouille.txt';a.href=URL.createObjectURL(new Blob(['TQuel Genre · '+scope+' · '+(demo?'DÉMONSTRATION':'Relecture')+'\nMerci de proposer des corrections pour ces éléments.\n\n'+reviewSet.map(id=>[id,kinds[id[0]],items[id].j!=null?S[items[id].j][1]:'',content(id),db.states[id]?.note||''].join('\n')).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function randomR(){let ids=(workOpen?reviewSet:cards().filter(id=>state(id)!==3));if(!ids.length)return toast('Tout est validé !');visit(ids[Math.floor(Math.random()*ids.length)])}
function visit(id){
 if(!items[id])return
 if(rv.open)rv.close()
 let i=+id.slice(1),o=items[id];switch(id[0]){
 case 'c':fiche(i,o.j);break
 case 's':scene(i);break
 case 'a':if(page!==3){if(dirty12())return toast('Enregistre la fiche avant de changer de texte.');recordIndex=i;go(3)}else chooseRec(i);break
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
 let n=counts(cards())[3],ex=counts(idsOf('x'))[3],secs=Math.round(sum(db.logs.map(e=>e.seconds||0))),sc=S.filter((_,i)=>cards(i).every(id=>state(id)===3))
 return '<div class="panel"><h2>Mes petites victoires ✦</h2>'+scores([[ds.length,'Jours actifs'],[best,'Jours consécutifs · record'],[sc.length+'/'+S.length,'Scènes validées'],[Math.round(secs/60)+' min','Prises cumulées'],[new Set(db.logs.filter(e=>e.a==='take'&&data.rec[+e.id.slice(1)]?.[3]==='mot').map(e=>e.id)).size,'Mots enregistrés']])+[[n,C.length,'Cartes de la situation'],[ex,1000,'Mille exemples validés'],[secs,3600,'Une heure de voix']].map(([a,b,l])=>'<div class="rpad">'+(a>=b?'🏆 ':'✦ ')+l+' · '+a+' / '+b+'<div class="meter"><i style="background:#13be98;width:'+Math.min(100,a/b*100)+'%"></i></div></div>').join('')+'<p>'+sc.map(s=>s[1]).join(' · ')+'</p></div>'
}
function report(){
 let ids=cards(),n=counts(ids)
 return '<div class="panel"><h2>'+esc(title20)+' · '+scope+'</h2>'+scores([[C.length-n[0],'Cartes vues'],[n[0],'À découvrir'],[n[3],'Validées'],[Math.round(n[3]/C.length*100)+' %','Validation']])+gauge(ids)+'<div class="rflex group">'+n.map((v,s)=>'<button class="rv" style="'+style(s)+'" onclick="byType(\'c\', '+s+')"><i></i>'+v+' '+labels[s]+'</button>').join('')+'</div><h3 class="group">Par contenu</h3>'+Object.entries(kinds).map(([k,l])=>{let a=counts(idsOf(k));return '<button class="rItem full" onclick="byType(\''+k+'\')"><b class="grow">'+l+'</b><small>'+a[3]+' validé(s) · '+a[0]+' à découvrir sur '+sum(a)+'</small></button>'}).join('')+'<h3 class="group">Les '+S.length+' scènes</h3><div class="two group">'+S.map((s,i)=>'<button class="rpad" onclick="scene('+i+')">'+esc(s[1])+gauge(cards(i))+'</button>').join('')+'</div></div>'
}
function byType(type,state=''){work={...work,type,state,scene:'',gender:'',q:'',age:0};openWork()}
function obs(){
 if(!demo&&!gallery16&&!loading16&&tabR===0)load16()
 baseObs();let old=main.innerHTML.slice(main.innerHTML.indexOf('<div class="grid">'))
 main.innerHTML=head('Observatoire',demo?'Simulation · aucune statistique personnelle':'Ton journal de bord · MySQL')+controls()+'<div class="rTabs">'+['Mon corpus','Mon activité','Calendrier','Mes victoires'].map((l,i)=>'<button class="'+(tabR===i?'active':'')+'" onclick="tabR='+i+';obs()">'+l+'</button>').join('')+'</div>'+(tabR===0?report()+'<div class="group">'+old+'</div>':tabR===1?'<div class="panel stack" id="chart"></div>':tabR===2?calendar():victories())
 if(tabR===1)graph()
}
function removePic(i){if(demo)changed('p'+i,'Image','Retirée');delete db.pics[i]}
function resumeR(){visit(items[db.last]?db.last:'c0')}
function reviewNav(id){return '<div class="rflex">'+badge(id)+btn('←','stepR(-1,&quot;'+id+'&quot;)')+btn('→','stepR(1,&quot;'+id+'&quot;)')+btn('Valider et continuer','quickR(&quot;'+id+'&quot;,3,true)')+'</div>'}
async function quickR(id,s,next){if(s===5){editReview(id);$('#noteR').focus();return}if(!await decision12(id,s,db.states[id]?.note||''))return;if(next)stepR(1,id)}
document.addEventListener('keydown',e=>{if(zipDialog17.open)return;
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

$('#lens').innerHTML=ic('search');document.addEventListener('keydown',e=>{if(zipDialog17.open)return;if(e.key==='/'&&!rv.open&&!dlg.open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();searchAll()}});window.addEventListener('pagehide',stopAudio);render()


const firstPage20=Number(new URLSearchParams(location.search).get('espace'))
if(Number.isInteger(firstPage20)&&firstPage20>0&&firstPage20<7)go(firstPage20)
if(!demo)request16('liste',0).then(out=>{
 if(!gallery16){gallery16=media20(out.items,data.picKeys,'p');if(page===0&&!dlg.open)atlas()}
}).catch(()=>{})
