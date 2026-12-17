import { RevealRoot } from "@/components/site/Reveal";

/** Fondu doux à chaque changement de page ; les blocs `.s-reveal` apparaissent au défilement. */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <main id="contenu" className="s-page">
      <RevealRoot />
      {children}
    </main>
  );
}
