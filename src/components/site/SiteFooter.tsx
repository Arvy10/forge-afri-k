import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CONTACT, SITE, type NavItem } from "@/site/config";
import { ShareBar } from "./ShareBar";
import { SocialLinks } from "./Social";

/** Pied de page volontairement léger : l'essentiel sur deux lignes. */
export function SiteFooter({ nav }: { nav: NavItem[] }) {
  return (
    <footer className="s-dark on-dark">
      <div className="s-wrap grid gap-6 py-8 md:grid-cols-[1.2fr_auto] md:items-center">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white p-2">
            <Logo variant="mark" />
          </span>
          <div>
            <p className="font-bold">Forge Afri&apos;K</p>
            <p className="max-w-sm text-sm opacity-85">{SITE.devise}</p>
          </div>
        </div>
        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap gap-x-1 md:justify-end">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="inline-flex min-h-11 items-center px-2.5 text-[0.95rem] font-semibold hover:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="s-wrap grid gap-4 border-t border-[#f6f1e4]/15 py-5 md:grid-cols-[1fr_auto] md:items-center">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.95rem]">
          {CONTACT.telephones.map((t) => (
            <li key={t.tel}>
              <a
                href={`tel:${t.tel}`}
                className="inline-flex min-h-11 items-center gap-2 font-semibold whitespace-nowrap hover:underline"
              >
                <Phone aria-hidden className="size-4" />
                {t.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex min-h-11 items-center gap-2 font-semibold [overflow-wrap:anywhere] hover:underline"
            >
              <Mail aria-hidden className="size-4 shrink-0" />
              {CONTACT.email}
            </a>
          </li>
        </ul>
        <SocialLinks tone="dark" compact />
      </div>

      <div className="border-t border-[#f6f1e4]/15">
        <div className="s-wrap flex flex-col gap-3 py-4 text-sm md:flex-row md:items-center md:justify-between">
          <p className="opacity-85">
            © 2026 Forge Afri&apos;K · {CONTACT.pays}
            {process.env.ESPACE_EQUIPE === "1" && (
              <>
                {" · "}
                <Link href="/acces" className="underline">
                  Espace équipe
                </Link>
              </>
            )}
          </p>
          <ShareBar />
        </div>
      </div>
    </footer>
  );
}
