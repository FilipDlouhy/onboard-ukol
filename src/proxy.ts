import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_AUTH_CHALLENGE, isAdminAuthorized } from "@/lib/admin-auth";

// Two jobs: the password in front of /admin, and the language of each page.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Pages re-check the password (requireAdmin), so data stays guarded if this check changes.
  if (/^\/(cs\/|en\/)?admin(\/|$)/.test(pathname)) {
    if (!isAdminAuthorized(request.headers.get("authorization"))) {
      return new NextResponse("Přehled konverzací je jen pro tým.", {
        status: 401,
        headers: { "WWW-Authenticate": ADMIN_AUTH_CHALLENGE },
      });
    }
  }

  // Pages live in app/[locale]. English URLs already start with /en; Czech ones have
  // no prefix, so they are served from /cs without changing the address in the browser.
  if (/^\/(cs|en)(\/|$)/.test(pathname)) return NextResponse.next();
  // clone() keeps the query string.
  const url = request.nextUrl.clone();
  url.pathname = `/cs${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next.js internals and files with an extension (favicon.ico, robots.txt…).
  matcher: "/((?!api|_next|.*\\..*).*)",
};
