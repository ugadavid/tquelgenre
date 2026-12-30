'use strict';
const rareSet=[
 {id:'coffee',title:'Café catastrophe',clue:'En tenue du matin, provoque trois tournis dans la même partie. Pour chacun, fais trois allers-retours avec la carte avant de la relâcher.',alt:'Les deux complices trempées de café au petit déjeuner.',ink:'#a14330',glow:'#ffac67'},
 {id:'sleep',title:'Même pas fatigués !',clue:'Décroche un 16/16 avec les mascottes en pyjama.',alt:'Les mascottes dorment debout en pyjama. Le nounours soulève la coupe.',ink:'#6441ba',glow:'#a595ff'},
 {id:'hug',title:'On fait la paix ?',clue:'Envoie cinq cartes de suite du même côté, puis les trois suivantes du côté délaissé.',alt:'Les deux complices se réconcilient dans un énorme câlin.',ink:'#bb3269',glow:'#ff86b1'},
 {id:'comeback',title:'La remontada',clue:'Rate les cinq premières cartes, puis réussis les onze suivantes.',alt:'Épuisées, les deux championnes lèvent leurs gants de boxe sous les confettis.',ink:'#b13434',glow:'#fa7872'},
 {id:'speed',title:'Lucky Luke',clue:'Fais un 16/16 en moins de 20 secondes, du premier geste à la dernière réponse.',alt:'Les deux complices filent comme l’éclair, les yeux écarquillés et les mèches au vent.',ink:'#0b6586',glow:'#42d6ff'}
];
const rareSymbols=[
 '<path fill="none" stroke="#fef8e2" stroke-width="3" d="M22 13h3a4 4 0 0 1 0 8h-4"/><path fill="#fff6e6" d="M4 13h19v6a8 8 0 0 1-8 8h-3a8 8 0 0 1-8-8z"/><ellipse fill="#773328" cx="13.5" cy="13" rx="9.5" ry="3"/><path d="M10 8q-2-2 0-5m6 5q-2-2 0-5" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round"/>',
 '<g fill="#ffc15d" stroke="#8c4a31" stroke-width="1.3"><circle cx="7" cy="8" r="5"/><circle cx="25" cy="8" r="5"/><rect x="4" y="5" rx="11" width="24" height="23"/></g><ellipse fill="#fff2d6" cx="16" cy="20" rx="6" ry="4.7"/><g fill="#502e38"><circle cx="11" cy="14" r="1.6"/><circle cx="21" cy="14" r="1.6"/><ellipse cx="16" cy="18.8" rx="2.2" ry="1.6"/></g>',
 '<path fill="#ff3968" stroke="#ffe0ec" stroke-width="2" d="M16 28C12 25 2 19 2 11a7.6 7.6 0 0 1 14-4 7.6 7.6 0 0 1 14 4c0 8-10 14-14 17z"/><path d="M6 12q0-4 4-4" stroke="white" fill="none" stroke-linecap="round" stroke-width="2.5"/>',
 '<g transform="rotate(18 16 16)" stroke-width="1.5" stroke="#8d2344"><path fill="#ff4150" d="M7 23C2 19 1 9 5 10c2 0 3 2 4 4C7 8 6 2 17 2c10 0 12 4 10 12l-4 9Z"/><rect x="7" y="22" width="17" height="7" rx="2" fill="#fff4e0"/><path d="M14 7q2-2 6-1" stroke-width="2.4" stroke="#ffb5a2" stroke-linecap="round" fill="none"/></g>',
 '<path d="M19 2 4 18h10l-2 12 16-18H18z" stroke="#fff5bb" stroke-width="2" stroke-linejoin="round" fill="#ffd52b"/>'
];
const rareSvg=body=>'<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">'+body+'</svg>';

