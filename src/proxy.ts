import { NextResponse, type NextRequest } from "next/server";
import { SITE_PATHS } from "./site/config";
import { SESSION_COOKIE, verifySessionToken } from "./server/jwt";

/** Pages du site vitrine : publiques, indexables, sans session. */
const SITE_ROUTES = new Set([...SITE_PATHS, "/actualites", "/sitemap.xml"]);

/** Dans l'espace équipe, seul l'écran du code d'accès est public ; tout le reste est privé. */
const PUBLIC_TEAM_PATHS = ["/acces"];

/** Adresse sans « / » final (sauf la racine). */
export function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function isSitePath(pathname: string): boolean {
  return SITE_ROUTES.has(normalizePath(pathname));
}

/**
 * L'espace équipe (tâches, calendrier…) est en pause tant que `ESPACE_EQUIPE` ne vaut pas « 1 » :
 * ses adresses répondent alors « page introuvable » et rien n'est lu en base de données.
 */
export function teamSpaceEnabled(): boolean {
  return process.env.ESPACE_EQUIPE === "1";
}

const noIndex = (res: NextResponse) => {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
};

/**
 * Premier filtre : le site vitrine est public ; l'espace équipe exige un jeton signé valide.
 * (La version du code d'accès, stockée en base, est vérifiée ensuite côté serveur par `getAuth()`.)
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (isSitePath(pathname)) return NextResponse.next();

  if (!teamSpaceEnabled()) {
    const to = request.nextUrl.clone();
    to.pathname = "/espace-equipe-en-pause";
    to.search = "";
    return noIndex(NextResponse.rewrite(to));
  }

  const isPublic = PUBLIC_TEAM_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const claims = await verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
    process.env.SESSION_SECRET,
  );
  if (!claims && !isPublic) {
    const to = request.nextUrl.clone();
    to.pathname = "/acces";
    to.search = `?suite=${encodeURIComponent(pathname + search)}`;
    return noIndex(NextResponse.redirect(to));
  }
  return noIndex(NextResponse.next());
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|brand/|photos/|.*\\.(?:svg|png|jpg|jpeg|webp|avif|gif|ico|txt|pdf|mp4|webm|webmanifest)$).*)",
  ],
};
