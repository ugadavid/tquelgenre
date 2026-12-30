
'use strict';
const cards=startData23.cards,initial=startData23.data.n,seed=startData23.data.l,obs=[["Temps vécu et temps social", "Distinguer la durée ressentie du créneau fixé dans un agenda."], ["Comparaison et image", "« Comme en prière » permet de décrire une posture sans lui attribuer un rite."], ["Pratiques quotidiennes", "Ranger le rituel en F22 et la boisson en F08."], ["Organisation personnelle", "Distinguer la planification de l’activité effectivement réalisée."], ["Dialogue intérieur", "Accueillir les reproches qu’on se fait en F05 sans les attribuer à un interlocuteur."], ["Perspectives de vie", "Séparer un projet à long terme de la tâche du jour."], ["Rapport personnel aux objets", "Réserver les attachements individuels à l’espace privé."], ["Réalité et représentation", "Distinguer le lieu rêvé du lieu de la scène réelle."], ["Identité et ressemblance", "Deux matins semblables restent deux épisodes."], ["Conventions sociales", "Contextualiser la tenue et les usages sans les universaliser."], ["Objet individuel", "Ne pas transformer le surnom d’un appareil en type de machine."], ["Solitude choisie ou subie", "Distinguer le plaisir d’être seul en F06 de l’isolement subi en F19."], ["Noms propres", "Documenter l’usage attesté avant de proposer un genre jouable."], ["Mécanismes de pensée", "Accueillir les associations d’idées en F05."], ["Expressions figées", "Garder « passer du coq à l’âne » entier sans indexer une scène d’élevage."], ["Langues et discours", "Distinguer le journal comme genre d’écrit du journal comme média."], ["Massif et comptable", "Comparer « du café » et « un café » à travers les énoncés."], ["Mémoires", "Distinguer un souvenir de la veille du rappel d’une tâche à faire."], ["Humain et machine", "Séparer l’outil numérique du dialogue engagé avec lui."], ["Statut de l’événement", "« Je ne consulte jamais mon téléphone » ne prouve aucun usage matinal."], ["Évolution des habitudes", "Relier l’origine d’une habitude à une période sans en faire une règle."], ["Désignations multiples", "Lier ordinateur et machine quand ils désignent ici le même objet."], ["Ambiances", "Rendre la pénombre et le silence accessibles en F26."], ["Relations spatiales", "Décrire l’écran du milieu par sa position relative dans l’image."], ["Normes et jugements", "Distinguer une convention de l’opinion exprimée sur elle."], ["Droit à l’erreur", "Un écart orthographique hors cible ne décide pas de la réussite sur le genre."], ["Intention et résultat", "Relire pour retrouver une idée n’implique aucune correction."], ["Modalités d’activité", "Écrire en silence renseigne les circonstances de l’activité."], ["Critères d’achèvement", "Un seuil de mots peut être dépassé sans invalider la tâche."], ["Vie vécue et envisagée", "Distinguer une visite espérée d’une visite effectuée."], ["Ressources et empêchements", "Lier le trajet difficile à l’obstacle évoqué sans déduire une préférence."], ["Évolution des liens", "Conserver la chronologie d’un changement de relation."], ["Proximités", "Un contact à distance peut être affectivement proche."], ["Transitions de vie", "Rattacher la reprise d’études au parcours et à la formation."], ["Ressources personnelles", "Distinguer disponibilité, énergie et attention."], ["Éducation élargie", "Inclure apprentissage informel, enseignement et échanges entre pairs."], ["Inspiration", "Relier une rencontre à une idée quand cette origine est exprimée."], ["Oppositions", "Proposer silence et bruit comme collection contrastive réversible."], ["Préférences conditionnelles", "Conserver moment, durée et compagnie dans le profil privé si souhaité."]];
const $=id=>document.getElementById(id),esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),states=['Proposé','Validé','À revoir','À resoumettre à GPTouille','Refusé'],key='tqg-jardin-022-v1',back=[],next=[],picked=new Set(),opened=new Set(),common=new Set(cards.filter(c=>cards.some(b=>b.w===c.w&&b.id.slice(0,5)!==c.id.slice(0,5))).map(c=>c.w));
let db=startData23.data,branch='',focusId=cards[0].id,tab=0,visible=[],drag=[],timer,sets;
const entries=Object.entries,keys=Object.keys,live=id=>keys(db.l[id]).filter(k=>db.l[id][k]!=='Refusé'),titleFor=k=>k?db.n[k][0]:'Toutes les cartes',record=x=>x&&typeof x==='object'&&!Array.isArray(x);
function valid(d){
 if(!record(d)||d.version!==key||!record(d.n)||!record(d.l)||keys(d.l).length!==cards.length||keys(d.n).length>3000||!['l,n,version','l,n,tags,version'].includes(keys(d).sort().join()))return false;
 if('tags' in d&&(!record(d.tags)||!entries(d.tags).every(([k,a])=>Object.hasOwn(d.n,k)&&Array.isArray(a)&&a.length===new Set(a).size&&a.every(t=>typeof t==='string'&&t.length&&t.length<=48&&t===cleanTag(t)&&!t.includes(',')))))return false;
 let seen=new Set(),stack=new Set();
 function visit(k){if(stack.has(k)||!Object.hasOwn(d.n,k))throw Error();if(seen.has(k))return;stack.add(k);d.n[k][1].forEach(visit);stack.delete(k);seen.add(k)}
 try{for(let [k,v] of entries(d.n)){if(!/^(F\d\d(\.\d\d)?|N\d+)$/.test(k)||!Array.isArray(v)||v.length!==2||typeof v[0]!=='string'||!v[0].trim()||v[0].length>120||!Array.isArray(v[1])||v[1].some(p=>typeof p!=='string')||new Set(v[1]).size!==v[1].length)return false;visit(k)}
 return cards.every(c=>record(d.l[c.id])&&entries(d.l[c.id]).every(([k,s])=>Object.hasOwn(d.n,k)&&states.includes(s)))}catch{return false}
}
function note(t){$('note').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('note').textContent='',3600)}
let revision=startData23.revision,dirty=false,sending=false;
function status23(message){
 $('dbStatus').textContent=message;
 $('send23').disabled=!dirty||sending;
 $('send23').textContent=sending?'Vérification…':'Enregistrer dans MySQL';
 $('storage').textContent='Révision '+revision+' · '+(dirty?'Modifications en attente':'Lecture MySQL')+' · Export JSON disponible'
}
function persist(){dirty=true;status23('🟠 Modifications à enregistrer · v'+revision)}
function ordered23(v){
 if(Array.isArray(v))return v.map(ordered23);
 if(record(v))return Object.fromEntries(keys(v).sort().map(k=>[k,ordered23(v[k])]));
 return v
}
async function send23(){
 if(!dirty||sending)return;
 let snapshot=db;if(snapshot.tags&&!keys(snapshot.tags).length){snapshot=structuredClone(db);delete snapshot.tags}
 sending=true;document.querySelector('main').inert=true;status23('Enregistrement en cours…');
 let result;
 try{
  let j=await api23({op:'enregistrer',axe:axis,revision,data:snapshot});
  if(j.axe!==axis||j.revision!==revision+1||!valid(j.data)||JSON.stringify(ordered23(snapshot))!==JSON.stringify(ordered23(j.data)))throw Error('Relecture différente · Réf. '+j.ref);
  revision=j.revision;dirty=false;result='✓ MySQL · v'+revision+' · '+new Date().toLocaleTimeString('fr-FR')+' · Réf. '+j.ref
 }catch(e){result='⚠ '+e.message+' · Copie non confirmée. Exporte le JSON avant de recharger.'}
 finally{sending=false;document.querySelector('main').inert=false;status23(result)}
}
window.addEventListener('beforeunload',e=>{if(dirty||sending){e.preventDefault();e.returnValue=''}})
function apply(d){if(!valid(d)){alert('Modification impossible. Vérifie les parents et les liens.');return false}back.push(db);if(back.length>60)back.shift();next.length=0;db=d;persist();render();return true}
function change(fn){let d=structuredClone(db);fn(d);return apply(d)}
function historyStep(a,b){if(a.length){b.push(db);db=a.pop();persist();render()}}
function compute(){sets={'':new Set(cards.map(c=>c.id))};for(let k of keys(db.n))sets[k]=new Set();
 function put(k,id){if(sets[k].has(id))return;sets[k].add(id);db.n[k][1].forEach(p=>put(p,id))}
 cards.forEach(c=>live(c.id).forEach(k=>put(k,c.id)))}
