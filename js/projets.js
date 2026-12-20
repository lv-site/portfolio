/* =========================================================
   MES PROJETS — c'est ici que tu modifies tes projets !

   Chaque projet est un bloc { ... }. Les champs :
   - id      : le nom court du projet, sans espace ni accent (sert au lien direct : monsite/#court-metrage)
   - t       : le titre          - s : le sous-titre (écrit en manuscrit)
   - cat     : les catégories pour les filtres : 'web', 'design', 'video', 'reseaux'
   - img     : l'image (mets ton fichier dans le dossier img/)
   - video   : (facultatif) une vidéo .mp4 qui tourne en boucle à la place de l'image (dossier video/)
   - audio   : (facultatif) un fichier .mp3 : un lecteur audio apparaît dans la fenêtre du projet
   - youtube : (facultatif) l'identifiant d'une vidéo YouTube, qui tourne en boucle sans le son
   - tags    : les petites étiquettes roses
   - court   : la phrase sur la carte
   - ctx / role / res : le contexte, ton rôle, le résultat (dans la fenêtre)
   - outils / date / equipe
   - links   : les boutons. Laisse u:'#' tant que tu n'as pas le lien : le bouton reste caché.
   - prix    : (facultatif) un petit bandeau noir sur la carte
   - gallery : (facultatif) photos en plus dans la fenêtre : [{ src: 'img/...', alt: '...' }]
   - cover   : (facultatif) texte de la couverture rose quand il n'y a pas d'image
   - todo    : true = carte « bientôt », pas cliquable

   Pour AJOUTER un projet : copie un bloc complet, colle-le, change le contenu.
   N'oublie pas la virgule entre deux blocs.
   ========================================================= */

