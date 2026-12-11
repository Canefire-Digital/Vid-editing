"use server";

import { revalidatePath } from "next/cache";
import { getTeam } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { oneOf, str } from "@/lib/form";
import type { ActionResult } from "@/lib/types";

export async function setQuoteStatusAction(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase } = await getTeam();
  const status = oneOf(fd, "status", ["new", "contacted", "quoted", "won", "lost"] as const, "contacted");
  const { error } = await supabase.from("quote_requests").update({ status }).eq("id", str(fd, "id")!);
  if (error) return { error: error.message };
  revalidatePath("/admin/quotes");
  revalidatePath("/admin", "layout");
  return { ok: "Updated." };
}

/**
 * Permanently delete a quote request: its photos, the row, and the copies of it in the
 * activity log (which stores before/after data). Used for privacy requests and clean-ups.
 * A note that a quote was deleted (and by whom) is kept, without any personal details.
 */
export async function deleteQuoteAction(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  const { supabase, me } = await getTeam();
  const id = str(fd, "id");
  if (!id) return { error: "Missing quote." };
  const { data: quote } = await supabase.from("quote_requests").select("id, photo_paths").eq("id", id).maybeSingle();
  if (!quote) return { error: "That quote request is already gone." };

  if (quote.photo_paths?.length) {
    const { error: photoErr } = await supabase.storage.from("quote-photos").remove(quote.photo_paths);
    if (photoErr) return { error: `Couldn't delete the photos: ${photoErr.message}` };
  }
  const { error } = await supabase.from("quote_requests").delete().eq("id", id);
  if (error) return { error: error.message };

  // The activity log is read-only for the team, so the scrub runs with the server key.
  const admin = createAdminClient();
  await admin.from("activity_log").delete().eq("table_name", "quote_requests").eq("record_id", id);
  await admin.from("activity_log").insert({
    table_name: "quote_requests",
    record_id: id,
    action: "delete",
    actor: me.id,
    old_data: { note: "Quote request deleted; personal details removed" },
  });

  revalidatePath("/admin/quotes");
  revalidatePath("/admin", "layout");
  return { ok: "Deleted." };
}
