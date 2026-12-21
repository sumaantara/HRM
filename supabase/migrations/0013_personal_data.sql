-- ONEderland HRM — personal data (HRM 4.24)
--  • personal/<employee id>: marital status, place of birth, mother's name, blood type, religion, personal email, addresses,
--    KTP / passport numbers, emergency contact, last education.
--  • personalfiles/<employee id>~ktp | ~passport: the scanned KTP / passport (loaded only when opened).
-- Only HR (level 2+) and the employee themselves may read or write them — not supervisors, GM or Finance.

create or replace function public.hrm_rule_level(p text, kind text, me text) returns int language plpgsql immutable set search_path = '' as $$
declare s text[] := string_to_array(p, '/'); c text := s[1]; self boolean := (s[2] = me); lvl int;
begin
  lvl := case when kind = 'read' then 1 else 2 end;
  if c in ('requests', 'notifs', 'counters') then lvl := 1;
  elsif c in ('private', 'reviews', 'candidates', 'reminders', 'attImports', 'backups', 'sync', 'personal', 'personalfiles') then lvl := 2;
  elsif c in ('dec', 'ph') then lvl := case when self then 1 when kind = 'read' then 1 else 3 end;
  elsif c in ('rd', 'sub', 'ivfb') then lvl := case when self then 1 else 2 end;
  elsif c = 'links' then lvl := case when self then 0 else 2 end;
  elsif c = 'pv' then lvl := case when self and kind = 'read' then 1 else 2 end;
  elsif c = 'audit' then lvl := case when self then 1 when kind = 'read' then 2 else 3 end;
  elsif c in ('payslips', 'payruns', 'appraisals', 'faces', 'kioskpin', 'kioskstate', 'facestat', 'authrl') then lvl := 99;
  elsif c = 'kiosks' then lvl := case when kind = 'read' then 2 else 99 end;
  end if;
  return lvl;
end $$;

-- the employee's own documents
create or replace function public.hrm_personal_own(p text) returns boolean language sql stable set search_path = '' as $$
  select (select public.hrm_level()) >= 1 and coalesce(public.hrm_my_emp(), '') <> ''
     and p in ('personal/' || public.hrm_my_emp(), 'personalfiles/' || public.hrm_my_emp() || '~ktp', 'personalfiles/' || public.hrm_my_emp() || '~passport')
$$;
revoke all on function public.hrm_personal_own(text) from public, anon;
grant execute on function public.hrm_personal_own(text) to authenticated;

drop policy if exists docs_personal_self_read on public.docs;
create policy docs_personal_self_read on public.docs for select to authenticated
  using (col in ('personal', 'personalfiles') and public.hrm_personal_own(path));
drop policy if exists docs_personal_self_insert on public.docs;
create policy docs_personal_self_insert on public.docs for insert to authenticated
  with check (col in ('personal', 'personalfiles') and public.hrm_personal_own(path));
drop policy if exists docs_personal_self_update on public.docs;
create policy docs_personal_self_update on public.docs for update to authenticated
  using (col in ('personal', 'personalfiles') and public.hrm_personal_own(path))
  with check (col in ('personal', 'personalfiles') and public.hrm_personal_own(path));
drop policy if exists docs_personal_self_delete on public.docs;
create policy docs_personal_self_delete on public.docs for delete to authenticated
  using (col = 'personalfiles' and public.hrm_personal_own(path));
