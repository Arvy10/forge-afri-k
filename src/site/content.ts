/**
 * Textes du site vitrine. Source : « Forge Afri'K — Contenu complet du site vitrine ».
 * Règles à respecter (vérifiées par tests/site.test.ts) :
 *  - les dates du dossier de sponsoring du 9 décembre 2026 l'emportent ;
 *  - jamais « record battu » ni « record homologué » : on écrit « tentative officielle » ;
 *  - jamais d'avantage fiscal, d'exclusivité ni d'usage de logo promis sans validation ;
 *  - ce qui est « à confirmer » (valeurs, partenaires 2026, matinée sportive, prix…) n'est pas affiché.
 */

export type Pillar = { id: string; titre: string; court: string; detail: string };

export const PILIERS: Pillar[] = [
  {
    id: "former",
    titre: "Former",
    court:
      "Développer les compétences des jeunes grâce à des séminaires spécialisés et à un réseau d'ambassadeurs.",
    detail:
      "Séminaires spécialisés, réseau d'ambassadeurs, apprentissage par la pratique, rencontres de coordination.",
  },
  {
    id: "construire",
    titre: "Construire",
    court:
      "Réaliser des infrastructures utiles, notamment une salle de classe rurale adaptée aux besoins éducatifs locaux.",
    detail: "Chantiers-écoles, salle de classe rurale écoresponsable, matériaux locaux.",
  },
  {
    id: "rassembler",
    titre: "Rassembler",
    court: "Fédérer les acteurs de l'innovation lors du Forge Afri'K Summit, à Brazzaville.",
    detail: "Marche culturelle, formation To Tonga, Sommet à Brazzaville.",
  },
];

export const PRESENTATION =
  "Forge Afri'K est un programme de formation, d'innovation et d'action en République du Congo. Porté par l'architecte Madzouka Fortunée Maryse, il mobilise la jeunesse, les professionnels, les entreprises et les institutions autour de l'architecture durable, de la valorisation des ressources locales et de projets à fort impact social.";

export const VISION =
  "Faire émerger, à partir des réalités africaines, des solutions durables qui améliorent les cadres de vie, transmettent des compétences et renforcent l'autonomie des communautés.";

export const MISSION =
  "Former des jeunes par la pratique, relier les talents aux partenaires et transformer les besoins du terrain en projets concrets, documentés et partageables.";

export const MOTS_CLES = ["Former", "Construire", "Rassembler"] as const;

/* ------------------------------------------------------------------ */
/* Les quatre rendez-vous                                              */
/* ------------------------------------------------------------------ */

export type Evenement = {
  id: "marche" | "to-tonga" | "salle-de-classe" | "sommet";
  numero: string;
  titre: string;
  /** Affichage de la date (le jour de la semaine n'est écrit que s'il est confirmé). */
  quand: string;
  /** Premier et dernier jour (AAAA-MM-JJ), pour le compte à rebours et les contrôles. */
  debut: string;
  fin: string;
  lieu: string;
  resume: string;
  points: string[];
  reserve?: string;
  bouton?: { label: string; href: string };
};

