const guide38a=$('#guide')
function offerMigration(n){
 $('#login').hidden=true;$('#migration').hidden=false
 $('#amount').textContent=n+' contenus binaires à transférer · plusieurs copies identiques partageront un fichier.'
}
async function move38a(){
 $('#move').disabled=true
 try{
  let r
  do{
   r=await request(url,{op:'migration'})
   if(!Number.isInteger(r.remaining)||r.remaining&&!r.done)throw Error('Reprise interrompue')
   offerMigration(r.remaining)
  }while(r.remaining)
  location.reload()
 }catch(e){$('#amount').textContent=e.message+' · Les lots déjà transférés sont conservés. Corrige le problème puis relance.';$('#move').disabled=false}
}
function help38a(i=0){
 const names=['Présentation','Raccourcis','Version','Outils']
 const pages=[
 `<div class="hero box"><h2>Un mot, une fiche, tous ses usages</h2>Essaie « siphon » ou MOT-0037 dans la recherche.</div>
 <h3>Retrouver et modifier</h3><p>Choisis la fiche du dictionnaire pour modifier le mot dans tous ses parcours. Pour une seule phrase, ouvre Exemples puis la collection concernée. Clique sur Enregistrer dans MySQL avant de partir.</p>
 <h3>Classer et relire</h3><p>Le Jardin relie une fiche à plusieurs branches. Dans Relecture, choisis À revoir ou À resoumettre au GPTouille et ajoute ta note. L’étoile permet de retrouver la fiche dans Favoris.</p>
 <h3>Studio et Galerie</h3><p>Ouvre un espace depuis la fiche. Au Studio, choisis le micro puis Calibrer. Lis « C’est encore ce foutu siphon qui fuit ! » et arrête. Sélectionne ensuite le texte à lire et enregistre ta prise. Dans la Galerie, importe une image ou un ZIP. Déposer ajoute une proposition. Retenir la rend active. Retire le choix avant d’effacer.</p>
 <p>Les archives 028 permettent de copier un ancien média après vérification du sens. L’édition des parcours et la conversion des besoins restent accessibles dans la 035.</p>`,
 '<p><kbd>F1</kbd> Ouvrir ou fermer cette aide, y compris au Studio et dans la Galerie.</p><p><kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>⌘</kbd> + <kbd>K</kbd> Sélectionner la recherche depuis la page principale.</p><p><kbd>/</kbd> Rechercher hors des champs de saisie.</p><p><kbd>Échap</kbd> Fermer la fenêtre active ou la fiche. Une prise en cours doit être arrêtée.</p><p><kbd>Alt</kbd> + <kbd>←</kbd> Revenir à la page précédente dans le navigateur.</p>',
 `<h3>TQG-PED-038a</h3><p>Interface et API 038a · PHP ${esc(raw?.php)} · MySQL ${esc(raw?.mysql)}</p><p>Dernière référence serveur · ${esc(raw?.ref)}</p><p>${D?.senses.length} fiches · ${D?.books.length} collections · ${raw?.library.length} versions de médias.</p><p>Les fichiers sont privés sur OVH. Les références, crédits et choix sont enregistrés en base.</p>`,
 '<h3>Accès directs</h3><p><a href="../035/#books" target="_blank" rel="noopener">Édition des collections</a> · <a href="../035/#needs" target="_blank" rel="noopener">Besoins lexicaux</a></p><p><a href="../historique028.html" target="_blank" rel="noopener">Archives 028</a> · <a href="../diagnostic/" target="_blank" rel="noopener">Diagnostic historique 010</a></p><h3>Fonctionnement</h3><p>Web Audio traite la voix dans le navigateur. PHP vérifie la session, écrit les fichiers sur OVH et interroge MySQL. En cas d’erreur, relève la référence dans Version ou dans le message affiché avant de recharger.</p><p>Pour une sauvegarde complète, conserve ensemble la base, le répertoire privé medias38a et les bibliothèques antérieures.</p>'
 ]
 guide38a.innerHTML='<div class=row><h2 class=grow id=helpTitle>Aide des Coulisses</h2><button autofocus onclick="guide38a.close()">Fermer ×</button></div><div class=row>'+names.map((n,j)=>'<button aria-pressed="'+(j===i)+'" class="'+(j===i?'primary':'')+'" onclick="help38a('+j+')">'+n+'</button>').join('')+'</div>'+pages[i]
 if(!guide38a.open)guide38a.showModal()
 guide38a.scrollTop=0
}
window.addEventListener('keydown',e=>{
 if(!D)return
 if(e.key==='F1'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)guide38a.open?guide38a.close():help38a();return}
 if(guide38a.open){e.stopImmediatePropagation();return}
 if(e.key==='/'&&!dlg.open&&!$('#atelier').open&&!e.target.matches('input,textarea,select,[contenteditable]')){e.preventDefault();q.focus();q.select()}
},true)
