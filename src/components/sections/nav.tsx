import { useLocale, useTranslations } from "next-intl";

const LINKS = ["work", "story", "contact"] as const;

/** Server component. The bottom border fades in on scroll via CSS (`.nav-scroll` in globals.css). */
export function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const otherLocale = locale === "ar" ? "en" : "ar";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        {t("skip")}
      </a>
      <header className="nav-scroll fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-ink">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" aria-label={t("home")} className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={locale === "ar" ? "/brand/lockup-ar.svg" : "/brand/lockup-en.svg"}
              alt="Fanar"
              width={120}
              height={38}
              className="h-7 w-auto"
            />
          </a>

          <div className="flex items-center gap-8 text-sm">
            <ul className="hidden items-center gap-8 md:flex">
              {LINKS.map((key) => (
                <li key={key}>
                  <a href={`#${key}`} className="text-cream/60 transition-colors hover:text-cream">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`/${otherLocale}`}
              hrefLang={otherLocale}
              lang={otherLocale}
              className="text-cream/80 transition-colors hover:text-cream"
            >
              {t("switchLabel")}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
