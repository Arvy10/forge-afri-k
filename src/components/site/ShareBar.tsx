"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { SITE } from "@/site/config";

/** Partager la page en cours : WhatsApp, Facebook, ou copier le lien. */
export function ShareBar() {
  const pathname = usePathname();
  const url = `${SITE.url}${pathname === "/" ? "" : pathname}`;
  const text = `Forge Afri'K — ${SITE.devise}`;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const item =
    "inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-[#f6f1e4] transition-colors hover:bg-[#f6f1e4] hover:text-[#1b3409]";

  async function copy() {
    try {
      if (navigator.share) {
        await navigator.share({ title: SITE.name, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      /* partage annulé : rien à faire */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="flex items-center gap-2 text-sm font-semibold">
        <Share2 aria-hidden className="size-4" />
        <span className="sr-only sm:not-sr-only">Partager</span>
      </span>
      <a className={item} href={whatsapp} target="_blank" rel="noopener noreferrer">
        WhatsApp<span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
      </a>
      <a className={item} href={facebook} target="_blank" rel="noopener noreferrer">
        Facebook<span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
      </a>
      <button type="button" className={item} onClick={copy}>
        {copied ? (
          <Check aria-hidden className="size-4" />
        ) : (
          <Link2 aria-hidden className="size-4" />
        )}
        {copied ? "Lien copié" : "Copier le lien"}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Lien copié" : ""}
      </span>
    </div>
  );
}
