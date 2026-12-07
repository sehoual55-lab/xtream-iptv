import {
  ServerCog, MonitorPlay, Database, Film, RefreshCw, Globe2, ShieldCheck, Zap, Headphones,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { getDict, type Lang } from "@/lib/i18n";

const icons = [ServerCog, MonitorPlay, Database, Film, Zap, ShieldCheck, RefreshCw, Globe2, Headphones];

export function Dashboard({ lang = "tr" }: { lang?: Lang }) {
  const t = getDict(lang).dashboard;
  return (
    <section className="section relative">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 rounded-full bg-orange/5 blur-[120px]" />
      <div className="container relative">
        <SectionHeading
          title={
            <>
              {t.titleA} <span className="text-gold-gradient">{t.titleB}</span>
            </>
          }
          subtitle={t.subtitle}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.features.map((f, i) => {
            const Icon = icons[i] ?? Zap;
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                <div className="hud group h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10 text-orange transition-colors group-hover:bg-orange/20">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-500">{f.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
