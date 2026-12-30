/**
 * AMADOU JANGALMA - Site éducatif (primaire → terminale)
 * Données: ressources vérifiées, cours intégrés, exercices interactifs, quiz.
 */

const STORAGE_KEY = 'aj_favorites';

const RESOURCES = [
  /* ---------------- PRIMAIRE ---------------- */
  {
    id: 'p-maths-additions',
    type: 'Vidéo',
    level: 'Primaire',
    subject: 'Mathématiques',
    title: 'Les additions jusqu’à 10',
    description: 'Comprendre et mémoriser les additions avec la méthode des maisons d’additions.',
    duration: 'Vidéo · CP / CE1',
    levelDetail: 'CP - CE1',
    url: 'https://www.youtube.com/watch?v=vbxspCeBSLs',
    embed: { provider: 'youtube', id: 'vbxspCeBSLs' },
    summary: [
      'Additionner, c’est réunir deux quantités : 3 + 2 = 5.',
      'L’ordre des nombres ne change pas le résultat : 3 + 2 = 2 + 3.',
      'Les doubles aident à calculer vite : 4 + 4 = 8, donc 4 + 5 = 9.'
    ],
    exercise: [
      {
        question: 'Combien font 6 + 3 ?',
        options: ['8', '9', '10'],
        answer: 1,
        explanation: '6 + 3 = 9. On peut compter : 6, 7, 8, 9.'
      }
    ]
  },
  {
    id: 'p-maths-fractions',
    type: 'Vidéo',
    level: 'Primaire',
    subject: 'Mathématiques',
    title: 'Découvrir les fractions',
    description: 'Partager un gâteau ou une pizza en parts égales pour comprendre 1/2, 1/3, 1/4…',
    duration: 'Vidéo · CM1 / CM2',
    levelDetail: 'CM1 - CM2',
    url: 'https://www.youtube.com/watch?v=0-y8RUNPnQE',
    embed: { provider: 'youtube', id: '0-y8RUNPnQE' },
    summary: [
      'Une fraction représente une ou plusieurs parts égales d’un tout.',
      'Le dénominateur (en bas) indique le nombre de parts égales.',
      'Le numérateur (en haut) indique le nombre de parts prises.'
    ],
    exercise: [
      {
        question: 'Un gâteau est coupé en 4 parts égales. Tu en prends 3. Quelle fraction représentes-tu ?',
        options: ['3/4', '1/4', '4/3'],
        answer: 0,
        explanation: '3 parts prises sur 4 parts égales = 3/4.'
      }
    ]
  },
  {
    id: 'p-francais-lecture',
    type: 'Exercice',
    level: 'Primaire',
    subject: 'Français',
    title: 'Lire et comprendre une histoire',
    description: 'Entraîne-toi à repérer les personnages, le lieu et l’ordre des événements.',
    duration: '3 exercices corrigés',
    levelDetail: 'CE2 - CM1',
    url: 'https://www.lumni.fr/primaire/ce2/francais',
    embed: null,
    summary: [
      'Repère d’abord qui sont les personnages et où se passe l’histoire.',
      'Cherche les mots de liaison : d’abord, puis, ensuite, enfin.',
      'Réponds en citant une phrase du texte pour justifier.'
    ],
    exercise: [
      {
        question: 'Dans la phrase « Le petit renard traverse la forêt », qui est le personnage ?',
        options: ['La forêt', 'Le petit renard', 'Traverse'],
        answer: 1,
        explanation: 'Le personnage est « le petit renard », celui qui agit.'
      },
      {
        question: 'Quel mot indique l’ordre des événements ?',
        options: ['Ensuite', 'Maison', 'Joli'],
        answer: 0,
        explanation: '« Ensuite » est un mot de liaison qui situe les événements dans le temps.'
      },
      {
        question: '« Il ouvre la porte, puis il entre. » Que fait-il en premier ?',
        options: ['Il entre', 'Il ouvre la porte', 'Il dort'],
        answer: 1,
        explanation: '« Puis » montre que l’ouverture de la porte vient avant l’entrée.'
      }
    ]
  },
  {
    id: 'p-sciences-vivant',
    type: 'Livre',
    level: 'Primaire',
    subject: 'Sciences',
    title: 'Découvrir le monde du vivant',
    description: 'Une fiche illustrée pour comprendre les plantes, les animaux et leurs besoins.',
    duration: 'Fiche de lecture',
    levelDetail: 'CM1 - CM2',
    url: 'https://www.alloprof.qc.ca/fr/eleves/bv/sciences',
    embed: null,
    summary: [
      'Un être vivant naît, grandit, se nourrit, respire et se reproduit.',
      'Les plantes ont besoin d’eau, de lumière et d’air pour fabriquer leur nourriture.',
      'Les animaux se nourrissent d’autres êtres vivants ou de végétaux.'
    ],
    lesson: [
      {
        heading: 'Qu’est-ce qu’un être vivant ?',
        text: 'Un être vivant possède plusieurs caractères communs : il est fait de cellules, il consomme de l’énergie, il grandit et il peut se reproduire. Les plantes, les animaux et les champignons sont des êtres vivants.',
        bullets: ['Naissance et croissance', 'Alimentation et respiration', 'Reproduction']
      },
      {
        heading: 'Le rôle des plantes',
        text: 'Grâce à la lumière du Soleil, à l’eau et au dioxyde de carbone de l’air, les plantes fabriquent leur propre nourriture : c’est la photosynthèse. Elles rejettent de l’oxygène, indispensable aux animaux.',
        bullets: ['Racines : absorbent l’eau du sol', 'Feuilles : captent la lumière', 'Fleurs et fruits : permettent la reproduction']
      }
    ]
  },

  /* ---------------- COLLÈGE ---------------- */
  {
    id: 'c-maths-fractions',
    type: 'Vidéo',
    level: 'Collège',
    subject: 'Mathématiques',
    title: 'Le cours complet sur les fractions',
    description: 'Représenter, simplifier et comparer les fractions en 6e et 5e.',
    duration: 'Vidéo · 6e / 5e',
    levelDetail: '6e - 5e',
    url: 'https://www.youtube.com/watch?v=m0HUFgWbgsA',
    embed: { provider: 'youtube', id: 'm0HUFgWbgsA' },
    summary: [
      'Simplifier : diviser le numérateur et le dénominateur par le même nombre.',
      'Deux fractions égales représentent la même portion : 1/2 = 2/4 = 3/6.',
      'Pour comparer deux fractions, on peut les mettre au même dénominateur.'
    ],
    exercise: [
      {
        question: 'Quelle fraction est égale à 1/2 ?',
        options: ['2/3', '3/6', '2/5'],
        answer: 1,
        explanation: '3/6 = (3 ÷ 3) / (6 ÷ 3) = 1/2.'
      }
    ]
  },
  {
    id: 'c-anglais-present-simple',
    type: 'Vidéo',
    level: 'Collège',
    subject: 'Anglais',
    title: 'Le présent simple en anglais',
    description: 'Quand l’utiliser et comment conjuguer les verbes avec he / she / it.',
    duration: 'Vidéo · 6e / 5e',
    levelDetail: '6e - 5e',
    url: 'https://www.youtube.com/watch?v=ANL1YDxWxXQ',
    embed: { provider: 'youtube', id: 'ANL1YDxWxXQ' },
    summary: [
      'On utilise le présent simple pour les habitudes et les vérités générales.',
      'Avec he, she, it, le verbe prend un « -s » : she plays.',
      'À la forme négative : don’t / doesn’t + verbe à l’infinitif.'
    ],
    exercise: [
      {
        question: 'Complète : « She ___ football every Saturday. »',
        options: ['play', 'plays', 'playing'],
        answer: 1,
        explanation: 'Avec « she », on ajoute -s au verbe : she plays.'
      }
    ]
  },
  {
    id: 'c-histoire-revolution',
    type: 'Vidéo',
    level: 'Collège',
    subject: 'Histoire-Géo',
    title: 'La Révolution française (1789-1799)',
    description: 'Les grandes étapes : États généraux, prise de la Bastille, République et Directoire.',
    duration: 'Vidéo · 4e',
    levelDetail: '4e',
    url: 'https://www.youtube.com/watch?v=7j9QV_BKtAs',
    embed: { provider: 'youtube', id: '7j9QV_BKtAs' },
    summary: [
      '1789 : réunion des États généraux puis prise de la Bastille (14 juillet).',
      '26 août 1789 : Déclaration des droits de l’homme et du citoyen.',
      '1792 : proclamation de la Première République, puis période de la Terreur.'
    ],
    exercise: [
      {
        question: 'En quelle année a lieu la prise de la Bastille ?',
        options: ['1789', '1799', '1815'],
        answer: 0,
        explanation: 'La prise de la Bastille se déroule le 14 juillet 1789.'
      }
    ]
  },
  {
    id: 'c-maths-equations',
    type: 'Vidéo',
    level: 'Collège',
    subject: 'Mathématiques',
    title: 'Résoudre une équation du premier degré',
    description: 'Une méthode simple en étapes pour isoler l’inconnue x.',
    duration: 'Vidéo · 3e / Brevet',
    levelDetail: '3e',
    url: 'https://www.youtube.com/watch?v=ezGlju-nR6s',
    embed: { provider: 'youtube', id: 'ezGlju-nR6s' },
    summary: [
      'Une équation est une égalité contenant une inconnue (souvent x).',
      'On effectue la même opération des deux côtés du signe =.',
      'On vérifie toujours la solution en la remplaçant dans l’équation.'
    ],
    exercise: [
      {
        question: 'Quelle est la solution de x + 3 = 12 ?',
        options: ['x = 9', 'x = 15', 'x = 8'],
        answer: 0,
        explanation: 'On soustrait 3 des deux côtés : x = 12 − 3 = 9.'
      }
    ]
  },
  {
    id: 'c-francais-argumentation',
    type: 'Exercice',
    level: 'Collège',
    subject: 'Français',
    title: 'Comprendre un texte argumentatif',
    description: 'Repérer la thèse, les arguments et les exemples dans un texte.',
    duration: '3 exercices corrigés',
    levelDetail: '3e',
    url: 'https://www.lumni.fr/college/troisieme/francais',
    embed: null,
    summary: [
      'La thèse est l’idée principale défendue par l’auteur.',
      'Chaque argument soutient la thèse et s’appuie sur un exemple.',
      'Les connecteurs logiques (car, donc, mais) montrent la structure du raisonnement.'
    ],
    exercise: [
      {
        question: 'Dans « Les livres sont utiles, car ils développent l’imagination », quelle est la thèse ?',
        options: ['Ils développent l’imagination', 'Les livres sont utiles', 'Les livres'],
        answer: 1,
        explanation: '« Les livres sont utiles » est l’idée défendue ; le reste est l’argument.'
      },
      {
        question: 'Quel mot introduit un argument ?',
        options: ['Car', 'Bleu', 'Hier'],
        answer: 0,
        explanation: '« Car » introduit la raison / l’argument qui justifie la thèse.'
      },
      {
        question: 'Quel connecteur marque une opposition ?',
        options: ['Donc', 'Mais', 'Ainsi'],
        answer: 1,
        explanation: '« Mais » marque une opposition ou une nuance.'
      }
    ]
  },
  {
    id: 'c-sciences-genetique',
    type: 'Livre',
    level: 'Collège',
    subject: 'Sciences',
    title: 'Les bases de la génétique',
    description: 'ADN, chromosomes, gènes et transmission des caractères héréditaires.',
    duration: 'Fiche de révision',
    levelDetail: '3e',
    url: 'https://www.alloprof.qc.ca/fr/eleves/bv/sciences',
    embed: { provider: 'youtube', id: 'SYnwrufvyUM' },
    summary: [
      'L’ADN porte l’information génétique ; il est organisé en chromosomes.',
      'Un gène est une portion d’ADN qui détermine un caractère.',
      'Chaque parent transmet un exemplaire de chaque chromosome à son enfant.'
    ],
    lesson: [
      {
        heading: 'De l’ADN au caractère',
        text: 'Les cellules contiennent un noyau où se trouvent les chromosomes, constitués d’ADN. Un gène est un segment d’ADN qui contient l’information pour un caractère (couleur des yeux, groupe sanguin…). Plusieurs versions d’un même gène sont appelées allèles.',
        bullets: ['ADN = support de l’information génétique', 'Chromosome = structure qui porte l’ADN', 'Gène = portion d’ADN', 'Allèle = version d’un gène']
      },
      {
        heading: 'Transmission héréditaire',
        text: 'Lors de la reproduction, chaque parent transmet la moitié de ses chromosomes. L’enfant possède donc deux allèles pour chaque gène : un provenant de la mère et un du père.',
        bullets: ['Dominant : s’exprime même avec un seul exemplaire', 'Récessif : s’exprime seulement si les deux allèles sont identiques']
      }
    ]
  },

  /* ---------------- LYCÉE ---------------- */
  {
    id: 'l-maths-fonctions',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Mathématiques',
    title: 'Introduction aux fonctions',
    description: 'Notion de fonction, image, antécédent et lecture graphique en seconde.',
    duration: 'Vidéo · Seconde',
    levelDetail: 'Seconde',
    url: 'https://www.youtube.com/watch?v=O-xmma5dJw4',
    embed: { provider: 'youtube', id: 'O-xmma5dJw4' },
    summary: [
      'Une fonction associe à chaque nombre x un unique nombre f(x).',
      'Sur la courbe, le point de coordonnées (x ; f(x)) appartient à la représentation.',
      'Lire une image : on part de x sur l’axe horizontal, on rejoint la courbe puis l’axe vertical.'
    ],
    exercise: [
      {
        question: 'Si f(x) = 2x + 1, combien vaut f(3) ?',
        options: ['5', '6', '7'],
        answer: 2,
        explanation: 'f(3) = 2 × 3 + 1 = 6 + 1 = 7.'
      }
    ]
  },
  {
    id: 'l-francais-dissertation-1ere',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Français',
    title: 'La dissertation de français (méthode)',
    description: 'Comprendre le sujet, formuler une problématique et construire un plan pour le bac de 1ère.',
    duration: 'Vidéo · Première / Bac',
    levelDetail: 'Première',
    url: 'https://www.youtube.com/watch?v=7Oi5KY5VvJY',
    embed: { provider: 'youtube', id: '7Oi5KY5VvJY' },
    summary: [
      'Analyse le sujet : définis les mots-clés et repère la tension / le paradoxe.',
      'L’introduction contient : accroche, définition, problématique, annonce du plan.',
      'Le développement suit le plan en deux ou trois parties, chacune avec arguments et exemples.',
      'La conclusion répond à la problématique et ouvre éventuellement sur une question.'
    ],
    lesson: [
      {
        heading: 'Les 3 temps de la dissertation',
        text: 'La dissertation est un exercice de réflexion argumentée. Elle se compose d’une introduction (amorce, présentation du sujet, problématique, annonce du plan), d’un développement organisé en parties et sous-parties, et d’une conclusion qui apporte une réponse claire à la problématique.',
        bullets: ['Introduction : amener le problème', 'Développement : démontrer avec exemples précis', 'Conclusion : répondre et ouvrir']
      },
      {
        heading: 'Construire la problématique',
        text: 'La problématique transforme le sujet en question. Elle met en évidence une difficulté ou un contradictoire : par exemple « Le théâtre est-il divertissement ou critique de la société ? ». Chaque partie doit apporter un élément de réponse.',
        bullets: ['Éviter le hors-sujet', 'Analyser chaque mot du sujet', 'Utiliser des exemples tirés des œuvres étudiées']
      }
    ],
    exercise: [
      {
        question: 'Dans quelle partie de la dissertation formule-t-on la problématique ?',
        options: ['Dans l’introduction', 'Dans la conclusion seulement', 'Dans une sous-partie'],
        answer: 0,
        explanation: 'La problématique est formulée dans l’introduction, puis traitée dans le développement et résolue dans la conclusion.'
      }
    ]
  },
  {
    id: 'l-francais-dissertation-tle',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Français',
    title: 'Approche méthodique de la dissertation littéraire',
    description: 'Méthode complète pour la dissertation sur œuvre au programme (Terminale).',
    duration: 'Vidéo · Terminale',
    levelDetail: 'Terminale',
    url: 'https://www.youtube.com/watch?v=0BDQ0A8ZK3k',
    embed: { provider: 'youtube', id: '0BDQ0A8ZK3k' },
    summary: [
      'Mobilise tes connaissances précises sur l’œuvre au programme.',
      'Chaque argument doit être appuyé par une citation ou un fait de l’œuvre.',
      'Soigne la transition entre les parties et la qualité de l’expression.'
    ]
  },
  {
    id: 'l-francais-commentaire',
    type: 'Livre',
    level: 'Lycée',
    subject: 'Français',
    title: 'Méthode du commentaire de texte',
    description: 'Analyser un texte littéraire : axes de lecture, citation et structure de la copie.',
    duration: 'Fiche méthode',
    levelDetail: 'Première',
    url: 'https://www.lumni.fr/lycee/premiere/francais',
    embed: null,
    summary: [
      'Lecture attentive : repère le genre, le thème et le registre du texte.',
      'Dégage deux ou trois axes de lecture qui répondent au sens global.',
      'L’analyse s’appuie sur des citations précises et leur commentaire.'
    ],
    lesson: [
      {
        heading: 'Introduction',
        text: 'Présente l’auteur, l’œuvre, le passage et son contexte, puis formule le sens général du texte et annonce les axes de lecture.',
        bullets: ['Auteur / œuvre / contexte', 'Thème et registre', 'Annonce du plan (2 ou 3 axes)']
      },
      {
        heading: 'Analyse et commentaire',
        text: 'Chaque axe combine des observations (procédés, mots, images, rythme) et leur interprétation. Cite le texte entre guillemets et explique l’effet produit sur le lecteur.',
        bullets: ['Citation courte et exacte', 'Identification du procédé', 'Interprétation : pourquoi et avec quel effet ?']
      }
    ]
  },
  {
    id: 'l-sciences-adn',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Sciences',
    title: 'La réplication de l’ADN',
    description: 'Comprendre comment l’information génétique est copiée avant la division cellulaire.',
    duration: 'Vidéo · Première SVT',
    levelDetail: 'Première',
    url: 'https://www.youtube.com/watch?v=nMsbEuhjOTQ',
    embed: { provider: 'youtube', id: 'nMsbEuhjOTQ' },
    summary: [
      'L’ADN est une double hélice formée de deux brins complémentaires.',
      'Lors de la réplication, les deux brins se séparent puis chacun sert de modèle.',
      'La réplication est semi-conservative : chaque nouvelle molécule contient un brin ancien et un brin neuf.'
    ]
  },
  {
    id: 'l-philo-dissertation',
    type: 'Vidéo',
    level: 'Lycée',
    subject: 'Philosophie',
    title: 'La dissertation philosophique',
    description: 'Problématiser un sujet de philosophie et construire un plan dialectique.',
    duration: 'Vidéo · Terminale',
    levelDetail: 'Terminale',
    url: 'https://www.youtube.com/watch?v=n5BpkETXrLM',
    embed: { provider: 'youtube', id: 'n5BpkETXrLM' },
    summary: [
      'Définir les termes du sujet avec précision avant de répondre.',
      'Faire apparaître le problème philosophique : pourquoi la question est-elle difficile ?',
      'Construire un plan progressif (ex. : thèse, antithèse, dépassement) avec références.'
    ],
    exercise: [
      {
        question: 'Que faut-il faire en premier face à un sujet de dissertation philosophique ?',
        options: ['Rédiger directement la conclusion', 'Analyser et définir les termes du sujet', 'Chercher une citation au hasard'],
        answer: 1,
        explanation: 'L’analyse des termes est indispensable pour éviter le hors-sujet et dégager la problématique.'
      }
    ]
  },
  {
    id: 'l-maths-exercices-fonctions',
    type: 'Exercice',
    level: 'Lycée',
    subject: 'Mathématiques',
    title: 'S’entraîner sur les fonctions',
    description: 'Calculer des images et interpréter une fonction affine avec correction détaillée.',
    duration: '3 exercices corrigés',
    levelDetail: 'Seconde',
    url: 'https://www.lumni.fr/lycee/seconde/mathematiques',
    embed: null,
    summary: [
      'Pour calculer f(a), remplace x par a dans l’expression de f.',
      'Une fonction affine s’écrit f(x) = ax + b.',
      'Le coefficient a donne le sens de variation (croissante si a > 0).'
    ],
    exercise: [
      {
        question: 'Si f(x) = 3x − 2, combien vaut f(4) ?',
        options: ['10', '12', '14'],
        answer: 0,
        explanation: 'f(4) = 3 × 4 − 2 = 12 − 2 = 10.'
      },
      {
        question: 'La fonction f(x) = −2x + 5 est :',
        options: ['Croissante', 'Décroissante', 'Constante'],
        answer: 1,
        explanation: 'Le coefficient a = −2 < 0 : la fonction est décroissante.'
      },
      {
        question: 'Pour f(x) = 2x + 3, quelle est l’image de 0 ?',
        options: ['0', '2', '3'],
        answer: 2,
        explanation: 'f(0) = 2 × 0 + 3 = 3.'
      }
    ]
  },
  {
    id: 'l-hg-reperes-bac',
    type: 'Livre',
    level: 'Lycée',
    subject: 'Histoire-Géo',
    title: 'Repères essentiels pour le bac',
    description: 'Les grandes dates et notions d’histoire-géographie à maîtriser en terminale.',
    duration: 'Fiche de révision',
    levelDetail: 'Terminale',
    url: 'https://www.lumni.fr/lycee/terminale/histoire',
    embed: null,
    summary: [
      'Une bonne copie mobilise des repères chronologiques exacts.',
      'Relie toujours un événement à ses causes et à ses conséquences.',
      'En géographie, appuie l’analyse sur des chiffres et des exemples de territoires.'
    ],
    lesson: [
      {
        heading: 'Méthode de la composition d’histoire',
        text: 'La composition demande une réponse structurée à un sujet. Après avoir défini les termes et délimité la période, construis un plan qui articule les causes, les déroulements et les conséquences, en s’appuyant sur des dates et des acteurs précis.',
        bullets: ['Introduction : contexte, définition, problématique, plan', 'Développement : 2 ou 3 parties argumentées', 'Conclusion : bilan et ouverture']
      },
      {
        heading: 'Quelques repères clés',
        text: '1789 : Révolution française · 1848 : printemps des peuples · 1914-1918 : Première Guerre mondiale · 1939-1945 : Seconde Guerre mondiale · 1958 : Ve République · 1989 : chute du mur de Berlin.',
        bullets: ['Cite toujours la date et le fait associé', 'Évite l’anachronisme', 'Vérifie la cohérence du plan avec le sujet']
      }
    ]
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Combien font 7 × 8 ?',
    options: ['54', '56', '58', '64'],
    answer: 1,
    explanation: '7 × 8 = 56.'
  },
  {
    id: 'q2',
    question: 'Quel est le verbe dans « Le chat dort sur le canapé. » ?',
    options: ['chat', 'dort', 'canapé', 'sur'],
    answer: 1,
    explanation: 'Le verbe est « dort » (du verbe dormir).'
  },
  {
    id: 'q3',
    question: 'Dans une dissertation de français, où formule-t-on la problématique ?',
    options: ['Dans l’introduction', 'Dans la conclusion', 'Dans une sous-partie', 'On ne la formule pas'],
    answer: 0,
    explanation: 'La problématique est posée dans l’introduction puis résolue dans la conclusion.'
  },
  {
    id: 'q4',
    question: 'La capitale du Sénégal est :',
    options: ['Abidjan', 'Bamako', 'Dakar', 'Conakry'],
    answer: 2,
    explanation: 'La capitale du Sénégal est Dakar.'
  }
];

