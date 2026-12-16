// ==========================================================
// projects.js : project data (EN/FR), cards, filters and the details dialog.
// To add a project: copy one object in PROJECTS and change its texts.
// ==========================================================

const PROJECTS = [
  {
    id: "lungeni",
    featured: true, // shown in the big "featured" block, not in the grid
    category: "web",
    title: "Lungeni",
    tech: ["C#", "ASP.NET Core", "Blazor", "SQL Server", "Entity Framework Core", "ASP.NET Identity", "Azure"],
    link: { url: "https://app.lungeni.com", en: "Visit the platform", fr: "Voir la plateforme" },
    en: {
      context: "Personal startup project · online, pilot-ready",
      desc: "School management platform for schools in Kinshasa.",
      long: "Lungeni runs a school day to day, with one portal per role. It is designed for phones and slow connections, and every role only sees its own data.",
      features: [
        "Enrolment, student files and class management",
        "Attendance, grades, report cards and grade correction requests",
        "School fees, cash receipts, payment status and accounting exports",
        "Timetables, school calendar, homework, digital library and messages",
        "Dashboards and reports in PDF, Excel and CSV",
        "Security: hashed passwords, role-based access, session control, action log"
      ],
      note: "Built with an AI coding assistant (Claude Code): I define the product and the rules, review and test each stage, and validate it before moving on. Screenshots use fictional demo data."
    },
    fr: {
      context: "Projet entrepreneurial personnel · en ligne",
      desc: "Plateforme de gestion scolaire pour des écoles de Kinshasa.",
      long: "Lungeni gère une école au quotidien, avec un portail par rôle. Elle est pensée pour le téléphone et les connexions lentes, et chaque rôle ne voit que ses propres données.",
      features: [
        "Inscriptions, dossiers des élèves et gestion des classes",
        "Présences, notes, bulletins et demandes de correction",
        "Frais scolaires, reçus de caisse, états des paiements et exports comptables",
        "Horaires, calendrier scolaire, devoirs, bibliothèque numérique et messages",
        "Tableaux de bord et rapports en PDF, Excel et CSV",
        "Sécurité : mots de passe chiffrés, accès par rôle, contrôle des sessions, journal des actions"
      ],
      note: "Développé avec un assistant de programmation IA (Claude Code) : je définis le produit et les règles, je relis et teste chaque étape, et je la valide avant de passer à la suivante. Les captures utilisent des données de démonstration fictives."
    },
    gallery: [
      { src: "assets/projets/lungeni-direction.jpg", en: "Principal portal: dashboard with enrolment, attendance and school fee collection.", fr: "Portail de la direction : tableau de bord avec inscriptions, présences et recouvrement des frais." },
      { src: "assets/projets/lungeni-enseignant.jpg", en: "Teacher portal: assessments and grades by class.", fr: "Portail de l'enseignant : évaluations et notes par classe." },
      { src: "assets/projets/lungeni-eleve.jpg", en: "Student portal on a phone: homework, next class and today's timetable.", fr: "Portail de l'élève sur téléphone : devoirs, prochain cours et horaire du jour." },
      { src: "assets/projets/lungeni-eleve-horaire.jpg", en: "Student weekly timetable on a phone.", fr: "Horaire de la semaine de l'élève sur téléphone." }
    ]
  },

  {
    id: "citehub",
    repo: "https://github.com/RllyXM08/citehub-csharp",
    category: "software",
    title: "CitéHub",
    tech: ["C#", ".NET", "OOP", "UML"],
    media: { type: "image", src: "assets/projets/citehub-uml.jpg", contain: true },
    en: {
      context: "Final OOP project · team of 2",
      desc: "Console app to book campus resources (rooms, labs, equipment, workshops) with waiting lists and invoices.",
      long: "Final project of the C# object-oriented programming course, built with Vlad Ciolache. Users (staff and students) book rooms, equipment and workshops; the app handles capacity, waiting lists, required training and billing.",
      features: [
        "Interfaces (IReservable, IFacturable, IStockage) and abstract classes",
        "Custom exception hierarchy for every business error",
        "Events: the booking service notifies the console and the activity log",
        "Two interchangeable storage modes: in memory or in a text file",
        "Waiting list that moves forward when a booking ends or is cancelled",
        "Invoices with a student discount and an overloaded + operator",
        "UML class diagram of the whole application"
      ],
      note: "About 2,500 lines of C# in 27 files. The UML diagram is shown above."
    },
    fr: {
      context: "Projet final de POO · équipe de 2",
      desc: "Application console de réservation des ressources du campus (salles, labos, équipements, ateliers) avec files d'attente et factures.",
      long: "Projet final du cours de programmation orientée objet en C#, réalisé avec Vlad Ciolache. Les usagers (personnel et étudiants) réservent des salles, des équipements et des ateliers ; l'application gère la capacité, les files d'attente, les formations obligatoires et la facturation.",
      features: [
        "Interfaces (IReservable, IFacturable, IStockage) et classes abstraites",
        "Hiérarchie d'exceptions personnalisées pour chaque erreur métier",
        "Événements : le service de réservation prévient la console et le journal",
        "Deux modes de sauvegarde interchangeables : en mémoire ou dans un fichier texte",
        "File d'attente qui avance quand une réservation se termine ou est annulée",
        "Factures avec rabais étudiant et opérateur + surchargé",
        "Diagramme de classes UML de toute l'application"
      ],
      note: "Environ 2 500 lignes de C# réparties dans 27 fichiers. Le diagramme UML est affiché ci-dessus."
    },
    gallery: [
      { src: "assets/projets/citehub-uml.jpg", wide: true, en: "UML class diagram of CitéHub (draw.io).", fr: "Diagramme de classes UML de CitéHub (draw.io)." }
    ]
  },

  {
    id: "starwars",
    repo: "https://github.com/RllyXM08/starwars-android",
    category: "mobile",
    title: "Star Wars Characters",
    titleFr: "Personnages Star Wars",
    tech: ["Kotlin", "Android Studio", "JSON", "Picasso"],
    media: { type: "phones", src: ["assets/projets/starwars-liste.jpg", "assets/projets/starwars-details.jpg"] },
    en: {
      context: "Android course project",
      desc: "Android app that lists characters from a JSON file and shows their picture and description.",
      long: "A character list read from a JSON file stored in the app. Tapping a character shows its name, description and picture, loaded from the internet.",
      features: [
        "Reads and parses a JSON file from the app's assets",
        "ListView connected to the data through an ArrayAdapter",
        "Images loaded from a URL with the Picasso library",
        "Long press opens the character's wiki page in the browser (implicit Intent)",
        "The selected character is kept when the phone is rotated"
      ],
      note: "Course exercise. Character pictures belong to their owners."
    },
    fr: {
      context: "Projet de cours Android",
      desc: "Application Android qui liste des personnages à partir d'un fichier JSON et affiche leur photo et leur description.",
      long: "Une liste de personnages lue dans un fichier JSON intégré à l'application. Un toucher sur un personnage affiche son nom, sa description et sa photo, chargée depuis Internet.",
      features: [
        "Lecture et analyse d'un fichier JSON placé dans les assets de l'application",
        "ListView reliée aux données par un ArrayAdapter",
        "Images chargées depuis une adresse web avec la bibliothèque Picasso",
        "Un appui long ouvre la page wiki du personnage dans le navigateur (Intent implicite)",
        "Le personnage choisi est conservé quand on tourne le téléphone"
      ],
      note: "Exercice de cours. Les photos des personnages appartiennent à leurs propriétaires."
    },
    gallery: [
      { src: "assets/projets/starwars-liste.jpg", en: "Character list with the selected character's details.", fr: "Liste des personnages avec les détails du personnage choisi." },
      { src: "assets/projets/starwars-details.jpg", en: "Another character selected.", fr: "Un autre personnage sélectionné." }
    ]
  },

  {
    id: "etudiants",
    repo: "https://github.com/RllyXM08/gestion-etudiants-android",
    category: "mobile",
    title: "Student Manager",
    titleFr: "Gestion des étudiants",
    tech: ["Kotlin", "Android Studio", "Fragments", "Intents"],
    media: { type: "phones", src: ["assets/projets/etudiants-liste.jpg", "assets/projets/etudiants-details.jpg"] },
    en: {
      context: "Android graded assessment",
      desc: "Android app to add, view and remove students from a list.",
      long: "A list of students managed with simple gestures, with a second screen for details and a menu to reset the list.",
      features: [
        "Add a student with the floating action button (confirmation Snackbar)",
        "Tap to remove a student (Toast message)",
        "Long press opens a details screen: second Activity started with an Intent and extras",
        "Options menu to reset the list; no duplicates allowed",
        "State kept on rotation, with a landscape layout"
      ],
      note: "Graded course assessment (UA2)."
    },
    fr: {
      context: "Évaluation sommative Android",
      desc: "Application Android pour ajouter, consulter et retirer des étudiants d'une liste.",
      long: "Une liste d'étudiants gérée par des gestes simples, avec un deuxième écran de détails et un menu pour réinitialiser la liste.",
      features: [
        "Ajout d'un étudiant avec le bouton flottant (confirmation par Snackbar)",
        "Toucher pour retirer un étudiant (message Toast)",
        "Appui long : écran de détails, deuxième Activity lancée avec un Intent et des extras",
        "Menu d'options pour réinitialiser la liste ; aucun doublon",
        "État conservé à la rotation, avec une mise en page paysage"
      ],
      note: "Évaluation sommative du cours (UA2)."
    },
    gallery: [
      { src: "assets/projets/etudiants-liste.jpg", en: "Student list, right after adding a student.", fr: "Liste des étudiants, juste après un ajout." },
      { src: "assets/projets/etudiants-details.jpg", en: "Details screen opened with a long press.", fr: "Écran de détails ouvert par un appui long." }
    ]
  },

  {
    id: "fitcite",
    repo: "https://github.com/RllyXM08/fitcite-csharp",
    category: "software",
    title: "FitCité",
    tech: ["C#", ".NET", "OOP", "Encapsulation"],
    media: {
      type: "code",
      code:
`> dotnet run
Coach : Bernard | Spécialité : Yoga | Expérience : 8 ans | Senior : True
Cours : Yoga | Durée : 60 min | Prix : 25$ | Coach : Bernard
Membre : Hilqya Mupoyi | Numéro : 1001 | Actif : True
Cours : Yoga | Durée : 60 min | Prix : 22,5$ | Coach : Bernard
Erreur : le prix doit être >= 0.`
    },
    en: {
      context: "OOP lab · individual",
      desc: "C# console app that models a gym: members, coaches, classes and registrations.",
      long: "Four classes model a fitness centre. Data is validated in the properties, so invalid values are refused with a clear message.",
      features: [
        "Private fields with validated properties (for example, a price cannot be negative)",
        "Composition: a class has a coach, a registration links a member and a class",
        "Business rules: 10% discount, marking a registration as paid",
        "Error handling shown in the demo output"
      ],
      note: "Program output from a real run:"
    },
    fr: {
      context: "Laboratoire de POO · individuel",
      desc: "Application console C# qui modélise un centre sportif : membres, coachs, cours et inscriptions.",
      long: "Quatre classes modélisent un centre de conditionnement. Les données sont validées dans les propriétés : les valeurs invalides sont refusées avec un message clair.",
      features: [
        "Attributs privés et propriétés validées (par exemple, un prix ne peut pas être négatif)",
        "Composition : un cours a un coach, une inscription relie un membre et un cours",
        "Règles métier : rabais de 10 %, inscription marquée comme payée",
        "Gestion des erreurs visible dans la sortie de la démonstration"
      ],
      note: "Sortie du programme lors d'une vraie exécution :"
    },
    output: {
      title: "dotnet run",
      text:
`Coach : Bernard | Spécialité : Yoga | Expérience : 8 ans | Senior : True
Cours : Yoga | Durée : 60 min | Prix : 25$ | Coach : Bernard
Membre : Hilqya Mupoyi | Numéro : 1001 | Actif : True
Inscription de Hilqya Mupoyi au cours Yoga | Date : 15/12/2026 | Payée : False
Cours : Yoga | Durée : 60 min | Prix : 22,5$ | Coach : Bernard
Inscription de Hilqya Mupoyi au cours Yoga | Date : 15/12/2026 | Payée : True
Erreur : le prix doit être >= 0.
Cours : Yoga | Durée : 60 min | Prix : 22,5$ | Coach : Bernard`
    }
  },

  {
    id: "phonestore",
    repo: "https://github.com/RllyXM08/magasin-telephones-sql",
    category: "database",
    title: "Phone Store Database",
    titleFr: "Base de données d'un magasin de téléphones",
    tech: ["SQL Server", "T-SQL", "SSMS", "Relational design"],
    media: {
      type: "code",
      code:
`CREATE TABLE dbo.LignesVente (
  VenteID      INT NOT NULL,
  TelephoneID  INT NOT NULL,
  Quantite     INT NOT NULL,
  PrixUnitaire DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (VenteID, TelephoneID),
  FOREIGN KEY (VenteID)
    REFERENCES dbo.Ventes(VenteID),`
    },
    en: {
      context: "SQL Server exam · individual",
      desc: "SQL Server database for a phone store's sales: 5 related tables, sample data and filtering queries.",
      long: "Built from an exam specification: Clients, Telephones, Ventes (sales), Paiements (payments) and LignesVente (sale lines).",
      features: [
        "IDENTITY primary keys and 4 foreign keys",
        "Composite primary key on the sale-lines table",
        "NOT NULL, DECIMAL and DEFAULT constraints",
        "Scripts to create the tables, insert 25 sample rows and run queries",
        "SELECT queries with WHERE, LIKE, BETWEEN, combined conditions and multi-column ORDER BY"
      ],
      note: "Extract of the scripts:"
    },
    fr: {
      context: "Examen SQL Server · individuel",
      desc: "Base de données SQL Server pour les ventes d'un magasin de téléphones : 5 tables liées, données d'exemple et requêtes de filtrage.",
      long: "Réalisée à partir d'un énoncé d'examen : Clients, Telephones, Ventes, Paiements et LignesVente.",
      features: [
        "Clés primaires IDENTITY et 4 clés étrangères",
        "Clé primaire composée sur la table des lignes de vente",
        "Contraintes NOT NULL, DECIMAL et DEFAULT",
        "Scripts de création des tables, d'insertion de 25 lignes d'exemple et de requêtes",
        "Requêtes SELECT avec WHERE, LIKE, BETWEEN, conditions combinées et ORDER BY sur plusieurs colonnes"
      ],
      note: "Extrait des scripts :"
    },
    output: {
      title: "01_Creation.sql · 03_Requetes.sql",
      text:
`CREATE TABLE dbo.Clients     -- ClientID INT IDENTITY PK, Nom, Courriel, Telephone
CREATE TABLE dbo.Telephones  -- TelephoneID PK, Marque, Modele, Stock, PrixCatalogue
CREATE TABLE dbo.Ventes      -- VenteID PK, ClientID FK, Reference, Canal, DateVente, ...
CREATE TABLE dbo.Paiements   -- PaiementID PK, VenteID FK, ModePaiement, Montant, Statut
CREATE TABLE dbo.LignesVente
(
    VenteID INT NOT NULL,
    TelephoneID INT NOT NULL,
    Quantite INT NOT NULL,
    PrixUnitaire DECIMAL(10,2) NOT NULL,

    PRIMARY KEY (VenteID, TelephoneID),
    FOREIGN KEY (VenteID) REFERENCES dbo.Ventes(VenteID),
    FOREIGN KEY (TelephoneID) REFERENCES dbo.Telephones(TelephoneID)
);

SELECT Marque, Modele, Stock, PrixCatalogue
FROM dbo.Telephones
WHERE (Marque = 'Apple' OR Marque = 'Google' OR Marque = 'Samsung')
  AND Stock > 0 AND PrixCatalogue BETWEEN 650 AND 1000
ORDER BY PrixCatalogue DESC, Modele ASC;`
    }
  }
];

