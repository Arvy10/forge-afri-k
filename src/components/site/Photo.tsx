import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Gear } from "@/components/ui/Gear";
import { cn } from "@/lib/cn";

const EXTENSIONS = ["webp", "jpg", "jpeg", "png", "avif"];
const DIR = path.join(process.cwd(), "public", "photos");

/** Adresse publique d'une photo de public/photos/ (sans extension dans `slot`), ou null si elle n'existe pas. */
export function photoUrl(slot: string): string | null {
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(DIR, `${slot}.${ext}`))) return `/photos/${slot}.${ext}`;
  }
  return null;
}

/**
 * Photo réelle de l'équipe. Déposer le fichier dans public/photos/ sous le nom prévu
 * (ex. equipe.webp) suffit : il apparaît au prochain déploiement. Tant qu'il manque,
 * un fond décoratif aux couleurs du programme prend la place (aucune image inventée).
 */
export function Photo({
  slot,
  alt,
  className,
  sizes = "(min-width: 1024px) 560px, 100vw",
  priority,
  empty = true,
}: {
  slot: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Afficher le fond décoratif quand la photo n'existe pas encore. */
  empty?: boolean;
}) {
  const src = photoUrl(slot);
  if (!src && !empty) return null;
  return (
    <div className={cn("s-photo", !src && "s-photo-empty", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized />
      ) : (
        <Gear className="absolute -right-[12%] -bottom-[18%] size-[85%] text-[#f6f1e4] opacity-[0.1]" />
      )}
    </div>
  );
}
