/* =====================================================================
   CONTENT.JS — LE SEUL FICHIER À MODIFIER POUR CHANGER LE CONTENU
   ---------------------------------------------------------------------
   • Tout texte provisoire entre crochets est un EMPLACEMENT
     À COMPLÉTER : il s'affiche en surbrillance orange sur le site tant
     que vous ne l'avez pas remplacé.
   • Gardez toujours les guillemets "..." et les virgules à la fin des lignes.
   • FR = texte français, EN = texte anglais. Même structure des deux côtés.
   • Voir GUIDE.md pour le mode d'emploi détaillé.
   ===================================================================== */

window.SITE = {

  /* ------------------------- 1. RÉGLAGES GÉNÉRAUX ------------------------- */
  settings: {
    defaultLang: "fr",               // "fr" ou "en"
    languages: ["fr", "en"],         // retirez "en" pour un site 100 % français
    detectBrowserLanguage: false,    // true = langue du navigateur au 1er affichage
    accent: "#f5a524",               // couleur d'accent (code hexadécimal)

    // Sections affichées : true = visible, false = masquée
    sections: {
      about: true,
      skills: true,
      projects: true,
      approach: true,
      contact: true
    }
  },

  /* --------------------------- 2. IDENTITÉ & CONTACT --------------------------- */
  person: {
    name: "Mohamed Boutalbi",
    photo: ""                        // ex. "assets/photo.jpg" (laisser vide = pas de photo)
  },

  contact: {
    email: "",
    phone: "",                       // laisser "" pour masquer
    location: "Algérie / Algeria",   // laisser "" pour masquer
    cv: "",                          // ex. "assets/cv.pdf" (vide = bouton masqué)
    links: [                         // url vide "" = lien masqué
      { label: "LinkedIn", url: "" },
      { label: "GitHub",   url: "" }
    ]
  },

  /* ------------------------------ 3. PARCOURS ------------------------------ */
  // Ajoutez / supprimez des blocs { ... }. N'inventez rien : laissez les crochets
  // tant que vous n'avez pas de texte exact. enabled:false masque un bloc.
  experience: [
    {
      enabled: true,
      period: "Poste actuel / Current role",
      fr: { role: "Chargé Méthodes de Production et Ordonnancement", org: "Industrie de l'emballage et flexographie", desc: "Méthodes de production, organisation et ordonnancement, avec une orientation vers l'analyse des pertes, l'amélioration continue et la digitalisation des processus." },
      en: { role: "Production Methods and Scheduling Officer", org: "Packaging and flexographic printing industry", desc: "Production methods, organization and scheduling, with a focus on loss analysis, continuous improvement and process digitalization." }
    },
    {
      enabled: false,
      period: "",
      fr: { role: "", org: "", desc: "" },
      en: { role: "", org: "", desc: "" }
    }
  ],

  /* ------------------------------ 4. PROJETS ------------------------------ */
  // Pour AJOUTER un projet : copiez un bloc { ... } complet et collez-le à la suite.
  // Pour SUPPRIMER : effacez le bloc, ou mettez enabled: false.
  // visual : "dashboard" | "gmao" | "vision" | "pareto"  (illustration fictive générée)
  // image  : chemin d'une image à utiliser à la place, ex. "assets/mon-schema.png"
  // CONFIDENTIALITÉ : ne jamais écrire de nom de client, de marque ou d'application.
  projects: [

    {
      id: "prod-digital",
      enabled: true,
      visual: "dashboard",
      image: "",
      tech: ["Node.js", "Application web / Web application", "Réseau local privé / Private local network", "Tablettes / Tablets", "PC", "Smartphones"],
      fr: {
        title: "Digitalisation de la production industrielle",
        tagline: "Application métier de suivi de production en temps réel sur tablettes.",
        status: "Prototype expérimental",
        problem: "Dans beaucoup d'ateliers, le suivi repose sur des supports papier : les quantités, les arrêts et les consignes circulent lentement, l'historique est difficile à exploiter et les services (production, méthodes, maintenance) ne partagent pas la même information.",
        solution: "Une application web légère, utilisable sur tablette au poste de travail, qui centralise le suivi de production et fait circuler l'information entre les services, avec un historique exploitable.",
        features: [
          "Suivi de production en temps réel sur tablettes",
          "Gestion des machines, des opérateurs et des ordres de fabrication",
          "Suivi des quantités produites et des arrêts",
          "Transmission des informations entre production, méthodes, maintenance et services annexes",
          "Gestion des clichés et des dossiers de fabrication",
          "Traçabilité et étiquetage des produits",
          "Centralisation des données et historique",
          "Gestion des utilisateurs et des permissions",
          "Accès multi-supports (tablette, PC, smartphone)"
        ],
        flow: ["Postes atelier (tablettes)", "Réseau privé local", "Serveur Node.js", "Base de données & historique"],
        architecture: "Architecture envisagée : un serveur local Node.js hébergé sur un Samsung Galaxy S7, accessible via un réseau privé. Il s'agit d'une solution expérimentale de prototypage, qui ne constitue ni une infrastructure industrielle certifiée, ni une solution à haute disponibilité. Un déploiement en production supposerait un serveur dédié, des sauvegardes et une supervision.",
        metrics: ["Temps de saisie par rapport au papier", "Taux d'arrêts documentés", "Délai de transmission d'information entre services"],
      },
      en: {
        title: "Digitalizing industrial production",
        tagline: "A business application for real-time production tracking on tablets.",
        status: "Experimental prototype",
        problem: "In many workshops, tracking still relies on paper: quantities, downtime and instructions travel slowly, history is hard to exploit, and departments (production, methods, maintenance) do not share the same information.",
        solution: "A lightweight web application, usable on a tablet at the workstation, that centralizes production tracking and circulates information between departments, with an exploitable history.",
        features: [
          "Real-time production tracking on tablets",
          "Management of machines, operators and manufacturing orders",
          "Tracking of produced quantities and downtime",
          "Information flow between production, methods, maintenance and support services",
          "Management of printing plates and manufacturing files",
          "Product traceability and labelling",
          "Centralized data and history",
          "User and permission management",
          "Multi-device access (tablet, PC, smartphone)"
        ],
        flow: ["Shop-floor tablets", "Private local network", "Node.js server", "Database & history"],
        architecture: "Envisioned architecture: a local Node.js server hosted on a Samsung Galaxy S7, reachable over a private network. This is an experimental prototyping setup — not a certified industrial infrastructure nor a high-availability solution. A production rollout would require a dedicated server, backups and monitoring.",
        metrics: ["Entry time compared with paper", "Share of documented stoppages", "Information lead time between departments"],
      }
    },

    {
      id: "gmao",
      enabled: true,
      visual: "gmao",
      image: "",
      tech: ["Excel", "Gestion de données / Data management", "Planification / Scheduling", "Indicateurs / Indicators"],
      fr: {
        title: "Gestion de maintenance assistée par ordinateur (GMAO)",
        tagline: "Un outil Excel pour gérer le parc machines, les interventions, le planning, le stock et les indicateurs.",
        status: "Outil Excel",
        problem: "Sans outil dédié, les interventions sont mal tracées, le préventif est irrégulier, les pièces détachées sont difficiles à suivre et il est compliqué de calculer des indicateurs de maintenance fiables.",
        solution: "Un outil de gestion de maintenance développé sous Excel qui structure les données : chaque machine a son historique, les interventions sont planifiées et enregistrées, et le stock de pièces est relié aux interventions.",
        features: [
          "Gestion du parc machines",
          "Gestion des interventions",
          "Planification préventive et corrective",
          "Gestion du stock de pièces détachées",
          "Suivi des indicateurs de maintenance",
          "Historisation des opérations"
        ],
        flow: ["Machine / équipement", "Demande ou plan préventif", "Intervention & pièces", "Historique & indicateurs"],
        architecture: "",
        metrics: ["Part préventif / correctif", "Disponibilité des équipements", "Temps moyen de réparation"],
      },
      en: {
        title: "Computerized maintenance management (CMMS)",
        tagline: "An Excel tool for managing the machine fleet, interventions, schedules, stock and indicators.",
        status: "Excel tool",
        problem: "Without a dedicated tool, interventions are poorly traced, preventive work is irregular, spare parts are hard to follow, and reliable maintenance indicators are difficult to compute.",
        solution: "A maintenance management tool developed in Excel that structures the data: each machine has its own history, interventions are planned and recorded, and parts stock is linked to interventions.",
        features: [
          "Machine fleet management",
          "Intervention management",
          "Preventive and corrective planning",
          "Spare-parts stock management",
          "Maintenance indicator tracking",
          "Operation history"
        ],
        flow: ["Machine / equipment", "Request or preventive plan", "Intervention & parts", "History & indicators"],
        architecture: "",
        metrics: ["Preventive vs. corrective share", "Equipment availability", "Mean time to repair"],
      }
    },

    {
      id: "vision",
      enabled: true,
      visual: "vision",
      image: "",
      tech: ["Raspberry Pi 5", "Caméra USB / USB camera", "Python", "OpenCV", "YOLOv8n (exploré / explored)", "Traitement local / Local processing"],
      fr: {
        title: "Inspection industrielle par vision artificielle",
        tagline: "Prototype de mesure automatique de la largeur d'un film plastique transparent PET/PVC.",
        status: "Prototype / concept",
        problem: "Mesurer la largeur d'un film transparent est délicat : le contraste est faible et le contrôle manuel est ponctuel, alors qu'une dérive dimensionnelle doit être détectée tôt.",
        solution: "Un système embarqué qui acquiert l'image du film, détecte ses bords et en déduit la largeur, entièrement en local, sans dépendance à un service cloud.",
        features: [
          "Acquisition d'images par caméra USB",
          "Détection des bords du film (OpenCV, YOLOv8n envisagé)",
          "Conversion pixels → millimètres par étalonnage",
          "Traitement local sur Raspberry Pi 5, sans cloud",
          "Affichage de la mesure et alerte en cas de dérive (à concevoir)"
        ],
        flow: ["Film PET/PVC", "Caméra USB", "Raspberry Pi 5 (Python, OpenCV, YOLOv8n)", "Mesure de largeur"],
        architecture: "Technologies envisagées : Python, OpenCV et YOLOv8n. Les performances (précision, cadence, robustesse à l'éclairage) restent à valider par des essais : aucune performance n'est revendiquée à ce stade.",
        metrics: ["Précision de mesure (à valider)", "Répétabilité", "Cadence de mesure"],
      },
      en: {
        title: "Industrial inspection with computer vision",
        tagline: "A prototype that automatically measures the width of a transparent PET/PVC plastic film.",
        status: "Prototype / concept",
        problem: "Measuring the width of a transparent film is tricky: contrast is low and manual checks are occasional, while a dimensional drift must be detected early.",
        solution: "An embedded system that captures the film image, detects its edges and derives its width, fully locally with no dependency on any cloud service.",
        features: [
          "Image acquisition with a USB camera",
          "Film edge detection (OpenCV, YOLOv8n envisioned)",
          "Pixel-to-millimetre conversion through calibration",
          "Local processing on a Raspberry Pi 5, no cloud",
          "Measurement display and drift alert (to be designed)"
        ],
        flow: ["PET/PVC film", "USB camera", "Raspberry Pi 5 (Python, OpenCV, YOLOv8n)", "Width measurement"],
        architecture: "Envisioned technologies: Python, OpenCV and YOLOv8n. Performance (accuracy, rate, robustness to lighting) remains to be validated through trials: no performance is claimed at this stage.",
        metrics: ["Measurement accuracy (to validate)", "Repeatability", "Measurement rate"],
      }
    },

    {
      id: "pareto",
      enabled: true,
      visual: "pareto",
      image: "",
      tech: ["Pareto 20/80", "Ishikawa", "Analyse des pertes / Loss analysis", "Données de production / Production data"],
      fr: {
        title: "Analyse et optimisation de la production",
        tagline: "Transformer les données de production en priorités d'amélioration.",
        status: "Démarche d'analyse",
        problem: "Les pertes sont nombreuses et dispersées : sans hiérarchisation, les efforts d'amélioration se diluent sur des causes à faible impact.",
        solution: "Exploiter les données de production pour identifier les pertes, les classer par un Pareto 20/80, chercher les causes racines (Ishikawa) et hiérarchiser les axes d'amélioration.",
        features: [
          "Exploitation des données de production",
          "Analyse Pareto 20/80 des pertes et des arrêts",
          "Recherche de causes racines (Ishikawa)",
          "Hiérarchisation des axes d'amélioration"
        ],
        flow: ["Données de production", "Classement des pertes (Pareto)", "Causes racines (Ishikawa)", "Plan d'actions priorisé"],
        architecture: "",
        metrics: ["Part des pertes traitées par les axes prioritaires", "Évolution des arrêts dans le temps"],
      },
      en: {
        title: "Production analysis and optimization",
        tagline: "Turning production data into improvement priorities.",
        status: "Analysis approach",
        problem: "Losses are numerous and scattered: without prioritization, improvement efforts get diluted on low-impact causes.",
        solution: "Use production data to identify losses, rank them with a 20/80 Pareto, search for root causes (Ishikawa) and prioritize improvement axes.",
        features: [
          "Use of production data",
          "20/80 Pareto analysis of losses and stoppages",
          "Root-cause search (Ishikawa)",
          "Prioritization of improvement axes"
        ],
        flow: ["Production data", "Loss ranking (Pareto)", "Root causes (Ishikawa)", "Prioritized action plan"],
        architecture: "",
        metrics: ["Share of losses addressed by priority axes", "Stoppage trend over time"],
      }
    }
  ],

  /* ------------------------------ 5. TEXTES DU SITE ------------------------------ */
  text: {

    fr: {
      meta: {
        title: "Portfolio — Méthodes, ordonnancement & digitalisation industrielle",
        description: "Professionnel industriel : méthodes de production, ordonnancement, maintenance, amélioration continue et digitalisation."
      },
      nav: { about: "À propos", skills: "Compétences", projects: "Projets", approach: "Approche", contact: "Contact" },
      ui: { menu: "Menu", top: "Haut de page", langLabel: "Langue", fictive: "Visuel illustratif fictif — aucune donnée réelle" },
      hero: {
        eyebrow: "Méthodes · Ordonnancement · Digitalisation",
        title: "Je relie l'atelier, la maintenance et le numérique.",
        pitch: "Chargé Méthodes de Production et Ordonnancement dans l'industrie de l'emballage et de la flexographie. J'aborde les enjeux industriels par l'analyse, la résolution de problèmes et la conception de solutions pragmatiques.",
        cta1: "Voir les projets",
        cta2: "Me contacter",
        tags: ["Méthodes de production", "Ordonnancement", "GMAO", "Amélioration continue", "Applications métiers"],
        center: "Industrie × Numérique",
        nodes: ["Méthodes", "Maintenance", "Amélioration continue", "Digital"]
      },
      about: {
        title: "À propos",
        lead: "Comprendre le problème réel avant de concevoir quoi que ce soit.",
        paragraphs: [
          "Dans l'industrie de l'emballage et de la flexographie, mon poste de Chargé Méthodes de Production et Ordonnancement s'inscrit au croisement des méthodes, de l'organisation de la production, de la maintenance et de l'amélioration continue. Je m'intéresse à l'analyse des pertes et à la résolution structurée des problèmes.",
          "Ma démarche privilégie l'autonomie, l'analyse des contraintes réelles et la conception de solutions pragmatiques qui simplifient les processus et améliorent l'efficacité. Je m'intéresse aussi à la digitalisation, à l'analyse fonctionnelle, à l'organisation des services industriels et à la structuration des responsabilités et des processus.",
          "Je m'intéresse à la rétro-ingénierie conceptuelle à partir de vidéos et d'observations visuelles publiques : comprendre et reconstruire un fonctionnement puis envisager des solutions techniques alternatives, sans prétendre avoir démonté ou étudié physiquement un produit."
        ],
        philosophyTitle: "Ma philosophie",
        philosophy: [
          { t: "Comprendre", d: "Aller voir le problème réel, sur le terrain." },
          { t: "Analyser", d: "Identifier les contraintes et les causes." },
          { t: "Concevoir", d: "Une solution pragmatique, adaptée au contexte." },
          { t: "Simplifier", d: "Moins d'étapes, moins de saisies, plus de clarté." },
          { t: "Mesurer", d: "Vérifier les résultats avant de généraliser." }
        ],
        journeyTitle: "Parcours"
      },
      skills: {
        title: "Compétences",
        intro: "Compétences industrielles et outils numériques pratiqués ou explorés selon les projets.",
        groups: [
          { title: "Méthodes & ordonnancement", items: ["Ordonnancement", "Organisation de la production", "Analyse des pertes", "Optimisation des processus"] },
          { title: "Amélioration continue", items: ["Pareto 20/80", "Ishikawa", "5 Pourquoi", "PDCA", "Résolution de problèmes"] },
          { title: "Maintenance industrielle", items: ["GMAO", "Maintenance préventive et corrective", "Gestion du parc machines", "Interventions", "Pièces détachées", "Indicateurs"] },
          { title: "Digitalisation", items: ["Applications métiers", "Suivi numérique", "Automatisation", "Traçabilité", "Gestion de données"] },
          { title: "Outils & technologies (pratiqués ou explorés)", items: ["Laravel", "PHP", "Node.js", "Python", "MySQL", "Excel", "GitHub", "Raspberry Pi", "OpenCV", "YOLOv8n", "JavaScript"] },
          { title: "Langues", items: ["Anglais (autoévaluation) : bonne lecture et compréhension, bonne expression orale et compréhension orale"] }
        ]
      },
      projects: {
        title: "Projets",
        intro: "Des études de cas présentées sous forme de concepts, fonctionnalités et architectures. Par souci de confidentialité, aucun nom d'entreprise, de marque ou d'application n'est cité.",
        labels: { problem: "Problématique", solution: "Solution", features: "Fonctionnement", flow: "Schéma de principe", tech: "Technologies", metrics: "Indicateurs à suivre", results: "Résultats", architecture: "Architecture & limites", status: "Statut", more: "Voir le détail", less: "Réduire" }
      },
      approach: {
        title: "Approche professionnelle",
        intro: "Autonomie, analyse et résolution de problèmes pour concevoir des solutions adaptées au terrain.",
        steps: [
          { t: "Analyse", d: "Observer le terrain, recueillir les données, formuler le vrai problème." },
          { t: "Conception", d: "Définir une solution simple, adaptée aux contraintes et aux utilisateurs." },
          { t: "Optimisation", d: "Hiérarchiser (Pareto), agir sur les causes à fort impact." },
          { t: "Digitalisation", d: "Numériser seulement ce qui apporte de la valeur : saisie, traçabilité, partage." },
          { t: "Amélioration continue", d: "Mesurer, ajuster, standardiser, puis recommencer." }
        ]
      },
      contact: {
        title: "Contact",
        intro: "Un projet, une question, une collaboration ? Parlons-en.",
        labels: { email: "E-mail", phone: "Téléphone", location: "Localisation", links: "Liens", cv: "Télécharger mon CV" },
        cta: "M'écrire"
      },
      footer: { note: "Les visuels sont des illustrations fictives. Les prototypes présentés ne sont pas des solutions industrielles déployées." }
    },

    en: {
      meta: {
        title: "Portfolio — Methods, scheduling & industrial digitalization",
        description: "Industrial professional: production methods, scheduling, maintenance, continuous improvement and digitalization."
      },
      nav: { about: "About", skills: "Skills", projects: "Projects", approach: "Approach", contact: "Contact" },
      ui: { menu: "Menu", top: "Back to top", langLabel: "Language", fictive: "Illustrative mock-up — no real data" },
      hero: {
        eyebrow: "Methods · Scheduling · Digitalization",
        title: "I connect the shop floor, maintenance and digital tools.",
        pitch: "Production Methods and Scheduling Officer in the packaging and flexographic printing industry. I approach industrial challenges through analysis, problem-solving and the design of pragmatic solutions.",
        cta1: "See projects",
        cta2: "Get in touch",
        tags: ["Production methods", "Scheduling", "CMMS", "Continuous improvement", "Business applications"],
        center: "Industry × Digital",
        nodes: ["Methods", "Maintenance", "Continuous improvement", "Digital"]
      },
      about: {
        title: "About",
        lead: "Understand the real problem before designing anything.",
        paragraphs: [
          "In the packaging and flexographic printing industry, my role as Production Methods and Scheduling Officer connects production methods, organization, maintenance and continuous improvement. I am interested in loss analysis and structured problem-solving.",
          "My approach values autonomy, analysis of real constraints and the design of pragmatic solutions that simplify processes and improve efficiency. I am also interested in digitalization, functional analysis, industrial service organization, and structuring responsibilities and processes.",
          "I am interested in conceptual reverse engineering based on public videos and visual observations: understanding and conceptually reconstructing how something works, then considering alternative technical solutions, without claiming to have physically dismantled or examined a product."
        ],
        philosophyTitle: "My philosophy",
        philosophy: [
          { t: "Understand", d: "Go and see the real problem on the shop floor." },
          { t: "Analyze", d: "Identify constraints and causes." },
          { t: "Design", d: "A pragmatic solution fitted to the context." },
          { t: "Simplify", d: "Fewer steps, less data entry, more clarity." },
          { t: "Measure", d: "Check results before scaling up." }
        ],
        journeyTitle: "Background"
      },
      skills: {
        title: "Skills",
        intro: "Industrial skills and digital tools practised or explored across different projects.",
        groups: [
          { title: "Methods & scheduling", items: ["Scheduling", "Production organization", "Loss analysis", "Process optimization"] },
          { title: "Continuous improvement", items: ["20/80 Pareto", "Ishikawa", "5 Whys", "PDCA", "Problem-solving"] },
          { title: "Industrial maintenance", items: ["CMMS", "Preventive and corrective maintenance", "Machine fleet management", "Interventions", "Spare parts", "Indicators"] },
          { title: "Digitalization", items: ["Business applications", "Digital tracking", "Automation", "Traceability", "Data management"] },
          { title: "Tools & technologies (practised or explored)", items: ["Laravel", "PHP", "Node.js", "Python", "MySQL", "Excel", "GitHub", "Raspberry Pi", "OpenCV", "YOLOv8n", "JavaScript"] },
          { title: "Languages", items: ["English (self-assessment): good reading and comprehension, with good speaking and listening skills"] }
        ]
      },
      projects: {
        title: "Projects",
        intro: "Case studies presented as concepts, features and architectures. For confidentiality reasons, no company, brand or application name is mentioned.",
        labels: { problem: "Challenge", solution: "Solution", features: "How it works", flow: "Principle diagram", tech: "Technologies", metrics: "Indicators to track", results: "Results", architecture: "Architecture & limits", status: "Status", more: "See details", less: "Collapse" }
      },
      approach: {
        title: "Professional approach",
        intro: "Autonomy, analysis and problem-solving to design solutions suited to real-world needs.",
        steps: [
          { t: "Analysis", d: "Observe the field, gather data, state the real problem." },
          { t: "Design", d: "Define a simple solution fitted to constraints and users." },
          { t: "Optimization", d: "Prioritize (Pareto), act on high-impact causes." },
          { t: "Digitalization", d: "Digitize only what adds value: entry, traceability, sharing." },
          { t: "Continuous improvement", d: "Measure, adjust, standardize, then start again." }
        ]
      },
      contact: {
        title: "Contact",
        intro: "A project, a question, a collaboration? Let's talk.",
        labels: { email: "Email", phone: "Phone", location: "Location", links: "Links", cv: "Download my CV" },
        cta: "Write to me"
      },
      footer: { note: "Visuals are fictional illustrations. The prototypes shown are not deployed industrial solutions." }
    }
  }
};
