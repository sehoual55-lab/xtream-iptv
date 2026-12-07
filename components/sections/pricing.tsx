import { PricingCards } from "@/components/sections/pricing-cards";
import { getDict, type Lang } from "@/lib/i18n";

export function Pricing({ lang = "tr", showHeading = true }: { lang?: Lang; showHeading?: boolean }) {
  return <PricingCards t={getDict(lang).pricing} showHeading={showHeading} />;
}
