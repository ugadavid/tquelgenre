'use strict';
const defaults=Object.freeze({mascots:'float',decor:true,confetti:true,sound:true,paperSound:false,...volumeDefaults,palette:'bonbon',okTone:'bubbles',koTone:'bubbles',
 typeface:'rounded',wordInk:'auto',wordSize:100,material:'plain',style:'classic',pace:2,sensitivity:2,pick:true,edge:false,good:true,bad:true,interaction:'full',companions:true,celebrate:true,light:'original',daily:false,scenery:'moments',outfit:'classic'});
const trialSheet=$('#trialSheet');
const levels=$('#levels'),demoButton=$('#showMoves'),friendsPane=$('#friendsPane');
const party=$('#party'),partyPads=$('#partyPads'),partySwitch=$('#celebrate'),scoreNow=$('#toScore');
let celebration=null,finishTimer=0;
let demo=null;
function updateHint(){
 const active=!friendsPane.inert,still=options.mascots!=='float',quiet=motion.matches;
 const parties=!$('#partyPane').inert;
 partySwitch.hidden=!laboHost.player&&!parties;
 partySwitch.setAttribute('aria-checked',String(options.celebrate));
 for(const b of partyPads.children)b.disabled=ui.phase!=='ready';
 const note=$('#partyNote');
 note.hidden=!parties||(!still&&!quiet);
 note.textContent=quiet?'Animations limitées par ton appareil.':still?'Pour les voir bouger, choisis Décor → Animées.':'';
 sampleButton.hidden=typePane.inert;
 sampleButton.disabled=ui.phase!=='ready';
 $('#hintText').hidden=!typePane.inert;
 $('#trialHand').toggleAttribute('hidden',active||parties||!typePane.inert);
 demoButton.hidden=!active||quiet||(!still&&options.interaction==='none');
 $('#hintText').textContent=!stockPane.inert?stockHint(quiet):parties?'':!active?(!$('#flyingPane').inert?'Maintiens un coin du bas':'Glisse MBolo autant que tu veux'):quiet?'Ton appareil limite les animations.':
  still?(options.mascots==='off'?'Mascottes masquées':'Mascottes fixes'):
  ({none:'Les mascottes flottent tranquillement',eyes:'Guide leurs yeux avec MBolo',reach:'Approche MBolo de leurs pattes',full:'3 allers-retours sans lâcher'})[options.interaction];
 friendship.refresh();
 if(demoButton.hidden)return;
 demoButton.disabled=ui.phase!=='ready';
 const title=still?'Les animer':demo?'Arrêter':'Aperçu';
 if(demoButton.textContent===title)return;
 demoButton.innerHTML='<svg aria-hidden="true" viewBox="0 0 16 16">'+(demo?'<rect x="2" y="2" width="12" height="12" rx="3"/>':'<path d="M3 2Q3 0 5 1L15 8 5 15Q3 16 3 14Z"/>')+'</svg>';
 demoButton.append(title);
}
let buzzFailed=false;
function renderBuzz(){
 const all=Object.keys(pulses).every(k=>options[k]);
 for(const b of trialSheet.querySelectorAll('[data-buzz]'))b.setAttribute('aria-checked',String(options[b.dataset.buzz]));
 $('#toggleBuzz').textContent=all?'Tout couper':'Tout activer';
 $('#buzzStatus').textContent=typeof navigator.vibrate!=='function'?'Vibreur inaccessible ici.':buzzFailed?'Vibration refusée ici.':'Selon ton appareil et ses réglages.';
}
function pulse(key){
 if(!options[key]||document.hidden||typeof navigator.vibrate!=='function')return;
 let failed=false;
 try{failed=navigator.vibrate(pulses[key])===false}catch{failed=true}
 if(buzzFailed!==failed){buzzFailed=failed;renderBuzz()}
}
function stopBuzz(){
 try{if(typeof navigator.vibrate==='function'&&Object.keys(pulses).some(k=>options[k]))navigator.vibrate(0)}catch{}
}
function applyTheme(key){
 const page=document.body;
 if(page.dataset.theme===key)return;
 page.dataset.theme=key;
 const original=key==='bonbon';
 $('meta[name="theme-color"]').content=key==='minuit'?'#101227':'#f6f7ff';
 lanes.forEach((lane,i)=>{
  const c=themes[key][i+1],side=i?'--right-':'--left-';
  for(const name of ['light','dark','glow','lip','shadow','hue','sat','value']){
   lane.style.setProperty('--'+name,original?'':c[name])
  }
  const colors={ink:c.ink,edge:c.lip,haze:c.light+'2e',wash:c.glow+'42',trail:c.light,article:key==='minuit'?c.ink:c.shadow};
  for(const [name,value] of Object.entries(colors))page.style.setProperty(side+name,original?'':value)
 })
}
function makeChoices(){
 for(const [key,[name,color]] of Object.entries(throws)){
  const label=document.createElement('label'),input=document.createElement('input');
  label.style.setProperty('--symbol',color);input.type='radio';input.name='style';input.value=key;
  label.append(input);label.insertAdjacentHTML('beforeend',icon(key));label.append(name);$('#styles').append(label)
 }
 for(const [key,[name,left,right]] of Object.entries(themes)){
  const label=document.createElement('label'),input=document.createElement('input'),pair=document.createElement('span');
  label.className='sample';input.type='radio';input.name='palette';input.value=key;
  pair.className='pair';pair.setAttribute('aria-hidden','true');
  for(const c of [left,right]){
   const sw=document.createElement('i');sw.style.setProperty('--light',c.light);sw.style.setProperty('--dark',c.dark);
   pair.append(sw)
  }
  label.append(input,pair,name);label.insertAdjacentHTML('beforeend',icon('tick'));
  $('#swatches').append(label)
 }
 for(const result of ['ok','ko']){
  const pads=document.createElement('div');pads.className='pads';
  for(const [key,label] of Object.entries(tones)){
   const b=document.createElement('button');b.innerHTML=icon(key);b.append(label);
   b.dataset.key=result+'Tone';b.dataset.tone=key;
   b.setAttribute('aria-label',label+' pour '+result.toUpperCase());
   b.onclick=()=>{
    setOptions({[b.dataset.key]:key});
    previewSound(result==='ok',b)
   };
   pads.append(b)
  }
  $('#'+result+'Pads').append(pads)
 }
}
makeChoices();
const lightsOfDay={original:'D’origine',auto:'Heure locale',morning:'Matin',noon:'Midi',evening:'Soir',night:'Nuit'};
function daylightAt(date){
 const hour=date.getHours();
 return hour<6?'night':hour<11?'morning':hour<17?'noon':hour<21?'evening':'night'
}
const suits={noel:'Noël',nouvelan:'Nouvel An',paques:'Pâques',halloween:'Halloween',printemps:'Printemps',ete:'Été',automne:'Automne',hiver:'Hiver'};
function dayKey(date){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
// Sunday of Western Easter, Gregorian computus.
function easterSunday(y){
 const div=Math.floor,a=y%19,b=div(y/100),c=y%100,d=div(b/4),e=b%4,f=div((b+8)/25),g=div((b-f+1)/3);
 const h=(19*a+b-d-g+15)%30,i=div(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=div((a+11*h+22*l)/451);
 const n=h+l-7*m+114;
 return new Date(y,div(n/31)-1,n%31+1,12)
}
function automaticSuit(date){
 const y=date.getFullYear(),mon=date.getMonth()+1,md=mon*100+date.getDate();
 if(md>=1220&&md<=1226)return 'noel';
 if(md===1231||md<=102)return 'nouvelan';
 if(md===1031)return 'halloween';
 if(mon===3||mon===4){
  const sunday=easterSunday(y);
  if(dayKey(date)===dayKey(sunday))return 'paques';
  sunday.setDate(sunday.getDate()+1);
  if(dayKey(date)===dayKey(sunday))return 'paques'
 }
 return ['hiver','printemps','ete','automne'][Math.floor(mon%12/3)]
}

function readOptions(){
 const result={...defaults};
 try{
  const saved=JSON.parse(laboStorage.getItem(settingsKey));
  if(typeof saved?.light==='string'&&Object.hasOwn(lightsOfDay,saved.light))result.light=saved.light;
  if(typeof saved?.outfit==='string'&&(Object.hasOwn(suits,saved.outfit)||['auto','classic'].includes(saved.outfit)))result.outfit=saved.outfit;
  // 0.1.1.7 wrote 'animated' even on unrelated changes. Migrate that default once.
  if(['moments','continuous','still','off'].includes(saved?.scenery))result.scenery=saved.scenery;
  else if(saved?.scenery==='animated')result.scenery='moments';
  else if(saved?.decor===false)result.scenery='off';
  if(['float','still','off'].includes(saved?.mascots))result.mascots=saved.mascots;
  if(typeof saved?.palette==='string'&&Object.hasOwn(themes,saved.palette))result.palette=saved.palette;
  for(const key of ['okTone','koTone'])if(typeof saved?.[key]==='string'&&Object.hasOwn(tones,saved[key]))result[key]=saved[key];
  for(const key of Object.keys(volumeDefaults)){
   const n=saved?.[key];if(Number.isInteger(n)&&n>=0&&n<=100)result[key]=n
  }
  if(typeof saved?.paperSound==='boolean')result.paperSound=saved.paperSound;
  for(const key of ['decor','confetti','sound','celebrate','daily','companions',...Object.keys(pulses)])if(typeof saved?.[key]==='boolean')result[key]=saved[key];
  const sz=saved?.wordSize;
  if(Number.isInteger(sz)&&sz>=minSize&&sz<=maxSize&&(sz-minSize)%sizeStep===0)result.wordSize=sz;
  if(typeof saved?.wordInk==='string'&&Object.hasOwn(inks,saved.wordInk))result.wordInk=saved.wordInk;
  if(typeof saved?.typeface==='string'&&Object.hasOwn(typefaces,saved.typeface))result.typeface=saved.typeface;
  if(typeof saved?.material==='string'&&Object.hasOwn(stocks,saved.material))result.material=saved.material;
  if(typeof saved?.style==='string'&&Object.hasOwn(throws,saved.style))result.style=saved.style;
  if(['none','eyes','reach','full'].includes(saved?.interaction))result.interaction=saved.interaction;
  for(const key of ['pace','sensitivity'])if(Number.isInteger(saved?.[key])&&saved[key]>=0&&saved[key]<=4)result[key]=saved[key];
 }catch{}
 return result
}
const options=readOptions();
laboHost.configure?.(options);
function renderOptions(){
 renderStock();renderType();
 applyTheme(options.palette);
 renderLight();
 app.dataset.mascots=options.mascots;app.classList.toggle('plain',!options.decor);
 prefs.querySelectorAll('input[type=radio]').forEach(input=>input.checked=input.value===options[input.name]);
 prefs.querySelectorAll('[data-tone]').forEach(b=>b.setAttribute('aria-pressed',String(options[b.dataset.key]===b.dataset.tone)));
 renderMixer();
 for(const key of ['decor','confetti'])$('#'+key).setAttribute('aria-checked',String(options[key]));
 const b=$('#sound');b.innerHTML=icon(options.sound?'vol':'mute');
 b.setAttribute('aria-pressed',String(options.sound));nameButton(b,options.sound?'Couper le son':'Activer le son');
 $('#quiet').hidden=!motion.matches;
 $('#quietTrial').hidden=!motion.matches;
 $('#styles').querySelectorAll('input').forEach(input=>input.checked=input.value===options.style);
 levels.querySelectorAll('input').forEach(input=>input.checked=input.value===options.interaction);
 updateHint();
 for(const [id,names,out] of [['pace',speedNames,'paceValue'],['sensitivity',distances,'distanceValue']]){
  const input=$('#'+id);input.value=options[id];input.setAttribute('aria-valuetext',names[options[id]]);
  $('#'+out).textContent=names[options[id]]
 }
 renderBuzz()
}
function setOptions(changes){
 Object.assign(options,changes);if(changes.sound||changes.paperSound)warmSamples();friendship.settings();renderOptions();dress();
 if(!options.sound)silence();
 else for(const key of Object.keys(changes))if(Object.hasOwn(volumeDefaults,key))setGain(key.slice(0,-5));
 saveOptions()
}
function saveOptions(){
 try{laboStorage.setItem(settingsKey,JSON.stringify(options));$('#volatile').hidden=$('#trialStorage').hidden=true}
 catch{$('#volatile').hidden=$('#trialStorage').hidden=false}
}
lanes.forEach((lane,i)=>{
 const tag=document.createElement('span');tag.className='testResult trialOnly';
 tag.innerHTML=icon(i?'tick':'cross')+(i?'OK':'KO');lane.append(tag);
 const article=document.createElement('span');article.className='article';article.setAttribute('aria-hidden','true');
 article.textContent=i?'un':'une';lane.append(article)
});
// The clock uses local civil time. It never writes the chosen palette or the calendar.
