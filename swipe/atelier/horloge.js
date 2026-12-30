// Exécutée exclusivement dans la copie jetable du Labo.
function horlogeStudio(command){
 const origin=performance.now();
 let seed=417;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // Les minuteries natives déjà armées par le Labo ont des identifiants positifs.
 let time=0,id=0,muted=true;
 const timers=new Map(),frames=new Map(),tracks=new WeakMap();
 Object.defineProperty(performance,'now',{value:()=>origin+time});
 window.requestAnimationFrame=fn=>{frames.set(--id,fn);return id};
 window.cancelAnimationFrame=n=>frames.delete(n);
 window.setTimeout=(fn,delay,...args)=>{
   timers.set(--id,{at:time+Math.max(0,Number(delay)||0),run:()=>fn(...args)});
   return id
 };
 window.clearTimeout=n=>timers.delete(n);
 // Une source muette ne doit pas créer un contexte audio pendant une recherche.
 function sound(enabled){
   muted=!enabled;options.sound=enabled;
   if(!enabled&&audio){
     output?.disconnect();audio.close().catch(()=>{});
   }
 }
 sound(command.sound);
 function sync(){
   for(const a of document.getAnimations()){
     if(!tracks.has(a)){
       tracks.set(a,time-(a.currentTime||0));
       a.pause()
     }
     const next=time-tracks.get(a);
     if(a.currentTime!==next)a.currentTime=next;
   }
 }
 function advance(to){
   // Respecter les échéances même si plusieurs images sont sautées.
   if(command.mode==="souvenir"&&to<time)time=to;
   while(time<to){
     let next=Math.min(to,time+1000/30);
     for(const t of timers.values())next=Math.min(next,t.at);
     time=next;
     const due=[...frames];frames.clear();
     for(const [n,t] of [...timers])if(t.at<=time&&timers.delete(n)){sync();t.run();sync()}
     for(const [,fn] of due)fn(origin+time);
   }
   sync();
 }
 const props='#trail107,#star104,#sock103,#night105,#read106,#label97,#miette97,#stamp120,#cancel120,#bag120,#case98,#bear98,#hWish,#rod83,#line83,#float83,#catch83,#glasses95';
 if(command.clean){
   const style=document.createElement('style');style.textContent=props+'{visibility:hidden!important}';document.head.append(style)
 }
 // Illustration figée autonome. Aucun script, formulaire actif ou appel réseau.
 function snapshot(){
   const root=document.body.cloneNode(true),copy=[root,...root.querySelectorAll('*')];
   [document.body,...document.body.querySelectorAll('*')].forEach((el,i)=>{
     const clone=copy[i];
     for(const attr of [...clone.attributes])if(/^on/i.test(attr.name))clone.removeAttribute(attr.name);
     for(const a of el.getAnimations()){
       const cs=getComputedStyle(el);
       for(const k of Object.keys(a.effect?.getKeyframes()[0]||{})){
         if(['offset','computedOffset','easing','composite'].includes(k))continue;
         const name=k.replace(/[A-Z]/g,x=>'-'+x.toLowerCase());
         clone.style.setProperty(name,cs.getPropertyValue(name),'important')
       }
     }
     if(el instanceof HTMLCanvasElement){const img=document.createElement('img');img.src=el.toDataURL();img.style.cssText=el.style.cssText;clone.replaceWith(img)}
   });
   root.querySelectorAll('script,iframe,object,embed,link,meta').forEach(el=>el.remove());
   const style=document.createElement('style');
   style.textContent=[...document.querySelectorAll('style')].map(el=>el.textContent).join('\n')+'\n*,:before,:after{animation:none!important;transition:none!important}dialog[open]{position:fixed!important;inset:0!important;z-index:99999}';
   root.prepend(style);
   root.style.fontFamily=getComputedStyle(document.body).fontFamily;
   root.style.color=getComputedStyle(document.body).color;
   const svg='<svg style="width:'+innerWidth+'px!important;height:'+innerHeight+'px!important;stroke:none;fill:black" xmlns="http://www.w3.org/2000/svg" width="'+innerWidth+'" height="'+innerHeight+'"><foreignObject width="100%" height="100%">'+new XMLSerializer().serializeToString(root)+'</foreignObject></svg>';
   parent.postMessage({still:new Blob([svg],{type:'image/svg+xml'})},'*')
 }
 window.addEventListener('message',e=>{
   if(e.source!==parent)return;
   const d=e.data;
   if(d?.still===true)return snapshot();
   if(typeof d?.sound==='boolean'&&muted===d.sound)sound(d.sound);
   if(Number.isFinite(d?.tick)){
     advance(d.tick);
     parent.postMessage({drawn:d.tick},'*')
   }
 });
 sync();
 return sync
}
