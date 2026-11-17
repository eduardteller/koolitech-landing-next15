import type { Product } from "@/lib/catalog";
import Link from "next/link";

interface Props {
  sizes: Product[];
  /** Slug of the product being viewed; its size is marked current. */
  current?: string;
}

/* The sizes of a series, each linking to its own product page. Used on
   the series card and as the size switcher on a product page. The links
   are `relative z-10` so they sit above the card's stretched link. */
const SizeLinks = ({ sizes, current }: Props) => (
  <ul className="flex flex-wrap gap-1.5">
    {sizes.map((product) => {
      const active = product.slug === current;
      return (
        <li key={product.slug}>
          <Link
            href={`/tooted/${product.category}/${product.slug}`}
            aria-current={active ? "page" : undefined}
            className={`relative z-10 block rounded-lg border px-2.5 py-1.5 text-sm font-semibold tabular-nums transition ${
              active
                ? "border-primary-line bg-primary-tint text-accent"
                : "border-line bg-surface text-ink hover:border-primary-line hover:text-accent"
            }`}
          >
            <span className="sr-only">{product.name}, </span>
            {product.size}
          </Link>
        </li>
      );
    })}
  </ul>
);

export default SizeLinks;
