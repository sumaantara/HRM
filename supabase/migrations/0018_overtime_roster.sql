-- ONEderland HRM — overtime claims + chosen roster planners (HRM 4.36)
-- overtime/<id>: read by the employee, their supervisors up the line, HRD, Finance (payroll) and the General Manager.
--   The employee creates a claim (status "hr") and may cancel it while HRD hasn't checked it; HRD and the GM update it.
-- roster: besides HR and supervisors (0012), an employee whose data.rosterFor lists a division may plan the roster of
--   everyone in that division.

create or replace function public.hrm_rule_level(p text, kind text, me text) returns int language plpgsql immutable set search_path = '' as $$
declare s text[] := string_to_array(p, '/'); c text := s[1]; self boolean := (s[2] = me); lvl int;
begin
  lvl := case when kind = 'read' then 1 else 2 end;
  if c in ('requests', 'counters') then lvl := 1;
  elsif c in ('private', 'reviews', 'candidates', 'reminders', 'attImports', 'backups', 'sync') then lvl := 2;
  elsif c in ('dec', 'ph') then lvl := case when self then 1 when kind = 'read' then 1 else 3 end;
  elsif c in ('rd', 'sub', 'ivfb') then lvl := case when self then 1 else 2 end;
  elsif c = 'links' then lvl := case when self then 0 else 2 end;
  elsif c = 'pv' then lvl := case when self and kind = 'read' then 1 else 2 end;
  elsif c = 'audit' then lvl := case when self then 1 when kind = 'read' then 2 else 3 end;
  elsif c in ('payslips', 'payruns', 'appraisals', 'faces', 'kioskpin', 'kioskstate', 'facestat', 'authrl', 'personal', 'personalfiles', 'bpjs', 'bank', 'salary', 'notifs', 'overtime') then lvl := 99;
  elsif c = 'kiosks' then lvl := case when kind = 'read' then 2 else 99 end;
  end if;
  return lvl;
end $$;

drop policy if exists docs_ot_read on public.docs;
create policy docs_ot_read on public.docs for select to authenticated
  using (col = 'overtime' and (data->>'empId' = (select public.hrm_my_emp()) or (select public.hrm_is_hr()) or (select public.hrm_is_payroll())
         or (select public.hrm_is_gm()) or public.hrm_leads(data->>'empId')));
drop policy if exists docs_ot_insert on public.docs;
-- (the app saves with an upsert, so the proposed row must also pass this check when HRD / the GM update or the employee cancels)
create policy docs_ot_insert on public.docs for insert to authenticated
  with check (col = 'overtime' and (select public.hrm_level()) >= 1 and (
    (data->>'empId' = (select public.hrm_my_emp()) and data->>'status' in ('hr', 'cancelled'))
    or (select public.hrm_is_hr()) or (select public.hrm_is_gm())));
drop policy if exists docs_ot_own on public.docs;
create policy docs_ot_own on public.docs for update to authenticated
  using (col = 'overtime' and data->>'empId' = (select public.hrm_my_emp()) and data->>'status' = 'hr')
  with check (col = 'overtime' and data->>'empId' = (select public.hrm_my_emp()) and data->>'status' in ('hr', 'cancelled'));
drop policy if exists docs_ot_mgmt on public.docs;
create policy docs_ot_mgmt on public.docs for update to authenticated
  using (col = 'overtime' and ((select public.hrm_is_hr()) or (select public.hrm_is_gm())))
  with check (col = 'overtime' and ((select public.hrm_is_hr()) or (select public.hrm_is_gm())));
drop policy if exists docs_ot_delete on public.docs;
create policy docs_ot_delete on public.docs for delete to authenticated using (col = 'overtime' and (select public.hrm_is_hr()));

-- chosen roster planners
create or replace function public.hrm_roster_editor(target text) returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(target, '') <> '' and exists (
    select 1 from public.docs me join public.docs t on t.path = 'employees/' || target
    where me.col = 'employees' and split_part(me.path, '/', 2) = public.hrm_my_emp()
      and jsonb_typeof(me.data->'rosterFor') = 'array'
      and coalesce(nullif(t.data->>'division', ''), t.data->>'dept', '') <> ''
      and me.data->'rosterFor' ? coalesce(nullif(t.data->>'division', ''), t.data->>'dept'))
$$;
revoke all on function public.hrm_roster_editor(text) from public, anon;
grant execute on function public.hrm_roster_editor(text) to authenticated;

drop policy if exists docs_roster_editor_insert on public.docs;
create policy docs_roster_editor_insert on public.docs for insert to authenticated
  with check (col = 'roster' and (select public.hrm_level()) >= 1
              and path = 'roster/' || (data->>'empId') || '_' || (data->>'month')
              and public.hrm_roster_editor(data->>'empId'));
drop policy if exists docs_roster_editor_update on public.docs;
create policy docs_roster_editor_update on public.docs for update to authenticated
  using (col = 'roster' and (select public.hrm_level()) >= 1 and public.hrm_roster_editor(data->>'empId'))
  with check (col = 'roster' and (select public.hrm_level()) >= 1
              and path = 'roster/' || (data->>'empId') || '_' || (data->>'month')
              and public.hrm_roster_editor(data->>'empId'));
