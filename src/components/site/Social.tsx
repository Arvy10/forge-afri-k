import { CONTACT } from "@/site/config";
import { cn } from "@/lib/cn";

const ICON = "size-5 shrink-0";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className={ICON} fill="currentColor" aria-hidden focusable="false">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className={ICON} fill="currentColor" aria-hidden focusable="false">
      <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.9c-1.3.1-2.5-.3-3.8-1.1v5.6c0 7.2-7.8 9.4-10.9 4.3-2-3.3-.8-9 5.5-9.2v3.1c-.5.1-1 .2-1.4.4-1.3.4-2.1 1.2-1.9 2.6.4 2.6 5.1 3.4 4.7-1.7V3h3.9z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className={ICON}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
      focusable="false"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

type Entry = { key: string; label: string; icon: React.ReactNode; url: string | null };

function entries(): Entry[] {
  const list: Entry[] = [
    {
      key: "facebook",
      label: `Facebook · ${CONTACT.facebook.nom}`,
      icon: <FacebookIcon />,
      url: CONTACT.facebook.url || null,
    },
    {
      key: "tiktok",
      label: `TikTok · ${CONTACT.tiktok.nom}`,
      icon: <TikTokIcon />,
      url: CONTACT.tiktok.url,
    },
  ];
  // Instagram n'apparaît que lorsque le compte officiel est confirmé.
  if (CONTACT.instagram) {
    list.push({
      key: "instagram",
      label: `Instagram · ${CONTACT.instagram.nom}`,
      icon: <InstagramIcon />,
      url: CONTACT.instagram.url,
    });
  }
  return list;
}

/**
 * Liens vers les comptes officiels. Un compte sans adresse confirmée s'affiche sans lien (rien n'est inventé).
 * `compact` : seulement des icônes rondes pour les comptes qui ont une adresse (pied de page).
 */
export function SocialLinks({
  tone = "light",
  compact = false,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const base = compact
    ? "inline-flex size-11 items-center justify-center rounded-full border-2 transition-[transform,background-color,color] duration-300"
    : "inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 px-5 font-semibold transition-[transform,background-color,color] duration-300";
  const toneLink =
    tone === "dark"
      ? "border-[#f6f1e4] text-[#f6f1e4] hover:bg-[#f6f1e4] hover:text-[#1b3409]"
      : "border-[#1b3409] text-[#1b3409] hover:bg-[#1b3409] hover:text-[#f6f1e4]";
  const toneStatic =
    tone === "dark" ? "border-[#f6f1e4]/40 text-[#f6f1e4]" : "border-[#d9d2ba] text-[#1b3409]";
  const list = compact ? entries().filter((e) => e.url) : entries();
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {list.map((e) => (
        <li key={e.key}>
          {e.url ? (
            <a
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${e.label} (s'ouvre dans un nouvel onglet)`}
              className={cn(base, toneLink, "hover:-translate-y-0.5")}
            >
              {e.icon}
              {!compact && e.label}
            </a>
          ) : (
            <span className={cn(base, toneStatic)}>
              {e.icon}
              {e.label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
