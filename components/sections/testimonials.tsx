import Image from "next/image";
import { Star, BadgeCheck } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site.config";
import { SectionHeading } from "@/components/section-heading";
import { getDict, fill, NUMBER_LOCALES, type Lang } from "@/lib/i18n";

export function Testimonials({ lang = "tr" }: { lang?: Lang }) {
  const t = getDict(lang).testimonials;
  const stats = getDict(lang).trusted.stats;
  const rating = lang === "en" ? siteConfig.trust.rating.replace(",", ".") : siteConfig.trust.rating;

  return (
    <section className="section relative">
      <div className="pointer-events-none absolute right-1/4 top-20 h-72 w-72 rounded-full bg-emerald/5 blur-[120px]" />
      <div className="container relative">
        <SectionHeading
          title={
            <>
              {fill(t.titleA, { count: stats[0]?.value ?? siteConfig.trust.customersCount })}{" "}
              <span className="text-gold-gradient">{t.titleB}</span>
            </>
          }
          subtitle={fill(t.subtitle, {
            reviews: siteConfig.trust.reviewCount.toLocaleString(NUMBER_LOCALES[lang]),
            rating,
          })}
        />
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-charcoal-950 to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-charcoal-950 to-transparent md:w-24" />

        <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 md:px-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]">
          {testimonials.map((item, i) => (
            <figure
              key={item.name}
              className="glass flex w-[300px] shrink-0 snap-start flex-col rounded-3xl p-6 sm:w-[360px]"
            >
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: item.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{t.texts[i] ?? item.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt={fill(t.avatarAlt, { name: item.name, city: item.city })}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    {item.name}
                    {item.verified && <BadgeCheck className="h-4 w-4 text-emerald" />}
                  </div>
                  <div className="text-xs text-slate-400">
                    {item.city} · {fill(t.plan, { plan: item.plan.replace(/\s*Paket$/, "") })}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-3 text-center text-xs text-slate-500">{t.scroll}</p>
      </div>
    </section>
  );
}
