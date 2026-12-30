// ARCH-002 · plan isolé. Le temps zéro attend le geste dans le lecteur.
catalogue.push({
 id:'arch.depart',group:'Archipel',title:'Tous à bord !',ms:4500,cue:0,
 note:'Appuie sur Jouer dans le décor ou sur Lire. Début réactive Jouer. Compare les montages de 4,5 s et 1,8 s.'
});

function pontStudio(home){
 const find=s=>home.querySelector(s);
 const play=find('#hPlay');
 document.documentElement.dataset.interface='jeu';
 find('#hLab').remove();
 find('#hSurprises').remove();
 find('#hAudio').innerHTML=icon('mute');
 find('#hSub').textContent=ui.items.length+' mots à découvrir';
 home.style.animation='none';
 home.style.overflow='hidden';
 find('.hWorld').style.overflow='hidden';
 home.querySelectorAll('button').forEach(button=>{
   button.style.translate='none';
   button.style.transition='none';
   if(button!==play)button.inert=true;
 });
 // Le cadre jetable ne doit jamais pouvoir ouvrir une partie ou un réglage.
 home.addEventListener('keydown',e=>{if(e.key==='F1'||e.key==='?')e.preventDefault();e.stopImmediatePropagation()},true);
 play.onclick=e=>{
   e.preventDefault();
   parent.postMessage({studio:'embarquer'},'*');
 };
 home.showModal();
 home.scrollTop=0;
 return {find,play};
}

function departStudio(home,original){
 const {find,play}=pontStudio(home);
 const fly=(el,delay,duration,frames)=>el.animate(frames,{delay,duration,fill:'both',easing:'ease-in-out'});
 const still={transform:'none',opacity:1};
 // Les boîtes conservent leur place dans la grille jusqu’au dernier instant.
 fly(play,0,original?530:920,[
   still,{offset:.17,transform:'translateY(6px) scale(.93,.86)'},
   {offset:.42,transform:'translateY(-5px) scale(1.055,1.08)',opacity:1},
   {offset:.76,transform:'scale(.21,.6)',opacity:1},
   {transform:'scale(0)',opacity:0,visibility:'hidden'}
 ]);
 const burst=document.createElement('div');
 burst.style.cssText='position:absolute;inset:0;pointer-events:none';
 play.parentElement.style.position='relative';
 play.parentElement.append(burst);
 // Le centre du premier rang suit la taille du vrai bouton, même en paysage.
 const update=()=>{
   burst.style.top=play.offsetTop+play.offsetHeight/2+'px';
   burst.style.bottom='auto';
 };
 new ResizeObserver(update).observe(play.parentElement);
 update();
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6,r=i%2?66:92;
   const star=document.createElement('i');
   star.style.cssText='position:absolute;top:-8px;left:calc(50% - 8px);width:16px;height:16px;clip-path:polygon(50% 0,62% 36%,100% 50%,62% 64%,50% 100%,38% 64%,0 50%,38% 36%);background:'+['#fff','#ffb632','#9651fd','#ff548c'][i%4];
   burst.append(star);
   const shift='translate('+Math.round(Math.cos(a)*r*1.35)+'px,'+Math.round(Math.sin(a)*r*.62)+'px)';
   fly(star,(original?325:600)+i%3*20,original?500:560,[
     {transform:'scale(0)',opacity:0},{offset:.55,transform:shift+' rotate(50deg)',opacity:1},
     {transform:shift+' translateY(14px) rotate(120deg) scale(0)',opacity:0}
   ]);
 }
 const leave=(el,delay,vector,angle)=>fly(el,delay,470,[
   still,{offset:.28,transform:'scale(1.05)',opacity:1},
   {transform:vector+' rotate('+angle+'deg) scale(.65)',opacity:0,visibility:'hidden'}
 ]);
 leave(find('#hSub'),original?80:1000,'translateY(28px)',0);
 leave(find('#hAlbum'),original?160:1080,'translateY(25vh)',-8);
 home.querySelectorAll('.hBar button').forEach((el,i)=>leave(el,original?200+i*48:1140+i*63,'translateY(-20vh)',i?12:-9));
 leave(find('.hLine'),original?270:1600,'translateX(-55vw)',-5);
 leave(find('#homeTitle span'),original?335:1765,'translate(-12vw,-36vh)',-17);
 leave(find('#homeTitle b'),original?405:1930,'translate(12vw,-36vh)',14);
 fly(find('#hDemo'),original?455:2200,original?515:700,[
   {transform:'rotate(7deg)'},{transform:'translateY(-24%) rotate(-12deg)',opacity:1},
   {transform:'translateY(18%) rotate(185deg) scale(0)',opacity:0,visibility:'hidden'}
 ]);
 // Le dernier passager s’aperçoit qu’il est tout seul.
 // La valeur initiale reste fixe jusqu’à 3,5 s. Les 300 dernières ms
 // appartiennent à la fuite, indépendamment du temps consacré au regard.
 if(!original){
   find('#homeTitle i').animate([
     {offset:0,transform:'rotate(12deg)',easing:'ease-out'},
     {offset:.18,transform:'rotate(-24deg)'},
     {offset:.28,transform:'rotate(-24deg)',easing:'ease-in-out'},
     {offset:.47,transform:'rotate(29deg)'},
     {offset:.54,transform:'rotate(29deg)',easing:'ease-in'},
     {offset:.7,transform:'translateY(16%) rotate(-12deg) scale(1.15,.78)',opacity:1,easing:'ease-in'},
     {offset:1,transform:'translate(4vw,-60vh) rotate(35deg) scale(.6,1.25)',opacity:0,visibility:'hidden'}
   ],{delay:3500,duration:1000,fill:'both'});
   return;
 }
 fly(find('#homeTitle i'),780,795,[
   {transform:'rotate(12deg)'},{transform:'rotate(-24deg)'},{transform:'rotate(29deg)'},
   {transform:'translateY(16%) rotate(-12deg) scale(1.15,.78)',opacity:1},
   {transform:'translate(4vw,-60vh) rotate(35deg) scale(.6,1.25)',opacity:0,visibility:'hidden'}
 ]);
}
