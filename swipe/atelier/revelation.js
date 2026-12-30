// ARCH-006 · Décor de voyage sans lien avec les classements du Jardin.
catalogue.push({id:'arch.revelation',group:'Archipel',title:'La révélation',ms:12000,cue:0,
 note:'La brume se lève… Cherche le phare, le moulin et la montgolfière que Miette voudra suivre.'});

function revelationStudio(home,retour=false){
 equipageStudio(home,true);
 const get=s=>home.querySelector(s);
 const island=get('.hIsland'),cover=get('.hCover'),sky=get('.hSky');
 cover.replaceChildren(island);
 home.replaceChildren(sky,cover);
 sky.style.display='none';
 home.style.background='radial-gradient(ellipse at 63% 45%,#fff5cd,transparent 46%),linear-gradient(#639df2,#9be4ff 36%,#ffe4d1 67%,#c6a9ed)';
 cover.style.cssText='position:absolute;width:100vmin;left:calc(50% - 50vmin);top:calc(50% - 24vmin);z-index:5';
 island.style.margin='0';
 function motion(el,frames){
   if(retour){
     const [,transform,opacity=1]=frames.at(-1);
     Object.assign(el.style,{transform,opacity});
     return;
   }
   const keys=frames.map(([t,transform,opacity=1,easing='ease-in-out'])=>({offset:t/12000,transform,opacity,easing}));
   if(keys.at(-1).offset<1)keys.push({...keys.at(-1),offset:1});
   el.animate(keys,{duration:12000,fill:'both'});
 }
 function art(id,x,y,w,z,body,view='0 0 200 200'){
   const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
   el.id=id;
   el.setAttribute('viewBox',view);
   el.style.cssText='position:absolute;pointer-events:none;overflow:visible;stroke:none;width:'+w+'vmin;height:auto;left:'+x+'%;top:'+y+'%;translate:-50% -50%;z-index:'+z;
   el.innerHTML=body;
   home.append(el);
   return el;
 }
 art('aurore',63,29,25,0,`<defs>
 <linearGradient id="roc" x2=".35" y2="1"><stop stop-color="#b97572"/><stop offset="1" stop-color="#564798"/></linearGradient>
 <linearGradient id="prairie" x2=".1" y2="1"><stop stop-color="#edff99"/><stop offset="1" stop-color="#52ca91"/></linearGradient>
 <linearGradient id="eau" x2="0" y2="1"><stop stop-color="#baffff"/><stop offset=".35" stop-color="#41cafa"/><stop offset="1" stop-color="#efffff" stop-opacity="0"/></linearGradient>
 <g id="pin"><path d="M0 0V-29" stroke="#755164" stroke-width="4"/><path fill="#178c84" d="M0-50L-14-12Q0-5 14-12Z"/><path fill="#60d590" d="M0-50L-14-12L0-17Z"/></g>
 </defs><circle r="102" cx="100" cy="100" fill="#fff7bc" opacity=".22"/><circle r="79" cx="100" cy="100" fill="#fff" opacity=".32"/><circle r="59" cx="100" cy="100" fill="#fffbd7"/>`);
 for(let i=0;i<20;i++){
   const star=art('eclat'+i,(i*37+7)%100,5+(i*19)%86,1+i%3,1,'<path fill="white" d="M100 0Q105 95 200 100Q105 105 100 200Q95 105 0 100Q95 95 100 0"/>');
   motion(star,Array.from({length:9},(_,j)=>[1500*j,(i+j)%2?'scale(.3)':'scale(1)',(i+j)%2?.15:.85]));
 }
 // Bancs à l’horizon, derrière les reliefs.
 for(const [i,x,y,w] of [[0,12,16,30],[1,65,58,42],[2,34,87,52],[3,98,36,32]]){
   const bank=art('brume'+i,x,y,w,0,
     '<path fill="white" d="M0 56Q9 41 35 45Q45 21 70 30C86-9 135-3 145 32Q171 25 176 47Q194 48 200 56Q108 63 0 56"/>','0 0 200 65');
   motion(bank,[[0,'translateX(10vw)',.48,'linear'],[12000,'translateX(-12vw)',.34]]);
 }
 const phare=`<path fill="#fff5ca" stroke="#824769" stroke-width="2" d="M69 94L78 36H98L107 94Z"/>
 <path fill="#f25761" d="M76 48H100L102 61H74ZM72 73H104L106 86H70Z"/>
 <path fill="#533f77" d="M71 40V35H105V40ZM79 35V18H97V35Z"/><path fill="#ffb237" d="M71 19L88 4L105 19Z"/>
 <rect id="lampe" x="82" y="21" width="12" height="12" rx="3" fill="#fffbc0"/>`;
 const moulin=`<path fill="#fff2cf" d="M78 95L84 52H116L124 95Z"/><path fill="#db586c" d="M73 56L100 26L127 56Z"/>
 <path fill="#865881" d="M95 95V79Q101 71 107 79V95Z"/>
 <g id="ailes">${[0,90,180,270].map(a=>'<path transform="rotate('+a+' 100 54)" fill="#fffef6" stroke="#a86455" stroke-width="2" d="M100 54V8H111V39H100"/>').join('')}<circle cx="100" cy="54" r="6" fill="#ffba49"/></g>`;
 function land(name,x,y,w,z,detail,water){
   const el=art(name,x,y,w,z,`
   <ellipse cx="104" cy="179" rx="59" ry="7" fill="#7560b3" opacity=".12"/>
   <path fill="url(#roc)" d="M9 101L28 134L51 141L68 163L82 155L107 177L135 147L153 148L191 100Z"/>
   <path fill="#443281" opacity=".43" d="M98 116L107 177L135 147L153 148L191 100ZM33 116L68 163L55 120Z"/>
   <path fill="#198b84" d="M7 97Q9 124 35 119Q51 138 67 122Q84 134 99 125Q129 143 147 119Q180 126 193 97Z"/>
   <ellipse cx="100" cy="97" rx="93" ry="22" fill="url(#prairie)"/>
   <use href="#pin" transform="translate(49 94) scale(.8)"/><use href="#pin" transform="translate(30 99) scale(.52)"/>
   <use href="#pin" transform="translate(154 94)"/><use href="#pin" transform="translate(170 99) scale(.55)"/>
   ${detail}
   <path fill="#f8ffaa" d="M46 109Q91 95 157 106Q94 101 46 109"/>
   ${water?`<path fill="url(#eau)" d="M81 93Q149 95 138 116L143 238H100L110 117Q129 103 81 93"/>
   <path class="chute" d="M118 114L115 206M129 117L131 221" stroke="white" opacity=".84" stroke-linecap="round" stroke-width="4" stroke-dasharray="9 17"/>`:''}
   <path d="M58 103h4m-19 3h2m107 0h5" stroke="white" stroke-width="4" stroke-linecap="round"/>`);
   if(water){
     const river=el.querySelector('.chute');
     river.animate([{strokeDashoffset:0},{strokeDashoffset:-520}],{duration:12000,fill:'both'});
     for(let i=0;i<4;i++){
       const drop=document.createElementNS(el.namespaceURI,'circle');
       drop.setAttribute('r',3);drop.setAttribute('cx',102+i*11);drop.setAttribute('cy',131);drop.setAttribute('fill','white');
       el.append(drop);
       drop.animate([{transform:'translateY(0)',opacity:0},{offset:.12,opacity:.9},
         {transform:'translateY(73px)',opacity:0}],{duration:1200,delay:-i*290,iterations:12,fill:'both'});
     }
   }
   motion(el,[[0,'translateY(6vh) scale(.85)',0],[2650,'translateY(0)',z===1?.44:1],[7200,'translateY(-1.6vh)',z===1?.44:1],[12000,'translateY(0)',z===1?.44:1]]);
 }
 land('lointaine',42,31,14,1,'',false);
 land('jumelles',87,46,16,1,'',false);
 land('verger',8,52,15,1,'',false);
 land('vigie',19,30,35,3,phare,true);
 land('meunier',81,73,34,3,moulin,true);
 land('sapins',15,80,30,4,'<use href="#pin" transform="translate(90 93) scale(1.6)"/><use href="#pin" transform="translate(117 97) scale(1.1)"/>',false);
 get('#ailes').style.transformOrigin='100px 54px';
 motion(get('#ailes'),[[0,'rotate(0deg)',1,'linear'],[12000,'rotate(720deg)']]);
 motion(get('#lampe'),Array.from({length:17},(_,j)=>[750*j,'scale(1)',j%2?1:.2]));
 function balloon(name,x,y,w,fruit){
   return art(name,x,y,w,fruit?6:2,`
   <path fill="none" stroke="#704871" stroke-width="4" d="M74 126L87 169H113L126 126"/>
   <path fill="#995078" d="M80 162H120L116 185Q100 192 84 185Z"/><rect x="77" y="160" width="46" height="9" rx="4" fill="#ffbd5b"/>
   <path fill="${fruit?'#ec385c':'#8554cd'}" d="M78 139C-69-30 269-30 122 139Z"/>
   ${fruit?`<path fill="#ff6574" d="M76 120Q15 34 104 22Q50 56 76 120"/>
   <path fill="#208b66" d="M99 19L96 0H107L104 19Q136 10 151 38L116 32L101 54L82 33L50 40Q62 14 99 19"/>
   <path stroke="#fff0a5" stroke-width="7" stroke-linecap="round" d="M61 60v4m39 5v4m40-15v4M79 92v4m43-5v4m-22 19v4"/>`
   :'<path fill="#ffb84f" d="M89 139C13-31 187-31 111 139Z"/><path fill="#fff7dc" d="M96 139Q68-112 104 139Z"/>'}
   `);
 }
 motion(balloon('rayures',81,24,12,false),[[0,'translate(8vw,16vh)'],[12000,'translate(-7vw,-10vh)']]);
 motion(balloon('fraise',43,22,18,true),[[0,'translateY(108vh)'],[3600,'translateY(108vh)'],[6400,'translateY(46vh)'],[8650,'translateY(0) rotate(-8deg)'],[12000,'translate(10vw,-6vh) rotate(6deg)']]);
 motion(island,[[0,'translateY(-20%) scale(.32)'],[1650,'translateY(-20%) scale(.32)'],[4600,'translate(5vw,0vh) rotate(5deg) scale(.44)'],[6500,'translate(5vw,4vh) rotate(-6deg) scale(.41)'],[8500,'translate(-6vw,1vh) rotate(-10deg) scale(.38)'],[12000,'translate(1vw,-4vh) scale(.36)']]);
 motion(get('#roue'),[[0,'rotate(-38deg)'],[6000,'rotate(-38deg)'],[7750,'rotate(-166deg)'],[11000,'rotate(-22deg)']]);
 for(const side of [-1,1]){
   const fog=document.createElement('div');
   fog.dataset.fog=side;
   fog.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:9;background:white;border-radius:48%;width:180%;height:220%;top:-60%;left:-40%;box-shadow:0 0 6vmin 5vmin #fff';
   for(let i=0;i<7;i++){
     const puff=document.createElement('i');
     puff.style.cssText='position:absolute;border-radius:50%;background:white;width:22%;height:16%;top:'+(18+i*9)+'%;'+(side<0?'right':'left')+':-'+(i%3*3)+'%;box-shadow:0 0 5vmin 3vmin white';
     fog.append(puff);
   }
   home.append(fog);
   motion(fog,[[0,'translateX(0)'],[3150,'translateX('+side*76+'%)'],[5100,'translateX('+side*100+'%)',0]]);
 }
}