const PROJETS = [
  {
    id: 'conciergerie-site',
    t: 'La Conciergerie Arlésienne',
    s: 'Site web · stage',
    cat: ['web'],
    img: 'img/conciergerie-site.jpg',
    tags: ['Stage', 'Web', 'UX/UI'],
    court: "Le site d'une conciergerie à Arles : logements, réservation, services aux propriétaires et aux voyageurs.",
    ctx: "Pendant mon stage à la Conciergerie Arlésienne, j'ai travaillé sur le site internet de l'entreprise, qui gère des locations de vacances à Arles, en Camargue et dans les Alpilles.",
    role: "Conception des pages, mise en page, choix des couleurs et des typographies dans l'esprit de la marque, recherche de logements, témoignages, FAQ et version mobile.",
    res: "Un site élégant et clair qui présente les logements et les services, et permet de lancer une réservation.",
    outils: 'Figma, HTML / CSS',
    date: 'Stage',
    equipe: 'Projet individuel en entreprise',
    links: [{ l: 'Visiter le site', u: 'https://conciergerie-arlesienne.netlify.app/' }]
  },
  {
    id: 'ride-with-me',
    t: 'Ride with me',
    s: 'Covoiturage étudiant · SAÉ 301/303',
    cat: ['web', 'design'],
    img: 'img/ride-with-me.jpg',
    tags: ['Web', 'Bootstrap', 'Travail en équipe'],
    court: "Un site de covoiturage pour les étudiants de l'IUT d'Arles : chercher un trajet, en proposer un et contacter le conducteur.",
    ctx: "Projet de groupe en BUT MMI (SAÉ 301/303) : créer un portail de covoiturage réservé aux étudiants de l'IUT d'Arles, pour qu'ils partagent leurs trajets vers l'IUT, la gare ou le centre-ville. Sur le site, on peut chercher un trajet par départ, arrivée et date, puis filtrer les résultats selon ses préférences (musique, animaux, non-fumeur…). Chaque annonce montre le trajet sur une carte et permet de contacter le conducteur par e-mail ou par téléphone. Une fois inscrit avec son adresse étudiante, on peut aussi proposer un trajet ponctuel ou régulier, gérer ses annonces et personnaliser son profil.",
    role: "Création du persona passager, des wireframes et de la maquette Figma en version mobile, puis développement en HTML, Bootstrap et CSS : pages d'inscription et de connexion, mentions légales, bandeau de l'accueil et mise en forme des pages profil et publier, aux couleurs de la charte.",
    res: "Un site responsive, pensé d'abord pour le téléphone, que nous avons mis en ligne et présenté à l'oral.",
    outils: 'Figma, HTML, Bootstrap, CSS, GitHub',
    date: 'Décembre 2026',
    equipe: 'Projet de groupe (4 personnes)',
    links: [{ l: 'Visiter le site', u: 'https://ridewithme.infinityfreeapp.com/' }, { l: 'Voir la maquette sur Figma', u: '#' }]   // remplace # par le lien de la maquette Figma
  },
  {
    id: 'conciergerie-reseaux',
    t: 'Conciergerie · réseaux',
    s: 'Instagram & TikTok',
    cat: ['reseaux', 'design'],
    img: 'img/reseaux.jpg',
    tags: ['Stage', 'Instagram', 'TikTok'],
    court: "Posts, stories et vidéos TikTok pour mettre en valeur les services de la conciergerie.",
    ctx: "En parallèle du site, je me suis occupée des réseaux sociaux de la Conciergerie Arlésienne.",
    role: "Création de posts et de stories Instagram et de vidéos TikTok. Travail sur les couleurs, les typographies et les visuels pour respecter et renforcer l'identité de la marque.",
    res: "Ce projet m'a permis de progresser sur Instagram et TikTok : j'ai appris à adapter mes visuels aux différents formats et à créer du contenu qui attire l'attention.",
    outils: 'Canva, Instagram, TikTok',
    date: 'Stage',
    equipe: 'Projet individuel en entreprise',
    links: [{ l: 'Voir le compte Instagram', u: 'https://www.instagram.com/conciergerie_arlesienne/' }, { l: 'Voir le compte TikTok', u: 'https://www.tiktok.com/@conciergeriearles' }]
  },
  {
    id: 'court-metrage',
    t: 'Court métrage',
    s: "L'impact des jeux vidéo sur les interactions sociales",
    cat: ['video'],
    img: 'img/court-metrage.jpg',
    // youtube: '4NXbRerS5s4',   // ENLÈVE les deux / au début de la ligne quand l'intégration sera autorisée sur YouTube : la vidéo tournera en boucle
    prix: 'Prix du meilleur court ★',
    tags: ['Vidéo', 'Montage', 'Travail en équipe'],
    court: "Un court métrage de 2 minutes, récompensé par le prix du meilleur court métrage au Salon Vidéo.",
    ctx: "Projet de groupe en MMI : réaliser un court métrage sur l'impact des jeux vidéo sur les interactions sociales.",
    role: "Écriture du scénario et du storyboard avec mon groupe, tournage des scènes, puis montage vidéo avec musique, transitions et effets pour un rendu dynamique.",
    res: "Un court métrage de 2 minutes qui a remporté le prix du meilleur court métrage au Salon Vidéo.",
    outils: 'Storyboard, tournage, logiciel de montage',
    date: 'BUT MMI',
    equipe: 'Projet de groupe',
    links: [{ l: 'Regarder sur YouTube', u: 'https://youtu.be/4NXbRerS5s4' }]
  },
  {
    id: 'film-mariage',
    t: 'Film de mariage',
    s: 'Montage vidéo · motion design',
    cat: ['video'],
    img: 'img/mariage.jpg',
    tags: ['Vidéo', 'Montage', 'Animation'],
    court: "Un film de 7 minutes pour le mariage de ma cousine : l'histoire du couple racontée avec un camion animé et leurs photos.",
    ctx: "Un projet personnel : créer une vidéo à projeter pour le mariage de ma cousine, qui retrace l'histoire du couple, de l'enfance jusqu'au jour J.",
    role: "Conception de l'idée et montage complet : un camion animé fait le fil rouge et traverse les étapes de leur vie (la ville, la nuit, la Savoie, jusqu'à l'église), entre lesquelles s'enchaînent les photos et les vidéos de famille, avec la musique et un générique de fin.",
    res: "Un film de 7 minutes projeté au mariage, qui a beaucoup plu aux mariés et à la famille.",
    outils: 'Logiciel de montage, animation',
    date: 'Décembre 2026',
    equipe: 'Projet individuel',
    gallery: [{ src: 'img/mariage-savoie.jpg', alt: 'Le camion animé traverse la Savoie sous la neige' }, { src: 'img/mariage-fin.jpg', alt: 'Le générique de fin du film' }],
    links: [{ l: 'Regarder sur YouTube', u: 'https://youtu.be/hGVsVpiSUIs' }]
  },
  {
    id: 'automne-edit',
    t: 'Automne Edit',
    s: 'Site éditorial mode',
    cat: ['web', 'design'],
    img: 'img/automne.jpg',
    tags: ['Web', 'Éditorial', 'Mode'],
    court: "Un magazine en ligne sur la mode automne 2026 : tendances, pièces clés, looks et tenues de cérémonie.",
    ctx: "Un site éditorial que j'ai conçu et mis en ligne sur la mode de l'automne 2026.",
    role: "Écriture des contenus, mise en page façon magazine, choix des images et des typographies, intégration et mise en ligne sur GitHub Pages.",
    res: "Un site en ligne, lisible et organisé en rubriques : tendances, pièces clés, looks du quotidien et cérémonies.",
    outils: 'HTML / CSS, GitHub Pages',
    date: '2026',
    equipe: 'Projet individuel',
    links: [{ l: 'Visiter le site', u: 'https://lv-site.github.io/automne-edit/' }]
  },
  {
    id: 'radio-retro',
    t: 'Radio Rétro',
    s: 'Affiche · SAÉ 103',
    cat: ['design'],
    img: 'img/radio-retro.jpg',
    tags: ['Affiche', 'Illustration', 'Print'],
    court: "Une affiche A3 qui met en valeur un objet vintage, dessiné à partir d'une photographie.",
    ctx: "Dans le cadre de la SAÉ 103 « Création d'affiche » : réaliser une affiche au format A3 portrait mettant en valeur un objet vintage à partir d'une photographie.",
    role: "Production d'images et composition graphique à partir d'une photographie : j'ai redessiné la radio sur Illustrator, créé le fond en rayons et choisi la typographie, avec un maximum de six couleurs.",
    res: "Une affiche cohérente et esthétique, « Radio Rétro – Music. Vibes. Memories », où le texte renforce l'impact visuel.",
    outils: 'Adobe Illustrator',
    date: 'Janvier 2026',
    equipe: 'Projet individuel',
    links: []
  },
  {
    id: 'maquette-blog',
    t: 'Maquette de blog',
    s: 'Ergonomie web · R2.03',
    cat: ['web', 'design'],
    img: 'img/mcdo.jpg',
    tags: ['Figma', 'UX/UI', 'WordPress'],
    court: "La maquette d'un article de blog sur McDonald's, pensée pour la lecture et la navigation.",
    ctx: "Dans le cadre de la ressource R2.03 Ergonomie web, réalisation de la maquette d'un article de blog sur McDonald's.",
    role: "Création de la maquette sur Figma, conception de l'identité visuelle du blog, travail sur la mise en page et la navigation, puis utilisation de WordPress.",
    res: "Une interface claire et organisée, adaptée à la lecture sur le web.",
    outils: 'Figma, WordPress',
    date: 'Avril 2026',
    equipe: 'Projet individuel',
    links: [{ l: 'Voir la maquette sur Figma', u: 'https://www.figma.com/proto/cWD5MDVYM6BSE1lafYODPn/Wire-frame-tp4?node-id=1-65&starting-point-node-id=1%3A65&t=obREwW2l0A9cqAU1-1&scaling=scale-down&content-scaling=fixed' }]   // scaling=scale-down : la maquette s'adapte à l'écran
  },
  {
    id: 'ecole-photo',
    t: "École de la photo",
    s: 'Stage · communication et création visuelle',
    cat: ['design', 'web'],
    img: 'img/ecole-photo.jpg',
    // galerie : les photos affichées en plus dans la fenêtre du projet
    gallery: [
      { src: 'img/ecole-cameras.jpg', alt: 'Caméras Sony sur une table' },
      { src: 'img/ecole-conference.jpg', alt: 'Conférence sur l\'histoire de Sony' },
      { src: 'img/ecole-bureau.jpg', alt: 'Mon bureau pendant le stage' }
    ],
    tags: ['Stage', 'Affiches', 'Événements'],
    court: "Stage en communication et création visuelle : affiches, site internet et organisation d'événements.",
    ctx: "Stage à l'École de la photo d'Arles, en communication et création visuelle.",
    role: "Création d'affiches avec les logiciels Adobe, participation au site internet de l'école et aide à l'organisation d'événements.",
    res: "Une expérience concrète de la communication d'une école : des supports print, du web et de l'événementiel, avec mon propre bureau et l'accès au matériel vidéo de l'école.",
    outils: 'Suite Adobe',
    date: '2026',
    equipe: 'Stage en équipe',
    links: []
  },
  {
    id: 'micro-trottoir',
    t: 'Micro-trottoir',
    s: 'Saint-Valentin · montage audio',
    cat: ['video'],
    img: 'img/micro-trottoir.jpg',
    audio: 'audio/micro-trottoir.mp3',   // le son du micro-trottoir (dossier audio/)
    tags: ['Audio', 'Interviews', 'Montage'],
    court: "Un micro-trottoir d'environ 1 min 30 sur la Saint-Valentin : interviews dans la rue, voix off et musique.",
    ctx: "Projet en BUT MMI : réaliser un micro-trottoir sur le thème de la Saint-Valentin.",
    role: "Préparation des questions (la pire date, les red flags, l'homme ou la femme idéal(e), le meilleur cadeau), interviews de passants à Arles, enregistrement de la voix off, puis montage multipiste sur Adobe Audition : découpe des réponses, fondus, réglage des volumes et ajout de musiques d'ambiance.",
    res: "Un montage audio rythmé qui enchaîne les réponses de plusieurs personnes, relié par une voix off et des musiques.",
    outils: 'Adobe Audition',
    date: 'Février – mars 2026',
    equipe: 'Projet de groupe',
    links: []
  }
];
