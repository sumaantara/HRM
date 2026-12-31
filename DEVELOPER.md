# ONEderland HRM — developer guide

For anyone joining the code. Read `README.md` first for what the system does and how it is set up; this file explains
**where things are in the code and the rules for changing them**. It works the same whatever AI or editor you use.

## 1. The whole system in one picture

```
Browser (staff, HR)                         Tablet at the office door
 index.html + js/app.js + js/backend.js      kiosk.html + js/kiosk.js (+ face-api in vendor/)
        │  publishable key + user session            │  tablet token (no user session)
        ▼                                            ▼
 Supabase project "HRM" (xsjjlorhevjewxyogidj)
   Auth ............ invitation-only accounts, 2-step for HR/payroll
   Postgres ........ public.docs — EVERY record, one row per path (employees/e10, attendance/e10_2026-11 …)
                     Row Level Security decides who reads/writes each path (supabase/migrations)
   Storage ......... files, backups, payslips, kiosk (proof photos) — all private buckets
   Edge Functions .. supabase/functions/*  (run on the server, hold the secrets)
   pg_cron ......... nightly snapshot, retention clean-up
```

There is **no build step and no npm**: the site is plain HTML/JS served by GitHub Pages from `main`.
A push to `main` is live in about a minute.

## 2. Files

| Path | What it is | Edit? |
|---|---|---|
| `index.html` | the app's markup and all CSS | yes |
| `js/app.js` | the whole app (≈4,600 lines, one file — see the map below) | yes |
| `js/backend.js` | adapter between app.js and Supabase: sign-in screen, idle sign-out, document store, files, mail | yes, carefully |
| `js/config.js` | public Supabase URL + **publishable** key | only if the project changes |
| `kiosk.html`, `js/kiosk.js`, `kiosk.webmanifest` | attendance tablet page (face + PIN, IN/OUT, offline queue) | yes |
| `supabase/migrations/NNNN_*.sql` | database schema and security rules, applied in order | add new files only |
| `supabase/functions/<name>/index.ts` | edge functions (Deno / TypeScript) | yes, then deploy |
| `supabase/email-templates/` | HTML for Supabase Auth emails (pasted into the dashboard) | yes |
| `assets/` | logo, icons | yes |
| `vendor/` | third-party libraries copied in (supabase-js, SheetJS, face-api + models, jsPDF for review PDFs) | no — replace whole files only |
| `tools/port.py` | one-time script used to port the original single-file app; historical | no |

### Edge functions

| Function | Who calls it | Does |
|---|---|---|
| `send-email` | app (signed-in user) | notification emails via company SMTP; recipients must be employees |
| `auth-mail` | sign-in screen (no session) | branded "forgot password" email, rate-limited, never reveals if an email exists |
| `payslip` | payroll staff | builds payslip PDFs (letterhead layout, `slip.ts`), password = date of birth, stores privately |
| `kiosk` | HR (pair/revoke) and tablets (token) | pairing, face matching on the server, PIN, writes scans into `attendance/` — deployed with `verify_jwt = false` |
| `gcal` | app after a leave is fully approved | puts approved leave into the shared Google Calendar |

Secrets (SMTP, Google service account) live in **Supabase → Edge Functions → Secrets**, never in the repo.

## 3. Map of `js/app.js`

Sections are marked with `/* ===== name ===== */` comments — search for them.

