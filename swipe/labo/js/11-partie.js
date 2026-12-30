'use strict';
function move(el,frames,duration,easing='ease-out',get=false){
 const a=el.animate(frames,{duration:motion.matches?1:duration,easing,fill:get?'forwards':'none'});
 return a
}
const spring='cubic-bezier(.16,.86,.27,1.22)';
function skies(){
 const stars=[[9,22,6,1],[84,30,4,.85],[17,65,3,.85],[80,74,7,.98],[7,49,2,.75],[25,32,1.7,.76],[90,57,1.8,.85],[68,25,1.4,.85],[30,79,2,.72],[63,73,3,.7],[89,13,1.7,.76],[12,75,1.4,.67],[27,8,1.4,.88]];
 lanes.forEach((lane,k)=>{let sky=lane.querySelector('.sky');stars.forEach(([x,y,w,o],i)=>{
  let dot=document.createElement('i');if(w<=2)dot.className='dot';
  dot.style.cssText='left:'+(k?100-x-w:x)+'%;top:'+(k&&i!==1?y-2:y)+'%;width:'+w+'%;opacity:'+o+';animation-delay:'+(-i*.37-k)+'s';sky.appendChild(dot)
 })})
}
skies();
function draw(){
 const t=current();if(!t)return;
 gameText.textContent=t.word;fitLetters(gameText,false);
 $('#word').hidden=ui.image;$('#art').src=pictures[t.id];$('#art').alt=t.word;$('#art').hidden=!ui.image;
 $('#turn').innerHTML=icon(ui.image?'typeIcon':'photo');nameButton($('#turn'),ui.image?'Voir le mot':'Voir l’image');
 $('#count').textContent=String(ui.idx+1).padStart(2,'0')+' / '+String(ui.items.length).padStart(2,'0');
 card.setAttribute('aria-label','Carte '+(ui.idx+1)+' sur '+ui.items.length+' • '+t.word);
 nameButton($('#learn'),'En savoir plus sur « '+t.word+' »');
}
function updateScores(){
 $('#yes').textContent=ui.yes;$('#no').textContent=ui.no;
 $('#scores').setAttribute('aria-label','Mes réponses, '+ui.yes+' OK, '+ui.no+' KO');
 const last=ui.log.at(-1);$('#hint').hidden=!!last;$('#last').hidden=!last;
 if(last)$('#last').innerHTML='<b class="'+(last.ok?'ok':'ko')+'">'+(last.ok?'OK':'KO')+'</b> · '+last.item.word+' '+icon('info')
}
function round(list,first=false){
 if(!first){resetFriends(true);finishTurn();shutFold()}
 clearTimeout(finishTimer);scoreNow.hidden=true;stopParty();
 souvenirs.clearResult();discoveries.reset();hiddenShots.reset();
 let order=mix(list);
 if(first)order=[words[0],...mix(words.slice(1))];
 else if(order.length>1&&order[0]===ui.log.at(-1)?.item)order.push(order.shift());
 ui.items=order;ui.idx=0;ui.yes=0;ui.no=0;ui.log=[];ui.finished=false;ui.phase='ready';ui.drag=null;
 modal.close();effects.replaceChildren();deck.hidden=false;card.style.transform='';card.style.opacity='';card.getAnimations().forEach(a=>a.cancel());
 draw();updateScores();$('#live').textContent=current().word;
 if(!first){scenery.begin();friendship.roundStart()}
 if(!first)move(deck,[{opacity:.3,transform:'translate(-50%,25px) scale(.93)'},{opacity:1,transform:'translate(-50%,0) scale(1)'}],340,spring)
}
warmSamples();
