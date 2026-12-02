-- BannerBrain schema. Run once in the Supabase SQL editor (or `supabase db push`).

create table public.plan_limits (plan text primary key, credits int not null, brands int not null, seats int not null, ai_per_day int not null);
insert into public.plan_limits values ('free',5,1,1,15), ('starter',20,1,1,60), ('plus',100,3,3,150), ('pro',300,10,10,500);

create table public.profiles (id uuid primary key references auth.users on delete cascade, email text not null, full_name text not null default '', created_at timestamptz not null default now());
create table public.organizations (
  id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 1 and 120),
  owner_id uuid not null references auth.users on delete cascade, plan text not null default 'free' references public.plan_limits,
  period_start timestamptz not null default now(), stripe_customer_id text, stripe_subscription_id text, subscription_status text not null default 'none',
  created_at timestamptz not null default now());
create table public.memberships (user_id uuid primary key references auth.users on delete cascade, org_id uuid not null references public.organizations on delete cascade, role text not null default 'member' check (role in ('owner','member')));
create table public.invites (id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations on delete cascade, email text not null, created_at timestamptz not null default now(), unique (org_id, email));

create or replace function public.my_org() returns uuid language sql stable security definer set search_path = public as
$$ select org_id from memberships where user_id = auth.uid() $$;
create or replace function public.is_owner() returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from memberships where user_id = auth.uid() and role = 'owner') $$;

create table public.brands (
  id uuid primary key default gen_random_uuid(), org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  name text not null check (char_length(name) between 1 and 100), website text default '', description text default '', audience text default '', voice text default 'friendly',
  primary_color text not null default '#0f9f5f', secondary_color text not null default '#07231a', logo_path text, created_at timestamptz not null default now());
create table public.assets (
  id uuid primary key default gen_random_uuid(), org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  name text not null default 'asset', kind text not null default 'upload', path text not null, created_at timestamptz not null default now());
create table public.creatives (
  id uuid primary key default gen_random_uuid(), org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  brand_id uuid references public.brands on delete set null, created_by uuid default auth.uid(), tool text not null, title text not null default 'Untitled',
  input jsonb not null default '{}', output jsonb not null default '{}', score int check (score between 0 and 100), downloaded_at timestamptz, created_at timestamptz not null default now());
create index on public.creatives (org_id, created_at desc);
create table public.templates (id uuid primary key default gen_random_uuid(), org_id uuid not null default public.my_org() references public.organizations on delete cascade, name text not null, data jsonb not null, created_at timestamptz not null default now());
create table public.ad_reports (id uuid primary key default gen_random_uuid(), org_id uuid not null default public.my_org() references public.organizations on delete cascade, name text not null, rows jsonb not null, share_token uuid unique, created_at timestamptz not null default now());
create table public.usage_events (id bigint generated always as identity primary key, org_id uuid not null references public.organizations on delete cascade, user_id uuid, kind text not null check (kind in ('ai','download')), ref uuid, created_at timestamptz not null default now());
create index on public.usage_events (org_id, kind, created_at);
create table public.notifications (id uuid primary key default gen_random_uuid(), org_id uuid not null references public.organizations on delete cascade, title text not null, body text not null default '', read boolean not null default false, created_at timestamptz not null default now());
create table public.leads (id uuid primary key default gen_random_uuid(), kind text not null check (kind in ('contact','sales','affiliate','agency','roi')), name text not null check (char_length(name) <= 100), email text not null check (char_length(email) <= 200), company text check (char_length(company) <= 150), message text not null check (char_length(message) <= 3000), created_at timestamptz not null default now());
create table public.stripe_events (id text primary key, created_at timestamptz not null default now());

