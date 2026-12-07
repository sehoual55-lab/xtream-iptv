import { PricingPage, pageMetadata } from "@/components/pages/simple-pages";
import { notFound } from "next/navigation";
import { PREFIXED_LOCALES, isPrefixedLang } from "@/lib/i18n/config";

export const dynamicParams = false;
export function generateStaticParams() {
  return PREFIXED_LOCALES.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

async function langOf(props: Props) {
  const { lang } = await props.params;
  if (!isPrefixedLang(lang)) notFound();
  return lang;
}

export async function generateMetadata(props: Props) {
  const lang = await langOf(props);
  return pageMetadata("preise", lang);
}

export default async function Page(props: Props) {
  const lang = await langOf(props);
  return <PricingPage lang={lang} />;
}
