/* La Bible de Doxologie : structure commune à tous les livres.

   Trois natures de contenu, jamais mélangées, chacune dans son fichier :
     écriture     bible/textes-<livre>.js     le texte biblique seul, par langue
     éditorial    bible/edition-<livre>.js    titres, résumés, intertitres, présentation (rédigés par Doxologie)
     tradition    bible/introductions.js      vies, introductions, arguments et sommaires anciens de l'Évangile et de l'Apôtre,
                                              fabriqué par outils/bible-introductions.py à partir de outils/sources/

   Tous les livres existent déjà en français (bible/fr/, voir la fin de ce fichier). Pour en enrichir un : créer ses fichiers
   (l'édition est facultative) et l'inscrire dans BIBLE.livres. Tout livre inscrit devient lisible ; ce qui manque n'est simplement pas affiché. */
window.BIBLE = {
  /* chaque texte affiché renvoie à une source : nature, auteur, édition, traducteur, droits */
  sources: {
    segond1910: { nature: 'ecriture', langue: 'fr', titre: 'Traduction Louis Segond, révision de 1910', droits: 'Domaine public', url: 'https://api.getbible.net/v2/ls1910/40.json' },
    byzantin: { nature: 'ecriture', langue: 'grc', titre: 'Texte grec byzantin', auteur: 'M. A. Robinson et W. G. Pierpont', edition: 'édition de 2018', droits: 'Domaine public', url: 'https://github.com/byztxt/byzantine-majority-text' },
    vulgate: { nature: 'ecriture', langue: 'la', titre: 'Vulgate clémentine', droits: 'Domaine public', url: 'https://api.getbible.net/v2/vulgate/40.json' },
    elisabeth: { nature: 'ecriture', langue: 'cu', titre: 'Bible slavonne d’Élisabeth', edition: '1757, en caractères civils', droits: 'Domaine public', url: 'https://api.getbible.net/v2/csielizabeth/40.json' },
    web: { nature: 'ecriture', langue: 'en', titre: 'World English Bible', droits: 'Domaine public', url: 'https://api.getbible.net/v2/web/40.json' },
    brenton: { nature: 'ecriture', langue: 'en', titre: 'The Septuagint, translated by Sir Lancelot C. L. Brenton', edition: 'London, 1851; verses numbered as in the French text of the app', droits: 'Public domain', url: 'https://ebible.org/details.php?id=eng-Brenton' },
    webc: { nature: 'ecriture', langue: 'en', titre: 'World English Bible (Classic)', edition: 'eBible.org, 2020 stable text; verses numbered as in the French text of the app', droits: 'Public domain', url: 'https://ebible.org/details.php?id=eng-web' },
    gray: { nature: 'ecriture', langue: 'en', titre: 'The Psalms of Solomon, translated by G. Buchanan Gray', edition: 'in R. H. Charles, The Apocrypha and Pseudepigrapha of the Old Testament, Oxford, 1913', statut: 'transcribed from a scan, to be proofread', droits: 'Public domain', url: 'https://archive.org/details/Charles_The-Apocrypha-of-the-Old-Testament-vol-2_1913' },
    giguet: { nature: 'ecriture', langue: 'fr', titre: 'Septante traduite par Pierre Giguet', edition: 'Paris, 1872, d’après Wikisource', droits: 'Domaine public', url: 'https://fr.wikisource.org/wiki/Traduction_de_la_Septante_et_du_Nouveau_Testament' },
    viteau: { nature: 'ecriture', langue: 'fr', titre: 'Les Psaumes de Salomon, traduction de Joseph Viteau', edition: 'Paris, 1911', statut: 'relevé sur une numérisation, à relire', droits: 'Domaine public', url: 'https://archive.org/details/lespsaumesdesalo00martuoft' },
    libre: { nature: 'ecriture', langue: 'fr', titre: 'Sainte Bible libre pour le monde', edition: 'traduction moderne en cours de révision', statut: 'provisoire', droits: 'Domaine public', url: 'https://ebible.org/details.php?id=frasbl' },
    manasse: { nature: 'ecriture', langue: 'fr', titre: 'Prière de Manassé, traduite du grec par la rédaction de Doxologie', statut: 'à relire' },
    slavon: { nature: 'tradition', titre: 'Vies, introductions et sommaires de l’Évangile et de l’Apôtre liturgiques', edition: 'textes slavons publiés sur svetosavlje.org', traduction: 'Traduits du slavon d’Église' },
    andre: { nature: 'tradition', titre: 'Commentaire de l’Apocalypse : avant-propos et titres des chapitres', auteur: 'Saint André de Césarée', traduction: 'Traduits de la version russe de 1884', statut: 'à relire sur le grec' },
    athanase: { nature: 'tradition', titre: 'Synopse de la sainte Écriture, attribuée à saint Athanase d’Alexandrie', edition: 'attribution traditionnelle, non retenue par la critique moderne', traduction: 'Traduite de la version russe publiée sur azbyka.ru' },
    chrysostome: { nature: 'tradition', titre: 'Synopse de l’Ancien Testament, attribuée à saint Jean Chrysostome', edition: 'attribution traditionnelle, non retenue par la critique moderne', traduction: 'Traduite de la version russe publiée sur azbyka.ru' },
    doxologie: { nature: 'editorial', titre: 'Titres des chapitres et intertitres', auteur: 'Rédaction de Doxologie', statut: 'à relire' }
  },
  /* chapitres : nombre de chapitres lisibles ; fichier : texte chargé seulement quand on ouvre le livre */
  livres: {
    jean: { chapitres: 21, fichier: 'bible/fr/jean.js?v=1', textes: ['segond1910'] },
    matthieu: { chapitres: 28, fichier: 'bible/textes-matthieu.js?v=1', textes: ['segond1910', 'byzantin', 'vulgate', 'elisabeth', 'web'] }
  },
  /* tous les autres livres : bible/fr/<livre>.js, français seul, fabriqués par outils/bible-complete.py.
     Ancien Testament : Giguet (Septante) ; Nouveau : Segond 1910 ; exceptions ci-dessous */
  versionFr: 2, versionEn: 1, /* versionEn : bible/en/, fabriqué par outils/bible-anglais.py */
  sourceFr: { psautier: ['giguet', 'libre'], /* libre : psaume 151 */ '1esdras': 'libre', '3maccabees': 'libre', '4maccabees': 'libre', psaumesdesalomon: 'viteau', prieredemanasse: 'manasse' },
  textes: {}, edition: {}
};
