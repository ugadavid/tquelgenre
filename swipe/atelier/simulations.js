// Les choix d’essai vivent dans cet onglet seulement.
const initialLook={palette:'bonbon',material:'plain',typeface:'rounded',outfit:'auto',light:'auto',confetti:true,decor:true,companions:true};
const localDay=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const initialScene=()=>({date:localDay(),hour:new Date().getHours()+'',kind:'board',away:'5',absence:'cinema',fault:'404',party:'3',carry:'typo',quiet:false});
let look={...initialLook},scenario=initialScene(),preview=null,revision=0,alarm;
document.addEventListener('click',e=>{
 const shortcut=e.target.closest('[data-sim]');
 if(!shortcut)return;
 scenario.kind=shortcut.dataset.sim;
 if(location.hash==='#simulations'){e.preventDefault();navigate()}
});
const preset=new URLSearchParams(location.search).get('essai');
if(location.hash==='#simulations'){
 if(preset==='noel')Object.assign(scenario,{date:scenario.date.slice(0,4)+'-12-25',hour:'0'});
 if(preset==='panne')scenario.kind='fault';
 if(preset==='miette')scenario.kind='carry';
 if(preset==='retour')Object.assign(scenario,{kind:'away',away:'7200'});
}
function discardSimulation(){
 revision++;clearTimeout(alarm);preview?.remove();preview=null
}
function simulationForm(){
 const choices=(key,label,values,selected=look[key]??scenario[key])=>'<label>'+label+'<select name="'+key+'">'+
 Object.entries(values).map(([v,n])=>'<option value="'+v+'" '+(v===selected?'selected':'')+'>'+text(n)+'</option>').join('')+'</select></label>';
 const toggle=(key,label)=>'<label class="tick"><input type="checkbox" name="'+key+'" '+((look[key]??scenario[key])?'checked':'')+'>'+label+'</label>';
 const scenes=(family,carry=false)=>Object.fromEntries(catalogue.filter(c=>c.id.startsWith(family+'.')&&(!carry||c.carry)).map(c=>[c.id.split('.')[1],carry?c.carry:c.title]));
 const hours=Object.fromEntries(Array.from({length:24},(_,i)=>[i,String(i).padStart(2,'0')+' h']));
 const kind=scenario.kind;
 const conditions={
   board:'Regarde la première carte, les tenues et le décor.',
   away:'Le jeu choisit la scène selon la durée et les complicités.',
   absence:'La régie impose la surprise, même si les complicités spontanées sont désactivées.',
   party:'La fête se joue sans gagner de points.',
   carry:'Le souvenir apparaît sur le premier mot.',
   fault:'Ces écrans sont joués localement. Aucune requête au serveur.',
   storage:'La copie essaie de sauvegarder ses réglages dans le cadre isolé. Le refus est attendu.'
 };
 main.innerHTML=`<div class="heading first"><h1>Simulations</h1><a href="#bureau">Retour au bureau</a></div>
 <p class="simIntro">Une partie fictive, sans son. Tes réglages d’essai restent dans cet onglet. Ton jeu et ton album restent intacts.</p>
 <div class="simLayout"><form id="bench">
 <fieldset><legend>01 · Dans le jeu</legend><p>Essaie les choix du joueur sur une copie.</p>
 <div class="pair">${choices('palette','Palette',{bonbon:'Bonbon',lagon:'Lagon',sorbet:'Sorbet',foret:'Forêt',aurore:'Aurore',minuit:'Minuit'})}
 ${choices('material','Carte',{plain:'Classique',paper:'Papier',wood:'Bois',glass:'Verre',metal:'Métal',holo:'Holo'})}
 ${choices('typeface','Écriture',{rounded:'Originale',pencil:'Crayon',book:'Livre',poster:'Affiche',pen:'Plume',mono:'Machine'})}
 ${choices('outfit','Tenue',{auto:'Calendrier',classic:'Classique',daily:'Au fil du jour',noel:'Noël',nouvelan:'Nouvel An',paques:'Pâques',halloween:'Halloween',printemps:'Printemps',ete:'Été',automne:'Automne',hiver:'Hiver'})}
 ${choices('light','Lumière',{auto:'Selon l’heure',original:'Originale',morning:'Matin',noon:'Midi',evening:'Soir',night:'Nuit'})}
 ${toggle('companions','Complicités')}${toggle('decor','Décors')}${toggle('confetti','Confettis')}</div>
 <button type="button" id="clearLook">Rétablir ces préférences</button></fieldset>
 <fieldset><legend>02 · À la régie</legend><p>Force les circonstances de l’essai.</p>
 <div class="pair"><label>Date<input type="date" min="1900-01-01" max="2199-12-31" required name="date" value="${scenario.date}"></label>${choices('hour','Heure',hours)}</div>
 <div class="shortcuts"><button type="button" id="christmas">Noël à minuit</button><button type="button" id="nap">Pyjama à midi</button></div>
 ${choices('kind','Situation',{board:'Première carte',away:'Retour après une absence',absence:'Surprise imposée',party:'Fête',carry:'Souvenir en partie',fault:'Panne simulée',storage:'Stockage indisponible'})}
 <div id="specific">${kind==='fault'?choices('fault','Erreur',{404:'404 · Page introuvable',500:'500 · Erreur du serveur',503:'503 · Service indisponible',504:'504 · Délai dépassé'}):kind==='away'?choices('away','Temps écoulé',{3:'3 secondes',5:'5 secondes',60:'1 minute',7199:'1 h 59 min 59 s',7200:'2 heures'}):kind==='absence'?choices('absence','Surprise',scenes('absence')):kind==='party'?choices('party','Fête',scenes('fete')):kind==='carry'?choices('carry','Souvenir',scenes('ile',true)):''}</div>
 <p>${conditions[kind]}</p>${toggle('quiet','Simuler les mouvements réduits')}
 <button type="button" id="clearScene">Effacer les circonstances</button></fieldset><button class="seeSim" type="submit">Rejouer et voir le résultat ↑</button>
 </form><section class="monitor"><div class="monitorTop"><strong>Partie témoin</strong><button form="bench" id="launchSim">▶ Rejouer</button></div>
 <div id="sample"></div><output id="report" role="status"></output><small>Copie isolée · 0 point réel · son coupé</small></section></div>`;
 const form=$('#bench');
 form.onsubmit=e=>{e.preventDefault();runSimulation();
   if(matchMedia('(max-width:850px)').matches)$('.monitor').scrollIntoView({block:'start'})};
 form.onchange=e=>{
   const el=e.target;
   if(!el.validity.valid||!form.checkValidity())return;
   const data=new FormData(form);
   for(const input of form.querySelectorAll('[name]')){
     if(input.disabled)continue;
     const obj=Object.hasOwn(look,input.name)?look:scenario;
     obj[input.name]=input.type==='checkbox'?input.checked:data.get(input.name)
   }
   if(el.name==='kind'){simulationForm();$('#bench [name=kind]').focus({preventScroll:true})}
   else runSimulation()
 };
 function change(id,fn){
   $('#'+id).onclick=()=>{fn();simulationForm();$('#'+id).focus({preventScroll:true})}
 }
 change('clearLook',()=>look={...initialLook});
 change('clearScene',()=>scenario=initialScene());
 change('christmas',()=>{Object.assign(scenario,{date:scenario.date.slice(0,4)+'-12-25',hour:'0',kind:'board'});Object.assign(look,{outfit:'auto',light:'auto'})});
 change('nap',()=>{Object.assign(scenario,{hour:'12',kind:'board'});Object.assign(look,{outfit:'daily',light:'night'})});
 runSimulation()
}
async function runSimulation(){
 discardSimulation();
 const token=revision;
 if(document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches){
   const el=$('#bench [name=quiet]');el.checked=true;el.disabled=true
 }
 $('#report').textContent='Préparation de la copie…';
 try{
   sourceStudio??=moteurStudio().then(html=>URL.createObjectURL(new Blob([html],{type:'text/html'})));
   const src=await sourceStudio;
   if(token!==revision)return;
   preview=document.createElement('iframe');
   preview.title='Simulation sans score';preview.tabIndex=-1;
   preview.setAttribute('sandbox','allow-scripts');preview.src=src;
   $('#sample').append(preview);
   alarm=setTimeout(()=>{discardSimulation();$('#report').textContent='Délai dépassé. Relance la simulation.'},20000)
 }catch{sourceStudio=null;if(token===revision)$('#report').textContent='Copie indisponible. Relance la simulation.'}
}
window.addEventListener('message',e=>{
 if(!preview||e.source!==preview.contentWindow)return;
 if(e.data?.studio==='prêt'){
   const souvenir=byId('ile.'+scenario.carry);
   preview.contentWindow.postMessage({simulation:{...scenario,look,prop:Object.keys(souvenir.variants)[0],quiet:scenario.quiet||document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches}},'*')
 }else if(e.data?.simulation){
   clearTimeout(alarm);
   const {label,id,detail}=e.data.simulation;
   $('#report').textContent=[label,id?byId('absence.'+id)?.title:'',detail].filter(Boolean).join(' · ')
 }
});

matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{
 if($('#bench'))simulationForm()
});