export const EVENEMENTS: Evenement[] = [
  {
    id: "marche",
    numero: "01",
    titre: "Marche culturelle",
    quand: "13 février 2027",
    debut: "2027-02-13",
    fin: "2027-02-13",
    lieu: "Pointe-Noire",
    resume: "Une marche dans la ville pour redécouvrir son patrimoine, bâti et vivant.",
    points: [
      "Départ proposé à la gare centrale du CFCO (Grande Gare), Rond-point Lumumba, puis Musée du Cercle.",
      "Patrimoine matériel : architecture ferroviaire, bâtiments historiques, histoire portuaire.",
      "Patrimoine immatériel : traditions orales, langues, artisanat, rumba congolaise, Kébé-Kébé, sapologie.",
      "Pour les jeunes, les établissements, les familles, les architectes, les entreprises et les institutions.",
    ],
    reserve: "Sous réserve d'autorisation.",
    bouton: { label: "Je veux venir", href: "/contact?interet=marche#formulaire" },
  },
  {
    id: "to-tonga",
    numero: "02",
    titre: "To Tonga",
    quand: "26 au 28 février 2027",
    debut: "2027-02-26",
    fin: "2027-02-28",
    lieu: "Brazzaville",
    resume:
      "Une formation pour étudiants et jeunes professionnels : apprendre avec des experts, puis construire.",
    points: [
      "Panel d'architectes, d'ingénieurs, d'artisans et d'industriels sur les matériaux congolais : disponibilité et coûts.",
      "Atelier de réalisation d'un mur prototype non porteur, en trois modules : terre comprimée, blocs à base de ciment local, ossature bois.",
      "Les participants apprennent avec des experts, puis construisent.",
    ],
    bouton: { label: "Je veux venir", href: "/contact?interet=to-tonga#formulaire" },
  },
  {
    id: "salle-de-classe",
    numero: "03",
    titre: "7 Days to Build, la salle de classe",
    quand: "22 au 28 mai 2027",
    debut: "2027-05-22",
    fin: "2027-05-28",
    lieu: "À confirmer",
    resume:
      "Un chantier collectif pour concevoir et réaliser, avec les jeunes, un équipement scolaire écoresponsable en milieu rural.",
    points: [
      "Salle de classe de 60 m² pour 30 élèves, 15 tables-bancs doubles et un tableau, ventilation traversante et éclairage naturel.",
      "La sécurité prime sur le délai.",
      "Critères de conception : climat (ventilation, ombrage, pluie), construction (matériaux locaux), usages (lumière, rangement), sécurité (structure, accessibilité, sanitaires), communauté (parents et enseignants associés).",
      "Trois pistes d'étude : classe traversante, classe avec patio, classe modulaire. Ce sont des études d'intention, pas des plans d'exécution.",
    ],
    reserve: "Sous réserve d'études techniques et d'autorisations.",
    bouton: { label: "Je veux venir", href: "/contact?interet=salle-de-classe#formulaire" },
  },
  {
    id: "sommet",
    numero: "04",
    titre: "Sommet Forge Afri'K",
    quand: "Mercredi 23 juin 2027",
    debut: "2027-06-23",
    fin: "2027-06-23",
    lieu: "Brazzaville",
    resume:
      "Soirée de restitution, exposition, rencontre professionnelle et panel de spécialistes sur les innovations architecturales au Congo à l'horizon 2030.",
    points: ["Ouvert à la population, aux professionnels et aux jeunes."],
    bouton: { label: "Réserver ma place", href: "/contact?interet=sommet#formulaire" },
  },
];

export const INTRO_PROGRAMME =
  "Quatre rendez-vous rythment l'année. Le premier est une marche dans Pointe-Noire, le dernier un sommet à Brazzaville.";

/** Mise en avant de l'événement principal (accueil). */
export const VEDETTE = {
  titre: "Une salle de classe en 7 jours",
  quand: "du 22 au 28 mai 2027",
  texte:
    "Le défi « 7 Days to Build » : un chantier collectif pour concevoir et réaliser, avec les jeunes, un équipement scolaire écoresponsable en milieu rural.",
  chiffres: [
    { valeur: "60", unite: "m²", label: "de salle de classe" },
    { valeur: "30", unite: "", label: "élèves accueillis" },
    { valeur: "15", unite: "", label: "tables-bancs doubles" },
  ],
  reserve: "Sous réserve d'études techniques et d'autorisations.",
} as const;

/* ------------------------------------------------------------------ */
/* Réunions                                                            */
/* ------------------------------------------------------------------ */

export const REUNION_DIMANCHE = {
  titre: "Venez voir comment on travaille",
  texte:
    "Chaque dimanche après-midi, l'équipe se réunit pour échanger, décider et avancer. Vous êtes invités à nos séances de travail.",
  lieu: "En face de l'Atlantique Palace, Pointe-Noire.",
} as const;

export const REUNION_DIMANCHE_PAGE = {
  titre: "Les réunions du dimanche",
  sous: "Un rendez-vous ouvert",
  texte:
    "Chaque dimanche après-midi, l'équipe se réunit pour échanger, décider et avancer. Venez découvrir notre façon de travailler.",
  lieu: "En face de l'Atlantique Palace, Pointe-Noire.",
} as const;

export const REUNION_AMBASSADEURS = {
  titre: "Les réunions des ambassadeurs",
  texte:
    "Rencontres de coordination et séminaires de travail réunissant le réseau d'ambassadeurs : développer les compétences des jeunes, planifier les actions de terrain, relayer les projets d'architecture durable.",
} as const;

