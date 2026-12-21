-- ONEderland HRM — shift roster (HRM 4.21)
-- The roster is stored per employee per month: roster/<employee id>_<YYYY-MM> (data: empId, coId, month, days{DD: shift id | "off"}).
-- Everyone signed in reads it (default rule). HR writes all of it; supervisors and managers may write the roster of the people
-- who report to them, directly or further down the line.

create or replace function public.hrm_leads(target text) returns boolean language sql stable security definer set search_path = '' as $$
  with recursive up(sup, depth) as (
    select d.data->>'supervisorId', 1 from public.docs d where d.path = 'employees/' || target
    union all
    select d.data->>'supervisorId', u.depth + 1 from up u join public.docs d on d.path = 'employees/' || u.sup
    where u.sup is not null and u.depth < 25
  )
  select coalesce(target, '') <> '' and exists (select 1 from up where sup is not null and sup = public.hrm_my_emp())
$$;
revoke all on function public.hrm_leads(text) from public, anon;
grant execute on function public.hrm_leads(text) to authenticated;

drop policy if exists docs_roster_lead_insert on public.docs;
create policy docs_roster_lead_insert on public.docs for insert to authenticated
  with check (col = 'roster' and (select public.hrm_level()) >= 1
              and path = 'roster/' || (data->>'empId') || '_' || (data->>'month')
              and public.hrm_leads(data->>'empId'));

drop policy if exists docs_roster_lead_update on public.docs;
create policy docs_roster_lead_update on public.docs for update to authenticated
  using (col = 'roster' and (select public.hrm_level()) >= 1 and public.hrm_leads(data->>'empId'))
  with check (col = 'roster' and (select public.hrm_level()) >= 1
              and path = 'roster/' || (data->>'empId') || '_' || (data->>'month')
              and public.hrm_leads(data->>'empId'));
