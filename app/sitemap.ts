import { getCategories, getProducts } from "@/lib/catalog";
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

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...getCategories().map(({ slug }) => `/tooted/${slug}`),
    ...getProducts().map(
      ({ category, slug }) => `/tooted/${category}/${slug}`,
    ),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
