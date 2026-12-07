"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  LOCALES, LANG_NAMES, LANG_FLAGS, isTranslatedPath, localePath, type Lang,
} from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/** Remembers a manual choice so the country redirect never overrides it. */
function remember(lang: Lang) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({
  lang,
  path,
  label,
}: {
  lang: Lang;
  /** Current page path without the language prefix ("/preise"). */
  path: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const target = isTranslatedPath(path) ? path : "/";

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);


  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${LANG_NAMES[lang]}`}
        className="flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 text-sm font-medium text-slate-200 transition hover:bg-white/[0.07]"
      >
        <Globe className="h-4 w-4 text-gold-light" />
        {lang.toUpperCase()}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute right-0 top-12 z-50 w-48 overflow-hidden rounded-2xl border border-white/10 bg-charcoal-900/95 p-1.5 shadow-card backdrop-blur-xl"
        >
          {LOCALES.map((l) => (
            <li key={l} role="option" aria-selected={l === lang}>
              <a
                href={localePath(l, target)}
                hrefLang={l}
                lang={l}
                onClick={() => remember(l)}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm",
                  l === lang ? "bg-gold/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <span aria-hidden>{LANG_FLAGS[l]}</span>
                <span className="flex-1">{LANG_NAMES[l]}</span>
                {l === lang && <Check className="h-4 w-4 text-gold-light" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
