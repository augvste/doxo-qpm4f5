/* Fonds proposés pour partager un verset en image, rangés par catégorie. Images dans v/bible/partage/<identifiant>.webp, crédits dans v/bible/partage/credits.txt.
   Chaque fond : [identifiant, nom, réglages]. Réglages possibles :
   c : couleur unie ; y : hauteur du cadrage (0 haut, 1 bas) ; credit : crédit obligatoire, écrit sur l'image partagée (ne pas le retirer) ;
   mode : sans mode, image en haut et texte dessous (couleur « bande », sinon celle du livre) ;
     'photo' : plein écran, texte blanc en bas ; 'page' : plein écran, texte centré ; 'cadre' : page entière posée sur un fond flou, texte dans « zone » (gauche, haut, droite, bas, de 0 à 1) ;
     'plaque' : motif plein écran, texte sur une plaque de couleur « plaque » ;
   clair : vrai si le texte doit être blanc (modes page, cadre et plaque) ; voile : assombrit le fond (0 à 1). */
BIBLE.fondsPartage = [
  { id: 'couleurs', nom: 'Couleurs', f: [['livre', 'Couleur du livre', {}], ['nuit', 'Noir', { c: '#101011' }], ['creme', 'Crème', { c: '#f5ecdc' }]] },
  { id: 'icones', nom: 'Icônes', f: [
    ['nativite', 'Nativité', { y: .5 }], ['nativite-roumaine', 'Nativité', { y: .55, credit: 'Nativité, icône roumaine, Pschemp, CC BY-SA 3.0, recadré' }],
    ['bapteme', 'Baptême du Christ', { y: .4 }],
    ['semeur-fikos', 'Parabole du semeur', { y: .5, credit: 'The parable of the sower, Fikos, recadré' }],
    ['transfiguration', 'Transfiguration', { y: 0 }],
    ['lazare', 'Résurrection de Lazare', { y: .55 }],
    ['entree', 'Entrée à Jérusalem', { y: .5 }], ['cene', 'Cène', { y: .55 }],
    ['crucifixion', 'Crucifixion', { y: .1 }],
    ['deposition-bakolas', 'Déposition de la Croix', { y: .45, credit: 'Deposition, Christos Bakolas, CC BY-SA 4.0, recadré' }],
    ['femmes', 'Femmes au tombeau', { y: .75 }],
    ['anastasis', 'Descente aux enfers', { y: .15 }],
    ['thomas', 'Assurance de Thomas', { y: .55 }]] },
  { id: 'mosaiques', nom: 'Mosaïques', f: [
    ['mosaique-01', 'Croix et étoiles', { y: .45, bande: '#101d42' }], ['mosaique-02', 'Rosaces', { mode: 'plaque', plaque: '#1c1746', clair: true }],
    ['mosaique-03', 'Voûte dorée', { y: .45, bande: '#3a2a0e' }], ['mosaique-04', 'Paon et grenades', { y: .45, bande: '#1d3a2e' }],
    ['mosaique-05', 'Tesselles', { mode: 'plaque', plaque: '#17131c', clair: true }], ['mosaique-06', 'Ciel bleu', { mode: 'plaque', plaque: '#18265e', clair: true }],
    ['mosaique-07', 'Étoiles de marbre', { mode: 'plaque', plaque: '#3b1418', clair: true }], ['mosaique-08', 'Paon', { y: .3, bande: '#2b1420' }],
    ['mosaique-09', 'Fleurs sur fond bleu', { mode: 'plaque', plaque: '#122a5c', clair: true }]] },
  { id: 'parchemins', nom: 'Parchemins', f: [
    ['parchemin-01', 'Parchemin clair', { mode: 'page' }], ['parchemin-02', 'Parchemin doré', { mode: 'page' }], ['parchemin-03', 'Parchemin sombre', { mode: 'page', clair: true, voile: .5 }],
    ['parchemin-04', 'Papier blanc', { mode: 'page' }], ['parchemin-05', 'Papier ivoire', { mode: 'page' }], ['parchemin-06', 'Vélin', { mode: 'page' }]] },
  { id: 'liturgie', nom: 'Liturgie', f: [
    ['liturgie-01', 'Cierges', { mode: 'photo' }], ['liturgie-02', 'Veilleuse', { mode: 'photo', x: .72 }], ['liturgie-03', 'Lumière dans l’église', { mode: 'photo' }],
    ['liturgie-04', 'Iconostase', { mode: 'photo' }], ['liturgie-05', 'Encensoir', { mode: 'photo', x: .42 }], ['liturgie-06', 'Rayon de lumière', { mode: 'photo' }]] },
  { id: 'nature', nom: 'Nature', f: [
    ['nature-01', 'Brume du matin', { mode: 'page' }], ['nature-02', 'Lever du soleil', { mode: 'page' }], ['nature-03', 'Forêt dorée', { mode: 'photo' }],
    ['nature-04', 'Collines', { mode: 'photo' }], ['nature-05', 'Nuages', { mode: 'photo' }], ['nature-06', 'Lac de montagne', { mode: 'photo' }]] }
];
