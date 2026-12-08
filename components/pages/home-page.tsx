import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { FilmShowcase } from "@/components/sections/film-showcase";
import { Dashboard } from "@/components/sections/dashboard";
import { Trusted } from "@/components/sections/trusted";
import { SupportedDevices } from "@/components/sections/supported-devices";
import { Categories } from "@/components/sections/categories";
import { Pricing } from "@/components/sections/pricing";
import { InstallationGuides } from "@/components/sections/installation-guides";
import { Testimonials } from "@/components/sections/testimonials";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { BlogLatest } from "@/components/sections/blog-latest";
import { ContactForm } from "@/components/sections/contact-form";
import { Cta } from "@/components/sections/cta";
import { SectionHeading } from "@/components/section-heading";
import { JsonLd } from "@/components/jsonld";
import { authorJsonLd, buildMetadata, faqJsonLd, latestPostsJsonLd, productJsonLd, webAppJsonLd, webPageJsonLd } from "@/lib/seo";
import { blogPosts } from "@/data/blog";
import { getShowcase } from "@/lib/tmdb";
import { getDict, localePath, type Lang } from "@/lib/i18n";

export function homeMetadata(lang: Lang) {
  const m = getDict(lang).meta.home;
  return buildMetadata({ title: m.title, description: m.description, path: "/", lang, absoluteTitle: true });
}

export async function HomePage({ lang = "tr" }: { lang?: Lang }) {
  const posters = await getShowcase();
  const d = getDict(lang);
  const homeFaqs = d.faqs.slice(0, 6);
  const isTr = lang === "tr";

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: d.meta.home.title, description: d.meta.home.description, path: "/", lang }),
          faqJsonLd(homeFaqs),
          ...(isTr
            ? [
                webAppJsonLd(),
                authorJsonLd(),
                latestPostsJsonLd(
                  blogPosts.slice(0, 3).map((p) => ({ title: p.title, description: p.description, date: p.date, slug: p.slug, image: p.cover }))
                ),
              ]
            : []),
          productJsonLd({ name: "Gold", price: 49.99, description: d.meta.home.description, lang }),
        ]}
      />

      <Hero posters={posters} lang={lang} />
      <Pricing lang={lang} />
      <Dashboard lang={lang} />
      <Trusted lang={lang} />
      <SupportedDevices lang={lang} />
      <Categories lang={lang} />
      <FilmShowcase posters={posters} lang={lang} />
      <InstallationGuides lang={lang} />
      <Testimonials lang={lang} />

      <section className="section">
        <div className="container">
          <SectionHeading
            title={
              <>
                {d.home.faqTitleA} <span className="text-gold-gradient">{d.home.faqTitleB}</span>
              </>
            }
            subtitle={d.home.faqSubtitle}
          />
          <div className="mt-12">
            <FaqAccordion items={homeFaqs} />
          </div>
          <div className="mt-8 text-center">
            <Link href={localePath(lang, "/faq")} className="btn-ghost">
              {d.home.allFaq} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The blog is only written in Turkish */}
      {isTr && <BlogLatest />}

      <section className="section pt-0">
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <SectionHeading
              title={
                <>
                  {d.home.contactTitleA} <span className="text-gold-gradient">{d.home.contactTitleB}</span>
                </>
              }
              subtitle={d.home.contactSubtitle}
            />
            <div className="mt-10">
              <ContactForm t={d.contactForm} action={localePath(lang, "/kontakt")} />
            </div>
          </div>
        </div>
      </section>

      <Cta lang={lang} />
    </>
  );
}
