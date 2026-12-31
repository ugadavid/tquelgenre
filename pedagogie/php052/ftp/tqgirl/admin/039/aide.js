const guide38a=$('#guide')
function help38a(i=0){
 const names=['Présentation','Raccourcis','Version','Outils']
 const pages=[
 `<div class="hero box"><h2>Un mot, une fiche, toutes ses cartes</h2>Essaie « siphon » ou MOT-0037 dans la recherche.</div>
 <h3>Retrouver et modifier</h3><p>Choisis la fiche du dictionnaire pour modifier le mot dans toutes ses collections. Pour une seule phrase, ouvre Exemples puis la collection concernée. Clique sur Enregistrer dans MySQL avant de partir.</p>
 <h3>Classer et relire</h3><p>Le Jardin relie une fiche à plusieurs branches. Active 👀 À relire, ajoute une note facultative de 64 caractères et enregistre. Le menu À relire rassemble les fiches cochées. Décocher conserve la note. L’étoile permet de retrouver la fiche dans Favoris.</p>
 <h3>Comparer et archiver</h3><p>Enregistre ou importe un WAV. Compare les deux formes d’onde et les deux écoutes. Le gain et les silences se règlent avant le dépôt. Choisis le brut, le rendu ou la copie vérifiée du brut sur ZI avant envoi du rendu. Un seul WAV reste actif par sens.</p>
 <h3>Studio et Galerie</h3><p>Choisis le micro puis Calibrer. Lis le nom avec un article admis, même si les deux genres sont possibles. Réutilise un son pour un autre sens de même graphie et de mêmes genres. Remplacer un son partagé modifie tous les sens indiqués. Détacher retire le lien de la seule fiche ouverte et efface le fichier au dernier lien. La Galerie gère les illustrations carte par carte.</p>
 <p>Les archives privées permettent de copier un ancien média après vérification du sens. Dans Groupes, ouvre la gestion 035 pour créer un groupe ou déplacer une collection. Une collection peut rester sans groupe. Le Jardin conserve le classement transversal.</p>`,
 '<p><kbd>F1</kbd> Ouvrir ou fermer cette aide, y compris au Studio et dans la Galerie.</p><p><kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>⌘</kbd> + <kbd>K</kbd> Sélectionner la recherche depuis la page principale.</p><p><kbd>/</kbd> Rechercher hors des champs de saisie.</p><p><kbd>Échap</kbd> Fermer la fenêtre active ou la fiche. Une prise en cours doit être arrêtée.</p><p><kbd>Alt</kbd> + <kbd>←</kbd> Revenir à la page précédente dans le navigateur.</p>',
 `<h3>TQG-PED-052</h3><p>Interface 039 · API 038a · PHP ${esc(raw?.php)} · MySQL ${esc(raw?.mysql)}</p><p>Dernière référence serveur · ${esc(raw?.ref)}</p><p>${D?.senses.length} fiches · ${D?.books.length} collections · ${new Set(raw?.library.map(x=>x.id)).size} sons distincts.</p><p>Les fichiers sont privés sur OVH. Les références, crédits et choix sont enregistrés en base.</p>`,
 '<h3>Accès directs</h3><p><a href="../035/#books" target="_blank" rel="noopener">Édition des collections</a> · <a href="../035/#lex" target="_blank" rel="noopener">Dictionnaire</a></p><p><a href="../diagnostic/" target="_blank" rel="noopener">Diagnostic</a></p><h3>Fonctionnement</h3><p>Web Audio traite la voix dans le navigateur. PHP vérifie la session, écrit les fichiers sur OVH et interroge MySQL. En cas d’erreur, relève la référence dans Version ou dans le message affiché avant de recharger.</p><p>Pour une sauvegarde complète, conserve ensemble la base, les répertoires privés sons et images33 et les bibliothèques antérieures.</p>'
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

