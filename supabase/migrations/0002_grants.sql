-- Explicit table privileges, needed on projects that do not grant them to new tables automatically.
-- Safe to run more than once. Row Level Security from 0001 still decides which rows are visible.

grant usage on schema public to anon, authenticated, service_role;

-- Server (Stripe webhook, administration)
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;

-- Start from nothing for browser roles, then grant exactly what the app needs.
revoke all on all tables in schema public from anon, authenticated;

grant select on public.plan_limits to anon, authenticated;
grant select on public.profiles, public.organizations, public.memberships, public.usage_events, public.notifications, public.creatives to authenticated;
grant select, insert, update, delete on public.invites, public.brands, public.assets, public.templates, public.ad_reports to authenticated;
grant insert on public.leads to anon, authenticated;

-- Billing and download state stay read-only for users.
grant update (name) on public.organizations to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant delete on public.memberships to authenticated;
grant update (read) on public.notifications to authenticated;
grant delete on public.creatives to authenticated;
grant insert (id, org_id, brand_id, tool, title, input, output, score) on public.creatives to authenticated;
grant update (title, output, score, brand_id) on public.creatives to authenticated;

grant execute on function public.my_org(), public.is_owner(), public.consume_ai(), public.consume_download(uuid), public.accept_invite(), public.usage_summary() to authenticated;
grant execute on function public.shared_report(uuid) to anon, authenticated;

notify pgrst, 'reload schema';
