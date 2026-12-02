import { useTranslations } from "next-intl";
import { CopyButton } from "@/components/copy-button";
import { Reveal } from "@/components/reveal";

export function Contact() {
  const t = useTranslations("contact");
  const email = t("email");

  return (
    <section id="contact" className="bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36">
        <div className="grid gap-10 md:grid-cols-[14rem_1fr] md:gap-8">
          <h2 className="text-sm text-cream/60">{t("heading")}</h2>
          <Reveal>
            <p className="max-w-3xl text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-tight text-cream rtl:leading-snug">
              {t("title")}
            </p>
            <p className="mt-4 text-lg text-cream/60 md:text-xl">{t("body")}</p>
            <a
              href={`mailto:${email}`}
              dir="ltr"
              className="mt-10 inline-block text-[clamp(2.25rem,6vw,5rem)] font-semibold tracking-[-0.03em] text-cream underline decoration-amber/50 decoration-2 underline-offset-[10px] transition-colors hover:decoration-amber"
            >
              {email}
            </a>
            <div className="mt-8">
              <CopyButton
                value={email}
                label={t("copy")}
                copiedLabel={t("copied")}
                className="text-sm text-cream/60 underline decoration-cream/25 underline-offset-[6px] transition-colors hover:text-cream"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
