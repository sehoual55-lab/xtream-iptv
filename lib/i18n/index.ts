import type { Lang } from "./config";
import tr, { type Dict } from "./dictionaries/tr";
import fr from "./dictionaries/fr";
import de from "./dictionaries/de";
import en from "./dictionaries/en";
import es from "./dictionaries/es";
import nl from "./dictionaries/nl";

export type { Dict };
export * from "./config";

const DICTS: Record<Lang, Dict> = { tr, fr, de, en, es, nl };

/** All texts of one language (server side only: pass slices to client components). */
export function getDict(lang: Lang = "tr"): Dict {
  return DICTS[lang] ?? tr;
}

/** fill("{a} and {b}", { a: 1, b: 2 }) → "1 and 2" */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
