'use strict';
const welcomeTour=(()=>{
 const box=$('#welcome'),go=$('#wGo'),form=$('#wForm'),input=$('#wName'),banner=$('#wBanner'),title=$('#wTitle'),word=$('#wWord'),sound=$('#wSound');
 const seen='tquelgenre.swipe.labo.bienvenue.v1';
 const actors=[$('#wPlume'),$('#wBulle')].map((el,i)=>({...mountFriend(el,i,null,'welcomeSocket'),el,sign:el.querySelector('b')}));
 const ant=$('#wMiette'),tiny=$('#wTiny'),placard=$('#wPlacard'),claim=$('#wClaim');
 const entry=6900,extra=8800,storyEnd=16300+extra;
 const steps=[0,1250,2380,3340,5100,6250,entry+950,entry+3100,entry+5000,entry+7100,...[7950,9250,10800,12500,14200,16300].map(t=>t+extra)];
 let phase,frame,elapsed=0,stamp=0,muted=false,bus,guest='',slow=false;
 const ease=(t,a,b)=>soft(t,a,b);
 const pulse=(t,a,b,c,d)=>ease(t,a,b)-ease(t,c,d);
 function text(el,value){if(el.textContent!==value)el.textContent=value}
 function disconnect(){bus?.disconnect();bus=null}
 function music(){
  disconnect();
  if(muted||!arm())return;
  bus=audio.createGain();bus.gain.value=.64;bus.connect(output);
  // A short original celesta and pizzicato duet, timed to the two actors.
  const at=audio.currentTime,finish=phase==='fall';
  function cue(ms,f,to,dur,vol,type='sine'){
   if(phase==='story'&&ms>=entry)ms+=extra;
   if(ms>=elapsed)note(f,to,dur,(ms-elapsed)/1000,vol,type,bus,at)
  }
  if(finish){
   cue(80,588,588,.42,.08);cue(280,882,882,.6,.07);
   cue(1150,600,108,.42,.075,'triangle');cue(1570,170,54,.24,.14);cue(2460,335,829,.21,.068);return
  }
  if(phase!=='story')return;
  const phrases=[[72,76,79,83,81,79,0,74],[69,72,76,79,77,0,74,71],[67,74,76,71,72,0,69,74],[76,79,83,86,84,79,76,72]];
  phrases.flat().forEach((m,j)=>{
   const ms=120+j*465;
   if(!m)return;
   const f=440*2**((m-69)/12);
   cue(ms,f,f,.38,.034);cue(ms,f*2.01,f*2,.115,.009);
   if(j%2===0){const bass=[131,110,98,131][Math.floor(j/8)];cue(ms,bass,bass*.99,.28,.044,'triangle')}
  });
  for(let i=0;i<8;i++)cue(2330+i*113,220+45*(i%2),68,.09,.07,'triangle');
  cue(3290,265,54,.21,.19);cue(3400,120,670,.26,.1);
  for(const ms of [4280,5460,7140,9940,13570])cue(ms,325,659,.135,.06,'triangle')
 }
 function draw(t){
  const story=phase==='story',last=phase==='fall'||phase==='done',ask=phase==='ask';
  // Suspendre le duo à la fin des présentations pendant l’intervention de Miette.
  const u=story?t-entry:-1,interrupting=u>=0&&u<extra;
  if(u>=0)t-=Math.min(u,extra);
  const attention=pulse(u,480,1000,8060,8720);
  ant.toggleAttribute('hidden',!(interrupting||ask||last));
  if(!ant.hasAttribute('hidden')){
   const pop=interrupting?pulse(u,0,410,8300,8780):1;
   const insist=pulse(u,560,780,810,1060)+pulse(u,6100,6350,6460,6800);
   const bow=last?pulse(t,2260,2490,2590,2850):0;
   tiny.setAttribute('transform','translate(240 '+(289+240*(1-pop)-23*insist)+') rotate('+(bow*21)+')');
   const change=ease(u,1920,2360);
   text(claim,interrupting&&change<.5?'ET MOI ?!':'Miette');
   placard.style.display=interrupting?'':'none';
   placard.setAttribute('transform','rotate('+(-4+8*change-4*insist)+') scale('+Math.abs(1-2*change)+' 1)');
  }
  const hit=pulse(t,3210,3300,3380,3610),run=ease(t,2260,3300),bounce=ease(t,3310,4130);
  const reach=pulse(t,7380,7930,8910,9490),flip=ease(t,9750,10150),protest=ease(t,13250,13850);
  const fall=last?ease(t,1090,1580):0,free=last?ease(t,2130,2690):0;
  let line='Une première rencontre';
  if(story)line=t<1170?'Il y a quelqu’un ?':t<2250?'« À toi ! »   « Non, à toi ! »':t<4120?'En même temps !':t<5370?'« Moi, c’est Plume ! »':t<7000?'« Et moi, c’est Bulle ! »':t<8700?'« Bulle ? C’est pour moi ! »':t<9950?'« Attends… »':t<11600?'On dit « une bulle ».':t<13550?'…':'« Je demande une mutation. »';
  if(interrupting)line=u<2140?'« ET MOI ?! »':u<4350?'« Ah oui… Et voici Miette. »':u<6100?'« Elle habite chez nous. »':'« Vous habitez chez moi. »';
  if(ask)line='Et toi, comment tu t’appelles ?';
  if(last)line=t<1090?'Le trio te souhaite…':t<2340?'Oups !':'« On joue ? »';
  text(title,line);
  word.hidden=!story||t<7000||t>=15800;
  if(!word.hidden){
   text(word,flip<.5?'bulle':'UNE bulle');word.classList.toggle('revealed',flip>=.5);
   word.style.transform='translateX('+(reach*65-63*ease(t,10400,11300))+'%) scaleX('+Math.abs(1-2*flip)+')'
  }
  banner.hidden=story||ask;
  if(!banner.hidden){
   banner.classList.toggle('long',guest.length>9);
   text(banner,guest?'Bienvenue chez nous, '+guest+' !':'Bienvenue chez nous !');
   banner.style.transform='translateY('+(-37*free)+'%) rotate('+(fall*30-32*free)+'deg)'
  }
  actors.forEach(({el,sign,toy,front,back,poses},i)=>{
   const dir=i?-1:1,peek=ease(t,i*480,610+i*480);
   const shove=pulse(t,1150+i*390,1260+i*390,1400+i*390,1690+i*390);
   const lunge=i?reach:0,defend=i?0:pulse(t,8530,8850,9180,9550);
   const glance=i?pulse(t,11550,11850,12200,12500):0;
   const settle=last&&i?fall-free:0;
   let x=i?58:6,y=0,r=dir*3;
   if(story){
    const from=-37+24*peek+8*shove;
    const left=from*(1-run)+18.6*run-12.6*bounce+10*(lunge+defend);
    x=i?64-left:left;
    y=-14*Math.abs(Math.sin(t*.015))*run*(1-run)*4-21*Math.sin(Math.PI*bounce)+7*hit;
    r=dir*(14*(1-run)-18*hit+7*Math.sin(t*.02)*run*(1-run)*4+9*lunge+defend*(13*Math.cos(t*.029)-7)-11*glance);
   }else if(last){y=settle*15-(i?15:0)*Math.sin(Math.PI*free);r=dir*(4+settle*16)}
   if(interrupting){
    const speak=i?pulse(u,4350,4600,5630,6050):pulse(u,2140,2380,3900,4280);
    r+=dir*(15*attention-12*speak);
    y-=6*speak+11*pulse(u,6100,6380,6420,6770);
   }
   el.style.left=x+'%';
   toy.style.transform='translateY('+y+'%) rotate('+r+'deg) scale('+(1+.14*(story?hit:settle))+','+(1-.2*(story?hit:settle))+')';
   const wave=story?shove+defend+lunge:ask?.3:last&&i?Math.sin(t*.015)*(1-free):0;
   front.style.transform='rotate('+dir*wave*34+'deg)';
   back.style.transform='rotate('+(-dir*wave*52)+'deg)';
   const dx=story?dir*(32*attention+27*(1-run)+25*pulse(t,6950,7250,11200,11600)+25*defend+28*pulse(t,12700,12880,13110,13340)):0;
   const dy=story?32*attention+39*glance-24*pulse(t,6930,7320,11100,11400):0;
   for(const {node,c,s} of poses)node.style.transform='translate('+(dx*c+dy*s)+'px,'+(dy*c-dx*s)+'px)';
   sign.hidden=story&&t<4150+i*1100;
   const requested=story&&i&&protest>=.5;
   sign.classList.toggle('request',!!requested);
   text(sign,requested?'Je demande une mutation.':i?'Bulle':'Plume');
   sign.style.transform='rotate('+(-dir*4)+'deg) scaleX('+(story&&i?Math.abs(1-2*protest):1)+')';
  })
 }
 function show(next){
  cancelAnimationFrame(frame);disconnect();phase=next;elapsed=0;stamp=laboClock.now();
  form.hidden=next!=='ask';go.hidden=!form.hidden;
  text(go,next==='ready'?'Faire connaissance':next==='done'?(ui.trial?'Retour chez MBolo':'Jouer !'):'Suite  ›');
  text($('#wSkip'),next==='done'?'Fermer':'Passer');
  if(next==='done')elapsed=3100;
  if(next==='fall'&&slow)return show('done')
  draw(elapsed);
  if(next==='story'||next==='fall'){if(!slow){music();frame=requestAnimationFrame(tick)}}
  if(next==='ask')input.focus({preventScroll:true})
 }
 function tick(now){
  if(!box.open)return;
  elapsed+=Math.max(0,now-stamp);stamp=now;
  if(phase==='story'&&elapsed>=storyEnd)return show('ask');
  if(phase==='fall'&&elapsed>=3120)return show('done');
  draw(elapsed);frame=requestAnimationFrame(tick)
 }
 function open(){
  if(box.open||$('dialog[open]'))return;
  interruptGesture();friendship.stop();input.value=guest='';
  slow=!friendship.canMove();muted=!options.sound||!options.mainLevel;
  sound.hidden=slow||muted;updateSound();box.showModal();show('ready');go.focus({preventScroll:true})
 }
 function updateSound(){text(sound,muted?'Son coupé':'Son activé');sound.setAttribute('aria-pressed',String(!muted))}
 sound.onclick=()=>{muted=!muted;updateSound();if(muted)disconnect();else if(!slow)music()};
 go.onclick=()=>{
  if(phase==='ready'){show('story');if(slow){elapsed=5100;draw(elapsed)}return}
  if(phase==='done'){box.close();return}
  if(phase==='fall')return show('done');
  const next=steps.find(n=>n>elapsed+120);
  if(!next||next>=storyEnd)return show('ask');
  elapsed=next;stamp=laboClock.now();draw(elapsed);if(!slow)music()
 };
 form.onsubmit=e=>{
  e.preventDefault();guest=Array.from(input.value.trim().replace(/[\u202a-\u202e\u2066-\u2069]/g,'')).slice(0,24).join('');
  input.value='';show('fall');go.focus({preventScroll:true})
 };
 $('#wSkip').onclick=()=>box.close();
 box.addEventListener('close',()=>{
  cancelAnimationFrame(frame);disconnect();guest=input.value=banner.textContent='';
  first=false;try{laboStorage.setItem(seen,'1')}catch{}
  if(!ui.trial)card.focus({preventScroll:true})
 });
 box.addEventListener('keydown',e=>e.stopPropagation());
 motion.addEventListener('change',()=>{
  if(box.open&&motion.matches){
   slow=true;cancelAnimationFrame(frame);disconnect();sound.hidden=true;
   if(phase==='fall')show('done')
  }
 });
 document.addEventListener('visibilitychange',()=>{
  if(!box.open)return;
  if(document.hidden){cancelAnimationFrame(frame);disconnect()}
  else if(!slow&&(phase==='story'||phase==='fall')){stamp=laboClock.now();frame=requestAnimationFrame(tick)}
 });
 $('#wReplay').onclick=open;
 let first=true;try{first=!laboStorage.getItem(seen)}catch{}
 if(location.hash==='#bienvenue')open();
 return {open,firstVisit:()=>first}
})();
