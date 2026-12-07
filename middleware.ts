import { NextResponse, type NextRequest } from "next/server";
import { isLang, isTranslatedPath, localePath, pickLang } from "@/lib/i18n/config";

/** Search engines, link previews and test tools always get the page they asked for (no language redirect). */
const NO_REDIRECT_UA =
  /bot|crawl|spider|slurp|bingpreview|mediapartners|google|facebookexternalhit|embedly|pinterest|whatsapp|telegram|discord|slack|twitter|linkedin|skype|lighthouse|pagespeed|gtmetrix|headless|validator|semrush|ahrefs|yandex|baidu|duckduck|petal|chatgpt|gptbot|oai-searchbot|claude|anthropic|perplexity|bytespider|curl|wget|python|node-fetch|axios|go-http/i;

export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  const path = req.nextUrl.pathname;

  /** AI istemcileri `Accept: text/markdown` gönderirse sayfayı Markdown olarak sun (GEO). */
  if (accept.includes("text/markdown") && !accept.includes("text/html")) {
    const url = req.nextUrl.clone();
    const clean = path.replace(/\/$/, "");
    url.pathname = clean.startsWith("/blog/") ? `/md${clean}` : "/llms-full.txt";
    return NextResponse.rewrite(url);
  }

  /**
   * Visitor language: a Turkish page that also exists in other languages sends the visitor to
   * their language (chosen in the switcher → cookie "lang", else country, else browser language).
   */
  if (req.method === "GET" && isTranslatedPath(path)) {
    const prefetch =
      req.headers.get("next-router-prefetch") || req.headers.get("x-middleware-prefetch") || req.headers.get("purpose") === "prefetch";
    const ua = req.headers.get("user-agent") ?? "";
    if (!prefetch && ua && !NO_REDIRECT_UA.test(ua)) {
      const chosen = req.cookies.get("lang")?.value;
      const lang = isLang(chosen)
        ? chosen
        : pickLang(req.headers.get("x-vercel-ip-country"), req.headers.get("accept-language"));
      if (lang !== "tr") {
        const url = req.nextUrl.clone();
        url.pathname = localePath(lang, path.length > 1 ? path.replace(/\/$/, "") : path);
        const res = NextResponse.redirect(url, 307);
        res.headers.set("Cache-Control", "private, no-store");
        return res;
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|md|images|favicon)[^.]*)"],
};
