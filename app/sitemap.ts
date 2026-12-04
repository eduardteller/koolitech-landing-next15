import { getCategories, getProducts, type Product } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

// Fixed pages; the catalog adds its categories and products below, so a
// new product is listed as soon as it is in content/products.ts.
const pages = [
  "/",
  "/ekell",
  "/ekell/kuidas-kasutada",
  "/ekell/laadi-alla",
  "/ekell/docs",
  "/tooted",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

// A product page's pictures, so image search can find them.
const productImages = (product: Product) =>
  [
    product.image,
    ...(product.gallery ?? []).map((image) => image.src),
    ...(product.drawings ?? []).map((image) => image.src),
  ].flatMap((src) => (src ? [`${SITE_URL}${src}`] : []));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[
      ...pages,
      ...getCategories().map(({ slug }) => `/tooted/${slug}`),
    ].map((path) => ({ url: url(path) })),
    ...getProducts().map((product) => {
      const images = productImages(product);
      return {
        url: url(`/tooted/${product.category}/${product.slug}`),
        ...(images.length > 0 && { images }),
      };
    }),
  ];
}
