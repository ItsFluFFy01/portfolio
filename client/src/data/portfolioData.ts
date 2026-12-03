import type { CvProfile, DomainKey, ExperienceItem, ProjectItem, SkillGroup } from "../types";

export const profile = {
  name: "Lamyae Misbah",
  fullName: "MISBAH LAMYAE",
  initials: "LM",
  location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
  email: "misbahlamiae23@gmail.com",
  phone: "+212 660 962 360",
  linkedin: "https://www.linkedin.com/in/lamyae-misbah-5ab274321/",
  github: "https://github.com/ItsFluFFy01",
  credly: "https://lnkd.in/eQEZRpZx",
  school: {
    fr: "ENSA El Jadida · Cycle Ingénieur 2ITE (Promotion 2027)",
    en: "ENSA El Jadida · Engineering Degree in 2ITE (Class of 2027)",
  },
  availability: {
    fr: "Disponible pour un PFE 2027 · Data Engineering, IA & Full-Stack",
    en: "Open to 2027 PFE Internship · Data Engineering, AI & Full-Stack",
  },
};

export const uiCopy = {
  nav: {
    publication: { fr: "Publication", en: "Publication" },
    projects: { fr: "Projets", en: "Projects" },
    experience: { fr: "Parcours", en: "Experience" },
    skills: { fr: "Compétences", en: "Skills" },
    cv: { fr: "Centre CV", en: "CV Studio" },
    contact: { fr: "Contact", en: "Contact" },
  },
  hero: {
    eyebrow: {
      fr: "Ingénierie Informatique & Technologies Émergentes",
      en: "Computer Engineering & Emerging Technologies",
    },
    headlinePrefix: {
      fr: "Concevoir des systèmes",
      en: "Engineering systems that are",
    },
    headlineHighlight: {
      fr: "data, IA & full-stack",
      en: "data-driven, intelligent & scalable",
    },
    bio: {
      fr: "Élève ingénieure en 5ème année à l'ENSA d'El Jadida (promotion 2027), je conçois des pipelines Big Data temps réel, des architectures NLP/RAG multi-LLM et des applications web & mobile robustes. ",
      en: "Final-year engineering student at ENSA El Jadida (Class of 2027), building real-time Big Data pipelines, multi-LLM RAG/NLP systems, and production-grade full-stack applications.",
    },
    ctaProjects: { fr: "Explorer les réalisations", en: "Explore Projects" },
    ctaCv: { fr: "Télécharger un CV", en: "Download CV" },
    ctaContact: { fr: "Me contacter", en: "Get in Touch" },
    tracksTitle: { fr: "Choisir un angle d'exploration", en: "Select a specialty lens" },
  },
  tracks: {
    data: {
      label: { fr: "Data Engineering", en: "Data Engineering" },
      tagline: {
        fr: "Pipelines temps réel (Kafka, Spark, NiFi), architectures distribuées & Business Intelligence",
        en: "Real-time streaming pipelines (Kafka, Spark, NiFi), distributed systems & Business Intelligence",
      },
      metric: "Kafka · Spark · Cassandra",
    },
    ai: {
      label: { fr: "Intelligence Artificielle", en: "Artificial Intelligence" },
      tagline: {
        fr: "Orchestration multi-LLM, chatbots RAG, fine-tuning NLP (RoBERTa, DistilBERT) & détection d'anomalies",
        en: "Multi-LLM orchestration, RAG chatbots, NLP fine-tuning (RoBERTa, DistilBERT) & anomaly detection",
      },
      metric: "95.88% RoBERTa · Multi-LLM",
    },
    dev: {
      label: { fr: "Développement Full-Stack", en: "Full-Stack Development" },
      tagline: {
        fr: "Applications web & mobile de bout en bout (React 19, FastAPI, Spring Boot, Laravel, .NET, Kotlin)",
        en: "End-to-end web & mobile engineering (React 19, FastAPI, Spring Boot, Laravel, .NET, Kotlin)",
      },
      metric: "React 19 · FastAPI · Spring",
    },
  } as Record<DomainKey, { label: { fr: string; en: string }; tagline: { fr: string; en: string }; metric: string }>,
  publication: {
    eyebrow: { fr: "Recherche & Publication Scientifique", en: "Scientific Publication" },
    heading: { fr: "Publication dans SoftwareX (Elsevier)", en: "Published in SoftwareX (Elsevier)" },
    title: {
      fr: "CassLab : un simulateur interactif pour enseigner Apache Cassandra",
      en: "CassLab: An Interactive Simulator for Teaching Apache Cassandra",
    },
    summary: {
      fr: "Article publié en accès libre dans SoftwareX (Elsevier). CassLab rend visibles le partitionnement par Token Ring, le protocole Gossip, la réplication, les niveaux de cohérence (quorum) et les pannes de nœuds directement dans le navigateur.",
      en: "Open-access peer-reviewed article published in SoftwareX (Elsevier). CassLab visualizes Token Ring partitioning, Gossip protocol, replication, consistency quorum levels, and node failures interactively in the browser.",
    },
    authors: {
      fr: "Avec Nouha El Bahloul et Nour Er-raji, sous la direction du Pr Mohamed Hanine.",
      en: "Co-authored with Nouha El Bahloul and Nour Er-raji, supervised by Prof. Mohamed Hanine.",
    },
    url: "https://www.sciencedirect.com/science/article/pii/S2352711026006746",
    cta: {
      fr: "Lisez l’article complet (accès libre)",
      en: "Read the full article (Open Access)",
    },
    metrics: [
      { value: "= Cassandra 5.0", label: { fr: "Tokens & réplicas identiques", en: "Exact tokens & replica parity" } },
      { value: "4.73 → 7.24", label: { fr: "Score moyen /12 (51 étudiants)", en: "Mean score /12 (51 students)" } },
      { value: "81.7 SUS", label: { fr: "Score d'utilisabilité validé", en: "Validated SUS usability score" } },
    ],
  },
  projects: {
    eyebrow: { fr: "Réalisations Techniques", en: "Engineering Portfolio" },
    heading: { fr: "Projets sélectionnés", en: "Selected Projects" },
    subtitle: {
      fr: "Filtrez par domaine pour explorer mes architectures Data, IA et Full-Stack, ou téléchargez directement le CV associé.",
      en: "Filter by domain to inspect my Data, AI, and Full-Stack architectures, or download the matching tailored CV.",
    },
    filters: [
      { key: "all" as const, label: { fr: "Tous (14)", en: "All (14)" } },
      { key: "data" as const, label: { fr: "Data Engineering", en: "Data Engineering" } },
      { key: "ai" as const, label: { fr: "IA & NLP", en: "AI & NLP" } },
      { key: "dev" as const, label: { fr: "Développement Full-Stack", en: "Full-Stack Dev" } },
    ],
  },
  experience: {
    eyebrow: { fr: "Expérience & Formation", en: "Experience & Education" },
    heading: { fr: "Parcours professionnel & académique", en: "Professional & Academic Journey" },
    expTitle: { fr: "Expériences en entreprise", en: "Industry Internships" },
    eduTitle: { fr: "Formation & Leadership", en: "Education & Leadership" },
  },
  skills: {
    eyebrow: { fr: "Stack Technique", en: "Technical Capabilities" },
    heading: { fr: "Compétences & Écosystème", en: "Skills & Engineering Stack" },
    subtitle: {
      fr: "Une maîtrise transversale du pipeline de données jusqu'à l'interface utilisateur et au déploiement cloud.",
      en: "End-to-end engineering mastery from streaming data pipelines and LLMs to responsive interfaces and cloud deployment.",
    },
  },
  certifications: {
    eyebrow: { fr: "Accréditations Cloud & IA", en: "Cloud & AI Credentials" },
    heading: { fr: "Certifications vérifiées", en: "Verified Certifications" },
    cta: { fr: "Vérifier mes badges sur Credly", en: "Verify badges on Credly" },
  },
  cvHub: {
    eyebrow: { fr: "Espace Recruteur · 2 Profils × 2 Langues", en: "Recruiter Desk · 2 Tracks × 2 Languages" },
    heading: { fr: "Télécharger le CV adapté à votre besoin", en: "Download the CV Tailored to Your Team" },
    subtitle: {
      fr: "Deux CV ciblés disponibles en Français et en Anglais : Data Engineering & IA ou Développement Full-Stack. Prévisualisez ou téléchargez en un clic.",
      en: "Two tailored resumes in both French and English: Data Engineering & AI or Full-Stack Development. Preview or download instantly.",
    },
    previewBtn: { fr: "Aperçu", en: "Preview" },
    downloadBtn: { fr: "Télécharger PDF", en: "Download PDF" },
    contextualPrompt: {
      fr: "Vous recrutez sur ce pôle ? Téléchargez le CV correspondant :",
      en: "Hiring for this track? Download the matching CV:",
    },
  },
  contact: {
    eyebrow: { fr: "Collaborons", en: "Let's Connect" },
    heading: { fr: "Discutons de votre prochain PFE ou projet", en: "Let's Discuss Your Next PFE or Project" },
    subtitle: {
      fr: "À la recherche d'un stage PFE (2027) en Data Engineering, Intelligence Artificielle ou Développement Full-Stack. Réponse rapide garantie.",
      en: "Seeking a 2027 end-of-studies internship (PFE) in Data Engineering, Artificial Intelligence, or Full-Stack Development.",
    },
    namePlaceholder: { fr: "Votre nom complet", en: "Your full name" },
    emailPlaceholder: { fr: "Votre e-mail professionnel", en: "Your work email" },
    msgPlaceholder: { fr: "Parlez-moi de votre équipe, mission ou opportunité PFE...", en: "Tell me about your team, role, or PFE opportunity..." },
    sendBtn: { fr: "Envoyer le message", en: "Send Message" },
    sendingBtn: { fr: "Envoi en cours...", en: "Sending..." },
    okMsg: {
      fr: "Message envoyé avec succès ! Je vous répondrai très rapidement.",
      en: "Message delivered successfully! I will get back to you shortly.",
    },
    errMsg: {
      fr: "Le serveur mail n'est pas joignable pour l'instant. Vous pouvez m'écrire directement par e-mail ou sur LinkedIn.",
      en: "Mail server is currently unreachable. Please contact me directly via email or LinkedIn.",
    },
    copied: { fr: "Copié !", en: "Copied!" },
  },
};

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    featured: true,
    image: "/pics/project-1.jpg",
    github: "https://github.com/ItsFluFFy01/Kappa-project",
    title: { fr: "SentimentIQ: Plateforme NLP temps réel", en: "SentimentIQ: Real-Time NLP Platform" },
    date: { fr: "PFA · Mai 2026", en: "PFA · May 2026" },
    tags: ["data", "ai"],
    highlight: { fr: "95,88 % accuracy (RoBERTa) · Architecture Kappa", en: "95.88% accuracy (RoBERTa) · Kappa Architecture" },
    description: {
      fr: "Pipeline temps réel en architecture Kappa sur des commentaires YouTube : ingestion via YouTube API et NiFi, streaming Kafka, nettoyage Spark Streaming et classification Spark ML + RoBERTa fine-tuné avec PyTorch (95,88 % d'accuracy contre 87,43 % de F1 pour SGD).",
      en: "Real-time Kappa architecture pipeline for YouTube comments: ingestion via YouTube API and NiFi, Kafka buffering, Spark Streaming preprocessing, and classification combining Spark ML with fine-tuned PyTorch RoBERTa (95.88% accuracy vs. 87.43% F1 for SGD).",
    },
    tech: ["YouTube API", "NiFi", "Kafka", "Spark Streaming", "Spark ML", "PyTorch", "RoBERTa", "Streamlit"],
  },
  {
    id: 8,
    featured: true,
    image: "/pics/project-8.jpg",
    github: "https://github.com/ItsFluFFy01/sakinamind",
    title: { fr: "SakinaMind: Orientation psychologique par IA", en: "SakinaMind: AI Mental Wellness Platform" },
    date: { fr: "Stage Generovo · Juil.–Août 2026", en: "Generovo Internship · Jul.–Aug. 2026" },
    tags: ["ai", "dev"],
    highlight: { fr: "Multi-LLM (Groq · Gemini · Atlas-Chat Darija) + RAG", en: "Multi-LLM (Groq · Gemini · Atlas-Chat Darija) + RAG" },
    description: {
      fr: "Plateforme full-stack de bien-être mental : chatbot RAG avec vectorisation et détection automatique de langue, orchestration multi-LLM (Groq, fallback Gemini, Atlas-Chat via Ollama pour la darija) et espaces temps réel patient, psychologue et admin.",
      en: "Full-stack mental wellness platform featuring a RAG guidance chatbot with automatic language detection, multi-LLM orchestration (Groq primary, Google Gemini fallback, Atlas-Chat via Ollama for Darija), and real-time patient, psychologist, and admin portals.",
    },
    tech: ["RAG", "Groq", "Gemini", "Ollama", "React 19", "FastAPI"],
  },
  {
    id: 4,
    featured: true,
    image: "/pics/project-4.jpg",
    github: "https://github.com/ItsFluFFy01/OracleBench-AI",
    title: { fr: "OracleBench-AI: Benchmark d'oracles Blockchain", en: "OracleBench-AI: Blockchain Oracle Benchmark" },
    date: { fr: "Projet d'équipe · Oct.–Déc. 2026", en: "Team Project · Oct.–Dec. 2026" },
    tags: ["ai", "dev"],
    highlight: { fr: "Isolation Forest · Score de confiance · Smart Contract", en: "Isolation Forest · Trust Scoring · Smart Contract" },
    description: {
      fr: "Simulation d'oracles normaux et malveillants, détection d'anomalies (Isolation Forest), calcul de réputation, agrégation de confiance et livraison au Smart Contract. Ma contribution : module IA, réputation, agrégation, métriques et backend Flask.",
      en: "Simulated honest and malicious blockchain oracles with Isolation Forest anomaly detection, dynamic reputation & confidence scoring, and Smart Contract delivery. My ownership: AI engine, reputation aggregation, metrics, and Flask API.",
    },
    tech: ["Python", "scikit-learn", "Flask", "Solidity", "Hardhat", "PostgreSQL", "React", "Docker"],
  },
  {
    id: 5,
    featured: true,
    image: "/pics/project-5.jpg",
    github: "https://github.com/ItsFluFFy01/SimCassandra",
    link: {
      url: "https://www.sciencedirect.com/science/article/pii/S2352711026006746",
      label: { fr: "Lire l’article (ScienceDirect)", en: "Read article (ScienceDirect)" },
    },
    title: { fr: "Simulateur Apache Cassandra (CassLab)", en: "Apache Cassandra Simulator (CassLab)" },
    date: { fr: "Mars–Mai 2026", en: "Mar.–May 2026" },
    tags: ["data", "dev"],
    highlight: { fr: "Cluster 6 nœuds · Publié dans SoftwareX", en: "6-Node Cluster · Published in SoftwareX" },
    description: {
      fr: "Visualisation interactive d'un système distribué à 6 nœuds : Token Ring, Gossip, réplication, pannes de nœuds et niveaux de quorum. À l'origine de la publication scientifique CassLab dans Elsevier SoftwareX.",
      en: "Interactive distributed system visualizer for a 6-node cluster: Token Ring, Gossip protocol, replication, node failures, and quorum consistency levels. Core engine behind the SoftwareX (Elsevier) publication.",
    },
    tech: ["React.js", "FastAPI", "Cassandra 4.1", "Docker"],
  },
  {
    id: 2,
    image: "/pics/project-2.jpg",
    title: { fr: "Architecture Big Data en streaming", en: "Streaming Big Data Architecture" },
    date: { fr: "Nov.–Déc. 2026", en: "Nov.–Dec. 2026" },
    tags: ["data"],
    description: {
      fr: "Données de capteurs : stockage historique dans HBase, ingestion via Kafka et Flume, sélection du meilleur modèle Spark ML, prédiction des événements en streaming et visualisation dans Zeppelin.",
      en: "IoT sensor telemetry pipeline: historical storage in HBase, ingestion via Kafka and Flume, automated Spark ML model selection, real-time Spark Streaming inference, and Apache Zeppelin dashboards.",
    },
    tech: ["Kafka", "Flume", "HBase", "Spark Streaming", "Spark ML", "Zeppelin"],
  },
  {
    id: 3,
    image: "/pics/project-3.jpg",
    title: { fr: "Amazon Reviews: Polarité & Prédiction de note", en: "Amazon Reviews: Polarity & Rating Prediction" },
    date: { fr: "Nov.–Déc. 2026", en: "Nov.–Dec. 2026" },
    tags: ["ai"],
    description: {
      fr: "Classification d'avis clients en 3 niveaux (négatif, neutre, positif) : benchmark comparatif TF-IDF, Word2Vec/GloVe, DistilBERT fine-tuné et Flan-T5 en zero-shot (macro-F1 et analyse d'erreurs).",
      en: "3-class customer review classification benchmark comparing TF-IDF, Word2Vec/GloVe embeddings, fine-tuned DistilBERT, and zero-shot Flan-T5 with macro-F1 evaluation and error analysis.",
    },
    tech: ["Python", "scikit-learn", "DistilBERT", "Flan-T5", "Streamlit"],
  },
  {
    id: 6,
    image: "/pics/project-6.jpg",
    github: "https://github.com/ItsFluFFy01/BI-Project",
    title: { fr: "BI : Entrepôt de données hospitalier", en: "BI: Hospital Data Warehouse" },
    date: { fr: "Oct.–Déc. 2025", en: "Oct.–Dec. 2025" },
    tags: ["data"],
    description: {
      fr: "Chaîne décisionnelle complète sur un dataset hospitalier : ETL automatisé avec SSIS, modélisation multidimensionnelle OLAP sous SSAS, requêtage SQL Server / SSMS et génération de rapports sous SSRS.",
      en: "End-to-end Microsoft BI chain on a hospital dataset: automated ETL pipelines with SSIS, multidimensional OLAP cubes in SSAS, SQL Server / SSMS querying, and enterprise reporting with SSRS.",
    },
    tech: ["SSIS", "SSAS", "SSRS", "SQL Server", "SSMS"],
  },
  {
    id: 7,
    image: "/pics/project-7.jpg",
    title: { fr: "BI : Nettoyage Talend & Tableaux Power BI", en: "BI: Talend Pipeline & Power BI Analytics" },
    date: { fr: "Oct.–Déc. 2025", en: "Oct.–Dec. 2025" },
    tags: ["data"],
    description: {
      fr: "Pipeline de nettoyage et normalisation de données avec Talend Open Studio, analyse décisionnelle sous Jaspersoft et tableaux de bord interactifs Power BI.",
      en: "Data cleansing and normalization pipeline built with Talend, analytical reporting with Jaspersoft, and executive interactive dashboards in Power BI.",
    },
    tech: ["Talend", "Jaspersoft", "Power BI"],
  },
  {
    id: 9,
    image: "/pics/project-9.jpg",
    github: "https://github.com/ItsFluFFy01/BillProMobile-Projet",
    title: { fr: "BillPro: Application Android de facturation", en: "BillPro: Android Invoicing Application" },
    date: { fr: "Oct.–Déc. 2025", en: "Oct.–Dec. 2025" },
    tags: ["dev"],
    description: {
      fr: "Application mobile native Android pour la gestion des clients, produits et factures, calcul automatique de la TVA et génération de factures PDF professionnelles.",
      en: "Native Android invoicing app managing clients, products, and invoices with automated VAT computation and professional PDF export backed by Spring Boot.",
    },
    tech: ["Kotlin", "Room", "Retrofit", "Spring Boot"],
  },
  {
    id: 10,
    image: "/pics/project-10.jpg",
    github: "https://github.com/ItsFluFFy01",
    title: { fr: "Gestion de cinéma & Billetterie QR", en: "Cinema Management & QR Ticketing" },
    date: { fr: "Oct.–Déc. 2025", en: "Oct.–Dec. 2025" },
    tags: ["dev"],
    description: {
      fr: "Plateforme de réservations en ligne avec authentification sécurisée, génération de billets PDF avec QR codes et tableau de bord des statistiques de fréquentation.",
      en: "Online cinema booking platform featuring secure authentication, downloadable PDF tickets with QR codes, and real-time attendance analytics.",
    },
    tech: ["React.js", "Bootstrap", "Spring Boot"],
  },
  {
    id: 11,
    image: "/pics/project-11.jpg",
    title: { fr: "ERP Odoo: Gestion de salle de sport", en: "Odoo ERP: Gym Management Platform" },
    date: { fr: "Nov. 2025–Janv. 2026", en: "Nov. 2025–Jan. 2026" },
    tags: ["dev"],
    description: {
      fr: "Système intégré sous Odoo : gestion des adhésions, facturation automatisée, planification des séances, réservation en ligne, CRM et calendrier synchronisé.",
      en: "Integrated Odoo ERP solution covering memberships, automated invoicing, class scheduling, online booking, CRM, and synchronized calendars.",
    },
    tech: ["Odoo", "Python", "PostgreSQL"],
  },
  {
    id: 12,
    image: "/pics/project-12.jpg",
    github: "https://github.com/ItsFluFFy01/bibliotheque",
    title: { fr: "Gestion de bibliothèque (Mobile)", en: "Library Management Mobile App" },
    date: { fr: "Mai–Juin 2026", en: "May–Jun. 2026" },
    tags: ["dev"],
    description: {
      fr: "Application mobile cross-plateforme de gestion de bibliothèque : catalogue, suivi des emprunts et retours avec interface fluide.",
      en: "Cross-platform mobile library application handling catalog browsing, borrowing workflows, and return tracking.",
    },
    tech: ["React Native"],
  },
  {
    id: 13,
    image: "/pics/project-13.jpg",
    github: "https://github.com/ItsFluFFy01/RestaurantReservation",
    title: { fr: "Réservation de restaurant (.NET)", en: "Restaurant Reservation Platform (.NET)" },
    date: { fr: "Avril–Mai 2026", en: "Apr.–May 2026" },
    tags: ["dev"],
    description: {
      fr: "Application web de gestion des tables, des réservations clients et du suivi de leurs statuts avec authentification ASP.NET Identity.",
      en: "Web reservation platform for managing tables, customer bookings, and live status workflows secured with ASP.NET Identity.",
    },
    tech: ["ASP.NET Core", "Razor Pages", "Entity Framework", "SQL Server"],
  },
  {
    id: 14,
    image: "/pics/project-14.jpg",
    github: "https://github.com/ItsFluFFy01/propfa",
    title: { fr: "Attestations & Signatures Électroniques", en: "Digital Signatures & Student Certificates" },
    date: { fr: "PFA 1ère année · Mai 2025", en: "1st-Year PFA · May 2025" },
    tags: ["dev"],
    description: {
      fr: "Génération et vérification d'attestations étudiantes avec signature numérique et QR codes infalsifiables, tableaux de bord par rôle et notifications.",
      en: "Generation and verification of academic certificates with digital signatures, QR verification codes, role-based dashboards, and notifications.",
    },
    tech: ["PHP", "Laravel", "MySQL", "Bootstrap"],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    title: {
      fr: "Stagiaire Développeuse IA & Full-Stack",
      en: "AI & Full-Stack Developer Intern",
    },
    company: "Generovo",
    companySubtitle: {
      fr: "AI Startup Studio",
      en: "AI Startup Studio",
    },
    logo: "/pics/generovo-logo.png",
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    date: { fr: "Juillet – Août 2026", en: "July – August 2026" },
    domain: "ai",
    highlights: {
      fr: [
        "Conception du module d'orientation psychologique SakinaMind basé sur un chatbot RAG (vectorisation et détection automatique de langue).",
        "Orchestration multi-LLM résiliente : Groq en principal (faible latence), bascule automatique vers Google Gemini et Atlas-Chat (Ollama) pour la darija.",
        "Architecture full-stack React 19 + FastAPI avec notifications temps réel pour les espaces patient, psychologue et administrateur.",
      ],
      en: [
        "Designed the SakinaMind psychological guidance module powered by a RAG chatbot with content vectorization and automatic language detection.",
        "Built a resilient multi-LLM orchestration layer: Groq for low-latency primary responses, automatic fallback to Google Gemini, and Atlas-Chat (via Ollama) for Darija.",
        "Engineered the React 19 + FastAPI full-stack architecture with real-time notifications across patient, psychologist, and admin portals.",
      ],
    },
    tech: ["RAG", "Groq", "Gemini", "Ollama", "React 19", "FastAPI"],
  },
  {
    id: 2,
    title: {
      fr: "Stagiaire Développeuse Full-Stack",
      en: "Full-Stack Developer Intern",
    },
    company: "Smile Maroc Technologies",
    companySubtitle: {
      fr: "Développement Web & Logiciels",
      en: "Web & Software Engineering",
    },
    logo: "/pics/smilemaroc.png",
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    date: { fr: "Juillet 2025", en: "July 2025" },
    domain: "dev",
    highlights: {
      fr: [
        "Développement d'une plateforme de gestion locative immobilière : recherche multicritères, centralisation des biens et interface utilisateur fluide.",
        "Implémentation backend et base de données sous PHP, Laravel et MySQL avec formation Drupal validée durant le stage.",
      ],
      en: [
        "Developed a rental property management platform featuring multi-criteria search, centralized property listings, and an intuitive user interface.",
        "Delivered backend services and schema design using PHP, Laravel, and MySQL alongside hands-on Drupal training.",
      ],
    },
    tech: ["PHP", "Laravel", "MySQL", "Drupal"],
  },
];

