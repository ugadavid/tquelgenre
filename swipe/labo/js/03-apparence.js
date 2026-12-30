'use strict';
// Each pair uses the same pigments for its miniature, the board and the gesture.
function paint(light,dark,glow,lip,shadow,ink,hue,sat=1,value=1){
 return {light,dark,glow,lip,shadow,ink,hue:hue+'deg',sat,value}
}
const themes={
 bonbon:['Bonbon',paint('#ff94c2','#ff63aa'),paint('#7ecaff','#4f9bff')],
 lagon:['Lagon',
  paint('#ffab87','#fa665b','#ffccb1','#eb594d','#ba383c','#f56858',42,1.12),
  paint('#5edecf','#0aacb4','#94f3e5','#0895a0','#066d83','#08a3aa',-31,1.16)],
 sorbet:['Sorbet',
  paint('#c89aff','#9761ec','#e2c4ff','#834bd7','#6734b2','#9a60ec',-55,1.06),
  paint('#ffba65','#fc842d','#ffdc90','#ed751d','#bb5313','#ee8219',177,1.35)],
 foret:['Forêt',
  paint('#ffcb57','#efa131','#ffe38b','#de8b17','#ac5e09','#e6a01e',77,1.5,1.16),
  paint('#67c990','#1b956e','#a6ebad','#158263','#146048','#1d9e71',-57,.87)],
 aurore:['Aurore',
  paint('#67dece','#20b998','#a9f6e5','#099f85','#08725c','#11ab92',-145,1.16),
  paint('#a295ff','#7255e7','#d1bcff','#6249cc','#4b32a7','#7853e9',48,1.1)],
 minuit:['Minuit',
  paint('#783e89','#492153','#ac5298','#3e1a47','#34113b','#fa91cd',-6),
  paint('#29559a','#1a2e66','#377cbf','#12275c','#13224c','#7dc6ff',6)]
};
const tones={bubbles:'Bulles',crystal:'Cristal',wood:'Bois',arcade:'Arcade',mute:'Silence'};
const throws={
 classic:['Classique','#6861ce'],spring:['Élastique','#169e86'],comet:['Comète','#ed8b26'],
 twister:['Tornade','#3286d9'],magic:['Magie','#b14acc'],fast:['Express','#ea5374']
};
const speedNames=['Très lente','Lente','Normale','Rapide','Très rapide'];
const distances=['Très courte','Courte','Normale','Longue','Très longue'];
const pulses={pick:12,edge:20,good:32,bad:[22,52,22]};
// Display only. Gesture thresholds, card order and scoring stay independent of the finish.
// The six colours run from the illuminated outer lip through the crease to the reverse.
const stocks={
 plain:{label:'Classique',flex:1},
 paper:{label:'Papier',flex:1.26,
  day:'fff9e6 eedaba b19672 ecdbb7 fff7df fff4d2',night:'dcbca0 866863 382633 4a3641 5e454b 967763'},
 wood:{label:'Bois',flex:.32,
  day:'ffdf97 d59550 95512a eca967 ffd99e f4bc81',night:'e59c64 a95b38 361b1c 582b24 733f2e a86742'},
 glass:{label:'Verre',flex:.18,
  day:'ffffff a1ecff 67b2d8 bfe7ff f5ffff d3fbff',night:'eaffff 67dffb 124b6d 145a7c 226887 70cdeb'},
 metal:{label:'Métal',flex:.12,
  day:'f5fcff 8396b0 132237 394a65 4b5c77 9fb8d0'},
 holo:{label:'Holo',flex:.78,
  day:'fffbd1 f5c3fc 9f95e0 bce8ff fff3ff a1fcef',night:'ffd8ff 849dff 3c2569 32245f 613f8d 85eddc'}
};
const swatchList=$('#stocks'),lustre=$('#lustre'),stockPane=$('#stockPane');
for(const [id,m] of Object.entries(stocks)){
 const tile=document.createElement('label');
 tile.innerHTML='<input name="material" type="radio" value="'+id+'"><i data-stock="'+id+'" aria-hidden="true"></i>'+m.label;
 swatchList.append(tile)
}
swatchList.onchange=e=>{
 const id=e.target.value;
 if(!Object.hasOwn(stocks,id))return;
 if(ui.drag)release(null,true);
 setOptions({material:id});
 if(!motion.matches&&!ui.drag&&id!=='plain'&&ui.phase==='ready'){
  lustre.animate([{transform:'translate3d(-28%,0,0)'},{transform:'translate3d(22%,0,0)',offset:.62},
   {transform:'translate3d(-5%,0,0)'}],{duration:570,easing:'ease-in-out'})
 }
};
function renderStock(){
 const id=options.material;
 if((deck.dataset.stock||'plain')!==id){
  lustre.getAnimations().forEach(a=>a.cancel());
  if(id==='plain')delete deck.dataset.stock;
  else deck.dataset.stock=id
 }
 for(const radio of swatchList.querySelectorAll('input'))radio.checked=radio.value===id
}
function stockHint(quiet){
 if(quiet)return 'Touche MBolo pour voir le verso';
 switch(options.material){
  case 'plain':return 'Choisis une matière pour MBolo';
  case 'paper':return 'Soulève un coin du papier';
  case 'wood':return 'Glisse sur le bois gravé';
  default:return 'Glisse doucement pour voir les reflets'
 }
}
// One translated light band, clipped to the sheet. No sensor, timer or idle animation.
function reflectCard(x,y){
 if(!deck.dataset.stock||motion.matches)return;
 const u=clamp(x*46-y*9,-28,28),v=clamp(y*25,-15,15);
 lustre.style.transform='translate3d('+u.toFixed(2)+'%,'+v.toFixed(2)+'%,0)'
}
// Only the word, the practice sample and the reflected word under the flap use this choice.
const typefaces={
 rounded: {name:'Originale',family:'Nu',           weight:700,stroke:.035,cap:20,tracking:-.012,credit:'Nunito'},
 pencil:  {name:'Crayon',  family:'TQGCrayon',   weight:700,stroke:.009,cap:26,tracking:0,credit:'Caveat'},
 book:    {name:'Livre',   family:'TQGLivre',    weight:700,stroke:0,cap:19.5,tracking:-.016,credit:'Fraunces'},
 poster:  {name:'Affiche', family:'TQGAffiche',  weight:700,stroke:0,cap:23.5,tracking:.012,credit:'Barlow Condensed'},
 pen:     {name:'Plume',   family:'TQGPlume',    weight:700,stroke:0,cap:19,tracking:0,credit:'Lora Italic',italic:true},
 mono:    {name:'Machine', family:'TQGMachine',  weight:400,stroke:.025,cap:18.8,tracking:0,credit:'DM Mono'}
};
const letters=$('#letters'),typePane=$('#typePane'),sampleButton=$('#exampleWord');
const trialText=$('#mbolo strong'),gameText=$('#word');
const examples=['MBolo','éclair','cœur','forêt','parapluie','bibliothèque'];
let exampleIndex=0;
function typeStyle(el,t){
 el.style.fontFamily=t.family+', Nu, sans-serif';
 el.style.fontStyle=t.italic?'italic':'normal';
 el.style.fontWeight=t.weight;
 el.style.letterSpacing=t.tracking+'em';
 el.style.webkitTextStrokeWidth=t.stroke+'em'
}
function fontSpec(t,px){
 return (t.italic?'italic ':'')+t.weight+' '+px+'px '+t.family+', Nu, sans-serif'
}
for(const [id,t] of Object.entries(typefaces)){
 const label=document.createElement('label');
 label.title=t.credit;
 label.innerHTML='<input name="typeface" type="radio" value="'+id+'"><em aria-hidden="true">Abc</em>'+t.name;
 const abc=label.querySelector('em');
 typeStyle(abc,t);
 abc.style.fontSize=t.cap/20+'em';
 const sample=document.createElement('span');
 abc.before(sample);sample.append(abc);
 letters.append(label)
}
// The same ink follows the word across cards. Dark surfaces get a lighter shade.
const inks={
 auto:      {label:'Auto'},
 berry:     {label:'Framboise',dot:'#ed407d',day:'#bd1355',wood:'#69002e',dark:'#ffbfdb'},
 amber:     {label:'Ambre',    dot:'#f69823',day:'#a94a00',wood:'#5e2000',dark:'#ffd187'},
 mint:      {label:'Menthe',   dot:'#18b081',day:'#00744b',wood:'#003b27',dark:'#83f8bc'},
 lagoon:    {label:'Lagon',    dot:'#0bb2ce',day:'#006987',wood:'#00384b',dark:'#86f1ff'},
 cobalt:    {label:'Cobalt',   dot:'#4275ee',day:'#244ec6',wood:'#172d84',dark:'#b8d3ff'},
 violet:    {label:'Violette', dot:'#9b52e4',day:'#752db4',wood:'#51167f',dark:'#eac5ff'}
};
const inkList=$('#inks');
for(const [id,ink] of Object.entries(inks)){
 const tile=document.createElement('label');
 tile.title=id==='auto'?'Couleur d’origine de la carte':ink.label;
 const radio=document.createElement('input');
 radio.type='radio';radio.name='wordInk';radio.value=id;
 radio.setAttribute('aria-label',ink.label);
 const swatch=document.createElement('span');
 swatch.setAttribute('aria-hidden','true');
 if(id==='auto')swatch.textContent=ink.label;
 else{
  swatch.style.setProperty('--drop',ink.dot);
  swatch.style.setProperty('--shade',ink.day);
  swatch.innerHTML=icon('tick')
 }
 tile.append(radio,swatch);inkList.append(tile)
}
function renderInk(){
 const id=options.wordInk;
 const dark=options.material==='metal'||document.body.matches('[data-light=night],[data-theme=minuit]');
 const shade=dark?'dark':options.material==='wood'?'wood':'day';
 // Empty inline color restores the original material, including its embossing.
 gameText.style.color=trialText.style.color=inks[id][shade]||'';
 for(const radio of inkList.querySelectorAll('input'))radio.checked=radio.value===id
}
inkList.onchange=e=>{
 const id=e.target.value;
 if(!Object.hasOwn(inks,id))return;
 if(ui.drag)release(null,true);
 options.wordInk=id;
 renderInk();saveOptions();
 if(ui.trial){
  finishTurn();shutFold();showTrialBack(false);
  $('#live').textContent=inks[id].label+' · '+trialText.textContent
 }
};
const wordSize=$('#wordSize'),resetWordSize=$('#resetWordSize');
const minSize=Number(wordSize.min),maxSize=Number(wordSize.max),sizeStep=Number(wordSize.step);
function renderSize(){
 const size=options.wordSize,display=size+' %';
 if(wordSize.valueAsNumber!==size)wordSize.valueAsNumber=size;
 wordSize.setAttribute('aria-valuetext',display);
 wordSize.style.setProperty('--progress',100*(size-minSize)/(maxSize-minSize)+'%');
 $('#wordSizeValue').textContent=display;
 resetWordSize.setAttribute('aria-label',display+' · Revenir à la taille de 100 %')
}
function resizeWords(size){
 if(ui.drag)release(null,true);
 if(ui.trial&&(trialBack||turning)){finishTurn();shutFold();showTrialBack(false)}
 if(size===options.wordSize)return;
 // Keep the gesture local to the text. Leave the lighting, wardrobe and game alone.
 options.wordSize=size;
 renderSize();fitWords();saveOptions()
}
wordSize.oninput=()=>resizeWords(wordSize.valueAsNumber);
resetWordSize.onclick=()=>resizeWords(defaults.wordSize);
const ruler=document.createElement('canvas').getContext('2d');
function fitLetters(el,trial){
 const t=typefaces[options.typeface],word=el.textContent;
 if(!word)return;
 const original=t===typefaces.rounded;
 typeStyle(el,t);
 const mb=trial&&original&&word==='MBolo';
 if(mb){
  el.style.removeProperty('letter-spacing');
  el.style.removeProperty('-webkit-text-stroke-width');
  if(options.wordSize===100){el.style.removeProperty('font-size');return}
 }
 let base=mb?23:trial?t.cap*1.14:t.cap;
 if(original&&!mb)base=Math.min(base,153/word.length);
 // Preserve the original at 100%. When space is tight, spread the remaining
 // room over the whole slider travel rather than stopping halfway through.
 const scale=options.wordSize/100,limit=maxSize/100;
 let widthLimit=Infinity;
 if(ruler){
  ruler.font=fontSpec(t,100);
  const m=ruler.measureText(word);
  const overshoot=Math.max(0,m.actualBoundingBoxLeft||0,(m.actualBoundingBoxRight||0)-m.width);
  const em=Math.max(1,(m.width+2*overshoot)/100+(mb?-.045:t.tracking)*word.length+(mb?0.027:t.stroke));
  if(!mb)base=Math.min(base,82/em);
  widthLimit=89/em
 }
 const extra=Math.min(base*(limit-1),Math.max(0,widthLimit-base));
 const cap=scale<=1?base*scale:base+extra*(scale-1)/(limit-1);
 el.style.fontSize='min('+cap.toFixed(3)+'cqw,'+(t.cap*1.22*scale).toFixed(3)+'cqh)'
}
function fitWords(){fitLetters(trialText,true);fitLetters(gameText,false)}
function renderType(){
 renderSize();
 for(const radio of letters.querySelectorAll('input'))radio.checked=radio.value===options.typeface;
 fitWords()
}
function tryWord(index){
 exampleIndex=index;
 trialText.textContent=examples[index];
 fitLetters(trialText,true);
 if(ui.trial){
  finishTurn();shutFold();showTrialBack(false)
 }
}
letters.onchange=e=>{
 const id=e.target.value;
 if(!Object.hasOwn(typefaces,id))return;
 if(ui.drag)release(null,true);
 setOptions({typeface:id});
 if(ui.trial){
  tryWord(exampleIndex);
  $('#live').textContent=typefaces[id].name+' · '+trialText.textContent
 }
};
sampleButton.onclick=()=>{
 if(!ui.trial||!usable()||typePane.inert)return;
 tryWord((exampleIndex+1)%examples.length);
 $('#live').textContent=trialText.textContent
};
