import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FlaskConical,
  GraduationCap,
  Landmark,
  School,
  Users,
} from "lucide-react";
import { Galerie, listGalerie } from "@/components/site/Galerie";
import { PageHero } from "@/components/site/PageHero";
import { Photo, photoUrl } from "@/components/site/Photo";
import { R, SectionHead } from "@/components/site/Section";
import {
  APPROCHE,
  COMMUNAUTE,
  DOMAINES,
  MISSION,
  NOTE_PRESENCES,
  ORIGINE,
  PILIERS,
  POLES,
  PORTEUSE,
  PRESENTATION,
  PRESSE,
  REALISATIONS,
  VISION,
} from "@/site/content";

export const metadata: Metadata = {
  title: "Qui sommes-nous",
  description:
    "Vision, mission, histoire, réalisations et équipe de Forge Afri'K, programme de formation, d'innovation et d'action en République du Congo.",
  alternates: { canonical: "/qui-sommes-nous" },
};

const DOMAINE_ICONES = {
  building: Building2,
  school: School,
  landmark: Landmark,
  flask: FlaskConical,
  graduation: GraduationCap,
  users: Users,
} as const;

export default function QuiSommesNousPage() {
  const realisations = REALISATIONS.filter((r) => r.confirme);
  const galerie = listGalerie();
  const hasPorteuse = photoUrl("porteuse") !== null;
  const hasEquipe = photoUrl("equipe") !== null;
  return (
    <>
      <PageHero
        eyebrow="Qui sommes-nous"
        title="Un programme pour former, construire et rassembler."
      >
        <p>{PRESENTATION}</p>
      </PageHero>

      {/* Vision et mission */}
      <section className="s-section !pt-4">
        <div className="s-wrap grid gap-5 md:grid-cols-2">
          <R>
            <article className="s-card h-full">
              <p className="s-eyebrow mb-3">Notre vision</p>
              <p className="s-title text-2xl leading-snug md:text-[1.7rem]">{VISION}</p>
            </article>
          </R>
          <R d={1}>
            <article className="s-card s-dark on-dark h-full !border-[#1b3409]">
              <p className="s-eyebrow mb-3">Notre mission</p>
              <p className="s-title text-2xl leading-snug md:text-[1.7rem]">{MISSION}</p>
            </article>
          </R>
        </div>
      </section>

      {/* Piliers */}
      <section className="s-section !pt-4">
        <div className="s-wrap">
          <SectionHead eyebrow="Nos trois piliers" title="Ce que nous faisons, concrètement." />
          <ol className="grid gap-5 md:grid-cols-3">
            {PILIERS.map((p, n) => (
              <R as="li" key={p.id} d={n}>
                <article className="s-card s-card-hover h-full">
                  <span className="s-title text-5xl text-[#e8620a]">{n + 1}</span>
                  <h3 className="s-h3 mt-2">{p.titre}</h3>
                  <p className="s-muted mt-2">{p.detail}</p>
                </article>
              </R>
            ))}
          </ol>
        </div>
      </section>

      {/* Histoire */}
      <section className="s-section s-white">
        <div className="s-wrap grid items-start gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <R>
            <p className="s-eyebrow mb-4">Notre histoire</p>
            <h2 className="s-title s-h2">{ORIGINE.titre}</h2>
            <div className="mt-6 grid gap-4 text-lg">
              {ORIGINE.paragraphes.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </R>
          <R d={2}>
            <figure className="grid gap-4">
              {hasPorteuse && (
                <Photo
                  slot="porteuse"
                  alt={PORTEUSE.nom}
                  className="aspect-[4/5] [&_img]:object-[50%_25%]"
                  sizes="(min-width: 1024px) 400px, 100vw"
                />
              )}
              <figcaption className="s-card">
                <p className="s-eyebrow mb-2">La porteuse du programme</p>
                <p className="s-title text-2xl">{PORTEUSE.nom}</p>
                <p className="s-muted mt-1">{PORTEUSE.role}</p>
              </figcaption>
            </figure>
          </R>
        </div>
      </section>

      {/* Réalisations */}
      <section id="realisations" className="s-section scroll-mt-24">
        <div className="s-wrap">
          <SectionHead eyebrow="Nos réalisations" title="Ce que nous avons déjà entrepris.">
            Des actions réelles, menées sur le terrain depuis mai 2026.
          </SectionHead>
          <ol className="grid gap-6">
            {realisations.map((r, n) => {
              const hasPhoto = r.photo ? photoUrl(r.photo) !== null : false;
              return (
                <R as="li" key={r.id} d={0}>
                  <article
                    className={`s-card grid gap-6 !p-6 md:!p-8 ${hasPhoto ? "md:grid-cols-[1fr_1.1fr]" : ""}`}
                  >
                    {hasPhoto && r.photo && (
                      <Photo
                        slot={r.photo}
                        alt={r.titre}
                        className={`aspect-[4/3] ${n % 2 ? "md:order-2" : ""}`}
                        sizes="(min-width: 768px) 460px, 100vw"
                        empty={false}
                      />
                    )}
                    <div className="grid content-center gap-3">
                      <p className="text-sm font-bold tracking-wide uppercase">
                        {r.quand}
                        {r.lieu ? ` · ${r.lieu}` : ""}
                      </p>
                      <h3 className="s-title text-2xl md:text-3xl">{r.titre}</h3>
                      <p className="s-muted">{r.texte}</p>
                      {r.resultats && (
                        <ul className="mt-1 flex flex-wrap gap-2">
                          {r.resultats.map((x) => (
                            <li
                              key={x}
                              className="rounded-full bg-[#1b3409] px-3.5 py-1.5 text-sm font-semibold text-[#f6f1e4]"
                            >
                              {x}
                            </li>
                          ))}
                        </ul>
                      )}
                      {r.resultats && <p className="s-muted text-sm">{NOTE_PRESENCES}</p>}
                    </div>
                  </article>
                </R>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Domaines d'action */}
      <section className="s-section s-white">
        <div className="s-wrap">
          <SectionHead
            eyebrow="Nos domaines d'action"
            title="Six sujets sur lesquels nous agissons."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOMAINES.map((x, n) => {
              const Icon = DOMAINE_ICONES[x.icone];
              return (
                <R as="li" key={x.id} d={n % 3}>
                  <article className="s-card s-card-hover h-full !p-5">
                    <span className="s-icon">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="s-h3 mt-4">{x.titre}</h3>
                    <p className="s-muted mt-2 text-[0.98rem]">{x.texte}</p>
                  </article>
                </R>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Approche */}
      <section className="s-section">
        <div className="s-wrap">
          <SectionHead eyebrow="Notre approche" title={APPROCHE.titre}>
            {APPROCHE.intro}
          </SectionHead>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {APPROCHE.etapes.map((e, n) => (
              <R as="li" key={e.titre} d={n % 3}>
                <article className="s-card h-full !p-5">
                  <span
                    className="grid size-10 place-items-center rounded-full bg-[#e8620a] font-bold text-[#1b3409]"
                    aria-hidden
                  >
                    {n + 1}
                  </span>
                  <h3 className="s-h3 mt-4">{e.titre}</h3>
                  <p className="s-muted mt-1.5">{e.texte}</p>
                </article>
              </R>
            ))}
          </ol>
        </div>
      </section>

      {/* Communauté et pôles */}
      <section className="s-section s-dark on-dark">
        <div className="s-wrap">
          <R className="mb-10 max-w-3xl md:mb-14">
            <p className="s-eyebrow mb-4">Notre communauté</p>
            <h2 className="s-title s-h2">{COMMUNAUTE.titre}</h2>
            <p className="s-lead mt-5 opacity-90">{COMMUNAUTE.intro}</p>
          </R>
          {hasEquipe && (
            <R className="mb-10">
              <Photo
                slot="equipe"
                alt="L'équipe de Forge Afri'K"
                className="aspect-[5/4] sm:aspect-[16/9] [&_img]:object-[50%_28%]"
                sizes="(min-width: 1024px) 1100px, 100vw"
              />
            </R>
          )}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMUNAUTE.groupes.map((g, n) => (
              <R as="li" key={g.titre} d={n % 3}>
                <article className="h-full rounded-2xl border border-[#f6f1e4]/20 p-5">
                  <h3 className="s-h3">{g.titre}</h3>
                  <p className="mt-2 opacity-85">{g.texte}</p>
                </article>
              </R>
            ))}
          </ul>

          <R className="mt-14">
            <h3 className="s-title text-3xl">Six pôles, une seule équipe</h3>
            <p className="mt-2 opacity-85">Un ambassadeur par pôle.</p>
          </R>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {POLES.map((p, n) => (
              <R as="li" key={p.nom} d={n % 2} className="border-t border-[#f6f1e4]/20 py-4">
                <p className="s-title text-xl">{p.nom}</p>
                <p className="mt-1 opacity-85">{p.role}</p>
              </R>
            ))}
          </ul>
        </div>
      </section>

      {/* Galerie : seulement s'il y a de vraies photos */}
      {galerie.length > 0 && (
        <section id="galerie" className="s-section scroll-mt-24">
          <div className="s-wrap">
            <SectionHead eyebrow="En images" title="Les moments forts de Forge Afri'K." />
            <Galerie items={galerie} />
          </div>
        </section>
      )}

      {/* Presse */}
      <section className="s-section s-white">
        <div className="s-wrap grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <R>
            <p className="s-eyebrow mb-3">Presse et sources</p>
            <h2 className="s-title s-h2">On en a parlé.</h2>
          </R>
          <R d={1}>
            <ul className="grid gap-3">
              {PRESSE.map((x) => (
                <li key={x} className="border-b border-[#d9d2ba] pb-3 text-lg">
                  {x}
                </li>
              ))}
            </ul>
          </R>
        </div>
      </section>

      <section className="s-section text-center">
        <R className="s-wrap grid justify-items-center gap-6">
          <h2 className="s-title s-h2 max-w-3xl">Rejoignez la communauté Forge Afri&apos;K.</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?interet=equipe#formulaire" className="s-btn s-btn-primary">
              Nous rejoindre <ArrowRight aria-hidden className="size-5" />
            </Link>
            <Link href="/programme" className="s-btn s-btn-ghost">
              Voir le programme
            </Link>
          </div>
        </R>
      </section>
    </>
  );
}
