'use strict';
// Coordinates in each costume frame. The gaze stays attached to the face.
// The day wardrobe decorates the classic pair only. A fixed sky can act as a fitting room.
// Keep the calendar id for scenery, including when a seasonal outfit is chosen manually.
const dayLooks={morning:'Petit café',noon:'Pause déjeuner',evening:'Soirée tranquille',night:'En pyjama'};
function outfitFor(mode,calendarId,daily,light,now){
 const hourLook=light==='original'||light==='auto'?daylightAt(now):light;
 const active=mode==='classic'&&daily;
 return {hourLook,active,id:active?hourLook:calendarId}
}
const dailyButton=$('#dailyLook');
function dailyControl({hourLook,active},hidden,classic){
 const toggle=classic&&!hidden;
 const note=hidden?'Voir les mascottes':!classic?'Passer en classique':active?dayLooks[hourLook]:
    options.light==='auto'||options.light==='original'?'Selon l’heure locale':'Selon la lumière';
 dailyButton.style.setProperty('--leftThumb','var(--'+hourLook+'0)');
 dailyButton.style.setProperty('--rightThumb','var(--'+hourLook+'1)');
 $('#dailyNote').textContent=note;
 if(toggle){
  dailyButton.setAttribute('role','switch');
  dailyButton.setAttribute('aria-checked',String(active));
  dailyButton.setAttribute('aria-labelledby','dailyTitle')
 }else{
  dailyButton.removeAttribute('role');dailyButton.removeAttribute('aria-checked');
  dailyButton.setAttribute('aria-labelledby','dailyTitle dailyNote')
 }
}
dailyButton.onclick=()=>{
 if(options.mascots==='off')return $('#decorTab').click();
 if(options.outfit!=='classic'){
  previewDate=null;setOptions({outfit:'classic',daily:true})
 }else setOptions({daily:!options.daily})
};
// Eye sockets and mouth positions measured in each 480 × 480 sprite.
function dailyFeatures(id,side){
 const night=id==='night',coffee=id==='morning',book=id==='evening';
 const eyes=side?
   (night?[[154,188,30,37,25],[294,215,42,29,9]]:
    coffee?[[155,184,30,36,25],[296,209,43,29,9]]:
           [[157,177,30,35,25],[296,202,43,28,9]]):
   (book?[[236,207,38,34,-17],[358,180,23,32,-24]]:
    night?[[229,218,42,34,-17],[354,192,24.5,32,-24]]:
    coffee?[[227,215,42,35,-17],[354,187,25,34,-24]]:
           [[233,207,42,34,-17],[358,183,24,34,-24]]);
 const [x,y,r,a,b]=side?[214,night?253:coffee?249:241,11,1.05,1.08]:
  [coffee||night?313:315,night?253:coffee?249:244,-15,.91,.98];
 const k=700/480;
 return {eyes:eyes.map(([x,y,a,b,r])=>[x*k,y*k,a*k,b*k,r]),
  mouth:'translate('+x*k+' '+y*k+') rotate('+r+') scale('+a+' '+b+')'}
}
function features(id,side){
 if(Object.hasOwn(dayLooks,id))return dailyFeatures(id,side);
 if(id==='classic')return null;
 const later=['printemps','ete','automne','hiver'].includes(id);
 const less=id==='paques'&&!side?-5:0;
 const pts=side?(later?[[147,166,28,34,25],[275,189,42,32,11]]:[[142,161,28,34,25],[270,185,42,32,11]]):
 (later?[[205,192,41,35,-17],[320,166,26,34,-24]]:[[190,187,41,35,-17],[305,160,26,34,-24]]);
 const eyes=pts.map(([x,y,a,b,r])=>[x*700/443,(y+less)*700/444,a*700/443,b*700/444,r]);
 const mouth=side?(later?'translate(315 358) rotate(11) scale(1.11 1.15)':'translate(306 350) rotate(11) scale(1.11 1.15)'):
 (later?'translate(447 357) rotate(-17) scale(1.08 1.09)':'translate(417 '+(349+less*1.6)+') rotate(-17) scale(1.06 1.07)');
 return {eyes,mouth}
}
let previewDate=null,worn=null,midnight;
// A launch into the wardrobe previews the theme. Keep the four seconds for the actual first card too.
const soundFocus=location.hash==='#chiffon'?'#clothLevel':location.hash==='#soucoupe'?'#saucerLevel':location.hash==='#declencheur'?'#shutterLevel':null;
const mixLink=location.hash==='#sons'||!!soundFocus;
const labLink=location.hash==='#labo';
const secretLink=['#surprise','#sans-faute','#album','#rares','#secretes','#legendaires','#mythique'].includes(location.hash);
const skitLink=['#hesitation','#absence','#complices','#surprises','#vitre','#bascule'].includes(location.hash);
const typeLink=location.hash==='#polices';
const stockLink=secretLink||skitLink||typeLink||location.hash==='#cartes';
let pendingIntro=stockLink||mixLink||labLink||location.hash==='#tenues';
function enterBoard(){
 if(ui.trial||prefs.open||!pendingIntro)return;
 friendship.board();
 pendingIntro=false;
 if(ui.idx===0)scenery.begin()
}
const chooser=$('#tenuesPane'),dayTest=$('#dateTest'),checkBtn=$('#duo');
function dress(){
 const mode=options.outfit;
 const date=previewDate||laboClock.date();
 const calendarId=mode==='auto'?automaticSuit(date):mode;
 const look=outfitFor(mode,calendarId,options.daily,options.light,date);
 const id=look.id;
 dailyControl(look,options.mascots==='off',mode==='classic');
 app.toggleAttribute('data-daily',look.active);
 if(worn!==id){
  stopParty();stopDemo();resetFriends(true);
  if(id==='classic')delete app.dataset.suit;else app.dataset.suit=id;
  lanes.forEach((lane,i)=>{
   if(id==='classic')lane.style.removeProperty('--look');
   else lane.style.setProperty('--look','var(--'+id+i+')');
   friends[i]=mountFriend(lane,i,features(id,i));
   if(worn!==null&&!motion.matches&&options.mascots==='float'&&prefs.open)move(friends[i].body,[
    {opacity:.55,transform:'scale(.83) rotate('+(i?6:-6)+'deg)'},
    {opacity:1,transform:'scale(1.045) rotate('+(i?-2:2)+'deg)',offset:.68},
    {opacity:1,transform:'none'}],260,'ease-out')
  });
  worn=id
 }
 if(scenery.refresh(calendarId)&&prefs.open&&ui.idx===0)pendingIntro=true;
 $('#replaySky').hidden=laboHost.player||calendarId==='classic'||motion.matches||options.scenery!=='moments';
 for(const b of chooser.querySelectorAll('button[data-suit]'))b.setAttribute('aria-pressed',String(b.dataset.suit===mode));
 $('#previewDay').hidden=laboHost.player||mode!=='auto';
 $('#today').hidden=!previewDate;
 $('#dayLabel').textContent=date.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
 dayTest.value=dayKey(date);
 const hidden=options.mascots==='off',quiet=motion.matches||options.mascots==='still';
 $('#suitName').textContent=hidden?'Mascottes masquées':look.active?'Tenues du jour · '+dayLooks[id]:mode==='classic'?'Sans déguisement':mode==='auto'?(previewDate?'Essai · ':'')+suits[id]:'Tenue fixe · '+suits[id];
 checkBtn.disabled=hidden||quiet
}
function resetCalendar(){if(previewDate){previewDate=null;dress()}}
function localDayChange(){
 clearTimeout(midnight);
 const now=laboClock.date(), next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,0,0,150);
 let wait=next-now;
 if(options.outfit==='auto'&&!previewDate){
  if(ui.phase!=='flight'&&!ui.drag&&!celebration&&!pursuit&&!demo)dress();
  else wait=2000
 }
 midnight=setTimeout(localDayChange,wait)
}
function initWardrobe(){
 for(const [id,title] of Object.entries(suits)){
  const b=document.createElement('button');b.dataset.suit=id;
  b.innerHTML='<span class="duet" aria-hidden="true"><i style="background-image:var(--'+id+'0)"></i><i style="background-image:var(--'+id+'1)"></i></span>'+title+icon('tick');
  $('#collections').append(b)
 }
 chooser.querySelectorAll('[data-suit]').forEach(b=>b.onclick=()=>{
  stopParty();previewDate=null;setOptions({outfit:b.dataset.suit})
 });
 dayTest.onchange=()=>{
  if(!dayTest.value||!dayTest.validity.valid)return resetCalendar();
  previewDate=new Date(dayTest.value+'T12:00:00');dress()
 };
 $('#today').onclick=resetCalendar;
 $('#defaults').addEventListener('click',resetCalendar);
 checkBtn.onclick=()=>{if(!checkBtn.disabled)showParty('5')};
 $('#replaySky').onclick=()=>scenery.begin();
 prefs.addEventListener('close',()=>{stopParty();resetCalendar();enterBoard()});
 prefs.querySelectorAll('[role=tab]').forEach(tab=>tab.addEventListener('click',()=>{if(tab.id!=='tenuesTab')resetCalendar()}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)localDayChange()});
 window.addEventListener('pageshow',localDayChange);
 motion.addEventListener('change',dress);
 dress();localDayChange();
 // Deep links for the wardrobe and the time/diagnostics lab.
 if(stockLink){
  $('#labTab').click();$(secretLink?'#partyTab':skitLink?'#friendsTab':typeLink?'#typeTab':'#stockTab').click();enterTrial(false);
  if(skitLink)friendship.expand(true,false,['#surprises','#absence'].includes(location.hash))
 }else if(mixLink||labLink||location.hash==='#tenues'){
  if(mixLink)$('#tonesTab').click();
  if(labLink)$('#labTab').click();
  const resume=$('#resume');resume.textContent='Jouer';
  prefs.addEventListener('close',()=>resume.textContent='Retour au jeu',{once:true});
  openSettings();
  if(soundFocus){
   $('#moreSounds').open=true;$(soundFocus).focus({preventScroll:true})
  }
 }
}

// The two skies share one clock. Everything is painted under the characters,
// in lane coordinates, independently of the gesture and scoring machinery.
