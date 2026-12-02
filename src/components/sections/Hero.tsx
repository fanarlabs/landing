import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="top" className="flex items-center pt-36 pb-24 lg:min-h-[86svh] lg:pt-28 lg:pb-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="max-w-[10ch] text-[clamp(3.5rem,9vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-cream rtl:max-w-[13ch] rtl:text-[clamp(2.5rem,5.6vw,5.25rem)] rtl:leading-[1.25] rtl:tracking-normal">
            {t("title")}
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-cream/65 md:text-xl">
            {t("subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="rounded-full bg-amber px-6 py-3 font-medium text-ink transition-colors hover:bg-glow"
            >
              {t("ctaPrimary")}
            </a>
            <a
              href="#work"
              className="text-cream/80 underline decoration-cream/25 underline-offset-[6px] transition-colors hover:text-cream hover:decoration-cream/70"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>

        <div className="hidden justify-center lg:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/mark.svg"
            alt=""
            aria-hidden
            width={705}
            height={976}
            loading="lazy"
            className="h-[26rem] w-auto"
          />
        </div>
      </div>
    </section>
  );
}
