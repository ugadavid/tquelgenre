'use strict';
// One saved level per cue. The same timbre can be softer for KO than for OK.
const soundNames={paneTap:"Retour",bounceHome:"Attente",soothe:"Réconfort",petal:"Cadeau",beatHeart:"Câlin",giggles:"Secret",flap:"Cartons",tumble:'Chute',canvas:'Chevalet',grin:'Sourire',whistle:'Sifflement',rub:'Gomme',slide:'Frontière',bump:'Choc des mascottes',soap:'Bulles de savon',poc:'POC',drums:'Batterie',guitar:'Guitare',main:'Volume général',paper:'Papier',shutter:'Déclencheur',saucer:'Soucoupe',cloth:'Chiffon',ok:'OK',ko:'KO',throw:'Envoi de la carte',flip:'Retournement de la carte',on:'Activation du son'};
const volumeDefaults={paneTapLevel:38,bounceHomeLevel:38,sootheLevel:35,petalLevel:40,beatHeartLevel:40,gigglesLevel:40,flapLevel:40,tumbleLevel:40,canvasLevel:40,grinLevel:35,whistleLevel:35,rubLevel:40,slideLevel:40,bumpLevel:45,soapLevel:40,pocLevel:50,drumsLevel:48,guitarLevel:42,mainLevel:100,paperLevel:60,shutterLevel:65,saucerLevel:55,clothLevel:45,throwLevel:100,flipLevel:100,onLevel:100};
for(const side of ['ok','ko'])for(const tone of Object.keys(tones)){
 if(tone!=='mute')volumeDefaults[side+'_'+tone+'Level']=100
}
const cueKey=id=>id==='ok'||id==='ko'?id+'_'+options[id+'Tone']:id;
const levelFor=id=>options[cueKey(id)+'Level']??0;
const faders=new Map();
for(const el of $('#tonesPane').querySelectorAll('[data-fader]')){
 const id=el.dataset.fader,input=document.createElement('input'),value=document.createElement('span');
 input.type='range';input.min='0';input.max='100';input.step='1';input.id=id+'Level';
 value.setAttribute('aria-hidden','true');el.append(input,value);
 faders.set(id,{input,value});
 input.oninput=()=>{
  if(input.disabled)return;
  const key=cueKey(id);
  options[key+'Level']=input.valueAsNumber;
  setGain(key);renderMixer();saveOptions()
 }
}
for(const button of $('#tonesPane').querySelectorAll('[data-test-sound]')){
 const id=button.dataset.testSound;
 button.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4Q6 2 8 3L21 11Q22.5 12 21 13L8 21Q6 22 6 20Z"/></svg>');
 nameButton(button,'Écouter · '+soundNames[id]);
 button.onclick=()=>testEffect(id)
}
$('#mainSwitch').onclick=()=>setOptions({sound:!options.sound});
$('#paperSwitch').onclick=()=>{stopPreview();stopPaper();setOptions({paperSound:!options.paperSound})};
$('#tryBook').onclick=()=>{stopPreview();scrapbook.show('demo')};
$('#moreSounds').ontoggle=()=>{
 if(!$('#moreSounds').open)stopPreview();
 else if(prefs.open&&!$('#tonesPane').inert){
  const target=document.activeElement?.closest('#moreSounds .mixLine')||$('#moreSounds');
  target.scrollIntoView({block:'nearest'})
 }
};
function renderMixer(){
 const audible=options.sound&&options.mainLevel>0;
 $('#mainSwitch').setAttribute('aria-checked',String(options.sound));
 $('#mainSwitch use').setAttribute('href',audible?'#vol':'#mute');
 $('#paperSwitch').setAttribute('aria-checked',String(options.paperSound));
 for(const [id,{input,value}] of faders){
  const tone=options[id+'Tone'],silent=tone==='mute',n=levelFor(id);
  input.setAttribute('aria-label',soundNames[id]+(tone?' · '+tones[tone]:''));
  if(input.valueAsNumber!==n)input.value=n;
  input.disabled=silent||id==='paper'&&!options.paperSound;
  value.textContent=silent?'—':n+' %';
  input.setAttribute('aria-valuetext',silent?'Silence':n+' %');
  input.style.setProperty('--progress',n+'%')
 }
 for(const b of $('#tonesPane').querySelectorAll('[data-test-sound]')){
  const id=b.dataset.testSound;
  b.disabled=!audible||levelFor(id)===0||id==='paper'&&!options.paperSound
 }
 $('#toneHint').textContent=!options.sound?'Son coupé · Réactive « Général » pour écouter.':!audible?'Volume général à zéro.':'Touche un son pour l’écouter.'
}
