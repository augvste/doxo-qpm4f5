/* Intertitres placés dans le texte : contenu ÉDITORIAL, rédigé par Doxologie (à relire), jamais attribué à un saint.
   Matthieu a les siens dans edition-matthieu.js ; ce fichier complète tout le reste du Nouveau Testament.
   Une ligne par chapitre : « chapitre: verset Titre | verset Titre… ». Un intertitre placé au verset 1 et identique au titre du chapitre n'est pas affiché. */
(() => {
const T = {
marc: `
1: 1 La prédication de Jean-Baptiste | 9 Le Baptême du Seigneur | 12 La tentation au désert | 14 Les premiers disciples | 21 Un possédé guéri à la synagogue | 29 La belle-mère de Pierre | 35 La prière dans un lieu désert | 40 Le lépreux
2: 1 Le paralytique pardonné | 13 L’appel de Lévi | 18 Le jeûne et l’Époux | 23 Les épis arrachés le jour du sabbat
3: 1 La main desséchée | 7 La foule au bord de la mer | 13 Le choix des Douze | 20 Le blasphème contre l’Esprit | 31 La vraie famille du Christ
4: 1 Le semeur | 10 Pourquoi des paraboles | 13 Le semeur expliqué | 21 La lampe et la mesure | 26 La semence qui pousse d’elle-même | 30 Le grain de sénevé | 35 La tempête apaisée
5: 1 Le possédé des Gadaréniens | 21 La prière de Jaïre | 25 La femme au flux de sang | 35 La fille de Jaïre ressuscitée
6: 1 Le Christ rejeté dans sa patrie | 7 L’envoi des Douze | 14 La mort de Jean-Baptiste | 30 La multiplication des pains | 45 La marche sur les eaux | 53 Les malades de Génésareth
7: 1 La tradition des anciens | 14 Ce qui souille l’homme | 24 La foi de la Syrophénicienne | 31 Le sourd-muet
8: 1 Les sept pains | 11 Un signe refusé | 14 Le levain des pharisiens | 22 L’aveugle de Bethsaïda | 27 La confession de Pierre | 31 La Passion annoncée | 34 Porter sa croix
9: 2 La Transfiguration | 14 L’enfant possédé | 30 La Passion annoncée de nouveau | 33 Le plus grand | 38 Celui qui n’est pas contre nous | 42 Fuir le scandale
10: 1 Le mariage | 13 Les petits enfants | 17 L’homme riche | 32 La Passion annoncée une troisième fois | 35 La demande de Jacques et de Jean | 46 Bartimée l’aveugle
11: 1 L’entrée à Jérusalem | 12 Le figuier stérile | 15 Les vendeurs chassés du Temple | 20 La foi et la prière | 27 L’autorité du Christ
12: 1 Les vignerons homicides | 13 L’impôt à César | 18 La résurrection des morts | 28 Le plus grand commandement | 35 Le Fils de David | 38 Se garder des scribes | 41 L’obole de la veuve
13: 1 La ruine du Temple annoncée | 5 Le commencement des douleurs | 14 La grande détresse | 24 La venue du Fils de l’homme | 28 La leçon du figuier | 32 Veiller
14: 1 Le complot | 3 L’onction à Béthanie | 10 La trahison de Judas | 12 La préparation de la Pâque | 17 La sainte Cène | 27 Le reniement annoncé | 32 Gethsémané | 43 L’arrestation | 53 Devant le sanhédrin | 66 Le reniement de Pierre
15: 1 Devant Pilate | 16 Le couronnement d’épines | 21 La mise en croix | 33 La mort du Seigneur | 42 La mise au tombeau
16: 1 Les femmes au tombeau | 9 Les apparitions du Ressuscité | 15 L’envoi des apôtres | 19 L’Ascension`,
luc: `
1: 1 À Théophile | 5 L’annonce faite à Zacharie | 26 L’Annonciation | 39 La Visitation | 46 Le cantique de la Mère de Dieu | 57 La naissance de Jean-Baptiste | 67 Le cantique de Zacharie
2: 1 La naissance du Sauveur | 8 Les bergers | 21 La Circoncision | 22 La sainte Rencontre | 36 La prophétesse Anne | 41 Jésus parmi les docteurs
3: 1 La prédication de Jean-Baptiste | 21 Le Baptême du Seigneur | 23 La généalogie du Christ
4: 1 La tentation au désert | 14 La prédication à Nazareth | 31 Un possédé guéri à Capernaüm | 38 La belle-mère de Pierre | 42 L’annonce du Royaume
5: 1 La pêche miraculeuse | 12 Le lépreux | 17 Le paralytique pardonné | 27 L’appel de Lévi | 33 Le jeûne et l’Époux
6: 1 Les épis arrachés le jour du sabbat | 6 La main desséchée | 12 Le choix des Douze | 17 La foule autour du Christ | 20 Les Béatitudes | 27 L’amour des ennemis | 37 Ne pas juger | 43 L’arbre et ses fruits | 46 La maison sur le roc
7: 1 Le centurion de Capernaüm | 11 Le fils de la veuve de Naïn | 18 Les envoyés de Jean-Baptiste | 36 La pécheresse pardonnée
8: 1 Les femmes qui suivaient le Seigneur | 4 Le semeur | 16 La lampe | 19 La vraie famille du Christ | 22 La tempête apaisée | 26 Le possédé des Géraséniens | 40 La prière de Jaïre | 43 La femme au flux de sang | 49 La fille de Jaïre ressuscitée
9: 1 L’envoi des Douze | 7 Hérode s’interroge | 10 La multiplication des pains | 18 La confession de Pierre | 23 Porter sa croix | 28 La Transfiguration | 37 L’enfant possédé | 43 La Passion annoncée de nouveau | 46 Le plus grand | 49 Celui qui n’est pas contre nous | 51 En route vers Jérusalem | 57 Suivre le Christ
10: 1 L’envoi des soixante-dix | 17 Le retour des disciples | 21 La joie du Christ | 25 Le bon Samaritain | 38 Marthe et Marie
11: 1 La prière du Seigneur | 5 L’ami qui insiste | 14 Le Christ et Béelzébul | 24 Le retour de l’esprit impur | 27 Écouter la parole de Dieu | 29 Le signe de Jonas | 33 La lampe du corps | 37 Reproches aux pharisiens et aux docteurs de la loi
12: 1 Parler sans crainte | 13 Le riche insensé | 22 Les soucis et la Providence | 35 Les serviteurs qui veillent | 49 Le feu sur la terre | 54 Reconnaître le temps
13: 1 L’appel à la repentance | 6 Le figuier stérile | 10 La femme courbée | 18 Le grain de sénevé et le levain | 22 La porte étroite | 31 La plainte sur Jérusalem
14: 1 L’hydropique guéri | 7 La dernière place | 15 Le grand festin | 25 Renoncer à tout pour le Christ | 34 Le sel
15: 1 La brebis perdue | 8 La drachme perdue | 11 Le fils prodigue
16: 1 L’économe infidèle | 14 La Loi et le Royaume | 19 Le riche et Lazare
17: 1 Le pardon et la foi | 7 Les serviteurs inutiles | 11 Les dix lépreux | 20 La venue du Royaume
18: 1 La veuve et le juge | 9 Le publicain et le pharisien | 15 Les petits enfants | 18 L’homme riche | 31 La Passion annoncée | 35 L’aveugle de Jéricho
19: 1 Zachée | 11 Les dix mines | 28 L’entrée à Jérusalem | 41 Le Christ pleure sur la ville | 45 Les vendeurs chassés du Temple
20: 1 L’autorité du Christ | 9 Les vignerons homicides | 20 L’impôt à César | 27 La résurrection des morts | 41 Le Fils de David | 45 Se garder des scribes
21: 1 L’obole de la veuve | 5 La ruine du Temple annoncée | 20 Jérusalem investie | 25 La venue du Fils de l’homme | 29 La leçon du figuier | 34 Veiller et prier
22: 1 La trahison de Judas | 7 La préparation de la Pâque | 14 La sainte Cène | 24 Le plus grand | 31 Le reniement annoncé | 39 La prière au mont des Oliviers | 47 L’arrestation | 54 Le reniement de Pierre | 63 Devant le sanhédrin
23: 1 Devant Pilate | 6 Devant Hérode | 13 La condamnation | 26 Le chemin de la Croix | 33 La mise en croix | 39 Le bon larron | 44 La mort du Seigneur | 50 La mise au tombeau
24: 1 Les femmes au tombeau | 13 Les disciples d’Emmaüs | 36 L’apparition aux apôtres | 50 L’Ascension`,
jean: `
1: 1 Le Verbe fait chair | 19 Le témoignage de Jean-Baptiste | 29 L’Agneau de Dieu | 35 Les premiers disciples | 43 Philippe et Nathanaël
2: 1 Les noces de Cana | 13 Les vendeurs chassés du Temple
3: 1 Nicodème | 16 Dieu a tant aimé le monde | 22 Le dernier témoignage de Jean-Baptiste
4: 1 La Samaritaine | 27 Le retour des disciples | 39 La foi des Samaritains | 43 Le fils de l’officier du roi
5: 1 Le paralytique de Béthesda | 19 Le Père et le Fils | 31 Les témoins du Christ
6: 1 La multiplication des pains | 16 La marche sur les eaux | 22 Le Pain de vie | 60 Les paroles de la vie éternelle
7: 1 L’incrédulité de ses frères | 10 En secret à la fête | 14 L’enseignement au Temple | 25 Est-ce le Christ ? | 37 Les fleuves d’eau vive | 45 Le trouble des pharisiens
8: 1 La femme adultère | 12 La lumière du monde | 21 Celui qui vient d’en haut | 31 La vérité qui rend libre | 48 Avant qu’Abraham fût
9: 1 L’aveugle-né | 8 L’étonnement des voisins | 13 Devant les pharisiens | 35 L’aveugle croit au Fils de Dieu
10: 1 Le bon Pasteur | 22 La fête de la Dédicace
11: 1 La maladie de Lazare | 17 Marthe et Marie | 38 La résurrection de Lazare | 45 Le complot
12: 1 L’onction à Béthanie | 12 L’entrée à Jérusalem | 20 Le grain de blé | 37 L’incrédulité du peuple | 44 Venu pour sauver le monde
13: 1 Le lavement des pieds | 21 La trahison annoncée | 31 Le commandement nouveau | 36 Le reniement annoncé
14: 1 Le chemin, la vérité et la vie | 15 L’Esprit promis | 27 La paix du Christ
15: 1 La vraie vigne | 9 Demeurer dans son amour | 18 La haine du monde | 26 L’Esprit de vérité
16: 1 L’heure de l’épreuve | 5 L’œuvre du Consolateur | 16 La tristesse changée en joie | 25 Le monde vaincu
17: 1 La gloire du Père et du Fils | 6 La prière pour les disciples | 20 La prière pour tous les croyants
18: 1 L’arrestation | 12 Devant Anne | 15 Le reniement de Pierre | 19 L’interrogatoire du souverain sacrificateur | 25 Pierre renie encore | 28 Devant Pilate
19: 1 Le couronnement d’épines | 17 La mise en croix | 25 La Mère de Dieu au pied de la Croix | 28 La mort du Seigneur | 31 Le côté percé | 38 La mise au tombeau
20: 1 Le tombeau vide | 11 Marie de Magdala | 19 L’apparition aux disciples | 24 La foi de Thomas | 30 Pourquoi ce livre
21: 1 La pêche au bord du lac | 15 Pais mes brebis | 20 Le disciple que Jésus aimait`,
actesdesapotres: `
1: 1 À Théophile | 6 L’Ascension | 12 L’attente dans la chambre haute | 15 Matthias choisi à la place de Judas
2: 1 La Pentecôte | 14 Le discours de Pierre | 37 Les premiers baptêmes | 42 La vie des premiers chrétiens
3: 1 Le boiteux de la Belle Porte | 11 Le discours de Pierre au Temple
4: 1 Pierre et Jean devant le sanhédrin | 23 La prière des croyants | 32 Un seul cœur
5: 1 Ananias et Saphira | 12 Les miracles des apôtres | 17 Les apôtres délivrés de prison | 27 Devant le sanhédrin | 34 L’avis de Gamaliel
6: 1 Les sept diacres | 8 L’arrestation d’Étienne
7: 1 Le discours d’Étienne | 17 Moïse | 44 Le tabernacle et le Temple | 54 Le martyre d’Étienne
8: 1 La persécution | 4 Philippe en Samarie | 9 Simon le magicien | 26 L’eunuque éthiopien
9: 1 Le chemin de Damas | 10 Le baptême de Saul | 20 Saul annonce le Christ | 26 Saul à Jérusalem | 32 Pierre guérit Énée | 36 Tabitha rendue à la vie
10: 1 La vision de Corneille | 9 La vision de Pierre | 24 Pierre chez Corneille | 34 Le discours de Pierre | 44 L’Esprit donné aux nations
11: 1 Pierre s’explique à Jérusalem | 19 L’Église d’Antioche
12: 1 La mort de Jacques | 6 Pierre délivré par l’ange | 20 La mort d’Hérode
13: 1 L’envoi de Barnabas et de Saul | 4 À Chypre | 13 À Antioche de Pisidie | 44 Vers les nations
14: 1 À Icone | 8 À Lystre | 21 Le retour à Antioche
15: 1 L’assemblée de Jérusalem | 22 La lettre aux frères | 36 Paul et Barnabas se séparent
16: 1 Timothée | 6 L’appel de la Macédoine | 11 Lydie | 16 Paul et Silas en prison | 25 Le geôlier baptisé
17: 1 À Thessalonique | 10 À Bérée | 16 À Athènes | 22 Le discours de l’Aréopage
18: 1 À Corinthe | 12 Devant Gallion | 18 Le retour à Antioche | 24 Apollos
19: 1 Les disciples d’Éphèse | 11 Les fils de Scéva | 23 L’émeute des orfèvres
20: 1 En Macédoine et en Grèce | 7 Eutychus rendu à la vie | 13 De Troas à Milet | 17 L’adieu aux anciens d’Éphèse
21: 1 En route vers Jérusalem | 17 Paul chez Jacques | 27 L’arrestation au Temple
22: 1 Paul raconte sa conversion | 22 Le citoyen romain
23: 1 Devant le sanhédrin | 12 Le complot contre Paul | 23 Le transfert à Césarée
24: 1 L’accusation | 10 La défense de Paul | 24 Félix remet sa décision
25: 1 L’appel à César | 13 Festus consulte Agrippa | 23 Paul devant Agrippa
26: 1 La défense de Paul devant Agrippa | 12 Le récit de sa conversion | 24 La réponse d’Agrippa
27: 1 Le départ pour Rome | 13 La tempête | 39 Le naufrage
28: 1 À Malte | 11 L’arrivée à Rome | 17 L’Évangile annoncé à Rome`,
romains: `
1: 1 Salutation | 8 Le désir de voir Rome | 16 L’Évangile, puissance de Dieu | 18 L’homme loin de Dieu
2: 1 Le juste jugement de Dieu | 12 La Loi écrite dans les cœurs | 17 La circoncision du cœur
3: 1 La fidélité de Dieu | 9 Tous ont péché | 21 La justice par la foi
4: 1 La foi d’Abraham | 13 Les héritiers de la promesse
5: 1 La paix avec Dieu | 12 Adam et le Christ
6: 1 Baptisés dans sa mort | 15 Esclaves de la justice
7: 1 Dégagés de la Loi | 7 La Loi et le péché | 14 Le combat intérieur
8: 1 La vie selon l’Esprit | 18 La création dans l’attente | 31 Rien ne nous séparera de l’amour de Dieu
9: 1 La tristesse de Paul pour Israël | 6 Les enfants de la promesse | 14 La miséricorde de Dieu | 30 La pierre d’achoppement
10: 1 Le Christ, fin de la Loi | 14 La foi vient de ce qu’on entend
11: 1 Le reste d’Israël | 11 L’olivier greffé | 25 Le salut d’Israël | 33 La profondeur de Dieu
12: 1 Un sacrifice vivant | 3 Un seul corps, des dons divers | 9 La charité sans hypocrisie
13: 1 Les autorités | 8 L’amour, accomplissement de la Loi | 11 L’heure de se réveiller
14: 1 Ne pas juger son frère | 13 Ne pas faire tomber son frère
15: 1 Porter les faibles | 7 S’accueillir les uns les autres | 14 Le ministère de Paul | 22 Les projets de voyage
16: 1 Les salutations | 17 Les dernières recommandations | 25 Gloire à Dieu`,
'1corinthiens': `
1: 1 Salutation | 4 L’action de grâces | 10 Les divisions | 18 La folie de la Croix
2: 1 Une prédication sans éclat | 6 La sagesse cachée
3: 1 Dieu fait croître | 10 Le seul fondement | 16 Le temple de Dieu
4: 1 Les dispensateurs des mystères | 8 La condition des apôtres | 14 Un père pour ses enfants
5: 1 Le scandale dans l’Église | 6 Le vieux levain
6: 1 Les procès entre frères | 12 Le corps, temple de l’Esprit
7: 1 Le mariage | 17 Demeurer dans son appel | 25 La virginité
8: 1 Les viandes sacrifiées aux idoles
9: 1 Les droits de l’apôtre | 19 Tout à tous | 24 La course
10: 1 L’exemple d’Israël | 14 La coupe de bénédiction | 23 Tout pour la gloire de Dieu
11: 2 La tenue dans l’assemblée | 17 Le repas du Seigneur | 27 S’éprouver soi-même
12: 1 Les dons de l’Esprit | 12 Un seul corps
13: 1 Sans la charité, rien | 4 Ce qu’est la charité | 8 La charité ne périt jamais
14: 1 La prophétie et les langues | 26 L’ordre dans l’assemblée
15: 1 L’Évangile de la Résurrection | 12 L’espérance des morts | 20 Le Christ, prémices | 35 Le corps ressuscité | 50 La mort vaincue
16: 1 La collecte | 5 Les projets de Paul | 13 Les dernières recommandations | 19 Les salutations`,
'2corinthiens': `
1: 1 Salutation | 3 Le Dieu de toute consolation | 12 Un voyage remis
2: 1 La tristesse et le pardon | 12 La bonne odeur du Christ
3: 1 Une lettre écrite par l’Esprit | 7 La gloire de la nouvelle alliance
4: 1 La lumière de l’Évangile | 7 Un trésor dans des vases de terre | 16 Ce qui ne se voit pas
5: 1 Notre demeure céleste | 11 Le ministère de la réconciliation
6: 1 Le jour du salut | 3 Les épreuves des serviteurs de Dieu | 14 Le temple du Dieu vivant
7: 2 La joie de Paul | 8 La tristesse selon Dieu
8: 1 La générosité des Églises | 16 Tite et ses compagnons
9: 1 Le don préparé | 6 Semer avec largesse
10: 1 L’autorité de Paul | 12 Se glorifier dans le Seigneur
11: 1 Les faux apôtres | 16 Les souffrances de Paul
12: 1 Ravi jusqu’au troisième ciel | 7 L’écharde dans la chair | 11 Le souci de Paul pour l’Église
13: 1 Les derniers avertissements | 11 La bénédiction`,
galates: `
1: 1 Salutation | 6 Un seul Évangile | 11 L’appel de Paul
2: 1 L’accord avec les apôtres | 11 Paul et Pierre à Antioche | 15 Justifiés par la foi
3: 1 La foi ou la Loi | 6 La bénédiction d’Abraham | 15 La promesse et la Loi | 26 Revêtus du Christ
4: 1 Fils et héritiers | 8 L’inquiétude de Paul | 21 Agar et Sara
5: 1 La liberté dans le Christ | 16 Le fruit de l’Esprit
6: 1 Porter les fardeaux les uns des autres | 11 La gloire de la Croix`,
ephesiens: `
1: 1 Salutation | 3 Bénis dans le Christ | 15 La prière de Paul
2: 1 De la mort à la vie | 11 Un seul peuple
3: 1 Le mystère révélé | 14 L’amour du Christ
4: 1 L’unité de l’Esprit | 17 L’homme nouveau
5: 1 Marcher dans la lumière | 22 Le mari et la femme
6: 1 Enfants et parents | 5 Serviteurs et maîtres | 10 Les armes de Dieu | 21 Les salutations`,
philippiens: `
1: 1 Salutation | 3 La prière de Paul | 12 L’Évangile annoncé dans les liens | 27 Un même combat
2: 1 L’humilité du Christ | 12 Des flambeaux dans le monde | 19 Timothée et Épaphrodite
3: 1 Gagner le Christ | 12 La course vers le but | 17 Notre cité est dans les cieux
4: 1 La joie et la paix | 10 Le don des Philippiens | 21 Les salutations`,
colossiens: `
1: 1 Salutation | 3 La prière de Paul | 15 L’image du Dieu invisible | 24 Le mystère du Christ
2: 1 Les trésors de la sagesse | 6 Enracinés dans le Christ | 16 L’ombre et la réalité
3: 1 La vie d’en haut | 5 L’homme nouveau | 18 La maison chrétienne
4: 2 La prière et la parole | 7 Les salutations`,
'1thessaloniciens': `
1: 1 Salutation | 2 L’exemple des Thessaloniciens
2: 1 Le travail de Paul | 13 La parole reçue | 17 Le désir de les revoir
3: 1 L’envoi de Timothée | 11 La prière de Paul
4: 1 Une vie sainte | 13 L’espérance pour les morts
5: 1 Le jour du Seigneur | 12 Les derniers conseils`,
'2thessaloniciens': `
1: 1 Salutation | 3 La foi dans l’épreuve
2: 1 L’homme du péché | 13 Tenir ferme
3: 1 Prier pour l’Évangile | 6 Vivre de son travail | 16 La bénédiction`,
'1timothee': `
1: 1 Salutation | 3 Les fausses doctrines | 12 La miséricorde faite à Paul
2: 1 Prier pour tous | 8 Hommes et femmes en prière
3: 1 L’évêque | 8 Les diacres | 14 Le mystère de la piété
4: 1 Les faux enseignements | 6 Le bon ministre du Christ
5: 1 Anciens et jeunes | 3 Les veuves | 17 Les anciens de l’Église
6: 1 Les serviteurs | 3 L’amour de l’argent | 11 Le bon combat | 17 Riches en bonnes œuvres`,
'2timothee': `
1: 1 Salutation | 3 Ranimer le don de Dieu | 15 La fidélité d’Onésiphore
2: 1 Le bon soldat du Christ | 14 L’ouvrier éprouvé
3: 1 Les derniers jours | 10 L’Écriture inspirée de Dieu
4: 1 Prêcher la parole | 6 La course achevée | 9 Les dernières nouvelles`,
tite: `
1: 1 Salutation | 5 Les anciens et l’évêque | 10 Les faux docteurs
2: 1 La saine doctrine | 11 La grâce de Dieu manifestée
3: 1 Le baptême de la régénération | 12 Les dernières recommandations`,
philemon: `
1: 1 Salutation | 4 La charité de Philémon | 8 La prière pour Onésime | 23 Les salutations`,
hebreux: `
1: 1 Dieu a parlé par le Fils | 5 Au-dessus des anges
2: 1 Un si grand salut | 5 Semblable à ses frères
3: 1 Plus grand que Moïse | 7 N’endurcissez pas vos cœurs
4: 1 Le repos de Dieu | 14 Le grand prêtre compatissant
5: 1 Prêtre selon l’ordre de Melchisédek | 11 Le lait et la nourriture solide
6: 1 Tendre à la perfection | 13 L’ancre de l’espérance
7: 1 Melchisédek | 11 Un sacerdoce éternel
8: 1 Le médiateur de la nouvelle alliance
9: 1 Le sanctuaire terrestre | 11 Le sang du Christ
10: 1 Un seul sacrifice | 19 L’accès au sanctuaire | 32 La persévérance
11: 1 La foi des anciens | 8 La foi d’Abraham | 23 La foi de Moïse | 32 La foi des prophètes et des martyrs
12: 1 Les regards sur Jésus | 4 La correction du Père | 18 La montagne de Sion
13: 1 L’amour fraternel | 7 Le même hier et aujourd’hui | 20 La bénédiction`,
jacques: `
1: 1 Salutation | 2 La joie dans l’épreuve | 19 Pratiquer la parole
2: 1 Ne pas faire de différence | 14 La foi et les œuvres
3: 1 La langue | 13 La sagesse d’en haut
4: 1 S’approcher de Dieu | 11 Ne pas juger | 13 Si Dieu le veut
5: 1 L’avertissement aux riches | 7 La patience | 13 L’onction des malades`,
'1pierre': `
1: 1 Salutation | 3 Une espérance vivante | 13 Soyez saints
2: 1 La pierre vivante | 11 Vivre parmi les nations | 18 Les souffrances du Christ
3: 1 Femmes et maris | 8 Souffrir pour la justice | 18 Le Christ prêche aux esprits en prison
4: 1 Vivre selon Dieu | 12 Participer aux souffrances du Christ
5: 1 Les pasteurs du troupeau | 5 L’humilité et la vigilance | 12 Les salutations`,
'2pierre': `
1: 1 Salutation | 3 Participants de la nature divine | 12 Témoins de sa majesté
2: 1 Les faux docteurs
3: 1 Le jour du Seigneur | 14 Croître dans la grâce`,
'1jean': `
1: 1 La Parole de vie | 5 Marcher dans la lumière
2: 1 Notre avocat auprès du Père | 7 Le commandement nouveau | 18 Les antéchrists | 28 Demeurer en lui
3: 1 Enfants de Dieu | 11 S’aimer les uns les autres
4: 1 Éprouver les esprits | 7 Dieu est amour
5: 1 La victoire de la foi | 6 Le témoignage de l’Esprit | 13 La vie éternelle`,
'2jean': `
1: 1 Salutation | 4 Marcher dans la vérité | 7 Les séducteurs | 12 Les salutations`,
'3jean': `
1: 1 À Gaïus | 9 Diotrèphe et Démétrius | 13 Les salutations`,
jude: `
1: 1 Salutation | 3 Combattre pour la foi | 17 Se maintenir dans l’amour de Dieu | 24 Gloire à Dieu`,
apocalypse: `
1: 1 La révélation de Jésus-Christ | 4 Aux sept Églises | 9 La vision du Fils de l’homme
2: 1 À l’Église d’Éphèse | 8 À l’Église de Smyrne | 12 À l’Église de Pergame | 18 À l’Église de Thyatire
3: 1 À l’Église de Sardes | 7 À l’Église de Philadelphie | 14 À l’Église de Laodicée
4: 1 Le trône dans le ciel
5: 1 Le livre scellé et l’Agneau
6: 1 Les quatre cavaliers | 9 Les âmes des martyrs | 12 Le sixième sceau
7: 1 Les serviteurs marqués du sceau | 9 La grande foule
8: 1 Le septième sceau | 6 Les quatre premières trompettes
9: 1 La cinquième trompette | 13 La sixième trompette
10: 1 L’ange et le petit livre
11: 1 Les deux témoins | 15 La septième trompette
12: 1 La femme et le dragon | 7 Le combat de Michel | 13 Le dragon poursuit la femme
13: 1 La bête de la mer | 11 La bête de la terre
14: 1 L’Agneau sur la montagne de Sion | 6 Les trois anges | 14 La moisson de la terre
15: 1 Le cantique des vainqueurs | 5 Les sept anges
16: 1 Les sept coupes
17: 1 Babylone la grande
18: 1 La chute de Babylone
19: 1 Les noces de l’Agneau | 11 Le Fidèle et Véritable
20: 1 Les mille ans | 7 La défaite de Satan | 11 Le jugement dernier
21: 1 Le ciel nouveau et la terre nouvelle | 9 La Jérusalem céleste
22: 1 Le fleuve et l’arbre de vie | 6 Je viens bientôt` };
for (const l in T) for (const x of T[l].trim().split('\n')) {
  const [, c, r] = x.match(/^(\d+): (.*)$/), L = (BIBLE.edition[l] || {}).chapitres;
  if (L) (L[c] = L[c] || {}).sections = r.split(' | ').map(s => { const m = s.match(/^(\d+) (.*)$/); return [+m[1], m[2]]; });
}
})();
