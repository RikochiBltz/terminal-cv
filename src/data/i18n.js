// ═══════════════════════════════════════════════════
//  i18n — All translatable content (EN / FR)
// ═══════════════════════════════════════════════════

const translations = {
  en: {
    // Sidebar
    availableForOpportunities: 'Available for opportunities',
    sidebarHint: 'Type',
    sidebarHintSuffix: 'in the terminal →',
    downloadCV: '⬇ Download CV',

    // Profile
    title: 'Data Science Engineering Student',
    bio: [
      'Computer science student passionate about AI and software development.',
      'Creative, curious, innovation-driven, and ranked among the best students of the class.',
      'Focused on building useful and intelligent solutions.',
    ],

    // Commands list
    commands: [
      { cmd: 'help', desc: 'List all available commands' },
      { cmd: 'about', desc: 'Learn about me' },
      { cmd: 'skills', desc: 'View my technical skills' },
      { cmd: 'projects', desc: 'Browse my projects' },
      { cmd: 'project <name>', desc: 'View project details' },
      { cmd: 'experience', desc: 'Work & project experience' },
      { cmd: 'education', desc: 'Academic background' },
      { cmd: 'clubs', desc: 'Clubs & events involvement' },
      { cmd: 'contact', desc: 'Get my contact info' },
      { cmd: 'resume', desc: 'Download my CV' },
      { cmd: 'theme', desc: 'Switch color theme' },
      { cmd: 'clear', desc: 'Clear the terminal' },
    ],

    // Welcome
    welcomeMessage: [
      '',
      '  Welcome to my interactive portfolio terminal.',
      '  Type "help" to see available commands.',
      '',
    ],

    // Section Titles
    availableCommands: 'Available Commands',
    technicalSkills: 'Technical Skills',
    projectsTitle: 'Projects',
    experienceTitle: 'Experience & Notable Projects',
    educationTitle: 'Education',
    clubsTitle: 'Clubs & Events',
    contactTitle: 'Contact Information',
    academicProjects: '── Academic Projects ──',
    personalProjects: '── Personal Projects ──',
    hobbiesLabel: '▸ Hobbies',
    projectHint: '💡 Type <cmd>project <name></cmd> for details — e.g., <cmd>project Parky</cmd>',

    // Resume
    resumeMessage: 'Preparing CV download...',
    resumeDownload: '⬇ Download CV',

    // Theme
    themeSwitched: 'Theme switched to',

    // Errors
    commandNotFound: 'Command not found:',
    typeHelp: 'Type "help" to see available commands.',
    projectUsage: 'Usage: project <name>  — e.g., project Parky',
    projectNotFound: 'Project not found.',
    didYouMean: 'Did you mean:',

    // Labels
    nameLabel: 'Name:',
    titleLabel: 'Title:',
    locationLabel: 'Location:',
    descriptionLabel: 'Description:',
    technologiesLabel: 'Technologies:',
    emailLabel: 'Email:',
    githubLabel: 'GitHub:',
    linkedinLabel: 'LinkedIn:',

    // Skills categories
    skillCategories: {
      Programming: 'Programming',
      Tools: 'Tools',
      'Soft Skills': 'Soft Skills',
      Languages: 'Languages',
    },

    // Skills — Languages
    languageSkills: [
      'French — B2',
      'English — C1',
    ],

    // Soft skills
    softSkills: [
      'Communication', 'Teamwork', 'Problem Solving',
      'Adaptability', 'Project Management', 'Creativity',
    ],

    // Projects
    projectData: {
      academic: [
        {
          name: 'Parky',
          summary: 'Smart parking management system',
          description: 'Smart parking management system developed with GTK+ on Ubuntu. Designed to streamline parking space allocation and real-time availability tracking.',
        },
        {
          name: 'Beemo',
          summary: 'Smart public transport management',
          description: 'Smart public transport management system in C & ISIS for route optimization. Focused on efficiency and intelligent scheduling.',
        },
        {
          name: 'WayMate',
          summary: 'Car rental management app with AI',
          description: 'Car rental management app with Java & JavaFX with AI integration. Features intelligent recommendations and streamlined booking flow.',
        },
        {
          name: 'Cancer Detection',
          summary: 'AI-powered lesion detection in mammography',
          description: 'Data science project detecting lesions in mammography images using reinforcement learning agent + CNN + chatbot + RAG. Cutting-edge medical AI application.',
        },
        {
          name: 'Workforce Optimization',
          summary: 'ML-based workforce prediction',
          description: 'Predicts factory workforce needs using 10+ machine learning models. Enables data-driven HR decisions and operational efficiency.',
        },
        {
          name: 'Delice Training Platform',
          summary: 'Employee training management web app',
          description: 'Internship web app managing employee training progression. Tracks certifications, progress, and training schedules.',
        },
      ],
      personal: [
        {
          name: "Rubik's Cube",
          summary: 'Unity puzzle game with solving algorithms',
          description: "Unity implementation with C# and solving algorithms. Features interactive 3D cube manipulation and automated solving.",
        },
        {
          name: 'Space Invaders',
          summary: 'Classic arcade game in Python',
          description: 'Python game built with Turtle and sound effects. A retro arcade experience with modern polish.',
        },
        {
          name: 'Virtual Museum',
          summary: 'HD museum simulation',
          description: 'Blender + Unity high-definition museum simulation. Immersive virtual walkthrough with realistic lighting and textures.',
        },
        {
          name: 'Solartec',
          summary: 'Backend web development',
          description: 'Backend web development using Django. RESTful API design with clean architecture.',
        },
        {
          name: 'Senteur Durable',
          summary: 'Full website development & deployment',
          description: 'Full Django website development and deployment. End-to-end project from design to production.',
        },
      ],
    },

    // Education
    educationData: [
      { year: '2024 – Present', title: 'Engineering Degree in Data Science', institution: 'ESPRIT', highlight: true },
      { year: '2022 – 2024', title: 'Preparatory Engineering Studies', institution: 'IPEIN Nabeul' },
      { year: '2022', title: 'Mathematics Baccalaureate — Mention Bien', institution: '' },
    ],

    // Clubs
    clubsData: [
      { name: 'ACM Club ESPRIT', role: 'Member' },
      { name: 'Engineering Road V7', role: 'Organizer' },
      { name: 'Engineering Road V6', role: 'Finance Head' },
      { name: 'RoboPEIN', role: 'Finance Department Head' },
      { name: 'Visualise Club Korba', role: 'Member' },
    ],

    hobbies: ['Gaming', 'Tech Exploration', 'PC Building & Configuration'],
  },

  fr: {
    // Sidebar
    availableForOpportunities: 'Disponible pour opportunités',
    sidebarHint: 'Tapez',
    sidebarHintSuffix: 'dans le terminal →',
    downloadCV: '⬇ Télécharger CV',

    // Profile
    title: 'Étudiant Ingénieur en Data Science',
    bio: [
      "Étudiant en informatique passionné par l'IA et le développement logiciel.",
      'Créatif, curieux, motivé par l\'innovation, classé parmi les meilleurs étudiants de la promotion.',
      'Concentré sur la création de solutions utiles et intelligentes.',
    ],

    // Commands list
    commands: [
      { cmd: 'help', desc: 'Lister les commandes disponibles' },
      { cmd: 'about', desc: 'En savoir plus sur moi' },
      { cmd: 'skills', desc: 'Voir mes compétences' },
      { cmd: 'projects', desc: 'Parcourir mes projets' },
      { cmd: 'project <nom>', desc: 'Détails d\'un projet' },
      { cmd: 'experience', desc: 'Expérience & projets' },
      { cmd: 'education', desc: 'Parcours académique' },
      { cmd: 'clubs', desc: 'Clubs & événements' },
      { cmd: 'contact', desc: 'Mes coordonnées' },
      { cmd: 'resume', desc: 'Télécharger mon CV' },
      { cmd: 'theme', desc: 'Changer le thème' },
      { cmd: 'clear', desc: 'Effacer le terminal' },
    ],

    // Welcome
    welcomeMessage: [
      '',
      '  Bienvenue sur mon portfolio interactif.',
      '  Tapez "help" pour voir les commandes disponibles.',
      '',
    ],

    // Section Titles
    availableCommands: 'Commandes Disponibles',
    technicalSkills: 'Compétences Techniques',
    projectsTitle: 'Projets',
    experienceTitle: 'Expérience & Projets Notables',
    educationTitle: 'Formation',
    clubsTitle: 'Clubs & Événements',
    contactTitle: 'Coordonnées',
    academicProjects: '── Projets Académiques ──',
    personalProjects: '── Projets Personnels ──',
    hobbiesLabel: '▸ Loisirs',
    projectHint: '💡 Tapez <cmd>project <nom></cmd> pour les détails — ex: <cmd>project Parky</cmd>',

    // Resume
    resumeMessage: 'Préparation du téléchargement...',
    resumeDownload: '⬇ Télécharger CV',

    // Theme
    themeSwitched: 'Thème changé en',

    // Errors
    commandNotFound: 'Commande introuvable :',
    typeHelp: 'Tapez "help" pour voir les commandes disponibles.',
    projectUsage: 'Usage : project <nom>  — ex: project Parky',
    projectNotFound: 'Projet introuvable.',
    didYouMean: 'Vouliez-vous dire :',

    // Labels
    nameLabel: 'Nom :',
    titleLabel: 'Titre :',
    locationLabel: 'Localisation :',
    descriptionLabel: 'Description :',
    technologiesLabel: 'Technologies :',
    emailLabel: 'Email :',
    githubLabel: 'GitHub :',
    linkedinLabel: 'LinkedIn :',

    // Skills categories
    skillCategories: {
      Programming: 'Programmation',
      Tools: 'Outils',
      'Soft Skills': 'Compétences Transversales',
      Languages: 'Langues',
    },

    // Skills — Languages
    languageSkills: [
      'Français — B2',
      'Anglais — C1',
    ],

    // Soft skills
    softSkills: [
      'Communication', 'Travail d\'équipe', 'Résolution de problèmes',
      'Adaptabilité', 'Gestion de projet', 'Créativité',
    ],

    // Projects
    projectData: {
      academic: [
        {
          name: 'Parky',
          summary: 'Système intelligent de gestion de parking',
          description: 'Système de gestion de parking intelligent développé avec GTK+ sur Ubuntu. Conçu pour optimiser l\'allocation des places et le suivi en temps réel.',
        },
        {
          name: 'Beemo',
          summary: 'Gestion intelligente de transport public',
          description: 'Système de gestion de transport public en C & ISIS pour l\'optimisation des itinéraires. Axé sur l\'efficacité et la planification intelligente.',
        },
        {
          name: 'WayMate',
          summary: 'Application de location de voitures avec IA',
          description: 'Application de gestion de location de voitures avec Java & JavaFX et intégration d\'IA. Recommandations intelligentes et flux de réservation optimisé.',
        },
        {
          name: 'Cancer Detection',
          summary: 'Détection de lésions par IA en mammographie',
          description: 'Projet de data science détectant les lésions dans les images de mammographie via agent d\'apprentissage par renforcement + CNN + chatbot + RAG.',
        },
        {
          name: 'Workforce Optimization',
          summary: 'Prédiction des besoins en main-d\'œuvre par ML',
          description: 'Prédiction des besoins en main-d\'œuvre d\'usine via 10+ modèles de machine learning. Permet des décisions RH basées sur les données.',
        },
        {
          name: 'Delice Training Platform',
          summary: 'Application web de gestion de formation',
          description: 'Application web de stage gérant la progression de formation des employés. Suivi des certifications, progrès et plannings.',
        },
      ],
      personal: [
        {
          name: "Rubik's Cube",
          summary: 'Jeu de puzzle Unity avec algorithmes de résolution',
          description: "Implémentation Unity avec C# et algorithmes de résolution. Manipulation 3D interactive du cube et résolution automatisée.",
        },
        {
          name: 'Space Invaders',
          summary: 'Jeu d\'arcade classique en Python',
          description: 'Jeu Python construit avec Turtle et effets sonores. Une expérience arcade rétro avec une touche moderne.',
        },
        {
          name: 'Virtual Museum',
          summary: 'Simulation de musée HD',
          description: 'Simulation de musée haute définition Blender + Unity. Visite virtuelle immersive avec éclairage et textures réalistes.',
        },
        {
          name: 'Solartec',
          summary: 'Développement web backend',
          description: 'Développement web backend avec Django. Conception d\'API RESTful avec architecture propre.',
        },
        {
          name: 'Senteur Durable',
          summary: 'Développement et déploiement web complet',
          description: 'Développement et déploiement complet d\'un site Django. Projet de bout en bout, de la conception à la production.',
        },
      ],
    },

    // Education
    educationData: [
      { year: '2024 – Présent', title: 'Diplôme d\'Ingénieur en Data Science', institution: 'ESPRIT', highlight: true },
      { year: '2022 – 2024', title: 'Classes Préparatoires aux Études d\'Ingénieur', institution: 'IPEIN Nabeul' },
      { year: '2022', title: 'Baccalauréat Mathématiques — Mention Bien', institution: '' },
    ],

    // Clubs
    clubsData: [
      { name: 'ACM Club ESPRIT', role: 'Membre' },
      { name: 'Engineering Road V7', role: 'Organisateur' },
      { name: 'Engineering Road V6', role: 'Responsable Finances' },
      { name: 'RoboPEIN', role: 'Chef du Département Finances' },
      { name: 'Visualise Club Korba', role: 'Membre' },
    ],

    hobbies: ['Gaming', 'Exploration Tech', 'Montage & Configuration PC'],
  },
};

export default translations;
