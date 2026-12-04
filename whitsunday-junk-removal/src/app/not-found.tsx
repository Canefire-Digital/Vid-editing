import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/site/wordmark";
import { LANDING_PAGES } from "@/lib/landing-pages";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center bg-[#f5f9fc] px-4 py-16 text-center">
      <Link href="/" aria-label="Whitsunday Junk Removal home">
        <Wordmark />
      </Link>
      <h1 className="mt-10 font-display text-4xl font-extrabold tracking-tight text-ocean sm:text-5xl">This page has been taken to the tip.</h1>
      <p className="mt-4 max-w-md text-ink-soft">The link may be old or mistyped. Here&apos;s where you probably wanted to go:</p>
      <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
        <Link href="/#calculator" className="btn btn-sun">
          Get my instant price <ArrowRight size={18} aria-hidden />
        </Link>
        <Link href="/" className="btn btn-ghost">
          Back to the home page
        </Link>
      </div>
      <nav aria-label="Services and areas" className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-teal-700">
        {LANDING_PAGES.map((p) => (
          <Link key={p.slug} href={`/${p.slug}`} className="inline-flex min-h-8 items-center hover:text-teal-800">
            {p.navLabel}
          </Link>
        ))}
      </nav>
    </main>
  );
}
