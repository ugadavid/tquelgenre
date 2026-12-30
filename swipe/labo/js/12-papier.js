'use strict';
// MBolo's back is just the chosen material. The live word and picture stay separate.
const sheet=$('#sheet'),curl=$('#paperCurl');
let trialBack=false,turning=null,fold=null,catching=null;
function showTrialBack(value){
 trialBack=value;card.classList.toggle('trialBack',value);
 if(ui.trial)card.setAttribute('aria-label',(value?'Verso de ':'')+trialText.textContent+', carte d’essai')
}
function finishTurn(){
 if(!turning)return;
 const anim=turning;turning=null;anim.cancel();
 card.classList.remove('turning');
 if(ui.trial)showTrialBack(trialBack);else draw()
}
function flip(rehearsal=false){
 if(!usable()||demo)return;
 if(rehearsal!==true){hiddenShots.flip();friendship.touch()}
 if(pursuit?.bluff)resetFriends(true);
 finishTurn();shutFold();
 if(ui.trial)trialBack=!trialBack;
 else{arm();effect('flip');ui.image=!ui.image}
 const render=()=>ui.trial?showTrialBack(trialBack):draw();
 if(motion.matches){render();return}
 if(rehearsal!==true)friendship.turn();
 // Turn the whole sheet edge-on, exchange faces at 90°, then settle.
 const dir=(ui.trial?trialBack:ui.image)?1:-1;
 const tilt=(a,z)=>({transform:'translateZ('+z+'px) rotateY('+a*dir+'deg)'});
 card.classList.add('turning');
 const out=turning=move(sheet,[tilt(0,0),tilt(90,41)],164,'cubic-bezier(.42,0,.82,.77)',true);
 out.onfinish=()=>{
  if(turning!==out)return;
  render();out.cancel();
  const back=turning=move(sheet,[tilt(-90,41),tilt(3,5),tilt(0,0)],243,'cubic-bezier(.21,.7,.27,1)',true);
  back.onfinish=()=>{if(turning===back)finishTurn()}
 }
}
// Local coordinates point in from a lower corner. A narrow cylinder joins the
// front to the returning flap. The round corner keeps its radius as it rolls up.
function paintCurl(f){
 const {ctx:c,w,h,side,unit,ratio,night,art,label}=f;
 const extent=unit*f.open;
 c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
 if(extent<2){sheet.style.clipPath='';return}
 const q=Math.SQRT1_2,r=Math.min(extent*.068,unit*.039),half=extent*q;
 const corner=Math.min(w*.12,half*.56),top=half-corner*(Math.SQRT2-1);
 const skew=clamp(f.skew,-(1-f.open)*.9,(1-f.open)*.9);
 const kx=1+skew,ky=1-skew;
 const crease=extent-.32,dist=side?w-crease*kx:crease*kx;
 sheet.style.clipPath=side?'polygon(0 0,100% 0,100% '+(h-crease*ky)+'px,'+dist+'px 100%,0 100%)':
  'polygon(0 0,100% 0,100% 100%,'+dist+'px 100%,0 '+(h-crease*ky)+'px)';
 // u is parallel to the crease. v goes from the outside of the bend back over the face.
 const axis=side?-1:1,ox=side?w:0;
 c.save();c.transform(axis*q*kx,q*ky,axis*q*kx,-q*ky,ox+axis*half*q*kx,h-half*q*ky);
 function point(t){
  const u=t<=half-corner*q?half-t:Math.sqrt(Math.max(0,corner*corner-(t-half+corner*Math.SQRT2)**2));
  const v=t<Math.PI*r?-r*Math.sin(t/r):(t-Math.PI*r)*1.045;
  return [u,v]
 }
 const edge=Math.PI*r/2,end=point(top)[1],span=Math.max(1,end+r);
 function boundary(start,finish,n,sign,first){
  for(let i=0;i<=n;i++){
   const [u,v]=point(start+(finish-start)*i/n);
   if(first&&i===0)c.moveTo(u*sign,v);else c.lineTo(u*sign,v)
  }
 }
 // The thin front sliver and the broader, shaded underside meet at the tangent.
 c.beginPath();boundary(0,edge,10,1,true);boundary(edge,0,10,-1,false);c.closePath();
 c.fillStyle=f.stockColors?.[1]||(night?'#888fbe':'#e0e3fa');c.fill();
 c.beginPath();boundary(edge,top,42,1,true);boundary(top,edge,42,-1,false);c.closePath();
 const grad=c.createLinearGradient(0,-r,0,end);
 const palette=f.stockColors||(night?['#a8b1e6','#606994','#282c50','#343959','#4a517b','#717ca7']:
  ['#ffffff','#ebeeff','#bdc6e4','#edf1ff','#fcfcff','#ffffff']);
 [0,.063,.20,.53,.80,1].forEach((stop,i)=>grad.addColorStop(stop,palette[i]));
 c.shadowColor=night?'#090b23b0':'#3035576b';
 c.shadowOffsetY=-unit*.027*ratio;c.shadowOffsetX=axis*unit*.022*ratio;c.shadowBlur=unit*.06*ratio;
 c.fillStyle=grad;c.fill();c.shadowColor='transparent';
 c.lineWidth=.85;c.strokeStyle=night?'#dce2ff8a':'#949fbd8c';c.stroke();c.clip();
 const center=half-r+span*.43;
 c.setTransform(ratio,0,0,ratio,0,0);
 c.translate(ox+axis*center*q*kx,h-center*q*ky);c.rotate(-axis*.15);
 const size=span*.85*(1-Math.abs(skew));
 if(label){
  c.fillStyle=gameText.style.color||(night||options.material==='metal'?'#fbf8ff':'#282640');
  const t=typefaces[options.typeface];
  c.font=fontSpec(t,Math.min(size*.68,Math.min(size*t.cap/40,size*1.72/label.length)*options.wordSize/100));
  c.textAlign='center';c.textBaseline='middle';c.fillText(label,0,0,size*1.16)
 }else if(art?.complete&&art.naturalWidth){
  c.drawImage(art,-size*.5,-size*.5,size,size)
 }
 c.restore()
}
function shutFold(){
 if(!fold)return;
 cancelAnimationFrame(fold.frame);fold=null;
 sheet.style.removeProperty('clip-path');curl.hidden=true;
 card.classList.remove('lifting')
}
function rollFold(f){
 if(f.frame||fold!==f)return;
 function step(now){
  if(fold!==f)return;
  f.frame=0;
  const dt=clamp(now-f.last,1,44)/1000;f.last=now;
  const k=f.goal?23:34;
  // Analytic critically damped return, independent of the display refresh rate.
  const gap=f.open-f.goal,b=f.speed+k*gap,decay=Math.exp(-k*dt);
  f.open=f.goal+(gap+b*dt)*decay;f.speed=(f.speed-k*b*dt)*decay;
  const still=Math.abs(f.open-f.goal)<.0015&&Math.abs(f.speed)<.07;
  if(still||motion.matches){f.open=f.goal;f.speed=0}
  if(f.open===0){shutFold();return}
  paintCurl(f);
  if(!still&&!motion.matches)f.frame=requestAnimationFrame(step)
 }
 f.last=laboClock.now();
 if(motion.matches)step(f.last);else f.frame=requestAnimationFrame(step)
}
function pullFold(d,x,y){
 const f=fold;if(!f)return;
 const reach=((f.side?-x:x)-y)/f.unit;
 f.skew=clamp(((f.side?-x:x)+y)*.38/f.unit,-.16,.16);
 f.goal=clamp(.604+reach*.72,.23,.94);
 reflectCard((f.side?1:-1)*(.75-f.goal),.75-f.goal);
 rollFold(f);
 if(pursuit?.peeking){
  pursuit.x=(f.side?1:-1)*(f.w*.5-f.unit*f.goal*.64);
  pursuit.y=f.h*.5-f.unit*f.goal*.64;
  if(!frameId)frameId=requestAnimationFrame(poseFriends)
 }
}
function liftCorner(d,x=0,y=0){
 if(ui.drag!==d||!d.corner||d.peeking||d.moved)return false;
 const ctx=curl.getContext('2d');if(!ctx)return false;
 clearTimeout(d.hold);clearTimeout(d.patience);cancelAnimationFrame(d.springFrame);
 d.peeking=true;
 const {w,h}=d,ratio=Math.min(3,window.devicePixelRatio||1),side=d.corner>0;
 const label=ui.trial?(trialBack?trialText.textContent:''):(ui.image?current().word:'');
 const art=ui.trial?null:$('#art');
 const night=document.body.matches('[data-light=night],[data-theme=minuit]');
 const finish=stocks[options.material];
 const stockColors=((night&&finish.night)||finish.day)?.split(' ').map(hex=>'#'+hex);
 const f=fold={stockColors,ctx,art,label,night,side,ratio,w,h,unit:Math.min(w,h),frame:0,speed:0,open:0};
 if(art&&!label&&!art.complete)art.decode().then(()=>{if(fold===f)paintCurl(f)}).catch(()=>{});
 curl.width=Math.ceil(w*ratio);curl.height=Math.ceil(h*ratio);
 curl.hidden=false;card.classList.add('lifting');card.style.transform='';
 sheet.style.removeProperty('transform');aim(-1);
 if(pursuit){
  pursuit.peeking=true;
  if(pursuit.level!=='eyes')friends.forEach(({toy,side:i})=>{
   toy.classList.add('curious');
   if(pursuit.level==='full')questionMarks(i,false,Number(side)!==i?145:0)
  })
 }
 pullFold(d,x,y);
 return true
}

