/* Doxologie · contenus de l'app web (repris des captures de l'app iPhone, 26 novembre 2026).
   Les textes bibliques suivent la traduction affichée dans l'app ; les vies des saints sont
   des extraits (les coupures sont marquées […]). */
window.DX = (function () {

const SAINTS = {
  seraphim: {
    nomHeros: 'Saint Séraphim de Sarov', nom: 'Saint Séraphim de Sarov', type: 'Moine', fete: '2 janvier', image: 'v/seraphim.webp', medaillon: 'v/m-seraphim.webp',
    extrait: 'Ermite de la forêt de Sarov, il accueillait chacun par « Ma joie, le Christ est ressuscité ! » et enseignait l’acquisition du Saint-Esprit.',
    lettrine: 'N',
    vie: [
      'é en 1754 à Koursk, dans une famille de marchands, Prokhore Mochnine fut guéri enfant d’une grave maladie par une icône de la Mère de Dieu portée en procession. À dix-neuf ans, il entra au monastère de Sarov, où il reçut à la tonsure le nom de Séraphim, qui signifie « brûlant ».',
      'Ordonné prêtre, il se retira dans une cabane au milieu de la forêt, vivant de prière, de jeûne et du travail de son petit jardin ; on raconte qu’un ours venait manger dans sa main. Attaqué et roué de coups par des brigands, il leur pardonna et demanda qu’on ne les punisse pas. Il passa ensuite mille nuits en prière sur une pierre, puis de longues années dans le silence et la réclusion.',
      'Vers la fin de sa vie, sur l’ordre de la Mère de Dieu qui lui apparut plusieurs fois, il ouvrit sa porte à tous. Des foules venaient le voir ; il accueillait chacun en disant « Ma joie, le Christ est ressuscité ! », lisait dans les cœurs, consolait et guérissait. Il prit soin aussi des moniales de Diveïevo.',
      'À son disciple Nicolas Motovilov, il expliqua que le but de la vie chrétienne est l’acquisition du Saint-Esprit, et son visage devint lumineux comme le soleil pendant qu’il parlait. Il s’endormit à genoux devant l’icône de la Mère de Dieu, le 2 janvier 1833. Canonisé en 1903, il est l’un des saints les plus aimés de l’Orthodoxie : « Acquiers la paix intérieure, et des milliers autour de toi seront sauvés. »'
    ],
    resume: true, voirAussi: ['pacome', 'alexisUgine']
  },
  david: {
    nomHeros: 'Saint David le Psalmiste', nom: 'Saint David, Roi et Prophète', type: 'Prophète', fete: '26 décembre', image: 'v/david.webp', medaillon: 'v/m-david.webp',
    extrait: 'Berger de Bethléem devenu roi d’Israël, il chanta Dieu sur sa harpe : la tradition lui attribue les Psaumes, prière de toute l’Église.',
    lettrine: 'D',
    vie: [
      'ernier des huit fils de Jessé, de Bethléem, David gardait les troupeaux de son père quand le prophète Samuel vint, sur l’ordre de Dieu, choisir parmi eux le futur roi d’Israël. Le Seigneur ne regardant pas l’apparence mais le cœur, c’est le plus jeune que Samuel oignit d’huile sainte, et l’Esprit de Dieu reposa sur lui.',
      'Appelé à la cour du roi Saül, il apaisait par sa harpe l’esprit tourmenté du roi. Encore adolescent, il affronta le géant philistin Goliath sans armure, avec sa fronde et sa confiance en Dieu, et le vainquit. Jalousé ensuite par Saül, il dut fuir pendant des années, mais refusa par deux fois de porter la main sur l’oint du Seigneur.',
      'Devenu roi, il fit de Jérusalem sa capitale et y transporta l’Arche d’alliance en dansant devant elle de tout son cœur. Il tomba pourtant gravement, en prenant Bethsabée et en faisant périr son mari ; repris par le prophète Nathan, il se repentit en larmes. Le psaume 50 (« Aie pitié de moi, ô Dieu ») est resté la prière du repentir de toute l’Église.',
      'Les Psaumes, dont la tradition lui attribue la plus grande part, sont chantés chaque jour aux offices et lus en entier chaque semaine. Dieu lui promit que de sa descendance naîtrait un roi dont le règne n’aurait pas de fin : c’est pourquoi le Christ est appelé « Fils de David ». L’Église le fête avec les saints ancêtres du Christ, et le dimanche après la Nativité avec saint Joseph et saint Jacques, frère du Seigneur.'
    ],
    resume: true, voirAussi: ['pacome', 'georges']
  },
  pacome: {
    nomHeros: 'Saint Pacôme le Grand', nom: 'Saint Pacôme le Grand', type: 'Moine', fete: '15 mai', image: 'v/pacome.webp?5', medaillon: 'v/m-pacome.webp?4',
    extrait: 'Ancien soldat égyptien converti par la charité des chrétiens, il fonda au bord du Nil la première vie monastique en communauté.',
    lettrine: 'N',
    vie: [
      'é vers 292 en Haute-Égypte, dans une famille païenne, Pacôme fut enrôlé de force dans l’armée romaine encore jeune homme. Enfermé avec d’autres recrues à Thèbes, il vit des habitants venir de nuit leur apporter du pain et les réconforter. Apprenant qu’ils étaient chrétiens et qu’ils agissaient ainsi par amour de Dieu, il promit de servir lui aussi les hommes s’il était libéré.',
      'Rendu à la vie civile, il reçut le baptême au village de Chénoboskion, puis se mit à l’école du vieil ermite Palamon. Pendant sept ans, il apprit auprès de lui le jeûne, les veilles, le travail des mains et la prière continuelle.',
      'Un jour qu’il priait dans le village abandonné de Tabennèse, au bord du Nil, il entendit une voix l’invitant à y rester et à y bâtir une demeure pour ceux qui viendraient à lui. Les disciples affluèrent. Plutôt que de vivre chacun dans la solitude, ils partagèrent sous sa conduite une même vie : prière en commun, travail, repas et obéissance, selon une règle qui fut la première de la vie monastique communautaire.',
      'De son vivant, ses monastères se multiplièrent le long du Nil et rassemblèrent des milliers de moines ; sa sœur Marie fonda près de lui les premières communautés de moniales. Humble et attentif à chacun, il refusa toujours la prêtrise. Il s’endormit dans le Seigneur en 348, emporté par une épidémie. Saint Basile, saint Jean Cassien et saint Benoît s’inspirèrent de sa règle : il est vénéré comme le père de la vie cénobitique.'
    ],
    resume: true, voirAussi: ['alexisUgine', 'nicon']
  },
  alexisUgine: {
    nomHeros: 'Saint Alexis d’Ugine', nom: 'Saint Alexis d’Ugine', type: 'Prêtre', fete: '22 août', image: 'v/alexis-ugine-2.webp', medaillon: 'v/m-alexis-ugine-2.webp',
    extrait: 'Prêtre russe émigré, il servit la petite paroisse d’Ugine en Savoie ; son corps fut retrouvé intact vingt-deux ans après sa mort.',
    lettrine: 'N',
    vie: [
      'é en 1861, dans la région de Smolensk, le père Alexis Medvedkov étudia d’abord au séminaire de cette région puis à Saint-Pétersbourg. À l’issue de ses études, ne parvenant pas à se décider sur sa vocation sacerdotale, il alla demander conseil à saint Jean de Cronstadt [20 déc.] qui lui donna sa bénédiction. Cet entretien le marqua tellement que la personnalité de saint Jean resta son modèle pour tout le reste de sa vie et de son ministère pastoral.',
      'Ordonné prêtre en 1895, il fut assigné dans petite paroisse de Vroudy, dans la région de Saint-Pétersbourg. Pendant vingt-quatre ans, il se consacra avec zèle à l’édification spirituelle de ses ouailles, particulièrement des enfants. Distingué pour son activité pastorale, il devint une des premières victimes du communisme et fut arrêté par les bolcheviques en 1918. Confessant le Christ sous la torture, il fut condamné à mort, mais échappa de peu au peloton d’exécution, grâce à sa fille aînée qui se livra comme otage pour le sauver. Il parvint à émigrer, avec sa famille, en Estonie, qui venait tout juste de recevoir son indépendance. Réduit à une grande pauvreté, il travailla pendant quelques mois comme mineur, puis comme gardien de nuit. Il fut ensuite attaché comme prêtre à la cathédrale de la Théophanie à Iykhvi, et se dépensa beaucoup pour organiser la petite paroisse de Kohtla-Iarve et éduquer les jeunes.',
      'Après la mort de son épouse, le Père Alexis vint s’établir en France, avec ses deux filles et son petit-fils (1930). Le métropolite Euloge (Guéorguievsky) (1868 1946), qui dirigeait à l’époque les paroisses russes en Europe occidentale, le reçut à la cathédrale russe de Paris, puis lui confia la petite paroisse Saint-Nicolas d’Ugine en Haute-Savoie, près de Grenoble, pour subvenir aux besoins spirituels des ouvriers russes qui travaillaient à l’usine métallurgique. En plus d’une situation économique précaire, la paroisse s’avéra être une communauté difficile, divisée entre plusieurs tendances. Certains paroissiens ne ménageaient pas leurs critiques à l’égard du Père Alexis pour ses offices liturgiques, qu’ils jugeaient trop longs, ou pour sa façon très modeste de s’habiller. Ils portèrent plainte contre lui auprès du métropolite qui le convoqua à Paris, mais le prélat se rendit bien vite compte que le vieux prêtre, humble et débordant de bonté, était victime de calomnies, et il remplaça le conseil paroissial.',
      'Écrasé par les difficultés de la paroisse et dans sa famille, mais remerciant Dieu pour tout, sans rien demander, le Père Alexis se vouait à la prière et distribuait le peu d’argent dont il disposait à ceux qui étaient encore plus que lui dans le besoin. Il célébrait quotidiennement la Divine Liturgie, et se tenait ensuite à la disposition de ses paroissiens, se rendant volontiers chez eux pour célébrer des offices privés. En plus de ses sermons, pleins de sève patristique, il aimait rassembler les enfants et leur parler des merveilles de Dieu.',
      'Au bout de quatre ans, il fut atteint d’un cancer des intestins et, son état de santé se dégradant rapidement, il fut transféré à l’hôpital d’Annecy. Ses enfants spirituels venaient l’assister, et il leur demanda de convoquer les paroissiens qui s’étaient opposés à lui, pour leur demander pardon et se réconcilier avec eux avant sa mort. Il s’endormit dans le Seigneur, le 22 août 1934. Sur le conseil du médecin, qui craignait que son corps ne se décompose rapidement, il fut enterré sans retard, en présence de toute la population russe d’Ugine.',
      'Vingt-deux ans plus tard, le 22 août 1956, à l’occasion de travaux dans le cimetière, on procéda à l’exhumation, et les ouvriers restèrent stupéfaits de trouver son corps intact, ainsi que les vêtements liturgiques dans lesquels il était enveloppé, comme s’il reposait là depuis quelques jours, alors que le cercueil avait été réduit en poussière. La translation de la sainte relique au cimetière russe de Sainte-Geneviève-des-Bois, près de Paris, le 4 octobre 1957, en présence de fidèles de toutes les juridictions de l’émigration, fut un véritable triomphe de l’Orthodoxie. Elles furent ensuite déposées dans la crypte de l’église, et depuis elles ont accompli de nombreux miracles pour les fidèles qui venaient solliciter l’intercession de saint Alexis.'
    ],
    source: 'Synaxaire', sansTome: true, voirAussi: ['alypios', 'nicon']
  },
  alypios: {
    nomHeros: 'Saint Alypios le Stylite', nom: 'Vénérable Père Alypios le Stylite', type: 'Moine', fete: '26 novembre', image: 'v/alypios.webp?2', medaillon: 'v/m-alypios.webp?2',
    extrait: 'Notre saint Père Alypios vit le jour dans la ville d’Andrinople en Paphlagonie, vers l’an 515…',
    lettrine: 'N',
    vie: [
      'otre saint Père Alypios vit le jour dans la ville d’Andrinople en Paphlagonie, vers l’an 515. Lorsque sa mère était enceinte, elle eut la vision d’un agneau portant deux cierges allumés au lieu de cornes, en prophétie des grâces divines dont allait être rempli le serviteur de Dieu qu’elle portait. Devenu orphelin de père, l’enfant fut confié par sa mère à l’évêque Théodore, alors qu’il n’était âgé que de trois ans, pour servir l’église et être instruit dans les saintes Lettres. Il manifesta de telles capacités et une si grande piété, qu’il attira l’attention et la confiance de l’évêque suivant, nommé […]',
      '[…] ses pieds lui refusèrent tout service, de sorte qu’il dut rester couché sur le côté, presque immobile, pendant les quatorze années qu’il vécut encore sur cette terre. Atteint également d’un douloureux ulcère, il rendait gloire à Dieu comme Job (Job 1, 21). Lorsqu’il remit finalement son âme à Dieu, à l’âge de quatre-vingt-dix-neuf ans, sous le règne d’Héraclius (610-641), le peuple accourut pour vénérer son corps, et un possédé fut guéri à son approche. Son précieux chef est aujourd’hui vénéré au monastère de Coutloumoussiou, au Mont Athos.'
    ],
    source: 'Synaxaire', voirAussi: ['nicon', 'gedeon', 'georges']
  },
  nicon: { nomHeros: 'Saint Nicon le Métanoïte', nom: 'Vénérable Père Nicon le « Métanoïte »', type: 'Moine', fete: '26 novembre', image: 'v/nicon-mosaique.webp', medaillon: 'v/m-nicon2.webp', extrait: 'Moine byzantin du Xᵉ siècle, il parcourut la Crète et la Grèce en prêchant « Repentez-vous ! », d’où son surnom.',
    lettrine: 'N',
    vie: [
      "é vers 930 dans une riche famille du Pont, Nicon quitta en secret la maison de son père, bouleversé par la misère des paysans qui travaillaient sur ses terres. Il entra au monastère de Chrysopétra, où il vécut douze ans dans la prière, les veilles et l’obéissance. Son père le faisait chercher partout ; son higoumène l’envoya donc sur les routes annoncer l’Évangile.",
      "Il allait pieds nus, vêtu d’une pauvre tunique, une croix à la main. À tous il répétait l’appel de saint Jean-Baptiste et du Seigneur : « Repentez-vous ! », en grec « Metanoeite », et ce cri devint son surnom.",
      "Lorsque les Byzantins reprirent la Crète aux Arabes, en 961, il s’y rendit pour ramener à la foi une population qui l’avait en grande partie oubliée. Il y resta plusieurs années, baptisant, relevant les églises et instituant des prêtres, puis il parcourut la Grèce jusqu’au Péloponnèse.",
      "Les habitants de Sparte, frappés par la peste, l’appelèrent à leur secours ; à son arrivée, le fléau cessa. Il se fixa parmi eux et bâtit sur la place de la ville une église dédiée au Sauveur. Il s’endormit dans le Seigneur vers 998. Sparte l’honore toujours comme son protecteur."
    ],
    resume: true, voirAussi: ["alypios", "stylianos", "naum"]
  },
  georges: { nomHeros: 'Saint Georges', nom: 'Saint Georges le Mégalomartyr', type: 'Martyr', fete: '26 novembre', image: 'v/georges-icone.webp', medaillon: 'v/m-georges2.webp', extrait: 'Soldat chrétien martyrisé vers 303, il est représenté en cavalier terrassant le dragon : la victoire de la foi sur le mal.',
    lettrine: 'O',
    vie: [
      "riginaire de Cappadoce par son père et de Lydda, en Palestine, par sa mère, Georges reçut la foi chrétienne dès l’enfance. Selon la tradition, il perdit son père très jeune, embrassa la carrière des armes et s’y distingua si bien que l’empereur Dioclétien l’éleva à un haut rang.",
      "Quand l’empereur décida de persécuter les chrétiens, Georges distribua ses biens aux pauvres et libéra ses serviteurs. Puis il se présenta de lui-même devant l’assemblée des dignitaires, se déclara chrétien et reprocha à l’empereur de verser un sang innocent.",
      "Ni les honneurs promis ni les tourments ne l’ébranlèrent. Attaché à une roue garnie de lames, il fut guéri par un ange, rapporte sa Passion ; beaucoup crurent en le voyant, et parmi eux l’impératrice Alexandra. Il eut la tête tranchée, vers 303, et fut enseveli à Lydda, où l’on vénère encore son tombeau.",
      "L’Église l’appelle Mégalomartyr, « grand martyr », et Tropéophore, « porteur de victoire ». Un récit plus tardif le montre délivrant une ville d’un dragon et sauvant la fille du roi : les icônes y voient la victoire du Christ sur le mal. Sa grande fête est le 23 avril ; le 26 novembre rappelle la dédicace de l’église que le prince Iaroslav le Sage lui fit bâtir à Kiev, au XIᵉ siècle."
    ],
    resume: true, voirAussi: ["jacquesPersan", "sebastien", "barbe"]
  },
  innocent: { nomHeros: 'Saint Innocent d’Irkoutsk', nom: 'Saint Innocent, Premier Évêque d’Irkoutsk', type: 'Hiérarque', fete: '26 novembre', image: 'v/innocent-icone.webp', medaillon: 'v/m-innocent2.webp',
    extrait: "Envoyé vers la Chine et arrêté à la frontière, il devint le premier évêque d’Irkoutsk et l’un des apôtres de la Sibérie.",
    lettrine: 'N',
    vie: [
      "é vers 1680 en Ukraine, Jean Koultchitski étudia à l’Académie de Kiev et devint moine sous le nom d’Innocent. Remarqué pour son savoir et sa douceur, il enseigna à Moscou, puis fut appelé à Saint-Pétersbourg. En 1721, il fut sacré évêque pour conduire la mission russe de Pékin.",
      "Il traversa toute la Sibérie, mais les autorités chinoises lui refusèrent l’entrée de l’Empire. Il attendit environ trois ans à Selenginsk, près de la frontière, presque sans ressources. Il supporta cette épreuve sans se plaindre et en profita pour annoncer l’Évangile aux peuples de la région.",
      "En 1727, le Saint-Synode le nomma premier évêque d’Irkoutsk. Installé au monastère de l’Ascension, il y soutint des écoles pour les enfants russes et mongols, instruisit son clergé, défendit les pauvres et baptisa de nombreux Bouriates. Il priait souvent la nuit en faisant le tour de l’église.",
      "Épuisé par la maladie et la rigueur du climat, il s’endormit dans le Seigneur le 26 novembre 1731, à une cinquantaine d’années. Son corps fut retrouvé intact en 1764, et de nombreux miracles conduisirent à sa glorification au début du XIXᵉ siècle. Enlevées à l’époque soviétique, ses reliques sont revenues à Irkoutsk en 1990."
    ],
    resume: true, voirAussi: ["nicon", "nicolas", "naum"]
  },
  stylianos: { nomHeros: 'Saint Stylianos de Paphlagonie', nom: 'Saint Stylianos de Paphlagonie', type: 'Moine', fete: '26 novembre', image: 'v/stylianos-icone.webp', medaillon: 'v/m-stylianos2.webp',
    extrait: "Ermite de Paphlagonie, il accueillait et guérissait les enfants : on l’invoque comme leur protecteur.",
    lettrine: 'O',
    vie: [
      "n sait peu de choses certaines de la vie de Stylianos. Selon la tradition, il naquit en Paphlagonie, au nord de l’Asie Mineure, entre le Vᵉ et le VIᵉ siècle. À la mort de ses parents, il distribua aux pauvres tout son héritage et entra dans un monastère, heureux de ne plus rien posséder.",
      "Il y dépassa bientôt les autres moines par son ascèse. Désirant une solitude plus grande, il se retira au désert dans une grotte, où il vécut de longues années en priant et en se nourrissant de quelques herbes. On raconte qu’un ange lui apportait sa nourriture.",
      "Son visage rayonnait de paix, et l’on venait de loin pour l’entendre. Il aimait surtout les enfants, dont le Seigneur a dit que le Royaume des cieux est à ceux qui leur ressemblent. Les mères lui amenaient leurs petits malades ; il les prenait dans ses bras, priait le Christ et les leur rendait guéris.",
      "Il s’endormit dans le Seigneur à un âge avancé, le visage lumineux. Ses icônes le montrent tenant dans ses bras un nouveau-né emmailloté. Les parents lui confient leurs enfants malades, et les couples qui n’ont pas d’enfant lui demandent son intercession."
    ],
    resume: true, voirAussi: ["alypios", "nicon", "pacome"]
  },
  gedeon: { nom: 'Saint Gédéon le Juste', type: 'Juste', fete: '26 novembre', medaillon: 'v/m-gedeon.webp' },
  jacquesSyrie: { nom: 'Saint Jacques le Solitaire de Syrie', type: 'Moine', fete: '26 novembre' },
  athanase: { nom: 'Saint Athanase et Saint Théodose de Tcherepovets, Disciples de Saint Serge de Radonège', type: 'Moines', fete: '26 novembre' },
  jacquesPersan: {
    nomHeros: 'Saint Jacques le Persan', nom: 'Saint et Grand-Martyr Jacques le Persan', type: 'Martyr', fete: '27 novembre', image: 'v/jacques-persan.webp', medaillon: 'v/m-jacques-persan.webp',
    extrait: 'Noble perse de la cour du roi Yazdgard Iᵉʳ, il renia d’abord le Christ pour garder la faveur du roi…',
    lettrine: 'N',
    vie: ['oble perse de la cour du roi Yazdgard Iᵉʳ, Jacques renia d’abord le Christ pour garder la faveur du roi. Une lettre de sa mère et de son épouse, qui pleuraient son reniement, le fit rentrer en lui-même : il confessa de nouveau sa foi devant le roi. Condamné, il fut démembré membre après membre, et à chaque coupure il rendait grâce à Dieu. Il acheva son martyre en 421.'],
    resume: true, voirAussi: ['vsevolod', 'diodore']
  },
  vsevolod: { nomHeros: 'Saint Vsévolod de Pskov', nom: 'Saint Vsévolod (Gabriel) de Pskov', type: 'Prince', fete: '27 novembre', image: 'v/c-vsevolod.webp', extrait: 'Prince de Novgorod chassé par la population en 1136, il se retira à Pskov, dont il devint le prince puis le saint patron. Il mourut en 1138.' },
  diodore: { nomHeros: 'Saint Diodore', nom: 'Saint Diodore, Higoumène de la Colline Saint-Georges', type: 'Moine', fete: '27 novembre', image: 'v/c-diodore.webp', extrait: 'Moine russe (1580-1633), il fonda et bâtit l’ermitage de la Colline Saint-Georges, près d’Olonets.' },
  /* ajoutés le 26 décembre 2026 : vies rédigées par Doxologie d'après la tradition, à relire ; icônes et crédits dans v/saints/ */
  barbe: {
    "nomHeros": "Sainte Barbe",
    "nom": "Sainte Barbe",
    "type": "Martyre",
    "fete": "4 décembre",
    "image": "v/saints/barbe.webp",
    "medaillon": "v/saints/m-barbe.webp",
    "extrait": "Enfermée par son père dans une tour, elle y fit percer une troisième fenêtre pour confesser la Sainte Trinité.",
    "lettrine": "F",
    "vie": [
      "ille unique d’un riche païen nommé Dioscore, Barbe vécut, selon la tradition, à Héliopolis, à la fin du IIIᵉ siècle ou au début du IVᵉ. Son père, jaloux de sa beauté, la tenait enfermée dans une haute tour. En contemplant de là le ciel et la terre, elle comprit que les idoles ne pouvaient en être les auteurs, et se mit à chercher le vrai Dieu.",
      "Instruite dans la foi par des chrétiens, elle reçut le baptême en secret. Son père faisait alors bâtir un bain éclairé par deux fenêtres ; en son absence, elle en fit ouvrir une troisième, et lui expliqua à son retour que trois lumières éclairent l’âme : le Père, le Fils et le Saint-Esprit.",
      "Furieux, Dioscore la livra lui-même au gouverneur. Ni les promesses ni les tortures ne purent la faire renier le Christ, et une chrétienne nommée Julienne, touchée par son courage, voulut partager son sort. Barbe fut décapitée de la main de son propre père, que la foudre frappa peu après.",
      "On l’invoque pour être préservé de la mort soudaine et ne pas quitter ce monde sans confession ni communion. Les mineurs, les artilleurs et les pompiers l’ont prise pour patronne."
    ],
    "resume": true,
    "voirAussi": [
      "lucie",
      "georges",
      "etienne"
    ]
  },
  sabbas: {
    "nomHeros": "Saint Sabbas le Sanctifié",
    "nom": "Saint Sabbas le Sanctifié",
    "type": "Moine",
    "fete": "5 décembre",
    "image": "v/saints/sabbas.webp",
    "medaillon": "v/saints/m-sabbas.webp",
    "extrait": "Père des moines du désert de Judée, il fonda la Grande Laure, où l’on prie sans interruption depuis plus de quinze siècles.",
    "lettrine": "N",
    "vie": [
      "é en 439 en Cappadoce, Sabbas fut confié tout enfant à des parents qui se disputaient son héritage. Las de ces querelles, il entra vers l’âge de huit ans dans un monastère voisin. On raconte qu’un jour, tenté de cueillir une pomme avant l’heure du repas, il la jeta à terre et résolut de ne plus jamais en manger.",
      "À dix-huit ans, il partit pour Jérusalem. Saint Euthyme le Grand, le trouvant trop jeune pour le désert, l’envoya d’abord au monastère de saint Théoctiste, où il servit humblement ses frères. Il obtint plus tard de vivre en solitaire, puis s’établit dans une grotte des gorges du Cédron.",
      "Des disciples l’y rejoignirent en grand nombre : ainsi naquit, vers 483, la Grande Laure. Ordonné prêtre malgré lui, il fut placé à la tête de tous les ermites de Palestine, et fonda d’autres monastères, des hospices et des hôpitaux. Il se rendit deux fois à Constantinople pour défendre auprès des empereurs la foi du concile de Chalcédoine et les pauvres de son pays.",
      "Il s’endormit dans le Seigneur en 532, à plus de quatre-vingt-dix ans. Le typikon qui porte le nom de son monastère a marqué les offices de toute l’Église orthodoxe. Emportées à Venise, ses reliques ont été rendues à la Laure en 1965 ; des moines y vivent encore aujourd’hui."
    ],
    "resume": true,
    "voirAussi": [
      "pacome",
      "danielStylite",
      "alypios"
    ]
  },
  nicolas: {
    "nomHeros": "Saint Nicolas de Myre",
    "nom": "Saint Nicolas de Myre",
    "type": "Hiérarque",
    "fete": "6 décembre",
    "image": "v/saints/nicolas.webp",
    "medaillon": "v/saints/m-nicolas.webp",
    "extrait": "Évêque de Myre en Lycie, il secourait les pauvres en secret et défendait les innocents : l’un des saints les plus aimés de toute l’Église.",
    "lettrine": "N",
    "vie": [
      "é à Patare, en Lycie, dans la seconde moitié du IIIᵉ siècle, Nicolas perdit jeune ses parents et distribua aux pauvres l’héritage qu’ils lui laissaient. Apprenant qu’un homme ruiné s’apprêtait à livrer ses trois filles à la prostitution, il jeta de nuit, par la fenêtre, une bourse d’or pour doter l’aînée, puis fit de même pour les deux autres. Surpris par le père, il lui fit promettre de n’en rien dire.",
      "Devenu archevêque de Myre, il fut, selon la tradition, emprisonné pour la foi pendant la persécution de Dioclétien, puis libéré sous saint Constantin. La tradition le compte aussi parmi les Pères du concile de Nicée, en 325, où fut confessée la divinité du Fils de Dieu contre Arius.",
      "Il arrêta de sa main l’épée du bourreau levée sur trois innocents, apparut en songe à l’empereur pour sauver trois officiers condamnés à tort, délivra sa ville de la famine et secourut des marins dans la tempête : c’est pourquoi les voyageurs et les gens de mer l’invoquent.",
      "Il s’endormit dans le Seigneur un 6 décembre, vers le milieu du IVᵉ siècle. Un baume parfumé coule de ses reliques, transportées en 1087 à Bari, en Italie, où l’on vient les vénérer du monde entier. L’Église lui consacre chaque jeudi, avec les saints apôtres."
    ],
    "resume": true,
    "voirAussi": [
      "spyridon",
      "ambroise",
      "ignace"
    ]
  },
  ambroise: {
    "nomHeros": "Saint Ambroise de Milan",
    "nom": "Saint Ambroise de Milan",
    "type": "Hiérarque",
    "fete": "7 décembre",
    "image": "v/saints/ambroise.webp",
    "medaillon": "v/saints/m-ambroise.webp",
    "extrait": "Gouverneur acclamé évêque alors qu’il n’était pas encore baptisé, il tint tête aux empereurs et baptisa saint Augustin.",
    "lettrine": "F",
    "vie": [
      "ils d’un haut fonctionnaire de l’Empire, Ambroise naquit à Trèves vers 340. Il devint avocat, puis gouverneur de la région de Milan. En 374, à la mort de l’évêque, orthodoxes et ariens se disputaient l’élection ; Ambroise vint à l’église apaiser la foule. Une voix d’enfant s’écria, dit-on : « Ambroise évêque ! », et tout le peuple reprit ce cri.",
      "Il n’était encore que catéchumène et tenta de se dérober. Il fut pourtant baptisé, puis sacré évêque quelques jours plus tard. Il donna ses biens aux pauvres et à l’Église, étudia les Pères grecs, et sa porte resta ouverte à tous. Il fit fondre des vases sacrés pour racheter des captifs.",
      "Il refusa de livrer une basilique aux ariens malgré les soldats de l’impératrice Justine : enfermé avec son peuple, il le fit chanter des hymnes et des psaumes en deux chœurs. En 390, après le massacre de Thessalonique, il interdit la communion à l’empereur Théodose jusqu’à ce qu’il ait fait pénitence publiquement.",
      "Ses homélies ouvrirent le cœur du jeune Augustin, qu’il baptisa dans la nuit de Pâques 387. Il s’endormit dans le Seigneur à l’aube du Samedi saint, le 4 avril 397. L’Église le fête le jour de son sacre."
    ],
    "resume": true,
    "voirAussi": [
      "nicolas",
      "ignace",
      "sebastien"
    ]
  },
  danielStylite: {
    "nomHeros": "Saint Daniel le Stylite",
    "nom": "Saint Daniel le Stylite",
    "type": "Moine",
    "fete": "11 décembre",
    "image": "v/saints/danielStylite.webp",
    "medaillon": "v/saints/m-danielStylite.webp",
    "extrait": "Disciple de saint Syméon, il vécut trente-trois ans sur une colonne près de Constantinople, priant pour la ville et conseillant les empereurs.",
    "lettrine": "D",
    "vie": [
      "ès avant sa naissance, au début du Vᵉ siècle, sa mère longtemps stérile l’avait promis à Dieu. Originaire de la région de Samosate, en Syrie, Daniel entra au monastère à l’âge de douze ans. Lors d’un voyage avec son higoumène, il rencontra saint Syméon le Stylite, qui le fit monter jusqu’à lui et le bénit.",
      "Parti pour Jérusalem, il fut détourné de sa route et envoyé vers Constantinople. Il y vécut environ neuf ans en reclus, au bord du Bosphore. Après la mort de saint Syméon, dont il reçut le manteau, il monta à son tour sur une colonne, exposé au vent, au gel et au soleil.",
      "Il y demeura trente-trois ans. Ordonné prêtre par le patriarche sans descendre de sa colonne, il enseignait la foule, guérissait les malades et recevait les empereurs venus lui demander conseil. Il ne quitta sa colonne qu’une fois, pour défendre la foi de Chalcédoine contre l’usurpateur Basilisque, qui finit par se rétracter.",
      "Il s’endormit dans le Seigneur en 493, après avoir laissé à ses disciples un court testament : garder l’humilité, l’obéissance et l’hospitalité, et ne jamais se séparer de l’Église, leur mère."
    ],
    "resume": true,
    "voirAussi": [
      "alypios",
      "sabbas",
      "pacome"
    ]
  },
  spyridon: {
    "nomHeros": "Saint Spyridon de Trimythonte",
    "nom": "Saint Spyridon de Trimythonte",
    "type": "Hiérarque",
    "fete": "12 décembre",
    "image": "v/saints/spyridon.webp",
    "medaillon": "v/saints/m-spyridon.webp",
    "extrait": "Berger devenu évêque, il garda ses brebis et sa simplicité, et confessa la Sainte Trinité au concile de Nicée.",
    "lettrine": "B",
    "vie": [
      "erger de l’île de Chypre, Spyridon vivait simplement, marié et père d’une fille nommée Irène. Sa maison était ouverte aux étrangers et aux pauvres. Après la mort de son épouse, sa charité le fit choisir comme évêque de Trimythonte ; il n’en continua pas moins à mener paître ses brebis, vêtu comme un paysan et coiffé du bonnet de jonc tressé que montrent ses icônes.",
      "On raconte que des voleurs entrés de nuit dans sa bergerie se trouvèrent liés par une force invisible. Au matin, il les délia par sa prière, les exhorta à gagner leur vie honnêtement, et leur donna un bélier pour qu’ils n’aient pas veillé en vain.",
      "Selon la tradition, il prit part au concile de Nicée, en 325. Pour montrer comment Dieu est un en trois Personnes, il serra dans sa main une brique : le feu s’en éleva, l’eau s’en écoula, et l’argile resta dans sa paume. Un philosophe que nul n’avait pu convaincre se rendit alors à la foi.",
      "Il s’endormit dans le Seigneur vers 348. Son corps, demeuré entier, repose depuis le XVᵉ siècle dans l’île de Corfou, dont il est le protecteur ; on le porte en procession dans la ville plusieurs fois par an."
    ],
    "resume": true,
    "voirAussi": [
      "nicolas",
      "ambroise",
      "ignace"
    ]
  },
  lucie: {
    "nomHeros": "Sainte Lucie de Syracuse",
    "nom": "Sainte Lucie de Syracuse",
    "type": "Martyre",
    "fete": "13 décembre",
    "image": "v/saints/lucie.webp",
    "medaillon": "v/saints/m-lucie.webp",
    "extrait": "Jeune fille de Syracuse, elle donna sa dot aux pauvres et confessa le Christ devant le gouverneur ; son nom évoque la lumière.",
    "lettrine": "J",
    "vie": [
      "eune fille d’une noble famille de Syracuse, en Sicile, Lucie avait promis en secret de consacrer sa vie au Christ. Sa mère Eutychie, qui l’ignorait, l’avait fiancée à un païen. Comme Eutychie souffrait depuis des années d’une perte de sang, toutes deux se rendirent à Catane pour prier au tombeau de sainte Agathe.",
      "Lucie y vit en songe la sainte martyre, qui lui annonça la guérison de sa mère et son propre combat. Eutychie, guérie, laissa sa fille libre de suivre sa vocation, et elles distribuèrent aux pauvres les biens réservés à la dot.",
      "Le fiancé, dépité, la dénonça comme chrétienne au gouverneur Paschase, pendant la persécution de Dioclétien. Condamnée à être livrée à la débauche, elle devint si lourde, dit la tradition, que ni les soldats ni des bœufs ne purent la déplacer ; le feu ne lui fit aucun mal. Elle mourut par l’épée, vers 304.",
      "Son nom vient du mot latin qui signifie « lumière ». Vénérée en Orient comme en Occident, elle est invoquée par ceux qui souffrent des yeux."
    ],
    "resume": true,
    "voirAussi": [
      "barbe",
      "sebastien",
      "etienne"
    ]
  },
  danielProphete: {
    "nomHeros": "Saint Daniel le Prophète",
    "nom": "Saint Daniel le Prophète",
    "type": "Prophète",
    "fete": "17 décembre",
    "image": "v/saints/danielProphete.webp",
    "medaillon": "v/saints/m-danielProphete.webp",
    "extrait": "Déporté à Babylone, il resta fidèle à Dieu à la cour des rois ; jeté dans la fosse aux lions, il en sortit sans blessure.",
    "lettrine": "D",
    "vie": [
      "escendant de la tribu de Juda, Daniel fut emmené captif à Babylone, encore adolescent, avec Ananias, Azarias et Misaël. Choisis pour servir à la cour du roi Nabuchodonosor, les quatre jeunes gens refusèrent les mets de la table royale pour ne pas transgresser la Loi, et se contentèrent de légumes et d’eau ; leur visage n’en fut que plus beau.",
      "Dieu lui donna l’intelligence des songes. Il révéla au roi le rêve de la grande statue, brisée par une pierre détachée de la montagne sans aucune main. Les Pères y ont vu le Christ, né de la Vierge sans semence humaine, dont le royaume n’aura pas de fin. Tout jeune encore, il avait sauvé la chaste Suzanne, accusée à tort par deux vieillards.",
      "Sous le roi Darius, des jaloux firent interdire toute prière adressée à un autre qu’au roi. Daniel continua de prier trois fois par jour, les fenêtres ouvertes vers Jérusalem. Jeté dans la fosse aux lions, il en sortit indemne, car Dieu avait fermé la gueule des bêtes.",
      "Il contempla dans une vision le Fils de l’homme venant sur les nuées du ciel, à qui fut donné un règne éternel : le Seigneur Jésus s’est appliqué ces paroles à lui-même. L’Église fête Daniel avec les trois jeunes gens de la fournaise, peu avant la Nativité qu’il annonça."
    ],
    "resume": true,
    "voirAussi": [
      "david",
      "etienne",
      "ignace"
    ]
  },
  sebastien: {
    "nomHeros": "Saint Sébastien",
    "nom": "Saint Sébastien",
    "type": "Martyr",
    "fete": "18 décembre",
    "image": "v/saints/sebastien.webp",
    "medaillon": "v/saints/m-sebastien.webp",
    "extrait": "Officier de la garde impériale, il soutenait en secret les chrétiens emprisonnés ; percé de flèches, il revint confesser sa foi devant l’empereur.",
    "lettrine": "O",
    "vie": [
      "fficier de la garde impériale à Rome, à la fin du IIIᵉ siècle, Sébastien avait la confiance de l’empereur Dioclétien. Chrétien en secret, il se servait de sa charge pour visiter les prisonniers, les nourrir et les encourager à tenir bon. Par sa parole et ses guérisons, il amena à la foi des gardiens, des magistrats et leurs familles.",
      "Dénoncé, il comparut devant l’empereur, qui lui reprocha son ingratitude. Il répondit qu’il n’avait cessé de prier le vrai Dieu pour le salut de l’Empire. On l’attacha à un poteau, et des archers le percèrent de flèches, puis le laissèrent pour mort.",
      "Une veuve chrétienne, Irène, vint de nuit pour l’ensevelir et le trouva vivant ; elle le soigna chez elle. À peine guéri, au lieu de fuir, il alla se placer sur le passage de l’empereur et lui reprocha son injustice envers les chrétiens. Dioclétien le fit battre à mort, vers 288.",
      "Son corps, jeté dans un égout, fut retrouvé par une chrétienne nommée Lucine et enterré dans les catacombes de la voie Appienne, où s’élève la basilique qui porte son nom."
    ],
    "resume": true,
    "voirAussi": [
      "georges",
      "lucie",
      "etienne"
    ]
  },
  ignace: {
    "nomHeros": "Saint Ignace d’Antioche",
    "nom": "Saint Ignace d’Antioche",
    "type": "Hiéromartyr",
    "fete": "20 décembre",
    "image": "v/saints/ignace.webp",
    "medaillon": "v/saints/m-ignace.webp",
    "extrait": "Conduit à Rome pour y être livré aux bêtes, il écrivit en chemin sept lettres qui comptent parmi les plus anciens trésors de l’Église.",
    "lettrine": "S",
    "vie": [
      "uccesseur des apôtres à la tête de l’Église d’Antioche, Ignace se donnait à lui-même le nom de « Théophore », celui qui porte Dieu. Une ancienne tradition voit en lui l’enfant que le Seigneur plaça au milieu de ses disciples, et en fait, avec saint Polycarpe de Smyrne, un disciple de saint Jean le Théologien.",
      "Arrêté sous l’empereur Trajan, au début du IIᵉ siècle, il fut condamné à être livré aux bêtes à Rome. Enchaîné à dix soldats, il traversa l’Asie Mineure ; à chaque étape, les Églises envoyaient leurs évêques et leurs fidèles le saluer.",
      "En chemin, il écrivit sept lettres : à six Églises et à saint Polycarpe. Il y exhorte les chrétiens à rester unis autour de leur évêque et à se rassembler pour l’Eucharistie, qu’il appelle « remède d’immortalité ». Aux Romains, il demanda de ne rien tenter pour le sauver : « Je suis le froment de Dieu », leur dit-il, moulu par la dent des bêtes pour devenir un pain pur du Christ.",
      "Il souffrit le martyre dans l’amphithéâtre, vers 107. Les fidèles recueillirent les quelques ossements que les lions avaient laissés, et les rapportèrent à Antioche comme un trésor."
    ],
    "resume": true,
    "voirAussi": [
      "etienne",
      "ambroise",
      "nicolas"
    ]
  },
  naum: {
    "nomHeros": "Saint Naum d’Ohrid",
    "nom": "Saint Naum d’Ohrid",
    "type": "Moine",
    "fete": "23 décembre",
    "image": "v/saints/naum.webp",
    "medaillon": "v/saints/m-naum.webp",
    "extrait": "Disciple des saints Cyrille et Méthode, il porta l’Évangile aux Slaves dans leur langue et fonda un monastère au bord du lac d’Ohrid.",
    "lettrine": "C",
    "vie": [
      "ompagnon des saints Cyrille et Méthode, Naum les suivit dans leur mission auprès des Slaves de Moravie. Il travailla avec eux à traduire les Écritures et les offices, pour que ces peuples puissent prier Dieu dans leur propre langue.",
      "Après la mort de saint Méthode, en 885, ses disciples furent persécutés par le clergé germanique, emprisonnés, puis chassés. Naum gagna la Bulgarie avec saint Clément et saint Angélaire. Le prince Boris les reçut avec joie, et Naum y enseigna plusieurs années l’écriture slavonne et la foi.",
      "Il rejoignit ensuite saint Clément dans la région d’Ohrid et prit sa suite auprès des élèves. Vers 905, il bâtit au bord du lac un monastère dédié aux saints archanges, où il devint moine et passa ses dernières années dans la prière.",
      "Il s’endormit dans le Seigneur le 23 décembre 910. Son tombeau se trouve toujours dans l’église du monastère qui porte son nom. On y vient de tous les Balkans demander la guérison, surtout pour les malades de l’esprit. Il est aussi fêté le 20 juin."
    ],
    "resume": true,
    "voirAussi": [
      "sabbas",
      "pacome",
      "nicolas"
    ]
  },
  etienne: {
    "nomHeros": "Saint Étienne",
    "nom": "Saint Étienne, Premier Martyr",
    "type": "Martyr",
    "fete": "27 décembre",
    "image": "v/saints/etienne.webp",
    "medaillon": "v/saints/m-etienne.webp",
    "extrait": "L’un des sept premiers diacres, il fut le premier à donner sa vie pour le Christ, en priant pour ceux qui le lapidaient.",
    "lettrine": "Q",
    "vie": [
      "uand les disciples se multiplièrent à Jérusalem, les apôtres demandèrent de choisir sept hommes pour le service des tables et des veuves. Étienne fut le premier d’entre eux, « homme plein de foi et d’Esprit Saint ». Il accomplissait de grands prodiges parmi le peuple, et nul ne pouvait résister à la sagesse de ses paroles.",
      "Accusé par de faux témoins d’avoir blasphémé contre le Temple et contre Moïse, il fut traîné devant le Sanhédrin, et tous virent son visage semblable à celui d’un ange. Il leur rappela l’histoire du peuple de Dieu depuis Abraham, et leur reprocha d’avoir, comme leurs pères, résisté à l’Esprit Saint et mis à mort le Juste.",
      "Levant les yeux, il vit la gloire de Dieu et Jésus debout à la droite du Père. On l’entraîna hors de la ville pour le lapider, tandis que les témoins déposaient leurs vêtements aux pieds d’un jeune homme appelé Saul, le futur apôtre Paul. À genoux, il pria pour ses bourreaux : « Seigneur, ne leur impute pas ce péché », et s’endormit.",
      "Ses reliques furent retrouvées en 415 près de Jérusalem, puis portées à Constantinople. Son récit se lit aux chapitres 6 et 7 des Actes des Apôtres. L’Église le fête au troisième jour de la Nativité : le premier des martyrs auprès du Sauveur nouveau-né."
    ],
    "resume": true,
    "voirAussi": [
      "ignace",
      "sebastien",
      "barbe"
    ]
  }
};

const GAULOIS = [
  { groupe: 1, nom: 'Saint Basle', sous: 'ermite en Champagne', medaillon: 'v/m-basle.webp' },
  { groupe: 2, nom: 'Saint Amateur d’Autun', sous: 'évêque (Morvan, Saône-et-Loire, Bourgogne)' },
  { groupe: 2, nom: 'Saint Martin d’Autun', sous: 'évêque (Morvan, Saône-et-Loire, Bourgogne)' },
  { groupe: 2, nom: 'Sainte Magnance', sous: 'moniale, disciple de saint Germain d’Auxerre' },
  { groupe: 2, nom: 'Saint Maurin d’Agen', sous: 'diacre, martyr à Lectoure (Lomagne, Gers, Gascogne)' },
  { groupe: 2, nom: 'Saint Sutic', sous: 'ermite à Guisseny (Finistère, Bretagne)' },
  { groupe: 2, nom: 'Saint Didier', sous: 'évêque (Lot, Quercy) (aussi fêté le 15)' },
  { groupe: 2, nom: 'Saint Sébaud de Trèves', sous: 'évêque (Rhénanie, Allemagne)' }
];

const JOURS = {
  '2026-11-26': {
    une: 'alypios', ton: 8, jeune: 'Jeûne de la Nativité', jeuneNiveau: 'vin-huile',
    fetes: ['nicon', 'georges', 'innocent', 'stylianos'],
    synaxaire: [['alypios', 'nicon'], ['georges', 'innocent', 'stylianos', 'gedeon', 'jacquesSyrie', 'athanase']],
    gaulois: GAULOIS,
    apotre: '1tim3', evangile: 'luc16a', hymnes: 'h26'
  },
  '2026-11-27': {
    une: 'jacquesPersan', ton: 8, jeune: 'Jeûne de la Nativité', jeuneNiveau: 'vin-huile',
    fetes: ['vsevolod', 'diodore'],
    synaxaire: [['jacquesPersan'], ['vsevolod', 'diodore']],
    gaulois: [],
    apotre: '1tim4', evangile: 'luc16b', hymnes: 'h27'
  }
};

const JEUNE = {
  titre: 'Règles du jeûne', pastille: 'Vin et huile permis',
  texte: 'Aujourd’hui, le vin et l’huile sont permis, mais les fidèles s’abstiennent de viande, produits laitiers, œufs et poisson.',
  note: 'Le jeûne s’accompagne d’un effort de prière et de charité envers le prochain.',
  avert: 'Règles données à titre indicatif. Toute adaptation à votre situation se fait sous la supervision d’une autorité spirituelle.'
};
const TONS = {
  8: { vers: ['Des tons tu es le sceau, Quatrième plagal,', 'Puisque ta mélodie toute beauté renferme.', 'Tu rends large et sublime le rythme vocal,', 'Toi le couronnement des modes et leur terme.', 'Comme apogée des tons, comme aboutissement,', 'Je t’en vois le sommet et leur achèvement.'],
       source: 'Saint Jean Damascène', oeuvre: 'Octoèque',
       texte: 'Huit tons (l’Octoéchos) se succèdent, un par semaine : chacun donne leur mélodie aux hymnes des offices.' }
};

/* Textes bibliques : [référence, versets] */
const LECTURES = {
  luc16a: { titre: 'L’Évangile', ref: 'Luc 16.1-9', debut: 1, v: [
    'Or il disait aussi à ses disciples : Il y avait un homme riche, qui avait un économe, et celui-ci lui fut dénoncé comme dissipant ses biens.',
    'Et l’ayant appelé, il lui dit : Qu’est-ce que j’entends dire de toi ? Rends compte de ton administration ; car tu ne peux plus administrer.',
    'Mais l’économe dit en lui-même : Que ferai-je, puisque mon maître m’ôte l’administration ? Labourer, je ne le puis. Mendier, j’en ai honte.',
    'Je sais ce que je ferai, afin que, quand je serai destitué de l’administration, ils me reçoivent dans leurs maisons.',
    'Et ayant appelé chacun des débiteurs de son maître, il dit au premier : Combien dois-tu à mon maître ?',
    'Cent mesures d’huile, répondit-il. Et il lui dit : Prends ton billet, assieds-toi vite, et écris cinquante.',
    'Il dit ensuite à un autre : Et toi, combien dois-tu ? Cent mesures de blé, répondit-il. Et il lui dit : Prends ton billet, et écris quatre-vingts.',
    'Le maître loua l’économe infidèle de ce qu’il avait agi prudemment. Car les enfants de ce siècle sont plus prudents à l’égard de leurs semblables que ne le sont les enfants de lumière.',
    'Et moi, je vous dis : Faites-vous des amis avec les richesses injustes, pour qu’ils vous reçoivent dans les tabernacles éternels, quand elles viendront à vous manquer.'] },
  '1tim3': { titre: 'L’Apôtre', ref: '1 Timothée 3.1-13', debut: 1, v: [
    'Cette parole est certaine : Si quelqu’un aspire à être évêque, il désire une œuvre excellente.',
    'Il faut donc que l’évêque soit irréprochable, mari d’une seule femme, sobre, prudent, convenable, hospitalier, propre à enseigner ;',
    'qu’il ne soit pas adonné au vin, ni violent, mais doux, non querelleur, n’aimant pas l’argent ;',
    'gouvernant bien sa propre maison, tenant ses enfants dans la soumission, avec toute honnêteté ;',
    'car, si quelqu’un ne sait pas conduire sa propre maison, comment prendra-t-il soin de l’Église de Dieu ?',
    'Il ne faut pas qu’il soit un nouveau converti, de peur qu’enflé d’orgueil il ne tombe sous le jugement du diable.',
    'Il faut aussi qu’il reçoive un bon témoignage de ceux du dehors, afin de ne pas tomber dans l’opprobre et dans les pièges du diable.',
    'Les diacres aussi doivent être honnêtes, éloignés de la duplicité, des excès du vin, d’un gain sordide,',
    'conservant le mystère de la foi dans une conscience pure.',
    'Qu’on les éprouve d’abord, et qu’ils exercent ensuite leur ministère, s’ils sont sans reproche.',
    'Les femmes, de même, doivent être honnêtes, non médisantes, sobres, fidèles en toutes choses.',
    'Les diacres doivent être maris d’une seule femme, et diriger bien leurs enfants et leurs propres maisons ;',
    'car ceux qui remplissent convenablement leur ministère s’acquièrent un rang honorable, et une grande assurance dans la foi en Jésus-Christ.'] },
  '1tim4': { titre: 'L’Apôtre', ref: '1 Timothée 4.4-8, 16', debut: 4, v: [
    'Car tout ce que Dieu a créé est bon, et rien ne doit être rejeté, pourvu qu’on le prenne avec actions de grâces,',
    'parce que tout est sanctifié par la parole de Dieu et par la prière.',
    'En exposant ces choses aux frères, tu seras un bon ministre de Jésus-Christ, nourri des paroles de la foi et de la bonne doctrine que tu as exactement suivie.',
    'Repousse les contes profanes et absurdes. Exerce-toi à la piété ;',
    'car l’exercice corporel est utile à peu de chose, tandis que la piété est utile à tout, ayant la promesse de la vie présente et de celle qui est à venir.',
    '16|Veille sur toi-même et sur ton enseignement ; persévère dans ces choses, car, en agissant ainsi, tu te sauveras toi-même, et tu sauveras ceux qui t’écoutent.'] },
  luc16b: { titre: 'L’Évangile', ref: 'Luc 16.15-18 ; 17.1-4', debut: 15, v: [
    'Jésus leur dit : Vous, vous cherchez à paraître justes devant les hommes, mais Dieu connaît vos cœurs ; car ce qui est élevé parmi les hommes est une abomination devant Dieu.',
    'La loi et les prophètes ont subsisté jusqu’à Jean ; depuis lors, le royaume de Dieu est annoncé, et chacun use de violence pour y entrer.',
    'Il est plus facile que le ciel et la terre passent, qu’il ne l’est qu’un seul trait de lettre de la loi vienne à tomber.',
    'Quiconque répudie sa femme et en épouse une autre commet un adultère, et quiconque épouse une femme répudiée par son mari commet un adultère.',
    '1|Jésus dit à ses disciples : Il est impossible qu’il n’arrive pas des scandales ; mais malheur à celui par qui ils arrivent !',
    'Il vaudrait mieux pour lui qu’on mît à son cou une pierre de moulin et qu’on le jetât dans la mer, que s’il scandalisait un de ces petits.',
    'Prenez garde à vous-mêmes. Si ton frère a péché, reprends-le ; et, s’il se repent, pardonne-lui.',
    'Et s’il a péché contre toi sept fois dans un jour et que sept fois il revienne à toi, disant : Je me repens, tu lui pardonneras.'] }
};

const JEAN1 = {
  livre: 'Jean', chapitre: 1, chapitres: 21,
  fr: [
    'Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.',
    'Elle était au commencement avec Dieu.',
    'Toutes choses ont été faites par elle ; et rien de ce qui a été fait n’a été fait sans elle.',
    'En elle était la vie et la vie était la lumière des hommes.',
    'Et la lumière luit dans les ténèbres, et les ténèbres ne l’ont point reçue.',
    'Il parut un homme, envoyé de Dieu ; son nom était Jean.',
    'Il vint pour être témoin, pour rendre témoignage à la lumière, afin que tous crussent par lui.',
    'Il n’était pas lui-même la lumière, mais il devait rendre témoignage à la lumière.',
    'C’était là la véritable lumière qui éclaire tout homme venant au monde.',
    'Il était dans le monde, et le monde a été fait par lui, et le monde ne l’a point connu.',
    'Il est venu chez les siens, et les siens ne l’ont point accueilli.',
    'Mais à tous ceux qui l’ont reçu, à ceux qui croient en son nom, il a donné le pouvoir de devenir enfants de Dieu,',
    'lesquels sont nés, non du sang, ni de la volonté de la chair, ni de la volonté de l’homme, mais de Dieu.',
    'Et la Parole a été faite chair, et elle a habité parmi nous, pleine de grâce et de vérité ; et nous avons contemplé sa gloire, une gloire comme la gloire du Fils unique venu du Père.'
  ],
  grc: ['Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.',
    'οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν.',
    'πάντα δι’ αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν ὃ γέγονεν.',
    'ἐν αὐτῷ ζωὴ ἦν, καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων·',
    'καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει, καὶ ἡ σκοτία αὐτὸ οὐ κατέλαβεν.',
    'Ἐγένετο ἄνθρωπος ἀπεσταλμένος παρὰ θεοῦ, ὄνομα αὐτῷ Ἰωάννης·',
    'οὗτος ἦλθεν εἰς μαρτυρίαν, ἵνα μαρτυρήσῃ περὶ τοῦ φωτός, ἵνα πάντες πιστεύσωσι δι’ αὐτοῦ.',
    'οὐκ ἦν ἐκεῖνος τὸ φῶς, ἀλλ’ ἵνα μαρτυρήσῃ περὶ τοῦ φωτός.',
    'Ἦν τὸ φῶς τὸ ἀληθινόν, ὃ φωτίζει πάντα ἄνθρωπον, ἐρχόμενον εἰς τὸν κόσμον.',
    'ἐν τῷ κόσμῳ ἦν, καὶ ὁ κόσμος δι’ αὐτοῦ ἐγένετο, καὶ ὁ κόσμος αὐτὸν οὐκ ἔγνω.',
    'εἰς τὰ ἴδια ἦλθε, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον.',
    'ὅσοι δὲ ἔλαβον αὐτόν, ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι, τοῖς πιστεύουσιν εἰς τὸ ὄνομα αὐτοῦ,',
    'οἳ οὐκ ἐξ αἱμάτων οὐδὲ ἐκ θελήματος σαρκὸς οὐδὲ ἐκ θελήματος ἀνδρὸς, ἀλλ’ ἐκ θεοῦ ἐγεννήθησαν.',
    'Καὶ ὁ λόγος σὰρξ ἐγένετο καὶ ἐσκήνωσεν ἐν ἡμῖν, καὶ ἐθεασάμεθα τὴν δόξαν αὐτοῦ, δόξαν ὡς μονογενοῦς παρὰ πατρός, πλήρης χάριτος καὶ ἀληθείας.'],
  cu: ['Въ началѣ бѣ Слово, и Слово бѣ къ Богу, и Богъ бѣ Слово.',
    'Сіе бѣ искони къ Богу.',
    'Вся Тѣмъ быша, и безъ Него ничтоже бысть, еже бысть.',
    'Въ Томъ животъ бѣ, и животъ бѣ свѣтъ человѣкомъ.',
    'И свѣтъ во тмѣ свѣтится, и тма его не объятъ.',
    'Бысть человѣкъ посланъ отъ Бога, имя ему Іоаннъ.',
    'Сей пріиде во свидѣтельство, да свидѣтельствуетъ о Свѣтѣ, да вси вѣру имутъ ему.',
    'Не бѣ той свѣтъ, но да свидѣтельствуетъ о Свѣтѣ.',
    'Бѣ Свѣтъ истинный, Иже просвѣщаетъ всякаго человѣка грядущаго въ міръ.',
    'Въ мірѣ бѣ, и міръ Тѣмъ бысть, и міръ Его не позна.',
    'Во своя пріиде, и свои Его не пріяша.',
    'Елицы же пріяша Его, даде имъ область чадомъ Божіимъ быти, вѣрующымъ во имя Его,',
    'Иже ни отъ кровей, ни отъ похоти плотскія, ни отъ похоти мужескія, но отъ Бога родишася.',
    'И Слово плоть бысть, и вселися въ ны, и видѣхомъ славу Его, славу яко Единороднаго отъ Отца, исполнь благодати и истины.'],
  en: ['In the beginning was the Word, and the Word was with God, and the Word was God.',
    'The same was in the beginning with God.',
    'All things were made by him; and without him was not any thing made that was made.',
    'In him was life; and the life was the light of men.',
    'And the light shineth in darkness; and the darkness comprehended it not.',
    'There was a man sent from God, whose name was John.',
    'The same came for a witness, to bear witness of the Light, that all men through him might believe.',
    'He was not that Light, but was sent to bear witness of that Light.',
    'That was the true Light, which lighteth every man that cometh into the world.',
    'He was in the world, and the world was made by him, and the world knew him not.',
    'He came unto his own, and his own received him not.',
    'But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:',
    'Which were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.',
    'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.'],
  la: [
    'In principio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum.',
    'Hoc erat in principio apud Deum.',
    'Omnia per ipsum facta sunt : et sine ipso factum est nihil, quod factum est.',
    'In ipso vita erat, et vita erat lux hominum :',
    'et lux in tenebris lucet, et tenebræ eam non comprehenderunt.',
    'Fuit homo missus a Deo, cui nomen erat Joannes.',
    'Hic venit in testimonium ut testimonium perhiberet de lumine, ut omnes crederent per illum.',
    'Non erat ille lux, sed ut testimonium perhiberet de lumine.',
    'Erat lux vera, quæ illuminat omnem hominem venientem in hunc mundum.',
    'In mundo erat, et mundus per ipsum factus est, et mundus eum non cognovit.',
    'In propria venit, et sui eum non receperunt.',
    'Quotquot autem receperunt eum, dedit eis potestatem filios Dei fieri, his qui credunt in nomine ejus :',
    'qui non ex sanguinibus, neque ex voluntate carnis, neque ex voluntate viri, sed ex Deo nati sunt.',
    'Et Verbum caro factum est, et habitavit in nobis : et vidimus gloriam ejus, gloriam quasi unigeniti a Patre, plenum gratiæ et veritatis.'
  ]
};

const COMMENTAIRES = [
  { auteur: 'Saint Cyrille, archevêque d’Alexandrie', oeuvre: 'Commentary on the Gospel of John, Book 1', image: 'v/m-cyrille.webp',
    texte: 'Au commencement était le Verbe, et le Verbe était auprès de Dieu, et le Verbe était Dieu. En vérité, l’esprit des saints Évangélistes est inspiré de Dieu, et leur regard, tel celui qui contemple du haut d’un promontoire escarpé, embrasse de…' },
  { auteur: 'Le Bienheureux Augustin, évêque d’Hippone', oeuvre: 'Catena Aurea by Aquinas', image: 'v/m-augustin.webp',
    texte: 'Au commencement était le Verbe, et le Verbe était auprès de Dieu, et le Verbe était Dieu. Le terme grec logos signifie à la fois « Verbe » et « Raison ». Toutefois, dans ce passage, il convient de l’interpréter comme « Verbe », car i…' },
  { auteur: 'Saint Jean Chrysostome, Archevêque de Constantinople', oeuvre: 'Homily on the Gospel of John 2', image: 'v/m-chrysostome.webp', texte: '' }
];

const SAUVEGARDES = [
  { ref: 'Luc 11, 3', texte: 'Donne-nous chaque jour notre pain quotidien,', couleur: 'jaune' },
  { ref: '1 Jean 5, 16', texte: 'Si quelqu’un voit son frère pécher d’un péché qui ne mène point à la mort, il priera, et il lui donnera la vie ; il la donnera à ceux qui pèchent d’un péché qui ne mène point à la mort.', couleur: 'jaune' }
];

const HYMNES = {
  h26: [
    { genre: 'Tropaire', ton: 1, titre: 'Du saint du jour', lettrine: 'C', texte: 'olonne de patience, tu imitas les Pères de jadis : / dans ses souffrances Job, dans ses épreuves Joseph ; / tu menas la vie des Anges incorporels en ton corps, / vénérable Père Alypios, / intercède auprès du Christ notre Dieu, / pour qu’il accorde à nos âmes le salut.' },
    { genre: 'Kondakion', ton: 6, titre: 'Du saint du jour', lettrine: 'I', texte: 'mitant la vie des Anges, tu méprisas / les charmes de ce monde comme cendre et scories / et nous montras le chemin du repentir, / théophore et vénérable Nicon…' }
  ],
  h27: [
    { genre: 'Tropaire', ton: 4, titre: 'Du saint du jour', lettrine: 'T', texte: 'on martyr, Seigneur, dans son combat / a reçu de toi, notre Dieu, la couronne d’incorruptibilité ; / armé de ta force, il a terrassé les tyrans / et brisé l’impuissante audace des démons ; / par ses prières, sauve nos âmes.' }
  ]
};

const PRIERES = {
  initiales: { titre: 'Prières initiales', image: 'v/initiales-chapelet.webp', blocs: [
    ['Au nom du Père, et du Fils, et du Saint-Esprit. Amen.'],
    ['Gloire à toi, notre Dieu, gloire à toi.'],
    ['Roi céleste, Consolateur, Esprit de vérité, toi qui es partout présent et qui emplis tout, trésor des biens et donateur de vie, viens et demeure en nous, purifie-nous de toute souillure et sauve nos âmes, toi qui es bonté.'],
    ['Saint Dieu, Saint Fort, Saint Immortel, aie pitié de nous.', '(trois fois)'],
    ['Gloire au Père, et au Fils, et au Saint-Esprit, maintenant et toujours et aux siècles des siècles. Amen.'],
    ['Très Sainte Trinité, aie pitié de nous ; Seigneur, purifie-nous de nos péchés ; Maître, pardonne-nous nos iniquités ; Saint, visite-nous et guéris nos infirmités, à cause de ton nom.'],
    ['Seigneur, aie pitié.', '(trois fois)'],
    ['Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd’hui notre pain substantiel, remets-nous nos dettes comme nous remettons à nos débiteurs, et ne nous laisse pas entrer en tentation, mais délivre-nous du Malin.']
  ] },
  psaume50: { titre: 'Psaume 50', image: 'v/psaume50.webp', blocs: [
    ['Aie pitié de moi, ô Dieu, dans ta bonté ; selon ta grande miséricorde, efface mes transgressions ;'],
    ['lave-moi complètement de mon iniquité, et purifie-moi de mon péché.'],
    ['Car je reconnais mes transgressions, et mon péché est constamment devant moi.'],
    ['J’ai péché contre toi seul, et j’ai fait ce qui est mal à tes yeux, en sorte que tu seras juste dans ta sentence, sans reproche dans ton jugement.'],
    ['Voici, je suis né dans l’iniquité, et ma mère m’a conçu dans le péché.'],
    ['Mais tu veux que la vérité soit au fond du cœur : fais donc pénétrer la sagesse au dedans de moi !'],
    ['Purifie-moi avec l’hysope, et je serai pur ; lave-moi, et je serai plus blanc que la neige.'],
    ['Annonce-moi l’allégresse et la joie, et les os que tu as brisés se réjouiront.'],
    ['Détourne ton regard de mes péchés, efface toutes mes iniquités.'],
    ['Ô Dieu ! crée en moi un cœur pur, renouvelle en moi un esprit bien disposé.'],
    ['Ne me rejette pas loin de ta face, ne me retire pas ton esprit saint.'],
    ['Rends-moi la joie de ton salut, et qu’un esprit de bonne volonté me soutienne !'],
    ['J’enseignerai tes voies à ceux qui les transgressent, et les pécheurs reviendront à toi.'],
    ['Seigneur ! ouvre mes lèvres, et ma bouche publiera ta louange.'],
    ['Les sacrifices qui sont agréables à Dieu, c’est un esprit brisé : ô Dieu ! tu ne dédaignes pas un cœur brisé et contrit.']
  ] },
  notrePere: { titre: 'Notre Père', image: 'v/notre-pere.webp', blocs: [
    ['Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel.'],
    ['Donne-nous aujourd’hui notre pain substantiel ; remets-nous nos dettes, comme nous aussi nous remettons à nos débiteurs ;'],
    ['et ne nous laisse pas entrer dans la tentation, mais délivre-nous du Malin.'],
    ['Car à toi appartiennent le règne, la puissance et la gloire, Père, Fils et Saint-Esprit, maintenant et toujours, et aux siècles des siècles. Amen.', 'le prêtre']
  ] },
  ilEstDigne: { titre: 'Il est digne', image: 'v/il-est-digne2.webp', blocs: [
    ['Il est digne en vérité de te dire bienheureuse, ô Mère de Dieu, toujours bienheureuse et toute immaculée, et Mère de notre Dieu.'],
    ['Plus vénérable que les chérubins et incomparablement plus glorieuse que les séraphins, toi qui sans corruption enfantas Dieu le Verbe, véritablement Mère de Dieu, nous te magnifions.']
  ] },
  route: { titre: 'Prière pour la route', image: 'v/priere-route.webp?2', blocs: [
    ['Seigneur Jésus-Christ notre Dieu, toi qui es le chemin, la vérité et la vie, toi qui as fait route avec Luc et Cléophas vers Emmaüs, accompagne aussi tes serviteurs sur ce chemin.'],
    ['Garde-nous de tout mal, de tout danger et de toute mauvaise rencontre ; conduis-nous en paix et en bonne santé, et ramène-nous sains et saufs.'],
    ['Car tu es notre guide et notre gardien, et nous te rendons gloire, avec ton Père éternel et ton très saint, bon et vivifiant Esprit, maintenant et toujours, et aux siècles des siècles. Amen.']
  ] },
  jesus: { titre: 'Prière de Jésus', sous: 'La prière du cœur', image: 'v/ecritures-manuscrit.webp', blocs: [
    ['Seigneur Jésus-Christ, Fils de Dieu, aie pitié de moi, pécheur.'],
    ['On la répète lentement, à tout moment de la journée, en gardant l’attention dans le cœur : en marchant, au travail, avant de s’endormir.', '', 'rubrique']
  ] },
  rejouisToi: { titre: 'Réjouis-toi, Mère de Dieu', image: 'v/il-est-digne.webp', blocs: [
    ['Mère de Dieu et Vierge, réjouis-toi, Marie pleine de grâce, le Seigneur est avec toi.'],
    ['Tu es bénie entre les femmes, et le fruit de ton sein est béni, car tu as enfanté le Sauveur de nos âmes.']
  ] },
  ange: { titre: 'Prière à l’ange gardien', image: 'v/ange-gardien.webp', blocs: [
    ['Saint ange de Dieu, mon gardien, toi qui m’as été donné du ciel pour me protéger, je te prie avec ferveur :'],
    ['éclaire-moi aujourd’hui, garde-moi de tout mal, guide-moi vers le bien et conduis-moi sur le chemin du salut. Amen.']
  ] },
  ephrem: { titre: 'Prière de saint Éphrem', sous: 'Surtout pendant le Carême', image: 'v/ephrem-manuscrit.webp?2', blocs: [
    ['Seigneur et Maître de ma vie, ne m’abandonne pas à l’esprit d’oisiveté, de découragement, de domination et de vaines paroles.'],
    ['Accorde plutôt à ton serviteur un esprit de chasteté, d’humilité, de patience et d’amour.'],
    ['Oui, Seigneur et Roi, donne-moi de voir mes fautes et de ne pas juger mon frère, car tu es béni aux siècles des siècles. Amen.'],
    ['Après chacune des trois demandes, on fait une grande métanie (prosternation).', '', 'rubrique']
  ] },
  defunts: { titre: 'Prière pour les défunts', image: 'v/defunts-calice.webp', blocs: [
    ['Souviens-toi, Seigneur, de l’âme de ton serviteur (de ta servante) N., qui s’est endormi(e) dans l’espérance de la résurrection et de la vie éternelle.'],
    ['Avec les saints, ô Christ, donne le repos à son âme, là où il n’y a ni douleur, ni tristesse, ni gémissement, mais la vie sans fin.'],
    ['Mémoire éternelle !']
  ] },
  etude: { titre: 'Avant l’étude ou le travail', image: 'v/travail-nazareth.webp?2', blocs: [
    ['Seigneur très bon, envoie-nous la grâce de ton Esprit Saint, qui donne l’intelligence et affermit nos forces,'],
    ['afin que, attentifs à ce que nous apprenons et à ce que nous faisons, nous grandissions pour ta gloire, pour la joie de nos proches et pour le bien de l’Église et de tous. Amen.']
  ] },
  symbole: { titre: 'Credo', sous: 'Symbole de la foi', image: 'v/credo-main.webp', blocs: [
    ['Je crois en un seul Dieu, Père tout-puissant, créateur du ciel et de la terre, de toutes les choses visibles et invisibles ;'],
    ['et en un seul Seigneur, Jésus-Christ, le Fils unique de Dieu, né du Père avant tous les siècles, Lumière de Lumière, vrai Dieu de vrai Dieu, engendré, non créé, consubstantiel au Père, par qui tout a été fait ;'],
    ['qui, pour nous les hommes et pour notre salut, est descendu des cieux, s’est incarné du Saint-Esprit et de la Vierge Marie, et s’est fait homme ;'],
    ['il a été crucifié pour nous sous Ponce Pilate, a souffert, a été enseveli, et il est ressuscité le troisième jour, selon les Écritures ;'],
    ['il est monté aux cieux, il siège à la droite du Père, et il reviendra en gloire juger les vivants et les morts, et son règne n’aura pas de fin ;'],
    ['et en l’Esprit Saint, Seigneur, qui donne la vie, qui procède du Père, qui avec le Père et le Fils est adoré et glorifié, qui a parlé par les prophètes ;'],
    ['en l’Église, une, sainte, catholique et apostolique.'],
    ['Je confesse un seul baptême pour la rémission des péchés. J’attends la résurrection des morts, et la vie du siècle à venir. Amen.']
  ] },
  matin: { titre: 'Prières du matin', sous: 'Au lever', image: 'v/prieres-matin.webp', citation: '« Dieu, mon Dieu, pour toi je veille dès l’aurore »', ref: 'Ps 62', suite: 'initiales',
    ouverture: [
      ['En te tenant devant les icônes avec la plus grande attention et crainte de Dieu, fais le signe de croix et dis :', null, 'rubrique'],
      ['Au nom du Père, et du Fils, et du Saint-Esprit. Amen.'],
      ['Ô Dieu, aie pitié de moi, pécheur.', '(3 fois)'],
      ['Seigneur Jésus-Christ, Fils de Dieu, par les prières de ta Mère très pure et de tous les saints, aie pitié de nous. Amen.'],
      ['Marque ici une petite pause jusqu’à ce que tous tes sens fassent silence et que tes pensées quittent tout ce qui est terrestre. Accompagne les courtes prières de métanies.', null, 'rubrique']
    ],
    blocs: [
    ['Levé du sommeil, je me prosterne devant toi, Trinité sainte, et je t’adresse l’hymne des Anges : Saint, Saint, Saint es-tu, ô Dieu ; par l’intercession de la Mère de Dieu, aie pitié de nous.']
  ] },
  soir: { titre: 'Prières du soir', sous: 'Avant le repos', image: 'v/prieres-soir.webp', citation: '« Que ma prière monte devant toi comme l’encens »', ref: 'Ps 140', suite: 'initiales',
    ouverture: [
      ['Avant de te coucher, tiens-toi devant les icônes, fais le signe de croix et dis :', null, 'rubrique'],
      ['Au nom du Père, et du Fils, et du Saint-Esprit. Amen.'],
      ['Ô Dieu, aie pitié de moi, pécheur.', '(3 fois)'],
      ['Seigneur Jésus-Christ, Fils de Dieu, par les prières de ta Mère très pure et de tous les saints, aie pitié de nous. Amen.']
    ],
    blocs: [
    ['Seigneur notre Dieu, en tout ce que j’ai péché en ce jour, en parole, en action ou en pensée, pardonne-moi dans ta bonté et ton amour des hommes.'],
    ['Accorde-moi un sommeil paisible et tranquille ; envoie ton Ange gardien pour me protéger de tout mal.'],
    ['Entre tes mains, Seigneur, je remets mon âme et mon corps ; bénis-moi, aie pitié de moi, et accorde-moi la vie éternelle. Amen.']
  ] },
  avantRepas: { titre: 'Avant le repas', sous: 'Bénédiction de la table', image: 'v/repas-avant-christ.webp', blocs: [
    ['Les yeux de tous espèrent en toi, Seigneur, et tu leur donnes la nourriture en son temps ; tu ouvres ta main et tu rassasies tout être vivant selon ta bienveillance.'],
    ['Notre Père…'],
    ['Christ notre Dieu, bénis la nourriture et la boisson de tes serviteurs, car tu es saint, maintenant et toujours et aux siècles des siècles. Amen.']
  ] },
  apresRepas: { titre: 'Après le repas', sous: 'Action de grâce', image: 'v/repas-apres-emmaus.webp', blocs: [
    ['Nous te rendons grâce, Christ notre Dieu, de nous avoir rassasiés de tes biens terrestres ; ne nous prive pas non plus de ton Royaume céleste.'],
    ['Comme tu es venu au milieu de tes disciples, ô Sauveur, en leur donnant la paix, viens aussi parmi nous et sauve-nous. Amen.']
  ] }
};

const PAROISSES = [
  { nom: 'Cathédrale Saint Alexandre Nevsky', adresse: '12, rue Daru 75008 PARIS · PARIS', juridiction: 'Patriarcat de Moscou', couleur: '#a3171f', langues: 'Slavon', calendrier: 'Ancien', image: 'v/p-nevsky.webp', pos: [48.8776, 2.3020], offices: { 0: [['9:15','Heures et confession'],['10:00','Divine Liturgie','Chantée en slavon et en français'],['12:30','Moleben','Après la liturgie, selon la fête']], 6: [['9:00','Divine Liturgie','Si une fête est célébrée'],['18:00','Vigiles','Vêpres et matines']], 3: [['18:00','Vêpres']], 5: [['18:00','Vêpres','Akathiste ou office du jour']] },
    ville: 'Paris', diocese: 'Archevêché des Églises de tradition russe en Europe occidentale', credit: 'Archevêché · archeveche.eu',
    clerge: [
      { nom: 'Métropolite Jean (Renneteau)' },
      { nom: 'Archiprêtre André Svynarov', tel: '06 19 15 99 30', mail: 'svynarov@gmail.com' },
      { nom: 'Prêtre Maciej Leszczynski', tel: '+33 7 60 38 70 50' },
      { nom: 'Protodiacre Jean Drobot' },
      { nom: 'Chantre - Protodiacre Alexandre Kedroff' },
      { nom: 'Diacre Sérafim Dregwald', mail: 'dregwald@rambler.ru' },
      { nom: 'Responsable laïc Alexandre Borissovitch Jevakhoff' }
    ],
    tel: '01 42 27 37 34', mail: 'secretariat.cathedrale.daru@gmail.com', site: 'cathedrale-orthodoxe.com' },
  { nom: 'Cathédrale des Saints Archanges Michel, Gabriel et Raphaël', adresse: '9, rue Jean de Beauvais 75005 PARIS · PARIS', juridiction: 'Patriarcat de Roumanie', couleur: '#c98a12', langues: 'Roumain / Français', calendrier: 'Nouveau', image: 'v/p-archanges.webp', pos: [48.8496, 2.3476], offices: { 0: [['9:30','Matines'],['10:00','Divine Liturgie','Roumain et français']], 6: [['17:30','Vêpres']] }, ville: 'Paris' },
  { nom: 'Cathédrale de la Sainte-Trinité', adresse: '1, quai Branly 75007 PARIS · PARIS', juridiction: 'Patriarcat de Moscou', couleur: '#a3171f', langues: 'Slavon / Francais / Moldave', calendrier: 'Ancien', image: 'v/p-trinite.webp', pos: [48.8614, 2.3007], offices: { 0: [['10:00','Divine Liturgie','Slavon, français et moldave']], 6: [['18:00','Vigiles']], 2: [['18:30','Vêpres']] }, ville: 'Paris' },
  { nom: 'Paroisse Saint Apôtre', adresse: '92200 NEUILLY-SUR-SEINE · NEUILLY-SUR-SEINE', juridiction: 'Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste', couleur: '#6b7280', langues: 'Français', calendrier: 'Nouveau', pos: [48.886191, 2.265869], offices: {}, ville: 'Neuilly-sur-Seine', diocese: 'Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste', site: 'stmatthieu.fr', clerge: [{ nom: 'Prêtre Pierre Rebinder' }, { nom: 'Diacre Jean-Jacques Laham' }] },
  { nom: "Saint Jean-Baptiste", adresse: "En l’église Sainte Claire -Veyziat - 01100 OYONNAX", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, français", calendrier: "Ancien", pos: [46.271831, 5.628487], offices: {}, ville: "Oyonnax", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Dragoljub Bogosavljević" }] },
  { nom: "Christ Sauveur", adresse: "03200 VICHY", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [46.131168, 3.428025], offices: {}, ville: "Vichy", type: "Paroisse", clerge: [{ nom: "Prêtre Eric Prat" }] },
  { nom: "Saint Marien en Bourbonnais", adresse: "2, route de Clavière - - 03190 AUDES", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [46.474059, 2.60032], offices: {}, ville: "Audes", type: "Paroisse", clerge: [{ nom: "Prêtre Gilles Zuang" }] },
  { nom: "Saint Michel", adresse: "Chapelle Saint Michel - 106, route de Quinssat - 03200 Abrest", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [46.094436, 3.462229], offices: {}, ville: "Abrest", type: "Paroisse", clerge: [{ nom: "Prêtre Michel Guyard" }] },
  { nom: "Saints Apôtres Pierre et Paul", adresse: "Les Rochelles à Périgny - 03120 Lapalisse", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [46.249092, 3.526726], offices: {}, ville: "Lapalisse", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Quentin de Castelbajac" }] },
  { nom: "Transfiguration", adresse: "Chapelle de la Transfiguration - 28, rue Beauparlant - 03200 Vichy", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [46.127424, 3.425076], offices: {}, ville: "Vichy", type: "Paroisse", clerge: [{ nom: "Prêtre Vasile Dumitru Irimia" }] },
  { nom: "Chapelle Saint Cassien", adresse: "9, rue d’Aubette - 04100 MANOSQUE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.834038, 5.785012], offices: {}, ville: "Manosque", type: "Paroisse", clerge: [{ nom: "Prêtre Mihai Antonin" }] },
  { nom: "Ermitage Saint Jean", adresse: "Route des Clues de Barles - 04000 DIGNE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.126123, 6.233806], offices: {}, ville: "Digne", type: "Paroisse", clerge: [{ nom: "Hiéromoine Serge (Vaes)" }] },
  { nom: "MONASTÈRE SAINT JEAN CASSIEN et SAINT DENIS LE PETIT", adresse: "04120 Castellane", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [43.844009, 6.489286], offices: {}, ville: "Castellane", type: "Monastère", clerge: [{ nom: "Hiéromoine Serapion" }] },
  { nom: "Skyte Saint Jean Cassien", adresse: "04120 CASTELLANE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain", calendrier: "Nouveau", pos: [43.844009, 6.489286], offices: {}, ville: "Castellane", type: "Paroisse", clerge: [{ nom: "Hiéromoine Serapion (Pantea)" }] },
  { nom: "Hameau Notre-Dame", adresse: "05140 LA FAURIE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.567654, 5.739095], offices: {}, ville: "La Faurie", type: "Paroisse", clerge: [{ nom: "Supérieur : Archimandrite Silouane (Chevelt)" }, { nom: "Archimandrite Irénée (Déchelotte)" }, { nom: "Hiéromoine Nectaire (Daurelle)" }, { nom: "Hiéromoine Basile (Presty)" }] },
  { nom: "MONASTÈRE DE LA DORMITION DE LA MÈRE DE DIEU", adresse: "05140 La Faurie - Hameau Notre-Dame", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [44.570205, 5.739456], offices: {}, ville: "La Faurie - Hameau Notre-Dame", type: "Monastère", clerge: [{ nom: "Supérieur : Archimandrite Silouane" }] },
  { nom: null, adresse: "En la chapelle Notre-Dame de Fatima - 18, avenue des Acacias - 06500 MENTON", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.785197, 7.48457], offices: {}, ville: "Menton", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Hotensche" }] },
  { nom: "des Anges", adresse: "150, avenue de Notre Dame des Anges - 06110 LE CANNET- CANNES N-D", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "Grec, français", calendrier: "Nouveau", pos: [43.572049, 7.012711], offices: {}, ville: "Le Cannet- Cannes N-D", type: "Paroisse", clerge: [{ nom: "Archiprêtre Michel Seliniotakis" }] },
  { nom: "Dormition de la Vierge", adresse: "3, rue Fodéré - 06300 NICE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, français", calendrier: "Nouveau", pos: [43.699327, 7.284405], offices: {}, ville: "Nice", type: "Paroisse", clerge: [{ nom: "Prêtre Igor Vujisić" }, { nom: "Diacre Patrick Feneau" }] },
  { nom: "Icône de la Mère de Dieu, Joie", adresse: "06500 Menton", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [43.791521, 7.500604], offices: {}, ville: "Menton", type: "Paroisse", clerge: [{ nom: "Prêtre Evgenii Nikitin" }] },
  { nom: "Saint Ignace le Théophore", adresse: "Chapelle Sainte Marguerite 251, av. Sainte Marguerite - 06200 Nice", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "français, arabe", calendrier: "Nouveau", pos: [43.686904, 7.207912], offices: {}, ville: "Nice", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Marcel Sarkis" }] },
  { nom: "Saint Jean le Baptiste", adresse: "Chapelle Saint Jean - 2, chemin de Saint Jean - 06130 Grasse", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.668135, 6.948138], offices: {}, ville: "Grasse", type: "Paroisse", clerge: [{ nom: "Prêtre Gontran Poussou" }] },
  { nom: "Saint Nicolas", adresse: "Avenue Nicolas II - Boulevard Tsarévitch - www.sobor.fr - 06000 NICE", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [43.702963, 7.253645], offices: {}, ville: "Nice", type: "Paroisse", clerge: [{ nom: "Archiprêtre Andrey Eliseev" }, { nom: "Archiprêtre Vadim Zakrevsky" }, { nom: "Protodiacre Ioann Buzdugan" }] },
  { nom: "Saint Nicolas et sainte Alexandra", adresse: "6, rue Longchamp - 22, rue de Jussieu - 06000 Nice", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "slavon, russe, français", calendrier: "Ancien", pos: [43.702037, 7.252663], offices: {}, ville: "Nice", type: "Paroisse", clerge: [{ nom: "Archiprêtre Igor Koritskiy" }] },
  { nom: "Saint Spyridon", adresse: "2, avenue Désambrois - 06000 NICE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [43.7045, 7.273569], offices: {}, ville: "Nice", type: "Paroisse", clerge: [{ nom: "Archiprêtre Michel Seliniotakis" }] },
  { nom: "Saint Spyridon de Trimithonte", adresse: "150, avenue Notre Dame des Anges - 06110 LE CANNET", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.572049, 7.012711], offices: {}, ville: "Le Cannet", type: "Paroisse", clerge: [{ nom: "Hiéromoine Damaskine (Shansherov)" }] },
  { nom: "Saint Thomas", adresse: "29, rue du roi Albert I - 06400 CANNES", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, français", calendrier: "Nouveau", pos: [43.551436, 7.040786], offices: {}, ville: "Cannes", type: "Paroisse", clerge: [{ nom: "Prêtre Igor Vujisić" }] },
  { nom: "St Nicolas - Chapelle du cimetière russe", adresse: "78, avenue Sainte Marguerite - 06000 Nice", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.710861, 7.276488], offices: {}, ville: "Nice", type: "Paroisse", clerge: [{ nom: "Archiprêtre Igor Koritskiy" }] },
  { nom: "Saint Isaac le Syrien", adresse: "Chapelle de l’Hôtel-Dieu, rue de l’Hôtel-Dieu - 09190 SAINT LIZIER", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.001113, 1.137766], offices: {}, ville: "Saint Lizier", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Pascal Scordino" }] },
  { nom: "Saint Georges", adresse: "En la chapelle des sœurs de la Providence - 21, rue des Terrasses - 10000 TROYES", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.292141, 4.079071], offices: {}, ville: "Troyes", type: "Paroisse", clerge: [{ nom: "Prêtre Gheorghe-Ovidiu Urzica" }] },
  { nom: "Domaine de Cantauque", adresse: "11250 Villebazy", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.065621, 2.325204], offices: {}, ville: "Villebazy", type: "Paroisse", clerge: [{ nom: "Desservants : Archimandrite Moïse (Chevallier)" }, { nom: "Hiéromoine Samuel (Le Corre)" }, { nom: "Hiéromoine Syméon (Hugenschmitt)" }, { nom: "Hiéromoine Denis (Malvy)" }] },
  { nom: "La Barthe Haute", adresse: "11600 Villardonnel", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.337148, 2.305997], offices: {}, ville: "Villardonnel", type: "Paroisse", clerge: [{ nom: "Higoumène : Mère Christine" }] },
  { nom: "MONASTÈRE DE LA THÉOTOKOS ET DE SAINT MARTIN", adresse: "11250 Villebazy - Cantauque", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [43.052179, 2.325298], offices: {}, ville: "Villebazy - Cantauque", type: "Monastère", clerge: [{ nom: "Supérieur : Archimandrite Moïse" }] },
  { nom: "MONASTÈRE DU BUISSON ARDENT", adresse: "11600 Villardonnel - La Barthe Haute", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [43.340868, 2.282275], offices: {}, ville: "Villardonnel - La Barthe Haute", type: "Monastère", clerge: [{ nom: "Supérieure : Higoumène Christine" }] },
  { nom: "Saint Gaudéric", adresse: "Eglise Saint Saturnin de Maquens - 11000 CARCASSONNE-MAQUENS", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.197143, 2.317623], offices: {}, ville: "Carcassonne-Maquens", type: "Paroisse", clerge: [{ nom: "Prêtre François Faure" }, { nom: "Diacre Paul Siemens" }] },
  { nom: null, adresse: "Place de l’église, Le Monastère - 12000 RODEZ", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [44.34387, 2.578145], offices: {}, ville: "Rodez", type: "Paroisse", clerge: [{ nom: "Prêtre Tudor Danes" }] },
  { nom: "Annonciation de la Mère de Dieu", adresse: "13001 MARSEILLE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [43.282, 5.405], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Archimandrite Ambroise (Nicoviotis)" }] },
  { nom: "Dormition de la Mère de Dieu", adresse: "23, rue de la Grande Armée - 13001 MARSEILLE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [43.300807, 5.383649], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Archimandrite Ambroise (Nicoviotis)" }, { nom: "Archimandrite Sébastien (Garnier)" }, { nom: "Diacre Silviu Borhan" }, { nom: "Diacre Jean-Marc Manzano" }] },
  { nom: "Icône de Notre-Dame de Kazan", adresse: "20, bd. Madeleine Remusat - www.mospatmarseille.fr - 13013 Marseille", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.336369, 5.421969], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Prêtre Jean Gautier" }, { nom: "Archiprêtre Andreï Oleynik" }] },
  { nom: "Les Saintes Myrophores", adresse: "Chapelle Saint Joseph, rue du Souvenir Français - 13700 Marignane", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.423022, 5.213642], offices: {}, ville: "Marignane", type: "Paroisse", clerge: [{ nom: "Prêtre Nicolae Dagau" }] },
  { nom: "Saint Dimitri", adresse: "13230 PORT-SAINT-LOUIS-DU-RHONE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.399899, 4.802233], offices: {}, ville: "Port-Saint-Louis-Du-Rhone", type: "Paroisse", clerge: [{ nom: "Prêtre Jean Jauffret" }, { nom: "Prêtre Cyrille Costanza" }] },
  { nom: "Saint Georges", adresse: "16, rue Clapier - - 13001 Marseille", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.30213, 5.388727], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Archiprêtre Alexandre Dmyshuk" }] },
  { nom: "Saint Hermogène", adresse: "100, avenue Clot Bey - www.sthermogene.com - 13008 MARSEILLE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Nouveau", pos: [43.258878, 5.384754], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Protopresbytre Jean Gueit" }, { nom: "Diacre Stéphane Sevila" }] },
  { nom: "Saint Irénée", adresse: "1, rue Raoul Ponchon - www.st-irenee.fr - 13010 MARSEILLE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.283796, 5.39961], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Archimandrite Ambroise (Nicoviotis)" }] },
  { nom: "Saints Archanges", adresse: "13100 AIX-EN-PROVENCE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français, grec", calendrier: "Nouveau", pos: [43.557629, 5.45093], offices: {}, ville: "Aix-En-Provence", type: "Paroisse", clerge: [{ nom: "Prêtre Chrysostome Rey" }, { nom: "Prêtre Nicolas Royer" }] },
  { nom: "Ste Catherine d’Alexandrie", adresse: "Quartier les Comtes - 20, rue Paul Vella - 13110 PORT-DE-BOUC", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "Grec, français", calendrier: "Nouveau", pos: [43.4108, 4.997849], offices: {}, ville: "Port-De-Bouc", type: "Paroisse", clerge: [{ nom: "Archiprêtre Panagiotis Vittas" }] },
  { nom: "Trois Saints Hiérarques", adresse: "Saint-Cannat - 4, place des Prêcheurs - 13001 Marseille", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.298215, 5.372934], offices: {}, ville: "Marseille", type: "Paroisse", clerge: [{ nom: "Archimandrite Simeon (Muresan)" }, { nom: "Prêtre Emanuel Zavate" }] },
  { nom: "Saint Serge", adresse: "14460 COLOMBELLES", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [49.194563, -0.294056], offices: {}, ville: "Colombelles", type: "Paroisse", clerge: [{ nom: "Prêtre Jean Drancourt" }] },
  { nom: "Monastère Notre-Dame du Signe", adresse: "15190 Marcenat", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [45.314209, 2.852776], offices: {}, ville: "Marcenat", type: "Paroisse", clerge: [{ nom: "Supérieure : Mère Anastasie" }, { nom: "Desservant : Prêtre Ion Dimitrov" }] },
  { nom: "MONASTÈRE NOTRE-DAME DU SIGNE", adresse: "15190 Marcenat - La Traverse", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [45.326352, 2.895318], offices: {}, ville: "Marcenat - La Traverse", type: "Monastère", clerge: [{ nom: "Supérieure : Mère Anastasie" }, { nom: "Desservant : Prêtre Ion Dimitrov" }] },
  { nom: "Monastère Notre-Dame de Chersonèse", adresse: "16380 Grassac", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [45.58742, 0.39871], offices: {}, ville: "Grassac", type: "Paroisse", clerge: [{ nom: "Supérieure : Mère Glykéria" }, { nom: "Desservant : Prêtre Ion Dimitrov" }] },
  { nom: "MONASTÈRE NOTRE-DAME DE CHERSONÈSE", adresse: "16380 Grassac - Doumérac", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [45.567826, 0.416752], offices: {}, ville: "Grassac - Doumérac", type: "Monastère", clerge: [{ nom: "Supérieure : Mère Glykéria" }, { nom: "Desservant : Prêtre Ion Dimitrov" }] },
  { nom: "Saint Eutrope et Saint Georges", adresse: "église Notre-Dame du Buisson-Ardent - 50, rue Pierre Toufaire - 17300 ROCHEFORT", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.933392, -0.958983], offices: {}, ville: "Rochefort", type: "Paroisse", clerge: [{ nom: "Prêtre Paul-Marie Ganem" }] },
  { nom: "Saint Eutrope et Saint Georges", adresse: "Eglise Saint Vivien - 1, Place Saint Vivien - 17100 Saintes", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.749486, -0.634376], offices: {}, ville: "Saintes", type: "Paroisse", clerge: [{ nom: "Prêtre Paul-Marie Ganem" }] },
  { nom: "St-Étienne en pays royannais", adresse: "1 Chemin des Fontaines - - 17640 VAUX-SUR-MER", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [45.645203, -1.062753], offices: {}, ville: "Vaux-Sur-Mer", type: "Paroisse", clerge: [{ nom: "Prêtre Maciej Leszczynski" }] },
  { nom: "Nativité de la", adresse: "18700 Aubigny-sur-NÈre", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.482516, 2.428376], offices: {}, ville: "Aubigny-Sur-Nère", type: "Paroisse", clerge: [{ nom: "Archimandrite Ghenadie (Serban)" }] },
  { nom: null, adresse: "108, avenue Georges Pompidou - 19100 BRIVE-LA-GAILLARDE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.157778, 1.548215], offices: {}, ville: "Brive-La-Gaillarde", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Sofronie (Mathe)" }] },
  { nom: "Saint Grégoire le Grand", adresse: "En l’église Saint Roch, rue Napoléon - 20200 Bastia", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [42.698349, 9.449741], offices: {}, ville: "Bastia", type: "Paroisse", clerge: [{ nom: "Prêtre Cornel Andrusca" }] },
  { nom: "Saint Grégoire le Grand", adresse: "Oratoire Saint Jean-Baptiste, rue Roi de Rome - 20000 AJACCIO", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [41.917725, 8.738187], offices: {}, ville: "Ajaccio", type: "Paroisse", clerge: [{ nom: "Prêtre Cornel Andrusca" }] },
  { nom: "Saint Apôtre Evangéliste Jean", adresse: "21000 Dijon", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.331953, 5.033601], offices: {}, ville: "Dijon", type: "Paroisse", clerge: [{ nom: "Prêtre Silviu Ioan Georghiu" }] },
  { nom: "Sainte Résurrection du Christ", adresse: "En la chapelle Saint François - 20, boulevard de l'Ouest - 21000 DIJON", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, slavon, français", calendrier: "Ancien", pos: [47.325086, 5.015343], offices: {}, ville: "Dijon", type: "Paroisse" },
  { nom: null, adresse: "Chapelle Notre Dame des Vertus - Place de l’église - 22600 LOUDÉAC", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.175747, -2.752268], offices: {}, ville: "Loudéac", type: "Paroisse", clerge: [{ nom: "Prêtre Emil Ungureanu" }] },
  { nom: null, adresse: "Eglise - 29, rue Charles Cartel - 22400 Lamballe", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.4674, -2.517266], offices: {}, ville: "Lamballe", type: "Paroisse", clerge: [{ nom: "Prêtre Alexandru Ojică" }] },
  { nom: "Dormition de la Mère de Dieu", adresse: "22100 DINAN", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [48.446574, -2.053922], offices: {}, ville: "Dinan", type: "Paroisse", clerge: [{ nom: "Archiprêtre Jean-Michel Sonnier - orthodoxesbrieuc.blogspot.com" }, { nom: "Prêtre Alain Monnier" }] },
  { nom: "Sainte Anne", adresse: "Chapelle Saint Roch, route de Trebeurden - 22300 LANNION", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français, breton", calendrier: "Nouveau", pos: [48.749229, -3.491458], offices: {}, ville: "Lannion", type: "Paroisse", clerge: [{ nom: "Archiprêtre Maxime Le Diraison" }, { nom: "Diacre Charles Duhamel" }] },
  { nom: "Chapelle du Sauveur", adresse: "Lieu-dit Puyloubard, Beaussac - 10, chemin des Chaumes - 24340 Mareuil", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [45.498351, 0.466506], offices: {}, ville: "Mareuil", type: "Paroisse", clerge: [{ nom: "Archiprêtre Innocent Viaud" }] },
  { nom: "Monastère de la Transfiguration", adresse: "24120 TERRASSON", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.088666, 1.349885], offices: {}, ville: "Terrasson", type: "Paroisse", clerge: [{ nom: "Supérieure : Mère Silouanie" }, { nom: "Desservant : Archimandrite Elie (Ragot)" }] },
  { nom: "MONASTÈRE DE LA TRANSFIGURATION", adresse: "24120 Terrasson Lavilledieu - La Vasserie", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [45.120657, 1.304607], offices: {}, ville: "Terrasson Lavilledieu - La Vasserie", type: "Monastère", clerge: [{ nom: "Supérieure : Mère Silouanie" }, { nom: "Père spirituel : Archimandrite Elie" }] },
  { nom: "Saint Nectaire et Sainte Foy", adresse: "24240 Monestier", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.774889, 0.311438], offices: {}, ville: "Monestier", type: "Paroisse", clerge: [{ nom: "Prêtre Philippe Dautais" }, { nom: "Diacre Francis Linglet" }] },
  { nom: "Protection de la Mère de Dieu", adresse: "25000 Besançon", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.251938, 6.001699], offices: {}, ville: "Besançon", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Marie Cuny" }, { nom: "Recteur emérite : Prêtre Pierre Deschamps" }, { nom: "Prêtre Constantin Ungureanu" }] },
  { nom: "Saint Basile d’Ostrog", adresse: "28a, chemin des Quatrouillots - 25000 BESANÇON", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, slavon, français", calendrier: "Ancien", pos: [47.276046, 6.018264], offices: {}, ville: "Besançon", type: "Paroisse", clerge: [{ nom: "Protos. Maxim (Ilić)" }] },
  { nom: "Sainte Parascève", adresse: "Chapelle Saint Pierre, rue de la Bonne Fontaine - 25260 LOUGRES", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe", calendrier: "Ancien", pos: [47.469416, 6.685946], offices: {}, ville: "Lougres", type: "Paroisse", clerge: [{ nom: "Protopresbytre Petar Lukić" }] },
  { nom: "St Etienne et Ste Marie Théotokos", adresse: "1, rue de Grand Charmont - 25000 BESANÇON", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.240957, 6.017593], offices: {}, ville: "Besançon", type: "Paroisse", clerge: [{ nom: "Protos. Maxim (Ilić)" }] },
  { nom: null, adresse: "26190 SAINT-LAURENT-EN-ROYANS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.034472, 5.318523], offices: {}, ville: "Saint-Laurent-En-Royans", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Cassien (Sedard)" }] },
  { nom: null, adresse: "26190 SAINT-LAURENT-EN-ROYANS", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "français, arabe", calendrier: "Nouveau", pos: [45.034472, 5.318523], offices: {}, ville: "Saint-Laurent-En-Royans", type: "Paroisse", clerge: [{ nom: "Hiéromoine Nicodème (Majalli)" }] },
  { nom: "Dormition", adresse: "26190 SAINT-JEAN-EN-ROYANS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.014599, 5.296226], offices: {}, ville: "Saint-Jean-En-Royans", type: "Paroisse", clerge: [{ nom: "Prêtre Jean Baptiste Garrigou" }] },
  { nom: "MALATAVERNE", adresse: "40 montée de l’église, Malataverne - 26780 MoNTELIMAR", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [44.488185, 4.751092], offices: {}, ville: "Montelimar", type: "Paroisse", clerge: [{ nom: "Prêtre George Caileanu" }] },
  { nom: "MONASTÈRE DE SAINT ANTOINE LE GRAND", adresse: "26190 Saint-Laurent-en-Royans", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [45.034472, 5.318523], offices: {}, ville: "Saint-Laurent-En-Royans", type: "Monastère", clerge: [{ nom: "Econome : Hiéromoine Cassien" }] },
  { nom: "Saint Pierre", adresse: "12, rue Sainte Thérèse - 26000 valence", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [44.918018, 4.900264], offices: {}, ville: "Valence", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Joseph (Pavlinciuc)" }] },
  { nom: "chapelle-rÉanville Ste Catherine", adresse: "27950 La", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [49.06147, 1.414693], offices: {}, ville: "La", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Paul Lefebvre-Filleau - /" }] },
  { nom: "Protection de la Mère de Dieu", adresse: "Eglise Saint Paul, 11 rue des Blottes - 28000 Chartres", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.436953, 1.51011], offices: {}, ville: "Chartres", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Claude Pennetier" }, { nom: "Diacre Marcel Esanu" }] },
  { nom: "La Théophanie", adresse: "Eglise Saint Sauveur (local attaché à l'église) - 29200 BREST", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.38313, -4.50026], offices: {}, ville: "Brest", type: "Paroisse", clerge: [{ nom: "Desservant : Archimandrite Dosithée (Ganachaud)" }] },
  { nom: "La Trinité-en-Plouzané", adresse: "Eglise de La Trinité - Plouzané - 29280 Brest", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [48.381665, -4.616275], offices: {}, ville: "Brest", type: "Paroisse", clerge: [{ nom: "Prêtre Philippe Calès" }] },
  { nom: "MONASTÈRE DE KERBENEAT", adresse: "29400 Plouneventer - Saint Isaac le Syrien", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.509888, -4.207132], offices: {}, ville: "Plouneventer - Saint Isaac Le Syrien", type: "Monastère", clerge: [{ nom: "Supérieure : Mère Iustina" }, { nom: "Père spirituel : Hiéromoine Iustin" }] },
  { nom: "Saint apôtre Jacques", adresse: "29000 Quimper", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.998695, -4.093228], offices: {}, ville: "Quimper", type: "Paroisse", clerge: [{ nom: "Archiprêtre Yannick Provost" }, { nom: "Diacre Julien Guillou" }] },
  { nom: "Saint Isaac le Syrien", adresse: "29400 Plouneventer", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.520133, -4.205546], offices: {}, ville: "Plouneventer", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Iustin (Hanches)" }, { nom: "Supérieure : Mère Iustina" }] },
  { nom: "Saint Raphaël de Mytilène et", adresse: "Eglise de Coatserho - 6, rue de Porsmoguer - 29600 MORLAIX", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.585821, -3.830901], offices: {}, ville: "Morlaix", type: "Paroisse", clerge: [{ nom: "Prêtre Philippe Calès" }] },
  { nom: "Le Mas Solan", adresse: "30330 LA-BASTIDE-D'ENGRAS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.09933, 4.474351], offices: {}, ville: "La-Bastide-D'Engras", type: "Paroisse", clerge: [{ nom: "Higoumène : Mère Hypandia (Hadjilambrou)" }, { nom: "Desservants : Archimandrite Séraphin (Pyotte)" }, { nom: "Hiéromoine Theotokis (Berthault)" }] },
  { nom: "MONASTÈRE DE LA PROTECTION DE LA MÈRE DE DIEU", adresse: "30330 La-Bastide-d'Engras - Solan", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [44.09933, 4.474351], offices: {}, ville: "La-Bastide-D'Engras - Solan", type: "Monastère", clerge: [{ nom: "Supérieure : Higoumène Hypandia" }, { nom: "Desservant : Hiéromoine Theotokis" }] },
  { nom: "Saint Antoine le Grand", adresse: "30000 NIMES", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français, grec", calendrier: "Nouveau", pos: [43.814652, 4.356289], offices: {}, ville: "Nimes", type: "Paroisse", clerge: [{ nom: "Archimandrite Joachim (Tsopanoglou)" }] },
  { nom: "Sainte Rencontre et Saint Baudile", adresse: "Chapelle du Lycée Emmanuel d'Alzon, 718 rue de Bouillargues - 30000 Nîmes", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.830619, 4.375375], offices: {}, ville: "Nîmes", type: "Paroisse", clerge: [{ nom: "Archiprêtre Marc-Antoine Costa de Beauregard" }, { nom: "Protos. Ioan (Cretu)" }, { nom: "Prêtre Ioan Balacianu" }, { nom: "Diacre Henri Colombani" }] },
  { nom: "Notre Dame de Vladimir", adresse: "En l’église Serbe, 108, avenue de Lavaur - 31500 TOULOUSE", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.622044, 1.464543], offices: {}, ville: "Toulouse", type: "Paroisse" },
  { nom: "Saint Nicolas", adresse: "302, avenue de la Grande Bretagne - 31300 TOULOUSE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Nouveau", pos: [43.604497, 1.405248], offices: {}, ville: "Toulouse", type: "Paroisse", clerge: [{ nom: "Prêtre André Trofimoff" }, { nom: "Diacre Henri Couloumies" }] },
  { nom: "Saint Saturnin", adresse: "108, avenue de Lavaur - 31500 TOULOUSE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [43.622044, 1.464543], offices: {}, ville: "Toulouse", type: "Paroisse", clerge: [{ nom: "Prêtre Thierry Maillet" }] },
  { nom: "Sainte Tamara", adresse: "En l’église Serbe - 108, avenue de Lavaur - 31500 TOULOUSE", juridiction: "Métropole Géorgienne d'Europe Occidentale", couleur: "#6b7280", langues: "géorgien", calendrier: "Ancien", pos: [43.622044, 1.464543], offices: {}, ville: "Toulouse", type: "Paroisse", clerge: [{ nom: "Desservant : Archimandrite Luka (Palavandishvili)" }] },
  { nom: "St Saturnin", adresse: "31650 Saint-orens-de-Gameville", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.55337, 1.531735], offices: {}, ville: "Saint-Orens-De-Gameville", type: "Paroisse", clerge: [{ nom: "Deservant : Archimandrite Moïse (Chevallier)" }, { nom: "Diacre Olivier Goulais" }] },
  { nom: "MONASTÈRE SAINTS CLAIR ET MAURIN", adresse: "32700 Lectoure - Saint Gény", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [43.923942, 0.624191], offices: {}, ville: "Lectoure - Saint Gény", type: "Monastère", clerge: [{ nom: "Supérieur : Archimandrite Antoine" }] },
  { nom: "Saint Gény", adresse: "32700 LECTOURE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [43.943326, 0.648654], offices: {}, ville: "Lectoure", type: "Paroisse", clerge: [{ nom: "Archimandrite Antoine (Contamin)" }, { nom: "Hiéromoine Guilhèm (Bousquet)" }, { nom: "Hiérodiacre Bernard (Bordessoules)" }] },
  { nom: "Présentation de la Vierge au Temple", adresse: "278, rue du Jardin Public - 33300 BORDEAUX", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [44.861942, -0.56954], offices: {}, ville: "Bordeaux", type: "Paroisse", clerge: [{ nom: "Archiprêtre Théodore Papanicolaou" }, { nom: "Prêtre Igor Petrenko" }] },
  { nom: "Saint Joseph et Saint Jean", adresse: "58-60, rue Paul Louis Lande - 33000 Bordeaux", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [44.833145, -0.576574], offices: {}, ville: "Bordeaux", type: "Paroisse", clerge: [{ nom: "Prêtre Adrian Rotaru" }, { nom: "Prêtre Emmanuel Nagoua" }, { nom: "Prêtre Bogdan Bulgariu" }, { nom: "Diacre Rares Ionascu" }] },
  { nom: "Saints Martial et Eutrope", adresse: "35, rue Peyronnet - 33800 BORDEAUX", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [44.830052, -0.559616], offices: {}, ville: "Bordeaux", type: "Paroisse", clerge: [{ nom: "Prêtre Alain Lannegrand" }] },
  { nom: "Séraphin de Sarov", adresse: "15 rue François Xavier - - 33520 BORDEAUX-BRUGES Saint", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [44.874208, -0.614721], offices: {}, ville: "Bordeaux-Bruges Saint", type: "Paroisse", clerge: [{ nom: "Prêtre Alexandre Brunet" }] },
  { nom: null, adresse: "Eglise Saint Jean Bosco, rue Léon Blum - 34000 Montpellier", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.607106, 3.89032], offices: {}, ville: "Montpellier", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Georges Egorov" }] },
  { nom: "ANIANE Saint Apôtre André", adresse: "Chapelle N-D de la Délivrance - Rue Jean Casteran - 34150 Aniane - 34090 Montpellier", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.626495, 3.878767], offices: {}, ville: "Aniane - 34090 Montpellier", type: "Paroisse", clerge: [{ nom: "Archiprêtre Marc-Antoine Costa de Beauregard" }, { nom: "Protos. Ioan (Cretu)" }, { nom: "Prêtre Ioan Balacianu" }] },
  { nom: "Chapelle Saint Jean Baptiste", adresse: "31bis, rue du Touat - 34500 BEZIERS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.345982, 3.215308], offices: {}, ville: "Beziers", type: "Paroisse" },
  { nom: "La Dalmerie", adresse: "34260 LE-BOUSQUET-D'ORB", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.701217, 3.155989], offices: {}, ville: "Le-Bousquet-D'Orb", type: "Paroisse", clerge: [{ nom: "Supérieur : Archimandrite Gabriel (Aubert)" }] },
  { nom: "MONASTÈRE SAINT NICOLAS - www.dalmerie.com", adresse: "34260 Le-Bousquet-d'Orb - La Dalmerie", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [43.693358, 3.168231], offices: {}, ville: "Le-Bousquet-D'Orb - La Dalmerie", type: "Monastère", clerge: [{ nom: "Supérieur : Archimandrite Gabriel" }] },
  { nom: "Sainte Hélène", adresse: "34000 MONTPELLIER", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.610476, 3.87048], offices: {}, ville: "Montpellier", type: "Paroisse", clerge: [{ nom: "Prêtre René Fouilleul" }, { nom: "Diacre Stéphane Sevila" }] },
  { nom: "Sainte Philothée", adresse: "Domaine de Grammont - Site internet : - 34000 MONTPELLIER", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.610277, 3.929723], offices: {}, ville: "Montpellier", type: "Paroisse", clerge: [{ nom: "Archiprêtre Pierre Kazarian" }] },
  { nom: "Saint Jean de Cronstadt", adresse: "35000 Rennes", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.110899, -1.68365], offices: {}, ville: "Rennes", type: "Paroisse", clerge: [{ nom: "Archiprêtre Yannick Provost" }, { nom: "Prêtre Théophile Vitalis" }] },
  { nom: "Saints Joachim et Anne", adresse: "1, rue Marceau - www.rennes.mitropolia.eu - 35000 RENNES", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.109072, -1.701049], offices: {}, ville: "Rennes", type: "Paroisse", clerge: [{ nom: "Prêtre Alexandru Ojica" }] },
  { nom: null, adresse: "En l’église Sainte Thérèse, rue de Bourgogne - 36000 CHATEAUROUX", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [46.813585, 1.691153], offices: {}, ville: "Chateauroux", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Sofronie (Mathe)" }] },
  { nom: "Saint Grégoire de Tours", adresse: "Eglise Saint Symphorien, place Paul Bert - 37000 Tours", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "français, arabe", calendrier: "Nouveau", pos: [47.398899, 0.692998], offices: {}, ville: "Tours", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Clément Jollet" }] },
  { nom: "Saint Martin", adresse: "37210 ROCHECORBON", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.430262, 0.754938], offices: {}, ville: "Rochecorbon", type: "Paroisse" },
  { nom: "Saint Nectaire d’Egine", adresse: "Chapelle des Lazaristes - 12, rue du Général Meusnier - 37000 Tours", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.394796, 0.696134], offices: {}, ville: "Tours", type: "Paroisse", clerge: [{ nom: "Prêtre Vasile Somle" }] },
  { nom: "Résurrection-du-Christ", adresse: "5, avenue de Vizille - paroisse.jimdo.com - 38000 GRENOBLE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [45.184399, 5.717216], offices: {}, ville: "Grenoble", type: "Paroisse", clerge: [{ nom: "Archiprêtre André Drobot" }] },
  { nom: "Saint Alexandre", adresse: "73, rue du Réveil - Charvieu-Chavagnieux - 38230 PONT-DE-CHERUY", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [45.753182, 5.162288], offices: {}, ville: "Pont-De-Cheruy", type: "Paroisse", clerge: [{ nom: "Archiprêtre Porphyrios Katang" }] },
  { nom: "Saint Georges", adresse: "Rue du Général Mangin - Rue Duployé - 38100 GRENOBLE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [45.172013, 5.716547], offices: {}, ville: "Grenoble", type: "Paroisse", clerge: [{ nom: "Archiprêtre Georgios Vasilakis" }] },
  { nom: "Sainte Trinité", adresse: "Adresse de célébration : Eglise Saint Aupre - 209, rue de l'église - 38660 LA TERRASSE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.326738, 5.937294], offices: {}, ville: "La Terrasse", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Pierre Gérin" }] },
  { nom: "Tous les Saints", adresse: "Eglise Saint Maurice - 10, place Paul Eluard -St Martin d’Hères - 38400 Saint-Martin-d’HÈres", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.165422, 5.747768], offices: {}, ville: "Saint-Martin-D’Hères", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Caputan" }] },
  { nom: "Sainte Trinité", adresse: "51, rue de la Jomayère - 42100 SAINT-ETIENNE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [45.412272, 4.385563], offices: {}, ville: "Saint-Etienne", type: "Paroisse", clerge: [{ nom: "Archiprêtre Constantin Krassakis" }] },
  { nom: null, adresse: "15, rue Henri Pourrat - 43000 LE PUY-EN-VELAY", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.046939, 3.887865], offices: {}, ville: "Le Puy-En-Velay", type: "Paroisse", clerge: [{ nom: "Prêtre Mihnea Pop" }] },
  { nom: "FRATERNITE MONASTIQUE SAINT MICHEL", adresse: "43350 Lissac", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [45.131479, 3.752947], offices: {}, ville: "Lissac", type: "Monastère", clerge: [{ nom: "Supérieur : Higoumène Amphilochios" }] },
  { nom: "Fraternité monastique Saint Michel", adresse: "5, place du Monument - - 43350 LISSAC", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [45.132443, 3.768278], offices: {}, ville: "Lissac", type: "Paroisse", clerge: [{ nom: "Higoumène Amphilochios (Besson)" }, { nom: "Hiéromoine Maxime (Morice)" }] },
  { nom: null, adresse: "Adresse de l’église : Place de l’église du Méan - 44600 saint-nazaire", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.298592, -2.187806], offices: {}, ville: "Saint-Nazaire", type: "Paroisse", clerge: [{ nom: "Prêtre Adrian Iuga" }] },
  { nom: "La Résurrection", adresse: "Chapelle St Jean de Bosco - 17, rue du Moulin des Carmes - 44300 NANTES", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.238515, -1.534204], offices: {}, ville: "Nantes", type: "Paroisse", clerge: [{ nom: "Prêtre Emmanuel Lomüller - eglise-orthodoxe-nantes.fr" }, { nom: "Diacre Syméon Cuhaciender" }] },
  { nom: "Saint Basile le Grand", adresse: "44300 Nantes", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.239367, -1.555335], offices: {}, ville: "Nantes", type: "Paroisse", clerge: [{ nom: "Archiprêtre Alexis Struve" }, { nom: "Archimandrite Antoine (Gelineau)" }] },
  { nom: "Saint Silouane l’Athonite", adresse: "Eglise Saint-Jean de Béré - 13, rue du Prieuré de Béré - 44110 chateaubriant", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.723429, -1.386092], offices: {}, ville: "Chateaubriant", type: "Paroisse", clerge: [{ nom: "Prêtre Adrian Iuga" }] },
  { nom: "Saints Apôtres Pierre et Paul", adresse: "85bis, route de Nantes- Vertou - 44120 Nantes", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.180394, -1.509637], offices: {}, ville: "Nantes", type: "Paroisse", clerge: [{ nom: "Prêtre Adrian Iuga" }] },
  { nom: "Christ Sauveur", adresse: "Chapelle du Campo Santo - Rue Fernand Rabier - 45000 ORLEANS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.903683, 1.909768], offices: {}, ville: "Orleans", type: "Paroisse", clerge: [{ nom: "Prêtre Ioakim Adrianarijoana" }] },
  { nom: "Sainte-Trinité", adresse: "54, rue Gaston Jaillon - www.egliseorthodoxerusse45.com - 45120 CHÂLETTE-SUR-LOING", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.018921, 2.711285], offices: {}, ville: "Châlette-Sur-Loing", type: "Paroisse", clerge: [{ nom: "Archiprêtre André Svynarov" }] },
  { nom: "St André", adresse: "10, rue Gaston Jaillon - 45120 ChÂlette-SUR-Loing", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.019685, 2.71191], offices: {}, ville: "Châlette-Sur-Loing", type: "Paroisse", clerge: [{ nom: "Prêtre Vasyl Bahlai - Responsable laïque : Sylvie Orlyk - Nouveau calendrier - Offices en ukrainien" }] },
  { nom: "Saint Archange Michel", adresse: "33, rue de Colomb - figeac.mitropolia.eu - 46100 Figeac", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [44.611057, 2.034609], offices: {}, ville: "Figeac", type: "Paroisse", clerge: [{ nom: "Prêtre Joël Tournemouly" }] },
  { nom: "Saint Archange Michel et Sainte Foy", adresse: "Rue Faudauas - 47600 NERAC", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [44.133442, 0.338586], offices: {}, ville: "Nerac", type: "Paroisse", clerge: [{ nom: "Archimandrite Antoine (Contamin)" }] },
  { nom: "Saint Sophrony l’Athonite", adresse: "47360 MADAILLAN", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.275673, 0.572982], offices: {}, ville: "Madaillan", type: "Paroisse", clerge: [{ nom: "Archiprêtre Yannick Provost" }, { nom: "Prêtre André Lossky" }, { nom: "Diacre Cyrille Boland" }] },
  { nom: null, adresse: "48160 SAINT-JULIEN-DES-POINTS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.256652, 3.96341], offices: {}, ville: "Saint-Julien-Des-Points", type: "Paroisse", clerge: [{ nom: "Higoumène Gérasime (Gascuel)" }, { nom: "Hiérodiacre Joseph (Dandurand)" }] },
  { nom: "Le Ricardes", adresse: "48500 Saint-Georges-de-Lévéjac", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.333648, 3.228546], offices: {}, ville: "Saint-Georges-De-Lévéjac", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Joël Tournemouly" }] },
  { nom: "MONASTÈRE DE LA NATIVITÉ DE LA MÈRE DE DIEU", adresse: "48500 Saint Georges de Lévéjac - Le Ricardès", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [44.366425, 3.211863], offices: {}, ville: "Saint Georges De Lévéjac - Le Ricardès", type: "Monastère", clerge: [{ nom: "Desservant : Prêtre Joël Tournemouly" }] },
  { nom: "SKITE SAINTE FOY", adresse: "48160 Saint julien des Points", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [44.256652, 3.96341], offices: {}, ville: "Saint Julien Des Points", type: "Monastère", clerge: [{ nom: "Supérieur : Higoumène Gérasime" }] },
  { nom: null, adresse: "Eglise Saint Macaire du Bois - 49260 SAINT-MACAIRE-DU-BOIS", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [47.117841, -0.275015], offices: {}, ville: "Saint-Macaire-Du-Bois", type: "Paroisse", clerge: [{ nom: "Prêtre Yves Colin" }] },
  { nom: "Annonciation", adresse: "Chapelle N-D de Miséricorde - 32, rue de la Brisepotière - 49000 ANGERS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.481202, -0.53282], offices: {}, ville: "Angers", type: "Paroisse", clerge: [{ nom: "Prêtre Emmanuel Lomüller" }] },
  { nom: "Saint Apôtre Thomas", adresse: "Chapelle Saint Thomas - 5, rue Lafontaine - 49000 ANGERS", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.465123, -0.541698], offices: {}, ville: "Angers", type: "Paroisse", clerge: [{ nom: "Prêtre Adrian Iuga" }] },
  { nom: "Saint André et Sainte Alexandra", adresse: "Eglise Saint jean des Carrières, rue Caporal Maupas - 50100 Cherbourg", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.630087, -1.596335], offices: {}, ville: "Cherbourg", type: "Paroisse", clerge: [{ nom: "Prêtre Stefan Fotache" }] },
  { nom: null, adresse: "Route départementale - 21, Saint Hilaire le Grand - 51400 MOURMELON-LE-GRAND", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [49.136333, 4.369852], offices: {}, ville: "Mourmelon-Le-Grand", type: "Paroisse", clerge: [{ nom: "Archiprêtre André Drobot" }, { nom: "Diacre Laurent Marchal-Heussler" }] },
  { nom: "Saint Joseph le misericordieux", adresse: "11, rue des platanes (chapelle de l’évêché) - 52000 CHAUMONT", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.100924, 5.136977], offices: {}, ville: "Chaumont", type: "Paroisse", clerge: [{ nom: "Prêtre Gheorghe-Ovidiu Urzica" }] },
  { nom: null, adresse: "53160 SAINT-MARTIN-DE-CONNÉE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.20716, -0.248458], offices: {}, ville: "Saint-Martin-De-Connée", type: "Paroisse", clerge: [{ nom: "Prêtre Paul Couturier" }, { nom: "Diacre Cesar Nicolae Asan" }] },
  { nom: null, adresse: "Bois-Salair - 53100 FONTAINE-DANIEL", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français, serbe", calendrier: "Ancien", pos: [48.308039, -0.695186], offices: {}, ville: "Fontaine-Daniel", type: "Paroisse", clerge: [{ nom: "Higoumène : Mère Héléna" }] },
  { nom: "MONASTÈRE DE LA NATIVITÉ DE LA MÈRE DE DIEU", adresse: "53100 Bois -Salair", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.275305, -0.683442], offices: {}, ville: "Bois -Salair", type: "Monastère", clerge: [{ nom: "Supérieure : Higoumène Héléna" }] },
  { nom: "Saint Nicolas", adresse: "En la Basilique Saint Nicolas, avenue Anatole France - 54270 SAINT NICOLAS DE PORT", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.631746, 6.305282], offices: {}, ville: "Saint Nicolas De Port", type: "Paroisse", clerge: [{ nom: "Prêtre Gabriel Lacascade" }, { nom: "Diacre Michel Komaroff-Kourloff" }] },
  { nom: "Saint Nicolas", adresse: "1, Quai de la Bataille - 54000 NANCY", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe", calendrier: "Ancien", pos: [48.680417, 6.187667], offices: {}, ville: "Nancy", type: "Paroisse", clerge: [{ nom: "Protopresbytre Marko Dabić" }] },
  { nom: "Saints Apôtres Pierre et Paul", adresse: "36, Quai de la Bataille - 54000 Nancy", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.680417, 6.187667], offices: {}, ville: "Nancy", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Toader" }] },
  { nom: "Entrée au Temple de la Mère de Dieu", adresse: "56100 lorient", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.750364, -3.378025], offices: {}, ville: "Lorient", type: "Paroisse", clerge: [{ nom: "Prêtre Marius Pandele" }] },
  { nom: "Saint Gildas et Sainte Photinie", adresse: "56000 VANNES", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.659971, -2.752192], offices: {}, ville: "Vannes", type: "Paroisse", clerge: [{ nom: "Archiprêtre Yannick Provost" }] },
  { nom: "Les Trois Saints Hiérarques", adresse: "57000 Metz", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [49.108385, 6.194891], offices: {}, ville: "Metz", type: "Paroisse", clerge: [{ nom: "Archiprêtre André Jacquemot - andré" }] },
  { nom: "Saint Jean Chrysostome", adresse: "Chapelle Saint Isidore - 37, rue Saint Isidore - 57100 THIONVILLE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.371793, 6.11291], offices: {}, ville: "Thionville", type: "Paroisse", clerge: [{ nom: "Prêtre Razvan Diaconu" }] },
  { nom: "Saint Jean Climaque", adresse: "Eglise de Beausoleil - 10, rue des Etangs - 57200 sarreguemines", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.1003, 7.048827], offices: {}, ville: "Sarreguemines", type: "Paroisse", clerge: [{ nom: "Prêtre Razvan Diaconu" }] },
  { nom: "Saint Martin et Saint Silouane", adresse: "32, rue Saint-Gengoulf - orthometz.fr - 57000 Metz", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [49.113874, 6.174673], offices: {}, ville: "Metz", type: "Paroisse", clerge: [{ nom: "Prêtre Gilbert Deprugney" }] },
  { nom: "Saint Prince Lazare", adresse: "98, route de - 57800 BETTING", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, slavon", calendrier: "Ancien", pos: [49.141471, 6.817085], offices: {}, ville: "Betting", type: "Paroisse", clerge: [{ nom: "Protopresbytre Marko Dabić" }] },
  { nom: "Saint Prince Lazare", adresse: "Rue de la Furst - 57730 VALMONT", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, slavon", calendrier: "Ancien", pos: [49.080475, 6.693766], offices: {}, ville: "Valmont", type: "Paroisse", clerge: [{ nom: "Protopresbytre Marko Dabić" }] },
  { nom: "Sainte Trinité et Saint Nicolas", adresse: "22, rue de Verdun - 57240 Nilvange", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon, français, ukrainien", calendrier: "Ancien", pos: [49.342257, 6.052312], offices: {}, ville: "Nilvange", type: "Paroisse", clerge: [{ nom: "Archimandrite Ilarion (Keim)" }] },
  { nom: "(Marcq en Baroeul) Saint Roi Milutin", adresse: "Chemin de Maisnie - 59700 LILLE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français, serbe", calendrier: "Ancien", pos: [50.671039, 3.086152], offices: {}, ville: "Lille", type: "Paroisse", clerge: [{ nom: "Protopresbytre Syméon Bender" }] },
  { nom: "Apôtres Pierre et Paul", adresse: "En l'église grecque “Saint Paul” - 108, rue Princesse - 59800 LILLE Saints", juridiction: "Métropole Bulgare d'Europe Occidentale et Centrale", couleur: "#6b7280", langues: "bulgare, slavon", calendrier: "Nouveau", pos: [50.644491, 3.05342], offices: {}, ville: "Lille Saints", type: "Paroisse", clerge: [{ nom: "Archiprêtre Pierre Siméonov" }] },
  { nom: "ROUBAIX Saint Jean le Baptiste", adresse: "Eglise Saint Sépulcre, place d’Amiens, Roubaix - 59100 Lille", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [50.688105, 3.160486], offices: {}, ville: "Lille", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Mera" }] },
  { nom: "Saint Nicolas", adresse: "3bis, rue Necker - www.eglise-lille.org - 59800 LILLE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [50.635187, 3.099218], offices: {}, ville: "Lille", type: "Paroisse", clerge: [{ nom: "Archiprêtre Jean Maquart" }, { nom: "Prêtre Igor Staroseltsev" }, { nom: "Diacre Jean Bouin" }] },
  { nom: "Saint Paul", adresse: "108, rue Princesse - 59000 LILLE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [50.644491, 3.05342], offices: {}, ville: "Lille", type: "Paroisse", clerge: [{ nom: "Archimandrite Aimilianos Bogiannou" }] },
  { nom: "Notre Dame", adresse: "60200 COMPIÈGNE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [49.405934, 2.844366], offices: {}, ville: "Compiègne", type: "Paroisse", clerge: [{ nom: "Prêtre François Graillot" }] },
  { nom: "Saints Dimitri, Marie", adresse: "Eglise de Saintines, rue de l’église - 60410 SAINTINES", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [49.306707, 2.769446], offices: {}, ville: "Saintines", type: "Paroisse", clerge: [{ nom: "Archiprêtre Nicolas Kisselhoff" }] },
  { nom: null, adresse: "61300 Saint-Michel-la-ForÊt", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [48.7514, 0.690188], offices: {}, ville: "Saint-Michel-La-Forêt", type: "Paroisse", clerge: [{ nom: "Desservant : Évêque MARC (Alric)" }, { nom: "Prêtre Guy Leroy" }, { nom: "Moniale Hristofora" }] },
  { nom: "André et Sainte Alexandra", adresse: "Eglise Sainte Thérèse, rue Anatole France - 61000 alencon Saint", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.414561, 0.098968], offices: {}, ville: "Alencon Saint", type: "Paroisse", clerge: [{ nom: "Prêtre Stefan Fotache" }] },
  { nom: "MONASTÈRE SAINTE ODILE ET SAINTE THEODORA DE SIHLA", adresse: "61300 Saint Michel la Forêt", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.7514, 0.690188], offices: {}, ville: "Saint Michel La Forêt", type: "Monastère", clerge: [{ nom: "Évêque Marc" }] },
  { nom: "St Georges et St Porphyre", adresse: "61230 ORGERES", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français, grec", calendrier: "Nouveau", pos: [48.750181, 0.357409], offices: {}, ville: "Orgeres", type: "Paroisse", clerge: [{ nom: "Prêtre Thierry Reveneau" }] },
  { nom: "Sainte Clothilde et Saint Vladimir", adresse: "54, rue Sadi Carnot - 62400 BETHUNE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "Français", calendrier: "Nouveau", pos: [50.532147, 2.638904], offices: {}, ville: "Bethune", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Moïse Desplanque" }] },
  { nom: null, adresse: "Chapelle Saint François - 90, rue des Thermes - 63400 CHAMALIÈRES - CLERMONT-FERRAND", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.790814, 3.077834], offices: {}, ville: "Chamalières - Clermont-Ferrand", type: "Paroisse", clerge: [{ nom: "Prêtre André Despréaux" }] },
  { nom: "La Malvialle", adresse: "63210 Rochefort-Montagne", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.67426, 2.807032], offices: {}, ville: "Rochefort-Montagne", type: "Paroisse" },
  { nom: "MONASTÈRE DE LA SAINTE CROIX", adresse: "63210 Rochefort-Montagne - La Malvialle", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [45.63044, 2.809558], offices: {}, ville: "Rochefort-Montagne - La Malvialle", type: "Monastère" },
  { nom: "Saint Jean le Théologien", adresse: "En l’église du couvent dominicain - 63, rue Pablo Picasso - 63000 Clermont-FerranD", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [45.764633, 3.11756], offices: {}, ville: "Clermont-Ferrand", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Irénée (Gribov)" }] },
  { nom: "Saint Nicolas", adresse: "43, rue Sainte Claire - 63000 Clermont-Ferrand", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [45.781882, 3.081511], offices: {}, ville: "Clermont-Ferrand", type: "Paroisse", clerge: [{ nom: "Prêtre Isaac (Gérard Reynaud)" }, { nom: "Diacre Ciprian Popa" }] },
  { nom: "Michel l’Archange", adresse: "Chapelle aux icônes - 22, rue de la Bergerie - 64250 CAMBO-LES-BAINS Saint", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.355726, -1.404696], offices: {}, ville: "Cambo-Les-Bains Saint", type: "Paroisse", clerge: [{ nom: "Archiprêtre Nicolas Rehbinder" }] },
  { nom: "Protection de la Mère de Dieu", adresse: "64200 Biarritz", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [43.472166, -1.555076], offices: {}, ville: "Biarritz", type: "Paroisse", clerge: [{ nom: "Archiprêtre Georges Ashkov" }, { nom: "Prêtre Igor Tatarintsev" }] },
  { nom: "Saint Alexandre Nevsky", adresse: "18, rue Jean-Réveil - 64000 PAU", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [43.301636, -0.366966], offices: {}, ville: "Pau", type: "Paroisse", clerge: [{ nom: "Prêtre Emilien Pochinok" }] },
  { nom: "La Sainte Rencontre", adresse: "2, avenue Jean Prat - www.lourdes-orthodox.com - 65100 Lourdes", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon, français", calendrier: "Nouveau", pos: [43.105761, -0.062207], offices: {}, ville: "Lourdes", type: "Paroisse", clerge: [{ nom: "Archiprêtre Georges Ashkov" }] },
  { nom: "La Toute Sainte Mère de Dieu Source de Vie", adresse: "65000 Tarbes", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [43.239349, 0.06402], offices: {}, ville: "Tarbes", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Claude Gurnade" }] },
  { nom: "Saint Aventin", adresse: "112, avenue Aristide-Briand - 65000 TARBES", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [43.216779, 0.055394], offices: {}, ville: "Tarbes", type: "Paroisse", clerge: [{ nom: "Prêtre Michel Van Hecke" }] },
  { nom: "Le Vilar", adresse: "66740 Villelongue-dels-Monts", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [42.528137, 2.900714], offices: {}, ville: "Villelongue-Dels-Monts", type: "Paroisse", clerge: [{ nom: "Desservants : Archimandrite Siméon (Muresan)" }, { nom: "Protos. Ioan (Cretu)" }, { nom: "Hiérodiacre Jean (Cornet)" }] },
  { nom: "MONASTÈRE DE LA DORMITION DE LA MÈRE DE DIEU", adresse: "66740 Villelongue dels Monts - Le Vilar", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [42.521278, 2.904442], offices: {}, ville: "Villelongue Dels Monts - Le Vilar", type: "Monastère", clerge: [{ nom: "Supérieur : Archimandrite Simeon" }] },
  { nom: "Saint Spyridon", adresse: "Chapelle de la Ste Famille - 35, rue Frédéric Bartholdi - Quartier Torcatis - 66000 Perpignan", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [42.70546, 2.877658], offices: {}, ville: "Perpignan", type: "Paroisse", clerge: [{ nom: "Archimandrite Simeon (Muresan)" }] },
  { nom: "Saint-Esprit", adresse: "Chapelle du Saint-Esprit 11, rue Claude Monet - 66000 Perpignan", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [42.720084, 2.893788], offices: {}, ville: "Perpignan", type: "Paroisse", clerge: [{ nom: "Prêtre Georges Egorov" }] },
  { nom: "Dormition de la Mère de Dieu", adresse: "33, rue du Maréchal Joffre - 67240 BISCHWILLER", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [48.769475, 7.848545], offices: {}, ville: "Bischwiller", type: "Paroisse", clerge: [{ nom: "Archiprêtre Christos Filiotis -Vlachavas" }] },
  { nom: "Les Trois Saints Docteurs", adresse: "67000 STRASBOURG", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [48.579831, 7.761454], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Archiprêtre Christos Filiotis-Vlachavas" }, { nom: "Diacre Philippe Herbillon" }] },
  { nom: "Les Trois Saints Docteurs", adresse: "67000 STRASBOURG", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "arabe", calendrier: "Nouveau", pos: [48.579831, 7.761454], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Prêtre Nicolas Ibrahim" }] },
  { nom: "Saint Georges", adresse: "2, rue de la Tour - 67200 STRASBOURG", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe", calendrier: "Ancien", pos: [48.579766, 7.718908], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Protopresbytre Petar Lukić" }] },
  { nom: "Saint Grégoire Palamas", adresse: "67000 Strasbourg", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.579831, 7.761454], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Prêtre Daniel Escleine" }] },
  { nom: "Saint Jean Cassien", adresse: "Chapelle de la Sainte Rencontre - 168, route du Rhin (Port du Rhin) - 67000 Strasbourg", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.590407, 7.734665], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Archiprêtre Basile Molnar" }] },
  { nom: "Saint Jean le Baptiste", adresse: "14, rue Sainte Elisabeth - 67000 Strasbourg", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.577595, 7.745154], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Prêtre Vasile Iorgulescu" }] },
  { nom: "Saints Cyrille et Méthode", adresse: "21, route de la Wantzenau - 67200 STRASBOURG", juridiction: "Métropole Bulgare d'Europe Occidentale et Centrale", couleur: "#6b7280", langues: "bulgare, slavon", calendrier: "Nouveau", pos: [48.602964, 7.775402], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Prêtre Georgi Georgiev" }] },
  { nom: "Tous les Saints", adresse: "67000 Strasbourg", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.579831, 7.761454], offices: {}, ville: "Strasbourg", type: "Paroisse", clerge: [{ nom: "Archimandrite Philippe (Riabych)" }, { nom: "Prêtre Evguéni Makouchkine" }, { nom: "Prêtre Ion Culeac" }, { nom: "Diacre Sergueï Volossenko" }] },
  { nom: "Saint Archange Michel", adresse: "En la chapelle du Hasenrain - 87, avenue d'Altkirch - 68100 MULHOUSE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe", calendrier: "Ancien", pos: [47.735848, 7.332069], offices: {}, ville: "Mulhouse", type: "Paroisse", clerge: [{ nom: "Protos. Maxim (Ilić)" }] },
  { nom: "Saint Grégoire de l'Athos", adresse: "68210 BERNWILLER", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [47.693688, 7.183035], offices: {}, ville: "Bernwiller", type: "Paroisse", clerge: [{ nom: "Archiprêtre Christos Filiotis -Vlachavas" }] },
  { nom: "Saint Nicolas le Thaumaturge", adresse: "68300 Saint-Louis", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [47.598787, 7.550221], offices: {}, ville: "Saint-Louis", type: "Paroisse", clerge: [{ nom: "Archiprêtre Vladimir Shibaeff" }, { nom: "Prêtre Dimitri Shibaeff" }] },
  { nom: "Sts Côme", adresse: "68840 pulversheim-mULHOUSE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.830138, 7.300418], offices: {}, ville: "Pulversheim-Mulhouse", type: "Paroisse", clerge: [{ nom: "Prêtre Emil Tanca" }] },
  { nom: "Annonciation de la Mère de Dieu", adresse: "45, rue du Père Chevrier - Rue d'Athènes - 69007 LYON", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [45.747721, 4.846124], offices: {}, ville: "Lyon", type: "Paroisse", clerge: [{ nom: "Prêtre Georges Tsioulos" }] },
  { nom: "Cyrille et Méthode", adresse: "En l’église Notre-Dame de l’Assomption - 6bis, rue Hugues Guérin - 69008 LYON Saints", juridiction: "", couleur: "#6b7280", langues: "serbe, français, slavon", calendrier: "Ancien", pos: [45.725702, 4.878656], offices: {}, ville: "Lyon Saints", type: "Paroisse", clerge: [{ nom: "Prêtre Goran Ilić-Benke" }] },
  { nom: "Rencontre", adresse: "Eglise Sainte Camille - 76bis, rue des Docks - 69009 LYON", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.78985, 4.814465], offices: {}, ville: "Lyon", type: "Paroisse", clerge: [{ nom: "Prêtre Jean Baptiste Garrigou" }] },
  { nom: "Saint Alexis", adresse: "69009 LYON", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [45.758, 4.835], offices: {}, ville: "Lyon", type: "Paroisse", clerge: [{ nom: "Archiprêtre Serge Sollogoub" }, { nom: "Protodiacre Richard Vaux" }] },
  { nom: "Saint Jean le Russe", adresse: "4, petite rue de la Viabert - egliserussealyon.fr - 69006 Lyon", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [45.766661, 4.863737], offices: {}, ville: "Lyon", type: "Paroisse", clerge: [{ nom: "Archiprêtre Quentin de Castelbajac" }] },
  { nom: "Saint-génis-laval Saints Archanges", adresse: "69230 Lyon", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.758, 4.835], offices: {}, ville: "Lyon", type: "Paroisse", clerge: [{ nom: "Prêtre Siluan Eloi" }] },
  { nom: "Ste Catherine et St Colomban", adresse: "15, Grand-rue - 70110 GOUHENANS", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.607249, 6.468223], offices: {}, ville: "Gouhenans", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Marie Cuny" }] },
  { nom: "MONASTÈRE SAINT HILAIRE ET SAINT JEAN DAMASCÈNE", adresse: "71190 Uchon", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [46.812914, 4.25575], offices: {}, ville: "Uchon", type: "Monastère", clerge: [{ nom: "Supérieure : Moniale Ionia" }] },
  { nom: "Saint Alexandre Nevsky", adresse: "1, rue de l’Abbé Perrot - 71200 LE CREUSOT", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [46.800778, 4.448495], offices: {}, ville: "Le Creusot", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Eugène Czapiuk" }] },
  { nom: "Saint Césaire et", adresse: "71100 CHALON SUR SAONE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [46.7917, 4.845526], offices: {}, ville: "Chalon Sur Saone", type: "Paroisse", clerge: [{ nom: "Prêtre Romain Roux" }] },
  { nom: null, adresse: "72440 SAINT-MARS-DE-LOCQUENAY", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.93145, 0.474438], offices: {}, ville: "Saint-Mars-De-Locquenay", type: "Paroisse", clerge: [{ nom: "Evêque SYMEON (Cossec)" }, { nom: "Prêtre Emmanuel Renard" }, { nom: "Prêtre Martin Clovis" }, { nom: "Hiérodiacre Alexis (Azoulay)" }] },
  { nom: "MONASTÈRE SAINT SILOUANE - www.monastere-saint-silouane.eu", adresse: "72440 Saint-Mars-de-Locquenay", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [47.93145, 0.474438], offices: {}, ville: "Saint-Mars-De-Locquenay", type: "Monastère", clerge: [{ nom: "Supérieur : Evêque SYMEON" }] },
  { nom: null, adresse: "Chapelle de la Croix Rouge - 161, rue du Genevois - 73000 CHAMBERY", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.59055, 5.922723], offices: {}, ville: "Chambery", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Caputan" }] },
  { nom: "Saint Nicolas et Saint Alexis d’Ugine", adresse: "73400 Ugine", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [45.757041, 6.428945], offices: {}, ville: "Ugine", type: "Paroisse", clerge: [{ nom: "Hiéromoine Joseph (Pavlinciuc)" }] },
  { nom: "Saint Justin de Celje", adresse: "En l’église Saint Pierre - Ayze - 74130 AYSE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, français", calendrier: "Ancien", pos: [46.082988, 6.437747], offices: {}, ville: "Ayse", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Dragoljub Bogosavljević" }] },
  { nom: "Saint Martin de Tours", adresse: "74520 CHEVRIER", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [46.108074, 5.917066], offices: {}, ville: "Chevrier", type: "Paroisse", clerge: [{ nom: "Prêtre Serge Kim" }] },
  { nom: "Tous les Saints", adresse: "2, place Notre Dame - 74000 ANNECY", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [45.900127, 6.125856], offices: {}, ville: "Annecy", type: "Paroisse", clerge: [{ nom: "Père Emilien Pochinok" }] },
  { nom: "Cathédrale des Saints Archanges", adresse: "9, rue Jean de Beauvais - www.egliseroumaine.com - 75005 Paris", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.849679, 2.347193], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archevêque Métropolite Joseph (Pop)" }, { nom: "Prêtre Iulian Nistea" }, { nom: "Prêtre Andrei Stanease" }, { nom: "Prêtre Alexandru Rosu" }, { nom: "Diacre Viorel Gala Nedelcu" }] },
  { nom: "Cathédrale Saint Sava", adresse: "23 rue du Simplon - saintsava.fr - 75018 PARIS", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, slavon, français", calendrier: "Ancien", pos: [48.893789, 2.350053], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Évêque JUSTIN (Jeremić)" }, { nom: "Archiprêtre Nikola Skrbić" }, { nom: "Protopresbytre Slavisa Sanjić" }, { nom: "Prêtre Jovan Pavlović" }, { nom: "Diacre Nikola Rakićević" }] },
  { nom: "Cathédrale Saint Stéphane", adresse: "7, rue Georges Bizet - 75016 PARIS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [48.849578, 2.268724], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Métropolite DIMITRIOS (Ploumis)" }, { nom: "Archimandrite Ambroise (Stampliakas)" }, { nom: "Archiprêtre Panagiotis Xenitellis" }, { nom: "Archiprêtre Anton Gelyasov" }, { nom: "Prêtre André Lossky" }, { nom: "Prêtre Ivan Birr" }] },
  { nom: "Cté Moldave de l’Annonciation", adresse: "75008 PARIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "moldave", calendrier: "Ancien", pos: [48.859, 2.347], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archiprêtre Basile Sevciuc - /" }] },
  { nom: "de la Sainte Trinité", adresse: "75008 PARIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.859, 2.347], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Evêque ELISÉE (Germain)" }, { nom: "Prêtre Silouane Goncalves" }, { nom: "Prêtre Charles-Vladimir Ziegler" }, { nom: "Protodiacre Joseph Quemeraye" }, { nom: "Diacre Boris de Maack - ‬" }] },
  { nom: "Notre-Dame du Signe", adresse: "87, boulevard Exelmans - 75016 Paris", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.843939, 2.258806], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Protopresbytre Wladimir Yagello" }] },
  { nom: "Notre-Dame Joie des Affligés", adresse: "75005 Paris", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.845277, 2.350554], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archiprêtre Gérard de Lagarde" }, { nom: "Prêtre Nicolas Tikhontchuk" }, { nom: "Prêtre Gabriel Lacascade" }, { nom: "Protodiacre André Chépélov" }] },
  { nom: "Patriarche Euthyme de Tarnovo", adresse: "1, rue de la Croix Moreau - 75018 PARIS Saint", juridiction: "Métropole Bulgare d'Europe Occidentale et Centrale", couleur: "#6b7280", langues: "bulgare, slavon", calendrier: "Nouveau", pos: [48.895509, 2.36338], offices: {}, ville: "Paris Saint", type: "Paroisse", clerge: [{ nom: "Archimandrite Emilian (Bocanovski)" }, { nom: "Prêtre Ivan Karageorgiev" }] },
  { nom: "Présentation de la Vierge au Temple", adresse: "91, rue Olivier de Serres - www.eglise-de-la-presentation.net - 75015 PARIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.832195, 2.29359], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archiprêtre Iakov Rehbinder" }, { nom: "Archiprêtre Mihaïl Cusnir" }, { nom: "Diacre Roman Skoptsov" }] },
  { nom: "Saint Païssi de Néamts", adresse: "7, rue du Bouquet de Longchamp - 75016 Paris", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "roumain, slavon, français", calendrier: "Ancien", pos: [48.865458, 2.2904], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Joseph (Pavlinciuc)" }] },
  { nom: "Saint Séraphin de Sarov", adresse: "91, rue Lecourbe - seraphin.typepad.fr - 75015 PARIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [48.842936, 2.304147], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archiprêtre Nicolas Cernokrak" }, { nom: "Prêtre Renaud (Michel) Presty" }, { nom: "Prêtre Nicolas Kisselhoff" }, { nom: "Diacre Gérard Delemme" }] },
  { nom: "Saint Serge de Radonège", adresse: "93, rue de Crimée - paroissestserge.free.fr - 75019 PARIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.883827, 2.38449], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Higoumène Alexis (Pecheff)" }, { nom: "Diacre Nikola Trifunovic" }] },
  { nom: "Saint Simon le Zélote", adresse: "6, rue de Palestine - 75019 Paris", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.875988, 2.389619], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Prêtre Vasyl Bahlai - Ancien calendrier - Offices en ukrainien" }] },
  { nom: "Sainte Hélène", adresse: "92, rue Saint Denis - 75001 Paris", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.862772, 2.349707], offices: {}, ville: "Paris", type: "Paroisse" },
  { nom: "Sainte Parascève et Sainte Geneviève", adresse: "Saint-Sulpice, Crypte Saint-François - 35, rue Saint-Sulpice - 75006 Paris", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.851227, 2.334977], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Prêtre Ràzvan Ionescu" }, { nom: "Prêtre Andrei Susai" }, { nom: "Prêtre Vasile Baciu" }, { nom: "Diacre Cristian Suciu" }, { nom: "Diacre Ionel Cordeanu" }] },
  { nom: "Saints Archanges", adresse: "92, rue Saint Dominique - Chapelle Saint Jean l’Evangéliste - 75007 PARIS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.859329, 2.305334], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archiprêtre Valentin Bratan" }] },
  { nom: "Saints Constantin et Hélène", adresse: "7bis, rue Laferrière - 75009 PARIS", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [48.878761, 2.337944], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archimandrite Ambroise (Stampliakas)" }, { nom: "Prêtre Sébastien Jambou" }] },
  { nom: "Trois Saints Docteurs", adresse: "5, rue Pétel - www.trois-saints-docteurs.fr - 75015 Paris", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.852756, 2.287136], offices: {}, ville: "Paris", type: "Paroisse", clerge: [{ nom: "Archiprêtre Nicolas Rehbinder" }, { nom: "Archiprêtre Nicolas Ozoline" }, { nom: "Prêtre Georges Egorov" }, { nom: "Prêtre Marc Andronikof" }, { nom: "Diacre Antony Ivachine" }] },
  { nom: "Saint Georges et", adresse: "76600 LE HAVRE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.507345, 0.129995], offices: {}, ville: "Le Havre", type: "Paroisse", clerge: [{ nom: "Prêtre Constantin Manolache" }] },
  { nom: "Saint Jean Maximovitch", adresse: "8, rue de l’industrie - 76000 ROUEN", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [49.434933, 1.098519], offices: {}, ville: "Rouen", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Michel Goudkoff" }] },
  { nom: "Saint Silouane et Saint Victrice", adresse: "Chapelle Saint-Victrice - 8, rue de l’Industrie, Ile Lacroix - 76000 Rouen", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.42298, 1.087289], offices: {}, ville: "Rouen", type: "Paroisse", clerge: [{ nom: "Prêtre Constantin Manolache" }] },
  { nom: null, adresse: "30bis, rue du Château - 77167 Rosiers-Poligny", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.22383, 2.780592], offices: {}, ville: "Rosiers-Poligny", type: "Paroisse", clerge: [{ nom: "Desservant : Archimandrite Ghenadie (Serban)" }] },
  { nom: "MONASTÈRE DE L'ANNONCIATION", adresse: "77167 Rosiers-Poligny", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.223585, 2.778643], offices: {}, ville: "Rosiers-Poligny", type: "Monastère", clerge: [{ nom: "Supérieur : Archimandrite Ghenadie" }] },
  { nom: "Saint Séraphin de Sarov", adresse: "23, avenue de l’Étoile d’Or - 77500 CHELLES", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Nouveau", pos: [48.880559, 2.569544], offices: {}, ville: "Chelles", type: "Paroisse", clerge: [{ nom: "Archiprêtre André Drobot" }] },
  { nom: "Skite Notre-Dame", adresse: "77950 Moisenay-le-Grand", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.561189, 2.734405], offices: {}, ville: "Moisenay-Le-Grand", type: "Paroisse", clerge: [{ nom: "Archiprêtre Daniel Cabagnols" }] },
  { nom: "St Callinique de", adresse: "Chapelle N-D des Fougères - 27, avenue du Général de Gaulle - 77210 Avon-Fontainebleau", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.419458, 2.733662], offices: {}, ville: "Avon-Fontainebleau", type: "Paroisse", clerge: [{ nom: "Prêtre Florin Buca" }] },
  { nom: null, adresse: "Eglise Sainte Anne, 51, boulevard de l’Europe - 78790 Rosay", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.913665, 1.679315], offices: {}, ville: "Rosay", type: "Paroisse", clerge: [{ nom: "Prêtre Andrei Stanease" }] },
  { nom: "Mesnil-Saint-Denis Skit du Saint-Esprit", adresse: "7, avenue des Bruyères - 78320 Le", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [48.739436, 1.936096], offices: {}, ville: "Le", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Ion Dimitrov" }] },
  { nom: "Présentation au Temple", adresse: "78500 SARTROUVILLE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [48.939047, 2.174783], offices: {}, ville: "Sartrouville", type: "Paroisse", clerge: [{ nom: "Archimandrite Euloge Adade" }] },
  { nom: "Saint Alexis d’Ugine", adresse: "10, rue de Rambouillet - 78120 Clairefontaine", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.613412, 1.907525], offices: {}, ville: "Clairefontaine", type: "Paroisse", clerge: [{ nom: "Archiprêtre Jean Catteloin" }, { nom: "Diacre Christophe Guerin" }] },
  { nom: "Saint Germain et Saint Cloud", adresse: "21, rue de Montbuisson - www.sagesse-orthodoxe.fr - 78430 Louveciennes", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.860797, 2.119754], offices: {}, ville: "Louveciennes", type: "Paroisse", clerge: [{ nom: "Archiprêtre Marc-Antoine Costa de Beauregard" }, { nom: "Prêtre Laurent Morlet" }, { nom: "Prêtre Andrei Susai" }, { nom: "Prêtre Claude Delangle" }] },
  { nom: "Saint Jean Cassien et", adresse: "78190 tRAPPES", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.778249, 1.993009], offices: {}, ville: "Trappes", type: "Paroisse", clerge: [{ nom: "Prêtre Catalin Cordos" }, { nom: "Prêtre Yves Dulac" }, { nom: "Diacre Thomas Novales" }] },
  { nom: "SKIT DU SAINT-ESPRIT - 7, avenue des bruyères", adresse: "78320 Le Mesnil-Saint-Denis", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.742228, 1.954199], offices: {}, ville: "Le Mesnil-Saint-Denis", type: "Monastère", clerge: [{ nom: "Desservant : Prêtre Ion Dimitrov" }] },
  { nom: "Saint Nicolas et Saint Martyr Léger", adresse: "3, impasse Abbaye Saint Liguaire - niort.mitropolia.eu - 79000 NIORT", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [46.325086, -0.512254], offices: {}, ville: "Niort", type: "Paroisse", clerge: [{ nom: "Prêtre Gheorghe Zgura" }] },
  { nom: "Résurrection du Seigneur", adresse: "Chapelle “Pèlerinage Saint Joseph” - 52, chaussée Jules-Ferry - 80000 Amiens", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.883208, 2.324317], offices: {}, ville: "Amiens", type: "Paroisse", clerge: [{ nom: "Prêtre Daniel Milea" }] },
  { nom: "Saint Jean-Baptiste", adresse: "30, place de Notre-Dame - 80000 Amiens", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [49.89468, 2.300606], offices: {}, ville: "Amiens", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Zinovi Gombessa" }] },
  { nom: null, adresse: "Eglise St Laurent de Lambert - 3, chemin de l’église St Laurent - 81100 Castres", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.613838, 2.271064], offices: {}, ville: "Castres", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Popescu" }] },
  { nom: "Saint Prophète Elie", adresse: "81120 DENAT-EN-ALBIGEOIS", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [43.837716, 2.198064], offices: {}, ville: "Denat-En-Albigeois", type: "Paroisse", clerge: [{ nom: "Protopresbytre Angelo Faggionato" }, { nom: "Prêtre Thierry Maillet" }] },
  { nom: "Saint Nicolas d’Ochrid et", adresse: "82100 CASTELSARRASIN", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [44.048086, 1.13193], offices: {}, ville: "Castelsarrasin", type: "Paroisse", clerge: [{ nom: "Hiéromoine Serge Pescay" }, { nom: "Diacre Joachim Berton" }] },
  { nom: null, adresse: "20, boulevard Saint Exupery - 83700 SAINT RAPHAËL", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.421834, 6.775988], offices: {}, ville: "Saint Raphaël", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Adrian Malishevschi" }] },
  { nom: "Ermitage Saint Denis le Petit", adresse: "Fort de Repentance, Ile de Porquerolles - 83400 HYÈRES", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.005964, 6.223246], offices: {}, ville: "Hyères", type: "Paroisse", clerge: [{ nom: "Desservant : Hiéromoine Vasile (Stoica)" }] },
  { nom: "ERMITAGE SAINTE MARIE DU DÉSERT", adresse: "83400 Hyères", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [43.116731, 6.20255], offices: {}, ville: "Hyères", type: "Monastère", clerge: [{ nom: "Hiéromoine Vasile (Stoica)" }] },
  { nom: "Saint Raphaël Archange", adresse: "115, avenue Victor Bontemps - 83700 SAINT RAPHAËL", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "Slavon, français", calendrier: "Ancien", pos: [43.42014, 6.77167], offices: {}, ville: "Saint Raphaël", type: "Paroisse", clerge: [{ nom: "Archiprêtre Serge Herasymenko" }] },
  { nom: "Sainte Trinité", adresse: "83100 TOULON", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [43.136696, 5.933796], offices: {}, ville: "Toulon", type: "Paroisse", clerge: [{ nom: "Archiprêtre Christos Mombela" }, { nom: "Archiprêtre Constantin Papacosmas" }, { nom: "Archiprêtre Pierre Doyard" }, { nom: "Diacre Dominique Nocida" }] },
  { nom: "Sts Constantin et Hélène, Ste Agathe", adresse: "Chapelle Sainte-Agathe, chemin de Sainte Agathe - Cap Brun - 83000 Toulon", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.108518, 5.966378], offices: {}, ville: "Toulon", type: "Paroisse", clerge: [{ nom: "Prêtre Nicolae Vele" }] },
  { nom: "Saint Martyr Mina et Saint Martin", adresse: "112, chemin des Poiriers - 84000 AVIGNon", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [43.971654, 4.84053], offices: {}, ville: "Avignon", type: "Paroisse", clerge: [{ nom: "Prêtre George Caileanu" }] },
  { nom: "Saints Côsme et Damien", adresse: "9, rue du Poème du Rhône - www.stcome-avignon.fr - 84000 AVIGNON", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [43.931689, 4.815296], offices: {}, ville: "Avignon", type: "Paroisse", clerge: [{ nom: "Archiprêtre Georges Eymard" }, { nom: "Diacre Nectaire Allemand" }, { nom: "Diacre Christophe Thouvenot" }] },
  { nom: "Saint Apôtre", adresse: "85110 SAINT-GERMAIN-DE-PRINÇAY", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [46.733843, -1.036667], offices: {}, ville: "Saint-Germain-De-Prinçay", type: "Paroisse", clerge: [{ nom: "Prêtre Yves Colin" }, { nom: "Prêtre gheorghe Zgura" }] },
  { nom: "Saint Nicolas", adresse: "7, rue George Sand - Eglise de - 85150 LA CHAPELLE ACHARD", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [46.590144, -1.647425], offices: {}, ville: "La Chapelle Achard", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Alexis Struve" }] },
  { nom: null, adresse: "21, rue du Centre - Migne Auxances - 86440 Poitiers-Chatellerault", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [46.626404, 0.306526], offices: {}, ville: "Poitiers-Chatellerault", type: "Paroisse", clerge: [{ nom: "Prêtre gheorghe Zgura" }] },
  { nom: null, adresse: "9bis, impasse des Trois Châtains (près de la gare) - 87000 Limoges", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [45.834128, 1.268632], offices: {}, ville: "Limoges", type: "Paroisse" },
  { nom: "Chapelle du Christ Sauveur", adresse: "Chapelle Notre Dame du Bon Secours - impasse des Trois Châtains - 87000 Limoges", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [48.455161, 1.486387], offices: {}, ville: "Limoges", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Innocent Viaud" }] },
  { nom: "MONASTÈRE DE LA PRÉSENTATION DE LA MÈRE DE DIEU", adresse: "87340 Sauvagnac - Saint Léger la Montagne", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [46.028729, 1.420363], offices: {}, ville: "Sauvagnac - Saint Léger La Montagne", type: "Monastère" },
  { nom: "Saint Léger la Montagne", adresse: "87340 SAUVAGNAC", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain", calendrier: "Nouveau", pos: [46.363702, -1.059544], offices: {}, ville: "Sauvagnac", type: "Paroisse" },
  { nom: "MONASTÈRE DE LA NATIVITE DE LA MÈRE DE DIEU", adresse: "88410 Godoncourt", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [47.999, 5.919678], offices: {}, ville: "Godoncourt", type: "Monastère", clerge: [{ nom: "Mère Doroteea" }, { nom: "Desservant : Prêtre Joseph Demanet" }] },
  { nom: null, adresse: "11, rue de la Forêt - 89400 BUSSY-EN-OTHE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.019933, 3.511041], offices: {}, ville: "Bussy-En-Othe", type: "Paroisse", clerge: [{ nom: "Supérieure : Higoumène Emiliani" }] },
  { nom: "MONASTÈRE NOTRE-DAME-DE-TOUTE-PROTECTION", adresse: "89400 Bussy-en-Othe", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.026644, 3.524671], offices: {}, ville: "Bussy-En-Othe", type: "Monastère", clerge: [{ nom: "Supérieure : Higoumène Emiliani" }] },
  { nom: "Saint Evangéliste Luc et", adresse: "89000 AUXERRE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [47.790189, 3.580299], offices: {}, ville: "Auxerre", type: "Paroisse", clerge: [{ nom: "Prêtre Ciprian Rebrisorean" }] },
  { nom: "St Etienne et St Germain d’Auxerre", adresse: "Rue du Couvent - paroisseorthodoxevezelay.fr - 89450 Vézelay", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [47.465859, 3.747222], offices: {}, ville: "Vézelay", type: "Paroisse", clerge: [{ nom: "Archiprêtre Stéphane Headley" }, { nom: "Prêtre Nicolas Tikhonchuk" }, { nom: "Prêtre Rémi Guerrin" }, { nom: "Prêtre Alexandre Machtalère" }, { nom: "Diacre Remi Le Berre" }] },
  { nom: "Résurrection du Christ", adresse: "15, rue du Berger - www.orthodoxe-belfort.fr - 90000 BELFORT", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Ancien", pos: [47.650625, 6.850395], offices: {}, ville: "Belfort", type: "Paroisse", clerge: [{ nom: "Prêtre Alexis Meistermann" }] },
  { nom: "Dormition", adresse: "91700 SAINTE-GENEVIEVE-DES-BOIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.639041, 2.328198], offices: {}, ville: "Sainte-Genevieve-Des-Bois", type: "Paroisse", clerge: [{ nom: "Prêtre Anatole Negruta" }, { nom: "Prêtre Marc André" }] },
  { nom: "MONASTÈRE DE LA PROTECTION DE LA MÈRE DE DIEU", adresse: "91470 Limours", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.643725, 2.083179], offices: {}, ville: "Limours", type: "Monastère", clerge: [{ nom: "Supérieur : Métropolite JOSEPH" }] },
  { nom: "Saint Séraphin de Sarov", adresse: "Eglise orthodoxe, rue du-Moulin-de-Senlis - 91230 Montgeron", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, roumain, français", calendrier: "Ancien", pos: [48.71189, 2.456727], offices: {}, ville: "Montgeron", type: "Paroisse", clerge: [{ nom: "Hiéromoine Nicodème (Palvinciuc)" }] },
  { nom: "Saint-Nicolas", adresse: "Maison russe, 1 rue de la Cossonnerie - 91700 Sainte-Geneviève-des-Bois", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.635254, 2.33609], offices: {}, ville: "Sainte-Geneviève-Des-Bois", type: "Paroisse" },
  { nom: "Saints Joachim et Anne", adresse: "Adresse de l’église : 14, avenue du 1er Mai - - 91120 PALAISEAU", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.71029, 2.256788], offices: {}, ville: "Palaiseau", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Razvan Bena" }] },
  { nom: "St Martin et", adresse: "Maison Sainte-Geneviève - 4, rue Sainte-Geneviève - 91860 Épinay-sous-Sénart", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [48.694383, 2.515196], offices: {}, ville: "Épinay-Sous-Sénart", type: "Paroisse", clerge: [{ nom: "Hiéromoine Alexandre (Siniakov)" }, { nom: "Hiéromoine Pierre (Smirnov)" }, { nom: "Prêtre François Esperet" }] },
  { nom: "Synaxe de la Mère de Dieu", adresse: "1, boulevard du Général Leclerc - 91470 Limours", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.645037, 2.075568], offices: {}, ville: "Limours", type: "Paroisse", clerge: [{ nom: "Archevêque Métropolite Joseph (Pop)" }, { nom: "Evêque vicaire NECTAIRE (Petre)" }, { nom: "Hiéromoine Daniel (Savan)" }, { nom: "Prêtre Constantin Stoian - limours" }, { nom: "Hiéromoine Sofronie (Mathe)" }, { nom: "Diacre Bogdan Grecu" }] },
  { nom: "Christ Sauveur", adresse: "7bis, rue du Bois - christ.sauveur.fr92.free.fr - 92600 ASNIERES", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.915328, 2.285815], offices: {}, ville: "Asnieres", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Serge Ciolkovitch" }, { nom: "Diacre Constantin Starynkevitch" }] },
  { nom: "Descente du Saint-Esprit", adresse: "Notre-Dame-Auxiliatrice - 8, rue d’Alsace - 92110 Clichy", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.900988, 2.314008], offices: {}, ville: "Clichy", type: "Paroisse", clerge: [{ nom: "Archiprêtre Aurel Grigoras" }, { nom: "Prêtre Catalin Apostu" }, { nom: "Diacre Bogdan Chira" }] },
  { nom: "Église cathédrale Sainte Hélène", adresse: "12, avenue de la Celle-Saint-Cloud - 92420 VAUCRESSON", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "arabe", calendrier: "Nouveau", pos: [48.8443, 2.174116], offices: {}, ville: "Vaucresson", type: "Paroisse", clerge: [{ nom: "Métropolite Ignace (Alhoushi)" }, { nom: "Archiprêtre Paul Naaman-mourad" }, { nom: "Prêtre Nicolas Ibrahim" }] },
  { nom: "Notre-Dame-Souveraine", adresse: "22, rue Alexis Maneyrol - www.ndsouveraine.fr - 92370 CHAVILLE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Nouveau", pos: [48.800158, 2.190496], offices: {}, ville: "Chaville", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Jivko Panev" }, { nom: "Diacre Pierre Zoran Petrel" }] },
  { nom: "Résurrection du Christ", adresse: "8, rue des Bigots - 92190 Meudon", juridiction: "Archevêché Russe Hors Frontières", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.814765, 2.235654], offices: {}, ville: "Meudon", type: "Paroisse", clerge: [{ nom: "Archiprêtre Michel Goudkoff" }, { nom: "Diacre Alexandre Boldyreff" }] },
  { nom: "Saint Jean de San Francisco", adresse: "Chapelle Saint Charles - 2, rue Roger Campestre - 92600 ASNIERES", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.908138, 2.275804], offices: {}, ville: "Asnieres", type: "Paroisse", clerge: [{ nom: "Archiprêtre Marc Génin" }] },
  { nom: "Saint Jean le Théologien", adresse: "45, rue de la Belgique - www.saint-jean-le-theologien.org - 92190 Meudon", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.811392, 2.24788], offices: {}, ville: "Meudon", type: "Paroisse", clerge: [{ nom: "Prêtre Kirill Khartchenko" }, { nom: "Hiéromoine Michel Evelson" }, { nom: "Protodiacre Igor Khodorovitch" }] },
  { nom: "Saint Nicolas", adresse: "132bis, rue du Point du Jour - 92100 Boulogne-Billancourt", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.828294, 2.244665], offices: {}, ville: "Boulogne-Billancourt", type: "Paroisse", clerge: [{ nom: "Archiprêtre Vladislav Trembovelski" }, { nom: "Archiprêtre Vitali Somov" }] },
  { nom: "Saint-Esprit", adresse: "92140 Clamart", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon, roumain", calendrier: "Ancien", pos: [48.796102, 2.25475], offices: {}, ville: "Clamart", type: "Paroisse", clerge: [{ nom: "Hiéromoine Joseph (Pavlinciuc)" }] },
  { nom: "Sainte Trinité", adresse: "16, rue Michel-Ange - 92170 Vanves", juridiction: "", couleur: "#6b7280", langues: "français, slavon", calendrier: "Ancien", pos: [48.826064, 2.290755], offices: {}, ville: "Vanves", type: "Paroisse", clerge: [{ nom: "Archiprêtre Michaël Rousseau" }, { nom: "Archimandrite Ephrem (Mezziani)" }] },
  { nom: "Saints Constantin et Hélène", adresse: "4bis, rue Henry - 92140 Clamart", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "slavon", calendrier: "Ancien", pos: [48.804388, 2.259363], offices: {}, ville: "Clamart", type: "Paroisse", clerge: [{ nom: "Hiéromoine Joseph (Pavlinciuc)" }, { nom: "Prêtre Alexandre Machtalère" }] },
  { nom: "Saints Pierre et Paul", adresse: "Sous l’église catholique Sainte Bathilde - 43, avenue du Plessis - 92290 Châtenay-Malabry", juridiction: "Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.782264, 2.279696], offices: {}, ville: "Châtenay-Malabry", type: "Paroisse", clerge: [{ nom: "Prêtre Dominique Beaufils" }] },
  { nom: "Saints Raphaël", adresse: "92290 CHATENAY-MALABRY", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec", calendrier: "Nouveau", pos: [48.769869, 2.258651], offices: {}, ville: "Chatenay-Malabry", type: "Paroisse", clerge: [{ nom: "Archiprêtre Panagiotis Xenitellis" }] },
  { nom: "Ascension et Saint Stéphane", adresse: "93100 Montreuil", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.863728, 2.449364], offices: {}, ville: "Montreuil", type: "Paroisse", clerge: [{ nom: "Prêtre Valeriu Jornea" }, { nom: "Prêtre Vasile-Marius Borhidan" }, { nom: "Prêtre Serghei Ivanet" }, { nom: "Prêtre Serghei Badia" }, { nom: "Diacre Ion Andreuta" }] },
  { nom: "Exaltation de la Sainte Croix", adresse: "Chapelle Saint Joseph - 5, rue Graffan - 93190 Livry-GARGAN", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.923677, 2.542655], offices: {}, ville: "Livry-Gargan", type: "Paroisse", clerge: [{ nom: "Prêtre Iosif Dobîrta" }, { nom: "Prêtre Mircea Rusnac" }] },
  { nom: "Invention du Chef", adresse: "93250 villemomble", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.886661, 2.508715], offices: {}, ville: "Villemomble", type: "Paroisse", clerge: [{ nom: "Prêtre Cosmin Fage" }] },
  { nom: "Saint Basile d’Ostrog", adresse: "93380 PIERREFITE-SUR-SEINE", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe, français", calendrier: "Ancien", pos: [48.948829, 2.361447], offices: {}, ville: "Pierrefite-Sur-Seine", type: "Paroisse", clerge: [{ nom: "Prêtre Slavko Pavlović" }] },
  { nom: "Saint Spyridon", adresse: "52, rue de Reims - 93600 AULNAY-SOUS-BOIS", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain", calendrier: "Nouveau", pos: [48.92409, 2.484383], offices: {}, ville: "Aulnay-Sous-Bois", type: "Paroisse", clerge: [{ nom: "Prêtre Octavian Dabija" }] },
  { nom: "Sainte Parascève", adresse: "224, avenue du Rosny - 93140 BONDY", juridiction: "Évêché Serbe d’Europe Occidentale", couleur: "#6b7280", langues: "serbe", calendrier: "Ancien", pos: [48.901499, 2.470948], offices: {}, ville: "Bondy", type: "Paroisse", clerge: [{ nom: "Protopresbytre Zeljko Simonović" }, { nom: "Diacre Nenad Kostić" }] },
  { nom: "Saints Dimitrios et Jean l’Évangéliste", adresse: "Eglise Saint Louis du Progrès - 33, rue Georges Marie - 93700 DRANCY", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain", calendrier: "Nouveau", pos: [48.934247, 2.45033], offices: {}, ville: "Drancy", type: "Paroisse", clerge: [{ nom: "Prêtre Emilian Marinescu" }] },
  { nom: "Sts Archanges Michel", adresse: "93150 LE-Blanc-Mesnil", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "arabe, français", calendrier: "Nouveau", pos: [48.936683, 2.457832], offices: {}, ville: "Le-Blanc-Mesnil", type: "Paroisse", clerge: [{ nom: "Prêtre Michel Kazmaci" }, { nom: "Prêtre Nadim Maalouf" }] },
  { nom: "Trois Saints Hiérarques", adresse: "93230 Romainville", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.884085, 2.438056], offices: {}, ville: "Romainville", type: "Paroisse", clerge: [{ nom: "Prêtre Mircea Filip" }] },
  { nom: "Trois Saints Hiérarques", adresse: "1, rue du Colombier Blanc - parohia-lacourneuve.com - 93120 LA COURNEUVE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.930004, 2.404634], offices: {}, ville: "La Courneuve", type: "Paroisse", clerge: [{ nom: "Prêtre Mircea Filip" }] },
  { nom: "Présentation", adresse: "94500 Champigny-sur-marne", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.817209, 2.521265], offices: {}, ville: "Champigny-Sur-Marne", type: "Paroisse", clerge: [{ nom: "Prêtre Ioan Draganicea" }, { nom: "Prêtre Adrian Rusu" }] },
  { nom: "Saint Apôtre et Evangéliste Jean", adresse: "15, rue de Verdun - cachan.mitropolia.eu - 94230 CACHAN", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [48.7918, 2.322138], offices: {}, ville: "Cachan", type: "Paroisse", clerge: [{ nom: "Prêtre Alexandru Gheorghiu" }] },
  { nom: "Saint Martin", adresse: "Notre-Dame-des-Bois - 21, boulevard de la Liberté - 94370 Sucy-en-Brie", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français, roumain", calendrier: "Nouveau", pos: [48.759235, 2.55007], offices: {}, ville: "Sucy-En-Brie", type: "Paroisse", clerge: [{ nom: "Prêtre Nicolae Florea" }] },
  { nom: "Sainte Trinité", adresse: "94190 Villeneuve-Saint-Georges", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, slavon, français", calendrier: "Nouveau", pos: [48.738782, 2.449705], offices: {}, ville: "Villeneuve-Saint-Georges", type: "Paroisse", clerge: [{ nom: "Protos. Andrei (Berega)" }, { nom: "Diacre Marian Mugur" }] },
  { nom: "Ste Geneviève et", adresse: "94340 Joinville-le-ponT", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [48.820327, 2.471927], offices: {}, ville: "Joinville-Le-Pont", type: "Paroisse", clerge: [{ nom: "Prêtre Noël Tanazacq" }] },
  { nom: "Tamari", adresse: "6, impasse Boieldieu, accès par RER ligne D (10 minutes à pied) - 94190 VILLENEUVE-SAINT-GEORGES Ste", juridiction: "Métropole Géorgienne d'Europe Occidentale", couleur: "#6b7280", langues: "", calendrier: "", pos: [48.723418, 2.443999], offices: {}, ville: "Villeneuve-Saint-Georges Ste", type: "Paroisse", clerge: [{ nom: "Hiéromoine Anton (Kandelaki)" }, { nom: "Prêtre Mikael Burduli" }] },
  { nom: "Rencontre du Christ", adresse: "3 bis, chemin de la Grande Sente - www.orthodoxie95.fr - 95390 SAINT PRIX", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français, slavon", calendrier: "Nouveau", pos: [49.012906, 2.27234], offices: {}, ville: "Saint Prix", type: "Paroisse", clerge: [{ nom: "Archiprêtre André Krémentzoff" }] },
  { nom: "Saint Anthime l’Ibère", adresse: "24, rue Simone le Danois - antimivirianul.ml - 95430 AUVERS-SUR-OISE", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [49.069591, 2.136268], offices: {}, ville: "Auvers-Sur-Oise", type: "Paroisse", clerge: [{ nom: "Prêtre Lilian Mantaluta" }] },
  { nom: "Saint Nicolas", adresse: "Maison de retraite - 35, rue du Martray - 95240 CORMEIL-EN-PARISIS", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "slavon, français", calendrier: "Ancien", pos: [48.975034, 2.192746], offices: {}, ville: "Cormeil-En-Parisis", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Eugène Czapiuk" }] },
  { nom: "Gosier Saint Georges", adresse: "97190 Le", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [16.229731, -61.472339], offices: {}, ville: "Le", type: "Paroisse", clerge: [{ nom: "Prêtre Michel Samé" }] },
  { nom: "Mère de Dieu", adresse: "1442 Bois Carré - - 97213 LAMENTIN - MARTINIQUE", juridiction: "Archevêché des Eglises de Tradition Russe en Europe Occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [14.628413, -60.9938], offices: {}, ville: "Lamentin - Martinique", type: "Paroisse", clerge: [{ nom: "Prêtre Menas Matoumona Kissita" }] },
  { nom: "Saint Archange Gabriel", adresse: "5, rue de la Clairière - 97200 FORT-DE-France", juridiction: "Exarchat Patriarcal Russe de l’Europe occidentale", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [14.606289, -61.081139], offices: {}, ville: "Fort-De-France", type: "Paroisse", clerge: [{ nom: "Prêtre Jean-Denis Rano" }, { nom: "Diacre Constantin Solan" }] },
  { nom: "Saint Joseph", adresse: "97212 MARTINIQUE", juridiction: "Archevêché Antiochien de France et d’Europe Occidentale", couleur: "#6b7280", langues: "arabe, français", calendrier: "Nouveau", pos: [14.67293, -61.058213], offices: {}, ville: "Martinique", type: "Paroisse", clerge: [{ nom: "Prêtre Yaquoub Mobayed" }] },
  { nom: "Skyte Notre-Dame", adresse: "97226 MARTINIQUE", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "français", calendrier: "Nouveau", pos: [14.445836, -60.88003], offices: {}, ville: "Martinique", type: "Paroisse", clerge: [{ nom: "Archimandrite Lazare (Philogène)" }] },
  { nom: "La Visitation", adresse: "98000 MONACO", juridiction: "Métropole Roumaine d'Europe Occidentale et Méridionale", couleur: "#6b7280", langues: "roumain, français", calendrier: "Nouveau", pos: [-22.298351, 166.440483], offices: {}, ville: "Monaco", type: "Paroisse", clerge: [{ nom: "Desservant : Prêtre Radu Totelecan" }] },
  { nom: "La Visitation", adresse: "98000 MONACO", juridiction: "Métropole Grecque de France", couleur: "#6b7280", langues: "grec, français", calendrier: "Nouveau", pos: [-22.298351, 166.440483], offices: {}, ville: "Monaco", type: "Paroisse", clerge: [{ nom: "Desservant : Archiprêtre Michel Seliniotakis" }] }
];
const JURIDICTIONS = [
  ['Patriarcat de Moscou', '#a3171f'], ['Patriarcat de Roumanie', '#c98a12'], ['Patriarcat œcuménique', '#1f6fa8'],
  ['Patriarcat de Serbie', '#c9531c'], ['Patriarcat de Géorgie', '#1e7f78']
];

const SAINTS_GAULOIS = [
  { nom: 'Saint Denis de Paris', fete: '9 oct.', cat: 'Martyr(e)', siecle: '3e s.', lieu: 'Paris', image: 'v/g-denis.webp' },
  { nom: 'Saint Martin de Tours', fete: '11 nov.', cat: 'Confesseur / Moine', siecle: '4e s.', lieu: 'Tours', image: 'v/g-martin.webp' },
  { nom: 'Saint Rémi de Reims', fete: '1 oct.', cat: 'Royal(e)', siecle: '6e s.', lieu: 'Reims', image: 'v/g-remi.webp' },
  { nom: 'Saint Vincent de Lérins', fete: '24 mai', cat: 'Confesseur / Moine', siecle: '5e s.', lieu: 'Lérins', image: 'v/g-vincent.webp' },
  { nom: 'Sainte Geneviève de Paris', fete: '3 janv.', cat: 'Confesseur / Moine', siecle: '6e s.', lieu: 'Paris', image: 'v/g-genevieve.webp' },
  { nom: 'Saint Colomban le Jeune', fete: '21 nov.', cat: 'Confesseur / Moine', siecle: '6e s.', lieu: 'Luxeuil' }
];

const RELIQUES = [
  { id: 'couronne', icone: 'v/s-christ.webp', badge: 'Sous les épines', region: 'Île-de-France', nom: 'Notre-Seigneur Jésus-Christ', objet: 'Sainte Couronne d’épines', lieu: 'Cathédrale Notre-Dame · Paris (4e)', ville: 'Paris', adresse: 'Cathédrale Notre-Dame de Paris', image: 'v/r-couronne-epines.webp', pos: [48.853, 2.35], siecle: 1, glyphe: 'couronne', couleur: '#e5484d', histoire: 'Selon la tradition, la couronne tressée de joncs fut conservée à Jérusalem, puis à Constantinople. Saint Louis l’acquit en 1239 et fit bâtir la Sainte-Chapelle pour l’abriter. Depuis 1806, elle est confiée à la cathédrale Notre-Dame de Paris, qui la présente aux fidèles le premier vendredi du mois, les vendredis de Carême et le Vendredi saint.', vie: ['Les Évangiles racontent que les soldats tressèrent une couronne d’épines et la posèrent sur la tête du Christ avant sa crucifixion (Mt 27, 29).', 'L’Église vénère cet instrument de la Passion comme le signe de l’humilité et de la royauté du Sauveur.'] },
  { id: 'tunique', icone: 'v/s-christ.webp', badge: 'Sans couture', region: 'Île-de-France', nom: 'Notre-Seigneur Jésus-Christ', objet: 'Sainte Tunique sans couture', lieu: 'Basilique Saint-Denys · Argenteuil', ville: 'Argenteuil', adresse: 'Basilique Saint-Denys, Argenteuil', image: 'v/r-tunique-argenteuil.webp', pos: [48.942, 2.246], siecle: 1, glyphe: 'tunique', couleur: '#8b6fe0', histoire: 'D’après la tradition, la tunique du Christ fut rapportée en Gaule à l’époque carolingienne et confiée au monastère d’Argenteuil. Cachée pendant les guerres de Religion, puis à la Révolution, elle est aujourd’hui conservée dans la basilique Saint-Denys et montrée aux fidèles lors d’ostensions.', vie: ['Saint Jean note que la tunique du Christ était sans couture, tissée d’une seule pièce depuis le haut ; les soldats la tirèrent au sort au pied de la Croix (Jn 19, 23-24).', 'Les Pères de l’Église y voient l’image de l’unité de l’Église, que rien ne doit déchirer.'] },
  { id: 'genevieve', icone: 'v/g-genevieve.webp', badge: 'Veilleuse de Paris', region: 'Île-de-France', nom: 'Sainte Geneviève de Paris', objet: 'Pierre du tombeau et fragments de reliques', lieu: 'Église Saint-Étienne-du-Mont · Paris (5e)', ville: 'Paris', adresse: 'Église Saint-Étienne-du-Mont, Paris', image: 'v/r-chasse-genevieve.webp', pos: [48.847, 2.348], siecle: 5, glyphe: 'chasse', couleur: '#3fb37f', saint: 'genevieve', histoire: 'Patronne de Paris, morte vers 502, Geneviève fut enterrée près du roi Clovis. Ses reliques furent brûlées en 1793 ; il en reste des fragments, et la pierre de son tombeau est vénérée dans l’église Saint-Étienne-du-Mont, qui abrite aussi sa châsse.', vie: ['Née à Nanterre vers 420, consacrée à Dieu dès l’adolescence après une rencontre avec saint Germain d’Auxerre, Geneviève soutint les Parisiens par la prière et le jeûne quand Attila approchait, en 451.', 'Elle organisa ensuite le ravitaillement de la ville assiégée. Elle est fêtée le 3 janvier.'] },
  { id: 'germain', icone: 'v/s-germain.webp', badge: 'Pasteur d’Auxerre', region: 'Bourgogne-Franche-Comté', nom: 'Saint Germain d’Auxerre', objet: 'Tombeau (crypte carolingienne)', lieu: 'Abbaye Saint-Germain · Auxerre', ville: 'Auxerre', adresse: 'Abbaye Saint-Germain, Auxerre', image: 'v/r-germain.webp', pos: [47.8, 3.573], siecle: 5, glyphe: 'chasse', couleur: '#27b5c4', histoire: 'Son tombeau repose dans la crypte de l’abbaye Saint-Germain, dont les fresques carolingiennes (IXe siècle) comptent parmi les plus anciennes de France. Mort à Ravenne en 448, Germain fut ramené et enseveli à Auxerre.', vie: ['Ancien haut magistrat devenu évêque d’Auxerre en 418, Germain combattit l’hérésie pélagienne en Bretagne et protégea les populations de la Gaule par son autorité morale.', 'Il mourut à Ravenne en 448. Fête : 31 juillet.'] },
  { id: 'martin', icone: 'v/g-martin.webp', badge: 'Manteau partagé', region: 'Centre-Val de Loire', nom: 'Saint Martin de Tours', objet: 'Tombeau et reliques', lieu: 'Basilique Saint-Martin · Tours', ville: 'Tours', adresse: 'Basilique Saint-Martin, Tours', image: 'v/r-tombeau-martin.webp', pos: [47.393, 0.683], siecle: 4, glyphe: 'chasse', couleur: '#f08a3c', saint: 'martin', histoire: 'Saint Martin mourut à Candes en 397 et son corps fut ramené par la Loire jusqu’à Tours. Son tombeau devint l’un des plus grands pèlerinages de la Gaule. La basilique actuelle, élevée au XIXe siècle, abrite son tombeau, retrouvé en 1860.', vie: ['Soldat romain né en Pannonie, Martin partagea son manteau avec un pauvre aux portes d’Amiens, puis fut baptisé. Devenu moine à Ligugé, il fut élu évêque de Tours en 371.', 'Il évangélisa les campagnes de la Gaule. Fête : 11 novembre.'] },
  { id: 'cassien', icone: 'v/s-cassien.webp', badge: 'Père du désert', region: 'Provence-Alpes-Côte d’Azur', nom: 'Saint Jean Cassien', objet: 'Reliques (chef et main en reliquaires)', lieu: 'Abbaye Saint-Victor · Marseille', ville: 'Marseille', adresse: 'Abbaye Saint-Victor, Marseille', image: 'v/r-sarcophage-cassien.webp', pos: [43.29, 5.366], siecle: 5, glyphe: 'chef', couleur: '#ec6aa5', histoire: 'Jean Cassien fonda à Marseille, vers 415, deux monastères dont celui de Saint-Victor, et transmit à l’Occident la sagesse des Pères du désert. Ses reliques, dont le chef et une main, sont conservées dans des reliquaires de l’abbaye.', vie: ['Né vers 360, Cassien vécut auprès des moines d’Égypte, puis à Constantinople et à Rome, avant de s’établir à Marseille.', 'Ses « Institutions » et ses « Conférences » ont nourri saint Benoît et toute la tradition monastique d’Occident.'] },
  { id: 'madeleine', icone: 'v/s-madeleine.webp', badge: 'Première témoin', region: 'Provence-Alpes-Côte d’Azur', nom: 'Sainte Marie-Madeleine, égale aux apôtres', objet: 'Chef (crâne) en reliquaire', lieu: 'Basilique Sainte-Marie-Madeleine · Saint-Maximin', ville: 'Saint-Maximin', adresse: 'Basilique Sainte-Marie-Madeleine, Saint-Maximin-la-Sainte-Baume', image: 'v/r-chef-madeleine.webp', pos: [43.453, 5.864], siecle: 1, glyphe: 'chef', couleur: '#f5b530', histoire: 'Selon la tradition provençale, Marie-Madeleine aurait terminé sa vie en Provence, à la Sainte-Baume. Son crâne, conservé dans un reliquaire doré de la basilique de Saint-Maximin, est vénéré depuis le Moyen Âge ; la crypte garde aussi des sarcophages paléochrétiens.', vie: ['Guérie par le Christ, Marie-Madeleine l’accompagna jusqu’à la Croix et fut la première à voir le Ressuscité (Jn 20).', 'L’Église d’Orient la nomme « égale aux apôtres ». Fête : 22 juillet.'] },
  { id: 'voile', icone: 'v/s-mere-de-dieu.webp', badge: 'Sous le voile', region: 'Centre-Val de Loire', nom: 'La Très Sainte Mère de Dieu', objet: 'Voile de la Vierge (Sainte Tunique)', lieu: 'Cathédrale Notre-Dame · Chartres', ville: 'Chartres', adresse: 'Cathédrale Notre-Dame, Chartres', image: 'v/r-voile.webp', pos: [48.448, 1.488], siecle: 1, glyphe: 'voile', couleur: '#3b82f6', histoire: 'La cathédrale de Chartres conserve depuis le IXe siècle le « Voile de la Vierge », offert selon la tradition par Charles le Chauve en 876. Il survécut à l’incendie de 1194, ce qui fut vu comme un signe et conduisit à reconstruire la cathédrale. Il attire des pèlerins de toute l’Europe.', vie: ['Marie, la Théotokos, enfanta le Christ et se tint au pied de la Croix. L’Église l’honore comme la Mère de Dieu.', 'Le voile de Chartres témoigne de la dévotion des chrétiens d’Occident envers elle.'] },
  { id: 'foy', icone: 'v/s-foy.webp', badge: 'Petite Foy', region: 'Occitanie', nom: 'Sainte Foy d’Agen', objet: 'Reliques dans la « Majesté » d’or', lieu: 'Abbatiale Sainte-Foy · Conques', ville: 'Conques', adresse: 'Abbatiale Sainte-Foy, Conques', image: 'v/r-foy.webp', pos: [44.6, 2.398], siecle: 4, glyphe: 'chef', couleur: '#8b6fe0', histoire: 'Les reliques de sainte Foy, jeune martyre d’Agen, furent amenées à Conques au IXe siècle. Elles sont placées dans la « Majesté », statue-reliquaire en or du Xe siècle conservée dans le trésor de l’abbatiale, sur le chemin de Compostelle.', vie: ['Foy, toute jeune chrétienne d’Agen, refusa de sacrifier aux idoles et fut martyrisée vers 303, sous Dioclétien.', 'Son culte se répandit dans toute l’Europe médiévale. Fête : 6 octobre.'] },
  { id: 'vezelay', icone: 'v/s-madeleine.webp', badge: 'La colline', region: 'Bourgogne-Franche-Comté', nom: 'Sainte Marie-Madeleine, égale aux apôtres', objet: 'Reliques de sainte Marie-Madeleine (crypte)', lieu: 'Basilique Sainte-Madeleine · Vézelay', ville: 'Vézelay', adresse: 'Basilique Sainte-Madeleine, Vézelay', pos: [47.466, 3.748], siecle: 1, glyphe: 'chasse', couleur: '#3fb37f', histoire: 'Au XIe siècle, les moines de Vézelay affirmèrent détenir les reliques de Marie-Madeleine : la colline devint l’un des grands pèlerinages d’Europe et le point de départ d’un chemin de Compostelle. Des reliques y sont aujourd’hui vénérées dans la crypte.', vie: ['Disciple fidèle, Marie-Madeleine resta près de la Croix puis alla au tombeau au matin de Pâques.', 'Le Christ ressuscité se montra d’abord à elle et la chargea d’annoncer la nouvelle aux apôtres.'] },
  { id: 'saturnin', icone: 'v/s-saturnin.webp', badge: 'Pierre romane', region: 'Occitanie', nom: 'Saint Saturnin (Sernin) de Toulouse', objet: 'Tombeau et reliques de saint Saturnin', lieu: 'Basilique Saint-Sernin · Toulouse', ville: 'Toulouse', adresse: 'Basilique Saint-Sernin, Toulouse', image: 'v/r-saturnin.webp', pos: [43.608, 1.442], siecle: 3, glyphe: 'chasse', couleur: '#f5b530', histoire: 'La basilique Saint-Sernin, plus grande église romane conservée d’Europe, fut bâtie sur le tombeau de saint Saturnin, premier évêque de Toulouse. Plusieurs reliques d’apôtres et de saints y sont aussi vénérées.', vie: ['Envoyé évangéliser la Gaule au IIIe siècle, Saturnin devint le premier évêque de Toulouse.', 'Pour avoir refusé de sacrifier aux dieux, il fut attaché à un taureau furieux et traîné dans les rues de la ville. Fête : 29 novembre.'] },
  { id: 'hilaire', icone: 'v/bienvenue-hilaire.webp', badge: 'Athanase d’Occident', region: 'Nouvelle-Aquitaine', nom: 'Saint Hilaire de Poitiers', objet: 'Tombeau de saint Hilaire', lieu: 'Église Saint-Hilaire-le-Grand · Poitiers', ville: 'Poitiers', adresse: 'Église Saint-Hilaire-le-Grand, Poitiers', pos: [46.577, 0.333], siecle: 4, glyphe: 'chasse', couleur: '#f08a3c', saint: 'hilaire', histoire: 'Hilaire, évêque de Poitiers, mourut vers 367. Son tombeau est vénéré dans l’église Saint-Hilaire-le-Grand, haut lieu de pèlerinage et étape vers Compostelle.', vie: ['Né à Poitiers dans une famille païenne, Hilaire se convertit et devint évêque vers 350.', 'Exilé en Orient pour avoir défendu la divinité du Christ contre l’arianisme, il y découvrit la théologie grecque. Il fut le maître de saint Martin.'] },
  { id: 'croix', icone: 'v/s-guilhem.webp', badge: 'Vraie Croix', region: 'Occitanie', nom: 'Saint Guilhem du Désert', objet: 'Fragment de la Vraie Croix', lieu: 'Abbaye de Gellone · Saint-Guilhem-le-Désert', ville: 'Saint-Guilhem-le-Désert', adresse: 'Abbaye de Gellone, Saint-Guilhem-le-Désert', pos: [43.734, 3.55], siecle: 9, glyphe: 'croix', couleur: '#e5484d', histoire: 'L’abbaye de Gellone, fondée en 804 par saint Guilhem, conserve un fragment de la Vraie Croix offert, selon la tradition, par Charlemagne. Elle est une étape célèbre du chemin de Compostelle (voie d’Arles).', vie: ['Guilhem, compagnon de Charlemagne et comte de Toulouse, se retira en 804 dans le monastère qu’il avait fondé à Gellone.', 'Il y vécut en moine jusqu’à sa mort, vers 812. Fête : 28 mai.'] },
  { id: 'jean-baptiste', icone: 'v/s-jean-baptiste.webp', badge: 'La voix du désert', region: 'Hauts-de-France', nom: 'Saint Jean le Précurseur', objet: 'Chef de saint Jean-Baptiste', lieu: 'Cathédrale Notre-Dame · Amiens', ville: 'Amiens', adresse: 'Cathédrale Notre-Dame, Amiens', image: 'v/r-jean-baptiste.webp', pos: [49.8944, 2.3019], siecle: 1, glyphe: 'chef', couleur: '#c9772b', histoire: 'Selon la tradition, la relique fut rapportée de Constantinople par un chanoine, Wallon de Sarton, et reçue à Amiens en 1206. D’autres villes, comme Damas et Rome, conservent aussi une relique du chef du Précurseur.', vie: ['Jean appela le peuple à la conversion au désert et baptisa le Christ dans le Jourdain.', 'Le roi Hérode le fit décapiter. L’Église fait mémoire de sa mort le 29 août.'] },
  { id: 'nicolas', icone: 'v/m-nicolas.webp', badge: 'L’ami caché', region: 'Grand Est', nom: 'Saint Nicolas de Myre', objet: 'Relique de saint Nicolas', lieu: 'Basilique Saint-Nicolas · Saint-Nicolas-de-Port', ville: 'Saint-Nicolas-de-Port', adresse: 'Basilique Saint-Nicolas, Saint-Nicolas-de-Port', image: 'v/r-nicolas.webp', pos: [48.63167, 6.30389], siecle: 4, glyphe: 'chasse', couleur: '#b8323a', histoire: 'Selon la tradition, un chevalier lorrain rapporta de Bari, à la fin du XIᵉ siècle, un os de la main de saint Nicolas. La relique est gardée dans un bras-reliquaire et attire toujours de nombreux pèlerins, catholiques et orthodoxes.', vie: ['Évêque de Myre au IVᵉ siècle, il est aimé pour sa charité cachée.', 'Fête : 6 décembre.'] },
  { id: 'helene', icone: 'v/s-helene.webp', badge: 'Sur les pas de la Croix', region: 'Île-de-France', nom: 'Sainte Hélène, égale aux apôtres', objet: 'Reliques de sainte Hélène', lieu: 'Église Saint-Leu-Saint-Gilles · Paris', ville: 'Paris', adresse: 'Église Saint-Leu-Saint-Gilles, Paris', image: 'v/r-helene.webp', pos: [48.86286, 2.35006], siecle: 4, glyphe: 'chasse', couleur: '#8b5fc4', histoire: 'Apportées de Rome à l’abbaye d’Hautvillers, en Champagne, au IXᵉ siècle, les reliques furent sauvées à la Révolution, puis confiées à l’église Saint-Leu-Saint-Gilles au XIXᵉ siècle.', vie: ['Mère de l’empereur Constantin, elle se rendit en Terre sainte ; la tradition lui attribue la découverte de la Croix.', 'Fête : 21 mai, avec saint Constantin.'] },
  { id: 'antoine', icone: 'v/s-antoine.webp', badge: 'Père du désert', region: 'Auvergne-Rhône-Alpes', nom: 'Saint Antoine le Grand', objet: 'Reliques de saint Antoine', lieu: 'Abbatiale de Saint-Antoine · Saint-Antoine-l’Abbaye', ville: 'Saint-Antoine-l’Abbaye', adresse: 'Abbatiale de Saint-Antoine, Saint-Antoine-l’Abbaye', image: 'v/p/st-antoine-abbaye.webp', pos: [45.1758, 5.2172], siecle: 4, glyphe: 'chasse', couleur: '#a8783a', histoire: 'Selon la tradition, un seigneur du Dauphiné rapporta de Constantinople les reliques de saint Antoine au XIᵉ siècle. Une châsse est conservée dans l’abbatiale.', vie: ['Père des moines, il vécut au désert d’Égypte et mourut en 356.', 'Fête : 17 janvier.'] },
  { id: 'anne', icone: 'v/s-anne.webp', badge: 'Prière exaucée', region: 'Provence', nom: 'Sainte Anne', objet: 'Reliques de sainte Anne', lieu: 'Cathédrale Sainte-Anne · Apt', ville: 'Apt', adresse: 'Cathédrale Sainte-Anne, Apt', image: 'v/p/apt.webp', pos: [43.87611, 5.39694], siecle: 1, glyphe: 'chasse', couleur: '#3f8f6b', histoire: 'La tradition d’Apt rapporte que les reliques de sainte Anne furent retrouvées dans la crypte au temps de Charlemagne. Elles sont vénérées dans la chapelle élevée au XVIIᵉ siècle.', vie: ['Anne et Joachim reçurent Marie après de longues années de prière.', 'Fête : 25 juillet en Orient, 26 juillet en Occident.'] },
  { id: 'remi', icone: 'v/g-remi.webp', badge: 'L’eau de Reims', region: 'Grand Est', nom: 'Saint Remi de Reims', objet: 'Tombeau de saint Remi', lieu: 'Basilique Saint-Remi · Reims', ville: 'Reims', adresse: 'Basilique Saint-Remi, Reims', image: 'v/r-remi.webp', pos: [49.24306, 4.04194], siecle: 6, glyphe: 'chasse', couleur: '#3b82c6', histoire: 'Remi fut enseveli à Reims vers 533. Son tombeau devint aussitôt un lieu de prière, puis celui d’une grande abbaye. Ses reliques reposent toujours derrière l’autel de la basilique.', vie: ['Évêque de Reims pendant plus de soixante-dix ans, il baptisa Clovis.', 'Fête : 1ᵉʳ octobre.'] },
  { id: 'odile', icone: 'v/s-odile.webp', badge: 'Les yeux ouverts', region: 'Grand Est', nom: 'Sainte Odile', objet: 'Tombeau de sainte Odile', lieu: 'Mont Sainte-Odile · Ottrott', ville: 'Ottrott', adresse: 'Mont Sainte-Odile, Ottrott', image: 'v/r-odile.webp', pos: [48.43722, 7.40417], siecle: 8, glyphe: 'chasse', couleur: '#4c8f9e', histoire: 'Odile fut ensevelie vers 720 dans une chapelle du monastère qu’elle avait fondé. Son tombeau s’y trouve toujours, et les malades des yeux la prient depuis des siècles.', vie: ['Née aveugle, elle recouvra la vue à son baptême, selon sa Vie.', 'Fête : 13 décembre.'] }
];

/* Villes pour les épingles de la carte (position approximative ; couleur = juridiction, à titre d'illustration) */
const VILLES = [
  [48.85,2.35,9],[48.80,2.13,2],[48.95,2.25,2],[48.70,2.45,2],[49.44,1.10,2],[49.18,-0.37,1],[48.11,-1.68,2],[47.22,-1.55,2],[47.47,-0.55,1],[47.39,0.69,1],
  [46.58,0.34,1],[45.76,4.84,3],[45.19,5.72,2],[45.90,6.12,1],[45.44,4.39,1],[43.30,5.37,3],[43.70,7.27,3],[43.12,5.93,1],[43.61,3.88,2],[43.84,4.36,1],
  [43.60,1.44,2],[44.84,-0.58,2],[43.48,-1.56,1],[43.30,-0.37,1],[45.83,1.26,1],[45.78,3.08,1],[47.32,5.04,1],[48.69,6.18,1],[49.12,6.18,1],[48.57,7.75,3],
  [47.75,7.34,1],[47.24,6.02,1],[50.63,3.06,2],[49.90,2.30,1],[49.26,4.03,1],[48.30,4.08,1],[47.90,1.90,1],[48.44,1.49,1],[46.16,-1.15,1],[44.93,4.89,1],
  [43.95,4.81,1],[43.53,5.45,1],[42.70,2.90,1],[44.35,2.57,1],[46.81,1.69,1],[47.08,2.40,1],[48.39,-4.49,1],[47.99,0.20,1],[49.49,0.11,1],[46.32,-0.46,1]
];

return { SAINTS, JOURS, JEUNE, TONS, LECTURES, JEAN1, COMMENTAIRES, SAUVEGARDES, HYMNES, PRIERES, PAROISSES, JURIDICTIONS, SAINTS_GAULOIS, RELIQUES, VILLES };
})();