| Lines (approx.) | Section | Contents |
|---|---|---|
| 1–140 | icons, constants, state, dates | leave types, roles, `HOL_PRESET` (ID/AU public holidays), date helpers |
| 140–340 | data helpers, persistence | reading/writing documents through `backend.js` |
| 340–640 | infrastructure | identity, access level, integrity checks |
| 640–770 | sample data | demo data for an empty install |
| 770–920 | navigation, shared components | menu, which pages each level sees |
| 920–1110 | **views: dashboards** | `vDashboard` (HR), `vDashLead` (supervisor/manager), `vDashEmp` (staff) |
| 1106–1335 | leave & WFH | `vApply`, `vMyRequests`, `mReq` (request + approval timeline), `vApprovals`, `vCalendar` |
| 1333–1530 | people | `vDirectory` (HR only), `vMyTeam` (leads), `vProfile` + tabs `pOverview` `pContract` `pLeave` … |
| 1535–1935 | performance | reviews, probation, appraisals (`ap*` functions) |
| 1936–2560 | **attendance** | `computeAtt` (pairing in / break / out, late, overtime), `vAttendance` report, Excel import: `detectMachine`, `f2Punches`, `MACHINES`, `buildAtt`, name matching `matchEmp` / `unmatchedPicker` |
| 2577–2725 | attendance tablets | `kioskSettings`, pairing modal, face consent / PIN / enrolment (`mEnroll`) |
| 2725–2955 | **payroll** | `vPayroll`, salary template + upload (`buildPay`), `payRecap` (attendance → payroll), `vMyPayslips` |
| 2953–3190 | organisation, branding, employee import | |
| 3189–3500 | announcements, recruitment, employee form (`mEmp`), contracts, reminders | |
| 3500–3624 | `vSettings` | holidays & cuti bersama, notifications, attendance machines, payslip layout … |
| 3624–3933 | render, schema migrations, backup/restore, health, account linking | |
| 3933–4165 | System page (Admin) | accounts & access, audit |
| 4165–4506 | events | every click/submit handler (`data-act` attributes) |
| 4506–end | boot | start-up |

Naming: `vX` = page view, `mX` = modal, `pX` = profile tab. Views return HTML strings; actions are wired through
`data-act="…"` in the events section.

## 4. Data model (public.docs)

Every record is a JSON document addressed by a path `collection/id`. Main collections:

| Collection | Example path | Notes |
|---|---|---|
| `employees` | `employees/e10` | profile (public part). Key everywhere = **Employee ID** (`ONE-0024`) |
| `private` | `private/e10` | confidential part (contract details, phone, date of birth, notes) — HR only |
| `requests` | `requests/r123` | leave / WFH with approval steps. Steps come from the requester's flow group (`flowGroup`): `config.flows` (staff), `config.flowsLead` (job level with Supervisor / Manager access), `config.flowsGM` (GM access, default HRD only), `config.flowsNoSup` (no active direct supervisor); step roles `supervisor`, `hrd` (`hrdApprover`, `config.hrdApprover` / `hrdBackup`), `gm` (`gmApprover`, `config.gmApprover`, else a job level with GM access), `job:<level>` |
| `attendance` | `attendance/e10_2026-11` | one doc per person per month; `days[date]` holds machine scans `mp`, tablet scans `kp` / `kh` |
| `candidates` | `candidates/c12`, `candidates/pos…` | HR only. Candidates (stages Interview 1 → Interview 2 → Background Check → Offer → Hired, document links in `docs`) **and** open positions (`kind:"position"`, applicant count) |
| `personal` | `personal/e10` | Personal Data tab: marital status, place of birth, mother's name, blood type, religion, personal email, registered + current address, KTP / passport no., emergency contact, last education, `files` (meta of the scans). **HR and the employee only** — not supervisors, GM or Finance (`0013_personal_data.sql`, `hrm_personal_own`) |
| `personalfiles` | `personalfiles/e10~ktp` | the KTP / passport scan as a data URL (≤ ~600 KB); not subscribed, loaded on View. Same access as `personal` |
| `bpjs` | `bpjs/e10` | Iuran BPJS: `tk` {no, since, jhtS, jhtC, jkk, jkm, jpS, jpC}, `kes` {no, since, cls, staff, co}, monthly rupiah. Read HR + payroll, write HR (`hrm_is_hr`, 0014). The employee record keeps only `bpjs:{tk, kes}` (status) |
| `bank` | `bank/e10` | Rekening Karyawan: bank, account, holder. Read HR, payroll and the employee; write Finance only (`hrm_is_finance`: payroll flag / Admin / owner). The salary sheet pre-fills BPJS ("… All" = Excel formula staff + company, `payBpjsKey`) and bank columns from these |
| upload history | `payruns/_log~…`, `bpjs/_log~…`, `bank/_log~…` | one doc per salary-sheet check / publish and per BPJS or bank upload: `{kind, at, by, file, period, ok, failed, items:[{empId, name, error, hint}]}` (`logUpload`, `LOG_FIX` gives the fix hint). Same access as the collection it lives in |
| `ivfb` | `ivfb/<user id>` | each interviewer's own approve/reject + comment per candidate; HR copies them into `candidate.feedback` (`0011_interviews.sql`) |
| `reviews`, `appraisals` | | performance. `appraisals/<id>`: kinds `probation` (stages initial / mid / final), `midterm` (= Salary increase review), `renewal`, `custom` (Other reviews, started by HR with Request review). Templates in `config.apTemplates` with a `type` (probation · renewal · salary · other), picked per division / job level by `apTplFor(e, type)`; a started review keeps `items`, `tplId`, `tplName`. Probation reviews from 4.26 (`fmt:2`, `apV2`) follow the OE Probation Review Form: Initial = `objectives` + `devPlan`; Mid & Final = 4-level ratings (`AP_R4`) + yes/no questions; `apPdfProb` prints the whole form. PDFs show an e-paraf for reviewer (`sharedAt`), employee (`ackAt`, set by `hrm_appraisal_ack`) and HRD (`hrAt`). The old quick reviews (`tasks`/`reviews`, `config.criteria`) stay readable but are no longer started |

