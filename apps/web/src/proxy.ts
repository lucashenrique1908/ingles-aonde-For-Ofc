import { NextRequest, NextResponse } from "next/server";
import { initialLocale, isLocale } from "./config/routes";
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path !== "/") {
    const headers = new Headers(request.headers);
    headers.set("x-site-locale", path.split("/")[1] === "en" ? "en" : "pt");
    return NextResponse.next({ request: { headers } });
  }
  const preferred = request.cookies.get("locale")?.value;
  const locale =
    preferred && isLocale(preferred)
      ? preferred
      : initialLocale(request.headers.get("accept-language"));
  const response = NextResponse.redirect(new URL("/" + locale, request.url));
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}
export const config = { matcher: ["/", "/pt/:path*", "/en/:path*"] };
