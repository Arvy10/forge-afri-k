import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ACTUALITES } from "@/site/actualites";
import { NAV, SITE } from "@/site/config";
import "./site.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.titre, template: "%s · Forge Afri'K" },
  description: SITE.description,
  keywords: [...SITE.mots],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    title: SITE.titre,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: "/brand/logo.webp", width: 511, height: 247, alt: SITE.name }],
  },
  twitter: { card: "summary", title: SITE.titre, description: SITE.description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e4",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  // La rubrique Actualités n'existe dans le menu que lorsqu'il y a de vraies actualités.
  const nav = ACTUALITES.length > 0 ? [...NAV, { href: "/actualites", label: "Actualités" }] : NAV;
  return (
    <div className={`site ${fraunces.variable} ${dmSans.variable}`}>
      <SiteHeader nav={nav} />
      {children}
      <SiteFooter nav={nav} />
    </div>
  );
}