function choose(k){branch=k;if(k)$('target').value=k;picked.clear();$('q').value='';$('filter').selectedIndex=0;tab=0;$('site23').value='';render();if(innerWidth<701)$('center').scrollIntoView()}
function tree(){let q=norm($('find').value),children={},budget=2000;
 for(let [k,[t,ps]] of entries(db.n))for(let p of ps.length?ps:[''])(children[p]??=[]).push(k);
 function line(k,i){if(--budget<0)return '';let more=!q&&children[k],open=opened.has(k);
 return '<div class="tree '+(branch===k?'selected':'')+'" style="padding-left:'+Math.min(54,i*12)+'px" '+(k?'ondragover="event.preventDefault();this.classList.add(\'drag\')" ondragleave="this.classList.remove(\'drag\')" ondrop="event.preventDefault();add(\''+k+'\',drag)"':'')+'><button aria-label="Déplier ou replier" onclick="toggle(\''+k+'\')" '+(!more||!k?'disabled':'')+'>'+(more&&k?(open?'▾':'▸'):'·')+'</button><button onclick="choose(\''+k+'\')">'+esc(titleFor(k))+' <small>'+sets[k].size+'</small></button></div>'+(more&&open&&k?more.map(c=>line(c,i+1)).join(''):'')}
 $('tree').innerHTML=line('',0)+(q?keys(db.n).filter(k=>norm(k+' '+titleFor(k)+' '+tagsOf(k).join(' ')).includes(q)):children['']||[]).map(k=>line(k,0)).join('')+(budget<0?'Affichage limité. Utilise la recherche.':'')}
