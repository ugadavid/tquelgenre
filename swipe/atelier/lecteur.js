const voyageId=id=>id==='arch.voyage'||id==='arch.reprise';
const player={speed:1,loop:false,sound:false,queue:false,compare:'',phase:7200,items:[],pos:0,run:true,busy:false};
const stampMs=t=>(t/1000).toFixed(3).replace('.',',')+' s';
function limits(view,t){
 const {c,mode}=view;
 if(mode==='souvenir')return 5000;
 if(mode==='reaction'){
   const k=c.id==='ile.trampoline'?t<680?'stretch':t<6568?'flight':t<8300?'foot':'relief':Object.keys(c.variants)[0];
   return 320+c.variants[k]+(k==='hug'?1500:0)
 }
 return c.id==='duo.turn'?c.ms/.6:c.ms||({'essai.intro':28220,'essai.flip':1000,'essai.glisse':4200}[c.id]||2000)
}
function disposeViews(){
 clearTimeout(watchdog);cancelAnimationFrame(player.raf);
 player.items.forEach(v=>v.el.remove());player.items=[];player.busy=false;
}
function post(v,data){v.el.contentWindow?.postMessage(data,'*')}
function quiet(){player.items.forEach(v=>post(v,{sound:false}))}
function updateBar(){
 $('#cursor').value=player.pos;
 $('#clock').textContent=stampMs(player.pos)+' / '+stampMs(player.end);
 if($('#escale')){
   const stops=Array.from($('#escale').options);
   $('#escale').value=stops.filter(o=>Number(o.value)<=player.pos).at(-1).value;
 }
 $('#pause').textContent=player.run?'Pause':'Lire';
 for(const key of ['loop','queue','sound'])$('#'+key).setAttribute('aria-pressed',String(player[key]));
}
function pause(){
 player.run=false;quiet();cancelAnimationFrame(player.raf);updateBar()
}
function resume(){
 if(player.pos>=player.end)return project(0,true);
 player.run=true;player.last=performance.now();updateBar();
 if(player.items[0])post(player.items[0],{sound:player.sound&&player.speed===1});
 schedule()
}
function schedule(){
 cancelAnimationFrame(player.raf);
 if(!player.run||player.busy||!player.items.length||!player.items.every(v=>v.ready))return;
 player.raf=requestAnimationFrame(now=>{
   const delta=Math.min(100,Math.max(0,now-player.last));player.last=now;
   draw(Math.min(player.end,player.pos+delta*player.speed))
 })
}
function draw(t){
 player.pos=t;updateBar();player.busy=true;
 for(const v of player.items){
   // Les deux montages du départ ont une pose finale explicite, sans minuterie de sortie.
   const last=current.c.id==='arch.depart'?v.max:v.max-0.1;
   if(current.c.id==='arch.retour'||voyageId(current.c.id))v.beforeReturn=document.activeElement;
   if(voyageId(current.c.id))v.el.style.pointerEvents=!v.direct&&!v.spring&&!player.run&&t===0?'auto':'none';
   v.done=false;v.target=Math.min(t+(v.i&&player.compare==='offset'?500:0),last);post(v,{tick:v.target})
 }
}
function finished(){
 player.busy=false;
 if(player.pending!=null){const t=player.pending;player.pending=null;return seek(t)}
 if(player.pos<player.end)return schedule();
 if(player.run&&player.loop)return project(0,true);
 if(player.run&&player.queue)return adjacent(1);
 pause()
}
function seek(t){
 pause();t=Math.max(0,Math.min(player.end,t));
 if(!player.items.length||!player.items.every(v=>v.ready)||player.busy){player.pending=t;return}
 if(t<player.pos&&current.mode!=='souvenir')return project(t,false);
 draw(t)
}
function adjacent(dir){
 const list=player.list;
 if(!list.length)return;
 const i=list.indexOf(current.c);
 openScene(list[(i+dir+list.length)%list.length],type==='Réaction'?'reaction':type==='Souvenir'?'souvenir':current.mode)
}
function configure(){
 const {c,mode,t}=current;
 if(player.compare==='phase'&&(c.id!=='ile.trampoline'||mode!=='reaction'))player.compare='';
 const selection=matches.map(r=>r[5]);
 player.list=selection.includes(c)?selection:[c];
 player.end=limits(current,t);player.pos=0;player.run=true;
 const phase=c.id==='ile.trampoline'&&mode==='reaction';
 const opt=(value,name)=>'<option value="'+value+'">'+name+'</option>';
 notes.insertAdjacentHTML('beforeend',`<section class="reader">
 <div class="readout"><strong id="clock"></strong><select id="speed" aria-label="Vitesse">${[.25,.5,1,1.5,2].map(n=>opt(n,String(n).replace('.',',')+'×')).join('')}</select></div>
 ${c.id==='arch.voyage'?'<label>Étape du voyage <select id="escale">'+[[0,'Tous à bord !'],[4500,'Décollage'],[11100,'Équipage'],[20900,'Traversée'],[30900,'Révélation'],[42900,'Retour']].map(([t,name])=>opt(t,name)).join('')+'</select></label>':''}
 <input id="cursor"  type="range" min="0" step="1" aria-label="Temps">
 <div class="keys"><button id="first" title="Début">Début</button><button id="prevStep" aria-label="Reculer d’un pas">− 1</button><button id="pause"></button><button id="nextStep" aria-label="Avancer d’un pas">+ 1</button><button id="last" title="Fin">Fin</button></div>
 <div class="keys"><button id="stop">Arrêt</button><button id="loop">Boucle</button><button id="sound">Son</button><button id="full">Plein écran</button><button id="capture">Image SVG</button></div>
 <div class="keys"><button id="prev">← Préc.</button><button id="queue">Projection · ${player.list.length}</button><button id="next">Suiv. →</button></div>
 ${mode==='reaction'?'<label>Interrompre à <output id="atLabel">'+stampMs(t)+'</output><input id="at" aria-label="Instant du gag" type="range" min="1" max="'+(c.ms-1)+'" value="'+t+'"></label>':''}
 ${mode==='scene'&&c.variants?'<button id="catchNow">Pris sur le fait ici !</button>':''}
 <label>Comparer <select id="compare">${opt('','Une vue')+(c.id==='arch.voyage'?opt('express','A · Aller-retour / B · Reprise express')+opt('spring','A · Au repos / B · Trampoline'):'')+(c.id==='arch.camera'?opt('depth','A · Profondeur / B · Ciel fixe'):'')+(c.id==='arch.depart'?opt('cuts','A · 4,5 s / B · 1,8 s'):'')+opt('format','Portrait / paysage')+opt('device','Téléphone / ordinateur')+opt('offset','Avant / après (+ 0,5 s)')+(phase?opt('phase','Deux phases du trampoline'):'')+(['ile.typo','ile.transfer','ile.climb','ile.fish','ile.polish','ile.camp'].includes(c.id)?opt('clean','Masquer les accessoires repérés en B'):'')}</select></label>
 ${phase?'<select id="otherPhase" aria-label="Phase B">'+variants.map(v=>opt(v[2],v[1])).join('')+'</select>':''}
 <small>1 pas = 1/60 s · Retour par relecture · Son sur A · activer relance à 1×. ${c.number?'Animations web':'Dessin et minuteries · rendu approximatif'} · SVG expérimental (vue A).</small>
 </section>`);
 $('#speed').value=player.speed;
 $('#speed').onchange=e=>{player.speed=+e.target.value;quiet();if(player.run)resume()};
 $('#compare').value=player.compare;
 if(!$('#compare').value)player.compare='';
 $('#compare').onchange=e=>{player.compare=e.target.value;project(0,c.id!=='arch.depart'||player.queue)};
 if(phase){
   $('#otherPhase').value=player.phase;
   $('#otherPhase').hidden=player.compare!=='phase';
   $('#otherPhase').onchange=e=>{player.phase=+e.target.value;project(0,true)}
 }
 if($('#escale'))$('#escale').onchange=e=>seek(Number(e.target.value));
 $('#cursor').oninput=e=>{
   const t=+e.target.value;pause();e.target.value=t;$('#clock').textContent=stampMs(t)
 };
 $('#cursor').onchange=e=>seek(+e.target.value);
 $('#pause').onclick=()=>player.run?pause():resume();
 $('#first').onclick=$('#stop').onclick=()=>seek(0);
 $('#last').onclick=()=>seek(player.end);
 $('#prevStep').onclick=()=>seek(player.pos-1000/60);
 $('#nextStep').onclick=()=>seek(player.pos+1000/60);
 $('#loop').onclick=()=>{player.loop=!player.loop;player.queue=false;updateBar()};
 $('#queue').onclick=()=>{player.queue=!player.queue;player.loop=false;updateBar();if(player.queue&&!player.run)resume()};
 $('#sound').onclick=()=>{
   player.sound=!player.sound;quiet();updateBar();
   if(player.sound){player.speed=1;$('#speed').value=1;project(0,true)}
 };
 $('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await screenBox.requestFullscreen()}catch{setStatus('Plein écran indisponible')}};
 $('#capture').onclick=()=>{pause();if(player.items[0]?.ready)post(player.items[0],{still:true})};
 $('#prev').onclick=()=>adjacent(-1);$('#next').onclick=()=>adjacent(1);
 if($('#at')){
   $('#at').oninput=e=>$('#atLabel').textContent=stampMs(+e.target.value);
   $('#at').onchange=e=>openScene(c,'reaction',+e.target.value)
 }
 if($('#catchNow'))$('#catchNow').onclick=()=>openScene(c,'reaction',Math.min(c.ms-1,Math.max(1,Math.round(player.pos))));
 updateBar()
}
function sizeViews(){
 const dual=player.items.length===2;
 for(const [i,v] of player.items.entries()){
   const w=screenBox.clientWidth/(dual?2:1),h=screenBox.clientHeight;
   const [width,height]=player.compare==='format'&&i?[844,390]:player.compare==='device'&&i?[1280,800]:dual?[390,844]:[w,h];
   Object.assign(v.el.style,{width:width+'px',height:height+'px',transform:'scale('+Math.min(w/width,h/height)+')',left:((i+.5)*w-width/2)+'px',top:((h-height)/2)+'px'})
 }
}
async function project(pos=0,run=true){
 disposeViews();
 const view=current,generation=player.generation=(player.generation||0)+1;
 player.pos=pos;player.run=run;player.pending=null;
 projector.classList.toggle('dual',!!player.compare);
 screenBox.dataset.compare=player.compare;
 if($('#otherPhase'))$('#otherPhase').hidden=player.compare!=='phase';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('still');
 const direct=reduced&&voyageId(view.c.id);
 if(voyageId(view.c.id)){
   for(const id of ['escale','speed','cursor','pause','loop','sound','first','last','prevStep','nextStep','stop']){
     const control=$('#'+id);
     if(control)control.disabled=direct;
   }
 }
 if(direct){pause();player.pos=0}
 if(reduced&&!direct){
   pause();setStatus('Mouvements réduits · lecture désactivée.');return
 }
 setStatus('Préparation…');
 try{
   sourceStudio??=moteurStudio().then(html=>URL.createObjectURL(new Blob([html],{type:'text/html'})));
   const src=await sourceStudio;
   if(view!==current||!projector.open||generation!==player.generation)return;
   for(let i=0;i<(player.compare?2:1);i++){
     const el=document.createElement('iframe');
     el.setAttribute('sandbox','allow-scripts');el.allow='autoplay';
     if(view.c.id==='arch.depart')el.style.pointerEvents='auto';
     const original=i===1&&player.compare==='cuts'&&view.c.id==='arch.depart';
     el.title=(i?'B · ':'A · ')+view.c.title;el.tabIndex=-1;
     const at=i&&player.compare==='phase'?player.phase:view.t;
     const spring=!!i&&player.compare==='spring'&&!direct;
     const express=view.c.id==='arch.reprise'||(!!i&&player.compare==='express');
     const max=direct?1:express?4800:original?1800:limits(view,at)+(spring?1520:0);
     player.items.push({el,at,max,original,i,direct,spring,express});
     el.src=src;screenBox.append(el);
   }
   sizeViews();
   player.end=Math.max(...player.items.map(v=>v.max));player.pos=Math.min(player.pos,player.end);
   $('#cursor').max=player.end;updateBar();
   watchdog=setTimeout(()=>{disposeViews();pause();setStatus('Lecture indisponible. Réessaie.')},20000)
 }catch{sourceStudio=null;pause();setStatus('Labo indisponible. Ouvre l’Atelier par HTTP, puis réessaie.')}
}
window.addEventListener('message',e=>{
 const v=player.items.find(x=>e.source===x.el.contentWindow);
 if(!v||!current)return;
 const {c,mode}=current;
 if(e.data?.still instanceof Blob){
   const link=document.createElement('a');link.href=URL.createObjectURL(e.data.still);
   link.download=c.id+'-'+Math.round(player.pos)+'.svg';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);return
 }
 if(Number.isFinite(e.data?.drawn)){
   if(e.data.drawn!==v.target)return;
   // L’aperçu montre le focus de l’accueil sans détourner les touches du lecteur.
   if((c.id==='arch.retour'||voyageId(c.id))&&document.activeElement===v.el){
     v.beforeReturn?.focus({preventScroll:true});
     if(document.activeElement===v.el)$('#redo').focus({preventScroll:true});
   }
   v.done=true;
   if(player.items.every(x=>x.done))finished();
   return
 }
 switch(e.data?.studio){
 case 'embarquer':
   if((c.id==='arch.depart'||voyageId(c.id))&&!player.run&&player.pos===0&&v.ready)resume();
   break;
 case 'prêt':{
   v.loaded=true;
   if(!player.items.every(x=>x.loaded))return;
   const [family,key]=c.id.split('.');
   for(const x of player.items)post(x,{studio:{family,key,mode,instant:mode==='souvenir'?Object.keys(c.variants)[0]:x.at,
     direct:x.direct,spring:x.spring,express:x.express,comparison:player.items.length>1,original:x.original,flat:x.i&&player.compare==='depth',sound:player.run&&!x.i&&player.sound&&player.speed===1&&player.pos===0,clean:x.i&&player.compare==='clean'}});
   break
 }
 case 'lecture':
   v.ready=true;if(!player.items.every(x=>x.ready))return;
   clearTimeout(watchdog);setStatus(v.direct?'Mouvements réduits · passage direct à la carte.':'Aperçu sans score');
   recent=[c.id,...recent.filter(id=>id!==c.id)].slice(0,20);saveList('recents',recent);
   player.last=performance.now();draw(player.pos);break;
 case 'réduit':case 'erreur':disposeViews();pause();setStatus('Lecture indisponible. Vérifie les réglages de mouvement.');break;
 case 'fermer':projector.close();break
 }
});