export const educationData = [
  {
    period: "2024 – 2027",
    school: "ENSA El Jadida",
    degree: {
      fr: "Cycle Ingénieur: Ingénierie Informatique et Technologies Émergentes (2ITE)",
      en: "Engineering Degree: Computer Engineering & Emerging Technologies (2ITE)",
    },
    details: {
      fr: "Responsable de classe 2ITE · Cours clés : NLP & IA générative, Deep Learning, Big Data, Business Intelligence, Blockchain, Management de projets.",
      en: "2ITE Class Representative · Core coursework: NLP & Generative AI, Deep Learning, Big Data, Business Intelligence, Blockchain, IT Project Management.",
    },
  },
  {
    period: "2022 – 2024",
    school: "ENSA El Jadida",
    degree: {
      fr: "Classes Préparatoires Intégrées",
      en: "Integrated Preparatory Classes",
    },
    details: {
      fr: "Formation scientifique intensive en mathématiques, algorithmique, physique et sciences de l'ingénieur.",
      en: "Intensive scientific foundation in mathematics, algorithms, physics, and engineering sciences.",
    },
  },
];

export const associativeData = [
  {
    period: "2024 – 2025",
    org: "Club PlayForever",
    role: { fr: "Membre du bureau & Responsable média", en: "Board Member & Media Manager" },
    desc: { fr: "Stratégie de communication et animation des réseaux sociaux.", en: "Communication strategy and social media management." },
  },
  {
    period: "2023 – 2024",
    org: "Club AppInScience",
    role: { fr: "Membre actif (Club informatique)", en: "Active Member (Computer Science Club)" },
    desc: { fr: "Ateliers techniques, projets collaboratifs et entraide.", en: "Technical workshops, team engineering projects, and peer mentoring." },
  },
  {
    period: "2022 – 2023",
    org: "Club ENSAJ Olympics",
    role: { fr: "Membre (Club sportif)", en: "Member (Sports Club)" },
    desc: { fr: "Organisation de compétitions et d'événements universitaires.", en: "University competitions and campus event logistics." },
  },
];