// ---------- helpers ----------
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function projectTitle(p) { return (currentLang === "fr" && p.titleFr) ? p.titleFr : p.title; }

let activeFilter = "all";
let hasRendered = false;
let lastFocus = null;

// ---------- cards ----------
function buildCard(p) {
  const txt = p[currentLang];
  const card = el("article", "card reveal");
  card.dataset.category = p.category;

  const media = el("button", "card__media");
  media.type = "button";
  media.setAttribute("aria-label", (currentLang === "fr" ? "Voir les détails : " : "See details: ") + projectTitle(p));
  media.addEventListener("click", () => openProject(p.id));

  if (p.media.type === "image") {
    if (p.media.contain) media.classList.add("card__media--contain");
    const img = el("img"); img.src = p.media.src; img.alt = ""; img.loading = "lazy";
    media.appendChild(img);
  } else if (p.media.type === "phones") {
    media.classList.add("card__media--phones");
    p.media.src.forEach(src => { const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy"; media.appendChild(img); });
  } else if (p.media.type === "code") {
    media.classList.add("card__media--code");
    media.appendChild(el("pre", "", p.media.code));
  }

  const body = el("div", "card__body");
  const meta = el("div", "card__meta");
  meta.append(el("span", "tag", t("cat." + p.category)), el("span", "card__context", txt.context));
  const chips = el("ul", "chips");
  chips.setAttribute("aria-label", "Technologies");
  p.tech.forEach(name => chips.appendChild(el("li", "", name)));

  const more = el("button", "card__more");
  more.type = "button";
  more.innerHTML = `<span></span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`;
  more.querySelector("span").textContent = t("cta.details");
  more.addEventListener("click", () => openProject(p.id));

  body.append(meta, el("h3", "card__title", projectTitle(p)), el("p", "card__desc", txt.desc), chips, more);
  card.append(media, body);
  card.hidden = !(activeFilter === "all" || activeFilter === p.category);
  return card;
}

// Last card of the grid: link to GitHub (shown only with the "All" filter)
function buildGithubCard() {
  const card = el("a", "card card--cta reveal");
  card.href = "https://github.com/RllyXM08";
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.dataset.category = "all";
  card.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" class="icon-fill"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`;
  card.append(
    el("h3", "", t("projects.moreTitle")),
    el("p", "", t("projects.moreText"))
  );
  const more = el("span", "card__more", "github.com/RllyXM08 →");
  card.appendChild(more);
  card.hidden = activeFilter !== "all";
  return card;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  const cards = PROJECTS.filter(p => !p.featured).map(buildCard);
  cards.push(buildGithubCard());
  grid.replaceChildren(...cards);
  if (hasRendered) {
    // Redrawn after a language change: show the cards right away, no animation
    cards.forEach(c => c.classList.add("is-visible"));
  } else if (typeof observeReveal === "function") {
    observeReveal(grid.querySelectorAll(".reveal"));
  }
  hasRendered = true;
}

function initFilters() {
  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter").forEach(b => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll("#project-grid .card").forEach(card => {
        card.hidden = card.dataset.category === "all"
          ? activeFilter !== "all"
          : !(activeFilter === "all" || activeFilter === card.dataset.category);
      });
    });
  });
}