const TYPE_CONFIG = {
  'Vidéo': {
    className: 'type-video',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    action: 'Regarder'
  },
  'Livre': {
    className: 'type-book',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12V2zm-2 16H6V4h2v8l2.5-1.5L13 12V4h3v14z"/></svg>',
    action: 'Lire'
  },
  'Exercice': {
    className: 'type-exercise',
    icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    action: 'Pratiquer'
  }
};

let favorites = loadFavorites();
let activeModalResourceId = null;
let lastFocusBeforeModal = null;

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // Ignore storage errors (private mode/quota)
  }
}

function isFavorite(id) {
  return favorites.includes(id);
}

function toggleFavorite(id) {
  favorites = isFavorite(id)
    ? favorites.filter((favId) => favId !== id)
    : [...favorites, id];
  saveFavorites();
  renderResources();
}

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFilters() {
  return {
    search: document.getElementById('searchInput').value,
    level: document.getElementById('levelFilter').value,
    subject: document.getElementById('subjectFilter').value,
    type: document.getElementById('typeFilter').value,
    favoritesOnly: document.getElementById('favoritesOnly').checked
  };
}

function getFilteredResources() {
  const filters = getFilters();
  const query = normalizeText(filters.search);

  return RESOURCES.filter((item) => {
    const matchesLevel = filters.level === 'all' || item.level === filters.level;
    const matchesSubject = filters.subject === 'all' || item.subject === filters.subject;
    const matchesType = filters.type === 'all' || item.type === filters.type;
    const matchesFavorite = !filters.favoritesOnly || isFavorite(item.id);

    const haystack = normalizeText([
      item.title,
      item.description,
      item.subject,
      item.level,
      item.type,
      item.levelDetail,
      ...(item.summary || [])
    ].join(' '));
    const matchesSearch = !query || haystack.includes(query);

    return matchesLevel && matchesSubject && matchesType && matchesFavorite && matchesSearch;
  });
}

