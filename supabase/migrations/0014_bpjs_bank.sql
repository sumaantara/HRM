-- ONEderland HRM — BPJS contributions and bank accounts (HRM 4.29)
--  • bpjs/<employee id>: BPJS Ketenagakerjaan (no., since, JHT / JKK / JKM / JP staff & company) and BPJS Kesehatan (no., since,
--    class, staff & company). Read: HR and payroll (Finance). Write: HR only.
--  • bank/<employee id>: bank, account no., account holder. Read: HR, payroll and the employee. Write: Finance only
--    (payroll flag, Admin or owner — not HRD by role).
--  • personal / personalfiles (0013) tightened: "HR" now means HRD role, Admin or owner — no longer the GM role.

create or replace function public.hrm_is_hr() returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null and public.hrm_mfa_ok() and (
    exists (select 1 from hrm.members m where m.user_id = auth.uid() and m.level = 'owner')
    or exists (select 1 from public.docs d where d.col = 'employees' and d.data->>'userId' = auth.uid()::text and coalesce(d.data->>'status', '') <> 'Resigned'
               and (coalesce((d.data->>'admin')::boolean, false) or d.data->>'role' = 'hrd')))
$$;
create or replace function public.hrm_is_finance() returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null and public.hrm_mfa_ok() and (
    exists (select 1 from hrm.members m where m.user_id = auth.uid() and m.level = 'owner')
    or exists (select 1 from public.docs d where d.col = 'employees' and d.data->>'userId' = auth.uid()::text and coalesce(d.data->>'status', '') <> 'Resigned'
               and (coalesce((d.data->>'admin')::boolean, false) or coalesce((d.data->>'payroll')::boolean, false))))
$$;
revoke all on function public.hrm_is_hr() from public, anon; grant execute on function public.hrm_is_hr() to authenticated;
revoke all on function public.hrm_is_finance() from public, anon; grant execute on function public.hrm_is_finance() to authenticated;

-- the generic rules no longer open these collections to anyone; the policies below do
create or replace function public.hrm_rule_level(p text, kind text, me text) returns int language plpgsql immutable set search_path = '' as $$
declare s text[] := string_to_array(p, '/'); c text := s[1]; self boolean := (s[2] = me); lvl int;
begin
  lvl := case when kind = 'read' then 1 else 2 end;
  if c in ('requests', 'notifs', 'counters') then lvl := 1;
  elsif c in ('private', 'reviews', 'candidates', 'reminders', 'attImports', 'backups', 'sync') then lvl := 2;
  elsif c in ('dec', 'ph') then lvl := case when self then 1 when kind = 'read' then 1 else 3 end;
  elsif c in ('rd', 'sub', 'ivfb') then lvl := case when self then 1 else 2 end;
  elsif c = 'links' then lvl := case when self then 0 else 2 end;
  elsif c = 'pv' then lvl := case when self and kind = 'read' then 1 else 2 end;
  elsif c = 'audit' then lvl := case when self then 1 when kind = 'read' then 2 else 3 end;
  elsif c in ('payslips', 'payruns', 'appraisals', 'faces', 'kioskpin', 'kioskstate', 'facestat', 'authrl', 'personal', 'personalfiles', 'bpjs', 'bank') then lvl := 99;
  elsif c = 'kiosks' then lvl := case when kind = 'read' then 2 else 99 end;
  end if;
  return lvl;
end $$;

-- personal data: HR (+ the employee's own, policies from 0013)
drop policy if exists docs_personal_hr on public.docs;
create policy docs_personal_hr on public.docs for all to authenticated
  using (col in ('personal', 'personalfiles') and (select public.hrm_is_hr()))
  with check (col in ('personal', 'personalfiles') and (select public.hrm_is_hr()));

-- BPJS
drop policy if exists docs_bpjs_read on public.docs;
create policy docs_bpjs_read on public.docs for select to authenticated
  using (col = 'bpjs' and ((select public.hrm_is_hr()) or (select public.hrm_is_payroll())));
drop policy if exists docs_bpjs_write on public.docs;
create policy docs_bpjs_write on public.docs for all to authenticated
  using (col = 'bpjs' and (select public.hrm_is_hr()))
  with check (col = 'bpjs' and (select public.hrm_is_hr()));

-- bank accounts
drop policy if exists docs_bank_read on public.docs;
create policy docs_bank_read on public.docs for select to authenticated
  using (col = 'bank' and ((select public.hrm_is_hr()) or (select public.hrm_is_payroll()) or path = 'bank/' || (select public.hrm_my_emp())));
drop policy if exists docs_bank_write on public.docs;
create policy docs_bank_write on public.docs for all to authenticated
  using (col = 'bank' and (select public.hrm_is_finance()))
  with check (col = 'bank' and (select public.hrm_is_finance()));
