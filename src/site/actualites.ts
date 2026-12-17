/**
 * Actualités de Forge Afri'K.
 * Pour publier : ajouter un élément EN HAUT de la liste. Tant que la liste est vide,
 * la rubrique « Actualités » n'apparaît pas sur le site (aucune fausse actualité).
 */
export type Actualite = {
  /** AAAA-MM-JJ */
  date: string;
  titre: string;
  texte: string;
  /** Lien facultatif (publication Facebook, TikTok…). */
  lien?: string;
  /** Nom d'une photo de public/photos/ (sans extension). */
  photo?: string;
};

export const ACTUALITES: Actualite[] = [];
