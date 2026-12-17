import type { Metadata } from "next";
import Link from "next/link";
import { Check, Coins, Package, Wrench } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { R, SectionHead } from "@/components/site/Section";
import { mailtoLink } from "@/site/config";
import {
  ETAPES,
  formatFcfa,
  FORMULES,
  LEVIERS,
  POUR_TOUS,
  POURQUOI_PARTENAIRE,
  SOUTIEN_POSSIBLE,
} from "@/site/content";

export const metadata: Metadata = {
  title: "Devenir partenaire",
  description:
    "Soutenez la formation des jeunes et la construction d'une salle de classe rurale : quatre formules de partenariat, de Bronze à Diamant.",
  alternates: { canonical: "/partenaires" },
};

const LEVIER_ICONES = { financier: Coins, nature: Package, technique: Wrench } as const;

export default function PartenairesPage() {
  const dossier = mailtoLink(
    "Demande du dossier de sponsoring Forge Afri'K",
    "Bonjour, je souhaite recevoir le dossier de sponsoring et de partenariat 2026-2027.",
  );
  return (
    <>
      <PageHero eyebrow="Devenir partenaire" title="S'associer à une initiative porteuse d'avenir.">
        <p>{POURQUOI_PARTENAIRE.intro}</p>
      </PageHero>

      <section className="s-section !pt-4">
        <div className="s-wrap grid gap-5 md:grid-cols-2">
          {POURQUOI_PARTENAIRE.raisons.map((r, n) => (
            <R key={r.titre} d={n}>
              <article className="s-card s-card-hover h-full">
                <h2 className="s-h3">{r.titre}</h2>
                <p className="s-muted mt-2">{r.texte}</p>
              </article>
            </R>
          ))}
        </div>
      </section>

      <section className="s-section s-dark on-dark">
        <div className="s-wrap grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <R>
            <h2 className="s-title s-h2">{SOUTIEN_POSSIBLE.titre}</h2>
            <p className="s-lead mt-5 opacity-90">{SOUTIEN_POSSIBLE.suivi}</p>
          </R>
          <ul className="grid gap-3">
            {SOUTIEN_POSSIBLE.phrases.map((p, n) => (
              <R as="li" key={p} d={n}>
                <span className="s-title flex items-center gap-4 border-t border-[#f6f1e4]/25 py-4 text-2xl md:text-3xl">
                  <span aria-hidden className="size-3 rounded-full bg-[#e8620a]" />
                  {p}
                </span>
              </R>
            ))}
          </ul>
        </div>
      </section>

      <section className="s-section">
        <div className="s-wrap">
          <SectionHead eyebrow="Trois leviers" title="Trois façons de collaborer." />
          <ul className="grid gap-5 md:grid-cols-3">
            {LEVIERS.map((l, n) => {
              const Icon = LEVIER_ICONES[l.id];
              return (
                <R as="li" key={l.id} d={n}>
                  <article className="s-card s-card-hover h-full">
                    <span className="s-icon">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="s-h3 mt-5">{l.titre}</h3>
                    <p className="s-muted mt-2">{l.texte}</p>
                  </article>
                </R>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="formules" className="s-section s-white scroll-mt-24">
        <div className="s-wrap">
          <SectionHead eyebrow="Les quatre formules" title="Choisissez votre niveau d'engagement.">
            Chaque formule comprend celle qui la précède.
          </SectionHead>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FORMULES.map((f, n) => (
              <R as="li" key={f.id} d={n}>
                <article
                  className={`s-card s-card-hover flex h-full flex-col ${f.id === "diamant" ? "!border-2 !border-[#1b3409]" : ""}`}
                >
                  <p className="s-eyebrow">{f.nom}</p>
                  <p className="s-title mt-3 text-2xl whitespace-nowrap">{formatFcfa(f.montant)}</p>
                  <p className="s-muted mt-1 font-semibold">{f.accroche}</p>
                  <ul className="mt-5 grid gap-2.5">
                    {f.herite && (
                      <li className="font-bold">+ Tout ce que comprend la formule {f.herite}</li>
                    )}
                    {f.inclut.map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-[#1b3409]" />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </R>
            ))}
          </ol>
          <R className="mt-10 rounded-2xl bg-[#f6f1e4] p-6 md:p-8">
            <h3 className="s-title text-2xl">{POUR_TOUS.titre}</h3>
            <ul className="mt-4 grid gap-2.5 md:grid-cols-2">
              {POUR_TOUS.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check aria-hidden className="mt-1 size-4 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </R>
        </div>
      </section>

      <section className="s-section">
        <div className="s-wrap">
          <SectionHead eyebrow="Comment ça se passe" title="Trois étapes simples." />
          <ol className="grid gap-5 md:grid-cols-3">
            {ETAPES.map((e, n) => (
              <R as="li" key={e.titre} d={n}>
                <article className="s-card h-full">
                  <span className="s-title text-5xl text-[#e8620a]" aria-hidden>
                    {n + 1}
                  </span>
                  <h3 className="s-h3 mt-2">{e.titre}</h3>
                  <p className="s-muted mt-1.5">{e.texte}</p>
                </article>
              </R>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-section s-dark on-dark text-center">
        <R className="s-wrap grid justify-items-center gap-6">
          <h2 className="s-title s-h2 max-w-3xl">Parlons de votre soutien.</h2>
          <p className="s-lead opacity-90">
            Écrivez-nous : nous vous présentons le programme et nous choisissons ensemble la formule
            qui vous convient.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={dossier} className="s-btn s-btn-cream">
              Demander le dossier de sponsoring
            </a>
            <Link
              href="/contact?interet=partenariat#formulaire"
              className="s-btn s-btn-ghost-cream"
            >
              Nous écrire
            </Link>
          </div>
        </R>
      </section>
    </>
  );
}
