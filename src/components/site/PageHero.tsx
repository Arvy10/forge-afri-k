import { Gear } from "@/components/ui/Gear";

/** Bandeau d'en-tête des pages intérieures. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="s-dots" aria-hidden />
      <Gear className="s-gear-bg -top-32 -right-32 -z-10 size-[34rem] text-[#1b3409] opacity-[0.045]" />
      <div className="s-wrap grid gap-5 py-14 md:py-24">
        <p className="s-eyebrow s-in" style={{ "--d": 0 } as React.CSSProperties}>
          {eyebrow}
        </p>
        <h1 className="s-title s-h1 s-in max-w-4xl" style={{ "--d": 1 } as React.CSSProperties}>
          {title}
        </h1>
        {children && (
          <div className="s-lead s-muted s-in" style={{ "--d": 2 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
