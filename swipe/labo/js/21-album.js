'use strict';
const scrapbook=(()=>{
 const book=$('#book'),slots=$('#bookSlots'),strip=$('#bookRail'),pair=$('#bookPair'),help=$('#bookHelp');
 const names={classic:'Classique',...dayLooks,...suits},wardrobe=Object.keys(names);
 const endings=['perfect','surprise'],total=wardrobe.length*endings.length;
 const scores={perfect:'16/16',surprise:'0/16'},labels={perfect:'Fiesta',surprise:'En orbite !'};
 const prefix='tquelgenre.swipe.labo.album.v1.';
 const memory=new Map(),temporary=new Set(),recent={};
 let mode='play',suit='classic',selection=null,revision=0,unavailable=false;
 const key=(group,outfit,kind)=>prefix+group+'.'+outfit+'.'+kind;
 const notice=()=>$('#bookLocal').textContent=unavailable||temporary.size?
  'Stockage limité. Pense à télécharger les nouvelles photos.':'Collection conservée dans ce navigateur.';
 function read(k){
  if(temporary.has(k))return memory.get(k);
  try{
   const raw=laboStorage.getItem(k);
   if(!raw){memory.delete(k);return null}
   const [palette,t]=JSON.parse(raw);
   if(Object.hasOwn(themes,palette)&&Number.isSafeInteger(t)&&t>0&&t<8640000000000000){
    const value={palette,taken:new Date(t)};memory.set(k,value);return value
   }
   throw Error('Format de souvenir inconnu')
  }catch{unavailable=true;return memory.get(k)}
 }
 // Keep the first encounter. A replay can still be saved separately as a PNG.
 function keep(group,look){
  const k=key(group,look.suit,look.kind);if(!specialLook(look))recent[group]=look.suit;
  if(read(k))return false;
  memory.set(k,{palette:look.palette,taken:look.taken});
  const data=JSON.stringify([look.palette,look.taken.getTime()]);
  try{
   if(laboStorage.getItem(k)!==null)throw Error('Case déjà utilisée');
   laboStorage.setItem(k,data);
   if(laboStorage.getItem(k)!==data)throw Error('Écriture incomplète')
  }catch{temporary.add(k)}
  return true
 }
 function reload(){
  unavailable=false;
  read(key(mode,mythShot.id,'myth'));
  for(const r of goldSet)read(key(mode,r.id,'legend'));
  for(const r of secretSet)read(key(mode,r.id,'secret'));
  for(const r of rareSet)read(key(mode,r.id,'rare'));
  for(const outfit of wardrobe)for(const kind of endings)read(key(mode,outfit,kind));
 }
 function get(outfit,kind){
  const value=memory.get(key(mode,outfit,kind));
  return value?{...value,suit:outfit,kind}:null
 }
 // A single pending flag survives a reload. Only the next real series of answers
 // can use it. Opening the album and playing with MBolo leave the flag alone.
 const flag='tquelgenre.swipe.labo.afterZero.v1',newGold=new Set(),wonNow=new Set();
 let zeroMemory=false,afterZero=false,localFlag=true;
 function markZero(on){
  zeroMemory=on;
  if(!localFlag)return;
  try{
   if(on)laboStorage.setItem(flag,'1');else laboStorage.removeItem(flag)
  }catch{localFlag=false}
 }
 function checkGold(shot=null){
  const has=(id,kind)=>read(key('play',id,kind));
  for(const id of goldOutcomes(has,wardrobe,shot,afterZero)){
   if(!keep('play',goldLook(id)))continue;
   newGold.add(id);
   if(shot)wonNow.add(id)
  }
  if(!newGold.size)return;
  $('#goldTab').classList.add('rareNew');$('#openBook').classList.add('goldNew');
  $('#openBook').setAttribute('aria-label','Mon album, nouvelle photo légendaire');
  $('#rareLive').textContent=newGold.size>1?'De nouvelles photos légendaires dans ton album !':'Nouvelle photo légendaire dans ton album !';
 }
 function goldScore(shot){
  if(ui.trial)return;
  if(ui.idx===1){
   wonNow.clear();
   if(localFlag)try{zeroMemory=laboStorage.getItem(flag)==='1'}catch{localFlag=false}
   afterZero=zeroMemory;
   if(zeroMemory)markZero(false)
  }
  if(ui.idx!==ui.items.length)return;
  if(shot&&ui.items.length===words.length){
   checkGold(shot);
   if(shot.kind==='surprise')markZero(true)
  }
  afterZero=false
 }
 function goldOffer(){
  if(!wonNow.size)return;
  const label=wonNow.size===1?'Voir la légendaire':'Voir les '+wonNow.size+' légendaires';
  const b=command(label,()=>show('play',null,null,null,[...wonNow][0]),true);
  b.id='goldReward';b.setAttribute('aria-haspopup','dialog');b.prepend($('#goldCrown').cloneNode(true));b.firstChild.removeAttribute('id')
 }
 function seenGold(id){
  if(!newGold.delete(id)||newGold.size)return;
  $('#openBook').classList.remove('goldNew');$('#goldTab').classList.remove('rareNew');
  $('#openBook').setAttribute('aria-label',hiddenShots.latest()?'Mon album, nouvelle photo secrète':discoveries.latest()?'Mon album, nouvelle photo rare':'Mon album');
  $('#rareLive').textContent=''
 }
 function dressPair(node,outfit){
  for(const [i,sprite] of node.querySelectorAll('span').entries()){
   const classic=outfit==='classic';
   sprite.style.backgroundImage='var(--'+(classic?'bubble':outfit+i)+')';
   sprite.style.backgroundSize=classic?'200% 100%':'100% 100%';
   sprite.style.backgroundPosition=i?'100% 50%':'0 50%'
  }
 }
 const buttons=wardrobe.map(outfit=>{
  const b=document.createElement('button');
  b.type='button';b.dataset.outfit=outfit;
  b.innerHTML='<span aria-hidden="true"></span><span aria-hidden="true"></span><i></i><i></i>';
  dressPair(b,outfit);
  b.onclick=()=>page(outfit);
  strip.append(b);return b
 });
 const crown=crownArt.replace('galaCrown','stickerCrown').replace('url(#tqGold)','url(#foil)');
 const ship=craftArt.replace('class="pilotSmile"','class="pilotSmile" opacity="0"');
 function count(){
  let sum=0;
  buttons.forEach((b,i)=>{
   const outfit=wardrobe[i],dots=b.querySelectorAll('i');
   let n=0;
   endings.forEach((kind,j)=>{
    const has=!!get(outfit,kind);dots[j].classList.toggle('filled',has);if(has)n++
   });
   sum+=n;b.title=names[outfit]+' · '+n+'/2';b.setAttribute('aria-label',names[outfit]+', '+n+' sur 2');
   b.setAttribute('aria-pressed',String(outfit===suit))
  });
  const badge=$('#bookCount');badge.textContent=sum+' / '+total;
  badge.setAttribute('aria-label',sum+(sum>1?' photos sur ':' photo sur ')+total);
  badge.classList.toggle('complete',sum===total);
  return sum
 }
 // Small decoded thumbnails are shared across the fold. Discard them on close or mode change.
 const thumbnails=new Map();
 function thumbnail(look){
  const key=[mode,look.kind,look.suit,look.palette,look.taken.getTime()].join('.');
  if(!thumbnails.has(key)){
   const pending=souvenirPNG(look,true).then(blob=>new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob)
   }));
   if(thumbnails.size>=6)thumbnails.delete(thumbnails.keys().next().value);
   thumbnails.set(key,pending);
   pending.catch(()=>{if(thumbnails.get(key)===pending)thumbnails.delete(key)})
  }
  return thumbnails.get(key)
 }
 async function miniature(button,look,stamp){
  try{
   const src=await thumbnail(look);
   if(!book.open||stamp!==revision||!button.isConnected)return;
   const img=new Image();img.alt='';img.draggable=false;img.src=src;
   await img.decode();
   if(stamp!==revision||!book.open||!button.isConnected)return;
   button.querySelector('.printFace').replaceChildren(img);
   button.classList.add('printed');
  }catch(error){if(stamp===revision)button.querySelector('small').textContent='Ouvrir la photo'}
 }
 // Same artwork and lock policy for the real print and the sheet below the fold.
 function plate(stage,kind,i){
  const node=id=>stage.querySelector('#'+id+',[data-fold-id="'+id+'"]');
  const secret=kind==='secret',gold=kind==='legend',number=rareNo(i);
  const item=(gold?goldSet:secret?secretSet:rareSet)[i],look=get(item.id,kind);
  const open=!!look||mode==='demo',art=!!look||(!secret&&!gold&&open);
  const title=look?item.title:gold?'Légendaire '+number:secret?'Enveloppe scellée':item.title;
  const tag=gold?(look?number:open?'MBolo':'Mystère'):secret?(mode==='demo'?'Secret '+number:'Secret'):'Rare '+number;
  stage.classList.toggle('sealed',secret&&!look);
  stage.classList.toggle('longName',secret&&title.length>24);
  stage.classList.toggle('gildedBack',gold&&!look);
  stage.classList.toggle('wideCaption',gold&&title.length>28);
  const surface=stage.id?rarePane:stage;
  surface.style.setProperty('--gem',gold?'#ffc748':secret&&!look?'#c59efa':item.glow);
  surface.style.setProperty('--tone',gold?item.color:secret&&!look?'#59419b':item.ink);
  const b=node('rarePrint'),face=node('rareWindow');
  b.disabled=!open;
  node('rareName').textContent=title;node('rareNumber').textContent=tag;
  if(gold)node('goldNo').textContent=number;
  if(art)face.style.backgroundImage='url("'+(gold?goldArt:secret?secretArt:rareArt)[i]+'")';
  else face.style.removeProperty('background-image');
  return {title,look,item,number,open}
 }
 // All tabs share the book's storage and viewer, but have independent counters.
 const rarePane=$('#rarePane'),rail=$('#rareRail'),print=$('#rarePrint'),tip=$('#rareTip'),hint=$('#rareHint');
 let rares=false,activeRare=0;
 const rareButtons=rareSet.map(({title,id,glow,ink},i)=>{
  const b=document.createElement('button');
  b.type='button';b.dataset.rare=id;b.title=title;
  b.style.setProperty('--swatch',glow);b.style.setProperty('--depth',ink);
  b.innerHTML=rareSvg(rareSymbols[i])+'<i>'+icon('tick')+'</i>';
  b.onclick=()=>rarePage(i);rail.append(b);return b
 });
 // La collection de jeu ne monte que les secrets déjà découverts.
 const secretRail=$('#secretRail'),secretTab=$('#secretTab');
 let secrets=false,activeSecret=null;
 const visibleSecrets=()=>mode==='demo'?secretSet:secretSet.filter(r=>get(r.id,'secret'));
 function secretPage(id,animate=true){
  leaves.reset();
  ++revision;
  const list=visibleSecrets(),item=list.find(r=>r.id===id)||list[0];
  if(!item){section(false);page(suit);return}
  activeSecret=item.id;
  const demo=mode==='demo',go=$('#rareVisit');
  const {title,look,number}=plate($('#rareStage'),'secret',secretSet.indexOf(item));
  if(!demo)hiddenShots.seen();
  const sum=list.filter(r=>get(r.id,'secret')).length,badge=$('#bookCount');
  badge.textContent=demo?sum+' / '+list.length:sum+' ✦';
  badge.setAttribute('aria-label',demo?sum+' sur 5 photos secrètes':sum===1?'Une photo secrète':sum+' photos secrètes');
  badge.classList.toggle('complete',sum===secretSet.length);
  const refocus=secretRail.contains(document.activeElement);
  secretRail.replaceChildren();
  for(const entry of list){
   const b=document.createElement('button'),i=secretSet.indexOf(entry),has=get(entry.id,'secret');
   b.type='button';b.setAttribute('aria-pressed',String(entry===item));
   b.setAttribute('aria-label',has?entry.title:'Enveloppe '+rareNo(i));
   if(has){
    const im=new Image();im.alt='';im.src=secretArt[i];b.append(im)
   }else b.textContent=rareNo(i);
   b.onclick=()=>secretPage(entry.id);secretRail.append(b)
  }
  if(refocus)secretRail.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  print.setAttribute('aria-label',look?title+' · Voir la photo':'Ouvrir l’enveloppe '+number);
  go.hidden=false;go.querySelector('span').textContent=look?'Ouvrir la photo':'Révéler la photo';
  hint.textContent=look?item.how:item.tip;reveal(false);
  $('#rareStatus').textContent=unavailable||temporary.size?'Stockage limité. Télécharge tes photos.':
   demo?'Les essais restent chez MBolo.':'Photo conservée dans ce navigateur.';
  if(animate&&!motion.matches)move(print,[{opacity:.55,transform:'rotate(3deg) translateY(6px) scale(.95)'},{opacity:1,transform:'rotate(-1.6deg)'}],240)
 }
 function viewSecret(){
  if(mode==='demo'&&!get(activeSecret,'secret')){
   keep('demo',secretLook(activeSecret));secretPage(activeSecret,false)
  }
  const found=get(activeSecret,'secret');if(found)souvenirs.view(found)
 }
 secretTab.onclick=()=>{
  if(secrets||!visibleSecrets().length)return;
  section(true,true);secretPage(mode==='play'?hiddenShots.latest()||activeSecret:activeSecret)
 };
 function pilot(){
  const group=selection.group,look=secretLook('pilot');
  keep(group,look);
  if(book.open)secretTab.hidden=false;
  return {...look,...read(key(group,look.suit,look.kind))}
 }
 const goldRail=$('#goldRail'),goldTab=$('#goldTab');
 let legends=false,activeGold=0;
 const goldButtons=goldSet.map((r,j)=>{
  const b=document.createElement('button');b.type='button';
  b.style.setProperty('--jewel',r.color);b.onclick=()=>goldPage(j);
  goldRail.append(b);return b
 });
 function goldPage(index,animate=true){
  leaves.reset();
  ++revision;activeGold=(index+goldSet.length)%goldSet.length;
  const demo=mode==='demo',go=$('#rareVisit');
  const {item,title,look,open}=plate($('#rareStage'),'legend',activeGold);
  if(!demo)seenGold(item.id);
  let count=0;
  goldButtons.forEach((b,j)=>{
   const r=goldSet[j],has=!!get(r.id,'legend');
   if(has)count++;
   b.classList.toggle('found',has);
   b.classList.toggle('waiting',!demo&&newGold.has(r.id));
   b.setAttribute('aria-pressed',String(j===activeGold));
   b.setAttribute('aria-label',has?r.title:'Légendaire '+rareNo(j)+(demo?' à révéler':' à débloquer'));
   if(has&&!b.querySelector('img')){
    const im=new Image();im.alt='';im.src=goldArt[j];b.replaceChildren(im)
   }else if(!has)b.textContent=rareNo(j)
  });
  const badge=$('#bookCount');badge.textContent=count+' / '+goldSet.length;
  badge.setAttribute('aria-label',count+' sur 5 photos légendaires');badge.classList.toggle('complete',count===goldSet.length);
  print.setAttribute('aria-label',title+(look?' · Voir la photo':demo?' · Révéler la photo':' · À débloquer'));
  go.hidden=!open;go.querySelector('span').textContent=look?'Ouvrir la photo':'Révéler la photo';
  hint.textContent=look?item.how:'';tip.hidden=!look;reveal(false);
  $('#rareStatus').textContent=unavailable||temporary.size?'Stockage limité. Télécharge tes photos.':
   demo?'Les essais restent chez MBolo.':count===goldSet.length?'Les cinq légendaires sont réunies !':
   look?'Photo conservée dans ce navigateur.':'Le défi se dévoilera une fois la photo gagnée.';
  if(animate&&!motion.matches)move(print,[{opacity:.52,transform:'rotate(3deg) translateY(6px) scale(.96)'},{opacity:1,transform:'rotate(-1.6deg)'}],240)
 }
 function viewGold(){
  const {id}=goldSet[activeGold];
  if(mode==='demo'&&!get(id,'legend')){
   keep('demo',goldLook(id));goldPage(activeGold,false)
  }
  const found=get(id,'legend');if(found)souvenirs.view(found)
 }
 goldTab.onclick=()=>{
  if(legends)return;
  const latest=mode==='play'?[...newGold][0]:null;
  section(true,false,true);goldPage(latest?goldSet.findIndex(r=>r.id===latest):activeGold)
 };
 // Le dos de l’album n’est jamais une cinquième catégorie.
 const cover=(()=>{
  const tab=$('#coverTab'),pane=$('#mythPane'),grip=$('#mythHold'),stars=$('#mythMeter'),
   actions=$('#mythActions'),photo=$('#hiddenPrint'),image=$('#hiddenImage'),prompt=$('#mythPrompt'),note=$('#mythNote');
  const required=total+rareSet.length+secretSet.length+goldSet.length,holdMs=5000;
  let run=null,epoch=0,url=null,ready=false,turning=false,finishTimer=0,staged=null;
  const found=()=>get(mythShot.id,'myth');
  function owned(){
   let n=0;
   for(const id of wardrobe)for(const kind of endings)if(get(id,kind))n++;
   for(const [kind,set] of [['rare',rareSet],['secret',secretSet],['legend',goldSet]]){
    for(const r of set)if(get(r.id,kind))n++
   }
   return n
  }
  function mark(){
   tab.classList.toggle('primed',mode==='play'&&(!!found()||owned()===required));
  }
  function badge(){
   const b=$('#bookCount'),n=owned(),done=!!found();
   b.textContent=mode==='demo'?'N° 42':(n+Number(done))+' / '+(required+Number(done));
   b.setAttribute('aria-label',mode==='demo'?'Essai de la photo numéro 42':(n+Number(done))+' photos sur '+(required+Number(done)));
   b.classList.toggle('complete',done);
   mark()
  }
  function light(n){
   for(const [i,el] of [...stars.children].entries())el.classList.toggle('lit',i<n)
  }
  function message(){
   note.textContent=unavailable||temporary.size?'Stockage limité. Pense à enregistrer la photo.':
    mode==='demo'?'Cet essai reste chez MBolo.':found()?'Photo conservée dans ce navigateur.':
    ready?'Une lueur s’échappe de la reliure…':(laboHost.player?'Continue à remplir ton album.':'Les essais de MBolo sont à part.')
  }
  function cancel(){
   if(!run)return;
   const r=run;run=null;cancelAnimationFrame(r.frame);clearTimeout(r.timer);
   if(r.pointer!=null&&grip.hasPointerCapture(r.pointer))grip.releasePointerCapture(r.pointer);
   pane.classList.remove('holding');light(0);
   prompt.textContent='Garde le doigt sur la couverture pendant 5 secondes.'
  }
  function clear(){
   epoch++;cancel();clearTimeout(finishTimer);turning=false;ready=false;staged=null;
   pane.classList.remove('turnPage','opened');
   photo.disabled=true;photo.removeAttribute('aria-label');image.removeAttribute('src');image.alt='';
   if(url){URL.revokeObjectURL(url);url=null}
   grip.disabled=false;grip.tabIndex=0;
   actions.hidden=true;stars.hidden=false;light(0)
  }
  function select(on){
   clear();tab.setAttribute('aria-pressed',String(on));pane.hidden=!on;
   tab.title=on?'Retour aux classiques':'Voir la couverture'
  }
  function prepare(){
   if(staged)return staged;
   const id=epoch;
   staged=mythPNG().then(async blob=>{
    if(id!==epoch)return false;
    url=URL.createObjectURL(blob);image.src=url;await image.decode();
    return id===epoch&&image.naturalWidth===1710&&image.naturalHeight===1200
   }).catch(()=>false);
   return staged
  }
  function showPhoto(){
   const look=found();
   if(book.open&&look&&!pane.hidden&&pane.classList.contains('opened'))souvenirs.view(look)
  }
  async function reveal(play){
   const id=epoch;
   turning=true;ready=false;
   const focus=document.activeElement===grip;
   grip.tabIndex=-1;grip.setAttribute('aria-disabled','true');
   prompt.textContent='La page cachée…';
   const ok=await prepare();
   if(id!==epoch||!book.open||pane.hidden)return;
   pane.classList.remove('holding');
   if(!ok){
    clear();ready=true;grip.setAttribute('aria-disabled','false');
    prompt.textContent='La photo n’a pas pu être préparée. Maintiens à nouveau la couverture pour réessayer.';
    return
   }
   if(!found())keep(mode,{...souvenirLook('myth'),suit:mythShot.id});
   badge();message();
   const finish=()=>{
    if(id!==epoch||!book.open||pane.hidden)return;
    pane.classList.add('opened');pane.classList.remove('turnPage');turning=false;
    prompt.textContent=mythShot.title;image.alt=mythShot.alt;
    photo.disabled=false;photo.setAttribute('aria-label','Depuis le début… · Voir la photo');
    stars.hidden=true;actions.hidden=false;
    if(focus&&(document.activeElement===grip||document.activeElement===document.body))photo.focus({preventScroll:true})
   };
   if(play)rustle(-1);
   if(play&&!motion.matches){
    pane.classList.add('turnPage');finishTimer=setTimeout(finish,2250)
   }else finish()
  }
  function render(replay=false){
   clear();badge();
   ready=mode==='demo'||owned()===required||!!found();
   grip.setAttribute('aria-disabled',String(!ready));
   message();
   if(found()&&!replay){reveal(false);return}
   if(!ready){
    stars.hidden=true;const left=required-owned();
    prompt.textContent=left===1?'Encore une photo à collectionner…':'Encore '+left+' photos à collectionner…';
    return
   }
   prompt.textContent='Garde le doigt sur la couverture pendant 5 secondes.'
  }
  function startHold(pointer,code){
   if(run||!ready||turning||pane.hidden||!book.open||document.hidden||$('#album').open)return false;
   const r=run={pointer,code,at:laboClock.now(),group:mode,lit:-1};
   if(options.paperSound&&options.paperLevel)arm();
   pane.classList.add('holding');prepare();
   function step(){
    if(r!==run)return;
    if(document.hidden||pane.hidden||!book.open||mode!==r.group){cancel();return}
    const elapsed=laboClock.now()-r.at;
    if(elapsed>=holdMs){complete(r);return}
    const n=Math.floor(elapsed/1000);
    if(n!==r.lit){
     r.lit=n;light(n);
     prompt.textContent=n===0?'Ne lâche pas…':n<3?'Encore un peu…':'Ça bouge là-dedans !'
    }
    r.frame=requestAnimationFrame(step)
   }
   r.timer=setTimeout(()=>complete(r),holdMs);step();return true
  }
  function complete(r){
   if(!r||r!==run)return;
   if(document.hidden||pane.hidden||!book.open||mode!==r.group){cancel();return}
   if(laboClock.now()-r.at<holdMs)return;
   // Recheck the actual saved entries at the threshold, never a displayed total.
   reload();
   if(mode==='play'&&!found()&&owned()!==required){render();return}
   run=null;cancelAnimationFrame(r.frame);clearTimeout(r.timer);light(5);
   reveal(true)
  }
  function endHold(){
   if(!run)return;
   if(laboClock.now()-run.at>=holdMs)complete(run);else cancel()
  }
  grip.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   if(startHold(e.pointerId,null)){
    try{grip.setPointerCapture(e.pointerId)}catch{cancel()}
   }
  };
  grip.onpointermove=e=>{
   if(!run||e.pointerId!==run.pointer)return;
   const box=grip.getBoundingClientRect();
   if(e.clientX<box.left-6||e.clientX>box.right+6||e.clientY<box.top-6||e.clientY>box.bottom+6)cancel()
  };
  grip.onpointerup=e=>{if(run?.pointer===e.pointerId)endHold()};
  grip.onlostpointercapture=grip.onpointercancel=e=>{if(run?.pointer===e.pointerId)cancel()};
  grip.oncontextmenu=e=>e.preventDefault();
  grip.onkeydown=e=>{
   if(e.key!==' '&&e.key!=='Enter')return;
   e.preventDefault();if(!e.repeat)startHold(null,e.key)
  };
  grip.onkeyup=e=>{if(e.key===run?.code){e.preventDefault();endHold()}};
  grip.onblur=()=>{if(run?.code)cancel()};
  window.addEventListener('blur',cancel);
  window.addEventListener('pagehide',cancel);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
  book.addEventListener('cancel',cancel);
  book.addEventListener('close',()=>{if(!book.open)select(false)});
  photo.onclick=$('#mythSee').onclick=showPhoto;
  $('#mythAgain').onclick=()=>{render(true);grip.focus({preventScroll:true})};
  tab.onclick=()=>{section(false,false,false,pane.hidden);page(suit)};
  function classicHint(){
   if(mode==='demo'||owned()!==required)return 'Les 26 classiques sont réunies !';
   return found()?'Album complet ! Les 42 photos sont réunies.':'Une lueur brille sur la couverture…'
  }
  return {select,render,mark,classicHint,active:()=>!pane.hidden}
 })();
 function section(on,secret=false,gold=false,front=false){
  leaves.reset();
  cover.select(front);
  legends=gold;goldRail.hidden=!gold;tip.hidden=false;
  goldTab.setAttribute('aria-pressed',String(gold));
  rarePane.classList.toggle('gold',gold);
  secrets=secret;rail.hidden=secret||gold;secretRail.hidden=!secret;
  secretTab.setAttribute('aria-pressed',String(secret));
  rarePane.setAttribute('aria-label',gold?'Photos légendaires':secret?'Photos secrètes':'Les cinq photos rares');
  rarePane.classList.toggle('secret',secret);
  if(!secret)secretRail.replaceChildren()
  rares=on;rarePane.hidden=!on;$('#bookPaper').hidden=on||front;
  $('#classicTab').setAttribute('aria-pressed',String(!on&&!front));$('#rareTab').setAttribute('aria-pressed',String(on&&!secret&&!gold));
  book.scrollTop=0;
  if(!on)$('#rareWindow').style.removeProperty('background-image')
 }
 function reveal(yes){
  tip.setAttribute('aria-expanded',String(yes));tip.textContent=legends||secrets&&get(activeSecret,'secret')?(yes?'Masquer':'Comment ?'):yes?'Masquer l’indice':'Un indice ?';
  hint.hidden=!yes;
  if(yes&&hint.getBoundingClientRect().bottom>book.getBoundingClientRect().bottom)hint.scrollIntoView({block:'nearest'})
 }
 tip.onclick=()=>reveal(hint.hidden);
 function rarePage(index,animate=true){
  leaves.reset();
  ++revision;activeRare=(index+rareSet.length)%rareSet.length;
  const demo=mode==='demo',go=$('#rareVisit');
  const {item,look,open}=plate($('#rareStage'),'rare',activeRare);
  if(!demo)discoveries.seen();
  let sum=0;
  rareButtons.forEach((b,j)=>{
   const has=!!get(rareSet[j].id,'rare');
   if(has)sum++;
   b.classList.toggle('has',has);
   b.setAttribute('aria-pressed',String(activeRare===j));
   b.setAttribute('aria-label',rareSet[j].title+(has?', dans l’album':demo?', à essayer':', à débloquer'))
  });
  const badge=$('#bookCount');badge.textContent=sum+' / '+rareSet.length;
  badge.setAttribute('aria-label',sum+' sur 5 photos rares');badge.classList.toggle('complete',sum===rareSet.length);
  print.setAttribute('aria-label',item.title+(open?' · Voir la photo':' · À débloquer'));
  go.hidden=!open;go.querySelector('span').textContent=look?'Ouvrir la photo':'Essayer la photo';
  hint.textContent=item.clue;reveal(false);
  $('#rareStatus').textContent=unavailable||temporary.size?'Stockage limité. Télécharge tes photos.':
   demo?'Essai sans effet sur tes parties.':sum===rareSet.length?'Bravo ! Les cinq photos rares sont réunies !':
   look?'Photo conservée dans ce navigateur.':'Débloque cette photo en jouant.';
  if(animate&&!motion.matches)move(print,[{opacity:.65,transform:'translateY(6px) scale(.96) rotate(3deg)'},{opacity:1,transform:'rotate(-1.6deg)'}],240)
 }
 function viewRare(){
  if(!book.open||!rares)return;
  if(legends){viewGold();return}
  if(secrets){viewSecret();return}
  const {id}=rareSet[activeRare];
  if(mode==='demo'&&!get(id,'rare')){keep('demo',rareById(id));rarePage(activeRare,false)}
  const look=get(id,'rare');if(look)souvenirs.view(look)
 }
 print.onclick=viewRare;$('#rareVisit').onclick=viewRare;
 $('#classicTab').onclick=()=>{if(rares||cover.active()){section(false);page(suit)}};
 $('#rareTab').onclick=()=>{
  if(rares&&!secrets&&!legends)return;
  const latest=mode==='play'?discoveries.latest():null;
  section(true);rarePage(latest?rareSet.findIndex(a=>a.id===latest):activeRare)
 };
 function drawSlots(slots,suit,stamp,copy=false){
  const demo=mode==='demo';
  slots.replaceChildren();
  for(const kind of endings){
   const b=document.createElement('button'),look=get(suit,kind);
   b.type='button';b.dataset.kind=kind;
   const text=labels[kind]+' · '+scores[kind];
   const hint=look?'Ouvrir':demo?'Essayer':'À collectionner';
   b.setAttribute('aria-label',hint+' · '+names[suit]+' · '+text);
   b.setAttribute('aria-haspopup','dialog');
   b.className='bookSlot'+(look?' found':'');
   b.innerHTML='<span class="printFace" aria-hidden="true">'+(kind==='perfect'?crown:ship)+
    '</span><small>'+text+'</small><b aria-hidden="true">'+(look?icon('tick'):demo?'+':icon('lockPrint'))+'</b>';
   slots.append(b);
   if(look)miniature(b,look,stamp);
   if(!look&&!demo){b.disabled=true;b.removeAttribute('aria-haspopup');continue}
   if(copy)continue;
   b.onclick=()=>{
    if(stamp!==revision||!book.open)return;
    if(!look){
     keep('demo',{...souvenirLook(kind),suit});
     page(suit);slots.querySelector('[data-kind="'+kind+'"]').focus({preventScroll:true})
    }
    souvenirs.view(get(suit,kind))
   }
  }
 }
 function page(outfit){
  leaves.reset();
  suit=outfit;recent[mode]=suit;
  const stamp=++revision;
  const demo=mode==='demo',index=wardrobe.indexOf(suit);
  for(const b of $('#bookModes').children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  secretTab.hidden=!visibleSecrets().length;
  cover.mark();if(cover.active()){cover.render();return}
  if(legends){goldPage(activeGold);return}
  if(secrets){secretPage(activeSecret);return}
  if(rares){rarePage(activeRare);return}
  const n=count(),selected=buttons[index];
  $('#bookSuit').textContent=names[suit];
  book.dataset.page=suit;
  dressPair(pair,suit);drawSlots(slots,suit,stamp);
  const both=endings.every(kind=>get(suit,kind));
  help.textContent=n===total?cover.classicHint():both?'Duo complet ! Touche une photo pour l’ouvrir.':
   demo?'Touche une case pour essayer la photo sans jouer.':'Pour remplir ces cases, fais 16/16 ou 0/16 avec cette tenue.';
  notice();
  const x=selected.offsetLeft+selected.offsetWidth/2-strip.clientWidth/2;
  strip.scrollTo({left:x,behavior:'instant'})
 }
 // A stationary live page keeps its focus, counters and discovery flags until a turn commits.
 const leaves=(()=>{
  const regular=$('#bookPage'),special=$('#rareStage'),desks=[regular.parentElement,special.parentElement];
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
  const pending=new Set();
  let grab=null,turn=null,block=null;
  function locationInBook(d){
   if(!book.open||cover.active()||$('#album').open)return null;
   const kind=legends?'legend':secrets?'secret':rares?'rare':'classic';
   const list=legends?goldSet:secrets?visibleSecrets():rares?rareSet:wardrobe;
   if(list.length<2)return null;
   const at=legends?activeGold:secrets?list.findIndex(x=>x.id===activeSecret):rares?activeRare:wardrobe.indexOf(suit);
   const index=(at+d+list.length)%list.length;
   return {kind,index:secrets?secretSet.indexOf(list[index]):index,stage:rares?special:regular}
  }
  function visit({kind,index}){
   if(kind==='legend')goldPage(index,false);
   else if(kind==='secret')secretPage(secretSet[index].id,false);
   else if(kind==='rare')rarePage(index,false);
   else page(wardrobe[index])
  }
  // Keep the gradients local to the turned sheet. The ink of an unrevealed
  // legendary print depends on its own --tone, even while the old page is up.
  function localInk(el){
   const ids=new Set();
   for(const node of el.querySelectorAll('svg defs [id]')){
    ids.add(node.id);node.id='leaf-'+node.id
   }
   if(!ids.size)return;
   for(const node of el.querySelectorAll('[href],[fill],[stroke]')){
    for(const key of ['href','fill','stroke']){
     const ref=node.getAttribute(key),match=ref?.match(/^(?:url\()?#([\w-]+)\)?$/);
     if(match&&ids.has(match[1]))node.setAttribute(key,ref.replace('#','#leaf-'))
    }
   }
  }
  // Templates contain no state and never duplicate the IDs of live buttons or SVG paint servers.
  function pattern(stage){
   const el=stage.cloneNode(true);
   for(const node of [el,...el.querySelectorAll('[id]')]){
    if(node.closest('defs'))continue;
    node.dataset.foldId=node.id;node.removeAttribute('id')
   }
   localInk(el);
   el.querySelectorAll('[aria-live]').forEach(n=>n.removeAttribute('aria-live'));
   el.classList.add('leafCopy');return el
  }
  const classicBlank=pattern(regular),printBlank=pattern(special);
  function proof({kind,index}){
   if(kind!=='classic'){
    const el=printBlank.cloneNode(true);
    plate(el,kind,index);return el
   }
   const el=classicBlank.cloneNode(true),outfit=wardrobe[index];
   el.querySelector('[data-fold-id=bookSuit]').textContent=names[outfit];
   dressPair(el.querySelector('[data-fold-id=bookPair]'),outfit);
   drawSlots(el.querySelector('[data-fold-id=bookSlots]'),outfit,revision,true);
   localInk(el);
   return el
  }
  function build(position,d,former=false){
   const desk=position.stage.parentElement;
   const w=desk.clientWidth,h=desk.clientHeight;
   const layer=document.createElement('div');
   layer.className='leafFX';layer.inert=true;layer.setAttribute('aria-hidden','true');
   layer.style.setProperty('--seal-x',d>0?'79%':'21%');
   layer.innerHTML='<div class="leafShade"></div><div class="leafInk"><div class="leafBack">'+
    '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="39" stroke-dasharray="2 4"/>'+
    '<path d="M25 42Q25 37 31 37H38L42 31H58L62 37H69Q75 37 75 42V64Q75 69 70 69H30Q25 69 25 64Z"/>'+
    '<circle cx="50" cy="53" r="12"/><path d="M65 43h4M45 51Q46 47 50 47"/></svg></div></div><div class="leafRidge"></div>';
   const copy=proof(position);
   layer.prepend(copy);desk.classList.add('turning');desk.append(layer);
   const [sheet,shade,ink,ridge]=layer.children;
   return {d,position,former,w,h,desk,layer,sheet,shade,ink,ridge,back:ink.firstElementChild,progress:0,bend:0,stamp:revision}
  }
  // The crease x = a + s*y bisects the free edge and its reflection.
  // Clip the front at that line, then reflect only the loose paper onto the visible face.
  function paint(f,p,bend){
   f.progress=p;f.bend=bend;
   const {w,h,d}=f,extent=Math.min(1,p*9,(1-p)*4);
   const tilt=bend*extent,edge=w*(1-p*(1+tilt*tilt));
   const top=edge-Math.min(0,tilt*h),s=tilt*d,a=d===1?top:w-top,b=a+s*h;
   const cut=side=>'polygon('+side+' 0,'+a+'px 0,'+b+'px 100%,'+side+' 100%)';
   const over=cut(d===1?'100%':'0%');
   f.sheet.style.clipPath=f.former?cut(d===1?'0%':'100%'):over;
   f.back.style.clipPath=over;
   const norm=1+s*s,c=(1-s*s)/norm,t=2*s/norm,k=2*a/norm;
   f.back.style.transform='matrix('+[-c,t,t,c,k,-s*k].join(',')+')';
   const base='translate3d('+((a+b)*.5)+'px,0,0) rotate('+(-Math.atan(s))+'rad) ';
   const radius=extent*Math.min(.16,66/w);
   f.shade.style.transform=base+'scaleX('+d*radius*1.35+')';
   f.ridge.style.transform=base+'scaleX('+d*radius+') translateX(-100%)';
   f.ridge.style.opacity=String(Math.min(1,extent*2));
   f.ink.style.opacity=String(Math.min(1,extent*6))
  }
  function drop(commit=false){
   const f=turn;if(!f)return;
   turn=null;cancelAnimationFrame(f.frame);f.layer.remove();f.desk.classList.remove('turning');
   if(commit&&!f.former&&book.open&&revision===f.stamp&&!cover.active()&&!$('#album').open)visit(f.position)
  }
  function glide(commit){
   const f=turn;if(!f)return;
   f.commit=commit;
   if(motion.matches){drop(commit);return}
   const start=laboClock.now(),from=f.progress,to=commit?1:0;
   const duration=f.former?450:commit?225+165*(1-from):150+115*from;
   function tick(now){
    if(turn!==f)return;
    const t=clamp((now-start)/duration,0,1);
    if(t>=1){drop(commit);return}
    const k=f.former?t*t*(3-2*t):1-Math.pow(1-t,2.4);
    paint(f,from+(to-from)*k,f.bend);
    f.frame=requestAnimationFrame(tick)
   }
   f.frame=requestAnimationFrame(tick)
  }
  function release(){
   const g=grab;grab=null;
   if(g){
    cancelAnimationFrame(g.frame);
    if(g.desk.hasPointerCapture(g.id))g.desk.releasePointerCapture(g.id)
   }
  }
  function reset(){
   release();drop()
  }
  function flush(){
   release();drop(!!turn?.commit)
  }
  function step(d){
   flush();
   const dest=locationInBook(d),prior=locationInBook(0);
   if(!dest)return;
   // Arrows and keyboard remain synchronous even when several presses follow quickly.
   visit(dest);rustle(d);
   if(!motion.matches){
    turn=build(prior,d,true);paint(turn,0,-.26);glide(true)
   }
  }
  function down(e){
   if(!e.isPrimary||e.button!==0||pending.size>1)return;
   const desk=e.currentTarget;
   flush();block=null;
   const pos=locationInBook(0);if(!pos||pos.stage.parentElement!==desk)return;
   const rect=desk.getBoundingClientRect();
   grab={desk,id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,lastTime:e.timeStamp,speed:0,rect,
    side:clamp(((e.clientY-rect.top)/rect.height-.5)*2,-1,1),stamp:revision,drag:false,dx:0,dy:0}
  }
  function update(g){
   g.frame=0;
   if(grab!==g||!g.drag||motion.matches)return;
   const d=g.dx<0?1:-1;
   if(turn&&turn.d!==d)drop();
   if(Math.abs(g.dx)<1){drop();return}
   if(!turn)turn=build(locationInBook(d),d);
   const f=turn,travel=clamp(Math.abs(g.dx)/f.w,0,1.9);
   // Lift the nearest corner. Moving the finger up or down changes the angle live.
   const tilt=clamp(-.36*g.side+.88*g.dy/f.h,-.56,.56);
   const maxTilt=.43*f.w/f.h;
   paint(f,Math.min(.975,travel*(.5+.09*Math.min(1,travel))),clamp(tilt,-maxTilt,maxTilt))
  }
  function change(e){
   const g=grab;if(!g||e.pointerId!==g.id)return;
   if(!book.open||g.stamp!==revision||cover.active()){reset();return}
   const dx=e.clientX-g.x,dy=e.clientY-g.y,ax=Math.abs(dx),ay=Math.abs(dy);
   if(!g.drag){
    if(ay>8&&ay>ax){reset();return}
    if(ax<7||ax<ay*1.2)return;
    g.drag=true;
    try{g.desk.setPointerCapture(g.id)}catch{/* A pointer released outside is also handled on window. */}
   }
   const dt=e.timeStamp-g.lastTime;
   if(dt>=5&&e.clientX!==g.last){
    g.speed=(e.clientX-g.last)/Math.max(12,dt);g.last=e.clientX;g.lastTime=e.timeStamp
   }
   g.dx=dx;g.dy=dy;
   if(!g.frame)g.frame=requestAnimationFrame(()=>update(g))
  }
  function up(e){
   const g=grab;if(!g||e.pointerId!==g.id)return;
   change(e);if(!grab)return;
   if(!g.drag){release();return}
   e.preventDefault();
   block={desk:g.desk,until:laboClock.now()+430};
   cancelAnimationFrame(g.frame);update(g);
   const d=g.dx<0?1:-1,dx=Math.abs(g.dx),speed=e.timeStamp-g.lastTime>95?0:-d*g.speed;
   const pass=dx>=Math.min(126,g.rect.width*.29)||dx>=Math.max(28,g.rect.width*.075)&&speed>.48;
   const commit=pass&&(speed>-.44||dx>g.rect.width*.49);
   release();
   if(motion.matches){drop();if(commit)step(d)}
   else{if(commit)rustle(d);glide(commit)}
  }
  function cancel(e){if(grab&&e.pointerId===grab.id)reset()}
  for(const desk of desks){
   desk.addEventListener('pointerdown',down);
   desk.addEventListener('lostpointercapture',e=>{if(e.target===desk)cancel(e)});
   desk.addEventListener('dragstart',e=>e.preventDefault());
   desk.addEventListener('contextmenu',e=>{if(grab)e.preventDefault()});
   desk.addEventListener('click',e=>{
    if(block?.desk===desk&&e.detail!==0&&laboClock.now()<block.until){
     block=null;e.preventDefault();e.stopImmediatePropagation()
    }
   },true)
  }
  window.addEventListener('pointerdown',e=>{
   if(!book.open)return;
   pending.add(e.pointerId);
   if(pending.size>1||!e.isPrimary)reset()
  },true);
  window.addEventListener('pointermove',change,true);
  window.addEventListener('pointerup',e=>{pending.delete(e.pointerId);up(e)},true);
  window.addEventListener('pointercancel',e=>{pending.delete(e.pointerId);cancel(e)},true);
  const stop=()=>{pending.clear();reset()};
  window.addEventListener('blur',stop);window.addEventListener('pagehide',stop);
  window.addEventListener('resize',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  motion.addEventListener('change',reset);
  book.addEventListener('cancel',stop);book.addEventListener('close',stop);
  return {reset,step}
 })();
 function step(d){leaves.step(d)}
 function choose(group,pick){
  if(mode!==group)thumbnails.clear();
  mode=group;reload();
  const latest=wardrobe.flatMap(outfit=>endings.map(kind=>get(outfit,kind))).filter(Boolean).sort((a,b)=>b.taken-a.taken)[0];
  page(pick||recent[mode]||latest?.suit||worn||'classic')
 }
 function show(group,pick,rare=null,secret=null,gold=null,front=false){
  if((laboHost.player&&group!=='play')||book.open||$('#album').open)return;
  const fromMixer=group==='demo'&&prefs.open&&!$('#tonesPane').inert;
  if(!modal.open&&!fromMixer){
   if(!usable())return;
   friendship.touch();stopParty();stopDemo();resetFriends(true);finishTurn();shutFold()
  }
  book.showModal();section(!!(rare||secret||gold),!!secret,!!gold,front);
  activeGold=gold?goldSet.findIndex(r=>r.id===gold):0;activeSecret=secret;activeRare=rare?rareSet.findIndex(r=>r.id===rare):0;choose(group,pick);book.scrollTop=0
 }
 function caption(look){
  const fromBook=book.open,group=ui.trial?'demo':'play';
  $('#seeBook').hidden=fromBook;
  const date=$('#printDate');date.hidden=!fromBook;
  const here=fromBook?mode:group;
  selection={group:here,suit:look.suit,kind:look.kind};
  const title=here==='demo'?'Essais MBolo':'Mes parties';
  $('#albumTitle').textContent=specialLook(look)?specialData(look).title:fromBook?names[look.suit]:'Photo souvenir';
  date.textContent=title+' · '+look.taken.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
  $('#seeBook span').textContent=temporary.has(key(group,look.suit,look.kind))?'Album temporaire':group==='demo'?'Album de MBolo':'Mon album'
 }
 $('#seeBook').onclick=()=>{
  const {group,suit:outfit,kind}=selection;$('#album').close();
  if(kind==='secret')show(group,null,null,outfit);else show(group,outfit)
 };
 $('#openBook').onclick=()=>show('play');$('#openDemoBook').onclick=()=>show('demo');
 $('#bookClose').onclick=()=>book.close();
 for(const b of $('#bookModes').children)b.onclick=()=>{if(!laboHost.player&&mode!==b.dataset.mode)choose(b.dataset.mode,suit)};
 $('#suitPrev').onclick=()=>step(-1);$('#suitNext').onclick=()=>step(1);
 book.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();step(e.key==='ArrowRight'?1:-1);
  if(legends&&goldRail.contains(e.target))goldButtons[activeGold].focus({preventScroll:true});
  if(rares&&rail.contains(e.target))rareButtons[activeRare].focus({preventScroll:true});
  if(strip.contains(e.target))buttons[wardrobe.indexOf(suit)].focus({preventScroll:true})
 });
 book.addEventListener('click',e=>{
  if(e.target!==book)return;
  const r=book.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)book.close()
 });
 book.addEventListener('close',()=>{if(!book.open){stopPaper();revision++;slots.replaceChildren();thumbnails.clear();$('#rareWindow').style.removeProperty('background-image')}});
 window.addEventListener('storage',e=>{if(book.open&&(!e.key||e.key.startsWith(prefix+mode+'.')))choose(mode,suit)});
 return {show,keep,caption,pilot,goldOffer,goldScore,checkGold,visible:()=>book.open}
})();
