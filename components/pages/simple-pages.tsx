/**
 * Pricing, installation, FAQ, contact and legal pages — shared by the Turkish address (/preise)
 * and the translated ones (/fr/preise, /de/preise …).
 */
import Link from "next/link";
import { ArrowRight, MessageCircle, Clock, Zap } from "lucide-react";
import { buildMetadata, faqJsonLd, productJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHero } from "@/components/page-hero";
import { Pricing } from "@/components/sections/pricing";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { InstallationGuides } from "@/components/sections/installation-guides";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Cta } from "@/components/sections/cta";
import { JsonLd } from "@/components/jsonld";
import { plans } from "@/config/pricing.config";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { getDict, fill, localePath, type Lang } from "@/lib/i18n";

type MetaKey = "preise" | "installation" | "faq" | "kontakt" | "agb" | "datenschutz";
const PATHS: Record<MetaKey, string> = {
  preise: "/preise",
  installation: "/installation",
  faq: "/faq",
  kontakt: "/kontakt",
  agb: "/agb",
  datenschutz: "/datenschutz",
};

export function pageMetadata(key: MetaKey, lang: Lang = "tr") {
  const m = getDict(lang).meta[key];
  return buildMetadata({ title: m.title, description: m.description, path: PATHS[key], lang });
}

/* ── Pricing ─────────────────────────────────────────────────────────── */
export function PricingPage({ lang = "tr" }: { lang?: Lang }) {
  const d = getDict(lang);
  const p = d.pages.preise;
  const priceFaqs = d.faqs.slice(0, 5);
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(priceFaqs),
          ...plans.map((plan) =>
            productJsonLd({
              name: plan.name,
              price: plan.price,
              lang,
              description: fill(p.productDescription, {
                plan: plan.name,
                duration: d.pricing.plans[plan.id as keyof typeof d.pricing.plans]?.duration ?? plan.duration,
              }),
            })
          ),
        ]}
      />
      <Breadcrumbs lang={lang} items={[{ name: p.crumb, path: localePath(lang, "/preise") }]} />
      <PageHero
        title={
          <>
            {p.titleA} <span className="text-gold-gradient">{p.titleB}</span>
          </>
        }
        description={p.description}
      />
      <Pricing lang={lang} showHeading={false} />
      <section className="section pt-0">
        <div className="container">
          <SectionHeading title={p.faqTitle} />
          <div className="mt-12">
            <FaqAccordion items={priceFaqs} />
          </div>
        </div>
      </section>
      <Cta lang={lang} />
    </>
  );
}

/* ── Installation ────────────────────────────────────────────────────── */
export function InstallationPage({ lang = "tr" }: { lang?: Lang }) {
  const d = getDict(lang);
  const p = d.pages.installation;
  return (
    <>
      <Breadcrumbs lang={lang} items={[{ name: p.crumb, path: localePath(lang, "/installation") }]} />
      <PageHero
        title={
          <>
            {p.titleA} <span className="text-gold-gradient">{p.titleB}</span> {p.titleC}
          </>
        }
        description={p.description}
      />
      <InstallationGuides lang={lang} showLink={false} />
      <section className="pb-4">
        <div className="container">
          <div className="hud mx-auto max-w-3xl rounded-3xl p-8 text-center">
            <h2 className="font-display text-xl font-semibold text-white">{p.helpTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-silver-500">{p.helpText}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={buildWhatsAppLink(p.helpMessage)} target="_blank" rel="noopener noreferrer" className="btn-emerald">
                {d.common.whatsapp}
              </a>
              <Link href={localePath(lang, "/preise")} className="btn-ghost">
                {d.common.toPrices} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Cta lang={lang} />
    </>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────── */
export function FaqPage({ lang = "tr" }: { lang?: Lang }) {
  const d = getDict(lang);
  const p = d.pages.faq;
  return (
    <>
      <JsonLd data={faqJsonLd(d.faqs)} />
      <Breadcrumbs lang={lang} items={[{ name: p.crumb, path: localePath(lang, "/faq") }]} />
      <PageHero
        title={
          <>
            <span className="text-gold-gradient">{p.titleA}</span> {p.titleB}
          </>
        }
        description={p.description}
      />
      <section className="section pt-8">
        <div className="container">
          <FaqAccordion items={d.faqs} />
        </div>
      </section>
      <Cta lang={lang} />
    </>
  );
}

/* ── Contact ─────────────────────────────────────────────────────────── */
export function ContactPage({ lang = "tr" }: { lang?: Lang }) {
  const d = getDict(lang);
  const p = d.pages.kontakt;
  const channels = [
    { icon: MessageCircle, title: p.waTitle, value: p.waValue, href: buildWhatsAppLink(d.common.whatsappDefault), accent: "emerald" as const },
    { icon: Zap, title: p.deliveryTitle, value: p.deliveryValue, href: buildWhatsAppLink(p.deliveryMessage), accent: "gold" as const },
  ];
  return (
    <>
      <Breadcrumbs lang={lang} items={[{ name: p.crumb, path: localePath(lang, "/kontakt") }]} />
      <PageHero
        title={
          <>
            {p.titleA} <span className="text-gold-gradient">{p.titleB}</span>
          </>
        }
        description={p.description}
      />
      <section className="section pt-8">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="grid content-start gap-4">
              {channels.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      c.accent === "emerald" ? "bg-emerald/10 text-emerald" : "bg-orange/10 text-orange"
                    }`}
                  >
                    <c.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{c.title}</p>
                    <p className="text-sm text-silver-500">{c.value}</p>
                  </div>
                </a>
              ))}
              <div className="hud flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] text-silver">
                  <Clock className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-semibold text-white">{p.availTitle}</p>
                  <p className="text-sm text-silver-500">{p.availValue}</p>
                </div>
              </div>
            </div>
            <ContactForm t={d.contactForm} action={localePath(lang, "/kontakt")} />
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Terms & privacy ─────────────────────────────────────────────────── */
export function LegalPage({ lang = "tr", kind }: { lang?: Lang; kind: "agb" | "datenschutz" }) {
  const l = getDict(lang).pages.legal;
  const isTerms = kind === "agb";
  const title = isTerms ? l.agbTitle : l.privacyTitle;
  const sections = isTerms ? l.agb : l.privacy;
  const note = isTerms ? l.agbNote : l.privacyNote;
  return (
    <>
      <Breadcrumbs lang={lang} items={[{ name: title, path: localePath(lang, `/${kind}`) }]} />
      <PageHero title={title} />
      <section className="section pt-8">
        <div className="container">
          <div className="mx-auto max-w-3xl space-y-8 text-silver">
            <p className="text-sm text-silver-500">{l.updated}</p>
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-xl font-semibold text-white">{s.title}</h2>
                <p className="mt-2 leading-relaxed">{fill(s.body, { domain: siteConfig.domain })}</p>
              </div>
            ))}
            <p className="text-sm text-silver-500">{note}</p>
          </div>
        </div>
      </section>
    </>
  );
}
