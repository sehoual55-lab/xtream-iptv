import { Users, ServerCog, CalendarClock, Gauge } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getDict, type Lang } from "@/lib/i18n";

const icons = [Users, ServerCog, CalendarClock, Gauge];

export function Trusted({ lang = "tr" }: { lang?: Lang }) {
  const t = getDict(lang).trusted;

  return (
    <section className="section relative">
      <div className="container">
        <SectionHeading
          title={
            <>
              {t.titleA} <span className="text-gold-gradient">{t.titleB}</span>
            </>
          }
          subtitle={t.subtitle}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.stats.map((s, i) => {
            const Icon = icons[i] ?? Users;
            return (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="hud relative overflow-hidden rounded-2xl p-6">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px animate-data-stream bg-gradient-to-r from-transparent via-ice/60 to-transparent" />
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4 font-display text-3xl font-extrabold text-white md:text-4xl">{s.value}</div>
                  <div className="mt-1 font-medium text-white">{s.label}</div>
                  <div className="font-mono text-[11px] tracking-wide text-silver-500">{s.sub}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
