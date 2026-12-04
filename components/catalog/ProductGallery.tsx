"use client";

import type { ProductImage } from "@/lib/catalog";
import Image from "next/image";
import { useState } from "react";

/* The product photo, with thumbnails to switch between the photos when
   there is more than one. White tile as in ProductCard: manufacturer
   photos are shot on white. Client-safe: it imports only a type. */
const ProductGallery = ({ images }: { images: ProductImage[] }) => {
  const [current, setCurrent] = useState(0);
  const shown = images[current];

  return (
    <div>
      <div className="border-line relative aspect-[4/3] overflow-hidden rounded-xl border bg-white shadow-sm">
        <Image
          key={shown.src}
          src={shown.src}
          alt={shown.alt}
          fill
          priority={current === 0}
          sizes="(min-width: 768px) 45vw, 90vw"
          className="object-contain p-8"
        />
      </div>

      {images.length > 1 && (
        <ul
          aria-label="Tootepildid"
          className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8"
        >
          {images.map((image, i) => {
            const active = i === current;
            return (
              <li key={image.src}>
                <button
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-pressed={active}
                  aria-label={`Pilt ${i + 1}/${images.length}: ${image.alt}`}
                  className={`relative block aspect-[4/3] w-full overflow-hidden rounded-lg border bg-white transition ${
                    active
                      ? "border-primary ring-primary-line ring-2"
                      : "border-line hover:border-primary-line"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="6rem"
                    className="object-contain p-1"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default ProductGallery;
