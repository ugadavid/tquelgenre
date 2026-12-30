// Adaptateur pour la référence 0.1.1.120. Cette fonction est exécutée uniquement
// dans le bac à sable, dans la portée de homeScreen. Aucun code saisi par le visiteur.
function commandeStudio(){
 for(const key of Object.keys(pulses))options[key]=false;
 const signalStudio=type=>parent.postMessage({studio:type},'*');
 window.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();signalStudio('fermer')}
 },true);
 window.addEventListener('message',function launch(e){
   if(e.source!==parent||!e.data?.studio)return;
   window.removeEventListener('message',launch);
   const {family,key,mode,instant}=e.data.studio;
   const syncClock=horlogeStudio(e.data.studio);
   if(!friendship.canMove())return signalStudio('réduit');
   try{
     if(family==='ile'){
       const index=scenes.findIndex(([,fn])=>fn.name===key);
       if(index<0)throw Error('Scène inconnue');
       if(mode==='souvenir'){
         // La série jetable ne présente pas le tutoriel du premier lancement.
         welcomeTour.firstVisit=()=>false;
         begin(instant);
       }else{
         $('#labTab').click();$('#friendsTab').click();enterTrial(false);
         menu.click();watch(index);
         if(!home.open)throw Error('Île indisponible');
         if(mode==='reaction'){
           const target=Number(instant);
           const timeline=home.getAnimations({subtree:true});
           // Montrer d’abord le geste qui sera interrompu, puis atteindre
           // le repère exact, y compris les quatre phases du trampoline.
           timeline.forEach(a=>a.currentTime=Math.max(0,target-320));
           setTimeout(()=>{
             timeline.forEach(a=>a.currentTime=target);
             caught();
             if(!home.dataset.caught)signalStudio('erreur');
           },320);
         }
       }
     }else if(key==='intro'){
       const form=$('#wForm');
       const guest=new MutationObserver(()=>{
         if(!form.hidden){
           guest.disconnect();
           $('#wName').value='MBolo';
           form.requestSubmit();
         }
       });
       guest.observe(form,{attributes:true,attributeFilter:['hidden']});
       welcomeTour.open();$('#wGo').click();
     }else{
       $('#labTab').click();
       $(family==='fete'?'#partyTab':family==='essai'?'#flyingTab':'#friendsTab').click();
       enterTrial(false);
       if(family==='essai'){
         if(key==='glisse')demoButton.click();
         else if(key==='flip')flip(true);
         else studioThrow(key==='ok'?1:0);
       }else if(family==='fete'){
         partyPads.querySelector('[data-reward="'+key+'"]').click();
       }else{
         friendship.expand(true,false,family==='absence');
         $('#skitGrid').querySelector('[data-scene="'+key+'"]').click();
       }
     }
     syncClock();
     signalStudio('lecture');
   }catch(error){console.error(error);signalStudio('erreur')}
 });
 document.fonts.ready.then(()=>requestAnimationFrame(()=>signalStudio('prêt')));
}

let sourceStudio;
async function moteurStudio(){
 const response=await fetch('../labo/index.html?v=0.1.1.120',{credentials:'omit',referrerPolicy:'no-referrer'});
 if(!response.ok)throw Error('Labo indisponible');
 const html=await response.text();
 const start=html.indexOf(' if(!location.hash||location.hash===\x27#accueil\x27)open();');
 const end=html.indexOf('})();',start);
 const limit=html.indexOf('</script>',end);
 // Ne jamais monter une page entière si les repères ont changé.
 if(start<0||end<0||limit<0||!html.includes('content="alpha-0.1.1.120"'))throw Error('Version incompatible');
 const frame=html.slice(0,start).replace('async function play(g,d=null)', 'const studioThrow=play; async function play(g,d=null)')+'\n'+horlogeStudio.toString()+'\n('+commandeStudio.toString()+')();\n'+html.slice(end,limit)
   +'</script></body></html>';
 if(frame.includes('passage.skys.fr'))throw Error('Source non isolée');
 return frame.replaceAll(' autofocus','').replace('setTimeout(finishCatch,duration)', 'setTimeout(finishCatch,duration+(hug?1500:0))').replace('<head>',`<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:; media-src data: blob:; connect-src 'none'">
 <style>#home.replay99 :is(.hLinks,.hBar,#hSub,#catch101),#trialSheet,#trialHint,#trialHead,#trialStorage,#volatile{display:none!important}#app.trying{display:flex!important;flex-direction:column!important;height:100dvh!important;min-height:0!important;padding-bottom:18px!important}#app.trying #field{flex:1!important}</style>`);
}
