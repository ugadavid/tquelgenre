'use strict';
renderOptions();
motion.addEventListener('change',()=>{interruptGesture();renderOptions()});
function fitSheet(){if(prefs.open)app.style.setProperty('--sheet',prefs.offsetHeight+'px')}
new ResizeObserver(fitSheet).observe(prefs);
function bindTabs(root){
 const tabs=Array.from(root.querySelectorAll('[role=tab]')).filter(tab=>!laboHost.player||tab.id!=='partyTab');
 function showTab(next){
 friendship.touch();
 stopPreview();stopDemo();stopParty();
 tabs.forEach(b=>{
  b.setAttribute('aria-selected',String(b===next));b.tabIndex=b===next?0:-1;
  document.getElementById(b.getAttribute('aria-controls')).inert=b!==next
 });
 if(root===trialSheet&&typePane.inert&&exampleIndex)tryWord(0);
 updateHint();next.focus({preventScroll:true});root.scrollTop=0;fitSheet()
}
tabs.forEach((tab,i)=>{
 tab.onclick=()=>showTab(tab);
 tab.onkeydown=e=>{
  const n=tabs.length,index={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
  if(typeof index==='number'){e.preventDefault();showTab(tabs[index])}
 }
});
}
bindTabs(prefs);bindTabs(trialSheet);
function openSettings(){
 if(!usable())return;
 stopParty();
 resetFriends(true);finishTurn();shutFold();
 effects.replaceChildren();
 for(const lane of lanes)lane.querySelector('.sprite').getAnimations().forEach(a=>a.cancel());
 prefs.showModal();renderLight();dress();prefs.scrollTop=0;fitSheet();
 prefs.querySelector('[aria-selected=true]').focus({preventScroll:true})
}
$('#settings').onclick=openSettings;
prefs.onchange=e=>{if(['mascots','palette','scenery'].includes(e.target.name))setOptions({[e.target.name]:e.target.value})};
for(const key of ['decor','confetti'])$('#'+key).onclick=()=>setOptions({[key]:!options[key]});
$('#defaults').onclick=()=>{stopPreview();stopPaper();setOptions(defaults)};
prefs.addEventListener('close',()=>stopPreview());
$('#prefsClose').onclick=$('#resume').onclick=()=>prefs.close();
$('#startTrial').onclick=()=>{if(prefs.open)enterTrial()};
function mountPlayerOptions(){
 const dialog=$('#playerOptions'),button=$('#startTrial');
 button.querySelector('span').textContent='Carte, gestes et duo';
 button.querySelector('use').setAttribute('href','#tune');
 button.setAttribute('aria-haspopup','dialog');
 button.setAttribute('aria-controls',dialog.id);
 trialSheet.setAttribute('aria-label','Réglages de la carte et du duo');
 dialog.insertBefore(trialSheet,$('#optionDone'));
 for(const [id,title] of Object.entries({flying:'Lancer',stock:'Matière',type:'Écriture',gesture:'Geste',buzz:'Vibrations',friends:'Duo'})){
  const tab=$('#'+id+'Tab');tab.textContent=title;tab.setAttribute('aria-label',title)
 }
 $('#labTab').textContent='Lumière';
 const auto=$('#autoSkits');
 auto.firstChild.nodeValue='Surprises spontanées';
 auto.title='Autoriser les petites scènes en cours de partie';
 $('#friendsPane').append(auto,partySwitch);
 $('#partyTab').remove();
 for(const id of ['tryRepairs','tryBook','wReplay','openSkits','duo','hLab','hSurprises'])$('#'+id).remove();
 button.onclick=()=>{
  stopPreview();stopPaper();dialog.showModal();
  trialSheet.querySelector('[aria-selected=true]').focus({preventScroll:true})
 };
 $('#optionDone').onclick=()=>dialog.close();
 dialog.onclose=()=>{stopBuzz();button.focus({preventScroll:true})};
}
function enterTrial(focusCard=true){
 if(laboHost.player||ui.trial||ui.phase!=='ready'||ui.finished)return;
 resetCalendar();stopParty();
 finishTurn();shutFold();showTrialBack(false);
 if(prefs.open)prefs.close();
 stopPreview();ui.trial=true;app.classList.add('trying');friendship.trial();
 updateHint();
 card.getAnimations().forEach(a=>a.cancel());
 card.setAttribute('aria-label','MBolo, carte d’essai');card.setAttribute('aria-describedby','tryGesture');
 field.setAttribute('aria-label','Essai sans score');
 lanes[0].setAttribute('aria-label','Simuler un KO à gauche');lanes[1].setAttribute('aria-label','Simuler un OK à droite');
 $('#live').textContent='Essai sans score. KO à gauche, OK à droite.';if(focusCard)card.focus({preventScroll:true})
};
function leaveTrial(toSettings){
 if(!ui.trial)return;
 stopParty();stopDemo();release(null,true);resetFriends(true);stopBuzz();
 if(ui.flight){ui.flight.cancel();ui.flight=null}
 finishTurn();shutFold();showTrialBack(false);
 souvenirs.clearPreview();
 ui.trial=false;friendship.leave();if(exampleIndex)tryWord(0);ui.phase='ready';aim(-1);effects.replaceChildren();clearTrail();
 for(const echo of deck.querySelectorAll('.echo'))echo.remove();
 for(const el of [card,...lanes,...field.querySelectorAll('.sprite')])el.getAnimations().forEach(a=>a.cancel());
 card.style.transform='';card.style.opacity='';app.classList.remove('trying');
 field.setAttribute('aria-label','Choisis le genre du mot');
 lanes[0].setAttribute('aria-label','Féminin, à gauche');lanes[1].setAttribute('aria-label','Masculin, à droite');
 card.setAttribute('aria-describedby','gesture');draw();$('#live').textContent=current().word;
 card.focus({preventScroll:true});if(toSettings)openSettings();else enterBoard()
}
$('#backPrefs').onclick=()=>leaveTrial(true);
$('#endTrial').onclick=()=>leaveTrial(false);
$('#styles').onchange=e=>setOptions({style:e.target.value});
levels.onchange=e=>{stopDemo();resetFriends(true);setOptions({interaction:e.target.value})};
for(const id of ['pace','sensitivity'])$('#'+id).oninput=e=>setOptions({[id]:e.target.valueAsNumber});
for(const b of trialSheet.querySelectorAll('[data-buzz]'))b.onclick=()=>{
 const key=b.dataset.buzz;
 stopBuzz();setOptions({[key]:!options[key]});pulse(key)
};
$('#toggleBuzz').onclick=()=>{
 const keys=Object.keys(pulses),on=!keys.every(k=>options[k]);
 stopBuzz();setOptions(Object.fromEntries(keys.map(k=>[k,on])));if(on)pulse('good')
};
