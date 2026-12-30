// TQG-ILES-001 · Même décor que le film, dans le cadre sans stockage du lecteur.
async function ouvrirCarte(){
 const frame=document.createElement('iframe');
 frame.title='L’archipel de Miette';
 frame.sandbox='allow-scripts';
 const status=document.querySelector('[role=status]');
 try{
   const html=await moteurStudio(carteStudio);
   const css=await fetch('archipel.css?v=020');
   if(!css.ok)throw Error('Style indisponible');
   const url=URL.createObjectURL(new Blob([html.replace('</head>','<style>'+await css.text()+'</style></head>')],{type:'text/html'}));
   frame.style.visibility='hidden';
   window.addEventListener('message',e=>{
     if(e.source!==frame.contentWindow)return;
     if(e.data==='carte-prête'){frame.style.visibility='visible';document.querySelector('main').hidden=true;URL.revokeObjectURL(url)}
     if(e.data==='bureau')location.href='./?v=020#bureau';
     if(e.data==='carte-erreur')status.textContent='Carte indisponible. Recharge la page.';
   });
   frame.src=url;
   document.body.append(frame);
 }catch(e){status.textContent='Carte indisponible. Recharge la page.';console.error(e)}
}
ouvrirCarte();

function carteStudio({home}){
 try{
 friendship.stop();
 // Le contrôleur d’accueil actualise ce libellé si le système change les mouvements réduits.
 const sub=home.querySelector('#hSub');sub.hidden=true;
 revelationStudio(home,true);
 home.append(sub);
 const get=s=>home.querySelector(s);
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 home.classList.add('carteCiel');
 home.querySelectorAll('[data-fog]').forEach(n=>n.remove());
 const cover=get('.hCover'),island=get('.hIsland');
 island.style.transform='none';
 cover.style.cssText='';
 const map=document.createElement('div');
 map.id='archMap';
 home.append(map);
 const destinations=[
  ['vigie','Le phare',.16,.27,'Une lumière veille au-dessus des cascades.',['le phare','la lanterne','la cascade']],
  ['lointaine','Les cimes',.46,.19,'Le vent fait chanter les sommets.',['la montagne','le sommet','la neige']],
  ['jumelles','Les deux sœurs',.82,.29,'Deux villages se parlent par-dessus les nuages.',['le village','la maison','le pont']],
  ['meunier','Le moulin',.82,.74,'La farine vole au premier coup de vent.',['le moulin','la farine','le pain']],
  ['verger','Le verger',.51,.80,'On remplit le panier avant le départ.',['la pomme','le panier','la poire']],
  ['sapins','Les sapins',.17,.71,'Sous les branches, ça sent la résine.',['le sapin','la branche','le bois']],
  ['secret','L’île aux fraises',1.18,.48,'« J’ai vérifié chaque fraise. Deux fois. » — Miette',['la fraise','le fraisier','la confiture','le goûter','la gourmandise']]
 ];
 // Les éléments dessinés dans ARCH-006 partagent les mêmes définitions SVG.
 const secret=get('#verger').cloneNode(true);
 secret.id='secret';
 home.append(secret);
 const fruit=`<path fill="#ed305c" stroke="#ad2254" stroke-width="3" d="M0 0C-50-25-49 27-9 58Q0 66 9 58C49 27 50-25 0 0"/><path fill="#28b878" stroke="#137d69" stroke-width="3" d="M-3-7L4-20L11-18L5-6Q24-12 30 4L11 3L0 15L-11 3L-30 4Q-20-13-3-7"/><path stroke="#fff491" stroke-width="5" stroke-linecap="round" d="M-19 12v3m19 7v3m19-13v3M-11 32v3m22-3v3M0 45v3"/>`;
 const house=x=>`<g transform="translate(${x} 60)"><rect width="35" height="33" fill="#fff5c8"/><path fill="#fa6a65" d="M-5 0L17-24L40 0Z"/><rect x="12" y="12" width="11" height="21" rx="4" fill="#794d75"/></g>`;
 get('#jumelles').insertAdjacentHTML('beforeend',house(58)+house(101));
 get('#lointaine').insertAdjacentHTML('beforeend','<path fill="#827ad0" d="M40 95L95 14L124 63L138 49L166 96Z"/><path fill="white" d="M70 51L95 14L117 51L95 41L88 53L82 43Z"/>');
 get('#verger').insertAdjacentHTML('beforeend','<path d="M96 96V57" stroke="#945353" stroke-width="10"/><circle cx="96" cy="52" r="37" fill="#31bb76"/><path stroke="#ff5963" stroke-linecap="round" stroke-width="14" d="M74 46h1m28-12h1m-15 32h1m24-10h1"/>');
 secret.insertAdjacentHTML('beforeend','<g transform="translate(101 14) scale(1.38)">'+fruit+'</g>');
 const hud=document.createElement('section');
 hud.id='archHud';
 hud.innerHTML=`<header><button id="quai">‹ Atelier</button><strong>Au-delà des nuages</strong><button id="carnet" aria-expanded="false">⚑ <span>0 / 6</span></button></header>
 <div id="route" hidden></div>
 <div id="outils"><button id="plus" aria-label="Zoom avant">+</button><button id="moins" aria-label="Zoom arrière">−</button><button id="centre" aria-label="Vue d’ensemble">⌖</button></div>
 <div id="indice" role="status">Choisis une île ou suis la montgolfière…</div>
 <section id="escale" hidden aria-live="polite"></section>`;
 home.append(hud);
 const ship=cover;
 ship.inert=true;
 map.append(ship);
 const balloon=get('#fraise');
 const key=document.createElement('button');
 key.className='aeronef';
 key.setAttribute('aria-label','Suivre la montgolfière fraise');
 key.append(balloon);
 map.append(key);
 const stops=[],rows=[],visited=new Set();
 const box=get('#escale'),hint=get('#indice'),route=get('#route');
 let selected=-1,found=false,x=0,y=0,z=1,w,h,pan,ox,oy,unit;
 function click(id,fn){get('#'+id).onclick=fn}
 destinations.forEach(([id,title],i)=>{
   const b=document.createElement('button');
   b.className='escaleBtn';
   b.dataset.ile=id;
   const land=get('#'+id);
   land.style.cssText='';
   b.append(land);
   const name=document.createElement('span');
   name.textContent=title;
   b.append(name);
   b.onclick=()=>visit(i);
   map.append(b);stops.push(b);
   const row=document.createElement('button');
   row.textContent=title;
   row.onclick=b.onclick;
   route.append(row);rows.push(row);
   if(i===6){b.hidden=row.hidden=true;b.tabIndex=-1}
 });
 function move(el,a,b){el.style.left=a+'px';el.style.top=b+'px'}
 function coord(i){
   const d=destinations[i];
   return [d[2]*w,d[3]*h];
 }
 function camera(){
   x=Math.min(w*z*.78,Math.max(-w*z*.68,x));
   y=Math.min(h*z*.65,Math.max(-h*z*.65,y));
   map.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';
   get('#plus').disabled=z>=2.4;
   get('#moins').disabled=z<=.7;
 }
 function layout(){
   home.classList.add("resizeMap");
   w=innerWidth;h=innerHeight;unit=Math.min(w,h);
   map.style.setProperty('--u',unit+'px');
   stops.forEach((b,i)=>move(b,...coord(i)));
   move(key,w*.665,h*.18);
   if(selected<0)overview();else visit(selected,true);
   void map.offsetWidth;home.classList.remove("resizeMap");
 }
 function closeList(){route.hidden=true;get('#carnet').setAttribute('aria-expanded','false')}
 function overview(){
   closeList();selected=-1;box.hidden=true;hint.hidden=false;
   stops.forEach(b=>b.removeAttribute('aria-current'));
   move(ship,w*.49,h*.51);
   x=y=0;z=1;camera();
 }
 function visit(i,resize=false){
   closeList();selected=i;
   const [id,title,,,story,words]=destinations[i];
   const [a,b]=coord(i);
   z=Math.min(2.2,Math.max(1.25,w/unit*1.25));
   if(h>w)z=1.42;
   x=(w/2-a)*z;y=(h/2-b)*z-h*.145;
   move(ship,a+unit*.15,b+unit*.175);
   camera();
   stops.forEach((el,j)=>{if(j===i)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current')});
   if(resize)return;
   visited.add(i);
   get('#carnet span').textContent=visited.size+' / '+(found?7:6);
   rows[i].textContent='✓ '+title;
   stops[i].classList.add('vu');
   hint.hidden=true;box.hidden=false;
   box.innerHTML='<button id="ferme" aria-label="Retour à la carte">×</button><small>ESCALE '+(i===6?'SECRÈTE':'0'+(i+1))+'</small><h2>'+title+'</h2><p>'+story+'</p><button id="jouons">Jouer · '+words.length+' mots</button>';
   click('ferme',overview);
   click('jouons',()=>quiz(0));
   get('#jouons').focus({preventScroll:true});
   function quiz(n){
     const [answer,word]=words[n].split(' ');
     box.innerHTML='<button id="ferme" aria-label="Retour à la carte">×</button><small>'+title+' · '+(n+1)+' / '+words.length+'</small><h2>'+word+'</h2><div id="choix"><button>le</button> <button>la</button></div>';
     click('ferme',overview);
     const choices=get('#choix');
     choices.firstElementChild.focus({preventScroll:true});
     choices.onclick=e=>{
       if(e.target.tagName!=='BUTTON')return;
       const ok=e.target.textContent===answer;
       get('#escale h2').textContent=answer+' '+word;
       choices.innerHTML='<span>'+(ok?'Bravo !':'À retenir')+'</span> <button>'+(n+1===words.length?'Voir la carte':'Suite →')+'</button>';
       choices.onclick=null;
       choices.lastElementChild.onclick=n+1===words.length?overview:()=>quiz(n+1);
       choices.lastElementChild.focus({preventScroll:true});
     };
   }
 }
 key.onclick=()=>{
   found=true;stops[6].hidden=rows[6].hidden=false;
   hint.textContent='Miette a ajouté une escale au carnet !';
   visit(6);
 };
 click('carnet',()=>{route.hidden=!route.hidden;get('#carnet').setAttribute('aria-expanded',!route.hidden)});
 get('#carnet').setAttribute('aria-label','Carnet des escales');
 click('quai',()=>parent.postMessage('bureau','*'));
 click('centre',overview);
 function zoom(k,px=w/2,py=h/2){
   const next=Math.max(.7,Math.min(2.4,z*k));
   x=px-w/2-(px-w/2-x)*next/z;y=py-h/2-(py-h/2-y)*next/z;z=next;camera();
 }
 click('plus',()=>zoom(1.25));click('moins',()=>zoom(.8));
 home.addEventListener('wheel',e=>{
   if(hud.contains(e.target)||e.ctrlKey)return;
   e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12,e.clientX,e.clientY)
 },{passive:false});
 home.addEventListener('pointerdown',e=>{
   if(hud.contains(e.target)||e.button!==0||!e.isPrimary)return;
   pan=e.pointerId;ox=e.clientX-x;oy=e.clientY-y;
 });
 home.addEventListener('pointermove',e=>{
   if(pan!==e.pointerId)return;
   if(!home.classList.contains('glisse')&&Math.hypot(e.clientX-ox-x,e.clientY-oy-y)<7)return;
   home.setPointerCapture(pan);home.classList.add('glisse');
   x=e.clientX-ox;y=e.clientY-oy;camera();
 });
 function stop(e){if(e.pointerId===pan){pan=null;home.classList.remove('glisse')}}
 home.addEventListener('pointerup',stop);home.addEventListener('pointercancel',stop);
 home.oncancel=e=>{e.preventDefault();overview()};
 window.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();overview();get('#carnet').focus({preventScroll:true})}
   if(e.key==='Home')overview();
   if(e.key==='+'||e.key==='-')zoom(e.key==='+'?1.25:.8);
   const delta={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];
   if(delta){e.preventDefault();x+=delta[0];y+=delta[1];camera()}
 },true);
 function animate(){
   for(const a of home.getAnimations({subtree:true})){
     if(a instanceof CSSTransition||a instanceof CSSAnimation)continue;
     if(quiet.matches)a.pause();
     else{a.effect.updateTiming({iterations:Infinity});a.play()}
   }
 }
 quiet.addEventListener('change',animate);
 window.addEventListener('resize',layout);
 layout();animate();
 parent.postMessage('carte-prête','*');
 }catch(e){console.error(e);parent.postMessage('carte-erreur','*')}
}
