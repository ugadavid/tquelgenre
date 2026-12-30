// ARCH-005 · Chaque plan dépend uniquement du temps demandé par le lecteur.
catalogue.push({id:'arch.traversee',group:'Archipel',title:'La traversée des nuages',ms:10000,cue:0,
 note:'Observe le bec du dernier oiseau… puis le cap que prend Miette ! Coupe sous le nuage à 9 s.'});

function traverseeStudio(home){
 equipageStudio(home,true);
 const find=s=>home.querySelector(s);
 const island=find('.hIsland');
 function play(el,poses){
   // Tenir la dernière pose pour éviter un retour vers le style initial.
   if(poses.at(-1)[0]<10000)poses.push([10000,...poses.at(-1).slice(1)]);
   el.animate(poses.map(([t,transform,opacity=1,easing='ease-in-out'])=>
     ({offset:t/10000,transform,opacity,easing})),{duration:10000,fill:'both'});
 }
 function plane(name,z,html){
   const el=document.createElement('div');
   el.dataset.flight=name;
   el.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:'+z;
   el.innerHTML=html;
   home.append(el);
   return el;
 }
 home.style.overflow='hidden';
 const drift=(el,a,b)=>play(el,[[0,'translateX('+a+'%)',1,'linear'],[10000,'translateX('+b+'%)']]);
 function mist(name,y,size,speed,alpha){
   const el=plane(name,30,'');
   for(let x=100;x<100+speed;x+=size*1.65){
     el.innerHTML+='<svg viewBox="-4 -4 200 86" style="position:absolute;left:'+x+'%;top:'+y+'%;width:'+size+'%;height:auto;opacity:'+alpha+';stroke:none"><use href="#hCloud"/></svg>';
   }
   drift(el,0,-speed);
 }
 mist('loin',8,16,63,.58);
 mist('bas',76,36,172,.83);
 mist('proche',85,68,335,1);
 const pose=(x,y,r,k)=>'translate('+x+'%,'+y+'%) rotate('+r+'deg) scale('+k+')';
 play(island,[[0,island.style.transform],[2250,pose(-12,-27,-5,.77)],[4450,pose(-14,-32,2,.73)],
   [5500,pose(-15,-27,-5,.74)],[6500,pose(-7,-33,7,.71)],[8400,pose(24,-46,-6,.53)],
   [8999,pose(29,-48,-5,.5)],[9000,pose(0,-20,0,.32)],[10000,pose(0,-20,0,.32)]]);
 play(find('#roue'),[[0,'rotate(-38deg)'],[4900,'rotate(-38deg)'],[5660,'rotate(112deg)'],[6650,'rotate(58deg)']]);
 play(find('#marche'),[[0,'rotate(0deg)'],[4200,'rotate(0deg)'],[4750,'rotate(-18deg)'],[5400,'rotate(15deg)'],[6600,'rotate(0deg)']]);
 play(find('#voile'),[[0,'scale(1)'],[2200,'scale(.92,1.04)'],[4400,'scale(1)'],[5510,'scale(.87,1.07)'],[6100,'scale(1.09,.97)'],[7900,'scale(1)']]);
 const flock=plane('vol',40,'');
 function bird(i,start,y,size,berry=false){
   const box=document.createElement('div');
   box.style.cssText='position:absolute;width:min('+size+'vw,'+size+'vh);top:'+y+'%;left:0';
   box.innerHTML=`<svg viewBox="0 0 110 88" style="width:100%;height:auto;overflow:visible" fill="#fffdf3" stroke="#41386c" stroke-width="3" stroke-linejoin="round">
    <path d="M58 42Q27 36 18 5Q48 7 63 36" fill="#a2c9f9"/>
    <path d="M9 34L32 39Q49 40 56 29C74 5 97 38 78 50Q56 68 29 49L4 54L17 44Z"/>
    <path fill="#ffc14a" d="M83 31L102 39L82 42Z"/>
    <circle cx="73" cy="31" r="3" fill="#312754"/><ellipse cx="70" cy="40" rx="6" ry="3" fill="#ffb0ac" stroke="none"/>
    <path class="aile" d="M57 44Q46 25 12 16Q21 39 34 41L25 42Q40 56 53 49" fill="#c6edff"/>
    ${berry?`<g id="butin"><path d="M95 39Q87 44 95 53" fill="none"/>
    <path fill="#ff4564" d="M94 51C113 44 114 66 95 78Q70 59 81 52Q85 48 94 51Z"/>
    <path fill="#6edd90" d="M94 50L83 44L87 53L96 56L106 46Z"/>
    <path d="M87 59v2m13-3v2m-6 6v2" stroke="#fff4b4" stroke-linecap="round"/></g>`:''}</svg>`;
   flock.append(box);
   const wing=box.querySelector('.aile');
   wing.style.transformOrigin='55px 45px';
   play(wing,Array.from({length:41},(_,j)=>[j*250,'rotate('+((i+j)%2? -62:14)+'deg)']));
   if(berry){
     const fruit=box.querySelector('g');
     fruit.style.transformOrigin='95px 39px';
     play(fruit,Array.from({length:21},(_,j)=>[j*500,'rotate('+(j%2?25:-14)+'deg)']));
   }
   const at=(x,dy)=>'translate('+x+'vw,'+dy+'vh)';
   play(box,berry?[[0,at(-24,0)],[2800,at(-24,0)],[4550,at(41,-6)],[5150,at(49,-4)],[6810,at(111,-23)]]
    :[[0,at(-15,0)],[start,at(-15,0),1,'linear'],[start+3200,at(105,-12)]]);
 }
 bird(0,200,30,10);bird(1,650,24,8);bird(2,810,39,9);bird(3,2800,69,21,true);
 // Le bord festonné dépasse le cadre, même en portrait. Blanc opaque avant le raccord.
 const bank=plane('blanc',50,`<svg viewBox="0 0 140 100" preserveAspectRatio="none" style="width:140%;height:100%;stroke:none">
   <defs><linearGradient id="lueur"><stop stop-color="#deefff"/><stop offset=".23" stop-color="white"/></linearGradient></defs>
   <path fill="url(#lueur)" d="M16 -2Q3 6 14 19C0 18 -3 42 10 46Q-4 60 12 70Q2 91 19 102H140V-2Z"/>
   </svg>`);
 play(bank,[[0,'translateX(105%)'],[6550,'translateX(105%)'],[8830,'translateX(-36%)'],[10000,'translateX(-36%)']]);
}
