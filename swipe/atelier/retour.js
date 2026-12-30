// ARCH-007 · L’accueil et la série restent dans le cadre isolé.
catalogue.push({id:'arch.retour',group:'Archipel',title:'Le voyage inverse',ms:12500,cue:0,
 note:'Comment faire rentrer Miette ? Une vraie fraise ! Observe la valise puis le retour à la carte 4.'});

function retourStudio(home,comparison){
 const get=s=>home.querySelector(s);
 const world=get('.hWorld');
 // La projection utilise une copie pour le voyage. Conserver les nœuds de l’accueil.
 world.replaceWith(world.cloneNode(true));

 revelationStudio(home,true);
 const island=get('.hIsland'),cap=get('#capitaine'),wheel=get('#roue'),hat=get('#casquette');
 function play(el,duration,points){
   const frames=points.map(([t,transform,opacity=1,easing='ease-in-out'])=>({offset:t/duration,transform,opacity,easing}));
   if(frames[0].offset)frames.unshift({...frames[0],offset:0});
   if(frames.at(-1).offset<1)frames.push({...frames.at(-1),offset:1});
   return el.animate(frames,{duration,fill:'both'});
 }
 const flight=(el,frames)=>play(el,5300,frames);
 const berry=document.createElementNS('http://www.w3.org/2000/svg','svg');
 berry.id='gouter';
 berry.setAttribute('viewBox','0 0 100 110');
 berry.style.cssText='position:absolute;width:18%;height:auto;left:63%;top:54%;z-index:10;overflow:visible;stroke:none';
 berry.innerHTML=`<path fill="#f73258" stroke="#a72d58" stroke-width="4" d="M50 30C4 7-8 48 27 89Q50 119 73 89C108 48 96 7 50 30Z"/>
 <path fill="#ff8390" d="M24 64Q8 31 40 34Q21 39 24 64"/>
 <path fill="#4dd578" stroke="#167f64" stroke-width="4" stroke-linejoin="round" d="M46 23Q44 8 59 3L65 11L54 23Q74 11 89 31L62 32L49 48L38 32L12 34Q26 13 46 23Z"/>
 <path stroke="#fff188" stroke-width="5" stroke-linecap="round" d="M35 48v4m29-4v4M28 66v4m22-10v4m22 2v4M43 81v4m15-6v4"/>
 <path fill="#fff" d="M95 0Q95 16 108 17Q95 19 95 33Q93 19 81 17Q93 16 95 0"/> `;
 island.append(berry);
 flight(berry,[[0,'scale(0)',0],[1160,'scale(0)',0],[1620,'translateY(-28%) rotate(16deg) scale(1.3)'],[2020,'rotate(-9deg)'],[2750,'rotate(6deg)'],[3600,'rotate(-12deg)']]);
 flight(island,[[0,island.style.transform],[1470,'translate(-3vw,2vh) scale(.62)'],[2660,'translate(-3vw,3vh) scale(.67)'],[3320,'translate(-9vw,4vh) rotate(-8deg) scale(.62)'],[4930,'translate(66vw,-18vh) rotate(12deg) scale(.38)']]);
 flight(wheel,[[0,wheel.style.transform],[2100,wheel.style.transform],[3000,'rotate(198deg)'],[3900,'rotate(120deg)']]);
 flight(hat,[[1500,'rotate(-4deg)'],[1860,'translateY(-24px) rotate(12deg)'],[2300,'rotate(-4deg)']]);
 flight(cap,[[0,cap.style.transform],[1750,cap.style.transform],[2080,'translate(251px,144px) scale(1.8)'],[2440,'translate(275px,185px) scale(1.8)']]);
 const cloud=document.createElement('div');
 cloud.id='raccord';
 cloud.style.cssText='position:absolute;inset:-40% -55%;z-index:30;background:white;border-radius:48%;box-shadow:0 0 8vmin 6vmin white;pointer-events:none';
 for(let i=0;i<6;i++){
   const puff=document.createElement('div');
   puff.style.cssText='position:absolute;background:white;border-radius:50%;width:30%;height:34%;top:'+i*14+'%;left:'+(-6+i%3*3)+'%;box-shadow:0 0 5vmin white';
   cloud.append(puff);
 }
 home.append(cloud);
 play(cloud,8000,[[0,'translateX(100%)'],[3160,'translateX(100%)'],[4900,'translateX(0)'],[5470,'translateX(0)'],[7280,'translateX(-104%)',0]]);
 setTimeout(()=>{
   // Raccord sous le blanc. Le même équipage se pose sur le support d’origine.
   const dock=world.querySelector('.hIsland');
   dock.replaceWith(island);
   home.replaceChildren(world,cloud);
   home.style.background='';
   island.style.margin='';
   for(const a of island.getAnimations({subtree:true}))a.cancel();
   for(const s of ['#hLab','#hSurprises'])get(s).remove();
   const button=get('#hPlay');
   world.querySelectorAll('button').forEach(el=>{el.inert=el!==button});
   button.onclick=e=>e.preventDefault();
   get('#hAudio').innerHTML=icon('mute');
   button.querySelector('span').textContent=ui.idx?'Reprendre':'Jouer';
   get('#hSub').textContent=ui.idx?'Carte '+(ui.idx+1)+' sur '+ui.items.length:ui.items.length+' mots à découvrir';
   const land=(el,frames)=>play(el,7200,frames);
   land(island,[[0,'translate(-32%,-33%) rotate(-12deg) scale(.5)'],[1570,'translate(0,-24%) rotate(4deg) scale(.88)'],
     [2370,'translateY(3%) scale(1.04,.91)'],[2690,'translateY(-6%) scale(.98,1.04)'],[3080,'none']]);
   land(get('#hBulle'),[[0,'rotate(-6deg)'],[2370,'scale(1.1,.8)'],[2720,'translateY(-26%) rotate(9deg)'],[3300,'none']]);
   for(const s of ['#mat','#barre'])land(get(s),[[0,'scale(1)'],[1830,'scale(1)'],[2500,'scale(.04)',0]]);
   land(cap,[[0,'translate(275px,185px) scale(1.8)'],[2290,'translate(275px,185px) scale(1.8)'],[2640,'translate(275px,147px) scale(1.8)'],[3100,'translate(275px,185px) scale(1.8)'],
     [4550,'translate(275px,185px) scale(1.8)'],[4870,'translate(253px,185px) scale(1.8)'],[5640,'translate(560px,175px) scale(1.8)',0]]);
   // La fraise finit dans la valise à cœur, qui gonfle avant la fuite.
   land(berry,[[0,'rotate(-12deg)'],[3090,'rotate(-12deg)'],[3530,'translate(-65%,-124%) rotate(-68deg)'],[4060,'translate(-150%,2%) rotate(-155deg) scale(.45)'],[4210,'translate(-150%,5%) scale(0)',0]]);
   const bag=get('#valise');
   bag.style.transformOrigin='0 0';
   land(bag,[[0,'translate(-33px,4px)'],[4040,'translate(-33px,4px)'],[4330,'translate(-43px,0) scale(2.15)'],[4630,'translate(-38px,3px) scale(1.55)']]);
   for(const [i,s] of ['#homeTitle','.hLine','.hBar','.hActions'].entries()){
     const t=4430+340*i;
     land(get(s),[[t,'translateY('+(i===3?60:-60)+'px)',0],[t+610,'translateY(4px)'],[t+840,'none']]);
   }
   setTimeout(()=>{
     island.replaceWith(dock);
     play(get('#hDemo'),680,[[0,'scale(.05) rotate(-23deg)',0],[430,'scale(1.09) rotate(12deg)'],[670,'rotate(7deg)']]);
     button.style.outline='3px solid #402783';
     button.style.outlineOffset='3px';
     if(!comparison)button.focus({preventScroll:true});
   },6490);
 },5300);
}
