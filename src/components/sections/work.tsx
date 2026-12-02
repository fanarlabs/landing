import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

export function Work() {
  const t = useTranslations("work");
  const email = useTranslations("contact")("email");

  const products = [
    {
      key: "daylst" as const,
      status: t("live"),
      link: { href: "https://daylst.com", label: `${t("daylst.link")} ↗`, external: true },
    },
    {
      key: "tourida" as const,
      status: t("soon"),
      link: {
        href: `mailto:${email}?subject=${encodeURIComponent(t("notifySubject"))}`,
        label: t("notify"),
        external: false,
      },
    },
    // TODO: link to the Fanar GitHub organisation once it is public.
    { key: "opensource" as const, status: t("ongoing"), link: null },
  ];

  return (
    <Section id="work" heading={t("heading")} tone="surface">
      <Reveal>
        <p className="text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-tight text-cream rtl:leading-snug">
          {t("title")}
        </p>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/65 md:text-xl">{t("body")}</p>
      </Reveal>

      <ul className="mt-16 border-t border-cream/12">
        {products.map((p) => (
          <Reveal as="li" key={p.key} className="border-b border-cream/12">
            <div className="grid items-baseline gap-x-8 gap-y-3 py-8 md:grid-cols-[13rem_1fr_13rem]">
              <h3 className="text-[1.75rem] font-medium tracking-[-0.01em] text-cream">{t(`${p.key}.name`)}</h3>
              <p className="max-w-md leading-relaxed text-cream/60">{t(`${p.key}.description`)}</p>
              <div className="flex items-baseline gap-6 text-sm md:justify-end">
                <span className="text-cream/60">{p.status}</span>
                {p.link && (
                  <a
                    href={p.link.href}
                    {...(p.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    dir={p.link.external ? "ltr" : undefined}
                    className="text-cream underline decoration-cream/25 underline-offset-[6px] transition-colors hover:decoration-amber"
                  >
                    {p.link.label}
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
