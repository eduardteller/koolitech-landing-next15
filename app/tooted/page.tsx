import CatalogShell from "@/components/catalog/CatalogShell";
import ProductBrowser from "@/components/catalog/ProductBrowser";
import { getCatalog } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tootevalik",
  description:
    "Hisense ja ITATOUCH interaktiivsed ekraanid, IP- ja analoogkõlarid, võimendid, interkomid ja muu koolitehnika koos paigalduse ja toega.",
  path: "/tooted",
});

export default function ProductsPage() {
  return (
    <CatalogShell
      title="Koolitehnika klassist koolihoovini"
      lead="Valime koolile sobiva tehnika, paneme komplekti kokku ning paigaldame ja seadistame selle kohapeal."
    >
      <h2 className="sr-only">Kõik tooted</h2>
      <ProductBrowser items={getCatalog()} />
    </CatalogShell>
  );
}
