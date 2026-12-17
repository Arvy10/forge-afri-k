import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CONTACT, NAV, SITE, mailtoLink, whatsappLink } from "@/site/config";
import * as content from "@/site/content";
import { buildMessage } from "@/components/site/ContactForm";

/** Tout le texte affichable du site vitrine, aplati en une seule chaîne. */
function allText(): string {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  // Seulement le texte réellement publiable (les réalisations non confirmées sont exclues).
  const { A_COMPLETER: _ignored, REALISATIONS, ...rest } = content;
  void _ignored;
  walk(rest);
  walk(REALISATIONS.filter((r) => r.confirme));
  walk(SITE);
  return out.join("\n");
}

const pagesDir = path.resolve(import.meta.dirname, "../src/app/(site)");
function pageSources(): string {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const full = path.join(dir, f);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith(".tsx")) files.push(full);
    }
  };
  walk(pagesDir);
  walk(path.resolve(import.meta.dirname, "../src/components/site"));
  return files.map((f) => readFileSync(f, "utf8")).join("\n");
}

describe("dates du dossier de sponsoring (9 décembre 2026)", () => {
  const weekday = (iso: string) =>
    new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: "UTC" }).format(
      new Date(`${iso}T00:00:00Z`),
    );
  const ev = (id: string) => content.EVENEMENTS.find((e) => e.id === id)!;

  it("les quatre rendez-vous ont les dates officielles", () => {
    expect(content.EVENEMENTS.map((e) => [e.debut, e.fin])).toEqual([
      ["2027-02-13", "2027-02-13"],
      ["2027-02-26", "2027-02-28"],
      ["2027-05-22", "2027-05-28"],
      ["2027-06-23", "2027-06-23"],
    ]);
    expect(ev("marche").quand).toBe("13 février 2027");
    expect(ev("to-tonga").quand).toBe("26 au 28 février 2027");
    expect(ev("salle-de-classe").quand).toBe("22 au 28 mai 2027");
    expect(ev("sommet").quand).toBe("Mercredi 23 juin 2027");
  });

  it("le Sommet est bien un mercredi, et les dates sont dans l'ordre", () => {
    expect(weekday("2027-06-23")).toBe("mercredi");
    const starts = content.EVENEMENTS.map((e) => e.debut);
    expect([...starts].sort()).toEqual(starts);
  });

  it("l'ancienne date du Sommet (22-23 mai 2027) n'apparaît nulle part", () => {
    expect(allText()).not.toMatch(/22[- ]?(et|-)?\s?23 mai 2027/);
  });
});

describe("mentions obligatoires", () => {
  const text = allText();
  it("les réserves d'autorisation et d'études sont affichées", () => {
    expect(content.EVENEMENTS.find((e) => e.id === "marche")!.reserve).toBe(
      "Sous réserve d'autorisation.",
    );
    expect(content.EVENEMENTS.find((e) => e.id === "salle-de-classe")!.reserve).toBe(
      "Sous réserve d'études techniques et d'autorisations.",
    );
    expect(content.VEDETTE.reserve).toBe("Sous réserve d'études techniques et d'autorisations.");
  });
  it("la note sur les présences accompagne les chiffres", () => {
    expect(content.NOTE_PRESENCES).toBe(
      "Les présences quotidiennes ne sont pas des personnes uniques.",
    );
    expect(pageSources()).toContain("NOTE_PRESENCES");
  });
  it("le nom s'écrit toujours « Forge Afri'K »", () => {
    expect(text).not.toMatch(/Forge Afrik|Forge Afri-K|Forge Africk/);
    expect(SITE.name).toBe("Forge Afri'K");
  });
});

