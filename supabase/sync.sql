-- Run as postgres from the project's SQL Editor. The browser uses authenticated RLS.
begin;

create table if not exists public.gdx_sync_items (
  owner_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null check (char_length(item_key) between 1 and 250),
  item_value jsonb check (octet_length(item_value::text) <= 20000),
  item_revision uuid not null default gen_random_uuid(),
  primary key (owner_id, item_key)
);

alter table public.gdx_sync_items enable row level security;
revoke all on public.gdx_sync_items from public, anon, authenticated;
grant select on public.gdx_sync_items to authenticated;
drop policy if exists gdx_read_own_items on public.gdx_sync_items;
create policy gdx_read_own_items on public.gdx_sync_items
  for select to authenticated using (owner_id = (select auth.uid()));

-- SQL NULL is a deletion record. A stale device must present the prior revision
-- before it can update a record, including when it tries to restore a deleted favorite.
create or replace function public.gdx_sync_push(expected_owner uuid, changes jsonb)
returns table (item_key text, item_value jsonb, item_revision uuid)
language plpgsql security definer set search_path = ''
as $function$
declare
  owner uuid := auth.uid();
  change jsonb;
  entry_key text;
  entry_value jsonb;
  expected uuid;
begin
  if owner is null or owner is distinct from expected_owner then
    raise exception 'Sign in first' using errcode = '42501';
  end if;
  if changes is null or jsonb_typeof(changes) <> 'array' or jsonb_array_length(changes) > 100 then
    raise exception 'Expected an array of at most 100 changes' using errcode = '22023';
  end if;

  for change in select value from jsonb_array_elements(changes) order by value ->> 'key' loop
    entry_key := change ->> 'key';
    entry_value := nullif(change -> 'value', 'null'::jsonb);
    expected := (change ->> 'expected')::uuid;
    if expected is null then
      insert into public.gdx_sync_items (owner_id, item_key, item_value)
      values (owner, entry_key, entry_value)
      on conflict on constraint gdx_sync_items_pkey do nothing;
    else
      update public.gdx_sync_items as item
      set item_value = entry_value, item_revision = gen_random_uuid()
      where item.owner_id = owner and item.item_key = entry_key and item.item_revision = expected;
    end if;

    return query select item.item_key, item.item_value, item.item_revision
      from public.gdx_sync_items as item
      where item.owner_id = owner and item.item_key = entry_key;
  end loop;
end;
$function$;

revoke all on function public.gdx_sync_push(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.gdx_sync_push(uuid, jsonb) to authenticated;
notify pgrst, 'reload schema';

commit;
