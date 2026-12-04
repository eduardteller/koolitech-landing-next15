import ProductDetail from "@/components/catalog/ProductDetail";
import JsonLd from "@/components/JsonLd";
import { getCategory, getProduct, getProducts } from "@/lib/catalog";
import { breadcrumbJsonLd, pageMetadata, summarize } from "@/lib/seo";
import { webpSize } from "@/lib/webp-size";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ kategooria: string; toode: string }>;
}

// No `dynamicParams = false` here: the catalog may be empty, and an
// unknown product is a 404 either way.
export const generateStaticParams = () =>
  getProducts().map(({ category, slug }) => ({
    kategooria: category,
    toode: slug,
  }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategooria, toode } = await params;
  const category = getCategory(kategooria);
  const product = getProduct(kategooria, toode);
  // Throwing here too (not just in the page) gives the 404 its own title.
  if (!category || !product) notFound();
  // "ITATOUCH HT-55D H 55" – Interaktiivsed ekraanid": the brand and model
  // code alone say nothing to someone searching for the kind of product.
  const name = [product.name, product.size].filter(Boolean).join(" ");
  return pageMetadata({
    title: `${name} – ${category.title}`,
    description: summarize(product.description ?? product.tagline),
    path: `/tooted/${category.slug}/${product.slug}`,
    image: product.image
      ? {
          url: product.image,
          alt: product.name,
          ...(webpSize(product.image) ?? {}),
        }
      : undefined,
  });
}

export default async function ProductPage({ params }: Props) {
  const { kategooria, toode } = await params;
  const category = getCategory(kategooria);
  const product = getProduct(kategooria, toode);
  if (!category || !product) notFound();

  // Same trail as the visible breadcrumb in ProductDetail. No Product
  // markup: without a price or reviews Google reports it as invalid.
  const breadcrumb = breadcrumbJsonLd([
    { name: "Tooted", path: "/tooted" },
    { name: category.title, path: `/tooted/${category.slug}` },
    { name: product.name, path: `/tooted/${category.slug}/${product.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <ProductDetail product={product} category={category} />
    </>
  );
}
