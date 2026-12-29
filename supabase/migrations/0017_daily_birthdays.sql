-- ONEderland HRM — daily server job for birthday wishes (HRM 4.34)
-- pg_cron calls the edge function "daily" every day at 00:00 UTC (08:00 WITA) through pg_net.
-- The call carries a random key kept in Supabase Vault (never in the repo); the function checks it with hrm_cron_key().
create extension if not exists pg_net;

do $$ begin
  if not exists (select 1 from vault.secrets where name = 'hrm_cron_key') then
    perform vault.create_secret(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'hrm_cron_key', 'HRM daily job key (pg_cron → edge function daily)');
  end if;
end $$;

create or replace function public.hrm_cron_key() returns text language sql stable security definer set search_path = '' as $$
  select decrypted_secret from vault.decrypted_secrets where name = 'hrm_cron_key' limit 1
$$;
revoke all on function public.hrm_cron_key() from public, anon, authenticated;
grant execute on function public.hrm_cron_key() to service_role;

select cron.unschedule(jobid) from cron.job where jobname = 'hrm-daily-birthdays';
select cron.schedule('hrm-daily-birthdays', '0 0 * * *', $job$
  select net.http_post(
    url := 'https://xsjjlorhevjewxyogidj.supabase.co/functions/v1/daily',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-hrm-cron', public.hrm_cron_key()),
    body := '{"action":"birthdays"}'::jsonb,
    timeout_milliseconds := 30000)
$job$);
