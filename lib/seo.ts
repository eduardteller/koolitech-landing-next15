import type { Metadata } from "next";

/** The live host: koolitech.ee redirects here, so canonicals point here. */
export const SITE_URL = "https://www.koolitech.ee";
const SITE_NAME = "KooliTech";

type OgImage = { url: string; alt: string; width?: number; height?: number };

// Shared preview for pages without a picture of their own.
const DEFAULT_IMAGE: OgImage = {
  url: "/assets/tech.png",
  width: 1448,
  height: 1086,
  alt: "Klassiruum KooliTechi tehnikaga: seinal nutitahvel ja kõlar",
};

interface PageMeta {
  /** Page name; the layout template adds " | KooliTech". */
  title: string;
  /** Use the title as is, without the template (the home page). */
  absoluteTitle?: boolean;
  description: string;
  /** Path of the canonical URL, e.g. "/tooted". */
  path: string;
  image?: OgImage;
}

/* Title, description, canonical URL and link previews for one page.
   Next replaces `openGraph` and `twitter` whole rather than merging them
   with the layout's, so every page builds the full set here. */
export const pageMetadata = ({
  title,
  absoluteTitle,
  description,
  path,
  image = DEFAULT_IMAGE,
}: PageMeta): Metadata => ({
  title: absoluteTitle ? { absolute: title } : title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "et_EE",
    siteName: SITE_NAME,
    url: path,
    title,
    description,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
});

/* JSON-LD. The company facts match the footer (components/Footer.tsx);
   keep the two in step. */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Organization and WebSite, for the home page: the company behind the
    site and the site name Google shows in results. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      legalName: "KooliTech OÜ",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.png`,
      email: "info@koolitech.ee",
      vatID: "EE103009649",
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Registrikood",
        value: "17111270",
      },
      address: { "@type": "PostalAddress", addressCountry: "EE" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@koolitech.ee",
        availableLanguage: "et",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "et",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

/** BreadcrumbList matching a page's visible breadcrumb trail. */
export const breadcrumbJsonLd = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

/** Shortens text to whole sentences (or, failing that, whole words)
    within `max` characters, for meta descriptions. */
export const summarize = (text: string, max = 160) => {
  if (text.length <= max) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= max / 2) return out.trim();
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
};
