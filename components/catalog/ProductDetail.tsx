import type { Category } from "@/content/categories";
import {
  getRelated,
  getSizes,
  quoteHref,
  type Product,
  type ProductImage,
} from "@/lib/catalog";
import { webpSize } from "@/lib/webp-size";
import { Check, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "../CtaBand";
import Footer from "../Footer";
import HeaderPrimary from "../HeaderPrimary";
import SpecPlate from "../SpecPlate";
import CatalogCard, { catalogKey } from "./CatalogCard";
import ProductGallery from "./ProductGallery";
import SizeLinks from "./SizeLinks";

interface Props {
  product: Product;
  category: Category;
}

const ProductDetail = ({ product, category }: Props) => {
  const { Icon } = category;
  const badge = [product.series, product.size].filter(Boolean).join(" · ");
  const related = getRelated(product);
  const sizes = getSizes(product);
  const images: ProductImage[] = product.image
    ? [{ src: product.image, alt: product.name }, ...(product.gallery ?? [])]
    : [];
  const drawings = product.drawings ?? [];
  const hasSpecs = !!product.specs && product.specs.length > 0;

  return (
    <>
      <HeaderPrimary />
      <div className="relative overflow-x-hidden">
        <main>
          <section className="ruled-paper bg-ground relative">
            <div className="relative mx-auto max-w-screen-xl px-6 pt-10 pb-24 sm:px-8">
              <nav aria-label="Leivapuru" className="text-muted text-sm">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <Link href="/tooted" className="hover:text-ink transition">
                      Tooted
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight size={14} strokeWidth={2} />
                  </li>
                  <li>
                    <Link
                      href={`/tooted/${category.slug}`}
                      className="hover:text-ink transition"
                    >
                      {category.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight size={14} strokeWidth={2} />
                  </li>
                  <li aria-current="page" className="text-ink">
                    {product.name}
                  </li>
                </ol>
              </nav>

              <div className="mt-10 grid items-start gap-12 md:grid-cols-2">
                {images.length > 0 ? (
                  <ProductGallery images={images} />
                ) : (
                  <div className="bg-surface border-line relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border shadow-sm">
                    <span className="bg-primary-tint flex h-24 w-24 items-center justify-center rounded-xl">
                      <Icon
                        size={44}
                        strokeWidth={1.5}
                        className="text-accent"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                )}

                <div>
                  {badge && (
                    <span className="border-primary-line text-accent rounded-full border px-3 py-0.5 text-xs font-semibold">
                      {badge}
                    </span>
                  )}
                  <h1 className="text-ink mt-4 text-4xl leading-[1.1] font-semibold tracking-tight md:text-5xl">
                    {product.name}
                  </h1>
                  <p className="text-ink mt-5 text-lg leading-relaxed">
                    {product.tagline}
                  </p>
                  {product.description && (
                    <p className="text-muted mt-4 leading-relaxed">
                      {product.description}
                    </p>
                  )}

                  <ul className="mt-8 flex flex-col gap-3">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <Check
                          size={20}
                          strokeWidth={2.5}
                          className="text-accent mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-muted leading-relaxed">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {sizes.length > 1 && (
                    <nav aria-labelledby="sizes-title" className="mt-8">
                      <p
                        id="sizes-title"
                        className="text-muted mb-2 text-xs font-semibold tracking-wider uppercase"
                      >
                        {product.series} suurused
                      </p>
                      <SizeLinks sizes={sizes} current={product.slug} />
                    </nav>
                  )}

                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <Link
                      href={quoteHref(product.name)}
                      className="bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active rounded-lg px-6 py-3 font-semibold transition duration-150"
                    >
                      Küsi pakkumist
                    </Link>
                    <Link
                      href={`/tooted/${category.slug}`}
                      className="text-muted hover:text-ink text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      Kõik: {category.title} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {(hasSpecs || drawings.length > 0) && (
            <section
              aria-labelledby="specs-title"
              className="bg-surface px-6 py-24 sm:px-8"
            >
              <div className="mx-auto max-w-4xl">
                <h2
                  id="specs-title"
                  className="text-ink mb-10 text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
                >
                  Tehnilised andmed
                </h2>
                {hasSpecs && (
                  <>
                    <SpecPlate
                      title={product.name}
                      tag={
                        product.sku !== product.name ? product.sku : undefined
                      }
                      rows={product.specs!}
                    />
                    <p className="text-muted mt-4 text-xs leading-relaxed">
                      Tootja võib tehnilisi andmeid muuta. Täpse komplekti
                      kinnitame pakkumises.
                    </p>
                  </>
                )}

                {drawings.length > 0 && (
                  <div className={hasSpecs ? "mt-16" : undefined}>
                    <h3 className="text-ink text-2xl leading-tight font-semibold tracking-tight">
                      Mõõtjoonised
                    </h3>
                    <p className="text-muted mt-2 text-sm leading-relaxed">
                      Mõõdud on millimeetrites. Joonise saab avada täissuuruses.
                    </p>
                    <ul className="mt-6 flex flex-col gap-6">
                      {drawings.map((drawing) => {
                        // Drawings keep their own shape, so the size comes
                        // from the file rather than a fixed tile.
                        const size = webpSize(drawing.src) ?? {
                          width: 1600,
                          height: 1200,
                        };
                        return (
                          <li key={drawing.src}>
                            <a
                              href={drawing.src}
                              target="_blank"
                              rel="noopener"
                              className="border-line hover:border-primary-line block overflow-hidden rounded-xl border bg-white p-4 shadow-sm transition sm:p-6"
                            >
                              <Image
                                src={drawing.src}
                                alt={drawing.alt}
                                width={size.width}
                                height={size.height}
                                sizes="(min-width: 896px) 56rem, 100vw"
                                className="h-auto w-full"
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section
              aria-labelledby="related-title"
              className="bg-ground px-6 py-24 sm:px-8"
            >
              <div className="mx-auto max-w-screen-xl">
                <h2
                  id="related-title"
                  className="text-ink text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
                >
                  Sarnased tooted
                </h2>
                <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((item) => (
                    <li key={catalogKey(item)}>
                      <CatalogCard item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <CtaBand
            kicker="Hinnapakkumine"
            title="Paneme komplekti kokku"
            text="Seadmed, kinnitused, kaablid ja paigaldus: saadame koolile ühe selge pakkumise."
            href={quoteHref(product.name)}
            label="Küsi pakkumist"
          />
        </main>
      </div>
      <Footer />
    </>
  );
};

export default ProductDetail;
