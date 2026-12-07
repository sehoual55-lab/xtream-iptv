"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Play, MessageCircle, ShieldCheck, Zap, Headphones } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { chrome } from "@/lib/i18n/chrome";
import { localePath, splitLangPath, NUMBER_LOCALES } from "@/lib/i18n/config";

const badgeIcons = [Zap, ShieldCheck, Headphones];

export function Footer() {
  const year = 2026;
  const { lang } = splitLangPath(usePathname() || "/");
  const t = chrome[lang];
  const f = t.footer;

  return (
    <footer className="relative mt-20 border-t border-white/[0.06] bg-charcoal-900/60">
      <div className="container py-16">
        {/* Trust badges */}
        <div className="mb-14 grid gap-4 sm:grid-cols-3">
          {f.badges.map((b, i) => {
            const Icon = badgeIcons[i] ?? Zap;
            return (
              <div key={b.title} className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold-light">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">{b.title}</p>
                  <p className="text-sm text-slate-400">{b.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href={localePath(lang, "/")} className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-gradient">
                <Play className="h-5 w-5 translate-x-[1.5px] text-white" fill="currentColor" strokeLinejoin="round" />
              </span>
              <span className="font-display text-xl font-bold text-white">
                Xtream<span className="ml-1.5 text-gold-gradient">IPTV</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              <strong className="text-silver-light">{f.aboutStrong}</strong>
              {f.about}
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a
                href={buildWhatsAppLink(t.whatsappDefault)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald/10 px-4 py-2 font-medium text-emerald transition hover:bg-emerald/20"
              >
                <MessageCircle className="h-4 w-4" /> {t.whatsapp}
              </a>
              <p className="text-silver-500">{f.reach}</p>
            </div>
          </div>

          {f.columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={localePath(lang, l.href)} className="text-sm text-slate-400 transition-colors hover:text-gold-light">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-sm text-slate-500 md:flex-row">
          <p>
            © {year} {siteConfig.brand.legalName}. {f.rights} · {f.updated}{" "}
            <time dateTime={siteConfig.dates.updated}>
              {new Date(siteConfig.dates.updated).toLocaleDateString(NUMBER_LOCALES[lang], {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </p>
          <div className="flex flex-wrap gap-6">
            {f.bottom.map((l) => (
              <Link key={l.href} href={localePath(lang, l.href)} className="hover:text-slate-300">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
