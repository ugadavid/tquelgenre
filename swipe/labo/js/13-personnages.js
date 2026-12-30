'use strict';
const base=pose(0,0,0);
function bounceBack(){
 const old=getComputedStyle(card).transform;card.style.transform='';card.classList.remove('grabbing');aim(-1);
 move(card,[{transform:old},{transform:base}],330,'cubic-bezier(.2,1.3,.28,1)');
}
// The same rig serves the hand, the MBolo preview and the game. It knows only geometry.
function mountFriend(lane,side,cut=null,prefix='socket'){
 const toy=lane.querySelector('.toy');
 const eyeData=cut?cut.eyes:side?[[237,256,47,59,25],[450,294,66,55,11]]:[[319,306,65,56,-17],[511,263,42,57,-24]];
 const eyes=eyeData.map(([x,y,a,b,angle],j)=>{
  const id=prefix+side+j;
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${a/60} ${b/60})">
   <defs><clipPath id="${id}"><circle r="60"/></clipPath></defs>
   <circle r="61" fill="url(#pearl)" stroke="#362250" stroke-width="5"/>
   <g clip-path="url(#${id})"><g class="iris">
    <ellipse rx="43" ry="51" fill="url(#pupil)"/><ellipse cx="-11" cy="-23" rx="16" ry="13" fill="#fff" transform="rotate(-13)"/>
    <circle cx="18" cy="-8" r="5.6" fill="#fff"/><path d="M-17 36Q1 46 16 33" stroke="#958dff" stroke-width="4" opacity=".56"/>
   </g></g><path d="M-61 0A61 61 0 0 1 61 0" fill="none" stroke="#241637" stroke-width="7"/>
  </g>`
 }).join('');
 const spirals=eyeData.map(([x,y,a,b])=>
  `<g transform="translate(${x} ${y}) scale(${a/62} ${b/62})"><g class="spiral"><use href="#dizzyEye" x="-70" y="-70" width="140" height="140"/></g></g>`).join('');
 const mouth=cut?cut.mouth:side?'translate(322 356) rotate(11) scale(1.12 1.15)':'translate(446 361) rotate(-17)';
 const stage='<svg viewBox="0 0 700 700">';
 toy.innerHTML=`<span class="pose" aria-hidden="true">
  <span class="paw back"></span><span class="skin"></span><span class="paw front"></span>
  <span class="look">${stage}${eyes}</svg></span>
  <span class="emotion">${stage}
   <g transform="${mouth}">
    <g class="muzzle"><path d="M-54-50Q0-40 54-50Q64-6 44 36Q0 90-44 36Q-67 0-54-50Z" fill="url(#${side?'skyTint':'roseTint'})"/></g>
    <g class="pucker" transform="translate(${side?10:-10} -4)">
     <ellipse rx="18" ry="21" fill="#701940" stroke="#f98298" stroke-width="4"/>
     <path d="M-12 8Q0 3 12 8Q0 26-12 8" fill="#fe7388"/>
     <path d="M-8 22Q0 25 8 22" fill="none" stroke="#fff4e6" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="pout"><path d="M-26 7Q0-14 26 7" fill="none" stroke="#601a48" stroke-width="12"/><path d="M-12 16Q0 8 12 16" fill="none" stroke="#fff" opacity=".44" stroke-width="4"/></g>
    <g class="laugh">
     <path d="M-58-42Q-56-53-44-49Q0-39 44-49Q59-55 59-40C63 10 39 61 0 61S-65 9-58-42Z" fill="url(#cherry)" stroke="#84113d" stroke-width="3"/>
     <path d="M-43 26Q-1-18 44 25Q2 91-43 26Z" fill="url(#peach)"/>
     <path d="M-15 17Q-5 12 4 14" stroke="#ffacc7" stroke-width="6" fill="none"/>
    </g>
   </g>
   <g class="laugh"><use href="#littleStar" x="48" y="188" width="66" height="66"/><use href="#littleStar" x="573" y="144" width="71" height="71"/></g>
  </svg></span>
  <span class="daze">${stage}${spirals}
   <g class="crown">
    <ellipse cx="350" cy="61" rx="238" ry="49" stroke="#fffce0" stroke-width="8" opacity=".9" fill="none"/>
    <use href="#littleStar" x="83" y="27" width="75" height="75"/>
    <use href="#littleStar" x="315" y="71" width="70" height="70"/>
    <use href="#littleStar" x="545" y="3" width="85" height="85"/>
   </g>
  </svg></span>
 </span>`;
 const poses=Array.from(toy.querySelectorAll('.iris'),(node,j)=>{
  const a=eyeData[j][4]*Math.PI/180;
  return {node,c:Math.cos(a),s:Math.sin(a)}
 });
 return {toy,side,poses,eyeData,mouth,body:toy.querySelector('.pose'),front:toy.querySelector('.front'),back:toy.querySelector('.back')}
}
const friends=lanes.map((lane,side)=>mountFriend(lane,side));
// The only entry point is the existing sixth alternating pass, including MBolo's preview.
let coffeeRun=null;
function clearCoffee(){
 if(!coffeeRun)return;
 const {frame,cups,flight}=coffeeRun;
 coffeeRun=null;
 cancelAnimationFrame(frame);
 for(const cup of cups)cup.lip.remove();
 flight.remove()
}
// Measure the two coffee surfaces in the 480-pixel morning illustrations.
// Mirror the little crest towards the outer rim, away from the face.
function coffeeCup({body,side}){
 const lip=document.createElementNS('http://www.w3.org/2000/svg','svg');
 lip.setAttribute('class','coffeeLip');
 lip.setAttribute('viewBox','0 0 480 480');
 lip.setAttribute('aria-hidden','true');
 lip.innerHTML='<g transform="'+(side?'translate(403 249)':'translate(77 257) scale(-1 1)')+'">'+
  '<g><path fill="#672609" stroke="#ffe0a2" stroke-width="2.5" d="M-19 0 Q1-3 5-15 C13-46 44-70 55-55 C66-40 44-42 38-31 Q33-24 34-7 Q34 3 21 5 Q-2 9-19 0Z"/>'+
  '<path fill="#b65c20" d="M-7 0 Q6-3 11-21 Q25-50 47-53 Q25-38 23-19 Q20 3-7 0Z"/>'+
  '<path fill="none" stroke="#ffdb99" stroke-width="4" d="M18-32 Q25-44 35-48"/>'+
  '<path fill="#9d4719" d="M12-1 Q31-17 42 1 Q50 19 39 21 Q33 22 33 14 Q33 4 12-1Z"/></g></g>';
 lip.style.opacity=0;
 body.append(lip);
 return {lip,anchor:lip.firstElementChild,crest:lip.firstElementChild.firstElementChild,
  sign:side?1:-1,delay:side?170:0,drops:null}
}
// Flight begins at the moving crest. After takeoff gravity acts independently of the wobble.
function takeOff(cup,flight){
 const matrix=cup.anchor.getScreenCTM();
 if(!matrix)return [];
 const box=field.getBoundingClientRect();
 const unit=480*Math.hypot(matrix.a,matrix.b);
 const x=matrix.e+matrix.a*49-matrix.c*49-box.left;
 const y=matrix.f+matrix.b*49-matrix.d*49-box.top;
 const margin=Math.max(0,cup.sign<0?x:box.width-x);
 const travel=Math.min(unit*.205,margin*.86);
 return [[0,.61,.255,.35,.065],[36,1,.148,.34,.045],[68,.13,.31,.29,.037]].map(([delay,dx,h,fall,r])=>{
  const node=document.createElement('i');
  const size=Math.max(3.4,unit*r);
  node.style.cssText='opacity:0;width:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px';
  flight.append(node);
  return {node,delay,dx:cup.sign*travel*dx,height:unit*h,fall:unit*fall,duration:Math.sqrt(4*h+fall)*545}
 })
}
function pour(cup,elapsed,flight){
 const t=elapsed-cup.delay;
 if(t<0)return;
 if(t<340){
  const u=t<105?1-Math.pow(1-t/105,2):Math.pow(1-(t-105)/235,1.6);
  cup.crest.setAttribute('transform','scale('+(0.4+u*.6)+' '+u+')');
  cup.lip.style.opacity=Math.min(1,u*5)
 }else cup.lip.style.opacity=0;
 if(t<105)return;
 if(!cup.drops)cup.drops=takeOff(cup,flight);
 for(const {node,delay,dx,height,fall,duration} of cup.drops){
  const p=(t-105-delay)/duration;
  if(p<0||p>=1){node.style.opacity=0;continue}
  const x=dx*p,y=fall*p*p-4*height*p*(1-p);
  const tilt=cup.sign*(24-38*p),stretch=1+.38*Math.abs(2*p-1);
  const scale=Math.min(1,.4+p*7,(1-p)*6);
  node.style.transform='translate('+x+'px,'+y+'px) rotate('+tilt+'deg) scale('+scale+','+stretch*scale+')';
  node.style.opacity=Math.min(1,(1-p)*5)
 }
}
function spillCoffee(){
 if(app.dataset.suit!=='morning'||motion.matches||document.hidden||
    options.mascots!=='float'||options.interaction!=='full'||coffeeRun)return;
 const flight=document.createElement('span');
 flight.className='coffeeFlight';flight.setAttribute('aria-hidden','true');
 field.append(flight);
 const run=coffeeRun={cups:friends.map(coffeeCup),flight,frame:0};
 const start=laboClock.now();
 function step(now){
  if(coffeeRun!==run)return;
  const elapsed=now-start;
  if(elapsed>=1040||motion.matches||document.hidden){clearCoffee();return}
  for(const cup of run.cups)pour(cup,elapsed,flight);
  run.frame=requestAnimationFrame(step)
 }
 run.frame=requestAnimationFrame(step)
}
// One sketch per six alternating passes. No scores, sounds, settings or input locks.
let gag=null,spins=0;
function endGag(){
 if(!gag)return;
 cancelAnimationFrame(gag.frame);
 for(const dispose of gag.dispose)dispose();
 for(const {toy} of friends){
  toy.classList.remove('dizzy','fedUp');
  for(const iris of toy.querySelectorAll('.daze,.daze .spiral'))iris.style.removeProperty('opacity');
  toy.style.removeProperty('--tip');toy.style.removeProperty('--lean')
 }
 gag=null
}
function startGag(){
 if(gag||motion.matches||document.hidden||options.mascots!=='float'||options.interaction!=='full')return;
 const suit=app.dataset.suit;
 discoveries.spin(suit);
 spins=(spins+1)%3;
 const glare=spins===0,duration=suit==='night'?1990:suit==='evening'?1660:suit==='noon'?1590:1440;
 const run=gag={frame:0,dispose:[],glare,duration,trial:ui.trial};
 for(const {toy} of friends)toy.classList.add('dizzy');
 spillCoffee();
 const stage=sceneKit(run.dispose);
 const draw=({noon:picnic,evening:reading,night:bedtime})[suit]?.(stage);
 const start=laboClock.now();
 draw?.(0);
 let tired;
 function step(now){
  if(gag!==run)return;
  const t=Math.max(0,now-start);
  if(motion.matches||document.hidden||t>=duration+(glare?1620:0)){endGag();return}
  if(t<duration)draw?.(t);
  else{
   if(!tired){
    for(const dispose of run.dispose.splice(0))dispose();
    tired=sideEye(stage)
   }
   tired(t-duration);
   if(!run.trial&&!run.counted&&t-duration>=835){run.counted=true;hiddenShots.glare()}
  }
  run.frame=requestAnimationFrame(step)
 }
 run.frame=requestAnimationFrame(step)
}
// Removable SVG props. Daily accessories use the original 480-unit costume textures.
function sceneKit(dispose){
 function add(i,el,before){
  el.classList.add('skit');el.setAttribute('aria-hidden','true');
  const body=friends[i].body;
  body.insertBefore(el,before?body.querySelector('.look'):null);
  dispose.push(()=>el.remove());return el
 }
 function vector(i,html,behind=false,size=480){
  const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
  node.setAttribute('viewBox','0 0 '+size+' '+size);
  node.innerHTML=html;return add(i,node,behind)
 }
 // Detach an accessory only while it moves. Keep both paws on their existing joints.
 function detach(i,id,outline,x,y,hole=outline){
  vector(i,'<defs><clipPath id="'+id+'" clipPathUnits="objectBoundingBox"><path transform="scale(0.002083333333)" d="'+outline+'"/></clipPath></defs>');
  const part=add(i,document.createElement('span'));
  part.classList.add('decal');part.style.clipPath='url(#'+id+')';
  part.style.transformOrigin=x/4.8+'% '+y/4.8+'%';
  if(hole){
   const skin=friends[i].body.querySelector('.skin');
   const mask='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480"><path fill-rule="evenodd" d="M0 0H480V480H0Z '+hole+'"/></svg>';
   skin.style.maskImage='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';
   skin.style.maskSize='100% 100%';
   dispose.push(()=>{skin.style.removeProperty('mask-image');skin.style.removeProperty('mask-size')})
  }
  return (dx,dy,angle,sx=1,sy=sx)=>{
   part.style.transform='translate('+dx/4.8+'%,'+dy/4.8+'%) rotate('+angle+'deg) scale('+sx+','+sy+')'
  }
 }
 return {vector,detach}
}
const fraction=(t,a,b)=>clamp((t-a)/(b-a),0,1);
function soft(t,a,b){const p=fraction(t,a,b);return p*p*(3-2*p)}
const pop=(p,tail=.8)=>soft(p,0,.12)*(1-soft(p,tail,1));
function place(node,x,y,r=0,s=1,sy=s){
 node.setAttribute('transform','translate('+x+' '+y+') rotate('+r+') scale('+s+' '+sy+')')
}
function glint(x,y,w){
 return '<use href="#littleStar" x="'+(x-w/2)+'" y="'+(y-w/2)+'" width="'+w+'" height="'+w+'"/>'
}
function sideEye({vector}){
 // Hold the original eye sockets. Look across the gap, blink together, then face the player.
 const duo=friends.map(({toy,side,eyeData,mouth})=>{
  const dir=side?-1:1,skin=side?'skyTint':'roseTint';
  toy.classList.remove('dizzy');toy.classList.add('fedUp');
  const eyes=eyeData.map(([x,y,a,b,r],j)=>{
   const key='tired'+side+j;
   return `<g transform="translate(${x} ${y}) rotate(${r*.33}) scale(${a/57} ${b/56})">
    <defs><clipPath id="${key}"><ellipse rx="64" ry="64"/></clipPath></defs>
    <ellipse rx="65" ry="65" fill="url(#pearl)" stroke="#382054" stroke-width="5"/>
    <g clip-path="url(#${key})">
     <g class="tiredIris"><ellipse cy="9" rx="33" ry="43" fill="url(#pupil)"/><circle cx="-10" cy="8" r="8" fill="#fff"/><circle cx="12" cy="20" r="4" fill="white"/></g>
     <g class="lid"><path d="M-78-160H78V0Q0 9-78 0Z" fill="url(#${skin})"/>
      <path d="M-78 0Q0 9 78 0" fill="none" stroke="#271940" stroke-width="10"/></g>
    </g>
    <path d="M-40-71Q0-84 39-73" fill="none" stroke="#40224e" stroke-width="9"/>
   </g>`
  }).join('');
  const face=vector(side,eyes+`<g transform="${mouth}"><g class="muzzle">
   <path d="M-53-52Q0-42 53-52Q76 40 0 66Q-76 40-53-52Z" fill="url(#${skin})"/></g>
   <path d="M-31 6Q-5 5 31 0" stroke="#502046" stroke-width="12"/>
   <path d="M-17 17H16" stroke="#fff" stroke-width="4" opacity=".48"/></g>`,false,700);
  return {toy,dir,eyes:face.querySelectorAll('.tiredIris'),lids:face.querySelectorAll('.lid')}
 });
 return t=>duo.forEach(({toy,dir,eyes,lids},i)=>{
  const aside=1-soft(t,595+i*45,788+i*45),blink=soft(t,550,660)-soft(t,705,832);
  toy.style.setProperty('--tip',dir*(aside*9-1.6)+'deg');
  toy.style.setProperty('--lean',dir*aside*4+'%');
  for(const n of eyes)place(n,dir*(aside*31-3),aside*-4);
  for(const n of lids)place(n,0,9-20*aside+69*blink,dir*(aside*5-4))
 })
}

function picnic({vector,detach}){
 const left=vector(0,`<defs>
  <radialGradient id="tomato"><stop stop-color="#ff9665"/><stop offset=".78" stop-color="#f44"/><stop offset="1" stop-color="#c71316"/></radialGradient>
  <linearGradient id="lettuce" x2=".28" y2="1"><stop stop-color="#e4ff70"/><stop offset=".57" stop-color="#88d522"/><stop offset="1" stop-color="#2c8e1f"/></linearGradient>
 </defs>
 <g class="slice"><ellipse rx="41" ry="36" fill="url(#tomato)" stroke="#ffeda4" stroke-width="4"/>
  <path d="M-26-5Q-16-30 6-24L-1-3ZM24-11Q37 10 13 22L5 2ZM-3 23Q-22 26-28 4L-6 6Z" fill="#c91a0b" stroke="#ffaf6d" stroke-width="3"/>
  <path d="M-14-12l5 2M17 7l1-5M-16 12l5 2" stroke="#fff399" stroke-width="6"/>
 </g>
 <g class="salad"><path d="M-47 20Q-63-7-40-13C-42-40-22-47-10-35Q7-61 27-32Q59-36 49-7Q71 9 44 24Q22 28 8 44Q-18 17-47 20Z" fill="url(#lettuce)" stroke="#478f0a" stroke-width="5"/>
 <path d="M8 41Q2 12 9-27M4 23Q-14 3-32 0M5 11Q16-2 34-10" stroke="#edff98" stroke-width="6"/></g>
 `+Array.from({length:6},(_,i)=>'<path class="crumb" d="M-10-3L-2-11L10-6 8 8-7 9Z" fill="'+(i%2?'#ffb643':'#ffe796')+'" stroke="#b95908" stroke-width="3"/>').join(''));
 const slice=left.querySelector('.slice'),leaf=left.querySelector('.salad'),bits=left.querySelectorAll('.crumb');
 // Reveal the cheek and the top of the dungarees behind the apple.
 vector(1,`<defs>
 <radialGradient id="cheek" cx=".1" cy=".42" r=".94"><stop stop-color="#36bbff"/><stop offset="1" stop-color="#0081e8"/></radialGradient>
 <radialGradient id="catchingPaw" cx=".77" cy=".15" r=".75"><stop stop-color="#8edfff"/><stop offset=".43" stop-color="#26acff"/><stop offset="1" stop-color="#006cd4"/></radialGradient>
 <linearGradient id="strap" x2="1" y2=".84"><stop stop-color="#fff5c3"/><stop offset=".5" stop-color="#ffbf35"/><stop offset="1" stop-color="#f7800a"/></linearGradient></defs>
 <path d="M380 182Q420 234 388 302L337 313L332 269Q345 254 335 242Q340 214 380 182Z" fill="url(#cheek)"/>
 <path d="M331 306Q361 298 393 269Q401 305 378 331L346 336Z" fill="url(#strap)"/>
 <path d="M347 301Q361 296 366 291L369 308L351 316Z" fill="#ffefbb"/>
 <path d="M400 284C438 278 451 331 408 346C366 362 348 341 355 317Q373 290 400 284Z" fill="url(#catchingPaw)"/>
 <path d="M402 291Q415 288 420 300" stroke="white" opacity=".8" stroke-width="5"/>`,true);
 const appleOutline='M340 249Q342 221 370 213L391 214Q389 207 382 201Q378 195 388 194Q397 196 401 210Q413 179 452 193Q450 210 425 219Q458 235 449 275Q446 290 436 297Q402 261 372 301Q337 296 340 249Z';
 const appleHole='M376 190L403 188L462 177V316L440 319Q399 269 375 309Q341 305 336 252Q339 209 386 209Z';
 // Fill in the lower curve normally hidden by the hand. All highlights and the leaf
 // travel with the original fruit.
 const bottom=vector(1,`<defs><radialGradient id="fruit" cx=".4" cy=".24" r=".75">
 <stop stop-color="#ff304c"/><stop offset=".68" stop-color="#e90023"/><stop offset="1" stop-color="#a5000b"/></radialGradient></defs>
 <path d="M343 242Q393 218 448 241C462 255 445 324 405 309Q348 325 343 242Z" fill="url(#fruit)"/>`).lastElementChild;
 const carry=detach(1,'flyingApple',appleOutline,397,250,appleHole);
 const apple=(x,y,r,sx,sy)=>{
  carry(x,y,r,sx,sy);
  bottom.setAttribute('transform','translate('+(397+x)+' '+(250+y)+') rotate('+r+') scale('+sx+' '+sy+') translate(-397 -250)')
 };
 // Fingers stay in front for the catch.
 vector(1,'<path d="M377 310Q409 267 437 305Q438 339 406 347Q376 355 377 310Z" fill="url(#catchingPaw)"/><path d="M402 294Q415 291 421 301" stroke="white" opacity=".76" stroke-width="5"/>');
 const popMarks=vector(1,'<g stroke="#fffbaf" stroke-width="10"><path d="M-68-8l-29-18M-62 8l-40 9M65-5l31-21M66 10l33 12"/></g>').firstElementChild;
 return t=>{
  bits.forEach((bit,i)=>{
   const p=fraction(t,10+i*43,660+53*i);
   place(bit,85+(i*24-88)*p,240-4*(84+(i*59)%114)*p*(1-p)+142*p*p,i*60+450*p,pop(p)*(.71+i*.085))
  });
  const a=fraction(t,75,1160);
  place(slice,99-57*a,246-745*a*(1-a)+164*a*a,-24+515*a,pop(a),pop(a)*(.42+.64*Math.abs(Math.cos(a*7))));
  const b=fraction(t,373,1060),flutter=fraction(t,1010,1180);
  place(leaf,84+79*b-46*Math.sin(Math.PI*b),234-151*b-4*155*b*(1-b)-15*Math.sin(flutter*Math.PI),-354+382*b+18*Math.sin(b*10),soft(t,373,472)*(1-soft(t,1320,1570)));
  // Two ballistic arcs, with the shorter one starting just above the crest.
  const up=fraction(t,120,805),down=fraction(t,805,1440),smack=Math.sin(Math.PI*fraction(t,762,871)),catchIt=Math.sin(Math.PI*fraction(t,1415,1565));
  const size=1-.31*(up-down);
  apple(-126*(up-down),-239*(up-down)-562*up*(1-up)-565*down*(1-down)+catchIt*10,-360*up+360*down,size+.12*(smack+catchIt),size-.16*(smack+catchIt));
  place(popMarks,271,53,0,pop(fraction(t,766,1010),.55))
 }
}

function reading({vector}){
 // The bridge is the pivot. Repaint only the narrow rims behind the lenses.
 const rims='M168 210L194 202M282 199Q307 183 319 193M397 176L407 174';
 const specs='<circle cx="238" cy="205" r="47"/><ellipse cx="357" cy="183" rx="41" ry="45" transform="rotate(-23 357 183)"/><path d="'+rims+'"/>';
 vector(0,'<path d="M159 214Q180 140 261 153L314 142Q380 110 400 167L406 185Q383 249 323 229L296 229L273 258Q196 253 159 214Z" fill="url(#roseTint)"/><path d="M163 212L192 201M394 177H410" stroke="#ff99c0" stroke-width="19"/>',true);
 const book=vector(0,`<defs>
 <linearGradient id="tortoise" x2="0" y2="1"><stop stop-color="#7c3d64"/><stop offset=".34" stop-color="#29172f"/><stop offset="1" stop-color="#532442"/></linearGradient>
 <linearGradient id="paperFold"><stop stop-color="#ffce88"/><stop offset=".55" stop-color="#fffcef"/><stop offset="1" stop-color="#f8eabd"/></linearGradient>
 </defs><g class="specs"><g stroke="#311634" stroke-width="15">${specs}</g><g stroke="url(#tortoise)" stroke-width="9">${specs}</g>
 <path d="M197 186Q212 159 240 163M321 164Q330 143 352 143" stroke="#ffbdda" stroke-width="4"/></g>
 `+'<path class="flick" fill="url(#paperFold)" stroke="#d89243" stroke-width="2.5"/>'.repeat(4)+
 ['un','e','a','une'].map((s,i)=>'<text class="pageType" fill="'+['#622997','#1276b1','#c23967','#612589'][i]+'">'+s+'</text>').join(''));
 const pages=book.querySelectorAll('.flick'),letters=book.querySelectorAll('.pageType'),frames=book.querySelector('.specs');
 // Glints on both cups follow the band, which slips towards the right ear.
 const phones=vector(1,`<defs>
 <radialGradient id="cushion" cx=".62" cy=".29" r=".72"><stop stop-color="#ffd787"/><stop offset=".54" stop-color="#ff9d2b"/><stop offset="1" stop-color="#d95706"/></radialGradient></defs>
 <g class="phones"><path d="M113 126Q190 16 357 77" stroke="#412344" stroke-width="16"/><path d="M116 120Q190 13 357 74" stroke="#b09cb4" stroke-width="5"/>
 <path d="M94 118Q55 123 67 191" stroke="#e37415" stroke-width="16"/>
 <g transform="rotate(-9 393 191)"><ellipse cx="388" cy="188" rx="48" ry="64" fill="#573141" stroke="#2f1834" stroke-width="5"/>
 <ellipse cx="402" cy="188" rx="42" ry="64" fill="url(#cushion)" stroke="#fc7620" stroke-width="5"/>
 <ellipse cx="416" cy="187" rx="20" ry="29" fill="#ffdfa1" stroke="#ffb433" stroke-width="5"/>
 <path d="M375 162Q383 135 398 134" stroke="#ffe096" stroke-width="7"/></g></g>`+
 ['#ff4a96','#8547ed','#02a273','#f68b09','#4859df','#e3437d'].map((fill,i)=>
  '<g class="quaver" fill="'+fill+'" stroke="#fff9ee" stroke-width="5"><path d="'+(i%2?
  'M-8 1V-36L38-46V6C38 28 3 35 4 14Q6 1 25 0V-26L4-20V11C3 33-32 40-31 20Q-30 4-8 1Z':
  'M-4-1V-48Q1-52 8-46Q10-36 25-32V-15L10-21V10C9 35-33 40-32 18Q-31 0-4-1Z')+'"/></g>').join(''));
 const notes=phones.querySelectorAll('.quaver'),band=phones.querySelector('.phones');
 return t=>{
  const slip=(soft(t,120,680)+.13*Math.sin(t/59)*soft(t,0,290)*(1-soft(t,740,1070)))*(1-soft(t,1370,1650));
  frames.setAttribute('transform','translate(0 '+(7*slip)+') rotate('+(13*slip)+' 293 195)');
  band.setAttribute('transform','rotate('+(7.7*slip)+' 237 211) translate('+(4*slip)+' 0)');
  pages.forEach((page,i)=>{
   const p=((t+80*i)%320)/320,dx=67*Math.cos(p*Math.PI),dy=32+60*Math.sin(p*Math.PI);
   page.setAttribute('d','M105 273q'+(dx*.46)+' '+(-dy)+' '+dx+' '+(-dy*.83)+'l-8-19Q102 '+(253-dy)+' 105 273Z');
   page.style.opacity=pop(p,.89)*soft(t,0,80)*(1-soft(t,990,1230))
  });
  letters.forEach((item,i)=>{
   const p=fraction(t,[35,188,380,645][i],[836,910,1120,1647][i]);
   place(item,104+[10,-62,53,-34][i]*p+14*Math.sin(7*p+i),250-267*p,Math.sin(i*2+p*7)*22+((i===1||i===2)?p*290:0),pop(p,.73)*(i===3?.92:i?.72:1))
  });
  notes.forEach((note,i)=>{
   const p=fraction(t,70+i*114,961+i*131),sign=i%2?-1:1;
   place(note,i%2?88-20*p+43*Math.sin(7*p+i):389+10*p+42*Math.sin(7*p+i),174-203*p+38*Math.sin(9*p+i),sign*(22*Math.sin(12*p)+320*p*p),pop(p,.72)*(.8+.24*Math.sin(p*6+i)))
  })
 }
}

function bedtime({vector,detach}){
 // Forehead under the sleeping mask. Slide the actual fabric over the spinning eyes.
 vector(0,`<defs><linearGradient id="brow" x2=".2" y2="1"><stop stop-color="#f873af"/><stop offset="1" stop-color="#ff90bf"/></linearGradient></defs>
 <path d="M175 170Q174 109 245 99Q291 100 317 87Q360 90 382 148L388 170L340 153L298 169L258 191L217 184L189 209Z" fill="url(#brow)"/>`,true);
 const mask=detach(0,'sleepMask','M185 149Q190 113 236 108L314 95Q355 86 370 132Q375 168 312 153Q294 151 272 165Q204 208 185 149Z',280,140,'M179 145Q186 109 235 104L315 89Q363 86 374 132L376 143Q363 159 310 155Q286 155 275 172Q208 211 179 158Z');
 const bear=vector(0,`<g class="teddy">
 <path d="M-55-39Q-15-62 43-47" stroke="#fff9dc" stroke-width="5"/>${glint(-49,-45,29)+glint(33,-48,23)}
 ${[-1,1].map(s=>'<g transform="translate('+s*19+' 0)"><g class="littleEyes"><use href="#dizzyEye" x="-18" y="-18" width="36" height="36"/></g></g>').join('')}
 </g>`).firstElementChild;
 const blueCrown=friends[1].body.querySelector('.daze');
 const eyes=bear.querySelectorAll('.littleEyes'),spirals=friends[0].body.querySelectorAll('.daze .spiral');
 const pom=detach(1,'pom','M387 143Q389 110 423 111Q456 111 459 146Q451 184 417 178Q387 175 387 143Z',422,145);
 const blue=vector(1,`<defs><radialGradient id="babyGlow"><stop stop-color="#ffffed"/><stop offset=".48" stop-color="#ffec70" stop-opacity=".85"/><stop offset="1" stop-color="#ffe345" stop-opacity="0"/></radialGradient></defs>
 <g class="whirl" stroke="#fffde7" stroke-width="6"><path d="M-58 20Q-63-47 3-55M55-7Q48 62-22 52"/></g>
 <g class="pillow"><circle r="105" fill="url(#babyGlow)"/><path d="M0-51Q3-6 39-2Q4 2 0 46Q-4 3-43-2Q-4-7 0-51Z" fill="#ffffec"/></g>
 ${[0,1,2].map(()=>'<g class="loose">'+glint(0,0,50)+'</g>').join('')}
 <g class="sleepy">
 ${[[154,188,30,37,25],[294,215,42,29,9]].map(([x,y,a,b,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="${a+6}" ry="${b+6}" fill="url(#skyTint)"/>
 <path d="M-${a} -3Q0 24 ${a} -3" stroke="#25174a" stroke-width="10"/></g>`).join('')}
 <g transform="translate(214 252) rotate(12)"><ellipse rx="47" ry="48" fill="url(#skyTint)"/>
 <g class="yawn"><ellipse rx="30" ry="47" fill="url(#cherry)" stroke="#671445" stroke-width="4"/><ellipse cy="28" rx="19" ry="14" fill="url(#peach)"/></g></g>
 </g>`+'<text class="pageType snooze" fill="#6545be">Z</text>'.repeat(3));
 const streak=blue.querySelector('.whirl'),pillow=blue.querySelector('.pillow'),stars=blue.querySelectorAll('.loose');
 const sleepy=blue.querySelector('.sleepy'),yawn=blue.querySelector('.yawn'),zz=blue.querySelectorAll('.snooze');
 return t=>{
  const fall=soft(t,45,338)-soft(t,1130,1620),bounce=Math.sin(fraction(t,338,505)*Math.PI);
  mask(8*fall,68*fall+7*bounce,1*fall,1+.11*fall,1+.15*fall);
  // Half a second of blissful ignorance before the bear gets dizzy too.
  const awake=soft(t,500,594)*(1-soft(t,1575,1820));
  place(bear,118,262,-20,awake);
  for(const iris of spirals)iris.style.opacity=1-soft(t,155,311)+soft(t,1270,1470);
  eyes.forEach((eye,i)=>place(eye,0,0,(i?1:-1)*(t-500)*.88));
  const spin=fraction(t,65,1235),theta=soft(spin,0,1)*Math.PI*6;
  pom(43*(Math.cos(theta)-1),46*Math.sin(theta),theta*180/Math.PI);
  place(streak,379,145,theta*180/Math.PI,pop(spin,.81));
  stars.forEach((star,i)=>{
   const p=fraction(t,100+i*166,1040+i*146);
   place(star,[257,172,349][i]+[-145,-99,77][i]*p,[61,61,83][i]-68*Math.sin(Math.PI*p)+p*p*74,330*p,pop(p,.71))
  });
  const glow=soft(t,110,220)*(1-soft(t,1380,1770));
  place(pillow,370,310,t*.12,.72+.26*Math.cos(t/89));pillow.style.opacity=glow*(.54+.42*Math.cos(t/89));
  const breath=soft(t,1030,1340)*(1-soft(t,1700,1940));
  blueCrown.style.opacity=1-soft(t,980,1100);
  sleepy.style.opacity=soft(t,980,1100);
  place(yawn,0,0,0,.47+.52*breath,.26+.85*breath);
  zz.forEach((z,i)=>{
   const p=fraction(t,1140+i*129,1690+i*135);
   place(z,229+144*p+14*Math.sin(6*p),248-188*p,-17+30*p,pop(p)*(.57+.59*p))
  })
 }
}
