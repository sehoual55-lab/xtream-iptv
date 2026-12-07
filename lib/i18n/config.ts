/**
 * Languages of the site.
 * Turkish lives at the root (/, /preise …); every other language has its own prefix (/fr, /fr/preise …).
 * Only the pages in TRANSLATED_PATHS exist in every language; the blog and the Turkish SEO pages stay Turkish.
 */

export const LOCALES = ["tr", "fr", "de", "en", "es", "nl"] as const;
export type Lang = (typeof LOCALES)[number];

export const DEFAULT_LANG: Lang = "tr";
/** Languages that live under a /xx prefix. */
export const PREFIXED_LOCALES = ["fr", "de", "en", "es", "nl"] as const;
export type PrefixedLang = (typeof PREFIXED_LOCALES)[number];

export const TRANSLATED_PATHS = ["/", "/preise", "/installation", "/faq", "/kontakt", "/agb", "/datenschutz"] as const;

export const LANG_NAMES: Record<Lang, string> = {
  tr: "Türkçe",
  fr: "Français",
  de: "Deutsch",
  en: "English",
  es: "Español",
  nl: "Nederlands",
};

export const LANG_FLAGS: Record<Lang, string> = {
  tr: "🇹🇷",
  fr: "🇫🇷",
  de: "🇩🇪",
  en: "🇬🇧",
  es: "🇪🇸",
  nl: "🇳🇱",
};

export const OG_LOCALES: Record<Lang, string> = {
  tr: "tr_TR",
  fr: "fr_FR",
  de: "de_DE",
  en: "en_GB",
  es: "es_ES",
  nl: "nl_NL",
};

/** Locale for number and date formatting. */
export const NUMBER_LOCALES: Record<Lang, string> = {
  tr: "tr-TR",
  fr: "fr-FR",
  de: "de-DE",
  en: "en-GB",
  es: "es-ES",
  nl: "nl-NL",
};

export function isLang(v: string | undefined | null): v is Lang {
  return !!v && (LOCALES as readonly string[]).includes(v);
}

export function isPrefixedLang(v: string | undefined | null): v is PrefixedLang {
  return !!v && (PREFIXED_LOCALES as readonly string[]).includes(v);
}

export function isTranslatedPath(path: string): boolean {
  const p = path.length > 1 ? path.replace(/\/$/, "") : path;
  return (TRANSLATED_PATHS as readonly string[]).includes(p);
}

/** "/preise" in French → "/fr/preise"; "/" in French → "/fr". Turkish paths stay as they are. */
export function localePath(lang: Lang, path: string): string {
  if (lang === DEFAULT_LANG) return path;
  if (!isTranslatedPath(path.split("#")[0])) return path; // Turkish-only pages
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Splits "/fr/preise" into { lang: "fr", path: "/preise" }. */
export function splitLangPath(pathname: string): { lang: Lang; path: string } {
  const m = pathname.match(/^\/([a-z]{2})(?=\/|$)(.*)$/);
  if (m && isPrefixedLang(m[1])) return { lang: m[1], path: m[2] || "/" };
  return { lang: DEFAULT_LANG, path: pathname || "/" };
}

/** hreflang map for a translated page, for Next.js `alternates.languages`. */
export function hreflangs(base: string, path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LOCALES) out[l] = `${base}${localePath(l, path)}`;
  out["x-default"] = `${base}${path}`;
  return out;
}

/**
 * Country → languages (first = default for that country; others are used when the browser prefers them).
 * Countries not listed fall back to the browser language, else Turkish.
 */
export const COUNTRY_LANGS: Record<string, Lang[]> = {
  TR: ["tr"], CY: ["tr", "en"],
  // French
  FR: ["fr"], MC: ["fr"], LU: ["fr", "de"], BE: ["fr", "nl"], CH: ["de", "fr"], CA: ["en", "fr"],
  MA: ["fr"], DZ: ["fr"], TN: ["fr"], SN: ["fr"], CI: ["fr"], CM: ["fr"], ML: ["fr"], BF: ["fr"],
  NE: ["fr"], GN: ["fr"], BJ: ["fr"], TG: ["fr"], GA: ["fr"], CG: ["fr"], CD: ["fr"], MG: ["fr"],
  HT: ["fr"], RE: ["fr"], GP: ["fr"], MQ: ["fr"], GF: ["fr"], YT: ["fr"], NC: ["fr"], PF: ["fr"],
  // German
  DE: ["de"], AT: ["de"], LI: ["de"],
  // Dutch
  NL: ["nl"], SR: ["nl"], AW: ["nl"], CW: ["nl"], SX: ["nl"], BQ: ["nl"],
  // Spanish
  ES: ["es"], MX: ["es"], AR: ["es"], CO: ["es"], CL: ["es"], PE: ["es"], VE: ["es"], EC: ["es"],
  GT: ["es"], CU: ["es"], BO: ["es"], DO: ["es"], HN: ["es"], PY: ["es"], SV: ["es"], NI: ["es"],
  CR: ["es"], PA: ["es"], UY: ["es"], PR: ["es", "en"], GQ: ["es"], AD: ["es", "fr"],
  // English
  GB: ["en"], IE: ["en"], US: ["en", "es"], AU: ["en"], NZ: ["en"], ZA: ["en"], IN: ["en"],
  SG: ["en"], NG: ["en"], KE: ["en"], GH: ["en"], MT: ["en"], JM: ["en"], TT: ["en"], PH: ["en"],
  PK: ["en"], AE: ["en"], QA: ["en"], SA: ["en"], KW: ["en"], BH: ["en"], OM: ["en"], IL: ["en"],
  SE: ["en"], NO: ["en"], DK: ["en"], FI: ["en"], IS: ["en"],
};

/** Languages from an Accept-Language header, best first (only the ones this site has). */
export function browserLangs(acceptLanguage: string | null | undefined): Lang[] {
  if (!acceptLanguage) return [];
  return acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.trim().slice(0, 2).toLowerCase(), q: q ? parseFloat(q.split("=")[1]) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .map((x) => x.lang)
    .filter((l, i, arr): l is Lang => isLang(l) && arr.indexOf(l) === i);
}

/** The language a first-time visitor should see. */
export function pickLang(country: string | null | undefined, acceptLanguage: string | null | undefined): Lang {
  const prefs = browserLangs(acceptLanguage);
  const forCountry = country ? COUNTRY_LANGS[country.toUpperCase()] : undefined;
  if (forCountry?.length) {
    return prefs.find((l) => forCountry.includes(l)) ?? forCountry[0];
  }
  return prefs[0] ?? DEFAULT_LANG;
}