const rareArt=["assets/album/rare-1-458bbb1263.webp","assets/album/rare-2-533eb6e421.webp","assets/album/rare-3-48812e5e4f.webp","assets/album/rare-4-0ddf046282.webp","assets/album/rare-5-2a9c37eba1.webp"];
const rareNo=i=>'0'+(i+1);
const rareIndex=look=>specialSet(look).findIndex(r=>r.id===look.suit);
function rareById(id){return {...souvenirLook('rare'),suit:id}}
// The image and caption are composed locally in the same print format as the classics.
async function rarePrintPNG(look){
 const i=rareIndex(look),item=specialSet(look)[i],im=new Image(),secret=look.kind==='secret';
 im.src=(secret?secretArt:rareArt)[i];await Promise.all([im.decode(),document.fonts.load('700 110px Nu')]);
 const sheet=document.createElement('canvas');sheet.width=1710;sheet.height=1200;
 const c=sheet.getContext('2d',{alpha:false});
 const foil=c.createLinearGradient(0,0,1450,1250);
 (secret?['#4debd4','#c58fff','#ffbae7','#ffd466','#84dfff','#cea5ff']:['#ffec92','#ffccda','#e1b5ff','#b3e8ff','#fceea8','#ffcb97']).forEach((col,j)=>foil.addColorStop(j/5,col));
 c.fillStyle=foil;c.fillRect(0,0,1710,1200);c.fillStyle='#fffcf8';c.fillRect(16,16,1678,1168);
 c.save();c.beginPath();c.roundRect(51,48,1608,878,28);c.clip();c.imageSmoothingQuality='high';
 c.drawImage(im,51,48,1608,878);c.restore();
 c.font='700 111px Nu, sans-serif';c.textBaseline='middle';c.fillStyle='#2d204a';
 c.save();c.translate(78,1058);c.rotate(-.015);c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#2d204a';
 c.strokeText(item.title,0,0,1120);c.fillText(item.title,0,0,1120);c.restore();
 c.save();c.translate(1450,1051);c.rotate(-.05);c.beginPath();c.roundRect(-201,-74,402,148,74);
 c.fillStyle=item.ink;c.fill();c.fillStyle='#fff';c.font=secret?'700 62px Nu, sans-serif':'700 67px Nu, sans-serif';c.fillText((secret?'Secret ':'Rare ')+rareNo(i),-83,6,251);
 c.translate(-131,0);c.fillStyle='#ffe582';c.fill(new Path2D('M0 -46 Q6 -8 39 0 Q7 7 0 46 Q-6 7 -39 0 Q-7 -7 0 -46'));
 c.restore();
 return new Promise((resolve,reject)=>sheet.toBlob(b=>b?.size&&b.type==='image/png'?resolve(b):reject(Error('PNG indisponible')),'image/png'))
}
// Every full round has its own clock and its own set of souvenirs. MBolo is a separate sandbox.
function rareOutcomes(log,suit,elapsed){
 const ids=[],n=log.length;
 if(n>=8){
  const side=log[n-8].choice;
  if(log.slice(-8,-3).every(l=>l.choice===side)&&log.slice(-3).every(l=>l.choice===1-side))ids.push('hug')
 }
 if(n===16){
  if(log.slice(0,5).every(l=>!l.ok)&&log.slice(5).every(l=>l.ok))ids.push('comeback');
  if(log.every(l=>l.ok)){
   if(suit==='night')ids.push('sleep');
   if(elapsed>=0&&elapsed<20000)ids.push('speed')
  }
 }
 return ids
}
const discoveries=(()=>{
 let started=null,coffee=0;
 const unlocked=new Set(),albumBtn=$('#openBook');
 let newest=null;
 function reset(){started=null;coffee=0;unlocked.clear()}
 function begin(t=laboClock.now()){if(!ui.trial&&started===null)started=t}
 function win(id){
  if(ui.trial||unlocked.has(id))return;
  unlocked.add(id);
  if(!scrapbook.keep('play',rareById(id)))return;
  newest=id;albumBtn.classList.add('rareNew');$('#rareTab').classList.add('rareNew');albumBtn.setAttribute('aria-label','Mon album, nouvelle photo rare');
  $('#rareLive').textContent='Nouvelle photo rare ! '+rareSet.find(r=>r.id===id).title;
  if(!motion.matches)move(albumBtn,[{transform:'none'},{transform:'rotate(-10deg) scale(1.15)'},{transform:'none'}],450)
 }
 function seen(){
  newest=null;albumBtn.classList.remove('rareNew');$('#rareTab').classList.remove('rareNew');albumBtn.setAttribute('aria-label',albumBtn.classList.contains('goldNew')?'Mon album, nouvelle photo légendaire':hiddenShots.latest()?'Mon album, nouvelle photo secrète':'Mon album');$('#rareLive').textContent=''
 }
 return {reset,begin,seen,latest:()=>newest,
  spin(suit){if(!ui.trial&&ui.drag&&suit==='morning'&&++coffee===3)win('coffee')},
  check(end,suit){
   if(ui.trial)return;
   for(const id of rareOutcomes(ui.log,suit,started===null?Infinity:end-started))win(id)
  },
  offer(){
   if(!unlocked.size)return;
   const name=unlocked.size===1?'Voir la photo rare':'Voir les '+unlocked.size+' photos rares';
   const b=command(name,()=>scrapbook.show('play',null,newest||[...unlocked][0]),true);
   b.id='rareReward';b.setAttribute('aria-haspopup','dialog');b.insertAdjacentHTML('afterbegin',icon('photo'))
  }
 }
})();
// Album • surprises. Hidden pages are never mounted in the real collection.
const secretSet=[
 {id:'caught',title:'Pris la main dans le sac',tip:'Elles ont une drôle de façon de regarder les coins…',how:'Soulève puis relâche cinq fois un coin de la même carte.',alt:'Les deux tricheuses derrière les barreaux tentent de prendre un air innocent.',ink:'#425699',glow:'#9dd6fb'},
 {id:'quit',title:'On démissionne !',tip:'À force de leur donner le tournis, tu vas finir par les lasser.',how:'Provoque trois regards blasés dans une même partie. Laisse à chaque fois le temps aux deux complices de te fixer.',alt:'Valises bouclées, les deux mascottes brandissent une pancarte « Cherchons nouveau joueur ».',ink:'#b84053',glow:'#ffa07b'},
 {id:'ceiling',title:'Le monde à l’envers',tip:'Quand l’une pique du nez, la carte peut lui jouer un drôle de tour.',how:'Laisse l’une des deux s’endormir, puis retourne la carte en cours.',alt:'Les deux complices dorment au plafond. Le nounours flotte entre elles.',ink:'#56449d',glow:'#b495ff'},
 {id:'arena',title:'Championnat du monde',tip:'Les tribunes sont réservées aux spectateurs patients.',how:'Observe trois chifoumis jusqu’à la révélation des mains, même sur plusieurs parties. Après chaque duel, touche une carte puis laisse-les tranquilles.',alt:'Les championnes disputent la finale de pierre-feuille-ciseaux devant une foule en délire.',ink:'#0a6a84',glow:'#2cdac1'},
 {id:'pilot',title:'Le photographe photographié',tip:'Un invité s’est glissé dans la photo du sans-faute.',how:'Ouvre une photo de ton 16/16 et touche le petit extraterrestre vert. Ça marche aussi dans un ancien tirage de ton album.',alt:'Dans sa soucoupe, le photographe en caleçon se fait surprendre en plein développement.',ink:'#266a53',glow:'#a7ec5b'}
];
const secretArt=["assets/album/secret-1-59ca227b70.webp","assets/album/secret-2-fb1d9298ba.webp","assets/album/secret-3-91897ccc85.webp","assets/album/secret-4-3537f2144f.webp","assets/album/secret-5-b06169b13e.webp"];
// Les cinq légendaires. Les vignettes et les tirages partagent le même original.
const goldSet=[
 {id:'revenge',title:'La revanche des Terriens',color:'#2668c6',how:'Enchaîne un 0/16 et un 16/16 dès la partie suivante. Les essais de MBolo ne comptent pas.',alt:'Les deux complices ont pris les commandes de la soucoupe et enlèvent son pilote en caleçon à pois.'},
 {id:'seasonsTrip',title:'Le tour du monde en quatre saisons',color:'#118764',how:'Gagne un 16/16 avec chacune des quatre tenues de saison. Tu peux choisir le printemps, l’été, l’automne et l’hiver dans l’ordre que tu veux.',alt:'Quatre duos traversent le même paysage, des fleurs du printemps à la neige de l’hiver.'},
 {id:'santa',title:'Le Noël clandestin',color:'#c32b5e',how:'De juin à août, choisis la tenue de Noël et fais 16/16. La photo de la partie suffit, même si tu avais déjà celle de Noël.',alt:'Le père et la mère Noël en lunettes de soleil dégustent une fondue sur la plage tropicale.'},
 {id:'master',title:'Le véritable maître du jeu',color:'#7242b9',how:'Réunis les sans-faute des quatre moments de la journée. Petit café, Pause déjeuner, Soirée tranquille et En pyjama. Tu peux régler la lumière à la main.',alt:'Le nounours pilote le jeu depuis sa salle de contrôle. Les mascottes et le joueur apparaissent sur ses écrans.'},
 {id:'family',title:'La photo de famille',color:'#ab5814',how:'Complète les 26 classiques de Mes parties. Il faut un 16/16 et un 0/16 pour chacune des 13 tenues, y compris la tenue classique.',alt:'La photo de classe de toute la bande, déguisements compris. Le petit extraterrestre et le nounours sont aux premières loges.'}
];
const goldArt=["assets/album/gold-1-1392ae964b.webp","assets/album/gold-2-cbaf70828b.webp","assets/album/gold-3-0a397b4205.webp","assets/album/gold-4-daeba36be8.webp","assets/album/gold-5-2594965b35.webp"];
function goldLook(id){return {...souvenirLook('legend'),suit:id}}
// Only a full round records a classic. Reuse those dates, including old ones.
// The summer exception also looks at this round in case an older print was kept.
function goldOutcomes(has,allSuits,shot,afterZero){
 const found=[];
 if(afterZero&&shot?.kind==='perfect')found.push('revenge');
 const hasPerfect=id=>!!has(id,'perfect');
 if(['printemps','ete','automne','hiver'].every(hasPerfect))found.push('seasonsTrip');
 const summer=d=>d&&automaticSuit(d)==='ete';
 if(summer(has('noel','perfect')?.taken)||(shot?.suit==='noel'&&shot.kind==='perfect'&&summer(shot.taken)))found.push('santa');
 if(['morning','noon','evening','night'].every(hasPerfect))found.push('master');
 if(allSuits.length===13&&allSuits.every(id=>hasPerfect(id)&&has(id,'surprise')))found.push('family');
 return found
}
// Gold foil with an enamel inset and a stamped crown. Keep the 1710 × 1200 print.
async function goldPNG(look){
 const i=rareIndex(look),item=goldSet[i],im=new Image();
 im.src=goldArt[i];await Promise.all([im.decode(),document.fonts.load('700 90px Nu')]);
 const sheet=document.createElement('canvas');sheet.width=1710;sheet.height=1200;
 const c=sheet.getContext('2d',{alpha:false});
 function grad(x,y,w,h,colors){
  const g=c.createLinearGradient(x,y,w,h);colors.forEach((s,j)=>g.addColorStop(j/(colors.length-1),s));return g
 }
 const foil=grad(85,0,1580,1200,['#a9560a','#ffda65','#fff8c0','#f4ac36','#bb6a12','#ffce46','#fff4a8','#d98b22','#fff0a5','#c6761f']);
 const edge=grad(0,0,0,1200,['#fffad1','#ce7421','#fff68c','#ffab32','#ffefa0']);
 const dusk=grad(0,920,1710,1200,['#20154b','#3e2669','#251b51','#17163c']);
 function rect(x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
 c.fillStyle=foil;c.fillRect(0,0,1710,1200);
 rect(15,15,1680,1170,45,dusk);rect(23,23,1664,1154,39,edge);rect(29,29,1652,1142,35,dusk);
 rect(43,40,1624,894,31,foil);c.save();c.beginPath();c.roundRect(51,48,1608,878,25);c.clip();c.imageSmoothingQuality='high';
 c.drawImage(im,51,48,1608,878);c.restore();
 const star=new Path2D('M0 -47Q6 -8 39 0Q7 7 0 47Q-6 7 -39 0Q-7 -7 0 -47');
 for(const [x,y,size] of [[48,49,.97],[1661,928,.92],[1661,49,.68],[48,928,.72],[79,1055,.49],[1642,1055,.49]]){
  c.save();c.translate(x,y);c.scale(size,size);c.fillStyle='#fffbcc';c.fill(star);c.restore()
 }
 c.textBaseline='middle';c.textAlign='center';
 let px=101;
 do{c.font='700 '+px+'px Nu, sans-serif';px-=2}while(c.measureText(item.title).width>1140&&px>58);
 c.lineWidth=2;c.strokeStyle='#ffdf83';c.fillStyle='#fff4c4';
 c.strokeText(item.title,682,1058,1140);c.fillText(item.title,682,1058,1140);
 rect(1292,982,299,140,64,foil);
 rect(1301,991,281,122,57,'#22173e');
 c.save();c.translate(1380,1051);c.fillStyle=grad(0,-38,0,40,['#fff9a4','#ffcb32','#ea8e1e']);
 c.fill(new Path2D('M-42 -23L-20 -6 0 -34 20 -6 42 -23 32 19H-32Z M-32 25H32V33H-32Z'));
 for(const [x,y] of [[-42,-26],[0,-36],[42,-26]]){c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill()}
 c.restore();c.font='700 75px Nu, sans-serif';c.fillStyle='#ffdf80';c.fillText(rareNo(i),1499,1057);
 return new Promise((resolve,reject)=>sheet.toBlob(b=>b?.size&&b.type==='image/png'?resolve(b):reject(Error('PNG indisponible')),'image/png'))
}
function revealGold(){
 if(motion.matches)return;
 const frame=$('#printFrame'),dust=$('#foilGlints');
 move(frame,[{transform:'perspective(850px) rotateY(-49deg) rotateZ(-6deg) scale(.71)',opacity:.25},
  {transform:'perspective(850px) rotateY(5deg) rotateZ(1deg) scale(1.015)',opacity:1,offset:.7},
  {transform:'perspective(850px) rotateY(0deg) rotateZ(0deg) scale(1)'}],790,'cubic-bezier(.2,.8,.2,1)');
 dust.replaceChildren();
 for(const [i,[x,y]] of [[4,7],[21,3],[63,3],[96,5],[97,37],[96,78],[89,95],[70,92],[42,97],[18,96],[4,78],[3,42]].entries()){
  const flake=document.createElement('i');flake.style.left=x+'%';flake.style.top=y+'%';dust.append(flake);
  const a=flake.animate([{transform:'scale(0) rotate(-35deg)',opacity:0},{transform:'scale(1) rotate(0deg)',opacity:1,offset:.38},
   {transform:'translateY(-8px) rotate(38deg) scale(.1)',opacity:0}],{duration:500+(i%3)*120,delay:260+x*6+i%3*65,easing:'ease-out'});
  a.onfinish=()=>flake.remove()
 }
 const veil=document.createElement('b');dust.append(veil);
 const flash=veil.animate([{transform:'translateX(-105%)'},{transform:'translateX(105%)'}],{duration:880,delay:215,easing:'ease-in-out',fill:'backwards'});
 flash.onfinish=()=>veil.remove()
}
// Page 42 • un seul original pour la révélation et le téléchargement.
const mythShot={id:'mbolo',title:'Depuis le début…',alt:'Sur le canapé, les deux mascottes de dos jouent à classer des humains sur un téléphone framboise. Sur la carte entre les flèches, MBOLO. Le photographe vert les épie.'};
const mythArt='assets/album/myth-1-58912cfcc6.webp';
async function mythPNG(){
 const im=new Image();im.src=mythArt;
 await Promise.all([im.decode(),document.fonts.load('700 110px Nu')]);
 const sheet=document.createElement('canvas');sheet.width=1710;sheet.height=1200;
 const c=sheet.getContext('2d',{alpha:false});
 function grad(a,b,x,y,colors){
  const g=c.createLinearGradient(a,b,x,y);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
 }
 function rect(x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
 const metal=grad(85,125,1550,1230,['#f5a22d','#fff4ba','#ffb254','#ff94e4','#9357fd','#97edff','#fff3ad','#fcb02b','#fff7a4']);
 const night=grad(0,930,1710,1150,['#200d40','#532081','#371553','#130e36']);
 const gold=grad(0,945,0,1150,['#ffd772','#fffaaf','#ffaf3c']);
 c.fillStyle=metal;c.fillRect(0,0,1710,1200);rect(14,14,1682,1172,42,night);
 rect(24,24,1662,1152,36,metal);rect(30,30,1650,1140,32,night);
 rect(44,41,1622,892,31,metal);c.save();c.beginPath();c.roundRect(51,48,1608,878,25);c.clip();c.imageSmoothingQuality='high';
 c.drawImage(im,51,48,1608,878);c.restore();
 const glow=new Path2D('M0-50 Q6-6 42 0 Q6 6 0 50 Q-6 6-42 0 Q-6-6 0-50');
 for(const [x,y,k] of [[47,48,.94],[1660,927,1.04],[48,927,.79],[1660,46,.76],[109,1052,.6],[147,1010,.27],[1151,989,.36],[1107,1094,.55],[1607,1040,.68],[1572,1107,.23]]){
  c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#ffed9f';c.shadowColor='#ffc347';c.shadowBlur=14;c.fill(glow);c.restore()
 }
 c.textBaseline='middle';c.textAlign='center';c.font='700 113px Nu, sans-serif';c.lineWidth=3;
 c.fillStyle=gold;c.strokeStyle='#ffdc76';c.strokeText(mythShot.title,630,1056,904);c.fillText(mythShot.title,630,1056,904);
 rect(1200,969,336,164,50,metal);rect(1209,978,318,146,43,'#361551');
 c.fillStyle='#fff5cd';c.font='700 48px Nu, sans-serif';c.fillText('MYTHIQUE',1368,1020);
 c.fillStyle=gold;c.font='700 74px Nu, sans-serif';c.fillText('N° 42',1368,1084);
 return new Promise((resolve,reject)=>sheet.toBlob(b=>b?.size&&b.type==='image/png'?resolve(b):reject(Error('PNG indisponible')),'image/png'))
}
const specialLook=look=>look.kind==='myth'||look.kind==='legend'||look.kind==='secret'||look.kind==='rare';
const specialSet=look=>look.kind==='legend'?goldSet:look.kind==='secret'?secretSet:rareSet;
const specialData=look=>look.kind==='myth'?mythShot:specialSet(look).find(item=>item.id===look.suit);
const secretLook=id=>({...souvenirLook('secret'),suit:id});
const hiddenShots=(()=>{
 const matchKey='tquelgenre.swipe.labo.chifoumi.v1';
 let peeks=0,peekCard=null,glares=0,napCard=null,matches=0,newest=null;
 const awarded=new Set();
 function reset(){peeks=glares=0;peekCard=napCard=null;awarded.clear()}
 function award(id){
  if(ui.trial||awarded.has(id))return;
  awarded.add(id);
  if(!scrapbook.keep('play',secretLook(id)))return;
  newest=id;
  $('#secretTab').classList.add('rareNew');$('#openBook').classList.add('secretNew');
  $('#openBook').setAttribute('aria-label','Mon album, nouvelle photo secrète');
  $('#rareLive').textContent='Une photo secrète vient de se glisser dans ton album !';
  if(!motion.matches)move($('#openBook'),[{transform:'rotate(0)'},{transform:'rotate(10deg) scale(1.17)'},{transform:'rotate(0)'}],460)
 }
 function seen(){
  newest=null;$('#secretTab').classList.remove('rareNew');$('#openBook').classList.remove('secretNew');
  $('#openBook').setAttribute('aria-label',$('#openBook').classList.contains('goldNew')?'Mon album, nouvelle photo légendaire':discoveries.latest()?'Mon album, nouvelle photo rare':'Mon album');
  $('#rareLive').textContent=''
 }
 function duel(){
  if(matches>=3)return;
  try{
   const stored=Number(laboStorage.getItem(matchKey));
   if(stored===1||stored===2)matches=Math.max(matches,stored)
  }catch{}
  matches++;
  if(matches===3)award('arena');
  try{if(matches===3)laboStorage.removeItem(matchKey);else laboStorage.setItem(matchKey,String(matches))}catch{}
 }
 return {reset,seen,latest:()=>newest,
  peek(){
   if(ui.trial||!current())return;
   if(peekCard!==current()){peekCard=current();peeks=0}
   if(++peeks===5)award('caught')
  },
  glare(){if(!ui.trial&&++glares===3)award('quit')},
  // Count an actual on-screen pose, not an idle timer or a rehearsal.
  pose(run,t){
   if(ui.trial||ui.albumReplay||run.button||run.observed||document.hidden||!current())return;
   if(run.id==='wake'&&t>=760&&t<2700){run.observed=true;napCard=current()}
   if(run.id==='rps'&&t>=1920&&t<3630){run.observed=true;duel()}
  },
  flip(){if(!ui.trial&&napCard&&current()===napCard){napCard=null;award('ceiling')}},
  offer(){
   if(!awarded.size)return;
   const name=awarded.size===1?'Voir la photo secrète':'Voir les '+awarded.size+' photos secrètes';
   const b=command(name,()=>scrapbook.show('play',null,null,awarded.has(newest)?newest:[...awarded][0]),true);
   b.id='secretReward';b.setAttribute('aria-haspopup','dialog');b.insertAdjacentHTML('afterbegin',icon('lockPrint'))
  }
 }
})();
