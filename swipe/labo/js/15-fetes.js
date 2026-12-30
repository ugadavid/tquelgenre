'use strict';
// Count only recorded answers. The preview has no access to the score.
const milestones={
 3:{name:'Petit saut',caption:'3 de suite',duration:910},
 5:{name:'Check',caption:'5 de suite',duration:1150},
 10:{name:'Danse',caption:'10 de suite',duration:1590},
 perfect:{name:'Fiesta',caption:'Sans faute',duration:5480},
 surprise:{name:'Surprise',caption:'Tout faux',duration:4640}
};
function earnedParty(log,total){
 if(!log.length)return null;
 if(log.length===total&&log.every(entry=>entry.ok===false))return 'surprise';
 if(!log.at(-1).ok)return null;
 let streak=0;
 for(let i=log.length-1;i>=0&&log[i].ok;i--)streak++;
 if(streak===words.length&&streak===log.length&&log.length===total)return 'perfect';
 return [3,5,10].includes(streak)?String(streak):null
}
const partyMarks={
 surprise:'<path d="M5 19H37V32H5Z M3 13H39V20H3Z" fill="#ffffff"/><path d="M21 13C3 13 9-5 21 13C33-5 39 13 21 13Z" stroke="white" fill="none" stroke-width="3"/><path d="M21 13V32M5 21H37" stroke="#f363a0" stroke-width="3.5"/>',
 3:'<path d="M10 15 21 5l11 10M21 6v16M11 28q10 3 20 0" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 5:'<path d="m21 0 4 11 12-3-7 10 5 10-11-3-6 7-2-10-12-3 10-6Z"/>',
 10:'<path d="M15 24V7l18-4v18M15 12l18-4" fill="none" stroke="white" stroke-width="4"/><ellipse cx="11" cy="25" rx="6" ry="5"/><ellipse cx="29" cy="21" rx="6" ry="5"/>',
 perfect:'<path d="M5 24 2 7l10 7L21 2l9 12 10-7-4 17Z"/><path d="M7 28h28" stroke="white" stroke-width="3"/>'
};
for(const [id,m] of Object.entries(milestones)){
 const b=document.createElement('button');b.dataset.reward=id;
 b.innerHTML='<span class="medallion"><svg aria-hidden="true" viewBox="0 0 42 32">'+partyMarks[id]+'</svg></span><span>'+m.name+'<small>'+m.caption+'</small></span><svg class="playMark" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 2Q3 0 5 1L15 8 5 15Q3 16 3 14Z"/></svg>';
 b.setAttribute('aria-label','Aperçu de la fête · '+m.name+' · '+m.caption);
 b.onclick=()=>{
  if(!ui.trial||!usable())return;
  if(celebration?.button===b){stopParty();return}
  showParty(id,b);
  $('#live').textContent='Essai sans score. '+m.caption+' ! '+m.name+'.'
 };
 partyPads.append(b)
}
partySwitch.onclick=()=>{stopParty();setOptions({celebrate:!options.celebrate})};
function stopParty(){
 const show=celebration;if(!show)return;
 celebration=null;clearTimeout(show.timer);
 show.stopCue?.();
 for(const a of show.animations)a.cancel();
 for(const node of show.crowns)node.remove();
 if(show.dance)for(const {toy} of friends)toy.classList.remove('articulated','watching','eager','tracking');
 field.classList.remove('feting');party.replaceChildren();party.hidden=true;
 if(show.button){show.button.classList.remove('playing');show.button.removeAttribute('aria-pressed')}
}
const craftArt="<svg class=\"guest\" viewBox=\"0 0 320 226\" aria-hidden=\"true\">\n <defs>\n  <linearGradient id=\"tqDome\" x2=\"0\" y2=\"1\">\n   <stop stop-color=\"#deffff\"/><stop offset=\".27\" stop-color=\"#68efff\"/><stop offset=\"1\" stop-color=\"#5a51ca\"/>\n  </linearGradient>\n  <linearGradient id=\"tqBody\" x1=\"0\" y1=\"0\" x2=\".12\" y2=\"1\">\n   <stop stop-color=\"#ffefff\"/><stop offset=\".27\" stop-color=\"#dbbfff\"/><stop offset=\".54\" stop-color=\"#998aff\"/><stop offset=\"1\" stop-color=\"#6650df\"/>\n  </linearGradient>\n  <linearGradient id=\"tqRim\" x1=\".12\" y1=\"0\" x2=\".88\" y2=\"1\">\n   <stop stop-color=\"#f9feff\"/><stop offset=\".42\" stop-color=\"#9bfaff\"/><stop offset=\".78\" stop-color=\"#48d6ff\"/><stop offset=\"1\" stop-color=\"#86fdff\"/>\n  </linearGradient>\n  <radialGradient id=\"tqGreen\" cx=\".35\" cy=\".2\" r=\".82\">\n   <stop stop-color=\"#f1ff9d\"/><stop offset=\".5\" stop-color=\"#99f690\"/><stop offset=\".84\" stop-color=\"#3adf99\"/><stop offset=\"1\" stop-color=\"#33be99\"/>\n  </radialGradient>\n  <radialGradient id=\"tqBall\" cx=\".4\" cy=\".25\" r=\".72\">\n   <stop stop-color=\"#fff5a8\"/><stop offset=\".42\" stop-color=\"#ffcf4c\"/><stop offset=\"1\" stop-color=\"#ff7952\"/>\n  </radialGradient>\n  <path id=\"tqPort\" d=\"M-14 0a14 14 0 1 0 28 0 14 14 0 1 0-28 0\" fill=\"#373678\" stroke=\"#fff3ff\" stroke-width=\"2.6\"/>\n  <g id=\"tqLamps\"><circle r=\"9\" fill=\"url(#tqBall)\"/><circle cx=\"-2\" cy=\"-3\" r=\"3\" fill=\"#fff\"/></g>\n </defs>\n <!-- Glass canopy, then a tiny, startled pilot behind the controls. -->\n <path d=\"M65 136C58-24 261-24 255 136Z\" fill=\"url(#tqDome)\" stroke=\"#413887\" stroke-width=\"8\"/>\n <path d=\"M68 124C68-16 250-19 252 124\" stroke=\"#f0ffff\" stroke-width=\"6\"/>\n <g class=\"pilot\">\n  <g class=\"aerial\">\n   <path d=\"M160 73Q163 45 148 40\" stroke=\"#3d4984\" stroke-width=\"7\"/>\n   <circle cx=\"147\" cy=\"39\" r=\"12\" fill=\"url(#tqBall)\" stroke=\"#673565\" stroke-width=\"4\"/>\n   <circle cx=\"144\" cy=\"36\" r=\"4\" fill=\"#fff\"/>\n  </g>\n  <path d=\"M100 121C82 40 234 36 221 118Q222 161 160 160Q106 163 100 121Z\" fill=\"url(#tqGreen)\" stroke=\"#27587a\" stroke-width=\"6\"/>\n  <path d=\"M110 91Q122 68 150 69\" stroke=\"#fffbc4\" opacity=\".8\" stroke-width=\"6\"/>\n  <ellipse cx=\"117\" cy=\"120\" rx=\"11\" ry=\"6\" fill=\"#ff98a2\"/><ellipse cx=\"204\" cy=\"120\" rx=\"11\" ry=\"6\" fill=\"#ff98a2\"/>\n  <g class=\"pilotEyes\">\n   <ellipse cx=\"136\" cy=\"102\" rx=\"13\" ry=\"17\" fill=\"url(#pupil)\"/><ellipse cx=\"185\" cy=\"102\" rx=\"13\" ry=\"17\" fill=\"url(#pupil)\"/>\n   <g fill=\"#fff\"><circle cx=\"132\" cy=\"96\" r=\"5.6\"/><circle cx=\"181\" cy=\"96\" r=\"5.6\"/><circle cx=\"140\" cy=\"108\" r=\"2\"/><circle cx=\"189\" cy=\"108\" r=\"2\"/></g>\n  </g>\n  <path class=\"pilotSmile\" d=\"M150 118q10 13 21 0\" stroke=\"#303268\" stroke-width=\"5\"/>\n  <ellipse class=\"pilotOh\" cx=\"160\" cy=\"121\" rx=\"7\" ry=\"9\" fill=\"#3c2954\"/>\n </g>\n <path d=\"M85 86Q88 64 110 45M230 64l5 8\" stroke=\"white\" opacity=\".9\" stroke-width=\"9\"/>\n <path d=\"M94 133Q161 155 226 133\" stroke=\"#393478\" stroke-width=\"16\"/>\n <g fill=\"url(#tqGreen)\" stroke=\"#236781\" stroke-width=\"4\">\n  <ellipse cx=\"121\" cy=\"138\" rx=\"15\" ry=\"11\" transform=\"rotate(12 121 138)\"/><ellipse cx=\"201\" cy=\"138\" rx=\"15\" ry=\"11\" transform=\"rotate(-12 201 138)\"/>\n </g>\n <path d=\"M96 193Q95 224 160 222Q222 221 225 193\" fill=\"#48449e\" stroke=\"#363279\" stroke-width=\"5\"/>\n <ellipse class=\"thruster\" fill=\"url(#tqRim)\" cx=\"160\" cy=\"211\" rx=\"41\" ry=\"8\"/>\n <path d=\"M15 155Q51 115 83 119Q160 162 237 119Q274 115 305 155L294 178C264 222 56 222 26 178Z\" fill=\"url(#tqBody)\" stroke=\"#372975\" stroke-width=\"7\"/>\n <path d=\"M35 149Q56 129 78 132M253 134l13 6\" stroke=\"white\" stroke-width=\"7\"/>\n <path d=\"M30 170Q158 224 290 170\" stroke=\"#362f89\" stroke-width=\"18\" opacity=\".67\"/>\n <path d=\"M19 150C95 195 227 195 301 150C318 147 320 163 308 172C238 223 73 222 12 172C-1 162 3 147 19 150Z\" fill=\"url(#tqRim)\" stroke=\"#383282\" stroke-width=\"6\"/>\n <g transform=\"translate(52 180)\"><use href=\"#tqPort\"/><use class=\"lamp\" href=\"#tqLamps\"/></g>\n <g transform=\"translate(104 192)\"><use href=\"#tqPort\"/><use class=\"lamp\" href=\"#tqLamps\"/></g>\n <g transform=\"translate(160 197)\"><use href=\"#tqPort\"/><use class=\"lamp\" href=\"#tqLamps\"/></g>\n <g transform=\"translate(216 192)\"><use href=\"#tqPort\"/><use class=\"lamp\" href=\"#tqLamps\"/></g>\n <g transform=\"translate(268 180)\"><use href=\"#tqPort\"/><use class=\"lamp\" href=\"#tqLamps\"/></g>\n</svg>\n";
// A short curtain call. Only the completed result selects this scene.
// All movement is owned by the party, including the lights and the pupils.
// Both endings follow the animation clock. Never let a late audio unlock replay a finished scene.
function cueFinale(show,clock,id,atMs){
 if(!levelFor(id)||!arm())return;
 const ctx=audio,master=output;
 const active=()=>celebration===show&&!document.hidden&&output===master&&clock.playState==='running';
 clock.ready.then(async()=>{
  if(!active())return;
  if(ctx.state!=='running')await ctx.resume();
  if(!active()||ctx.state!=='running')return;
  const left=(atMs-clock.currentTime)/1000;
  if(left<-.05)return;
  const bus=channel(id);
  if(!bus)return;
  const latency=Math.min(.18,(ctx.baseLatency||0)+(ctx.outputLatency||0));
  const when=ctx.currentTime+Math.max(0,left-latency);
  const fade=ctx.createGain();
  fade.connect(bus);
  const source=effect(id,fade,when);
  if(!source){fade.disconnect();return}
  show.stopCue=()=>{
   const now=ctx.currentTime;
   fade.gain.setTargetAtTime(0,now,.004);
   source.stop(now<when?now:now+.024)
  };
  source.addEventListener('ended',()=>{fade.disconnect();show.stopCue=null},{once:true})
 }).catch(()=>{if(active())$('#audioNotice').hidden=false})
}
function surpriseFinale(show,animate,length){
 const w=party.clientWidth,h=party.clientHeight,cx=w/2;
 const craft=Math.min(w*.37,h*.48,242),ch=craft*226/320;
 const top=Math.max(h*.013,(h*.315-ch)*.78),mouthY=top+ch*.92;
 const dur=t=>t/length;
 const hold=steps=>steps.at(-1)[0]===length?steps:[...steps,[length,...steps.at(-1).slice(1)]];
 const ease='cubic-bezier(.36,.03,.44,1)';
 function track(node,steps,transform){
  animate(node,hold(steps).map(([t,...values])=>({offset:dur(t),easing:ease,transform:transform(...values)})))
 }
 function fade(node,steps){
  return animate(node,hold(steps).map(([t,opacity])=>({offset:dur(t),opacity})))
 }
 // The wide, second cone retraces the path back to each original lane.
 const lamps=['#9dfff9','#fff8b6','#dffeff'];
 const ship=document.createElement('div');
 ship.innerHTML=craftArt;
 const guest=ship.firstElementChild;
 guest.style.cssText='width:'+craft+'px;height:'+ch+'px;left:'+(cx-craft/2)+'px;top:'+top+'px';
 const beams=document.createElementNS('http://www.w3.org/2000/svg','svg');
 beams.classList.add('encounterLight');
 beams.setAttribute('viewBox','0 0 '+w+' '+h);
 beams.innerHTML='<defs><linearGradient id="tqBeam" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#95fff9" stop-opacity=".47"/><stop offset=".82" stop-color="#99eafe" stop-opacity=".18"/><stop offset="1" stop-color="#c5fbff" stop-opacity="0"/></linearGradient></defs>';
 const line=document.createElement('span');line.className='pilotLine';line.textContent='Oups !';
 line.style.cssText='left:'+(cx+craft*.27)+'px;top:'+(top+ch*.12)+'px;font-size:'+Math.min(25,craft*.164)+'px';
 party.replaceChildren(beams,guest,line);party.hidden=false;
 const query=selector=>guest.querySelector(selector);
 const placeShip=(a,b,r,s)=>pose(a*craft,b*ch,r,s);
 track(guest,[
  [0,1.12,-.32,-38,0],[180,.78,-.19,-21,.39],[515,-.09,.025,9,1.065],[765,0,0,-1,1],
  [1110,0,-.013,-4,1],[1470,0,0,4,1],[1710,0,.03,-5,1.04],[1830,0,.03,8,1.08],
  [1960,0,-.018,-9,1.03],[2080,0,.04,5,1.09],[2200,0,-.03,-2,.92],[2380,0,.005,0,1],
  [2840,-.016,0,-6,1],[3420,0,.035,3,1],[3700,.10,.045,10,1.03],[4130,-1.47,-.28,-35,.06],[4180,-1.5,-.35,-35,0],[length,0,0,0,0]
 ],placeShip);
 const pilot=query('.pilot'),eyes=query('.pilotEyes');
 track(pilot,[[0,0,0],[620,0,0],[900,-9,-5],[1260,8,6],[1620,0,0],[1970,0,13],[2190,-2,-9],[2590,-9,-7],[3210,7,5],[3780,0,0]],(dx,r)=>'translateX('+dx+'%) rotate('+r+'deg)');
 track(eyes,[[0,1],[655,1],[732,.05],[802,1],[1710,1],[1820,.08],[2040,.08],[2160,1.18],[2560,1.05],[3440,1],[3520,.03],[3600,1]],s=>'scaleY('+s+')');
 fade(query('.pilotSmile'),[[0,1],[1990,1],[2040,0],[3480,0],[3560,1]]);
 fade(query('.pilotOh'),[[0,0],[1990,0],[2040,1],[3480,1],[3560,0]]);
 track(query('.aerial'),[[0,10],[525,-32],[735,9],[900,0],[1620,0],[1900,36],[2180,-40],[2400,23],[2670,0],[3770,0],[4070,50]],r=>'rotate('+r+'deg)');
 guest.querySelectorAll('.lamp').forEach((lamp,k)=>{
  animate(lamp,Array.from({length:42},(_,n)=>({opacity:((n+k)%5)<2?1:.27})),4100)
 });
 fade(line,[[0,0],[2610,0],[2680,1],[3470,1],[3640,0]]);
 track(line,[[0,0,-15],[2610,0,-15],[2790,1.11,9],[2910,1,5],[3480,1,-3],[3640,0,9]],(s,r)=>'rotate('+r+'deg) scale('+s+')');
 // Only the first beam pulls them in. The two pops land at 1620 and 1730 ms.
 const beamOn=670;
 const beamClock=fade(beams,[[0,0],[beamOn,0],[830,1],[1630,1],[1770,0],[2050,0],[2150,1],[2480,1],[2630,0]]);
 cueFinale(show,beamClock,'saucer',beamOn);
 for(const {toy,side,front,back,poses} of friends){
  const lane=lanes[side],sprite=toy.parentElement,d=side?-1:1;
  const startX=lane.offsetLeft+sprite.offsetLeft,homeY=sprite.offsetTop,size=sprite.offsetWidth;
  const dx=cx-startX-d*craft*.045,dy=mouthY-homeY;
  const landingY=Math.min(h*.54,ui.trial?deck.offsetTop-size*.455:h*.61);
  const fall=landingY-homeY,lag=side*110;
  const sky=document.createElement('span');sky.className='encounterSky';sky.setAttribute('aria-hidden','true');
  const skyWidth=180*lane.clientWidth/Math.max(h,1);
  if(options.decor)sky.innerHTML='<svg viewBox="0 0 '+skyWidth+' 180">'+Array.from({length:28},(_,n)=>{
   const x=((n*43+11+side*7)%95+2)*skyWidth/100,y=(n*n*17+n*7+14+side*23)%160+5;
   return n%6?'<circle cx="'+x+'" cy="'+y+'" r="'+(.32+(n%3)*.17)+'" fill="#fffe"/>':'<path d="M'+x+' '+y+'l.6 2 1.8.6-1.8.6-.6 2-.6-2-1.8-.6 1.8-.6Z" fill="#fff"/>';
  }).join('')+'</svg>';
  lane.insertBefore(sky,sprite);show.crowns.push(sky);
  fade(sky,[[0,0],[570,1],[3750,1],[4400,0]]);
  for(const label of lane.querySelectorAll('.title,.testResult'))fade(label,[[0,1],[280,0],[3920,0],[4360,1]]);
  fade(lane.querySelector('.orbit'),[[0,.2],[810,.2],[1540,0],[2200,0],[2680,.23],[3600,.23],[3940,.05],[4340,.2]]);
  const bottom=Math.min(h*.92,homeY+size*.7),r=Math.min(w*.222,size*.6);
  const origin=cx-d*craft*.035,bx=clamp(startX-d*size*.04,r+1,w-r-1);
  const cone=document.createElementNS(beams.namespaceURI,'path');
  cone.setAttribute('d','M'+(origin-craft*.05)+' '+mouthY+'L'+(bx-r)+' '+bottom+'Q'+bx+' '+(bottom+r*.35)+' '+(bx+r)+' '+bottom+'L'+(origin+craft*.05)+' '+mouthY+'Z');
  cone.setAttribute('fill','url(#tqBeam)');beams.append(cone);
  for(let n=0;n<3;n++){
   const hoop=document.createElementNS(beams.namespaceURI,'ellipse');
   hoop.setAttribute('rx',r*.81);hoop.setAttribute('ry',r*.14);hoop.setAttribute('stroke',lamps[n]);hoop.setAttribute('stroke-width',Math.max(1.3,size*.011));beams.append(hoop);
   const ring=p=>'translate('+(origin+(bx-origin)*p)+'px,'+(mouthY+(bottom-mouthY)*p)+'px) scale('+(.16+p*.84)+')';
   const glide=(node,from,delay,life)=>animate(node,[{transform:ring(from),opacity:0},{opacity:.83,offset:.21},{opacity:.61,offset:.74},{transform:ring(1-from),opacity:0}],life,delay,'ease-in-out');
   glide(hoop,1,680+n*206,614);
   const outward=hoop.cloneNode();beams.append(outward);
   glide(outward,0,2060+n*83,340);
  }
  sprite.getAnimations().forEach(a=>a.cancel());
  toy.classList.add('tracking','watching','articulated');
  animate(toy,[{transform:getComputedStyle(toy).transform},{transform:'none',offset:.09},{transform:'none',offset:.96},{transform:getComputedStyle(toy).transform}]);
  // Coordinates use each lane's own origin. Guardians return to the same side.
  const path=[
   [0,0,0,0,1,1],[440,0,0,-7,1,1],[770,0,0,12,1,1],
   [960+lag,-.055*size*d,.055*size,-9,1.06,.87],
   [1240+lag,dx*.29,dy*.16,-15,.94,1.12],[1530+lag,dx*.87,dy*.83,24,.34,.65],
   [1620+lag,dx,dy,32,0,0],[2090+lag,dx,dy,149,0,0],
   [2330+lag,dx*.67,dy*.83,160,.48,.65],[2560+lag,0,fall,188,1.03,.82],
   [2720+lag,0,fall-size*.087,168,.91,1.04],[2900+lag,0,fall,183,.98,.92],
   [3130+lag,0,fall,176,.96,.96],[3400+lag,0,fall,184,.96,.96],
   [3660+lag,0,fall+size*.04,168,1.05,.82],[3910+lag,0,fall-size*.13,265,.9,.95],
   [4160+lag,0,0,363,1.09,.86],[4300+lag,0,-size*.036,356,.97,1.04],[4490+lag,0,0,360,1,1]
  ];
  track(sprite,path,(x,y,a,sx,sy)=>'translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate('+a*d+'deg) scale('+sx+','+sy+')');
  const arms=[[0,0],[800,-14],[1020,28],[1190,-20],[1370,25],[1600,0],[2180,0],[2500,43],[2700,-15],[2920,39],[3090,-15],[3280,40],[3440,-8],[3700,14],[3970,37],[4220,-8],[4470,0]];
  for(const paw of [front,back])track(paw,arms,r=>'rotate('+(r*d*(paw===front?1:-1))+'deg)');
  for(const {node,c,s} of poses)track(node,[[0,0,0],[360,20,2],[680,22,-18],[1420,16,-24],[2110,0,0],[2560,-20,17],[3010,-20,17],[3230,-27,0],[3490,-27,0],[3810,0,0],[4240,21,0],[4540,0,0]],(x,y)=>'translate('+(x*d*c+y*s)+'px,'+(y*c-x*d*s)+'px)');
  const blink=[[0,0],[971,0],[1110,1],[1670,1],[2150,1],[2760,1],[3020,0]];
  for(const lip of toy.querySelectorAll('.emotion .muzzle,.emotion .pout'))fade(lip,blink);
  const daze=toy.querySelector('.daze');
  fade(daze,[[0,0],[2430+lag,0],[2510+lag,1],[2930+lag,1],[3020+lag,0]]);
  fade(daze.querySelector('.crown'),[[0,0],[length,0]]);
  for(const spiral of daze.querySelectorAll('.spiral'))animate(spiral,[{transform:'rotate(0)'},{transform:'rotate(465deg)'}],630,2410+lag);
  if(options.confetti)for(let k=0;k<5;k++){
   const star=document.createElement('span'),diam=clamp(size*.112,10,24),a=(k/4-.5)*2.65;
   star.className='spark5';star.innerHTML='<svg viewBox="0 0 90 90"><use href="#littleStar"/></svg>';
   star.style.cssText='width:'+diam+'px;height:'+diam+'px;left:'+(startX-diam/2)+'px;top:'+(landingY-diam/2)+'px';
   party.append(star);
   animate(star,[{transform:pose(0,0,0,0),opacity:0},{transform:pose(Math.sin(a)*size*.54,-Math.cos(a)*size*.51,92,1.28),offset:.39,opacity:1},{transform:pose(Math.sin(a)*size*.64,-Math.cos(a)*size*.6+size*.1,165,.22),opacity:0}],562,2490+lag+k*23)
  }
 }
}
const cameraArt="<svg class=\"instantCam\" viewBox=\"0 0 300 208\" aria-hidden=\"true\"><defs><linearGradient id=\"tqEnamel\" x1=\".2\" y1=\"0\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5c3\"/><stop offset=\".18\" stop-color=\"#fff\"/><stop offset=\".65\" stop-color=\"#ffe4c3\"/><stop offset=\"1\" stop-color=\"#ffb57d\"/></linearGradient><linearGradient id=\"tqRoyal\" x1=\"0\" x2=\".25\" y1=\"0\" y2=\"1\"><stop stop-color=\"#edc6ff\"/><stop offset=\".22\" stop-color=\"#9f80ff\"/><stop offset=\".64\" stop-color=\"#7849d9\"/><stop offset=\"1\" stop-color=\"#412889\"/></linearGradient><linearGradient id=\"tqGold\" x1=\".1\" x2=\".7\" y2=\"1\"><stop stop-color=\"#ffffd2\"/><stop offset=\".25\" stop-color=\"#ffe570\"/><stop offset=\".56\" stop-color=\"#ffad29\"/><stop offset=\".73\" stop-color=\"#fff394\"/><stop offset=\"1\" stop-color=\"#ff8d15\"/></linearGradient><radialGradient id=\"tqLens\" cx=\".28\" cy=\".18\" r=\".89\"><stop stop-color=\"#b3fffb\"/><stop offset=\".16\" stop-color=\"#2988ba\"/><stop offset=\".44\" stop-color=\"#3e2c96\"/><stop offset=\".74\" stop-color=\"#190e44\"/><stop offset=\"1\" stop-color=\"#6442a9\"/></radialGradient></defs><g stroke=\"#45246c\" stroke-width=\"7\"><rect x=\"37\" y=\"12\" width=\"48\" height=\"33\" rx=\"13\" fill=\"#ff5381\" class=\"shutter\"/><rect x=\"185\" y=\"6\" width=\"82\" height=\"58\" rx=\"13\" fill=\"url(#tqGold)\"/><rect x=\"196\" y=\"16\" width=\"59\" height=\"24\" rx=\"6\" fill=\"#ffffdd\" stroke=\"#f59b27\" stroke-width=\"3\"/><path d=\"M207 21v11m13-11v11m13-11v11m13-11v11\" stroke=\"#ffce72\" stroke-width=\"5\"/><rect x=\"12\" y=\"35\" width=\"276\" height=\"165\" rx=\"34\" fill=\"url(#tqEnamel)\"/><path d=\"M12 97h276v62q0 26-28 26H40q-28 0-28-26Z\" fill=\"url(#tqRoyal)\"/></g><path d=\"M26 70q0-22 26-22h40\" stroke=\"#fff\" stroke-width=\"9\"/><path d=\"M215 133h69\" stroke=\"#ff5981\" stroke-width=\"16\"/><path d=\"M215 148h69\" stroke=\"#ffcd53\" stroke-width=\"14\"/><path d=\"M215 162h64\" stroke=\"#60e9ef\" stroke-width=\"14\"/><rect x=\"226\" y=\"54\" width=\"41\" height=\"28\" rx=\"9\" stroke=\"#f2bc93\" stroke-width=\"5\" fill=\"#3c295a\"/><rect x=\"234\" y=\"60\" width=\"25\" height=\"14\" rx=\"5\" fill=\"url(#tqLens)\"/><circle cx=\"54\" cy=\"139\" r=\"20\" fill=\"#43245d\"/><circle cx=\"54\" cy=\"136\" r=\"14\" fill=\"#ff7197\" stroke=\"#fff0d6\" stroke-width=\"4\"/><circle class=\"timerLight\" cx=\"54\" cy=\"136\" r=\"12\" fill=\"#fff9ad\"/><circle cx=\"50\" cy=\"132\" r=\"4\" fill=\"white\"/><g class=\"optic\"><circle cx=\"150\" cy=\"117\" r=\"76\" fill=\"#492275\" opacity=\".53\"/><circle cx=\"150\" cy=\"109\" r=\"73\" fill=\"url(#tqGold)\" stroke=\"#482262\" stroke-width=\"6\"/><circle cx=\"150\" cy=\"109\" r=\"59\" fill=\"#1c1146\" stroke=\"#fff3ba\" stroke-width=\"4\"/><circle cx=\"150\" cy=\"109\" r=\"49\" fill=\"url(#tqLens)\" stroke=\"#8363b8\" stroke-width=\"3\"/><circle cx=\"150\" cy=\"109\" r=\"28\" fill=\"#161140\"/><path d=\"M116 132q29 37 66 0\" fill=\"#6765ed\" opacity=\".75\"/><ellipse cx=\"169\" cy=\"137\" rx=\"12\" ry=\"5\" fill=\"#96fcff\" transform=\"rotate(-23 169 137)\"/><circle cx=\"131\" cy=\"86\" r=\"13\" fill=\"white\"/><circle cx=\"150\" cy=\"98\" r=\"5\" fill=\"white\"/><path d=\"M181 65l3 13 12 4-12 3-3 13-4-13-12-3 12-4Z\" fill=\"#fff\"/></g></svg>";
const photobombArt="<svg class=\"intruder\" aria-hidden=\"true\" viewBox=\"0 0 240 214\"><defs><radialGradient id=\"tqLime\" cx=\".38\" cy=\".22\" r=\".8\"><stop stop-color=\"#f8ffc2\"/><stop offset=\".43\" stop-color=\"#b1ff81\"/><stop offset=\".76\" stop-color=\"#63ee8b\"/><stop offset=\"1\" stop-color=\"#36c8ae\"/></radialGradient></defs><g transform=\"translate(240 214) rotate(180)\" stroke=\"#283675\" stroke-width=\"6\"><path d=\"M89 164Q59 226 80 255H160Q175 210 151 163\" fill=\"#8153eb\"/><ellipse cx=\"120\" cy=\"188\" rx=\"52\" ry=\"17\" fill=\"#5737a7\"/><path class=\"springTip\" d=\"M120 71Q129 35 108 28\"/><circle cx=\"105\" cy=\"24\" r=\"15\" fill=\"url(#tqGold)\"/><circle cx=\"101\" cy=\"19\" r=\"5\" fill=\"white\" stroke=\"none\"/><path d=\"M22 128C14 17 227 17 218 128C209 212 33 212 22 128Z\" fill=\"url(#tqLime)\"/><path d=\"M52 84Q70 64 94 63\" stroke=\"#fffed9\" stroke-width=\"10\" opacity=\".86\"/><g stroke=\"none\" fill=\"#ff90ab\"><ellipse cx=\"51\" cy=\"145\" rx=\"16\" ry=\"9\"/><ellipse cx=\"189\" cy=\"145\" rx=\"16\" ry=\"9\"/></g><g fill=\"url(#pupil)\" stroke=\"none\"><ellipse cx=\"80\" cy=\"117\" rx=\"22\" ry=\"27\"/><circle cx=\"74\" cy=\"107\" r=\"8\" fill=\"white\"/><circle cx=\"88\" cy=\"122\" r=\"3\" fill=\"white\"/><g class=\"openEye\"><ellipse cx=\"160\" cy=\"117\" rx=\"22\" ry=\"27\"/><circle cx=\"154\" cy=\"107\" r=\"8\" fill=\"white\"/><circle cx=\"168\" cy=\"122\" r=\"3\" fill=\"white\"/></g></g><path class=\"winkEye\" d=\"M141 121Q156 93 181 116\" stroke=\"#25204c\" stroke-width=\"10\"/><path d=\"M95 143q23 10 50 0q-19 41-50 0\" fill=\"#372050\" stroke=\"#372050\"/><g class=\"tongue\"><path d=\"M108 153Q113 187 134 172Q141 165 135 151Q120 145 108 153Z\" fill=\"#ff7491\" stroke=\"#c23669\" stroke-width=\"3\"/><path d=\"M121 152l2 9\" stroke=\"#d64c6e\" stroke-width=\"4\"/></g><g fill=\"url(#tqLime)\"><path d=\"M24 205C-9 169 8 159 22 175C24 151 42 160 42 178C54 161 65 174 53 198Q44 215 24 205Z\"/><path d=\"M216 205C249 169 232 159 218 175C216 151 198 160 198 178C186 161 175 174 187 198Q196 215 216 205Z\"/></g></g></svg>";
const crownArt="<svg class=\"galaCrown\" viewBox=\"0 0 120 90\" aria-hidden=\"true\"><g stroke=\"#a95716\" stroke-width=\"3.5\" stroke-linejoin=\"round\" fill=\"url(#tqGold)\"><path d=\"M19 69L8 21Q37 58 60 11Q80 57 112 21L101 69Z\"/><rect x=\"15\" y=\"65\" width=\"90\" height=\"17\" rx=\"8\"/><circle cx=\"9\" cy=\"21\" r=\"7\"/><circle cx=\"111\" cy=\"21\" r=\"7\"/><circle cx=\"60\" cy=\"10\" r=\"8\"/><path d=\"M60 32l11 15-11 13-11-13Z\" stroke=\"#fffbce\" fill=\"currentColor\"/><circle cx=\"30\" cy=\"52\" r=\"5\" stroke=\"#fff8b7\" fill=\"#fff\"/><circle cx=\"90\" cy=\"52\" r=\"5\" stroke=\"#fff8b7\" fill=\"#fff\"/></g><path d=\"M24 71h56\" stroke=\"white\" stroke-width=\"4\"/></svg>";
// Only the 16/16 and its sandbox preview can call this choreography.
// Everything in the souvenir comes from the two dressed sprites and original vector art.
function perfectFinale(show,animate,length){
 const w=party.clientWidth,h=party.clientHeight,cx=w/2;
 const room=ui.trial?Math.min(deck.offsetTop,h):h;
 const camW=Math.min(w*.316,h*.4,215),camH=camW*208/300;
 const camY=Math.max(h*.025,(h*.315-camH)*.66);
 const picW=Math.min(w*.827,h*1.17,562),picH=picW/1.425;
 const picY=ui.trial?Math.max(h*.035,(room-picH)*.46):(h-picH)*.44;
 const ease='cubic-bezier(.36,.03,.44,1)';
 function sequence(el,property,frames,fn){
  const keys=frames.map(([t,...values])=>({offset:t/length,easing:ease,[property]:fn(...values)}));
  if(keys.at(-1).offset<1)keys.push({...keys.at(-1),offset:1});
  return animate(el,keys)
 }
 const move=(node,steps,transform=pose)=>sequence(node,'transform',steps,transform);
 const fade=(node,steps)=>sequence(node,'opacity',steps,x=>x);
 function part(parent,name,html=''){
  const n=document.createElement('span');n.className=name;n.innerHTML=html;parent.append(n);return n
 }
 function position(n,x,y,size){Object.assign(n.style,{left:x+'px',top:y+'px',width:size+'px'})}
 const star='<svg viewBox="0 0 90 90"><use href="#littleStar"/></svg>';
 party.replaceChildren();
 party.insertAdjacentHTML('beforeend',cameraArt);
 const cam=party.querySelector('.instantCam');
 position(cam,cx-camW/2,camY,camW);
 const picture=part(party,'keepsake','<span class="exposure"><i class="fan"></i></span><footer><b>Sans faute !</b><strong>'+star+'16/16</strong></footer>');
 position(picture,cx-picW/2,picY,picW);
 const photo=picture.querySelector('.exposure');
 // One short light sweep and a spring-loaded shutter.
 move(cam,[[0,0,-camH*.49,-22,0],[640,0,-camH*.49,-22,0],[967,0,camH*.05,8,1.12],
  [1160,0,0,-6,.96],[1350,0,0,3,1],[1760,0,0,-3,1],[1930,0,0,0,1.12],
  [2050,0,-camH*.06,0,.91],[2240,0,-camH*.2,6,0]]);
 const pressedAt=1930;
 const shutter=move(cam.querySelector('.shutter'),[[0,0],[1840,0],[pressedAt,15],[2070,0]],y=>'translateY('+y+'px)');
 cueFinale(show,shutter,'shutter',pressedAt-16);
 move(cam.querySelector('.optic'),[[0,0,1],[1200,0,1],[1540,-32,1.07],[1780,21,.96],[1950,0,1.12]],(a,s)=>'rotate('+a+'deg) scale('+s+')');
 fade(cam.querySelector('.timerLight'),[[0,0],[1080,0],[1140,1],[1280,0],[1390,0],[1470,1],[1610,0],[1740,0],[1840,1]]);
 const halo=part(part(party,'galaLight'),'galaFlare');
 const spread=Math.min(w*1.47,h*1.72);
 position(halo,cx-spread/2,camY+.55*camH-spread/2,spread);
 move(halo,[[0,0],[1840,0],[2010,1.18],[2340,1.28]],s=>'scale('+s+')');
 fade(halo,[[0,0],[1860,0],[1990,.97],[2100,.8],[2370,0]]);
 let handY,unitSize;
 for(const {toy,side,front,back,poses} of friends){
  const lane=lanes[side],sprite=toy.parentElement,d=side?-1:1;
  const x=lane.offsetLeft+sprite.offsetLeft,y=sprite.offsetTop,unit=sprite.offsetWidth;
  const size=Math.min(unit,w*.354,h*.416),scale=size/unit;
  const home=Math.min(h*.49,room-size*.44);
  const reach=cx-x-d*size*(app.dataset.suit==='hiver'?.369:.424);
  const gather=cx-x-d*w*.26;
  const rise=Math.min(.09*h,size*.28);
  const top=home-y;
  const backdrop=part(lane,'galaBackdrop',options.decor?'<i></i><i></i>':'');
  backdrop.setAttribute('aria-hidden','true');show.crowns.push(backdrop);
  fade(backdrop,[[0,0],[469,1],[4950,1],[5400,0]]);
  backdrop.querySelectorAll('i').forEach((lamp,k)=>{
   const rotation=a=>'rotate('+a*d*(k?1:-1)+'deg)';
   move(lamp,[[0,-42],[598,17],[1140,-24],[1970,15],[3170,-16],[4380,24],[5310,-19]],rotation)
  });
  for(const label of lane.querySelectorAll('.title,.testResult'))fade(label,[[0,1],[230,0],[4970,0],[5400,1]]);
  fade(lane.querySelector('.orbit'),[[0,.2],[315,0],[4920,0],[5380,.2]]);
  // Photograph the exact current costume. The eye clips stay in the original SVG.
  const portrait=part(photo,'toy portrait '+(side?'rightStar':'leftStar'));
  for(const key of ['--look','--hue','--sat','--value'])portrait.style.setProperty(key,lane.style.getPropertyValue(key));
  for(const layer of ['skin','look','emotion']){
   const copy=toy.querySelector('.'+layer).cloneNode(true);
   copy.querySelectorAll('defs').forEach(n=>n.remove());portrait.append(copy)
  }
  portrait.insertAdjacentHTML('beforeend',crownArt);
  const tilt=r=>'rotate('+(d*r)+'deg)';
  move(portrait.querySelector('.galaCrown'),[[0,-12],[3230,-12],[3480,-34],[3650,-4],[3880,-15],[4110,-10]],tilt);
  move(portrait,[[0,0,6,1],[3260,0,6,1],[3420,3,8,.95],[3610,-4,-11,1.03],[3870,1,-6,.98],[4130,0,5,1.04],[4550,0,2,1.03]],
   (y,r,s)=>'translateY('+y+'%) '+tilt(r)+' scale('+s+')');
  for(const n of portrait.querySelectorAll('.muzzle,.pout'))fade(n,[[0,0],[3310,0],[3380,1],[3820,1],[3930,0]]);
  for(const n of portrait.querySelectorAll('.laugh'))fade(n,[[0,0],[3870,0],[4020,1]]);
  const irises=portrait.querySelectorAll('.iris');
  for(const [j,{node,c,s}] of poses.entries()){
   const glance=(u,v)=>'translate('+(u*d*c+v*s)+'px,'+(v*c-u*d*s)+'px)';
   move(irises[j],[[0,0,0],[3170+side*100,0,0],[3390+side*100,24,-19],[3950,24,-19],[4260,0,0]],glance);
   move(node,[[0,0,0],[216,18,0],[736,19,0],[972,17,-20],[1382,17,-20],[1730,0,0],[length,0,0]],glance)
  }
  // The actual pair meets in the middle, then strikes a pose.
  sprite.getAnimations().forEach(a=>a.cancel());
  toy.classList.add('tracking','watching','articulated','eager');
  const idle=getComputedStyle(toy).transform;
  animate(toy,[{transform:idle},{transform:'none',offset:.065},{transform:'none',offset:.93},{transform:idle}]);
  move(sprite,[
   [0,0,0,0,1,1],[176,-size*.025*d,top*.2+size*.048,-8,1,.87],
   [465,reach,top-rise*.51,7,scale,1],[580,reach,top-rise*.51,7,scale,1],
   [839,gather,top+size*.039,-10,scale,.91],[1060,gather,top-size*.03,4,scale,1.05],
   [1220,gather,top,-5,scale,1],[1520,gather,top,9,scale,1],[1810,gather,top+size*.047,-6,scale,.88],
   [2000,gather,top-size*.052,8,scale,1.06],[2190,gather,top,3,scale,1],
   [4610,gather,top,3,scale,1],[4860,gather,top+size*.082,1,scale,.86],
   [5120,0,-rise*.39,-10,1,1.03],[5330,0,size*.038,3,1,.94],[length,0,0,0,1,1]
  ],(dx,dy,r,z,s)=>'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) rotate('+r*d+'deg) scale('+(z/Math.sqrt(s))+','+(z*s)+')');
  fade(sprite,[[0,1],[1970,1],[2160,0],[4970,0],[5170,1]]);
  const beats=[[0,0],[160,-20],[460,31],[580,31],[816,-16],[1100,19],[1280,6],[1500,32],[1720,9],[1950,31],[4860,12],[5090,33],[5330,-7],[length,0]];
  move(front,beats,tilt);move(back,beats,r=>tilt(-r));
  toy.insertAdjacentHTML('beforeend',crownArt);
  const jewel=toy.querySelector('.galaCrown');show.crowns.push(jewel);
  move(jewel,[[0,0,-84,0],[520,0,-84,0],[784,-39,-12,1.14],[1000,0,-19,1],[1390,-9,4,1],[1760,0,-15,1],[2120,0,-15,1],[4780,0,-15,1],[5180,-12,8,1],[5420,-21,-19,0]],(v,r,s)=>'translateY('+v+'%) '+tilt(r)+' scale('+s+')');
  if(!side){unitSize=size;handY=home-rise*.51-size*.05}
 }
 const seal=part(party,'spark5',star),diam=unitSize*.41;
 position(seal,cx-diam/2,handY-diam/2,diam);seal.style.height=diam+'px';
 move(seal,[[0,0,0],[408,0,-58],[589,1.35,12],[824,0,40]],(s,r)=>'rotate('+r+'deg) scale('+s+')');
 // The print settles, then the third guest makes a belated entrance.
 move(picture,[[0,0,0,0,0],[1990,0,camY-picY-picH*.36,7,0],
  [2310,0,picH*.042,-8,1.065],[2510,0,0,-2,.983],[2740,0,0,-4,1],
  [3280,0,0,-4,1],[3510,0,0,4,.98],[3850,0,0,-3,1],[4150,0,0,-2,1.025],
  [4660,0,0,-4,1],[4860,0,-picH*.018,-6,1.027],[5250,0,picH*.35,12,0]]);
 const gloss=part(photo,'gloss');
 move(gloss,[[0,-45],[2370,-45],[2970,45]],x=>'translateX('+x+'%)');
 photo.insertAdjacentHTML('beforeend',photobombArt);
 const tip=photo.querySelector('.intruder');
 move(tip,[[0,-113,-24],[2840,-113,-24],[3030,-57,-14],[3120,-64,-11],[3360,8,6],[3540,-6,-6],[3770,-1,6],[4190,-4,-9],[4770,-2,5]],
  (y,a)=>'translateY('+y+'%) rotate('+a+'deg)');
 const wink=[[0,0],[3760,0],[3850,1],[4300,1],[4400,0]];
 fade(tip.querySelector('.openEye'),wink.map(([t,v])=>[t,1-v]));
 fade(tip.querySelector('.winkEye'),wink);
 move(tip.querySelector('.tongue'),[[0,0],[3550,0],[3750,1.3],[3880,.94],[4110,1.1],[4490,1],[4630,0]],s=>'scaleY('+s+')');
 if(!options.confetti)return;
 const colors=['#ffb833','#fff8a0','#fff','#76f7f3','#ff7baf','#e3b1ff'];
 for(let i=0;i<48;i++){
  const burst=i<14,d=i%2?1:-1,unit=unitSize;
  const width=clamp(unit*(i%4?.054:.121),5,24);
  const piece=part(party,'spark5',i%4?'':star);
  if(i%4)Object.assign(piece.style,{background:colors[i%6],borderRadius:i%3?'2px':'50%'});
  piece.style.height=width*(i%3&&i%4?.6:1)+'px';
  const baseX=burst?cx:cx+d*w*.43,baseY=burst?handY:h*.73;
  position(piece,baseX-width*.5,baseY-width*.5,width);
  const dist=burst?unit*.7:w*.38,dx=(Math.random()-.2)*dist*(burst?d:-d);
  const jump=burst?unit*(.45+Math.random()):h*(1.9+Math.random()*.93);
  const gravity=jump+(burst?unit*.45:h*.25),turn=(Math.random()-.5)*960;
  animate(piece,Array.from({length:17},(_,j)=>{
   const u=j/16;
   return {transform:pose(dx*u,gravity*u*u-jump*u,turn*u,.82+.18*Math.cos(11*u)),opacity:Math.min(1,u*7,4*(1-u))}
  }),burst?700:1390+i*19,burst?436:2020+(i%12)*82)
 }
}
// Freeze only the appearance, never the score, history or display size. The
// asynchronous PNG render can run after the stage and its SVGs have gone away.
