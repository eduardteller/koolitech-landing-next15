import CatalogShell from "@/components/catalog/CatalogShell";
import EmptyCategory from "@/components/catalog/EmptyCategory";
import ProductBrowser from "@/components/catalog/ProductBrowser";
import { getCatalog, getCategories, getCategory } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ kategooria: string }>;
}

// Only the known, non-hidden categories exist; anything else is a 404.
export const dynamicParams = false;

export const generateStaticParams = () =>
  getCategories().map(({ slug }) => ({ kategooria: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).kategooria);
  if (!category) return {};
  return pageMetadata({
    title: `${category.title} | KooliTech tootevalik`,
    absoluteTitle: true,
    // The category line alone is too short for a search snippet.
    description: `${category.description} Valime koolile sobiva tehnika ning paigaldame ja seadistame selle kohapeal.`,
    path: `/tooted/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).kategooria);
  if (!category) notFound();

  const items = getCatalog(category.slug);

  return (
    <CatalogShell
      title={category.title}
      lead={category.description}
      active={category.slug}
    >
      {items.length > 0 ? (
        <>
          {/* Keeps the outline h1 → h2 → card h3, as on /tooted. */}
          <h2 className="sr-only">Tooted</h2>
          <ProductBrowser items={items} />
        </>
      ) : (
        <EmptyCategory category={category} />
      )}
    </CatalogShell>
  );
}
