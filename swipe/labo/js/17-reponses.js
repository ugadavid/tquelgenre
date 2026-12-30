'use strict';
// The canvas is transient. It shares the card's clock, trajectory and palette.
const trail=$('#trailFX');
let trailFrame=0;
function clearTrail(){
 cancelAnimationFrame(trailFrame);trailFrame=0;trail.hidden=true
}
function paintFlight(flight,style,at,start,duration,side){
 if(!['comet','magic','twister','fast'].includes(style)||motion.matches)return;
 const ctx=trail.getContext('2d');if(!ctx)return;
 const ratio=Math.min(1.6,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;
 if(trail.width!==Math.round(w*ratio)||trail.height!==Math.round(h*ratio)){
  trail.width=Math.round(w*ratio);trail.height=Math.round(h*ratio)
 }
 ctx.setTransform(ratio,0,0,ratio,0,0);trail.hidden=false;
 const color=themes[options.palette][side+1],sign=side?1:-1;
 const hot=color.ink||color.dark,soft=color.light,white='#fff',gold='#ffe989';
 const size=Math.min(start.width,start.height);
 const cx=start.left+start.width*.5,cy=start.top+start.height*.65;
 const specks=[];
 if(style==='magic'){
  const origin=at(0),a=origin.angle*Math.PI/180;
  for(let i=0;i<196;i++){
   const u=(Math.random()-.5)*start.width,v=(Math.random()-.65)*start.height;
   specks.push({x:origin.x+u*Math.cos(a)-v*Math.sin(a),y:origin.y+v*Math.cos(a)+u*Math.sin(a),
    bow:(Math.random()-.5)*size*1.25,delay:.035+Math.random()*.24,r:1+3.1*Math.random(),color:[hot,soft,white,white,gold][i%5]})
  }
 }
 function dot(x,y,r,fill,star=false){
  ctx.fillStyle=fill;ctx.beginPath();
  if(star){
   ctx.moveTo(x,y-r*1.6);ctx.quadraticCurveTo(x,y,x+r*1.22,y);ctx.quadraticCurveTo(x,y,x,y+r*1.6);
   ctx.quadraticCurveTo(x,y,x-r*1.22,y);ctx.quadraticCurveTo(x,y,x,y-r*1.6)
  }else ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fill()
 }
 function trace(){
  if(flight!==ui.flight||motion.matches){clearTrail();return}
  const p=clamp((flight.currentTime||0)/duration,0,1),point=at(p);
  ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(cx,cy);ctx.lineCap='round';
  if(style==='magic'){
   const dest=at(1);
   for(let i=0;i<specks.length;i++){
    const s=specks[i],q=clamp((p-s.delay)/.72,0,1);if(q===0||q===1)continue;
    const spread=Math.sin(Math.PI*q),t=q*q*(3-2*q);
    const x=s.x+(dest.x-s.x)*t+spread*(s.bow+sign*size*.14);
    const y=s.y+(dest.y-s.y)*t-spread*(size*.42+s.bow*.45);
    ctx.globalAlpha=Math.min(1,spread*2.7);dot(x,y,s.r*(.45+spread),s.color,i%5===0)
   }
  }else if(style==='comet'){
   for(let i=24;i>=0;i--){
    const q=p-i*.014;if(q<=0)continue;
    const a=at(q),r=(1-i/25)*Math.min(1,(1-p)*6);
    ctx.globalAlpha=.12*r;dot(a.x,a.y,r*size*.14,hot);
    ctx.globalAlpha=.52*r;dot(a.x,a.y,r*size*.064,white);
    for(let j=0;j<2;j++){
     const n=i*15.3+j*5.7+p*9;
     ctx.globalAlpha=r;dot(a.x+Math.cos(n)*(1-r)*size*.6,a.y+Math.sin(n)*size*.17,
      (i%3?2.3:5)*r,j?white:gold,i%3===0)
    }
   }
  }else if(style==='twister'){
   ctx.translate(point.x,point.y);ctx.rotate(sign*p*6.28);
   for(let i=0;i<4;i++){
    ctx.strokeStyle=[hot,white,soft,white][i];ctx.lineWidth=2+i*.68;
    ctx.globalAlpha=Math.sin(p*Math.PI)*.82;ctx.beginPath();
    const rad=size*(.52+i*.06)*(1-p*.71);
    ctx.ellipse(0,0,rad,rad*.8,i*.21,p*7+i*1.57,p*7+i*1.57+2.6);ctx.stroke()
   }
  }else{
   for(let i=-1;i<=1;i++){
    const b=at(Math.max(0,p-.34));ctx.globalAlpha=.8*Math.sin(p*Math.PI);
    ctx.strokeStyle=i===0?white:hot;ctx.lineWidth=i===0?6:3;ctx.beginPath();
    ctx.moveTo(b.x+i*size*.19,b.y);ctx.lineTo(point.x+i*size*.1,point.y);ctx.stroke()
   }
  }
  ctx.restore();
  if(p<1)trailFrame=requestAnimationFrame(trace);else clearTrail()
 }
 trailFrame=requestAnimationFrame(trace)
}
function launch(g,d){
 const from=deck.getBoundingClientRect(),to=lanes[g].getBoundingClientRect(),sign=g?1:-1;
 const tx=to.left+to.width*.5-from.left-from.width*.5,ty=to.top+to.height*.53-from.top-from.height*.57;
 const x=d?.sx??0,y=d?.sy??0,angle=d?.rot||0,initial=d?.p||base;
 const dx=tx-x,dy=ty-y,length=Math.hypot(dx,dy),size=Math.min(from.width,from.height);
 const normal=clamp(length*.43+115,165,305),scale=[1.6,1.26,1,.8,.63][options.pace];
 const style=motion.matches?'classic':options.style;
 const duration=Math.round(scale*({classic:normal,spring:normal*.8+238,comet:normal*.84+135,twister:normal*.82+226,magic:normal*.72+315,fast:normal*.38+44})[style]);
 const end=pose(tx,ty,sign*25,.2);
 if(!motion.matches)effect('throw');
 if(style==='classic'){
  const mid=pose(x+dx*.63+sign*Math.min(37,Math.abs(dx)*.13),y+dy*.57-Math.min(60,Math.abs(dy)*.2),sign*12+angle*.4,.89);
  const easing='cubic-bezier(.27,.1,.59,1)';
  if(!motion.matches)for(let i=0;i<3;i++){
   const echo=document.createElement('div');echo.className='echo';echo.style.cssText='position:absolute;inset:1%;border-radius:12cqw;pointer-events:none;background:'+(i===2?'#fff':g?'var(--right-trail,#77c3ff)':'var(--left-trail,#ff9ac2)')+';transform-origin:50% 65%;opacity:0';deck.insertBefore(echo,card);
   move(echo,[{transform:initial,opacity:.38},{transform:mid,opacity:.36,offset:.57},{transform:end,opacity:0}],duration+45*(3-i)*scale,easing).onfinish=()=>echo.remove()
  }
  return move(card,[{transform:initial,opacity:1},{transform:mid,opacity:1,offset:.55},{transform:end,opacity:0}],duration,easing,true)
 }
 if(style==='spring'){
  const key=(offset,t,turn,zoom,stretch,opacity=1)=>({offset,transform:pose(x+dx*t,y+dy*t,turn*sign,zoom)+' scaleY('+stretch+')',opacity});
  return move(card,[
   {offset:0,transform:initial+' scaleY(1)',opacity:1},
   key(.17,-.085,-9,1.07,.87),key(.36,.29,9,.91,1.22),key(.61,1.085,20,.48,.8),
   key(.76,.87,-10,.6,1.11),key(.91,1.025,5,.31,.93,.84),key(1,1,0,.12,1,0)
  ],duration,'linear',true)
 }
 // Sample one path for both the card keyframes and the trail. Keep the release pose continuous.
 const at=p=>{
  const t=p*(2-p),arch=Math.sin(Math.PI*p);
  let u=t,bend=0,lift=0,turn=18*p,zoom=1-.86*p,opacity=clamp((1-p)*4,0,1);
  if(style==='comet'){
   u=p*(.57+.43*p);bend=arch*size*.31;lift=arch*size*.33;turn=34*arch;zoom=1-.9*Math.pow(p,.84)
  }else if(style==='twister'){
   const radius=arch*size*.26;
   bend=Math.sin(p*9.42)*radius;lift=Math.cos(p*9.42)*radius+arch*size*.25;
   turn=540*p+45*t;zoom=1-.89*p
  }else if(style==='magic'){
   u=p*.34;lift=arch*size*.24;turn=-p*15;opacity=clamp((.36-p)/.27,0,1);
   zoom=1+arch*.08
  }else{
   u=p;turn=p*8;zoom=1-.86*p*p
  }
  return {x:x+dx*u+sign*bend,y:y+dy*u-lift,angle:angle*(1-p)+sign*turn,zoom:zoom+(d?.moved ? .04 : 0)*(1-p),opacity}
 };
 const frames=Array.from({length:37},(_,i)=>{
  if(i===0)return {transform:initial,opacity:1};
  const a=at(i/36);return {transform:pose(a.x,a.y,a.angle,a.zoom),opacity:a.opacity}
 });
 const flight=move(card,frames,duration,'linear',true);
 try{paintFlight(flight,style,p=>style==='magic'&&p===1?{x:tx,y:ty}:at(p),from,duration,g)}catch{clearTrail()}
 return flight
}
async function play(g,d=null){
 if(!usable())return;
 friendship.touch();
 finishTurn();shutFold();
 if(!d)resetFriends(true);
 stopParty();stopDemo();
 card.getAnimations().forEach(a=>a.cancel());
 arm();ui.phase='flight';aim(g);
 const submitted=laboClock.now(),playedIn=worn;discoveries.begin(submitted);
 const trial=ui.trial,t=current(),ok=trial?g===1:t.gender===g;
 if(trial)updateHint();
 const flight=launch(g,d);ui.flight=flight;catchCard(g,flight);
 try{await flight.finished}catch{if(ui.flight!==flight)return}
 if(ui.flight!==flight)return;
 stopCatch();ui.flight=null;clearTrail();aim(-1);card.style.transform='';card.style.opacity='0';flight.cancel();
 if(trial){
  react(g,ok);$('#live').textContent=(ok?'OK':'KO')+' simulé. '+trialText.textContent+'.';
 }else{
  ui.log.push({item:t,choice:g,ok});ui.idx++;if(ok)ui.yes++;else ui.no++;updateScores();
  discoveries.check(submitted,playedIn);
  const earned=earnedParty(ui.log,ui.items.length);
  const shot=ui.items.length===words.length&&(earned==='perfect'||earned==='surprise')?souvenirs.record(earned):null;
  scrapbook.goldScore(shot);
  const reward=options.celebrate?earned:null;
  const duration=react(g,ok,reward);
  $('#live').textContent=(ok?'OK ! ':'KO ! ')+t.word+'. '+(reward?milestones[reward].caption+' ! ':'')+(current()?'Carte suivante, '+current().word:'Série terminée.');
  if(!current()){
   const encore=(reward==='surprise'||reward==='perfect')?0:friendship.sent(g,false)||0;
   ui.finished=true;deck.hidden=true;ui.phase='done';
   scoreNow.hidden=duration+encore<=810;
   finishTimer=setTimeout(showFinish,duration+encore||(motion.matches?230:770));return
  }
  draw()
 }
 card.style.opacity='';
 const arrival=(options.style==='fast'?125:220)*[1.6,1.26,1,.8,.63][options.pace];
 move(card,[{transform:pose(0,18,-4,.93),opacity:.22},{transform:pose(0,-5,1,1.018),opacity:1,offset:.65},{transform:base,opacity:1}],arrival,'cubic-bezier(.19,.8,.44,1)');
 ui.phase='ready';friendship.sent(g,trial);if(trial)updateHint()
}
function command(label,fn,secondary=false){
 const b=document.createElement('button');b.textContent=label;b.className=secondary?'secondary':'primary';b.onclick=fn;panel.appendChild(b)
 return b
}
function openDialog(kind){
 clearTimeout(finishTimer);scoreNow.hidden=true;stopParty();resetFriends(true);finishTurn();shutFold();
 modal.dataset.view=kind;$('#close').hidden=kind==='finish';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;panel.querySelector('.primary')?.focus({preventScroll:true})
}
function closeDialog(){
 if(modal.dataset.view==='info'&&ui.fromLog){showLog();return}
 if(ui.finished){showFinish();return}
 modal.close()
}
function info(t,fromLog=false){
 if(!t)return;
 ui.fromLog=fromLog;
 panel.innerHTML='<div class="dialogart"><img class="object" alt="" src="'+pictures[t.id]+'"></div><h2 id="modalTitle"></h2><p></p><p id="explanation"></p>';
 const head=$('#modalTitle'),art=document.createElement('span');art.textContent=t.gender?'un ':'une ';art.style.color=t.gender?'var(--right-article,#1768ca)':'var(--left-article,#d52977)';head.append(art,t.word);
 panel.querySelector('p').textContent=t.example;$('#explanation').textContent=t.tip;
 command(fromLog?'Mes réponses':'Retour au jeu',closeDialog);openDialog('info')
}
function showFinish(){
 panel.innerHTML='<div style="width:92px;height:92px;position:relative;margin:0 auto 15px"><img class="object" alt="" src="'+pictures[4]+'"></div><h2 id="modalTitle">'+(ui.no===0?'Sans faute !':'Série terminée !')+'</h2><p id="result"><span class="ok">'+ui.yes+' OK</span> &nbsp;·&nbsp; <span class="ko">'+ui.no+' KO</span></p>';
 if(ui.no)command('Rejouer les erreurs',()=>round(ui.log.filter(l=>!l.ok).map(l=>l.item)));
 command('Nouvelle série',()=>round(words),ui.no>0);
 souvenirs.offer();scrapbook.goldOffer();discoveries.offer();hiddenShots.offer();
 command('Mes réponses',showLog,true);
 openDialog('finish')
}
function showLog(){
 if(!ui.finished&&!modal.open&&!usable())return;
 panel.innerHTML='<h2 id="modalTitle">Mes réponses</h2><div id="result"><span class="ok">'+ui.yes+' OK</span> &nbsp;·&nbsp; <span class="ko">'+ui.no+' KO</span></div><div id="log"></div>';
 const log=$('#log');
 if(ui.log.length===0)log.textContent='Glisse ta première carte pour commencer.';
 [...ui.log].reverse().forEach(({item,ok})=>{
  const b=document.createElement('button');b.innerHTML='<span class="'+(ok?'ok':'ko')+'">'+icon(ok?'tick':'cross')+'</span>'+item.full+icon('info');
  b.setAttribute('aria-label',(ok?'OK, ':'KO, ')+item.full+' · En savoir plus');b.onclick=()=>info(item,true);log.appendChild(b)
 });
 command(ui.finished?'Retour au score':'Continuer',closeDialog);
 if(!ui.finished){
  const restartBtn=command('Recommencer la série',restart,true);
  restartBtn.id='restart';restartBtn.insertAdjacentHTML('afterbegin',icon('resetIcon'))
 }
 openDialog('log')
}
function restart(){
 if(!modal.open||modal.dataset.view!=='log'||ui.finished)return;
 if(ui.log.length===0){round(words);return}
 panel.innerHTML='<h2 id="modalTitle">Recommencer ?</h2><p>Les cartes seront mélangées et les scores remis à zéro.</p>';
 command('Recommencer',()=>round(words));command('Continuer la partie',closeDialog,true);openDialog('reset')
}
scoreNow.onclick=showFinish;
$('#turn').onclick=flip;$('#scores').onclick=showLog;$('#close').onclick=closeDialog;
$('#scores').title='Mes réponses et nouvelle série';
$('#learn').onclick=()=>{if(usable())info(current())};
$('#last').onclick=()=>{if(usable())info(ui.log.at(-1)?.item)};
$('#sound').onclick=()=>{
 setOptions({sound:!options.sound});
 if(arm())effect('on')
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
for(const dialog of [modal,prefs])dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog===modal?closeDialog():prefs.close()
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||guide.open||modal.open||prefs.open||$('#album').open||$('#book').open)return;
 if(e.key==='Escape'){if(ui.trial&&!ui.drag){e.preventDefault();$('#backPrefs').click();}else release(null,true);return}
 if(ui.trial&&e.target.closest('#trialSheet,#trialHead'))return;
 if(!usable()||e.repeat)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();play(e.key==='ArrowRight'?1:0)}
 if(e.key.toLowerCase()==='i'&&!ui.trial)info(current());
 if((e.key===' '||e.key==='Enter')&&!e.target.closest('button')){e.preventDefault();flip()}
});
