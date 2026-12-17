"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";
import { EVENEMENTS } from "@/site/content";

/** Date du jour à Brazzaville (AAAA-MM-JJ). */
function todayLocal(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Brazzaville" }).format(new Date());
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

const subscribe = () => () => {};

/** « Prochain rendez-vous : … dans N jours ». Calculé dans le navigateur, donc toujours à jour. */
export function NextEvent() {
  const today = useSyncExternalStore(subscribe, todayLocal, () => null);
  if (!today) return null;
  const next = EVENEMENTS.find((e) => e.fin >= today);
  if (!next) return null;
  const left = daysBetween(today, next.debut);
  const when =
    left > 1
      ? `dans ${left} jours`
      : left === 1
        ? "demain"
        : left === 0
          ? "aujourd'hui"
          : "en cours";
  return (
    <Link
      href="/programme"
      className="s-in inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-[#1b3409]/20 bg-white/70 py-1.5 pr-4 pl-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-white"
      style={{ "--d": 4 } as React.CSSProperties}
    >
      <CalendarDays aria-hidden className="size-4 shrink-0" />
      <span className="truncate">
        Prochain rendez-vous : {next.titre} · {when}
      </span>
    </Link>
  );
}
