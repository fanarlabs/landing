// Edge middleware (not Next 16 `proxy.ts`): OpenNext Cloudflare does not
// support Node.js middleware yet.
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals and any path with a file extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
