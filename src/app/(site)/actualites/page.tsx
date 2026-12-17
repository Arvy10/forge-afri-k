import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { Photo, photoUrl } from "@/components/site/Photo";
import { R } from "@/components/site/Section";
import { ACTUALITES } from "@/site/actualites";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Les nouvelles de Forge Afri'K : annonces, retours sur les activités, appels à participation.",
  alternates: { canonical: "/actualites" },
};

const format = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

/** Page visible seulement quand il y a de vraies actualités (voir src/site/actualites.ts). */
export default function ActualitesPage() {
  if (ACTUALITES.length === 0) notFound();
  return (
    <>
      <PageHero eyebrow="Actualités" title="Les nouvelles de Forge Afri'K." />
      <section className="s-section !pt-4">
        <ul className="s-wrap grid gap-6">
          {ACTUALITES.map((a, n) => (
            <R as="li" key={a.date + a.titre} d={0}>
              <article
                className={`s-card grid gap-5 ${a.photo && photoUrl(a.photo) ? "md:grid-cols-[1fr_1.2fr]" : ""}`}
              >
                {a.photo && photoUrl(a.photo) && (
                  <Photo
                    slot={a.photo}
                    alt={a.titre}
                    className={`aspect-[4/3] ${n % 2 ? "md:order-2" : ""}`}
                    empty={false}
                  />
                )}
                <div className="grid content-center gap-2">
                  <p className="text-sm font-bold uppercase">{format(a.date)}</p>
                  <h2 className="s-title text-2xl md:text-3xl">{a.titre}</h2>
                  <p className="s-muted">{a.texte}</p>
                  {a.lien && (
                    <p>
                      <a
                        href={a.lien}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline"
                      >
                        Voir la publication
                      </a>
                    </p>
                  )}
                </div>
              </article>
            </R>
          ))}
        </ul>
      </section>
    </>
  );
}
