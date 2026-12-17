"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import type { NavItem } from "@/site/config";

export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Menu ouvert : on bloque le défilement de la page, Échap le ferme, le focus va sur « Fermer ».
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="s-header">
      <a
        href="#contenu"
        className="sr-only z-50 rounded-lg bg-[#1b3409] px-4 py-2 text-[#f6f1e4] focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <nav
        aria-label="Navigation principale"
        className="s-glass s-in mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 rounded-full pr-2 pl-2.5"
      >
        <Link
          href="/"
          className="flex min-h-12 items-center gap-2.5 rounded-full pr-2"
          aria-label="Forge Afri'K, accueil"
        >
          <span className="grid size-11 place-items-center rounded-full bg-white p-1.5 shadow-[0_2px_8px_rgb(27_52_9/0.15)]">
            <Logo variant="mark" priority />
          </span>
          <span className="s-title hidden text-xl sm:block">Forge Afri&apos;K</span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className="s-nav-link"
                aria-current={current(n.href) ? "page" : undefined}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href="/partenaires"
            className="s-btn s-btn-primary !min-h-11 !px-4 !py-2 text-sm sm:!px-5"
          >
            Devenir partenaire
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-mobile"
          className="s-menu-panel on-dark"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between">
            <span className="s-title text-xl">Forge Afri&apos;K</span>
            <button
              ref={closeRef}
              type="button"
              className="grid size-12 place-items-center rounded-full border border-[#f6f1e4]/30"
              aria-label="Fermer le menu"
              onClick={() => setOpen(false)}
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>
          <ul className="mt-6 flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="s-menu-link"
                  aria-current={current(n.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                  <ArrowRight aria-hidden className="size-5 opacity-60" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/partenaires"
            className="s-btn s-btn-cream mt-auto"
            onClick={() => setOpen(false)}
          >
            Devenir partenaire
          </Link>
        </div>
      )}
    </header>
  );
}
