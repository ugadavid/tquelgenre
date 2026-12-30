// Adaptateur pour la référence 0.1.1.125. Cette fonction est exécutée uniquement
// dans le bac à sable, avec le contrôleur d’accueil. Aucun code saisi par le visiteur.
function commandeStudio({scenes,menu,home,watch,caught,begin}){
 for(const key of Object.keys(pulses))options[key]=false;
 function simulate(s){
   const send=simulation=>parent.postMessage({simulation},'*');
   try{
     const quiet=s.quiet||motion.matches,when=new Date(s.date+'T'+s.hour.padStart(2,'0')+':00:00');
     if(!Number.isFinite(+when))throw Error('Date');
     window.studioDate=when;
     const daily=s.look.outfit==='daily';
     Object.assign(options,s.look,{sound:false,mainLevel:0,daily,outfit:daily?'classic':s.look.outfit,scenery:quiet?'still':'moments',mascots:quiet?'still':'float'});
     if(quiet){
       const style=document.createElement('style');
       style.textContent='*,*:before,*:after{animation:none!important;transition:none!important}';
       document.head.append(style)
     }
     friendship.stop();renderOptions();dress();friendship.stop();
     const label=(suits[worn]||dayLooks[worn]||'Classique')+' · '+(lightsOfDay[document.body.dataset.light]||'Lumière originale');
     let detail='Première carte',id='';
     if(s.kind==='fault'){
       previewFault(s.fault);repairs.showModal();
       detail=s.fault+' · '+scenarios[s.fault][0]
     }else if(s.kind==='storage'){
       saveOptions();
       if($('#volatile').hidden)throw Error('Stockage accessible');
       detail='Écriture refusée · réglages temporaires'
     }else if(quiet)detail='Mouvements réduits · aperçu fixe';
     else if(s.kind==='away'){
       window.studioAway(+s.away*1000);
       id=field.dataset.scene;
       detail=!options.companions?'Complicités désactivées':id?'Retour après '+s.away+' s':'Retour sans surprise'
     }else if(s.kind==='carry'){
       welcomeTour.firstVisit=()=>false;
       begin(s.prop);
       detail='Souvenir sur le premier mot'
     }else if(s.kind==='party'){
       showParty(s.party);
       detail=milestones[s.party].name
     }else if(s.kind==='absence'){
       options.companions=true;
       window.studioReturn(s.absence);
       id=field.dataset.scene;
       if(id!==s.absence)throw Error('Surprise indisponible');
       detail='Surprise imposée'
     }
     send({label,id,detail})
   }catch(error){console.error(error);send({detail:'Simulation indisponible. Réessaie.'})}
 }
 const signalStudio=type=>parent.postMessage({studio:type},'*');
 window.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();signalStudio('fermer')}
 },true);
 window.addEventListener('message',function launch(e){
   if(e.source!==parent)return;
   if(e.data?.simulation){window.removeEventListener('message',launch);simulate(e.data.simulation);return}
   if(!e.data?.studio)return;
   window.removeEventListener('message',launch);
   const {family,key,mode,instant}=e.data.studio;
   const syncClock=horlogeStudio(e.data.studio);
   if(!e.data.studio.direct&&!friendship.canMove())return signalStudio('réduit');
   try{
     if(family==='arch'){
       if(key==='voyage'||key==='reprise')voyageStudio(home,e.data.studio,scenes,caught,begin);
       else if(key==='depart')departStudio(home,e.data.studio.original);
       else if(key==="envol")envolStudio(home);
       else if(key==="equipage")equipageStudio(home);
       else if(key==="traversee")traverseeStudio(home);
       else if(key==="revelation")revelationStudio(home);
       else if(key==="retour"){
         // Série témoin de l’Atelier, sans modifier la série du joueur.
         ui.idx=Math.min(3,ui.items.length-1);
         retourStudio(home,e.data.studio.comparison);
       }
       else cameraStudio(home,e.data.studio.flat);
     }else if(family==='ile'){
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
         else play(key==='ok'?1:0);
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
async function moteurStudio(init=commandeStudio){
 const response=await fetch('../labo/index.html?v=0.1.1.125',{credentials:'omit',referrerPolicy:'no-referrer'});
 if(!response.ok)throw Error('Labo indisponible');
 const source=await response.text();
 const limit=source.indexOf('<template id="gustave">');
 if(limit<0||!source.includes('content="alpha-0.1.1.125"'))throw Error('Version incompatible');
 const frame=await ressourcesStudio(source.slice(0,limit)+'</body></html>',response.url,init);
 if(frame.includes('passage.skys.fr'))throw Error('Source non isolée');
 return frame.replaceAll(' autofocus','').replace('<head>',`<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:; media-src data: blob:; connect-src 'none'">
 <style>#home.replay99 :is(.hLinks,.hBar,#hSub,#catch101),#trialSheet,#trialHint,#trialHead,#trialStorage,#volatile{display:none!important}#app.trying{display:flex!important;flex-direction:column!important;height:100dvh!important;min-height:0!important;padding-bottom:18px!important}#app.trying #field{flex:1!important}</style>`);
}

// Le cadre sans origine ne peut ni charger les fichiers du jeu ni les exporter
// depuis un canvas distant. Le parent prépare une copie autonome pour la session.
async function ressourcesStudio(html,base,init=commandeStudio){
 // Conserver l’ordre du document indépendamment de l’ordre des réponses.
 const tags=/<script defer src="(js\/[a-z0-9-]+\.js\?v=[0-9.]+)"><\/script>/g;
 const modules=[...html.matchAll(tags)];
 if(modules.length!==27||!modules[0][1].startsWith('js/00-environnement.js?')||
    !modules.at(-1)[1].startsWith('js/26-demarrage.js?'))throw Error('Modules incompatibles');
 const scripts=await Promise.all(modules.map(async ([,path],i)=>{
   if(!i)return `${horlogeStudio.toString()}
${cameraStudio.toString()}
${pontStudio.toString()}
${envolStudio.toString()}
${equipageStudio.toString()}
${traverseeStudio.toString()}
${revelationStudio.toString()}
${retourStudio.toString()}
${voyageStudio.toString()}
${departStudio.toString()}
${init.toString()}
const laboHost=Object.freeze({
 configure(options){options.sound=false},
 date:()=>window.studioDate,
 bindReturn(away,show){window.studioAway=away;window.studioReturn=show},
 stampHold:1500,ready:${init.name}
});`;
   const url=new URL(path,base);
   if(url.origin!==location.origin)throw Error('Origine inattendue');
   const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
   if(!res.ok)throw Error(path);
   const code=await res.text();
   if(/<\/script/i.test(code)||!code.startsWith("'use strict';"))throw Error('Module invalide');
   if(path.startsWith('js/25-accueil.js')){
     const start='function begin(souvenir){';
     if(!code.includes(start))throw Error('Accueil incompatible');
     return code.replace(start,start+'if(window.embarquement)return window.embarquement();');
   }
   return code
 }));
 let i=0;
 html=html.replace(tags,()=>'<script>'+scripts[i++]+'</script>');
 const links=/<link rel="stylesheet" href="(style-[a-z0-9-]+\.css\?v=[0-9.]+)">/g;
 const sheets=[...html.matchAll(links)];
 if(!sheets.length||html.includes('<base '))throw Error('Feuilles incompatibles');
 const styles=new Map(await Promise.all(sheets.map(async ([,path])=>{
   const url=new URL(path,base);
   if(url.origin!==location.origin)throw Error('Origine inattendue');
   const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
   if(!res.ok)throw Error(path);
   const css=await res.text();
   if(/<\/style/i.test(css))throw Error('Feuille invalide');
   return [path,css]
 })));
 html=html.replace(links,(_,path)=>'<style>'+styles.get(path)+'</style>');
 const pattern=/assets\/(?:[a-z]+\/)+[a-z0-9-]+-[a-f0-9]{10}\.(?:webp|woff|ttf|pcm)\b/g;
 const queue=[...new Set(html.match(pattern))],values=new Map();
 if(queue.length!==112)throw Error('Inventaire des ressources incompatible');
 async function load(){
   while(queue.length){
     const path=queue.shift(),url=new URL(path,base);
     if(url.origin!==location.origin)throw Error('Origine inattendue');
     const sample=path.endsWith('.pcm');
     const controller=new AbortController();
     const timer=sample?setTimeout(()=>controller.abort(),10000):null;
     try{
       const res=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
       if(!res.ok)throw Error(path);
       const type=sample?'audio/pcm':path.endsWith('.webp')?'image/webp':'font/'+path.split('.').pop();
       const blob=new Blob([await res.arrayBuffer()],{type});
       const data=await new Promise((resolve,reject)=>{
         const reader=new FileReader();
         reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);
         reader.readAsDataURL(blob)
       });
       values.set(path,data)
     }catch(error){
       if(!sample)throw error;
       values.set(path,'')
     }finally{clearTimeout(timer)}
   }
 }
 await Promise.all(Array.from({length:6},load));
 return html.replace(pattern,path=>values.get(path))
}
