import Terms from "@/components/Terms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kasutustingimused",
  description:
    "Veebisaidi koolitech.ee kasutustingimused: litsents, vastutuse välistamine, küpsised, lingid teistele veebisaitidele ja vaidluste lahendamine.",
  path: "/terms",
});

const page = () => {
  return <Terms />;
};

export default page;
