'use strict';
const daylightButtons=[...$('#dayControls').querySelectorAll('[data-day]')];
const clockLabel=$('#clockReadout');
let lightTick=0;
function renderLight(){
 clearTimeout(lightTick);
 const now=laboClock.date(),current=daylightAt(now),pick=options.light;
 const sky=pick==='auto'?current:pick;
 const time=String(now.getHours()).padStart(2,'0')+' h '+String(now.getMinutes()).padStart(2,'0');
 clockLabel.textContent=time+' · '+lightsOfDay[current];
 daylightButtons.forEach(b=>{
  b.setAttribute('aria-pressed',String(b.dataset.day===pick));
  b.classList.toggle('rightNow',pick==='auto'&&b.dataset.day===current)
 });
 if(sky==='original')delete document.body.dataset.light;
 else document.body.dataset.light=sky;
 renderInk();
 const bar={original:'#f6f7ff',morning:'#fff1df',noon:'#e3f6ff',evening:'#f5e6ff',night:'#10152d'};
 $('meta[name="theme-color"]').content=options.palette==='minuit'?'#101227':bar[sky];
 if(!document.hidden&&(pick==='auto'||prefs.open||(options.daily&&options.outfit==='classic'&&pick==='original'))){
  const wait=60000-now.getSeconds()*1000-now.getMilliseconds()+30;
  lightTick=setTimeout(tickLight,wait)
 }
}
function tickLight(){
 clearTimeout(lightTick);
 if(document.hidden)return;
 if(ui.drag||ui.phase==='flight'||celebration||pursuit||demo){lightTick=setTimeout(tickLight,1000);return}
 renderLight();
 if(options.outfit==='classic'&&(options.daily||prefs.open))dress()
}
daylightButtons.forEach(b=>b.onclick=()=>setOptions({light:b.dataset.day}));
document.addEventListener('visibilitychange',tickLight);
window.addEventListener('pageshow',tickLight);
window.addEventListener('focus',tickLight);
prefs.addEventListener('close',tickLight);

// A local sandbox inside the preferences. No requests, telemetry, retries or game actions.
const scenarios={
 404:['Page introuvable','Mme 404 a sorti sa loupe. On attend que M. 404 remette la carte à l’endroit.','La détective rose examine le plan que tient son acolyte bleu.'],
 500:['Erreur du serveur','M. 500 a retrouvé la pièce. Mme 500 a retrouvé l’autre moitié.','Nos deux mécaniciens en casque jaune tiennent un engrenage cassé en deux.'],
 503:['Service indisponible','Mme 503 tient la prise. M. 503 tient le fil. Ils y sont presque…','Le duo en gilet orange essaie de raccorder deux prises rouges.'],
 504:['Délai dépassé','Mme 504 surveille l’heure. M. 504 surveille ses paupières.','Elle consulte sa montre, il dort contre un grand sablier.']
};
const repairs=$('#repairs'),faultButtons=[...repairs.querySelectorAll('[data-code]')];
function previewFault(code){
 const [title,message,alt]=scenarios[code];
 const art=$('#troubleArt');
 repairs.dataset.fault=code;
 art.style.setProperty('--actors','var(--duo-'+code+')');
 art.setAttribute('aria-label',alt);
 $('#faultTitle').textContent=title;
 $('#faultDescription').textContent=message;
 faultButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.code===code)));
}
faultButtons.forEach(b=>b.onclick=()=>previewFault(b.dataset.code));
$('#tryRepairs').onclick=()=>{
 if(!prefs.open||repairs.open)return;
 stopPreview();stopDemo();stopParty();
 previewFault('404');repairs.showModal();
 faultButtons[0].focus({preventScroll:true})
};
$('#repairClose').onclick=$('#returnLab').onclick=()=>repairs.close();
repairs.addEventListener('close',()=>{if(prefs.open)$('#tryRepairs').focus({preventScroll:true})});
