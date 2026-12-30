'use strict';
round(words,true);
initWardrobe();
scrapbook.checkGold();
friendship.boot();
if(location.hash==='#aide')openGuide();
if(location.hash==='#album')scrapbook.show('demo');
if(location.hash==='#absence'){scrapbook.show('demo');if($('#book').open)absenceAlbum.open()}
if(location.hash==='#rares')scrapbook.show('demo',null,'coffee');
if(location.hash==='#secretes')scrapbook.show('demo',null,null,'caught');
if(location.hash==='#legendaires')scrapbook.show('demo',null,null,null,'revenge');
if(location.hash==='#mythique')scrapbook.show('demo',null,null,null,null,true);
mountHome();

if(laboHost.player){
 mountPlayerOptions();
 $('#bookModes').hidden=true;
 $('#absenceReplay').textContent='▶ Rejouer';
 $('#absenceAll').textContent='Mes découvertes';
 const tip=$('#guideTune');
 if(tip)tip.innerHTML='<strong>À ton goût</strong> · Dans Personnaliser, ouvre Carte, gestes et duo pour régler le lancer, les mots et les vibrations.';
 $('#guideEdition').textContent='Jeu';
 $('#guidePlatform').textContent='GitHub Pages héberge le jeu.'
}else if(laboHost.demo){
 $('#homeLogo span').textContent='Démo';
 $('#prefsTitle').textContent='Démo · Réglages';
 $('#prefs').insertAdjacentHTML('beforeend','<small>Essais séparés de tes parties, pour cet onglet seulement.</small>');
 $('#guideBadge').textContent='Démo';
 $('#trialHead #endTrial').firstChild.nodeValue='Quitter l’essai';
 $('#homeTitle').setAttribute('aria-label','TQuel Genre ? · Démo');
}
