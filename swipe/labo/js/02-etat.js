'use strict';
const $=s=>document.querySelector(s), card=$('#card'), deck=$('#deck'), field=$('#field'), lanes=[$('#fem'),$('#mas')], modal=$('#modal'), panel=$('#panel'), face=$('#face'), effects=$('#effects'), motion=matchMedia('(prefers-reduced-motion: reduce)');
const pictures=["assets/illustrations/eclair-8d2bf85a8b.webp","assets/illustrations/valise-288dd7f103.webp","assets/illustrations/soleil-401cb774ca.webp","assets/illustrations/fusee-9be85911c4.webp","assets/illustrations/etoile-8e735efdcc.webp","assets/illustrations/arbre-0aa2f8d914.webp","assets/illustrations/cle-2b0260eee7.webp","assets/illustrations/velo-80a4d10f79.webp","assets/illustrations/guitare-7febb5d5df.webp","assets/illustrations/nuage-2de55cfc78.webp","assets/illustrations/coeur-893cf21b87.webp","assets/illustrations/banane-99409e0393.webp","assets/illustrations/chapeau-412af29b47.webp","assets/illustrations/pomme-d0ff643530.webp","assets/illustrations/parapluie-545dddeb82.webp","assets/illustrations/fleur-8f9f416167.webp"];
const words=[
 ['éclair',1,'Un éclair illumine le ciel.','On dit aussi « un éclair au chocolat ». Même au dessert, le mot reste masculin !'],
 ['valise',0,'Je prépare ma valise pour le voyage.','Essaie « une petite valise ». Le mot « petite » te fait entendre le féminin.'],
 ['soleil',1,'Le soleil se lève derrière les montagnes.','On dit « un beau soleil ». Tu peux retenir le duo « le soleil, la lune ».'],
 ['fusée',0,'Une fusée décolle dans la nuit.','Beaucoup de noms en -ée sont féminins, comme « une fusée » et « une idée ». Il existe aussi « un musée » !'],
 ['étoile',0,'Une étoile brille dans le ciel.','Dans « l’étoile », on ne voit pas le genre. Avec « une étoile filante », on l’entend.'],
 ['arbre',1,'Un grand arbre pousse dans le jardin.','Dans « l’arbre », le genre est caché. Passe à « un arbre » pour le retrouver.'],
 ['clé',0,'J’ai laissé la clé sur la table.','« Clé » et « clef » sont deux écritures du même mot. Les deux sont féminines.'],
 ['vélo',1,'Je vais au marché à vélo.','Deux mots pour le même objet, deux genres différents ! Un vélo, une bicyclette.'],
 ['guitare',0,'Elle joue de la guitare.','Retiens « de la guitare », comme « de la flûte ». Pour le piano, on dit « du piano ».'],
 ['nuage',1,'Un nuage passe devant le soleil.','Beaucoup de noms en -age sont masculins, comme « un nuage » ou « un voyage ». Attention à « une plage » !'],
 ['cœur',1,'Le cœur de MBolo bat très vite.','Pense à l’expression « avoir un grand cœur ».'],
 ['banane',0,'Une banane suffit pour le goûter.','On dit « une banane bien mûre ». Le mot « mûre » s’accorde avec « banane ».'],
 ['chapeau',1,'Mon chapeau s’envole avec le vent.','Retiens ensemble « un chapeau », « un bateau » et « un gâteau ».'],
 ['pomme',0,'Je croque dans une pomme verte.','« Une pomme » et « une pomme de terre » sont toutes les deux féminines.'],
 ['parapluie',1,'Prends ton parapluie, il pleut !','On dit « la pluie », mais « le parapluie ». Le genre change avec le mot composé.'],
 ['fleur',0,'Une fleur pousse sur le balcon.','On dit « une jolie fleur ». Le mot « fleur » est féminin, comme « couleur ».']
].map(([word,gender,example,tip],id)=>({word,gender,example,tip,id,full:(gender?'un ':'une ')+word}));
const ui={image:false,phase:'ready',items:[],idx:0,log:[],drag:null,yes:0,no:0,finished:false,fromLog:false,trial:false,flight:null};
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const current=()=>ui.items[ui.idx], clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function mix(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function nameButton(b,label){b.title=label;b.setAttribute('aria-label',label)}
const guide=$('#guide');
const app=$('#app'), prefs=$('#prefs'), settingsKey='tquelgenre.swipe.labo.prefs.v1';