function toggle(k){opened.has(k)?opened.delete(k):opened.add(k);tree()}
function options(skip=''){return keys(db.n).filter(k=>k!==skip).map(k=>'<option value="'+k+'">'+esc(titleFor(k))+' · '+k+'</option>').join('')}
function pic(c){return '<div class="pic">'+(c.pic?'<img loading="lazy" onerror="this.parentNode.textContent=\'🌿\'" alt="" draggable="false" src="'+esc(c.pic)+'">':'🌿')+'</div>'}
let overview=false,marked=new Set(),shown=[],currentTag='',pending=null;
const tagsOf=k=>db.tags?.[k]||[],cleanTag=s=>s.trim().replace(/^#+/,'').trim().normalize('NFC').toLocaleLowerCase('fr');
function page(b){
 overview=b;
 $('garden').hidden=b;$('forest').hidden=!b;$('view').textContent=b?'← Retour aux cartes':'🌳 Toutes les branches';
 if(b)atlas();window.scrollTo(0,0)
}
function jump(k){page(false);$('find').value='';choose(k)}
function atlas(){
 const query=norm($('lookup').value),mode=$('orderBy').value;
 let tags=[...new Set(keys(db.n).flatMap(tagsOf))].sort((a,b)=>a.localeCompare(b,'fr'));
 if(!tags.includes(currentTag))currentTag='';
 $('tagFilter').innerHTML='<option value="">Tous les tags</option>'+tags.map(t=>'<option '+(t===currentTag?'selected':'')+'>'+esc(t)+'</option>').join('');
 let match=k=>(!currentTag||tagsOf(k).includes(currentTag))&&norm([k,titleFor(k),...tagsOf(k)].join(' ')).includes(query)&&(!$('untagged').checked||!tagsOf(k).length)&&(!$('emptyOnly').checked||!sets[k].size);
 shown=keys(db.n).filter(match);
 marked=new Set([...marked].filter(k=>shown.includes(k)));
 let order=(a,b)=>mode==='count'?sets[b].size-sets[a].size:mode==='alpha'?titleFor(a).replace(/^[^A-Za-zÀ-ÿ]+/u,'').localeCompare(titleFor(b).replace(/^[^A-Za-zÀ-ÿ]+/u,''),'fr'):0;
 let roots=keys(db.n).filter(k=>!db.n[k][1].length).sort(order),children={};
 for(let k of keys(db.n))for(let p of db.n[k][1])(children[p]??=[]).push(k);
 function item(k,depth){
 return `<div class="leaf ${marked.has(k)?'ticked':''}" style="margin-left:${Math.min(depth*10,44)}px"><input aria-label="Sélectionner ${esc(titleFor(k))}" type="checkbox" ${marked.has(k)?'checked':''} onchange="this.checked?marked.add('${k}'):marked.delete('${k}');atlas()"><button title="${k} · Voir les cartes" onclick="jump('${k}')">${esc(titleFor(k))} <small> · ${sets[k].size}</small>${tagsOf(k).map(t=>'<span class="tag">#'+esc(t)+'</span>').join('')}</button><button aria-label="Modifier ${esc(titleFor(k))}" onclick="edit('${k}')">✎</button></div>`
 }
 $('grove').innerHTML=roots.map(r=>{
 let seen=new Set(),rows=[];
 function walk(k,depth){if(seen.has(k))return;seen.add(k);if(shown.includes(k))rows.push(item(k,depth));else if(!depth)rows.push('<h3>'+esc(titleFor(k))+'</h3>');(children[k]||[]).sort(order).forEach(ch=>walk(ch,depth+1))}
 walk(r,0);return rows.length>1||shown.includes(r)?'<article>'+rows.join('')+'</article>':''}).join('')||'<p>Aucune branche pour ces filtres.</p>';
 $('summaryTags').textContent=shown.length+' sur '+keys(db.n).length+' · '+marked.size+' cochée(s)';
 $('known').innerHTML=tags.map(t=>'<option value="'+esc(t)+'"></option>').join('')
}
function tagSet(remove){
 let list=[...new Set($('labels').value.split(',').map(cleanTag).filter(Boolean))];
 if(!marked.size||!list.length||list.some(t=>t.length>48))return note('Coche des branches et indique des tags de 1 à 48 caractères.');
 let count=0;
 if(change(d=>{d.tags??={};for(let k of marked){
 let old=tagsOf(k),arr=remove?old.filter(t=>!list.includes(t)):[...new Set([...old,...list])];
 if(arr.length!==old.length)count++;
 if(arr.length)d.tags[k]=arr;else delete d.tags[k]
 }})){note(count+' branche(s) modifiée(s)');$('labels').value='';marked.clear();atlas()}
}
function batch(){
 let refs=[...new Set([...picked].flatMap(id=>keys(db.l[id])))].sort((a,b)=>titleFor(a).localeCompare(titleFor(b),'fr'));
 modal(`<h2>Lot de ${picked.size} carte(s)</h2><label>Liens concernés<select id="scope" onchange="preview()"><option value="">Toutes les branches de la sélection</option>${refs.map(k=>'<option value="'+k+'" '+(branch===k?'selected':'')+'>'+esc(titleFor(k))+' · '+k+'</option>').join('')}</select></label>
 <label>État actuel<select id="before" onchange="preview()">${states.map(t=>'<option>'+t+'</option>').join('')}<option value="">Tous les états</option></select></label>
 <label>Action<select id="after" onchange="preview()">${states.slice(1).concat(['Proposé','Ajouter un lien','Déplacer','Retirer']).map(t=>'<option>'+t+'</option>').join('')}</select></label>
 <select id="where" aria-label="Destination" onchange="preview()">${options()}</select><div class="box" id="preview"></div><button id="acceptBatch" class="primary" onclick="commitBatch()">Appliquer le lot</button>`);
 $('before').value=states.includes($('filter').value)?$('filter').value:'Proposé';$('after').value='Validé';$('where').value=$('target').value;preview()
}
function plan(ids,source,from,to,dest){
 let d=structuredClone(db),changes=[],skip=0;
 for(let id of ids)for(let [k,s] of entries(db.l[id])){
 if(source&&source!==k||from&&from!==s||s===to)continue;
 let a=d.l[id];
 if(to==='Déplacer'){if(!source||!dest||dest in a){skip++;continue}a[dest]=s;delete a[k]}
 else if(to==='Retirer')delete a[k];else a[k]=to;
 changes.push([id,k,s])
 }
 return {d,changes,skip}
}
function preview(){
 let source=$('scope').value,to=$('after').value,dest=$('where').value;
 let adding=to==='Ajouter un lien';
 $('where').hidden=!adding&&to!=='Déplacer';$('scope').disabled=$('before').disabled=adding;
 if(adding){
 pending=null;let count=[...picked].filter(id=>!live(id).includes(dest)).length;
 $('acceptBatch').disabled=!dest||!count;
 $('preview').textContent=dest?picked.size+' carte(s) cochée(s) → '+titleFor(dest)+' · '+count+' ajout(s) · '+(picked.size-count)+' déjà liée(s). Les autres liens sont conservés.':'Choisis une branche.';
 return
 }
 pending=plan(picked,source,$('before').value,to,dest);
 let {changes,skip,d}=pending,affected=[...new Set(changes.map(r=>r[0]))],orphans=affected.filter(id=>live(id).length&&!Object.values(d.l[id]).some(s=>s!=='Refusé')).length;
 $('acceptBatch').disabled=!changes.length;
 $('preview').innerHTML=to==='Déplacer'&&!source?'Choisis une branche de départ.':`<b>${changes.length} lien(s) · ${affected.length} carte(s)</b><p>${orphans} nouvelle(s) carte(s) sans branche. ${skip?skip+' conflit(s) ignoré(s).':''}</p><details><summary>Voir les changements</summary>${changes.map(([id,k,s])=>'<p>'+id+' · '+esc(cards.find(c=>c.id===id).w)+' · '+esc(titleFor(k))+' ('+s+') → '+(to==='Déplacer'?esc(titleFor(dest)):to)+'</p>').join('')}</details>`
}
function commitBatch(){
 if($('after').value==='Ajouter un lien'){if(add($('where').value,[...picked]))$('modal').close();return}
 if(!pending?.changes.length)return;
 let n=pending.changes.length;
 if(apply(pending.d)){$('modal').close();picked.clear();grid();note(n+' lien(s) modifié(s) · Annuler pour revenir en arrière');pending=null}
}

const axis=startData23.axe,axisLabel={M01:'Nature',M02:'Domaine',M03:'Lieux'},others=startData23.others||{};
const attr24=['nature24','domain24','gender24','image24','place25'];
const favoritesKey='tqg-cross-025';
let favorites=[];
try{const a=JSON.parse(localStorage.getItem(favoritesKey)||localStorage.getItem('tqg-cross-024')||'[]');if(Array.isArray(a))favorites=a.filter(v=>typeof v?.label==='string'&&Array.isArray(v.values)&&[4,5].includes(v.values.length))}catch{}
function switch24(k){
 if(k===axis)return;
 if(dirty)return alert('Enregistre tes modifications ou exporte le brouillon avant de changer de dimension. Pour abandonner les changements, recharge la page.');
 location.href='jardin25.html?axe='+k
}
function forAxis(k){return k===axis?db:others[k]}
function prepare24(){
 $(axis).className='primary';
 $('heading24').textContent=axis==='M01'?'Que désigne ce nom ici ?':axis==='M02'?'De quoi parle-t-on ?':'Où rencontre-t-on ce mot ?';
 $('hint24').textContent='Édition · '+axisLabel[axis]+'  /  Lecture · '+keys(others).map(k=>axisLabel[k]+' v'+startData23.versions[k]).join(' · ');
 for(let [k,id] of [['M01','nature24'],['M02','domain24'],['M03','place25']]){
   const el=$(id),prior=el.value,data=forAxis(k);
   el.innerHTML='<option value="">Toutes les branches</option>'+(data?keys(data.n).map(v=>'<option value="'+v+'">'+esc(data.n[v][0])+' · '+v+'</option>').join(''):'');
   el.disabled=!data;el.value=prior&&data?.n[prior]?prior:''
 }
 favoriteMenu()
}
function accepts24(data,id,key,strict){
 if(!data)return !key;
 if(!key&&!strict)return true;
 const seen=new Set();
 function reaches(k){
   if(!key||k===key)return true;
   if(seen.has(k))return false;
   seen.add(k);return data.n[k][1].some(reaches)
 }
 return entries(data.l[id]).some(([k,v])=>(strict?v==='Validé':v!=='Refusé')&&reaches(k))
}
function match24(c){
 let place=$('place25').value,n=$('nature24').value,d=$('domain24').value,g=$('gender24').value,i=$('image24').value,v=$('strict24').checked;
 return (!g||c.g===g)&&(!i||Boolean(c.pic)===(i==='oui'))&&
 accepts24(forAxis('M01'),c.id,n,v&&!!n)&&accepts24(forAxis('M02'),c.id,d,v&&!!d)&&
 accepts24(forAxis('M03'),c.id,place,v&&!!place)&&(!v||(!branch&&(n||d||place))||accepts24(db,c.id,branch,true))
}
function otherLinks(c){
 return keys(others).map(k=>{
 const data=others[k],links=entries(data.l[c.id]).filter(([,v])=>v!=='Refusé').map(([code,v])=>esc(data.n[code][0])+' · '+esc(v));
 return '<div class="box mint"><b>'+axisLabel[k]+' · lecture</b><br>'+(links.join('<br>')||'Sans branche')+'</div>'
 }).join('')

}
function reset24(){
 for(let id of attr24)$(id).value='';
 $('strict24').checked=false;$('filter').value='';$('find').value='';$('favorites24').value='';
 if(overview)page(false);choose('')
}
function kitchen25(){use24(['F04','F07.09','','','F01.03'],false)}
function car25(){use24(['','','','','F16.01'],false)}
function use24(values,strict){
 if(values.length===4)values=[...values,''];
 reset24();$('mix24').open=true;
 for(let [i,id] of attr24.entries()){$(id).value=values[i];if($(id).value!==values[i]){reset24();note('Branche indisponible. Vérifie les dimensions.');return}}
 $('strict24').checked=strict;grid()
}
function example24(){use24(['F12.01','F11.09','',''],false)}
function favoriteMenu(){
 $('favorites24').innerHTML='<option value="">Mes croisements</option>'+favorites.map((v,i)=>'<option value="'+i+'">'+esc(v.label)+'</option>').join('')
}
function updateFavorites(a){
 try{localStorage.setItem(favoritesKey,JSON.stringify(a));favorites=a;favoriteMenu();return true}catch{note('Stockage local indisponible.');return false}
}
function remember24(){
 const label=prompt('Nom du croisement')?.trim();if(!label)return;
 if(favorites.some(f=>f.label===label)&&!confirm('Remplacer ce croisement ?'))return;
 const values=attr24.map(k=>$(k).value),strict=$('strict24').checked;
 if(updateFavorites([...favorites.filter(f=>f.label!==label),{label,values,strict}]))note('Croisement enregistré sur ce navigateur.')
}
function recall24(){let i=$('favorites24').value;if(i!==''){let v=favorites[i];use24(v.values,v.strict);$('favorites24').value=i}}
function forget24(){let i=$('favorites24').value;if(i!==''&&confirm('Retirer ce croisement ?'))updateFavorites(favorites.filter((v,j)=>j!==+i))}

function render(){prepare24(); $('receipt').hidden=true;
 if(branch&&!db.n[branch])branch='';compute();tree();if(overview)atlas();
 $('undo').disabled=!back.length;$('redo').disabled=!next.length;
 let ok=cards.filter(c=>live(c.id).some(k=>db.l[c.id][k]==='Validé')).length,empty=cards.filter(c=>!live(c.id).length).length;
 $('stats').innerHTML=[keys(db.n).filter(k=>!db.n[k][1].length).length+' racines',keys(db.n).filter(k=>db.n[k][1].length).length+' branches',cards.length+' cartes',common.size+' mots communs',ok+' avec lien validé',empty+' sans branche'].map(t=>'<span class="pill">'+t+'</span>').join('');
 $('heading').textContent=titleFor(branch);$('modify').hidden=!branch;$('impact').textContent=branch?branch+' · '+tagsOf(branch).map(t=>'#'+t+' · ').join('')+cards.filter(c=>live(c.id).includes(branch)).length+' en direct · '+sets[branch].size+' avec descendants':'Classe les usages d’un même mot séparément.';
 $('target').innerHTML=options();if(branch)$('target').value=branch;grid();detail()}
function addLabel(){return '＋ Ajouter '+(picked.size===1?'la carte cochée':'les '+picked.size+' cartes cochées')}
function addChecked(k){add(k,picked.size?[...picked]:[focusId])}
function quick23(i){$('site23').value='';tab=i;picked.clear();grid()}
function grid(){
 $('addGroup').textContent=addLabel();
 $('tabs').innerHTML=['Toutes','🔧 Plombier','🚗 Garage','⇄ En commun'].map((t,i)=>'<button class="'+(tab===i?'on':'')+'" onclick="quick23('+i+')">'+t+'</button>').join('');
 let q=norm($('q').value),s=$('filter').value;
 visible=cards.filter(c=>match24(c)&&sets[branch].has(c.id)&&c.id.startsWith($('site23').value)&&(!tab||(tab===3?common.has(c.w):c.id.startsWith(tab===1?'13.06':'17.09')))&&norm(c.w+' '+c.id+' '+c.s).includes(q)&&(!s||(s==='Sans branche'?!live(c.id).length:Object.values(db.l[c.id]).includes(s))));
 $('matches24').textContent=visible.length+' carte(s) affichée(s)';
 if(tab===3)visible.sort((a,b)=>a.w.localeCompare(b.w,'fr'));
 for(let id of picked)if(!visible.some(c=>c.id===id))picked.delete(id);
 $('count').textContent=visible.length+' carte(s)';$('bulk').hidden=!picked.size;$('num').textContent=picked.size+' sélectionnée(s)';
 $('grid').innerHTML=visible.map(c=>{let id=c.id;return `<div class="tile ${focusId===id?'focus':''}" draggable="true" ondragstart="drag=picked.size?[...picked]:['${id}'];event.dataTransfer.setData('text/plain','${id}')" ondragend="drag=[]"><input aria-label="Cocher ${esc(c.w)}" type="checkbox" ${picked.has(id)?'checked':''} onchange="this.checked?picked.add('${id}'):picked.delete('${id}');grid()"><button onclick="showCard('${id}')">${pic(c)}<strong>${esc(c.w)}</strong><small>${id} · ${c.g}</small><br><small>${live(id).length?live(id).map(k=>['🌱','✅','🟠','💌'][states.indexOf(db.l[id][k])]).join(' '):'Sans branche'}</small></button></div>`}).join('')||'<p>Aucune carte ici. Essaie une autre branche ou un autre filtre.</p>';
 if(visible.length&&!visible.some(c=>c.id===focusId)){focusId=visible[0].id;grid();return}detail()}
function pickAll(){visible.forEach(c=>picked.add(c.id));grid()}
function showCard(id){focusId=id;grid();if(innerWidth<=1050)$('detail').scrollIntoView()}
function add(k,ids){
 ids=[...new Set(ids)];if(!db.n[k]||!ids.length)return false;
 let missing=ids.filter(id=>!live(id).includes(k));
 if(missing.some(id=>db.l[id][k]==='Refusé')&&!confirm('Réactiver les liens refusés de cette sélection ?'))return false;
 if(missing.length&&!change(d=>missing.forEach(id=>d.l[id][k]='Validé')))return false;
 let result=ids.filter(id=>live(id).includes(k)).length;
 if(result!==ids.length){note('Ajout incomplet. Vérifie les liens.');return false}
 picked.clear();drag=[];grid();
 let message=result+'/'+ids.length+' cartes liées à '+titleFor(k)+' · '+missing.length+' ajout(s) · '+(ids.length-missing.length)+' déjà liée(s)';
 $('receipt').innerHTML=esc(message)+' <button onclick="choose(\''+k+'\')">Voir la branche</button>';
 $('receipt').hidden=false;note(message);return true
}
function state(k,v){change(d=>{if(v)d.l[focusId][k]=v;else delete d.l[focusId][k]})}
function move(k){let t=$('dest').value;if(!t||db.l[focusId][t])return note('Choisis une destination sans lien existant.');change(d=>{delete d.l[focusId][k];d.l[focusId][t]='Validé'})}
function detail(){
 let c=cards.find(a=>a.id===focusId),peer=cards.find(a=>a.w===c.w&&a.id!==c.id);
 $('detail').innerHTML=!visible.length?'<h2>🌿 Fiche</h2>Choisis une carte pour examiner ses liens.':`<small>${c.id} · ${esc(c.s)}</small>${pic(c)}<h2>${esc(c.a)}</h2><blockquote class="mint">${esc(c.x[0])}</blockquote><details><summary>Définition et usages</summary>${esc(c.d)}${c.x.slice(1).map(x=>'<p>'+esc(x)+'</p>').join('')}</details>${peer?'<div class="box"><b>⇄ '+peer.id+'</b><p>'+esc(peer.x[0])+'</p><small>'+live(peer.id).map(k=>esc(titleFor(k))).join(' · ')+'</small></div>':''}${otherLinks(c)}<h3>Mes classements · ${axisLabel[axis]}</h3><select aria-label="Destination" id="dest" onchange="if(picked.size)$('target').value=this.value">${options()}</select><button class="primary" onclick="addChecked($('dest').value)">${picked.size?addLabel():'＋ Ajouter ce lien à la fiche'}</button>${entries(db.l[c.id]).map(([k,s])=>`<div class="box"><small>${k}</small><br><b>${esc(titleFor(k))}</b><select aria-label="État du lien" onchange="state('${k}',this.value)">${states.map(t=>'<option '+(s===t?'selected':'')+'>'+t+'</option>').join('')}</select><div class="row"><button onclick="move('${k}')">Déplacer vers ↑</button><button class="rose" onclick="state('${k}','')">Retirer</button></div></div>`).join('')}`;
 if(visible.length&&(picked.size||branch))$('dest').value=picked.size?$('target').value:branch}
function modal(t){$('modal').innerHTML='<button style="float:right" onclick="$(\'modal\').close()">Fermer ×</button>'+t;$('modal').showModal();$('modal').scrollTop=0}
function edit(k,p){
 let ps=k?[...db.n[k][1]]:p?[p]:[],blocked=k&&(Object.values(db.n).some(v=>v[1].includes(k))||Object.values(db.l).some(v=>k in v));
 modal(`<h2>${k?'Modifier · '+k:'Nouvelle branche'}</h2><label>Libellé<input type="text" maxlength="120" id="label" value="${k?esc(titleFor(k)):''}"></label><b>Parents</b><div id="parents"></div><select id="parent" aria-label="Parent">${options(k)}</select><button id="plus">＋ Ajouter un parent</button><p class="box">${k?sets[k].size+' carte(s) dans cette branche et ses descendants. Les liens directs seront conservés.':'Sans parent, cette branche devient une racine.'}</p><div class="row"><button id="commit" class="primary">Enregistrer</button>${k?'<button id="remove" class="rose" '+(blocked?'disabled':'')+'>Supprimer</button>':''}</div>${blocked?'<p>Déplace les enfants et retire tous les liens avant suppression.</p>':''}`);
 function draw(){$('parents').innerHTML=ps.map((a,i)=>'<button data-i="'+i+'">'+esc(titleFor(a))+' ×</button>').join('')||'Racine';$('parents').onclick=e=>{if(e.target.dataset.i!=null){ps.splice(+e.target.dataset.i,1);draw()}}}
 draw();$('plus').onclick=()=>{let a=$('parent').value;if(a&&!ps.includes(a)){ps.push(a);draw()}};
 $('commit').onclick=()=>{let t=$('label').value.trim();if(!t)return alert('Donne un nom à la branche.');let id=k||'N'+Date.now();if(change(d=>d.n[id]=[t,[...ps]])){$('modal').close();$('find').value='';ps.forEach(a=>opened.add(a));if(!k&&picked.size&&!overview){$('target').value=id;detail();note('Branche créée et choisie pour les '+picked.size+' cartes cochées.')}else choose(id)}};
 if(k)$('remove').onclick=()=>{if(!blocked&&confirm('Supprimer cette branche vide ?')){change(d=>{delete d.n[k];if(d.tags)delete d.tags[k]});$('modal').close()}}}
function save(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'TQG-025',axe:axis,data:db},null,2)],{type:'application/json'}));a.download='Jardin-025-'+axis+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function restore(input){let f=input.files[0];if(!f)return;input.value='';try{if(f.size>8000000)throw Error();let d=JSON.parse(await f.text());if(['TQG-024','TQG-025'].includes(d.format)){if(d.axe!==axis)return alert('Ouvre la dimension correspondant au fichier.');d=d.data}else if(axis!=='M02')return alert('Les sauvegardes 022 et 023 appartiennent au Domaine M02.');if(!record(d.l)||!keys(d.l).length)throw Error();let extra=cards.filter(c=>!Object.hasOwn(d.l,c.id));for(let c of extra)d.l[c.id]=db.l[c.id];if(!valid(d))throw Error();if(confirm((extra.length?extra.length+' carte(s) absente(s) conserveront leurs liens si les branches existent. ':'')+keys(d.n).length+' catégories · '+Object.values(d.l).reduce((a,b)=>a+keys(b).length,0)+' liens et décisions. Remplacer le Jardin actuel ?')){apply(d);choose('');note('Jardin importé')}}catch{alert('Fichier incompatible ou endommagé. Classement conservé.')}}
function help(){modal('<h2>Dans le Jardin · 025</h2><p>Nature décrit le référent, Domaine le thème, Lieux les endroits où on le rencontre habituellement. Une pièce ou un moyen de transport peut être un lieu. Les meubles, contenants et espaces numériques restent à part. Une carte peut rester sans lieu. La dimension colorée est la seule modifiable. Enregistre avant de changer. La fiche affiche aussi les liens des autres dimensions lus à l’ouverture. Recharge pour les actualiser.</p><p>Le croisement exige tous les critères choisis. Les descendants comptent. Les refus sont exclus. En mode validé, chaque branche filtrée doit avoir un lien validé, ou la dimension active si aucune branche ne filtre les résultats. Les favoris restent dans ce navigateur.</p><p>Si des cartes sont cochées, les deux boutons d’ajout et le glisser-déposer utilisent exactement ces cartes, même si la fiche ouverte est différente. Sans sélection, le bouton de droite cible la fiche ouverte. Les commandes Déplacer et Retirer de la fiche restent individuelles.</p><p>Créer une branche pendant une sélection la choisit comme destination. Confirme ensuite l’ajout. La ligne de résultat permet de vérifier les liens directs. Les liens déjà actifs conservent leur état.</p><p>🌳 Toutes les branches ouvre la vue générale. Coche les lignes puis inscris un ou plusieurs tags séparés par des virgules. Les tags sont propres à chaque branche. Le tri conserve les familles. Un clic sur le nom ouvre les cartes.</p><p>⚡ Coche les cartes puis ouvre Actions par lot. La portée est directe. Si une famille ne porte aucun lien direct, la liste propose toutes les branches des cartes cochées. Vérifie la portée et les changements avant validation. Déplacer conserve les états et ignore les destinations déjà liées. Retirer efface le lien, Refusé garde la trace.</p><p>Les anciens JSON 022 ou 023 se chargent dans Domaine. Un export 024 ou 025 correspond à la dimension active. Vérifie le remplacement avant de sauvegarder. Les cartes ajoutées après le classement initial apparaissent sans branche.</p><p>Le chevron ouvre une famille. Clique sur son nom pour voir les cartes de toute la branche. Les compteurs ignorent les filtres et les refus.</p><p>🌱 Proposé · ✅ Validé · 🟠 À revoir · 💌 À resoumettre à GPTouille. Le dernier état prépare ta liste de travail locale. Aucun envoi automatique.</p><p>Choisis une carte puis change l’état de chaque lien. Pour déplacer un lien, sélectionne la destination au-dessus des classements puis clique sur Déplacer. Pour ajouter en lot, coche plusieurs cartes ou glisse-les sur une branche.</p><p>Modifier permet de renommer ou changer les parents. Enlève tous les parents pour créer une racine. Annuler garde les 60 derniers changements de la session.</p><p>Clique sur Enregistrer dans MySQL et vérifie la confirmation. Si une autre version existe, exporte ton brouillon et compare avec la base avant toute reprise. Les tags et classements sont communs aux situations. Les états du Jardin ne modifient pas le journal personnel.</p><h3>39 observations de terrain</h3>'+obs.map(([a,b],i)=>'<details><summary>E'+String(i+1).padStart(2,'0')+' · '+esc(a)+'</summary>'+esc(b)+'</details>').join(''))}
$('filter').innerHTML='<option value="">Tous les liens</option>'+[...states,'Sans branche'].map(t=>'<option>'+t+'</option>').join('');

try{
 if(!valid(db))throw Error('Classement incompatible');
 $('site23').innerHTML='<option value="">Toutes les situations</option>'+[...new Set(cards.map(c=>c.id.slice(0,5)))].map(s=>'<option>'+esc(s)+'</option>').join('');
 render();status23('✓ MySQL · v'+revision+' · Réf. '+startData23.ref);
 document.querySelector('main').hidden=false;$('start23').hidden=true
}catch(e){$('info23').textContent='Lecture impossible · '+e.message}

window.addEventListener('keydown',e=>{if(e.key==='F1'){e.preventDefault();if(!$('modal').open)help()}})
