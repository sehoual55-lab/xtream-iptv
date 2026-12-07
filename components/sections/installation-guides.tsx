import Link from "next/link";
import { Tv, HardDrive, Check, ArrowRight, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { BrandLogo, type BrandKey } from "@/lib/brand-logos";
import { getDict, localePath, type Lang } from "@/lib/i18n";

/** App names and logos per guide (same order as the guides in the dictionary). */
const guideMeta: { app: string; logo?: BrandKey; icon?: LucideIcon }[] = [
  { app: "Smart IPTV / IBO Player", icon: Tv },
  { app: "Smarters Pro / TiviMate", logo: "amazon" },
  { app: "TiviMate", logo: "android" },
  { app: "Portal / Stalker", icon: HardDrive },
  { app: "Smarters Pro", logo: "appletv" },
  { app: "VLC / Smarters Pro", logo: "windows" },
  { app: "Smarters Pro / VLC", logo: "apple" },
  { app: "Smarters Pro", logo: "apple" },
  { app: "Smarters Pro / TiviMate", logo: "android" },
];

export function InstallationGuides({ lang = "tr", showLink = true }: { lang?: Lang; showLink?: boolean }) {
  const t = getDict(lang).install;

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

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.guides.map((g, i) => {
            const meta = guideMeta[i] ?? { app: "" };
            return (
              <Reveal key={g.title} delay={(i % 3) * 0.06} y={22} className="h-full">
                <div className="glass group h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal-900/60 ring-1 ring-white/[0.06]">
                      {meta.logo ? (
                        <BrandLogo brand={meta.logo} className="h-6 w-6 text-cyan" />
                      ) : meta.icon ? (
                        <meta.icon className="h-6 w-6 text-cyan" />
                      ) : null}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
                      <p className="text-xs text-silver-500">
                        {t.app}: {meta.app}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {g.steps.map((s, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-silver">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {showLink && (
          <div className="mt-10 text-center">
            <Link href={localePath(lang, "/installation")} className="btn-ghost">
              {t.more} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
