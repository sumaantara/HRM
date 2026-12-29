-- ONEderland HRM — audit fixes (HRM 4.38)
-- 1. requests (leave / WFH): everyone still reads them (calendars), but
--      • insert: only your own request, status "pending", at step 0 (HR: any)
--      • update: your own pending request (only to keep it pending or cancel it), the approver of the current step of a pending
--        request (only the last step's approver may set it "approved"), or HR
--      • delete: HR only
--    Before, any signed-in member could approve, create or delete any request directly in the database.
-- 2. salary: nobody writes their own salary documents (salary/<own id>, raise~… for themselves) — not even HRD or the GM.
-- 3. apprr/<appraisal id>: the Retain vs Replace report content (scores, recommendations, role reports) — read and written by the
--    reviewer, the supervisors up the line, HRD and the GM; never by the employee it is about.
--    The app writes requests / overtime / salary / apprr with update-then-insert (backend.js, v4.37.2).

create or replace function public.hrm_rule_level(p text, kind text, me text) returns int language plpgsql immutable set search_path = '' as $$
declare s text[] := string_to_array(p, '/'); c text := s[1]; self boolean := (s[2] = me); lvl int;
begin
  lvl := case when kind = 'read' then 1 else 2 end;
  if c = 'requests' then lvl := case when kind = 'read' then 1 else 99 end;
  elsif c = 'counters' then lvl := 1;
  elsif c in ('private', 'reviews', 'candidates', 'reminders', 'attImports', 'backups', 'sync') then lvl := 2;
  elsif c in ('dec', 'ph') then lvl := case when self then 1 when kind = 'read' then 1 else 3 end;
  elsif c in ('rd', 'sub', 'ivfb') then lvl := case when self then 1 else 2 end;
  elsif c = 'links' then lvl := case when self then 0 else 2 end;
  elsif c = 'pv' then lvl := case when self and kind = 'read' then 1 else 2 end;
  elsif c = 'audit' then lvl := case when self then 1 when kind = 'read' then 2 else 3 end;
  elsif c in ('payslips', 'payruns', 'appraisals', 'faces', 'kioskpin', 'kioskstate', 'facestat', 'authrl', 'personal', 'personalfiles', 'bpjs', 'bank', 'salary', 'notifs', 'overtime', 'apprr') then lvl := 99;
  elsif c = 'kiosks' then lvl := case when kind = 'read' then 2 else 99 end;
  end if;
  return lvl;
end $$;

-- 1. requests
drop policy if exists docs_req_insert on public.docs;
create policy docs_req_insert on public.docs for insert to authenticated
  with check (col = 'requests' and (select public.hrm_level()) >= 1 and (
    (select public.hrm_is_hr())
    or (data->>'empId' = (select public.hrm_my_emp()) and data->>'status' = 'pending' and coalesce(data->>'current', '0') = '0')));

drop policy if exists docs_req_update on public.docs;
create policy docs_req_update on public.docs for update to authenticated
  using (col = 'requests' and (select public.hrm_level()) >= 1 and (
    (select public.hrm_is_hr())
    or (data->>'status' = 'pending' and data->>'empId' = (select public.hrm_my_emp()))
    or (data->>'status' = 'pending' and data->'steps'->((data->>'current')::int)->>'approverId' = (select public.hrm_my_emp()))))
  with check (col = 'requests' and (select public.hrm_level()) >= 1 and (
    (select public.hrm_is_hr())
    or (data->>'empId' = (select public.hrm_my_emp()) and data->>'status' in ('pending', 'cancelled'))
    or (data->>'empId' <> (select public.hrm_my_emp())
        and exists (select 1 from jsonb_array_elements(case when jsonb_typeof(data->'steps') = 'array' then data->'steps' else '[]'::jsonb end) st where st->>'approverId' = (select public.hrm_my_emp()))
        and (data->>'status' <> 'approved'
             or data->'steps'->(jsonb_array_length(data->'steps') - 1)->>'approverId' = (select public.hrm_my_emp())))));

drop policy if exists docs_req_delete on public.docs;
create policy docs_req_delete on public.docs for delete to authenticated using (col = 'requests' and (select public.hrm_is_hr()));

-- 2. salary: never your own
drop policy if exists docs_salary_write on public.docs;
create policy docs_salary_write on public.docs for all to authenticated
  using (col = 'salary' and ((select public.hrm_is_hr()) or (select public.hrm_is_gm()))
         and coalesce(nullif(data->>'empId', ''), split_part(path, '/', 2)) <> coalesce((select public.hrm_my_emp()), ''))
  with check (col = 'salary' and ((select public.hrm_is_hr()) or (select public.hrm_is_gm()))
         and coalesce(nullif(data->>'empId', ''), split_part(path, '/', 2)) <> coalesce((select public.hrm_my_emp()), ''));

-- 3. Retain vs Replace report content
drop policy if exists docs_apprr_read on public.docs;
create policy docs_apprr_read on public.docs for select to authenticated
  using (col = 'apprr' and coalesce(data->>'empId', '') <> coalesce((select public.hrm_my_emp()), '') and (
    (select public.hrm_is_hr()) or (select public.hrm_is_gm()) or data->>'reviewerId' = (select public.hrm_my_emp()) or public.hrm_leads(data->>'empId')));
drop policy if exists docs_apprr_write on public.docs;
create policy docs_apprr_write on public.docs for all to authenticated
  using (col = 'apprr' and coalesce(data->>'empId', '') <> coalesce((select public.hrm_my_emp()), '') and (
    (select public.hrm_is_hr()) or (select public.hrm_is_gm()) or data->>'reviewerId' = (select public.hrm_my_emp()) or public.hrm_leads(data->>'empId')))
  with check (col = 'apprr' and coalesce(data->>'empId', '') <> coalesce((select public.hrm_my_emp()), '') and (
    (select public.hrm_is_hr()) or (select public.hrm_is_gm()) or data->>'reviewerId' = (select public.hrm_my_emp()) or public.hrm_leads(data->>'empId')));
