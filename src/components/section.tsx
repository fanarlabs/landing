import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  heading: string;
  children: React.ReactNode;
  /** Background band. Alternating tones give each section its own chapter. */
  tone?: "ink" | "surface";
  className?: string;
};

/** Editorial section: full-width band, small heading in the side column, content beside it. */
export function Section({ id, heading, children, tone = "ink", className }: SectionProps) {
  return (
    <section id={id} className={cn("py-24 md:py-36", tone === "surface" ? "bg-surface" : "bg-ink", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[14rem_1fr] md:gap-8">
          <Reveal>
            <h2 className="text-sm text-cream/60">{heading}</h2>
          </Reveal>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}
