import { LegalPage, pageMetadata } from "@/components/pages/simple-pages";

export const metadata = pageMetadata("agb");

export default function Page() {
  return <LegalPage kind="agb" />;
}
