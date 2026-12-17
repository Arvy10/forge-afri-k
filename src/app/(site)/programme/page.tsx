import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Photo, photoUrl } from "@/components/site/Photo";
import { R, Reserve } from "@/components/site/Section";
import {
  EVENEMENTS,
  INTRO_PROGRAMME,
  REUNION_AMBASSADEURS,
  REUNION_DIMANCHE_PAGE,
} from "@/site/content";

export const metadata: Metadata = {
  title: "Programme 2026-2027",
  description:
    "Quatre rendez-vous en 2027 : marche culturelle à Pointe-Noire, To Tonga et Sommet à Brazzaville, et une salle de classe construite en 7 jours.",
  alternates: { canonical: "/programme" },
};

/** Légendes neutres : une photo passée n'est jamais présentée comme l'événement à venir. */
const LEGENDES: Record<string, { alt: string; legende: string }> = {
  marche: {
    alt: "Des membres de l'équipe devant la gare centrale du CFCO, à Pointe-Noire",
    legende: "L'équipe devant la gare centrale du CFCO, à Pointe-Noire.",
  },
};

export default function ProgrammePage() {
  return (
    <>
      <PageHero
        eyebrow="Programme 2026-2027"
        title={
          <>
            Quatre <span className="whitespace-nowrap">rendez-vous</span>, de la marche au Sommet.
          </>
        }
      >
        <p>{INTRO_PROGRAMME}</p>
      </PageHero>

      <section className="s-section !pt-4">
        <div className="s-wrap grid gap-8">
          {EVENEMENTS.map((e, n) => {
            const hasPhoto = photoUrl(e.id) !== null;
            return (
              <R key={e.id} as="article">
                <div
                  id={e.id}
                  className={`s-card grid scroll-mt-24 gap-7 !p-6 md:!p-9 ${hasPhoto ? "lg:grid-cols-[1.2fr_1fr] lg:gap-12" : ""} ${e.id === "salle-de-classe" ? "!border-2 !border-[#1b3409]" : ""}`}
                >
                  <div className="grid content-start gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="s-title text-6xl text-[#e8620a] md:text-7xl" aria-hidden>
                        {e.numero}
                      </span>
                      {e.id === "salle-de-classe" && (
                        <span className="rounded-full bg-[#1b3409] px-3.5 py-1 text-sm font-bold text-[#f6f1e4]">
                          Événement principal
                        </span>
                      )}
                    </div>
                    <h2 className="s-title s-h2">{e.titre}</h2>
                    <p className="flex flex-wrap gap-x-6 gap-y-1 font-bold">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays aria-hidden className="size-5" /> {e.quand}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin aria-hidden className="size-5" /> {e.lieu}
                      </span>
                    </p>
                    <p className="s-lead">{e.resume}</p>
                    <ul className="grid gap-2.5">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-[0.7rem] size-2 shrink-0 rounded-full bg-[#e8620a]"
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    {e.reserve && <Reserve>{e.reserve}</Reserve>}
                    {e.bouton && (
                      <p className="mt-2">
                        <Link href={e.bouton.href} className="s-btn s-btn-primary">
                          {e.bouton.label} <ArrowRight aria-hidden className="size-5" />
                        </Link>
                      </p>
                    )}
                  </div>
                  {hasPhoto && (
                    <figure className={`self-start ${n % 2 ? "lg:order-first" : ""}`}>
                      <Photo
                        slot={e.id}
                        alt={LEGENDES[e.id]?.alt ?? e.titre}
                        className={
                          e.id === "marche"
                            ? "mx-auto aspect-[4/5] max-w-sm lg:max-w-none"
                            : "aspect-[4/3]"
                        }
                        empty={false}
                      />
                      {LEGENDES[e.id] && (
                        <figcaption className="s-muted mt-2 text-sm">
                          {LEGENDES[e.id]!.legende}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </R>
            );
          })}
        </div>
      </section>

      <section className="s-section s-white">
        <div className="s-wrap grid gap-8 md:grid-cols-2">
          <R>
            <article className="s-card h-full !bg-[#f6f1e4]">
              <Photo
                slot="reunion"
                alt="Une réunion d'équipe de Forge Afri'K autour de tables en U"
                className="mb-6 aspect-[16/9]"
                empty={false}
              />
              <p className="s-eyebrow mb-3">{REUNION_DIMANCHE_PAGE.sous}</p>
              <h2 className="s-title text-3xl">{REUNION_DIMANCHE_PAGE.titre}</h2>
              <p className="mt-3">{REUNION_DIMANCHE_PAGE.texte}</p>
              <p className="mt-3 inline-flex items-center gap-2 font-bold">
                <MapPin aria-hidden className="size-5" /> {REUNION_DIMANCHE_PAGE.lieu}
              </p>
              <p className="mt-5">
                <Link href="/contact#formulaire" className="s-btn s-btn-primary">
                  Je viens un dimanche
                </Link>
              </p>
            </article>
          </R>
          <R d={1}>
            <article className="s-card h-full !bg-[#f6f1e4]">
              <p className="s-eyebrow mb-3">Coordination</p>
              <h2 className="s-title text-3xl">{REUNION_AMBASSADEURS.titre}</h2>
              <p className="mt-3">{REUNION_AMBASSADEURS.texte}</p>
              <p className="mt-5">
                <Link href="/contact?interet=ambassadeur#formulaire" className="s-btn s-btn-ghost">
                  Devenir ambassadeur
                </Link>
              </p>
            </article>
          </R>
        </div>
      </section>
    </>
  );
}
