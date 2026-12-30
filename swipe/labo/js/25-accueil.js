'use strict';
function mountHome(){
 const home=$('#home'),play=$('#hPlay'),audioButton=$('#hAudio');
 let started=false,fromHome=false;
 // Pendant ton hésitation… 01 · Alors ?
 const plume=$('#hPlume');
 // L’ordre du catalogue MBolo reste fixe. Seul l’accueil reçoit une copie mélangée.
 let playlist=[],position=0;
 function shuffleHome(){
  playlist=islandOrder(scenes,transfer);
  position=0
 }
 function scheduleHome(){
  if(replay>=0||!home.open||document.hidden||!friendship.canMove()||position>=playlist.length)return;
  const delay=5000+1000*Math.max(0,position-1);
  idleTimer=setTimeout(()=>{
   if(replay<0&&home.open&&!document.hidden&&friendship.canMove())playlist[position++]()
  },delay)
 }
 function finishScene(name,duration){
  idleTimer=setTimeout(()=>{
   home.classList.remove(name);
   poses=[];
   scheduleHome()
  },duration)
 }
 let idleTimer,poses=[];
 function resetIdle(){
  clearTimeout(idleTimer);
  for(const a of poses)a.cancel();
  poses=[];
  home.classList.remove('asking','waving','peeking','yawning','climbing','fishing','vacation','signaling','lunching','camping','settling','counting','insisting','bouncing','pushing','shining','spotlight','typo','transfer');
  scheduleHome()
 }
 function ask(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  const a=plume.getBoundingClientRect(),b=play.getBoundingClientRect();
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
  const angle=Math.atan2(dy,dx),tilt=Math.min(24,angle*18);
  home.classList.add('asking');
  const timing={duration:3800,easing:'linear'};
  function pose(el,front,down){
   poses.push(el.animate([front,down,down,front,front,down,down,front].map((frame,i)=>({
    ...frame,offset:[0,.09,.3,.39,.61,.69,.9,1][i],easing:'ease-in-out'
   })),timing))
  }
  pose(plume,{transform:'none'},{transform:'translate(3%,6%) rotate('+tilt+'deg)'});
  for(const [i,eye] of plume.querySelectorAll('i').entries()){
   const theta=angle-(tilt-(i?24:0))*Math.PI/180;
   pose(eye.firstChild,{transform:'none'},{transform:'translate('+30*Math.cos(theta)+'%,'+31*Math.sin(theta)+'%)'})
  }
  pose(play,{filter:'none'},{filter:'brightness(1.15) drop-shadow(0 0 9px #fff3ac)'});
  finishScene('asking',timing.duration)
 }
 // 02 · Coucou ! Les deux mains suivent le même point pendant la descente.
 function wave(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('waving');
  const bulle=$('#hBulle'),duration=4800;
  function track(el,frames){
   poses.push(el.animate(frames.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  track($('#hDemo'),[[0,'rotate(7deg)'],[.12,'translateY(53%) scale(.46) rotate(-8deg)'],[.87,'translateY(53%) scale(.46) rotate(-8deg)'],[1,'rotate(7deg)']]);
  track(bulle,[[0,'none'],[.12,'translate(-10%,-7%)'],[.19,'translate(-10%,0%)'],[.27,'translate(-10%,-5%)'],[.34,'translate(-10%,0%)'],[.42,'translate(-10%,-4%)'],[.5,'translateX(-10%)'],[.88,'translateX(-10%)'],[1,'none']]);
  track(plume,[[0,'none'],[.33,'none'],[.48,'translateX(19%)'],[.81,'translateX(19%)'],[1,'none']]);
  // Coordonnées en centièmes de mascotte, depuis l’épaule jusqu’au centre de la main.
  function arm(actor,points){
   poses.push(actor.querySelector('em').animate(points.map(([t,x,y])=>{
    let angle=Math.atan2(y,x)*180/Math.PI;
    if(actor===bulle&&angle<0)angle+=360;
    return {offset:t,transform:'rotate('+angle+'deg)',width:(Math.hypot(x,y)+18)+'%',easing:'ease-in-out'}
   }),duration))
  }
  const gap=(57-9)/34*100-10+19-(81+19);
  const contact=[[.52,-23],[.59,-23],[.72,14],[.79,14]];
  arm(bulle,[[0,-9,-5],[.12,-6,-31],[.19,-27,-17],[.27,-5,-31],[.34,-27,-17],[.42,-5,-31],
   ...contact.map(([t,y])=>[t,-gap/2,y]),[.88,-9,6],[1,-9,-5]]);
  arm(plume,[[0,9,-5],[.38,9,-5],[.47,11,-26],
   ...contact.map(([t,y])=>[t,gap/2,y-6]),[.87,9,-5],[1,9,-5]]);
  finishScene('waving',duration)
 }
 function peek(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('peeking');
  finishScene('peeking',4800)
 }
 // 04 · Le bâillement contagieux. Repères du dessin original (700 × 700).
 const bulle=$('#hBulle');
 function sleepyFace(actor,eyes,mouth,tint){
  const swirls=eyes.map(([x,y,a,b])=>{
   const d=2*Math.max(a,b)+12;
   return `<use href="#dizzyEye" x="${x-d/2}" y="${y-d/2}" width="${d}" height="${d}"/>`
  }).join('');
  actor.querySelector('span').insertAdjacentHTML('beforeend',`<svg class="hSwirls" aria-hidden="true" viewBox="0 0 700 700">${swirls}</svg>`);
  const lids=eyes.map(([x,y,a,b,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">
   <ellipse rx="${a+6}" ry="${b+6}" fill="url(#${tint})"/>
   <path d="M-${a-4} 0 Q0 44 ${a-4} 0" fill="none" stroke="#29163e" stroke-width="16" stroke-linecap="round"/></g>`).join('');
  actor.querySelector('span').insertAdjacentHTML('beforeend',`<svg class="hSleep" aria-hidden="true" viewBox="0 0 700 700">
   <g class="lids">${lids}</g>
   <g transform="${mouth}">
    <ellipse rx="74" ry="81" fill="url(#${tint})"/>
    <g class="gape"><ellipse rx="49" ry="76" fill="url(#cherry)" stroke="#75143b" stroke-width="6"/><ellipse cy="44" rx="33" ry="24" fill="url(#peach)"/></g>
    <g class="hold"><path d="M-55 2 Q-32 -19 -9 0 T45 0" fill="none" stroke="#491738" stroke-width="15" stroke-linecap="round"/>
     <g fill="#ff91ad" stroke="#3fadf5" stroke-width="8"><ellipse cx="-134" cy="0" rx="56" ry="49"/><ellipse cx="145" cy="0" rx="59" ry="50"/></g>
     <path d="M-162 -9l13 -13m5 17 13 -13m245 2 13 -13m6 17 13 -13" stroke="white" stroke-width="9" stroke-linecap="round"/>
    </g>
   </g>
   <g class="seal119">
    ${actor===bulle?`<defs><radialGradient id="puff119" cx=".4" cy=".29" r=".75">
     <stop stop-color="#6ce1ff"/><stop offset=".52" stop-color="#20aeff"/><stop offset=".87" stop-color="#0872eb"/><stop offset="1" stop-color="#0643bf"/>
    </radialGradient></defs>
    ${[[-1,150],[1,522]].map(([side,x])=>`<g transform="translate(${x} 405)">
     <g class="cheek119">
      <ellipse rx="146" ry="127" fill="url(#puff119)"/>
      <ellipse cx="${side*36}" cy="-12" rx="50" ry="33" fill="#ff91b3"/>
      <path d="M${side*36-18} -4l11 -16m10 16 11 -16" stroke="white" stroke-width="8" stroke-linecap="round"/>
     </g></g>`).join('')}`:''}
    <g transform="${mouth}"><path class="zip119" d="M-50 1 Q-26 -13 0 1 T50 1" stroke="#432044" stroke-width="15" stroke-linecap="round"/></g>
   </g>
   <g class="bead"><path d="M572 132Q681 260 590 268Q511 263 572 132Z" fill="#44dcff" stroke="white" stroke-width="10"/><ellipse cx="562" cy="223" rx="9" ry="19" fill="white"/></g>
  </svg>`)
 }
 sleepyFace(plume,[[319,306,65,56,-17],[511,263,42,57,-24]],'translate(446 361) rotate(-17)','roseTint');
 sleepyFace(bulle,[[237,256,47,59,25],[450,294,66,55,11]],'translate(322 356) rotate(11) scale(1.12 1.15)','skyTint');
 function yawn(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('yawning');
  const duration=6000;
  function animate(actor,selector,property,steps){
   const el=selector?actor.querySelector(selector):actor;
   poses.push(el.animate(steps.map(([offset,value])=>({offset,[property]:value,easing:'ease-in-out'})),duration))
  }
  function show(actor,selector,start,end){
   animate(actor,selector,'opacity',[[0,0],[start,0],[start+.035,1],[end-.035,1],[end,0],[1,0]])
  }
  show(plume,'.hSleep',0,.42);
  show(plume,'.lids',.04,.4);
  animate(plume,'.gape','transform',[[0,'scale(.3)'],[.16,'scale(1)'],[.27,'scale(.94)'],[.42,'scale(.2)']]);
  animate(plume,null,'transform',[[0,'none'],[.16,'translateY(-5%) rotate(-12deg)'],[.31,'rotate(-8deg)'],[.41,'rotate(6deg)'],[.6,'rotate(11deg)'],[.72,'translateX(-4%) rotate(-10deg)'],[1,'none']]);
  show(bulle,'.hSleep',.25,.98);
  show(bulle,'.hold',.25,.64);
  show(bulle,'.bead',.39,.68);
  show(bulle,'.lids',.53,.95);
  show(bulle,'.gape',.59,1);
  animate(bulle,'.gape','transform',[[0,'scale(0)'],[.6,'scale(.1)'],[.71,'scale(1.63)'],[.82,'scale(1.45)'],[.88,'scale(1.55)'],[.98,'scale(.2)']]);
  const shake=Array.from({length:10},(_,i)=>[.36+i*.026,'rotate('+(i%2?-4:4)+'deg) scale(1.04,.96)']);
  animate(bulle,null,'transform',[[0,'none'],[.24,'rotate(-9deg)'],...shake,[.62,'scale(1.1,.86)'],[.71,'translateY(-7%) rotate(13deg) scale(1.12)'],[.88,'rotate(10deg) scale(1.07)'],[.95,'scale(1.05,.94)'],[1,'none']]);
  finishScene('yawning',duration)
 }
 // 05 · La courte échelle. Centres en centièmes de largeur de l’île.
 function climb(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('climbing');
  const duration=8200,up='cubic-bezier(.2,.6,.5,1)',fall='cubic-bezier(.5,0,.8,.4)';
  function path(el,x0,y0,size,frames){
   const keys=frames.map(([offset,x,y,r,s,sy=s,easing='ease-in-out'])=>({
    offset:offset<1?offset*7000/duration:1,easing,transform:'translate('+(x-x0)*100/size+'%,'+(y-y0)*100/size+'%) rotate('+r+'deg) scale('+s+','+sy+')'
   }));
   if(el.id==='hWish')keys.splice(-1,0,{...keys.at(-2),offset:.96});
   poses.push(el.animate(keys,duration))
  }
  path($('#hDemo'),50,19.18,20,[[0,50,19.18,7,1],[.14,12,22,-18,.54],[.78,12,22,-18,.54],[.95,50,19.18,7,1]]);
  path(plume,26,20.92,34,[
   [0,26,20.92,0,1],[.15,43,29,0,.67],[.25,43,29,0,.67],[.31,43,31,0,.78,.52],
   [.38,43,28,0,.64,.71],[.47,44,28,5,.65,.71],[.53,43,28,-6,.65,.71],
   [.58,45,29,14,.68,.65],[.63,41,31,-22,.73,.53],[.68,34,32,-83,.46,.88],
   [.73,31,27,-99,.7],[.78,29,29,-86,.75],[.84,29,29,-86,.75],[.94,26,19,5,.95],[1,26,20.92,0,1]]);
  path(bulle,74,20.92,34,[
   [0,74,20.92,0,1],[.13,67,28,-9,.7],[.17,66,31,-6,.81,.49,up],
   [.25,48,9,-14,.62, .62,fall],[.31,43,15,0,.68,.55],[.38,43,9.5,0,.63],
   [.47,47,10,-17,.64],[.53,40,10,7,.64],[.58,50,11.5,12,.64,.64,fall],
   [.63,55,15,42,.65,.65,fall],[.69,62,32,93,.46,.88,up],[.75,66,22,126,.69,.69,fall],
   [.81,68,30,94,.62,.76],[.85,68,28,88,.73],[.92,71,22,-9,.94],[.95,73,23,3,1.04,.89],[1,74,20.92,0,1]]);
  path($('#hWish'),50,24,10,[
   [0,71,3,-95,0],[.09,65,6,12,1.08],[.25,60,5,-12,.94],[.4,59,5,8,1],
   [.47,57,9,-9,.9],[.53,51,12,15,.9],[.58,60,14,35,.9,.9,up],
   [.69,78,3,220,1],[.81,75,4,340,.98,.98,fall],[.92,79,13,370,.78],
   [.95,81,15,380,.76],[.99,82,11,387,.74],[1,82,10,395,0]]);
  finishScene('climbing',duration)
 }
 // 06 · La pêche aux nuages
 function fish(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('fishing');
  const duration=9000;
  function playFrames(el,keys){poses.push(el.animate(keys,{duration,fill:'none'}))}
  function move(id,steps){
   playFrames($(id),steps.map(([offset,x,y,r=0,s=1])=>({offset,easing:'ease-in-out',
    transform:'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')'})))
  }
  playFrames($('#hDemo'),[[0,'rotate(7deg)'],[.09,'translate(118%,12%) scale(.46)'],[.91,'translate(118%,12%) scale(.46)'],[1,'rotate(7deg)']].map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})));
  // Le fil joint le scion au bouchon, même pendant le lancer.
  const rod=[],line=[],bob=[];
  for(const [offset,angle,x,y,size=1] of [
   [0,23,308,100,0],[.09,23,270,56],[.18,-10,224,145],[.24,0,226,151],
   [.31,0,226,145],[.34,-5,226,163],[.38,0,226,146],[.41,-6,226,166],
   [.48,8,238,54],[.55,0,226,66],[.68,0,226,66],[.78,18,249,42],[.85,18,308,100,0],[1,18,308,100,0]
  ]){
   const a=angle*Math.PI/180,tx=308+size*(-74*Math.cos(a)+72*Math.sin(a)),ty=100+size*(-74*Math.sin(a)-72*Math.cos(a));
   const frame={offset,easing:'ease-in-out'};
   rod.push({...frame,transform:'translate(308px,100px) rotate('+angle+'deg) scale('+size+') translate(-300px,-96px)'});
   line.push({...frame,transform:'translate('+tx+'px,'+ty+'px) rotate('+Math.atan2(tx-x,y-ty)+'rad) scaleY('+Math.hypot(tx-x,y-ty)/100+')',opacity:size});
   bob.push({...frame,transform:'translate('+x+'px,'+y+'px) scale('+size+')'})
  }
  playFrames($('#rod83'),rod);playFrames($('#line83'),line);playFrames($('#float83'),bob);
  move('#mistCloud83',[[0,250,176,0,0],[.12,229,169],[.31,226,168],[.35,226,176,-5],[.38,226,167],[.41,226,175,5],[.5,233,174],[.63,292,184,8,0],[1,292,184,0,0]]);
  move('#mate83',[[0,108,144,0,0],[.08,108,144,-5,.81],[.58,108,144,-5,.81],[.65,101,132,17,.86],[.7,108,144,-5,.81],[.81,108,144,-5,.81],[.86,108,130,8,.84],[.92,108,144,-5,.81],[1,108,144,0,0]]);
  move('#catch83',[[0,226,161,0,0],[.41,226,161,0,0],[.48,238,54,-22,1.14],[.55,226,66,16,1.14],[.61,226,66,-9,1.14],[.68,226,66,4,1.14],[.74,177,71,41,1],[.81,160,139,8,.81],[.86,160,125,18,.84],[.92,160,139,8,.81],[1,160,139,0,0]]);
  move('#oops83',[[0,60,35,0,0],[.54,60,35,0,0],[.59,60,35,-13,1.25],[.69,60,35,-13,1],[.76,60,35,0,0],[1,60,35,0,0]]);
  playFrames(plume,[[0,'none'],[.57,'none'],[.65,'translateY(-7%) rotate(-5deg)'],[.7,'none'],[.81,'none'],[.86,'translateY(-8%)'],[.92,'none'],[1,'none']].map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})));
  playFrames(bulle,[[0,0],[.09,9],[.18,-5],[.26,0],[.41,-6],[.48,10],[.59,0],[.74,-8],[.83,0],[.86,7],[.91,0],[1,0]].map(([offset,r])=>({offset,transform:'rotate('+r+'deg)',easing:'ease-in-out'})));
  finishScene('fishing',duration)
 }
 // 07 · Le déménagement
 plume.insertAdjacentHTML('beforeend',`<svg class="holiday84" id="shades84" viewBox="0 0 700 700" aria-hidden="true">
  <g transform="translate(413 286) rotate(-13)" stroke="#251631" stroke-width="20" stroke-linecap="round">
   <path d="M-205 -35H193M-25 -5Q0-34 25-5" fill="none"/>
   <path fill="#292450" d="M-179-34H-20Q-19 78-96 78Q-173 77-179-34ZM25-34H169Q171 77 99 77Q28 78 25-34Z"/>
   <path d="M-145 10l21-20m-10 45 45-45M66 8l19-18m-9 43 41-43" stroke="#9eebff" stroke-width="12"/>
  </g></svg>`);
 bulle.insertAdjacentHTML('beforeend',`<svg class="holiday84" viewBox="0 0 700 700" aria-hidden="true">
  <g id="stare84" fill="url(#skyTint)">
   <ellipse cx="237" cy="256" rx="59" ry="71"/><ellipse cx="450" cy="294" rx="74" ry="59"/>
   <ellipse cx="322" cy="359" rx="80" ry="81"/>
   <g transform="rotate(10 334 292)" fill="none" stroke="#261744" stroke-width="19" stroke-linecap="round">
    <path d="M180 268h110m95 0h110M290 367h80"/><path d="M211 270v19m205-19v19" stroke-width="29"/>
   </g>
  </g><g id="tinyShade84"><use href="#shade84"/></g>
 </svg>`);
 function vacation(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('vacation');
  const duration=10000;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,x,y,r=0,s=1,sy=s])=>({
    offset,easing:'ease-in-out',transform:'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+','+sy+')'
   })),duration))
  }
  function actor(el,frames){
   poses.push(el.animate(frames.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  actor($('#hDemo'),[[0,'rotate(7deg)'],[.1,'translate(118%,12%) scale(.36)'],[.91,'translate(118%,12%) scale(.36)'],[1,'rotate(7deg)']]);
  track($('#bigSeat84'),[[0,87,162,-78,0],[.06,87,162,-78,0],[.15,61,181,0,1.05],[.19,64,178,0,1],[.89,64,178],[.97,87,162,-78,0],[1,87,162,-78,0]]);
  track($('#bigShade84'),[[0,86,171,0,0],[.18,86,171,0,0],[.24,102,58,-16,.16,1],[.3,112,52,-12,1.03,1],[.33,112,56,-12,.94],[.88,112,56,-12,.94],[.95,86,171,0,0],[1,86,171,0,0]]);
  actor(plume,[[0,'none'],[.12,'translate(16%,-19%) rotate(9deg) scale(.71)'],[.19,'translate(15%,-1%) rotate(-22deg) scale(.72)'],[.24,'translate(15%,-7%) rotate(-22deg) scale(.72)'],[.89,'translate(15%,-7%) rotate(-22deg) scale(.72)'],[.94,'translateY(-13%)'],[1,'none']]);
  actor($('#shades84'),[[0,'translateY(-20%) scale(0)'],[.26,'translateY(-20%) scale(0)'],[.33,'translateY(3%) scale(1.05)'],[.36,'none'],[.88,'none'],[.94,'translateY(-20%) scale(0)'],[1,'scale(0)']]);
  actor(bulle,[[0,'none'],[.16,'rotate(-15deg)'],[.26,'translateY(-10%)'],[.32,'none'],[.4,'translateY(-8%)'],[.46,'none'],[.53,'rotate(14deg)'],[.59,'translateY(-17%) scale(.9)'],[.64,'translateY(3%) scale(.95,.8)'],[.69,'rotate(-10deg) scale(.9)'],[.76,'scale(.9)'],[.81,'translateY(4%) scale(.95,.81)'],[.85,'scale(.9)'],[.94,'scale(.9)'],[1,'none']]);
  track($('#tinySeat84'),[[0,330,183,0,0],[.51,330,183,0,0],[.6,322,186,0,.49],[.64,326,189,0,.42,.18],[.69,326,186,0,.42,.31],[.92,326,186,0,.42,.31],[1,330,183,0,0]]);
  track($('#tinyShade84'),[[0,346,26,0,0],[.71,346,26,0,0],[.76,346,-67,16,1],[.81,346,8,16,.91],[.91,346,8,16,.91],[.97,346,8,16,0],[1,346,8,16,0]]);
  poses.push($('#stare84').animate([0,.63,.66,.92,.95,1].map((offset,i)=>({offset,opacity:i===2||i===3?1:0})),duration));
  finishScene('vacation',duration)
 }
 // 08 · Le panneau. Le manche reste dans la main de Bulle.
 function signal(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('signaling');
  const duration=9000;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  track($('#hDemo'),[[0,'rotate(7deg)'],[.09,'translate(118%,12%) scale(.36)'],[.91,'translate(118%,12%) scale(.36)'],[1,'rotate(7deg)']]);
  track($('#hPole'),[[0,'rotate(-67deg) scale(0)'],[.13,'rotate(3deg) scale(1.01)'],[.17,'none'],[.62,'none'],[.69,'rotate(-18deg)'],[.75,'none'],[.91,'none'],[1,'rotate(-65deg) scale(0)']]);
  track($('#hBoard'),[[0,180],[.22,180],[.27,174],[.32,180],[.61,180],[.65,193],[.74,-8],[.78,0],[1,0]].map(([t,r])=>[t,'translate(243px,50px) rotate('+r+'deg)']));
  track(plume,[[0,'none'],[.14,'translate(-12%,4%) scale(.91)'],[.25,'translate(-12%,4%) rotate(32deg) scale(.91)'],[.31,'translate(-12%,4%) rotate(18deg) scale(.91)'],[.4,'translate(-12%,6%) rotate(95deg) scale(.91)'],[.48,'translate(-12%,4%) rotate(187deg) scale(.91)'],[.52,'translate(-12%,4%) rotate(180deg) scale(.91)'],[.76,'translate(-12%,4%) rotate(180deg) scale(.91)'],[.83,'translate(-12%,4%) rotate(367deg) scale(.91)'],[.87,'translate(-12%,4%) rotate(360deg) scale(.91)'],[1,'rotate(360deg)']]);
  track(bulle,[[0,0],[.12,8],[.18,0],[.35,0],[.49,19],[.54,19],[.59,-8],[.64,0],[.77,0],[.83,-7],[.88,0],[1,0]].map(([t,r])=>[t,'rotate('+r+'deg)']));
  track($('#hIdea'),[[0,0],[.54,0],[.59,1.3],[.62,1],[.68,1],[.72,0],[1,0]].map(([t,s])=>[t,'translate(449px,42px) rotate(15deg) scale('+s+')']));
  finishScene('signaling',duration)
 }
 // 09 · Le pique-nique
 function lunch(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('lunching');
  const duration=11000;
  function track(el,frames){
   poses.push(el.animate(frames.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function prop(id,frames){
   track($(id),frames.map(([t,x,y,r=0,s=1])=>[t,'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')']))
  }
  track($('#hDemo'),[[0,'rotate(7deg)'],[.1,'translate(118%,12%) scale(.36)'],[.92,'translate(118%,12%) scale(.36)'],[1,'rotate(7deg)']]);
  prop('#cloth86',[[0,250,169,0,0],[.1,250,169],[.92,250,169],[1,250,169,0,0]]);
  prop('#hamper86',[[0,98,162,0,0],[.11,98,162,-8,1],[.18,98,162],[.9,98,162],[1,98,162,0,0]]);
  // Même trajet pour la fourmi et son butin, avec une pause pour les saluer.
  const trip=[[.57,250,174],[.61,271,173],[.64,289,176],[.67,310,172],[.7,334,175],[.74,360,170],[.79,361,170],[.82,384,172],[.86,420,163],[.9,455,151],[.95,504,145],[1,560,144]];
  prop('#guest86',[[0,122,183,0,0],[.32,122,183,0,0],[.39,160,185],[.5,250,184],...trip]);
  track($('#wave86'),[[0,120],[.73,120],[.745,5],[.755,53],[.765,5],[.775,53],[.785,5],[.805,120],[1,120]].map(([t,r])=>[t,'translate(18px,0px) rotate('+r+'deg)']));
  prop('#lastBerry86',[[0,99,140,0,0],[.1,99,140,0,0],[.16,189,63,25],[.21,250,131],[.52,250,131],
   ...trip.map(([t,x,y],i)=>[t,x,y-48,i%2?7:-7])]);
  for(const [actor,d] of [[plume,1],[bulle,-1]]){
   const lean=(x,y,r,s=.84)=>'translate('+d*x+'%,'+y+'%) rotate('+d*r+'deg) scale('+s+')';
   track(actor,[[0,'none'],[.1,lean(0,-8,0)],[.21,lean(1,-8,12)],
    [.27,lean(d===1?22:0,-3,19)],[.34,lean(d===1?0:22,-3,19)],
    [.43,lean(29,-3,12)],[.48,lean(30,-3,12)],[.53,lean(18,-12,-14)],
    [.6,lean(15,-9,4)],[.67,lean(15,-4,18)],[.74,lean(9,-10,21*d)],
    [.79,lean(9,-10,21*d)],[.89,lean(3,-7,26*d)],[1,'none']]);
   const face=actor.querySelector('.hSleep');
   track(face,[[0,'scale(0)'],[.58,'scale(0)'],[.62,'scale(1)'],[.9,'scale(1)'],[.94,'scale(0)'],[1,'scale(0)']]);
   const surprise=actor.querySelector('.shock86')||document.createElement('b');
   surprise.className='shock86';surprise.textContent='!';surprise.setAttribute('aria-hidden','true');
   actor.append(surprise);
   track(surprise,[[0,'scale(0)'],[.59,'scale(0)'],[.64,'scale(1.2)'],[.73,'scale(1)'],[.78,'scale(0)'],[1,'scale(0)']])
  }
  finishScene('lunching',duration)
 }
 // 10 · La nuit tombe !
 function camp(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('camping');
  const duration=14000;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function prop(id,steps){
   track($(id),steps.map(([t,x,y,r=0,s=1])=>[t,'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')']))
  }
  track($('#hDemo'),[[0,'rotate(7deg)'],[.11,'translate(146%,19%) scale(.21)'],[.9,'translate(146%,19%) scale(.21)'],[1,'rotate(7deg)']]);
  prop('#moon87',[[0,62,110,-40,0],[.15,59,39,-12,.85],[.88,59,31,8,.85],[1,59,80,40,0]]);
  prop('#tent87',[[0,250,138,0,0],[.1,250,138,0,0],[.19,250,138,0,.94],[.22,250,138,0,.87],[.9,250,138,0,.87],[.98,250,138,0,0],[1,250,138,0,0]]);
  prop('#fire87',[[0,232,187,0,0],[.18,232,187,0,0],[.24,232,187],[.89,232,187],[.97,232,187,0,0],[1,232,187,0,0]]);
  prop('#camper87',[[0,524,174,0,0],[.26,524,174,0,0],[.31,490,173],[.35,450,179],[.39,408,174],[.43,366,179],[.47,325,174],[.51,286,172],[.64,286,172],[.69,312,166],[.73,294,143,-8,.9],[.77,264,126,0,.74],[.8,261,116,0,0],[1,261,116,0,0]]);
  track($('#stick87'),[[0,90],[.34,90],[.43,45],[.53,39],[.57,47],[.62,39],[.69,91],[.78,106],[1,106]].map(([t,r])=>[t,'translate(0px,-10px) rotate('+r+'deg)']));
  track($('#eyes87'),[[0,0],[.8,0],[.815,1],[.84,1],[.85,.06],[.86,1],[.89,1],[.91,0],[1,0]].map(([t,s])=>[t,'translateY(-38px) scaleY('+s+') translateY(38px)']));
  for(const [actor,d] of [[plume,1],[bulle,-1]]){
   const tilt=(r,x=18,y=11)=>'translate('+(-d*x)+'%,'+y+'%) rotate('+(r*d)+'deg) scale(.71)';
   track(actor,[[0,'none'],[.14,tilt(0)],[.24,tilt(7)],[.36,tilt(8)],[.45,tilt(-12,19,3)],[.54,tilt(19)],[.64,tilt(18)],[.69,tilt(-7)],[.8,tilt(10,14)],[.85,tilt(-14,21,0)],[.91,tilt(0)],[1,'none']]);
   track(actor.querySelector('.hSleep'),[[0,'scale(0)'],[.4,'scale(0)'],[.45,'scale(1)'],[.88,'scale(1)'],[.91,'scale(0)'],[1,'scale(0)']])
  }
  finishScene('camping',duration)
 }
 // 11 · La civilisation
 function village(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('settling');
  const duration=14000;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function prop(id,steps){
   track($(id),steps.map(([t,x,y,r=0,s=1])=>[t,'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')']))
  }
  track($('#hDemo'),[[0,'rotate(7deg)'],[.09,'translate(146%,19%) scale(.21)'],[.92,'translate(146%,19%) scale(.21)'],[1,'rotate(7deg)']]);
  prop('#hut88',[[0,237,133,0,0],[.12,237,133,0,.98],[.15,237,133,0,.88],[.92,237,133,0,.88],[1,237,133,0,0]]);
  prop('#mail88',[[0,332,135,0,0],[.12,332,135,0,0],[.18,332,135,7,.89],[.21,332,135,0,.75],[.91,332,135,0,.75],[.98,332,135,0,0],[1,332,135,0,0]]);
  prop('#plot88',[[0,250,169,0,0],[.15,250,169,0,0],[.22,250,169],[.91,250,169],[.98,250,169,0,0],[1,250,169,0,0]]);
  // Même repère pour les fruits et la brouette une fois la récolte chargée.
  prop('#haul88',[[0,197,177],[.68,197,177],[.72,190,177,-5],[.76,235,176,3],[.81,306,176,-4],[.86,399,158,3],[.92,497,147,-5],[.97,617,144],[1,617,144]]);
  const cart=[[0,-260,-12],[.31,-260,-12],[.38,-161,-6],[.45,-56,0],[.49,0,0],[1,0,0]];
  prop('#cart88',cart);prop('#tray88',cart);
  for(const [i,name] of ['A','B','C'].entries()){
   const x=i*54-1,t=.49+i*.066,ex=[-24,20,-2][i],ey=i===2?-71:-36;
   prop('#fruit'+name+'88',[[0,x,-37,0,0],[.2+i*.031,x,-37,0,0],[.26+i*.031,x,-47,0,.74],[.29+i*.031,x,-42,0,.64],
    [t,x,-42,0,.64],[t+.036,(x+ex)/2,-113,35,.68],[t+.066,ex,ey,-12+i*12,.68],[1,ex,ey,-12+i*12,.68]])
  }
  for(const [actor,d] of [[plume,1],[bulle,-1]]){
   const tilt=(r,x=20,y=4)=>'translate('+(-d*x)+'%,'+y+'%) rotate('+(r*d)+'deg) scale(.66)';
   track(actor,[[0,'none'],[.12,tilt(0)],[.32,tilt(13)],[.42,tilt(-8)],[.49,tilt(10)],[.53,tilt(-12,21,-4)],[.6,tilt(10)],[.66,tilt(-15,21,-4)],[.73,tilt(12)],[.84,tilt(19*d)],[.92,tilt(27*d)],[1,'none']]);
   track(actor.querySelector('.hSleep'),[[0,'scale(0)'],[.49,'scale(0)'],[.53,'scale(1)'],[.91,'scale(1)'],[.95,'scale(0)'],[1,'scale(0)']])
  }
  finishScene('settling',duration)
 }
 // 12 · L’installation définitive
 function census(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('counting');
  const duration=14000;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function prop(id,steps){
   track($(id),steps.map(([t,x,y,r=0,s=1])=>[t,'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')']))
  }
  track($('#hDemo'),[[0,'rotate(7deg)'],[.09,'translate(155%,15%) scale(.21)'],[.93,'translate(155%,15%) scale(.21)'],[1,'rotate(7deg)']]);
  prop('#welcome89',[[0,355,150,62,0],[.09,271,173,10,.94],[.13,250,184,-3],[.16,250,180],[.93,250,180],[1,250,180,0,0]]);
  // La troisième habitante porte sa plaque au-dessus de la tête.
  const walk=[[0,544,165],[.25,544,165],[.31,455,167],[.36,401,179],[.41,344,188],[.46,318,185],[.5,319,197]];
  prop('#resident89',[...walk,[.56,337,139,-8],[.59,353,139],[.68,353,139],[.72,342,132],[.77,300,184],[.8,301,172],[.82,300,184],[.86,300,184,-28],[.9,300,184],[.94,300,184],[1,300,184,0,0]]);
  prop('#three89',[...walk.map(([t,x,y],i)=>[t,x,y-46,i%2?7:-7]),[.56,319,101,-6],[.6,319,101,0],[.63,319,101,4],[.67,319,101,-3],[.93,319,101,-3],[1,250,180,-3,0]]);
  prop('#hammer89',[[0,352,134,0,0],[.57,352,134,0,0],[.6,352,130,28],[.625,352,130,-33,1.24],[.646,352,130,20],[.666,352,130,-33,1.24],[.69,352,130,12,0],[1,352,130,0,0]]);
  prop('#tap89',[[0,319,79,0,0],[.62,319,79,0,0],[.63,319,79],[.645,319,79,0,0],[.66,319,79,0,0],[.67,319,79],[.69,319,79,0,0],[1,319,79,0,0]]);
  prop('#love89',[[0,300,155,0,0],[.81,300,155,0,0],[.845,343,158,12,.73],[.91,349,151,9,.64],[.96,354,138,0,0],[1,299,138,0,0]]);
  for(const [actor,d] of [[plume,1],[bulle,-1]]){
   const tilt=(r,x=28,y=7)=>'translate('+(-d*x)+'%,'+y+'%) rotate('+(r*d)+'deg) scale(.66)';
   track(actor,[[0,'none'],[.08,tilt(d===1?0:15,24,-3)],[.14,tilt(0)],[.28,tilt(-8)],[.4,tilt(14)],[.54,tilt(7)],[.625,tilt(-12,29,-1)],[.645,tilt(0)],[.67,tilt(-13,29,-2)],[.73,tilt(7)],[.82,tilt(15)],[.865,tilt(0,27,-4)],[.9,tilt(5)],[1,'none']]);
   track(actor.querySelector('.hSleep'),[[0,'scale(0)'],[.4,'scale(0)'],[.44,'scale(1)'],[.72,'scale(1)'],[.76,'scale(0)'],[1,'scale(0)']])
  }
  finishScene('counting',duration)
 }
 // Première bêtise autour de Jouer : le bouton reste immobile et cliquable.
 function insist(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('insisting');
  const duration=7400,arm=plume.querySelector('em');
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  const a=plume.getBoundingClientRect(),b=play.getBoundingClientRect();
  const dx=b.left+b.width*.5-a.left-a.width*.81,dy=b.top+b.height*.5-a.top-a.height*.49;
  const angle=Math.atan2(dy,dx)*180/Math.PI;
  const side=b.left>a.right;
  track($('#hDemo'),[[0,'rotate(7deg)'],[.1,'translate(128%,20%) scale(.3)'],[.91,'translate(128%,20%) scale(.3)'],[1,'rotate(7deg)']]);
  track(bulle,[[0,'none'],[.13,side?'translate(6%,32%) scale(.59)':'rotate(-12deg)'],[.58,side?'translate(6%,32%) scale(.59)':'rotate(-12deg)'],[.67,side?'translate(8%,36%) rotate(9deg) scale(.52)':'translate(7%,-9%) rotate(17deg)'],[.91,side?'translate(6%,32%) scale(.59)':'rotate(9deg)'],[1,'none']]);
  const beats=[[0,-25,24],[.12,angle,41],[.26,angle,41],[.33,-30,25],[.41,angle,56],[.53,angle,56],[.61,-38,24],[.69,angle,side?119:72],[.73,angle,side?101:62],[.77,angle,side?119:72],[.91,angle,side?119:72],[1,-25,24]];
  poses.push(arm.animate(beats.map(([offset,r,w])=>({offset,transform:'rotate('+r+'deg)',width:w+'%',easing:'ease-in-out'})),duration));
  const taps=[0,.12,.26,.33,.41,.53,.61,.69,.73,.77,.91,1];
  poses.push(play.animate(taps.map((offset,i)=>({offset,filter:[1,2,4,5,7,9,10].includes(i)?'brightness(1.13) drop-shadow(0 0 '+(6+i)+'px #ffbd24)':'none',easing:'ease-in-out'})),duration));
  plume.querySelectorAll('.hint91').forEach((el,i)=>{
   const start=[.06,.35,.63][i],end=[.31,.59,.95][i];
   track(el,[[0,'scale(0)'],[start,'scale(0)'],[start+.07,'scale(1.08)'],[end-.05,'scale(1)'],[end,'scale(0)'],[1,'scale(0)']])
  });
  finishScene('insisting',duration)
 }
 function springSound(i){
  if(!levelFor('bounceHome')||!arm()||audio.state!=='running')return;
  const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
  const length=[.29,.46,.78][i];
  const curve=Float32Array.from({length:160},(_,k)=>{
   const u=k/159;
   return 145+(140+i*65)*(1-Math.exp(-14*u))+(78+i*54)*Math.sin(u*(17+i*8))*Math.exp(-3*u)
  });
  osc.frequency.setValueCurveAtTime(curve,now,length);
  gain.gain.setValueAtTime(0,now);
  gain.gain.linearRampToValueAtTime(.17,now+.012);
  gain.gain.exponentialRampToValueAtTime(.0001,now+length);
  osc.connect(gain);gain.connect(channel('bounceHome'));
  osc.start(now);osc.stop(now+length);
  poses.push({cancel:()=>gain.disconnect()})
 }
 // 02 · Le trampoline. Les coordonnées suivent la disposition réelle de l’île.
 function trampoline(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('bouncing');
  const p=plume.getBoundingClientRect(),b=bulle.getBoundingClientRect(),j=play.getBoundingClientRect();
  const w=b.width,x=b.left+w/2,y=b.top+w/2,side=j.left>b.left;
  const scale=Math.min(side?.70:.91,(j.top-6)/(1.65*w)),floor=j.top-.45*w*scale;
  const mid=j.left+j.width/2,high=Math.max(w*scale*.59,floor-w*1.67);
  const catchX=side?j.left-w*.15:mid+w*.38,catchY=side?Math.max(w,high):Math.max(high,y-w*.42);
  const ax=p.left+.81*w,ay=p.top+.49*w;
  // Temps, centre, rotation, écrasement, longueur du bras, hauteur de l’arc.
  const path=[
   [0,x,y,0,1,0,0],[.08,x,y+6,-12,.82,0,0],
   [.24,side?mid-j.width*.15:mid+j.width*.18,floor,0,.72,0,w*.5],
   [.41,mid-j.width*.18,floor,360,.66,0,Math.min(w*.87,floor-.55*w*scale)],
   [.60,side?mid-j.width*.06:mid+j.width*.12,floor,720,.58,0,Math.min(w*1.27,floor-.55*w*scale)],
   [.735,catchX,catchY,900,1,1,0],
   [.80,catchX,catchY+w*.08,914,1,1,0],
   [.91,x,y-w*.24,1080,1,1,w*.12],
   [.95,x,y+5,1080,.85,0,0],[1,x,y,1080,1,0,0]
  ];
  const body=[],arm=[],light=[],face=[],duration=11400;
  const impacts=[2040,3485,5100],pause=320;
  function compression(ms){
   let d=0;
   impacts.forEach((start,i)=>{
    const u=ms-start,release=u-(i===2?pause:0);
    if(u< -120)return;
    const strength=[.14,.28,.46][i];
    if(release<=0)d+=strength*Math.min(1,1+u/120);
    else d+=strength*Math.cos(release*.019)*Math.exp(-release/(i===2?2400:240))*(Math.max(0,1-release/6000));
   });
   return d
  }
  for(let n=0,k=1;n<=400;n++){
   const offset=n/400,ms=offset*8500+(offset>.60?pause:0);
   const d=compression(ms);
   while(offset>path[k][0])k++;
   const a=path[k-1],z=path[k],t=(offset-a[0])/(z[0]-a[0]);
   const mix=(i,u=t)=>a[i]+(z[i]-a[i])*u;
   const q=mix(1)-(side&&(k===3||k===4)?w*.69*4*t*(1-t):0),r=mix(2,k===5?t*(2-t):t)-4*z[6]*t*(1-t);
   const rotation=mix(3,t*t*(3-2*t)),rad=rotation*Math.PI/180;
   const squash=Math.max(0,...path.map(v=>(1-v[4])*Math.max(0,1-Math.abs(offset-v[0])/.035)));
   const size=1+(scale-1)*Math.min(1,offset/.18,(1-offset)/.09);
   body.push({offset,transform:'translate('+(q-x)+'px,'+(r-y+(Math.abs(offset-.24)<.018||Math.abs(offset-.41)<.018||Math.abs(offset-.6)<.018?d*j.height*Math.max(0,Math.min(1,(.018-Math.min(Math.abs(offset-.24),Math.abs(offset-.41),Math.abs(offset-.60)))*150)):0)+w*size*.45*squash)+'px) rotate('+rotation+'deg) scale('+size*(1+squash*.45)+','+size*(1-squash)+')'});
   // Plume attrape le pied et accompagne la fin du salto.
   const dx=q-w*size*(.36*Math.sin(rad)-.21*Math.cos(rad))-ax,dy=r+w*size*(.36*Math.cos(rad)+.21*Math.sin(rad))-ay;
   const reach=mix(5,k===5?t**4:t),angle=Math.atan2(dy,dx)*180/Math.PI;
   arm.push({offset,width:(.26*w+reach*(Math.hypot(dx,dy)-.09*w))+'px',transform:'rotate('+(52+(angle-52)*reach)+'deg)'});
   light.push({offset,filter:'brightness('+(1+squash*.7)+') drop-shadow(0 0 '+(squash*44)+'px #ffcf38)'});
  }
  // La troisième compression se prolonge avant le décollage.
  for(const frames of [body,arm,light]){
   for(const f of frames)f.offset=(f.offset*8500+(f.offset>.60?pause:0))/duration;
   frames.splice(241,0,{...frames[240],offset:(5100+pause)/duration});
  }
  for(let ms=0;ms<=duration;ms+=10){
   const d=compression(ms);
   face.push({offset:ms/duration,transform:'scale('+(1+.31*d)+','+(1-d)+')'})
  }
  // Nouvelle prise d’élan, interception sur le sommet du crâne, puis relâchement.
  for(const [ms,lean,press,hold] of [[9060,0,0,0],[9560,1,0,0],[9700,1,0,1],[9860,.65,1,1],[10040,.55,.68,1],[10300,.55,.83,1],[10750,.55,.83,1],[11100,0,0,.7],[11400,0,0,0]]){
   const offset=ms/duration,dx=(side?1:-1)*lean*.12*w,dy=w*(.04*lean+.09*press);
   const tilt=(side?1:-1)*lean*19;
   body.push({offset,transform:'translate('+dx+'px,'+dy+'px) rotate('+(1080+tilt)+'deg) scale('+(1+.09*press)+','+(1-.18*press)+')'});
   const hx=x+dx+w*.39*Math.sin(tilt*Math.PI/180)-ax,hy=y+dy-w*(.41-.08*press)-ay;
   const angle=Math.atan2(hy,hx)*180/Math.PI;
   arm.push({offset,width:(.26*w+hold*(Math.hypot(hx,hy)-.09*w))+'px',transform:'rotate('+(52+(angle-52)*hold)+'deg)'})
  }
  for(const [el,frames] of [[bulle,body],[plume.querySelector('em'),arm],[play,light],[play.querySelector('strong'),face]])
   poses.push(el.animate(frames,duration));
  impacts.forEach((ms,i)=>{
   const timer=setTimeout(()=>springSound(i),ms+(i===2?pause:0));
   poses.push({cancel:()=>clearTimeout(timer)})
  });
  finishScene('bouncing',duration)
 }
 // 03 · Un petit coup de pousse. Seule la face du bouton avance.
 function pushTogether(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('pushing');
  const duration=9400,j=play.getBoundingClientRect(),mid=j.left+j.width/2;
  const zoom=Math.min(.29,2*Math.max(0,Math.min(j.left,innerWidth-j.right)-11)/j.width);
  function run(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  // Deux petites poussées, puis le bouton se libère.
  const effort=[[0,0],[.18,0],[.27,.23],[.33,0],[.41,.4],[.47,0],[.55,.55],[.59,.55],[.635,1],[.69,.13],[.74,.33],[.82,0],[1,0]];
  run(play.querySelector('strong'),effort.map(([t,f])=>[t,'translateY('+f*9+'%) scale('+(1+zoom*f)+')']));
  run($('#hDemo'),[[0,'rotate(7deg)'],[.12,'translateY(12%) rotate(-12deg) scale(.54)'],[.88,'translateY(12%) rotate(-12deg) scale(.54)'],[1,'rotate(7deg)']]);
  for(const [i,pal] of [plume,bulle].entries()){
   const sign=i?1:-1,r=pal.getBoundingClientRect(),w=r.width,x=r.left+w/2,y=r.top+w/2;
   const side=j.left>r.left+w*.5&&j.top<y;
   const size=Math.min(.84,(j.top-10)/w,j.width*.43/w,side?.55:1);
   const cx=mid+sign*j.width*.207,cy=j.top-size*w*.43;
   const pose=(X,Y,angle,s,h=1)=>'translate('+(X-x)+'px,'+(Y-y)+'px) rotate('+(sign*angle)+'deg) scale('+s*(1+(1-h)*.48)+','+s*h+')';
   const steps=[[0,pose(x,y,0,1)],[.045,pose(x,y+5,9,1,.83)],[.105,pose((x+cx)/2,Math.min(y,cy)-w*(side?0:.28),-18,size)]];
   for(const [t,f] of effort.slice(1,8)){
    steps.push([t,pose(cx+sign*f*6,cy+f*(w*size*.24+j.height*(.09-zoom/2)),8-37*f,size,1-.48*f)])
   }
   steps.push([.65,pose((cx+x)/2,Math.max(w*.45,Math.min(y,cy)-w*.37),92,.78)],
    [.725,pose(x,y+6,194,1,.84)],[.76,pose(x,y,169,1)],[.79,pose(x,y,185,1)],
    [.83,pose(x,y,175,1)],[.88+i*.024,pose(x,y,180,1)],
    [.946+i*.018,pose(x,y-w*.24,288,.93)],[.98+i*.018,pose(x,y,360,1)],[1,pose(x,y,360,1)]);
   run(pal,steps);
  }
  finishScene('pushing',duration)
 }
 // 04 · Ça va briller ! La main et le chiffon suivent le même point de contact.
 function polish(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('shining');
  const duration=10800,j=play.getBoundingClientRect(),b=bulle.getBoundingClientRect();
  const w=b.width,x=b.left+w/2,y=b.top+w/2;
  const scale=Math.min(.76,(j.top-6)/w,j.width*.32/w),size=scale*w;
  function move95(el,frames){
   poses.push(el.animate(frames.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  const body=[],hand=[];
  for(const [offset,u,v] of [[0,null],[.09,.77,.3],[.17,.16,.63],[.24,.75,.35],[.31,.17,.46],[.39,.76,.62],[.46,.21,.33],[.52,.8,.44],[.56,.81,-.39],[.61,.81,-.45],[.64,.84,.5],[.66,.84,.5],[.7,.8,-.4],[.77,.8,-.4],[.84,null],[1,null]]){
   const rest=u===null;
   const X=rest?x:Math.min(innerWidth-size*.52,j.left+u*j.width+size*.22);
   const Y=rest?y:j.top-size*.48;
   body.push([offset,'translate('+(X-x)+'px,'+(Y-y)+'px) scale('+(rest?1:scale)+')']);
   const dx=j.left+u*j.width-X+.31*size,dy=j.top+v*j.height-Y;
   const angle=rest?138:Math.atan2(dy,dx)*180/Math.PI;
   hand.push({offset,width:(rest?.22*w:Math.hypot(dx,dy)/scale+.2*w)+'px',transform:'rotate('+angle+'deg)',easing:'ease-in-out'})
  }
  move95(bulle,body);
  poses.push(bulle.querySelector('em').animate(hand,duration));
  move95($('#rag95'),[[0,0],[.07,1],[.51,1],[.56,0],[1,0]].map(([t,s])=>[t,'translate(22%,-50%) scale('+s+') rotate('+(t*730)+'deg)']));
  move95($('#streak95'),[[0,-110],[.29,-110],[.42,110],[.56,-110],[1,-110]].map(([t,d])=>[t,'translateX('+d+'%)']));
  move95($('#spark95'),[[0,0],[.36,0],[.43,1],[.49,.42],[.53,1.15],[.59,0],[1,0]].map(([t,s])=>[t,'scale('+s+') rotate('+t*260+'deg)']));
  if(play.textContent.trim()==="Reprendre"){
   for(const el of play.querySelectorAll("strong > svg:first-child,strong > span"))
    move95(el,[[0,"none"],[.56,"none"],[.63,"translateX(-12px)"],[.94,"translateX(-12px)"],[1,"none"]]);
  }
  const printScale=play.textContent.trim()==='Reprendre'?.72:1;
  move95($('#print95'),[[0,0],[.638,0],[.66,1.13],[.69,1],[.94,1],[1,0]].map(([t,s])=>[t,'scale('+s*printScale+')']));
  move95($('#glasses95'),[[0,0,0,0],[.39,0,0,0],[.43,0,-94,1],[.46,0,0,1],[.724,0,0,1],[.79,0,68,1],[.83,0,68,1],[.92,16,134,1],[.96,32,144,0],[1,32,144,0]].map(([t,a,d,s])=>[t,'translate('+a+'%,'+d+'%) rotate('+a+'deg) scale('+s+')']));
  move95($('#brows95'),[[0,'scale(0)'],[.735,'scale(0)'],[.78,'scale(1)'],[.94,'scale(1)'],[1,'scale(0)']]);
  for(const eye of plume.querySelectorAll('i b'))
   move95(eye,[[0,'none'],[.31,'translate(24%,23%)'],[.78,'translate(24%,23%)'],[.84,'translate(31%,-3%)'],[.945,'translate(31%,-3%)'],[1,'none']]);
  move95(plume,[[0,'none'],[.38,'none'],[.43,'rotate(-15deg)'],[.49,'none'],[.72,'none'],[.8,'rotate(9deg)'],[.87,'rotate(-6deg)'],[.94,'rotate(-6deg)'],[1,'none']]);
  finishScene('shining',duration)
 }
 // 05 · Suivez la flèche ! La pointe vise le bouton, puis Bulle.
 function spotlight(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('spotlight');
  const duration=9800,p=plume.getBoundingClientRect(),b=bulle.getBoundingClientRect(),j=play.getBoundingClientRect();
  const island=$('.hIsland').getBoundingClientRect(),w=p.width,side=j.left>b.left;
  const length=w*.82,ax=p.left+w*.81,ay=p.top+w*.49;
  const tx=side?j.left-8:j.left+j.width*.5,ty=side?j.top+j.height*.55:j.top-9;
  const bx=side?b.right-.08*w:b.left+.32*w,by=side?b.top+.22*w:b.bottom-.09*w;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function arrow(t,x,y,a,s=1){
   return [t,'translate('+(x-island.left)+'px,'+(y-island.top)+'px) rotate('+a+'deg) scale('+s+')']
  }
  const start=side?0:90,end=side?127:-30;
  const stickX=tx-length*.8*Math.cos(start*Math.PI/180),stickY=ty-length*.8*Math.sin(start*Math.PI/180);
  track($('#arrow96'),[arrow(0,ax,ay,start,0),arrow(.04,ax,ay,start,.24),
   arrow(.14,tx,ty,start),arrow(.19,tx,ty,start,.94),arrow(.23,tx,ty,start),
   arrow(.31,tx,ty,start),arrow(.345,tx,ty,start+12),arrow(.385,tx,ty,start-8),
   arrow(.45,(tx+bx)/2,(ty+by)/2+12,(start+end)/2,.81),
   arrow(.51,bx,by,end-12),arrow(.55,bx,by,end+6),arrow(.59,bx,by,end),
   arrow(.87,bx,by,end),arrow(.94,bx,by,end,.01),arrow(1,bx,by,end,0)]);
  track($('#hDemo'),[[0,'rotate(7deg)'],[.09,'translateY(25%) scale(.45)'],[.91,'translateY(25%) scale(.45)'],[1,'rotate(7deg)']]);
  track(bulle,[[0,'none'],[.51,'none'],[.56,'rotate(13deg)'],[.61,'rotate(13deg)'],[.65,'translateY(-8%) rotate(-7deg) scale(1.09)'],[.8,'translateY(-8%) rotate(5deg) scale(1.09)'],[.85,'translateY(6%) rotate(-24deg) scale(1.1,.84)'],[.89,'translateY(6%) rotate(-24deg) scale(1.1,.84)'],[.94,'translateY(-5%) rotate(6deg)'],[1,'none']]);
  function gesture(actor,steps){
   poses.push(actor.querySelector('em').animate(steps.map(([offset,angle,width])=>({offset,width:width+'%',transform:'rotate('+angle+'deg)',easing:'ease-in-out'})),duration))
  }
  const angle=Math.atan2(stickY-ay,stickX-ax)*180/Math.PI,reach=Math.hypot(stickX-ax,stickY-ay)*100/w+18;
  gesture(plume,[[0,25,26],[.04,angle,29],[.14,angle,reach],[.19,angle,reach],[.26,30,26],[.59,30,26],[.66,-52,36],[.7,-171,55],[.91,-171,55],[.97,-45,30],[1,25,26]]);
  gesture(bulle,[[0,198,26],[.59,198,26],[.64,251,58],[.68,201,53],[.72,263,58],[.76,200,53],[.8,263,58],[.85,155,38],[.9,155,38],[.946,244,51],[1,198,26]]);
  track(plume,[[0,'none'],[.56,'none'],[.63,'rotate(-9deg)'],[.71,'rotate(14deg)'],[.8,'rotate(7deg)'],[.9,'rotate(14deg)'],[1,'none']]);
  track($('#fame96'),[[0,'scale(0)'],[.59,'scale(0)'],[.65,'scale(1.15)'],[.7,'scale(1)'],[.8,'scale(1)'],[.84,'scale(0)'],[1,'scale(0)']]);
  finishScene('spotlight',duration)
 }
 // 06 · Une petite faute de frappe. Le vrai libellé reste accessible.
 function typo(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('typo');
  const duration=11800,j=play.getBoundingClientRect(),p=plume.getBoundingClientRect(),b=bulle.getBoundingClientRect();

  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function tap(actor,r,at,part){
   const blue=actor===bulle,dx=j.left+j.width*part-r.left-r.width*(blue?.19:.81),dy=j.top+j.height*.42-r.top-r.height*.49;
   const idle=blue?198:25,angle=Math.atan2(dy,dx)*180/Math.PI;
   const reach=Math.hypot(dx,dy)*100/r.width+18;
   poses.push(actor.querySelector('em').animate([[0,idle,26],[at-.09,idle,26],[at-.03,angle,reach*.91],[at,angle,reach],[at+.02,angle,reach],[at+.08,idle,26],[1,idle,26]].map(([offset,a,s])=>({offset,transform:'rotate('+a+'deg)',width:s+'%',easing:'ease-in-out'})),duration))
  }
  tap(bulle,b,.14,.76);tap(plume,p,.367,.26);
  track($('#hDemo'),[[0,'rotate(7deg)'],[.09,'translateY(25%) scale(.46)'],[.94,'translateY(25%) scale(.46)'],[1,'rotate(7deg)']]);
  track(bulle,[[0,'none'],[.045,'rotate(-12deg)'],[.08,'none'],[.215,'none'],[.27,'rotate(13deg)'],[.36,'none'],[.45,'translateX(7%) rotate(9deg)'],[.77,'translateX(7%) rotate(9deg)'],[.8,'translateY(-9%) rotate(-8deg)'],[.84,'none'],[.87,'translateY(-5%)'],[.91,'none'],[1,'none']]);
  track(plume,[[0,'none'],[.21,'none'],[.24,'translateY(-13%) rotate(-10deg)'],[.27,'none'],[.45,'none'],[.49,'translateX(12%) rotate(12deg)'],[.85,'translateX(12%) rotate(12deg)'],[.9,'rotate(-12deg)'],[1,'none']]);
  for(const eye of plume.querySelectorAll('i b'))
   track(eye,[[0,'none'],[.21,'translate(18%,28%)'],[.4,'translate(18%,28%)'],[.47,'translate(32%,-5%)'],[.84,'translate(32%,-5%)'],[.88,'translate(18%,30%)'],[.96,'translate(18%,30%)'],[1,'none']]);
  for(const el of play.querySelectorAll('strong > svg:first-child,strong > span'))
   poses.push(el.animate([[0,1],[.137,1],[.14,0],[.358,0],[.366,1],[.696,1],[.707,0],[.948,0],[.967,1],[1,1]].map(([offset,opacity])=>({offset,opacity})),duration));
  track($('#swap97'),[[0,'scale(0)'],[.138,'scale(0)'],[.155,'scale(1.12)'],[.18,'scale(1)'],[.357,'scale(1)'],[.367,'scale(0)'],[1,'scale(0)']]);
  // Miette soulève l’étiquette, la plaque sur le bouton et file à reculons.
  const packets=[[0,-34,90,0],[.505,-34,90,0],[.55,-32,7,.85],[.59,-25,0,1],[.61,-18,-9,1],[.63,-12,0,1],[.65,-5,-9,1],[.67,0,0,1],[.69,0,-13,1],[.715,0,14,1],[.75,0,0,1]];
  track($('#miette97'),[...packets,[.79,18,0,1],[.81,24,-10,1],[.84,33,0,1],[.88,33,0,1],[.91,33,90,0],[1,33,90,0]].map(([t,u,v,s])=>[t,'translate(calc(-50% + '+u*j.width/100+'px),'+v+'%) scale('+s+')']));
  track($('#label97'),[[0,0,0,0,0],[.543,-26,-151,0,-18],[.59,-20,-168,.45,-14],[.63,-10,-174,.55,7],[.67,0,-183,.65,-5],[.69,0,-195,.7,0],[.715,0,2,1.08,-7],[.74,0,0,1,-5],[.925,0,0,1,-5],[.95,5,12,.94,9],[.982,18,87,0,32],[1,18,87,0,32]].map(([t,u,v,s,a])=>[t,'translate('+u+'%,'+v+'%) rotate('+a+'deg) scale('+s+')']));
  finishScene('typo',duration)
 }
 // Scène rare · Après les six bêtises, Miette prend le dossier en main.
 function transfer(){
  if(!home.open||document.hidden||!friendship.canMove())return;
  home.classList.add('transfer');
  const duration=16000;
  function track(el,steps){
   poses.push(el.animate(steps.map(([offset,transform])=>({offset,transform,easing:'ease-in-out'})),duration))
  }
  function pose(el,steps){
   track(el,steps.map(([t,x=0,y=0,r=0,s=1])=>[t,'translate('+x+'%,'+y+'%) rotate('+r+'deg) scale('+s+')']))
  }
  pose($('#hDemo'),[[0,0,0,7],[.06,0,38,-8,0],[.94,0,38,-8,0],[1,0,0,7]]);
  pose($('#case98'),[[0,0,0,0,0],[.055,-19,-13,-9,1],[.12,-19,-13,4],[.23,-19,-13,-5],[.31,-19,-13,12],[.36,0,0,0,0],[1,0,0,0,0]]);
  pose($('#bye98'),[[0,0,0,0,0],[.06,0,0,0,0],[.09],[.19],[.22,0,0,0,0],[1,0,0,0,0]]);
  pose(bulle,[[0],[.07,-8],[.16,-11,0,-6],[.21,-4,4,8],[.24,16,-7,11,.88],[.27,34,0,8,.78],[.3,58,-10,15,.55],[.33,91,-19,18,0],[.54,91,-19,18,0],[.57,46,-7,-13,.72],[.595,21,0,-5,.9],[.62,0,-9,-18],[.642,-17,0,-9],[.68,-17,0,-9],[.705,-11,3,7],[.747,-36,-8,-10],[.77,-44,0,-12],[.9,-44,0,-12],[.96,-8,-9,4],[1]]);
  track(bulle.querySelector('em'),[[0,199,26],[.07,212,27],[.1,252,48],[.13,205,45],[.16,250,48],[.19,206,45],[.22,190,26],[.7,190,26],[.77,141,34],[.9,141,34],[1,199,26]].map(([t,r,l])=>[t,'rotate('+r+'deg) scaleX('+l/26+')']));
  pose(plume,[[0],[.18,0,0,5],[.31,0,0,0],[.37],[.43,0,6,12],[.555,0,6,12],[.59,0,-6,-9],[.64,0,0,4],[.705,0,0,4],[.77,43,0,12],[.9,43,0,12],[.96,9,-7,-6],[1]]);
  for(const eye of plume.querySelectorAll('i b'))
   pose(eye,[[0],[.2,32,0],[.31,32,-6],[.35],[.39],[.43,4,34],[.5,4,34],[.55,32,21],[.6,32,0],[.76,23,6],[1]]);
  // Le doudou reste sur l’île. Les petits pas de Miette et le chargement avancent ensemble.
  const bear=[[0,0,0,0,0],[.19,0,0,0,0],[.26,0,13,16],[.41,0,13,16],[.45,0,-4,-7]];
  const ant=[[0,160,0,0,0],[.35,160,0,0,0],[.38,118],[.41,0],[.45,0,-4]];
  for(let n=1;n<=10;n++){
   const t=.45+n*.014,dx=-2.3*n;
   bear.push([t,dx/.16,n%2?-8:-4,n%2?7:-7]);
   ant.push([t,dx/.09,n%2?-12:-4,n%2?7:-7])
  }
  pose($('#bear98'),[...bear,[.66,-144,-3,6],[.7,-144,10,-10],[.77,-144,9,0,.92],[.9,-144,9,0,.92],[.96,-144,24,0,0],[1,-144,24,0,0]]);
  pose($('#clerk98'),[...ant,[.65,-436,0,-5],[.75,-589],[.794,-589,-52,-12],[.813,-589,0,8],[.86,-589,0,-5],[.89,-589,-25],[.92,-589],[.96,-640,0,0,0],[1,-640,0,0,0]]);
  pose($('#seal98'),[[0,-50,0,0,0],[.797,-50,0,-11,0],[.813,-50,0,-6,1.12],[.831,-50,0,-4],[.92,-50,0,-4],[.958,-50,0,-4,0],[1,-50,0,0,0]]);
  pose($('#heart98'),[[0,0,0,0,0],[.74,0,0,0,0],[.775,0,0,-9,1.2],[.8],[.86,0,0,6,1.2],[.9],[.95,0,-40,0,0],[1,0,0,0,0]]);
  finishScene('transfer',duration)
 }
 // MBolo · Rejouer une seule scène sur l’île, dans le contexte d’essai.
 const scenes=[
  ['Alors ?',ask],['Coucou !',wave],['La carte mystère',peek],['Le bâillement contagieux',yawn],
  ['La courte échelle',climb],['La pêche aux nuages',fish],['Le déménagement',vacation],
  ['On est là !',signal],['Le pique-nique',lunch],['La nuit tombe !',camp],
  ['La civilisation',village],['L’installation définitive',census],
  ['Par ici !',insist],['Le trampoline à ressorts',trampoline],['Un petit coup de pousse',pushTogether],
  ['Ça va briller !',polish],['Suivez la flèche !',spotlight],['Une petite faute de frappe',typo],
  ['La demande de mutation',transfer]
 ];
 let replay=-1;
 const list=$('#islandList'),choices=$('#islandChoices'),menu=$('#islandScenes');
 const controls=[plume,bulle,$('#hDemo')];
 const buttons=scenes.map(([title],i)=>{
  const heading=({0:'Sur l’île',12:'Autour de Jouer',18:'Scène rare'})[i];
  if(heading){
   const h=document.createElement('h3');h.textContent=heading;choices.append(h)
  }
  const button=document.createElement('button'),num=document.createElement('b');
  num.textContent=String(i+1).padStart(2,'0');
  button.append(num,title);button.onclick=()=>watch(i);choices.append(button);
  return button
 });
 function watch(index){
  if(reaction)finishCatch();
  if(!list.open||!friendship.canMove()||document.hidden)return;
  replay=(index+scenes.length)%scenes.length;
  resetIdle();friendship.stop();void home.offsetWidth;
  buttons.forEach((b,i)=>i===replay?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  home.classList.add('replay99');play.setAttribute("aria-label","Rejouer la scène");play.title="Rejouer la scène";
  for(const node of controls)node.inert=true;
  refresh();
  if(!home.open){home.showModal();home.scrollTop=0;$('#again99').focus({preventScroll:true})}
  void home.offsetWidth;
  scenes[replay][1]()
 }
 function backToList(){
  if(replay>=0&&reaction)finishCatch();
  if(replay<0)return;
  const last=replay;
  resetIdle();home.close();home.classList.remove('replay99');
  for(const node of controls)node.inert=false;
  play.removeAttribute("aria-label");play.removeAttribute("title");replay=-1;refresh();buttons[last].focus({preventScroll:true})
 }
 menu.onclick=()=>{
  if(!ui.trial||!friendship.canMove()||ui.phase!=='ready'||list.open)return;
  friendship.stop();stopDemo();stopParty();resetFriends(true,true);
  list.showModal()
 };
 $('#leaveList').onclick=()=>list.close();
 list.addEventListener('keydown',e=>e.stopPropagation());
 list.onclose=()=>{friendship.touch();if(!menu.hidden)menu.focus({preventScroll:true})};
 $('#back99').onclick=backToList;
 $('#again99').onclick=()=>watch(replay);
 $('#prev99').onclick=()=>watch(replay-1);
 $('#next99').onclick=()=>watch(replay+1);
 function interrupt99(){
  if(reaction?.start){finishCatch();return}
  if(replay>=0)backToList();else resetIdle();
  if(list.open&&!friendship.canMove())list.close()
 }
 // Pris sur le fait ! L'instant du clic est celui de l'animation de Bulle.
 let reaction=null;
 const catchButton=$('#catch101');
 function finishCatch(){
  if(!reaction)return;
  const {start,timers,animations}=reaction;
  reaction=null;
  timers.forEach(clearTimeout);
  animations.forEach(a=>a.cancel());
  const souvenir=home.dataset.caught;
  delete home.dataset.caught;
  if(start)begin(souvenir)
 }
 function caught(){
  if(reaction)return;
  const hug=home.classList.contains('transfer');
  const heldHug=hug&&[plume,bulle.querySelector('em'),$('#bear98'),$('#clerk98'),$('#heart98')].map(el=>getComputedStyle(el).transform);
  const bag=hug&&$('#case98').getBoundingClientRect(),island=hug&&bulle.parentElement.getBoundingClientRect();
  const puff=home.classList.contains('yawning');
  const heldYawn=puff&&[plume,bulle].map(actor=>{
   const mouth=getComputedStyle(actor.querySelector('.gape'));
   return {pose:getComputedStyle(actor).transform,
    gape:mouth.opacity*getComputedStyle(actor.querySelector('.hSleep')).opacity>.2?mouth.transform:'scale(.64)'}
  });
  const cardDrop=home.classList.contains('peeking');
  const heldCard=cardDrop&&[plume,$('#hDemo')].map(el=>getComputedStyle(el).transform);
  const tug=home.classList.contains('waving');
  const heldWave=tug&&[plume,plume.querySelector('em'),bulle.querySelector('em')].map(el=>{
   const style=getComputedStyle(el);
   return {transform:style.transform,width:style.width}
  });
  const asking=home.classList.contains('asking');
  const heldAsk=asking&&[plume,...plume.querySelectorAll('i b')].map(el=>getComputedStyle(el).transform);
  const applause=home.classList.contains('spotlight');
  const heldClap=applause&&[plume,$('#arrow96')].map(el=>getComputedStyle(el).transform);
  const pushing=home.classList.contains('pushing');
  const heldPush=pushing&&[plume,bulle,play.querySelector('strong')].map(el=>getComputedStyle(el).transform);
  const winding=home.classList.contains('insisting');
  const roll=home.classList.contains('counting');
  const heldRoll=roll&&[plume,$('#welcome89'),$('#resident89'),$('#three89'),$('#love89')].map(el=>getComputedStyle(el).transform);
  const villageClick=home.classList.contains('settling');
  const villageParts=villageClick&&[plume,...['hut88','plot88','mail88','haul88','cart88','tray88','fruitA88','fruitB88','fruitC88'].map(id=>$('#'+id))];
  const villagePose=villageClick&&villageParts.map(el=>getComputedStyle(el).transform);
  const picnic=home.classList.contains('lunching');
  const lunchProps=picnic&&['cloth86','hamper86','lastBerry86','guest86','hDemo'].map(id=>$('#'+id));
  const heldLunch=picnic&&[...lunchProps,plume].map(el=>getComputedStyle(el).transform);
  const signaling=home.classList.contains('signaling');
  const heldSign=signaling&&[plume,$('#hDemo'),$('#hPole'),$('#hBoard')].map(el=>getComputedStyle(el).transform);
  const folding=home.classList.contains('vacation');
  const deck=folding&&[plume,$('#hDemo'),$('#bigSeat84'),$('#bigShade84'),$('#tinySeat84'),$('#tinyShade84'),$('#shades84')];
  const beforeFold=folding&&deck.map(el=>getComputedStyle(el).transform);
  const shine=home.classList.contains('shining');
  const cloth=$('#rag95'),lens=$('#glasses95'),hand=bulle.querySelector('em');
  const heldShine=shine&&[hand,cloth,lens,plume].map(el=>getComputedStyle(el).transform);
  const armWidth=shine&&getComputedStyle(hand).width;
  const night=home.classList.contains('camping'),pinkNight=night&&getComputedStyle(plume).transform;
  const climbing=home.classList.contains('climbing');
  const heldClimb=climbing&&[plume,$('#hWish'),$('#hDemo')].map(el=>getComputedStyle(el).transform);
  const fishing=home.classList.contains('fishing');
  const heldFish=fishing&&['rod83','line83','float83','catch83'].map(id=>getComputedStyle($('#'+id)).transform);
  const berry=home.classList.contains('typo'),ant=$('#miette97'),tag=$('#label97');
  const fromAnt=berry&&getComputedStyle(ant).transform,fromTag=berry&&getComputedStyle(tag).transform;
  const jump=bulle.getAnimations().find(a=>a.effect.getTiming().duration===11400);
  if((!hug&&!puff&&!cardDrop&&!tug&&!asking&&!applause&&!pushing&&!winding&&!roll&&!villageClick&&!picnic&&!signaling&&!folding&&!shine&&!night&&!climbing&&!fishing&&!berry&&(!home.classList.contains('bouncing')||!jump))||!friendship.canMove()){
   if(replay<0)begin();else watch(replay);
   return
  }
  const time=jump?.currentTime||0;
  const kind=hug?'hug':puff?'puff':cardDrop?'card':tug?'tug':asking?'grin':applause?'clap':pushing?'flip':winding?'wind':roll?'roll':villageClick?'house':picnic?'picnic':signaling?'ready':folding?'fold':shine?'read':night?'night':climbing?'star':fishing?'sock':berry?'berry':time<680?'stretch':time<6568?'flight':time<8300?'foot':'relief';
  const airborne=getComputedStyle(bulle).transform;
  const reach=plume.querySelector('em'),style=getComputedStyle(reach);
  const held={transform:style.transform,width:style.width};
  const duration={hug:1200,puff:1200,card:1200,tug:1200,grin:1200,clap:1200,flip:1200,wind:1200,roll:1200,house:1200,picnic:1200,ready:1200,fold:1200,read:1050,night:1150,star:1200,sock:1200,berry:1200,stretch:800,flight:1200,foot:900,relief:850}[kind];
  const start=replay<0,timers=[],animations=[];
  resetIdle();clearTimeout(idleTimer);
  reaction={start,timers,animations};
  home.dataset.caught=kind;
  if(!start)$('#again99').focus({preventScroll:true});
  function animate(el,steps){
   animations.push(el.animate(steps.map(([offset,transform,easing='ease-in-out'])=>({offset,transform,easing})),{duration,fill:'both'}))
  }
  if(hug){
   const [pink,hand,bear,ant,heart]=heldHug;
   const hit=.53;
   arm();
   const bagStart=bag.width>2?'translate('+(bag.x-island.x)+'px,'+(bag.y-island.y)+'px) scale('+Math.min(1,bag.width/(island.width*.1734))+')':'translate(485%,120%) scale(0)';
   animate($('#bag120'),[[0,bagStart],[.24,'translate(431%,152%) rotate(18deg)'],[.33,'translate(437%,126%) rotate(-12deg)'],[.45,'translate(431%,152%) rotate(11deg)'],[1,'translate(431%,152%) rotate(11deg)']]);
   animate(bulle,[[0,airborne],[.16,'translate(-12%,-19%) rotate(-19deg)'],[.34,'translate(-48%,4%) rotate(-13deg) scale(1.05,.92)'],[.44,'translate(-44%,0) rotate(-12deg)'],[1,'translate(-44%,0) rotate(-12deg)']]);
   animate(plume,[[0,pink],[.16,'translateX(19%) rotate(6deg)'],[.34,'translate(46%,4%) rotate(13deg) scale(1.05,.92)'],[.44,'translateX(43%) rotate(12deg)'],[1,'translateX(43%) rotate(12deg)']]);
   animate(bulle.querySelector('em'),[[0,hand],[.2,'rotate(195deg) scaleX(1.45)'],[.34,'rotate(141deg) scaleX(1.35)'],[1,'rotate(141deg) scaleX(1.35)']]);
   animate($('#bear98'),[[0,bear],[.34,'translate(-144%,9%) scale(.92)'],[1,'translate(-144%,9%) scale(.92)']]);
   animate($('#heart98'),[[0,heart],[.34,'scale(.7)'],[.47,'scale(1.35) rotate(-9deg)'],[.6,'none'],[.82,'scale(1.17)'],[1,'none']]);
   animate($('#clerk98'),[[0,ant],[.25,'translate(-613%,0)'],[.41,'translate(-613%,-125%) rotate(-14deg)'],[hit,'translate(-613%,0) rotate(12deg)'],[.67,'translate(-613%,-58%)'],[.8,'translate(-613%,0)'],[1,'translate(-613%,0) rotate(-11deg)']]);
   animate($('#stamp120'),[[0,'scale(0)'],[.18,'scale(0)'],[.28,'rotate(-15deg)'],[.41,'translateY(-70%) rotate(-12deg)','ease-in'],[hit,'translateY(25%)'],[.66,'translate(-45%,-65%) rotate(-23deg)'],[1,'translate(-48%,31%) rotate(-15deg)']]);
   animate($('#cancel120'),[[0,'translateX(-50%) scale(0)'],[hit-.001,'translateX(-50%) scale(0)'],[hit,'translateX(-50%) rotate(-5deg) scale(1.1)'],[.62,'translateX(-50%) rotate(-5deg)'],[1,'translateX(-50%) rotate(-5deg)']]);
   timers.push(setTimeout(()=>{if(audio?.state==='running')effect('poc')},duration*hit))
  }else if(puff){
   for(const [i,actor] of [plume,bulle].entries()){
    const face=actor.querySelector('.hSleep');
    animate(face.querySelector('.gape'),[[0,heldYawn[i].gape],[.1,'scale(0)'],[1,'scale(0)']]);
    animate(face.querySelector('.zip119'),[[0,'scale(0)'],[.08,'scale(0)'],[.13,'scale(1.18)'],[.2,'none'],[1,'none']]);
    animations.push(face.querySelector('.lids').animate([{opacity:1,offset:0},{opacity:1,offset:.12},{opacity:0,offset:.18},{opacity:0,offset:1}],{duration,fill:'both'}));
    animate(actor,[[0,heldYawn[i].pose],[.11,'translateY(6%) scale(1.1,.81)'],[.23,'translateY(-5%) scale(.96,1.05)'],[.34,'none'],[.54,i?'rotate(-6deg)':'rotate(10deg)'],[.76,i?'rotate(5deg)':'rotate(10deg)'],[1,'none']])
   }
   animate($('#eyes101'),[[0,'scale(0)'],[.13,'scale(0)'],[.21,'none'],[1,'none']]);
   animate($('#look101'),[[0,'none'],[.37,'translate(0,4px)'],[.7,'translate(-4px,1px)'],[.88,'none'],[1,'none']]);
   bulle.querySelectorAll('.cheek119').forEach((el,i)=>{
    const lag=i*.12;
    animate(el,[[0,'scale(0)'],[.1+lag,'scale(0)'],[.26+lag,'scale(1.12)'],[.35+lag,'scale(.9)'],[.53+lag,'scale(1.04,.96)'],[.7+lag,'scale(.96,1.04)'],[1,'none']])
   })
  }else if(cardDrop){
   arm();
   // La vraie carte quitte les mains de Bulle et finit de travers sur son nez.
   const hit=.56;
   animate($('#hDemo'),[[0,heldCard[1],'ease-out'],[.28,'translate(95%,-80%) rotate(23deg) scale(.7)'],[.35,'translate(111%,-81%) rotate(4deg) scale(.7)','ease-in'],[hit,'translate(117%,1%) rotate(-12deg) scale(1.05)'],[.65,'translate(117%,12%) rotate(10deg) scale(1,.83)'],[.77,'translate(117%,-5%) rotate(-8deg)'],[.9,'translate(117%,6%) rotate(8deg)'],[1,'translate(117%,11%) rotate(13deg)']]);
   animate(bulle,[[0,airborne],[.23,'translate(-4%,6%) rotate(-9deg)'],[.48,'rotate(-4deg)'],[hit,'none'],[.65,'translateY(12%) scale(1.14,.73)'],[.77,'translateY(-5%) rotate(-8deg)'],[.9,'rotate(8deg)'],[1,'rotate(13deg)']]);
   animate($('#look101'),[[0,'translate(-4px,0)'],[.28,'translate(-2px,-5px)'],[.44,'translate(0,-5px)'],[hit,'none'],[1,'none']]);
   animate(plume,[[0,heldCard[0]],[.38,'rotate(-10deg)'],[hit,'rotate(-8deg)'],[.67,'translateY(-11%) rotate(-16deg)'],[.84,'rotate(8deg)'],[1,'rotate(5deg)']]);
   animate($('#poc101'),[[0,'scale(0)'],[hit,'scale(0)'],[.65,'scale(1.16) rotate(9deg)'],[.82,'none'],[.96,'scale(0)'],[1,'scale(0)']]);
   timers.push(setTimeout(()=>{if(audio?.state==='running')effect('poc')},duration*hit))
  }else if(tug){
   // La main gauche est prise. Bulle passe le relais à la droite.
   const edge=bulle.parentElement.getBoundingClientRect().left+bulle.offsetLeft;
   const path=[[.19,-10,0],[.31,-5,-5],[.49,-39,3],[.58,-36,0],[.8,-100,-2],[.93,-100,0],[1,-141,0]];
   for(const [actor,startPose,lead] of [[plume,heldWave[0].transform,14],[bulle,airborne,0]]){
    animate(actor,[[0,startPose],...path.map(([t,x,y])=>[t,'translate(calc('+ (x+lead)+'% - '+(t>=.8?edge:0)+'px),'+y+'%)'])])
   }
   for(const [i,actor] of [plume,bulle].entries()){
    const arm=actor.querySelector('em'),pose=heldWave[i+1];
    const grip={width:'48%',transform:i?'rotate(180deg)':'rotate(0deg)'};
    animations.push(arm.animate([{...pose,offset:0},{...grip,offset:.19},{...grip,offset:1}],{duration,fill:'both'}))
   }
   animate($('#bye117'),[0,-68,-18,-73,-16,-74,-19,-68,-9,-38,-6,-46].map((angle,i)=>[i/11,'rotate('+angle+'deg) scaleX('+(i===0?.52:i>=8?1.52:1)+')']))
  }else if(asking){
   animate(plume,[[0,heldAsk[0]],[.14,'translateY(-21%) rotate(-12deg) scale(.93,1.1)'],[.28,'translateY(4%) scale(1.13,.83)'],[.4,'rotate(6deg)'],[.63,'rotate(6deg)'],[.74,'rotate(-4deg) scale(1.07)'],[1,'rotate(-4deg)']]);
   plume.querySelectorAll('i b').forEach((eye,i)=>animate(eye,[[0,heldAsk[i+1]],[.14,'scale(.63)'],[.27,'none'],[1,'none']]));
   animate($('#grin116'),[[0,'scale(0)'],[.26,'scale(0)'],[.4,'scale(.82,1)'],[.59,'scale(.75,1)'],[.73,'scale(1.19,1.1)'],[.81,'none'],[1,'none']]);
   animate($('#glint116'),[[0,'scale(0)'],[.69,'scale(0)'],[.81,'scale(1.45)'],[.96,'scale(0)'],[1,'scale(0)']]);
   animate($('#halo116'),[[0,'scale(0)'],[.44,'translateY(8px) scale(0)'],[.6,'translateY(-3px) rotate(12deg)'],[.74,'rotate(-15deg)'],[1,'rotate(-7deg)']])
  }else if(applause){
   const [pink,arrow]=heldClap;
   const point=(angle,scale)=>'translate(179.34%,204%) rotate('+angle+'deg) scale('+scale+')';
   animate($('#arrow96'),[[0,arrow],[.15,'translate(246%,148%) rotate(-12deg) scale(.71)'],[.34,point(98,.92)],[.44,point(90,.76)],[.65,point(90,.88)],[.81,point(90,.76)],[1,point(90,.84)]]);
   animate($('#you115'),[[0,'scale(0)'],[.25,'scale(0)'],[.37,'scale(1.16)'],[.45,'none'],[1,'none']]);
   animate(bulle,[[0,airborne],[.23,'translateY(7%) rotate(-23deg) scale(1.08,.82)'],[.42,'rotate(-9deg)'],[.52,'translateY(-9%) rotate(9deg)'],[.66,'rotate(-10deg)'],[.81,'none'],[1,'none']]);
   animate($('#fame96'),[[0,'scale(.8)'],[.22,'scale(1.08)'],[.39,'scale(1)'],[.48,'scale(0)'],[1,'scale(0)']]);
   animate($('#eyes101'),[[0,'scale(0)'],[.42,'scale(0)'],[.5,'scale(1.07)'],[.56,'none'],[1,'none']]);
   animate($('#look101'),[[0,'translate(-5px,1px)'],[.68,'translate(-5px,1px)'],[.77,'none'],[1,'none']]);
   const beats=[0,.24,.35,.46,.56,.67,.77,.88,1];
   for(const [id,d] of [['#left115',-1],['#right115',1]])
    animate($(id),beats.map((t,i)=>[t,'translateX('+(i%2?d*14:0)+'px)']));
   animate($('#rays115'),beats.map((t,i)=>[t,i<2||i%2?'scale(0)':'scale(1)']));
   animate(plume,beats.map((t,i)=>[t,i===0?pink:i%2?'translateY(-4%) rotate(-5deg)':'rotate(4deg)']))
  }else if(pushing){
   // La surface cliquable reste fixe. Seule la face du bouton se dérobe.
   const j=play.getBoundingClientRect(),mid=j.left+j.width/2;
   animate(play.querySelector('strong'),[[0,heldPush[2]],[.14,'translateY(7%) scale(1.04,.8)'],[.27,'translateY(12%) scale(.56,.08) rotate(-6deg)'],[.37,'translateY(12%) scale(0)'],[.58,'translateY(10%) scale(0)'],[.72,'translateY(-8%) scale(1.02,1.09)'],[.81,'scale(1,.93)'],[.9,'none'],[1,'none']]);
   for(const [i,pal] of [plume,bulle].entries()){
    const d=i?1:-1,r=pal.getBoundingClientRect(),w=r.width,x=r.left+w/2,y=r.top+w/2;
    const size=Math.min(.82,(j.top-10)/w,j.width*.43/w,j.top<y?.55:1);
    const cx=mid+d*j.width*.207,cy=j.top-size*w*.26+j.height*.18;
    const pose=(X,Y,a,s=1,h=1)=>'translate('+(X-x)+'px,'+(Y-y)+'px) rotate('+(d*a)+'deg) scale('+s*(1+(1-h)*.48)+','+s*h+')';
    const delay=i*.055,late=new DOMMatrix(heldPush[i]).a<-.35;
    const arcX=late?x:(cx+x)/2,arcY=Math.max(w*.6,Math.min(y,cy)-w*.25);
    const steps=[[0,heldPush[i]],[.14,late?pose(x,y,180,1,.8):pose(cx,cy,-19,size,.62),'ease-out'],
     [.32+delay,pose(arcX,arcY,late?202:83,.78),'ease-in'],
     [.52+delay,pose(x,y+6,194,1,.76)],[.63+delay,pose(x,y-w*.09,168,.97)],[.71+delay,pose(x,y,185,1,.94)]];
    if(i)steps.push([.85,pose(x,y-w*.14,163,.98)],[.93,pose(x,y+4,188,1,.88)]);
    else steps.push([.82,pose(x,y,178)]);
    animate(pal.querySelector('.stars114'),[[0,'scale(0)'],[.47+delay,'scale(0)'],[.55+delay,'scale(1.12) rotate(-8deg)'],[.68,'rotate(9deg)'],[.81,'rotate(-9deg)'],[.92,'rotate(9deg)'],[1,'none']]);
    animate(pal,[...steps,[1,pose(x,y,180)]])
   }
  }else if(winding){
   // La main et la longueur du bras rose suivent la même spirale.
   const pose=(offset,angle,width)=>({offset,transform:'rotate('+angle+'deg)',width:width+'%',easing:'ease-in-out'});
   animations.push(reach.animate([{offset:0,...held},pose(.09,42,66),pose(.2,23,58),pose(.78,23,58),pose(.89,23,35),pose(.95,-18,31),pose(1,8,26)],{duration,fill:'both'}));
   animate(bulle,[[0,airborne],[.19,'none'],[.8,'none'],[.9,'rotate(14deg)'],[1,'none']]);
   animate(plume,[[0,'none'],[.8,'none'],[.91,'translateX(-8%) rotate(-12deg)'],[1,'none']]);
   const line=[],hand=[],blue=[],ink=[];
   function grip(offset,x,y){
    hand.push({offset,transform:'translate('+x+'px,'+y+'px)'});
    blue.push({offset,transform:'rotate('+(Math.PI+Math.atan2(102-y,337-x))+'rad) scaleX('+Math.hypot(x-337,y-102)/100+')'})
   }
   grip(0,312,87);grip(.1,280,140);
   let length=0;
   for(let i=0;i<=96;i++){
    const u=i/96,t=.2+.58*u,r=55*u,a=4*Math.PI*u;
    const x=257+r*Math.cos(a),y=132+r*Math.sin(a),prev=line.at(-1);
    if(prev)length+=Math.hypot(x-prev[0],y-prev[1]);
    line.push([x,y]);ink.push({offset:t,drawn:length});grip(t,x,y)
   }
   grip(.83,312,132);grip(.91,324,74);grip(1,315,91);
   for(const path of home.querySelectorAll('#coil113 path')){
    path.setAttribute('d','M'+line.join(' L'));
    path.style.strokeDasharray=length+' '+length;
    animations.push(path.animate([...ink,{offset:1,drawn:length}].map(k=>({offset:k.offset,strokeDashoffset:(length-k.drawn)+'px'})),{duration,fill:'both'}))
   }
   for(const [id,keys] of [['#grip113',hand],['#reach113',blue]])animations.push($(id).animate(keys,{duration,fill:'both'}));
   const center='translate(257px,132px) scale(0) translate(-257px,-132px)';
   const full='translate(257px,132px) scale(1) translate(-257px,-132px)';
   animate($('#coil113'),[[0,center],[.19,center],[.2,full],[.8,full],[.91,center],[1,center]])
  }else if(roll){
   const [pink,front,ant,three,heart]=heldRoll;
   const at=(x,y,r=0,w=1,h=w)=>'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+w+','+h+')';
   const edge=at(250,180,0,0,1);
   animate($('#welcome89'),[[0,front],[.13,at(250,180)],[.24,at(250,180)],[.36,edge],[1,edge]]);
   animate($('#three89'),[[0,three],[.13,at(319,101,-3)],[.24,at(319,101,-3)],[.36,at(250,101,0,0,1)],[1,at(250,101,0,0,1)]]);
   animate($('#four112'),[[0,edge],[.36,edge],[.5,at(250,180,3,1.05)],[.59,at(250,180,-2)],[.67,at(250,180)],[1,at(250,180)]]);
   animate($('#resident89'),[[0,ant],[.13,at(308,179,0,1.24)],[.24,at(301,171,0,1.35)],[.36,at(279,149,-14,1.05)],[.54,at(301,180,0,1.2)],[.72,at(301,180,0,1.2)],[.84,at(301,180,-29,1.2)],[.96,at(301,180,0,1.2)],[1,at(301,180,0,1.2)]]);
   animate($('#paw112'),[[0,'scale(0)'],[.11,'scale(0)'],[.19,'scale(1.38)'],[.25,'scale(1)'],[.34,'rotate(82deg) scale(1.3)'],[.45,'scale(0)'],[1,'scale(0)']]);
   animate($('#love89'),[[0,heart],[.12,at(351,164,0,0)],[.56,at(351,164,0,0)],[.7,at(353,158,12,.87)],[.81,at(353,158,12,.68)],[.91,at(353,158,12,.8)],[1,at(353,158,12,.71)]]);
   for(const [actor,d,pose] of [[plume,1,pink],[bulle,-1,airborne]]){
    const side=(y,r)=>'translate('+(-d*29)+'%,'+y+'%) rotate('+d*r+'deg) scale(.67)';
    animate(actor,[[0,pose],[.18,side(7,12)],[.44,side(7,12)],[.54,side(-6,-9)],[.69,side(7,0)],[.83,side(9,12)],[1,side(7,0)]])
   }
  }else if(villageClick){
   const [pink,house]=villagePose;
   const at=(x,y,r,s)=>'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')';
   animate($('#hut88'),[[0,house],[.13,at(237,133,-5,.92)],[.31,at(264,144,6,.81)],[.45,at(219,157,0,.79)],[1,at(219,157,0,.79)]]);
   for(const [actor,d,pose] of [[plume,1,pink],[bulle,-1,airborne]]){
    const close='translate('+d*37+'%,3%)';
    animate(actor,[[0,pose],[.11,'translate('+(-d*14)+'%,6%) scale(.73)'],[.32,'translate('+d*44+'%,-5%) rotate('+d*9+'deg) scale(1.05)'],[.44,close+' rotate('+(-d*6)+'deg)'],[.55,close],[.8,close],[.91,close+' rotate('+(-d*9)+'deg)'],[1,close]])
   }
   for(let i=2;i<villageParts.length;i++){
    const pose=villagePose[i];
    animate(villageParts[i],[[0,pose],[.21,pose+' scale(0)'],[1,pose+' scale(0)']])
   }
   animate($('#flue111'),[[0,'scaleY(0)'],[.42,'scaleY(0)'],[.56,'scaleY(1.12)'],[.62,'none'],[1,'none']]);
   for(const [i,puff] of [...home.querySelectorAll('.smoke111')].entries()){
    const t=.52+i*.125;
    animate(puff,[[0,'scale(0)'],[t,'scale(0)'],[t+.09,at(1,-2,0,.56)],[t+.19,at(21,-10,8,.80)],[1,at(107-i*38,-21+i*5,6,.94-i*.08)]]);
    animations.push(puff.animate([{opacity:1},{offset:t+.19,opacity:1},{opacity:i===0?0:1}],{duration,fill:'both'}))
   }
  }else if(picnic){
   const [cloth,basket,berry,ant,demo]=lunchProps;
   const [linen,hamper,fruit,miette,cardPose,pink]=heldLunch;
   const at=(x,y,r=0,s=1)=>'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')';
   animate(demo,[[0,cardPose],[.13,'translate(118%,12%) scale(.36)'],[1,'translate(118%,12%) scale(.36)']]);
   for(const [actor,d,pose] of [[plume,1,pink],[bulle,-1,airborne]]){
    animate(actor,[[0,pose],[.2,'translate('+d*9+'%,-6%) rotate('+d*10+'deg) scale(.86)'],[.33,'translateY(3%) scale(1.07,.83)'],[.44,'translateY(-4%) scale(.94,1.04)'],[.59,'none'],[.76,'translateY(-12%) rotate(13deg)'],[.92,'rotate(17deg)'],[1,'rotate(9deg)']]);
    animate(actor.querySelector('.hSleep'),[[0,'scale(0)'],[.14,'scale(1)'],[.28,'scale(1)'],[.32,'scale(0)'],[.62,'scale(0)'],[.7,'scale(1)'],[1,'scale(1)']]);
    animate(actor.querySelector('.shock86'),[[0,'scale(0)'],[.64,'scale(0)'],[.72,'scale(1.2)'],[.83,'scale(1)'],[1,'scale(1)']])
   }
   animate(basket,[[0,hamper],[.12,at(98,162)],[.38,at(98,162)],[.53,at(86,182,-32,0)],[1,at(86,182,-32,0)]]);
   animate($('#snack110'),[[0,'none'],[.15,at(33,-74,-22)],[.29,at(99,-53,14,0)],[1,at(65,-53,14,0)]]);
   animate(berry,[[0,fruit],[.14,at(295,65,21,.86)],[.31,at(395,98,-16,0)],[1,at(346,98,-16,0)]]);
   animate(cloth,[[0,linen],[.14,at(250,169)],[1,at(250,169)]]);
   animate(ant,[[0,miette],[.19,at(403,165)],[.34,at(461,196)+' scaleX(-1)'],[1,at(461,196)+' scaleX(-1)']]);
   animate($('#wave86'),[[0,'none'],[.34,at(16,0,66)],[1,at(16,0,66)]]);
   // La fourmi et le coin droit restent solidaires, même dans le recul.
   animate($('#haul110'),[[0,'none'],[.34,at(-50,0)],[.45,at(-25,-6,-1)],[.53,at(-50,0)],[.63,at(-20,-8,-1)],[.71,at(16,0)],[.84,at(168,-17,2),'ease-in'],[.965,at(500,-5)],[1,at(500,-5)]]);
   animate($('#spin110'),[[0,linen],[.34,at(200,169)],[.62,at(200,169)],[.78,at(250,119,178)],[.93,at(250,175,359)],[1,at(250,162,365)]])
  }else if(signaling){
   const [pink,demo,pole,board]=heldSign;
   const edge='translate(243px,50px) rotate(180deg) scale(0,1)';
   const frontEdge=board+' scaleX(0)';
   animate($('#hPole'),[[0,pole],[.16,'rotate(-6deg)'],[.36,'rotate(4deg)'],[.48,'none'],[1,'none']]);
   animate($('#hBoard'),[[0,board+' scaleX(1)'],[.19,frontEdge],[1,frontEdge]]);
   animate($('#ready109'),[[0,edge],[.19,edge],[.35,'translate(243px,50px) rotate(185deg) scale(1.09)'],[.45,'translate(243px,50px) rotate(178deg)'],[.53,'translate(243px,50px) rotate(180deg)'],[1,'translate(243px,50px) rotate(180deg)']]);
   animate($('#hDemo'),[[0,demo],[.15,'translate(118%,12%) scale(.36)'],[1,'translate(118%,12%) scale(.36)']]);
   animate(bulle,[[0,airborne],[.23,'translateY(5%) scale(1.04,.91)'],[.36,'translateY(-9%) rotate(5deg)'],[.51,'none'],[1,'rotate(3deg)']]);
   const lean='translate(-17%,4%) scale(.91)';
   animate(plume,[[0,pink],[.32,lean],[.55,lean+' rotate(26deg)'],[.66,lean+' rotate(-8deg)'],[.78,lean],[1,lean]]);
   for(const eye of plume.querySelectorAll('i b'))
    animate(eye,[[0,'none'],[.33,'translate(28%,-18%)'],[.55,'translate(28%,-18%)'],[.66,'translate(36%,10%)'],[.77,'translate(36%,10%)'],[.84,'none'],[1,'none']]);
   animate($('#brows95'),[[0,'scale(0)'],[.52,'scale(0)'],[.64,'translateY(-20%) rotate(-12deg)'],[.8,'rotate(-4deg)'],[1,'rotate(-4deg)']]);
   animations.push($('#deadpan109').animate([{opacity:0},{offset:.56,opacity:0},{offset:.62,opacity:1},{opacity:1}],{duration,fill:'both'}))
  }else if(folding){
   const [pink,demo,seat,shade,stool,mini,specs]=beforeFold;
   const seated='translate(15%,-7%) rotate(-22deg) scale(.72)';
   animate(plume,[[0,pink],[.16,seated],[.34,'translate(15%,6%) scale(.55,.65)'],[.47,'translate(15%,-14%) rotate(9deg) scale(.6,.76)'],[.59,'translate(15%,-7%) rotate(-5deg) scale(.6,.72)'],[.86,'translate(15%,-7%) rotate(-5deg) scale(.6,.72)'],[1,'translate(15%,4%) scale(.54,.65)']]);
   animate(bulle,[[0,airborne],[.36,'translateY(-13%) rotate(-13deg)'],[.54,'rotate(8deg)'],[.75,'rotate(-9deg)'],[1,'none']]);
   animate(deck[1],[[0,demo],[.22,'translate(118%,12%) scale(.36)'],[1,'translate(118%,12%) scale(.36)']]);
   animate(deck[2],[[0,seat],[.16,'translate(64px,178px)'],[.35,'translate(96px,178px) scale(.54,1.08)'],[.48,'translate(83px,178px) scale(.65,1)'],[1,'translate(88px,178px) scale(.61,1)']]);
   animate(deck[3],[[0,shade],[.24,'translate(90px,36px) rotate(-23deg) scale(.12,1)'],[.36,'translate(90px,160px) scale(0)'],[1,'scale(0)']]);
   animate(deck[4],[[0,stool],[.39,'translate(330px,183px) scale(0)'],[1,'translate(330px,183px) scale(0)']]);
   animate(deck[5],[[0,mini],[.48,'translate(346px,-80px) rotate(70deg) scale(0)'],[1,'scale(0)']]);
   animate(deck[6],[[0,specs],[.16,'none'],[.34,'translateY(-25%) rotate(28deg)'],[.52,'translateY(12%) rotate(34deg)'],[.9,'translateY(12%) rotate(34deg)'],[1,'translateY(16%) rotate(41deg)']]);
   animate($('#flap108'),[[0,'translate(156px,159px) scale(0)'],[.16,'translate(156px,159px) scale(1.25,0)'],[.34,'translate(156px,159px) scale(.94,1.14)'],[.46,'translate(156px,159px) scale(1,.77)'],[.56,'translate(156px,159px) scale(1,.91)'],[.87,'translate(156px,159px) scale(1,.91)'],[1,'translate(156px,159px) scale(.96,1.08)']]);
   if(levelFor('poc'))arm();
   timers.push(setTimeout(()=>{if(audio?.state==='running')effect('poc')},duration*.34))
  }else if(shine){
   const [armPose,rag,glasses,pink]=heldShine;
   animations.push(hand.animate([{transform:armPose,width:armWidth},{transform:'rotate(155deg)',width:'34%'},{transform:'rotate(160deg)',width:'24%'}],{duration:380,fill:'both'}));
   animate(cloth,[[0,rag],[.19,'translate(22%,-50%) scale(.85) rotate(45deg)'],[.36,'translate(20%,-50%) scale(0)'],[1,'scale(0)']]);
   animate(bulle,[[0,airborne],[.39,'translateY(-9%) rotate(13deg)'],[.58,'rotate(-9deg)'],[1,'none']]);
   animate(plume,[[0,pink],[.27,'rotate(-12deg)'],[.59,'rotate(9deg)'],[.86,'rotate(9deg)'],[1,'none']]);
   animate(lens,[[0,glasses],[.27,'translateY(-21%) scale(1.09)'],[.42,'translateY(8%)'],[.54,'none'],[1,'none']])
  }else if(night){
   animate($('#sun105'),[[0,'translate(59px,95px) scale(0)'],[.18,'translate(59px,38px) scale(1.16)'],[.29,'translate(59px,42px)'],[.86,'translate(59px,42px) rotate(15deg)'],[1,'translate(59px,42px) scale(0)']]);
   animate(plume,[[0,pinkNight],[.2,'translateY(-17%) rotate(-12deg)'],[.38,'translateY(4%) scale(1.05,.91)'],[.62,'rotate(12deg)'],[.91,'rotate(12deg)'],[1,'none']]);
   animate(bulle,[[0,airborne],[.24,'translateY(-12%) rotate(8deg)'],[.42,'translateY(7%) scale(1.12,.86)'],[.64,'rotate(-9deg)'],[.8,'rotate(6deg)'],[1,'none']]);
   animate($('#cap105'),[[0,'none'],[.22,'translateY(-13%) rotate(12deg)'],[.44,'translateY(4%)'],[.62,'none'],[1,'none']])
  }else if(climbing){
   const [pink,gold,cardPose]=heldClimb;
   if(levelFor('poc'))arm();
   animate($('#hDemo'),[[0,cardPose],[.58,'translateX(-22%) scale(.64)'],[1,'rotate(7deg)']]);
   animate(plume,[[0,pink],[.22,'translate(-12%,10%) rotate(-24deg) scale(.9)'],[.46,'rotate(12deg)'],[.75,'rotate(12deg)'],[1,'none']]);
   animate(bulle,[[0,airborne],[.22,'translate(-34%,-25%) rotate(14deg) scale(.82)','ease-in'],[.45,'translateY(17%) scale(1.18,.66)'],[.59,'translateY(-9%) scale(.94,1.08)'],[.72,'none'],[.8,'translateY(4%) scale(1.04,.94)'],[.91,'none'],[1,'none']]);
   animate($('#hWish'),[[0,gold],[.29,'translate(122%,-220%) rotate(156deg)'],[.58,'translate(260%,-213%) rotate(312deg)','ease-in'],[.74,'translate(260%,-108%) rotate(372deg) scale(.87)'],[.8,'translate(260%,-92%) rotate(372deg) scale(.93,.68)'],[.91,'translate(260%,-108%) rotate(372deg) scale(.85)'],[1,'translate(260%,-108%) rotate(372deg) scale(.85)']]);
   timers.push(setTimeout(()=>{if(audio?.state==='running')effect('poc')},duration*.45))
  }else if(fishing){
   const [rod,line,bob,sock]=heldFish;
   animate($('#rod83'),[[0,rod],[.12,'rotate(2deg)'],[.22,'rotate(-3deg)'],[.29,'rotate(2deg)'],[.38,'translate(308px,100px) scale(0)'],[1,'translate(308px,100px) scale(0)']]);
   animate($('#line83'),[[0,line],[.12,'translate(226px,24px) scaleY(.86)'],[.32,'translate(226px,24px) scaleY(0)'],[1,'translate(226px,24px) scaleY(0)']]);
   animate($('#float83'),[[0,bob],[.12,'translate(226px,110px)'],[.32,'translate(226px,24px) scale(0)'],[1,'translate(226px,24px) scale(0)']]);
   animate($('#catch83'),[[0,sock],[.12,'translate(226px,110px) rotate(-12deg)'],[.34,'translate(220px,12px) rotate(34deg)'],[.53,'translate(146px,66px) rotate(5deg) scale(1.46)'],[.66,'translate(146px,66px) rotate(5deg) scale(1.46)'],[.81,'translate(143px,7px) rotate(29deg) scale(1.1)'],[.91,'translate(161px,16px) rotate(17deg) scale(1.1)'],[1,'translate(160px,14px) rotate(22deg) scale(1.1)']]);
   animate($('#oops83'),[[0,'scale(0)'],[.51,'translate(57px,40px) scale(0)'],[.58,'translate(57px,40px) scale(1.22) rotate(-12deg)'],[.92,'translate(57px,40px) rotate(-12deg)'],[1,'translate(57px,40px) scale(0)']]);
   animate(plume,[[0,'none'],[.1,'rotate(8deg)'],[.19,'rotate(-9deg)'],[.28,'rotate(9deg)'],[.44,'none'],[.55,'translateY(7%) scale(1.1,.84)'],[.76,'translateY(-5%) rotate(-7deg)'],[1,'none']]);
   animate(bulle,[[0,airborne],[.35,'rotate(-11deg)'],[.56,'rotate(12deg)'],[.7,'translateY(-10%)'],[.8,'none'],[.9,'translateY(-6%)'],[1,'none']])
  }else if(berry){
   // Le bord droit du papier suit l’abdomen, même pendant les bonds.
   const w=play.clientWidth,h=play.clientHeight;
   const run=[[.19,0,0,0],[.32,.1,-.28,-19],[.41,.10,0,6],[.51,.10,0,0],[.59,.04,-.09,-7],[.67,.11,0,0],[.74,.17,-.16,-8],[.8,.24,0,4],[.88,.37,-.22,-9],[1,(innerWidth-play.getBoundingClientRect().left)/w+.2,0,0]];
   const move=(x,y,a)=>'translate('+x*w+'px,'+y*h+'px) rotate('+a+'deg)';
   animate(ant,[[0,fromAnt],...run.map(([t,x,y,a])=>[t,'translateX(-50%) '+move(x,y,a)])]);
   animate(tag,[[0,fromTag],[.19,'rotate(-6deg)'],[.32,move(-.18,-1.47,-27)+' scale(.65)'],
    ...run.slice(2).map(([t,x,y,a])=>[t,move(x-.245,y-.71,t===.51?17:5-a)+' scale(.54)'])]);
   animate(plume,[[0,'none'],[.32,'rotate(11deg)'],[.62,'rotate(11deg)'],[1,'none']]);
   animate(bulle,[[0,'none'],[.41,'rotate(-12deg)'],[.64,'rotate(-12deg)'],[.85,'rotate(13deg)'],[1,'none']])
  }else if(kind==='flight'){
   const m=new DOMMatrix(airborne),w=bulle.offsetWidth,b=bulle.getBoundingClientRect();
   const s=Math.min(1.05,Math.max(.82,Math.hypot(m.a,m.b)));
   const x=Math.min(innerWidth-w*s-b.left,Math.max(-b.left,m.e));
   const y=Math.max(w*s*.05-b.top,Math.min(-w*.54,m.f));
   const at=(dy,tilt,scale=s)=>'translate('+x+'px,'+(y+dy)+'px) rotate('+tilt+'deg) scale('+scale+')';
   animate(bulle,[[0,airborne],[.135,at(0,-6)],[.38,at(2,-6)],[.47,at(-3,0)],[.68,at(-3,0),'cubic-bezier(.5,0,.92,.6)'],[1,at(innerHeight-b.top-y+w,16)]]);
   animate($('#look101'),[[0,'none'],[.14,'translate(0,5px)'],[.38,'translate(0,5px)'],[.45,'none'],[1,'none']]);
  }else if(kind==='foot'){
   if(levelFor('poc'))arm();
   animations.push(reach.animate([held,{transform:'rotate(-45deg)',width:'34%'},{transform:'rotate(26deg)',width:'26%'}],{duration:340,fill:'both'}));
   animate(bulle,[[0,airborne,'ease-in'],[.43,'translateY(12%) rotate(9deg) scale(1.18,.68)'],[.64,'translateY(-13%) rotate(-12deg)'],[.82,'translateY(3%) scale(1.04,.93)'],[1,'none']]);
   animate(plume,[[0,'none'],[.27,'translateY(-16%) rotate(-12deg)'],[.58,'rotate(8deg)'],[1,'none']]);
   animate($('#poc101'),[[0,'scale(0)'],[.41,'scale(0)'],[.49,'scale(1.25) rotate(12deg)'],[.78,'scale(1)'],[1,'scale(0)']]);
   timers.push(setTimeout(()=>{if(audio?.state==='running')effect('poc')},duration*.43))
  }else if(kind==='stretch'){
   animate(bulle,[[0,airborne],[.23,'translateY(-7%) scale(.91,1.15) rotate(13deg)'],[.62,'translateY(-6%) scale(.93,1.12) rotate(-12deg)'],[1,'none']]);
   animate(plume,[[0,'none'],[.28,'rotate(12deg)'],[.72,'rotate(12deg)'],[1,'none']])
  }else{
   animate(bulle,[[0,airborne],[.36,'translateY(-7%) rotate(9deg)'],[1,'none']]);
   animate(plume,[[0,'none'],[.2,'translateY(-8%) rotate(-9deg)'],[.52,'translateY(6%) scale(1.08,.88)'],[1,'none']]);
   animate($('#sigh101'),[[0,'scale(0)'],[.2,'scale(1.15)'],[.7,'scale(1)'],[1,'scale(0)']])
  }
  timers.push(setTimeout(finishCatch,duration+(hug?laboHost.stampHold||0:0)))
 }
 catchButton.onclick=caught;
 // Attendre le clic pour ne pas déplacer la carte sous le doigt.
 home.addEventListener('pointerdown',e=>{
  if(reaction?.start||e.target.closest('#hPlay'))return;
  if(replay<0&&!e.target.closest('#hDemo,.hPal'))resetIdle()
 },true);
 for(const event of ['keydown','click'])home.addEventListener(event,e=>{
  if(reaction?.start){e.preventDefault();e.stopImmediatePropagation();return}
  if(replay<0&&(!e.target.closest('#hPlay')||(event==='keydown'&&!['Enter',' '].includes(e.key))))resetIdle()
 },true);
 document.addEventListener('visibilitychange',interrupt99);
 motion.addEventListener('change',interrupt99);
 function refresh(){
  home.classList.toggle('alive',friendship.canMove());
  audioButton.innerHTML=icon(options.sound?'vol':'mute');
  audioButton.setAttribute('aria-label',options.sound?'Couper le son':'Activer le son');
  audioButton.setAttribute('aria-pressed',String(options.sound));
  play.querySelector('span').textContent=started||ui.idx?'Reprendre':'Jouer';
  $('#hSub').textContent=replay>=0?(replay+1)+' / 19 · '+scenes[replay][0]:started||ui.idx?'Carte '+(ui.idx+1)+' sur '+ui.items.length:ui.items.length+' mots à découvrir'
 }
 function open(){
  if($('dialog[open]')||ui.finished||ui.phase!=='ready'||ui.trial)return;
  $('#sock103,#star104,#night105,#read106,#trail107')?.remove();
  friendship.stop();shuffleHome();refresh();home.showModal();home.scrollTop=0;resetIdle()
 }
 function close(){home.close();resetIdle();fromHome=false}
 function crossWithBerry(){
  const trail=document.createElement('div');
  trail.id='trail107';trail.setAttribute('aria-hidden','true');
  trail.innerHTML=`<svg viewBox="0 0 148 50">
   <g class="pair107">
    <g class="ant107" transform="translate(117 31)"></g>
    <g class="paper107">
     <rect x="4" y="17" width="95" height="27" rx="6" fill="#ffe999" stroke="white" stroke-width="2"/>
     <path d="M4 35l9 9H4Z" fill="#ffb643"/>
     <text x="12" y="36">Manger</text>
     <g class="fruit107" transform="translate(83 31) scale(.27)"></g>
    </g>
   </g>
  </svg>`;
  const ant=$('#guest86').cloneNode(true),berry=$('#lastBerry86').cloneNode(true);
  ant.removeAttribute('id');ant.querySelector('[id]').removeAttribute('id');
  berry.removeAttribute('id');berry.firstElementChild.setAttribute('fill','#ff364b');
  trail.querySelector('.ant107').append(ant);
  trail.querySelector('.fruit107').append(berry);
  $('#field').append(trail);
  setTimeout(()=>trail.remove(),5000)
 }
 function begin(souvenir){
  close();started=true;
  function wear(){
   if(home.open||ui.trial||!friendship.canMove())return;
   if(souvenir==='berry')return crossWithBerry();
   const night=souvenir==='night',star=souvenir==='star',toy=$(star||night?'#mas .toy':'#fem .toy');
   if(souvenir==='read'){
    const face=document.createElement('span'),glasses=$('#glasses95').cloneNode(true);
    face.id='read106';face.setAttribute('aria-hidden','true');
    glasses.removeAttribute('id');glasses.removeAttribute('class');
    for(const eye of plume.querySelectorAll('i'))face.append(eye.cloneNode(true));
    face.append(glasses);toy.append(face);
    const word=card.getBoundingClientRect(),r=toy.getBoundingClientRect();
    const angle=Math.atan2(word.top+word.height/2-r.top-r.height*.4,word.left+word.width/2-r.left-r.width*.55);
    face.style.setProperty('--near',(22*Math.cos(angle)-9)+'%');
    face.style.setProperty('--far',(22*Math.cos(angle)+11)+'%');
    face.style.setProperty('--down',26*Math.sin(angle)+'%');
    setTimeout(()=>face.remove(),5000);
    return
   }
   if(night){
    const cap=$('#cap105').cloneNode(true);
    cap.id='night105';toy.append(cap);
    setTimeout(()=>cap.remove(),5000);
    return
   }
   const prop=document.createElementNS('http://www.w3.org/2000/svg','svg');
   prop.id=star?'star104':'sock103';
   prop.setAttribute('aria-hidden','true');
   prop.setAttribute('viewBox',star?'0 0 100 100':'-46 -8 70 74');
   if(star){
    const gold=$('#wishGold').cloneNode(true),shape=$('#gold104').cloneNode(true);
    gold.id='gameGold104';shape.removeAttribute('id');
    shape.firstElementChild.setAttribute('fill','url(#gameGold104)');
    prop.append(gold,shape)
   }else prop.innerHTML='<use href="#sock83"/>';
   toy.append(prop);
   setTimeout(()=>prop.remove(),5000)
  }
  if(['star','sock','night','read','berry'].includes(souvenir)){
   if(welcomeTour.firstVisit())$('#welcome').addEventListener('close',wear,{once:true});
   else wear()
  }
  if(welcomeTour.firstVisit())welcomeTour.open();
  else{card.focus({preventScroll:true});friendship.board()}
 }
 function visit(panel,action,back){
  close();action();
  if(!panel.open){open();return}
  const label=back?.textContent;
  if(back)back.textContent='Retour à l’accueil';
  function returnHome(){
   if(ui.albumReplay){panel.addEventListener('close',returnHome,{once:true});return}
   if(back)back.textContent=label;
   if(!ui.trial&&!$('dialog[open]'))open()
  }
  panel.addEventListener('close',returnHome,{once:true})
 }
 play.onclick=()=>replay<0?caught():watch(replay);
 $('#homeLogo').onclick=()=>{if(usable()&&!ui.drag){started=true;interruptGesture();open()}};
 $('#hMeet').onclick=()=>{close();started=true;welcomeTour.open()};
 $('#hSettings').onclick=()=>visit(prefs,openSettings,$('#resume'));
 $('#hAlbum').onclick=()=>visit($('#book'),()=>scrapbook.show('play'));
 $('#hHelp').onclick=$('#hDemo').onclick=()=>visit(guide,openGuide,$('#guideBack'));
 audioButton.onclick=()=>{$('#sound').click();refresh()};
 function trial(special){
  close();fromHome=true;
  $('#labTab').click();$('#friendsTab').click();enterTrial(false);
  friendship.expand(special,false,special);
  $('#endTrial').firstChild.nodeValue='Accueil';
  $('#endTrial').focus({preventScroll:true})
 }
 $('#hLab').onclick=()=>trial(false);
 $('#hSurprises').onclick=()=>trial(true);
 $('#endTrial').onclick=()=>{
  leaveTrial(false);
  if(fromHome){fromHome=false;$('#endTrial').firstChild.nodeValue='Retour au jeu';open()}
 };
 $('#backPrefs').onclick=()=>{
  if(!fromHome)return leaveTrial(true);
  fromHome=false;$('#endTrial').firstChild.nodeValue='Retour au jeu';leaveTrial(false);visit(prefs,openSettings,$('#resume'))
 };
 for(const [i,pal] of [$('#hPlume'),$('#hBulle')].entries()){
  pal.onclick=()=>{
   if(friendship.canMove())pal.animate([{transform:'none'},{transform:'translateY(-21%) rotate('+(i?14:-14)+'deg)'},{transform:'none'}],{duration:420,easing:'ease-in-out'});
   if(arm())effect('on')
  }
 }
 home.oncancel=e=>{e.preventDefault();backToList()};
 home.addEventListener('keydown',e=>{
  if(replay>=0){
   e.stopPropagation();
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();watch(replay+(e.key==='ArrowRight'?1:-1))}
   return
  }

  if(e.key==='F1'||e.key==='?'){e.preventDefault();$('#hHelp').click()}
  e.stopPropagation()
 });
 motion.addEventListener('change',refresh);
 if(laboHost.ready){laboHost.ready({scenes,menu,home,watch,caught,begin});return}
 if(!location.hash||location.hash==='#accueil')open();else if(location.hash==='#hesitation')menu.click()
}
