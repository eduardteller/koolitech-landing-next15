import Home from "@/components/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "E-Kell koolikellade süsteem",
  description:
    "E-Kell on KooliTechi nutikas süsteem koolikellade ja häirete jaoks. Halda kellasid, tunniplaane ja häireid ühest kohast ja igast seadmest.",
  path: "/ekell",
});

export default function EkellPage() {
  return <Home />;
}
