import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

type Principle = { title: string; body: string };

export function Story() {
  const t = useTranslations("story");
  const principles = t.raw("principles") as Principle[];

  return (
    <Section id="story" heading={t("heading")}>
      <Reveal>
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-tight text-cream">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/wordmark-ar-gold.svg"
            alt="فنار"
            width={158}
            height={100}
            className="h-[1.5em] w-auto translate-y-[0.3em]"
          />
          <span>{t("meaning")}</span>
        </p>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/65 md:text-xl">{t("body")}</p>
      </Reveal>

      <Reveal className="mt-20">
        <h3 className="text-sm text-cream/60">{t("principlesHeading")}</h3>
        <ol className="mt-6 border-t border-cream/12">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="grid gap-2 border-b border-cream/12 py-7 md:grid-cols-[3rem_1fr_1.2fr] md:gap-8"
            >
              <span className="text-sm tabular-nums text-cream/55">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-xl font-medium text-cream">{p.title}</p>
              <p className="leading-relaxed text-cream/60">{p.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
