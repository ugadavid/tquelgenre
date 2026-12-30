// ARCH-008 · Une seule horloge, un seul cadre. Le plan caméra est une étude,
// son changement d’échelle fait déjà partie de la traversée.
catalogue.push(
 {id:'arch.voyage',group:'Archipel',title:'Le grand voyage',ms:55400,cue:0,
  note:'Aller-retour sans pause. Compare la reprise express ou le clic pendant le trampoline. Début puis Jouer pour déclencher toi-même le départ.'},
 {id:'arch.reprise',group:'Archipel',title:'Reprise express',ms:4800,cue:0,
  note:'Le raccourci de Miette. Le nuage dévoile la quatrième carte de la série témoin.'}
);

function voyageStudio(home,command,scenes,caught,begin){
 const {express,spring,direct,comparison}=command;
 const world=home.querySelector('.hWorld').cloneNode(true);
 const initialClass=home.className;
 const go=home.querySelector('#hPlay');
 const originalStyle=home.style.cssText;
 welcomeTour.firstVisit=()=>false;
 if(express){ui.idx=Math.min(3,ui.items.length-1);draw()}
 if(direct){
   document.documentElement.dataset.interface='jeu';
   home.dataset.plan='carte';
   begin();
   return;
 }
 // Réinitialiser seulement le décor. Même document, même jeu, aucune navigation.
 function reset(name){
   home.replaceChildren(world.cloneNode(true));
   home.className=initialClass;
   home.style.cssText=originalStyle;
   home.dataset.plan=name;
 }
 function sequence(){
   const plans=[
     ['depart',4500,()=>departStudio(home,false)],
     ['envol',6600,()=>envolStudio(home)],
     ['equipage',9800,()=>equipageStudio(home)],
     ['traversee',10000,()=>traverseeStudio(home)],
     ['revelation',12000,()=>revelationStudio(home)],
     ['retour',12500,()=>retourStudio(home,comparison)]
   ];
   let at=0;
   for(const [name,duration,render] of plans){
     const show=()=>{reset(name);render()};
     if(at)setTimeout(show,at);else show();
     at+=duration;
   }
 }
 function shortcut(){
   reset('reprise');
   departStudio(home,true);
   home.querySelector('#hPlay span').textContent='Reprendre';
   home.querySelector('#hSub').textContent='Carte '+(ui.idx+1)+' sur '+ui.items.length;
   const cloud=document.createElement('div');
   cloud.style.cssText='position:fixed;inset:-40% -55%;border-radius:50%;background:white;box-shadow:0 0 7vmin 7vmin white;pointer-events:none;z-index:2147483647';
   home.append(cloud);
   cloud.animate([{transform:'translateX(100%)'},{transform:'translateX(0)'}],{delay:1250,duration:1250,fill:'both',easing:'ease-in-out'});
   home.querySelector('.hIsland').animate([{transform:'none'},{transform:'translateY(-42%) scale(.6) rotate(7deg)'}],{delay:950,duration:1480,fill:'both',easing:'ease-in-out'});
   setTimeout(()=>{
     document.body.append(cloud);
     home.dataset.plan='carte';
     begin();
     cloud.animate([{transform:'translateX(0)'},{transform:'translateX(-104%)',opacity:0}],{duration:1380,fill:'both',easing:'ease-in-out'});
   },2530);
 }
 // Utiliser le vrai traitement du clic et sa durée dans la copie du Labo.
 // Le point de sortie de begin est redirigé une seule fois.
 window.embarquement=()=>{
   delete window.embarquement;
   if(express)shortcut();else sequence();
 };
 document.documentElement.dataset.interface='jeu';
 home.showModal();
 if(spring){
   for(const id of ['hLab','hSurprises'])home.querySelector('#'+id).remove();
   home.querySelector('#hAudio').innerHTML=icon('mute');
   home.querySelector('#hSub').textContent=ui.items.length+' mots à découvrir';
   home.querySelectorAll('button').forEach(el=>el.inert=true);
   home.dataset.plan='trampoline';
   scenes.find(([,fn])=>fn.name==='trampoline')[1]();
   const timeline=home.getAnimations({subtree:true});
   timeline.forEach(a=>a.currentTime=3080);
   setTimeout(()=>{timeline.forEach(a=>a.currentTime=3400);caught()},320);
 }else go.click();
}