export const skillGroupsData: SkillGroup[] = [
  {
    id: "ai-ml",
    domain: "ai",
    title: { fr: "IA, NLP & Modèles de Langage", en: "AI, NLP & Large Language Models" },
    subtitle: { fr: "Systèmes RAG, fine-tuning et inférence", en: "RAG pipelines, fine-tuning & inference" },
    items: ["PyTorch", "Transformers", "RoBERTa", "DistilBERT", "Flan-T5", "RAG", "Multi-LLM (Groq, Gemini, Ollama)", "scikit-learn", "Reinforcement Learning"],
  },
  {
    id: "big-data",
    domain: "data",
    title: { fr: "Big Data & Architectures Streaming", en: "Big Data & Streaming Architectures" },
    subtitle: { fr: "Ingestion temps réel & calcul distribué", en: "Real-time ingestion & distributed compute" },
    items: ["Apache Kafka", "Spark Streaming", "Spark ML", "Apache NiFi", "Apache Flume", "Hadoop", "HBase", "Apache Cassandra", "Hive", "Elasticsearch", "Kibana", "Zeppelin"],
  },
  {
    id: "bi",
    domain: "data",
    title: { fr: "Business Intelligence & Data Warehouse", en: "Business Intelligence & Warehousing" },
    subtitle: { fr: "Modélisation OLAP, ETL & restitution", en: "OLAP modeling, ETL & executive analytics" },
    items: ["Power BI", "MSBI (SSIS, SSAS, SSRS)", "SQL Server", "SSMS", "Talend", "Jaspersoft"],
  },
  {
    id: "web-mobile",
    domain: "dev",
    title: { fr: "Développement Web & Mobile Full-Stack", en: "Full-Stack Web & Mobile Engineering" },
    subtitle: { fr: "Frontends réactifs & APIs scalables", en: "Responsive UIs & scalable APIs" },
    items: ["React 19", "TypeScript", "React Native", "FastAPI", "Flask", "Spring Boot", "Laravel", "ASP.NET Core", "Kotlin (Android)", "Flutter", "Odoo", "Drupal"],
  },
  {
    id: "databases",
    domain: "data",
    title: { fr: "Bases de Données Relationnelles & NoSQL", en: "Relational & NoSQL Databases" },
    subtitle: { fr: "Modélisation, requêtage & graphe", en: "Schema design, querying & graph stores" },
    items: ["PostgreSQL", "MySQL", "SQL Server", "Oracle", "MongoDB", "Cassandra", "HBase", "Neo4j", "GraphQL"],
  },
  {
    id: "languages-devops",
    domain: "dev",
    title: { fr: "Langages, Cloud & DevOps", en: "Languages, Cloud & DevOps" },
    subtitle: { fr: "Qualité logicielle, conteneurs & cloud", en: "Software craft, containers & cloud" },
    items: ["Python", "Java", "JavaScript / TS", "Scala", "Kotlin", "C#", "C", "PHP", "SQL", "Docker", "Git / GitHub / GitLab", "CI/CD", "AWS", "Google Cloud", "Solidity / Hardhat"],
  },
];