-- New users get a profile, a workspace and a welcome note.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
declare o uuid;
begin
  insert into profiles (id, email, full_name) values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''));
  insert into organizations (name, owner_id) values (left(coalesce(nullif(new.raw_user_meta_data->>'full_name', ''), split_part(new.email, '@', 1)) || '''s workspace', 120), new.id) returning id into o;
  insert into memberships (user_id, org_id, role) values (new.id, o, 'owner');
  insert into notifications (org_id, title, body) values (o, 'Welcome to BannerBrain', 'Start by adding your brand, then open the Ad Creative studio.');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.enforce_brand_limit() returns trigger language plpgsql security definer set search_path = public as $$
declare lim int;
begin
  select p.brands into lim from organizations o join plan_limits p on p.plan = o.plan where o.id = new.org_id for update of o;
  if (select count(*) from brands where org_id = new.org_id) >= lim then raise exception 'Brand limit reached for your plan'; end if;
  return new;
end $$;
create trigger brand_limit before insert on public.brands for each row execute function public.enforce_brand_limit();

-- Editing a design after download makes it a new billable design.
create or replace function public.reset_download() returns trigger language plpgsql as $$
begin if new.output is distinct from old.output then new.downloaded_at := null; end if; return new; end $$;
create trigger creative_changed before update of output on public.creatives for each row execute function public.reset_download();

create or replace function public.current_window(p_org uuid) returns timestamptz language sql stable security definer set search_path = public as $$
  select case when plan = 'free' then '-infinity'::timestamptz
    else period_start + make_interval(months => (extract(year from age(now(), period_start)) * 12 + extract(month from age(now(), period_start)))::int) end
  from organizations where id = p_org $$;

create or replace function public.usage_summary() returns json language sql stable security definer set search_path = public as $$
  select json_build_object('plan', o.plan, 'status', o.subscription_status, 'credits', p.credits, 'brands', p.brands, 'seats', p.seats, 'aiPerDay', p.ai_per_day,
    'creditsUsed', (select count(*) from usage_events u where u.org_id = o.id and u.kind = 'download' and u.created_at >= current_window(o.id)),
    'aiToday', (select count(*) from usage_events u where u.org_id = o.id and u.kind = 'ai' and u.created_at >= date_trunc('day', now())))
  from organizations o join plan_limits p on p.plan = o.plan where o.id = my_org() $$;

create or replace function public.consume_ai() returns boolean language plpgsql security definer set search_path = public as $$
declare o uuid := my_org(); lim int;
begin
  if o is null then return false; end if;
  select p.ai_per_day into lim from organizations g join plan_limits p on p.plan = g.plan where g.id = o for update of g;
  if (select count(*) from usage_events where org_id = o and kind = 'ai' and created_at >= date_trunc('day', now())) >= lim then return false; end if;
  insert into usage_events (org_id, user_id, kind) values (o, auth.uid(), 'ai');
  return true;
end $$;

create or replace function public.consume_download(p_creative uuid) returns boolean language plpgsql security definer set search_path = public as $$
declare o uuid := my_org(); lim int; done timestamptz;
begin
  select p.credits into lim from organizations g join plan_limits p on p.plan = g.plan where g.id = o for update of g;
  select downloaded_at into done from creatives where id = p_creative and org_id = o;
  if not found then raise exception 'Creative not found'; end if;
  if done is not null then return true; end if;
  if (select count(*) from usage_events where org_id = o and kind = 'download' and created_at >= current_window(o)) >= lim then return false; end if;
  insert into usage_events (org_id, user_id, kind, ref) values (o, auth.uid(), 'download', p_creative);
  update creatives set downloaded_at = now() where id = p_creative;
  return true;
end $$;

create or replace function public.accept_invite() returns boolean language plpgsql security definer set search_path = public as $$
declare mail text; inv record; lim int;
begin
  select email into mail from auth.users where id = auth.uid() and email_confirmed_at is not null;
  if mail is null then return false; end if;
  select * into inv from invites where lower(email) = lower(mail) order by created_at desc limit 1;
  if not found then return false; end if;
  select p.seats into lim from organizations g join plan_limits p on p.plan = g.plan where g.id = inv.org_id for update of g;
  if (select count(*) from memberships where org_id = inv.org_id) >= lim then return false; end if;
  update memberships set org_id = inv.org_id, role = 'member' where user_id = auth.uid();
  delete from invites where id = inv.id;
  return true;
end $$;

create or replace function public.shared_report(p_token uuid) returns json language sql stable security definer set search_path = public as
$$ select json_build_object('name', name, 'rows', rows, 'created_at', created_at) from ad_reports where share_token = p_token $$;

-- Row Level Security
alter table public.plan_limits enable row level security;
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.invites enable row level security;
alter table public.brands enable row level security;
alter table public.assets enable row level security;
alter table public.creatives enable row level security;
alter table public.templates enable row level security;
alter table public.ad_reports enable row level security;
alter table public.usage_events enable row level security;
alter table public.notifications enable row level security;
alter table public.leads enable row level security;
alter table public.stripe_events enable row level security;

create policy read_limits on public.plan_limits for select using (true);
create policy read_profiles on public.profiles for select using (id = auth.uid() or id in (select user_id from public.memberships where org_id = public.my_org()));
create policy edit_profile on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy read_org on public.organizations for select using (id = public.my_org());
create policy edit_org on public.organizations for update using (id = public.my_org() and public.is_owner());
create policy read_members on public.memberships for select using (org_id = public.my_org());
create policy remove_member on public.memberships for delete using (org_id = public.my_org() and public.is_owner() and user_id <> auth.uid());
create policy owner_invites on public.invites for all using (org_id = public.my_org() and public.is_owner()) with check (org_id = public.my_org() and public.is_owner());
create policy org_brands on public.brands for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy org_assets on public.assets for all using (org_id = public.my_org()) with check (org_id = public.my_org() and path like public.my_org()::text || '/%');
create policy org_creatives on public.creatives for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy org_templates on public.templates for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy org_reports on public.ad_reports for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy read_usage on public.usage_events for select using (org_id = public.my_org());
create policy read_notes on public.notifications for select using (org_id = public.my_org());
create policy mark_notes on public.notifications for update using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy add_lead on public.leads for insert to anon, authenticated with check (true);

-- Column privileges: billing and download state are never client-writable.
revoke insert, update, delete on public.organizations, public.profiles, public.memberships, public.usage_events, public.notifications, public.plan_limits, public.stripe_events from anon, authenticated;
grant update (name) on public.organizations to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant delete on public.memberships to authenticated;
grant update (read) on public.notifications to authenticated;
revoke insert, update on public.creatives from anon, authenticated;
grant insert (id, org_id, brand_id, tool, title, input, output, score) on public.creatives to authenticated;
grant update (title, output, score, brand_id) on public.creatives to authenticated;

revoke execute on function public.consume_ai(), public.consume_download(uuid), public.accept_invite(), public.usage_summary() from public, anon;
grant execute on function public.consume_ai(), public.consume_download(uuid), public.accept_invite(), public.usage_summary() to authenticated;
revoke execute on function public.current_window(uuid) from public, anon, authenticated;
grant execute on function public.shared_report(uuid) to anon, authenticated;

-- Private storage bucket; each workspace may only touch its own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('assets', 'assets', false, 8388608, array['image/png','image/jpeg','image/webp']) on conflict (id) do nothing;
create policy org_files on storage.objects for all to authenticated
  using (bucket_id = 'assets' and (storage.foldername(name))[1] = public.my_org()::text)
  with check (bucket_id = 'assets' and (storage.foldername(name))[1] = public.my_org()::text);
