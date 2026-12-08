"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Crown, Sparkles, ArrowRight } from "lucide-react";
import { plans, calcPrice, calcFullPrice, formatPrice, connectionConfig, type Plan } from "@/config/pricing.config";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { cn } from "@/lib/utils";
import type { Dict } from "@/lib/i18n/dictionaries/tr";

type T = Dict["pricing"];

function fill(s: string, v: Record<string, string | number>) {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
}

const TIER: Record<string, { dot: string; ring: string }> = {
  bronze: { dot: "from-[#e0a070] to-[#9a5a2c]", ring: "shadow-[0_0_0_4px_rgba(224,160,112,0.12)]" },
  gold: { dot: "from-[#ff4d57] to-[#b20710]", ring: "shadow-[0_0_0_4px_rgba(229,9,20,0.18)]" },
  platinum: { dot: "from-[#e6ebf2] to-[#8a94a6]", ring: "shadow-[0_0_0_4px_rgba(230,235,242,0.1)]" },
  exclusive: { dot: "from-[#ffd27a] to-[#e50914]", ring: "shadow-[0_0_0_4px_rgba(255,210,122,0.12)]" },
};

function ConnectionSelector({ value, onChange, t, hot }: { value: number; onChange: (v: number) => void; t: T; hot: boolean }) {
  const opts = Array.from({ length: connectionConfig.max - connectionConfig.min + 1 }, (_, i) => connectionConfig.min + i);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-medium uppercase tracking-[0.12em] text-silver-500">{t.connections}</span>
        <span className="text-silver">
          <b className="font-display text-sm text-white">{value}</b> {value === 1 ? t.connection : t.connections}
        </span>
      </div>
      <div role="radiogroup" aria-label={t.connections} className="grid grid-cols-5 gap-1 rounded-2xl bg-black/40 p-1 ring-1 ring-white/[0.06]">
        {opts.map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === value}
            aria-label={`${n} ${n === 1 ? t.connection : t.connections}`}
            onClick={() => onChange(n)}
            className={cn(
              "h-9 rounded-xl font-display text-sm font-bold transition-all",
              n === value
                ? hot
                  ? "bg-gold-gradient text-white shadow-[0_6px_18px_-6px_rgba(229,9,20,0.8)]"
                  : "bg-white text-charcoal-950"
                : "text-silver-500 hover:bg-white/[0.06] hover:text-white"
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function PlanCard({ plan, index, t }: { plan: Plan; index: number; t: T }) {
  const pt = t.plans[plan.id as keyof T["plans"]];
  const duration = pt?.duration ?? plan.duration;
  const bonus = pt ? pt.bonus : plan.bonus;
  const features = pt?.features ?? plan.features;
  const [connections, setConnections] = useState(plan.connections);
  const total = calcPrice(plan.price, connections);
  const fullPrice = calcFullPrice(plan.price, connections);
  const savings = Math.round((fullPrice - total) * 100) / 100;
  const hasDiscount = connections > 1 && savings > 0;
  const isPopular = plan.badge === "En Popüler";
  const isValue = plan.badge === "En İyi Değer";
  const hot = !!plan.highlight;
  const tier = TIER[plan.id] ?? TIER.bronze;
  const cur = siteConfig.locale.currencySymbol;
  const [whole, cents] = formatPrice(total, cur).split(/(?=[.,]\d{2}\b)/);

  const orderMessage = fill(t.orderMessage, {
    plan: plan.name,
    duration: duration + (bonus ? " " + bonus : ""),
    connections,
    price: formatPrice(total, cur),
  });

  return (
    <motion.div
      initial={{ y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={cn(
        "group relative rounded-[28px] p-px transition-transform duration-300 hover:-translate-y-1",
        hot
          ? "bg-gradient-to-b from-[#ff4d57] via-[#e50914]/60 to-white/[0.06] shadow-[0_30px_80px_-30px_rgba(229,9,20,0.7)] lg:-translate-y-3 lg:hover:-translate-y-4"
          : isValue
            ? "bg-gradient-to-b from-[#ffd27a]/70 via-white/10 to-white/[0.04]"
            : "bg-gradient-to-b from-white/[0.14] to-white/[0.03]"
      )}
    >
      {plan.badge && (
        <div
          className={cn(
            "absolute -top-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider shadow-lg",
            isPopular && "bg-gold-gradient text-white",
            isValue && "bg-gradient-to-r from-[#ffd27a] to-[#f0a640] text-charcoal-950"
          )}
        >
          {isPopular && <Crown className="h-3.5 w-3.5" />}
          {isValue && <Sparkles className="h-3.5 w-3.5" />}
          {isPopular ? t.badges.popular : t.badges.value}
        </div>
      )}

      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[27px] p-6 md:p-7",
          hot ? "bg-[linear-gradient(180deg,#2a0d10_0%,#141418_38%,#111115_100%)]" : "bg-[linear-gradient(180deg,#1a1a20_0%,#111115_100%)]"
        )}
      >
        <div aria-hidden className={cn("pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl", hot ? "bg-gold/30" : "bg-white/[0.04]")} />

        <div className="relative mb-6 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className={cn("h-3 w-3 rounded-full bg-gradient-to-br", tier.dot, tier.ring)} />
              <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
            </div>
            <p className="mt-2 text-sm text-silver">{duration}</p>
          </div>
          {bonus && (
            <span className="shrink-0 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-light ring-1 ring-gold/30">{bonus}</span>
          )}
        </div>

        <div className="relative flex items-start gap-1 leading-none">
          <span className="font-display text-5xl font-extrabold tracking-tight text-white">{whole}</span>
          {cents && <span className="mt-1 font-display text-xl font-bold text-white/80">{cents}</span>}
        </div>
        <p className="mt-2 text-xs text-silver-500">/ {duration}</p>

        <div className="mb-5 mt-3 flex min-h-[1.75rem] flex-wrap items-center gap-2">
          {hasDiscount && (
            <>
              <span className="text-sm text-silver-500 line-through">{formatPrice(fullPrice, cur)}</span>
              <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold-light">
                {t.discount} · {fill(t.savings, { amount: formatPrice(savings, cur) })}
              </span>
            </>
          )}
        </div>

        <ConnectionSelector value={connections} onChange={setConnections} t={t} hot={hot} />
        <p className="mt-2 text-[11px] leading-snug text-silver-500">
          {t.connNoteA} <span className="text-gold-light">{t.connNoteB}</span>
        </p>

        <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <ul className="mb-7 space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-silver-light">
              <span
                className={cn(
                  "mt-px flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full",
                  hot ? "bg-gold text-white" : "bg-white/[0.08] text-gold-light"
                )}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <a
          href={buildWhatsAppLink(orderMessage)}
          toolname={`order_${plan.name.toLowerCase()}_plan`}
          tooldescription={fill(t.orderTool, { plan: plan.name, duration })}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "mt-auto flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-semibold transition-all duration-300",
            hot
              ? "bg-gold-gradient text-white shadow-glow hover:brightness-110"
              : "bg-white text-charcoal-950 hover:bg-white/90"
          )}
        >
          {t.order}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.div>
  );
}

export function PricingCards({ t, showHeading = true }: { t: T; showHeading?: boolean }) {
  return (
    <section id="preise" className="section relative">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-[120px]" />
      <div className="container relative">
        {showHeading && (
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl md:text-5xl">
              {t.titleA} <span className="text-gold-gradient">{t.titleB}</span>
            </h2>
            <p className="mt-5 text-lg text-silver-500">{t.subtitle}</p>
          </div>
        )}

        <div className="grid gap-7 pt-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {plans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} t={t} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-silver-500">{t.note}</p>
      </div>
    </section>
  );
}