export const certificationsData: string[] = [
  "AWS Academy Data Engineering",
  "AWS Academy Graduate, Machine Learning for NLP",
  "AWS Academy Graduate, Machine Learning Foundations",
  "AWS Academy Graduate, Cloud Architecting",
  "AWS Academy Cloud Developing",
  "AWS Academy Cloud Foundations",
  "AWS Academy Cloud Security Foundations",
  "Google Cloud : Implement Cloud Security Fundamentals",
];

export const cvProfiles: CvProfile[] = [
  {
    domain: "data",
    badge: { fr: "Pôle Data Engineering & IA", en: "Data Engineering & AI Track" },
    title: { fr: "CV Data Engineering & Intelligence Artificielle", en: "Data Engineering & AI Resume" },
    headline: {
      fr: "Étudiante ingénieure en Data Engineering, IA & Architectures Distribuées",
      en: "Engineering Student in Data Engineering, AI & Distributed Architectures",
    },
    summary: {
      fr: "Spécialisée dans les pipelines Big Data temps réel (Kafka, NiFi, Spark Streaming), le stockage distribué (Cassandra, HBase), la Business Intelligence (MSBI, Power BI) et l'Intelligence Artificielle (NLP, RAG, multi-LLM, Deep Learning).",
      en: "Specialized in real-time Big Data pipelines (Kafka, NiFi, Spark Streaming), distributed storage (Cassandra, HBase), Business Intelligence (MSBI, Power BI), and Artificial Intelligence (NLP, RAG, multi-LLM, Deep Learning).",
    },
    targetRoles: {
      fr: ["PFE Data Engineer / Big Data", "PFE AI / NLP / LLM Engineer", "PFE Analytics & BI Engineer"],
      en: ["Data / Big Data Engineer Intern (PFE)", "AI / NLP / LLM Engineer Intern (PFE)", "BI & Analytics Engineer"],
    },
    keySkills: [
      { label: { fr: "Big Data & Streaming", en: "Big Data & Streaming" }, items: "Kafka, NiFi, Flume, Spark (Streaming & ML), Hadoop, HBase, Cassandra, Hive, Elasticsearch, Kibana, Zeppelin" },
      { label: { fr: "IA, NLP & Deep Learning", en: "AI, NLP & Deep Learning" }, items: "PyTorch, RoBERTa, DistilBERT, Flan-T5, RAG, Groq, Gemini, Ollama, scikit-learn, Isolation Forest" },
      { label: { fr: "BI & Bases de données", en: "BI & Databases" }, items: "Power BI, MSBI (SSIS, SSAS, SSRS), SQL Server, Talend, PostgreSQL, MongoDB, Python, Scala" },
    ],
    featuredProjects: [
      {
        name: "SentimentIQ (PFA)",
        detail: {
          fr: "Architecture Kappa temps réel : YouTube API, NiFi, Kafka, Spark Streaming & RoBERTa fine-tuné (95,88 % accuracy).",
          en: "Real-time Kappa architecture: YouTube API, NiFi, Kafka, Spark Streaming & fine-tuned RoBERTa (95.88% accuracy).",
        },
        tech: "NiFi · Kafka · Spark · PyTorch · RoBERTa",
      },
      {
        name: "SakinaMind (Generovo)",
        detail: {
          fr: "Chatbot RAG avec détection de langue et orchestration multi-LLM (Groq → Gemini → Ollama Darija).",
          en: "RAG guidance chatbot with language detection and multi-LLM fallback (Groq → Gemini → Ollama Darija).",
        },
        tech: "RAG · Groq · Gemini · Ollama",
      },
      {
        name: "CassLab (SoftwareX)",
        detail: {
          fr: "Simulateur distribué Apache Cassandra à 6 nœuds : Token Ring, Gossip, réplication et quorum.",
          en: "6-node Apache Cassandra distributed simulator: Token Ring, Gossip, replication and quorum levels.",
        },
        tech: "Cassandra 4.1 · FastAPI · React",
      },
      {
        name: "BI Entrepôt Hospitalier",
        detail: {
          fr: "Chaîne décisionnelle SSIS/SSAS/SSRS complète + nettoyage Talend, Jaspersoft et Power BI.",
          en: "Full SSIS/SSAS/SSRS hospital data warehouse plus Talend cleansing, Jaspersoft & Power BI.",
        },
        tech: "MSBI · Talend · Power BI",
      },
    ],
    experience: [
      {
        role: { fr: "Stagiaire Développeuse IA & Data", en: "AI & Data Developer Intern" },
        org: "Generovo (AI Startup Studio)",
        period: { fr: "Juil. – Août 2026", en: "Jul. – Aug. 2026" },
        bullets: {
          fr: [
            "Vectorisation de contenus et pipeline RAG avec détection automatique de langue pour SakinaMind.",
            "Orchestration multi-LLM (Groq, Gemini, Ollama) intégrée sur backend FastAPI.",
          ],
          en: [
            "Content vectorization and RAG data pipeline with automatic language detection for SakinaMind.",
            "Multi-LLM orchestration (Groq, Gemini, Ollama) integrated with a FastAPI backend.",
          ],
        },
      },
      {
        role: { fr: "Stagiaire Développeuse Full-Stack", en: "Full-Stack Developer Intern" },
        org: "Smile Maroc Technologies",
        period: { fr: "Juillet 2025", en: "July 2025" },
        bullets: {
          fr: ["Centralisation de données immobilières et recherche multicritères sous Laravel & MySQL."],
          en: ["Centralized real-estate dataset and multi-criteria search built on Laravel & MySQL."],
        },
      },
    ],
    certifications: [
      "AWS Academy Data Engineering",
      "AWS Academy Graduate, Machine Learning for NLP",
      "AWS Academy Graduate, Machine Learning Foundations",
      "AWS Academy Cloud Architecting",
    ],
    files: {
      fr: { path: "/pics/cv-data-fr.pdf", filename: "CV_Misbah_Lamyae_Data_IA_FR.pdf" },
      en: { path: "/pics/cv-data-en.pdf", filename: "CV_Misbah_Lamyae_Data_AI_EN.pdf" },
    },
  },
  {
    domain: "dev",
    badge: { fr: "Pôle Full-Stack & Mobile", en: "Full-Stack & Mobile Track" },
    title: { fr: "CV Développement Full-Stack", en: "Full-Stack Development Resume" },
    headline: {
      fr: "Étudiante ingénieure en Développement Full-Stack Web & Mobile",
      en: "Engineering Student in Full-Stack Web & Mobile Development",
    },
    summary: {
      fr: "Autonome et rigoureuse, spécialisée dans la conception d'applications robustes et centrées utilisateur avec React 19, FastAPI, Spring Boot, Laravel, ASP.NET Core, Kotlin (Android) et React Native.",
      en: "Autonomous and rigorous engineer building robust, user-centric web and mobile applications using React 19, FastAPI, Spring Boot, Laravel, ASP.NET Core, Kotlin (Android), and React Native.",
    },
    targetRoles: {
      fr: ["PFE Développeuse Full-Stack", "PFE Software Engineer", "PFE Web / Mobile Engineer"],
      en: ["Full-Stack Software Engineer (PFE)", "Backend / Frontend Engineer", "Web & Mobile Developer"],
    },
    keySkills: [
      { label: { fr: "Web & Mobile", en: "Web & Mobile" }, items: "React 19, React Native, Spring Boot, FastAPI, Laravel, ASP.NET Core, Kotlin (Android), Flutter, REST APIs" },
      { label: { fr: "Langages & Bases", en: "Languages & Databases" }, items: "TypeScript, JavaScript, Python, Java, C#, Kotlin, PHP, SQL, PostgreSQL, MySQL, SQL Server, MongoDB" },
      { label: { fr: "DevOps & Cloud", en: "DevOps & Cloud" }, items: "Docker, Git, GitHub, GitLab, CI/CD, AWS, Google Cloud" },
    ],
    featuredProjects: [
      {
        name: "SakinaMind (Generovo)",
        detail: {
          fr: "Architecture React 19 + FastAPI temps réel pour espaces patient, psychologue et admin avec chatbot RAG.",
          en: "Real-time React 19 + FastAPI architecture for patient, psychologist, and admin spaces with RAG assistant.",
        },
        tech: "React 19 · FastAPI · RAG",
      },
      {
        name: "BillPro (Android + API)",
        detail: {
          fr: "Application Android de facturation : Room, Retrofit, calcul de TVA, PDF professionnels et backend Spring Boot.",
          en: "Android invoicing app using Room, Retrofit, VAT computation, PDF generation, and Spring Boot API.",
        },
        tech: "Kotlin · Room · Spring Boot",
      },
      {
        name: "Cinema Booking & QR",
        detail: {
          fr: "Réservations en ligne, auth sécurisée, billets PDF avec QR codes et statistiques de fréquentation.",
          en: "Online booking, secure authentication, PDF tickets with QR codes, and attendance dashboards.",
        },
        tech: "React.js · Spring Boot · Bootstrap",
      },
      {
        name: "CassLab & Attestations QR",
        detail: {
          fr: "Simulateur Cassandra (React/FastAPI/Docker) + plateforme Laravel de signatures numériques & QR codes.",
          en: "Cassandra simulator (React/FastAPI/Docker) + Laravel digital signature & QR verification system.",
        },
        tech: "React · FastAPI · Laravel · Docker",
      },
    ],
    experience: [
      {
        role: { fr: "Stagiaire Développeuse Full-Stack", en: "Full-Stack Developer Intern" },
        org: "Generovo (AI Startup Studio)",
        period: { fr: "Juil. – Août 2026", en: "Jul. – Aug. 2026" },
        bullets: {
          fr: [
            "Conception full-stack de SakinaMind orientant les patients grâce à une IA conversationnelle (RAG).",
            "Architecture front-end (React 19) et back-end (FastAPI) avec notifications temps réel multi-rôles.",
          ],
          en: [
            "Designed and built the full-stack SakinaMind mental wellness platform powered by a RAG conversational AI.",
            "Implemented React 19 frontend and FastAPI backend with real-time multi-role notifications.",
          ],
        },
      },
      {
        role: { fr: "Stagiaire Développeuse Full-Stack", en: "Full-Stack Developer Intern" },
        org: "Smile Maroc Technologies",
        period: { fr: "Juillet 2025", en: "July 2025" },
        bullets: {
          fr: [
            "Développement d'une plateforme de gestion locative immobilière : recherche multicritères et centralisation des biens.",
            "Technologies : PHP, Laravel, MySQL, Drupal (formation Drupal suivie durant le stage).",
          ],
          en: [
            "Built a rental property management platform with multi-criteria search and centralized listings.",
            "Technologies: PHP, Laravel, MySQL, Drupal (completed Drupal training during internship).",
          ],
        },
      },
    ],
    certifications: [
      "AWS Academy Cloud Architecting & Cloud Developing",
      "AWS Academy Cloud Foundations & Cloud Security Foundations",
      "Google Cloud : Implement Cloud Security Fundamentals",
    ],
    files: {
      fr: { path: "/pics/cv-dev-fr.pdf", filename: "CV_Misbah_Lamyae_FullStack_FR.pdf" },
      en: { path: "/pics/cv-dev-en.pdf", filename: "CV_Misba_Lamyae_FullStack_EN.pdf" },
    },
  },
];
