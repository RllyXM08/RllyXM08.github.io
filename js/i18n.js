// ==========================================================
// i18n.js : English / French texts and the language switcher.
// English is the default. The choice is remembered in localStorage.
// In index.html, an element with data-i18n="key" gets its text from here.
// ==========================================================

const TEXTS = {
  en: {
    "skip": "Skip to content",
    "nav.home": "Home", "nav.about": "About", "nav.projects": "Projects", "nav.skills": "Skills",
    "nav.journey": "Journey", "nav.contact": "Contact", "nav.menu": "Menu",
    "cta.cv": "Download CV", "cta.projects": "View my projects", "cta.contact": "Contact me",
    "cta.gallery": "See screenshots", "cta.viewCv": "View my CV",
    "cv.title": "My CV", "cv.download": "Download", "cta.details": "Details",

    "hero.badge": "Open to internships & part-time roles",
    "hero.role": "Junior Developer & Tech Entrepreneur",
    "hero.lead": "Computer Programming student at Collège La Cité in Ottawa. I build web and mobile applications in C# and Android, and I care about software that is reliable, secure and useful to real people.",
    "hero.photoAlt": "Portrait of Hilqya M. Kabemba",

    "stats.projects": "projects presented", "stats.languages": "French & English",
    "stats.dec": "in progress – La Cité", "stats.startup": "startup project",

    "about.eyebrow": "About", "about.title": "About me",
    "about.p1": "I'm a Computer Programming student (college diploma, DEC) at Collège La Cité, with a strong interest in software development, artificial intelligence and tech entrepreneurship.",
    "about.p2": "Before coding full time, I worked in customer service, administration and project coordination in South Africa and the DR Congo. That taught me to listen, stay organized and deliver. Today I turn ideas into concrete products, like Lungeni, a school management platform designed for schools in Kinshasa.",
    "about.pillar1": "Build", "about.pillar1d": "Reliable, tested solutions",
    "about.pillar2": "Create value", "about.pillar2d": "Software that solves real problems",
    "about.pillar3": "Lead", "about.pillar3d": "Impact projects, from idea to launch",
    "glance.title": "At a glance", "glance.study": "Studies", "glance.studyV": "DEC in Computer Programming – Collège La Cité",
    "glance.focus": "Areas", "glance.focusV": "Web (C# / ASP.NET Core) · Mobile (Android)", "glance.open": "Open to", "glance.openV": "Internships · Part-time jobs",
    "about.based": "Based in", "about.languages": "Languages", "about.languagesV": "French (native) · English (good spoken and written)",
    "about.interests": "Interests", "about.interestsV": "Software development · AI · Finance · Sports",

    "projects.eyebrow": "Projects", "projects.title": "Selected work",
    "projects.lead": "A personal product online and ready for pilot schools, plus course projects in C#, Android and SQL Server.",
    "lungeni.kind": "Featured · Personal startup project",
    "lungeni.lead": "A web platform that runs a school day to day: enrolment, attendance, grades and report cards, school fees, timetables, homework and messages between school and parents.",
    "lungeni.problemT": "The problem",
    "lungeni.problem": "Many schools in Kinshasa still manage grades, payments and attendance on paper. Parents get little visibility, and families mostly use phones on slow connections.",
    "lungeni.solutionT": "The solution",
    "lungeni.solution": "One platform with a portal for each role (principal, secretary, cashier, accountant, teacher, parent, student), built mobile-first and light enough for 3G, with secure access by role.",
    "lungeni.roleT": "My role",
    "lungeni.role": "Founder and lead developer: product vision, requirements, a 19-stage roadmap, data and security rules, testing and validation of every stage. Developed with an AI coding assistant (Claude Code).",
    "lungeni.statusT": "Status",
    "lungeni.status": "Deployed online and ready for a pilot with partner schools in Kinshasa. The source code is private.",
    "lungeni.s1": "user roles",
    "lungeni.visit": "Visit the platform",
    "lungeni.alt1": "Lungeni principal dashboard: enrolled students, attendance rate, school fee collection",
    "lungeni.alt3": "Lungeni student home on a phone: homework to do, next class and today's timetable",

    "projects.moreTitle": "Follow me on GitHub", "projects.moreText": "My GitHub profile, where I publish my code.",
    "filters.all": "All", "filters.software": "Software (C#)", "filters.mobile": "Mobile", "filters.database": "Database",
    "cat.software": "Software", "cat.mobile": "Mobile", "cat.database": "Database", "cat.web": "Web",

    "skills.eyebrow": "Skills", "skills.title": "Technologies & tools", "skills.lead": "What I use in my projects and courses.",
    "skills.languages": "Languages", "skills.learning": "learning", "skills.frameworks": "Frameworks & data",
    "skills.tools": "Tools", "skills.concepts": "Concepts",
    "skills.c1": "Object-oriented programming", "skills.c3": "UML class diagrams",
    "skills.c4": "Entity-relationship modelling", "skills.c5": "Responsive, mobile-first design", "skills.c6": "Role-based access & security",
    "skills.soft": "Professional skills",
    "skills.p1": "Customer service", "skills.p2": "Administrative & document management", "skills.p3": "Project coordination",
    "skills.p4": "IT troubleshooting", "skills.p5": "Microsoft 365 (Word, Excel, Outlook, Teams)", "skills.p6": "French & English",

    "journey.eyebrow": "Journey", "journey.title": "Education & experience",
    "journey.inProgress": "In progress",
    "journey.e1d": "Since May 2026", "journey.e1t": "College Diploma (DEC) – Computer Programming",
    "journey.e2d": "Oct. 2025 – Feb. 2026", "journey.e2t": "Administrative Officer & Project Coordinator",
    "journey.e2p": "Planned and tracked project activities, conducted safety audits and inspections, prepared quotations and cost estimates.",
    "journey.e3d": "June 2025 – Sept. 2025", "journey.e3t": "Customer Service Attendant", "journey.e3w": "Total · Gas station",
    "journey.e3p": "Welcomed customers, processed payments, dispensed fuel safely and strictly applied safety procedures.",
    "journey.e4d": "Jan. 2025 – Apr. 2025", "journey.e4t": "Intern",
    "journey.e4p": "Welcomed and directed customers, provided first-level support, and helped teams process and follow up on requests.",
    "journey.e5d": "High school", "journey.e5t": "State Diploma – Electronics", "journey.e5w": "Democratic Republic of the Congo",

    "contact.eyebrow": "Contact", "contact.title": "Let's work together",
    "contact.lead": "An internship, a part-time job or a project? Feel free to reach out.",
    "contact.name": "Name", "contact.namePh": "Your name",
    "contact.email": "Email", "contact.emailPh": "you@example.com",
    "contact.message": "Message", "contact.messagePh": "Tell me about your project or opportunity…",
    "contact.send": "Send message", "contact.emailLabel": "Email", "contact.copy": "Copy email address",
    "contact.copied": "Email address copied",
    "contact.cvLabel": "Résumé (PDF)", "contact.cvSub": "View or download – English and French",
    "contact.errName": "Please enter your name.",
    "contact.errEmail": "Please enter a valid email address.",
    "contact.errMessage": "Please write a message (at least 10 characters).",
    "contact.sending": "Sending…",
    "contact.ok": "Thank you! Your message has been sent. I'll reply soon.",
    "contact.mailto": "Your email app is opening with the message ready to send.",
    "contact.fail": "The message could not be sent. Please email me directly at hilqyamupoyi08@gmail.com.",

    "footer.made": "Designed and built with HTML, CSS and JavaScript.", "footer.top": "Back to top ↑",
    "modal.close": "Close", "modal.features": "What it does", "modal.learned": "What I practised",
    "modal.code": "View the code on GitHub", "lang.switch": "Afficher le site en français",
    "meta.title": "Hilqya M. Kabemba – Junior Developer"
  },

  fr: {
    "skip": "Aller au contenu",
    "nav.home": "Accueil", "nav.about": "À propos", "nav.projects": "Projets", "nav.skills": "Compétences",
    "nav.journey": "Parcours", "nav.contact": "Contact", "nav.menu": "Menu",
    "cta.cv": "Télécharger le CV", "cta.projects": "Voir mes projets", "cta.contact": "Me contacter",
    "cta.gallery": "Voir les captures", "cta.viewCv": "Voir mon CV",
    "cv.title": "Mon CV", "cv.download": "Télécharger", "cta.details": "Détails",

    "hero.badge": "Disponible pour un stage ou un emploi à temps partiel",
    "hero.role": "Développeur junior & entrepreneur tech",
    "hero.lead": "Étudiant en programmation informatique au Collège La Cité, à Ottawa. Je développe des applications web et mobiles en C# et Android, et je tiens à ce qu'un logiciel soit fiable, sécuritaire et utile à de vraies personnes.",
    "hero.photoAlt": "Portrait de Hilqya M. Kabemba",

    "stats.projects": "projets présentés", "stats.languages": "français et anglais",
    "stats.dec": "en cours – La Cité", "stats.startup": "projet entrepreneurial",

    "about.eyebrow": "À propos", "about.title": "À propos de moi",
    "about.p1": "Je suis étudiant au DEC en programmation informatique au Collège La Cité, passionné par le développement logiciel, l'intelligence artificielle et l'entrepreneuriat technologique.",
    "about.p2": "Avant de coder à temps plein, j'ai travaillé en service à la clientèle, en administration et en coordination de projets en Afrique du Sud et en RD Congo. J'y ai appris à écouter, à rester organisé et à livrer. Aujourd'hui, je transforme des idées en produits concrets, comme Lungeni, une plateforme de gestion scolaire conçue pour les écoles de Kinshasa.",
    "about.pillar1": "Développer", "about.pillar1d": "Des solutions fiables et testées",
    "about.pillar2": "Créer de la valeur", "about.pillar2d": "Des logiciels qui règlent de vrais problèmes",
    "about.pillar3": "Diriger", "about.pillar3d": "Des projets à impact, de l'idée au lancement",
    "glance.title": "En bref", "glance.study": "Études", "glance.studyV": "DEC en programmation informatique – Collège La Cité",
    "glance.focus": "Domaines", "glance.focusV": "Web (C# / ASP.NET Core) · Mobile (Android)", "glance.open": "Ouvert à", "glance.openV": "Stages · Emplois à temps partiel",
    "about.based": "Basé à", "about.languages": "Langues", "about.languagesV": "Français (langue maternelle) · Anglais (bonne communication orale et écrite)",
    "about.interests": "Intérêts", "about.interestsV": "Développement logiciel · IA · Finances · Sports",

    "projects.eyebrow": "Projets", "projects.title": "Mes réalisations",
    "projects.lead": "Un produit personnel en ligne, et des projets de cours en C#, Android et SQL Server.",
    "lungeni.kind": "En vedette · Projet entrepreneurial personnel",
    "lungeni.lead": "Une plateforme web qui gère une école au quotidien : inscriptions, présences, notes et bulletins, frais scolaires, horaires, devoirs et messages entre l'école et les parents.",
    "lungeni.problemT": "Le problème",
    "lungeni.problem": "Beaucoup d'écoles de Kinshasa gèrent encore les notes, les paiements et les présences sur papier. Les parents ont peu de visibilité, et les familles utilisent surtout des téléphones avec des connexions lentes.",
    "lungeni.solutionT": "La solution",
    "lungeni.solution": "Une seule plateforme avec un portail pour chaque rôle (direction, secrétariat, caisse, comptable, enseignant, parent, élève), pensée d'abord pour le téléphone et assez légère pour la 3G, avec un accès sécurisé par rôle.",
    "lungeni.roleT": "Mon rôle",
    "lungeni.role": "Fondateur et développeur principal : vision du produit, besoins, feuille de route en 19 étapes, règles de données et de sécurité, tests et validation de chaque étape. Développé avec un assistant de programmation IA (Claude Code).",
    "lungeni.statusT": "Statut",
    "lungeni.status": "En ligne et prêt pour un pilote avec des écoles partenaires à Kinshasa. Le code source est privé.",
    "lungeni.s1": "rôles d'utilisateurs",
    "lungeni.visit": "Voir la plateforme",
    "lungeni.alt1": "Tableau de bord de la direction dans Lungeni : élèves inscrits, taux de présence, recouvrement des frais",
    "lungeni.alt3": "Accueil de l'élève dans Lungeni sur téléphone : devoirs à faire, prochain cours et horaire du jour",

    "projects.moreTitle": "Me suivre sur GitHub", "projects.moreText": "Mon profil GitHub, où je publie mon code.",
    "filters.all": "Tous", "filters.software": "Logiciel (C#)", "filters.mobile": "Mobile", "filters.database": "Base de données",
    "cat.software": "Logiciel", "cat.mobile": "Mobile", "cat.database": "Base de données", "cat.web": "Web",

    "skills.eyebrow": "Compétences", "skills.title": "Technologies et outils", "skills.lead": "Ce que j'utilise dans mes projets et mes cours.",
    "skills.languages": "Langages", "skills.learning": "en apprentissage", "skills.frameworks": "Frameworks et données",
    "skills.tools": "Outils", "skills.concepts": "Notions",
    "skills.c1": "Programmation orientée objet", "skills.c3": "Diagrammes de classes UML",
    "skills.c4": "Modélisation entité-association", "skills.c5": "Design adaptatif, mobile d'abord", "skills.c6": "Accès par rôle et sécurité",
    "skills.soft": "Compétences professionnelles",
    "skills.p1": "Service à la clientèle", "skills.p2": "Gestion administrative et documentaire", "skills.p3": "Coordination de projets",
    "skills.p4": "Dépannage informatique", "skills.p5": "Microsoft 365 (Word, Excel, Outlook, Teams)", "skills.p6": "Français et anglais",

    "journey.eyebrow": "Parcours", "journey.title": "Formation et expérience",
    "journey.inProgress": "En cours",
    "journey.e1d": "Depuis mai 2026", "journey.e1t": "DEC – Programmation informatique",
    "journey.e2d": "oct. 2025 – févr. 2026", "journey.e2t": "Agent administratif et coordination de projets",
    "journey.e2p": "Planification et suivi des activités de projets, audits et inspections de sécurité, préparation des cotations et estimation des coûts.",
    "journey.e3d": "juin 2025 – sept. 2025", "journey.e3t": "Préposé au service à la clientèle", "journey.e3w": "Total · Station-service",
    "journey.e3p": "Accueil des clients, encaissement des paiements, distribution sécuritaire des carburants et application rigoureuse des consignes de sécurité.",
    "journey.e4d": "janv. 2025 – avril 2025", "journey.e4t": "Stagiaire",
    "journey.e4p": "Accueil et orientation des clients, assistance de premier niveau, appui aux équipes dans le traitement et le suivi des demandes.",
    "journey.e5d": "Secondaire", "journey.e5t": "Diplôme d'État – Section électronique", "journey.e5w": "République démocratique du Congo",

    "contact.eyebrow": "Contact", "contact.title": "Travaillons ensemble",
    "contact.lead": "Un stage, un emploi à temps partiel ou un projet ? N'hésitez pas à me contacter.",
    "contact.name": "Nom", "contact.namePh": "Votre nom",
    "contact.email": "Courriel", "contact.emailPh": "vous@exemple.com",
    "contact.message": "Message", "contact.messagePh": "Parlez-moi de votre projet ou de votre offre…",
    "contact.send": "Envoyer le message", "contact.emailLabel": "Courriel", "contact.copy": "Copier l'adresse courriel",
    "contact.copied": "Adresse courriel copiée",
    "contact.cvLabel": "CV (PDF)", "contact.cvSub": "Voir ou télécharger – français et anglais",
    "contact.errName": "Veuillez entrer votre nom.",
    "contact.errEmail": "Veuillez entrer une adresse courriel valide.",
    "contact.errMessage": "Veuillez écrire un message (au moins 10 caractères).",
    "contact.sending": "Envoi en cours…",
    "contact.ok": "Merci ! Votre message a bien été envoyé. Je vous réponds rapidement.",
    "contact.mailto": "Votre application de courriel s'ouvre avec le message prêt à envoyer.",
    "contact.fail": "Le message n'a pas pu être envoyé. Écrivez-moi directement à hilqyamupoyi08@gmail.com.",

    "footer.made": "Conçu et développé en HTML, CSS et JavaScript.", "footer.top": "Retour en haut ↑",
    "modal.close": "Fermer", "modal.features": "Ce que fait le projet", "modal.learned": "Ce que j'ai pratiqué",
    "modal.code": "Voir le code sur GitHub", "lang.switch": "View the site in English",
    "meta.title": "Hilqya M. Kabemba – Développeur junior"
  }
};

const CV_FILES = {
  en: "assets/cv/CV_Hilqya_Kabemba_Mupoyi_EN.pdf",
  fr: "assets/cv/CV_Hilqya_Kabemba_Mupoyi_FR.pdf"
};

// Current language: saved choice, otherwise English
let currentLang = "en";
try {
  const saved = localStorage.getItem("lang");
  if (saved === "fr" || saved === "en") currentLang = saved;
} catch (e) { /* localStorage blocked: keep English */ }

function t(key) {
  return (TEXTS[currentLang] && TEXTS[currentLang][key]) || TEXTS.en[key] || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }

  document.documentElement.lang = lang;
  document.title = t("meta.title");

  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });

  document.querySelectorAll(".cv-link").forEach(a => { a.href = CV_FILES[lang]; });

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.setAttribute("aria-label", t("lang.switch"));
    toggle.querySelectorAll(".lang-toggle__opt").forEach(opt => {
      opt.classList.toggle("is-active", opt.dataset.lang === lang);
    });
  }

  // Other scripts (project cards) listen to this event to redraw themselves
  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
}
