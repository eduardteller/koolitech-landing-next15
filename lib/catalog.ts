import {
  categories,
  type Category,
  type CategorySlug,
} from "@/content/categories";
import { products, seriesCards } from "@/content/products";

/** A picture on the product page, with its alt text. */
export type ProductImage = { src: string; alt: string };

export type Product = {
  slug: string;
  /** Shown name; starts with the brand when there is one ("Hisense 65WE3FE"). */
  name: string;
  sku?: string;
  /** Manufacturer: names a series card and its filter chip. */
  brand?: string;
  category: CategorySlug;
  /** Series or sub-type ("Value", "Kinnitused"): the card badge and filter chip. */
  series?: string;
  size?: string;
  /** One line on the card. */
  tagline: string;
  /** Paragraph on the product page. */
  description?: string;
  highlights: string[];
  specs?: { label: string; value: string; note?: string }[];
  /** Path under public/, e.g. /assets/products/x.png */
  image?: string;
  /** More photos after `image`, for the gallery on the product page. */
  gallery?: ProductImage[];
  /** Dimension drawings, shown under the specs. WebP, so their size can
      be read from the file (lib/webp-size.ts). */
  drawings?: ProductImage[];
  order?: number;
};

/** The sizes of a series in content/products.ts `seriesCards`, shown as
    one catalog card. */
export type ProductSeries = {
  series: string;
  brand?: string;
  category: CategorySlug;
  tagline: string;
  highlights: string[];
  image?: string;
  /** The products, smallest first; the card links to the first. */
  sizes: Product[];
};

/** A card in the catalog: a single product or a whole series. */
export type CatalogItem = Product | ProductSeries;

// Hidden categories are switched off everywhere: no nav entry or page,
// and their products are left out of every list.
const shownCategories = categories.filter(
  (category: Category) => !category.hidden,
);
const shownProducts = products.filter((product) =>
  shownCategories.some((category) => category.slug === product.category),
);

export const getCategory = (slug: string) =>
  shownCategories.find((category) => category.slug === slug);

const hasProducts = (slug: CategorySlug) =>
  shownProducts.some((product) => product.category === slug);

/** Categories with products first, then the empty ones; each group keeps
    the content/categories.ts order (sort is stable). */
export const getCategories = () =>
  [...shownCategories].sort(
    (a, b) => Number(hasProducts(b.slug)) - Number(hasProducts(a.slug)),
  );

// Explicit order first, then alphabetical. Unordered products sort last
// (Infinity - Infinity is NaN, which falls through to the name compare).
const byOrder = (a: Product, b: Product) =>
  (a.order ?? Infinity) - (b.order ?? Infinity) ||
  a.name.localeCompare(b.name, "et");

export const getProducts = (category?: CategorySlug) =>
  shownProducts
    .filter((product) => !category || product.category === category)
    .sort(byOrder);

export const getProduct = (category: string, slug: string) =>
  shownProducts.find(
    (product) => product.category === category && product.slug === slug,
  );

const isGrouped = (product: Product) =>
  !!product.series && product.series in seriesCards;

/** Products as catalog cards: the sizes of a grouped series fold into one
    card, placed where its first size would be. */
const toCards = (list: Product[]): CatalogItem[] => {
  const groups = new Map<string, ProductSeries>();
  return list.flatMap((product): CatalogItem[] => {
    if (!isGrouped(product)) return [product];
    const series = product.series!;
    const key = `${product.category}/${series}`;
    const group = groups.get(key);
    if (group) {
      group.sizes.push(product);
      return [];
    }
    const created: ProductSeries = {
      series,
      brand: product.brand,
      category: product.category,
      tagline: seriesCards[series].tagline,
      highlights: product.highlights,
      image: product.image,
      sizes: [product],
    };
    groups.set(key, created);
    return [created];
  });
};

export const getCatalog = (category?: CategorySlug) =>
  toCards(getProducts(category));

/** The other sizes of a grouped series, including this one; empty when
    the product is not part of one. */
export const getSizes = (product: Product) =>
  isGrouped(product)
    ? getProducts(product.category).filter((p) => p.series === product.series)
    : [];

/** Other cards from the same category; a grouped product's own series is
    left out, as its sizes are on the page already. */
export const getRelated = (product: Product, count = 3) =>
  getCatalog(product.category)
    .filter((item) =>
      "sizes" in item
        ? !item.sizes.some((p) => p.slug === product.slug)
        : item.slug !== product.slug,
    )
    .slice(0, count);

/** Contact form link that prefills the message (see app/contact/page.tsx). */
export const quoteHref = (subject: string, key: "toode" | "teema" = "toode") =>
  `/contact?${key}=${encodeURIComponent(subject)}`;
