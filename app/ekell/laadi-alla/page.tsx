import EkellDownload from "@/components/EkellDownload";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Laadi alla E-Kell",
  description:
    "Laadi alla E-Kella töölauarakendus Windowsile ja paigalda see kooli arvutisse paari minutiga.",
  path: "/ekell/laadi-alla",
});

// Re-render every ten minutes, so a new release shows up on its own.
export const revalidate = 600;

export default function EkellDownloadPage() {
  return <EkellDownload />;
}
