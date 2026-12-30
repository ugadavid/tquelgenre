'use strict';
let pursuit=null,frameId=0,settleTimer=0;
// The one nearest the lifted corner gets caught first. No word or answer data here.
// Keep the tracking rig until the pose settles. Its usual reset cancels the whole scene.
function lookAway(corner){
 cancelAnimationFrame(frameId);frameId=0;
 clearCuriosity();
 const level=pursuit.level;
 pursuit.peeking=false;
 pursuit.bluff=true;
 for(const {toy,side,poses,body,front,back} of friends){
  const first=side===Number(corner>0),sign=side?1:-1;
  toy.style.setProperty('--late',first?'0ms':'110ms');
  toy.classList.add('innocent');
  const x=sign*(first?31:26),y=first?-17:-23;
  for(const {node,c,s} of poses){
   node.style.transform='translate('+(x*c+y*s)+'px,'+(y*c-x*s)+'px)'
  }
  if(level==='eyes')continue;
  body.style.transform='translate('+(sign*3.5)+'%,-4%) rotate('+(sign*(first?12:9))+'deg)';
  front.style.transform='rotate('+(sign*14)+'deg)';
  back.style.transform='rotate('+(-sign*12)+'deg)';
  if(level==='full')toy.classList.add('whistling')
 }
 settleTimer=setTimeout(()=>resetFriends(),1030)
}
function resetFriends(immediate=false,keepStreak=false){
 friendship.end();
 for(const f of friends)f.toy.classList.remove('overTop');
 stopCatch();clearCuriosity();
 if(!keepStreak&&(immediate||pursuit?.hops!==6))spins=0;
 if(immediate){clearCoffee();endGag()}
 clearTimeout(settleTimer);cancelAnimationFrame(frameId);frameId=0;
 const rest=()=>friends.forEach(({toy})=>toy.classList.remove('tracking','articulated'));
 if(!pursuit){if(immediate)rest();return}
 pursuit=null;
 for(const {toy,body,front,back,poses} of friends){
  toy.classList.remove('watching','eager','waiting','innocent','whistling');
  toy.style.removeProperty('--late');
  for(const node of [body,front,back,...poses.map(p=>p.node)])node.style.removeProperty('transform');
 }
 if(immediate)rest();else settleTimer=setTimeout(rest,290)
}
function watchCard(limit){
 friendship.touch();
 if(options.mascots!=='float'||motion.matches||options.interaction==='none')return;
 resetFriends(true,true);
 const r=deck.getBoundingClientRect();
 const origins=friendship.origins(r);
 const level=options.interaction;
 pursuit={origins,width:r.width,height:r.height,limit,level,hops:0,last:0,x:0,y:0};
 for(const {toy} of friends){
  toy.classList.add('tracking','watching');
  if(level!=='eyes')toy.classList.add('articulated')
 }
 poseFriends()
}
function followCard(x,y){
 const p=pursuit;if(!p)return;
 p.x=x;p.y=y;
 // Count opposite sides only. Vibrations, speed and answers do not enter this test.
 if(p.level==='full'&&p.hops<6&&Math.abs(x)>=p.limit*.86&&Math.sign(x)!==p.last){
  p.last=Math.sign(x);
  if(++p.hops===6)startGag()
 }
 if(!frameId)frameId=requestAnimationFrame(poseFriends)
}
function poseFriends(){
 frameId=0;
 const p=pursuit;if(!p)return;
 for(const {toy,side,poses,body,front,back} of friends){
  const {dx,dy,size}=p.origins[side],sign=side?1:-1;
  const x=dx+p.x,y=dy+p.y,length=Math.hypot(x,y,size*.28);
  const u=x/length,v=y/length;
  for(const {node,c,s} of poses){
   node.style.transform='translate('+(u*c+v*s)*24+'px,'+(v*c-u*s)*20+'px)'
  }
  if(p.level==='eyes')continue;
  if(p.peeking){sneak({toy,side,front,back,body},p);continue}
  if(friendship.perch(p,side,u,v))continue;
  const sideWeight=clamp(sign*p.x/(p.limit*1.35),-1,1);
  const near=clamp(1-length/Math.max(1,Math.hypot(dx,dy)),0,1);
  const interest=Math.max(0,sideWeight)*(.70+.30*near),away=Math.max(0,-sideWeight);
  const scale=1+interest*.104-away*.047;
  body.style.transform='translate('+(u*(2+3*interest))+'%,'+(v*2-interest*4+away*3)+'%) rotate('+(u*5-sign*interest*5+away*sign*6)+'deg) scale('+scale+')';
  const lift=interest*(27+near*13)-away*19;
  front.style.transform='rotate('+(-sign*(lift+4-v*5))+'deg) scale('+(1+interest*.12)+')';
  back.style.transform='rotate('+(sign*(lift*.83-6))+'deg) scale('+(1+interest*.1)+')';
  if(p.level==='full'){
   toy.classList.toggle('eager',sideWeight>.46);
   toy.classList.toggle('waiting',sideWeight<-.46)
  }
 }
}
// A silent, cancellable illustration of the levels. No synthetic pointer events or answers.
function stopDemo(caught=false,completed=false){
 if(!demo)return;
 cancelAnimationFrame(demo.frame);demo=null;
 if(caught)return;
 card.style.transform='';aim(-1);resetFriends(true,completed);updateHint()
}
demoButton.onclick=()=>{
 if(demo){stopDemo();return}
 if(!ui.trial||!usable()||motion.matches)return;
 if(options.mascots!=='float'){setOptions({mascots:'float'});return}
 finishTurn();shutFold();
 if(options.interaction==='none')return;
 card.getAnimations().forEach(a=>a.cancel());
 const w=deck.offsetWidth,limit=dragThreshold(w),range=Math.min(innerWidth*.29,Math.max(w*.49,limit*1.12));
 // Leave their faces in view even on a short screen.
 const rise=Math.min(deck.offsetHeight*.24,field.offsetHeight*.11);
 const full=options.interaction==='full';
 const beats=full?[0,-1,1,-1,1,-1,1,0]:[0,-1,1,0],step=full?580:925;
 const run=demo={frame:0,x:0,y:0};
 let last=laboClock.now(),time=0;
 watchCard(limit);
 updateHint();
 function tick(now){
  if(run!==demo)return;
  // Don't skip a whole turn when the browser drops frames.
  time+=clamp(now-last,0,120)/step;last=now;
  if(!gag&&time>beats.length-1+(full?1.22:.08)){stopDemo(false,true);return}
  const i=Math.min(Math.floor(time),beats.length-2),t=Math.min(time-i,1);
  const x=range*(beats[i]+(beats[i+1]-beats[i])*(1-Math.cos(t*Math.PI))*.5);
  const y=-rise*Math.sin(Math.PI*Math.min(time/(beats.length-1),1))*(.8+.2*Math.cos(time*Math.PI*2));
  run.x=x;run.y=y;
  card.style.transform=pose(x,y,x/w*14);aim(Math.abs(x)>limit*.68?(x>0?1:0):-1);followCard(x,y);
  run.frame=requestAnimationFrame(tick)
 }
 run.frame=requestAnimationFrame(tick)
};
function dragFactor(){return [.55,.76,1,1.25,1.5][options.sensitivity]}
function dragThreshold(width,factor=dragFactor()){
 return clamp(width*.24,39,73)*factor
}
function changeDrag(e){
 const d=ui.drag;if(!d||d.id!==e.pointerId)return;
 const x=e.clientX-d.x,y=e.clientY-d.y,tm=e.timeStamp;
 if(d.peeking){pullFold(d,x,y);return}
 if(d.corner&&!d.moved){
  const inward=-d.corner*x;
  if(inward>2&&y<-6&&-y>=Math.abs(x)*.47&&liftCorner(d,x,y))return;
  if(Math.hypot(x,y)<10)return;
  clearTimeout(d.hold);d.corner=0
 }
 if(d.caught&&!d.moved&&Math.hypot(x-d.dx,y-d.dy)<5)return;
 if(tm>d.t&&x!==d.dx){d.speed=(x-d.dx)/Math.max(tm-d.t,5);d.t=tm}
 d.dx=x;d.dy=y;
 if(!d.caught&&!d.moved&&Math.hypot(x,y)<5)return;
 d.moved=true;
 const sign=x<0?-1:1,dist=Math.abs(x);
 const sx=sign*Math.min(innerWidth*.52,dist),sy=clamp(y,-innerHeight*.72,innerHeight*.2);
 animateGrip(d,sx,sy-5);
 followCard(sx,sy-5);
 // Hysteresis keeps a thumb resting at the boundary from buzzing repeatedly.
 if(dist>=d.limit&&d.armed!==sign){d.armed=sign;pulse('edge')}
 else if(dist<d.limit*.78)d.armed=0;
 aim(dist>d.limit*.68?(x>0?1:0):-1)
}
function release(e,abort=false){
 const d=ui.drag;if(!d||e&&e.pointerId!==d.id)return;
 if(e&&!abort)changeDrag(e);ui.drag=null;
 if(card.hasPointerCapture(d.id))card.releasePointerCapture(d.id);
 releasePaper(d,abort);
 card.classList.remove('grabbing');ui.phase='ready';
 if(!abort&&d.peeking&&pursuit?.peeking)lookAway(d.corner);
 else resetFriends(abort);
 if(ui.trial)updateHint();
 if(d.peeking){if(!abort)hiddenShots.peek();card.style.transform='';aim(-1);return}
 if(!abort&&!d.moved){bounceBack();if(!d.caught)flip();return}
 const fast=e&&e.timeStamp-d.t<88&&Math.abs(d.speed)>.5&&Math.abs(d.dx)>18*d.factor&&d.speed*d.dx>0;
 if(abort||(!fast&&Math.abs(d.dx)<d.limit)){bounceBack();return}
 play(d.dx>0?1:0,d)
}
card.addEventListener('pointerdown',e=>{
 if(!usable()||e.target.closest('button')||e.button!==0||!e.isPrimary)return;
 stopParty();
 finishTurn();shutFold();
 // Keep MBolo under the finger when taking over the preview.
 discoveries.begin();
 const caught=!!demo,dx=demo?.x??0,dy=demo?.y??0;
 stopDemo(caught);
 arm();card.getAnimations().forEach(a=>a.cancel());card.setPointerCapture(e.pointerId);
 const w=deck.offsetWidth,factor=dragFactor();
 ui.drag={id:e.pointerId,x:e.clientX-dx,y:e.clientY-dy,t:e.timeStamp,w,factor,limit:dragThreshold(w,factor),armed:0,moved:false,dx,dy,caught,speed:0,rot:0,p:base};
 pulse('pick');
 ui.phase='drag';card.classList.add('grabbing');
 if(!caught)watchCard(ui.drag.limit);
 holdPaper(ui.drag,e);
 if(ui.trial)updateHint()
});
card.addEventListener('pointermove',changeDrag);
card.addEventListener('pointerup',e=>release(e));
card.addEventListener('pointercancel',e=>release(e,true));
card.addEventListener('lostpointercapture',e=>release(e,true));
card.addEventListener('contextmenu',e=>e.preventDefault());
function interruptGesture(){friendship.stop();finishTurn();shutFold();stopParty();stopDemo();release(null,true);resetFriends(true)}
window.addEventListener('blur',interruptGesture);
document.addEventListener('visibilitychange',()=>{if(document.hidden){interruptGesture();stopPreview();stopPaper();stopBuzz()}});
lanes.forEach((b,i)=>b.onclick=e=>friendship.choose(e,i));
function burst(lane,ok){
 const box=lane.getBoundingClientRect(),x=box.left+box.width*.5,y=box.top+box.height*(innerWidth<750?.57:.62);
 const el=document.createElement('div');el.className='shout '+(ok?'ok':'ko');
 el.style.left=x+'px';el.style.top=y+'px';el.innerHTML=icon(ok?'tick':'cross')+(ok?'OK !':'KO !');
 effects.appendChild(el);
 const sign=lane===lanes[0]?-1:1;
 if(motion.matches){setTimeout(()=>el.remove(),540);return}
 const pop=(h,s,a)=>'translate(-50%,calc(-50% + '+h+'px)) rotate('+a+'deg) scale('+s+')';
 move(el,[{transform:pop(18,.45,-12*sign),opacity:0},{transform:pop(-5,1.14,9*sign),opacity:1,offset:.21},{transform:pop(-6,1,6*sign),opacity:1,offset:.38},{transform:pop(-14,1,6*sign),opacity:1,offset:.74},{transform:pop(-35,.88,3*sign),opacity:0}],810,'ease-out').onfinish=()=>el.remove();
 if(!options.confetti)return;
 let colors=ok?['#ffdc4c','#fff','#16e2bc','#fff','#fff19a','#9874ff']:['#fff','#ffefcf','#ff647a'];
 let n=ok?21:8;for(let i=0;i<n;i++){
 let bit=document.createElement('i'),a=i/n*6.28+.3*Math.random(),r=Math.min(box.width*.51,154)*(.67+Math.random()*.54);
 let dx=r*Math.cos(a),dy=r*Math.sin(a)-25,wide=i%3===0?13:6+Math.random()*5;
 bit.style.cssText='left:'+x+'px;top:'+y+'px;width:'+wide+'px;height:'+(i%3?wide*.68:wide)+'px;background:'+colors[i%colors.length]+';border-radius:'+(i%3===0?'3px':'45%');
 if(i%3===0)bit.className='twinkle';
 effects.insertBefore(bit,el);
 move(bit,[{transform:pose(0,0,0,.4),opacity:1},{transform:pose(dx*.97,dy,132),opacity:1,offset:.55},{transform:pose(dx*1.14,dy+40,214,.55),opacity:0}],420+Math.random()*320,'cubic-bezier(.15,.55,.44,1)').onfinish=()=>bit.remove()
 }
}
function react(g,ok,reward=null){
 const b=lanes[g];const toy=b.querySelector('.sprite');
 if(!reward&&options.mascots==='float'&&!motion.matches)move(toy,ok?[
 {transform:'translate(-50%,-50%) scale(1.05,.86)'},{transform:'translate(-50%,-68%) scale(.99,1.08) rotate(-8deg)',offset:.38},
 {transform:'translate(-50%,-46%) scale(1.05,.93)',offset:.79},{transform:'translate(-50%,-50%)'}]:
 [-50,-56,-45,-54,-47,-50].map(x=>({transform:'translate('+x+'%,-50%) rotate('+((x+50)*1.5)+'deg)'})),ok?510:360);
 move(b,[{filter:'brightness(1.17)'},{filter:'brightness(1)'}],340);
 const num=$(ok?'#yes':'#no');if(!ui.trial)move(num,[{transform:'scale(1)'},{transform:'scale(1.58)'},{transform:'scale(1)'}],345);
 pulse(ok?'good':'bad');answerSound(ok);
 if(reward)return showParty(reward);
 burst(b,ok);return 0
}
