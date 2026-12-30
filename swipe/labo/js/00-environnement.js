'use strict';
// L’Atelier embarqué remplace ce seul fichier. Les anciennes adresses
// d’essai gardent leurs panneaux, avec des données propres à l’onglet.
const laboHost=(()=>{
 const legacy=['labo','surprise','sans-faute','album','rares','secretes','legendaires','mythique',
  'hesitation','absence','complices','surprises','vitre','bascule','polices','cartes'];
 const demo=new URLSearchParams(location.search).get('demo')==='1'||legacy.includes(location.hash.slice(1));
 document.documentElement.dataset.interface=demo?'demo':'jeu';
 if(demo)document.title='TQuel Genre ? · Démo MBolo';
 return Object.freeze({player:!demo,demo})
})();