describe("ce qu'il ne faut jamais écrire", () => {
  const text = allText();
  it("pas de « record battu » ni « homologué » : on parle de tentative officielle", () => {
    expect(text).not.toMatch(/record\s+(battu|homologu)/i);
    expect(text).not.toMatch(/homologu/i);
    expect(text).toMatch(/Tentative officielle de record du monde/);
  });
  it("aucune promesse d'avantage fiscal, d'exclusivité ou de déduction", () => {
    expect(text).not.toMatch(/fiscal|déduction|déductible|exonér|exclusivité|reçu fiscal/i);
  });
  it("les partenaires de 2026 ne sont pas affichés (accord écrit non reçu)", () => {
    for (const nom of [
      "EDAU",
      "Globaline",
      "Perenco",
      "Citronnelle",
      "ILOGS",
      "Congo Plast",
      "Be Green",
      "Suki",
      "Franzland",
      "ISTC",
      "UCAC",
    ]) {
      expect(text, nom).not.toContain(nom);
    }
    expect(text).not.toMatch(/ils nous ont soutenus/i);
  });
  it("les éléments « à confirmer » ne sont pas affichés", () => {
    expect(text).not.toMatch(/matinée sportive|marche sportive/i);
    expect(text).not.toMatch(/nos valeurs/i);
    expect(text).not.toMatch(/8 novembre|Depuis fin 2026|Du bilan à l'action/);
    expect(text).not.toMatch(/mairie/i);
    expect(text).not.toMatch(/gratuit|entrée libre/i);
    expect(content.FAQ.some((f) => /gratuit|prix/i.test(f.q))).toBe(false);
  });
  it("aucune activité envisagée n'est présentée comme déjà réalisée", () => {
    for (const r of content.REALISATIONS.filter((x) => x.confirme)) {
      expect(r.quand, r.id).toMatch(/2026/);
    }
    for (const e of content.EVENEMENTS) expect(e.debut >= "2027-01-01", e.id).toBe(true);
  });
  it("le dossier de la mairie reste masqué tant que l'équipe n'a pas confirmé", () => {
    const m = content.REALISATIONS.find((r) => r.id === "dossier-mairie")!;
    expect(m.confirme).toBe(false);
  });
});

describe("pas de partenariat ni de sponsoring (dossiers déjà déposés)", () => {
  it("aucun appel à devenir partenaire ni à sponsoriser", () => {
    expect(allText()).not.toMatch(
      /devenir partenaire|dossier de sponsoring|FCFA|Bronze|Diamant|Soutenir le chantier/i,
    );
    expect(NAV.map((n) => n.href)).not.toContain("/partenaires");
  });
  it("le code des pages et des composants ne renvoie plus vers /partenaires", () => {
    expect(pageSources()).not.toMatch(/\/partenaires|Devenir partenaire/);
  });
  it("le formulaire ne propose plus « partenariat »", () => {
    expect(content.INTERETS.map((i) => i.value)).not.toContain("partenariat");
  });
});

describe("contacts et réseaux : rien d'inventé", () => {
  it("coordonnées officielles", () => {
    expect(CONTACT.email).toBe("fortuneemadzouka@gmail.com");
    expect(CONTACT.telephones.map((t) => t.label)).toEqual(["+242 06 150 31 84", "04 438 44 62"]);
    expect(CONTACT.tiktok.url).toBe("https://www.tiktok.com/@forge.afrik4");
  });
  it("Facebook sans adresse confirmée ne fabrique aucun lien ; Instagram n'est pas affiché", () => {
    const fb: string = CONTACT.facebook.url;
    expect(fb === "" || fb.startsWith("https://")).toBe(true);
    expect(CONTACT.instagram).toBeNull();
  });
  it("liens WhatsApp et e-mail bien formés", () => {
    expect(whatsappLink("Bonjour é")).toBe("https://wa.me/242061503184?text=Bonjour%20%C3%A9");
    expect(mailtoLink("Sujet test", "Corps")).toBe(
      "mailto:fortuneemadzouka@gmail.com?subject=Sujet%20test&body=Corps",
    );
  });
});

describe("navigation et formulaire", () => {
  it("le menu a les quatre pages prévues", () => {
    expect(NAV.map((n) => n.label)).toEqual(["Accueil", "Qui sommes-nous", "Programme", "Contact"]);
  });
  it("les boutons de participation pointent vers un intérêt connu du formulaire", () => {
    const valeurs = new Set<string>(content.INTERETS.map((i) => i.value));
    for (const p of content.PARTICIPER) expect(valeurs.has(p.interet), p.id).toBe(true);
    for (const e of content.EVENEMENTS) {
      const m = e.bouton!.href.match(/interet=([a-z-]+)/);
      expect(valeurs.has(m![1]!), e.id).toBe(true);
    }
  });
  it("le message préparé reprend les champs saisis", () => {
    const fd = new FormData();
    fd.set("nom", "Awa");
    fd.set("contact", "06 000 00 00");
    fd.set("profil", "etudiant");
    fd.append("interet", "marche");
    fd.append("interet", "benevole");
    fd.set("message", "Je veux aider.");
    const { subject, body } = buildMessage(fd);
    expect(subject).toContain("Awa");
    expect(body).toContain("Je suis : Étudiant");
    expect(body).toContain("La marche culturelle, Devenir bénévole");
    expect(body).toContain("Je veux aider.");
    expect(body).not.toContain("Organisation");
  });
});

describe("contraste (WCAG AA)", () => {
  const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a: string, b: string) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m) as [number, number];
    return (x + 0.05) / (y + 0.05);
  };
  const GREEN = "#1b3409";
  const ORANGE = "#e8620a";
  const ORANGE_TEXT = "#a63e04";
  const CREAM = "#f6f1e4";
  const WHITE = "#ffffff";
  it("texte courant : vert sur crème et sur blanc, crème sur vert (≥ 4,5)", () => {
    expect(ratio(GREEN, CREAM)).toBeGreaterThan(4.5);
    expect(ratio(GREEN, WHITE)).toBeGreaterThan(4.5);
    expect(ratio(CREAM, GREEN)).toBeGreaterThan(4.5);
  });
  it("petit texte orange : l'orange foncé est lisible sur crème et sur blanc (≥ 4,5)", () => {
    expect(ratio(ORANGE_TEXT, CREAM)).toBeGreaterThan(4.5);
    expect(ratio(ORANGE_TEXT, WHITE)).toBeGreaterThan(4.5);
  });
  it("l'orange officiel n'est utilisé qu'en grand texte (≥ 3) : sur crème et sur vert", () => {
    expect(ratio(ORANGE, CREAM)).toBeGreaterThan(3);
    expect(ratio(ORANGE, GREEN)).toBeGreaterThan(3);
    // …et ne convient PAS au petit texte : garde-fou pour ne pas l'y utiliser.
    expect(ratio(ORANGE, CREAM)).toBeLessThan(4.5);
  });
});
