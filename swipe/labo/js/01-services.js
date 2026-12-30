'use strict';
// Accès différé pour les contextes sans stockage et les horloges de relecture.
const laboStorage=Object.freeze({
 getItem:key=>window.localStorage.getItem(key),
 setItem:(key,value)=>window.localStorage.setItem(key,value),
 removeItem:key=>window.localStorage.removeItem(key)
});
const laboClock=Object.freeze({
 now:()=>performance.now(),
 stamp:()=>Date.now(),
 date:()=>laboHost.date?.()??new Date()
});

// Les ressources appartiennent à une seule représentation.
function createPerformance(id,button){
 const dispose=[];
 let closed=false;
 return {id,button,frame:0,dispose,close(){
  if(closed)return;
  closed=true;
  cancelAnimationFrame(this.frame);
  for(const release of dispose.splice(0)){
   try{release()}catch(error){console.error('Fin de scène',id,error)}
  }
  if(button)button.setAttribute('aria-pressed','false');
  delete field.dataset.scene
 }}
}
function islandOrder(scenes,finale,random=Math.random){
 const order=scenes.map(([,run])=>run).filter(run=>run!==finale);
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]]
 }
 return [...order,finale]
}
function returnChoice(surprises,elapsed,last,random=Math.random){
 if(elapsed>=7200000&&last!=='missed')return 'missed';
 const choices=surprises.filter(id=>id!=='missed'&&id!==last);
 return choices[Math.floor(random()*choices.length)]
}
