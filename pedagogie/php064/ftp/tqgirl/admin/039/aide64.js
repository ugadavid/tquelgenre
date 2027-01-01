const guide38a=$('#guide')
function help38a(i=0){
 const names=['Présentation','Raccourcis','Version','Outils']
 const pages=[
 `<div class="hero box"><h2>Un mot, une fiche, toutes ses cartes</h2>Essaie « siphon » ou MOT-0037 dans la recherche.</div>
 <p>Violet pour la bibliothèque, bleu pour le groupe, turquoise pour la collection, orange pour l’étape, rose pour la carte et jaune pour la fiche. Le code identifie l’objet même si son rang change. Clique sur un parent dans le fil d’Ariane pour le retrouver.</p><details><summary>Guide de la Bibliothèque</summary><h2>Bibliothèque</h2><h3>Explorer</h3>Les collections avec étapes apparaissent en premier. Recherche par code (COL-1306 ou 13.06). Ouvre une vignette puis une étape. Titres des groupes, collections et étapes limités à 64 caractères, préfixe de copie compris. Retour conserve ta recherche.<h3>Tester</h3>Un seul tirage par sens. Une étape privilégie son propre exemple. Aucun score sauvegardé.<h3>Corriger</h3>Le bouton Corriger modifie une seule phrase en base après validation. Fermer abandonne le brouillon. Crée une collection puis une étape, ajoute des sens avec leurs exemples. Une fiche sans illustration est hors jeu. Chaque collection appartient à zéro ou un groupe. Utilise Changer de groupe pour la déplacer ou la détacher. Supprimer un groupe conserve ses collections. Les flèches enregistrent immédiatement chaque déplacement. Les suppressions confirmées sont définitives.<h3>Dépanner</h3>Actualise pour relire MySQL. Si la session expire, copie ta phrase avant de te reconnecter. Note la référence en cas d’erreur.</details><h3>Retrouver et modifier</h3><p>Choisis la fiche du dictionnaire pour modifier le mot dans toutes ses collections. Pour une seule phrase, ouvre Exemples puis la collection concernée. Clique sur Enregistrer dans MySQL avant de partir.</p>
 <h3>Relire</h3><p>Active 👀 À relire, ajoute une note facultative de 64 caractères et enregistre. Le menu À relire rassemble les fiches cochées. Décocher conserve la note. L’étoile permet de retrouver la fiche dans Favoris.</p>
 <h3>Comparer et archiver</h3><p>Enregistre ou importe un WAV. Compare les deux formes d’onde et les deux écoutes. Le gain et les silences se règlent avant le dépôt. Choisis le brut, le rendu ou la copie vérifiée du brut sur ZI avant envoi du rendu. Un seul WAV reste actif par sens.</p>
 <h3>Studio et Galerie</h3><p>Choisis le micro puis Calibrer. Lis le nom avec un article admis, même si les deux genres sont possibles. Réutilise un son pour un autre sens de même graphie et de mêmes genres. Remplacer un son partagé modifie tous les sens indiqués. Détacher retire le lien de la seule fiche ouverte et efface le fichier au dernier lien. La Galerie gère les illustrations carte par carte.</p>
 <p>Les archives privées permettent de copier un ancien média après vérification du sens. Dans Groupes, ouvre la Bibliothèque pour créer un groupe ou déplacer une collection. Une collection peut rester sans groupe.</p>`,
 '<p><kbd>F1</kbd> Ouvrir ou fermer cette aide, y compris au Studio et dans la Galerie.</p><p><kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>⌘</kbd> + <kbd>K</kbd> Sélectionner la recherche depuis la page principale.</p><p><kbd>/</kbd> Rechercher hors des champs de saisie.</p><p><kbd>Échap</kbd> Fermer la fenêtre active ou la fiche. Une prise en cours doit être arrêtée.</p><p><kbd>Alt</kbd> + <kbd>←</kbd> Revenir à la page précédente dans le navigateur.</p>',
 `<h3>TQG-PED-064</h3><p>Interface 039 · Édition intégrée · PHP ${esc(raw?.php)} · MySQL ${esc(raw?.mysql)}</p><p>Dernière référence serveur · ${esc(raw?.ref)}</p><p>${D?.senses.length} fiches · ${D?.books.length} collections · ${new Set(raw?.library.map(x=>x.id)).size} sons distincts.</p><p>Les fichiers sont privés sur OVH. Les références, crédits et choix sont enregistrés en base.</p>`,
 '<h3>Accès directs</h3><p><a href="#edition/books" target="_blank" rel="noopener">Édition des collections</a> · <a href="#edition/lex" target="_blank" rel="noopener">Dictionnaire</a></p><p><a href="../diagnostic/" target="_blank" rel="noopener">Diagnostic</a></p><h3>Fonctionnement</h3><p>Web Audio traite la voix dans le navigateur. PHP vérifie la session, écrit les fichiers sur OVH et interroge MySQL. En cas d’erreur, relève la référence dans Version ou dans le message affiché avant de recharger.</p><p>Pour une sauvegarde complète, conserve ensemble la base, les répertoires privés sons et images33 et les bibliothèques antérieures.</p>'
 ]
 guide38a.innerHTML='<div class=row><h2 class=grow id=helpTitle>Aide des Coulisses</h2><button autofocus onclick="guide38a.close()">Fermer ×</button></div><div class=row>'+names.map((n,j)=>'<button aria-pressed="'+(j===i)+'" class="'+(j===i?'primary':'')+'" onclick="help38a('+j+')">'+n+'</button>').join('')+'</div>'+pages[i]
 if(!guide38a.open)guide38a.showModal()
 guide38a.scrollTop=0
}
window.addEventListener('keydown',e=>{
 if(!D||editor62.modalOpen())return
 if(e.key==='F1'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)guide38a.open?guide38a.close():help38a();return}
 if(guide38a.open){e.stopImmediatePropagation();return}
 if(e.composedPath()[0].matches?.('input,textarea,select'))return
 if(e.key==='/'&&!dlg.open&&!$('#atelier').open&&!e.target.matches('input,textarea,select,[contenteditable]')){e.preventDefault();q.focus();q.select()}
},true)


