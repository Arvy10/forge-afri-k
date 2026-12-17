import { cn } from "@/lib/cn";

/** Bloc qui apparaît en douceur au défilement (voir RevealRoot). `d` décale l'apparition (0 à 6). */
export function R({
  d = 0,
  className,
  children,
  as: Tag = "div",
}: {
  d?: number;
  className?: string;
  children: React.ReactNode;
  as?: "div" | "li" | "article" | "section";
}) {
  return (
    <Tag className={cn("s-reveal", className)} style={{ "--d": d } as React.CSSProperties}>
      {children}
    </Tag>
  );
}

/** Titre de section : petite étiquette, grand titre, texte d'introduction facultatif. */
export function SectionHead({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <R className={cn("mb-10 max-w-3xl md:mb-14", className)}>
      {eyebrow && <p className="s-eyebrow mb-4">{eyebrow}</p>}
      <h2 className="s-title s-h2">{title}</h2>
      {children && <div className="s-lead s-muted mt-5">{children}</div>}
    </R>
  );
}

/** Mention obligatoire (« Sous réserve d'autorisation. »…), toujours visible. */
export function Reserve({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 block w-fit max-w-full rounded-lg border-l-4 border-[#e8620a] bg-[#e8620a]/10 px-3 py-1.5 text-[0.95rem] font-semibold">
      {children}
    </p>
  );
}
