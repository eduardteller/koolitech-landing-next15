import EkellDocs from "@/components/EkellDocs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "E-Kell dokumentatsioon",
  description:
    "E-Kella kasutusjuhend: paigaldamine, tunniplaanid ja kellad, häired, häälesalvestus, MP3-failid ja raadio, E-Kell Webi kasutamine ning tõrkeotsing.",
  path: "/ekell/docs",
});

export default function EkellDocsPage() {
  return <EkellDocs />;
}
