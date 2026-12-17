/** Informations générales du site vitrine (une seule source : nom, devise, contacts, menu). */

export const SITE = {
  name: "Forge Afri'K",
  /** Adresse publique du site (pour le référencement) ; réglable avec NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://forgeafrik.faylumea.com").replace(/\/$/, ""),
  devise: "Penser local, construire durable, impacter l'Afrique.",
  titre: "Forge Afri'K — Programme de formation et d'architecture durable au Congo",
  description:
    "Forge Afri'K forme des jeunes par la pratique, construit des équipements utiles (salle de classe rurale) et rassemble les acteurs de l'innovation. Programme 2026-2027 à Pointe-Noire et Brazzaville.",
  mots: [
    "architecture durable Congo",
    "formation jeunes Pointe-Noire",
    "matériaux locaux",
    "salle de classe rurale",
    "sponsoring",
    "Sommet Brazzaville",
  ],
} as const;

export const CONTACT = {
  porteuse: "Madzouka Fortunée Maryse",
  porteuseRole: "Architecte, porteuse du programme Forge Afri'K",
  telephones: [
    { label: "+242 06 150 31 84", tel: "+242061503184", whatsapp: "242061503184" },
    { label: "04 438 44 62", tel: "+242044384462", whatsapp: null },
  ],
  email: "fortuneemadzouka@gmail.com",
  /** Page Facebook : nom connu, adresse à confirmer (tant que l'adresse est vide, le nom s'affiche sans lien). */
  facebook: { nom: "Forge Afri'K", url: "" },
  tiktok: { nom: "@forge.afrik4", url: "https://www.tiktok.com/@forge.afrik4" },
  /** Instagram : non communiqué. */
  instagram: null as null | { nom: string; url: string },
  reunions: "En face de l'Atlantique Palace, Pointe-Noire (dimanche après-midi)",
  pays: "République du Congo",
} as const;

export type NavItem = { href: string; label: string };

export const NAV: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
  { href: "/programme", label: "Programme" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/contact", label: "Contact" },
];

/** Pages publiques du site vitrine (le reste de l'application est un espace privé). */
export const SITE_PATHS = NAV.map((n) => n.href);

/** Lien WhatsApp avec un message prérempli. */
export function whatsappLink(message: string): string {
  const num = CONTACT.telephones.find((t) => t.whatsapp)?.whatsapp ?? "";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

/** Lien e-mail avec un sujet et un message préremplis. */
export function mailtoLink(subject: string, body = ""): string {
  const params = new URLSearchParams({ subject, ...(body ? { body } : {}) });
  // URLSearchParams écrit les espaces en « + » : un client de messagerie attend « %20 ».
  return `mailto:${CONTACT.email}?${params.toString().replace(/\+/g, "%20")}`;
}