/* ------------------------------------------------------------------ */
/* Chiffres clés et histoire                                           */
/* ------------------------------------------------------------------ */

export const CHIFFRES = [
  { valeur: 24, suffixe: " h", label: "de leçon d'architecture" },
  { valeur: 102, suffixe: "", label: "présences le 22 mai 2026" },
  { valeur: 85, suffixe: "", label: "présences le 23 mai 2026" },
] as const;

export const NOTE_PRESENCES = "Les présences quotidiennes ne sont pas des personnes uniques.";

export const PRESSE = [
  "Journal officiel de l'événement de mai 2026",
  "Les Dépêches de Brazzaville, n° 5200, 8 juin 2026, p. 8",
  "Télé Congo",
] as const;

/* ------------------------------------------------------------------ */
/* Équipe                                                              */
/* ------------------------------------------------------------------ */

export const PORTEUSE = {
  nom: "Madzouka Fortunée Maryse",
  role: "Architecte, porteuse du programme Forge Afri'K",
} as const;

export const POLES = [
  {
    nom: "Communication",
    role: "Calendrier éditorial, visuels, publications, réseaux sociaux.",
  },
  { nom: "Sponsoring", role: "Dossier de partenariat, prospection, relances." },
  {
    nom: "Médias et relations publiques",
    role: "Presse, autorités, invitations, couverture.",
  },
  { nom: "Terrain", role: "Reconnaissance des sites, écoute des besoins." },
  {
    nom: "Logistique",
    role: "Matériel, sécurité, transport, inscriptions, budget.",
  },
  {
    nom: "Administration",
    role: "Procès-verbaux, autorisations, tableau d'avancement, archivage.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Partenaires                                                         */
/* ------------------------------------------------------------------ */

export const POURQUOI_PARTENAIRE = {
  intro:
    "S'associer à une initiative porteuse d'avenir. Contribuer activement au développement de la République du Congo en accompagnant la formation des jeunes, en favorisant leur insertion professionnelle et en soutenant la réalisation de projets éducatifs et communautaires à impact durable.",
  raisons: [
    {
      titre: "Valoriser votre responsabilité sociétale",
      texte:
        "Contribuer à l'éducation, au développement durable et à l'innovation architecturale locale.",
    },
    {
      titre: "Soutenir l'économie circulaire et locale",
      texte:
        "Promouvoir les matériaux locaux et recyclés, adaptés au contexte climatique et culturel africain.",
    },
  ],
} as const;

export const SOUTIEN_POSSIBLE = {
  titre: "Ce que votre soutien rend possible",
  phrases: [
    "Former des jeunes par la pratique",
    "Construire des équipements utiles",
    "Rassembler les acteurs de l'innovation",
  ],
  suivi:
    "Un suivi rigoureux : fiches hebdomadaires, comptes rendus et bilans. Vous savez où va votre soutien.",
} as const;

export const LEVIERS = [
  {
    id: "financier",
    titre: "Accompagnement financier",
    texte: "Financement des chantiers, des formations et des événements.",
  },
  {
    id: "nature",
    titre: "Soutien en nature",
    texte:
      "Matériaux (ciment, sable, gravier, briques, fer à béton, bois, tôles), outillage, équipements de protection (casques, gants, chaussures de sécurité), transport (bus, minibus, camions, carburant), fournitures scolaires, repas, eau potable, collations.",
  },
  {
    id: "technique",
    titre: "Accompagnement technique",
    texte: "Experts, encadrement des ateliers, mentorat, transfert de savoir-faire.",
  },
] as const;

export type Formule = {
  id: "bronze" | "argent" | "or" | "diamant";
  nom: string;
  montant: number;
  /** Ce que la formule ajoute à la précédente. */
  inclut: string[];
  herite?: string;
  accroche: string;
};

export const FORMULES: Formule[] = [
  {
    id: "bronze",
    nom: "Bronze",
    montant: 1_000_000,
    accroche: "Engagement pour la jeunesse",
    inclut: [
      "Formation des jeunes ambassadeurs",
      "Fournitures et supports pédagogiques",
      "Ateliers pratiques et activités éducatives",
    ],
  },
  {
    id: "argent",
    nom: "Argent",
    montant: 2_000_000,
    accroche: "Bronze, plus la formation technique",
    herite: "Bronze",
    inclut: [
      "Formations techniques et masterclass",
      "Déplacements et visites de chantier",
      "Outillage et équipements de formation",
      "Valorisation du patrimoine local",
    ],
  },
  {
    id: "or",
    nom: "Or",
    montant: 3_000_000,
    accroche: "Argent, plus la construction",
    herite: "Argent",
    inclut: [
      "Contribution directe à la construction d'une salle de classe rurale",
      "Matériaux et équipements de sécurité",
      "Chantiers-écoles",
      "Expérimentation des matériaux locaux",
    ],
  },
  {
    id: "diamant",
    nom: "Diamant",
    montant: 5_000_000,
    accroche: "Or, plus l'ambition du Sommet",
    herite: "Or",
    inclut: [
      "Équipement des infrastructures éducatives",
      "Mentorat et professionnalisation",
      "Solutions architecturales innovantes",
      "Organisation du Sommet 2027",
      "Réflexions stratégiques sur les futurs projets",
    ],
  },
];

export const POUR_TOUS = {
  titre: "Pour tous les partenaires",
  points: [
    "Reconnaissance officielle de l'engagement",
    "Logo sur l'ensemble des supports de communication du programme",
    "Invitations aux événements",
    "Suivi transparent des actions : rapports d'activités, bilans financiers et indicateurs d'impact",
  ],
} as const;

export const ETAPES = [
  {
    titre: "Nous contacter",
    texte: "Présentez-vous à la porteuse du programme.",
  },
  {
    titre: "Choisir votre formule",
    texte: "Bronze, Argent, Or, Diamant, ou un soutien en nature.",
  },
  {
    titre: "Concrétiser",
    texte: "Accord de partenariat et mise en place des contreparties.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const QUI_PEUT_ECRIRE =
  "Étudiant, parent, entreprise ou institution : venez voir, rejoignez-nous ou soutenez nos projets.";

export const PROFILS = [
  { value: "etudiant", label: "Étudiant" },
  { value: "parent", label: "Parent" },
  { value: "entreprise", label: "Entreprise" },
  { value: "institution", label: "Institution" },
  { value: "media", label: "Média" },
  { value: "autre", label: "Autre" },
] as const;

export const INTERETS = [
  { value: "marche", label: "La marche culturelle" },
  { value: "to-tonga", label: "To Tonga" },
  { value: "salle-de-classe", label: "La salle de classe" },
  { value: "sommet", label: "Le Sommet" },
  { value: "partenariat", label: "Un partenariat" },
  { value: "equipe", label: "Rejoindre l'équipe" },
  { value: "ambassadeur", label: "Devenir ambassadeur" },
  { value: "competences", label: "Proposer mes compétences" },
  { value: "benevole", label: "Devenir bénévole" },
] as const;

export const FAQ: { q: string; r: string }[] = [
  {
    q: "C'est quoi Forge Afri'K ?",
    r: "Un programme de formation, d'innovation et d'action en République du Congo.",
  },
  {
    q: "Qui peut participer ?",
    r: "Jeunes, étudiants, professionnels, entreprises, institutions, familles.",
  },
  {
    q: "Où et quand ?",
    r: "Voir le programme : Pointe-Noire en février, Brazzaville en février et en juin, chantier en mai.",
  },
  {
    q: "Comment rejoindre l'équipe ?",
    r: "Venez à une réunion du dimanche ou écrivez-nous.",
  },
  {
    q: "Comment soutenir ?",
    r: "Financier, en nature ou technique : voir la page Partenaires.",
  },
  {
    q: "Où va mon soutien ?",
    r: "Suivi transparent : fiches hebdomadaires, comptes rendus, bilans.",
  },
];

/* ------------------------------------------------------------------ */
/* Enrichissements : histoire, réalisations, domaines, approche,        */
/* communauté, participation. Rien n'est inventé : tout vient du        */
/* document de référence ; ce qui manque est signalé dans `A_COMPLETER`. */
/* ------------------------------------------------------------------ */

/** Récit d'origine : uniquement des faits et des formulations officielles. */
export const ORIGINE = {
  titre: "Une conviction, puis des actes",
  paragraphes: [
    "Forge Afri'K part d'une idée simple : les solutions durables naissent des réalités africaines. Il s'agit d'améliorer les cadres de vie, de transmettre des compétences et de renforcer l'autonomie des communautés.",
    "Le programme est porté par l'architecte Madzouka Fortunée Maryse. Il s'adresse aux jeunes, aux professionnels, aux entreprises et aux institutions, autour de l'architecture durable, de la valorisation des ressources locales et de projets à fort impact social.",
    "Les premiers pas ont été concrets : une leçon d'architecture de 24 heures à Pointe-Noire en mai 2026, puis des séminaires d'ambassadeurs et une enquête de terrain. Aujourd'hui, le programme 2026-2027 prépare quatre rendez-vous publics, de la marche culturelle au Sommet de Brazzaville.",
  ],
} as const;

export type Realisation = {
  id: string;
  titre: string;
  quand: string;
  lieu?: string;
  texte: string;
  resultats?: string[];
  /** Nom de la photo dans public/photos/ (sans extension), si elle existe. */
  photo?: string;
  /** Faux tant que l'équipe n'a pas confirmé : l'élément n'est alors pas affiché. */
  confirme: boolean;
};

export const REALISATIONS: Realisation[] = [
  {
    id: "lecon-2026",
    titre: "La plus longue leçon d'architecture",
    quand: "22 et 23 mai 2026",
    lieu: "Amphithéâtre Sueco, Pointe-Noire",
    texte:
      "Tentative officielle de record du monde (Guinness World Records). Une leçon de 24 heures qui a associé enseignement, urbanisme, développement durable, économie circulaire et ateliers de fabrication de briques et pavés expérimentaux.",
    resultats: ["24 h de leçon", "102 présences le 22 mai", "85 présences le 23 mai"],
    photo: "lecon-2026",
    confirme: true,
  },
  {
    id: "seminaires-ambassadeurs",
    titre: "Les séminaires des ambassadeurs",
    quand: "Octobre 2026",
    texte:
      "Des séminaires de formation et de coordination pour le réseau d'ambassadeurs, un ambassadeur par pôle.",
    photo: "seminaire-ambassadeurs",
    confirme: true,
  },
  {
    id: "tie-tie",
    titre: "Enquête de terrain à Tié-Tié",
    quand: "Automne 2026",
    lieu: "Tié-Tié, Pointe-Noire",
    texte: "Une enquête de terrain sur les problèmes liés au pont et aux inondations.",
    photo: "tie-tie",
    confirme: true,
  },
  {
    id: "dossier-mairie",
    titre: "Dossier d'initiative de quartier",
    quand: "Automne 2026",
    lieu: "Mairie de Pointe-Noire",
    texte: "Dépôt d'un dossier d'initiative de quartier en mairie.",
    // En attente de confirmation de l'équipe (état du dossier).
    confirme: false,
  },
];

export const DOMAINES = [
  {
    id: "architecture",
    titre: "Architecture et construction durables",
    texte: "Concevoir et bâtir avec des matériaux locaux et recyclés, en pensant au climat.",
    icone: "building",
  },
  {
    id: "education",
    titre: "Éducation et infrastructures scolaires",
    texte: "Des salles de classe adaptées aux besoins éducatifs locaux, en milieu rural.",
    icone: "school",
  },
  {
    id: "patrimoine",
    titre: "Valorisation du patrimoine culturel",
    texte: "Redécouvrir le patrimoine matériel et immatériel : bâtiments, traditions, artisanat.",
    icone: "landmark",
  },
  {
    id: "innovation",
    titre: "Innovation et matériaux locaux",
    texte: "Expérimenter terre comprimée, blocs de ciment local, ossature bois.",
    icone: "flask",
  },
  {
    id: "formation",
    titre: "Formation et transmission des compétences",
    texte: "Apprendre par la pratique, avec des experts, des artisans et des ambassadeurs.",
    icone: "graduation",
  },
  {
    id: "communaute",
    titre: "Développement communautaire",
    texte: "Écouter les besoins du terrain et associer les habitants aux projets.",
    icone: "users",
  },
] as const;

export const APPROCHE = {
  titre: "Du besoin du terrain à l'action",
  intro:
    "Forge Afri'K ne se limite pas à organiser des événements. L'équipe cherche des réponses concrètes aux réalités locales.",
  etapes: [
    { titre: "Observer", texte: "Regarder les réalités et identifier les besoins." },
    { titre: "Échanger", texte: "Écouter les communautés concernées." },
    { titre: "Réunir", texte: "Rassembler les compétences et les acteurs nécessaires." },
    { titre: "Concevoir", texte: "Imaginer des solutions adaptées au contexte local." },
    { titre: "Agir", texte: "Mobiliser les partenaires et passer à l'action." },
    { titre: "Documenter", texte: "Garder trace des résultats et en tirer des enseignements." },
  ],
} as const;

export const COMMUNAUTE = {
  titre: "Celles et ceux qui font vivre le projet",
  intro:
    "Forge Afri'K est une aventure collective. Elle réunit des personnes aux parcours différents, autour d'un même objectif.",
  groupes: [
    {
      titre: "Les ambassadeurs",
      texte: "Un ambassadeur par pôle : ils relaient le programme et coordonnent l'action.",
    },
    {
      titre: "Les jeunes",
      texte: "Étudiants et jeunes professionnels qui apprennent par la pratique.",
    },
    {
      titre: "Les professionnels",
      texte: "Architectes, ingénieurs, artisans et industriels qui partagent leur savoir-faire.",
    },
    {
      titre: "Les bénévoles",
      texte: "Des personnes qui donnent du temps et des compétences à l'équipe.",
    },
    {
      titre: "Les communautés",
      texte:
        "Habitants, familles, enseignants : ils prennent part aux initiatives et les orientent.",
    },
  ],
} as const;

export type Participation = {
  id: string;
  titre: string;
  texte: string;
  interet: string;
  href?: string;
};

export const PARTICIPER: Participation[] = [
  {
    id: "communaute",
    titre: "Rejoindre la communauté",
    texte: "Venez à une réunion du dimanche ou écrivez-nous.",
    interet: "equipe",
  },
  {
    id: "ambassadeur",
    titre: "Devenir ambassadeur",
    texte: "Portez le programme dans votre pôle et votre quartier.",
    interet: "ambassadeur",
  },
  {
    id: "activites",
    titre: "Participer aux activités",
    texte: "Marche culturelle, To Tonga, chantier, Sommet : choisissez votre rendez-vous.",
    interet: "marche",
    href: "/programme",
  },
  {
    id: "competences",
    titre: "Proposer vos compétences",
    texte: "Expertise, encadrement, mentorat : partagez votre savoir-faire.",
    interet: "competences",
  },
  {
    id: "benevole",
    titre: "Devenir bénévole",
    texte: "Donnez un coup de main sur le terrain, en logistique ou en communication.",
    interet: "benevole",
  },
  {
    id: "projet",
    titre: "Soutenir un projet",
    texte: "Matériaux, transport, repas, outillage : un soutien en nature compte.",
    interet: "partenariat",
  },
  {
    id: "partenaire",
    titre: "Devenir partenaire",
    texte: "Quatre formules, de Bronze à Diamant.",
    interet: "partenariat",
    href: "/partenaires",
  },
];

/**
 * Ce qu'il reste à fournir ou à confirmer (non affiché sur le site) :
 * liste reprise dans le compte rendu remis à l'équipe.
 */
export const A_COMPLETER = [
  "Photos réelles : leçon de mai 2026, séminaires, Tié-Tié, équipe, porteuse (public/photos/).",
  "Facebook : adresse exacte de la page (config.ts › CONTACT.facebook.url).",
  "Instagram : compte à vérifier (config.ts › CONTACT.instagram).",
  "Dossier d'initiative de quartier en mairie : état à confirmer (REALISATIONS › confirme).",
  "Pourquoi et comment le projet est né : témoignage de la porteuse pour enrichir « Notre histoire ».",
  "Actualités : à publier dans src/site/actualites.ts (aucune pour l'instant).",
] as const;

/** « 1 000 000 FCFA » avec des espaces insécables (le montant ne se coupe jamais en fin de ligne). */
export function formatFcfa(n: number): string {
  return `${n.toLocaleString("fr-FR").replace(/[\u202f\u00a0]/g, "\u00a0")}\u00a0FCFA`;
}
