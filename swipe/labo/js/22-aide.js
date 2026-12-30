'use strict';
// One help dialog for the board and the practice card. Never draw from the deck.
function fillGuide(){
 guide.classList.toggle('guideDemo',ui.trial);
 $('#guideBadge').textContent=ui.trial?'MBolo':laboHost.player?'Le Jeu':'Le Labo';
 $('#guideBack').textContent=ui.trial?'Retour à MBolo':'Retour au jeu';
 $('#guideNumber').textContent=$('meta[name="application-version"]').content;
 $('#guideMode').textContent=ui.trial?'MBolo · sans score':'Partie';
 const scene=$('#guideScene');
 scene.classList.toggle('noFriends',options.mascots==='off');
 scene.classList.toggle('dressed',!!app.dataset.suit);
 scene.querySelectorAll('i').forEach((el,i)=>{
  const lane=lanes[i].style;
  el.style.backgroundImage=lane.getPropertyValue('--look');
  const tint=!app.dataset.suit&&!['bonbon','minuit'].includes(options.palette);
  el.style.filter=tint?'hue-rotate('+lane.getPropertyValue('--hue')+') saturate('+lane.getPropertyValue('--sat')+') brightness('+lane.getPropertyValue('--value')+')':''
 });
 const list=$('#guideOptions');
 list.replaceChildren();
 const rows=[
  ['Lancer',throws[options.style][0]],['Distance',distances[options.sensitivity]],
  ['Vitesse',motion.matches?'Animations réduites':speedNames[options.pace]],
  ['Palette',themes[options.palette][0]],['Carte',stocks[options.material].label],
  ['Police',typefaces[options.typeface].name+' · '+options.wordSize+' %'],
  ['Mascottes',options.mascots==='off'?'Masquées':options.mascots==='still'||motion.matches?'Fixes':'Animées'],
  ['Son',options.sound?'Activé':'Coupé']
 ];
 for(const [name,value] of rows){
  const row=document.createElement('div'),k=document.createElement('dt'),v=document.createElement('dd');
  k.textContent=name;v.textContent=value;row.append(k,v);list.append(row)
 }
 $('#guideFonts').textContent=Object.values(typefaces).map(f=>f.credit).join(', ')+'.';
 $('#guideCredits').open=false
}
// Use the embedded notices as the single source for the authors and OFL text.
$('#guideCredits').addEventListener('toggle',()=>{
 const box=$('#guideLicence');
 if(!$('#guideCredits').open||box.textContent)return;
 const marker='This Font Software is licensed under the SIL Open Font License';
 const notices=Array.from(document.body.childNodes).filter(n=>n.nodeType===8&&n.data.includes(marker)).map(n=>n.data.trim());
 const credits=notices.map(n=>n.slice(0,n.indexOf(marker)).trim());
 // All six fonts use OFL 1.1. The embedded copies differ in typography.
 if(notices.length)box.textContent=[...credits,notices[0].slice(notices[0].indexOf(marker))].join('\n\n')
});
// The guide has its own pointer and feedback. It reads the gesture setting,
// but never calls play(), changes the deck, or writes to the album.
const guidePractice=(()=>{
 const wrap=$('#guidePractice'),scene=$('#guideScene'),tile=scene.querySelector('.guideCard');
 const sides=Array.from(scene.querySelectorAll('.guideSide')),cue=$('#guideCue');
 const rest='rotate(-7deg)';
 const word=tile.querySelector('span[data-game]');
 const examples=[
  {name:'Lune',side:0,correct:'Bravo, une lune !',hint:'Une lune, à gauche !'},
  {name:'Soleil',side:1,correct:'Bravo, un soleil !',hint:'Un soleil, à droite !'}
 ];
 let hand=null,current=0,pending=null;
 const visible=()=>guide.open&&!$('#guideStart').hidden;
 function message(kind=''){
  const ok=kind==='gotIt',example=examples[current];
  const text=!kind?'Glisse la carte ou touche un côté':
   ui.trial?(ok?'OK simulé !':'KO simulé !'):
   ok?example.correct:example.hint;
  cue.className=kind;
  cue.innerHTML=icon(!kind?'hand':ok?'tick':ui.trial?'cross':'leftArrow');
  if(kind&&!ok&&!ui.trial&&example.side===1)cue.firstElementChild.style.transform='rotate(180deg)';
  if(!kind&&!ui.trial){
   const label=document.createElement('span');
   label.className='sr';label.textContent=example.name+'. ';cue.append(label)
  }
  cue.append(text)
 }
 function clear(){
  clearTimeout(pending);pending=null;
  const held=hand;hand=null;
  if(held&&tile.hasPointerCapture(held.id))tile.releasePointerCapture(held.id);
  for(const a of wrap.getAnimations({subtree:true}))a.cancel();
  tile.classList.remove('inHand');tile.style.transform='';
  sides.forEach(b=>b.classList.remove('aimHere','gotIt','retry'))
 }
 function reset(){
  clear();
  const name=examples[current].name;
  word.textContent=name.toLowerCase();
  tile.classList.toggle('isSun',current===1);
  tile.setAttribute('aria-label',(ui.trial?'MBolo':name)+', carte d’entraînement');
  sides.forEach((b,i)=>b.setAttribute('aria-label',ui.trial?(i?'Simuler un OK':'Simuler un KO'):(i?'Masculin, à droite':'Féminin, à gauche')));
  message()
 }
 function advance(){
  current=(current+1)%examples.length;
  reset();
  if(!motion.matches)move(tile,[{transform:rest+' scale(.92)',opacity:.5},{transform:rest,opacity:1}],190,spring)
 }
 function respond(side,from=rest){
  if(!visible()||pending!==null)return;
  clear();
  const ok=side===(ui.trial?1:examples[current].side),kind=ok?'gotIt':'retry',button=sides[side];
  button.classList.add(kind);message(kind);
  // Keep the verdict with the word just answered. Never advance on a cancelled drag.
  if(!ui.trial)pending=setTimeout(advance,ok?740:1150);
  if(motion.matches)return;
  // Lean toward the recipient, then settle back on the same spot.
  const sign=side?1:-1,x=sign*scene.clientWidth*.29;
  const pose=(dx,y,r,k)=>'translate('+dx+'px,'+y+'px) rotate('+r+'deg) scale('+k+')';
  move(tile,[
   {transform:from,easing:'cubic-bezier(.16,.76,.32,1)'},
   {transform:pose(x,-4,sign*14,.78),offset:.32,easing:'cubic-bezier(.28,.04,.18,1)'},
   {transform:pose(-x*.08,-5,-sign*6-7,1.04),offset:.78},
   {transform:rest}
  ],515,'linear');
  if(options.mascots==='float'){
   const friend=button.querySelector('i');
   move(friend,ok?[{translate:'0 0'},{translate:'0 0',offset:.28},{translate:'0 -8px',rotate:sign*8+'deg',offset:.58},{translate:'0 0',rotate:'0deg'}]:
    [{rotate:'0deg'},{rotate:'0deg',offset:.32},{rotate:'-12deg'},{rotate:'11deg'},{rotate:'-6deg'},{rotate:'0deg'}],560)
  }
  if(ok)move(button.querySelector('b'),[{scale:1},{scale:1.13,offset:.55},{scale:1}],520)
 }
 function track(e){
  const d=hand;if(!d||e.pointerId!==d.id)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(e.timeStamp>d.t&&dx!==d.dx){
   d.speed=(dx-d.dx)/Math.max(e.timeStamp-d.t,5);d.t=e.timeStamp
  }
  d.dx=dx;
  const x=clamp(dx,-d.span,d.span),r=motion.matches?-7:12*x/d.span;
  const y=motion.matches?0:clamp(dy*.42,-d.lift,d.lift)-2;
  tile.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+(motion.matches?1:1.04)+')';
  sides.forEach((b,i)=>b.classList.toggle('aimHere',i?dx>=d.limit:dx<=-d.limit))
 }
 function cancel(){
  if(!hand)return;
  const from=tile.style.transform;
  reset();
  if(visible()&&!motion.matches&&from)move(tile,[{transform:from},{transform:rest}],245,spring)
 }
 tile.addEventListener('pointerdown',e=>{
  if(!visible()||hand||pending!==null||!e.isPrimary||e.button!==0)return;
  e.preventDefault();reset();
  tile.focus({preventScroll:true});tile.setPointerCapture(e.pointerId);
  const factor=dragFactor(),w=tile.offsetWidth,span=Math.max(1,(scene.clientWidth-w)*.45);
  hand={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,speed:0,dx:0,span,factor,
   lift:scene.clientHeight*.09,limit:Math.min(dragThreshold(w,factor),span*.72)};
  tile.classList.add('inHand');track(e)
 });
 tile.addEventListener('pointermove',track);
 tile.addEventListener('pointerup',e=>{
  const d=hand;if(!d||d.id!==e.pointerId)return;
  track(e);
  const fast=e.timeStamp-d.t<88&&Math.abs(d.speed)>.5&&Math.abs(d.dx)>18*d.factor&&d.speed*d.dx>0;
  if(!fast&&Math.abs(d.dx)<d.limit){cancel();return}
  respond(d.dx>0?1:0,tile.style.transform)
 });
 for(const type of ['pointercancel','lostpointercapture'])tile.addEventListener(type,e=>{
  if(hand?.id===e.pointerId)cancel()
 });
 tile.oncontextmenu=e=>e.preventDefault();
 sides.forEach((b,i)=>b.onclick=()=>{if(!hand)respond(i)});
 wrap.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  if(!hand&&!e.repeat)respond(e.key==='ArrowRight'?1:0)
 });
 guide.addEventListener('cancel',e=>{if(hand){e.preventDefault();cancel()}});
 guide.addEventListener('close',clear);
 for(const type of ['blur','resize'])window.addEventListener(type,()=>{if(hand)reset()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&hand)reset()});
 motion.addEventListener('change',()=>{if(visible()&&pending===null)reset()});
 return {restart(){current=0;reset()}}
})();
const guideTabs=Array.from($('#guideTabs').querySelectorAll('[role=tab]'));
function guidePage(next){
 guidePractice.restart();
 for(const tab of guideTabs){
  const show=tab===next,pane=document.getElementById(tab.getAttribute('aria-controls'));
  tab.setAttribute('aria-selected',String(show));tab.tabIndex=show?0:-1;
  pane.hidden=!show;
  if(show)pane.scrollTop=0
 }
 if(guide.open)next.focus({preventScroll:true})
}
guideTabs.forEach((tab,i)=>{
 tab.onclick=()=>guidePage(tab);
 tab.onkeydown=e=>{
  const n=guideTabs.length;
  const j={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
  if(typeof j==='number'){e.preventDefault();guidePage(guideTabs[j])}
 }
});
function openGuide(){
 if($('dialog[open]')||(!ui.drag&&!usable()))return;
 interruptGesture();
 fillGuide();
 guidePage(guideTabs[0]);
 // Give the direct link a real return target for the native dialog.
 if(!app.contains(document.activeElement))card.focus({preventScroll:true});
 guide.showModal();
 $('#guideStart').scrollTop=0
}
$('#playHelp').onclick=$('#trialHelp').onclick=openGuide;
$('#guideBack').onclick=$('#guideClose').onclick=()=>guide.close();
guide.onclick=e=>{
 if(e.target!==guide)return;
 const r=guide.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close()
};
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||!['F1','?'].includes(e.key))return;
 if(!guide.open&&$('dialog[open]'))return;
 e.preventDefault();
 if(e.repeat)return;
 if(guide.open)guide.close();else openGuide()
});
