import { LegalPage, pageMetadata } from "@/components/pages/simple-pages";

export const metadata = pageMetadata("datenschutz");

export default function Page() {
  return <LegalPage kind="datenschutz" />;
}
