import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

// The canonical drops ?toode= / ?teema=, so the prefilled variants linked
// from every product page count as this one page.
export const metadata = pageMetadata({
  title: "Kontakt",
  description:
    "Küsi KooliTechilt hinnapakkumist koolitehnikale või abi E-Kella kasutamisel. Kirjuta meile ja tuleme kohale, konsultatsioon on tasuta.",
  path: "/contact",
});

interface Props {
  // ?toode=<product name> from a product page, ?teema=<subject> from a
  // category page; either prefills the message.
  searchParams: Promise<{ toode?: string | string[]; teema?: string | string[] }>;
}

const first = (value?: string | string[]) =>
  (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 120);

const page = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const toode = first(params.toode);
  const teema = first(params.teema);

  const initialText = toode
    ? `Soovin hinnapakkumist: ${toode}\n\n`
    : teema
      ? `Teema: ${teema}\n\n`
      : "";

  return <Contact initialText={initialText} />;
};

export default page;
