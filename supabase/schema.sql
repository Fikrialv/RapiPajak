-- CASC reference schema for new installations only. Already provisioned in live CASC; do not reapply.
create table if not exists public.rapipajak_reports (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 payload jsonb not null check (jsonb_typeof(payload) = 'object' and payload @> '{"synthetic":true}'::jsonb and octet_length(payload::text) <= 200000)
);
alter table public.rapipajak_reports enable row level security;
revoke all on public.rapipajak_reports from public, anon, authenticated;
grant select, insert, delete on public.rapipajak_reports to authenticated;
create policy owner_read on public.rapipajak_reports for select to authenticated using ((select auth.uid()) = user_id);
create policy owner_insert on public.rapipajak_reports for insert to authenticated with check ((select auth.uid()) = user_id);
create policy owner_delete on public.rapipajak_reports for delete to authenticated using ((select auth.uid()) = user_id);

-- Product discriminator; run only if not already applied.
alter table public.rapipajak_reports add constraint rapipajak_reports_product_check check (payload @> '{"product":"RapiPajak"}'::jsonb);
