// ARCH-004 · Les temps ci-dessous sont ceux du lecteur (ms).
catalogue.push({
 id:'arch.equipage',group:'Archipel',title:'Capitaine Miette',ms:9800,cue:0,
 note:'Plume à la barre, Bulle à la voile… et qui arrive avec sa valise ? Surveille la visière !'
});

function equipageStudio(home,arrivee=false){
 envolStudio(home,true);
 const island=home.querySelector('.hIsland'),blue=home.querySelector('#hBulle'),pink=home.querySelector('#hPlume');
 const leaf=island.querySelector('.envolLeaf:last-child');
 function act(el,points){
   if(arrivee){const [,transform,opacity=1]=points.at(-1);Object.assign(el.style,{transform,opacity});return}
   const frames=points.map(([t,transform,opacity=1,easing='ease-in-out'])=>({offset:t/9800,transform,opacity,easing}));
   // Sans pose à zéro le navigateur interpolerait depuis le dessin visible.
   if(frames[0].offset>0)frames.unshift({...frames[0],offset:0});
   el.animate([...frames,{...frames.at(-1),offset:1}],{duration:9800,fill:'both'});
 }
 function layer(z,html){
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 500 240');
   svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;stroke:none;z-index:'+z;
   svg.innerHTML=html;
   island.append(svg);
   return id=>svg.querySelector('#'+id);
 }
 // Les deux personnages passent devant le mât et gardent leurs bras d’origine.
 pink.style.zIndex=blue.style.zIndex=3;
 const rig=layer(1,`
 <g transform="translate(408 147)">
 <g id="mat"><rect width="11" height="244" x="-6" y="-242" rx="5" fill="#824239"/>
 <path d="M-2 -237V-4" stroke="#ffc46d" stroke-width="4"/>
 <circle cy="-243" r="10" fill="#ffbc41" stroke="#b85135" stroke-width="3"/>
 <path fill="#f54975" d="M6 -239Q27 -247 59 -232L42 -222L58 -203Q25 -215 6 -207Z"/>
 <g transform="translate(-6 -229)"><g id="voile" stroke-linejoin="round">
 <path fill="#f9fcff" stroke="#5361ad" stroke-width="6" d="M0 0Q-86 94 -325 135Q-205 225 -4 150Z"/>
 <path fill="#42c6e7" d="M-48 48Q-120 116 -280 147Q-237 175 -171 175Q-80 126 -48 48"/>
 <path fill="#8de5fa" d="M-107 94Q-192 142 -267 148L-240 159Q-144 129 -107 94"/>
 <path fill="none" stroke="#f59d41" stroke-width="5" d="M-300 134Q-170 202 -9 145"/>
 <g transform="translate(-70 123) rotate(-12)"><path fill="#f24a6a" d="M0 23C-53 -18 -14 -26 0 -12C18 -29 49 -6 0 23"/>
 <path fill="#249b74" d="M0 -14L-22 -26L-6 -23L0 -35L5 -22L22 -26L8 -14Z"/>
 <path stroke="#fff4c4" stroke-width="4" stroke-linecap="round" d="M-11 -5v2M8 -5v2M0 6v2"/></g>
 </g></g></g></g>`);
 const front=layer(5,`
 <g transform="translate(114 167)"><g id="barre">
 <path stroke="#743356" stroke-width="14" d="M0 5V34"/>
 <g id="roue" stroke-linecap="round">
 ${Array.from({length:4},(_,i)=>'<g transform="rotate('+45*i+')"><path d="M0 -48V48" stroke="#7f3650" stroke-width="11"/><path d="M0 -48V48" stroke="#ffc265" stroke-width="6"/></g>').join('')}
 <circle r="34" fill="none" stroke="#873849" stroke-width="15"/>
 <circle r="34" fill="none" stroke="#e67f38" stroke-width="9"/>
 <path d="M-30 -15Q-10 -47 23 -26" stroke="#ffe096" stroke-width="4" fill="none"/>
 <circle r="13" fill="#ffd867" stroke="#894348" stroke-width="4"/><circle r="6" fill="#6554af"/></g></g></g>
 <g id="capitaine"><g id="marche">
 <g id="valise" transform="translate(-33 4)">
 <path d="M-5 -3v-6h10v6" stroke="#763c39" stroke-width="3" fill="none"/>
 <rect x="-15" y="-5" width="30" height="17" rx="4" fill="#e8924c" stroke="#763c39" stroke-width="2"/>
 <path stroke="#914232" stroke-width="3" d="M-9 -5V12M9 -5V12"/>
 <path fill="#fff5bb" d="M0 8C-13 -2 -1 -3 0 1C3 -4 11 0 0 8"/></g>
 <g id="fourmi"></g>
 <g id="casquette" stroke="#192958" stroke-linejoin="round" stroke-width="1.6">
 <path fill="white" d="M-2 -15Q-16 -23 -6 -30Q10 -38 21 -34Q43 -32 32 -21L27 -15Z"/>
 <path fill="#d2eaff" stroke="none" d="M-6 -29Q-11 -19 20 -21L0 -16Q-13 -23 -6 -29"/>
 <path fill="#1e396f" d="M-2 -20Q16 -18 28 -21L29 -14L0 -13Z"/>
 <path fill="#182045" d="M6 -14Q25 -18 38 -14Q34 -9 18 -11Z"/>
 <path fill="none" stroke="#ffce50" d="M0 -16Q17 -14 28 -18"/>
 <circle cx="16" cy="-24" r="7" fill="#203f79" stroke="#ffce50"/>
 <g stroke="#ffda62" fill="none" stroke-width="1.45" stroke-linecap="round"><circle cx="16" cy="-27" r="1.3"/><path d="M16 -26v7m-3 -5h6m-7 1q4 7 8 0"/></g></g>
 </g></g>`);
 const ant=home.querySelector('#guest86').cloneNode(true);
 ant.removeAttribute('id');
 const hand=ant.querySelector('#wave86');
 hand.id='salut';
 // Même patte, au premier plan pour pouvoir relever la visière.
 hand.firstElementChild.setAttribute('d','M0 0L8 4L13 -10');
 hand.lastElementChild.setAttribute('cx','13');
 hand.lastElementChild.setAttribute('cy','-10');
 hand.lastElementChild.setAttribute('fill','#713652');
 hand.lastElementChild.setAttribute('stroke','#341932');
 hand.lastElementChild.setAttribute('stroke-width','1.5');
 hand.firstElementChild.setAttribute('stroke','#341932');
 hand.firstElementChild.setAttribute('fill','none');
 hand.firstElementChild.setAttribute('stroke-linejoin','round');
 hand.firstElementChild.setAttribute('stroke-width','3');
 const socket=document.createElementNS(ant.namespaceURI,'g');
 socket.setAttribute('transform','translate(12 0)');
 socket.append(hand);
 front('marche').append(socket);
 front('fourmi').append(ant);
 const shade=home.querySelector('.hLand g ellipse:last-child');
 act(shade,[[0,'translateX(0)'],[2770,'translateX(0)'],[3160,'translateX(-17px) scale(.8)',.7],
   [3570,'translateX(-117px)'],[4230,'translateX(-117px)'],[4800,'translateX(0)']]);
 const tilt=a=>'rotate('+a+'deg)';
 act(pink,[[0,tilt(0)],[500,tilt(-12)],[950,tilt(0)],[1550,tilt(7)],[2230,tilt(-6)],[2790,tilt(0)],[3530,tilt(-7)],[3940,tilt(-4)],[4710,tilt(0)]]);
 act(blue,[[0,tilt(-6)],[620,tilt(9)],[1090,tilt(-6)],[2300,tilt(-6)],[2770,tilt(9)],
   [3160,'translate(-10%,-9%) rotate(9deg)'],[3570,'translateX(-69%) rotate(-12deg)'],
   [4230,'translateX(-69%) rotate(-12deg)'],[4800,tilt(-6)]]);
 act(leaf,[[0,'translate(68cqw,3cqw) rotate(-378deg)'],[620,'translate(76cqw,3cqw) rotate(-350deg)'],
   [1090,'translate(68cqw,3cqw) rotate(-378deg)'],[2300,'translate(68cqw,3cqw) rotate(-378deg)'],
   [2770,'translate(76cqw,3cqw) rotate(-350deg)'],[3150,'translate(65cqw,-12cqw) rotate(-550deg)'],
   [3830,'translate(15cqw,-23cqw) rotate(-880deg)',0]]);
 act(front('barre'),[[910,'translateY(50px) scale(.05)',0],[1460,'scale(1.13)'],[1640,'scale(1)']]);
 act(front('roue'),[[1460,tilt(-55)],[2080,tilt(80)],[2710,tilt(0)],[3560,tilt(-118)],[4500,tilt(-38)]]);
 act(rig('mat'),[[2060,'scaleY(.01)',0],[2600,'scaleY(1.03)'],[2870,'scaleY(1)'],[3430,tilt(-6)],[4110,tilt(2)],[4800,tilt(0)]]);
 act(rig('voile'),[[2520,'scale(.02,.85)',0],[3230,'scale(1.1,1.04)'],[3650,'scale(.94,.97)'],[4180,'scale(1,1)'],[6800,'scale(.97,1.04)'],[9600,'scale(1,1)']]);
 // Marche au premier plan. La valise s’arrête avec la fourmi.
 const feet=ant.querySelector('.feet86');
 const steps=[];
 for(let i=0;i<24;i++)steps.push([4620+i*67.5,'skewX('+(i%2?-26:26)+'deg)']);
 steps.push([6240,tilt(0)]);
 act(feet,steps);
 const walk=[];
 for(let i=0;i<=12;i++)walk.push([4620+i*135,'translate('+(-62+i*24)+'px,'+(i%2?174:185)+'px) scale(1.65)',Math.min(1,i/2),'linear']);
 walk.push([6470,'translate(245px,185px) scale(1.85)'],[6800,'translate(239px,185px) scale(1.8)']);
 act(front('capitaine'),walk);
 act(front('marche'),[[6200,tilt(0)],[6470,tilt(9)],[6810,tilt(0)]]);
 const cap=front('casquette');
 cap.style.transformOrigin='14px -14px';
 act(cap,[[6550,'translateY(-86px) rotate(-32deg)',0,'ease-in'],[7030,'translateY(8px) rotate(5deg)'],
   [7240,'translateY(4px)'],[7370,'translateY(8px)'],[7850,'translateY(8px)'],
   [8130,'translateY(-3px) rotate(-9deg)'],[8420,tilt(-4)]]);
 act(hand,[[0,tilt(64),0],[7650,tilt(64),0],[7880,tilt(20)],[8080,tilt(-22)],[8450,tilt(20)],[8770,tilt(-9)],[9380,tilt(-9)],[9660,tilt(64),0]]);
}
