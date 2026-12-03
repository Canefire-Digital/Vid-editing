/**
 * Daily keep-alive for the Supabase database.
 *
 * Supabase pauses free-plan projects after about a week with no activity. While
 * paused, logins fail and quote requests can't be saved. This runs once a day on
 * Netlify (free) and makes one tiny read so the project never looks idle.
 *
 * Once the project is on Supabase Pro it never pauses and this does nothing harmful,
 * so it can stay. Logs show in Netlify: Logs → Functions → keep-alive.
 */
export default async function keepAlive(): Promise<Response> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.warn("keep-alive: Supabase env vars missing, skipped");
    return new Response("skipped", { status: 200 });
  }

  try {
    const res = await fetch(`${url}/rest/v1/settings?select=id&limit=1`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error(`keep-alive: Supabase answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return new Response("error", { status: 502 });
    }
    console.log("keep-alive: ok");
    return new Response("ok", { status: 200 });
  } catch (e) {
    console.error("keep-alive: request failed", e);
    return new Response("error", { status: 502 });
  }
}

// Every day at 20:00 UTC (6am in the Whitsundays).
export const config = { schedule: "0 20 * * *" };
