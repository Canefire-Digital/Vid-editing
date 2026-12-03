-- ─────────────────────────────────────────────────────────────
-- 0006: security hardening (from Supabase's security advisor)
--  • Internal helper functions can no longer be called over the public API.
--  • Every function has a fixed search_path.
--  • "edit own profile" policy evaluates auth.uid() once per query, not per row.
-- Safe to run more than once.
-- ─────────────────────────────────────────────────────────────

-- Fixed search_path on the remaining functions (all names inside are schema-qualified).
alter function public.today_bne() set search_path = '';
alter function public.set_audit_fields() set search_path = '';

-- These trigger wrappers call recalc_invoice / sync_invoice_paid. Running them as the
-- owner means signed-in users no longer need direct EXECUTE rights on those helpers.
alter function public.invoice_items_changed() security definer set search_path = '';
alter function public.invoice_gst_changed() security definer set search_path = '';
alter function public.payments_changed() security definer set search_path = '';
alter function public.invoice_total_changed() security definer set search_path = '';

-- Nobody calls these directly: they only run from triggers (which need no EXECUTE grant).
revoke execute on function public.recalc_invoice(uuid) from public, anon, authenticated;
revoke execute on function public.sync_invoice_paid(uuid) from public, anon, authenticated;
revoke execute on function public.assign_invoice_number() from public, anon, authenticated;
revoke execute on function public.invoice_created() from public, anon, authenticated;
revoke execute on function public.log_activity() from public, anon, authenticated;
revoke execute on function public.set_audit_fields() from public, anon, authenticated;
revoke execute on function public.invoice_items_changed() from public, anon, authenticated;
revoke execute on function public.invoice_gst_changed() from public, anon, authenticated;
revoke execute on function public.payments_changed() from public, anon, authenticated;
revoke execute on function public.invoice_total_changed() from public, anon, authenticated;

-- is_team() is used inside the access rules, so signed-in users keep it. Visitors don't need it.
revoke execute on function public.is_team() from public, anon;
grant execute on function public.is_team() to authenticated;

-- Same rule, evaluated once per query instead of once per row.
drop policy if exists "edit own profile" on public.profiles;
create policy "edit own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