function getResourceById(id) {
  return RESOURCES.find((item) => item.id === id) || null;
}

function buildResourceCard(resource) {
  const config = TYPE_CONFIG[resource.type] || TYPE_CONFIG['Vidéo'];
  const fav = isFavorite(resource.id);
  const safeId = escapeHtml(resource.id);
  const safeTitle = escapeHtml(resource.title);
  const safeDescription = escapeHtml(resource.description);
  const safeSubject = escapeHtml(resource.subject);
  const safeLevel = escapeHtml(resource.level);
  const safeType = escapeHtml(resource.type);
  const safeMeta = escapeHtml(resource.levelDetail + ' · ' + resource.duration);
  const safeUrl = escapeHtml(resource.url);
  const hasExercise = Array.isArray(resource.exercise) && resource.exercise.length > 0;

  return `
    <article class="resource-card">
      <div class="resource-card-top">
        <span class="type-badge ${config.className}">
          ${config.icon}
          <span>${safeType}</span>
        </span>
        <button
          type="button"
          class="fav-btn ${fav ? 'is-active' : ''}"
          data-fav-id="${safeId}"
          aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
          aria-pressed="${fav ? 'true' : 'false'}"
          title="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M12 21s-7-4.35-7-10.2A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7 3.2C19 16.65 12 21 12 21z"/>
          </svg>
        </button>
      </div>

      <div class="resource-card-body">
        <div class="resource-meta-row">
          <span class="subject-pill">${safeSubject}</span>
          <span class="level-pill">${safeLevel}</span>
        </div>
        <h3 class="resource-title">${safeTitle}</h3>
        <p class="resource-desc">${safeDescription}</p>
      </div>

      <div class="resource-card-footer">
        <p class="resource-info">${safeMeta}${hasExercise ? ' · Exercice inclus' : ''}</p>
        <div class="resource-actions">
          <button type="button" class="btn-card-secondary" data-open-resource="${safeId}">Ouvrir</button>
          <a class="btn-card-primary" href="${safeUrl}" target="_blank" rel="noopener noreferrer">
            <span>${config.action}</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderResources() {
  const grid = document.getElementById('resourcesGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');
  const filtered = getFilteredResources();

  grid.innerHTML = filtered.map(buildResourceCard).join('');

  const count = filtered.length;
  resultsCount.textContent = count + (count > 1 ? ' ressources' : ' ressource');
  emptyState.hidden = count !== 0;
  grid.hidden = count === 0;
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('levelFilter').value = 'all';
  document.getElementById('subjectFilter').value = 'all';
  document.getElementById('typeFilter').value = 'all';
  document.getElementById('favoritesOnly').checked = false;
  renderResources();
}

function scrollToResources() {
  const section = document.getElementById('ressources');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function applyQuickFilter({ level, type, subject, search, favoritesOnly }) {
  if (typeof level === 'string') document.getElementById('levelFilter').value = level;
  if (typeof type === 'string') document.getElementById('typeFilter').value = type;
  if (typeof subject === 'string') document.getElementById('subjectFilter').value = subject;
  if (typeof search === 'string') document.getElementById('searchInput').value = search;
  if (typeof favoritesOnly === 'boolean') document.getElementById('favoritesOnly').checked = favoritesOnly;
  renderResources();
  scrollToResources();
}

/* ---------------- Modal : contenu réel ---------------- */
function buildSummaryHtml(summary) {
  if (!Array.isArray(summary) || summary.length === 0) return '';
  return `
    <div class="content-block">
      <h3 class="content-block-title">À retenir</h3>
      <ul class="summary-list">
        ${summary.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}
      </ul>
    </div>
  `;
}

function buildLessonHtml(lesson) {
  if (!Array.isArray(lesson) || lesson.length === 0) return '';
  return `
    <div class="content-block">
      <h3 class="content-block-title">Le cours</h3>
      ${lesson.map((section) => `
        <div class="lesson-section">
          <h4 class="lesson-heading">${escapeHtml(section.heading)}</h4>
          <p class="lesson-text">${escapeHtml(section.text)}</p>
          ${Array.isArray(section.bullets) && section.bullets.length ? `
            <ul class="summary-list summary-list-compact">
              ${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function buildExerciseHtml(exercise) {
  if (!Array.isArray(exercise) || exercise.length === 0) return '';
  return `
    <div class="content-block exercise-block" id="modalExerciseBlock">
      <h3 class="content-block-title">Exercice interactif</h3>
      ${exercise.map((q, qIndex) => `
        <div class="exercise-question" data-ex-index="${qIndex}">
          <p class="exercise-question-text"><span class="exercise-question-num">${qIndex + 1}</span> ${escapeHtml(q.question)}</p>
          <div class="exercise-options">
            ${q.options.map((option, oIndex) => `
              <label class="exercise-option" for="ex_${qIndex}_${oIndex}">
                <input type="radio" name="ex_${qIndex}" id="ex_${qIndex}_${oIndex}" value="${oIndex}">
                <span class="exercise-option-marker" aria-hidden="true"></span>
                <span>${escapeHtml(option)}</span>
              </label>
            `).join('')}
          </div>
          <p class="exercise-feedback" id="ex_feedback_${qIndex}" aria-live="polite"></p>
        </div>
      `).join('')}
      <div class="exercise-actions">
        <button type="button" class="btn btn-primary btn-small" id="checkExerciseBtn" data-ex-check>Vérifier mes réponses</button>
        <button type="button" class="btn btn-secondary btn-small" id="resetExerciseBtn" data-ex-reset>Recommencer</button>
      </div>
      <p class="exercise-score" id="exerciseScore" aria-live="polite"></p>
    </div>
  `;
}

function canEmbedYouTube() {
  const loc = window.location;
  if (!loc) return false;
  const host = String(loc.hostname || '').toLowerCase();
  const proto = String(loc.protocol || '').toLowerCase();
  // YouTube bloque l'intégration dans file:// et dans les iframes imbriquées
  // (htmlpreview.github.io charge la page depuis raw.githubusercontent.com).
  try {
    if (window.top !== window) return false;
  } catch {
    return false;
  }
  if (proto !== 'https:') return false;
  return host.endsWith('.github.io') || host === 'localhost' || host === '127.0.0.1';
}

function buildModalMedia(resource, config) {
  if (resource.embed && resource.embed.provider === 'youtube') {
    const videoId = encodeURIComponent(resource.embed.id);
    const safeUrl = escapeHtml(resource.url);
    const safeTitle = escapeHtml(resource.title);

    if (!canEmbedYouTube()) {
      return `
        <a class="video-poster" href="${safeUrl}" target="_blank" rel="noopener noreferrer" aria-label="Regarder ${safeTitle} sur YouTube">
          <img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" alt="" loading="lazy">
          <span class="video-poster-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="video-poster-label">Regarder sur YouTube</span>
        </a>
      `;
    }

    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
    return `
      <div class="video-embed">
        <iframe
          src="${embedUrl}"
          title="${safeTitle}"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen></iframe>
      </div>
      <p class="video-fallback">
        La vidéo ne s’affiche pas ?
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer">Ouvrir directement sur YouTube</a>
      </p>
    `;
  }
  return `
    <div class="modal-preview ${config.className}">
      <div class="modal-preview-icon">${config.icon}</div>
      <div>
        <p class="modal-preview-title">${escapeHtml(resource.title)}</p>
        <p class="modal-preview-text">Cours et exercices intégrés ci-dessous, ainsi qu'un lien vers une ressource complémentaire.</p>
      </div>
    </div>
  `;
}

function openResourceModal(resourceId) {
  const resource = getResourceById(resourceId);
  if (!resource) return;

  const modal = document.getElementById('resourceModal');
  const modalType = document.getElementById('modalType');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDescription = document.getElementById('modalDescription');
  const modalOpenLink = document.getElementById('modalOpenLink');
  const modalMedia = document.getElementById('modalMedia');
  const modalContent = document.getElementById('modalContent');

  const config = TYPE_CONFIG[resource.type] || TYPE_CONFIG['Vidéo'];

  modalType.innerHTML = `${config.icon}<span>${escapeHtml(resource.type)}</span>`;
  modalType.className = `modal-type ${config.className}`;
  modalTitle.textContent = resource.title;
  modalDescription.textContent = resource.description;
  modalOpenLink.href = resource.url;
  modalOpenLink.innerHTML = `<span>${config.action} sur le site source</span>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;

  modalMeta.innerHTML = `
    <span class="modal-meta-pill">${escapeHtml(resource.level)}</span>
    <span class="modal-meta-pill">${escapeHtml(resource.subject)}</span>
    <span class="modal-meta-pill">${escapeHtml(resource.levelDetail)}</span>
  `;

  modalMedia.hidden = false;
  modalMedia.innerHTML = buildModalMedia(resource, config);

  modalContent.innerHTML = [
    buildSummaryHtml(resource.summary),
    buildLessonHtml(resource.lesson),
    buildExerciseHtml(resource.exercise)
  ].join('');

  activeModalResourceId = resource.id;
  lastFocusBeforeModal = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  window.requestAnimationFrame(() => {
    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.focus();
  });
}

function closeResourceModal() {
  const modal = document.getElementById('resourceModal');
  if (!modal.classList.contains('is-open')) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  document.getElementById('modalMedia').innerHTML = '';
  document.getElementById('modalContent').innerHTML = '';
  activeModalResourceId = null;

  if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
    lastFocusBeforeModal.focus();
  }
}

function checkModalExercise() {
  const resource = getResourceById(activeModalResourceId);
  if (!resource || !Array.isArray(resource.exercise)) return;

  let score = 0;
  let answered = 0;

  resource.exercise.forEach((q, qIndex) => {
    const selected = document.querySelector(`input[name="ex_${qIndex}"]:checked`);
    const feedback = document.getElementById(`ex_feedback_${qIndex}`);
    const block = document.querySelector(`[data-ex-index="${qIndex}"]`);

    if (!selected) {
      feedback.textContent = 'Choisis une réponse.';
      feedback.className = 'exercise-feedback is-unanswered';
      return;
    }

    answered += 1;
    const value = Number(selected.value);
    if (value === q.answer) {
      score += 1;
      feedback.textContent = 'Bonne réponse ! ' + q.explanation;
      feedback.className = 'exercise-feedback is-correct';
      block.classList.add('is-correct');
      block.classList.remove('is-wrong');
    } else {
      feedback.textContent = 'Pas tout à fait. ' + q.explanation;
      feedback.className = 'exercise-feedback is-wrong';
      block.classList.add('is-wrong');
      block.classList.remove('is-correct');
    }
  });

  const scoreEl = document.getElementById('exerciseScore');
  const total = resource.exercise.length;
  if (answered < total) {
    scoreEl.className = 'exercise-score is-warning';
    scoreEl.textContent = `Réponds aux ${total} question(s) pour voir ton score.`;
  } else {
    scoreEl.className = score === total ? 'exercise-score is-success' : 'exercise-score is-info';
    scoreEl.textContent = `Score : ${score}/${total}. ${score === total ? 'Bravo !' : 'Réessaie pour progresser.'}`;
  }
}

function resetModalExercise() {
  document.querySelectorAll('#modalContent input[type="radio"]').forEach((input) => {
    input.checked = false;
  });
  document.querySelectorAll('.exercise-feedback').forEach((el) => {
    el.textContent = '';
    el.className = 'exercise-feedback';
  });
  document.querySelectorAll('.exercise-question').forEach((el) => {
    el.classList.remove('is-correct', 'is-wrong');
  });
  const scoreEl = document.getElementById('exerciseScore');
  if (scoreEl) {
    scoreEl.textContent = '';
    scoreEl.className = 'exercise-score';
  }
}

function setupModal() {
  const modal = document.getElementById('resourceModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const closeBtn2 = document.getElementById('modalCloseBtn');
  const modalContent = document.getElementById('modalContent');

  backdrop.addEventListener('click', closeResourceModal);
  closeBtn.addEventListener('click', closeResourceModal);
  closeBtn2.addEventListener('click', closeResourceModal);

  modalContent.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('[data-ex-check]')) checkModalExercise();
    if (target.closest('[data-ex-reset]')) resetModalExercise();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeResourceModal();
    }
  });
}

/* ---------------- Quiz ---------------- */
function renderQuiz() {
  const container = document.getElementById('quizQuestions');
  const progress = document.getElementById('quizProgress');
  progress.textContent = QUIZ_QUESTIONS.length + ' questions';

  container.innerHTML = QUIZ_QUESTIONS.map((q, index) => {
    const optionsHtml = q.options.map((option, optionIndex) => `
      <label class="quiz-option" for="${q.id}_${optionIndex}">
        <input type="radio" name="${q.id}" id="${q.id}_${optionIndex}" value="${optionIndex}">
        <span class="quiz-option-marker" aria-hidden="true"></span>
        <span class="quiz-option-text">${escapeHtml(option)}</span>
      </label>
    `).join('');

    return `
      <fieldset class="quiz-question" data-question-id="${q.id}">
        <legend class="quiz-question-title">
          <span class="quiz-question-num">${index + 1}</span>
          <span>${escapeHtml(q.question)}</span>
        </legend>
        <div class="quiz-options">
          ${optionsHtml}
        </div>
        <p class="quiz-feedback" id="feedback_${q.id}" aria-live="polite"></p>
      </fieldset>
    `;
  }).join('');
}

function checkQuiz() {
  let score = 0;
  let answered = 0;

  QUIZ_QUESTIONS.forEach((q) => {
    const selected = document.querySelector(`input[name="${q.id}"]:checked`);
    const feedback = document.getElementById(`feedback_${q.id}`);
    const fieldset = document.querySelector(`[data-question-id="${q.id}"]`);

    fieldset.classList.remove('is-correct', 'is-wrong', 'is-unanswered');

    if (!selected) {
      feedback.textContent = 'Choisis une réponse.';
      feedback.className = 'quiz-feedback is-unanswered';
      fieldset.classList.add('is-unanswered');
      return;
    }

    answered += 1;
    const value = Number(selected.value);
    if (value === q.answer) {
      score += 1;
      feedback.textContent = 'Bonne réponse ! ' + q.explanation;
      feedback.className = 'quiz-feedback is-correct';
      fieldset.classList.add('is-correct');
    } else {
      feedback.textContent = 'Pas tout à fait. ' + q.explanation;
      feedback.className = 'quiz-feedback is-wrong';
      fieldset.classList.add('is-wrong');
    }
  });

  const result = document.getElementById('quizResult');
  const total = QUIZ_QUESTIONS.length;

  if (answered < total) {
    result.className = 'quiz-result is-warning';
    result.textContent = `Tu as répondu à ${answered}/${total} question(s). Termine le quiz pour voir ton score.`;
    return;
  }

  let message = '';
  if (score === total) {
    message = 'Excellent travail ! Tu as tout juste.';
  } else if (score >= Math.ceil(total / 2)) {
    message = 'Bien joué ! Continue à t\'entraîner.';
  } else {
    message = 'Courage ! Révise encore un peu et réessaie.';
  }

  result.className = score === total ? 'quiz-result is-success' : 'quiz-result is-info';
  result.textContent = `Score : ${score}/${total}. ${message}`;
}

function resetQuiz() {
  document.querySelectorAll('#quizQuestions input[type="radio"]').forEach((input) => {
    input.checked = false;
  });
  document.querySelectorAll('#quizQuestions .quiz-feedback').forEach((el) => {
    el.textContent = '';
    el.className = 'quiz-feedback';
  });
  document.querySelectorAll('.quiz-question').forEach((el) => {
    el.classList.remove('is-correct', 'is-wrong', 'is-unanswered');
  });
  const result = document.getElementById('quizResult');
  result.textContent = '';
  result.className = 'quiz-result';
}

/* ---------------- Menu ---------------- */
function setupMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
  };

  const openMenu = () => {
    nav.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fermer le menu');
  };

  toggle.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) closeMenu();
    else openMenu();
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    const target = event.target;
    if (target instanceof Node && !nav.contains(target) && !toggle.contains(target)) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 920) closeMenu();
  });
}

/* ---------------- Filters / actions ---------------- */
function setupFilters() {
  document.getElementById('searchInput').addEventListener('input', renderResources);
  document.getElementById('levelFilter').addEventListener('change', renderResources);
  document.getElementById('subjectFilter').addEventListener('change', renderResources);
  document.getElementById('typeFilter').addEventListener('change', renderResources);
  document.getElementById('favoritesOnly').addEventListener('change', renderResources);
  document.getElementById('resetFilters').addEventListener('click', resetFilters);
  document.getElementById('emptyReset').addEventListener('click', resetFilters);
}

function setupQuickActions() {
  document.querySelectorAll('[data-level-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const level = button.getAttribute('data-level-filter');
      applyQuickFilter({ level, type: 'all', subject: 'all', search: '', favoritesOnly: false });
    });
  });

  document.querySelectorAll('[data-quick-type]').forEach((button) => {
    button.addEventListener('click', () => {
      const type = button.getAttribute('data-quick-type');
      applyQuickFilter({ level: 'all', type, subject: 'all', search: '', favoritesOnly: false });
    });
  });

  document.querySelectorAll('[data-footer-level]').forEach((button) => {
    button.addEventListener('click', () => {
      const level = button.getAttribute('data-footer-level');
      applyQuickFilter({ level, type: 'all', subject: 'all', search: '', favoritesOnly: false });
    });
  });

  document.querySelectorAll('[data-footer-type]').forEach((button) => {
    button.addEventListener('click', () => {
      const type = button.getAttribute('data-footer-type');
      applyQuickFilter({ level: 'all', type, subject: 'all', search: '', favoritesOnly: false });
    });
  });
}

function setupResourceGridEvents() {
  const grid = document.getElementById('resourcesGrid');

  grid.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const favBtn = target.closest('[data-fav-id]');
    if (favBtn) {
      const id = favBtn.getAttribute('data-fav-id');
      if (id) toggleFavorite(id);
      return;
    }

    const openBtn = target.closest('[data-open-resource]');
    if (openBtn) {
      const id = openBtn.getAttribute('data-open-resource');
      if (id) openResourceModal(id);
    }
  });
}

function setupQuiz() {
  renderQuiz();
  document.getElementById('checkQuizBtn').addEventListener('click', checkQuiz);
  document.getElementById('resetQuizBtn').addEventListener('click', resetQuiz);
}

function setCurrentYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = String(new Date().getFullYear());
}

function setResourceStats() {
  const el = document.getElementById('statResources');
  if (el) el.textContent = String(RESOURCES.length);
}

function setupHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

document.addEventListener('DOMContentLoaded', () => {
  setCurrentYear();
  setResourceStats();
  setupHeaderScroll();
  setupMenu();
  setupFilters();
  setupQuickActions();
  setupResourceGridEvents();
  setupModal();
  setupQuiz();
  renderResources();
});
