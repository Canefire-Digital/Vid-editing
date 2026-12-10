import "server-only";

type Attachment = { filename: string; content: Buffer };

/** Sends through Resend (https://resend.com). Returns an error message or null. */
export async function sendEmail(opts: {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string | null;
  /** Hidden copy, e.g. so the business inbox keeps a record of what was sent */
  bcc?: string | null;
  attachments?: Attachment[];
}): Promise<string | null> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return "Email isn't set up yet: add RESEND_API_KEY and EMAIL_FROM in Netlify environment variables.";

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      // Never let a slow email provider hold up a quote or invoice
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: opts.to,
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
        reply_to: opts.replyTo || undefined,
        bcc: opts.bcc ? [opts.bcc] : undefined,
        attachments: opts.attachments?.map((a) => ({ filename: a.filename, content: a.content.toString("base64") })),
      }),
    });
  } catch (e) {
    const timedOut = e instanceof Error && e.name === "TimeoutError";
    return `Email failed: ${timedOut ? "Resend didn't respond in time" : "couldn't reach Resend"}`;
  }
  if (!res.ok) {
    const body = await res.text();
    return `Email failed (${res.status}): ${body.slice(0, 300)}`;
  }
  return null;
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
