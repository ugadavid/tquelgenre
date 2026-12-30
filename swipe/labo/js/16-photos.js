'use strict';
function souvenirLook(kind){
 return {kind,suit:worn||'classic',palette:options.palette,taken:laboClock.date()}
}
async function souvenirPNG({kind,suit,palette},mini=false){
 const orbit=kind==='surprise';
 const width=1710,height=1200;
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const sheet=mini?surface(456,320):surface(width,height),ctx=sheet.getContext('2d',{alpha:false});
 const scale=sheet.width/width;ctx.scale(scale,scale);
 const rad=x=>Math.PI*x/180;
 const load=async src=>{
  const image=new Image();image.src=src;await image.decode();
  if(!image.naturalWidth)throw Error('Illustration indisponible');
  return image
 };
 // Only self-contained vector features. No external images, camera or page capture.
 function vector(markup,definitions=''){
  const host=document.createElement('template');host.innerHTML=markup;
  const svg=host.content.firstElementChild;
  const [,,w,h]=svg.getAttribute('viewBox').split(' ').map(Number);
  svg.setAttribute('width',w*2);svg.setAttribute('height',h*2);
  svg.setAttribute('fill','none');svg.setAttribute('stroke','none');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
  svg.insertAdjacentHTML('afterbegin','<defs>'+definitions+'</defs>');
  svg.querySelector('.openEye')?.remove();
  return load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg)))
 }
 const defs=['pearl','pupil','cherry','peach','littleStar'].map(id=>document.getElementById(id).outerHTML).join('');
 const temp=document.createElement('template');temp.innerHTML=cameraArt;
 const gold=temp.content.querySelector('#tqGold').outerHTML;
 const classic=suit==='classic';
 const source=getComputedStyle(document.documentElement);
 function artwork(name){
  const value=source.getPropertyValue('--'+name).trim();
  const match=value.match(/^url\(["']?((?:assets\/(?:characters|costumes)\/[a-z0-9-]+\.webp|data:image\/webp;base64,[a-zA-Z0-9+/=]+))["']?\)$/);
  if(!match)throw Error('Tenue indisponible');
  return load(match[1])
 }
 const pair=classic?artwork('bubble'):null;
 // Reuse the game's own sockets, muzzle placement, costume geometry and colours.
 async function portrait(side){
  const dummy=document.createElement('span');dummy.innerHTML='<span class="toy"></span>';
  const {toy,poses,mouth}=mountFriend(dummy,side,features(suit,side));
  const eyes=toy.querySelector('.look svg');
  if(orbit){
   // Look towards the cockpit in the local coordinate system of each eye.
   for(const {node,c,s} of poses){
    const x=side?-22:22,y=-20;
    node.setAttribute('transform','translate('+(x*c+y*s)+' '+(y*c-x*s)+')')
   }
   eyes.insertAdjacentHTML('beforeend','<g transform="'+mouth+'"><ellipse rx="36" ry="43" fill="url(#cherry)" stroke="#79194e" stroke-width="4"/><path d="M-25 21Q-1-2 25 21Q1 56-25 21" fill="url(#peach)"/><path d="M-10 15Q-2 10 5 12" stroke="#ffa4c3" stroke-width="5"/></g>');
  }else{
   const smiles=toy.querySelectorAll('.emotion .laugh');
   eyes.append(smiles[0].parentNode,smiles[1]);
   eyes.querySelectorAll('.muzzle,.pout,.pucker').forEach(n=>n.remove());
  }
  const hue=side?'#51aeff':'#f35c9f';
  const shade=classic&&palette!=='bonbon'&&palette!=='minuit'?themes[palette][1+side]:null;
  const filter=shade?'hue-rotate('+shade.hue+') saturate('+shade.sat+') brightness('+shade.value+')':'none';
  const [image,expression,crown,lip]=await Promise.all([
   pair||artwork(suit+side),vector(eyes.outerHTML,defs),
   orbit?null:vector(crownArt.replace('currentColor',hue),gold),
   orbit?vector('<svg viewBox="0 0 700 700"><g transform="'+mouth+'">'+toy.querySelector('.muzzle').outerHTML+'</g></svg>',document.getElementById(side?'skyTint':'roseTint').outerHTML):null
  ]);
  const tile=surface(mini?220:800,mini?220:800),c=tile.getContext('2d');
  if(mini)c.scale(220/800,220/800);
  const pw=image.naturalWidth/(classic?2:1);
  function paint(){c.drawImage(image,classic?side*pw:0,0,pw,image.naturalHeight,0,0,800,800)}
  if(shade){
   c.save();c.filter=filter;paint();c.restore();
   const mask=new Path2D();
   for(const node of document.querySelectorAll((side?'#faceM':'#faceF')+' > *')){
    const p=new Path2D(node.getAttribute('d')||'');
    if(node.localName==='ellipse')p.ellipse(+node.getAttribute('cx'),+node.getAttribute('cy'),+node.getAttribute('rx'),+node.getAttribute('ry'),0,0,2*Math.PI);
    const m=node.transform.baseVal.numberOfItems?node.transform.baseVal.getItem(0).matrix:null;
    mask.addPath(p,m?{a:m.a,b:m.b,c:m.c,d:m.d,e:m.e,f:m.f}:{})
   }
   c.save();c.scale(800/700,800/700);c.clip(mask);c.resetTransform();if(mini)c.scale(220/800,220/800);paint();c.restore()
  }else paint();
  if(lip){
   // Cover the grin on the source art before adding the startled expression.
   c.save();c.filter=filter;c.drawImage(lip,0,0,800,800);c.restore()
  }
  c.drawImage(expression,0,0,800,800);
  return {tile,crown}
 }
 const [left,right,visitor,star]=await Promise.all([portrait(0),portrait(1),orbit?vector(craftArt.replace('class="pilotSmile"','class="pilotSmile" opacity="0"'),defs):vector(photobombArt,defs+gold),
  orbit?null:vector('<svg viewBox="0 0 90 90"><use href="#littleStar" width="90" height="90"/></svg>',defs),
  document.fonts.load('700 136px Nu')]);
 function stops(g,pairs){for(const [at,color] of pairs)g.addColorStop(at,color);return g}
 function roundBox(x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
 function shadow(size){ctx.shadowColor='#4b12484b';ctx.shadowBlur=size*scale;ctx.shadowOffsetY=size*.72*scale}
 ctx.imageSmoothingQuality='high';
 ctx.fillStyle=stops(ctx.createLinearGradient(0,0,width,height),[[0,'#fff'],[.54,'#fffcf2'],[1,'#fbf1ff']]);ctx.fillRect(0,0,width,height);
 // Same 1.425:1 print and 94% × 73% window as Fiesta, straightened for saving.
 const w=width*.94,h=height*.73;
 ctx.save();ctx.translate(width*.03,height*.04);
 ctx.beginPath();ctx.roundRect(0,0,w,h,w*.045);ctx.clip();
 if(orbit)drawEncounter();
 else{
  ctx.save();ctx.translate(w*.5,h*.86);ctx.scale(w*.657,h*1.011);
  ctx.fillStyle=stops(ctx.createRadialGradient(0,0,0,0,0,1),[[0,'#ffeca1'],[.32,'#ff9775'],[.6,'#d35cb5'],[.96,'#6934aa']]);ctx.fillRect(-2,-2,4,4);
  ctx.restore();ctx.save();ctx.translate(w*.5,h*.78);
  ctx.fillStyle=stops(ctx.createRadialGradient(0,0,0,0,0,w*.65),[[0,'#fff5c300'],[1,'#fff5c342']]);
  for(let a=6;a<366;a+=17){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,w,rad(a-90),rad(a-83));ctx.fill()}
  ctx.restore();
  for(const [side,{tile,crown}] of [left,right].entries()){
   const d=side?-1:1,s=w*.46;
   ctx.save();ctx.translate(w*(side?.76:.24),h*1.04-s*.15);ctx.rotate(rad(d*5));ctx.scale(1.04,1.04);
   ctx.translate(-s*.5,-s*.85);shadow(width*.009);ctx.drawImage(tile,0,0,s,s);
   ctx.translate(s*.5,-s*.01125);ctx.rotate(rad(-d*10));ctx.drawImage(crown,-s*.175,-s*.13125,s*.35,s*.2625);
   ctx.restore()
  }
  ctx.save();const v=w*.30;
  ctx.translate(w*.5,-h*.01-v*.04);ctx.rotate(rad(-9));shadow(width*.009);
  ctx.drawImage(visitor,-v*.5,0,v,v*214/240);ctx.restore();
 }
 ctx.restore();
 // Keep the text sharp and use the same embedded typeface even off line.
 function lettering(text,x,y,size,tilt,skew,ink){
  ctx.save();ctx.translate(x,y);ctx.rotate(rad(tilt));ctx.transform(1,0,Math.tan(rad(skew)),1,0,0);
  ctx.font='700 '+size+'px Nu';ctx.textAlign='center';ctx.textBaseline='alphabetic';
  if('letterSpacing' in ctx)ctx.letterSpacing=(-size*.05)+'px';
  const m=ctx.measureText(text),base=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
  ctx.fillStyle=ctx.strokeStyle=ink;ctx.lineWidth=size*.026;ctx.lineJoin='round';
  ctx.strokeText(text,0,base);ctx.fillText(text,0,base);ctx.restore()
 }
 if(orbit)orbitCaption();
 else{
  lettering('Sans faute !',width*.344,height*.882,width*.08,-2,-6,'#352051');
  ctx.save();ctx.translate(width*.735,height*.879);ctx.rotate(rad(3));
  roundBox(-265,-70,530,160,80,'#4c2b9b');
  roundBox(-265,-80,530,160,80,stops(ctx.createLinearGradient(-250,-80,250,80),[[0,'#7435ce'],[.55,'#9342ef'],[1,'#5f39d9']]));
  ctx.drawImage(star,-237,-66,132,132);lettering('16/16',66,0,width*.077,0,0,'#fff');ctx.restore();
 }
 // A second instant print, just as the two beams catch the passengers.
 function planet(x,y,r){
  ctx.save();ctx.translate(x,y);ctx.rotate(rad(-23));ctx.scale(r,r);
  function ring(from,to){
   ctx.beginPath();ctx.ellipse(0,0,1.66,.35,0,from,to);
   ctx.strokeStyle='#7d3e8b';ctx.lineWidth=.25;ctx.stroke();
   ctx.strokeStyle='#fff9bb';ctx.lineWidth=.15;ctx.stroke()
  }
  ring(Math.PI,2*Math.PI);
  ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);
  ctx.fillStyle=stops(ctx.createRadialGradient(-.36,-.56,.04,-.25,-.28,1.4),
   [[0,'#fff9ae'],[.42,'#ffb75c'],[.68,'#ff7765'],[.89,'#d33e87'],[1,'#ff98db']]);
  ctx.fill();ctx.strokeStyle='#fff1a7';ctx.lineWidth=.047;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,.76,rad(210),rad(263));ctx.lineWidth=.088;ctx.stroke();
  ring(0,Math.PI);ctx.restore()
 }
 function orbitCaption(){
  lettering('En orbite !',width*.342,height*.882,width*.084,-2,-6,'#31205c');
  ctx.save();ctx.translate(width*.735,height*.879);ctx.rotate(rad(3));
  roundBox(-265,-70,530,160,80,'#242470');
  roundBox(-265,-80,530,160,80,stops(ctx.createLinearGradient(-260,-72,212,80),[[0,'#207d9b'],[.54,'#4744ba'],[1,'#512db4']]));
  planet(-166,0,45);
  lettering('0/16',66,0,width*.077,0,0,'#fff');ctx.restore()
 }
 function drawEncounter(){
  const cx=w/2;
  const gradient=(y0,y1,colors)=>stops(ctx.createLinearGradient(0,y0,0,y1),colors);
  function glow(x,y,r,ink){
   ctx.fillStyle=stops(ctx.createRadialGradient(x,y,0,x,y,r),[[0,ink],[1,ink.slice(0,7)+'00']]);
   ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function glint(x,y,r,ink){
   ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.beginPath();
   ctx.moveTo(0,-1.23);
   for(let i=0;i<4;i++){ctx.quadraticCurveTo(.12,-.12,1.23,0);ctx.rotate(Math.PI/2)}
   ctx.fillStyle=ink;ctx.fill();ctx.restore()
  }
  ctx.fillStyle=gradient(0,h,[[0,'#101345'],[.34,'#38227c'],[.68,'#7448bc'],[.91,'#fb89a7'],[1,'#ffcf92']]);ctx.fillRect(0,0,w,h);
  glow(1280,48,495,'#0074e79c');glow(225,283,405,'#c149dd7a');
  glow(cx,554,594,'#2385ffb2');glow(cx,762,340,'#ff99877d');
  // Fixed sky so the saved image stays identical if opened twice.
  let seed=2982;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<184;i++){
   const x=random()*w,y=random()*h*.89,r=.8+random()*2;
   ctx.fillStyle=['#b8eeff','#ffdbb0','#ffffff','#b0bcff'][i%4];
   ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()
  }
  for(const [x,y,r] of [[85,241,14],[326,181,20],[451,89,13],[498,250,10],[1093,77,11],[1431,134,19],[1536,257,13],[1500,535,12],[713,634,12],[840,721,17],[954,533,10],[88,678,15]]){
   glow(x,y,r*3.1,'#a4f5ff84');glint(x,y,r,'#fff9cd')
  }
  planet(175,122,57);
  // A distant ridge below the two tractor beams.
  for(let i=0;i<3;i++){
   ctx.beginPath();ctx.moveTo(0,h);
   for(let x=0;x<w+90;x+=60+random()*54){
    ctx.lineTo(x,780+i*45-Math.pow((x-cx)/cx,2)*205-random()*64)
   }
   ctx.lineTo(w,h);ctx.fillStyle=['#6546a7','#382c89','#1e1c61'][i];ctx.fill()
  }
  for(let n=0;n<45;n++){
   const x=n*w/44,y=h-Math.pow((x-cx)/cx,4)*153-random()*17,r=20+random()*25+Math.abs(x-cx)*.10;
   ctx.fillStyle='#111544';ctx.beginPath();
   for(let k=0;k<3;k++){
    const t=y-k*r*.24,a=(28-5*k)*r/100;
    ctx.moveTo(x-a,t);ctx.lineTo(x,t-r*.6);ctx.lineTo(x+a,t)
   }
   ctx.fillRect(x-21,y-5,42,h-y+6);ctx.fill()
  }
  const gate=363;
  const people=[[left,372,531,534,16],[right,w-362,580,511,-21]];
  for(const [i,[,x,y,size]] of people.entries()){
   const d=i?-1:1,source=cx-d*16,base=gate+395;
   const dest=x-d*228;
   ctx.save();ctx.beginPath();
   ctx.moveTo(source-46,gate-29);ctx.lineTo(source+46,gate-29);
   ctx.lineTo(dest+505,base+197);ctx.lineTo(dest-505,base+197);ctx.closePath();
   ctx.fillStyle=gradient(gate,base+168,[[0,'#f3ffff'],[.13,'#6dfffbb5'],[.57,'#36e7ff73'],[.94,'#82faff12'],[1,'#96eeff00']]);
   ctx.fill();ctx.clip();
   for(let k=0;k<15;k++){
    const x2=dest+(random()-.5)*1000;
    ctx.beginPath();ctx.moveTo(source,gate);ctx.lineTo(x2,base+200);ctx.lineTo(x2-22,base+200);
    ctx.fillStyle=gradient(gate,base+200,[[0,'#ffffffe2'],[.4,'#aaffff48'],[1,'#ffffff00']]);ctx.fill()
   }
   ctx.restore();
   glow(x,y,362,'#80fcffbb');
   for(let k=0;k<8;k++){
    const tx=x+(random()-.5)*584,ty=y+140+random()*196;
    ctx.lineWidth=5;ctx.strokeStyle='#a5fffc80';ctx.beginPath();ctx.moveTo(tx,ty);
    ctx.lineTo(tx+d*32,ty-46);ctx.stroke()
   }
  }
  function hoop(x,y,r,angle,front){
   ctx.save();ctx.translate(x,y);ctx.rotate(rad(angle));
   ctx.lineCap='round';ctx.lineWidth=6;
   ctx.beginPath();ctx.ellipse(0,0,r,r*.18,0,front?0:Math.PI,front?Math.PI:2*Math.PI);
   ctx.shadowBlur=15*scale;ctx.shadowColor='#65fff9';ctx.strokeStyle='#86fffb';ctx.stroke();
   ctx.strokeStyle='#edffff';ctx.lineWidth=2;ctx.stroke();ctx.restore()
  }
  for(const [i,[{tile},x,y,size,tilt]] of people.entries()){
   const d=i?-1:1;
   const bands=[[x+d*32,y+80,size*.532,-d*10],[x-d*11,y+164,size*.49,-d*10]];
   for(const v of bands)hoop(...v,false);
   ctx.save();ctx.translate(x,y);ctx.rotate(rad(tilt));
   ctx.shadowColor='#91fff9';ctx.shadowBlur=31*scale;
   ctx.drawImage(tile,-size/2,-size/2,size,size);ctx.restore();
   for(const v of bands)hoop(...v,true);
   glint(x-d*220,y+142,16,'#fff');glint(x+d*172,y+186,11,'#fffada');
   glint(x+d*213,y-126,17,'#ffffc2')
  }
  glow(cx,gate,214,'#adfff2e5');
  ctx.save();ctx.translate(cx,198);ctx.rotate(rad(-3));
  ctx.shadowBlur=28*scale;ctx.shadowColor='#80fff9cc';ctx.drawImage(visitor,-252,-178,504,356);ctx.restore();
  // Same startled pilot and "Oups !" as the encounter.
  ctx.save();ctx.translate(1154,156);ctx.rotate(rad(6));
  shadow(18);roundBox(-137,-60,274,127,64,'#ac9ae8');ctx.shadowColor='transparent';
  roundBox(-137,-68,274,127,64,'#fff');
  ctx.fillStyle='white';ctx.fill(new Path2D('M-110 8Q-123 44-164 63Q-103 61-69 36Z'));
  lettering('Oups !',0,-2,73,0,-3,'#322050');ctx.restore()
 }

 return new Promise((resolve,reject)=>sheet.toBlob(blob=>{
  if(blob?.type==='image/png'&&blob.size>0)resolve(blob);
  else reject(Error('PNG indisponible'))
 },'image/png'))
}
const souvenirs=(()=>{
 const album=$('#album'),photo=$('#fiestaPrint'),save=$('#savePrint'),status=$('#photoStatus');
 const retry=$('#retryPrint'),placeholder=$('#printWait');
 const badge='<span class="medallion" aria-hidden="true">'+icon('photo')+'</span>';
 const trial=document.createElement('button');
 trial.id='trialPhoto';trial.type='button';trial.hidden=true;
 trial.innerHTML=badge+'<span>Photo<small>Souvenir</small></span>';
 trial.setAttribute('aria-label','Photo souvenir');trial.setAttribute('aria-haspopup','dialog');
 partyPads.append(trial);
 const fiestaAlt=photo.alt;
 const orbitAlt='La soucoupe soulève les deux mascottes dans ses rayons. Le pilote dit « Oups ! ». En orbite ! 0 sur 16.';
 let example=null,result=null,active=null,origin=null;
 const pilotTap=$('#pilotTap'),back=$('#pilotBack');
 pilotTap.onclick=()=>{
  if(pilotTap.hidden||active?.look.kind!=='perfect'||!album.open)return;
  origin=active.look;
  const look=scrapbook.pilot();scrapbook.caption(look);develop(look);
  back.focus({preventScroll:true})
 };
 back.onclick=()=>{
  if(!origin||!album.open)return;
  const look=origin;origin=null;scrapbook.caption(look);develop(look);
  $('#closePhoto').focus({preventScroll:true})
 };
 function forget(){
  const previous=active;active=null;
  $('#foilGlints').replaceChildren();$('#printFrame').getAnimations().forEach(a=>a.cancel());
  back.hidden=true;pilotTap.hidden=true;
  save.hidden=true;save.removeAttribute('href');photo.hidden=true;photo.removeAttribute('src');
  placeholder.hidden=false;retry.hidden=true;status.textContent='';
  if(!previous?.url)return;
  // Give the browser time to consume a download already requested on a phone.
  if(previous.requested)setTimeout(()=>URL.revokeObjectURL(previous.url),30000);
  else URL.revokeObjectURL(previous.url)
 }
 function filename({taken:when,kind,suit}){
  const values=[when.getFullYear(),when.getMonth()+1,when.getDate(),when.getHours(),when.getMinutes(),when.getSeconds()].map(x=>String(x).padStart(2,'0'));
  const tag=kind==='myth'?'Mythique-42-MBolo':kind==='legend'?'Legendaire-'+rareNo(rareIndex({kind,suit})):kind==='secret'?'Secrete-'+rareNo(rareIndex({kind,suit})):kind==='rare'?'Rare-'+rareNo(rareIndex({suit})):(kind==='surprise'?'0':'16')+'-sur-16';
  return 'TQuelGenre-'+tag+'-'+values.slice(0,3).join('')+'-'+values.slice(3).join('')+'.png'
 }
 async function develop(look){
  forget();
  album.dataset.kind=look.kind;back.hidden=!origin;
  photo.alt=specialLook(look)?specialData(look).alt:look.kind==='surprise'?orbitAlt:fiestaAlt;
  const ticket=active={look};status.textContent='Préparation de la photo…';
  try{
   const blob=await (look.kind==='myth'?mythPNG():look.kind==='legend'?goldPNG(look):specialLook(look)?rarePrintPNG(look):souvenirPNG(look));
   if(active!==ticket||!album.open)return;
   ticket.url=URL.createObjectURL(blob);
   photo.src=ticket.url;await photo.decode();
   if(active!==ticket||!album.open)return;
   if(photo.naturalWidth!==1710||photo.naturalHeight!==1200)throw Error('Format inattendu');
   save.download=filename(look);save.href=ticket.url;
   placeholder.hidden=true;photo.hidden=false;save.hidden=false;pilotTap.hidden=look.kind!=='perfect';
   if(look.kind==='legend')revealGold();
   status.textContent='PNG · 1 710 × 1 200 pixels';
  }catch(error){
   if(active!==ticket||!album.open)return;
   console.error('Photo souvenir',error);
   status.textContent='Impossible de préparer la photo. Tu peux réessayer.';
   retry.hidden=false
  }
 }
 function open(look){
  if(!look||album.open)return;
  if(ui.trial&&!scrapbook.visible()){if(!usable())return;friendship.touch();stopParty();stopDemo();resetFriends(true)}
  scrapbook.caption(look);
  origin=null;album.showModal();develop(look)
 }
 save.onclick=()=>{
  if(!active?.url)return;
  active.requested=true;
  status.textContent=matchMedia('(pointer:coarse)').matches?'Téléchargement demandé. Tu peux aussi faire un appui long sur la photo.':'Téléchargement demandé au navigateur.'
 };
 trial.onclick=()=>open(example);
 retry.onclick=()=>{if(active)develop(active.look)};
 $('#closePhoto').onclick=()=>album.close();
 album.addEventListener('close',()=>{if(!album.open){origin=null;forget()}});
 album.addEventListener('click',e=>{
  if(e.target!==album)return;
  const r=album.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)album.close()
 });
 return {
  preview(kind){
   example=souvenirLook(kind);scrapbook.keep('demo',example);trial.dataset.kind=kind;
   trial.title='Photo souvenir · '+milestones[kind].name;
   trial.hidden=false
  },
  clearPreview(){example=null;trial.hidden=true},
  view:open,
  record(kind){result=souvenirLook(kind);scrapbook.keep('play',result);return result},
  clearResult(){result=null},
  offer(){
   if(!result)return;
   const b=command('Photo souvenir',()=>open(result),true);
   b.id='winPhoto';b.dataset.kind=result.kind;b.setAttribute('aria-haspopup','dialog');b.insertAdjacentHTML('afterbegin',badge)
  }
 }
})();
function showParty(id,button=null){
 stopParty();resetFriends(true,!button);
 const m=milestones[id],dance=options.mascots==='float'&&!motion.matches;
 const duration=dance?m.duration:810;
 const show=celebration={id,button,dance,animations:[],crowns:[]};
 if(button&&(id==='perfect'||id==='surprise'))souvenirs.preview(id);
 if(button){button.classList.add('playing');button.setAttribute('aria-pressed','true')}
 const animate=(node,frames,length=duration,delay=0,easing='linear')=>{
  const a=node.animate(frames,{duration:length,delay,easing,fill:'both'});
  show.animations.push(a);return a
 };
 // The badge remains available on systems with reduced motion or hidden mascots.
 const banner=document.createElement('span');banner.id='partyBanner';
 banner.innerHTML='<svg viewBox="0 0 90 90"><use href="#littleStar"/></svg>'+(prefs.open?'Check':m.caption)+' !';
 party.replaceChildren(banner);party.hidden=false;
 field.classList.add('feting');
 if(id!=='surprise')scenery.accent(id);
 show.timer=setTimeout(()=>{if(celebration===show){stopParty();friendship.trySulk()}},duration);
 if(id==='surprise'||id==='perfect'){
  if(dance){
   const playFinale=id==='perfect'?perfectFinale:surpriseFinale;
   playFinale(show,animate,duration)
  }else{
   banner.className='quietFinale';
   banner.textContent=id==='perfect'?'16/16 · Bravo !':'À la renverse !'
  }
  return duration
 }
 if(!motion.matches)animate(banner,[
  {scale:'.65',opacity:0},{scale:'1.08',opacity:1,offset:.12},{scale:'1',opacity:1,offset:.21},
  {scale:'1',opacity:1,offset:.87},{scale:'.94',opacity:0}
 ]);
 if(!dance)return duration;
 const width=party.clientWidth,height=party.clientHeight;
 const mid=width/2,check=id==='5',danceStep=id==='10';
 const sprite=friends[0].toy.parentElement,size=sprite.offsetWidth,level=sprite.offsetTop;
 const leap=Math.max(0,Math.min(size*.31,level-size*.5-height*.145));
 const arc=Math.max(0,Math.min(size*.2,level-size*.5-height*(prefs.open ? .193 : .135)));
 const span=Math.min(size*.095,width*.25-size*.51);
 const gap=mid-sprite.offsetLeft-lanes[0].offsetLeft-size*(app.dataset.suit==='hiver' ? .369 : .425);
 // Each beat gives time, inward travel, height, bank, squash and paw angle.
 const jump=[
  [0,0,0,0,1,0],[.13,0,-.055*size,-5,.84,-23],[.25,4,leap*.66,4,1.08,17],
  [.4,7,leap,8,1,35],[.52,6,leap*.9,6,1,33],[.69,1,0,0,1.06,5],
  [.77,0,-.045*size,-4,.89,-15],[.9,0,4,2,1.02,6],[1,0,0,0,1,0]];
 const five=[
  [0,0,0,0,1,0],[.12,-span,-.03*size,-8,.9,-18],
  [.25,gap*.51,arc*.81,4,1.025,10],[.37,gap,arc,7,1,32],[.445,gap,arc,7,1,32],
  [.58,gap*.63,arc*.88,-7,1.015,21],[.74,2,0,-5,1.06,-6],
  [.82,0,-.03*size,2,.92,-10],[.93,0,4,0,1.025,5],[1,0,0,0,1,0]];
 const steps=[
  [0,0,0,0,1,0],[.08,0,-4,0,.91,-18],[.16,-span,arc,14,1.02,30],
  [.25,-span*.7,0,10,.95,-10],[.34,span,arc,-14,1.02,27],[.42,span*.7,0,-10,.95,-13],
  [.5,-span,arc,14,1.02,28],[.58,-span*.7,0,7,.95,-14],[.66,span,arc,-16,1.02,31],
  [.74,0,0,-7,.89,-23],[.83,0,leap,2,1.015,39],[.93,0,-1,0,.95,0],[1,0,0,0,1,0]];
 const track=check?five:danceStep?steps:jump;
 for(const {toy,side,front,back,poses} of friends){
  const node=toy.parentElement,sign=side?-1:1,hand=danceStep?1:sign;
  node.getAnimations().forEach(a=>a.cancel());
  toy.classList.add('tracking','watching','articulated','eager');
  // Settle the idle float during the flight so both inner paws land together.
  animate(toy,[{transform:getComputedStyle(toy).transform},{transform:'none',offset:.12},{transform:'none'}]);
  const beat=(fn)=>track.map(([offset,x,y,bank,squash,angle])=>({
    offset,easing:'cubic-bezier(.36,.03,.5,1)',transform:fn(x,y,bank,squash,angle,offset)
  }));
  animate(node,beat((x,y,bank,squash)=>'translate(-50%,-50%) translate('+hand*x+'px,'+(-y)+'px) rotate('+bank*hand+'deg) scale('+(1/Math.sqrt(squash))+','+squash+')'));
  animate(front,beat((x,y,bank,squash,angle)=>'rotate('+(sign*(angle-(danceStep?bank*sign:0)))+'deg)'));
  animate(back,beat((x,y,bank,squash,angle)=>'rotate('+(-sign*(angle+(danceStep?bank*sign:0)))+'deg)'));
  animate(lanes[side].querySelector('.orbit'),beat((x,y)=>'translateX(-50%) translateX('+hand*x+'px) scale('+clamp(1-y/size,.56,1.08)+')'));
  for(const {node:eye,c,s} of poses){
   animate(eye,beat((x,y,bank,scale,angle,t)=>{
    const hor=check?sign*16:danceStep?bank:0,ver=y>1?-11:1;
    return 'translate('+(hor*c+ver*s)+'px,'+(ver*c-hor*s)+'px)'
   }))
  }
 }
 // Paws meet directly on the seam. Fragments move outwards, then fall with gravity.
 const palette=['#ffe567','#fff','#ff78a2','#81fff2','#af90ff','white'];
 function accent(mark,x,y,w,color){
  const n=document.createElement('span');
  n.className='spark5';n.style.cssText='left:'+(x-w/2)+'px;top:'+(y-w/2)+'px;width:'+w+'px;height:'+w+'px;color:'+color;
  n.innerHTML=mark;party.append(n);return n
 }
 const flash='<svg viewBox="0 0 90 90"><use href="#littleStar"/></svg>';
 const music='<svg viewBox="0 0 32 32"><path d="M12 23V7l15-3v16M12 12l15-3" stroke-width="4"/><g fill="currentColor"><ellipse cx="8" cy="24" rx="5" ry="4"/><ellipse cx="23" cy="21" rx="5" ry="4"/></g></svg>';
 const hitY=level-arc-size*.05;
 if(check){
  const delay=duration*.36;
  const seal=accent(flash,mid,hitY,size*.31,'white');
  animate(seal,[{scale:0,rotate:'-55deg'},{scale:1.26,rotate:'10deg',offset:.27},{scale:.92,rotate:'0deg',offset:.56},{scale:0,rotate:'25deg'}],430,delay);
  for(let i=0;i<8;i++){
   const ray=accent('',mid,hitY,5,i%2?'white':'#fff885');
   ray.style.height=size*.11+'px';ray.style.borderRadius='8px';ray.style.background='currentColor';
   const out=r=>'rotate('+(i*45+19)+'deg) translateY('+(-r*size)+'px)';
   animate(ray,[{transform:out(.06),opacity:0},{transform:out(.23),opacity:1,offset:.36},{transform:out(.35),opacity:0}],390,delay)
  }
 }
 if(danceStep)for(let k=0;k<8;k++){
  const sign=k%2?-1:1,delay=50+k*133;
  const n=accent(music,mid+sign*width*(k%4<2?.1:.39),level+size*.1,size*.18,k%3?'#fff':'#ffe970');
  animate(n,[{transform:pose(0,0,-12,.3),opacity:0},{transform:pose(-sign*4,-size*.27,5,1.05),opacity:1,offset:.33},{transform:pose(sign*7,-size*.66,19,.9),opacity:0}],560,delay)
 }
 if(options.confetti){
  const count=check?18:22;
  for(let i=0;i<count;i++){
   const sign=i%2?-1:1;
   const from=check?mid:mid+sign*width*.25;
   const top=check?hitY:level+size*.18;
   const delay=check?duration*.37:duration*(.15+.09*Math.random());
   const life=Math.min(duration-delay,danceStep?940:580);
   const dot=accent(i%5===0?flash:'',from,top,i%5===0?clamp(size*.097,10,19):clamp(size*.047,5,10),palette[i%6]);
   if(i%5){dot.style.background='currentColor';dot.style.borderRadius=i%3?'2px':'50%';dot.style.height=i%3?'5px':dot.style.width}
   const dx=(Math.random()-.5)*Math.min(width*.7,size*1.9),dy=size*(1.2+Math.random()*.91);
   const gravity=dy+size*.25,roll=(Math.random()-.5)*960;
   animate(dot,Array.from({length:15},(_,j)=>{
    const t=j/14;
    return {transform:pose(dx*t,gravity*t*t-dy*t,roll*t,.74+.26*Math.cos(t*9)),opacity:Math.min(1,t*9,(1-t)*4)}
   }),life,delay)
  }
 }
 return duration
}
