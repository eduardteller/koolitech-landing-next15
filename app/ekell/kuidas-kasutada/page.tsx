import EkellGuide from "@/components/EkellGuide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kuidas E-Kella kasutada",
  description:
    "Samm-sammult juhend: ühenda kooli arvuti helisüsteemiga, paigalda E-Kell, sisesta litsentsivõti ja halda kellasid E-Kell Webis.",
  path: "/ekell/kuidas-kasutada",
});

export default function EkellGuidePage() {
  return <EkellGuide />;
}
