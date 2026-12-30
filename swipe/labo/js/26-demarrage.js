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
