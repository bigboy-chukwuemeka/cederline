create schema if not exists private;

create function private.generate_account_number()
returns text
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  random_bytes bytea;
  candidate text;
  digit_index integer;
begin
  perform pg_advisory_xact_lock(78451321, 1);

  loop
    random_bytes := extensions.gen_random_bytes(12);
    candidate := '';

    for digit_index in 0..11 loop
      if digit_index = 0 then
        candidate := candidate || ((get_byte(random_bytes, digit_index) % 9) + 1)::text;
      else
        candidate := candidate || (get_byte(random_bytes, digit_index) % 10)::text;
      end if;
    end loop;

    if length(candidate) - length(replace(candidate, '0', '')) <= 3
      and not exists (
        select 1
        from public.accounts
        where account_number = candidate
      )
    then
      return candidate;
    end if;
  end loop;
end;
$$;

alter table public.accounts
  alter column account_number drop default;

do $$
declare
  account_row record;
begin
  for account_row in
    select id
    from public.accounts
    order by id
  loop
    update public.accounts
    set account_number = private.generate_account_number()
    where id = account_row.id;
  end loop;
end;
$$;

alter table public.accounts
  alter column account_number set default private.generate_account_number();

revoke all on function private.generate_account_number() from public, anon, authenticated;
grant usage on schema private to service_role;
grant execute on function private.generate_account_number() to service_role;
