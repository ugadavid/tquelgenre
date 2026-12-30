'use strict';
const friendship=(()=>{
// Scene selector. The buttons use the same order as the little theatre.
const pairSceneList=[
 ['hello','Coucou','Le salut du départ','<path d="m7 11 2 2m4-8 2 4m15-3-1 4m8 2-3 2" stroke="#efa631" stroke-width="3"/><g transform="rotate(-22 22 24)"><path d="M11 23q-4-7 0-7l5 4V8q2-4 4 0v9V6q3-4 4 1v10-7q3-4 4 1v8-4q4-3 4 2v8q0 10-10 10-6 0-11-12" fill="#ffc865" stroke="#de801f"/><path d="M15 22q6-3 7 4" stroke="#de8021"/></g>'],
 ['yawn','Bâillement','Le bâillement contagieux','<circle cx="20" cy="21" r="15" fill="#ff9ec6"/><path d="M9 19q3 4 7 0m8 0q3 4 7 0" stroke="#562149" stroke-width="2.8"/><ellipse cx="20" cy="27" rx="4" ry="5.5" fill="#7c2348"/><path d="M33 8q-8 9 0 9 7 0 0-9" fill="#47bffd"/>'],
 ['wake','Réveil','La sieste et le réveil en douce','<path fill="#8f7bea" d="M22 5A16 16 0 1 0 36 26Q12 30 22 5"/><path d="M10 19q2 4 6 1" stroke="#412d83" stroke-width="2.5"/><path d="M27 8h8l-8 10h8" stroke="#e9a024" stroke-width="3"/>'],
 ['rps','Chifoumi','Pierre, feuille, ciseaux','<g transform="rotate(12 18 25)"><path d="M12 19 6 8Q5 3 10 5l8 11 3-13q4-4 5 1l-2 14q4-5 7 1l1 7q-2 11-13 10-12-3-12-12-1-8 5-5" fill="#ffca69" stroke="#dd882d"/><path d="M10 19q14-3 10 4l-6 2m9-7-1 6q0 5 5 2l1-6" stroke="#dd882d"/></g><path d="m32 4 2 4 5 1-4 3v5l-4-3-5 1 3-5-2-4Z" fill="#5bc3ef"/>'],
 ['turn','Recto verso','Les yeux suivent la carte','<g transform="rotate(-12 20 20)"><rect x="10" y="5" width="21" height="29" rx="5" fill="#8c7af1"/><path d="m20 11 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#fff"/></g><path d="M7 16Q-5 31 16 31m-4-4 5 4-5 4m20-10Q45 9 25 8m4-4-5 4 5 4" stroke="#3b9eda" stroke-width="2.7"/>'],
 ['hide','Cache-cache','La carte leur cache la vue','<g fill="#fff" stroke="#7584bf"><ellipse cx="13" cy="16" rx="8" ry="11"/><ellipse cx="28" cy="16" rx="8" ry="11"/></g><g fill="#383556"><circle cx="15" cy="19" r="4"/><circle cx="26" cy="19" r="4"/></g><rect x="3" y="22" width="34" height="13" rx="4" fill="#2eb99c"/><path d="M8 26h24" stroke="#96ffe4"/>'],
 ['sulk','Bouderie','Cinq cartes du même côté','<circle cx="19" cy="21" r="15" fill="#ff86ad"/><path d="m9 14 7 4m13-4-7 4M14 28q5-5 10 0" stroke="#622947" stroke-width="2.7"/><path d="M10 20v1m13-1v1" stroke="#622947" stroke-width="4"/><path d="m28 4 2 4 4-2m-3 7 3-2 3 3" stroke="#ee4c5d" stroke-width="3"/>'],
 ['glass','La vitre','Tapote deux fois une mascotte pour voir le petit chiffon','<rect x="4" y="5" width="30" height="29" rx="7" stroke="#56a8dd" fill="#bef2ff"/><path d="M8 19 18 9m-6 14 6-6" stroke="white" stroke-width="3"/><path d="m23 16 15 6-6 11-2 5-18-8Z" fill="#ffc638" stroke="#e48b26"/><path d="m17 28 12 5" stroke="#fffae7" stroke-width="3"/><path d="M29 0q1 7 8 8-7 1-8 9-1-8-9-9 8-1 9-8" fill="#fff" stroke="#8060ce" stroke-width="1.5"/>'],
 ['tilt','Bascule','Les mascottes dérapent en paysage et penchent de l’autre côté au retour en portrait','<path d="M5 22Q1 9 16 6M10 3l7 3-4 6M35 18q4 13-11 16m6 3-7-3 4-6" stroke="#8c75e8" stroke-width="2.8"/><g transform="translate(20 20) rotate(-36)"><rect x="-9" y="-15" width="18" height="30" rx="4" fill="#534398"/><rect x="-7" y="-12" width="14" height="22" rx="2.7" fill="#a2e4ff"/><path d="M-6.5 0Q-1-5 7 0v8q0 2-3 2h-8Q-7 10-7 7Z" fill="#ff91b5"/><path d="M-3.5-2v1m7-1v1" stroke="#322155" stroke-width="2.8"/><circle cy="3" r="1.85" fill="#672849"/><circle cy="12.3" r="1.15" fill="white"/></g>'],
 ['missed','Retour','Tu nous as manqué !','<path fill="#fa5288" d="M20 38C-21 7 11 -7 20 9C31 -7 60 8 20 38Z"/><g fill="white"><ellipse cx="20" cy="23" rx="6" ry="5"/><circle cx="12" cy="17" r="2.5"/><circle cx="17" cy="13" r="2.5"/><circle cx="23" cy="13" r="2.5"/><circle cx="28" cy="17" r="2.5"/></g>'],
 ['reunion','Attente','Elles guettent ton retour…','<circle cx="18" cy="21" r="16" stroke="#5251b8" fill="#fff" stroke-width="4"/><path d="M18 11V21L11 25" stroke="#5251b8" stroke-linecap="round" stroke-width="4"/><path fill="#fa5086" stroke="white" stroke-width="1.5" d="M28 22C5 6 22 -2 28 6C36 -2 51 7 28 22Z"/>'],
 ['comfort','Réconfort','La rose sèche une petite larme de sa complice.','<path fill="#48bdff" stroke="#237cbb" stroke-width="2" d="M13 2C11 9 2 17 2 25a12 12 0 0 0 24 0C26 18 17 9 13 2Z"/><path stroke="white" fill="none" stroke-width="3" stroke-linecap="round" d="M7 24q-1 5 4 7"/><path fill="#fa5086" stroke="white" stroke-width="1.5" d="M28 25C3 9 22 -2 28 8C36 -2 51 9 28 25Z"/>'],
 ['gift','Cadeau','Une fleur pour la rose. Vite, derrière le dos !','<path fill="#239960" d="M17 15h5v15q4-8 16-7-2 12-16 12v5h-5v-6Q5 34 3 24q9-1 14 5Z"/><path fill="#fb5788" d="M11 8a8 8 0 0 1 16 0 8 8 0 0 1 0 16 8 8 0 0 1-15 0 8 8 0 0 1-1-16"/><circle fill="#ffdf4a" cx="19" cy="15" r="7"/>'],
 ['hug','Câlin','Juste encore une seconde…','<path fill="#fa639b" d="M20 37C-20 11 11 -7 20 9Z"/><path fill="#28aafa" d="M20 37C60 11 29 -7 20 9Z"/><path stroke="white" fill="none" stroke-width="3" stroke-linecap="round" d="M7 15q3 5 6 0m14 0q3 5 6 0M16 23q4 5 8 0"/>'],
 ['secret','Secret','Une confidence bien difficile à garder…','<path fill="#48bafa" d="M12 24Q12 13 26 13T40 24Q40 31 35 33L37 39L28 35Q12 36 12 24Z"/><path fill="#ff699c" stroke="white" stroke-width="2" d="M1 14Q1 2 17 2T33 14Q33 26 15 26L4 32L7 24Q1 21 1 14Z"/><path stroke="white" stroke-linecap="round" stroke-width="4" d="M10 14h.1m7 0h.1m7 0h.1"/>'],
 ['standin','Cartons','Deux doublures en carton assurent la relève.','<path fill="#ae6432" d="M17 25h6v15h-6z"/><path fill="#f3bf80" stroke="#98512d" stroke-width="2" d="M3 5L36 2L38 30L5 33Z"/><path stroke="#453050" stroke-width="4" stroke-linecap="round" fill="none" d="M12 14v1m15-3v1M14 22q7 6 13-2"/><path fill="#ff6292" d="M13 1h14v7H13z"/>'],
 ['escape','Évasion','La bleue fait la courte échelle. Attention à la chute !','<g transform="rotate(15 20 20)" stroke="#985329" stroke-width="4" stroke-linecap="round"><path d="M10 3V37M29 3V37M10 10H29M10 20H29M10 30H29"/></g><path fill="#fa639b" d="M24 0L37 10H30V20H18V10H11Z"/>'],
 ['portrait','Portrait','Le portrait du joueur… vite, retournez la toile !','<path d="M20 1V9M13 25L8 39M27 25L32 39" stroke="#984b36" stroke-width="5"/><rect x="3" y="6" width="34" height="25" rx="3" fill="#fff3cd" stroke="#d48538" stroke-width="3"/><path d="M20 27C-3 12 16 7 20 15C24 7 43 12 20 27Z" fill="#fa4377"/>'],
 ['row','Dispute','Les meilleures amies du monde… vraiment ?','<path fill="#ff68a4" d="M20 37C-20 12 10-5 20 10C30-5 60 12 20 37Z"/><path d="M23 1L14 19H22L17 33L31 14H23L30 1Z" fill="#ffe44f" stroke="#632e78" stroke-width="2"/>'],
 ['spy','Espions','Qui a soulevé le coin de la carte ?','<rect x="4" y="2" width="27" height="35" rx="6" fill="#9875fa"/><path d="M8 7H27V20L16 32H8Z" fill="#fff"/><path d="M16 32V20H27Z" fill="#ffca39"/><path d="M30 29L38 37" stroke="#382354" stroke-width="6" stroke-linecap="round"/><circle cx="25" cy="23" r="9" fill="#84edffb0" stroke="#43297a" stroke-width="4"/>'],
 ['doodle','Dessin','Qui a dessiné cette moustache ?','<circle cx="20" cy="20" r="18" fill="#ffca48"/><g stroke="#35214c" stroke-width="3" fill="#ffffff99"><circle cx="12" cy="16" r="7"/><circle cx="28" cy="16" r="7"/><path d="M18 15H22"/></g><path fill="#35214c" d="M20 26Q15 21 9 28L4 27Q10 37 20 30Q30 37 36 27L31 28Q25 21 20 26"/>'],
 ['sabotage','Sabotage','La rose aide la bleue… à lui voler sa place !','<rect x="1" y="5" width="38" height="30" rx="8" fill="#5ac4ff"/><path d="M13 5H8Q1 5 1 13V27Q1 35 8 35H13Z" fill="#ff75ae"/><path d="M13 3V37" stroke="#542f8c" stroke-width="5"/><path d="M35 20H20L26 13M20 20L26 27" fill="none" stroke="white" stroke-width="4"/>'],
 ['swap','Places','Elles se sont trompées de côté… attention au choc !','<path d="M4 13H34L26 5M36 27H6L14 35" fill="none" stroke="#7546c9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="13" r="6" fill="#40bbff"/><circle cx="33" cy="27" r="6" fill="#ff71ad"/>'],
 ['soap','Bulles','Le flacon a disparu… mais regarde son nez !','<g stroke-width="2.5"><circle cx="15" cy="24" r="13" fill="#abeaff" stroke="#7664de"/><circle cx="30" cy="10" r="8" fill="#ffcceb" stroke="#df56a0"/><circle cx="33" cy="31" r="5" fill="#7cf2de" stroke="#32a8b7"/><path d="M7 23Q8 17 14 16M26 10Q26 7 30 6" fill="none" stroke="white" stroke-linecap="round"/></g>'],
 ['concert','Concert','Elles ont rangé les instruments… et la baguette ?','<path d="M17 25L35 6" stroke="#6745b4" stroke-width="6"/><path d="M8 21Q14 9 23 19T18 36Q10 43 3 33T8 21" fill="#fc486d"/><circle cx="14" cy="27" r="5" fill="#542c77"/><path d="M30 7L37 2L40 7L33 13Z" fill="#ffb02d"/>'],
 ['yoga','Yoga','Le poirier à deux… qui va rester coincée ?','<circle cx="20" cy="7" r="6" fill="#ffb146"/><path d="M20 17V28M5 10Q20 29 35 10M20 29Q0 21 6 32Q8 36 31 34Q42 22 20 29" fill="none" stroke="#7952cc" stroke-width="5" stroke-linecap="round"/><path d="M3 39H37" stroke="#13b6a0" stroke-width="3"/>'],
 ['reading','Lecture','Elles suivent bien les lignes… mais regarde le sens des livres','<path fill="#7752cb" d="M1 9Q11 6 20 12Q29 6 39 9V35Q28 32 20 37Q12 32 1 35Z"/><path fill="#fff9df" stroke="#996847" d="M4 5Q14 4 20 9Q26 4 36 5V30Q25 29 20 33Q14 29 4 30Z"/><path d="M20 9V33M9 13l7 2m-7 4 7 2m8-6 8-2m-8 8 8-2" stroke="#a67957" stroke-width="2"/><path d="M25 7v14l3-3 3 2V5" fill="#ef4669"/>'],
 ['makeup','Maquillage','La rose cache son pinceau… Regarde les yeux de la bleue','<g transform="rotate(39 20 20)"><rect x="17" y="16" width="7" height="23" rx="3" fill="#573693"/><rect x="15" y="13" width="11" height="9" rx="2" fill="#f3b34d"/><path d="M16 15Q2 0 20 1Q38 0 25 15Z" fill="#f369a5"/></g><path fill="#ffb721" d="M30 19 33 26 40 28 33 30 30 37 28 30 21 28 28 26Z"/>'],
 ['snack','Goûter','Le gâteau a disparu… mais la crème est encore là','<path fill="#fcb366" stroke="#ad5538" d="M4 17h32v18H4z"/><path stroke="#e1466a" stroke-width="4" d="M4 26h32"/><path fill="#fffdf3" stroke="#c18868" d="M3 16Q4 10 12 11Q18 4 24 11Q36 9 37 17Q35 24 30 18Q24 26 19 18Q12 25 9 18Q3 22 3 16"/><circle cx="20" cy="8" r="6" fill="#ed3253"/><path d="M20 4Q23-1 29 2Q26 7 20 4" fill="#29a478"/>'],
 ['cards','Cartes','Elles cachent leur jeu… Regarde le front de la bleue','<g transform="rotate(-19 20 30)"><rect x="6" y="6" width="21" height="29" rx="4" fill="#8061ca" stroke="#483196"/><path d="M10 10h13v21H10z" fill="none" stroke="#cec2ff"/></g><g transform="rotate(13 23 23)"><rect x="14" y="5" width="22" height="31" rx="4" fill="#fffdf5" stroke="#7166af" stroke-width="1.5"/><path fill="#ed3666" d="M25 28Q12 17 20 15Q23 14 25 18Q28 12 32 17Q35 21 25 28"/></g>'],
 ['cinema','Cinéma','Le film est fini, mais le popcorn tombe encore','<g fill="#fff2b2" stroke="#e19d38"><circle cx="10" cy="11" r="6"/><circle cx="20" cy="8" r="7"/><circle cx="30" cy="11" r="6"/></g><path fill="#fff" stroke="#e93e57" d="M5 13H35L30 37H10Z"/><path fill="#f14158" d="M5 13H11L15 37H10ZM17 13H23V37H17ZM29 13H35L30 37H25Z"/><path stroke="#e83c55" stroke-width="3" d="M4 13H36"/>'],
 ['selfie','Selfie','Joue contre joue, elles tirent la langue pour la photo','<g transform="rotate(-14 20 20)"><rect x="7" y="3" width="23" height="34" rx="6" fill="#7254ca"/><rect x="9" y="5" width="19" height="29" rx="4" fill="#bba2ff"/><circle cx="15" cy="11" r="4" fill="#393664"/><path fill="#fff" d="M19 27Q7 19 15 18Q18 17 19 20Q23 15 25 20Q26 23 19 27"/></g><path fill="#ffb628" d="M32 0 34 8 40 10 34 12 32 20 30 12 23 10 30 8Z"/>'],
 ['nap','Sieste','Un petit coup de coude pour réveiller sa complice','<path fill="#7562c8" d="M18 3a17 17 0 1 0 19 21Q14 31 18 3"/><path d="M22 6h6l-6 7h6m2-11h8l-8 9h8" stroke="#548bdc" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M4 28Q0 22 9 21L29 24Q39 23 35 33Q38 39 29 37L9 35Q0 37 4 28" fill="#ffbad6" stroke="#ec74a8" stroke-width="1.5"/>'],
 ['disco','Discothèque','Surprends-les en pleine danse','<circle cx="20" cy="21" r="15" fill="#8061e8"/><path d="M5 21h30M8 13h24M8 29h24M20 6v30M16 7q-9 14 0 28M24 7q9 14 0 28" stroke="#a9ecff" fill="none"/><path d="m30 0 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#ffcf4c"/>'],
 ['caught','Chifoumi','Après cinq secondes ailleurs, surprends-les en plein chifoumi','<ellipse cx="20" cy="20" rx="19" ry="12" fill="#fff" stroke="#8874db" stroke-width="2"/><circle cx="23" cy="20" r="10" fill="#6248bb"/><circle cx="20" cy="16" r="3" fill="white"/>'],
];
// Coordinates of the existing eye sockets, shoulder pivots and mouth travel with each costume.
const beat=(t,a,b,c,d)=>soft(t,a,b)-soft(t,c,d);
const sine=(p)=>Math.sin(Math.PI*p);
function gestureIcon(n){
 const sign=[
  '<path d="M-39 6V-19Q-37-35-23-30Q-18-43-4-36Q6-42 14-34Q31-39 33-22V3Q31 36-4 36Q-33 36-39 6Z"/><path d="M-22-29v18m18-22v20m18-18v21M-36 4q6-19 31-12 11 4 5 13l-15 1"/>',
  '<path d="M-30 12-45-4Q-51-17-40-18L-26-8l-6-29q1-12 11-7l10 28-2-36q6-10 13-2l5 36 4-32q6-9 12-1l-1 35 9-22q10-7 12 3L35 8q-8 35-34 34Q-17 42-30 12Z"/><path d="M-25-6Q-8-6-5 10"/>',
  '<path d="M-28 1-42-40Q-44-57-30-55L-5-14 11-58Q19-68 26-55L13-6Q24-12 27-2 38-5 39 8L34 26Q25 47-6 44-39 41-41 13-41 4-28 1Z"/><path d="M-28 1Q0-8-4 9l-12 7m29-21L6 10q0 11 13 7l7-16"/>'
 ];
 return '<g stroke="#ad591d" stroke-width="5.6" fill="#ffca55" stroke-linejoin="round">'+sign[n]+'</g>'
}
// The still illustrations include the paws, even on the torso layer. Split each
// silhouette into three complementary pieces before folding the two shoulders.
// Coordinates run down the right edge and up the left edge in the 700-unit pose.
function sulkEdges(look,rose){
 const early=['noel','nouvelan','paques','halloween'].includes(look);
 const daily=Object.hasOwn(dayLooks,look);
 let left,right;
 if(rose){
  right=early?'V226H539Q579 303 572 378H700':'V258H576Q605 318 596 406H700';
  left=early?'V491H128Q88 430 84 350H0':'V491H149Q109 428 106 350H0';
  if(look==='classic'){
   right='V244H573Q610 320 599 410H700';
   left='V509H119Q84 438 83 344H0'
  }
  if(look==='paques')right='V239H540Q577 309 566 395H700';
  if(look==='halloween')left='V488H125Q89 435 86 353H0';
  if(look==='hiver')left=right='';
  if(look==='ete')left='V490H142Q122 434 114 366Q75 356 44 408L21 400H0';
  if(look==='automne')left='V491H134Q109 438 106 362H0';
  // Keep the mug, sandwich, book and bear cradled by the near arm.
  if(daily)right='V258H582Q612 321 605 408H700';
  if(look==='morning')left='V535H126Q110 502 120 474Q98 468 67 456H0';
  if(look==='noon')left='V516H140Q132 482 146 447Q122 397 67 410H0';
  if(look==='evening')left='V523H138Q134 485 142 462Q111 407 70 427H0';
  if(look==='night'){
   right='V263H580Q613 321 609 414H700';
   left='V545H134Q135 517 149 492Q158 443 80 427H0'
  }
 }else{
  left=early?'V397H99Q111 301 135 248H0':'V407H89Q105 311 134 247H0';
  right=early?'V339H580Q582 415 562 492H700':'V350H584Q590 430 568 491H700';
  if(look==='classic'){
   left='V424H97Q97 342 136 246H0';
   right='V347H604Q609 426 572 512H700'
  }
  if(look==='noel')left='V393H90Q115 305 132 240H0';
  if(look==='paques'){
   left='V445H84Q77 370 95 295H0';right='V365H602Q607 426 563 498H700'
  }
  if(look==='halloween')right='V343H580Q586 418 576 486H700';
  if(look==='automne'||look==='ete')right='V351H582Q588 430 584 490H700';
  if(look==='hiver')right='V348H608Q590 398 577 485H700';
  if(daily)left='V412H96Q105 323 128 252H0';
  if(look==='morning'){
   left='V408H74Q76 382 97 375Q100 322 116 252H0';
   right='V442H638Q599 462 551 464L552 539H700'
  }
  if(look==='noon')right='V423H640Q609 458 553 462L547 517H700';
  if(look==='evening'){
   left='V414H94Q102 324 104 283Q102 268 85 260H0';
   right='V414H607Q578 421 559 479L553 534H700'
  }
  if(look==='night'){
   left='V425H86Q92 331 119 252H0';
   right='V430H626Q585 428 552 484L556 544H700'
  }
 }
 return {left,right}
}
// The wake stays level while the feet slip. Fit the sideways throw to the
// actual free space in each lane, including the narrower MBolo rehearsal.
function balance(kit,i,lead){
 const who=friends[i],sign=lead?-1:1;
 const size=who.toy.parentElement.getBoundingClientRect().width;
 const margin=(lanes[i].getBoundingClientRect().width/Math.max(1,size)-1)/2;
 const distance=clamp(margin-.064,.035,.275)*100;
 const wake=kit.vector(i,`
  <g class="skid" stroke="white" fill="none">
   <path d="M-284-61Q-206 9-64-5" stroke-width="16"/>
   <path d="M-243-3Q-148 45-17 19" stroke-width="10" opacity=".8"/>
   <path d="M-215 52Q-141 76-61 61" stroke-width="7" opacity=".6"/>
  </g>
  <g class="landing" fill="white">
   <path d="M-16 0Q-43-42-92-31C-122-89-193-73-185-27C-245-47-256 12-199 10Q-95 3-16 0Z"/>
   <circle cx="-262" cy="-34" r="13"/><circle cx="-225" cy="-77" r="19"/>
  </g>
  <g class="splash" fill="#8de5ff" stroke="white" stroke-width="8">
   <path d="M0 0C-12-52-54-113-84-83C-113-52-54-16 0 0Z"/>
   <path d="M-32 31C-65 9-121 2-116 31S-61 43-32 31Z"/>
  </g>`,false,700);
 wake.classList.add('balanceFX');
 who.toy.append(wake);
 const skid=wake.querySelector('.skid'),land=wake.querySelector('.landing'),drops=wake.querySelector('.splash');
 return t=>{
  // One gets a head start, the other tries to keep up.
  const u=t-(lead===i?0:105),turn=beat(u,0,350,455,816);
  const recoil=beat(u,498,808,828,1100),sway=beat(u,845,1080,1100,1370);
  const flail=beat(u,50,194,810,1200),wave=Math.sin(.025*u);
  const spring=beat(u,10,205,252,512),bounce=beat(u,484,716,760,995);
  const thud=beat(u,356,478,519,630)+.61*beat(u,808,961,998,1138);
  const steady=beat(t,1340,1450,1510,1720);
  const x=sign*distance*(turn-.44*recoil+.18*sway);
  const y=-6*spring+8*thud-7*bounce+1.6*steady;
  const slip=beat(u,70,260,390,585),puff=beat(u,390,512,553,816);
  const spray=beat(u,112,268,385,692);
  place(skid,350+7*x,513+6*y,sign*6,sign*slip,slip);
  place(land,350+7*x,633+5*y,0,sign*puff,puff);
  land.style.opacity=.8*(1-soft(u,505,799));
  place(drops,350-sign*(145+83*soft(u,145,520)),210-85*soft(u,120,570),-sign*10,sign*spray,spray);
  return {u,sign,x,y,turn,recoil,sway,flail,wave,spring,bounce,thud,steady}
 }
}
function cast(kit,i,id,lead,hand){
 const {toy,side,body,poses,eyeData,mouth,front,back}=friends[i];
 const dir=side?-1:1,rose=!side,tint=rose?'roseTint':'skyTint';
 const rock=id==='tilt'?balance(kit,i,lead):null;
 const box=(id==='nap'||id==='selfie'||id==='makeup')?toy.getBoundingClientRect():null;
 const snuggle=box?Math.max(0,100*(Math.abs(field.getBoundingClientRect().left+field.clientWidth/2-box.left-box.width/2)/box.width-.39)):0;
 const distance=(id==='comfort'||id==='gift'||id==='hug'||id==='secret'||id==='escape'||id==='portrait'||id==='row'||id==='swap'||id==='spy')?100*(lanes[1].offsetLeft-lanes[0].offsetLeft)/toy.getBoundingClientRect().width:0;
 const ceiling=id==='escape'?100*((toy.getBoundingClientRect().top-lanes[i].getBoundingClientRect().top)/toy.clientHeight+.5):0;
 const first=i===lead,lazy=id==='sulk'&&first;
 const closed=eyeData.map(([x,y,a,b,r])=>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${a/57} ${b/56})">
   <ellipse rx="68" ry="68" class="duetTint" fill="url(#${tint})"/>
   <path d="M-46 -7Q-2 34 47-7" stroke="#38204a" stroke-width="14"/><path d="M-25 23Q0 35 25 24" stroke="white" opacity=".58" stroke-width="6"/></g>`).join('');
 const brows=eyeData.map(([x,y,a],j)=>
  `<path d="M${x-a*.82} ${y-(j?52:92)}l${a*1.65} ${j?-41:41}" stroke="#542050" stroke-width="15"/>`).join('');
 const skin=body.querySelector('.skin');
 const splitArms=id==='missed'||lazy||id==='row'||id==='reunion';
 const {left,right}=splitArms?sulkEdges(app.dataset.suit||'classic',rose):{};
 const cut=(key,d)=>`<clipPath id="sulk${key}${i}" clipPathUnits="objectBoundingBox"><path transform="scale(.00142857143)" d="${d}"/></clipPath>`;
 const cuts=splitArms?`<defs>
  ${cut('Body','M0 0H700'+right+'V700H0'+left+'Z')}
  ${cut('L','M0 700'+left+'Z')}${cut('R','M700 0'+right+'Z')}
 </defs>`:'';
 const arms=lazy?`<defs>
  <linearGradient id="sleeve${i}" x1=".45" x2=".55" y1="0" y2="1">
   <stop stop-color="${rose?'#ffbfda':'#9ae8ff'}"/><stop offset=".5" stop-color="${rose?'#ff6fac':'#45baf7'}"/><stop offset="1" stop-color="${rose?'#da367f':'#2668cd'}"/>
  </linearGradient></defs>
  <g class="foldArms duetTint" fill="url(#sleeve${i})" stroke="${rose?'#ac305f':'#215693'}" stroke-width="5">
   <ellipse class="armShade" cy="27" rx="182" ry="49" stroke="none" fill="#351541" opacity=".23"/>
   <g class="farSleeve"><path d="M151-40C222-76 251 16 180 38Q69 66-65-5C-113-26-83-99-22-75Q93-24 151-40Z"/><path d="M-59-46Q-51-65-25-57" stroke="#fff9" stroke-width="13"/></g>
   <g class="nearSleeve"><path d="M-173-48${Object.hasOwn(dayLooks,app.dataset.suit)||app.dataset.suit==="hiver"&&rose?"C-274-116-303 7-199 37":"C-217-98-283-101-278-35Q-276 17-199 37"}Q-75 87 78-8C128-41 89-99 31-73Q-64-18-173-48Z"/><path d="M-180-30Q-106 10 39-48" stroke="#fff8" fill="none" stroke-width="12"/><ellipse cx="-200" cy="-40" rx="8" ry="6" fill="white" opacity=".66" stroke="none"/></g>
  </g>`:'';
 const face=kit.vector(i,`
  <g class="sleepLids">${closed}</g>
  <g class="browPair">${brows}</g>
  <g transform="${mouth}">
   <g class="newMouth">
    <path d="M-61-54Q0-46 60-54Q77 53 0 70Q-78 55-61-54" class="duetTint" fill="url(#${tint})"/>
    <g class="roundMouth"><ellipse rx="39" ry="49" fill="url(#cherry)" stroke="#79194d" stroke-width="5"/><path d="M-28 29Q0-1 28 29Q0 59-28 29" fill="url(#peach)"/></g>
    ${id==='row'?`<g class="grin"><path d="M-78-30Q0-8 78-30Q65 54 0 52Q-65 54-78-30Z" fill="#fff" stroke="#5d1948" stroke-width="8"/><path d="M-61 2Q0 24 61 2M0-15V46M-34-18L-29 40M34-18L29 40" fill="none" stroke="#b098c0" stroke-width="5"/><path class="twinkle" fill="#fff" stroke="#ffb925" stroke-width="3" d="M0-47L10-10 42 0 10 10 0 47-10 10-42 0-10-10Z"/></g>`:''}
    <g class="frown"><path d="M-34 14Q-3-21 34 8" stroke="#5d133e" stroke-width="15"/><path d="M-15 22Q0 13 18 18" stroke="#fff9" stroke-width="7"/></g>
   </g>
  </g>
  ${id==='selfie'?`<g transform="${mouth}"><g class="tongue"><path d="M-39-5Q-4 5 39-5L34 44C30 103-38 103-37 43Z" fill="#ff6583" stroke="#ad305b" stroke-width="6"/><path d="M0 4V36" stroke="#d33461" stroke-width="6"/></g></g>`:''}
  ${cuts}
  ${arms}
  ${(id==='disco'||id==='concert'||id==='spy')?`<g class="groove"><path fill="${rose?'#7033aa':'#273685'}" stroke="#fff" stroke-width="9" stroke-linejoin="round" d="M-65 3V-147L80-176V-32A47 34-20 1 1 53-61V-121L-37-103V3A47 34-20 1 1-65 3Z"/></g>`:''}
  ${id==='nap'&&first?`<g class="cuddle">
   <path d="M-166-65Q-199-120-128-99Q0-130 120-99Q197-124 169-53Q189 4 168 62Q193 128 122 99Q0 130-121 99Q-193 128-167 60Q-186 0-166-65" fill="#e0d9ff" stroke="#8b77d6" stroke-width="9"/>
   <rect x="-155" y="-89" width="310" height="174" rx="54" fill="#fff8fe" stroke="#b19be8" stroke-dasharray="14 10" stroke-width="6"/>
   <g fill="#c38449" stroke="#774028" stroke-width="7">
   <ellipse cy="10" rx="63" ry="76"/><circle cx="-64" cy="-106" r="32"/><circle cx="64" cy="-106" r="32"/>
   <ellipse cy="-63" rx="83" ry="71"/><ellipse cx="-63" cy="45" rx="34" ry="39"/><ellipse cx="63" cy="45" rx="34" ry="39"/></g>
   <ellipse cy="-40" rx="41" ry="29" fill="#ffe1ae"/><path d="M-37-72v6m74-6v6M-6-48H6" stroke="#49283a" stroke-linecap="round" stroke-width="14"/>
   <path d="M0 5Q-71-30-45 26L0 14Q71 42 45-12Z" fill="#e34c73"/></g>`:''}
  <g class="sweep" stroke="#fff" stroke-width="17">
   <path d="M-57 13Q-18-16-2-72M-27 46Q37 4 48-45" />
  </g>
  <g class="surprise" stroke="#fff9c1" stroke-width="19"><path d="M-57 4-94-48M0-12V-89M57 4 96-46"/></g>
  <g class="doze" fill="#6355c7"><text font-size="90" x="-14">z</text><text x="44" y="-62" font-size="116">Z</text></g>
  <g class="puff" fill="#fffc" stroke="white" stroke-width="6"><path d="M-46 11Q-19 6-7-28C10-86 73-64 70-18 126-8 94 61 47 43Q19 81-46 11"/><circle cx="-71" cy="33" r="13"/></g>
  <g class="spark">${glint(0,0,86)}${glint(65,-48,42)}</g>
  ${id==='rps'||id==='caught'?`<g class="sign"><path d="M-72-45Q-72-70 0-70T72-45V31Q72 67 0 67T-72 31Z" fill="#fff" stroke="#d7ddff" stroke-width="6"/>${gestureIcon(hand)}</g>`:''}
 `,false,700);
 face.classList.add('asideFX');
 const node=name=>face.querySelector('.'+name);
 const lids=node('sleepLids'),brow=node('browPair'),lips=node('newMouth'),oh=node('roundMouth');
 node('frown').style.display=lazy?'':'none';
 oh.style.display=lazy?'none':'';
 const turn=node('sweep'),awe=node('surprise'),sleep=node('doze'),mist=node('puff'),star=node('spark');
 const sign=node('sign'),sleeves=node('foldArms'),outer=node('nearSleeve'),inner=node('farSleeve');
 // The original arms retract towards their sockets before the forearms meet in the middle.
 const shade=node('armShade');
 let lastCross=-1;
 function foldPaws(cross){
  if(cross===lastCross)return;
  lastCross=cross;
  if(!cross){sleeves.style.display='none';restorePaws();return}
  separatePaws();
  const tuck=soft(cross,0,.68),reach=soft(cross,.12,.97);
  front.style.opacity=back.style.opacity=1-soft(cross,.15,.57);
  front.style.transform='translateX('+(dir*8*tuck)+'%) rotate('+(-dir*36*tuck)+'deg) scale('+(1-.42*tuck)+')';
  back.style.transform='rotate('+(dir*75*tuck)+'deg) scale('+(1-.66*tuck)+')';
  sleeves.style.display='';
  place(sleeves,350-dir*3,467,dir*5,dir,1);
  sleeves.style.opacity=soft(cross,.08,.51);
  shade.style.opacity=.23*reach;
  // Pivot about each elbow, so the two arms never grow from the belly.
  for(const [arm,sign] of [[outer,-1],[inner,1]]){
   const pivot=sign*194;
   arm.setAttribute('transform','translate('+pivot+' 0) rotate('+(sign*58*(1-reach))+') scale('+(.24+.76*reach)+' '+(.59+.41*reach)+') translate('+(-pivot)+' 0)')
  }
 }
 function separatePaws(){
  if(!skin.style.clipPath){
   const clip=k=>'url(#sulk'+k+i+')';
   skin.style.clipPath=clip('Body');
   front.style.clipPath=clip(rose?'L':'R');back.style.clipPath=clip(rose?'R':'L');
   front.style.display=back.style.display='block';
   front.style.transformOrigin=(rose?'21%':'79%')+' 64%';
   back.style.transformOrigin=(rose?'82%':'18%')+' 49%'
  }
 }
 function restorePaws(){
  skin.style.removeProperty('clip-path');
  for(const paw of [front,back])for(const key of ['clip-path','display','transform-origin','opacity','transform'])paw.style.removeProperty(key)
 }
 let soapProp;
 if(id==='soap'){
  const art=kit.vector(i,`<g class="soapProp" stroke-linejoin="round" stroke-width="10">
   ${first?`<path d="M0 56L42 176" stroke="#8f3960" stroke-width="32"/><path d="M0 56L42 176" stroke="#ffce39" stroke-width="18"/>
   <circle r="62" fill="#acffff55" stroke="#923961" stroke-width="30"/><circle r="62" fill="none" stroke="#ffdb4b" stroke-width="17"/><path d="M-45 0Q-42-34-12-43" fill="none" stroke="white"/>`:
   `<path d="M-47-107H47V-69L74-48V92Q0 122-74 92V-48L-47-69Z" fill="#30dfce" stroke="#354074"/>
   <rect x="-60" y="-130" width="120" height="37" rx="9" fill="#ffce32" stroke="#96385e"/>
   <path d="M-73-39Q0-17 73-39V60Q0 81-73 60Z" fill="#763de1"/>
   <g fill="#73e8ff" stroke="white" stroke-width="6"><circle cx="-19" cy="17" r="28"/><circle cx="24" cy="-6" r="16"/><circle cx="20" cy="35" r="9"/></g>`}
   <ellipse cx="${first?33:70}" cy="${first?144:22}" rx="39" ry="36" fill="${rose?'#ff8abc':'#58baff'}" stroke="${rose?'#c73c82':'#246ab5'}"/></g>`,false,700);
  soapProp=art.firstElementChild
 }
 let band,stick,beatStick,pick;
 if(id==='concert'){
  const wood='<path d="M-98 0H98" stroke="#653048" stroke-width="31"/><path d="M-98 0H98" stroke="#ffbf52" stroke-width="17"/><circle cx="99" r="17" fill="#fff1ba" stroke="#733b41" stroke-width="6"/>';
  const paw=`<ellipse rx="39" ry="33" fill="${rose?'#ff8abc':'#58baff'}" stroke="${rose?'#c73c82':'#246ab5'}" stroke-width="8"/>`;
  const drum='<path d="M-82-35V44Q0 77 82 44V-35Z" fill="#f45364"/><path d="M-68-22L-35 51 0-22 35 51 68-22" stroke="#fff1b8" fill="none" stroke-width="10"/><ellipse cy="-34" rx="82" ry="24" fill="#fffae5"/>';
  const art=kit.vector(i,`<g class="band" stroke="#432455" stroke-width="10" stroke-linejoin="round">
   ${first?`<path d="M-235 52V-104" stroke-width="15"/><ellipse cx="-235" cy="-107" rx="87" ry="21" fill="#ffce39"/>
    <g transform="translate(-103 -20)">${drum}</g><g transform="translate(103 -20)">${drum}</g>
    <circle cy="59" r="112" fill="#ec375c"/><circle cy="59" r="92" fill="#372958"/>
    <path d="M12-10L-48 69H-8L-19 126 48 43H9L30-10Z" fill="#ffda59" stroke="none"/>
    <g class="beatStick">${wood}</g><g transform="translate(-219 -114)">${paw}</g><g transform="translate(217 -114)">${paw}</g>`:
    `<path d="M-121-76Q-68-132-7-68L48-79Q3-29 26 9L63 43Q19 81-43 69C-134 205-313 50-216-41Q-188-75-121-76" fill="#ff335b"/>
    <path d="M-170 27Q-95-71-14-24L-33 42Q-97 100-170 27" fill="#fff4da"/>
    <path d="M-85-20H208V24H-85Z" fill="#55295b"/><path d="M203-24L280-39V16L204 30Z" fill="#ffb232"/>
    <path d="M-172-6H252M-172 10H252" stroke="#fff" stroke-width="5"/><path d="M-170-30V33M-60-29V30M50-18V19M101-18V19" stroke-width="14"/>
    <g transform="translate(154 17)">${paw}</g><g class="pick">${paw}</g>`}
   </g>${first?'<g class="flyingStick" stroke-linecap="round">'+wood+'</g>':''}`,false,700);
  band=art.querySelector('.band');stick=art.querySelector('.flyingStick');beatStick=art.querySelector('.beatStick');pick=art.querySelector('.pick')
 }
 let mat;
 if(id==='yoga'){
  const rug=kit.vector(i,`<g class="yogaMat" stroke-linejoin="round">
   <path d="M-237-48H237L298 37V57H-298V37Z" fill="#43367b"/>
   <path d="M-237-48H237L298 37H-298Z" fill="${rose?'#64ebcc':'#ffc35e'}" stroke="#fff9dd" stroke-width="9"/>
   <path d="M-185-45L-228 34M185-45L228 34" stroke="#fff" stroke-width="15"/>
   <ellipse rx="146" ry="25" fill="#422572" opacity=".24"/></g>`,true,700);
  toy.insertBefore(rug,body);mat=rug.firstElementChild;
  body.style.transformOrigin='50% 50%'
 }
 let story,volume;
 if(id==='reading'){
  const pages=kit.vector(i,`<g class="readingHands">
   <g class="storybook">
    <path d="M-237-103Q-115-132 0-84Q115-132 237-103V120Q106 95 0 143Q-106 95-237 120Z" fill="${rose?'#673baa':'#137969'}" stroke="#392751" stroke-width="9"/>
    <path d="M-217-121Q-91-142 0-98Q91-142 217-121V94Q105 76 0 118Q-105 76-217 94Z" fill="#fff9dc" stroke="#c18352" stroke-width="7"/>
    <path d="M0-96V113" stroke="#d4ae7c" stroke-width="9"/>
    <g transform="translate(-109 -12)">
     <circle cx="55" cy="-64" r="22" fill="#ffb626"/>
     <path d="M-61-4H61V68H-61Z" fill="#ffbf59"/>
     <path d="M-85 0 0-70 85 0Z" fill="#dc3257"/>
     <path d="M-17 68V19H17V68Z" fill="#754045"/>
     <path d="M-74 70H74" stroke="#47975e" stroke-width="13" stroke-linecap="round"/>
    </g>
    <g transform="translate(22 -77)" fill="none" stroke="#352448" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">
     <path d="M0 64 21 0 42 64M9 42H33M61 0V64H80C109 64 109 31 80 31H61 79C105 31 105 0 79 0Z M158 9C108-31 108 95 158 57"/>
     <path d="M6 97H161M6 128H124" stroke="#ae855e" stroke-width="9"/>
    </g>
    <path d="M-50 103V157L-34 144-18 157V108" fill="#eb3658"/>
   </g>
   <g fill="${rose?'#ff8abc':'#58baff'}" stroke="${rose?'#db518a':'#3578d0'}" stroke-width="7">
    <ellipse cx="-221" cy="33" rx="34" ry="43"/><ellipse cx="221" cy="33" rx="34" ry="43"/>
   </g></g>`,false,700);
  story=pages.querySelector('.storybook');volume=pages.querySelector('.readingHands')
 }
 let cake,cream,drip;
 if(id==='snack'){
  const pastry=kit.vector(i,`<g transform="${mouth}">
   <g class="cream" fill="#fffdf3" stroke="#d49170" stroke-width="4" stroke-linejoin="round">
    <g class="drip"><path d="M19 66Q45 57 42 79L43 101C43 126 12 122 17 102Z"/></g>
    <path d="M-78-47C-103-36-85-7-74-8Q-89 21-62 29Q-68 58-38 60Q-37 96-6 79Q18 98 37 77Q66 85 64 50Q99 49 83 16Q110-4 86-25Q94-58 61-53Q61-14 48 10Q33 49 1 50Q-40 50-52 8L-62-42Z"/>
    <path d="M-77-43Q-92-74-50-69Q-27-87-7-66Q22-85 39-66Q80-79 77-46Q64-26 30-42Q0-25-24-42Q-66-24-77-43"/>
    <circle cx="-108" cy="28" r="12"/><circle cx="107" cy="46" r="9"/>
    <path d="M-58 37Q-27 79 11 67" stroke="#f8debc" fill="none" stroke-width="8"/>
   </g>
   <g class="cake">
    <rect x="-111" y="-49" width="222" height="144" rx="15" fill="${rose?'#fbbb60':'#8c4933'}" stroke="#713551" stroke-width="9"/>
    <path d="M-108 13H108V46H-108Z" fill="#fff2cd"/><path d="M-108 22H108V37H-108Z" fill="#eb4164"/>
    <path fill="#fffdf5" stroke="#dd9e7d" stroke-width="6" d="M-117-41Q-118-80-73-76Q-37-103 6-84Q45-103 75-75Q122-82 117-37Q115 5 78-19Q58-3 32-19Q14 15-11-18Q-48 5-65-21Q-117 6-117-41Z"/>
    <path fill="#309467" d="M-3-107Q21-166 70-141Q62-104-3-107"/>
    <path fill="#f83257" stroke="#a42049" stroke-width="6" d="M-46-105C-49-151 43-151 45-107Q44-77 0-60Q-39-69-46-105"/>
    <ellipse cx="-18" cy="-111" rx="10" ry="7" fill="#ffb5ab"/>
    <ellipse cx="${-dir*91}" cy="60" rx="49" ry="37" fill="${rose?'#ff8abc':'#58baff'}" stroke="${rose?'#db518a':'#3578d0'}" stroke-width="7"/>
   </g></g>`,false,700);
  cake=pastry.querySelector('.cake');cream=pastry.querySelector('.cream');drip=pastry.querySelector('.drip')
 }
 const tongue=node('tongue');
 let phone,burst;
 if(id==='selfie'&&first){
  const rig=kit.vector(i,`<defs><radialGradient id="selfieGlow"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff7ae" stop-opacity=".85"/><stop offset="1" stop-color="#ffe772" stop-opacity="0"/></radialGradient></defs>
  <g class="burst"><circle r="310" fill="url(#selfieGlow)"/><path fill="#fff" d="M0-212 25-42 131-130 50-17 203 0 45 26 112 115 18 42 0 207-23 45-123 106-45 16-190 0-44-20-116-107-18-49Z"/>${glint(-120,-125,90)}${glint(119,100,64)}</g>
  <g class="phone"><rect x="-78" y="-139" width="156" height="278" rx="33" fill="#7152ba" stroke="#493175" stroke-width="9"/>
  <rect x="-71" y="-133" width="132" height="258" rx="27" fill="#c6a9ff"/><rect x="-59" y="-120" width="91" height="91" rx="21" fill="#8867d5"/>
  ${[-94,-55].map(y=>'<circle cx="-34" cy="'+y+'" r="18" fill="#252049" stroke="white" stroke-width="4"/><circle cx="-39" cy="'+(y-5)+'" r="6" fill="#8adfff"/>').join('')}
  <circle cx="8" cy="-93" r="11" fill="#fff7bf"/><path fill="#fff" d="M-6 71C-100 10-19-9-6 24C9-9 85 10-6 71Z"/>
  <ellipse cx="${dir*70}" cy="60" rx="29" ry="40" fill="${rose?'#ff8abc':'#58baff'}" stroke="${rose?'#db518a':'#3578d0'}" stroke-width="6"/></g>`,false,700);
  phone=rig.querySelector('.phone');burst=rig.querySelector('.burst');
  rig.append(burst);body.prepend(rig)
 }
 let fan,ace;
 if(id==='cards'){
  const cardFace=(red,heart=false,club=false)=>`<rect x="-72" y="-101" width="144" height="202" rx="18" fill="#fffdf5" stroke="#493478" stroke-width="8"/>
   <g fill="${red?'#ec2955':'#26264b'}">
   <path d="M-59-58l13-32 13 32h-9l-4-13-5 13Z"/>
   <g transform="rotate(180)"><path d="M-59-58l13-32 13 32h-9l-4-13-5 13Z"/></g>
   ${heart?'<path d="M0 52C-116-24-24-81 0-30C24-81 116-24 0 52"/>':club?'<circle cy="-23" r="27"/><circle cx="-24" cy="12" r="26"/><circle cx="24" cy="12" r="26"/><path d="M0 0 17 51H-17Z"/>':red?'<path d="M0-57 39 0 0 57-39 0Z"/>':'<path d="M0-55Q-85 20-30 30Q-15 33-7 19L-20 50H20L7 19Q15 33 30 30Q85 20 0-55"/>'}</g>`;
  const handArt=kit.vector(i,`<g class="cardFan"><g transform="translate(-79 10) rotate(-23)">${cardFace(false)}</g><g transform="translate(-4 -10)">${cardFace(true)}</g>${rose?'<g transform="translate(79 10) rotate(23)">'+cardFace(false,false,true)+'</g>':''}</g>`,false,700);
  body.insertBefore(handArt,front);fan=handArt.querySelector('.cardFan');
  if(!rose)ace=kit.vector(i,'<g class="stuckAce">'+cardFace(true,true)+'</g>',false,700).querySelector('.stuckAce')
 }
 const greeting=id==='missed';
 const palms=greeting?kit.vector(i,`<defs><radialGradient id="glassPalm${i}" cx=".35" cy=".25" r=".8">
 <stop stop-color="${rose?'#ffcedb':'#d0f7ff'}"/><stop offset="1" stop-color="${rose?'#ff508c':'#198af2'}"/></radialGradient></defs>
 ${[-1,1].map(side=>`<g class="hiPalm" fill="url(#glassPalm${i})" stroke="white" stroke-width="6">
 <ellipse cy="19" rx="63" ry="60"/><ellipse cx="-63" cy="-30" rx="19" ry="28" transform="rotate(-25 -63 -30)"/><ellipse cx="-25" cy="-62" rx="20" ry="30"/><ellipse cx="25" cy="-62" rx="20" ry="30"/><ellipse cx="64" cy="-30" rx="19" ry="28" transform="rotate(25 64 -30)"/>
 <ellipse cy="17" rx="42" ry="35" fill="white" opacity=".37" stroke="none"/></g>`).join('')}
 <g class="glaze" fill="none" stroke="white" stroke-linecap="round"><path d="M105 315L239 160M467 505L593 360" opacity=".34" stroke-width="23"/><path d="M143 317L253 191M506 495L609 378" opacity=".54" stroke-width="8"/></g>`,false,700):null;
 const waiting=id==='reunion';
 const hands=waiting?kit.vector(i,`<defs><radialGradient id="palm${i}" cx=".35" cy=".2" r=".78"><stop stop-color="${rose?'#ffbad7':'#9aedff'}"/><stop offset=".5" stop-color="${rose?'#ff6398':'#36baff'}"/><stop offset="1" stop-color="${rose?'#d82b75':'#135bcc'}"/></radialGradient></defs>
 <g class="cheeks" fill="url(#palm${i})" stroke="${rose?'#cb3574':'#185fba'}" stroke-width="5">
 ${[-1,1].map(side=>`<g transform="translate(${350+dir*56+side*156} 420) scale(${side} 1)"><path d="M-23 95Q37 146 69 44C92 -40 57 -94 13 -81C-17 -73 -7 -47 -32 -44Q-61 -38 -48 -8Q-29 17 -23 95Z"/><path d="M13 -60Q40 -71 47 -38" fill="none" stroke="#fffa" stroke-width="13" stroke-linecap="round"/></g>`).join('')}</g>
 <g class="welcomeHeart"><path d="M0 75C-180 -34 -55 -110 0 -45C52 -110 180 -34 0 75Z" fill="${rose?'#ff4485':'#298afc'}" stroke="#fff" stroke-width="13"/></g>`,false,700):null;
 if(waiting)oh.style.display='none';
 const comfort=id==='comfort';
 if(comfort){node('frown').style.display='';oh.style.display='none'}
 const care=comfort?kit.vector(i,rose?`
  <g class="hanky" stroke-linejoin="round"><path d="M-112 -34L-6 -114L109 -19L47 109L-35 77L-107 106L-80 17Z" fill="#fffdf3" stroke="#985c9c" stroke-width="9"/>
  <path d="M-94 -33L-7 -94L87 -16L41 87L-32 58L-87 83" fill="none" stroke="#ed8db0" stroke-dasharray="14 11" stroke-width="8"/>
  <path d="M0 39C-93 -14 -31 -52 0 -18C34 -53 89 -14 0 39" fill="#fa518b"/></g>`:`
  <g class="littleTear"><path d="M0 -63C-9 -28 -48 2 -44 30A45 45 0 0 0 44 30C48 2 9 -28 0 -63Z" fill="#6ae4ff" stroke="#f4ffff" stroke-width="9"/><ellipse cx="-18" cy="24" rx="9" ry="17" fill="white"/></g>
  <g class="thanks"><path d="M0 76C-175 -31 -52 -114 0 -43C55 -114 172 -31 0 76Z" fill="#ff5389" stroke="#fff" stroke-width="12"/></g>`,false,700):null;
 const flower=id==='gift'&&rose?kit.vector(i,`<g class="giftBloom" stroke-linecap="round">
 <path d="M-22 87Q24 -35 0 -231" stroke="#146345" stroke-width="31" fill="none"/>
 <path d="M-22 87Q24 -35 0 -231" stroke="#72dc68" stroke-width="16" fill="none"/>
 <path d="M6 -36Q-94 -24 -114 -131Q-21 -135 6 -36M8 -80Q18 -164 119 -166Q98 -76 8 -80" fill="#66d557" stroke="#177248" stroke-width="9"/>
 <g transform="translate(0 -260)">
 ${Array.from({length:8},(_,n)=>`<ellipse cy="-85" rx="43" ry="71" transform="rotate(${n*45})" fill="#fffdf3" stroke="#ce7381" stroke-width="7"/>`).join('')}
 <circle r="69" fill="#ffca29" stroke="#d96d14" stroke-width="10"/><ellipse cx="-18" cy="-27" rx="25" ry="14" fill="#fff6ae"/>
 </g></g>`,false,700):null;
 const blush=(id==='hug'||(id==='gift'&&rose))?kit.vector(i,eyeData.map(([x,y,a,b],j)=>
  `<g transform="translate(${x+(j?18:-18)} ${y+b+35})"><ellipse rx="53" ry="27" fill="#ff396e" opacity=".72"/><path d="M-25 8l8-16M-4 8l8-16M17 8l8-16" stroke="#ffe0d7" stroke-width="7" stroke-linecap="round"/></g>`).join(''),false,700):null;
 const words=id==='secret'?kit.vector(i,`<g class="hush"><path fill="white" stroke="#ad5182" stroke-width="12" d="M-135 64Q-207 64-207 0T-135-64H135Q207-64 207 0T135 64H36L-24 125L-29 64Z"/><text y="32" fill="#822258" font-size="99" font-weight="900" text-anchor="middle" stroke="none">Psst…</text></g>
 <g class="giggle" stroke="white" stroke-width="23" paint-order="stroke" fill="${rose?'#bb175e':'#184396'}" font-size="134" font-weight="900" text-anchor="middle"><text y="40">Hi !</text></g>`,false,700):null;
 const hush=words?.firstElementChild,giggle=words?.lastElementChild;
 const cuddle=node("cuddle"),note=node("groove"),props=[hush,giggle,cuddle,note,turn,awe,sleep,mist,star,sign].filter(Boolean);
 toy.classList.add('inDuet','articulated');
 function placeFX(n,x,y,r,s,mirror=false){
  if(!n||s<.005)return;
  n.style.display='';place(n,x,y,r,mirror?s*dir:s,s)
 }
 function frame(t){
  let x=0,y=0,tilt=0,stretch=0,far=0,near=0,look=0,down=0,blink=0,round=0,pout=0;
  const innerX=rose?590:110,outerX=rose?107:593;
  for(const n of props)n.style.display='none';
  if(id==='hello'){
   const u=t-(first?0:415),g=beat(u,0,240,1100,1500),wave=Math.sin((u-180)*.018);
   look=26*dir*beat(t,0,230,1490,1900);
   y=-g*(4+1.6*wave);x=g*dir*3;tilt=dir*(g*8+wave*g*2);
   far=-dir*g*(46+32*wave);near=g*dir*11;blink=beat(u,1010,1080,1100,1190);
   placeFX(turn,innerX+dir*20,195,dir*(wave*13-18),g*(.95+.13*wave),true)
  }else if(id==='yawn'){
   const u=t-(first?0:1390),a=beat(u,0,650,1260,1880),b=beat(u,220,560,1440,1770);
   look=dir*25*beat(t,85,520,2600,3280);down=-8*a;
   tilt=dir*(-15*a+4*beat(u,1610,1800,1890,2110));stretch=.061*a;
   y=-6*a+2*beat(u,1500,1660,1680,1920);far=-dir*50*a;near=dir*48*a;
   round=a*(1+.085*Math.sin(u*.012));blink=b;
   placeFX(sleep,outerX,220-125*soft(u,540,1460),-dir*12,.63*beat(u,510,770,1090,1570))
  }else if(id==='wake'){
   const nap=beat(t,0,760,2700,2860),start=beat(t,2710,2950,2980,3370);
   const poke=beat(t,1490,1660,1720,1920)+beat(t,2270,2440,2510,2720);
   look=dir*27*beat(t,370,740,3450,4000);
   if(first){
    blink=nap+beat(t,3110,3180,3210,3290);
    tilt=dir*(16*nap-12*start);stretch=-.05*nap+.11*start;
    y=(5+Math.sin(t*.008)*1.6)*nap-12*start;round=nap*.33+start*.77;
    far=-dir*43*start;near=dir*43*start;
    placeFX(sleep,outerX,164-55*sine(soft(t,300,2840)),dir*-9,nap*(.91+.1*Math.sin(t*.008)));
    placeFX(awe,innerX,120,dir*22,start)
   }else{
    const lean=beat(t,810,1300,2600,3150);
    x=dir*(6*lean+6*poke);tilt=dir*(10*lean+5*poke-7*start);y=-2*lean-4*start;
    far=-dir*(51*lean-55*poke);near=dir*10*poke;
    blink=beat(t,780,870,935,1035);
    placeFX(turn,innerX+35*dir,238+55*poke,dir*24,poke,true)
   }
  }else if(id==='makeup'){
   const together=1-soft(t,1190,1770),shock=beat(t,1000,1170,1260,1580);
   const glance=beat(t,1810,2080,2990,3430);
   x=dir*(Math.max(0,snuggle-14)*together-4*shock);
   tilt=dir*(5*together-11*shock+(rose?9:-9)*glance);
   y=-8*shock;stretch=.07*shock;round=shock+(rose?0:.5*glance);
   look=dir*(23*together+(rose?27:-22)*glance);
   down=rose?-12*glance:-25*glance;
   far=-dir*((rose?28+9*Math.sin(t*.015):8)*together+30*shock);
   near=dir*31*shock;
   blink=(rose?beat(t,830,900,945,1020):1-soft(t,1010,1180))+beat(t,2510,2610,2680,2810)
  }else if(greeting){
   const u=t-i*175,run=soft(u,180,1360),rush=1-run;
   const press=beat(u,1260,1410,3290,3850),hit=beat(u,1280,1380,1450,1660);
   const pace=Math.sin(u*.019),wave=beat(u,2420,2570,2890,3100);
   const scale=.53+.47*run+.31*press;
   x=dir*(-15*rush+4*press);y=5*rush-9*rush*Math.abs(pace)-3*press+3*hit;
   tilt=dir*(pace*12*rush+5*beat(t,4100,4460,5100,5580));
   body.style.transform='translate('+x+'%,'+y+'%) rotate('+tilt+'deg) scale('+(scale+.09*hit)+','+(scale-.15*hit-.09*press)+')';
   separatePaws();
   front.style.opacity=back.style.opacity=1-beat(u,1090,1260,3500,3720);
   near=dir*45*pace*rush;far=-near;
   for(let j=0;j<2;j++){
    const side=j?1:-1,k=beat(u,1120,1370,3450,3700);
    place(palms.children[j+1],350+side*231,412-48*wave*(side===dir),side*(23+wave*22*Math.sin(u*.03)),k*(1+.18*hit))
   }
   palms.lastElementChild.style.opacity=press;
   blink=beat(u,1270,1330,1480,1600)+beat(u,2040,2180,2320,2460)+beat(u,4630,4730,4880,5030);
   look=dir*28*beat(t,4030,4430,5210,5630);down=-24*beat(t,4030,4430,5210,5630);
   round=.52*hit;
  }else if(waiting){
   const u=t-(rose?0:270),watch=1-soft(u,1470,1800),release=soft(u,1720,2050);
   const spot=beat(u,1400,1550,1740,1950),squat=beat(u,1740,1910,1990,2130);
   const hop=(start,length)=>{const a=clamp((u-start)/length,0,1);return 4*a*(1-a)};
   const firstJump=hop(2000,840),second=hop(2970,650),extra=rose?0:hop(3850,430);
   const jump=firstJump+.66*second+.36*extra;
   const land=beat(u,2790,2860,2900,3020)+beat(u,3580,3640,3690,3830);
   separatePaws();
   front.style.opacity=back.style.opacity=soft(release,.32,.72);
   place(hands.querySelector('.cheeks'),0,76*release,0,1);
   hands.querySelector('.cheeks').style.opacity=1-soft(release,.14,.58);
   const elated=beat(u,2030,2220,3440,3800)+extra;
   place(hands.lastElementChild,350+dir*355,218-83*jump,dir*11,elated*(.77+.22*jump));
   y=2*watch-19*jump+6*squat+5*land-4*spot;
   stretch=-.12*watch-.16*squat+.08*jump-.16*land;
   tilt=dir*(4*watch*Math.sin(t*.004)+10*firstJump-9*second+13*extra);
   look=dir*(28*Math.cos(t*.004)*watch+30*beat(t,3920,4140,4480,4750));
   down=-20*watch;
   blink=beat(u,900,973,1050,1170)+beat(u,3100,3230,3380,3520);
   near=dir*45*jump;far=-dir*38*jump;
   placeFX(awe,innerX,116,dir*10,spot)
  }else if(id==='comfort'){
   if(rose)field.classList.toggle('consoled',t>2820);
   const approach=soft(t,300,1460),wipe=beat(t,780,1580,2280,2780);
   const lean=beat(t,2340,3050,3930,4680),home=soft(t,4340,5450);
   const sad=1-soft(t,2260,2790),dab=beat(t,1570,1710,1760,1910)+beat(t,1970,2100,2140,2290);
   const offset=rose?47+43*(1-approach):47;
   x=dir*(distance/2-offset+11*lean)*(1-home);
   y=-6*(1-home)+(rose?0:6*sad+1.6*Math.sin(t*.017)*sad)+1.4*lean*Math.sin(t*.005);
   tilt=dir*(12*lean+(rose?4*wipe:5*sad)+6*beat(t,4750,4970,5240,5650));
   look=dir*(rose?32:30*(1-sad))*(1-soft(t,5210,5630));down=rose?14*sad:30*sad;
   blink=rose?beat(t,2870,3120,3780,4140):beat(t,1410,1590,2220,2450)+beat(t,2760,2970,3890,4170);
   if(rose){
    place(care.firstElementChild,586+216*wipe+26*dab,462-46*wipe-25*dab,-24+39*wipe+9*dab,beat(t,330,690,2410,2810)*(.94-.11*dab))
   }else{
    const [ex,ey,,eh]=eyeData[0];
    place(care.firstElementChild,ex-22,ey+eh+32+96*soft(t,130,1650),0,beat(t,40,470,1530,1800));
    place(care.lastElementChild,155,22-56*soft(t,3060,4210),-8,beat(t,2910,3260,3890,4280)*(1+.09*Math.sin(t*.013)))
   }
  }else if(id==='gift'){
   const offer=soft(t,180,1150),take=soft(t,1220,1890);
   const alarm=beat(t,2220,2400,2510,2780),hide=soft(t,2550,3000);
   const home=soft(t,3010,3800),peek=beat(t,3870,4150,4500,4820);
   const tender=beat(t,1170,1590,2010,2290);
   x=dir*(distance/2-49-16*(1-offer))*(1-home);
   y=-6*(1-home)-9*alarm+3*tender;
   tilt=dir*((rose?9:5)*tender-9*alarm+6*peek);
   blink=rose?beat(t,1550,1740,1980,2150):beat(t,940,1070,1230,1460);
   round=alarm+(rose?.42*beat(t,480,750,1110,1340):0);
   look=dir*(28*(1-soft(t,2100,2320))+31*peek);
   down=14*tender-18*peek;near=dir*15*alarm;
   if(rose){
    blush.style.opacity=beat(t,1140,1610,4450,4940);
    const behind=t>=2730;
    if(behind&&body.firstChild!==flower)body.prepend(flower);
    place(flower.firstElementChild,975-268*offer-42*take+112*Math.sin(Math.PI*hide)-278*hide+129*peek,
     400-42*offer+65*take+39*hide-222*peek,-7+4*offer-1*take+38*hide+8*peek,
     (1-.32*hide)*(1-soft(t,4650,4890)))
   }
  }else if(id==='hug'){
   const u=t-(rose?0:210),wake=soft(u,1170,1460),startle=beat(u,1260,1470,1560,1860);
   const lean=1-soft(u,1470,2030),hesitate=beat(u,1660,2010,2110,2470);
   const home=soft(u,2340,3470),breath=Math.sin(t*.0047);
   const shy=beat(u,1580,1980,3290,3740),peek=beat(t,3650,3920,4290,4580);
   x=dir*((distance/2-36+1.4*breath-7*hesitate)*(1-home)+4*peek);
   y=(-7+2*breath)*(1-home)-6*startle+3*shy;
   tilt=dir*((13+2*breath)*lean-7*startle-9*shy+9*peek);
   stretch=.035*breath*lean+.07*startle-.05*shy;
   blink=1-wake+beat(u,2470,2600,2770,2960)+beat(u,4350,4440,4490,4620);
   look=dir*(33*peek-21*shy);down=28*shy;round=.68*startle;
   blush.style.opacity=beat(u,1450,1890,4130,4770);
  }else if(id==='secret'){
   const whisper=1-soft(t,1130,1400),shock=beat(t,1190,1380,1720,1950);
   const close=1-soft(t,1570,2650),murmur=Math.sin(t*.026);
   const u=t-(rose?1960:1740);
   const chuckle=beat(u,0,85,1210,1430),last=rose?0:beat(t,3830,3920,4140,4330);
   const bounce=chuckle*Math.abs(Math.sin(u*Math.PI/310))+last*Math.abs(Math.sin((t-3830)*Math.PI/500));
   x=dir*(distance/2-41)*close;
   y=-10-6*whisper-9*shock-13*bounce+10*soft(t,2610,3260);
   tilt=(rose?15+3*murmur:11)*whisper-dir*(10*shock+13*bounce)+dir*9*beat(t,3910,4070,4380,4610);
   stretch=.09*shock+.15*bounce-.07*chuckle;
   look=dir*(32*whisper+33*beat(t,3400,3580,3860,4150));
   blink=chuckle+last+(rose?0:beat(t,410,590,880,1070));
   round=(rose?(.32+.14*murmur)*whisper:0)+shock;
   near=dir*(34*bounce-25*whisper);far=-dir*34*bounce;
   if(rose)placeFX(hush,415,-23,-10,whisper*(1+.05*murmur));
   placeFX(giggle,innerX+dir*94,235,-dir*18,Math.max(bounce,.67*last));
  }else if(id==='standin'){
   const u=t-(rose?0:190),jump=clamp((u-2320)/680,0,1);
   const land=beat(u,2930,3050,3090,3320);
   y=-32*Math.sin(Math.PI*jump)+6*land;
   stretch=.14*Math.sin(Math.PI*jump)-.19*land;
   tilt=dir*(17*Math.sin(Math.PI*jump)-8*land);
   near=-55*Math.sin(Math.PI*jump);far=-near;
   blink=land+beat(t,3970,4040,4070,4160);
   round=beat(u,2310,2440,2620,2890);
   look=dir*32*beat(t,3340,3510,3850,4000);
  }else if(id==='escape'){
   const climb=soft(t,0,810),alarm=beat(t,1120,1270,1520,1830);
   const fall=clamp((t-1450)/570,0,1)**2,hit=beat(t,1990,2080,2150,2400);
   const pile=beat(t,2010,2110,2920,3300),home=soft(t,3000,4080);
   const leap=Math.sin(Math.PI*home),wobble=Math.sin(t*.023);
   const base=86-ceiling-14*climb+2*wobble*(1-climb);
   const landing=Math.min(-1,117-ceiling);
   x=dir*(distance/2+(rose?4:-3)*wobble*(1-fall))*(1-home);
   if(rose){
    y=(base-72-9*alarm)*(1-fall)+(landing-64+12*pile+5*hit)*fall;
    tilt=10*wobble*(1-fall)+15*pile-16*leap;
    stretch=.12*alarm-.20*pile-.1*hit;down=31*alarm+19*pile;
    near=55*(1-home)*wobble;far=-near;
    placeFX(awe,outerX,440,-65,alarm)
   }else{
    const slip=soft(t,1270,1850);
    y=base*(1-slip)+landing*slip+8*pile+4*hit;
    tilt=-5*wobble*(1-slip)-8*pile+12*leap;
    stretch=.09*climb*(1-slip)-.34*pile-.12*hit;
    down=-35*(1-home);near=-58*(1-home);far=56*(1-home);
    placeFX(awe,outerX,133,18,alarm)
   }
   y=y*(1-home)-(rose?26:9)*leap;
   round=alarm+.58*pile;blink=hit+beat(t,4060,4140,4200,4310);
   look=dir*(25*beat(t,2390,2580,3030,3260)+27*beat(t,4150,4290,4430,4640));
   placeFX(star,350-dir*(260+38*wobble),260+48*Math.cos(t*.023),18*wobble,pile*.86)
  }else if(id==='portrait'){
   const laugh=1-soft(t,1240,1480),shock=beat(t,1370,1550,1650,1930);
   const flip=beat(t,1620,1840,2120,2410),sweet=beat(t,2110,2490,3980,4480);
   const check=beat(t,3150,3380,3610,3860),giggle=Math.sin(t*.026);
   tilt=dir*((7+4*giggle)*laugh-13*shock+18*flip+7*sweet);
   x=dir*(9*laugh+Math.max(21,distance/2-46)*flip+4*sweet);y=-5*Math.abs(giggle)*laugh-11*shock+5*flip;
   stretch=.09*shock;near=dir*(45*flip+38*sweet);far=-dir*(30+24*giggle)*laugh;
   look=dir*(25*laugh+31*check);down=26*(laugh+flip);
   blink=beat(t,350,460,800,910)+beat(t,2420,2570,2890,3100);
   round=shock;placeFX(awe,outerX,173,dir*22,shock);
   placeFX(star,outerX,185,dir*11,sweet*(.7+.17*Math.sin(t*.012)))
  }else if(id==='row'){
   const anger=1-soft(t,1340,1490),shock=beat(t,1340,1510,1660,1920);
   const hug=beat(t,1710,2100,4360,4690),glare=first?beat(t,3030,3190,3630,3800):0;
   const rant=anger*(first?1-soft(t,620,740):soft(t,620,740)),wave=Math.sin(t*.032);
   x=dir*((distance/2-36)*anger+(distance/2-35)*hug+(distance/2-50)*beat(t,1340,1490,1720,2100));
   tilt=dir*((10+6*wave*rant)*anger-12*shock+7*hug-9*glare);
   y=-6*rant*Math.abs(wave)-14*shock-4*hug;stretch=.11*shock;
   look=dir*(31*anger+34*glare);down=5*anger;
   separatePaws();
   // Tuck both original paws before the shared embrace appears.
   front.style.opacity=back.style.opacity=1-beat(t,1710,1850,4350,4490);
   near=dir*(rant*60*wave+43*shock-33*hug);far=-dir*(rant*(25-54*wave)+38*shock+32*hug);
   pout=anger+glare;blink=beat(t,1690,1790,1850,1980);
   round=shock+rant*(.56+.42*wave);
   node('frown').style.display=anger&&!rant?'':'none';
   node('grin').style.opacity=hug;
   place(node('twinkle'),-dir*65,-23,18,beat(t,2180,2320,2390,2670));
   placeFX(mist,outerX,205-48*wave,dir*17,anger*(1-rant)*.83);
   placeFX(awe,outerX,120,-dir*18,shock)
  }else if(id==='spy'){
   const peek=1-soft(t,1520,1960),shock=beat(t,1430,1570,1670,2030);
   const u=t-(first?0:345),whistle=beat(u,2010,2200,3650,4040);
   const sideEye=beat(t,3690,3820,3980,4160);
   x=dir*((distance/2-40)*peek-5*shock);y=8*peek-17*shock+1.6*whistle*Math.sin(u*.012);
   tilt=dir*(18*peek-16*shock-12*whistle);stretch=.12*shock;
   down=28*peek-35*whistle;look=dir*(22*peek-12*whistle+34*sideEye);
   near=dir*(52*peek+28*shock);far=-dir*50*shock;
   round=.34*peek+shock+.68*whistle;blink=beat(t,1640,1700,1750,1820);
   placeFX(awe,innerX,130,dir*18,shock);
   const puff=((u-2010)%940)/940;
   placeFX(note,350+dir*(273+52*puff),325-228*puff,-dir*18,whistle*.69*beat(puff,0,.2,.65,1))
  }else if(id==='doodle'){
   const shock=beat(t,640,810,870,1080),rub=beat(t,850,1020,2040,2290);
   const again=first?beat(t,2620,2780,3230,3430):0;
   const work=rub+again,peek=beat(t,3510,3700,4120,4380);
   const wiggle=Math.sin(t*.035)*work;
   tilt=dir*(9+6*wiggle-19*shock-12*peek);
   near=dir*(32*work+17*wiggle);far=-dir*34*shock;
   down=28*(1-peek);look=dir*(24+8*peek);x=dir*(9+6*work);y=-9*shock+4*wiggle;
   blink=beat(t,1150,1230,1470,1580)+again*.85;
   round=shock+.78*peek;stretch=.075*shock;
   placeFX(awe,innerX,168,dir*12,beat(t,3430,3540,3700,3980)*.82)
  }else if(id==='sabotage'){
   const pull=beat(t,rose?580:0,rose?900:120,1840,2120),notice=beat(t,1910,2160,2560,2780);
   const glare=beat(t,2560,2760,3270,3540),snap=beat(t,3290,3430,3510,3790);
   tilt=(rose?-14:-18)*pull+dir*(13*glare-21*snap);
   near=dir*(42*pull+48*snap);far=-dir*(30*pull+55*snap);
   blink=beat(t,1380,1510,1660,1810)+beat(t,3390,3460,3520,3610);
   look=dir*(24*pull+32*glare-32*notice);down=-20*notice;
   stretch=-.07*pull+.12*snap;round=rose?notice+.8*snap:glare+.8*snap;
   if(rose)placeFX(awe,350,112,0,beat(t,2200,2330,2520,2750));
   else placeFX(star,outerX,154,10,beat(t,3540,3660,3900,4180))
  }else if(id==='swap'){
   const glance=beat(t,440,650,1020,1190),check=beat(t,1070,1260,1610,1790);
   const rush=soft(t,1820,2380),hit=beat(t,2330,2390,2450,2580);
   const recoil=soft(t,2390,2680),cross=soft(t,3090,4050);
   const dash=beat(t,1770,1920,2280,2390),bounce=Math.sin(Math.PI*cross);
   // Travel in units of mascot width. Leave the two answer buttons fixed.
   const contact=distance/2+34;
   body.style.scale=String(1-.17*bounce);
   x=dir*((distance+(contact-distance)*rush+17*recoil)*(1-cross)-7*beat(t,4050,4150,4180,4440));
   y=-6*dash+4*hit-9*Math.sin(Math.PI*recoil)+(first?-66:4)*bounce-10*beat(t,1800,2200,3100,3460);
   tilt=dir*(-9*glance-17*dash+14*hit+9*recoil*(1-cross)-(first?360*cross:9*bounce));
   stretch=.16*hit-.33*bounce*(first?0:1);
   look=-dir*(30*glance+21*dash+23*beat(t,2680,2810,3040,3220));down=-31*check;
   blink=hit+beat(t,4250,4320,4360,4440);round=beat(t,1460,1630,2090,2300)+beat(t,2500,2610,2880,3100);
   near=dir*(41*dash+38*bounce);far=-near;
   placeFX(star,350+90*Math.sin(t*.015),78,15*Math.sin(t*.02),beat(t,2400,2510,2890,3100)*.79)
  }else if(id==='soap'){
   const blow=1-soft(t,1220,1400),gone=soft(t,1370,1710),jump=beat(t,1260,1400,1450,1660);
   const spot=beat(t,2030,2480,3380,3610),pop=beat(t,3470,3540,3600,3830);
   look=dir*(first?29:22)*(1-pop);down=first?-17*(1-spot):14*spot;
   blink=first?beat(t,600,700,780,870):pop;
   round=(first?.87*blow:0)+jump*.7+pop*.76;
   tilt=dir*(4*blow-9*jump+8*spot-12*pop);y=-7*jump-8*pop;
   near=dir*31*blow;far=-dir*22*jump;
   place(soapProp,350+dir*(first?181:163), (first?359:489)+135*gone,dir*gone*36,dir*(1-gone),1-gone)
  }else if(id==='concert'){
   const play=1-soft(t,1230,1450),hide=soft(t,1430,1800),pulse=Math.sin(t*.021);
   const alarm=beat(t,1230,1400,1490,1760),watch=beat(t,1680,2030,3230,3640);
   const bonk=first?beat(t,2890,2960,3000,3150):0;
   tilt=dir*(8*pulse*play-11*alarm+6*watch);y=-5*Math.abs(pulse)*play-7*alarm+4*bonk;
   stretch=.07*alarm-.11*bonk;blink=bonk+.9*beat(t,260,390,780,890);
   near=dir*32*pulse*play;far=-near;round=alarm+.57*bonk;
   look=dir*(first?18-47*soft(t,2140,3400):28)*watch;down=-30*watch+42*soft(t,3400,3770)*watch;
   place(band,350,first?480+120*hide:493+120*hide,first?0:dir*(-19+6*pulse),dir*(1-hide),1-hide);
   if(first){
    place(beatStick,-151,-109,12+29*pulse,1);
    // Keep the loose stick independent of the drum kit after launch.
    const a=clamp((t-1280)/1630,0,1),b=clamp((t-2910)/930,0,1);
    const px=350+dir*(168-168*a-428*b);
    const py=366-304*a-1010*a*(1-a)-615*b+1163*b*b;
    place(stick,px,py,dir*(162+18*Math.sin(Math.min(t,1280)*.021)+900*a+507*b),1-soft(t,3620,3840));
    placeFX(awe,350,50,0,beat(t,2900,2970,3010,3190))
   }else place(pick,-125,45*pulse,20,1);
   placeFX(note,outerX,235+35*pulse,-17*dir,.8*play)
  }else if(id==='yoga'){
   // Both balance on their heads. Two failed rolls precede the final spring.
   const release=first?3560:1040,roll=soft(t,release,release+460);
   const strain=first?beat(t,1370,1550,1740,2020)+beat(t,2260,2470,2720,3060):0;
   const stuck=first?beat(t,1160,1390,3570,3860):0;
   const glance=first?0:beat(t,1660,1910,3630,4120);
   const jump=Math.sin(Math.PI*roll),land=beat(t,release+450,release+525,release+565,release+725);
   tilt=dir*(180*(1-roll)-34*strain+3*Math.sin(t*.055)*stuck+10*glance-9*land);
   y=-15*jump-4*strain+3*land;
   stretch=.09*jump-.1*land-.055*strain;
   near=dir*(36*(1-roll)+29*jump+24*strain);far=-near;
   blink=1-soft(t,850,1020)+strain+land;
   look=dir*(29*glance-23*stuck);round=.85*stuck+.64*jump;
   place(mat,350,613,0,1-soft(t,4180,4520));
   placeFX(awe,outerX,530,160,first?beat(t,1270,1410,1590,1850):0);
   placeFX(mist,outerX,390,dir*22,.72*strain);
   placeFX(star,outerX,180,0,first?beat(t,4000,4100,4270,4490):0)
  }else if(id==='reading'){
   const u=t,panic=first?beat(u,2770,2940,3060,3370):0;
   const flip=first?1-soft(u,2960,3320):0,check=first?0:beat(t,1780,2030,3340,3560);
   const scan=(t%790)/790,read=(1-panic)*(1-check);
   look=(soft(scan,0,.84)-soft(scan,.84,1)-.5)*45*read+dir*27*check;
   down=26*read+10*check;round=panic;blink=beat(t,1070,1140,1170,1260);
   tilt=dir*(4*read-9*panic+8*check);y=-9*panic;stretch=.07*panic;
   near=dir*15;far=-dir*15;
   const away=soft(t,3670,3980);
   place(volume,350+dir*17,510-46*panic+110*away,dir*panic*12,(1-away)*.96);
   place(story,0,0,dir*(180*flip-(first?9*beat(u,3250,3320,3340,3470):0)),1)
  }else if(id==='snack'){
   const u=t-(first?0:190),bite=soft(u,690,1120),gulp=beat(u,970,1140,1200,1450);
   const idle=beat(t,1440,1690,3290,3680),glance=beat(t,2020,2250,2670,2960);
   const nibble=Math.sin(u*.012)*(1-bite);
   look=dir*(-23*(1-bite)-17*idle+44*glance);down=21*(1-bite)-17*idle+31*glance;
   tilt=dir*(-7*(1-bite)+10*gulp-6*idle);y=-7*gulp;stretch=.11*gulp-.06*beat(u,1180,1330,1360,1520);
   near=dir*31*gulp;far=-dir*42*gulp;
   round=beat(u,500,745,1060,1250);
   blink=beat(u,885,985,1110,1200)+beat(u,2680,2750,2810,2920);
   const vanish=soft(u,840,1120);
   place(cake,-dir*285*(1-bite),(70+8*nibble)*(1-bite),dir*(14-34*bite),1-vanish);
   cake.style.display=vanish===1?'none':'';
   const frosting=soft(u,925,1130)*(1-soft(t,3370,3730));
   place(cream,0,0,0,frosting*(rose?1:-1),frosting);
   place(drip,0,-68*soft(u,1690,3080)*.35,0,1,1+soft(u,1690,3080)*.35)
  }else if(id==='cards'){
   const u=t-(rose?0:145),deal=1-soft(u,770,1110),startle=beat(u,700,860,920,1190);
   const sneak=beat(t,1190,1440,2770,3100),notice=beat(t,1730,2020,3100,3450);
   const wobble=Math.sin(t*.012)*deal;
   x=dir*(3*deal-5*startle);y=-9*startle;
   tilt=dir*(7*deal-11*startle+4*sneak+(rose?7:-9)*notice);
   look=dir*(24*deal-17*sneak+(rose?45:16)*notice);
   down=8*deal-13*sneak-17*notice;round=startle+(rose?0:.45*notice);
   near=dir*(8*deal+35*startle);far=-dir*(23*deal+47*startle);
   blink=beat(u,990,1060,1110,1190)+beat(t,rose?2240:2470,rose?2310:2540,rose?2350:2590,rose?2420:2660);
   const hx=350-dir*(154+105*(1-deal)),hy=480+10*wobble+125*(1-deal);
   place(fan,hx,hy,dir*(4*wobble-48*(1-deal)),deal);
   if(ace){
    const fly=soft(t,915,1440),settle=Math.max(0,t-1440);
    const shake=18*Math.exp(-settle/140)*Math.sin(settle*.035);
    place(ace,583-240*fly+105*Math.sin(Math.PI*fly),490+10*wobble-383*fly-180*Math.sin(Math.PI*fly),23-393*fly+shake,1+.12*fly)
   }
   placeFX(awe,innerX,125,dir*18,startle)
  }else if(id==='cinema'){
   const watch=1-soft(t,760,960),jump=beat(t,780,965,1020,1360),calm=beat(t,1250,1540,3060,3530);
   look=dir*(26*watch-18*calm);down=-20*watch-17*calm;
   tilt=dir*(9*watch-12*jump-5*calm);x=dir*(6*watch-5*jump);y=-10*jump;
   stretch=.09*jump;round=jump+.34*watch;far=-dir*(34*watch+58*jump);near=dir*(first?18:39)*jump;
   blink=beat(t,1130,1200,1260,1360)+beat(t,2590,2660,2700,2780);
   placeFX(awe,350,105,0,jump)
  }else if(id==='selfie'){
   const pose=1-soft(t,850,1020),hide=soft(t,1010,1390),home=1-soft(t,1040,1600);
   const flash=beat(t,500,535,585,770),jolt=beat(t,810,950,1010,1310);
   const sideEye=beat(t,1890,2110,2450,2770);
   x=dir*(snuggle*home-5*jolt);y=-2*pose-11*jolt;
   tilt=dir*(13*pose-10*jolt+6*sideEye);stretch=.11*jolt;
   near=dir*((first?53:21)*pose+39*jolt);far=-dir*(41*pose+53*jolt);
   look=dir*((first?-26:26)*pose-17*beat(t,1360,1590,1910,2050)+26*sideEye);
   down=-15*pose-17*beat(t,1450,1650,1930,2060);round=jolt;
   blink=beat(t,first?620:270,first?690:340,first?745:420,first?820:500)+beat(t,1100,1150,1190,1260);
   place(tongue,0,0,dir*8,pose,pose);
   if(first){
    phone.style.display=hide===1?'none':'';
    place(phone,350-dir*(395-385*hide),250+165*hide,-dir*(17+56*hide),1.04);
    burst.style.opacity=flash;
    burst.setAttribute('transform','translate('+(350-dir*395)+' 250) rotate('+(-dir*17)+') scale(1.04) translate(8 -93) scale(.8)')
   }
   placeFX(awe,350,95,0,jolt)
  }else if(id==='nap'){
   // Already shoulder to shoulder when the player returns.
   const asleep=1-soft(t,1400,1490),nudge=beat(t,640,760,780,950),jab=beat(t,1220,1360,1400,1560);
   const jump=beat(t,1420,1580,1620,1940),home=1-soft(t,1740,2210);
   const breath=Math.sin(t*.007),peek=beat(t,2110,2300,2580,2880);
   x=dir*snuggle*home;
   if(first){
    placeFX(cuddle,350-dir*(173+110*jump),498+8*breath+80*jump,-dir*(14+30*jump),.95*(1-soft(t,1520,1910)));
    blink=asleep+beat(t,1770,1840,1890,1990)+beat(t,2020,2080,2110,2180);
    y=(5+2*breath)*asleep-15*jump;tilt=dir*(19*asleep-16*jump);
    x-=dir*(3*beat(t,760,830,860,1060)+11*jump);
    round=(.34+.1*breath)*asleep+jump;stretch=-.05*asleep+.13*jump;
    far=-dir*68*jump;near=dir*53*jump;look=dir*27*peek;
    placeFX(sleep,outerX,165-70*soft(t,0,1380),-dir*10,asleep*(.95+.13*breath));
    placeFX(awe,350,105,0,jump)
   }else{
    const shh=beat(t,140,400,1350,1590),poke=.48*nudge+jab;
    look=dir*(27*shh-23*beat(t,1490,1760,2490,2840));down=-19*peek;
    tilt=dir*(7*shh+9*poke-8*jump);x+=dir*11*poke;
    far=-dir*(18*shh+55*poke);near=dir*7*poke;blink=beat(t,1540,1610,1650,1740);
    placeFX(turn,innerX,334,dir*37,poke*.84,true)
   }
  }else if(id==='disco'){
   const u=t-(first?0:310),dance=1-soft(u,920,1120),jump=beat(u,900,1040,1080,1320);
   const phase=t*Math.PI/310+(first?0:Math.PI),sway=Math.sin(phase),lift=Math.cos(phase);
   const shimmy=first?0:beat(u,1330,1430,1840,2120)*Math.sin((u-1330)*.032);
   const glance=beat(t,1710,1850,2220,2480);
   x=dir*(8*sway*dance+3*shimmy);y=-(5+5*lift)*dance-11*jump;
   tilt=dir*(18*sway*dance-9*jump+8*shimmy+4*glance);
   stretch=.068*lift*dance+.09*jump;
   near=dir*((56+49*lift)*dance+32*jump);far=-dir*((58-47*lift)*dance+42*jump);
   look=dir*(19*dance+(first?27:-24)*glance);down=-12*glance;
   blink=beat(u,50,180,815,920)+beat(u,1270,1330,1370,1450);round=jump;
   placeFX(note,outerX+38*sway,200+40*lift,18*sway,dance);
   placeFX(star,innerX,138+32*sway,30*lift,dance*(.8+.35*lift));
   placeFX(awe,350,105,0,jump)
  }else if(id==='caught'){
   const u=t-(first?0:215),play=1-soft(u,390,590),shock=beat(u,370,470,610,780);
   const hop=sine(soft(u,520,790)),innocent=beat(u,690,900,1510,1810);
   const bob=Math.cos(t*.017);
   x=dir*(9*play-3*hop);y=-(4+2*bob)*play-10*hop;
   tilt=dir*((11+4*bob)*play-9*hop-5*innocent);stretch=.09*hop;
   far=-dir*((46+19*bob)*play+56*shock);near=dir*(17*play+30*shock);
   look=dir*(27*play-21*innocent+40*beat(t,1240,1310,1390,1480));
   down=13*play-19*innocent;round=shock;blink=beat(u,754,814,858,925);
   placeFX(sign,rose?525:175,480+28*bob,dir*(10+6*bob),1.85*play);
   placeFX(awe,350,95,0,shock)
  }else if(id==='rps'){
   const clap=t<1740?Math.pow(Math.max(0,sine((t%580)/580)),2):0;
   const show=beat(t,1660,1920,3630,4010),ready=beat(t,0,300,3610,4050);
   look=dir*27*ready;down=14*show;tilt=dir*(5*ready+8*clap+3*show);
   x=dir*(5*ready+1*clap);y=-7*clap-2*ready;far=-dir*(66*clap-15*show);
   near=dir*9*clap;stretch=.05*clap;
   placeFX(turn,innerX,164,-12*dir,clap*.7,true);
   placeFX(sign,rose?525:175,500-12*sine(soft(t,1920,3600)),dir*(8-13*show),show*(1.9+.2*beat(t,1790,1910,1940,2150)));
   blink=beat(t,2450,2560,2610,2740);
   placeFX(star,outerX,170,dir*-16,beat(t,2350,2600,3100,3460))
  }else if(id==='sulk'){
   const upset=beat(t,130,570,2280,2830);
   if(first){
    const peek=beat(t,1720,1870,2010,2180),huff=beat(t,580,740,820,1130);
    x=-dir*6*upset;y=-huff*5+upset*2;tilt=-dir*(16*upset+6*huff);
    look=dir*(-32*upset+53*peek);down=upset*-12;blink=beat(t,285,361,424,517);
    pout=upset;round=upset;
    const cross=beat(t,210,542,2280,2650);
    foldPaws(cross);
    placeFX(mist,outerX-20*dir,297-120*soft(t,680,1480),-dir*17,beat(t,635,895,1120,1460)*.79,false)
   }else{
    const wait=beat(t,480,905,2130,2790);
    look=dir*28*wait;tilt=dir*12*wait;x=dir*4*wait;far=-dir*24*wait;
    blink=beat(t,1150,1230,1290,1390)+beat(t,1460,1530,1560,1660);
    placeFX(awe,innerX,170,dir*31,beat(t,610,870,1040,1370)*.8)
   }
  }else if(id==='tilt'){
   const k=rock(t),{sign,u,turn:slip,recoil,sway,wave,flail}=k;
   const check=beat(t,1220,1450,1770,2020);
   x=k.x;y=k.y;
   tilt=sign*(47*slip-24*recoil+11*sway-5*k.steady+3*wave*flail)+dir*6*check;
   stretch=.063*k.spring-.142*k.thud+.05*k.bounce-.045*k.steady;
   // Counter-rotate both shoulders as the feet go sideways.
   near=dir*flail*(42+31*wave)-sign*18*slip;
   far=-dir*flail*(48-34*wave)-sign*19*slip;
   look=sign*(-28*slip+22*recoil-11*sway)+dir*29*check;
   down=18*slip+8*k.thud-8*recoil;
   round=beat(u,55,209,643,920)*(.9+.08*wave);
   blink=beat(u,384,445,505,599)+beat(u,901,970,1010,1081)
    +beat(t,first?1480:1660,first?1540:1720,first?1595:1780,first?1680:1880);
   placeFX(awe,350+sign*168,125,sign*27,beat(u,0,131,232,361)*.88);
   placeFX(turn,350-sign*230,318,-sign*12,beat(u,532,637,766,955)*.86,sign<0);
   placeFX(star,outerX,196,-dir*7,beat(u,1050,1210,1255,1510)*.79)
  }else if(id==='glass'){
   const k=windowPose(t,first,dir);
   body.style.transform=`translate(${k.x}%,${k.y}%) rotate(${k.r}deg) scale(${k.w},${k.h})`;
   if(first){
    look=dir*(26*k.aside+6*k.sweep);down=k.press*17+10*k.bob;
    blink=beat(t,275,341,406,484)+beat(t,1310,1390,1480,1580)+
     beat(t,2070,2170,2340,2460)+beat(t,2690,2760,2930,3050)+beat(t,3640,3750,3810,3900);
    round=.48*k.press+.86*k.pop;near=dir*(35*k.press-29*k.aside);far=-dir*(30*k.press+19*k.pop);
    placeFX(awe,outerX,155,-dir*24,k.pop*.9)
   }else{
    const shoo=beat(t,650,800,1230,1440);
    look=dir*28*beat(t,130,320,3800,4040);
    down=k.bob*15;round=beat(t,300,490,840,1130)*.86;
    blink=beat(t,1070,1160,1200,1280)+beat(t,3830,3920,3950,4040);
    far=-dir*(shoo*(42+32*Math.sin((t-660)*.027))+k.reach*7);
    near=dir*(25*k.reach+6*k.bob);
    placeFX(awe,innerX,135,dir*22,beat(t,300,465,690,955));
    placeFX(turn,innerX+dir*11,210,dir*9,shoo*(.79+.1*Math.sin(t*.027)),true);
    placeFX(star,outerX,145,-dir*14,beat(t,3670,3820,3890,4180))
   }
  }else if(id==='turn'){
   const k=beat(t,0,130,510,825);
   look=dir*22*k+8*k*Math.cos(Math.min(t,410)*Math.PI/205);down=27*k;
   tilt=dir*9*k;y=k*3;x=dir*3*k;far=dir*15*k;
   placeFX(star,outerX,210,-dir*7,beat(t,210,375,450,765)*.85)
  }
  const visible=beat(t,0,95,durations[id]-170,durations[id]);
  toy.style.setProperty('--watch',visible);
  if(id!=='glass'&&!greeting)body.style.transform='translate('+x+'%,'+y+'%) rotate('+tilt+'deg) scale('+(1-.42*stretch)+','+(1+stretch)+')';
  if(!lazy){front.style.transform='rotate('+near+'deg)';back.style.transform='rotate('+far+'deg)'}
  for(const [j,{node,c,s}] of poses.entries()){
   const dx=look+(id==='glass'&&first?(j?-1:1)*25*beat(t,165,360,1250,1540):0);
   node.style.transform='translate('+(dx*c+down*s)+'px,'+(down*c-dx*s)+'px)'
  }
  lids.style.opacity=blink;brow.style.opacity=pout;lips.style.opacity=clamp(round*3,0,1);
  if(waiting){
   lips.style.opacity=1-soft(t,rose?1440:1710,rose?1600:1870);
   oh.style.display='';place(oh,0,0,0,.66,.28)
  }
  if(comfort)lips.style.opacity=1-soft(t,rose?2480:2260,rose?2860:2790);
  if(id==='row')lips.style.opacity=1-soft(t,4190,4660);
  if(!lazy&&!waiting)place(oh,0,4,.1,.57+.48*round,round)
 }
 return {frame,end(){
  if(id==='swap')body.style.removeProperty('scale');
  if(mat)body.style.removeProperty('transform-origin');
  if(splitArms)restorePaws();
  toy.classList.remove('inDuet','articulated','tracking');
  toy.style.removeProperty('--watch');
  for(const part of [front,back,body,...poses.map(p=>p.node)])part.style.removeProperty('transform');
  front.style.removeProperty('opacity');back.style.removeProperty('opacity')
 }}
}
// A tap on the panel is still an answer. Only a pointer click on the visible
// mascot waits for a second tap. No listeners on the card or the panel edges.
let glassSide=0,waitingTap=null;
function forgetTap(){
 if(!waitingTap)return;
 clearTimeout(waitingTap.timer);
 lanes[waitingTap.side].classList.remove('toc');
 waitingTap=null
}
function nearFace(e,i){
 const box=lanes[i].querySelector('.sprite').getBoundingClientRect();
 if(!box.width||!box.height)return false;
 const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.47;
 const radius=active?.id==='glass' ? .64 : .475;
 return x*x+y*y<radius*radius
}
function knockDown(e){
 const i=lanes.findIndex(l=>l.contains(e.target));
 if(i<0||e.button!==0||!e.isPrimary||!nearFace(e,i))return false;
 if(active?.id==='glass')return true;
 if(waitingTap?.side!==i)return false;
 // Freeze the first click at second contact, not at release.
 clearTimeout(waitingTap.timer);
 waitingTap.timer=setTimeout(forgetTap,750);
 return true
}
function choose(e,i){
 const finger=e.detail>0&&nearFace(e,i);
 if(finger&&active?.id==='glass')return;
 if(!finger||!enabled()||!free()){forgetTap();play(i);return}
 const second=waitingTap?.side===i;
 touch();
 if(second){
  resetFriends(true,true);start('glass',i);
  $('#live').textContent='Un nez contre la vitre… et un coup de chiffon !';
  return
 }
 arm();
 lanes[i].classList.add('toc');
 const tap=waitingTap={side:i,trial:ui.trial,item:current()};
 tap.timer=setTimeout(()=>{
  if(waitingTap!==tap)return;
  forgetTap();
  if(present()&&usable()&&tap.trial===ui.trial&&tap.item===current())play(i)
 },380)
}
// The cloth makes five sweeps. Play the pair on the first two,
// with a rub at each peak speed (148 ms and 444 ms after contact).
const wipeStart=1970,wipeEnd=3450;
function clothCue(run){
 if(!levelFor('cloth')||!arm())return null;
 const ctx=audio,master=output;
 let scheduled=false;
 return t=>{
  // Start on the contact frame. Only anticipate output latency beyond
  // a frame of display time (e.g. on Bluetooth). Never catch up a late cue.
  if(scheduled||t<wipeStart-180||t>wipeStart+85||ctx.state!=='running')return;
  const lag=1000*((ctx.baseLatency||0)+(ctx.outputLatency||0));
  if(t<wipeStart-clamp(lag-16,0,180))return;
  if(output!==master||ctx!==audio||document.hidden||active!==run)return;
  scheduled=true;
  const bus=channel('cloth');
  if(!bus)return;
  const fade=ctx.createGain();fade.connect(bus);
  const source=effect('cloth',fade,ctx.currentTime);
  if(!source){fade.disconnect();return}
  let ended=false;
  source.addEventListener('ended',()=>{ended=true;fade.disconnect()},{once:true});
  run.dispose.push(()=>{
   if(ended||ctx.state==='closed')return;
   const now=ctx.currentTime;
   fade.gain.setTargetAtTime(0,now,.004);
   source.stop(now+.024)
  })
 }
}
// Both actors share a clock with the cloth. No word, gender, score or
// previous answer enters the choreography. All distances are in pose units.
function windowPose(t,first,dir){
 const press=beat(t,155,350,1250,1540),hit=beat(t,280,355,380,548);
 const pop=beat(t,1250,1490,1520,1810),aside=beat(t,1300,1740,3600,4190);
 const reach=beat(t,1170,1880,3480,4030);
 const phase=fraction(t,wipeStart,wipeEnd);
 const sweep=Math.cos(phase*Math.PI*5)*beat(t,1730,wipeStart,wipeEnd,3710),bob=2*phase-1;
 const crouch=beat(t,0,131,144,295),rock=beat(t,330,490,560,865);
 const proud=beat(t,3650,3860,3920,4180);
 const pose=first?{
  x:dir*(1.4*press-8.5*aside-2*pop-1.6*crouch),
  y:4*crouch+3*press+2*hit-6*pop+aside*(2+sweep),
  w:1+.08*crouch+.186*press+.04*hit-.07*pop-.115*aside,
  h:1-.095*crouch+.148*press-.122*hit+.12*pop-.11*aside,
  r:dir*(5*press-12*pop-8*aside+3*aside*sweep)
 }:{
  x:dir*(9*reach-5*rock-1.7*sweep),y:reach*(1+1.5*bob)-6*rock-4*proud,
  w:1-.05*rock+.04*reach,h:1+.075*rock-.03*reach+.04*proud,
  r:dir*(-12*rock+12*reach-3*sweep-7*proud)
 };
 return {...pose,press,hit,pop,aside,reach,sweep,bob:bob*reach}
}
function windowScene(run,kit,lead){
 const dir=lead?-1:1,other=1-lead;
 const eyes=friends[lead].eyeData;
 const nx=(eyes[0][0]+eyes[1][0])*.5+dir*6,ny=(eyes[0][1]+eyes[1][1])*.5+35;
 const nose=kit.vector(lead,`
  <defs><radialGradient id="glassBerry" cx=".35" cy=".24" r=".79">
   <stop stop-color="#ffb797"/><stop offset=".46" stop-color="#ff5262"/><stop offset=".8" stop-color="#de2457"/><stop offset="1" stop-color="#ab204c"/>
  </radialGradient></defs>
  <g><ellipse cy="9" rx="50" ry="33" fill="#6a0a4f" opacity=".23"/>
   <ellipse rx="48" ry="32" fill="url(#glassBerry)" stroke="#951944" stroke-width="5"/>
   <ellipse cy="-2" rx="39" ry="22" fill="#ffb5a0" opacity=".31"/>
   <path d="M-31-9Q-25-20-9-20" stroke="#fff9ed" stroke-width="8"/><circle cx="2" cy="-19" r="4" fill="white"/>
   <path d="M-18 10q5-4 9 0m18 0q5-4 9 0" stroke="#93234a" stroke-width="6"/>
  </g>`,false,700).querySelector('g');
 const pane=document.createElementNS('http://www.w3.org/2000/svg','svg');
 pane.classList.add('glassPane');pane.setAttribute('aria-hidden','true');
 field.append(pane);run.dispose.push(()=>pane.remove());
 // Cache the frozen hovering rotations and local-to-pane mappings once.
 const inverse=pane.getScreenCTM().inverse();
 const basis=friends.map(f=>inverse.multiply(f.body.querySelector('.look svg').getScreenCTM()));
 const unit=Math.hypot(basis[lead].a,basis[lead].b);
 function point(i,t,x,y){
  const p=windowPose(t,i===lead,i?-1:1),r=p.r*Math.PI/180;
  const u=(x-350)*p.w,v=(y-427)*p.h;
  const px=350+7*p.x+u*Math.cos(r)-v*Math.sin(r),py=427+7*p.y+u*Math.sin(r)+v*Math.cos(r);
  const {a,b,c,d,e,f}=basis[i];
  return {x:a*px+c*py+e,y:b*px+d*py+f}
 }
 const origin=point(lead,790,nx,ny);
 // The mask and the rag follow exactly the same path even after a dropped frame.
 const pass=u=>[184*Math.cos(u*5*Math.PI),-143+286*u+12*Math.sin(u*10*Math.PI)];
 const path=Array.from({length:111},(_,n)=>pass(n/110));
 const lengths=[0];
 for(let n=1;n<path.length;n++)lengths[n]=lengths[n-1]+Math.hypot(path[n][0]-path[n-1][0],path[n][1]-path[n-1][1]);
 const total=lengths[lengths.length-1];
 const thumb=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="white" stroke-width="7" stroke-opacity=".83">
  <ellipse rx="46" ry="60" fill="white" fill-opacity=".29" stroke="none"/>
  <path d="M-39 17 C-64-79 54-85 43 2L38 32 M-27 37C-53-57 33-73 28 0L21 48 M-7 54C-49-32 19-50 13-4L6 46 M-5 22L-7-8"/>
 </g>`;
 const twinkles=[[-122,-119,93,2280],[107,-28,67,2800],[-132,88,83,3450],[-21,-71,112,3610],[100,39,62,3810]];
 const towel='M-101-118Q-72-141-47-124Q-27-135-7-127Q19-136 39-122Q66-132 83-116Q111-123 114-93L111-38Q128-12 113 10Q126 37 111 58Q125 89 107 110Q91 132 66 120Q43 133 20 123Q0 136-26 122Q-49 135-76 120Q-109 132-123 106Q-108 74-117 32Q-128 8-114-15Q-131-41-117-61Q-129-104-101-118Z';
 pane.innerHTML=`<defs>
  <radialGradient id="breath">
   <stop stop-color="#f6feff" stop-opacity=".58"/><stop offset=".62" stop-color="#e1faff" stop-opacity=".44"/>
   <stop offset="1" stop-color="#cffaff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="ragGold" x1=".2" y1="0" x2=".8" y2="1">
   <stop stop-color="#fffba4"/><stop offset=".32" stop-color="#ffe15b"/><stop offset=".8" stop-color="#ffb531"/><stop offset="1" stop-color="#ed781a"/>
  </linearGradient>
  <mask id="wipeTrail" maskUnits="userSpaceOnUse" x="-360" y="-315" width="720" height="630">
   <rect x="-360" y="-315" width="720" height="630" fill="white"/>
   <path class="rub" d="M${path.join(' L')}" stroke="black" stroke-width="242" stroke-dasharray="${total+1}" stroke-dashoffset="${total+1}"/>
  </mask>
 </defs>
 <g transform="translate(${origin.x} ${origin.y}) scale(${unit*dir} ${unit})">
  <g class="paneLight" stroke="white">
   <path d="M-302-1-161-206M-257-18-122-215M73 198 205-9" opacity=".39" stroke-width="13"/>
   <path d="M-272 62-116-170M128 178 203 71" opacity=".29" stroke-width="36"/>
   <path d="M-193-189Q-46-298 114-202M-201 155 Q-76 247 80 197" opacity=".7" stroke-width="6"/>
  </g>
  <g class="splut" stroke="#fffac5" stroke-width="14">
   <path d="M-257-111-300-144M-201-171-225-228M117-150 145-199M130-104 188-121"/>
  </g>
  <g mask="url(#wipeTrail)" class="smears">
   <g class="breath"><ellipse rx="268" ry="206" fill="url(#breath)"/>
    <path d="M-205 61Q-189 117-139 138M-123 145l15 5M52-156Q126-148 164-102" stroke="white" stroke-width="8" opacity=".65"/>
   </g>
   <g class="smudge">
    <g transform="rotate(-8)" fill="#fff" stroke="#fff" stroke-width="7">
     <ellipse rx="66" ry="31" opacity=".85" fill-opacity=".42" stroke-dasharray="92 18 174 19"/>
     <path d="M-34-4Q-22-17-2-15M-48 18Q-63 25-43 50Q-17 73 13 54" fill="none" stroke-opacity=".64"/>
    </g>
    ${thumb(-168,-57,-35,.95)}${thumb(124,68,31,.85)}
    <g fill="#fff" opacity=".86"><circle cx="-192" cy="24" r="9"/><circle cx="-210" cy="7" r="6"/>
     <circle cx="165" cy="-39" r="7"/><circle cx="134" cy="-60" r="11"/><circle cx="-127" cy="82" r="7"/></g>
   </g>
  </g>
  <g class="gleams" fill="#ffffec" stroke="#fff" stroke-width="4">
   ${twinkles.map(()=>'<path d="M0-51Q5-4 39 0Q5 6 0 51Q-6 7-39 0Q-5-5 0-51Z"/>').join('')}
  </g>
  <g class="tool">
   <g class="stick">
    <path stroke="#50276b" stroke-width="33"/><path stroke="#c1d9ff" stroke-width="23"/>
    <path stroke="#fff" stroke-width="6" transform="translate(0 -5)"/>
   </g>
   <g class="handle">
    <rect x="-56" y="-24" width="119" height="48" rx="20" fill="#826beb" stroke="#4e2c80" stroke-width="7"/>
    <path d="M-38-11h74" stroke="#bda9ff" stroke-width="8"/>
    <path d="M-6-20v40M15-20v40M36-20v40" stroke="#5d44b5" stroke-width="5"/>
   </g>
   <g class="cloth">
    <path d="${towel}" transform="translate(4 13)" fill="#38134e" opacity=".23"/>
    <path d="${towel}" fill="url(#ragGold)" stroke="#b95719" stroke-width="7"/>
    <path d="${towel}" transform="scale(.856)" stroke="#bd571c" opacity=".76" stroke-dasharray="10 13" stroke-width="5"/>
    <path d="M-94-91Q-25-62 87-91M-91 70Q-11 38 93 66" stroke="#fff6ad" stroke-width="10"/>
    <path d="M-91 85Q-11 53 89 80" stroke="#fff8d5" stroke-width="6"/>
    <path d="M-119 106Q-59-25-103-85Q-91-69-67-58Q-51-14-79 58Z" fill="#ffab23" opacity=".75"/>
    <path d="M-32-37L-17-56H34L49-36V32L29 53H-20L-35 33Z" fill="#bd641c" opacity=".43"/>
    <circle r="43" fill="#8263df" stroke="#56348b" stroke-width="7"/>
    <path d="M-26-16Q-15-33 10-29" stroke="#dcc9ff" stroke-width="9"/>
    <path d="M0-19Q3-2 19 0Q2 3 0 20Q-2 3-19 0Q-2-3 0-19" fill="white"/>
    <path d="M-120 105Q-82 68-42 104L-65 128Q-94 141-120 105" fill="#fff48a" stroke="#c9681c" stroke-width="5"/>
   </g>
  </g>
 </g>`;
 const find=name=>pane.querySelector('.'+name);
 const light=find('paneLight'),mist=find('breath'),dirt=find('smudge'),hit=find('splut');
 const prints=find('smears'),rub=find('rub'),shines=Array.from(find('gleams').children);
 const sound=clothCue(run);
 const kitBag=find('tool'),rod=Array.from(find('stick').children),grip=find('handle'),rag=find('cloth');
 return t=>{
  const {press,hit:bump}=windowPose(t,true,dir);
  place(nose,nx,ny,-dir*10,press*(1+.35*press+.24*bump),press*(1.25-.27*press-.34*bump));
  const contact=soft(t,275,382);
  light.style.opacity=contact-soft(t,1260,1810);
  place(hit,0,0,0,.62+soft(t,255,620)*.54);
  hit.style.opacity=contact-soft(t,410,667);
  mist.style.opacity=.43*soft(t,395,1020)+.57*soft(t,1240,1480);
  place(mist,0,0,0,.55+.45*soft(t,365,1360));
  dirt.style.opacity=soft(t,1070,1470);
  prints.style.opacity=1-soft(t,3420,3520);
  const u=fraction(t,wipeStart,wipeEnd);
  const idx=Math.min(109,Math.floor(u*110));
  rub.style.visibility=t>=wipeStart?'visible':'hidden';
  sound?.(t);
  rub.setAttribute('stroke-dashoffset',1+total-lengths[idx]-(u*110-idx)*(lengths[idx+1]-lengths[idx]));
  twinkles.forEach(([x,y,d,at],j)=>{
   const a=fraction(t,at,at+528),s=d/100*sine(a);
   place(shines[j],x,y,a*52-27,s)
  });
  const lift=beat(t,1170,1490,3770,3950);
  kitBag.style.display=lift?'':'none';
  if(!lift)return;
  const hand=point(other,t,350-dir*253,328);
  const hx=dir*(hand.x-origin.x)/unit,hy=(hand.y-origin.y)/unit;
  const extension=beat(t,1500,wipeStart,wipeEnd,3835);
  const [x,y]=pass(u);
  const cx=hx+(x-hx)*extension-105*(1-extension);
  const cy=hy+(y-hy)*extension-(1-extension)*141-65*sine(extension);
  for(const p of rod){p.setAttribute('d','M'+hx+' '+hy+'L'+cx+' '+cy);p.style.opacity=lift}
  place(grip,hx,hy,Math.atan2(hy-cy,hx-cx)*180/Math.PI,lift);
  place(rag,cx,cy,17*Math.sin(u*Math.PI*5)+29*(1-extension)-8,lift*(.76+.24*extension))
 }
}
const durations={hello:2000,yawn:3440,wake:4170,rps:4170,sulk:2920,turn:875,hide:3010,glass:4360,tilt:2150,caught:2050,disco:2580,nap:3050,selfie:2860,cinema:3600,cards:3650,snack:3800,makeup:3850,missed:6050,reunion:5300,comfort:5900,gift:5100,hug:5080,secret:4950,standin:4750,escape:4820,portrait:4800,row:4780,spy:4550,doodle:4650,sabotage:4920,swap:4750,soap:4380,concert:4220,yoga:4600,reading:4000};
const surprises=['caught','disco','nap','selfie','cinema','cards','snack','makeup','reading','yoga','concert','soap','swap','sabotage','doodle','spy','row','portrait','escape','standin','secret','hug','gift','comfort','reunion','missed'],kinds=$('#sceneKinds'),regular=$('#regularScenes'),returns=$('#returnScenes');
function category(special){
 grid.dataset.kind=special?'returns':'regular';
 regular.setAttribute('aria-pressed',String(!special));returns.setAttribute('aria-pressed',String(special));
 for(const b of grid.children)b.hidden=surprises.includes(b.dataset.scene)!==special;
 grid.setAttribute('aria-label',special?'Surprises au retour du joueur':'Scènes de complicité')
}
regular.onclick=()=>{touch();category(false)};
returns.onclick=()=>{touch();category(true)};
const grid=$('#skitGrid'),show=$('#openSkits'),close=$('#closeSkits'),auto=$('#autoSkits'),bar=$('#skitBar');
let ready=false,paused=false,active=null,idle=0,deferred=0,opening=0,pending=null;
let actor=0,previewSide=0,match=0;
const series=()=>({last:-1,count:0});
let gameRun=series(),testRun=series();
function canMove(){
 return !motion.matches&&options.mascots==='float'&&options.interaction==='full'
}
function enabled(){return canMove()&&options.companions}
function present(){return !$('#home').open&&!$('#islandList').open&&!$('#welcome').open&&ready&&!guide.open&&!paused&&!document.hidden&&!modal.open&&!prefs.open&&!repairs.open&&!$('#album').open&&!$('#book').open}
function free(){return present()&&usable()&&!ui.drag&&!pursuit&&!catching&&!demo&&!gag&&!celebration&&!fold&&!turning}
function refresh(){
 const full=canMove(),open=full&&!friendsPane.inert&&!grid.hidden;
 if(!open)grid.hidden=true;
 friendsPane.classList.toggle('inSkits',open);
 show.setAttribute('aria-expanded',String(open));
 show.disabled=!full;
 show.querySelector('span').textContent=full?'Complicité et surprises':motion.matches?'Animations réduites':options.mascots!=='float'?'Mascottes animées requises':'Choisis « Expression totale »';
 auto.setAttribute('aria-checked',String(options.companions));
 kinds.hidden=bar.hidden=!open;
 if(open){
  demoButton.hidden=$('#trialHand').hidden=$('#hintText').hidden=true;
  for(const node of grid.children)node.disabled=ui.phase!=='ready'
 }
}
function expand(value,focus=true,special=false){
 if(value)category(special);
 grid.hidden=!value;
 updateHint();
 if(focus)(grid.hidden?show:grid.querySelector('button:not([hidden])')).focus({preventScroll:true})
}
show.onclick=()=>{touch();stopDemo();stopParty();resetFriends(true,true);expand(true)};
close.onclick=()=>{touch();expand(false)};
auto.onclick=()=>{
 options.companions=!options.companions;
 gameRun=series();testRun=series();
 touch();refresh();saveOptions()
};
for(const [id,title,detail,art] of pairSceneList){
 const b=document.createElement('button');b.type='button';b.dataset.scene=id;b.title=detail;
 b.setAttribute('aria-pressed','false');
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 40 40">'+art+'</svg><span>'+title+'</span>'+(id==='sulk'?'<small>5 du même côté</small>':id==='glass'?'<small>2 × sur le nez</small>':id==='tilt'?'<small>Aller-retour</small>':'');
 b.onclick=()=>preview(id,b);
 grid.append(b)
}
function end(){
 const run=active;if(!run)return;
 active=null;run.close();
 if(ui.albumReplay&&run.albumDone)queueMicrotask(run.albumDone)
}
function stop(){
 cancelTilt();forgetTap();
 clearTimeout(idle);clearTimeout(deferred);clearTimeout(opening);pending=null;
 end()
}
// Three one-shots, then silence. No interval or idle animation loop.
const pauses=[['yawn',18000],['wake',25000],['rps',32000]];
function wait(index=0){
 clearTimeout(idle);
 if(!present()||!enabled()||index>=pauses.length||ui.finished)return;
 const [id,delay]=pauses[index];
 const emit=()=>{
  if(!present()||!enabled()||ui.finished)return;
  if(!free()||active){if(!ui.drag)wait();return}
  start(id,actor++%2);wait(index+1)
 };
 idle=setTimeout(emit,delay)
}
function touch(){stop();wait()}
function settings(){
 if(!ready)return;
 if(!enabled()){gameRun=series();testRun=series()}
 touch()
}
function trySulk(){
 if(pending===null||!present()||!enabled())return;
 // A shared celebration always gets the stage first.
 if(celebration)return;
 if(gag||pursuit||catching){deferred=setTimeout(trySulk,140);return}
 const side=pending;pending=null;
 if(!ui.drag&&!demo&&!fold&&!turning)start('sulk',side)
}
function sent(side,trial){
 const run=trial?testRun:gameRun;
 if(!enabled())return 0;
 run.count=run.last===side?run.count+1:1;
 run.last=side;
 if(run.count===5){
  pending=1-side;trySulk()
 }
 wait();
 return run.count===5&&present()?durations.sulk:0
}
function turn(){
 if(!enabled()||!present()||demo||gag||fold||pursuit)return;
 stopParty();start('turn',0)
}
function climb(p,i){
 if((!enabled()&&active?.id!=='hide')||!p||p.level!=='full'||p.peeking||gag)return 0;
 const {size,dx,dy}=p.origins[i];
 const x=Math.abs(dx+p.x),y=dy+p.y;
 const horizontal=1-soft(x,p.width*.5-size*.095,p.width*.5+size*.09);
 return horizontal*(1-soft(Math.abs(y),p.height*.5-size*.04,p.height*.5+size*.13))
}
function perch(p,i,u,v){
 const k=climb(p,i),{toy,body,front,back}=friends[i];
 toy.classList.toggle('overTop',k>.04);
 if(k<=.04)return false;
 const {dy,size,room}=p.origins[i];
 const demand=p.height*.5-(dy+p.y)+size*.17;
 const up=Math.min(room,Math.max(size*.09,demand))*k;
 const sign=i?1:-1;
 body.style.transform='translate('+(-u*6*k)+'%,'+(-100*up/size)+'%) rotate('+(sign*k*9)+'deg) scale('+(1-.045*k)+','+(1+.055*k)+')';
 front.style.transform='rotate('+(-sign*43*k)+'deg)';
 back.style.transform='rotate('+(sign*37*k)+'deg)';
 toy.classList.remove('waiting','eager');
 return true
}
function hideDemo(){
 const r=deck.getBoundingClientRect();
 const orig=origins(r);
 const excursion=Math.max(r.width*.09,orig[0].dx-r.width*.5+orig[0].size*.14);
 const p={origins:orig,width:r.width,height:r.height,level:'full',x:0,y:0};
 return t=>{
  const amount=beat(t,110,820,2220,2890);
  p.y=amount*(-orig[0].dy+r.height*.5-orig[0].size*.115);
  p.x=(soft(t,1030,2050)*2-1)*excursion*amount;
  card.style.transform=pose(p.x,p.y,p.x/r.width*12,1+.03*amount);
  for(const {side} of friends)perch(p,side,0,1)
 }
}
function origins(r){
 return friends.map(({toy,side})=>{
  const box=toy.getBoundingClientRect(),area=lanes[side].getBoundingClientRect();
  const head=box.top+box.height*.41;
  return {dx:r.left+r.width*.5-box.left-box.width*.5,dy:r.top+r.height*.5-head,size:box.width,
   room:Math.max(0,head-area.top-area.height*(ui.trial ? .185 : .235)-box.width*.08)}
 })
}
const decor=createDecorLibrary(beat);
decor.after.set('glass',(run,lead,kit)=>windowScene(run,kit,lead));
function start(id,lead,button=null){
 try{perform(id,lead,button)}catch(error){end();throw error}
}
function perform(id,lead,button){
 end();
 clearTimeout(settleTimer);
 const run=active=createPerformance(id,button),kit=sceneKit(run.dispose);
 const swapPane=decor.before.get(id)?.(run);
 field.dataset.scene=id;
 const hand=id==='rps'?(match++)%3:0;
 const pair=friends.map((friend,i)=>cast(kit,i,id,lead,(hand+(i===lead?0:1))%3));
 const pane=swapPane||decor.after.get(id)?.(run,lead,kit);
 for(const part of pair)run.dispose.push(part.end);
 if(button)button.setAttribute('aria-pressed','true');
 let raise;
 if(id==='hide'){
  const before=trialBack;showTrialBack(false);
  raise=hideDemo();
  run.dispose.push(()=>{showTrialBack(before);card.style.transform='';for(const f of friends)f.toy.classList.remove('overTop')})
 }
 const doubleTurn=id==='turn'&&button;
 let returning=false;
 if(doubleTurn){
  const before=trialBack;
  run.dispose.push(()=>{finishTurn();showTrialBack(before)});
  flip(true)
 }
 if(id==='selfie'&&levelFor('shutter'))arm();
 const concert=id==='concert'&&['guitar','drums','poc'].some(levelFor)&&arm();
 const begin=laboClock.now();
 function frame(now){
  if(active!==run)return;
  const elapsed=Math.max(0,now-begin);
  const t=doubleTurn?elapsed*.60:elapsed;
  if(!present()||!canMove()||t>=durations[id]){
   const done=t>=durations[id]&&present()&&run.albumDone;
   end();if(done&&!ui.albumReplay)done();return
  }
  if(doubleTurn&&!returning&&elapsed>=655){returning=true;flip(true)}
  for(const part of pair)part.frame(t);
  if(concert&&audio.state==='running'){
   // Follow the visual clock even when the browser unlocks audio mid-scene.
   const latency=Math.min(.18,(audio.baseLatency||0)+(audio.outputLatency||0));
   const cursor=t/1000+latency;
   if(!run.played){
    run.played=true;
    const start=audio.currentTime+.03;
    if(cursor<1.45)for(const key of ['guitar','drums']){
     const part=effect(key,channel(key),start,t<50?0:cursor);
     if(part)run.dispose.push(()=>part.stop())
    }
   }
   if(!run.bonk&&cursor>=2.81){
    run.bonk=true;
    if(cursor<3.03){
     const hit=effect('poc',channel('poc'),audio.currentTime+Math.max(0,2.91-cursor));
     if(hit)run.dispose.push(()=>hit.stop())
    }
   }
  }
  if(id==='selfie'&&!run.snapped&&t>=500){
   run.snapped=true;
   if(t<770&&audio?.state==='running'){
    const click=effect('shutter');
    if(click)run.dispose.push(()=>click.stop())
   }
  }
  if(pane)pane(t);
  hiddenShots.pose(run,t);
  if(raise){
   for(const {poses,side} of friends)for(const {node,c,s} of poses){
    const dx=(side?-1:1)*19;node.style.transform='translate('+(dx*c+24*s)+'px,'+(24*c-dx*s)+'px)'
   }
   raise(t)
  }
  run.frame=requestAnimationFrame(step)
 }
 function step(now){try{frame(now)}catch(error){if(active===run)end();throw error}}
 step(begin)
}
function preview(id,b){
 if(!ui.trial||!usable()||!present()||!canMove()||grid.hidden)return;
 const was=active?.button===b;touch();if(was)return;
 stopParty();stopDemo();resetFriends(true,true);finishTurn();shutFold();
 card.getAnimations().forEach(a=>a.cancel());
 const lead=id==='tilt'?nextTilt++%2:id==='glass'?glassSide++%2:id==='sulk'?previewSide++%2:actor++%2;
 start(id,lead,b);
 $('#live').textContent='Essai sans score. '+b.title+'.'
}
// Observe screen orientation, never device motion. A keyboard opening or
// the address bar sliding out of view must not count as a quarter turn.
let nextTilt=0,tiltTimer=0,queuedTilt=null;
function cancelTilt(){
 clearTimeout(tiltTimer);queuedTilt=null
}
function watchRotation(){
 const wide=matchMedia('(orientation: landscape)');
 const orientation=window.screen?.orientation;
 const coarse=matchMedia('(pointer: coarse)');
 function screenPose(){
  const type=orientation?.type||'';
  const angle=orientation?.angle??window.orientation;
  if(/^(portrait|landscape)-/.test(type)){
   return {land:type.startsWith('landscape'),angle,secondary:type.endsWith('secondary')}
  }
  if(Number.isFinite(angle))return {land:Math.abs(angle)%180===90,angle};
  // Legacy touch browsers without a rotation API. Observe the screen,
  // not the page, so resizing a window cannot start a scene.
  const s=window.screen;
  return {land:!!s&&s.width>s.height&&(coarse.matches||navigator.maxTouchPoints>0)}
 }
 let last=screenPose(),returnLead=null;
 function detect(e){
  const before=last,now=last=screenPose();
  const changed=before.land!==now.land;
  const time=laboClock.now();
  let request=queuedTilt?.expires>time?queuedTilt:null;
  if(changed){
   // Remember which mascot slipped first, even on browsers without angles.
   // If the game opened in landscape, use the actual turn or its screen type.
   const delta=(now.angle-before.angle+360)%360;
   const fallback=now.land?Number(!!now.secondary):Number(!before.secondary);
   const direction=delta===270?1:delta===90?0:fallback;
   const lead=now.land?direction:(returnLead??direction);
   returnLead=now.land?1-lead:null;
   if(active?.id==='tilt'&&!active.button)touch();
   // An immediate reversal before the first scene started cancels both.
   request=!request&&present()&&enabled()&&ui.phase==='ready'&&!ui.drag&&!celebration&&!demo
    ?{lead,land:now.land,expires:time+1050}:null
  }
  if(e.type==='resize'){
   // Chrome may send additional resize events as its controls settle.
   if(active?.id==='tilt'&&!active.button&&now.land===wide.matches)return;
   interruptGesture();wait()
  }
  cancelTilt();
  if(!request||request.land!==now.land||!enabled()||!present())return;
  queuedTilt=request;
  tiltTimer=setTimeout(()=>{
   if(queuedTilt!==request)return;
   if(wide.matches!==request.land||screenPose().land!==request.land)return;
   queuedTilt=null;
   if(laboClock.now()>request.expires||!enabled()||!free()||active?.button)return;
   touch();start('tilt',request.lead)
  },115)
 }
 const sync=()=>{last=screenPose();returnLead=null;cancelTilt()};
 orientation?.addEventListener?.('change',detect);
 window.addEventListener('orientationchange',detect);
 wide.addEventListener('change',detect);
 window.addEventListener('resize',detect);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pageshow',sync)
}
let firstBoard=true;
function launchHello(){
 if(!present()||!enabled()||ui.trial)return;
 firstBoard=false;
 opening=setTimeout(()=>{if(free()&&!active&&!ui.trial&&enabled())start('hello',actor++%2)},280)
}
function roundStart(){
 gameRun=series();touch();launchHello()
}
function boot(){
 ready=true;
 const onUser=e=>{
  if(ui.albumReplay){
   if(e.type==='keydown'){
    e.stopImmediatePropagation();
    if(e.key==='Escape'){e.preventDefault();end()}
   }
   return
  }
  if(e.type==='pointerdown'&&knockDown(e))return;
  if(e.target.closest?.('#skitGrid button')&&(e.type==='pointerdown'||[' ','Enter'].includes(e.key)))return;
  touch()
 };
 document.addEventListener('pointerdown',onUser,true);
 document.addEventListener('keydown',onUser,true);
 document.addEventListener('pointerup',()=>wait(),true);
 document.addEventListener('pointercancel',()=>{forgetTap();wait()},true);
 let away=null,lastReturn=null;
 const suspend=()=>{
  if(!$('#home').open&&!$('#welcome').open&&!paused&&enabled()&&!ui.finished&&!guide.open&&!prefs.open&&!modal.open&&!repairs.open&&!$('#album').open&&!$('#book').open)away=laboClock.stamp();
  paused=true;stop()
 };
 const resume=()=>{
  if(document.hidden)return;
  const elapsed=away===null?0:laboClock.stamp()-away;
  const caught=elapsed>=5000;
  away=null;paused=false;
  if(caught&&enabled()&&free()&&!ui.finished){
   const id=returnChoice(surprises,elapsed,lastReturn);
   lastReturn=id;if(!ui.trial)absenceAlbum.record(id);resetFriends(true,true);start(id,actor++%2)
  }
  wait()
 };
 if(laboHost.bindReturn){
  laboHost.bindReturn(ms=>{suspend();away=laboClock.stamp()-ms;resume()},id=>start(id,actor++%2))
 }else{
  window.addEventListener('blur',suspend);
  window.addEventListener('focus',resume)
 }
 window.addEventListener('pagehide',suspend);
 window.addEventListener('pageshow',resume);
 watchRotation();
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume());
 motion.addEventListener('change',settings);
 for(const d of [guide,prefs,modal,repairs,$('#book'),$('#album')])d.addEventListener('close',()=>wait());
 wait();launchHello()
}
return {boot,choose,canMove,replayAlbum(id,done){
 if((!ui.trial&&!ui.albumReplay)||!present()||!canMove()){done();return}
 touch();stopParty();stopDemo();resetFriends(true,true);finishTurn();shutFold();
 start(id,actor++%2);if(active)active.albumDone=done;else done()
},board(){if(firstBoard)launchHello()},refresh,expand,touch,stop,end,settings,roundStart,turn,perch,origins,sent,trySulk,
 trial(){testRun=series();touch()},leave(){grid.hidden=true;touch()}}
})();
