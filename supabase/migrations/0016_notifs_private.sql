-- ONEderland HRM — notifications are private to their recipient (HRM 4.31.1)
-- Before: every signed-in member could read every notification (generic level-1 rule).
-- Now: read / update / delete — the recipient (data.to = my employee id) or HR (HRD, Admin, owner: clean-up, backups);
--      insert — any signed-in member (people notify each other: approvals, reviews, …).
-- The app inserts notifications for other people without reading them back (backend.js: notifs use INSERT, no RETURNING).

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
  elsif c in ('payslips', 'payruns', 'appraisals', 'faces', 'kioskpin', 'kioskstate', 'facestat', 'authrl', 'personal', 'personalfiles', 'bpjs', 'bank', 'salary', 'notifs') then lvl := 99;
  elsif c = 'kiosks' then lvl := case when kind = 'read' then 2 else 99 end;
  end if;
  return lvl;
end $$;

drop policy if exists docs_notifs_read on public.docs;
create policy docs_notifs_read on public.docs for select to authenticated
  using (col = 'notifs' and (data->>'to' = (select public.hrm_my_emp()) or (select public.hrm_is_hr())));
drop policy if exists docs_notifs_insert on public.docs;
create policy docs_notifs_insert on public.docs for insert to authenticated
  with check (col = 'notifs' and (select public.hrm_level()) >= 1);
drop policy if exists docs_notifs_update on public.docs;
create policy docs_notifs_update on public.docs for update to authenticated
  using (col = 'notifs' and (data->>'to' = (select public.hrm_my_emp()) or (select public.hrm_is_hr())))
  with check (col = 'notifs' and (data->>'to' = (select public.hrm_my_emp()) or (select public.hrm_is_hr())));
drop policy if exists docs_notifs_delete on public.docs;
create policy docs_notifs_delete on public.docs for delete to authenticated
  using (col = 'notifs' and (data->>'to' = (select public.hrm_my_emp()) or (select public.hrm_is_hr())));