// The nearer friend notices first. Keep both reactions independent of the answer.
function questionMarks(i,question,delay=0){
 const toy=friends[i].toy;
 const mark=document.createElementNS('http://www.w3.org/2000/svg','svg');
 mark.classList.add('curiosity');mark.setAttribute('viewBox','0 0 100 100');mark.setAttribute('aria-hidden','true');
 mark.innerHTML='<g transform="translate('+(i?18:82)+' 13) rotate('+(i?-16:16)+')">'+
  (question?'<text text-anchor="middle" y="13">?</text>':'<path d="M-6 7l-6-8M0 5V-7M6 7l6-8"/>')+'</g>';
 toy.append(mark);
 mark.style.transformOrigin=(i?18:82)+'% 13%';
 const a=mark.animate([{opacity:0,transform:'scale(.1)'},{opacity:1,transform:'scale(1.18)',offset:.21},
  {opacity:1,transform:'scale(.97)',offset:.57},{opacity:0,transform:'translateY(-5%) scale(.8)'}],
  {duration:question?1100:870,delay,easing:'ease-out',fill:'both'});
 a.onfinish=()=>mark.remove()
}
function sneak({toy,side,front,back,body},p){
 const sign=side?-1:1,near=side===(p.x>0?1:0),large=p.level==='full';
 const amount=large?1:.6;
 const wait=near?0:112;
 body.style.transitionDelay=wait+'ms';
 body.style.transform='translate('+(sign*(near?6:8)*amount)+'%,'+((near?16:10)*amount)+'%) rotate('+(sign*(near?17:11)*amount)+'deg) scale('+(1+.056*amount)+')';
 front.style.transform='rotate('+(sign*23*amount)+'deg)';
 back.style.transform='rotate('+(-sign*31*amount)+'deg)'
}
function clearCuriosity(){
 for(const {toy,body} of friends){
  toy.classList.remove('curious');body.style.removeProperty('transition-delay');
  for(const node of toy.querySelectorAll('.curiosity')){node.getAnimations().forEach(a=>a.cancel());node.remove()}
 }
}
// Grip torque uses the live contact point, while answer thresholds keep using raw displacement.
// A soft notch near the grip, with the opposite edge almost flat.
// Only compute this contour once per press. The original hit rectangle stays intact.
function pinch(w,h,x,y){
 const r=w*.12,u=Math.min(w,h),depth=Math.min(4,u*.018)*stocks[options.material].flex;
 function edge(a,b,n,offset){
  const at=clamp(offset,r+(n-2*r)*.24,n-r-(n-2*r)*.24),s=(n-2*r)*.22;
  return 'C'+a(at-s,0)+' '+a(at-s*.66,b)+' '+a(at,b)+' S'+a(at+s,0)+' '+a(n-r,0)
 }
 return 'path("M'+r+' 0 '+
  edge((a,b)=>a+' '+b,depth*(1-y/h),w,x)+' Q'+w+' 0 '+w+' '+r+
  edge((a,b)=>(w-b)+' '+a,depth*(x/w),h,y)+' Q'+w+' '+h+' '+(w-r)+' '+h+
  edge((a,b)=>(w-a)+' '+(h-b),depth*y/h,w,w-x)+' Q0 '+h+' 0 '+(h-r)+
  edge((a,b)=>b+' '+(h-a),depth*(1-x/w),h,h-y)+' Q0 0 '+r+' 0Z")'
}
function holdPaper(d,e){
 const rect=deck.getBoundingClientRect();
 d.w=rect.width;d.h=rect.height;
 const px=clamp(e.clientX-rect.left-d.dx,0,d.w),py=clamp(e.clientY-rect.top-d.dy,0,d.h);
 d.ax=px-d.w*.5;d.ay=py-d.h*.65;d.tx=d.sx=d.dx;d.ty=d.sy=d.dy;
 d.corner=!d.caught&&Math.min(px,d.w-px)<=clamp(.24*d.w,36,64)&&d.h-py<=clamp(.24*d.h,36,64)?(d.ax<0?-1:1):0;
 d.springFrame=0;d.rot=0;d.spin=0;d.lastFrame=laboClock.now();
 sheet.style.setProperty('--px',px+'px');sheet.style.setProperty('--py',py+'px');
 if(d.corner)d.hold=setTimeout(()=>liftCorner(d),235);
 if(!motion.matches&&!d.caught){
  if(deck.dataset.stock)lustre.getAnimations().forEach(a=>a.cancel());
  reflectCard(d.ax/d.w,d.ay/d.h);
  sheet.style.clipPath=pinch(d.w,d.h,px,py);
  sheet.style.transform='rotateX('+((py/d.h-.5)*7.5)+'deg) rotateY('+((.5-px/d.w)*7.5)+'deg) scale(.989)';
  if(pursuit?.level==='full'&&!d.corner)d.patience=setTimeout(()=>{
   if(ui.drag!==d||!pursuit||d.peeking||pursuit.hops||Math.abs(d.dx)>d.limit*.48)return;
   questionMarks(0,true);questionMarks(1,true,190)
  },1760)
 }
}
function orientPaper(d){
 const a=d.rot*Math.PI/180,s=motion.matches?1:1.04,c=s*Math.cos(a),r=s*Math.sin(a);
 // Compensate for rotation around the deck origin so the point under the thumb stays put.
 d.sx=d.tx+d.ax*(1-c)+d.ay*r;
 d.sy=d.ty+d.ay*(1-c)-d.ax*r;
 d.p=pose(d.sx,d.sy,d.rot,s);card.style.transform=d.p
}
function animateGrip(d,tx,ty){
 const delta=tx-d.tx;
 d.tx=tx;d.ty=ty;
 if(!motion.matches){
  const gain=clamp(.92-d.ay/d.h,.55,1.42);
  d.target=clamp(tx/d.w*17,-20,20);
  d.spin=clamp(d.spin+delta/d.w*320*gain,-245,245);
  if(!d.springFrame)d.springFrame=requestAnimationFrame(function tick(now){
   d.springFrame=0;
   if(ui.drag!==d||d.peeking||motion.matches)return;
   let dt=clamp(now-d.lastFrame,0,45)*.001;d.lastFrame=now;
   // Small substeps prevent low-frequency input from destabilising the spring.
   while(dt>0){
    const step=Math.min(dt,1/144);
    d.spin+=((d.target-d.rot)*435-d.spin*25)*step;
    d.rot=clamp(d.rot+d.spin*step,-24,24);dt-=step
   }
   if(Math.abs(d.target-d.rot)<.04&&Math.abs(d.spin)<1){d.rot=d.target;d.spin=0}
   else d.springFrame=requestAnimationFrame(tick);
   orientPaper(d)
  });
  const rx=clamp(-ty/d.h*6+d.ay/d.h*3,-7,7),ry=clamp(-tx/d.w*9-d.ax/d.w*3,-8,8);
  reflectCard(tx/d.w+d.ax*.38/d.w,ty/d.h+d.ay*.38/d.h);
  sheet.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';
 }
 orientPaper(d)
}
function releasePaper(d,abort){
 lustre.style.removeProperty('transform');
 clearTimeout(d.hold);clearTimeout(d.patience);cancelAnimationFrame(d.springFrame);
 sheet.style.removeProperty('transform');
 if(!d.peeking||abort)sheet.style.removeProperty('clip-path');
 if(!d.peeking)return;
 if(abort)shutFold();
 else if(fold){fold.goal=0;rollFold(fold)}
}
// The paws meet the paper just before impact. Existing reactions take over on arrival.
function stopCatch(){
 if(!catching)return;
 const {toy,moves}=catching;catching=null;
 moves.forEach(a=>a.cancel());toy.classList.remove('articulated')
}
function catchCard(g,flight){
 if(gag||motion.matches||options.mascots!=='float'||!['reach','full'].includes(options.interaction))return;
 const {toy,front,back}=friends[g],sign=g?-1:1;
 const ms=flight.effect.getTiming().duration;
 clearTimeout(settleTimer);
 for(const friend of friends)friend.toy.classList.remove('tracking','articulated');
 toy.classList.add('articulated');
 const moves=[front,back].map((arm,i)=>arm.animate([
  {transform:'rotate(0)'},{transform:'rotate('+(sign*(i?-34:31))+'deg) scale(1.08)',offset:.73},{transform:'rotate(0)'}],
  {duration:ms,easing:'ease-in-out'}));
 catching={toy,moves}
}

function usable(){return !$('#home').open&&!$('#welcome').open&&!guide.open&&!$('#book').open&&!$('#album').open&&!prefs.open&&!modal.open&&ui.phase==='ready'&&!ui.finished}
function aim(g){
 field.classList.toggle('aiming',g>=0);lanes.forEach((b,k)=>b.classList.toggle('aim',k===g));
 card.classList.toggle('chosen-f',g===0);card.classList.toggle('chosen-m',g===1);
}
function pose(x,y,angle,zoom=1){return 'translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg) scale('+zoom+')'}
