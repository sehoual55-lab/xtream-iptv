import {
  Trophy, Clapperboard, MonitorPlay, Baby, Globe2, Newspaper, Sparkles, GraduationCap,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { getDict, type Lang } from "@/lib/i18n";

const icons = [Trophy, Clapperboard, MonitorPlay, Baby, Globe2, Newspaper, Sparkles, GraduationCap];

export function Categories({ lang = "tr" }: { lang?: Lang }) {
  const t = getDict(lang).categories;
  return (
    <section className="section relative">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-cyan/5 blur-[120px]" />
      <div className="container relative">
        <SectionHeading
          title={
            <>
              {t.titleA}{" "}
              <span className="text-gold-gradient">{t.titleB}</span>
            </>
          }
          subtitle={t.subtitle}
        />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.items.map((c, i) => {
            const Icon = icons[i] ?? Trophy;
            return (
            <Reveal key={c.title} delay={(i % 4) * 0.06} y={22} className="h-full">
            <div className="glass group relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
              <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan/0 blur-2xl transition-all duration-500 group-hover:bg-cyan/20" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/10 text-cyan transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-white">{c.title}</h3>
              <p className="relative mt-1.5 text-sm text-silver-500">{c.desc}</p>
              <p className="relative mt-3 text-xs font-medium text-cyan">{c.count}</p>
            </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
