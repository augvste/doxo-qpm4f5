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
  { nom: 'Paroisse Saint Apôtre', adresse: '92200 NEUILLY-SUR-SEINE · NEUILLY-SUR-SEINE', juridiction: 'Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste', couleur: '#6b7280', langues: 'Français', calendrier: 'Nouveau', pos: [48.886191, 2.265869], offices: {}, ville: 'Neuilly-sur-Seine', diocese: 'Vicariat Sainte-Marie de Paris et Saint-Alexis le Juste', site: 'stmatthieu.fr', clerge: [{ nom: 'Prêtre Pierre Rebinder' }, { nom: 'Diacre Jean-Jacques Laham' }] }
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
