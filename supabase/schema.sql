-- Lonéra stock and orders. The site reads availability and places orders only through the functions below;
-- the tables themselves are closed to the public (RLS on, no policies).
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.stock (
  sku text primary key,                 -- kids:<ep>:<friend>:<size>  ·  secret:<colour>:<size>
  collection text not null,
  ep int,
  design text not null,
  size text not null,
  qty int not null default 0 check (qty >= 0),          -- pieces on the shelf
  reserved int not null default 0 check (reserved >= 0), -- held by orders waiting for confirmation
  updated_at timestamptz not null default now()
);
create table if not exists public.orders (
  ref text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  customer jsonb not null default '{}',
  summary text not null default '',
  total text not null default '',
  decided_at timestamptz
);
create table if not exists public.order_lines (
  ref text not null references public.orders(ref) on delete cascade,
  sku text not null references public.stock(sku),
  qty int not null check (qty > 0),
  primary key (ref, sku)
);
create table if not exists public.settings (key text primary key, value text not null);
create index if not exists orders_status_created on public.orders (status, created_at desc);

alter table public.stock enable row level security;
alter table public.orders enable row level security;
alter table public.order_lines enable row level security;
alter table public.settings enable row level security;
revoke all on public.stock, public.orders, public.order_lines, public.settings from anon, authenticated;

-- orders nobody confirmed within 48 hours give their pieces back
create or replace function public._release_expired() returns void
language plpgsql security definer set search_path = public as $$
begin
  update stock s set reserved = greatest(s.reserved - x.q, 0), updated_at = now()
  from (select l.sku, sum(l.qty) q from order_lines l join orders o on o.ref = l.ref
        where o.status = 'pending' and o.created_at < now() - interval '48 hours' group by l.sku) x
  where s.sku = x.sku;
  update orders set status = 'cancelled', decided_at = now()
  where status = 'pending' and created_at < now() - interval '48 hours';
end $$;

-- what the shop can still sell, per piece
create or replace function public.stock_available(p_collection text)
returns table (sku text, available int)
language sql security definer set search_path = public stable as $$
  select s.sku, greatest(s.qty - s.reserved, 0) from stock s where s.collection = p_collection
$$;

-- an order from the site: holds the pieces, or says which ones ran out
create or replace function public.place_order(p_ref text, p_customer jsonb, p_summary text, p_total text, p_lines jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r record; short jsonb := '[]'::jsonb; n int;
begin
  if p_ref !~ '^LN-[0-9]{6}-[A-Z0-9]{4,8}$' then raise exception 'bad ref'; end if;
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) > 200 then raise exception 'bad lines'; end if;
  if length(coalesce(p_summary,'')) > 8000 or length(p_customer::text) > 4000 then raise exception 'too long'; end if;
  perform _release_expired();
  create temp table _need on commit drop as
    select (e->>'sku')::text sku, sum(least(greatest((e->>'qty')::int, 0), 60))::int q
    from jsonb_array_elements(p_lines) e group by 1;
  delete from _need where q <= 0;
  for r in select s.sku, s.qty - s.reserved avail, n2.q from _need n2 join stock s on s.sku = n2.sku order by s.sku for update of s loop
    if r.avail < r.q then short := short || jsonb_build_object('sku', r.sku, 'available', greatest(r.avail, 0)); end if;
  end loop;
  if jsonb_array_length(short) > 0 then return jsonb_build_object('ok', false, 'short', short); end if;
  insert into orders(ref, customer, summary, total) values (p_ref, coalesce(p_customer,'{}'), coalesce(p_summary,''), coalesce(p_total,''));
  insert into order_lines(ref, sku, qty) select p_ref, n2.sku, n2.q from _need n2 join stock s on s.sku = n2.sku;
  update stock s set reserved = s.reserved + n2.q, updated_at = now() from _need n2 where s.sku = n2.sku;
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'held', n);
end $$;

-- owner tools, behind the admin password (stored hashed in settings.admin_hash)
create or replace function public._is_admin(p_pass text) returns boolean
language sql security definer set search_path = public, extensions stable as $$
  select exists (select 1 from settings where key = 'admin_hash' and value = extensions.crypt(coalesce(p_pass,''), value))
$$;

create or replace function public.admin_orders(p_pass text, p_status text default null, p_limit int default 200)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not _is_admin(p_pass) then raise exception 'not allowed'; end if;
  perform _release_expired();
  return coalesce((select jsonb_agg(x order by x.created_at desc) from (
    select o.ref, o.created_at, o.status, o.customer, o.summary, o.total, o.decided_at,
      coalesce((select jsonb_agg(jsonb_build_object('sku', l.sku, 'qty', l.qty)) from order_lines l where l.ref = o.ref), '[]') lines
    from orders o where p_status is null or o.status = p_status order by o.created_at desc limit least(p_limit, 500)) x), '[]');
end $$;

create or replace function public.admin_set_status(p_pass text, p_ref text, p_status text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare cur text;
begin
  if not _is_admin(p_pass) then raise exception 'not allowed'; end if;
  select status into cur from orders where ref = p_ref for update;
  if cur is null then raise exception 'no such order'; end if;
  if cur = p_status then return jsonb_build_object('ok', true); end if;
  if cur = 'pending' and p_status = 'confirmed' then
    update stock s set qty = greatest(s.qty - l.qty, 0), reserved = greatest(s.reserved - l.qty, 0), updated_at = now() from order_lines l where l.ref = p_ref and s.sku = l.sku;
  elsif cur = 'pending' and p_status = 'cancelled' then
    update stock s set reserved = greatest(s.reserved - l.qty, 0), updated_at = now() from order_lines l where l.ref = p_ref and s.sku = l.sku;
  elsif cur = 'confirmed' and p_status = 'cancelled' then
    update stock s set qty = s.qty + l.qty, updated_at = now() from order_lines l where l.ref = p_ref and s.sku = l.sku;
  else raise exception 'cannot go from % to %', cur, p_status; end if;
  update orders set status = p_status, decided_at = now() where ref = p_ref;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.admin_stock(p_pass text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not _is_admin(p_pass) then raise exception 'not allowed'; end if;
  return coalesce((select jsonb_agg(to_jsonb(s) order by s.collection, s.ep nulls last, s.design, s.size) from stock s), '[]');
end $$;

create or replace function public.admin_save_stock(p_pass text, p_rows jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not _is_admin(p_pass) then raise exception 'not allowed'; end if;
  insert into stock(sku, collection, ep, design, size, qty)
  select e->>'sku', e->>'collection', nullif(e->>'ep','')::int, e->>'design', e->>'size', greatest((e->>'qty')::int, 0)
  from jsonb_array_elements(p_rows) e
  on conflict (sku) do update set qty = excluded.qty, updated_at = now();
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'saved', n);
end $$;

revoke all on function public._release_expired(), public._is_admin(text) from public, anon, authenticated;
grant execute on function public.stock_available(text), public.place_order(text, jsonb, text, text, jsonb),
  public.admin_orders(text, text, int), public.admin_set_status(text, text, text), public.admin_stock(text), public.admin_save_stock(text, jsonb) to anon;