**Companies (PT).** `config.companies` lists the PTs of ONEderland Enterprise (`id`, `code`, `name`, `logo`, `address`, `npwp`). `employee.companyId` points to one; Employee IDs are `<code>-0001` per PT and earlier IDs stay in `employee.formerEmpNos` (use `empByNo()` to look an ID up). `announcement.companies` = `[]` for everyone or a list of PT ids. Per-PT payslip letterhead/stamp/company name live in `payruns/settings.co[<id>]`.

**Organization units.** The only org unit is **Division** (`employee.division`, list in `config.divisions`). Department was retired in v4.22: old records may still carry `dept` (employees, positions, candidates) and `config.departments` may still exist, but nothing shows or edits them. Always read the unit through `divOf(x)` (`division`, falling back to the old `dept`); positions and candidates now store `division`.

**Working hours & shifts (per office, since v4.23).** `config.officeHours[<office name>]` = `{mode:""|"office"|"shift", start, end, grace, breakMin, workdays}` (empty mode = the general hours in `config.schedule`); `config.shifts` = `[{id, office, code, name, start, end, breakMin, grace, color, end1?, start2?, archived?}]` — `end1`/`start2` mark a split shift, the gap is its break. `employee.workMode` overrides the office. Roster: one doc per employee per month `roster/<empId>_<YYYY-MM>` = `{empId, office, coId, month, days:{DD: shiftId|"off"}}`, written by HR or the person's leads (`hrm_leads`, 0012). Renaming an office moves its hours and shifts along. The old per-PT `company.schedule` is no longer read.
| `payslips`, `payruns` | `payslips/e10_2026-09` | payroll only (level 99, through the `payslip` function) |
| `faces`, `kioskpin`, `kiosks` | | face descriptors / PIN hashes / tablets — never readable from the app |
| `settings`-type docs | | holidays, machines, payslip layout, notifications |

Who may read/write each collection is decided in the database by `public.hrm_rule_level()` (the latest version is in the
highest-numbered migration that redefines it — `0013_personal_data.sql`; later migrations only add policies) together with `hrm_level()` (0 not linked · 1 employee · 2 HR · 3 owner).
**The browser is never trusted** — hiding a button is UX, the database rule is the security.

## 5. Rules for changing things

1. **Work on a branch and open a Pull Request** to `main`; don't push straight to `main` (it is the live site).
2. **Never commit secrets.** Only the publishable key belongs in `js/config.js`. No `service_role` / `sb_secret_` keys,
   SMTP passwords, Google JSON keys or real employee data (exports, payslips, attendance files) in the repo — it is public.
3. **Database changes:** add `supabase/migrations/00NN_short_name.sql` (next number), apply it in the Supabase SQL editor
   (or `supabase db push`), never edit an old migration. Any new collection must get a rule in `hrm_rule_level`.
4. **Edge function changes:** edit `supabase/functions/<name>/`, then deploy (`supabase functions deploy <name>`;
   `kiosk` and `auth-mail` need `--no-verify-jwt`). The deployed code must match the repo.
5. **Bump `APP_VERSION`** (`const APP_VERSION` in `js/app.js`, around line 350) on every release, and the `?v=` query on
   `kiosk.js` in `kiosk.html` when the tablet script changes, so browsers and tablets load the new file.
