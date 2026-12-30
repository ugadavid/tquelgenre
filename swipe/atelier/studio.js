const $=q=>document.querySelector(q);
const icons=[
'M3 10 12 3 21 10V21H15V14H9V21H3Z',
'M2 20Q12 14 22 20M10 17Q14 11 12 6M5 10Q6 4 12 6Q16 2 21 8M12 6Q10 1 5 4M12 6Q17 5 17 12M12 6Q8 6 8 12',
'M3 10H21V20H3ZM3 10 2 6 20 2 21 6 3 10M8 5 11 8M14 4 17 7',
'M4 20V18A6 5 0 0 1 16 18V20M14 7A4 4 0 1 1 6 7A4 4 0 1 1 14 7M17 4Q22 7 17 11M18 14Q22 15 21 20',
'M9 6A3 3 0 1 1 12 9V11L2 18V20H22V18L12 11',
'M9 6H21V21H9ZM6 18 2 5 13 2 14 4M13 13 15 10 17 13 15 16Z',
'M3 4H21V20H3ZM3 17 9 10 14 16 17 13 21 18M16 8H16.1',
'M3 10V14M7 6V18M12 2V22M17 7V17M21 10V14',
'M8 13V5A2 2 0 0 1 12 5V11V9Q15 7 16 10Q19 9 20 12V16Q20 21 15 21H11Q8 21 4 14Q3 10 8 13Z',
'M2 4H22V17H2ZM12 17V21M7 21H17',
'M8 3H16M10 3V10L3 20Q3 21 5 21H19Q21 21 21 20L14 10V3M7 15H17',
'M2 12H7L10 4 14 20 17 12H22',
'M3 6H8M12 6H21M3 18H13M17 18H21M12 6A2 2 0 1 1 8 6A2 2 0 1 1 12 6M17 18A2 2 0 1 1 13 18A2 2 0 1 1 17 18',
'M5 12H19M13 6 19 12 13 18','M5 19 19 5M6 5H19V18',
'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16 22 22',
'M3 5H21M3 12H21M3 19H21','M6 4 20 12 6 20Z'
];
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>';
const names=['Le bureau','L’île','Animations','Personnages','Dressing','Cartes','Décors','Sonothèque','Interactions','Écrans','Laboratoire','Contrôle technique','Réglages'];
const ids=['bureau','ile','animations','personnages','dressing','cartes','decors','sons','interactions','ecrans','laboratoire','controle','reglages'];
const base='https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#';
const docs='https://github.com/ugadavid/tquelgenre/blob/main/docs/atelier/';
const main=$('main'), search=$('input'), side=$('aside'), mobile=matchMedia('(max-width: 930px)');
const links=['','hesitation','complices','bienvenue','tenues','cartes','tenues','sons','labo','accueil','labo','recette.md',''];
const labels={hesitation:'Les 19 scènes',complices:'Duo',surprises:'Surprises',bienvenue:'Bienvenue',accueil:'Accueil',tenues:'Tenues',cartes:'Cartes',polices:'Polices',sons:'Sons',labo:'Labo',aide:'Aide',album:'Album',absence:'Absences','sans-faute':'Fêtes',chiffon:'Chiffon',declencheur:'Déclencheur',soucoupe:'Soucoupe'};
const extra=[
[3,'Plume','La complice rose · étoile et lunettes','bienvenue'],
[3,'Bulle','La complice bleue · mèche et valise','bienvenue'],
[3,'Miette','Directrice générale de la production · Portrait officiel','portrait','fourmi fraises'],
[4,'Classique','Tenue d’origine','tenues'],
[8,'Glissé et seuil','MBolo → Geste','labo'],[8,'Vibrations','MBolo → Vibrations','labo'],[8,'Réactions du duo','MBolo → Interactions','complices'],[8,'Fêtes de série','MBolo → Fêtes','sans-faute'],
[9,'Accueil','Démo · essayer la reprise','accueil'],[9,'Bienvenue chez nous !','La présentation de Plume, Bulle et Miette','bienvenue'],[9,'Aide interactive','Présentation, clavier, version et outils','aide'],[9,'Album de démonstration','Collections de photos','album'],[9,'Pendant ton absence…','26 photos et leurs légendes','absence'],[9,'Série, fiche et bilan','Depuis Jouer, ouvrir une fiche ou terminer la série','accueil'],
[10,'Tester le glissé avec MBolo','Démo isolée · réglages limités à cet onglet','labo'],[10,'Tenues du jour','Simulation de l’heure et de la saison','sim:board'],[10,'Pannes simulées','404, 500, 503 et 504','sim:fault'],[10,'Retour du joueur','Rejouer les 26 surprises','sim:absence'],
[11,'Inventaire du front','105 fichiers graphiques et 7 fichiers sonores · référence 0.1.1.125','README.md'],[11,'Catalogue technique','Durées, graphisme, son et poids des ressources','catalogue.md'],[11,'Recette de référence','24 entrées contrôlées dans Chromium','recette.md'],[11,'Plan de production','Les onze missions du front','missions.md'],[11,'Licence Nunito','SIL Open Font License 1.1','OFL.txt']
];
const sceneRows=catalogue.map(c=>[c.group==='Île'?1:2,c.title,c.note,'', [c.story,c.carry,c.group,c.sound,c.release,...(c.lines||[]),'Plume Bulle',c.variants?'réaction':'',c.carry?'souvenir':'',c.id].join(' '),c]);
const rows=[...sceneRows,...inventaire,...extra];
const groups={1:'Création',8:'Mise en scène',10:'Production'};
$('#logo').innerHTML=icon(2);$('#menu').innerHTML=icon(16);$('#lens').innerHTML=icon(15);
$('#game').href=base+'accueil';$('#game').insertAdjacentHTML('afterbegin',icon(17));
$('nav').innerHTML=names.map((n,i)=>(groups[i]?'<h3>'+groups[i]+'</h3>':'')+'<a href="#'+ids[i]+'">'+icon(i)+n+'</a>').join('');
const dialog=$('dialog');
function portrait(){dialog.showModal()}
$('#profile').onclick=portrait;$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function drawer(show){
 side.classList.toggle('open',show);
 $('#shade').hidden=!show;
 $('#menu').setAttribute('aria-expanded',show);
 side.inert=mobile.matches&&!show;$('#stage').inert=show;
 if(show) $('nav a').focus();
}
$('#menu').onclick=()=>drawer(true);$('#shade').onclick=()=>{drawer(false);$('#menu').focus()};
mobile.onchange=()=>drawer(false);drawer(false);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const text=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function external(key,title){
 if(key.startsWith('sim:'))return '<a class="out" data-sim="'+key.slice(4)+'" href="#simulations">Simuler '+icon(13)+'</a>';
 const url=key.endsWith('.md')?docs+key:key==='OFL.txt'?key:base.replace('#','&demo=1#')+key;
 return '<a class="out" target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+icon(14)+'</a>'
}
function staticList(list){
 return '<div class="rows">'+list.map(([i,name,note,key])=>'<article><span class="symbol">'+icon(i)+'</span><div><strong>'+text(name)+'</strong><small>'+names[i]+' · '+text(note)+'</small></div>'+(key==='portrait'?'<button class="portrait">Portrait '+icon(13)+'</button>':external(key,labels[key]||'Consulter'))+'</article>').join('')+'</div>'
}
function home(){
 return `<section class="hero"><img class="boss" src="miette.webp" alt="Miette au bureau"><div class="copy">
 <div class="eyebrow">Studio de production</div><h1>Le bureau de Miette</h1>
 <p>Directrice générale de la production, des grandes idées et de l’approvisionnement en fraises.</p>
 <button class="portrait">Portrait officiel ${icon(13)}</button></div></section>
 <a class="benchLink" style="text-decoration:none;background:#d6fbf3;color:#144d63" href="archipel.html?v=020"><span>🧭</span> Explorer l’archipel <small>Six escales et un secret</small> →</a>
 <button class="benchLink" style="width:100%;color:#163d76;background:#e3f2ff;border-color:#aecfff" data-play="arch.equipage" data-mode="scene"><span>⚓</span> Capitaine Miette <small>Archipel · La casquette et la valise</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#163d76;background:#e3f2ff;border-color:#aecfff" data-play="arch.traversee" data-mode="scene"><span>☁️</span> La traversée des nuages <small>Archipel · Le retardataire</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#163d76;background:#e3f2ff;border-color:#aecfff" data-play="arch.revelation" data-mode="scene"><span>🎈</span> La révélation <small>Archipel · Les îles dans le ciel</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#163d76;background:#e3f2ff;border-color:#aecfff" data-play="arch.retour" data-mode="scene"><span>🍓</span> Le voyage inverse <small>Archipel · Le goûter du retour</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#512590;background:#fff0d4;border-color:#efca81" data-play="arch.voyage" data-mode="scene"><span>🏝️</span> Le grand voyage <small>Aller-retour · 55,4 s</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#163d76;background:#e3f2ff;border-color:#aecfff" data-play="arch.reprise" data-mode="scene"><span>☁️</span> Reprise express <small>Carte 4 · 4,8 s</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#135347;background:#d9faee;border-color:#94e6ce" data-play="arch.envol" data-mode="scene"><span>✈</span> Décollage ! <small>Archipel · Bulle cherche le démarreur</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#512590;background:#fff0d4;border-color:#ffc97c" data-play="arch.depart" data-mode="scene"><span>✦</span> Tous à bord ! <small>Archipel · Appuie sur Jouer dans le décor</small> ▶</button>
 <button class="benchLink" style="width:100%;color:#214864;background:#def6fc;border-color:#a6e2ef" data-play="arch.camera" data-mode="scene"><span>☁</span> Au-delà des nuages <small>Archipel · Essai caméra · 4,8 s</small> ▶</button>
 <a class="benchLink" href="#simulations"><span>✦</span> Simulations <small>Calendrier, absences, fêtes et souvenirs</small> →</a>
 <div class="heading"><h2>Accès rapides</h2><a href="#catalogue">Tout le catalogue ${icon(13)}</a></div>
 <div class="tiles">${[[1,'L’île','19 scènes d’hésitation','<img src="ile.webp" alt="">'],[2,'Les surprises','26 retours du joueur','<img src="concert.webp" alt="">'],[4,'Le dressing','13 tenues','<img src="hiver0.webp" alt=""><img src="hiver1.webp" alt="">'],[3,'Les personnages','Plume, Bulle et Miette','<img src="bubble.webp" alt="">']].map(([i,n,s,p])=>'<a href="#'+(i===2?'surprises':ids[i])+'"><div class="art">'+p+'</div><div class="foot"><strong>'+n+'</strong><small>'+s+'</small>'+icon(13)+'</div></a>').join('')}</div>
 <div class="heading"><h2>À l’affiche</h2><a href="#ile">Les 19 scènes ${icon(13)}</a></div>
 ${listing(['ile.transfer','ile.fish','ile.trampoline'].map(id=>sceneRows.find(r=>r[5].id===id)))}`
}
function render(){
 discardSimulation();
 let id=location.hash.slice(1),query=norm(search.value),find=!!search.value.trim();
 let i=id==='simulations'?10:['surprises','catalogue','favoris','recents','gestes'].includes(id)?2:Math.max(0,ids.indexOf(id));
 $('nav').querySelectorAll('a').forEach((a,j)=>{if(!find&&i===j)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const specials=['surprises','catalogue','favoris','recents','gestes'];
 if(!find&&specials.includes(id))i=2;
 const title=find?'Résultats de recherche':({simulations:'Simulations',surprises:'Les surprises',catalogue:'Catalogue',favoris:'Mes favoris',recents:'Récemment consulté',gestes:'Gestes et accueil'}[id]||names[i]);
 document.title=title+' · L’Atelier de Miette';
 if(!find&&id==='simulations'){simulationForm();return}
 if(!find&&!i) main.innerHTML=home();
 else if(!find&&i===12) main.innerHTML='<h1>Réglages</h1><p>Ces choix concernent uniquement cette page de l’Atelier.</p><div class="settings"><label><input id="still" type="checkbox"> Réduire les mouvements</label><label><input id="dense" type="checkbox"> Listes compactes</label><button id="reset">Rétablir les réglages</button></div>';
 else if(find||i===1||i===2)gallery(id,find,query,title);
 else main.innerHTML='<div class="heading first"><h1>'+title+'</h1>'+external(links[i],i===11?'Recette':'Ouvrir la démo')+'</div>'+staticList(rows.filter(r=>r[0]===i));
 if(!find&&[10,12].includes(i))main.querySelector('h1').insertAdjacentHTML('afterend','<a class="benchLink" href="#simulations">Ouvrir les simulations →</a>');
 main.querySelectorAll('.portrait').forEach(b=>b.onclick=portrait);
 if($('#clear'))$('#clear').onclick=clear;
 if($('#still')){
 const prefs=['still','dense'];
 prefs.forEach(k=>{const el=$('#'+k);el.checked=document.body.classList.contains(k);el.onchange=()=>document.body.classList.toggle(k,el.checked)});
 $('#reset').onclick=()=>{document.body.classList.remove(...prefs);render();$('#still').focus()}
 }
}
function clear(){resetFilters();search.value='';render();search.focus()}
function navigate(){if(projector.open)projector.close();resetFilters();drawer(false);search.value='';render();window.scrollTo(0,0);main.focus({preventScroll:true})}
window.onhashchange=navigate;
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();navigate()}});
search.oninput=()=>{resetFilters();render();window.scrollTo(0,0)};
document.addEventListener('keydown',e=>{
 if(dialog.open||projector.open)return;
 if(e.key==='Escape'){if(side.classList.contains('open')){$('#shade').click()}else if(search.value)clear()}
 if((e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k'))&&e.target!==search){e.preventDefault();drawer(false);search.focus()}
});
// Initialisation dans galerie.js
function hint(){
 search.placeholder=mobile.matches?'Rechercher…':innerWidth<1180?'Scène, personnage, son…':'Rechercher une scène, un personnage, un son…';
}
hint();
window.addEventListener('resize',hint);
$('#dismiss').onclick=()=>$('#shade').click();
