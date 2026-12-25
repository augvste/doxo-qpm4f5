/* Évangile selon saint Matthieu : contenu ÉDITORIAL (nature : editorial, source : doxologie).
   Titres, intertitres et « Son Évangile » rédigés par Doxologie. Les phrases sous les titres viennent du
   sommaire traditionnel (bible/introductions.js). Ne pas attribuer nos textes aux Pères. */
BIBLE.edition.matthieu = {
  source: 'doxologie',
  titre: 'Évangile selon', nom: 'saint Matthieu',
  icone: { src: 'v/bible/matthieu-hilandar.webp', credit: 'Icône de la Déisis, monastère de Hilandar (mont Athos), XIVᵉ siècle', droits: 'CC0, Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:The_Apostle_Matthew.jpg' },
  chapeau: 'L’Évangile du Messie promis, Emmanuel, « Dieu avec nous ».',
  livre: {
    titre: 'Son Évangile',
    p: [
      'Matthieu s’adresse d’abord à des croyants venus du judaïsme. Dès la première ligne, il présente Jésus comme fils de David et fils d’Abraham, et il montre à chaque étape comment les Écritures s’accomplissent en lui.',
      'Cinq grands discours rythment le récit : le Sermon sur la montagne, l’envoi des Apôtres, les paraboles du Royaume, la vie de la communauté et la venue du Fils de l’homme. Matthieu est aussi le seul évangéliste à employer le mot « Église ».',
      'Le livre s’ouvre sur le nom d’Emmanuel, « Dieu avec nous », et se referme sur la promesse du Ressuscité : « Je suis avec vous tous les jours, jusqu’à la fin du monde ». Dans l’Église orthodoxe, sa lecture commence au lendemain de la Pentecôte.'
    ],
    refs: 'Matthieu 1, 1 et 23 ; 5–7 ; 10 ; 13 ; 16, 18 ; 18 ; 24–25 ; 28, 20'
  },
  parties: [[1, 'La naissance du Messie'], [3, 'Le début de la prédication'], [5, 'Le Sermon sur la montagne'], [8, 'Les miracles et l’envoi des Apôtres'], [11, 'Les mystères du Royaume'], [14, 'La foi des disciples'], [19, 'La montée à Jérusalem'], [26, 'La Passion et la Résurrection']],
  /* t : titre ; r : résumé ; sections : [verset où commence le passage, intertitre] */
  chapitres: {
    1: { t: 'La généalogie et la Nativité', sections: [[1, 'La généalogie du Christ'], [18, 'L’annonce faite à Joseph']] },
    2: { t: 'L’adoration des mages', sections: [[1, 'Les mages venus d’Orient'], [13, 'La fuite en Égypte'], [16, 'Le massacre des Innocents'], [19, 'Le retour à Nazareth']] },
    3: { t: 'Le Baptême du Seigneur', sections: [[1, 'La prédication du Précurseur'], [13, 'Le Baptême au Jourdain']] },
    4: { t: 'La tentation et les premiers disciples', sections: [[1, 'La tentation au désert'], [12, 'La lumière se lève en Galilée'], [18, 'L’appel des premiers disciples'], [23, 'Il enseigne et guérit']] },
    5: { t: 'Les Béatitudes', sections: [[1, 'Les Béatitudes'], [13, 'Le sel et la lumière'], [17, 'L’accomplissement de la Loi'], [21, 'La colère et la réconciliation'], [27, 'La pureté du cœur'], [33, 'La vérité des paroles'], [38, 'L’amour des ennemis']] },
    6: { t: 'Le Notre Père', sections: [[1, 'L’aumône'], [5, 'La prière'], [16, 'Le jeûne'], [19, 'Le trésor dans le ciel'], [25, 'La confiance en la Providence']] },
    7: { t: 'La porte étroite', sections: [[1, 'Ne pas juger'], [7, 'Demander, chercher, frapper'], [13, 'Les deux chemins'], [15, 'L’arbre et ses fruits'], [24, 'La maison bâtie sur le roc']] },
    8: { t: 'Les premières guérisons', sections: [[1, 'Le lépreux'], [5, 'Le centurion de Capernaüm'], [14, 'La belle-mère de Pierre'], [18, 'Suivre le Christ'], [23, 'La tempête apaisée'], [28, 'Les démoniaques des Gadaréniens']] },
    9: { t: 'L’appel de Matthieu', sections: [[1, 'Le paralytique pardonné'], [9, 'L’appel de Matthieu'], [14, 'Le vin nouveau'], [18, 'La fille du chef et la femme malade'], [27, 'Les deux aveugles et le muet'], [35, 'La moisson est grande']] },
    10: { t: 'L’envoi des douze Apôtres', sections: [[1, 'Les noms des Douze'], [5, 'L’envoi en mission'], [16, 'Les persécutions annoncées'], [26, 'Ne pas craindre'], [34, 'Prendre sa croix'], [40, 'Accueillir les envoyés']] },
    11: { t: 'Le joug doux et léger', sections: [[1, 'La question de Jean'], [7, 'Le témoignage rendu à Jean'], [20, 'Les villes impénitentes'], [25, 'Le repos des âmes']] },
    12: { t: 'Le maître du sabbat', sections: [[1, 'Les épis arrachés'], [9, 'L’homme à la main sèche'], [15, 'Le serviteur choisi de Dieu'], [22, 'Le blasphème contre l’Esprit'], [38, 'Le signe de Jonas'], [43, 'Le retour de l’esprit impur'], [46, 'La vraie famille du Christ']] },
    13: { t: 'Les paraboles du Royaume', sections: [[1, 'Le semeur'], [10, 'Pourquoi des paraboles'], [18, 'Le semeur expliqué'], [24, 'L’ivraie'], [31, 'Le grain de sénevé et le levain'], [36, 'L’ivraie expliquée'], [44, 'Le trésor, la perle et le filet'], [53, 'Le Christ rejeté dans sa patrie']] },
    14: { t: 'La multiplication des pains', sections: [[1, 'La mort de Jean-Baptiste'], [13, 'Les cinq pains et les deux poissons'], [22, 'La marche sur les eaux'], [34, 'Les malades de Génésareth']] },
    15: { t: 'La foi de la Cananéenne', sections: [[1, 'La tradition des anciens'], [10, 'Ce qui souille l’homme'], [21, 'La Cananéenne'], [29, 'La seconde multiplication des pains']] },
    16: { t: 'La confession de Pierre', sections: [[1, 'Les signes des temps'], [5, 'Le levain des pharisiens'], [13, 'La confession de Pierre'], [21, 'La Passion annoncée'], [24, 'Porter sa croix']] },
    17: { t: 'La Transfiguration', sections: [[1, 'La gloire sur la montagne'], [14, 'La guérison de l’enfant lunatique'], [22, 'La Passion annoncée de nouveau'], [24, 'L’impôt du temple']] },
    18: { t: 'Le pardon entre frères', sections: [[1, 'Le plus grand dans le Royaume'], [6, 'Le scandale'], [12, 'La brebis perdue'], [15, 'La correction fraternelle'], [21, 'Le serviteur impitoyable']] },
    19: { t: 'Le mariage et les richesses', sections: [[1, 'Le mariage et la continence'], [13, 'Les petits enfants'], [16, 'Le jeune homme riche'], [27, 'La récompense des disciples']] },
    20: { t: 'Les ouvriers de la onzième heure', sections: [[1, 'Les ouvriers de la vigne'], [17, 'La Passion annoncée une troisième fois'], [20, 'La demande des fils de Zébédée'], [29, 'Les deux aveugles de Jéricho']] },
    21: { t: 'L’entrée à Jérusalem', sections: [[1, 'L’entrée du Roi'], [12, 'Les vendeurs chassés du temple'], [18, 'Le figuier stérile'], [23, 'L’autorité du Christ'], [28, 'Les deux fils'], [33, 'Les vignerons homicides']] },
    22: { t: 'Le festin des noces', sections: [[1, 'Les invités aux noces'], [15, 'Le tribut à César'], [23, 'Le Dieu des vivants'], [34, 'Le plus grand commandement'], [41, 'Le Seigneur de David']] },
    23: { t: 'Les scribes et les pharisiens', sections: [[1, 'Ils disent et ne font pas'], [13, 'Les reproches du Seigneur'], [37, 'La plainte sur Jérusalem']] },
    24: { t: 'L’avènement du Fils de l’homme', sections: [[1, 'La ruine du temple annoncée'], [3, 'Le commencement des douleurs'], [15, 'La grande détresse'], [29, 'La venue du Fils de l’homme'], [36, 'Veiller']] },
    25: { t: 'Le Jugement dernier', sections: [[1, 'Les dix vierges'], [14, 'Les talents'], [31, 'Le Jugement des nations']] },
    26: { t: 'La Cène et Gethsémané', sections: [[1, 'Le complot'], [6, 'L’onction à Béthanie'], [14, 'La trahison de Judas'], [17, 'La Cène'], [30, 'Le reniement annoncé'], [36, 'La prière à Gethsémané'], [47, 'L’arrestation'], [57, 'Devant le sanhédrin'], [69, 'Le reniement de Pierre']] },
    27: { t: 'La Crucifixion', sections: [[1, 'La fin de Judas'], [11, 'Devant Pilate'], [27, 'Le couronnement d’épines'], [32, 'La mise en croix'], [45, 'La mort du Seigneur'], [57, 'La mise au tombeau'], [62, 'La garde du sépulcre']] },
    28: { t: 'La Résurrection', sections: [[1, 'Les femmes au tombeau'], [11, 'Le rapport des gardes'], [16, 'L’envoi des disciples']] }
  }
};
