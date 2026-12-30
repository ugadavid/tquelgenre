'use strict';
let audio,output,preview,paperTake;
const channels=new Map();
function arm(){
 if(!options.sound||!options.mainLevel)return false;
 warmSamples();
 try{
  if(!audio||audio.state==='closed'){
   audio=new (window.AudioContext||window.webkitAudioContext)();
   output=preview=paperTake=null;channels.clear()
  }
  if(!output){
   output=audio.createGain();output.gain.value=options.mainLevel/100;
   output.connect(audio.destination)
  }
  if(audio.state!=='running')audio.resume().catch(()=>$('#audioNotice').hidden=false);
  return true
 }catch{$('#audioNotice').hidden=false;return false}
}
function setGain(key){
 const node=key==='main'?output:channels.get(key);
 if(!node||!audio||audio.state==='closed')return;
 const t=audio.currentTime;
 node.gain.cancelScheduledValues(t);
 node.gain.setValueAtTime(node.gain.value,t);
 node.gain.linearRampToValueAtTime(options[key+'Level']/100,t+.012)
}
function channel(id){
 if(!options.sound||!options.mainLevel||!levelFor(id)||!output||!audio)return null;
 const key=cueKey(id);
 if(!channels.has(key)){
  const gain=audio.createGain();
  gain.gain.value=levelFor(id)/100;gain.connect(output);channels.set(key,gain)
 }
 return channels.get(key)
}
function silence(){
 stopPreview();stopPaper();
 if(!output)return;
 const old=output;output=null;channels.clear();
 const now=audio.currentTime;old.gain.cancelScheduledValues(now);
 old.gain.setTargetAtTime(0,now,.004);
 setTimeout(()=>old.disconnect(),35)
}
// Two close, dry paper turns, 400 ms each. PCM S16LE, mono, 24 kHz.
const pagePCM=['assets/sounds/page-d0bbf7acd1.pcm',38400];
const shutterPCM=['assets/sounds/shutter-332686c6fb.pcm',11520];
const saucerPCM=['assets/sounds/saucer-1899baf854.pcm',56160];
const clothPCM=['assets/sounds/cloth-082ab72a7f.pcm',28416];
const guitarPCM=['assets/sounds/guitar-1b1cdaff21.pcm',69600];
const drumsPCM=['assets/sounds/drums-3e6efa8582.pcm',69600];
const pocPCM=['assets/sounds/poc-437739036f.pcm',12000];
const effectsPCM={poc:pocPCM,drums:drumsPCM,guitar:guitarPCM,shutter:shutterPCM,saucer:saucerPCM,cloth:clothPCM};
// Loading never schedules playback. A missed cue must not sound after a cut.
const sampleBank=new Map();
function prepareSample(spec){
 const [url,size]=spec;
 if(sampleBank.has(spec))return sampleBank.get(spec);
 const slot={};sampleBank.set(spec,slot);
 function accept(bytes){
  if(bytes.byteLength!==size)throw Error('PCM incomplet');
  slot.bytes=bytes
 }
 function failed(){sampleBank.delete(spec)}
 if(url.startsWith('data:audio/pcm;base64,')){
  try{accept(Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer)}catch{failed()}
 }else if(url){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),10000);
  fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})
   .then(r=>{if(!r.ok)throw Error('PCM indisponible');return r.arrayBuffer()})
   .then(accept).catch(failed).finally(()=>clearTimeout(timer))
 }
 return slot
}
function warmSamples(){
 if(!options.sound||!options.mainLevel)return;
 for(const spec of Object.values(effectsPCM))prepareSample(spec);
 if(options.paperSound)prepareSample(pagePCM)
}
function sampleBuffer(spec){
 const slot=prepareSample(spec);
 if(!slot.bytes){
  const notice=$('#audioNotice');
  notice.textContent='Échantillon indisponible. Réessaie dans un instant.';notice.hidden=false;
  return null
 }
 if(!slot.buffer){
  const raw=new DataView(slot.bytes),pcm=audio.createBuffer(1,raw.byteLength/2,24000),data=pcm.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=raw.getInt16(2*i,true)/32768;
  slot.buffer=pcm
 }
 return slot.buffer
}
function stopPaper(){
 if(!paperTake)return;
 const {send,source}=paperTake;paperTake=null;
 const t=audio.currentTime;
 send.gain.setTargetAtTime(0,t,.004);
 try{source.stop(t+.024)}catch{}
}
function rustle(direction=1,destination=null){
 if(!options.paperSound||!levelFor('paper')||!arm())return;
 try{
  stopPaper();
  const buffer=sampleBuffer(pagePCM);if(!buffer)return;
  const source=audio.createBufferSource(),send=audio.createGain();
  source.buffer=buffer;source.connect(send);send.connect(destination||channel('paper'));
  source.onended=()=>{
   source.disconnect();send.disconnect();if(paperTake?.source===source)paperTake=null
  };
  source.start(audio.currentTime,direction<0?.4:0,.4);
  paperTake={send,source}
 }catch{$('#audioNotice').hidden=false}
}
function effect(id,bus=channel(id),when=0,offset=0){
 if(!bus)return;
 if(Object.hasOwn(effectsPCM,id)){
  try{
   const buffer=sampleBuffer(effectsPCM[id]);if(!buffer)return;
   const source=audio.createBufferSource();
   source.buffer=buffer;
   source.connect(bus);source.onended=()=>source.disconnect();
   source.start(when,offset);return source
  }catch{$('#audioNotice').hidden=false;return}
 }
 if(id==='paneTap'){
  const at=when||audio.currentTime;
  for(let n=0;n<7;n++)note(n%2?242:185,72,.084,.14+.164*n,.042+.006*n,'triangle',bus,at,.004);
  for(const d of [1.32,1.495]){
   note(338,79,.16,d,.13,'triangle',bus,at,.003);
   note(940,521,.094,d,.043,'sine',bus,at,.003)
  }
  note(1020,1013,.63,4.2,.048,'sine',bus,at,.025)
 }
 if(id==='bounceHome'){
  const at=when||audio.currentTime;
  for(let i=0;i<4;i++)note(i%2?480:690,185,.045,.12+i*.39,.061,'triangle',bus,at,.002);
  for(const [d,f] of [[2,315],[2.27,245],[2.97,380],[3.24,285],[4.12,445]]){
   note(f,f*2.35,.17,d,.075,'sine',bus,at);
   note(f*2.35,f*1.8,.1,d+.16,.049,'sine',bus,at)
  }
 }
 if(id==='soothe'){
  const at=when||audio.currentTime;
  note(510,345,.26,.31,.05,'sine',bus,at,.065);
  for(const d of [1.61,2.01])note(315,160,.11,d,.037,'triangle',bus,at,.03);
  note(852,849,.71,3.06,.051,'sine',bus,at,.034);
  note(1709,1702,.41,3.06,.012,'sine',bus,at,.025)
 }
 if(id==='petal'){
  const at=when||audio.currentTime;
  for(const d of [1.25,4.04]){
   note(960,950,.39,d,.064,'sine',bus,at);
   note(2290,2280,.15,d,.017,'sine',bus,at)
  }
  note(485,125,.22,2.56,.075,'triangle',bus,at)
 }
 if(id==='beatHeart'){
  for(const d of [.12,.87,3.98]){
   note(192,91,.16,d,.13,'sine',bus,when||audio.currentTime,.018);
   note(233,123,.14,d+.19,.094,'sine',bus,when||audio.currentTime,.012)
  }
 }
 if(id==='giggles'){
  const at=when||audio.currentTime;
  const buf=audio.createBuffer(1,Math.floor(audio.sampleRate*.32),audio.sampleRate);
  const samples=buf.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/samples.length);
  const band=audio.createBiquadFilter();band.type='bandpass';band.frequency.value=2450;
  const gain=audio.createGain();gain.gain.value=.105;band.connect(gain);gain.connect(bus);
  for(const d of [0,.24,.63]){
   const src=audio.createBufferSource();src.buffer=buf;src.connect(band);src.start(at+d)
  }
  for(const [d,f] of [[1.74,550],[1.96,720],[3.83,515]]){
   for(let j=0;j<(d>3?1:4);j++){
    const pitch=f*(1-j*.047);
    note(pitch,pitch*1.28,.074,d+j*.31,.08,'sine',bus,at);
    note(pitch*1.28,pitch*.78,.15,d+j*.31+.055,.087,'triangle',bus,at)
   }
  }
 }
 if(id==='flap'){
  const at=when||audio.currentTime;
  for(const [delay,freq] of [[0,325],[.19,245]]){
   note(freq,78,.134,delay,.17,'triangle',bus,at,.004);
   note(freq*2,155,.068,delay+.025,.053,'sine',bus,at)
  }
 }
 if(id==='tumble'){
  const at=when||audio.currentTime;
  note(1240,210,.56,0,.066,'sine',bus,at,.23);
  note(248,59,.24,.57,.21,'triangle',bus,at,.005);
  note(485,126,.19,.59,.063,'sine',bus,at);
  note(146,357,.21,.76,.072,'triangle',bus,at)
 }
 if(id==='canvas'){
  const at=when||audio.currentTime;
  note(190,685,.37,0,.074,'triangle',bus,at,.15);
  note(355,99,.13,.51,.14,'triangle',bus,at);
  for(const d of [.65,1.01])note(156,74,.16,d,.14,'sine',bus,at,.024)
 }
 if(id==='grin'){
  const at=when||audio.currentTime;
  note(1110,1110,.47,0,.074,'sine',bus,at,.006);
  note(2225,2225,.22,0,.021,'sine',bus,at,.004)
 }
 if(id==='whistle'){
  const at=when||audio.currentTime;
  note(330,76,.12,0,.12,'triangle',bus,at);
  for(const delay of [.54,1.48]){
   note(790,1150,.38,delay,.053,'sine',bus,at,.115);
   note(1090,710,.42,delay+.345,.049,'sine',bus,at,.14)
  }
 }
 if(id==='rub'){
  const at=when||audio.currentTime;
  for(const delay of [1.01,1.19,1.37,1.55,1.73,1.91,2.81,2.99,3.17])
   note(570,250,.13,delay,.053,'triangle',bus,at,.038);
  note(270,930,.24,3.31,.115,'sine',bus,at,.044)
 }
 if(id==='slide'){
  const at=when||audio.currentTime;
  note(250,430,.42,.15,.062,'triangle',bus,at,.09);
  note(310,680,.86,.92,.07,'triangle',bus,at,.26);
  note(880,170,.43,3.04,.105,'sine',bus,at,.13);
  note(164,380,.21,3.44,.115,'triangle',bus,at)
 }
 if(id==='bump'){
  note(245,78,.15,0,.19,'triangle',bus,when||audio.currentTime);
  note(780,305,.27,.03,.105,'sine',bus,when||audio.currentTime);
  note(325,560,.18,.16,.075,'sine',bus,when||audio.currentTime)
 }
 if(id==='soap')note(430,1270,.105,0,.14,'sine',bus,audio.currentTime,.005);
 if(id==='throw')note(450,125,.18,0,.038,'sine',bus);
 if(id==='flip')note(360,580,.13,0,.047,'sine',bus);
 if(id==='on')note(500,740,.19,0,.07,'sine',bus)
}
function audition(id){
 stopPreview();$('#audioNotice').hidden=true;
 if(!levelFor(id)||!arm())return null;
 preview=audio.createGain();preview.connect(channel(id));
 return preview
}
function testEffect(id){
 if(id==='paper'&&!options.paperSound)return;
 const bus=audition(id);if(!bus)return;
 if(id==='paper')rustle(1,bus);
 else effect(id,bus)
}
function note(freq,end,duration,delay=0,level=.07,type='sine',bus=null,start=audio?.currentTime,attack=.012){
 if(!options.sound||!audio||!bus)return;
 const t=start+delay;
 try{const osc=audio.createOscillator(),gain=audio.createGain();osc.type=type;
 osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(end,t+duration);
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(level,t+attack);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(gain);gain.connect(bus);
 osc.onended=()=>{osc.disconnect();gain.disconnect()};
 osc.start(t);osc.stop(t+duration+.01)}catch{}
}
// One score for both the sound pads and the real feedback. Only the routing differs.
function answerSound(ok,bus=channel(ok?'ok':'ko')){
 if(!options.sound||!audio||!bus)return;
 const kind=ok?options.okTone:options.koTone,start=audio.currentTime;
 const playNote=(freq,end,dur,at=0,level=.07,wave='sine',attack=.012)=>note(freq,end,dur,at,level,wave,bus,start,attack);
 switch(kind){
  case 'bubbles':
   if(ok){playNote(600,680,.16);playNote(860,970,.25,.072)}
   else{playNote(310,215,.15,0,.065,'triangle');playNote(207,165,.23,.09,.055,'triangle')}
   break;
  case 'crystal':
   (ok?[659.25,987.77,1318.51]:[659.25,493.88,440]).forEach((f,i)=>{
    const at=i*(ok?.074:.09);
    playNote(f,f,.43,at,.039,'sine',.006);
    playNote(f*2.008,f*2.008,.19,at,.009,'sine',.004);
    playNote(f*3.01,f*3.01,.095,at,.003,'sine',.003)
   });
   break;
  case 'wood':
   (ok?[392,523.25,659.25]:[392,293.66]).forEach((f,i)=>{
    const at=i*(ok?.081:.125);
    playNote(f*1.013,f,.285,at,.074,'sine',.004);
    playNote(f*3.96,f*3.92,.082,at,.015,'sine',.0025);
    playNote(f*.5,f*.5,.135,at,.028,'sine',.005)
   });
   break;
  case 'arcade':
   (ok?[523.25,659.25,783.99,1046.5]:[392,329.63,261.63,196]).forEach((f,i)=>{
    const at=i*(ok?.054:.069),len=i===3?.175:.092;
    playNote(f,f,len,at,.019,'square',.005);
    playNote(f*.5,f*.5,len+.024,at,.041,'triangle',.006)
   });
   break;
  case 'mute':break
 }
}
function stopPreview(){
 if(!preview)return;
 const old=preview;preview=null;
 old.gain.setTargetAtTime(0,audio.currentTime,.004);
 setTimeout(()=>old.disconnect(),35)
}
function previewSound(ok,button){
 const bus=audition(ok?'ok':'ko');if(!bus)return;
 answerSound(ok,bus);
 if(!motion.matches)move(button.querySelector('svg'),[
  {transform:'scale(1)'},{transform:'scale(1.24) rotate(-8deg)'},{transform:'scale(1)'}
 ],285)
}
