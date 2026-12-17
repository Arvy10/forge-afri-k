import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LogoPlate } from "@/components/ui/Logo";
import { CONTACT, SITE, type NavItem } from "@/site/config";
import { ShareBar } from "./ShareBar";
import { SocialLinks } from "./Social";

export function SiteFooter({ nav }: { nav: NavItem[] }) {
  return (
    <footer className="s-dark on-dark">
      <div className="s-wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1.4fr]">
        <div className="max-w-xs">
          <LogoPlate variant="full" className="w-56" />
          <p className="s-title mt-5 text-xl leading-snug">{SITE.devise}</p>
          <p className="mt-3 text-sm opacity-80">Former · Construire · Rassembler</p>
        </div>

        <nav aria-label="Pied de page">
          <p className="s-eyebrow mb-4">Le site</p>
          <ul className="grid gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="inline-flex min-h-11 items-center font-semibold hover:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="s-eyebrow mb-4">Nous joindre</p>
          <ul className="grid gap-2 text-[0.98rem]">
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-1 size-5 shrink-0" />
              <span className="grid">
                {CONTACT.telephones.map((t) => (
                  <a
                    key={t.tel}
                    href={`tel:${t.tel}`}
                    className="font-semibold whitespace-nowrap hover:underline"
                  >
                    {t.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-1 size-5 shrink-0" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-[0.95rem] font-semibold [overflow-wrap:anywhere] hover:underline"
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0" />
              <span>{CONTACT.reunions}</span>
            </li>
          </ul>
          <p className="s-eyebrow mt-7 mb-3">Suivez-nous</p>
          <SocialLinks tone="dark" />
        </div>
      </div>

      <div className="border-t border-[#f6f1e4]/15">
        <div className="s-wrap flex flex-col gap-5 py-6 text-sm">
          <ShareBar />
          <div className="flex flex-col gap-1 opacity-85 sm:flex-row sm:justify-between">
            <p>Forge Afri&apos;K · {CONTACT.pays}</p>
            <p>© 2026 Forge Afri&apos;K</p>
          </div>
          {process.env.ESPACE_EQUIPE === "1" && (
            <Link href="/acces" className="w-fit text-xs underline opacity-70 hover:opacity-100">
              Espace équipe
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