6. **Test before merging:** open the site, sign in with a test account at each level (staff, supervisor, HR) and check
   the pages you touched; for the tablet, test on the real iPad (Safari). Check the browser console for errors.
7. Personal data falls under UU PDP: keep new data private by default and only show it to the levels that need it.

## 6. Running it locally

```
cd HRM
python3 -m http.server 8080      # then open http://localhost:8080/
```
It talks to the real Supabase project, so sign in with a test account, not real employee data you might change.
Add `http://localhost:8080/**` to Supabase → Authentication → Redirect URLs if you need email links locally.

## 7. Known gaps

- No automated tests are stored in the repo yet — test by hand as in rule 6.
- `js/app.js` is one large file; split it only in a dedicated PR, not mixed with features.

### Payslip pictures are resized in the browser (v4.30.3)
The payslip edge function has ~2 s CPU / ~256 MB per request; jsPDF decodes every PNG in pure JS, once per encrypted PDF.
Multi-MB kop/cap images made `generate` fail with "CPU Time exceeded" / "Memory limit exceeded" (HTTP 546).
- `HRM.uploadPayAsset` shrinks the picture with a canvas before upload (kop/footer ≤ 1400×400 px, cap/tanda tangan ≤ 420×420 px); new paths end in `-s.png` / `-s.jpg`.
- `ensurePayAssets()` (app.js) runs once per session before preview/publish: every settings picture without `-s.` is downloaded, shrunk, re-uploaded (`HRM.optimizePayAsset`) and the settings path replaced. The old file stays in storage.
- Publish sends 2 employees per request; preview 12 per PDF.

### v4.30.4 — no general kop/cap/footer, no overtime calculation
- Payroll settings keep only the general **signature** (+ Signed by name/title). Kop, footer and cap are per PT (`payruns/settings.co.<ptId>`); the general `letterhead`/`stamp`/`footer` keys were removed from the DB. An employee without a PT gets the plain header.
- Overtime is no longer shown or configured (Attendance report column/KPI, CSV, profile KPI, payroll upload check, `otMin` setting). Finance enters the Overtime amount by hand in the salary sheet. `computeAtt` still counts `r.ot` internally but nothing displays it.

### v4.31.0 — probation timing, salary data, salary review flow
- Probation reviews due at join + `config.probDays` (default initial 8, mid 38, final 80); the task opens 7 days before (initial: on the join date). Settings → Review templates → Probation. Still-"scheduled" reviews follow schedule changes (apEnsure).
- During probation no leave quota (all `leaveTypes.*.probation` = 0) — only Unpaid Leave.
- Salary (migration 0015, collection `salary`, read HRD/Finance/GM, write HRD/GM): `salary/<empId>.history` [{from, basic, transport, source contract|raise}] — Year 1 entered in the New contract form; later years only from an approved salary review. Salary template fills "Basic Salary" / "Transport…" columns from `salaryAt(empId, last day of month)`. Payroll → Salaries tab.
- Salary increase review (`midterm`) due at contract start + 11 months (PKWTT: every 12 months after). Flow: supervisor form → shared/acknowledged → HRD decides (`apSalHR`): raise → `salary/raise~<apId>` status gm → GM (`isGMe`: role gm, config.gmApprover or job level with GM access) approves/declines (`apSalGM`) → history entry + Finance notified; monitor N months → new appraisal kind `monitor` (`<root>~m<n>`, requires a performance summary) → same HRD decision; none → closed.
- The appraisal (readable by the employee) holds no amounts and only neutral decisions ("Waiting for the final decision", "Salary review completed"); outcomes live in `salary/raise~<apId>`. Notifications carry no names or amounts (notifs are readable by all members).

