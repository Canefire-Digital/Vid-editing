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

const UPDATED = "11 December 2026";

const PROVIDERS = [
  { name: "Supabase", does: "Our database and file storage: quote requests, photos, jobs, invoices and payments", where: "Sydney, Australia" },
  { name: "Netlify", does: "Hosts this website. Also holds a backup copy of a quote request if our database can't be reached when you send it", where: "United States" },
  { name: "Resend", does: "Sends our emails, such as quote alerts to us and invoices to you", where: "United States company, sending from Japan" },
  {
    name: "Anthropic (Claude)",
    does: "An AI assistant we use to build, fix and look after this website and our booking system. It can see the records in our database while it works (see “Artificial intelligence” below)",
    where: "United States",
  },
  { name: "Google (Gmail)", does: "An email inbox some customers use to contact us, including enquiries sent through our previous website", where: "United States and worldwide" },
  { name: "Meta (Facebook, Messenger)", does: "Our Facebook page and Messenger, if you message us there", where: "United States and worldwide" },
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
          <p className="rounded-2xl bg-[#eef6fa] p-4 text-ink">
            <strong>The short version:</strong> we only collect what we need to quote and do your job. We don&apos;t sell or share your details for
            marketing, and we don&apos;t use tracking or advertising cookies. Our website doesn&apos;t use AI, and no AI decides anything about you: a person
            reads every request and sets every price. We do use some AI tools behind the scenes, and we explain every one of them{" "}
            <a href="#ai" className="font-semibold text-teal-700 underline">
              below
            </a>
            . You can ask us to see, fix or delete your information at any time.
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
            Only the three owners of {info.businessName}, each with their own password-protected login. The AI assistant we use to look after our
            systems can also see our records while it&apos;s working on them (explained in{" "}
            <a href="#ai" className="text-teal-700 underline">
              Artificial intelligence
            </a>
            ). We don&apos;t sell, rent or trade your information. We only share it with the services we use to run the business, or where the law
            requires it (for example, a request from the ATO or police).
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
                    <td className="min-w-[8rem] px-4 py-2.5">{p.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Because Netlify, Resend, Anthropic, Google and Meta are based in the United States, and Resend sends our emails from Japan, some of your
            information (such as a quote request, an invoice email, or a record our AI assistant looks at) may be handled overseas. We choose
            established providers that protect data with encryption and strict access controls.
          </p>

          <h2 id="ai" className="scroll-mt-6">Artificial intelligence (AI)</h2>
          <p>
            We&apos;d rather tell you too much than too little about AI, so this section lists every way AI is, or could be, involved with your
            information.
          </p>
          <p className="rounded-2xl bg-[#eef6fa] p-4 text-ink">
            <strong>This website does not use AI.</strong> There&apos;s no chatbot, and no AI reads your quote request, prices your job or decides whether
            we take it. One of the three owners reads every request and sets every final price.
          </p>

          <h3 className="mt-6 font-semibold text-ink">Where AI is involved behind the scenes</h3>
          <ul>
            <li>
              <strong>Building and looking after this website and our booking system.</strong> We use Claude, an AI assistant made by Anthropic (a
              United States company), to write, test and fix the code behind this website and our staff dashboard. To fix problems and check things
              work, it is sometimes given technical access to our systems, including our database. While it&apos;s working it can see the customer
              records stored there: names, phone numbers, email addresses, job addresses, what was removed, photos, invoices, payments and notes. We
              only use it to keep our systems working, not to analyse or profile customers.
            </li>
            <li>
              <strong>Help with day-to-day admin.</strong> When something isn&apos;t working (for example, an invoice email that didn&apos;t arrive) we may
              show an AI assistant a screenshot or details from our records so it can help. We share only what the problem needs.
            </li>
            <li>
              <strong>Help with writing.</strong> We may use AI tools to help draft messages, quotes, invoice notes or website text. A person checks
              everything before it&apos;s sent or published, and we leave out personal details the tool doesn&apos;t need.
            </li>
            <li>
              <strong>Marketing images and videos.</strong> Some of our ads and promotional images are made with AI tools (for example, Higgsfield). The
              people, trailers, yards and homes in them are AI-generated: they are not our customers, staff or customers&apos; properties. We never
              put customer photos, names or other details into AI image or video tools.
            </li>
            <li>
              <strong>AI built into the services we use.</strong> Some providers we rely on have their own AI features that run under their own
              privacy policies. For example: email inboxes (including Gmail) may use AI to filter spam, sort mail or suggest replies; our database
              provider&apos;s dashboard includes an AI assistant; Facebook and Messenger include Meta&apos;s AI features; and Google may use AI to summarise
              public reviews of our business in search results. Reviews you post publicly on Google or Facebook are public and can be shown or
              summarised by those companies.
            </li>
            <li>
              <strong>Automatic spam filtering.</strong> If our database can&apos;t be reached when you send a quote request, a backup copy goes to our
              website host (Netlify), which automatically checks form entries with a spam filter (Akismet) that uses machine learning. Our own form
              also uses simple automatic checks to block bots. A real request can very occasionally be caught by mistake, so if you haven&apos;t heard
              from us within one business day, please call or text us.
            </li>
          </ul>

          <h3 className="mt-6 font-semibold text-ink">What we don&apos;t do</h3>
          <ul>
            <li>We don&apos;t use AI to decide your price, whether we take your job, your payment terms or anything else about you.</li>
            <li>We don&apos;t sell, license or give your information to anyone to train AI models.</li>
            <li>
              Where an AI tool lets us choose, we turn off the setting that allows the provider to use our conversations and data to train its AI
              models.
            </li>
            <li>We don&apos;t use facial recognition, and we don&apos;t use AI to analyse your photos. Photos are only looked at by us to price your job.</li>
            <li>We don&apos;t use AI to build marketing profiles of you or to target you with ads, and we don&apos;t upload customer lists to advertising platforms.</li>
            <li>Replies to your calls, texts, emails and messages come from one of us, not a chatbot.</li>
            <li>If we ever start recording or transcribing phone calls, including with AI, we&apos;ll tell you at the start of the call.</li>
          </ul>

          <h3 className="mt-6 font-semibold text-ink">Decisions made by computer programs</h3>
          <p>
            Australian privacy law requires us to tell you when a computer program uses personal information to make, or help make, a decision that
            could significantly affect you. None of our programs uses AI, and none of them decides on its own whether you get our service. For
            completeness, these are the ones that do any work automatically:
          </p>
          <ul>
            <li>
              <strong>The price calculator</strong> on our home page works out an estimate from fixed rules (trailer size, the type of waste and tip
              fees). It runs in your browser, doesn&apos;t use any personal information, and the price it shows is an estimate only. We confirm your
              final price in person before we load.
            </li>
            <li>
              <strong>Our invoicing system</strong> adds up totals and GST, sets the due date from the payment terms for your type of customer
              (residential, commercial or real estate) and marks unpaid invoices as overdue after the due date. People set those terms, and you can
              ask us to change them or to check any invoice.
            </li>
            <li>
              <strong>Spam filtering</strong> on our quote form, described above, can stop a request reaching us. It never decides your price or
              whether we&apos;ll do a job, and a person can always review what it caught.
            </li>
          </ul>

          <h3 className="mt-6 font-semibold text-ink">Your choices about AI</h3>
          <ul>
            <li>
              Ask us not to share your details with AI tools. We&apos;ll note it on your record and won&apos;t share your information with an AI assistant
              on purpose. Because our AI assistant can see our database as a whole while it fixes problems, we can&apos;t promise it will never see your
              record, but it won&apos;t be used for anything except keeping our systems working.
            </li>
            <li>Ask us which AI tools have handled your information, or ask a person to review any automatic result, such as an estimate or invoice.</li>
          </ul>
          <p>
            Contact us on {contact} for any of these. If we start using AI in a new way that involves your information, we&apos;ll update this section
            first.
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
