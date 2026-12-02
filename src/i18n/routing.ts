import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  // hreflang alternates are declared in the page metadata (layout.tsx); don't also send
  // them as a Link header, which is built from the request host and duplicates them.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

export const SITE_URL = "https://fanar.dev";
