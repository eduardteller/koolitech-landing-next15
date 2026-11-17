import { AOSInit } from "@/components/AOSInit";
import { SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-inter",
});

// Wordmark only (components/Logo.tsx).
const logo = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  weight: "800",
  variable: "--font-bricolage",
});

// Site-wide defaults. Each page sets its own title, description,
// canonical URL and link previews through pageMetadata() in lib/seo.ts;
// a canonical here would point every page at the home page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KooliTech | Tarkvara ja tehnika koolidele",
    template: "%s | KooliTech",
  },
  description:
    "KooliTech on Eesti IT-ettevõte, mis pakub koolidele tarkvara ja tehnikat.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="et" className={`${inter.variable} ${logo.variable}`}>
      <AOSInit />
      <body className="bg-ground font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