// ---------- details dialog ----------
function openProject(id, index) {
  const p = PROJECTS.find(x => x.id === id);
  const modal = document.getElementById("project-modal");
  if (!p || !modal) return;
  const txt = p[currentLang];
  const box = document.getElementById("modal-content");
  box.replaceChildren();

  const meta = el("p", "tag-row");
  meta.append(el("span", "tag tag--accent", t("cat." + p.category)), document.createTextNode("  "), el("span", "card__context", txt.context));
  const title = el("h3", "", projectTitle(p)); title.id = "modal-title";
  box.append(meta, title, el("p", "", txt.long));

  const chips = el("ul", "chips");
  p.tech.forEach(name => chips.appendChild(el("li", "", name)));
  box.appendChild(chips);

  box.appendChild(el("h4", "", t("modal.features"))).style.marginTop = "1.5rem";
  const list = el("ul", "modal__list");
  txt.features.forEach(f => list.appendChild(el("li", "", f)));
  box.appendChild(list);

  if (txt.note) box.appendChild(el("p", "modal__note", txt.note));

  if (p.output) {
    const code = el("div", "modal__code");
    code.append(el("div", "modal__code-title", p.output.title), el("pre", "", p.output.text));
    box.appendChild(code);
  }

  if (p.gallery && p.gallery.length) {
    const gal = el("div", "modal__gallery");
    p.gallery.forEach(g => {
      const fig = el("figure");
      const img = el("img"); img.src = g.src; img.alt = g[currentLang]; img.loading = "lazy";
      if (g.wide) { img.style.height = "auto"; img.style.width = "min(860px, 80vw)"; }
      fig.append(img, el("figcaption", "", g[currentLang]));
      gal.appendChild(fig);
    });
    box.appendChild(gal);
    if (index) requestAnimationFrame(() => {
      const target = gal.children[index];
      if (target) gal.scrollLeft = target.offsetLeft - gal.offsetLeft;
    });
  }

  if (p.link || p.repo) {
    const actions = el("div", "modal__actions");
    if (p.link) {
      const a = el("a", "btn btn--primary", p.link[currentLang]);
      a.href = p.link.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      actions.appendChild(a);
    }
    if (p.repo) {
      const r = el("a", "btn btn--outline", t("modal.code"));
      r.href = p.repo; r.target = "_blank"; r.rel = "noopener noreferrer";
      actions.appendChild(r);
    }
    box.appendChild(actions);
  }

  lastFocus = document.activeElement;
  modal.showModal();
  modal.scrollTop = 0;
}

function initModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  document.getElementById("modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); }); // click on the backdrop
  modal.addEventListener("close", () => { if (lastFocus) lastFocus.focus(); });

  document.querySelectorAll("[data-open-project]").forEach(btn => {
    btn.addEventListener("click", () => openProject(btn.dataset.openProject, Number(btn.dataset.index || 0)));
  });
}

document.addEventListener("languagechange", renderProjects);
