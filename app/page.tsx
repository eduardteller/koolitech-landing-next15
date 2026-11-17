import Company from "@/components/Company";
import JsonLd from "@/components/JsonLd";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "KooliTech | Tarkvara ja tehnika koolidele",
  absoluteTitle: true,
  description:
    "KooliTech on Eesti IT-ettevõte, mis varustab koole tarkvara ja tehnikaga ning paigaldab selle kohapeal. Meie lipulaev on koolikellade süsteem E-Kell.",
  path: "/",
});

export default function Landing() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <Company />
    </>
  );
}
