import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// Le site vitrine (groupe « (site) ») définit son propre titre et reste indexable ;
// l'espace équipe pose « noindex » dans ses propres mises en page.
export const metadata: Metadata = {
  title: { default: "Forge Afri'K", template: "%s · Forge Afri'K" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e4",
};

/**
 * Thème de l'espace équipe : clair par défaut ; le sombre n'est actif que si la personne l'a choisi
 * (cookie « theme »). Lu côté navigateur pour que les pages publiques restent statiques et rapides.
 */
const THEME_SCRIPT = `try{if(/(?:^|; )theme=dark(?:;|$)/.test(document.cookie))document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
