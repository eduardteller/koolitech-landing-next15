import Cookies from "@/components/Cookies";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Küpsiste kasutamine",
  description:
    "Milliseid küpsiseid koolitech.ee kasutab, milleks neid vaja on ja kuidas saate küpsiseid oma brauseris hallata või keelata.",
  path: "/cookies",
});

const page = () => {
  return <Cookies />;
};

export default page;
