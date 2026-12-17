import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const DIR = path.join(process.cwd(), "public", "photos", "galerie");
const IMAGES = /\.(webp|jpe?g|png|avif)$/i;
const VIDEOS = /\.(mp4|webm)$/i;

export type GalerieItem = { file: string; kind: "image" | "video"; caption: string };

/**
 * Médiathèque : toutes les photos et vidéos déposées dans public/photos/galerie/.
 * Légendes facultatives dans public/photos/galerie/legendes.json : { "fichier.webp": "Légende" }.
 * Si le dossier est vide, la galerie ne s'affiche pas (aucune image inventée).
 */
export function listGalerie(): GalerieItem[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR).sort();
  } catch {
    return [];
  }
  let captions: Record<string, string> = {};
  try {
    captions = JSON.parse(fs.readFileSync(path.join(DIR, "legendes.json"), "utf8"));
  } catch {
    /* pas de légendes : tant pis */
  }
  return files
    .filter((f) => IMAGES.test(f) || VIDEOS.test(f))
    .map((file) => ({
      file,
      kind: VIDEOS.test(file) ? ("video" as const) : ("image" as const),
      caption: captions[file] ?? "",
    }));
}

export function Galerie({ items }: { items: GalerieItem[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {items.map((it, n) => (
        <li key={it.file} className="s-reveal" style={{ "--d": n % 3 } as React.CSSProperties}>
          <figure>
            <div className="s-photo aspect-[4/3]">
              {it.kind === "image" ? (
                <Image
                  src={`/photos/galerie/${it.file}`}
                  alt={it.caption || "Photo de Forge Afri'K"}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  unoptimized
                />
              ) : (
                <video
                  src={`/photos/galerie/${it.file}`}
                  controls
                  preload="none"
                  playsInline
                  aria-label={it.caption || "Vidéo de Forge Afri'K"}
                  className="size-full object-cover"
                />
              )}
            </div>
            {it.caption && <figcaption className="s-muted mt-2 text-sm">{it.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
