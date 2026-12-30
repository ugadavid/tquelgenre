// Plan d'étude ARCH-001. Le lecteur transmet cette fonction au cadre isolé.
catalogue.push({
 id:'arch.camera', group:'Archipel', title:'Au-delà des nuages', ms:4800, cue:0,
 note:'Caméra · recul et parallaxe. Comparer avec le ciel fixe en B.'
});

function cameraStudio(home,flat){
 const world=home.querySelector('.hWorld');
 const island=world.querySelector('.hIsland');
 const sky=world.querySelector('.hSky');
 const duration=4800;
 // La même courbe pilote les trois distances. Le lecteur fige leurs horloges ensemble.
 function travel(el,from,to){
   el.animate([{transform:from},{transform:to}],{
     duration,fill:'both',easing:'cubic-bezier(.42,0,.24,1)'
   });
 }
 if(!home.open)home.showModal();
 home.style.animation='none'; // Déjà à l’écran au clic sur Jouer.
 home.style.overflow='hidden';
 world.style.cssText='height:100%;min-height:0;padding:0;overflow:hidden';
 // Garder le vrai support des personnages, y compris les unités de conteneur.
 const cover=world.querySelector('.hCover');
 cover.replaceChildren(island);
 world.replaceChildren(sky,cover);
 cover.style.cssText='position:relative;width:min(97vw,96dvh,620px);z-index:2';
 island.style.margin='0';
 sky.style.opacity='0'; // ses définitions SVG servent aux différents plans
 const layer=(name,z,html)=>{
   const el=document.createElement('div');
   el.dataset.plane=name;
   el.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:'+z;
   el.innerHTML=html;
   world.append(el);
   return el;
 };
 const cloud=(x,y,w,alpha)=>'<svg viewBox="-4 -4 200 86" style="stroke:none;height:auto;position:absolute;left:'+x+'%;top:'+y+'%;width:'+w+'%;opacity:'+alpha+'"><use href="#hCloud"/></svg>';
 const far=layer('horizon',0,`
   <svg style="stroke:none;width:100%;height:100%" viewBox="0 0 800 800" preserveAspectRatio="none">
     <path fill="#9580df" opacity=".27" d="M0 563 Q80 513 168 598T376 630Q544 544 620 599T800 555V800H0Z"/>
     <path fill="#7254bd" opacity=".24" d="M0 640 Q97 578 234 695T512 681Q655 577 800 675V800H0Z"/>
   </svg>`+cloud(8,24,17,.6)+cloud(62,17,13,.64)+cloud(80,46,16,.48));
 const middle=layer('nuages',1,cloud(-10,30,39,.91)+cloud(70,23,37,.9)+cloud(67,66,21,.73)+cloud(8,62,20,.8));
 const near=layer('brume',3,cloud(-12,10,38,.96)+cloud(74,7,43,.98)+cloud(-19,68,65,.95)+cloud(54,73,71,.98));
 // Quelques éclats proches fournissent des repères dans le ciel en portrait.
 for(const [x,y,size] of [[11,48,21],[31,24,12],[82,56,19],[70,72,13],[27,67,26],[63,30,15]]){
   near.insertAdjacentHTML('beforeend','<svg viewBox="-15 -16 30 32" style="stroke:none;width:'+size+'px;height:auto;position:absolute;left:'+x+'%;top:'+y+'%"><use href="#hSpark"/></svg>');
 }
 travel(cover,'translateY(0%) scale(1)','translateY(-5%) scale(.42)');
 if(!flat){
   far.style.filter='blur(1.3px)';
   near.animate([{filter:'blur(5px)'},{filter:'blur(0px)'}],{duration,fill:'both'});
   travel(far,'translateY(0%) scale(1.15)','translateY(2%) scale(1.06)');
   travel(middle,'translateY(-2%) scale(1.5)','translateY(0%) scale(1)');
   travel(near,'translateY(-6%) scale(2.45)','translateY(0%) scale(1)');
 }else{
   // Même cadrage initial, seule la caméra sur l’île reste active.
   far.style.transform='scale(1.15)';
   middle.style.transform='translateY(-2%) scale(1.5)';
   near.style.transform='translateY(-6%) scale(2.45)';
 }
}
