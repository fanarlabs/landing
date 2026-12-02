import type { Metadata, Viewport } from "next";
import { Cairo, Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, SITE_URL } from "@/i18n/routing";
import "../globals.css";

// Poppins is not variable, so load only the weights the page uses.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Cairo is variable (one file per subset). Not preloaded: next/font can't preload per
// locale, and this keeps /en from downloading it. On /ar it loads as soon as CSS does.
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  preload: false,
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B1410",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    manifest: "/site.webmanifest",
    openGraph: {
      title: t("title"),
      description: t("description"),
      siteName: "Fanar",
      type: "website",
      locale: locale === "ar" ? "ar_AR" : "en_US",
      url: `/${locale}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Fanar" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/og.png"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`dark ${poppins.variable} ${cairo.variable}`}
    >
      <body className="min-h-dvh overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
