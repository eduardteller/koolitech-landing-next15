import PrivacyPolicy from "@/components/PrivacyPolicy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privaatsuspoliitika",
  description:
    "Kuidas KooliTech OÜ kogub ja kasutab koolitech.ee külastajate isikuandmeid ning millised õigused teil oma andmete kaitseks on.",
  path: "/privacy",
});

const page = () => {
  return <PrivacyPolicy />;
};

export default page;
