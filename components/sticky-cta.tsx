"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { localePath, splitLangPath, type Lang } from "@/lib/i18n/config";

/* Call-to-action bar that follows the visitor while they scroll. */
const TEXT: Record<Lang, { label: string; from: string; sub: string }> = {
  tr: { label: "Paketleri gör", from: "Başlangıç", sub: "Anında aktivasyon · 7/24 destek" },
  fr: { label: "Voir les offres", from: "Dès", sub: "Activation immédiate · support 24/7" },
  de: { label: "Pakete ansehen", from: "Ab", sub: "Sofortige Aktivierung · Support 24/7" },
  en: { label: "See plans", from: "From", sub: "Instant activation · 24/7 support" },
  es: { label: "Ver planes", from: "Desde", sub: "Activación inmediata · soporte 24/7" },
  nl: { label: "Bekijk pakketten", from: "Vanaf", sub: "Directe activatie · 24/7 support" },
};

export function StickyCta() {
  const { lang, path } = splitLangPath(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [plansInView, setPlansInView] = useState(false);
  const onPlansPage = path === "/preise";
  const isHome = path === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setPlansInView(false);
    const el = document.getElementById("preise");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setPlansInView(e.isIntersecting), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [path]);

  if (onPlansPage) return null;
  const t = TEXT[lang];
  const visible = scrolled && !plansInView;
  const href = isHome ? "#preise" : localePath(lang, "/preise");

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-3 bottom-5 z-40 transition-all duration-300 md:inset-x-auto md:left-1/2 md:-translate-x-1/2",
        "pr-[68px] md:pr-0",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <a
        href={href}
        tabIndex={visible ? 0 : -1}
        className="group flex items-center gap-3 rounded-full border border-white/10 bg-charcoal-900/85 p-1.5 pl-4 shadow-[0_18px_50px_-12px_rgba(229,9,20,0.55)] backdrop-blur-xl md:gap-5 md:pl-6"
      >
        <span className="flex-1 leading-tight">
          <span className="block whitespace-nowrap text-xs text-silver md:text-sm">
            {t.from} <b className="font-display text-base text-white md:text-lg">39,99 €</b>
          </span>
          <span className="hidden truncate text-xs text-silver-500 sm:block">{t.sub}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-gold-gradient px-4 py-3 text-[13px] font-semibold sm:px-5 sm:text-sm text-white shadow-glow transition-transform group-hover:scale-[1.03] md:px-6">
          <Zap className="hidden h-4 w-4 sm:block" fill="currentColor" />
          {t.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>
    </div>
  );
}
