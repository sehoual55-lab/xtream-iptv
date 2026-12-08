import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Star, Zap, MonitorPlay, Headphones } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { plans, formatPrice } from "@/config/pricing.config";
import type { MediaItem } from "@/lib/tmdb";
import { getDict, fill, localePath, NUMBER_LOCALES, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const COLUMNS = 14;
const MOBILE_COLUMNS = 7; /* the others only show on wide screens */
const PER_COLUMN = 6;
const chipIcons = [Zap, MonitorPlay, Headphones];

/** Spreads the posters over the columns, each column starting at a different poster. */
function posterColumns(posters: MediaItem[]): MediaItem[][] {
  if (!posters.length) return [];
  return Array.from({ length: COLUMNS }, (_, c) =>
    Array.from({ length: PER_COLUMN }, (_, r) => posters[(c * 3 + r * COLUMNS) % posters.length])
  );
}

export function Hero({ posters, lang = "tr" }: { posters: MediaItem[]; lang?: Lang }) {
  const d = getDict(lang);
  const t = d.hero;
  const columns = posterColumns(posters);
  const fromPrice = Math.min(...plans.map((p) => p.price));
  const rating = lang === "en" ? siteConfig.trust.rating.replace(",", ".") : siteConfig.trust.rating;

  return (
    <section className="relative isolate flex items-center overflow-hidden pb-14 pt-24 md:min-h-[100svh] md:pb-24 md:pt-32">
      {/* Poster wall */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -inset-x-[20%] -inset-y-[30%] flex justify-center gap-3 [transform:rotate(-9deg)] md:gap-4">
          {columns.map((col, ci) => (
            <div
              key={ci}
              className={cn(
                "w-28 shrink-0 flex-col gap-3 motion-reduce:animate-none sm:w-36 md:w-44 md:gap-4",
                Math.abs(ci - (COLUMNS - 1) / 2) < MOBILE_COLUMNS / 2 ? "flex" : "hidden lg:flex",
                ci % 2 ? "animate-poster-down" : "animate-poster-up"
              )}
              style={{ animationDuration: `${70 + (ci % 7) * 9}s` }}
            >
              {[...col, ...col].map((p, i) => (
                <div
                  key={`${p.id}-${i}`}
                  className="relative aspect-[2/3] shrink-0 overflow-hidden rounded-xl bg-charcoal-800 ring-1 ring-white/[0.06] md:rounded-2xl"
                >
                  <Image src={p.poster} alt="" fill sizes="176px" className="object-cover" fetchPriority="low" />
                </div>
              ))}
            </div>
          ))}
        </div>
        {/* Darkening so the text stays readable */}
        <div className="absolute inset-0 bg-charcoal-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(10,10,13,0.9)_0%,rgba(10,10,13,0.62)_50%,rgba(10,10,13,0.15)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal-950 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-charcoal-900 via-charcoal-900/80 to-transparent" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gold/25 blur-[140px] mix-blend-screen" />
      </div>

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-charcoal-950/60 px-4 py-1.5 text-sm text-silver backdrop-blur">
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold-light text-gold-light" />
              ))}
            </span>
            {fill(t.rating, {
              rating,
              count: siteConfig.trust.reviewCount.toLocaleString(NUMBER_LOCALES[lang]),
            })}
          </p>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white text-balance drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] sm:text-6xl md:text-7xl">
            {t.titleA} <span className="text-gold-gradient">{t.titleB}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-silver-light sm:text-xl">{t.subtitle}</p>

          <p className="mt-7 inline-flex items-baseline gap-2 rounded-2xl border border-gold/30 bg-gold/10 px-5 py-2.5 backdrop-blur">
            <span className="text-sm text-silver">{t.priceFrom}</span>
            <span className="font-display text-2xl font-extrabold text-white">
              {formatPrice(fromPrice, siteConfig.locale.currencySymbol)}
            </span>
            <span className="text-sm text-silver">{t.pricePeriod}</span>
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={localePath(lang, "/preise")} className="btn-premium w-full text-base sm:w-auto">
              {t.cta} <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppLink(d.common.whatsappDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full bg-charcoal-950/50 text-base sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" /> {d.common.whatsapp}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-silver">
            {t.chips.map((c, i) => {
              const Icon = chipIcons[i] ?? Zap;
              return (
                <li key={c} className="inline-flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-gold-light" /> {c}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.06] backdrop-blur-xl md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.label} className="bg-charcoal-950/70 px-6 py-6 text-center">
              <div className="font-display text-2xl font-bold text-white md:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-silver-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
