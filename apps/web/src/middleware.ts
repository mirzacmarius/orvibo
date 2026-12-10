import { type NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, splitLocalePath } from "@/lib/orvibo/i18n";
import {
  redirectLegacyOrviboPath,
  redirectMovedOrviboPath,
} from "@/lib/orvibo/routes";

function isPublicFile(pathname: string) {
  if (pathname.startsWith("/favicon")) return true;
  if (!pathname.includes(".")) return false;
  return !pathname.toLowerCase().endsWith(".html");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    isPublicFile(pathname)
  ) {
    return NextResponse.next();
  }

  // `.html` paths and the orvibo.com/cn company pages that global.orvibo.com
  // replaced, both in one redirect.
  const canonicalPath = redirectLegacyOrviboPath(pathname) ?? pathname;
  const legacyPath = redirectMovedOrviboPath(canonicalPath) ?? canonicalPath;
  if (legacyPath !== pathname) {
    const url = request.nextUrl.clone();
    const hashIndex = legacyPath.indexOf("#");
    if (hashIndex === -1) {
      url.pathname = legacyPath;
    } else {
      url.pathname = legacyPath.slice(0, hashIndex);
      url.hash = legacyPath.slice(hashIndex + 1);
    }
    return NextResponse.redirect(url, 308);
  }

  const { locale, rest } = splitLocalePath(pathname);

  if (!locale) {
    return NextResponse.redirect(
      new URL(`/${DEFAULT_LOCALE}${rest}`, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next).*)"],
};
