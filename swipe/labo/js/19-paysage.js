'use strict';
const scenery=(()=>{
 const tau=Math.PI*2, sin=Math.sin, cos=Math.cos;
 const mod=x=>x-Math.floor(x);
 const seed=i=>mod(sin(i*12.281+13)*32457.786);
 const panes=lanes.map((lane,k)=>{
  const canvas=lane.querySelector('.scenery canvas');
  const motes=Array.from({length:68},(_,i)=>{
   const n=7*(i+80*k);
   return {x:seed(n),y:seed(n+1),s:seed(n+2),a:seed(n+3)*tau,f:.56+seed(n+4)*.64}
  });
  return {canvas,ctx:canvas.getContext('2d'),k,motes,w:0,h:0}
 });
 let theme='',mode='off',raf=0,last=0,clock=0,beat=-10;
 // All times are in seconds. A cue has a finite life; swipes never wait for it.
 const moments={
  intro:{duration:4,density:1,hit:0},
  3:{duration:1.55,density:.30,hit:.36},
  5:{duration:2.26,density:.65,hit:.42},
  10:{duration:2.92,density:.85,hit:.25},
  perfect:{duration:3.6,density:1.28,hit:.41}
 };
 let cues=[];
 function disk(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function line(c,x,y,xx,yy,color,width){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()
 }
 function halo(c,x,y,r,tint){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');disk(c,x,y,r,g)
 }
 function lights(c,w,h,t,u,k,twinkle=1){
  const y=x=>h*.008+u*(2+7*sin(x*tau+1.12)**2);
  c.save();
  if(k){c.translate(w,0);c.scale(-1,1)}
  c.lineWidth=u*.52;c.strokeStyle='#59406e9e';c.beginPath();
  for(let i=0;i<=60;i++)c.lineTo(i*w/60,y(i/60));
  c.stroke();
  for(let i=1;i<13;i++){
   const a=i/13,x=a*w,b=y(a),r=u*1.28;
   line(c,x,b,x,b+r,'#584362',.72*u);
   c.globalAlpha=.78+.22*sin(t*2+i*1.6)*twinkle;
   const color=['#ffc74a','#69ffdd','#ff7183','#fff6a3'][i%4];
   halo(c,x,b+r*1.65,r*3.1,color+'99');
   disk(c,x,b+r*1.65,r,color);disk(c,x-r*.2,b+r*1.35,r*.52,'#fffada')
  }
  c.restore()
 }
 function snow(c,x,y,r,a){
  c.save();c.translate(x,y);c.rotate(a);
  c.lineWidth=r*.16;c.strokeStyle='#fff';c.beginPath();
  for(let i=0;i<6;i++){
   c.moveTo(0,0);c.lineTo(0,r);c.moveTo(-.23*r,.69*r);c.lineTo(0,.51*r);c.lineTo(.23*r,.69*r);c.rotate(tau/6)
  }
  c.stroke();c.restore()
 }
 const shells=[['#ffdf78','#fff8d5','#ff974c'],['#7ffbff','#fbf3ff','#a79aff'],['#ffa3cd','#fff4ba','#ff817a']];
 function firework(c,x,y,r,age,colors,n){
  if(age<-.64||age>1.82)return;
  if(age<0){
   const f=-age/.64,tip=y+r*(.9*f+2.35*f*f);
   c.globalAlpha=1-f*f;
   const g=c.createLinearGradient(x,tip,x,tip+r);
   g.addColorStop(0,'#fff6b8');g.addColorStop(1,'#ffb22e00');
   line(c,x,tip,x,tip+r,g,Math.max(1,r*.029));disk(c,x,tip,r*.041,'#fff');
   for(let j=1;j<=6;j++)disk(c,x+sin(28*age+j*4)*r*.045,tip+r*j*.1,r*.012,'#ffec9b');
   return
  }
  const phase=a=>1-Math.exp(-a*2.7),d=phase(age),fall=age*age*r*.19;
  const prev=Math.max(0,age-.24-.16*(1-age/1.82)),tail=phase(prev);
  const fade=Math.min(1,(1.82-age)*.93);
  c.globalAlpha=fade*(1-d*.74);halo(c,x,y,r*1.08,colors[0]+'ab');
  for(let j=0;j<n;j++){
   const a=tau*j/n+.05*cos(j*71),v=r*(j%3===0?.60:.92)*(1+.12*sin(j*14));
   const vx=v*cos(a),vy=v*sin(a),px=x+vx*d,py=y+vy*d+fall;
   c.globalAlpha=fade*(.79+.21*sin(age*12+j));
   const color=colors[j%3];
   line(c,x+vx*tail,y+vy*tail+prev*prev*r*.19,px,py,color,Math.max(1.05,r*.022));
   disk(c,px,py,Math.max(1.1,r*.029),j%2?color:'#fff');
   if(j%3===1&&age<1.23){
    const tip=r*(.032+.024*cos(j+age*7));
    line(c,px,py-tip,px,py+tip,'#fff',1);
    line(c,px-tip,py,px+tip,py,'#fff',1)
   }
   if(j%2===0&&age>.3)disk(c,x+vx*d*.75,y+vy*d*.75+fall*1.3,r*.013,'#fff7b1')
  }
 }
 function fireworks(c,w,h,t,k,cue){
  const span=Math.min(w,h),r=span*.256,side=f=>k?1-f:f;
  if(cue){
   // Launch only the scheduled rockets. The last sparks die before the cue ends.
   const pop=(when,x,y,size,color,points,speed=1)=>
    firework(c,w*side(x),h*y,span*size,(t-when)*speed,shells[color],points);
   switch(cue.id){
    case 'intro':
     pop(.28+k*.26,.22,.265,.255,k,30);
     pop(1.81+k*.32,.75,.32,.222,2-k,27);break;
    case '3':pop(cue.hit,.21,.31,.16,k,15,1.63);break;
    case '5':pop(cue.hit,.30,.34,.34,0,42);break;
    case '10':
     pop(cue.hit,.22,.30,.24,1+k,27);
     pop(1.05,.72,.26,.30,0,36);break;
    case 'perfect':
     pop(cue.hit,.29,.33,.32,0,36);
     pop(.93+k*.24,.80,.52,.22,k+1,24);
     pop(1.73,.40,.26,.37,2-k,45)
   }
   c.globalAlpha=1;return
  }
  // Stagger the skyline bursts, reserving a matched pair for a shared high five.
  for(let i=0;i<2;i++){
   const offset=t+(i?2.9:.50)+k*(mode==='continuous'?.51:.06);
   const phase=Math.floor((offset+.64)/4.75),age=offset-phase*4.75;
   const x=w*side(i?.827:.22),y=i?h*.58:h*.26;
   firework(c,x,y,i?r*.76:r,age,shells[(phase+i+k)%3],i?21:30)
  }
  firework(c,w*side(.32),h*.40,span*.36,t-beat,shells[0],42);
  c.globalAlpha=1
 }
 const leaf=new Path2D('M0 1 Q-1 .66 -1 -.48 L-.46 -.36 L-.54 -1 L0 -.56 L.52 -1 L.45 -.36 L1 -.5 Q1 .72 0 1Z');
 const petal=new Path2D('M0 1 Q-1.6 -.4 -.42 -1 L0 -.76 L.42 -1 Q1.6 -.4 0 1Z');
 const wing=new Path2D('M0 0 C.38 -1.02 1.48 -1.26 1.22 -.46 Q1.1 .12 .59 .1 Q1 .72 .43 .78 Q-.01 .66 0 0');
 const bat=new Path2D('M0 .57 Q-.38 -.12 -.87 .3 Q-1 -.21 -1.49 -.08 Q-.98 -.95 -.23 -.16 L-.19 -.6 L0 -.37 L.19 -.6 L.24 -.16 Q.98 -.95 1.49 -.08 Q1 -.21 .87 .3 Q.38 -.12 0 .57');
 function drift(p,t,u,cue){
  const {w,h,ctx:c,k,motes}=p;
  const white=theme==='noel'||theme==='hiver',bloom=theme==='printemps'||theme==='automne';
  const normal=white?Math.min(68,Math.floor(w*h/3700)+24):bloom?14:theme==='ete'?11:theme==='paques'?6:20;
  const count=cue?Math.min(theme==='paques'?6:68,Math.ceil(normal*cue.density)):normal;
  const gust=Math.max(0,1-Math.abs(t-(cue?.hit??beat))/.78);
  const progress=cue?t/cue.duration:0;
  for(let j=0;j<count;j++){
   const {x,y,s,a,f}=motes[j];
   let px=w*x+u*(sin(a+t*f)*5+gust*3*cos(a)),py=(h+24)*mod(y+t*f*.09)-12;
   // No wrapping for a short shower. Motes leave the frame at different
   // times, with the last one reaching the ground just before the pause.
   if(cue){
    const start=cue.id==='3'?.52+y*.48:y;
    const end=.92-.52*start+.07*s;
    py=(h+36)*(start+(1-start)*Math.min(1,progress/end))-18
   }
   const r=(.59+s*.97)*u;
   const opacity=cue?Math.min(1,t/.16,(1-progress)*5):1;
   c.globalAlpha=(.46+.47*s)*opacity;
   if(white){
    if(j%9===1)snow(c,px,py,3.8*r,t*.5+a);
    else disk(c,px,py,r,'#fff')
   }else if(bloom){
    c.save();c.translate(px,py);c.rotate(1.38*sin(t*f+a)+a);
    const autumn=theme==='automne';
    c.scale(r*(2.5+1.4*cos(t*2+a)),r*3.8);
    c.fillStyle=(autumn?['#ffb32a','#e46820','#d93819']:['#fff5fb','#ffadcb','#ff779e'])[j%3];
    c.fill(autumn?leaf:petal);
    if(autumn)line(c,0,1.3,0,-.35,'#ffc471',.11);
    c.restore()
   }else if(theme==='ete'){
    py=h-py;const radius=4.8*r;
    disk(c,px,py,radius,'#daffff32');
    c.strokeStyle='#fffbd6c2';c.lineWidth=.64*u;c.stroke();
    disk(c,px-radius*.37,py-radius*.49,radius*.21,'#fff')
   }else if(theme==='paques'){
    const swing=sin(a+t*.71),x0=j%2?.865:.135;
    const exit=Math.max(0,progress*2-1)**2;
    c.save();c.translate(w*(x0+.09*swing+(j%2?1:-1)*.36*exit),h*(.27+.26*(j>>1))+.08*h*cos(a+t*f));c.rotate(swing*.42);
    c.fillStyle=['#fff28d','#fff3fc','#ff7daa'][j%3];
    c.scale(4.5*r*(.72+.28*sin(t*8+a)),4.5*r);
    c.fill(wing);c.scale(-1,1);c.fill(wing);line(c,0,-.42,0,.65,'#853484',.28);c.restore()
   }else if(theme==='halloween'){
    if(j<3){
     const x0=cue?Math.max(0,(progress-.09*j)/(.80+.02*j)):mod(t*.085+j*.34+k*.23);
     c.save();c.translate((k?1-x0:x0)*(w+36)-18,h*(.25+.23*j)+sin(t*1.6+a)*u*6);
     c.scale(5*r,5*r*(.74+.45*cos(t*7+a)));c.fillStyle='#281636';c.fill(bat);c.restore()
    }else{
     c.globalAlpha=(.62+.28*sin(a+t*1.84))*opacity;py=h-py;
     disk(c,px,py,r*2.6,'#ffa01a39');disk(c,px,py,r,'#ffe898')
    }
   }
  }
  c.globalAlpha=1
 }
 function paint(now){
  if(mode==='moments')cues=cues.filter(cue=>now-cue.start<cue.duration*1000);
  for(const p of panes){
   const {w,h,ctx:c,k}=p;
   if(!w||!h||!c)continue;
   c.clearRect(0,0,w,h);c.lineCap='round';
   const u=Math.max(1,Math.min(w,h)/130);
   if(mode==='moments'){
    let twinkle=0;
    for(const cue of cues){
     const t=Math.max(0,(now-cue.start)/1000);
     if(theme==='nouvelan')fireworks(c,w,h,t,k,cue);
     else drift(p,t,u,cue);
     twinkle=Math.max(twinkle,Math.min(1,t*5,(cue.duration-t)*3))
    }
    if(theme==='noel')lights(c,w,h,now/1000,u,k,twinkle)
   }else if(theme==='nouvelan')fireworks(c,w,h,clock,k);
   else{
    drift(p,clock,u);
    if(theme==='noel')lights(c,w,h,clock,u,k)
   }
  }
 }
 function active(){return mode==='continuous'||cues.length>0}
 function loop(now){
  if(!last||now-last>=32){
   if(last&&mode==='continuous')clock+=(now-last)/1000;
   last=now;paint(now)
  }
  raf=active()?requestAnimationFrame(loop):0
 }
 function restart(){
  cancelAnimationFrame(raf);raf=last=0;
  if(!theme||document.hidden)return;
  paint(laboClock.now());
  if(active()&&panes.some(p=>p.ctx&&p.w&&p.h))raf=requestAnimationFrame(loop)
 }
 function trigger(id){
  if(mode!=='moments')return;
  const cue={...moments[id],id,start:laboClock.now()};
  // Keep the previous shower's tail during a quick streak, never stack previews.
  cues=id==='intro'?[cue]:[...cues.slice(-1).filter(old=>old.id!==id),cue];
  restart()
 }
 const resize=new ResizeObserver(entries=>{
  for(const {target,contentRect:{width:w,height:h}} of entries){
   const p=panes.find(v=>v.canvas===target);
   p.w=w;p.h=h;
   const dpr=Math.min(window.devicePixelRatio||1,2);
   target.width=Math.max(1,Math.round(w*dpr));target.height=Math.max(1,Math.round(h*dpr));
   if(w&&h)p.ctx?.setTransform(target.width/w,0,0,target.height/h,0,0)
  }
  restart()
 });
 for(const {canvas} of panes)resize.observe(canvas);
 document.addEventListener('visibilitychange',restart);
 return {
  refresh(id){
   const next=options.scenery==='off'||id==='classic'?'':id;
   const style=!next?'off':motion.matches?'still':options.scenery;
   if(theme===next&&mode===style)return false;
   theme=next;mode=style;clock=0;beat=-10;cues=[];
   if(theme)app.dataset.scene=theme;else delete app.dataset.scene;
   if(mode==='moments'||mode==='still')app.dataset.calm='';else delete app.dataset.calm;
   if(mode==='moments')trigger('intro');else restart();
   return true
  },
  begin(){trigger('intro')},
  accent(id){
   if(mode==='continuous')beat=clock+(last?(laboClock.now()-last)/1000:0)+(id==='3'?.36:.41);
   else trigger(id)
  }
 }
})();

document.fonts?.addEventListener('loadingdone',fitWords);
document.fonts?.ready.then(fitWords);
// Two independent collections. One recipe per print, never the user's photos or a screen capture.
