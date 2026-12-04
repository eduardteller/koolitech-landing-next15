import { categories } from "@/content/categories";
import type { ProductSeries } from "@/lib/catalog";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SizeLinks from "./SizeLinks";

/* One card for all sizes of a series, laid out like ProductCard. Links
   can't nest, so the title link stretches over the card (::after) and
   opens the first size, while each size link sits above it. Client-safe
   like ProductCard: it imports only the category list. */
const SeriesCard = ({ series }: { series: ProductSeries }) => {
  const { Icon } = categories.find((c) => c.slug === series.category)!;
  const first = series.sizes[0];
  const last = series.sizes[series.sizes.length - 1];
  // "ITATOUCH H-seeria": the series name alone doesn't say whose it is.
  const title = [series.brand, series.series].filter(Boolean).join(" ");
  const range =
    series.sizes.length > 1
      ? `${first.size?.replace(/"$/, "")}–${last.size}`
      : first.size;

  return (
    <article className="group border-line bg-ground hover:border-primary-line relative flex h-full flex-col rounded-xl border p-5 shadow-sm transition">
      <div
        className={`${series.image ? "bg-white" : "bg-surface"} relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg`}
      >
        {series.image ? (
          <Image
            src={series.image}
            alt={title}
            fill
            sizes="(min-width: 1280px) 20rem, (min-width: 640px) 45vw, 90vw"
            className="object-contain p-4"
          />
        ) : (
          <span className="bg-primary-tint flex h-16 w-16 items-center justify-center rounded-xl">
            <Icon
              size={30}
              strokeWidth={1.75}
              className="text-accent"
              aria-hidden="true"
            />
          </span>
        )}
      </div>

      {range && (
        <span className="border-primary-line text-accent mt-5 self-start rounded-full border px-3 py-0.5 text-xs font-semibold">
          {range}
        </span>
      )}
      <h3 className="text-ink mt-3 text-lg leading-snug font-semibold">
        <Link
          href={`/tooted/${first.category}/${first.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl"
        >
          {title}
        </Link>
      </h3>
      <p className="text-muted mt-1 text-sm leading-relaxed">
        {series.tagline}
      </p>

      <ul className="mt-4 mb-5 flex flex-col gap-2 text-sm">
        {series.highlights.slice(0, 3).map((highlight) => (
          <li key={highlight} className="flex items-start gap-2">
            <Check
              size={16}
              strokeWidth={2.5}
              className="text-accent mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span className="text-muted">{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto mb-5">
        <p className="text-muted mb-2 text-xs font-semibold tracking-wider uppercase">
          Suurused
        </p>
        <SizeLinks sizes={series.sizes} />
      </div>

      <div className="border-line flex items-center justify-between border-t pt-4 text-sm font-semibold">
        <span className="text-accent">Küsi hinda</span>
        <span className="text-muted group-hover:text-ink transition">
          Vaata lähemalt →
        </span>
      </div>
    </article>
  );
};

export default SeriesCard;
