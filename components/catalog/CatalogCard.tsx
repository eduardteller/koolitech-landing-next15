import type { CatalogItem } from "@/lib/catalog";
import ProductCard from "./ProductCard";
import SeriesCard from "./SeriesCard";

/** A catalog card: a whole series or a single product. */
const CatalogCard = ({ item }: { item: CatalogItem }) =>
  "sizes" in item ? (
    <SeriesCard series={item} />
  ) : (
    <ProductCard product={item} />
  );

export const catalogKey = (item: CatalogItem) =>
  `${item.category}/${"sizes" in item ? item.series : item.slug}`;

export default CatalogCard;
