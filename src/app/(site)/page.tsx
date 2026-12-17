import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  Hammer,
  HeartHandshake,
  Handshake,
  Lightbulb,
  Megaphone,
  Package,
  Users,
} from "lucide-react";
import { CountUp } from "@/components/site/CountUp";
import { NextEvent } from "@/components/site/NextEvent";
import { Photo, photoUrl } from "@/components/site/Photo";
import { R, Reserve, SectionHead } from "@/components/site/Section";
import { SocialLinks } from "@/components/site/Social";
import { Gear } from "@/components/ui/Gear";
import { LogoPlate } from "@/components/ui/Logo";
import { ACTUALITES } from "@/site/actualites";
import { SITE } from "@/site/config";
import {
  CHIFFRES,
  EVENEMENTS,
  MOTS_CLES,
  NOTE_PRESENCES,
  PARTICIPER,
  PILIERS,
  PRESENTATION,
  REUNION_DIMANCHE,
  VEDETTE,
} from "@/site/content";

export const metadata: Metadata = { title: { absolute: SITE.titre } };

const PILIER_ICONES = { former: GraduationCap, construire: Hammer, rassembler: Users } as const;
const PARTICIPER_ICONES = {
  communaute: Users,
  ambassadeur: Megaphone,
  activites: CalendarDays,
  competences: Lightbulb,
  benevole: HeartHandshake,
  projet: Package,
  partenaire: Handshake,
} as const;

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function HomePage() {
  const hasHero = photoUrl("hero") !== null;
  const hasReunion = photoUrl("reunion") !== null;
  return (
    <>
      {/* ---------- Bandeau principal ---------- */}
      <section className="relative isolate overflow-hidden">
        <div className="s-dots" aria-hidden />
        <Gear className="s-gear-bg -top-24 -right-40 -z-10 size-[44rem] text-[#1b3409] opacity-[0.045]" />
        <div className="s-wrap grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="grid gap-7">
            <p className="s-eyebrow s-in" style={d(0)}>
              Programme 2026-2027 · Pointe-Noire · Congo
            </p>
            <h1 className="s-title s-h1 s-in" style={d(1)}>
              Penser local, construire durable,{" "}
              <span className="s-orange">impacter l&apos;Afrique.</span>
            </h1>
            <p className="s-lead s-in" style={d(2)}>
              Forge Afri&apos;K est un programme de formation, d&apos;innovation et d&apos;action en
              République du Congo.
            </p>
            <div className="s-in flex flex-col gap-3 sm:flex-row" style={d(3)}>
              <Link href="/programme" className="s-btn s-btn-primary">
                Découvrir le programme <ArrowRight aria-hidden className="size-5" />
              </Link>
              <Link href="/partenaires" className="s-btn s-btn-ghost">
                Devenir partenaire
              </Link>
            </div>
            <NextEvent />
          </div>

          <div className="s-in relative mx-auto w-full max-w-md lg:max-w-none" style={d(2)}>
            <div
              aria-hidden
              className="absolute -right-3 -bottom-3 size-full rounded-[1.75rem] bg-[#e8620a] sm:-right-4 sm:-bottom-4"
            />
            {hasHero ? (
              <Photo
                slot="hero"
                alt="L'équipe de Forge Afri'K sur la plage"
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
                className="relative aspect-[4/5]"
              />
            ) : (
              <div className="s-photo s-photo-empty relative grid aspect-[4/5] place-items-center p-8">
                <Gear
                  spin
                  className="absolute -right-[18%] -bottom-[16%] size-[90%] text-[#f6f1e4] opacity-[0.08]"
                />
                <LogoPlate variant="full" className="relative w-full max-w-xs" priority />
              </div>
            )}
            <ul
              aria-label="Nos trois mots"
              className="s-float absolute -bottom-5 left-3 flex flex-wrap gap-2 sm:left-5"
              style={{ "--r": "-2deg" } as React.CSSProperties}
            >
              {MOTS_CLES.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-[#f6f1e4] px-4 py-2 text-sm font-bold text-[#1b3409] shadow-[0_8px_20px_-10px_rgb(27_52_9/0.6)] ring-1 ring-[#1b3409]/15"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Présentation et piliers ---------- */}
      <section className="s-section">
        <div className="s-wrap">
          <SectionHead eyebrow="Le programme" title="Former, construire, rassembler.">
            {PRESENTATION}
          </SectionHead>
          <ul className="grid gap-5 md:grid-cols-3">
            {PILIERS.map((p, n) => {
              const Icon = PILIER_ICONES[p.id as keyof typeof PILIER_ICONES];
              return (
                <R as="li" key={p.id} d={n}>
                  <article className="s-card s-card-hover h-full">
                    <span className="s-icon">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="s-h3 mt-5">{p.titre}</h3>
                    <p className="s-muted mt-2">{p.court}</p>
                  </article>
                </R>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Événement principal ---------- */}
      <section className="s-section s-dark on-dark relative overflow-hidden">
        <Gear className="s-gear-bg -bottom-48 -left-40 size-[40rem] text-[#f6f1e4] opacity-[0.05]" />
        <div className="s-wrap relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <R>
            <p className="s-eyebrow mb-4">À la une</p>
            <h2 className="s-title s-h2">{VEDETTE.titre}</h2>
            <p className="s-title mt-3 text-2xl text-[#e8620a] md:text-3xl">{VEDETTE.quand}</p>
            <p className="s-lead mt-5 opacity-90">{VEDETTE.texte}</p>
            <ul className="mt-7 grid grid-cols-3 gap-3">
              {VEDETTE.chiffres.map((c) => (
                <li key={c.label} className="rounded-2xl border border-[#f6f1e4]/20 p-3.5 sm:p-4">
                  <span className="s-title block text-3xl sm:text-4xl">
                    {c.valeur}
                    {c.unite}
                  </span>
                  <span className="mt-1 block text-[0.85rem] leading-snug opacity-85">
                    {c.label}
                  </span>
                </li>
              ))}
            </ul>
            <Reserve>{VEDETTE.reserve}</Reserve>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/programme#salle-de-classe" className="s-btn s-btn-cream">
                Voir le projet <ArrowRight aria-hidden className="size-5" />
              </Link>
              <Link href="/partenaires" className="s-btn s-btn-ghost-cream">
                Soutenir le chantier
              </Link>
            </div>
          </R>
          <R d={2}>
            <Photo
              slot="salle-de-classe"
              alt="Le projet de salle de classe rurale"
              className="aspect-[4/3] ring-1 ring-[#f6f1e4]/20"
            />
          </R>
        </div>
      </section>

      {/* ---------- Frise des quatre rendez-vous ---------- */}
      <section className="s-section">
        <div className="s-wrap">
          <SectionHead
            eyebrow="Programme 2026-2027"
            title={
              <>
                Quatre <span className="whitespace-nowrap">rendez-vous</span>, une année.
              </>
            }
          />
          <ol className="s-timeline">
            {EVENEMENTS.map((e, n) => (
              <R as="li" key={e.id} d={n} className="s-tl-item">
                <span className="s-tl-dot" aria-hidden />
                <p className="text-sm font-bold tracking-wide uppercase">{e.quand}</p>
                <h3 className="s-h3 mt-1.5">
                  <Link href={`/programme#${e.id}`} className="hover:underline">
                    {e.titre}
                  </Link>
                </h3>
                <p className="s-muted mt-1">{e.lieu}</p>
              </R>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Chiffres clés ---------- */}
      <section className="s-section s-white">
        <div className="s-wrap">
          <SectionHead eyebrow="Déjà fait" title="Ce que nous avons déjà réalisé en 2026." />
          <ul className="grid gap-5 sm:grid-cols-3">
            {CHIFFRES.map((c, n) => (
              <R as="li" key={c.label} d={n} className="border-t-4 border-[#e8620a] pt-4">
                <span className="s-title block text-6xl md:text-7xl">
                  <CountUp to={c.valeur} suffix={c.suffixe} />
                </span>
                <span className="mt-1 block text-lg">{c.label}</span>
              </R>
            ))}
          </ul>
          <p className="s-muted mt-6 text-sm">{NOTE_PRESENCES}</p>
          <p className="mt-6">
            <Link href="/qui-sommes-nous#realisations" className="s-btn s-btn-ghost">
              Voir nos réalisations <ArrowRight aria-hidden className="size-5" />
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Participer ---------- */}
      <section className="s-section">
        <div className="s-wrap">
          <SectionHead eyebrow="Participer" title="Il y a une place pour vous.">
            Étudiant, professionnel, entreprise ou institution : choisissez la façon dont vous
            voulez prendre part à Forge Afri&apos;K.
          </SectionHead>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARTICIPER.map((p, n) => {
              const Icon = PARTICIPER_ICONES[p.id as keyof typeof PARTICIPER_ICONES];
              const href = p.href ?? `/contact?interet=${p.interet}#formulaire`;
              return (
                <R as="li" key={p.id} d={n % 3}>
                  <Link
                    href={href}
                    className="s-card s-card-hover group flex h-full flex-col gap-3 !p-5"
                  >
                    <span className="s-icon">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <span className="s-h3">{p.titre}</span>
                    <span className="s-muted text-[0.98rem]">{p.texte}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 font-bold">
                      {p.href ? "En savoir plus" : "Nous écrire"}
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </R>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Réunions du dimanche ---------- */}
      <section className="s-white py-12 md:py-16">
        <R
          className={`s-wrap grid items-center gap-8 ${hasReunion ? "lg:grid-cols-[1.1fr_1fr] lg:gap-14" : "md:grid-cols-[1fr_auto]"}`}
        >
          <div>
            <p className="s-eyebrow mb-3">Chaque dimanche après-midi</p>
            <h2 className="s-title s-h2">{REUNION_DIMANCHE.titre}</h2>
            <p className="s-lead mt-4">{REUNION_DIMANCHE.texte}</p>
            <p className="mt-3 font-bold">{REUNION_DIMANCHE.lieu}</p>
            <p className="mt-6">
              <Link href="/contact#formulaire" className="s-btn s-btn-primary">
                Je viens un dimanche
              </Link>
            </p>
          </div>
          {hasReunion && (
            <Photo
              slot="reunion"
              alt="Une réunion d'équipe de Forge Afri'K autour de tables en U"
              className="aspect-[4/3]"
              empty={false}
            />
          )}
        </R>
      </section>

      {/* ---------- Actualités (seulement s'il y en a de vraies) ---------- */}
      {ACTUALITES.length > 0 && (
        <section className="s-section">
          <div className="s-wrap">
            <SectionHead eyebrow="Actualités" title="Les dernières nouvelles." />
            <ul className="grid gap-5 md:grid-cols-3">
              {ACTUALITES.slice(0, 3).map((a, n) => (
                <R as="li" key={a.date + a.titre} d={n}>
                  <article className="s-card h-full">
                    <p className="s-muted text-sm font-bold">{a.date}</p>
                    <h3 className="s-h3 mt-2">{a.titre}</h3>
                    <p className="s-muted mt-2">{a.texte}</p>
                  </article>
                </R>
              ))}
            </ul>
            <p className="mt-6">
              <Link href="/actualites" className="s-btn s-btn-ghost">
                Toutes les actualités
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* ---------- Appel final ---------- */}
      <section className="s-section s-dark on-dark relative overflow-hidden text-center">
        <Gear className="s-gear-bg top-1/2 left-1/2 size-[48rem] -translate-x-1/2 -translate-y-1/2 text-[#f6f1e4] opacity-[0.045]" />
        <R className="s-wrap relative grid justify-items-center gap-7">
          <h2 className="s-title s-h2 max-w-3xl">
            Ensemble, construisons des communautés plus fortes.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="s-btn s-btn-cream">
              Nous contacter
            </Link>
            <Link href="/partenaires" className="s-btn s-btn-ghost-cream">
              Devenir partenaire
            </Link>
          </div>
          <div className="grid justify-items-center gap-3">
            <p className="s-eyebrow">Suivez-nous</p>
            <SocialLinks tone="dark" className="justify-center" />
          </div>
        </R>
      </section>
    </>
  );
}