### v4.31.1 — private notifications (migration 0016)
Notifications were readable by every signed-in member. Now read/update/delete only by the recipient (`data.to = hrm_my_emp()`) or HR; insert by any member. `backend.js` writes `notifs/*` with a plain INSERT (no RETURNING, so sending to someone else doesn't need read access) and falls back to UPDATE when the doc exists (mark as read).

### v4.32.0 — contract types Internship / PKWT / PKWTT, probation inside the contract
- New contracts: `CT_TYPES` Internship, PKWT, PKWTT ("Probation" stays only for old records). Internship: no leave quota (Unpaid only), default 90 days.
- PKWT (0–6 months) can carry a probation (PKWTT not — v4.32.1: it usually follows a PKWT): `contract.prob`, `contract.probEnd`, `contract.quotaPending`. The contract still counts from its start. During it: status Probation, no quota, the Initial/Mid/Final reviews from the contract start (`apPlan`, then salary/renewal reviews as usual).
- `probConfirm(empId)`: status Active, `probDone`, the contract's leave quota added (`grantDefaults(e, type)`). Runs when HR signs off a Final probation review with "Confirm appointment" / "Pass…", or from the profile button "Confirm probation passed". "Extend" with a new date moves `probEnd`.
- Reminders / Needs attention show the probation end; headcount counts people in probation once.
- Legal note: PP 35/2021 Pasal 12 — a probation in a PKWT is void and counts as service. The HRM keeps the contract dates from the PKWT start; the company decides how it uses the evaluation period.

### v4.33.0 — SPK contracts, new leave entitlements, lifetime limits
- Contract type **SPK** (`ctTypesFor`): only for companies with `companies[].spk = true` (Settings → Companies, set for PT BR). Default 182 days, no leave quota (`noQuota`: Internship, SPK), no probation / salary review (only the renewal review).
- Entitlements (config.leaveTypes, PKWT = renewal / PKWTT = pkwtt): Annual 12 / 20 (AU calendar 16, carried over), Sick 5 / 6, Maternity 30 / 90 calendar days, Paternity 0 / 7 working days, Marriage 0 / 3, Bereavement 0 / 3 (PKWT staff use Annual Leave). Non-annual quotas expire at renewal.
- `leaveTypes.*.maxUses` (Maternity, Paternity = 3): `usesOf(eid, type)` = approved + pending requests + `employee.leaveUsesPrior[type]` (private field; HR sets "before HRM" on the profile Leave tab). The 4th request is refused in `evalApply`.

### v4.34.0 — birthday wishes, promotion / position change emails
- **Birthdays:** edge function `daily` (verify_jwt off) runs at 00:00 UTC = 08:00 WITA via pg_cron + pg_net (migration 0017). It checks header `x-hrm-cron` against a random Vault secret (`hrm_cron_key`, read with `public.hrm_cron_key()`, service role only — never in the repo). For everyone not resigned whose public `bday` (MM-DD) is today (29 Feb → 28 Feb): bell notification + English "Happy Birthday" email, unless `config.mailPaused` or `config.notify.birthday` is off. Once per person per day (`sync/bday-<date>-<id>`). Manual run: POST {action:"birthdays", dry:true} with the header.
- Dashboard banner "Today is …'s birthday" for everyone (`bdayBanner`, uses public `bday`); celebrations lists use `bday` when `birthDate` (private) isn't readable.
- **Career:** when HR changes Position or Job level, the employee form asks Promotion / Position change / Correction + effective date. Promotion / change → `careerLog` (private), timeline note "Career", email to the employee only (kind `career`, no salary). Correction → nothing.

### v4.35.0 — Retain vs Replace report (salary, monitoring, renewal reviews)
- `apRR(a)`: kinds midterm / monitor / renewal (except old reviews that already hold KPI `scores`). Form `apRRForm`, data `appraisal.rrv` (flat map: `t1:<id>` 1–4, `t2:<id>` 1–5, `prog`, `rec`, `final`, `intent`, role-report cells `<t>:<YYYY-MM>:<col>` / `<t>:<group>:<metric>:<YYYY-MM>`, `<t>:links`), `appraisal.rrRole` (chosen reports), summary `rrPct`, `rrBand`, `rrT2`.
- T1 (`RR_T1`, 25 items) → % → RETAIN & DEVELOP ≥75 / ROLE ADJUSTMENT / FINAL WARNING 50–74 / REPLACE <50. T2 (`RR_T2`, 18 items, leadership l1/l2 ×2) → /100. T3 (`rrProd`) from leave + `computeAtt` per month: sick, leave, unpaid, WFH, untaken break, working hours, excess working hours (info, not paid overtime), excess break, total = work + untaken − excess.
- Role reports `RR_ROLE` t4 / t42 / t5 / t6 / t7; division mapping `config.rrMap[rrKey(division)][t]` (Settings → Review templates → Salary). Each chosen report needs an evidence link. Totals: counts summed, rates (r) averaged.
- Period `rrMonths`: salary = 11 months before the due date (not before the contract start); renewal = contract start → review; monitoring = parent closed → due.
- Renewal: `rrv.intent` continue / leave. Leave → no report, decision "Do not renew — employee doesn't want to continue", HRD approver notified on share; HR sign-off with "Do not renew…" adds an offboarding reminder 30 days before the contract end.
- PDF: `rrPdf` inside `apPdf`.

### v4.36.0 — overtime claims, own working days, chosen roster planners (migration 0018)
- **Working days per employee:** `employee.workDays` (weekday numbers, null = office default) and `employee.satHours {start, end, breakMin}` (e.g. IT Support Mon–Sat, Saturday 4 h without break). `schedFor` applies them; `computeAtt` uses the Saturday hours for late / early / excess / untaken break. Leave counting, attendance and overtime effective days follow `isWorkday`.
- **Roster planners:** `employee.rosterFor` (division names, set by HR on the employee form). They may plan the roster of everyone in those divisions (`canRoster`, RLS `hrm_roster_editor`). Rotating Saturday duty (Education ONE, English Cafe) = shift mode + roster.
- **Overtime:** collection `overtime` (RLS 0018: employee + supervisors up the line + HRD + payroll + GM read; employee inserts status "hr" / cancels; HRD & GM update). Flow hr → gm → approved. HRD sets accepted hours per line (`ok`). Each line has its payroll month `pm` (`otPayMonth`: the date's month if submitted by its cut-off = payday − 3 days, payday = last Indonesian working day; else next month; later = refused).
- Pay (seeSalary only): `ok ÷ 7.5 × basic ÷ effDays(e, pm)`; `effDays` = days in month − 4 when `companies[].effDays = "calendar-4"` (PT BR), else the employee's working days. The salary template fills the "Overtime" income column with `otPayFor(empId, ym)`.

### v4.37.0 — Saturday duty (rotating Saturday work)
- `config.satDuty = {divisions, wk:{start,end,breakMin}, sat:{start,end,breakMin}}` (Settings → Working hours → Saturday duty). People of those divisions (not on shifts) are on duty when their roster doc has `days[DD] = "sat"` on that Saturday (`sdDuty`). That week: Mon–Fri use `wk`, Saturday is a working day with `sat` (`daySched`, used by `computeAtt`, `isWorkday`, overtime check). Other weeks: normal office hours.
- Page **Saturday Duty** (`vSatDuty`, `sdToggle`): HR, supervisors up the line and chosen roster planners (`rosterFor`) tick who works which Saturday; the employee is notified (kind `roster_changed`).
- Fix: the employee "Working days" checkboxes use `data-ewd` (v4.36.0 used `data-wd`, which is the general schedule's attribute).

### v4.37.1 — audit fixes
- `gmApprover(e, notBy)`: picks a General Manager other than the HRD person who checked / recommended (both GMs also have HRD access); the same person can't do both steps when another GM exists (salary review, overtime).
- Nobody decides on their own salary review (HR and GM steps).
- Overtime approved after a line's payroll cut-off: the line moves to the next open payroll month (`pm`, old month kept in `pmMoved`).

### v4.38.0 — locked requests, own salary, confidential Retain vs Replace (migration 0019)
- **requests** (leave / WFH): read by everyone; insert only your own `pending` request at step 0; update by the employee (own pending → pending / cancelled), the current step's approver (only the last step's approver may set `approved`) or HR; delete HR only. `backend.js` writes requests / overtime / salary / apprr with update-then-insert (an upsert would check changed rows against the insert rule).
- **salary**: nobody (HRD, GM) writes their own salary docs.
- **apprr/<appraisal id>**: the Retain vs Replace content (`rrv`, `rrRole`, `rrPct`, `rrBand`, `rrT2`) — reviewer, supervisors up the line, HRD, GM; never the employee. The appraisal keeps only status, decision and session; the employee sees a confidential note (`rrHidden`). `rrSrc(a)` reads the content (falls back to old drafts that had it on the appraisal).
- **Salary upload** (Payroll → Salaries, HRD): template + upload (Employee ID, Basic Salary, Transport + Phone, Effective from); own row skipped.

### v4.38.2 — unpaid leave deduction
- Deduction column "Unpaid Leave" (added to `PAY_DEFAULT.deduction`). Salary template fills it with `unpaidPayFor(e, ym)` = basic salary ÷ `effDays(e, ym)` × approved unpaid leave days of that month (`leaveMonth(e, ym).unpaid`, working days).
- Overtime pay is computed on the month's total approved hours (`otPayFor`), rounded once.

### v4.38.3 — overtime start / end per date
- Each claim line has `start` / `end` (HH:MM); `hours = otSpan(start, end)` (past midnight allowed, rounded down to 0.5). Shown to HRD next to the attendance scans; included in the notifications.

### v4.38.4 — role report by position
- Settings → Review templates → Salary maps **positions** (from the employee profiles, `rrPositions`) to role reports: `config.rrMapPos[rrKey(position)][t]`. `rrDefaultRoles` uses the position map first, the old division map (`rrMap`) only as a fallback.

## v4.39 — employee status: Active / Resigned only
- `e.status` is only "Active" or "Resigned". Being on probation comes from the contract: `onProb(e)` = an unconfirmed probation period
  (`inProb`) or an old-style "Probation" contract that hasn't ended. `stPill(e)` renders Active + a Probation badge; `empSt(e)` maps old
  "Probation" records to Active (forms, export). Import maps "probation" to Active.
- Dashboard / team counts, review recommendations and the no-supervisor warning use `onProb`. Review scheduling already used the contract.

## v4.40 — employee import without Employee ID; supervisor by name
- The blank template has no Employee ID column (the export keeps it for updates). A row without an ID updates the one employee with the
  exact same full name; otherwise it is new and gets `nextEmpNo(company, taken, "EMP-")` (company code + number, EMP- without a company).
- The Supervisor column takes a full name (an ID still works; the old "Supervisor Employee ID" header is still read). Names are resolved
  against the file first, then the HRM; an ambiguous or unknown name leaves the supervisor empty with a warning.

## v4.41 — payslip password follows the current date of birth
- `payslip` function (v14): "generate" also stores the slip content at storage `payslips/_data/<emp>/<period>.json` (pictures by
  `_assets/` path; payroll-only by the bucket policy). New action "download" (the employee themself or payroll) rebuilds the PDF from
  it and locks it with the CURRENT birth date; slips published before 4.41 return `{fallback:true}` and the stored PDF is used.
- `HRM.downloadPayslip(path, filename, empId, period)` calls it; `removePayslip` also removes the JSON.

## v4.42 — clearer payroll buttons; salary on the profile
- Payroll header: "Payroll template" / "Upload payroll" (the month's payslip sheet). Salaries tab: "Basic salary & transport template" /
  "Upload basic salary & transport + phone".
- Profile → Contract: `pSalaryCard(e)` (seeSalary, never one's own) shows the current salary and history; HRD can "Update salary"
  (`salpSave` → `salaryAdd` with source "manual", effective date and optional note).

## v4.43 — Annual Leave first, the rest Unpaid
- Unpaid Leave can't be requested while Annual Leave quota is left (pending Annual requests count as used).
- An Annual request longer than the quota left: the first days stay Annual, the rest become Unpaid (`r.unpaidDays`, `r.unpaidFrom` =
  first unpaid date); the whole request follows the Unpaid Leave flow. With no Annual left the request is saved as type "unpaid".
- `balance()` counts only the Annual part; `leaveMonth()` puts days from `unpaidFrom` in the unpaid bucket (payroll deduction);
  `typeName()` adds " + Unpaid", `reqRows` shows the split.

## v4.43.2 — overtime paid with the month worked (no cut-off)
- `otPayMonth(date, on)`: the month worked; a date of last month is paid with this month; older dates can't be claimed.
- `otPm(line, claim)`: the month a line is paid with — the month worked, or the month of the GM approval if that month had already
  ended. Used by `otPayFor` (payroll template) and the claim view, so claims saved under the old cut-off rule are read correctly.

## v4.49 — half-day leave
- Annual Leave (morning / afternoon) and Sick Leave (afternoon only), one date: `r.half` = "am" | "pm", `r.days` = 0.5.
- `leaveMonth` counts 0.5; quota and the Annual-first rule work on 0.5 (no Annual left → saved as Unpaid ½ day).
- `computeAtt`: morning off → expected start = end − 4 h; afternoon off → expected end = start + 4 h (overtime still from the normal end).
