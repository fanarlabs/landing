import { useTranslations } from "next-intl";

// TODO: replace placeholder social URLs with the real Fanar accounts.
const SOCIALS = [
  { label: "X", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "GitHub", href: "#" },
];

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/lockup-bilingual.svg"
            alt="Fanar, فنار"
            width={244}
            height={50}
            loading="lazy"
            className="h-8 w-auto"
          />
          <p className="mt-4 text-sm text-cream/60">{t("tagline")}</p>
        </div>

        <div className="flex flex-col gap-4 text-sm md:items-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label={t("social")}>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="text-cream/60 transition-colors hover:text-cream">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-cream/60">{t("rights", { year })}</p>
        </div>
      </div>
    </footer>
  );
}
