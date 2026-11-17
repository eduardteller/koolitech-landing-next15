import Footer from "@/components/Footer";
import HeaderPrimary from "@/components/HeaderPrimary";
import { BellRing, BookOpen, LayoutGrid, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

// Next answers with status 404 and adds a noindex robots tag on its own.
export const metadata: Metadata = {
  title: "Lehte ei leitud",
};

// The main sections, so a broken link still leads somewhere useful.
const destinations = [
  {
    href: "/ekell",
    title: "E-Kell",
    text: "Koolikellade ja häirete süsteem",
    Icon: BellRing,
  },
  {
    href: "/tooted",
    title: "Tootevalik",
    text: "Ekraanid, helitehnika ja muu koolitehnika",
    Icon: LayoutGrid,
  },
  {
    href: "/ekell/docs",
    title: "E-Kella juhendid",
    text: "Paigaldamine, seadistamine ja tõrkeotsing",
    Icon: BookOpen,
  },
  {
    href: "/contact",
    title: "Kontakt",
    text: "Küsi pakkumist või abi",
    Icon: Mail,
  },
];

export default function NotFound() {
  return (
    <>
      <HeaderPrimary />
      <div className="relative overflow-x-hidden">
        <main className="ruled-paper bg-ground">
          <div className="mx-auto max-w-screen-xl px-6 pt-16 pb-24 sm:px-8 md:pt-24">
            <p className="text-kicker mb-5 text-xs font-semibold tracking-widest uppercase">
              Viga 404
            </p>
            <h1 className="text-ink max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl">
              Seda lehte ei leitud
            </h1>
            <p className="text-muted mt-5 max-w-2xl text-lg leading-relaxed">
              Aadressis võib olla viga või on leht vahepeal teise kohta
              kolinud. Alusta avalehelt või vali allpool, kuhu edasi minna.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/"
                className="bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active rounded-lg px-6 py-3 font-semibold transition duration-150"
              >
                Avalehele
              </Link>
              <Link
                href="/contact"
                className="text-muted hover:text-ink text-sm font-semibold underline-offset-4 hover:underline"
              >
                Kirjuta meile →
              </Link>
            </div>

            <nav aria-label="Kuhu edasi" className="mt-16">
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {destinations.map(({ href, title, text, Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group border-line bg-ground hover:border-primary-line flex h-full items-start gap-4 rounded-xl border p-6 transition"
                    >
                      <span className="bg-primary-tint flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                        <Icon
                          size={24}
                          strokeWidth={1.75}
                          className="text-accent"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="flex flex-col">
                        <h2 className="text-ink text-lg leading-snug font-semibold">
                          {title}
                        </h2>
                        <p className="text-muted mt-1 leading-relaxed">
                          {text}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
