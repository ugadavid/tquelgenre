// ARCH-003 · La caméra ne bouge pas. Tous les repères sont en millisecondes.
catalogue.push({
 id:'arch.envol',group:'Archipel',title:'Décollage !',ms:6600,cue:0,
 note:'Sans moteur, Bulle tente le démarrage au pied. Deuxième essai à 2 s. Surveille la dernière feuille !'
});

function envolStudio(home,arrivee=false){
 const {find}=pontStudio(home);
 // Même boîte de mise en page que la dernière image de Tous à bord !
 for(const s of ['.hBar','.hActions','#homeTitle','.hLine','#hDemo'])find(s).style.visibility='hidden';
 const island=find('.hIsland'),bulle=find('#hBulle'),plume=find('#hPlume');
 const land=find('.hLand');
 const move=(el,frames)=>{
   if(arrivee){
     const [,transform,,opacity=1]=frames.at(-1);
     Object.assign(el.style,{transform,opacity});
     return;
   }
   // Tenir la dernière pose du geste, même si le plan continue.
   if(frames.at(-1)[0]<6600)frames.push([6600,...frames.at(-1).slice(1)]);
   el.animate(frames.map(([t,transform,easing='ease-in-out',opacity=1])=>
   ({offset:t/6600,transform,easing,opacity})),{duration:6600,fill:'both'});
 };
 const rest='translateY(0) rotate(0deg) scale(1)';
 const jump='cubic-bezier(.22,.62,.56,1)',fall='cubic-bezier(.5,0,.8,.42)';
 for(const actor of [bulle,plume])actor.style.transformOrigin='50% 93%';
 // Premier saut sans résultat, puis une prise d’élan beaucoup plus sérieuse.
 move(bulle,[
   [0,rest],[280,'rotate(8deg)'],[520,'scale(1.12,.8)',jump],
   [800,'translateY(-28%) rotate(-7deg)',fall],[1030,'scale(1.13,.77)'],
   [1240,rest],[1500,'rotate(12deg)'],[1920,'rotate(12deg)'],
   [2290,'scale(1.19,.67)',jump],[2700,'translateY(-66%) rotate(-13deg)',fall],
   [3040,'scale(1.21,.65)'],[3270,rest],[3630,'scale(1.09,.86) rotate(5deg)'],
   [3910,'scale(1.13,.78)'],[4350,'scale(.94,1.08)'],[4690,rest],
   [5370,rest],[5620,'rotate(8deg)'],[5960,rest],[6320,'rotate(-6deg)']
 ]);
 move(plume,[[0,rest],[1020,rest],[1150,'rotate(-4deg)'],[1470,rest],[2480,rest],
   [2740,'rotate(-9deg)'],[3030,rest],[3180,'translateY(-11%) rotate(6deg)'],
   [3410,rest],[3880,'scale(1.12,.8) rotate(-5deg)'],[4370,'scale(.95,1.06)'],[4720,rest],
   [5530,rest],[5900,'rotate(-8deg)']]);
 // Réduire les ombres au sommet des deux sauts.
 const shadow=land.querySelector('g ellipse:last-child');
 shadow.style.cssText='transform-box:fill-box;transform-origin:center';
 move(shadow,[[0,rest],[520,rest],[800,'scale(.72)',fall,.6],[1030,rest],
   [2290,rest],[2700,'scale(.46)',fall,.32],[3040,rest]]);
 // En paysage, le titre réserve encore de la place au-dessus de l’île.
 const base=island.getBoundingClientRect();
 const dip=Math.max(0,Math.min(22,100*(innerHeight-base.bottom-base.width*.022)/base.height));
 const lift=[[0,rest],[1000,rest],[1090,'translateY(2%) rotate(2deg)'],[1290,rest],[3020,rest]];
 for(let i=0;i<10;i++){
   const sign=i%2?-1:1;
   lift.push([3080+48*i,'translate('+sign*.5+'%,'+(i*dip/27)+'%) rotate('+sign*(2-i*.13)+'deg)']);
 }
 lift.push([3780,'translateY('+dip+'%) rotate(-2deg)','cubic-bezier(.52,0,.25,1)'],
   [4410,'translateY(-42%) rotate(3deg)'],[4840,'translateY(-29%) rotate(-1.5deg)'],
   [5340,'translateY(-35%) rotate(.7deg)'],[5960,'translateY(-32%)'],[6600,'translateY(-34%)']);
 move(island,lift);
 const grass=land.querySelector('path[fill="#40bb9a"]');
 for(const [i,el] of [grass,...land.querySelectorAll('use[href="#hFlower"]')].entries()){
   // Conserver les translations et échelles des fleurs du SVG original.
   const g=document.createElementNS(land.namespaceURI,'g');
   el.before(g);g.append(el);
   g.style.cssText='transform-box:fill-box;transform-origin:center bottom';
   const bend=i?'rotate(32deg)':'skewX(-19deg) scaleY(.66)';
   move(g,[[0,rest],[990,rest],[1120,'skewX(12deg)'],[1400,rest],
     [3010,rest],[3200,bend],[3470,'skewX(14deg)'],[3880+i*30,bend],
     [4570,'skewX(12deg)'],[4850,'skewX(-6deg)'],[5180,rest]]);
 }
 // Les feuilles se détachent au passage du souffle. Une dernière retombe sur Bulle.
 function leaf(i){
   const el=document.createElement('span');
   el.className='envolLeaf';
   el.style.cssText='position:absolute;width:9%;left:0;top:0;pointer-events:none;z-index:4';
   el.innerHTML='<svg style="width:100%;height:auto;display:block;stroke:none" viewBox="0 0 46 30"><path fill="'+['#119c78','#78c545','#f9b438'][i%3]+'" d="M3 24Q4 -6 43 4Q34 34 3 24Z"/><path fill="#fff" opacity=".27" d="M3 24Q4 -6 43 4Q27 7 3 24Z"/><path d="M1 28Q14 15 34 9" fill="none" stroke="#22695d" stroke-width="2.5"/></svg>';
   island.append(el);
   return el;
 }
 const at=(x,y,r)=>'translate('+x+'cqw,'+y+'cqw) rotate('+r+'deg)';
 for(let i=0;i<8;i++){
   const t=3410+85*i,side=i%2?-1:1,x=45+side*40;
   move(leaf(i),[[0,rest,'linear',0],[t,at(x,23,0),'ease-out',0],
     [t+215,at(x-side*(6+i),10-i*2,side*103),'ease-in'],
     [t+620,at(x+side*6,39+i*2,side*255)],
     [t+1140,at(x-side*9,88,side*414),'linear',0]]);
 }
 move(leaf(8),[[0,rest,'linear',0],[3840,at(85,24,0),jump,0],
   [4300,at(76,-12,-173)],[4680,at(55,-17,-332)],
   [5100,at(72,-11,-394)],[5400,at(64,-5,-342)],
   [5550,at(70,3,-373)],[5670,at(72,4,-356)],[5970,at(70,3,-373)],[6320,at(68,3,-378)]]);
}
