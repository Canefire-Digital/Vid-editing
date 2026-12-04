import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/site/wordmark";
import { getPublicInfo } from "@/lib/public";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Whitsunday Junk Removal collects, uses, stores and protects your details when you ask for a quote or book a job.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "4 December 2026";

const PROVIDERS = [
  { name: "Supabase", does: "Our database and file storage: quote requests, photos, jobs, invoices and payments", where: "Sydney, Australia" },
  { name: "Netlify", does: "Hosts this website. Also holds a backup copy of a quote request if our database can't be reached when you send it", where: "United States" },
  { name: "Resend", does: "Sends our emails, such as quote alerts to us and invoices to you", where: "United States company, sending from Japan" },
];

export default async function PrivacyPage() {
  const info = await getPublicInfo();
  const tel = info.phone ? `tel:${info.phone.replace(/[^\d+]/g, "")}` : null;
  const contact = (
    <>
      {info.email && (
        <a href={`mailto:${info.email}`} className="font-semibold text-teal-700 underline">
          {info.email}
        </a>
      )}
      {info.email && info.phone && " or "}
      {info.phone && tel && (
        <a href={tel} className="font-semibold text-teal-700 underline">
          {info.phone}
        </a>
      )}
      {!info.email && !info.phone && (
        <Link href="/#quote" className="font-semibold text-teal-700 underline">
          the contact form on our home page
        </Link>
      )}
    </>
  );

  return (
    <div className="site min-h-dvh">
      <main id="main" className="mx-auto max-w-3xl px-4 py-10 md:py-16">
        <Link href="/" className="mb-10 inline-block" aria-label="Whitsunday Junk Removal home">
          <Wordmark />
        </Link>
        <h1 className="font-display text-3xl font-extrabold text-ocean md:text-4xl">Privacy policy</h1>
        <p className="mt-2 text-sm text-ink-soft">
          {info.businessName}
          {info.abn ? ` · ABN ${info.abn}` : ""} · Last updated {UPDATED}
        </p>

        <div className="mt-8 space-y-4 leading-relaxed text-ink-soft [&_h2]:mb-2 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ocean [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-1.5">
          <p className="rounded-2xl bg-[#eef8f6] p-4 text-ink">
            <strong>The short version:</strong> we only collect what we need to quote and do your job. We don&apos;t sell or share your details for
            marketing, and we don&apos;t use tracking or advertising cookies. You can ask us to see, fix or delete your information at any time.
          </p>

          <p>
            {info.businessName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a small, locally owned business in the Whitsundays. We handle personal information in
            line with the Australian Privacy Principles in the <em>Privacy Act 1988</em> (Cth). This policy explains what we collect, why, where it&apos;s
            kept and the choices you have.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>When you ask for a quote:</strong> your name, phone number, email (optional), suburb, what needs removing, a preferred day, and any
              photos you choose to send.
            </li>
            <li>
              <strong>When we do a job:</strong> the job address, what we removed, before and after photos, invoices, payments and any notes we need to
              do the job well (for example, access or parking).
            </li>
            <li>
              <strong>When you call, text or email us:</strong> your number or email address and what you tell us.
            </li>
            <li>
              <strong>From someone else, with your knowledge:</strong> property managers, real estate agents or family members sometimes book a job
              for you and give us a contact name, number and address so we can get access.
            </li>
            <li>
              <strong>Basic technical information:</strong> like every website, our hosting provider records your IP address, browser type and the
              pages requested, to keep the site running and secure. We don&apos;t use this to identify you.
            </li>
          </ul>
          <p>
            The <strong>price calculator</strong> works entirely in your browser. Nothing you pick is saved or sent to us unless you press
            &ldquo;Book this load&rdquo; and then send the quote form.
          </p>

          <h2>Why we use it</h2>
          <ul>
            <li>To reply to your enquiry, price your job and book it in.</li>
            <li>To do the job, invoice you and record your payment.</li>
            <li>To keep the business and tax records the law requires us to keep.</li>
            <li>To ask, once, for a review after a job. We never add you to a marketing list.</li>
          </ul>
          <p>You don&apos;t have to give us your details, but we can&apos;t quote or book a job without a name and a way to contact you.</p>

          <h2>Photos</h2>
          <p>
            Photos you send are used to price your job. We may show before and after photos of jobs we&apos;ve done on this website, but only photos with
            nothing that identifies you or your property: no faces, house numbers, street signs or number plates. Ask us and we&apos;ll take a photo
            down straight away.
          </p>

          <h2>Who can see it</h2>
          <p>
            Only the three owners of {info.businessName}, each with their own password-protected login. We don&apos;t sell, rent or trade your
            information. We only share it with the services we use to run the business, or where the law requires it (for example, a request from the
            ATO or police).
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line" role="region" aria-label="Service providers" tabIndex={0}>
            <table className="w-full min-w-[34rem] text-left text-sm">
              <caption className="sr-only">Service providers that store or process your information</caption>
              <thead className="bg-paper text-ink">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Provider</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">What it does for us</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Where</th>
                </tr>
              </thead>
              <tbody>
                {PROVIDERS.map((p) => (
                  <tr key={p.name} className="border-t border-line align-top">
                    <th scope="row" className="px-4 py-2.5 font-semibold text-ink">{p.name}</th>
                    <td className="px-4 py-2.5">{p.does}</td>
                    <td className="whitespace-nowrap px-4 py-2.5">{p.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Because Netlify and Resend are based in the United States, and Resend sends our emails from Japan, some of your information (such as a
            quote request or an invoice email) may be handled overseas. We choose established providers that protect data with encryption and strict access controls.
          </p>

          <h2>How we keep it safe</h2>
          <ul>
            <li>Everything travels over encrypted connections (HTTPS), and our main records are stored in Australia.</li>
            <li>Only the owners can log in to our records, each with their own account and a strong password.</li>
            <li>Our system keeps a history of who changed what, so mistakes can be traced and fixed.</li>
            <li>Website visitors can&apos;t read anything in our records. Only the quote form can add to them.</li>
          </ul>
          <p>
            No system is perfectly secure. If we ever had a data breach likely to cause you serious harm, we&apos;d tell you as soon as possible and tell
            you what to do.
          </p>

          <h2>How long we keep it</h2>
          <ul>
            <li>
              <strong>Quote requests that don&apos;t go ahead</strong> and their photos are deleted within 12 months, or sooner if you ask.
            </li>
            <li>
              <strong>Jobs, invoices and payment records</strong> are kept for five years, as the ATO requires for tax records, then deleted.
            </li>
            <li>
              <strong>Website server logs</strong> are kept by our hosting provider for a short time only.
            </li>
          </ul>

          <h2>Cookies</h2>
          <p>
            This website doesn&apos;t use advertising, analytics or tracking cookies. The only cookie we use is a login cookie for our own staff
            dashboard. If you&apos;re a customer, the site doesn&apos;t set any cookies at all.
          </p>

          <h2>Seeing, fixing or deleting your information</h2>
          <p>
            Contact us on {contact} and tell us what you need. We&apos;ll respond within 30 days, usually much sooner. We may need to check it&apos;s really
            you first. We can delete everything except records the law makes us keep, such as invoices for tax.
          </p>

          <h2>Questions or complaints</h2>
          <p>
            If you&apos;re unhappy with how we&apos;ve handled your information, contact us on {contact} and we&apos;ll do our best to fix it within 30 days. If
            you&apos;re still not satisfied, you can contact the Office of the Australian Information Commissioner (OAIC) at{" "}
            <a href="https://www.oaic.gov.au/privacy/privacy-complaints" className="text-teal-700 underline" target="_blank" rel="noreferrer">
              oaic.gov.au
            </a>{" "}
            or on 1300 363 992.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change how we handle your information, we&apos;ll update this page and the &ldquo;last updated&rdquo; date at the top.
          </p>
        </div>

        <Link href="/" className="btn btn-outline mt-12">
          ← Back to home
        </Link>
      </main>
    </div>
  );
}
