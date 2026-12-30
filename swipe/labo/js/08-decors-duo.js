'use strict';
function createDecorLibrary(beat){
// Scenery belongs to one performance, including its interruption cleanup.
function returnDecor(run){
 const disco=run.id==='disco',beams=[];
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 120 140');
 svg.classList.add('returnProp');
 const size=Math.min(lanes[0].clientHeight*.37,field.clientWidth*.19);
 svg.style.cssText='position:absolute;pointer-events:none;left:50%;top:0;width:'+size+'px;height:'+size*7/6+'px;z-index:3;stroke:none;overflow:visible;filter:drop-shadow(0 3px 3px #37154345)';
 const shine='<path fill="white" d="M0-19Q2-2 17 0Q2 2 0 19Q-2 2-17 0Q-2-2 0-19"/>';
 if(disco){
  const palette=['#87f8ff','#ffc6ff','#8265fb','#fff','#76acff','#5de4f5','#d28aff'];
  let tiles='';
  for(let row=0;row<9;row++)for(let col=-5;col<11;col++)
   tiles+='<rect x="'+(10+col*11)+'" y="'+(26+row*11)+'" width="10" height="10" rx="1.4" fill="'+palette[(row*5+col*3+row*col+70)%7]+'"/>';
  svg.innerHTML=`<defs><clipPath id="mirrorClip"><circle cx="60" cy="75" r="47"/></clipPath><radialGradient id="mirrorShade" cx=".32" cy=".27" r=".75"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#351489" stop-opacity=".68"/></radialGradient></defs>
  <path d="M60 0V30" stroke="#483393" stroke-width="4"/><rect x="50" y="20" width="20" height="15" rx="4" fill="#45368c"/>
  <circle cx="60" cy="75" r="49" fill="#5954bf" stroke="white" stroke-width="3"/>
  <g clip-path="url(#mirrorClip)"><g class="tiles">${tiles}</g></g><circle cx="60" cy="75" r="48" fill="url(#mirrorShade)"/>
  <g transform="translate(30 45)">${shine}</g><g transform="translate(98 95) scale(.8)">${shine}</g>`;
  for(const [i,lane] of Array.from(lanes).entries()){
   const lights=document.createElement('span');
   lights.setAttribute('aria-hidden','true');
   lights.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(#30165fa6,#6733b544 76%,transparent)';
   lane.prepend(lights);run.dispose.push(()=>lights.remove());
   for(const j of [0,1]){
    const beam=document.createElement('span');
    beam.style.cssText='position:absolute;left:'+(j?87:13)+'%;top:0;width:90%;height:130%;transform-origin:50% 0;clip-path:polygon(48% 0,52% 0,100% 100%,0 100%);background:linear-gradient('+(j?'#fff9aaed':'#abfffbee')+',transparent 91%)';
    lights.append(beam);beams.push({lights,beam,j,i})
   }
  }
 }else{
  svg.innerHTML=`<defs><linearGradient id="duelGold"><stop stop-color="#f89c23"/><stop offset=".34" stop-color="#fffbb3"/><stop offset=".7" stop-color="#ffce39"/><stop offset="1" stop-color="#ea7b0b"/></linearGradient></defs>
  <path d="M32 43H9Q9 82 44 79M88 43H111Q111 82 76 79" fill="none" stroke="#ffbf29" stroke-width="10"/>
  <path fill="url(#duelGold)" stroke="#d97518" stroke-width="3" d="M27 33H93Q94 78 66 86V99L82 106H38L54 99V86Q26 77 27 33Z"/>
  <rect x="23" y="27" width="74" height="10" rx="5" fill="#fff19b"/><rect x="30" y="104" width="60" height="18" rx="5" fill="#4a3180"/><rect x="43" y="108" width="34" height="8" rx="2" fill="#ffce5b"/>
  <path d="M60 42 65 54 78 55 68 64 71 76 60 69 49 76 52 64 42 55 55 54Z" fill="#cd681b"/>
  <g transform="translate(27 30)">${shine}</g>`;
 }
 field.append(svg);run.dispose.push(()=>svg.remove());
 const tiles=svg.querySelector('.tiles');
 return t=>{
  const gone=disco?soft(t,1260,1610):soft(t,665,975);
  svg.style.opacity=1-gone;
  svg.style.transform='translate(-50%,'+((disco?0:12)-gone*15)+'%) scale('+(1-gone)+') rotate('+(disco?3:8)*Math.sin(t*.009)+'deg)';
  if(tiles)tiles.setAttribute('transform','translate('+(t*.032)+' 0)');
  for(const {beam,lights,i,j} of beams){
   lights.style.opacity=1-gone;
   beam.style.transform='translateX(-50%) rotate('+((j?19:-19)+15*Math.sin(t*.006+i+j*2))+'deg)'
  }
 }
}
function makeupScene(kit){
 const [x,y,a,b,r]=friends[1].eyeData[0];
 const art=kit.vector(1,`<defs><linearGradient id="plumShadow" x2="0" y2="1"><stop stop-color="#ff89df"/><stop offset="1" stop-color="#9027ba"/></linearGradient></defs>
 <g transform="translate(${x} ${y}) rotate(${r}) scale(${a/57} ${b/56})">
  <g class="glam">
   <path fill="url(#plumShadow)" stroke="#faacfb" stroke-width="5" d="M-89-17Q-65-110 8-94Q64-86 66-9Q-4-55-89-17"/>
   <path class="shadowLid" fill="url(#plumShadow)" d="M-66-25Q-50-75 0-63Q60-61 61-16Q5 36-66-7Z"/>
   <g class="lashLine" fill="none" stroke="#291334" stroke-width="14" stroke-linecap="round">
    <path d="M-105-51Q-83-24-54-38Q14-84 56-23M-55-39Q-83-41-91-77M-32-53Q-52-68-51-93M-4-58Q-16-75-10-99M25-50Q28-69 39-79"/>
   </g>
   <path fill="#fff5a8" d="M-89-4-82 14-64 20-82 27-89 46-95 27-114 20-95 14Z"/>
   <circle cx="-56" cy="50" r="8" fill="#fff5d5"/>
  </g>
 </g>`,false,700);
 const brush=kit.vector(0,`<g class="brush"><rect x="-45" y="-13" width="225" height="26" rx="13" fill="#6935a9" stroke="#3b225e" stroke-width="6"/>
 <path d="M140-17 211-26V26L140 17Z" fill="#ffc957" stroke="#ae6032" stroke-width="5"/><path d="M154-12H209" stroke="#fff4b7" stroke-width="7"/>
 <path d="M208-24Q278-87 296-23Q319 12 280 42Q243 60 208 24Z" fill="#ff84be" stroke="#ab326f" stroke-width="7"/>
 <path d="M260-45Q302-52 301 0Q294 47 258 45Q284 0 260-45" fill="#b832b9"/>
 <ellipse rx="39" ry="33" fill="#ff83b6" stroke="#db538b" stroke-width="6"/></g>`,false,700);
 const wand=brush.querySelector('.brush'),glam=art.querySelector('.glam'),lid=art.querySelector('.shadowLid'),line=art.querySelector('.lashLine');
 return t=>{
  const closed=1-soft(t,1010,1180)+beat(t,2510,2610,2680,2810);
  lid.style.opacity=closed;line.setAttribute('transform','translate(0 '+(48*closed)+')');
  glam.style.opacity=1-soft(t,3510,3820);
  const retreat=soft(t,965,1280);
  brush.style.display=retreat===1?'none':'';
  if(retreat===1)return;
  const from=brush.getScreenCTM(),to=art.getScreenCTM();
  if(!from||!to)return;
  const tip=new DOMPoint(x+31*Math.sin(t*.014),y-23+10*Math.cos(t*.014)).matrixTransform(to).matrixTransform(from.inverse());
  const hx=598,hy=353+13*Math.sin(t*.015),dx=tip.x-hx,dy=tip.y-hy;
  const len=Math.hypot(dx,dy)/294;
  place(wand,hx,hy,Math.atan2(dy,dx)*180/Math.PI-57*retreat,len*(1-retreat),1-retreat)
 }
}
function sceneBases(run){
 const bases=[];
 // Separate the backgrounds from the stacking contexts of the animated actors.
 for(const lane of lanes){
  const base=document.createElement('span'),style=getComputedStyle(lane);
  base.className='swapBase';base.setAttribute('aria-hidden','true');
  Object.assign(base.style,{left:lane.offsetLeft+'px',top:lane.offsetTop+'px',width:lane.offsetWidth+'px',height:lane.offsetHeight+'px',background:style.backgroundImage,boxShadow:style.boxShadow,borderRadius:style.borderRadius});
  field.prepend(base);bases.push(base);run.dispose.push(()=>base.remove())
 }
 return bases
}
function missedScene(run){
 sceneBases(run);
 const fog=document.createElementNS('http://www.w3.org/2000/svg','svg');
 fog.classList.add('returnMist');fog.setAttribute('aria-hidden','true');
 fog.setAttribute('viewBox','0 0 200 160');
 const size=Math.min(friends[0].toy.clientWidth*1.25,field.clientWidth*.35);
 fog.style.cssText='position:absolute;pointer-events:none;left:50%;top:5%;z-index:3;transform:translateX(-50%);width:'+size+'px;height:'+size*.8+'px';
 fog.innerHTML='<defs><radialGradient id="breathMist"><stop stop-color="white" stop-opacity=".96"/><stop offset=".65" stop-color="#fff" stop-opacity=".69"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><linearGradient id="twoColors"><stop stop-color="#fa347a"/><stop offset="1" stop-color="#216de7"/></linearGradient></defs><ellipse cx="100" cy="80" rx="100" ry="80" stroke="none" fill="url(#breathMist)"/><path d="M100 121C70 101 29 62 61 39Q84 25 100 56Q116 25 139 39C171 62 130 101 100 121Z" stroke="url(#twoColors)" fill="none" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/>';
 field.append(fog);
 const bus=levelFor('paneTap')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('paneTap'));
 run.dispose.push(()=>{fog.remove();bus?.disconnect()});
 let played=false;
 return t=>{
  fog.style.opacity=beat(t,2440,3410,5240,5920);
  fog.lastElementChild.style.strokeDashoffset=1-soft(t,3330,4230);
  if(bus&&!played&&audio.state==='running'){played=true;effect('paneTap',bus,audio.currentTime)}
 }
}
function reunionScene(run){
 sceneBases(run);
 const props=friends.map(({toy},i)=>{
  const bench=document.createElementNS('http://www.w3.org/2000/svg','svg');
  bench.setAttribute('viewBox','0 0 700 700');bench.classList.add('skit','waitBench');
  bench.setAttribute('aria-hidden','true');
  bench.innerHTML=`<g stroke="#884428" stroke-width="14" fill="#b46b47"><path d="M95 600H151L132 736H80ZM549 600H605L620 736H568Z"/><rect x="4" y="557" width="692" height="80" rx="26" fill="#ffb951"/><path d="M25 581H674" stroke="#ffdd90" stroke-linecap="round"/></g>`;
  toy.prepend(bench);run.dispose.push(()=>bench.remove());return bench
 });
 const clock=document.createElementNS('http://www.w3.org/2000/svg','svg');
 clock.setAttribute('viewBox','0 0 100 100');clock.setAttribute('aria-hidden','true');
 const size=friends[0].toy.clientWidth*.44;
 clock.style.cssText='position:absolute;pointer-events:none;z-index:3;top:12%;left:50%;width:'+size+'px;height:'+size+'px';
 clock.innerHTML='<circle cx="50" cy="50" r="45" fill="white" stroke="#594d9e" stroke-width="8"/><path d="M50 17v4M17 50h4M50 83v-4M83 50h-4" stroke="#9e8bbe" stroke-width="6"/><path d="M50 50L34 38" stroke="#413576" stroke-width="9" stroke-linecap="round"/><path d="M50 55V21" stroke="#f24670" stroke-width="6" stroke-linecap="round"/>';
 field.append(clock);
 const bus=levelFor('bounceHome')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('bounceHome'));
 run.dispose.push(()=>{clock.remove();bus?.disconnect()});
 let played=false;
 return t=>{
  clock.lastElementChild.setAttribute('transform','rotate('+(30+45*Math.floor((t+270)/390))+' 50 50)');
  clock.style.transform='translateX(-50%) scale('+(1-soft(t,1420,1750))+')';
  props.forEach((p,i)=>p.style.transform='translateY('+28*soft(t-i*270,2030,2380)+'%) scale('+(1-soft(t-i*270,2030,2400))+')');
  if(bus&&!played&&audio.state==='running'){played=true;effect('bounceHome',bus,audio.currentTime)}
 }
}
function comfortScene(run){
 sceneBases(run);
 run.dispose.push(()=>field.classList.remove('consoled'));
 if(!levelFor('soothe')||!arm())return ()=>{};
 const bus=audio.createGain();bus.connect(channel('soothe'));
 run.dispose.push(()=>bus.disconnect());
 let played=false;
 return t=>{
  if(!played&&audio.state==='running'&&t<300){
   played=true;effect('soothe',bus,audio.currentTime-t/1000)
  }
 }
}
function giftScene(run){
 sceneBases(run);
 if(!levelFor('petal')||!arm())return ()=>{};
 const bus=audio.createGain();bus.connect(channel('petal'));
 run.dispose.push(()=>bus.disconnect());
 let played=false;
 return t=>{
  if(!played&&audio.state==='running'&&t<1200){
   played=true;effect('petal',bus,audio.currentTime-t/1000)
  }
 }
}
function hugScene(run){
 sceneBases(run);
 const heart=document.createElementNS('http://www.w3.org/2000/svg','svg');
 heart.setAttribute('viewBox','0 0 100 90');heart.setAttribute('aria-hidden','true');
 heart.classList.add('hugHeart');
 heart.innerHTML='<path fill="#ff3872" stroke="white" stroke-width="7" d="M50 85C-39 33 23 -19 50 18C77 -19 139 33 50 85Z"/><path d="M18 29Q20 19 30 18" fill="none" stroke="#ffb5ce" stroke-width="8" stroke-linecap="round"/>';
 const size=friends[0].toy.clientWidth;
 heart.style.cssText='position:absolute;pointer-events:none;left:50%;z-index:3;top:'+Math.max(size*.16,friends[0].toy.getBoundingClientRect().top-field.getBoundingClientRect().top+.04*size)+'px;width:'+size*.36+'px;height:'+size*.33+'px';
 field.append(heart);
 const bus=levelFor('beatHeart')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('beatHeart'));
 run.dispose.push(()=>{heart.remove();bus?.disconnect()});
 let played=false;
 return t=>{
  if(bus&&!played&&audio.state==='running'){
   played=true;effect('beatHeart',bus,audio.currentTime)
  }
  const beatTime=t<810?t-120:t<3500?t-870:t-3980;
  const pulse=beat(beatTime,0,65,75,165)+.7*beat(beatTime,190,255,270,375);
  const k=(1-soft(t,1400,1750)+beat(t,3780,3970,4330,4740))*(1+.27*pulse);
  heart.style.transform='translate(-50%,-50%) scale('+k+')'
 }
}
function secretScene(run){
 sceneBases(run);
 if(!levelFor('giggles')||!arm())return ()=>{};
 const bus=audio.createGain();bus.connect(channel('giggles'));
 run.dispose.push(()=>bus.disconnect());
 let played=false;
 return t=>{
  if(!played&&audio.state==='running'&&t<600){
   played=true;effect('giggles',bus,Math.max(audio.currentTime,audio.currentTime+.06-t/1000))
  }
 }
}
function standinScene(run){
 const props=friends.map(({toy,body},i)=>{
  const prop=document.createElementNS('http://www.w3.org/2000/svg','svg');
  prop.setAttribute('viewBox','0 0 100 100');prop.setAttribute('aria-hidden','true');
  prop.classList.add('standin');
  prop.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible;stroke:none;pointer-events:none;filter:drop-shadow(0 3px 2px #52233445)';
  const color=i?'#168edc':'#f54f90';
  prop.innerHTML=`<g><ellipse rx="17" ry="19" fill="${color}"/><ellipse rx="12" ry="15" fill="white" stroke="#43254f" stroke-width="1.5"/><g><ellipse rx="8" ry="11" fill="#362248"/><circle cx="-3" cy="-5" r="3" fill="white"/><circle cx="4" cy="3" r="1.5" fill="#a5cbff"/></g></g>
  <g stroke="#975326" stroke-width="2" stroke-linejoin="round">
  <path fill="#cb8846" d="M44 69h12v27H44zM23 97l8-8h39l9 8z"/>
  <path fill="#bc7338" d="M4 13L93 8l4 69-5 5-85 3Z"/>
  <path fill="#f6c683" d="M4 10L92 6l3 69-87 6Z"/>
  <path d="M8 16l82-4M10 73l81-4M15 12l4 62M84 9l2 61" stroke="#d99b58" stroke-width="1"/>
  <path fill="#ffe5ab" d="M35 6l27-2 1 13-27 2zM58 71l23-2 1 10-23 2z" stroke="none"/>
  <g transform="${i?'translate(100 0) scale(-1 1)':''}">
  <path fill="${color}" stroke="#663648" stroke-width="2.6" d="M25 42Q28 26 45 26Q36 17 51 20Q64 25 69 17Q76 26 66 30Q77 36 76 48Q87 58 76 59L69 57Q74 73 60 66Q50 70 40 65Q26 75 29 57Q13 63 25 42Z"/>
  <path stroke="#39213e" stroke-width="4" stroke-linecap="round" fill="none" d="M38 40l1 5M59 39v5M41 54q9 10 18-2"/>
  <path stroke="#fff4c0" stroke-width="2" d="M31 49l5-1m27-1 5-1"/></g></g>`;
  toy.append(prop);
  const old=body.style.opacity;body.style.opacity='0';
  run.dispose.push(()=>{prop.remove();body.style.opacity=old});
  return prop
 });
 const bus=levelFor('flap')&&arm()?audio.createGain():null;
 if(bus){bus.connect(channel('flap'));run.dispose.push(()=>bus.disconnect())}
 let scheduled=false;
 return t=>props.forEach((prop,i)=>{
  if(bus&&!scheduled&&audio.state==='running'&&t<2320){
   effect('flap',bus,audio.currentTime+2.32-t/1000);
   scheduled=true
  }
  const dir=i?-1:1,u=t-i*190,peek=beat(t,660+i*650,940+i*650,2040,2250);
  const eye=prop.firstElementChild,board=prop.lastElementChild;
  eye.setAttribute('transform','translate('+(50+dir*51*peek)+' 37)');
  eye.lastElementChild.setAttribute('transform','translate('+dir*(3-6*soft(t,1630,1850))+' 0)');
  const fly=clamp((u-2320)/740,0,1);
  friends[i].body.style.opacity=soft(u,2320,2420);
  board.style.opacity=1-soft(fly,.66,1);
  board.setAttribute('transform','translate('+(-dir*145*fly)+' '+(115*fly*fly-48*fly)+') rotate('+dir*(3+beat(u,2110,2250,2310,2420)*7-245*fly)+' 50 50)');
  eye.style.opacity=peek
 })
}
function escapeScene(run){
 sceneBases(run);
 const hatch=document.createElementNS('http://www.w3.org/2000/svg','svg');
 hatch.setAttribute('viewBox','0 0 200 44');hatch.setAttribute('aria-hidden','true');
 hatch.classList.add('escapeHatch');
 hatch.style.cssText='position:absolute;pointer-events:none;top:0;left:50%;width:'+friends[0].toy.clientWidth*1.14+'px;transform-origin:50% 0';
 hatch.innerHTML='<path d="M4 0H196L175 29H25Z" fill="#40305d" stroke="#99612c" stroke-width="5"/><path d="M6 4H194M25 29H175" stroke="#ffce76" stroke-width="7"/>';
 field.insertBefore(hatch,lanes[0]);
 const bucket=hatch.cloneNode(false),size=friends[1].toy.clientHeight;
 bucket.classList.replace('escapeHatch','escapeBucket');
 bucket.setAttribute('viewBox','0 0 100 74');
 bucket.style.width=size*.86+'px';
 bucket.style.height=size*.46+'px';
 bucket.setAttribute('preserveAspectRatio','none');
 bucket.style.stroke='none';
 bucket.style.transformOrigin='50% 88%';
 bucket.innerHTML=`<defs><linearGradient id="pailGold"><stop stop-color="#df721b"/><stop offset=".23" stop-color="#ffd54b"/><stop offset=".46" stop-color="#fff28a"/><stop offset=".8" stop-color="#ffb62b"/><stop offset="1" stop-color="#ed7819"/></linearGradient></defs>
 <ellipse cx="50" cy="67" rx="48" ry="7" fill="#49205b" opacity=".22"/>
 <g stroke="#ad501c" stroke-width="2.4" fill="url(#pailGold)">
 <path d="M17 8H83L94 62Q50 73 6 62Z"/>
 <ellipse cx="50" cy="8" rx="33" ry="6" fill="#ffed87"/>
 <path d="M5 57Q50 65 95 57Q101 60 96 65Q50 74 4 65Q-1 60 5 57Z"/>
 <path d="M12 43Q47 -19 88 43" fill="none" stroke="#534462" stroke-width="4"/>
 <rect x="34" y="8" width="30" height="10" rx="5" fill="#ff6650"/>
 <circle cx="12" cy="43" r="4"/><circle cx="88" cy="43" r="4"/></g>
 <path fill="#f66b36" d="M50 24l4 9 10 1-8 7 2 10-8-5-9 5 2-10-8-7 11-1Z"/>`;
 field.insertBefore(bucket,lanes[0]);
 run.dispose.push(()=>bucket.remove());
 const bus=levelFor('tumble')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('tumble'));
 run.dispose.push(()=>{hatch.remove();bus?.disconnect()});
 let sounded=false;
 return t=>{
  const tip=soft(t,1280,1930),away=soft(t,3020,3650);
  const height=1.083+.093*(1-soft(t,0,810));
  bucket.style.transform='translate(-50%,'+size*height+'px) translateX('+(-112*tip)+'%) rotate('+(-89*tip+3*Math.sin(t*.023)*(1-tip)+12*Math.sin(Math.PI*soft(t,1930,2230)))+'deg) scale('+(1-away)+')';
  hatch.style.transform='translateX(-50%) scaleY('+(1-soft(t,1490,1810))+')';
  if(!sounded&&bus&&audio.state==='running'){
   sounded=true;
   if(t<1400)effect('tumble',bus,audio.currentTime+1.45-t/1000)
  }
 }
}
function portraitScene(run,lead){
 const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
 art.setAttribute('viewBox','-110 -110 220 220');art.setAttribute('aria-hidden','true');
 art.classList.add('easel');
 art.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:5;filter:drop-shadow(0 3px 3px #44204a40)';
 const print=(x,color)=>`<g transform="translate(${x} 49) rotate(${x>0?16:-16})" fill="${color}" stroke="none"><ellipse rx="10" ry="7"/><circle cx="-10" cy="-9" r="4"/><circle cy="-13" r="4"/><circle cx="10" cy="-9" r="4"/></g>`;
 art.innerHTML=`<g stroke-linejoin="round" stroke-linecap="round" stroke="#713e36" stroke-width="5">
 <path d="M-89 105L-27-82H-9L-70 105ZM89 105L27-82H9L70 105ZM-10-109H10V99H-10Z" fill="#d87937"/>
 <g class="canvasTurn">
 <rect x="-103" y="-89" width="206" height="157" rx="6" fill="#ffe5a7" stroke="#8c492d"/>
 <rect x="-95" y="-81" width="190" height="141" fill="#fff9e8" stroke="#eda44f" stroke-width="3"/>
 <g class="cartoon" stroke="#442343">
 <path d="M-54 57Q-47 25 0 25T54 57" fill="#6c55c6"/>
 <g transform="rotate(-8)"><ellipse cx="-49" cy="-6" rx="13" ry="16" fill="#ffb07a"/><ellipse cx="49" cy="-6" rx="13" ry="16" fill="#ffb07a"/>
 <path d="M-48-36Q0-84 48-36C56 10 29 44 0 44S-53 13-48-36Z" fill="#ffc58a"/>
 <path d="M-46-27L-65-57-33-50-42-73-7-55 12-73 16-52 54-66 44-47 65-42 44-26 19-44 3-32-3-47Z" fill="#783c35"/>
 <g fill="white"><circle cx="-23" cy="-17" r="23"/><circle cx="21" cy="-15" r="18"/></g>
 <g fill="#38203d" stroke="none"><circle cx="-15" cy="-14" r="9"/><circle cx="15" cy="-19" r="6"/></g>
 <path d="M-23 13Q0 21 24 9Q16 38-9 31Z" fill="#512041"/>
 <path d="M-8 22L5 21Q14 46-5 41Q-13 37-8 22" fill="#ff6386" stroke-width="3"/>
 <ellipse cy="1" rx="16" ry="12" fill="#ff7461"/></g></g>
 <g class="dedication" stroke="none">
 <path class="love" d="M0 43C-128-33-39-95 0-48C39-95 128-33 0 43Z" fill="#ff3972" stroke="#bd245e"/>
 <path d="M-49-25Q-48-43-32-44" fill="none" stroke="#ffb9cf" stroke-width="9"/>
 ${print(-67,'#ff73ac')}${print(67,'#38aafc')}</g></g>
 <rect x="-108" y="65" width="216" height="15" rx="5" fill="#efa64d"/>
 <rect x="-29" y="-98" width="58" height="16" rx="4" fill="#f3ab53"/><circle cy="-90" r="3" fill="#693728" stroke="none"/></g>`;
 card.append(art);
 const board=art.querySelector('.canvasTurn'),portrait=art.querySelector('.cartoon'),heart=art.querySelector('.dedication');
 const bus=levelFor('canvas')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('canvas'));
 run.dispose.push(()=>{art.remove();bus?.disconnect()});
 let sounded=false;
 return t=>{
  const u=soft(t,1630,2220),angle=(lead?-1:1)*Math.PI*u,scale=Math.cos(angle);
  board.setAttribute('transform','matrix('+Math.max(.018,Math.abs(scale))+' '+(.14*Math.sin(angle))+' 0 1 0 0)');
  portrait.style.display=scale<0?'none':'';
  heart.style.display=scale<0?'':'none';
  place(heart,0,0,0,1+.065*beat(t,2220,2340,2370,2520)+.05*beat(t,2580,2700,2730,2900));
  art.style.opacity=1-soft(t,4400,4750);
  if(!sounded&&bus&&audio.state==='running'){
   sounded=true;
   if(t<1600)effect('canvas',bus,audio.currentTime+1.68-t/1000)
  }
 }
}
function rowScene(run){
 sceneBases(run);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const size=friends[0].toy.clientWidth,top=friends[0].toy.getBoundingClientRect().top-field.getBoundingClientRect().top;
 svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','-350 -350 700 700');
 svg.style.cssText='position:absolute;pointer-events:none;overflow:visible;z-index:3;left:50%;transform:translateX(-50%);top:'+top+'px;width:'+size+'px;height:'+size+'px';
 svg.innerHTML=`<path class="bolt" d="M8-360L-66-224H-8L-26-135 76-269H14L64-360Z" fill="#ffdf32" stroke="#82325c" stroke-width="12" stroke-linejoin="round"/>
 <g class="embrace" stroke-linecap="round" fill="none">
 ${['#ff84b4','#54bfff'].map((color,j)=>`<g transform="scale(${j?-1:1} 1)"><path d="M-248 85Q-115 182 127 95" stroke="${j?'#285cb4':'#c73279'}" stroke-width="86"/><path d="M-248 85Q-115 182 127 95" stroke="${color}" stroke-width="70"/><path d="M65 105L112 87" stroke="#ffffff99" stroke-width="13"/></g>`).join('')}</g>
 <path class="peace" fill="#ff416f" stroke="white" stroke-width="11" d="M0 65C-149-25-47-107 0-43C47-107 149-25 0 65Z"/>`;
 field.append(svg);
 const bus=levelFor('grin')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('grin'));
 run.dispose.push(()=>{svg.remove();bus?.disconnect()});
 let sounded=false;
 return t=>{
  place(svg.children[0],0,0,Math.sin(t*.023)*7,1-soft(t,1290,1440));
  // Retract each arm towards its own shoulder, not the centre of the field.
  const reach=beat(t,1850,2080,4150,4350);
  for(const [j,arm] of [...svg.children[1].children].entries()){
   const sign=j?1:-1;
   place(arm,-sign*248*(1-reach),46+100*(1-reach),0,sign*reach,reach)
  }
  place(svg.children[2],0,-288,0,beat(t,1980,2230,4010,4250)*(1+.12*Math.sin(t*.012)));
  if(!sounded&&bus&&audio.state==='running'){
   sounded=true;
   if(t<2420)effect('grin',bus,audio.currentTime+Math.max(0,2.29-t/1000))
  }
 }
}
function spyScene(run,lead){
 // Use the paper renderer without borrowing the player's drag or exposing the answer.
 const w=card.clientWidth,h=card.clientHeight,unit=Math.min(w,h),side=!!lead;
 const ratio=Math.min(3,window.devicePixelRatio||1),ctx=curl.getContext('2d');
 const night=document.body.matches('[data-light=night],[data-theme=minuit]'),finish=stocks[options.material];
 const stockColors=((night&&finish.night)||finish.day)?.split(' ').map(hex=>'#'+hex);
 const paper={ctx,w,h,unit,ratio,side,night,stockColors,label:'???',skew:0};
 curl.width=Math.ceil(w*ratio);curl.height=Math.ceil(h*ratio);
 const hands=document.createElementNS('http://www.w3.org/2000/svg','svg');
 hands.classList.add('spyHands');hands.setAttribute('aria-hidden','true');
 hands.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:5';
 hands.innerHTML=['#ff80af','#57bdff'].map((color,i)=>`<g stroke="${i?'#2869bc':'#c6397e'}" stroke-width="2.3" fill="${color}">
  <ellipse rx="14" ry="12"/><ellipse cx="${i?-8:8}" cy="-6" rx="6" ry="7"/><path d="M-8-4Q-4-9 0-7" stroke="white" fill="none" stroke-linecap="round"/></g>`).join('');
 card.append(hands);card.classList.add('lifting');curl.hidden=false;
 const bus=levelFor('whistle')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('whistle'));
 function releaseCorner(){
  if(!hands.isConnected)return;
  hands.remove();curl.hidden=true;sheet.style.removeProperty('clip-path');card.classList.remove('lifting')
 }
 let played=false;
 run.dispose.push(()=>{releaseCorner();bus?.disconnect()});
 return t=>{
  if(!played&&bus&&audio.state==='running'){
   played=true;
   if(t<1450)effect('whistle',bus,audio.currentTime+(1550-t)/1000)
  }
  if(!hands.isConnected)return;
  if(t>=1800){releaseCorner();return}
  paper.open=(.29+.59*soft(t,0,930)+.028*Math.sin(t*.015))*(1-soft(t,1500,1750));
  paintCurl(paper);
  const x=side?w-unit*paper.open*.79:unit*paper.open*.79,y=h-unit*paper.open*.88;
  for(const [j,paw] of [...hands.children].entries()){
   const sign=j?1:-1,back=soft(t,1490,1770);
   place(paw,x+sign*(unit*.15+40*back),y-45*back,sign*31,unit/185*(1-back))
  }
 }
}
function doodleScene(run,lead){
 const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
 art.setAttribute('viewBox','0 0 220 180');art.setAttribute('aria-hidden','true');
 art.classList.add('doodleArt');
 art.style.cssText='position:absolute;inset:5% 0;width:100%;height:90%;z-index:6;pointer-events:none;overflow:visible';
 const sun=ui.trial||!ui.image;
 const whisker='<path d="M0 0C11-20 27-9 37-1Q46 6 55-5C53 13 27 21 0 7Z" fill="#362040" stroke="white" stroke-width="1.6"/>';
 art.innerHTML=`${sun?`<g transform="translate(110 88)">
  ${Array.from({length:12},(_,i)=>'<path d="M-9-56L0-77 9-56" fill="#ff9d23" transform="rotate('+30*i+')"/>').join('')}
  <circle r="57" fill="#ffcf43" stroke="#ff9c24" stroke-width="4"/>
  <g fill="#ee7954"><ellipse cx="-33" cy="11" rx="12" ry="7"/><ellipse cx="33" cy="11" rx="12" ry="7"/></g>
  <g fill="#392448"><ellipse cx="-22" cy="-10" rx="6" ry="9"/><ellipse cx="22" cy="-10" rx="6" ry="9"/></g>
  <path d="M-16 24Q0 41 16 24" fill="none" stroke="#652f39" stroke-width="5" stroke-linecap="round"/></g>`:''}
  <g class="specs" stroke="#302042" stroke-width="7" stroke-linecap="round" fill="none">
   <path d="M63 74L49 68M106 76Q110 72 114 76M157 74L171 68"/>
   <circle cx="85" cy="77" r="21"/><circle cx="135" cy="77" r="21"/></g>
  ${[0,1].map(i=>`<g class="whisker">${whisker}</g>`).join('')}
  ${['#ff77ad','#56c2ff'].map(color=>`<g class="rubber" stroke="#483059" stroke-width="3">
   <rect x="-24" y="-17" width="48" height="34" rx="6" fill="#fff2cb"/><path d="M-7-17H16Q24-17 24-9V9Q24 17 16 17H-7Z" fill="#ab80ff"/>
   <ellipse cx="16" cy="3" rx="17" ry="16" fill="${color}"/><path d="M11-5L18-8" stroke="#fff" stroke-linecap="round"/></g>`).join('')}`;
 $('#sheet').append(art);
 const specs=art.querySelector('.specs'),ends=art.querySelectorAll('.whisker'),hands=art.querySelectorAll('.rubber');
 const bus=levelFor('rub')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('rub'));
 run.dispose.push(()=>{art.remove();bus?.disconnect()});
 let played=false;
 return t=>{
  const again=beat(t,2650,2790,3220,3430),spring=beat(t,3220,3350,3380,3610);
  specs.style.opacity=1-soft(t,1150,1610);
  for(const [i,hand] of hands.entries()){
   const dir=i?1:-1,stubborn=i===lead;
   const rub=beat(t,825,1020,2070,2300)+(stubborn?again:0);
   const shake=Math.sin(t*.035),lower=soft(t,1390,1700);
   place(hand,110+dir*(34+15*shake+62*(1-rub)),75+31*lower+6*Math.cos(t*.035),dir*(23+10*shake),dir*rub,rub);
   const size=stubborn?1-.87*again+.35*spring:1-soft(t,1740,2100);
   place(ends[i],110,104,dir*(-23*spring+8*again),dir*size,size)
  }
  art.style.opacity=1-soft(t,4300,4620);
  if(!played&&bus&&audio.state==='running'){
   played=true;
   if(t<800)effect('rub',bus,audio.currentTime+Math.max(0,.01-t/1000))
  }
 }
}
function sabotageScene(run){
 const bases=sceneBases(run),width=lanes[0].offsetWidth,mid=field.clientWidth/2,h=lanes[0].clientHeight;
 const size=friends[0].toy.clientWidth,reach=mid-width/2-size*.44;
 const travel=Math.min(width*.38,mid-size*.89-3);
 const rail=document.createElementNS('http://www.w3.org/2000/svg','svg');
 rail.setAttribute('viewBox','0 0 60 300');rail.setAttribute('aria-hidden','true');
 rail.style.cssText='position:absolute;pointer-events:none;z-index:3;left:50%;top:0;width:'+h*.2+'px;height:'+h+'px;overflow:visible';
 rail.innerHTML=`<rect x="23" y="12" width="14" height="275" rx="7" fill="#614080" stroke="white" stroke-width="3"/>
 <path d="M30 22V280" stroke="#ffe76c" stroke-width="8" stroke-dasharray="14 12"/>
 <g class="grips" stroke-width="3"><ellipse cx="19" cy="145" rx="12" ry="15" fill="#ff8eba" stroke="#c63a79"/><ellipse cx="41" cy="145" rx="12" ry="15" fill="#54bdff" stroke="#2065b1"/></g>
 <path class="arrow" d="M54 82H20L32 69M20 82L32 95" stroke="white" stroke-width="8" stroke-linecap="round" fill="none" style="filter:drop-shadow(0 2px 2px #533589)"/>`;
 field.append(rail);
 const grips=rail.querySelector('.grips'),arrow=rail.querySelector('.arrow');
 const bus=levelFor('slide')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('slide'));
 run.dispose.push(()=>{rail.remove();field.style.removeProperty("--labelShift");bus?.disconnect();for(const f of friends)f.toy.style.removeProperty('translate')});
 let played=false;
 return t=>{
  const delta=travel*(.27*soft(t,120,680)+.73*soft(t,850,1870)-1.15*soft(t,3050,3440)+.19*soft(t,3440,3710)-.04*soft(t,3710,3970));
  const release=soft(t,3460,4250);
  field.style.setProperty("--labelShift",(-delta/2)+"px");
  grips.firstElementChild.style.opacity=soft(t,520,880);
  bases[0].style.width=width-delta+'px';
  bases[1].style.left=lanes[1].offsetLeft-delta+'px';
  bases[1].style.width=lanes[1].offsetWidth+delta+'px';
  for(const [j,f] of friends.entries()){
   const shift=((j?-1:1)*reach*(1-release)-delta)*(j?1:soft(t,120,880));
   f.toy.style.translate=shift+'px '+(-size*.12*Math.sin(release*Math.PI))+'px'
  }
  rail.style.transform='translateX(calc(-50% - '+delta+'px))';
  rail.style.opacity=1-soft(t,3850,4210);
  grips.style.opacity=1-soft(t,3400,3550);
  arrow.setAttribute('transform',t<2750?'':'translate(60 0) scale(-1 1)');
  arrow.style.opacity=1-soft(t,3340,3550);
  if(!played&&bus&&audio.state==='running'){
   played=true;
   if(t<300)effect('slide',bus,audio.currentTime+.02)
  }
 }
}
function swapScene(run){
 sceneBases(run);
 const flash=document.createElementNS('http://www.w3.org/2000/svg','svg');
 flash.setAttribute('viewBox','0 0 100 100');flash.setAttribute('aria-hidden','true');
 flash.style.cssText='position:absolute;left:50%;top:'+lanes[0].clientHeight*.44+'px;width:'+friends[0].toy.clientWidth*.68+'px;z-index:5;pointer-events:none';
 flash.innerHTML='<path fill="#ffcf32" stroke="#fff" stroke-width="5" d="M50 5L60 32 91 15 73 46 98 57 66 64 72 94 48 73 23 92 31 63 3 51 31 41 16 11 43 31Z"/><path fill="#fff" d="M49 29L56 47 74 51 55 58 48 75 43 57 26 52 43 46Z"/>';
 field.append(flash);
 const bus=levelFor('bump')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('bump'));
 run.dispose.push(()=>{flash.remove();bus?.disconnect()});
 let sounded=false;
 return t=>{
  flash.style.transform='translate(-50%,-50%) scale('+beat(t,2330,2400,2450,2670)+')';
  if(!sounded&&bus&&audio.state==='running'){
   sounded=true;
   if(t<2580)effect('bump',bus,audio.currentTime+Math.max(0,2.37-t/1000-(audio.baseLatency||0)))
  }
 }
}
function soapScene(run,lead){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const h=lanes[0].clientHeight,w=field.clientWidth,dir=lead?-1:1;
 svg.setAttribute('aria-hidden','true');
 svg.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden;width:100%;height:'+h+'px';
 const orb=`<circle r="20" fill="url(#soapFilm)" stroke="white" stroke-width="1.6"/>
 <path d="M-14-6Q-11-14-4-14" stroke="white" stroke-width="4" fill="none" stroke-linecap="round"/>
 <circle cx="3" cy="-15" r="2" fill="white" stroke="none"/><path d="M-9 13Q5 21 15 7" fill="none" stroke="#fff4af" stroke-width="2.5"/>`;
 svg.innerHTML=`<defs><radialGradient id="soapFilm"><stop stop-color="#fff" stop-opacity=".09"/><stop offset=".62" stop-color="#97ffff" stop-opacity=".34"/><stop offset=".84" stop-color="#eaa2ff" stop-opacity=".8"/><stop offset="1" stop-color="#34dfed"/></radialGradient></defs>
 ${Array.from({length:10},()=>'<g class="soapOrb">'+orb+'</g>').join('')}
 <g class="soapSplash" stroke="white" stroke-linecap="round" stroke-width="3">${Array.from({length:8},(_,j)=>'<path d="M0-17V-26" transform="rotate('+45*j+')"/>').join('')}</g>`;
 field.append(svg);
 const balls=svg.querySelectorAll('.soapOrb'),ring=friends[lead].body.querySelector('.soapProp');
 const k=Math.min(w/375,h/240,1.55),bus=levelFor('soap')&&arm()?audio.createGain():null;
 if(bus)bus.connect(channel('soap'));
 run.dispose.push(()=>{svg.remove();bus?.disconnect()});
 let sounded=false;
 return t=>{
  const box=svg.getBoundingClientRect();
  const target=friends[1-lead].toy.getBoundingClientRect();
  const tx=target.left-box.left+target.width*(.5-dir*(lead?.135:.045)),ty=target.top-box.top+target.height*.52;
  if(t<1400){
   const matrix=ring.getScreenCTM();
   if(matrix)run.launch={x:matrix.e-box.left,y:matrix.f-box.top}
  }
  const {x,y}=run.launch||{x:w*.5,y:h*.4};
  balls.forEach((el,j)=>{
   const last=j===9,u=clamp((t-j*135)/(last?1170:1870+j*141),0,1);
   if(last){
    const flight=soft(u,0,1);
    place(el,x+(tx-x)*flight,y+(ty-y)*flight-4*flight*(1-flight)*h*.19,0,k*.84*soft(u,0,.2)*(1-soft(t,3450,3500)))
   }else{
    const drift=dir*(.04+.115*((j*3)%5))*w;
    place(el,x+drift*u+22*k*Math.sin(10*u+j)*Math.sin(Math.PI*u),y-(y+38)*u,0,k*(.43+.16*(j%4))*soft(u,0,.13)*(1-soft(u,.83,1)))
   }
  });
  const burst=soft(t,3480,3740);
  place(svg.lastElementChild,tx,ty,0,k*2*burst);
  svg.lastElementChild.style.opacity=1-burst;
  if(!sounded&&t>=3480){
   sounded=true;
   if(bus&&t<3600&&audio.state==='running')effect('soap',bus)
  }
 }
}
function cinemaScene(run,lead,kit){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const w=field.clientWidth,h=lanes[0].clientHeight,k=Math.min(w/370,h/215);
 svg.classList.add('cinemaScene');svg.setAttribute('aria-hidden','true');
 svg.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:3;stroke:none;overflow:hidden;width:100%;height:'+h+'px';
 const corn='<path d="M-5 1C-11-3-7-8-3-7Q1-13 5-6C12-6 10 2 6 3Q6 10-1 7Q-8 9-5 1" fill="#fff5c3" stroke="#d58935" stroke-width="1.4"/><path d="M-4 0Q0 3 4-2Q4 5 0 5Z" fill="#efac36"/><circle cx="-3" cy="-4" r="2" fill="white"/>';
 svg.innerHTML=`<defs><linearGradient id="filmSky" x2="0" y2="1"><stop stop-color="#292985"/><stop offset="1" stop-color="#fd89ad"/></linearGradient><clipPath id="movieFrame"><rect x="-45" y="-25" width="90" height="50" rx="4"/></clipPath></defs>
 <g class="movie"><rect x="-50" y="-30" width="100" height="62" rx="8" fill="#312849" stroke="#fff" stroke-width="2"/>
 <g clip-path="url(#movieFrame)"><rect x="-45" y="-25" width="90" height="50" fill="url(#filmSky)"/>
 <circle cx="27" cy="-11" r="9" fill="#fffac9"/><path d="M-46 17-28-3-8 12 9 2 48 20V28H-46Z" fill="#60539e"/>
 <path d="M-48 24Q-24 6 0 17T48 11V28H-48Z" fill="#292955"/>
 <g class="rocket"><path d="M-9-3-24 0-9 4" fill="#ffc346"/><path d="M-7-3-11-9 0-5 0 5-11 9-7 3" fill="#ff5068"/><path d="M-8-4Q3-8 13 0Q4 8-8 4Z" fill="#fff"/><circle r="3" fill="#28beeb"/></g></g><circle cx="41" cy="28" r="1.5" fill="#75ffbf"/></g>
 <g class="tub"><g>${Array.from({length:11},(_,i)=>'<g transform="translate('+((i%6-2.5)*9+(i>5?5:0))+' '+(i>5?-26:-18)+') scale(.83)">'+corn+'</g>').join('')}</g>
 <path d="M-28-17H28L20 23H-20Z" fill="#fffcdf" stroke="#b53b50" stroke-width="2"/><path d="M-26-16H-16L-12 22H-19ZM-5-16H5L4 22H-4ZM16-16H26L19 22H12Z" fill="#f54257"/>
 <rect x="-30" y="-20" width="60" height="6" rx="3" fill="#fff8d7" stroke="#dc3747"/><circle cy="3" r="11" fill="#ffce47" stroke="#971f51"/><path fill="#fff" d="M0-6 3 0 9 1 4 5 5 11 0 7-5 11-4 5-9 1-3 0Z"/></g>`;
 field.append(svg);run.dispose.push(()=>svg.remove());
 const screen=svg.querySelector('.movie'),rocket=svg.querySelector('.rocket'),tub=svg.querySelector('.tub');
 // Tuck the bucket between the body and the real foreground paw.
 const {body,front}=friends[lead],dir=lead?-1:1;
 const grip=kit.vector(lead,'',false,700);
 body.insertBefore(grip,front);grip.append(tub);
 const rim=new DOMPoint(0,-22);
 // Separate flight times and rebounds keep the evidence in sight after the props vanish.
 const pieces=Array.from({length:16},(_,i)=>{
  const el=document.createElementNS(svg.namespaceURI,'g');el.innerHTML=corn;svg.append(el);
  return {el,delay:910+i*20,flight:930+(i*137)%540,dx:(i%2?-1:1)*(.18+.26*((i*7)%16)/15),rise:.27+.25*((i*5)%16)/15}
 });
 return t=>{
  const hide=soft(t,910,1290),tip=soft(t,920,1370);
  screen.style.display=hide===1?'none':'';tub.style.display=tip===1?'none':'';
  place(screen,w/2,h*(.31+.25*hide),-20*hide,k*(1-hide));
  place(rocket,-52+105*soft(t,0,1080),-6+6*Math.cos(t*.006),-14);
  const lift=beat(t,780,965,1020,1360);
  place(tub,350-dir*(170+24*lift),433-76*lift,dir*(6+56*tip),4.6*(1-tip));
  let launch;
  for(const [i,{el,delay,flight,dx,rise}] of pieces.entries()){
   const u=(t-delay)/flight,b=(t-delay-flight)/570;
   el.style.display=u<0||b>=1?'none':'';
   if(u<0||b>=1)continue;
   const piece=pieces[i];
   if(!piece.origin){
    if(!launch){
     const m=svg.getScreenCTM(),n=tub.getScreenCTM();
     launch=m&&n&&tip<1?rim.matrixTransform(n).matrixTransform(m.inverse()):new DOMPoint(w*(.5-dir*.32),h*.43)
    }
    piece.origin=launch
   }
   const start=piece.origin;
   const y=u<1?start.y/h*(1-u)+.84*u-4*rise*u*(1-u):.84-.5*b*(1-b);
   place(el,start.x+(w*(.5+dx)-start.x)*Math.min(u,1)+w*Math.sign(dx)*.035*Math.max(b,0),h*y,i*77+u*435,k*(.73+i%3*.15)*(1-soft(b,.57,1)))
  }
 }
}

 return {
  before:new Map(Object.entries({
   missed:missedScene,reunion:reunionScene,comfort:comfortScene,gift:giftScene,
   hug:hugScene,secret:secretScene,standin:standinScene,escape:escapeScene,
   row:rowScene,sabotage:sabotageScene,swap:swapScene
  })),
  after:new Map(Object.entries({
   portrait:portraitScene,spy:spyScene,doodle:doodleScene,soap:soapScene,
   makeup:(run,lead,kit)=>makeupScene(kit),cinema:cinemaScene,
   disco:returnDecor,caught:returnDecor
  }))
 }
}
