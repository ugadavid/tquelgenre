const projector=$('#projection'),screenBox=$('#screen'),notes=$('#notes');
const byId=id=>catalogue.find(c=>c.id===id);
const storeKey='tquelgenre.atelier.v1.';
function readList(key){
 try{
   const a=JSON.parse(localStorage.getItem(storeKey+key));
   return Array.isArray(a)?a.filter(id=>byId(id)):[];
 }catch{return []}
}
function saveList(key,values){
 try{localStorage.setItem(storeKey+key,JSON.stringify(values))}catch{/* Session en mémoire */}
}
const favorites=new Set(readList('favoris'));
let recent=readList('recents'),actor='',type='',lengthFilter='',matches=[],current=null,frame,watchdog;
const variants=[['stretch','Élan',300],['flight','Pieds dans le vide',3400],['foot','Par le pied',7200],['relief','Sous surveillance',9600]];
const secs=n=>(n/1000).toLocaleString('fr-FR')+' s';
function resetFilters(){actor=type=lengthFilter=''}
function thumb(c){
 const i=planches.indexOf(c.id);
 if(i<0)return '<span class="thumb duo"></span>';
 return '<span class="thumb" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*12.5+'%"></span>';
}
function favorite(c){
 const active=favorites.has(c.id);
 return '<button class="star" data-fav="'+c.id+'" aria-label="Favori · '+text(c.title)+'" aria-pressed="'+active+'">'+(active?'★':'☆')+'</button>'
}
function action(c,mode,label){
 return '<button data-play="'+c.id+'" data-mode="'+mode+'">'+label+'</button>'
}
function controls(c){
 return '<div class="choices">'+action(c,'scene',icon(17)+'Scène')+
 (c.variants?action(c,'reaction','Réaction'):'')+
 (c.carry?action(c,'souvenir','Souvenir'):'')+'</div>'
}
function listing(list){
 return '<div class="gallery">'+list.map(r=>{
   const c=r[5],subtitle=c.group+(c.number?' · N° '+c.number:'')+(c.ms?' · '+secs(c.ms):'');
   return '<article class="entry">'+thumb(c)+'<div class="info"><small>'+subtitle+'</small><strong>'+text(c.title)+'</strong><span>'+text(c.note)+'</span></div>'+favorite(c)+controls(c)+'</article>'
 }).join('')+'</div>'
}
function filters(label,items,val){
 return '<select aria-label="'+label+'">'+items.map(n=>'<option value="'+n+'" '+(n===val?'selected':'')+'>'+(n||label)+'</option>').join('')+'</select>'
}
function gallery(id,find,query,title){
 const tabs=[['catalogue','Tout'],['ile','Île'],['animations','Duo et fêtes'],['surprises','Surprises'],['gestes','Gestes et accueil'],['favoris','★ Favoris'],['recents','Récents']];
 let baseRows=find?rows.filter(r=>query&&query.split(' ').every(w=>norm([names[r[0]],...r.slice(1,5)].join(' ')).includes(w))):sceneRows.filter(r=>{
   const c=r[5];
   switch(id){
     case 'ile':return !!c.number;
     case 'animations':return ['Duo','Surprises','Fêtes'].includes(c.group);
     case 'surprises':return c.group==='Surprises';
     case 'favoris':return favorites.has(c.id);
     case 'recents':return recent.includes(c.id);
     case 'gestes':return c.group==='Gestes et accueil';
     default:return true;
   }
 });
 if(!find&&id==='recents')baseRows.sort((a,b)=>recent.indexOf(a[5].id)-recent.indexOf(b[5].id));
 matches=baseRows.filter(r=>r[5]&&(!actor||r[4].includes(actor)||r[2].includes(actor))&&(!type||(type==='Réaction'?r[5].variants:type==='Son identifié'?r[5].sound:r[5].carry))&&
   (!lengthFilter||r[5].ms&&(lengthFilter==='Moins de 5 s'?r[5].ms<5000:lengthFilter==='5 à 10 s'?r[5].ms>=5000&&r[5].ms<=10000:r[5].ms>10000)));
 const other=actor||type||lengthFilter?[]:baseRows.filter(r=>!r[5]);
 const count=other.length+matches.length;
 main.innerHTML='<div class="heading first"><h1>'+title+'</h1>'+(find?'<button id="clear">Effacer</button>':'<button id="random" '+(!matches.length?'disabled':'')+'>✦ Surprends-moi !</button>')+'</div>'+
 '<div class="tabs">'+tabs.map(([k,label])=>'<a '+(!find&&id===k?'aria-current="page"':'')+' href="#'+k+'">'+label+'</a>').join('')+'</div>'+
 '<div class="filters">'+filters('Personnages',['','Miette','Plume','Bulle'],actor)+filters('Toutes les scènes',['','Réaction','Souvenir','Son identifié'],type)+filters('Durée',['','Moins de 5 s','5 à 10 s','Plus de 10 s'],lengthFilter)+
 '<span role="status">'+count+' résultat'+(count===1?'':'s')+'</span>'+
 (find&&matches.length?'<button id="random">✦ Surprends-moi !</button>':'')+
 (id==='recents'&&recent.length&&!find?'<button id="forget">Vider</button>':'')+'</div>'+
 (matches.length?listing(matches):'')+(other.length?staticList(other):'')+
 (!count?'<h2>Aucun résultat</h2><p>'+(actor||type||lengthFilter?'Modifie les filtres.':id==='favoris'?'Utilise l’étoile d’une scène pour la retrouver ici.':id==='recents'?'Lance une scène pour la retrouver ici.':'Essaie « valise », « chaussette » ou « Miette ».')+'</p>':'');
 document.querySelectorAll('.filters select').forEach((el,k)=>el.onchange=()=>{
   if(k===2)lengthFilter=el.value;else if(k)type=el.value;else actor=el.value;
   render();document.querySelectorAll('.filters select')[k].focus({preventScroll:true})
 });
 if($('#random'))$('#random').onclick=()=>openScene(matches[Math.floor(Math.random()*matches.length)][5],type==='Réaction'?'reaction':type==='Souvenir'?'souvenir':'scene');
 if($('#forget'))$('#forget').onclick=()=>{recent=[];saveList('recents',recent);render()};
}
function setStatus(s){$('#playStatus').textContent=s}
function stopFrame(){clearTimeout(watchdog);frame?.remove();frame=null}
async function project(){
 stopFrame();
 const view=current;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('still')){
   setStatus('Mouvements réduits · lecture désactivée.');return
 }
 setStatus('Préparation…');
 try{
   sourceStudio??=moteurStudio().then(html=>URL.createObjectURL(new Blob([html],{type:'text/html'})));
   const src=await sourceStudio;
   if(view!==current||!projector.open)return;
   frame=document.createElement('iframe');
   frame.setAttribute('sandbox','allow-scripts');
   frame.setAttribute('allow','autoplay');
   frame.setAttribute('title',view.c.title);
   frame.setAttribute('tabindex','-1');
   frame.src=src;screenBox.append(frame);
   watchdog=setTimeout(()=>{stopFrame();setStatus('Lecture indisponible. Réessaie.')},12000);
 }catch{sourceStudio=null;setStatus('Labo indisponible. Ouvre l’Atelier par HTTP, puis réessaie.')}
}
window.addEventListener('message',e=>{
 if(!frame||e.source!==frame.contentWindow||!current)return;
 const {c,mode,t}=current;
 switch(e.data?.studio){
 case 'prêt':{
   const [family,key]=c.id.split('.');
   frame.contentWindow.postMessage({studio:{family,key,mode,instant:mode==='souvenir'?Object.keys(c.variants)[0]:t}},'*');
   break;
 }
 case 'lecture':
   clearTimeout(watchdog);
   setStatus('Aperçu sans score');
   recent=[c.id,...recent.filter(id=>id!==c.id)].slice(0,20);saveList('recents',recent);
   break;
 case 'réduit':case 'erreur':stopFrame();setStatus('Lecture indisponible. Vérifie les réglages de mouvement.');break;
 case 'fermer':projector.close();break;
 }
});
function openScene(c,requested='scene',at=c.cue){
 const mode=requested==='reaction'&&c.variants?'reaction':requested==='souvenir'&&c.carry?'souvenir':'scene';
 const choice=c.id==='ile.trampoline'?variants.find(v=>v[2]===at)||variants[1]:null;
 current={c,mode,t:choice?.[2]??c.cue};
 if(!projector.open)projector.showModal();
 const duration=mode==='reaction'?c.variants[choice?.[0]||Object.keys(c.variants)[0]]:mode==='scene'?c.ms:null;
 notes.innerHTML='<small>'+c.group+(duration?' · '+secs(duration):'')+(mode==='reaction'&&c.release?' · v'+c.release:'')+'</small><h2 id="movieTitle">'+text(c.title)+'</h2>'+
 '<p>'+text(mode==='souvenir'?c.carry+' · Premier mot de la série':(mode==='reaction'?c.story:c.note)||c.note)+'</p>'+
 (c.sound?'<small>Son associé · '+text(c.sound)+'</small>':'')+controls(c)+(choice?'<label>Phase du trampoline<select id="variant">'+variants.map(v=>'<option value="'+v[2]+'" '+(v===choice?'selected':'')+'>'+v[1]+'</option>').join('')+'</select></label>':'')+
 '<div class="options"><button id="redo">↻ Rejouer</button><button id="share">Copier le lien</button>'+favorite(c)+'</div><small role="status" id="playStatus"></small>';
 notes.querySelector('[data-mode="'+mode+'"]').setAttribute('aria-pressed','true');
 if($('#variant'))$('#variant').onchange=e=>openScene(c,'reaction',+e.target.value);
 $('#redo').onclick=()=>openScene(c,mode,current.t);
 $('#share').onclick=async()=>{
   const url=new URL(location.href);
   url.search='?v=003';url.hash='catalogue';
   url.searchParams.set('scene',c.id);url.searchParams.set('mode',mode);
   if(choice&&mode==='reaction')url.searchParams.set('t',current.t);
   try{await navigator.clipboard.writeText(url.href);setStatus('Lien copié !')}
   catch{prompt('Copier ce lien',url.href)}
 };
 $('#redo').focus({preventScroll:true});project();
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-play],[data-fav]');
 if(!button)return;
 const c=byId(button.dataset.play||button.dataset.fav);
 if(button.dataset.play){openScene(c,button.dataset.mode,current?.c===c?current.t:c.cue);return}
 if(favorites.has(c.id))favorites.delete(c.id);else favorites.add(c.id);
 saveList('favoris',[...favorites]);
 document.querySelectorAll('[data-fav="'+c.id+'"]').forEach(el=>{
   el.textContent=favorites.has(c.id)?'★':'☆';el.setAttribute('aria-pressed',favorites.has(c.id))
 });
 if(location.hash==='#favoris'&&!projector.open)render()
});
$('#leave').onclick=()=>projector.close();
projector.onclose=()=>{
 stopFrame();current=null;
 if(['#favoris','#recents'].includes(location.hash))render()
};
render();
const params=new URLSearchParams(location.search),linked=byId(params.get('scene'));
if(linked){
 openScene(linked,params.get('mode'),Number(params.get('t')));
 history.replaceState(null,'',location.pathname+'?v=003'+location.hash)
}
