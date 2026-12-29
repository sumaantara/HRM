-- ONEderland HRM — confidential salary data (HRM 4.31)
--  • salary/<employee id>: salary history — [{from, basic, transport, source "contract" | "raise", ref, by, at}].
--    Year 1 comes from the contract (HRD); later years only from an approved salary increase review.
--  • salary/raise~<appraisal id>: HRD's proposed increase (old salary, %, new salary) for a salary increase review,
--    waiting for the General Manager. The appraisal itself (visible to the employee) never holds amounts.
--  Read: HRD, Finance (payroll), General Manager. Write: HRD and General Manager. Employees and supervisors: nothing.

-- General Manager: role "gm", the GM chosen in Settings → Approval Flows, or a job level with GM access
create or replace function public.hrm_is_gm() returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null and public.hrm_mfa_ok() and (
    exists (select 1 from hrm.members m where m.user_id = auth.uid() and m.level = 'owner')
    or exists (
      select 1 from public.docs d
      left join public.docs c on c.path = 'config/main'
      where d.col = 'employees' and d.data->>'userId' = auth.uid()::text and coalesce(d.data->>'status', '') <> 'Resigned'
        and (d.data->>'role' = 'gm'
             or c.data->>'gmApprover' = split_part(d.path, '/', 2)
             or exists (select 1 from jsonb_array_elements(case when jsonb_typeof(c.data->'jobLevels') = 'array' then c.data->'jobLevels' else '[]'::jsonb end) j
                        where j->>'access' = 'gm' and j->>'name' = d.data->>'jobLevel'))))
$$;
revoke all on function public.hrm_is_gm() from public, anon; grant execute on function public.hrm_is_gm() to authenticated;

-- the generic rules no longer open "salary" to anyone; the policies below do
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
  elsif c in ('payslips', 'payruns', 'appraisals', 'faces', 'kioskpin', 'kioskstate', 'facestat', 'authrl', 'personal', 'personalfiles', 'bpjs', 'bank', 'salary') then lvl := 99;
  elsif c = 'kiosks' then lvl := case when kind = 'read' then 2 else 99 end;
  end if;
  return lvl;
end $$;

drop policy if exists docs_salary_read on public.docs;
create policy docs_salary_read on public.docs for select to authenticated
  using (col = 'salary' and ((select public.hrm_is_hr()) or (select public.hrm_is_payroll()) or (select public.hrm_is_gm())));
drop policy if exists docs_salary_write on public.docs;
create policy docs_salary_write on public.docs for all to authenticated
  using (col = 'salary' and ((select public.hrm_is_hr()) or (select public.hrm_is_gm())))
  with check (col = 'salary' and ((select public.hrm_is_hr()) or (select public.hrm_is_gm())));
