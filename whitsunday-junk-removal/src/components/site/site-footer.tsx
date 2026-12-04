import Link from "next/link";
import { Wordmark } from "./wordmark";
import { AREA_PAGES, AREAS, SERVICE_PAGES } from "@/lib/landing-pages";
import type { PublicInfo } from "@/lib/public";

export function SiteFooter({ info, tel }: { info: PublicInfo; tel: string | null }) {
  return (
    <footer className="ocean px-4 pb-28 pt-14 text-white md:pb-14">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:px-4">
        <div className="sm:col-span-2">
          <Link href="/" className="inline-block">
            <Wordmark tone="light" />
          </Link>
          <p className="mt-4 max-w-sm text-sm text-white/75">
            Junk &amp; rubbish removal across the Whitsunday Region, QLD.{info.abn ? ` ABN ${info.abn}.` : ""}
          </p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-white/55">Servicing {AREAS.join(", ")}.</p>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Areas</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {AREA_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="hover:underline">
                  Rubbish removal {p.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Services</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICE_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="hover:underline">
                  {p.navLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#calculator" className="hover:underline">
                Price calculator
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {tel && (
              <li>
                <a href={tel} className="hover:underline">
                  {info.phone}
                </a>
              </li>
            )}
            {info.email && (
              <li>
                <a href={`mailto:${info.email}`} className="hover:underline">
                  {info.email}
                </a>
              </li>
            )}
            {info.hours && <li className="text-white/75">{info.hours}</li>}
            {info.googleProfileUrl && (
              <li>
                <a href={info.googleProfileUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  Google reviews
                </a>
              </li>
            )}
            <li>
              <Link href="/privacy" className="hover:underline">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:underline">
                Team login
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/50 lg:px-4">© {new Date().getFullYear()} {info.businessName}</p>
    </footer>
  );
}
