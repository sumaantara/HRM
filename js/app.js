/* ONEderland HRM — app logic (ported from the Claude artifact). Data access goes through js/backend.js. */
(() => {
"use strict";
/* ================= icons ================= */
const P = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
  cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 3v3M16 3v3"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  moon:'<path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a7 7 0 0 0 10 10z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  right:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>', up:'<path d="m6 15 6-6 6 6"/>',
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
  clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
  history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  download:'<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  fp:'<path d="M12 11v4a6 6 0 0 1-1 3.4M8.5 7.6A5 5 0 0 1 17 11v2.5M7 11a5 5 0 0 1 .6-2.4M7 14.5V11M15.5 17.5c.3-1.1.5-2.4.5-3.5V11a4 4 0 0 0-8 0"/><path d="M4.5 9A8 8 0 0 1 19.5 9M4 13v-1.5M20 13.5V12"/>',
  pinmap:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mega:'<path d="M3 10.5v3a1 1 0 0 0 1 1h2l5 4V5.5l-5 4H4a1 1 0 0 0-1 1z"/><path d="M15 8.5a4.5 4.5 0 0 1 0 7M18 6a8 8 0 0 1 0 12"/>',
  pin:'<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 14v7"/>',
  shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>'
};
const ic = (n, cls="") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||""}</svg>`;

/* ================= constants ================= */
const ROLES = {employee:"Employee", supervisor:"Supervisor", hrd:"HRD", gm:"General Manager"};
const APPROVERS = {supervisor:"Direct Supervisor", hrd:"HRD", gm:"General Manager"};
const STAGES = [["int1","Interview 1"],["int2","Interview 2"],["bgcheck","Background Check"],["offer","Offer"],["hired","Hired"]];
const ACTIVE_STAGES = ["int1","int2","bgcheck","offer"];
const IV_STAGES = ["int1","int2"];   // stages with interviewers; from Background Check on they are part of the locked history
const LEGACY_STAGE = {applied:"int1", screening:"int1", interview:"int2"};   // records saved before Dec 2026
/* Open positions are stored in the candidates collection (same HR-only access) with kind "position". */
const isPos = x => x && x.kind === "position";
/* Why a candidate didn't continue — grouped by who decided, for the recruitment drop-off report */
const CAND_REJ = [
  ["Candidate's choice", [["offer_declined","Declined our offer (salary / benefits)"],["other_offer","Accepted another job"],["terms","Location, schedule or contract terms"],["noshow","No-show / stopped responding"],["withdrew","Withdrew — personal reasons"]]],
  ["Company's decision", [["salary","Salary expectation above budget"],["skills","Skills / experience don't fit"],["attitude","Attitude / culture fit"],["interviewer","Not approved by the interviewer"],["bgcheck","Failed background / reference check"],["filled","Position filled or cancelled"]]],
  ["Other", [["other","Other"]]]];
const rejName = k => (CAND_REJ.flatMap(g => g[1]).find(x => x[0] === k) || [k, k ? "Other" : "Not recorded"])[1];
const rejSide = k => (CAND_REJ.find(g => g[1].some(x => x[0] === k)) || ["—"])[0];
const stIdx = k => STAGES.findIndex(x => x[0] === k);
/* every "not continued" event (a candidate reopened and dropped again counts twice) */
const rejEvents = cands => cands.flatMap(c => { const ev = (c.history||[]).filter(h => h.to === "rejected");
  return (ev.length ? ev : c.stage === "rejected" ? [{at:c.appliedAt, from:"", reason:"", note:c.notes || ""}] : []).map(h => ({c, at:String(h.at||"").slice(0,10), from:h.from || "", reason:h.reason || "", note:h.note || "", by:h.by})); });
const POS_STATUS = {open:["Open","p-approved"], hold:["On hold","p-pending"], closed:["Closed","p-neutral"]};
const NOTE_KINDS = ["Training","Note","Achievement","Warning","Session","Contract"];
const REM_TYPES = {contract:"Contract", probation:"Probation", training:"Training session", review:"Performance review", other:"Other"};
const RECS = ["Exceeds expectations","Meets expectations","Needs improvement","Pass probation","Extend probation","Do not continue"];
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOWL = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const COLS = ["employees","private","requests","candidates","tasks","reviews","reminders","notifs","announcements","attendance","attImports"];
const DEFAULT_CONFIG = {
  flows:{wfh:["supervisor"], annual:["supervisor","hrd"], bereavement:["supervisor","hrd"], marriage:["supervisor","hrd"], maternity:["supervisor","hrd"], paternity:["supervisor","hrd"], sick:["supervisor","hrd"], unpaid:["supervisor","hrd","gm"]},
  leaveTypes:{
    annual:{name:"Annual Leave", track:true, renewal:12, pkwtt:20, au:16, carry:true, probation:0, unit:"work", paid:true, doc:false, gender:"all", active:true},
    bereavement:{name:"Bereavement Leave", track:true, renewal:0, pkwtt:3, probation:0, unit:"work", paid:true, doc:false, gender:"all", active:true},
    marriage:{name:"Marriage Leave", track:true, renewal:0, pkwtt:3, probation:0, unit:"work", paid:true, doc:true, gender:"all", active:true},
    maternity:{name:"Maternity Leave", track:true, renewal:30, pkwtt:90, maxUses:3, probation:0, unit:"calendar", paid:true, doc:true, gender:"F", active:true},
    paternity:{name:"Paternity Leave", track:true, renewal:0, pkwtt:7, maxUses:3, probation:0, unit:"work", paid:true, doc:false, gender:"M", active:true},
    sick:{name:"Sick Leave", track:true, renewal:5, pkwtt:6, probation:0, unit:"work", paid:true, doc:true, gender:"all", active:true},
    unpaid:{name:"Unpaid Leave", track:false, renewal:0, probation:0, unit:"work", paid:false, doc:false, gender:"all", active:true}
  },
  wfhMaxPerMonth:0, contractReminderDays:30, contractFlagMonths:6,
  holidays:[{date:"2026-12-25",name:"Christmas Day"},{date:"2027-01-01",name:"New Year's Day"}],
  email:{onTask:true, onRequest:false},
  criteria:["Quality of work","Productivity","Teamwork","Communication","Initiative & ownership"],
  offices:["Bali","Jakarta","Surabaya","Gili Trawangan","Gili Air (Ratu Village & JBH)","Gili Air (Gilitik)"],
  divisions:["ONEderland Consulting","Education ONE","Carbon Energy","PeraONE Xperience","English Cafe","Strategy and Growth"],
  departments:["Management","Human Resources","Strategy & Growth","Operations","Finance"],
  schedule:{start:"08:30", end:"17:30", grace:10, workdays:[1,2,3,4,5]},
  company:{name:"ONEderland", tagline:"HRM · Enterprise", logo:""},
  /* legal entities inside ONEderland Enterprise: each has its own logo, Employee ID prefix and payslip letterhead/stamp */
  companies:[{id:"sib", code:"SIB", name:"PT Satu Impian Bersama", logo:"", address:"", npwp:""},
             {id:"ssd", code:"SSD", name:"PT Satu Sumber Daya", logo:"", address:"", npwp:""},
             {id:"br", code:"BR", name:"PT Biro Perjalanan Wisata Bali Rama", logo:"", address:"", npwp:""}],
  jobLevels:[{name:"General Manager", access:"gm"},{name:"Operational Manager", access:"manager"},{name:"Supervisor", access:"supervisor"},{name:"Staff", access:"staff"}]
};

/* ================= state ================= */
const S = {
  mode:"loading", db:null, mcp:undefined, D:{employees:[],requests:[],candidates:[],positions:[],tasks:[],reviews:[],reminders:[],notifs:[],announcements:[],attendance:[],attImports:[],backups:[]},
  R:{employees:[],private:[],personal:[],personalfiles:[],bpjs:[],bank:[],salary:[],overtime:[],apprr:[],requests:[],candidates:[],tasks:[],reviews:[],reminders:[],notifs:[],announcements:[],attendance:[],attImports:[],backups:[],dec:[],links:[],rd:[],ph:[],sub:[],payslips:[],payruns:[],appraisals:[],kiosks:[],facestat:[],ivfb:[],roster:[],ingest:null,sync:null},
  pv:{}, P:{}, prof:{}, profAsk:new Set(), errors:[], mySubs:[], uid:null, who:null, user:null, canEdit:false, canWrite:null, isOwner:false, realEmpId:null, preview:null, loadedAll:false, offline:false,
  config:clone(DEFAULT_CONFIG), me:null, view:"dashboard", prm:{}, pop:null, modal:null, drafts:{}, ui:{}, loaded:{}, q:""
};
function clone(o){ return JSON.parse(JSON.stringify(o)); }
const LS = (k, v) => { try { if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e) { return null; } };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const cfg = () => S.config;

/* ================= dates ================= */
const pad = n => String(n).padStart(2,"0");
const iso = d => `${String(d.getFullYear()).padStart(4, "0")}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse = s => { const [y,m,d] = s.split("-").map(Number); return new Date(y, m-1, d); };
const today = () => tzToday();
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate()+n); return iso(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const fmt = s => { if(!s) return "—"; const d = parse(s.slice(0,10)); return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`; };   // 4.44: dd/mm/yyyy everywhere
const fmtS = s => { const d = parse(s); return `${pad(d.getDate())}/${pad(d.getMonth()+1)}`; };
const range = (a, b) => a === b ? fmtS(a) : `${fmtS(a)} – ${fmtS(b)}`;
const rangeL = (a, b) => a === b ? fmt(a) : `${fmtS(a)} – ${fmt(b)}`;
const ago = t => { if(!t) return ""; const m = Math.round((Date.now() - new Date(t)) / 6e4); if(m < 1) return "just now"; if(m < 60) return m + "m ago"; const h = Math.round(m/60); if(h < 24) return h + "h ago"; const d = Math.round(h/24); return d < 30 ? d + "d ago" : fmt(iso(new Date(t))); };
const tenure = s => { if(!s) return "—"; const m = Math.max(0, Math.floor(diffDays(s, today()) / 30.44)); return m < 12 ? `${m} mo` : `${Math.floor(m/12)} yr ${m%12} mo`; };
const months = s => s ? Math.floor(diffDays(s, today()) / 30.44) : 0;
// public-holiday calendars: every holiday belongs to Indonesia (ID) or Australia (AU); each employee follows one (Profile → Public holidays)
const HCAL = {ID:"Indonesia", AU:"Australia"};
const holCal = e => (e && HCAL[e.holCal]) ? e.holCal : "ID";
const hCountry = h => HCAL[h.country] ? h.country : "ID";
// cuti bersama (collective leave) has a mode: deduct = office closed, 1 day taken from annual leave (default) · holiday = office closed, no deduction ·
// work = normal working day (people who want the day off apply for leave)
const CB_MODES = {deduct:"Deducts annual leave", holiday:"Company holiday (no deduction)", work:"Normal working day"};
const cbMode = h => h.kind === "cuti" ? (CB_MODES[h.mode] ? h.mode : "deduct") : "";
const offDay = h => cbMode(h) !== "work";
const hApplies = (h, e) => hCountry(h) === holCal(e) && (!h.offices?.length || !e?.office || h.offices.includes(e.office));
const CB_FROM_DEFAULT = "2026-10-28";   // deduction starts with this release, so earlier cuti bersama aren't taken twice (HR can move it in Settings → Holidays)
// cuti bersama days taken from a person's annual leave between two dates (only workdays, after joining, from the "deduct from" date on)
function cbDays(e, from, to){
  if(!e || usesShift(e)) return [];   // shift workers work cuti bersama days by their roster
  const start = [from, cfg().cbFrom || CB_FROM_DEFAULT, e.joinDate || ""].sort().pop(), end = [to, e.exitDate || "9999-12-31"].sort()[0], wd = schedFor(e).workdays || [1,2,3,4,5];
  return (cfg().holidays || []).filter(h => cbMode(h) === "deduct" && hApplies(h, e) && h.date >= start && h.date <= end && wd.includes(parse(h.date).getDay())).map(h => h.date).sort();
}
// holMap(employee) → that person's holidays · holMap("Office") → Indonesian holidays for that office · holMap() → every holiday (calendar view)
const holMap = (who, cal) => { const isE = who && typeof who === "object", office = isE ? who.office : who, c = cal || (isE ? holCal(who) : who ? "ID" : null);
  return Object.fromEntries((cfg().holidays||[]).filter(h => offDay(h) && (!c || hCountry(h) === c) && (!h.offices?.length || !office || h.offices.includes(office))).map(h => [h.date, h.name])); };
// official lists (SKB 3 Menteri for Indonesia incl. cuti bersama · Fair Work national days observed in every Australian state)
const HOL_PRESET = {
  ID:[["2026-01-01","Tahun Baru Masehi"],["2026-01-16","Isra Mikraj"],["2026-02-16","Cuti bersama Imlek","cuti"],["2026-02-17","Tahun Baru Imlek"],["2026-03-18","Cuti bersama Nyepi","cuti"],["2026-03-19","Hari Suci Nyepi"],["2026-03-20","Cuti bersama Idulfitri","cuti"],["2026-03-21","Idulfitri"],["2026-03-22","Idulfitri"],["2026-03-23","Cuti bersama Idulfitri","cuti"],["2026-03-24","Cuti bersama Idulfitri","cuti"],["2026-04-03","Wafat Yesus Kristus"],["2026-04-05","Paskah"],["2026-05-01","Hari Buruh"],["2026-05-14","Kenaikan Yesus Kristus"],["2026-05-15","Cuti bersama Kenaikan Yesus Kristus","cuti"],["2026-05-27","Iduladha"],["2026-05-28","Cuti bersama Iduladha","cuti"],["2026-05-31","Waisak"],["2026-06-01","Hari Lahir Pancasila"],["2026-06-16","Tahun Baru Islam"],["2026-08-17","Hari Kemerdekaan"],["2026-08-25","Maulid Nabi"],["2026-12-24","Cuti bersama Natal","cuti"],["2026-12-25","Natal"],
    ["2027-01-01","Tahun Baru Masehi"],["2027-01-05","Isra Mikraj"],["2027-02-05","Cuti bersama Imlek","cuti"],["2027-02-06","Tahun Baru Imlek"],["2027-03-08","Hari Suci Nyepi"],["2027-03-09","Cuti bersama Idulfitri","cuti"],["2027-03-10","Idulfitri"],["2027-03-11","Idulfitri"],["2027-03-12","Cuti bersama Idulfitri","cuti"],["2027-03-15","Cuti bersama Idulfitri","cuti"],["2027-03-25","Cuti bersama Wafat Yesus Kristus","cuti"],["2027-03-26","Wafat Yesus Kristus"],["2027-03-28","Paskah"],["2027-05-01","Hari Buruh"],["2027-05-06","Kenaikan Yesus Kristus"],["2027-05-17","Iduladha"],["2027-05-18","Cuti bersama Iduladha","cuti"],["2027-05-19","Cuti bersama Waisak","cuti"],["2027-05-20","Waisak"],["2027-06-01","Hari Lahir Pancasila"],["2027-06-06","Tahun Baru Islam"],["2027-08-15","Maulid Nabi"],["2027-08-17","Hari Kemerdekaan"],["2027-12-24","Cuti bersama Natal","cuti"],["2027-12-25","Natal"],["2027-12-26","Isra Mikraj"]],
  AU:[["2026-01-01","New Year's Day"],["2026-01-26","Australia Day"],["2026-04-03","Good Friday"],["2026-04-06","Easter Monday"],["2026-04-25","Anzac Day"],["2026-12-25","Christmas Day"],["2026-12-26","Boxing Day"],["2026-12-28","Boxing Day (additional day)"],
    ["2027-01-01","New Year's Day"],["2027-01-26","Australia Day"],["2027-03-26","Good Friday"],["2027-03-29","Easter Monday"],["2027-04-25","Anzac Day"],["2027-12-25","Christmas Day"],["2027-12-27","Christmas Day (additional day)"],["2027-12-28","Boxing Day (additional day)"]]};
function countDays(a, b, unit, office){
  const o = {days:0, skipped:[]}; if(!a || !b || b < a) return o;
  const hol = holMap(office); const d = parse(a), e = parse(b); let g = 0;
  const who = office && typeof office === "object" ? office : null, shift = usesShift(who), wds = who ? (schedFor(who).workdays || [1,2,3,4,5]) : [1,2,3,4,5];
  while(d <= e && g++ < 400){ const s = iso(d), w = d.getDay();
    if(unit === "calendar") o.days++;
    else if(shift){ const r = rosterOf(who, s); if(r === "off") o.skipped.push(`${fmtS(s)} (day off)`); else { o.days++; if(r === null) o.noRoster = (o.noRoster || 0) + 1; } }
    else if(!wds.includes(w)) {} else if(hol[s]) o.skipped.push(`${fmtS(s)} (${hol[s]})`); else o.days++;
    d.setDate(d.getDate()+1); }
  return o;
}
const overlap = (a1,b1,a2,b2) => a1 <= b2 && a2 <= b1;

/* ================= data helpers ================= */
const E = () => S.D.employees.filter(e => !e.system);
const emp = id => S.D.employees.find(e => e.id === id);
const nm = id => emp(id)?.name || "Unknown";
const first = id => { const p = nm(id).split(" ").filter(Boolean); return p[0] && p[0].replace(/\./g, "").length < 2 && p[1] ? p[1] : p[0] || ""; };   // "I Putu Suma Antara" → Putu
const me = () => emp(S.me);
const role = () => me()?.role;
const isAdmin = () => !!me()?.admin;
const isHR = () => role() === "hrd" || isAdmin();
const isGM = () => role() === "gm";
const isMgmt = () => isHR() || isGM();
const reports = id => E().filter(e => e.supervisorId === id && e.status !== "Resigned");
const isLead = () => isMgmt() || reports(S.me).length > 0;
// everyone under a person: direct reports, their reports, and so on (a manager sees the supervisors' teams too)
function teamAll(id){ const out = [], seen = new Set([id]); let q = [id];
  while(q.length){ const nx = []; for(const x of q) for(const e of reports(x)) if(!seen.has(e.id)){ seen.add(e.id); out.push(e); nx.push(e.id); } q = nx; }
  return out; }
// whose profile a person may open: HR/GM all · leads their whole team · approvers the people whose requests they handle · everyone themselves
function canViewEmp(id){ if(!id) return false; if(isMgmt() || id === S.me) return true;
  if(teamAll(S.me).some(e => e.id === id)) return true;
  return S.D.requests.some(r => r.empId === id && r.steps.some(st => st.approverId === S.me)); }
const byRole = r => E().find(e => e.role === r && e.status !== "Resigned");
const ini = id => (emp(id)?.name || "?").split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join("").toUpperCase();
const hue = id => { let h = 0; for(const c of String(id)) h = (h*31 + c.charCodeAt(0)) % 997; return "c" + (h % 6 + 1); };
const av = (id, sz="") => { const ph = assetSrc(emp(id)?.photo); return ph ? `<img class="av ${sz}" src="${esc(ph)}" alt="" aria-hidden="true">` : `<span class="av ${sz} ${hue(id)}" aria-hidden="true">${esc(ini(id))}</span>`; };
/* Division is the one org unit; old records may still carry the retired "dept" field */
const divOf = x => x?.division || x?.dept || "";
const who = (id, sub) => `<div class="who">${av(id)}<div><b>${esc(nm(id))}</b><span>${esc(sub ?? divOf(emp(id)))}</span></div></div>`;
const canSeePrivate = target => { const t = emp(target), m = me(); if(!t || !m) return false; return m.admin || m.id === t.id || t.supervisorId === m.id || ["hrd","gm"].includes(m.role); };
const LT = () => cfg().leaveTypes;
const typeName = r => r.kind === "wfh" ? "Work From Home" : (LT()[r.type]?.name || r.type) + (r.unpaidDays > 0 ? " + Unpaid" : "") + (r.half ? ` (½ day ${r.half === "am" ? "morning" : "afternoon"})` : "");
/* 4.43: Annual Leave first. While Annual Leave quota is left, Unpaid Leave can't be requested; an Annual request longer than the
   quota left becomes Annual for the first days and Unpaid for the rest (r.unpaidDays, r.unpaidFrom = first unpaid date), approved
   with the Unpaid Leave flow. Only the Annual part uses quota; payroll counts the Unpaid part per month by date. */
const splitTxt = r => r.unpaidDays > 0 ? `${r.days - r.unpaidDays} day${r.days - r.unpaidDays === 1 ? "" : "s"} Annual + ${r.unpaidDays} day${r.unpaidDays === 1 ? "" : "s"} Unpaid` : "";
const reqRows = r => [["Request", `${typeName(r)} · ${r.no}`], ["Employee", nm(r.empId)], ["Dates", rangeL(r.start, r.end)], ["Duration", `${r.days} day${r.days === 1 ? "" : "s"}${r.unpaidDays > 0 ? ` (${splitTxt(r)})` : ""}`]]
  .concat(r.location ? [["Location", r.location]] : []).concat(r.steps?.length > 1 ? [["Approval", r.steps.map((x, i) => `${i+1}. ${x.label} (${nm(x.approverId)})`).join("\n")]] : []);
const unitOf = r => r.kind === "wfh" ? "work" : (LT()[r.type]?.unit || "work");
const pendingFor = id => S.D.requests.filter(r => r.status === "pending" && r.steps[r.current]?.approverId === id);
/* Leave quota = ledger of grants/adjustments on the employee profile (HRD only) minus approved & pending leave. */
/* lifetime limit (e.g. maternity / paternity 3×): approved + pending requests in the HRM + times HRD recorded from before the HRM (employee.leaveUsesPrior) */
const usesOf = (eid, type) => (Number(emp(eid)?.leaveUsesPrior?.[type]) || 0) + S.D.requests.filter(r => r.empId === eid && r.kind === "leave" && r.type === type && ["approved","pending"].includes(r.status)).length;
function balance(eid, type){
  const t = LT()[type] || {}, e = emp(eid); let used = 0, pend = 0;
  for(const r of S.D.requests){ if(r.empId !== eid || r.kind !== "leave" || r.type !== type) continue;
    const n = r.days - (Number(r.unpaidDays) || 0);
    if(r.status === "approved") used += n; else if(r.status === "pending") pend += n; }
  const granted = e?.quotaLog ? e.quotaLog.filter(x => x.type === type).reduce((s,x) => s + Number(x.delta||0), 0) : Number(e?.granted?.[type] || 0);
  let cbUsed = 0, cbPend = 0;
  if(type === "annual" && t.track && e){ const t0 = today(), cb = cbDays(e, "0000-01-01", `${t0.slice(0,4)}-12-31`); cbUsed = cb.filter(d => d <= t0).length; cbPend = cb.length - cbUsed; used += cbUsed; pend += cbPend; }
  return {quota:granted, granted, used, pend, cbUsed, cbPend, avail:granted - used - pend, unlimited:!t.track};
}
/* days added with a new contract: Probation → "probation"; PKWTT → "pkwtt" if set (e.g. maternity 3 months); otherwise "renewal" (PKWT);
   staff on the Australian public-holiday calendar get "au" if set (e.g. annual 16 instead of 12) */
const has = v => v !== undefined && v !== null && v !== "";
/* contract types (4.32): Internship (no leave quota — Unpaid Leave only), PKWT and PKWTT, each with or without a probation period
   inside the contract: contract.prob = months, contract.probEnd = last day. The contract still counts from its start.
   During probation: a Probation badge (status stays Active), Unpaid Leave only (contract.quotaPending), the Initial / Mid / Final reviews. HR confirms
   (Final review "Confirm appointment" or the profile button) → status Active and the contract's leave quota is added.
   Contracts of the old type "Probation" keep working as before (a separate contract, then a new PKWT / PKWTT). */
const CT_TYPES = ["Internship","PKWT","PKWTT"];
/* SPK: short contract (default 6 months) only for companies marked "Uses SPK contracts" (Settings → Companies); no leave quota — Unpaid only */
const spkOk = e => !!coOf(e)?.spk;
const ctTypesFor = (e, cur) => CT_TYPES.concat(spkOk(e) || cur === "SPK" ? ["SPK"] : []);
const noQuota = t => t === "Internship" || t === "SPK";
const ctDays = t => t === "PKWTT" ? 0 : t === "SPK" ? 182 : t === "Internship" || t === "Probation" ? 90 : 365;
const probEndOf = (start, m) => m ? addDays(addMonths(start, m), -1) : null;
const inProb = e => !!e?.contract?.probEnd && !e.contract.probDone;
/* 4.39: the employee status is only Active or Resigned; "on probation" comes from the contract (a probation period not yet confirmed,
   or an old-style "Probation" contract that hasn't ended). Old records with status "Probation" read as Active. */
const onProb = e => !!e && e.status !== "Resigned" && (inProb(e) || (e.contract?.type === "Probation" && (!e.contract.end || e.contract.end >= today())));
const empSt = e => e?.status === "Resigned" ? "Resigned" : "Active";
const stPill = e => e?.status === "Resigned" ? `<span class="pill p-cancelled">Resigned</span>` : `<span class="pill p-active">Active</span>${onProb(e) ? ` <span class="pill p-info">Probation</span>` : ""}`;
const grantDays = (t, e, ctype) => noQuota(ctype) ? 0 : ctype === "Probation" ? Number(t.probation) || 0 : Number(holCal(e) === "AU" && has(t.au) ? t.au : ctype === "PKWTT" && has(t.pkwtt) ? t.pkwtt : t.renewal) || 0;
const grantDefaults = (e, ctype) => Object.fromEntries(typesFor(e).filter(([k,t]) => t.track).map(([k,t]) => [k, grantDays(t, e, ctype)]));
/* at a renewal, what is left of every quota type that isn't carried over (only Annual Leave is, by default) expires */
const expiring = e => (e?.contracts || []).length ? typesFor(e).filter(([k,t]) => t.track && !t.carry).map(([k,t]) => [k, Math.max(0, balance(e.id, k).avail)]).filter(([, v]) => v > 0) : [];
const grantEntries = (amounts, reason, date) => Object.entries(amounts).filter(([k,v]) => Number(v) > 0).map(([type,v]) => ({id:uid("g"), date:date||today(), type, delta:Number(v), reason, by:S.me}));
const typesFor = e => Object.entries(LT()).filter(([k,t]) => t.active && (t.gender === "all" || !e?.gender || t.gender === e.gender));
/* Job levels (jabatan) are managed by HRD. Each level has an access type that sets what the person can do in the app. */
const ACCESS = {staff:"Staff — own data only", supervisor:"Supervisor — manages direct reports", manager:"Manager — manages direct reports", gm:"General Manager — company-wide view"};
const JOBS = () => cfg().jobLevels || [];
const jobAccess = name => JOBS().find(j => j.name === name)?.access;
const roleFor = (job, hr) => hr ? "hrd" : ({gm:"gm", manager:"supervisor", supervisor:"supervisor", staff:"employee"})[jobAccess(job)] || "employee";
const jobOf = e => e?.jobLevel || ROLES[e?.role] || "";
const apLabel = r => APPROVERS[r] || (r.startsWith("job:") ? r.slice(4) : r);
function resolveApprover(r, e){
  if(r === "supervisor") return emp(e.supervisorId);
  if(r.startsWith("job:")){ const holders = activeE().filter(x => x.jobLevel === r.slice(4) && x.id !== e.id);
    return holders.find(x => x.division === e.division) || holders.find(x => x.office === e.office) || holders[0]; }
  if(r === "hrd") return hrdApprover(e);
  if(r === "gm") return gmApprover(e);
  return byRole(r);
}
/* the HRD approval step goes to ONE person: the chosen HRD approver (Settings → Approval Flows), by default the head of HR
   (the HRD who doesn't report to another HRD). The backup takes over when the approver is the one applying or has left. */
const hrdHead = () => { const all = activeE().filter(x => x.role === "hrd"), h = all.filter(x => jobAccess(jobOf(x)) !== "gm").length ? all.filter(x => jobAccess(jobOf(x)) !== "gm") : all; return h.find(x => !h.some(y => y.id === x.supervisorId)) || h[0] || null; };   // a GM with HRD access is not the head of HR
function hrdApprover(e){
  const ok = x => x && x.status !== "Resigned" && x.id !== e?.id;
  const main = emp(cfg().hrdApprover) || hrdHead(), back = emp(cfg().hrdBackup);
  const below = new Set(e ? teamAll(e.id).map(x => x.id) : []);   // never someone who reports to the requester
  const pick = f => [main, back].find(x => ok(x) && f(x)) || activeE().find(x => x.role === "hrd" && ok(x) && f(x));
  return pick(x => !below.has(x.id)) || pick(() => true) || null;   // the top of the company (GM) is still approved by HR
}
/* the General Manager step: the GM chosen in Settings → Approval Flows, otherwise the first person whose job level has GM access */
const gmList = () => activeE().filter(x => !x.system && (x.role === "gm" || jobAccess(jobOf(x)) === "gm"));
function gmApprover(e, notBy){
  const ok = x => x && x.status !== "Resigned" && x.id !== e?.id, L = [emp(cfg().gmApprover)].concat(gmList());
  return (notBy && L.find(x => ok(x) && x.id !== notBy)) || L.find(ok) || null;   // 4.37.1: not the same person who checked it, when possible
}
async function reassignHrdSteps(){
  let n = 0;
  for(const r of S.D.requests.filter(q => q.status === "pending")){
    const e = emp(r.empId), want = hrdApprover(e); if(!want) continue;
    const idx = r.steps.findIndex((st, i) => st.role === "hrd" && st.status === "waiting" && i >= r.current && st.approverId !== want.id);
    if(idx < 0 || r.steps.some((st, i) => i !== idx && st.approverId === want.id)) continue;
    const x = clone(r); x.steps[idx].approverId = want.id; x.updatedAt = new Date().toISOString(); await store.put("requests", x); n++;
    if(idx === r.current) await notify(want.id, `${typeName(r)} needs your approval`, `${nm(r.empId)} · ${range(r.start, r.end)} · moved to you as HRD approver`, "approvals", r.id, "request_next");
  }
  if(n){ audit("hrd_steps_reassigned", `${n} request(s)`, ""); toast(`${n} waiting request(s) moved to the new HRD approver.`); }
}
/* approval flows per requester group (Settings → Approval Flows):
   staff — config.flows (default: direct supervisor → HRD)
   gm    — General Managers (job level with GM access): config.flowsGM (default: HRD only)
   lead  — supervisors & managers (job level with Supervisor / Manager access): config.flowsLead (default: HRD → General Manager)
   nosup — anyone without an active direct supervisor, e.g. a division that has no supervisor yet: config.flowsNoSup (default: HRD → GM) */
const FLOW_GROUPS = [["staff","Staff","flows","Employees with a direct supervisor."],["lead","Supervisor & Manager","flowsLead","Requests of people whose job level has Supervisor or Manager access."],["gm","General Manager","flowsGM","Requests of people whose job level has General Manager access."],["nosup","No supervisor (backup)","flowsNoSup","Used when the requester has no active direct supervisor — e.g. a division without a supervisor yet."]];
const flowTypes = () => ["wfh"].concat(Object.keys(LT()));
const flowsOf = g => { const key = (FLOW_GROUPS.find(x => x[0] === g) || FLOW_GROUPS[0])[2], f = cfg()[key];
  return g === "staff" ? (f || {}) : Object.fromEntries(flowTypes().map(t => [t, f?.[t] || (g === "gm" ? ["hrd"] : ["hrd","gm"])])); };
const isLeadEmp = e => ["supervisor","manager"].includes(jobAccess(jobOf(e))) || (!jobAccess(jobOf(e)) && e?.role === "supervisor");
const flowGroup = e => { if(jobAccess(jobOf(e)) === "gm" || (!jobAccess(jobOf(e)) && e?.role === "gm")) return "gm"; if(isLeadEmp(e)) return "lead"; const s = emp(e?.supervisorId); return !s || s.status === "Resigned" || s.id === e.id ? "nosup" : "staff"; };
function buildSteps(e, flowKey){
  const g = flowGroup(e), flow = flowsOf(g)[flowKey] || (g === "staff" ? ["supervisor","hrd"] : g === "gm" ? ["hrd"] : ["hrd","gm"]), steps = [], seen = new Set([e.id]);
  for(const r of flow){ const a = resolveApprover(r, e); if(a && !seen.has(a.id)){ seen.add(a.id); steps.push({role:r, label:apLabel(r), approverId:a.id, status:"waiting", note:"", at:null}); } }
  if(!steps.length){ const a = [hrdApprover(e), gmApprover(e)].find(x => x && x.id !== e.id); if(a) steps.push({role:a.role, label:APPROVERS[a.role], approverId:a.id, status:"waiting", note:"", at:null}); }
  return steps;
}
/* Fixed-term contracts are flagged from N months before the end (setting, default 6) so HR has time for the
   pre-renewal review; the last `contractReminderDays` (default 30) turn red. Probation only uses the short window. */
const flagDays = c => c?.type === "Probation" ? (cfg().contractReminderDays||30) : Math.round(30.44 * (cfg().contractFlagMonths ?? 6));
function contractState(c){
  if(!c) return {k:"neutral", t:"No contract"};
  if(!c.end) return {k:"active", t:"Permanent"};
  const d = diffDays(today(), c.end);
  if(d < 0) return {k:"expired", t:`Expired ${fmt(c.end)}`, d};
  if(d <= (cfg().contractReminderDays||30)) return {k:"expired", t:`Ends in ${d} day${d===1?"":"s"}`, d, urgent:true};
  if(d <= flagDays(c)) return {k:"pending", t:d < 60 ? `Ends in ${d} days` : `Ends in ${Math.floor(d/30)} months`, d};
  return {k:"active", t:`Until ${fmt(c.end)}`, d};
}
function autoReminders(){
  const out = [], lim = Math.max(cfg().contractReminderDays || 30, 30);
  for(const e of E()) if(e.status !== "Resigned" && inProb(e)){ const d = diffDays(today(), e.contract.probEnd);
    if(d <= lim && d >= -30) out.push({id:"autop-"+e.id, auto:true, date:e.contract.probEnd, empId:e.id, type:"probation", title:`Probation ends — ${e.name} (${e.contract.type})`, audience:["hrd","supervisor"]}); }
  for(const e of E()){ if(e.status === "Resigned" || !e.contract?.end) continue;
    const d = diffDays(today(), e.contract.end);
    if(d <= lim && d >= -14) out.push({id:"auto-"+e.id, auto:true, date:e.contract.end, empId:e.id,
      type:e.contract.type === "Probation" ? "probation" : "contract",
      title:e.contract.type === "Probation" ? `Probation ends — ${e.name}` : `${e.contract.type} contract ends — ${e.name}`, audience:["hrd","supervisor"]}); }
  return out;
}
function remindersFor(m){
  if(!m) return [];
  const all = S.D.reminders.filter(r => !r.done).concat(autoReminders());
  return all.filter(r => m.role === "hrd" || m.role === "gm" ||
    (r.audience||[]).includes("all") ||
    (r.empId === m.id && (r.audience||[]).includes("employee")) ||
    (r.empId && emp(r.empId)?.supervisorId === m.id && (r.audience||[]).includes("supervisor")))
    .sort((a,b) => a.date.localeCompare(b.date));
}

/* ================= persistence ================= */
const store = {
  async put(col, obj){
    previewGuard();
    if(col === "employees") return putEmployee(obj);
    if(S.mode === "db") await withRetry(() => S.db.collection(col).doc(obj.id).set(obj));
    localPut(col, obj);
  },
  async del(col, id){
    previewGuard();
    if(S.mode === "db"){ await withRetry(() => S.db.collection(col).doc(id).delete()); if(col === "employees"){ await withRetry(() => S.db.collection("private").doc(id).delete()); for(const p of [`personal/${id}`, `personalfiles/${id}~ktp`, `personalfiles/${id}~passport`]) try { await S.db.doc(p).delete(); } catch(e){} } }
    if(S.R[col]) S.R[col] = S.R[col].filter(x => x.id !== id); if(col === "employees") S.R.private = S.R.private.filter(x => x.id !== id); rebuild();
  },
  async config(c){ previewGuard(); if(S.mode === "db") await withRetry(() => S.db.collection("config").doc("main").set(c)); else S.config = c; }
};
async function run(fn, ok){
  try { await fn(); const m = typeof ok === "function" ? ok() : ok; if(m) toast(m); if(S.mode !== "db") render(); return true; }
  catch(err){ console.error(err); const c = err && err.code;
    toast(c === "preview" ? "Preview is read-only for people who have their own account. Exit preview to make changes." :
          c === "invalid_argument" ? (dbOn() && !S.canEdit ? "This change needs HRD or Admin access." : "The database refused this change (permission or invalid data).") :
          c === "quota_exceeded" ? "Storage is full. Ask Admin to archive old records in System → Maintenance." :
          c === "resource_exhausted" ? "Too many changes at once. Wait a moment and try again." : "Couldn't save. Check your connection and try again.");
    render(); return false; }
}
/* Notification catalogue: every event the HRM tells people about.
   [label, who receives it, icon, tile colour, email on by default, group] — HRD switches emails per event in Settings → Notifications. */
const NOTIFY = {
  request_new:       ["Request waiting for approval", "First approver", "check", 1, true, "Leave & WFH"],
  request_next:      ["Request moved to the next approver", "Next approver", "check", 1, true, "Leave & WFH"],
  request_step:      ["An approval step was completed", "Employee who applied", "history", 1, false, "Leave & WFH"],
  request_approved:  ["Request fully approved", "Employee who applied", "check", 5, true, "Leave & WFH"],
  request_rejected:  ["Request rejected", "Employee who applied", "x", 6, true, "Leave & WFH"],
  request_cancelled: ["Request cancelled by the employee", "Approver waiting on it", "x", 3, true, "Leave & WFH"],
  review_task:       ["Performance review assigned", "Supervisor", "star", 4, true, "Performance"],
  review_submitted:  ["Review submitted by a supervisor", "HRD who assigned it", "star", 4, false, "Performance"],
  review_ready:      ["Review result available", "Employee reviewed", "star", 4, true, "Performance"],
  announcement:      ["New or updated announcement", "All staff (when “notify” is ticked)", "mega", 2, true, "Company"],
  reminder:          ["Reminder created", "People in the reminder's audience", "clock", 2, true, "Company"],
  team_member:       ["New team member", "Their supervisor", "users", 5, true, "People"],
  contract:          ["New contract or renewal", "Employee", "doc", 3, true, "People"],
  quota:             ["Leave quota changed", "Employee", "cal", 1, true, "People"],
  note:              ["New note on profile", "Employee", "file", 3, false, "People"],
  account:           ["Account connected", "Employee", "shield", 5, false, "People"],
  payslip:           ["Payslip published", "Employee", "doc", 5, true, "Payroll"],
  appraisal_due:     ["Probation / performance review scheduled or assigned", "Supervisor (reviewer)", "star", 4, true, "Performance"],
  appraisal_shared:  ["Review shared after the session", "Employee reviewed", "star", 4, true, "Performance"],
  appraisal_ack:     ["Review acknowledged / waiting sign-off", "Reviewer and HRD", "check", 4, false, "Performance"],
  appraisal_closed:  ["Review signed off by HR", "Employee and reviewer", "shield", 5, true, "Performance"],
  ot_new:            ["Overtime claim to check", "HRD", "clock", 4, true, "Time off"],
  ot_lead:           ["Team member claimed overtime (info)", "Direct supervisor", "clock", 4, false, "Time off"],
  ot_gm:             ["Overtime waiting for approval", "General Manager", "clock", 4, true, "Time off"],
  ot_result:         ["Overtime approved / rejected", "The employee (and HRD)", "clock", 4, true, "Time off"],
  ot_finance:        ["Approved overtime for the payroll", "Finance (Payroll access)", "clock", 4, true, "Payroll"],
  career:            ["Promotion / position change", "The employee", "star", 4, true, "People"],
  birthday:          ["Happy birthday email (sent by the server at 08:00 WITA)", "The employee", "star", 4, true, "People"],
  salary_gm:         ["Salary increase waiting for approval (no amounts)", "General Manager", "chart", 5, true, "Performance"],
  salary_raise:      ["Salary increase approved (no amounts)", "Finance (Payroll access)", "chart", 5, true, "Payroll"],
  salary_result:     ["Salary increase approved / declined by the GM", "HRD who recommended it", "chart", 5, false, "Performance"],
  empno_changed:     ["Employee ID changed", "Employee", "user", 5, true, "Company"],
  roster_changed:    ["Shift schedule updated", "Employee", "cal", 3, false, "Company"],
  interview_assigned:["Candidate interview assigned", "Interviewer (manager / supervisor)", "brief", 5, true, "Recruitment"],
  interview_feedback:["Interview result from the interviewer", "HRD", "brief", 5, true, "Recruitment"],
};
const LEGACY_NOTIF = {review_task:"onTask"};
const emailOn = kind => { const n = cfg().notify || {}; if(kind in n) return !!n[kind]; const l = LEGACY_NOTIF[kind]; if(l && cfg().email && l in cfg().email) return !!cfg().email[l]; return !!(NOTIFY[kind] && NOTIFY[kind][4]); };
const notifKind = n => n.kind && NOTIFY[n.kind] ? n.kind
  : n.view === "approvals" ? "request_new" : n.view === "myrequests" ? (/rejected/i.test(n.title) ? "request_rejected" : /approved/i.test(n.title) ? "request_approved" : "request_step")
  : n.view === "reviews" ? "review_task" : n.view === "announcements" ? "announcement" : /review/i.test(n.title || "") ? "review_ready"
  : /quota/i.test(n.title || "") ? "quota" : /contract/i.test(n.title || "") ? "contract" : /team member/i.test(n.title || "") ? "team_member" : /reminder/i.test(n.title || "") ? "reminder" : "note";
/* notify(to, title, body, view, ref, kind, mail)
   mail = {subject, heading, intro, rows:[[label, value]], quote, tone, cta} — sent when the event's email is on and the person has an email */
async function notify(to, title, body, view, ref, kind, mail){
  if(!to || !emp(to)) return;
  await store.put("notifs", {id:uid("n"), to, title, body, view, ref:ref||null, kind:kind||null, at:new Date().toISOString(), read:false});
  if(mail && kind && emailOn(kind) && S.mode === "db") queueMail(to, Object.assign({subject:title, heading:title, intro:body, cta:{label:"Open in HRM", go:view, ref:ref||""}}, mail));
}
const mailQ = []; let mailBusy = false;
/* Settings → Notifications → "Pause all email notifications": nothing is emailed, the bell keeps working (invitations and password emails still go out) */
const mailPaused = () => !!cfg().mailPaused;
function queueMail(to, m){ if(mailPaused()) return; const e = emp(to); if(!e?.email || /@example\.com$/i.test(e.email) || e.status === "Resigned") return; mailQ.push([e, m]); if(!mailBusy) drainMail(); }
async function drainMail(){
  mailBusy = true; let fails = 0, reason = "";
  while(mailQ.length){ const [e, m] = mailQ.shift(); const r = await sendRich(e, m); if(!r.ok){ fails++; reason = r.reason; } }
  mailBusy = false; if(fails) toast(`${fails} email(s) couldn't be sent: ${reason}`);
}
async function sendRich(e, m){
  if(!e?.email) return {ok:false, reason:"No email address on file."};
  const mcp = await getMcp(); if(!mcp) return {ok:false, reason:"Email isn't available right now."};
  try { await mcp.callTool("Gmail", "send_message", Object.assign({}, m, {to:[e.email], name:first(e.id), subject:"[HRM] " + String(m.subject || "").replace(/^\[HRM\]\s*/, "")})); return {ok:true}; }
  catch(err){ const c = err && err.code;
    return {ok:false, reason: c === "server_not_connected" ? "email isn't set up yet (SMTP in Supabase)" : c === "not_in_manifest" ? "not allowed for this recipient" : "the mail server didn't accept it"}; }
}
async function getMcp(){ if(S.mcp !== undefined) return S.mcp; try { S.mcp = window.claude?.use ? await window.claude.use("mcp") : null; } catch(e){ S.mcp = null; } return S.mcp; }
async function sendEmail(to, subject, body){
  if(!to) return {ok:false, reason:"No email address on file."};
  const mcp = await getMcp(); if(!mcp) return {ok:false, reason:"Email isn't available right now."};
  try { await mcp.callTool("Gmail", "send_message", {to:[to], subject, body}); return {ok:true}; }
  catch(err){ const c = err && err.code;
    return {ok:false, reason: c === "server_not_connected" ? "Email isn't set up yet (Admin: add the SMTP settings in Supabase — see README)." :
      c === "not_in_manifest" ? "Your account isn't allowed to send this email." : "The email couldn't be sent."}; }
}
let tt; function toast(m){ const t = document.getElementById("toast"); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3600); }
const dv = (k, n, d) => (S.drafts[k] && n in S.drafts[k]) ? S.drafts[k][n] : d;

/* ================= infrastructure: data layer, identity, integrity ================= */
/* Storage model (schema 2)
   employees/<id>   public profile (everyone signed in reads; only Editors write)
   private/<id>     confidential HR data: phone, gender, birth date, contracts, notes, quota ledger (Editors only)
   pv/<uid>/d/self  + team   per-person mirror of the confidential data that person may see (written by Editors' clients)
   sub/<uid>        submissions from non-Editors that touch confidential data (reviews, notes), ingested by an Editor's client
   dec/<uid>        each approver's own signed decisions (only that person can write) — used to verify approvals
   links/<uid>      account-link request of a signed-in person (claim → verified by email or approved by HRD/Admin)
   rd/<uid>, ph/<uid>   per-person read receipts and self-uploaded profile photo
   audit/<uid>/m/<yyyy-mm>  each person's own monthly audit trail
   requests, notifs, counters   shared working data (Contributors write) */
const APP_VERSION = "4.49", SCHEMA = 2;
const PRIVATE_FIELDS = ["phone","gender","birthDate","address","exitReason","contract","contracts","notes","quotaLog","leaveUsesPrior","careerLog"];
const SUB_COLS = ["employees","private","requests","candidates","tasks","reviews","reminders","notifs","announcements","attendance","attImports","backups","dec","links","rd","ph","sub","payslips","payruns","appraisals","kiosks","facestat","ivfb","roster","personal","bpjs","bank","salary","overtime","apprr"];
const CORE_COLS = ["employees","requests","tasks","notifs","announcements","attendance"];
const BACKUP_COLS = ["employees","private","requests","candidates","tasks","reviews","reminders","notifs","announcements","attendance","attImports","backups","dec","links","rd","ph","counters","appraisals","ivfb","roster","personal","personalfiles","bpjs","bank","salary","overtime","apprr"];
const DB_RULES = [
  {path:"", read:"interact", write:"admin"},
  {path:"requests", read:"interact", write:"interact"},
  {path:"notifs", read:"interact", write:"interact"},
  {path:"counters", read:"interact", write:"interact"},
  {path:"private", read:"admin", write:"admin"},
  {path:"reviews", read:"admin", write:"admin"},
  {path:"candidates", read:"admin", write:"admin"},
  {path:"reminders", read:"admin", write:"admin"},
  {path:"attImports", read:"admin", write:"admin"},
  {path:"backups", read:"admin", write:"admin"},
  {path:"sync", read:"admin", write:"admin"},
  {path:"dec", read:"interact", write:"owner"}, {path:"dec/{self}", read:"interact", write:"interact"},
  {path:"ph", read:"interact", write:"owner"}, {path:"ph/{self}", read:"interact", write:"interact"},
  {path:"links", read:"admin", write:"admin"}, {path:"links/{self}", read:"interact", write:"interact"},
  {path:"rd", read:"admin", write:"admin"}, {path:"rd/{self}", read:"interact", write:"interact"},
  {path:"sub", read:"admin", write:"admin"}, {path:"sub/{self}", read:"interact", write:"interact"},
  {path:"ivfb", read:"admin", write:"admin"}, {path:"ivfb/{self}", read:"interact", write:"interact"},
  {path:"roster", read:"interact", write:"interact"},
  {path:"pv", read:"admin", write:"admin"}, {path:"pv/{self}", read:"interact", write:"admin"},
  {path:"audit", read:"admin", write:"owner"}, {path:"audit/{self}", read:"interact", write:"interact"}
];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hash = s => { let h = 2166136261; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + s.length.toString(36); };
async function sha256(text){ try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,"0")).join(""); } catch(e){ return "fnv-" + hash(text); } }
async function withRetry(fn){
  try { return await fn(); }
  catch(e){ if(e && (e.code === "unavailable" || e.code === "resource_exhausted")){ await sleep(500 + Math.random()*900); return fn(); } throw e; }
}
const dbOn = () => S.mode === "db" && !!S.db;
const realMe = () => emp(S.realEmpId);
const realAdmin = () => S.mode !== "db" ? isAdmin() : !!realMe()?.admin;
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
const grantedOf = log => (log||[]).reduce((m,x) => (m[x.type] = Math.round(((m[x.type]||0) + Number(x.delta||0))*100)/100, m), {});
const assetSrc = ref => !ref ? "" : /^[0-9a-f]{32}$/i.test(ref) ? ((window.HRM && window.HRM.assetUrl(ref)) || "") : ref;

/* ---- rebuild merged views from raw snapshots ---- */
function rebuild(){
  const R = S.R, priv = {};
  if(S.mode !== "db" || S.canEdit){ for(const p of R.private) priv[p.id] = p; }
  else {
    const self = S.pv.self, team = S.pv.team;
    if(team?.p) for(const [id, p] of Object.entries(team.p)) priv[id] = p;
    if(self?.empId && self.p) priv[self.empId] = self.p;
  }
  S.P = priv;
  const phById = Object.fromEntries(R.ph.map(x => [x.id, x]));
  S.D.employees = R.employees.map(p => {
    const e = priv[p.id] ? Object.assign({}, p, priv[p.id], {id:p.id, rev:p.rev}) : Object.assign({}, p);   // the public record's rev is the edit-conflict version (linking an account bumps only that one)
    const ph = e.userId && phById[e.userId];
    if(ph && (ph.at || "") > (e.photoAt || "")) e.photo = ph.asset || "";
    return e;
  });
  const mine = (R.sub.find(d => d.id === S.uid)?.items) || {};
  S.mySubs = Object.entries(mine).map(([k, v]) => Object.assign({key:k, state:(R.ingest?.done||{})[S.uid + ":" + k] || "pending"}, v));
  if(S.mode !== "db" || S.canEdit){ S.D.reviews = R.reviews; S.D.reminders = R.reminders; }
  else {
    const seen = new Set(), rv = [];
    for(const r of [...(S.pv.self?.reviews||[]), ...(S.pv.team?.reviews||[])]) if(!seen.has(r.id)){ seen.add(r.id); rv.push(r); }
    S.D.reviews = rv;
    const rs = new Map(); for(const r of [...(S.pv.self?.reminders||[]), ...(S.pv.team?.reminders||[])]) rs.set(r.id, r);
    S.D.reminders = [...rs.values()];
  }
  for(const c of ["requests","candidates","tasks","notifs","announcements","attendance","attImports","backups"]) S.D[c] = R[c];
  S.D.positions = (R.candidates||[]).filter(isPos);
  S.D.candidates = (R.candidates||[]).filter(x => !isPos(x)).map(c => LEGACY_STAGE[c.stage] ? Object.assign({}, c, {stage:LEGACY_STAGE[c.stage]}) : c);
  clearTimeout(ivT); ivT = setTimeout(ivSync, 1500);
}
/* ---------- candidate interviews ----------
   HR ticks the interviewers (managers / supervisors) on a candidate → candidate.interviewers + interviewerUids (the database
   lets those accounts read that one candidate, 0011_interviews.sql). Each interviewer writes their verdict into their own
   document ivfb/<their user id>; an HR session copies new verdicts into candidate.feedback so the history stays with the candidate. */
let ivT = null, ivBusy = false;
const myUid = () => S.mode === "db" ? S.uid : S.me;
const fbKey = f => `${f.empId}:${f.stage}`;
function fbOf(c){
  const m = new Map((c.feedback||[]).map(f => [fbKey(f), f]));
  for(const d of S.R.ivfb||[]) for(const f of Object.values(d.items||{})) if(f.candId === c.id){ const k = fbKey(f), o = m.get(k); if(!o || (f.at||"") > (o.at||"")) m.set(k, f); }
  return [...m.values()].sort((a,b) => (a.at||"").localeCompare(b.at||""));
}
const ivStage = c => IV_STAGES.includes(c.stage) ? c.stage : c.stage === "rejected" && IV_STAGES.includes(c.rejection?.from) ? c.rejection.from : null;
const ivResults = c => fbOf(c).filter(f => f.stage === c.stage && ivOf(c, c.stage).some(i => i.empId === f.empId));
const ivOf = (c, stage) => (c.interviewers||[]).filter(i => !stage || i.stage === stage);
const myIv = () => S.D.candidates.filter(c => (c.interviewers||[]).some(i => i.empId === S.me));
const myIvPending = () => myIv().filter(c => !["hired","rejected"].includes(c.stage) && ivOf(c, c.stage).some(i => i.empId === S.me) && !fbOf(c).some(f => f.empId === S.me && f.stage === c.stage));
/* managers / supervisors of the candidate's division come first */
function ivPool(c){
  const dept = String(divOf(c)).toLowerCase(), lead = e => reports(e.id).length > 0 || ["gm","hrd"].includes(e.role) || /manager|supervisor|head|lead|director|gm/i.test(`${e.jobLevel||""} ${e.position||""}`);
  const all = activeE().filter(lead), near = all.filter(e => dept && [e.dept, e.division].some(x => String(x||"").toLowerCase() === dept));
  return {near, other:all.filter(e => !near.includes(e))};
}
async function ivSync(){
  if(ivBusy || !isHR()) return; ivBusy = true;
  try {
    // interviewers who only got their HRM account after being ticked: give their account read access now
    for(const raw of S.R.candidates.filter(x => (x.interviewers||[]).some(i => !i.uid && emp(i.empId)?.userId))){
      const x = clone(raw); x.interviewers = x.interviewers.map(i => Object.assign({}, i, {uid:i.uid || emp(i.empId)?.userId || ""})); x.interviewerUids = [...new Set(x.interviewers.map(i => i.uid).filter(Boolean))];
      await store.put("candidates", x); }
    for(const c of S.D.candidates){ const have = new Map((c.feedback||[]).map(f => [fbKey(f), f.at])), add = fbOf(c).filter(f => have.get(fbKey(f)) !== f.at);
      if(!add.length) continue; const raw = S.R.candidates.find(x => x.id === c.id); if(!raw) continue;
      const x = clone(raw), m = new Map((x.feedback||[]).map(f => [fbKey(f), f])); for(const f of add) m.set(fbKey(f), f); x.feedback = [...m.values()];
      await store.put("candidates", x); } }
  catch(e){ console.warn("interview sync", e); } finally { ivBusy = false; }
}
function ivTimeline(c){
  const ev = (c.history||[]).map(h => ({at:h.at, html:`<b style="font-weight:600">${esc(stName(h.to))}</b> <span class="muted">— moved by ${esc(nm(h.by))}${h.from ? ` from ${esc(stName(h.from))}` : ""}</span>`
      + (h.to === "rejected" ? `<div class="small" style="margin-top:4px"><span class="pill p-rejected">${esc(rejName(h.reason))}</span>${h.note ? ` <span style="white-space:pre-wrap">${esc(h.note)}</span>` : ""}</div>` : "")
      + (h.from && h.to !== "rejected" && h.note ? `<div class="small" style="margin-top:4px;white-space:pre-wrap"><span class="muted">HR notes · ${esc(stName(h.from))}:</span> ${esc(h.note)}</div>` : "")
      + (h.from && h.interviewAt ? `<div class="small muted">Interview was on ${fmt(h.interviewAt)}</div>` : "")}))
    .concat(fbOf(c).map(f => ({at:f.at, html:`<span class="pill ${f.decision === "approve" ? "p-approved" : "p-rejected"}">${f.decision === "approve" ? "✓ Approved" : "✕ Rejected"}</span> <b style="font-weight:600">${esc(nm(f.empId))}</b> <span class="muted">· ${esc(stName(f.stage))}${(f.edits||[]).length ? ` · edited — was ${f.edits.map(x => `${x.decision === "approve" ? "Approved" : "Rejected"} on ${fmt(String(x.at).slice(0,10))}${x.comment ? ` (“${esc(x.comment.slice(0, 80))}”)` : ""}`).join(", ")}` : ""}</span>${f.comment ? `<div class="small" style="margin-top:4px;white-space:pre-wrap">${esc(f.comment)}</div>` : ""}`})))
    .sort((a,b) => (a.at||"").localeCompare(b.at||""));
  return ev.length ? `<div class="stack" style="gap:10px">${ev.map(e => `<div style="border-left:3px solid var(--line);padding-left:10px"><div class="small muted">${e.at ? fmt(String(e.at).slice(0,10)) : ""}</div>${e.html}</div>`).join("")}</div>` : `<p class="small muted" style="margin:0">No interview results yet.</p>`;
}
/* Chevron stage bar: done stages ✓, current highlighted, click another stage to move the candidate there (HR). */
function stageBar(c, canMove){
  const cur = c.stage, idx = STAGES.findIndex(x => x[0] === cur), rej = cur === "rejected";
  const steps = STAGES.map(([k,l], i) => { const st = rej ? "off" : i < idx ? "done" : i === idx ? "cur" : "todo", go = canMove && !rej && i > idx && c.stage !== "hired";
    return `<button type="button" class="stg-i ${st}" ${go ? `data-act="cand-move" data-id="${c.id}" data-v="${k}" title="Move to ${esc(l)}"` : "disabled"} aria-current="${st === "cur" ? "step" : "false"}">${st === "done" ? `<span aria-label="${esc(l)} done">✓</span>` : `<span>${esc(l)}</span>`}</button>`; }).join("");
  const side = !canMove || c.stage === "hired" ? (rej ? `<span class="pill p-rejected">Not continued</span>` : "")
    : rej ? `<button class="btn sm" type="button" data-act="cand-move" data-id="${c.id}" data-v="reopen">Reopen</button>`
    : `<button class="btn sm" type="button" data-act="cand-move" data-id="${c.id}" data-v="rejected" style="color:var(--bad)">${ic("x")}Not continued</button>`;
  return `<div class="stg-w"><div class="stg-h"><span class="small muted">Stage: <b style="color:var(--ink);font-weight:600">${esc(stName(cur))}</b>${canMove && !rej && c.stage !== "hired" ? " · click a next stage to move the candidate (earlier stages are locked)" : ""}</span><span style="flex:1"></span>${side}</div><div class="stg">${steps}</div></div>`;
}
/* notes written before Dec 2026 have no stage — they belong to the stage the candidate was in */
const stageNote = (c, st) => c.stageNotes ? (c.stageNotes[st] || "") : (st === (LEGACY_STAGE[c.stage] || c.stage) ? (c.notes || "") : "");
const stName = k => (STAGES.find(s => s[0] === k) || [k, k === "rejected" ? "Not continued" : k])[1];
const docLinks = c => (c.docs||[]).length ? `<div class="row" style="gap:8px;flex-wrap:wrap">${c.docs.map(d => safeUrl(d.url) ? `<a class="btn sm" href="${esc(safeUrl(d.url))}" target="_blank" rel="noopener noreferrer">📎 ${esc(d.label)} ↗</a>` : "").join("")}</div>` : `<p class="small muted" style="margin:0">No documents attached.</p>`;
const pendingReview = (taskId, empId) => (S.mySubs||[]).some(s => s.kind === "review" && s.taskId === taskId && s.empId === empId && !String(s.state).startsWith("rejected"));

/* ---- writes ---- */
let apT = null;
async function putEmployee(e){
  clearTimeout(apT); apT = setTimeout(() => apEnsure(), 2500);   // new hires / contract changes → schedule their reviews
  const now = new Date().toISOString(), cur = S.R.employees.find(x => x.id === e.id);
  const full = Object.assign({}, e);
  full.rev = (Number(cur?.rev)||0) + 1; full.updatedAt = now; full.updatedBy = S.realEmpId || S.me || null;
  full.granted = grantedOf(full.quotaLog);
  full.bday = full.birthDate ? full.birthDate.slice(5) : (full.bday || "");
  if(S.mode !== "db"){ localPut("employees", full); return; }
  const pub = Object.assign({}, full); for(const k of PRIVATE_FIELDS) delete pub[k];
  const priv = Object.assign({id:full.id, rev:full.rev, updatedAt:now}, pick(full, PRIVATE_FIELDS));
  await withRetry(() => S.db.collection("private").doc(full.id).set(priv));
  await withRetry(() => S.db.collection("employees").doc(full.id).set(pub));
  localPut("private", priv); localPut("employees", pub);
}
/* optimistic local copy so follow-up steps see the write before the live snapshot arrives */
function localPut(col, obj){ const a = S.R[col]; if(!Array.isArray(a)) return; const i = a.findIndex(x => x.id === obj.id); const c = JSON.parse(JSON.stringify(obj)); if(i < 0) a.push(c); else a[i] = c; rebuild(); }
function previewGuard(){ if(S.preview && !S.preview.writable) throw {code:"preview"}; }

/* ---- audit trail: each person appends to their own monthly document ---- */
const AUD = {q:[], busy:false, doc:null, path:null};
function audit(action, target, info){
  if(!dbOn() || !S.uid) return;
  AUD.q.push({t:new Date().toISOString(), a:action, x:String(target||"").slice(0,120), i:String(info||"").slice(0,300), by:S.realEmpId || null, as:S.preview ? S.me : undefined});
  flushAudit();
}
async function flushAudit(){
  if(AUD.busy || !AUD.q.length || !dbOn()) return; AUD.busy = true;
  try {
    const path = `audit/${S.uid}/m/${today().slice(0,7)}`;
    if(AUD.path !== path){ const s = await S.db.doc(path).get(); AUD.doc = s.exists ? s.data() : {ev:[]}; AUD.path = path; }
    AUD.doc.ev = (AUD.doc.ev || []).concat(AUD.q.splice(0)).slice(-1000);
    await withRetry(() => S.db.doc(path).set({ev:AUD.doc.ev, uid:S.uid, at:new Date().toISOString()}));
  } catch(e){ console.warn("audit", e); }
  finally { AUD.busy = false; if(AUD.q.length) setTimeout(flushAudit, 800); }
}

/* ---- signed approval decisions ---- */
async function signDecision(reqId, step, verdict){
  if(!dbOn() || !S.uid) return;
  const cur = S.R.dec.find(d => d.id === S.uid), d = Object.assign({}, cur?.d || {});
  d[`${reqId}:${step}`] = verdict + "@" + new Date().toISOString() + (S.preview ? "#" + S.me : "");
  const keys = Object.keys(d);
  if(keys.length > 1500){ const live = new Set(S.R.requests.map(r => r.id)); for(const k of keys) if(!live.has(k.split(":")[0])) delete d[k]; }
  await withRetry(() => S.db.doc("dec/" + S.uid).set({d, at:new Date().toISOString()}));
}
function verifyStep(r, i){
  const s = r.steps[i]; if(!s || !["approved","rejected"].includes(s.status) || !dbOn()) return null;
  const a = S.R.employees.find(e => e.id === s.approverId);
  if(!a?.userId) return "unlinked";
  const v = S.R.dec.find(d => d.id === a.userId)?.d?.[`${r.id}:${i}`];
  if(!v) return (s.at || "") < (cfg().signingSince || "9999") ? "legacy" : "missing";
  return v[0] === (s.status === "approved" ? "a" : "r") ? "ok" : "mismatch";
}

/* ---- sequential request numbers with a short lease ---- */
async function nextNumber(prefix, year){
  const base = Math.max(0, ...S.D.requests.filter(r => (r.no||"").startsWith(prefix + "/" + year)).map(r => parseInt((r.no||"").split("/").pop(), 10) || 0));
  if(!dbOn()) return base + 1;
  const ref = S.db.doc(`counters/${prefix}-${year}`);
  for(let i = 0; i < 4; i++){
    try {
      const l = await ref.acquire({holder:S.uid || "anon", ttlMs:6000});
      if(l.acquired){ const s = await ref.get(); const n = Math.max(s.exists ? Number(s.data().n)||0 : 0, base) + 1; await ref.set({n, at:new Date().toISOString()}); return n; }
    } catch(e){}
    await sleep(300 + Math.random()*700);
  }
  return null;
}

/* ---- submissions from non-Editors (ingested by an Editor's client) ---- */
async function submitItem(kind, payload){
  previewGuard();
  const key = uid("s"), cur = S.R.sub.find(d => d.id === S.uid);
  const items = Object.assign({}, cur?.items || {}, {[key]: Object.assign({kind, at:new Date().toISOString()}, payload)});
  await withRetry(() => S.db.doc("sub/" + S.uid).set({items, at:new Date().toISOString()}));
  audit("submit_" + kind, payload.empId ? nm(payload.empId) : "", payload.taskId || "");
}
let pruneT;
function pruneOwnSubs(){
  if(!dbOn() || !S.uid || S.canEdit) return;
  const cur = S.R.sub.find(d => d.id === S.uid); if(!cur?.items) return;
  const done = S.R.ingest?.done || {}, keep = {}; let drop = 0;
  for(const [k, v] of Object.entries(cur.items)){ const st = done[S.uid + ":" + k]; if(st && (st === "ok" || Date.now() - new Date(v.at) > 7*864e5)) drop++; else keep[k] = v; }
  if(!drop) return;
  clearTimeout(pruneT); pruneT = setTimeout(() => S.db.doc("sub/" + S.uid).set({items:keep, at:new Date().toISOString()}).catch(() => {}), 1500);
}

/* ---- Editor-side background work: verify account links, ingest submissions, refresh private mirrors ---- */
let syncT, syncing = false;
function scheduleSync(force){ if(!dbOn() || !S.canEdit || !S.loadedAll) return; clearTimeout(syncT); syncT = setTimeout(() => runSync(force), force ? 50 : 3000); }
async function runSync(force){
  if(syncing) return; syncing = true;
  try {
    const lock = await S.db.doc("sync/lock").acquire({holder:S.uid || "editor", ttlMs:25000});
    if(!lock.acquired) return;
    await autoLink(); await ingest(); await mirror(force);
    S.ui.lastSync = new Date().toISOString();
  } catch(e){ console.warn("sync", e); S.ui.syncErr = e?.message || String(e?.code || e); }
  finally { syncing = false; }
}
function privOf(id){ const e = emp(id); return e ? pick(e, PRIVATE_FIELDS) : {}; }
function remindersOf(e, kind, teamIds){
  return S.R.reminders.filter(r => !r.done && (kind === "self"
    ? ((r.audience||[]).includes("all") || (r.empId === e.id && (r.audience||[]).includes("employee")))
    : (r.empId && teamIds.has(r.empId) && (r.audience||[]).includes("supervisor"))));
}
async function mirror(force){
  const h = force ? {} : Object.assign({}, S.R.sync?.h || {}), want = {};
  for(const e of E()){
    if(!e.userId || e.status === "Resigned") continue;
    want[e.userId + "/self"] = {empId:e.id, p:privOf(e.id), reviews:S.R.reviews.filter(r => r.empId === e.id), reminders:remindersOf(e, "self")};
    const team = reports(e.id);
    if(team.length){ const ids = new Set(team.map(m => m.id));
      want[e.userId + "/team"] = {p:Object.fromEntries(team.map(m => { const x = privOf(m.id); delete x.address; return [m.id, x]; })), reviews:S.R.reviews.filter(r => ids.has(r.empId) || r.reviewerId === e.id), reminders:remindersOf(e, "team", ids)}; }
  }
  let n = 0;
  for(const [k, v] of Object.entries(want)){
    const hv = hash(JSON.stringify(v)); if(h[k] === hv) continue;
    const [u, d] = k.split("/"); await withRetry(() => S.db.doc(`pv/${u}/d/${d}`).set(Object.assign({}, v, {at:new Date().toISOString()}))); h[k] = hv; n++;
  }
  for(const k of Object.keys(h)) if(!want[k]){ const [u, d] = k.split("/"); try { await S.db.doc(`pv/${u}/d/${d}`).delete(); } catch(e){} delete h[k]; n++; }
  if(n || force) await S.db.doc("sync/state").set({h, at:new Date().toISOString()});
}
async function autoLink(){
  for(const L of S.R.links){
    if(L.status && L.status !== "pending") continue;
    const e = S.R.employees.find(x => x.id === L.empId);
    if(!e || e.userId || S.R.employees.some(x => x.userId === L.id)) continue;
    let email = null; try { const ps = await S.user?.profiles([L.id]); email = ps?.[L.id]?.email || null; } catch(_){}
    if(email && e.email && email.trim().toLowerCase() === e.email.trim().toLowerCase()) await approveLink(L, "verified email match");
  }
}
async function approveLink(L, how){
  const e = emp(L.empId); if(!e) return;
  await putEmployee(Object.assign(clone(e), {userId:L.id}));
  await S.db.doc("links/" + L.id).set(Object.assign({}, L, {status:"approved", how, decidedBy:S.realEmpId || null, decidedAt:new Date().toISOString()}));
  audit("account_linked", e.empNo + " " + e.name, how);
  await notify(e.id, "Your account is connected", `You can now use the HRM as ${e.name}.`, "dashboard", null, "account",
    {intro:`Your sign-in is now connected to your employee profile. From now on you can submit leave and WFH requests, see your leave balance and follow your approvals in the HRM.`, tone:"ok"});
}
async function ingest(){
  const done = Object.assign({}, S.R.ingest?.done || {}); let changed = false;
  for(const sd of S.R.sub){
    const who = S.R.employees.find(e => e.userId === sd.id);
    for(const [key, it] of Object.entries(sd.items || {})){
      const dk = sd.id + ":" + key; if(done[dk]) continue;
      let res = [false, "unknown item"];
      try {
        if(!who) res = [false, "account not linked"];
        else if(it.kind === "review") res = await ingestReview(emp(who.id), it, key);
        else if(it.kind === "note") res = await ingestNote(emp(who.id), it, key);
      } catch(e){ res = [false, "could not save"]; }
      done[dk] = res[0] ? "ok" : "rejected: " + res[1]; changed = true;
      audit(res[0] ? "ingested_" + it.kind : "rejected_" + it.kind, who ? who.name : sd.id, res[1] || "");
    }
  }
  const live = new Set(S.R.sub.flatMap(sd => Object.keys(sd.items || {}).map(k => sd.id + ":" + k)));
  for(const k of Object.keys(done)) if(!live.has(k)){ delete done[k]; changed = true; }
  if(changed) await S.db.doc("ingest/state").set({done, at:new Date().toISOString()});
}
async function ingestReview(who, it, key){
  const t0 = S.R.tasks.find(t => t.id === it.taskId);
  if(!t0) return [false, "review task not found"];
  if(t0.supervisorId !== who.id) return [false, "not the assigned reviewer"];
  if(!t0.memberIds.includes(it.empId)) return [false, "employee is not part of this task"];
  if(!S.R.reviews.some(r => r.taskId === t0.id && r.empId === it.empId)){
    const rv = {id:"v" + key, taskId:t0.id, empId:it.empId, reviewerId:who.id, period:t0.period, scores:it.scores || {}, overall:Number(it.overall)||0, recommendation:it.recommendation || "",
      strengths:it.strengths || "", improvements:it.improvements || "", goals:it.goals || "", submittedAt:it.at};
    await withRetry(() => S.db.collection("reviews").doc(rv.id).set(rv)); localPut("reviews", rv);
  }
  const t = clone(t0); if(!t.done.includes(it.empId)) t.done.push(it.empId); if(t.done.length >= t.memberIds.length) t.status = "done";
  await withRetry(() => S.db.collection("tasks").doc(t.id).set(t)); localPut("tasks", t);
  await notify(t.createdBy, `Review submitted: ${nm(it.empId)}`, `${t.period} · by ${who.name}`, "reviews", t.id, "review_submitted",
    {intro:`${who.name} submitted the ${t.period} performance review for ${nm(it.empId)}.`, rows:[["Task", t.title], ["Progress", `${t.done.length} of ${t.memberIds.length} reviewed`]]});
  await notify(it.empId, `Your ${t.period} performance review is available`, `Reviewed by ${who.name}`, "profile", it.empId, "review_ready",
    {intro:`Your ${t.period} performance review by ${who.name} is ready. You can read the scores and feedback on your profile under Performance.`, rows:[["Period", t.period], ["Reviewer", who.name]], cta:{label:"Read my review", go:"profile", ref:it.empId}});
  return [true, ""];
}
async function ingestNote(who, it, key){
  const target = emp(it.empId);
  if(!target) return [false, "employee not found"];
  if(target.supervisorId !== who.id) return [false, "only the direct supervisor can add notes"];
  if((target.notes || []).some(n => n.id === "n" + key)) return [true, ""];
  const e = clone(target); e.notes = (e.notes || []).concat([{id:"n" + key, date:it.date || today(), kind:it.noteKind || "Note", by:who.id, text:String(it.text || "").slice(0, 4000)}]);
  await putEmployee(e);
  await notify(e.id, `New ${(it.noteKind || "note").toLowerCase()} note on your profile`, `Added by ${who.name}`, "profile", e.id, "note",
    {intro:`${who.name} added a ${(it.noteKind || "note").toLowerCase()} entry to your history.`, quote:it.text || "", cta:{label:"View my history", go:"profile", ref:e.id}});
  return [true, ""];
}

/* ---- photos & logo via the asset store (falls back to a small inline image) ---- */
let assetsNS;
async function getAssets(){ if(assetsNS !== undefined) return assetsNS; try { assetsNS = window.claude?.use ? await window.claude.use("assets") : null; } catch(e){ assetsNS = null; } return assetsNS; }
function imageToBlob(file, size){
  return new Promise((res, rej) => {
    if(!/^image\//.test(file.type)) return rej(new Error("type"));
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { try {
      const m = Math.min(img.naturalWidth, img.naturalHeight), w = Math.min(size, m), c = document.createElement("canvas"); c.width = c.height = w;
      c.getContext("2d").drawImage(img, (img.naturalWidth - m)/2, (img.naturalHeight - m)/2, m, m, 0, 0, w, w);
      c.toBlob(b => { URL.revokeObjectURL(url); b ? res(b) : rej(new Error("read")); }, "image/jpeg", .86);
    } catch(e){ URL.revokeObjectURL(url); rej(e); } };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("read")); };
    img.src = url;
  });
}
async function uploadImage(file, opts){
  const a = dbOn() ? await getAssets() : null;
  if(a){ try { const blob = opts.logo ? await (await fetch(await imageToDataURL(file, {maxW:480, maxH:160, type:"image/png"}))).blob() : await imageToBlob(file, 320);
    const up = await a.upload(blob, {type:opts.logo ? "image/png" : "image/jpeg"}); return up.id; } catch(e){ if(e?.message === "type") throw e; console.warn("asset upload", e); } }
  return opts.logo ? imageToDataURL(file, {maxW:360, maxH:120, type:"image/png"}) : imageToDataURL(file, {square:true, size:160});
}

/* ---- timezone-aware "today" ---- */
const TZ = () => cfg().timezone || "Asia/Makassar";
function tzToday(){ try { return new Intl.DateTimeFormat("en-CA", {timeZone:TZ(), year:"numeric", month:"2-digit", day:"2-digit"}).format(new Date()); } catch(e){ return iso(new Date()); } }

/* ================= sample data ================= */
function sample(){
  const C = (type, no, start, end) => ({type, no, start, end:end||null});
  const em = (id, empNo, name, gender, position, dept, role, supervisorId, joinDate, status, contract, extra={}) =>
    Object.assign({id, empNo, name, gender, position, dept, role, supervisorId, joinDate, status, email:name.toLowerCase().split(" ")[0]+"@example.com",
      phone:"", contract, contracts:[contract], notes:[], example:true}, extra);
  const employees = [
    em("e01","ONE-0001","Ratna Wijaya","F","General Manager","Management","gm",null,"2015-03-02","Active",C("PKWTT","PKWTT/ONE/2015/001","2015-03-02")),
    em("e02","ONE-0004","Budi Santoso","M","HR Manager","Human Resources","hrd","e01","2018-07-16","Active",C("PKWTT","PKWTT/ONE/2019/004","2019-07-16")),
    em("e03","ONE-0021","Dewi Lestari","F","HR Officer","Human Resources","employee","e02","2024-11-18","Active",C("PKWT","PKWT/ONE/2025/021","2025-11-18","2026-11-17"),
      {contracts:[C("Probation","PRB/ONE/2024/021","2024-11-18","2025-02-17"),C("PKWT","PKWT/ONE/2025/007","2025-02-18","2025-11-17"),C("PKWT","PKWT/ONE/2025/021","2025-11-18","2026-11-17")]}),
    em("e04","ONE-0009","Gede Saputra","M","Strategy Lead","Strategy & Growth","supervisor","e01","2019-05-06","Active",C("PKWTT","PKWTT/ONE/2020/009","2020-05-06")),
    em("e05","ONE-0017","Nadia Kurnia","F","Growth Analyst","Strategy & Growth","employee","e04","2023-01-09","Active",C("PKWT","PKWT/ONE/2025/012","2025-07-01","2027-06-30")),
    em("e06","ONE-0031","Komang Wira","M","Marketing Associate","Strategy & Growth","employee","e04","2026-08-17","Active",C("Probation","PRB/ONE/2026/031","2026-08-17","2026-11-16"),
      {notes:[
        {id:"n1",date:"2026-08-21",kind:"Training",by:"e02",text:"Completed onboarding week: company policies, HRM tools and brand guidelines."},
        {id:"n2",date:"2026-09-04",kind:"Training",by:"e04",text:"Product knowledge training. Quiz score 85/100. Strong on positioning, still learning pricing tiers."},
        {id:"n3",date:"2026-09-26",kind:"Note",by:"e04",text:"Needs coaching on weekly campaign reporting: numbers often submitted late. Agreed on a Friday 3 pm deadline."},
        {id:"n4",date:"2026-10-09",kind:"Achievement",by:"e04",text:"Led the Bali launch social campaign; engagement 2.3× the previous quarter."}]}),
    em("e07","ONE-0012","Made Ariani","F","Operational Manager","Operations","supervisor","e01","2019-09-02","Active",C("PKWTT","PKWTT/ONE/2020/012","2020-09-02")),
    em("e08","ONE-0026","Putu Sari","F","Operations Staff","Operations","employee","e07","2025-03-03","Active",C("PKWT","PKWT/ONE/2026/003","2026-03-03","2027-03-02")),
    em("e09","ONE-0010","Hendra Gunawan","M","Finance Supervisor","Finance","supervisor","e01","2016-10-03","Active",C("PKWTT","PKWTT/ONE/2017/010","2017-10-03")),
    em("e10","ONE-0024","Siti Rahmawati","F","Accounting Staff","Finance","employee","e09","2024-04-22","Active",C("PKWT","PKWT/ONE/2025/015","2025-04-22","2027-04-21")),
    em("e11","ONE-0022","Wayan Darma","M","Operations Staff","Operations","employee","e07","2024-01-08","Resigned",C("PKWT","PKWT/ONE/2025/002","2025-01-08","2026-07-31"),{exitDate:"2026-07-31",exitReason:"Resigned — joined another company"}),
    em("e12","ONE-0029","Kadek Ayu Pratiwi","F","Operations Staff","Operations","employee","e07","2026-05-04","Active",C("PKWT","PKWT/ONE/2026/029","2026-08-03","2027-08-02"),
      {contracts:[C("Probation","PRB/ONE/2026/029","2026-05-04","2026-08-02"),C("PKWT","PKWT/ONE/2026/029","2026-08-03","2027-08-02")]}),
    em("e13","ONE-0032","Rizky Hidayat","M","Finance Staff","Finance","employee","e09","2026-09-14","Active",C("Probation","PRB/ONE/2026/032","2026-09-14","2026-12-13")),
    em("e14","ONE-0027","Agung Wirawan","M","Content Specialist","Strategy & Growth","employee","e04","2025-10-27","Active",C("PKWT","PKWT/ONE/2026/004","2026-01-26","2027-01-25"),
      {contracts:[C("Probation","PRB/ONE/2025/027","2025-10-27","2026-01-25"),C("PKWT","PKWT/ONE/2026/004","2026-01-26","2027-01-25")]}),
    em("e15","ONE-0019","Yudi Kurniawan","M","Finance Staff","Finance","employee","e09","2023-03-06","Resigned",C("PKWT","PKWT/ONE/2025/005","2025-03-06","2026-02-27"),{exitDate:"2026-02-27",exitReason:"Contract not renewed"})
  ];
  const BD = {e01:"1979-03-12",e02:"1985-11-08",e03:"1997-06-21",e04:"1988-01-30",e05:"1996-11-05",e06:"2000-04-18",e07:"1990-08-09",e08:"1995-10-24",e09:"1983-12-02",e10:"1994-07-15",e11:"1998-09-09",e12:"2001-02-26",e13:"1999-12-11",e14:"1997-05-03",e15:"1992-03-03"};
  employees.forEach(e => {
    if(e.status === "Resigned") { e.quotaLog = []; return; }
    const lt = DEFAULT_CONFIG.leaveTypes, ok = t => t.track && (t.gender === "all" || t.gender === e.gender);
    const grant = (ctype, date, reason) => Object.entries(lt).filter(([k,t]) => ok(t) && Number(ctype === "Probation" ? t.probation : t.renewal) > 0)
      .map(([k,t]) => ({id:"g-"+e.id+"-"+k+"-"+date, date, type:k, delta:Number(ctype === "Probation" ? t.probation : t.renewal), reason, by:"e02"}));
    const recent = (e.contracts||[]).filter(c => c.start >= "2026-01-01");
    e.quotaLog = recent.length ? recent.flatMap(c => grant(c.type, c.start, `${c.type} contract — added on ${c === e.contracts[0] ? "new contract" : "renewal"}`))
      : grant(e.contract.type, "2026-01-01", "Opening balance 2026");
  });
  const ORGS = {e01:["Bali","ONEderland Consulting"],e02:["Bali","ONEderland Consulting"],e03:["Jakarta","ONEderland Consulting"],e04:["Bali","Strategy and Growth"],e05:["Jakarta","Strategy and Growth"],
    e06:["Bali","Strategy and Growth"],e07:["Gili Trawangan","PeraONE Xperience"],e08:["Gili Trawangan","PeraONE Xperience"],e09:["Surabaya","ONEderland Consulting"],e10:["Surabaya","Carbon Energy"],
    e11:["Gili Air (Ratu Village & JBH)","PeraONE Xperience"],e12:["Gili Air (Gilitik)","English Cafe"],e13:["Surabaya","Carbon Energy"],e14:["Jakarta","Education ONE"],e15:["Jakarta","Education ONE"]};
  employees.forEach(e => { [e.office, e.division] = ORGS[e.id] || ["",""]; });
  for(const e of employees) if(!e.companyId) e.companyId = /operation/i.test(e.dept||"") ? "br" : /finance/i.test(e.dept||"") ? "ssd" : "sib";   // sample PTs
  employees.unshift({id:"e00", empNo:"SYS-0001", name:"Admin", system:true, admin:true, role:"employee", jobLevel:"", gender:"", position:"System Administrator", dept:"", division:"", office:"",
    supervisorId:null, joinDate:"2026-01-01", status:"Active", email:"admin@example.com", phone:"", contract:null, contracts:[], notes:[], quotaLog:[], birthDate:""});
  const JL = {e01:"General Manager", e07:"Operational Manager", e02:"Supervisor", e04:"Supervisor", e09:"Supervisor"};
  employees.forEach(e => { if(!e.system) e.jobLevel = JL[e.id] || "Staff"; });
  employees.forEach((e,i) => { e.birthDate = BD[e.id] || ""; if(!["e06","e13"].includes(e.id)) e.phone = "+62 812-3" + String(400 + i*37).padStart(3,"0") + "-" + String(1200 + i*311).slice(0,4); });
  const st = (role, approverId, status, note, at) => ({role, label:APPROVERS[role], approverId, status, note:note||"", at:at||null});
  const R = o => Object.assign({reason:"", doc:false, location:"", example:true, updatedAt:o.createdAt}, o);
  const requests = [
    R({id:"q01",no:"LV/2026/10/0012",kind:"leave",type:"annual",empId:"e05",start:"2026-11-03",end:"2026-11-06",days:4,status:"pending",current:0,reason:"Family trip to Lombok",createdAt:"2026-10-19T09:05:00+08:00",
       steps:[st("supervisor","e04","waiting"),st("hrd","e02","waiting")]}),
    R({id:"q02",no:"WFH/2026/10/0018",kind:"wfh",type:"wfh",empId:"e06",start:"2026-10-22",end:"2026-10-22",days:1,status:"pending",current:0,reason:"Waiting for internet installation at new rental",location:"Home, Denpasar",createdAt:"2026-10-20T07:40:00+08:00",
       steps:[st("supervisor","e04","waiting")]}),
    R({id:"q03",no:"LV/2026/10/0010",kind:"leave",type:"sick",empId:"e08",start:"2026-10-19",end:"2026-10-21",days:3,status:"approved",current:1,doc:true,reason:"Dengue fever, outpatient care",createdAt:"2026-10-19T06:55:00+08:00",
       steps:[st("supervisor","e07","approved","Get well soon. Shift covered.","2026-10-19T07:30:00+08:00"),st("hrd","e02","approved","Doctor's note received.","2026-10-19T10:10:00+08:00")]}),
    R({id:"q04",no:"LV/2026/10/0011",kind:"leave",type:"unpaid",empId:"e10",start:"2026-11-16",end:"2026-11-20",days:5,status:"pending",current:1,reason:"Accompanying my mother for surgery in Surabaya",createdAt:"2026-10-16T13:20:00+08:00",
       steps:[st("supervisor","e09","approved","Month-end closing is done before the 16th. Fine from my side.","2026-10-16T16:00:00+08:00"),st("hrd","e02","waiting"),st("gm","e01","waiting")]}),
    R({id:"q05",no:"LV/2026/10/0013",kind:"leave",type:"marriage",empId:"e03",start:"2026-12-14",end:"2026-12-16",days:3,status:"pending",current:0,doc:true,reason:"My wedding",createdAt:"2026-10-20T08:15:00+08:00",
       steps:[st("supervisor","e02","waiting")]}),
    R({id:"q06",no:"WFH/2026/10/0017",kind:"wfh",type:"wfh",empId:"e05",start:"2026-10-20",end:"2026-10-20",days:1,status:"approved",current:0,reason:"Deep work on Q4 growth model",location:"Home, Sanur",createdAt:"2026-10-17T15:00:00+08:00",
       steps:[st("supervisor","e04","approved","","2026-10-17T16:12:00+08:00")]}),
    R({id:"q07",no:"LV/2026/09/0008",kind:"leave",type:"annual",empId:"e06",start:"2026-09-07",end:"2026-09-08",days:2,status:"rejected",current:0,reason:"Family ceremony",createdAt:"2026-09-01T10:00:00+08:00",
       steps:[st("supervisor","e04","rejected","Annual leave starts after 12 months of service. Please apply as Unpaid Leave or swap days.","2026-09-01T11:30:00+08:00"),st("hrd","e02","skipped")]}),
    R({id:"q08",no:"LV/2026/10/0009",kind:"leave",type:"annual",empId:"e09",start:"2026-10-20",end:"2026-10-23",days:4,status:"approved",current:1,reason:"Family holiday in Yogyakarta",createdAt:"2026-10-05T09:00:00+08:00",
       steps:[st("supervisor","e01","approved","","2026-10-05T11:00:00+08:00"),st("hrd","e02","approved","","2026-10-05T14:20:00+08:00")]}),
    R({id:"q09",no:"LV/2026/10/0006",kind:"leave",type:"paternity",empId:"e04",start:"2026-10-05",end:"2026-10-06",days:2,status:"approved",current:1,reason:"Wife gave birth",createdAt:"2026-10-04T20:00:00+08:00",
       steps:[st("supervisor","e01","approved","Congratulations!","2026-10-04T20:40:00+08:00"),st("hrd","e02","approved","","2026-10-05T08:30:00+08:00")]})
  ];
  const cand = (id, name, position, dept, source, stage, appliedAt, extra={}) => Object.assign({id, name, email:name.toLowerCase().split(" ")[0]+"@example.com", phone:"", position, division:({"Strategy & Growth":"Strategy and Growth", Operations:"PeraONE Xperience", Finance:"ONEderland Consulting"})[dept] || dept, source, stage, appliedAt, interviewAt:"", notes:"", example:true}, extra);
  const candidates = [
    cand("c1","Rani Oktaviani","Graphic Designer","Strategy & Growth","LinkedIn","interview","2026-10-02",{positionId:"pos1", docs:[{label:"CV", url:"https://example.com/cv.pdf"}], interviewAt:"2026-10-23",notes:"Strong portfolio in hospitality brands. User interview with Gede on 23 Oct."}),
    cand("c2","Yoga Mahendra","Finance Staff","Finance","Jobstreet","applied","2026-10-18"),
    cand("c3","Ayu Paramita","Operations Staff","Operations","Referral","offer","2026-09-20",{positionId:"pos2", notes:"Offer sent 15 Oct, expected start 2 Nov."}),
    cand("c4","Dimas Prasetyo","Data Analyst","Strategy & Growth","Glints","screening","2026-10-12",{notes:"SQL test scheduled."}),
    cand("c5","Fajar Nugroho","Operations Staff","Operations","Walk-in","rejected","2026-09-15",{notes:"Not available for shift work."}),
    {id:"pos1", kind:"position", title:"Graphic Designer", division:"Strategy and Growth", office:"", headcount:1, applicants:23, status:"open", openedAt:"2026-09-25", jdLink:"", notes:"", example:true},
    {id:"pos2", kind:"position", title:"Operations Staff", division:"PeraONE Xperience", office:"", headcount:2, applicants:41, status:"open", openedAt:"2026-09-01", jdLink:"", notes:"Shift work.", example:true}
  ];
  const tasks = [
    {id:"t1",title:"Probation review — Komang Wira",kind:"Probation",period:"Probation 2026",supervisorId:"e04",memberIds:["e06"],done:[],due:"2026-11-09",message:"Please complete before the probation end date so we can decide on the PKWT contract.",createdBy:"e02",createdAt:"2026-10-19T09:00:00+08:00",status:"open",email:"sent",example:true},
    {id:"t2",title:"Q3 2026 performance review",kind:"Quarterly",period:"Q3 2026",supervisorId:"e07",memberIds:["e08"],done:["e08"],due:"2026-10-10",message:"",createdBy:"e02",createdAt:"2026-09-28T09:00:00+08:00",status:"done",email:"sent",example:true},
    {id:"t3",title:"Q3 2026 performance review",kind:"Quarterly",period:"Q3 2026",supervisorId:"e04",memberIds:["e05"],done:["e05"],due:"2026-10-10",message:"",createdBy:"e02",createdAt:"2026-09-28T09:00:00+08:00",status:"done",email:"sent",example:true}
  ];
  const reviews = [
    {id:"v1",taskId:"t2",empId:"e08",reviewerId:"e07",period:"Q3 2026",scores:{"Quality of work":4,"Productivity":4,"Teamwork":5,"Communication":4,"Initiative & ownership":3},overall:4,
     strengths:"Reliable on every shift, guests often mention her by name.",improvements:"Take more initiative proposing process fixes.",goals:"Lead the new check-in SOP rollout in Q4.",recommendation:"Meets expectations",submittedAt:"2026-10-08T15:00:00+08:00",example:true},
    {id:"v2",taskId:"t3",empId:"e05",reviewerId:"e04",period:"Q3 2026",scores:{"Quality of work":5,"Productivity":4,"Teamwork":4,"Communication":4,"Initiative & ownership":5},overall:4.4,
     strengths:"Excellent analysis; the pricing study changed our Q4 plan.",improvements:"Share drafts earlier with stakeholders.",goals:"Own the growth dashboard end to end.",recommendation:"Exceeds expectations",submittedAt:"2026-10-09T10:00:00+08:00",example:true}
  ];
  const reminders = [
    {id:"m1",title:"Contract renewal discussion with Dewi Lestari",date:"2026-11-02",type:"contract",empId:"e03",audience:["hrd","supervisor"],note:"Prepare PKWT extension or PKWTT proposal.",done:false,createdBy:"e02",example:true},
    {id:"m2",title:"Fire safety & evacuation training",date:"2026-10-28",type:"training",empId:null,audience:["all"],note:"Lobby, 14:00–16:00. Attendance is mandatory.",done:false,createdBy:"e02",example:true},
    {id:"m3",title:"Probation evaluation meeting — Komang Wira",date:"2026-11-10",type:"probation",empId:"e06",audience:["hrd","supervisor","employee"],note:"",done:false,createdBy:"e02",example:true}
  ];
  const notifs = [
    {id:"nt1",to:"e02",title:"Unpaid Leave needs your approval",body:"Siti Rahmawati · 16–20 Nov · step 2 of 3",view:"approvals",ref:"q04",at:"2026-10-16T16:00:00+08:00",read:false,example:true},
    {id:"nt2",to:"e02",title:"Marriage Leave needs your approval",body:"Dewi Lestari · 14–16 Dec",view:"approvals",ref:"q05",at:"2026-10-20T08:15:00+08:00",read:false,example:true},
    {id:"nt3",to:"e04",title:"New review task: Probation review — Komang Wira",body:"Assigned by Budi Santoso · due 9 Nov",view:"reviews",ref:"t1",at:"2026-10-19T09:00:00+08:00",read:false,example:true},
    {id:"nt4",to:"e04",title:"WFH request needs your approval",body:"Komang Wira · 22 Oct",view:"approvals",ref:"q02",at:"2026-10-20T07:40:00+08:00",read:false,example:true},
    {id:"nt5",to:"e04",title:"Annual Leave needs your approval",body:"Nadia Kurnia · 3–6 Nov",view:"approvals",ref:"q01",at:"2026-10-19T09:05:00+08:00",read:false,example:true}
  ];
  const announcements = [
    {id:"a1",title:"Leave quota now lives on your profile",category:"policy",pinned:true,authorId:"e02",publishAt:"2026-10-20",expires:"",createdAt:"2026-10-20T09:00:00+08:00",updatedAt:"2026-10-20T09:00:00+08:00",readBy:["e02"],example:true,
     body:"Starting today, your leave quota is shown under My Profile → Leave & Quota.\n\n• Quota is added automatically when your contract starts or is renewed.\n• Annual Leave is not granted during probation.\n• Only HRD can adjust quotas. If your numbers look wrong, contact Budi Santoso (HR)."},
    {id:"a2",title:"Fire safety & evacuation training — Wed, 28 Oct",category:"event",pinned:false,authorId:"e02",publishAt:"2026-10-16",expires:"2026-10-28",createdAt:"2026-10-16T10:00:00+08:00",updatedAt:"2026-10-16T10:00:00+08:00",readBy:["e02","e01","e04","e07"],example:true,
     body:"All staff must attend the fire safety and evacuation training on Wednesday, 28 October, 14:00–16:00 in the main lobby. Attendance will be recorded on your training history."},
    {id:"a3",title:"Welcome to our new team members",category:"general",pinned:false,authorId:"e02",publishAt:"2026-09-15",expires:"",createdAt:"2026-09-15T08:30:00+08:00",updatedAt:"2026-09-15T08:30:00+08:00",readBy:["e02","e01","e04","e05","e07","e08","e09","e10","e12","e14"],example:true,
     body:"Please welcome Komang Wira (Marketing Associate, Strategy & Growth) and Rizky Hidayat (Finance Staff). Say hello and help them settle in!"}
  ];
  const rnd = k => { let h = 2166136261; for(const c of k) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const attendance = [];
  for(const e of employees){
    const doc = {id:e.id+"_2026-09", empId:e.id, month:"2026-09", days:{}, example:true};
    for(let d = 1; d <= 30; d++){ const s = `2026-09-${pad(d)}`, w = new Date(2026, 8, d).getDay();
      if(w === 0 || w === 6 || s < e.joinDate || (e.exitDate && s > e.exitDate)) continue;
      const r = rnd(e.id+s), r2 = rnd(s+e.id), r3 = rnd(e.id+s+"o");
      if(r < (e.id === "e06" ? .05 : .025)) continue;
      const late = r2 < (e.id === "e06" ? .3 : e.id === "e10" ? .2 : .08);
      const inM = late ? 521 + Math.floor(r3 * 38) : 485 + Math.floor(r3 * 30);
      const outM = r2 > .96 ? null : r2 > .92 ? 1005 + Math.floor(r * 40) : 1050 + Math.floor(rnd(s+e.id+"x") * 55);
      doc.days[s] = {in:`${pad(Math.floor(inM/60))}:${pad(inM%60)}`, out:outM == null ? "" : `${pad(Math.floor(outM/60))}:${pad(outM%60)}`}; }
    if(Object.keys(doc.days).length) attendance.push(doc);
  }
  const attImports = [{id:"ai1", file:"Attendance_September_2026.xlsx", by:"e02", at:"2026-10-01T09:10:00+08:00", rows:attendance.reduce((s,a) => s + Object.keys(a.days).length, 0), records:attendance.reduce((s,a) => s + Object.keys(a.days).length, 0), employees:attendance.length, from:"2026-09-01", to:"2026-09-30", unmatched:0, example:true}];
  return {employees, requests, candidates, tasks, reviews, reminders, notifs, announcements, attendance, attImports, config:clone(DEFAULT_CONFIG)};
}

/* ================= navigation ================= */
function navItems(){
  const n = S.me ? pendingFor(S.me).length : 0, openTasks = S.D.tasks.filter(t => t.status === "open" && t.supervisorId === S.me).length + apMine().length;
  const g = [["Overview", [["dashboard","Dashboard","grid"],["announcements","Announcements","mega",annUnread().length]]]];
  if(isMgmt()) g.push(["People", [["directory","Employees","users"],["recruitment","Recruitment","brief"],["attendance","Attendance","fp"]].concat(shiftOffices().length ? [["roster","Shift Roster","cal"]] : []).concat(isHR() ? [["bpjs","Iuran BPJS","shield"]] : []).concat([["reviews","Performance","star",openTasks],["reminders","Contracts & Reminders","clock"]])]);
  else if(isLead()) g.push(["My Team", [["directory","My Team","users"],["reviews","Performance Reviews","star",openTasks]]]);
  const time = []; if(isLead()) time.push(["approvals","Approvals","check",n]);
  if((SD().divisions || []).length && (isHR() || sdPeople().length)) time.push(["satduty","Saturday Duty","cal"]);
  time.push(["calendar","Team Calendar","cal"],["apply","Apply Request","plus"],["myrequests","My Requests","file"],["overtime","Overtime","clock",(isHR() ? otAll().filter(c => c.status === "hr").length : 0) + (isGMe() ? otAll().filter(c => c.status === "gm").length : 0) || undefined]);
  g.push(["Time Off & WFH", time]);
  if(myIv().length) g.push(["Recruitment", [["interviews","Interviews","brief",myIvPending().length]]]);
  if(isPayroll()) g.push(["Finance", [["payroll","Payroll","doc"]].concat(isHR() ? [] : [["bpjs","Iuran BPJS","shield"]], [["bank","Rekening Karyawan","file"]])]);
  const rsMine = !isMgmt() && ((isLead() && teamAll(S.me).some(usesShift)) || E().some(x => rosterDivs().includes(divOf(x)) && usesShift(x)));
  if(rsMine) (g.find(x => x[0] === "My Team") || (g.push(["My Team", []]), g[g.length - 1]))[1].push(["roster","Shift Roster","cal"]);
  g.push(["Me", [["profile","My Profile","user"]].concat(!isMgmt() && usesShift(me()) && !rsMine ? [["roster","My Schedule","cal"]] : []).concat([["payslips","My Payslips","file"]])]);
  const adm = []; if(isMgmt()) adm.push(["settings","Settings","cog"]); if(realAdmin()) adm.push(["system","System","shield"]); if(adm.length) g.push(["Administration", adm]);
  return g;
}
function renderNav(){
  renderBrand();
  document.getElementById("nav").innerHTML = navItems().map(([lab, items]) => `<span class="label">${lab}</span>` + items.map(([k,l,i,c]) =>
    `<button type="button" data-act="go" data-v="${k}" ${S.view===k && (k!=="profile" || !S.prm.id || S.prm.id===S.me)?'aria-current="page"':""}>${ic(i)}<span>${l}</span>${c!==undefined && (c>0 || k==="approvals")?`<span class="badge ${c?"":"zero"}">${c}</span>`:""}</button>`).join("")).join("");
  document.getElementById("sbfoot").innerHTML = S.mode === "db" ? (S.me ? `Signed in${S.who?.name ? " as " + esc(S.who.name) : ""} · HRM ${APP_VERSION}` : "Connect your account to continue.") : S.mode === "demo" ? "Demo mode: changes aren't saved in this view." : "Loading…";
}
function notifList(){
  const own = S.D.notifs.filter(n => n.to === S.me).sort((a,b) => b.at.localeCompare(a.at));
  const due = remindersFor(me()).filter(r => diffDays(today(), r.date) <= 7).map(r => ({id:"rem-"+r.id, rem:true, title:r.title, body:`${REM_TYPES[r.type]||"Reminder"} · ${diffDays(today(), r.date) < 0 ? "overdue since " : ""}${fmt(r.date)}`, view: isMgmt() ? "reminders" : (r.empId ? "profile" : "dashboard"), ref:r.empId, at:r.date, read:true}));
  return {own, due, unread: own.filter(n => !n.read).length + due.length};
}
function notifItem(n){
  const k = n.rem ? "reminder" : notifKind(n), d = NOTIFY[k];
  return `<button class="ni ${n.read?"":"unread"}" type="button" data-act="open-notif" data-id="${esc(n.id)}">
    <span class="tile c${d[3]} ni-ic">${ic(d[2])}</span>
    <span class="ni-t"><b>${esc(n.title)}</b><span class="ni-b">${esc(n.body)}</span><span class="ni-m">${esc(n.rem ? "Upcoming reminder" : d[5])} · ${n.rem ? esc(fmt(n.at)) : ago(n.at)}</span></span>
    ${n.read ? "" : `<span class="ni-dot" aria-label="Unread"></span>`}</button>`;
}
function notifPanel(nl){
  const all = nl.own.slice(0, 40); if(!all.length && !nl.due.length) return `<div class="empty ni-empty">${ic("bell")}<b>You're all caught up</b><span>New approvals, reviews and announcements show up here.</span></div>`;
  const fresh = all.filter(n => !n.read), old = all.filter(n => n.read);
  const sec = (label, list) => list.length ? `<div class="ni-sec">${label}</div>` + list.map(notifItem).join("") : "";
  return sec("Coming up", nl.due) + sec("New", fresh) + sec("Earlier", old);
}
function renderTop(){
  const m = me(), nl = notifList(), dark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const people = [...S.D.employees].sort((a,b) => (b.admin?1:0) - (a.admin?1:0) || Object.keys(ROLES).indexOf(b.role) - Object.keys(ROLES).indexOf(a.role) || a.name.localeCompare(b.name));
  document.getElementById("tb").innerHTML = `
    <button class="ib plain menu-btn" type="button" data-act="nav-open" aria-label="Open menu">${ic("menu")}</button>
    <div class="search anchor ${S.pop==="search"||S.ui.searchOpen?"show":""}" id="searchbox">${ic("search")}
      <input type="search" id="q" placeholder="Search employees, leave requests…" value="${esc(S.q)}" autocomplete="off" aria-label="Search">
      ${S.pop === "search" && S.q.trim() ? searchResults() : ""}</div>
    <div class="tb-sp"></div>
    <button class="ib plain search-toggle" type="button" data-act="search-toggle" aria-label="Search">${ic("search")}</button>
    <button class="ib plain" type="button" data-act="theme" aria-label="Switch to ${dark?"light":"dark"} mode">${ic(dark?"sun":"moon")}</button>
    <div class="anchor"><button class="ib plain" type="button" data-act="pop" data-v="bell" aria-label="Notifications" aria-expanded="${S.pop==="bell"}">${ic("bell")}${nl.unread?`<span class="dot">${nl.unread>9?"9+":nl.unread}</span>`:""}</button>
      ${S.pop === "bell" ? `<div class="pop pop-n" role="dialog" aria-label="Notifications"><div class="pop-h"><h3>Notifications</h3>${nl.own.some(n=>!n.read)?`<button class="btn link small" type="button" data-act="read-all">Mark all as read</button>`:""}</div>
        <div class="pop-b">${notifPanel(nl)}</div>${isHR() ? `<div class="pop-f"><button class="btn link small" type="button" data-act="notif-settings">${ic("cog")}Notification settings</button></div>` : ""}</div>` : ""}</div>
    <div class="anchor"><button class="me-btn" type="button" data-act="pop" data-v="user" aria-expanded="${S.pop==="user"}">${m?av(m.id):""}<span class="nm">${esc(m?.name||"—")}<small>${m?.admin ? "Admin" : esc(jobOf(m)) + (m?.role==="hrd"?" · HRD":"")}</small></span>${ic("down")}</button>
      ${S.pop === "user" ? userMenu(people) : ""}</div>`;
}
function userMenu(people){
  const demo = S.mode !== "db", canPrev = demo || realAdmin();
  return `<div class="pop" role="dialog" aria-label="Account"><div class="pop-h"><div><h3>${esc(realMe()?.name || me()?.name || "")}</h3><span class="small muted">${demo ? "Demo mode — pick who you are acting as" : "Signed in" + (S.who?.email ? " as " + esc(S.who.email) : "")}</span></div></div>
    <div class="pop-b">${S.preview ? `<button class="res" type="button" data-act="preview-exit">${ic("x")}<b style="font-weight:600">Exit preview</b></button>` : ""}
      <button class="res" type="button" data-act="go" data-v="profile">${ic("user")}<span>My profile</span></button>
      ${canPrev ? `<div class="label" style="padding:12px 14px 4px">${demo ? "Act as" : "Preview as (Admin)"}</div>${people.filter(e => demo || e.id !== S.realEmpId).map(e => `<button class="res" type="button" data-act="${demo ? "view-as" : "preview-as"}" data-id="${e.id}" ${e.id===S.me?'aria-current="true" style="background:var(--accent-soft)"':""}>${av(e.id,"sm")}<span style="min-width:0;flex:1"><b style="display:block;font-weight:600">${esc(e.name)}</b><span class="small muted">${esc(e.position)}${!demo ? (e.userId ? " · has account (read-only)" : " · no account") : ""}</span></span><span class="tag">${e.admin ? "Admin" : esc(jobOf(e)) + (e.role==="hrd"?" · HRD":"")}</span></button>`).join("")}` : ""}
      ${!demo && window.HRM ? `<button class="res" type="button" data-act="sign-out" style="border-top:1px solid var(--line)">${ic("x")}<span>Sign out</span></button>` : ""}</div></div>`;
}
function searchResults(){
  const q = S.q.trim().toLowerCase();
  const people = E().filter(e => canViewEmp(e.id) && (e.name+" "+(e.nickname||"")+" "+e.position+" "+divOf(e)+" "+e.empNo).toLowerCase().includes(q)).slice(0,6);
  const reqs = visibleRequests().filter(r => (r.no+" "+nm(r.empId)+" "+typeName(r)).toLowerCase().includes(q)).slice(0,5);
  return `<div class="pop" style="left:0;right:auto;width:100%">${people.length || reqs.length ? `
    ${people.length?`<div class="label" style="padding:12px 14px 4px">Employees</div>${people.map(e => `<button class="res" type="button" data-act="open-emp" data-id="${e.id}">${av(e.id,"sm")}<span><b style="font-weight:600">${esc(e.name)}</b><br><span class="small muted">${esc(e.position)} · ${esc(divOf(e))}</span></span></button>`).join("")}`:""}
    ${reqs.length?`<div class="label" style="padding:12px 14px 4px">Requests</div>${reqs.map(r => `<button class="res" type="button" data-act="open-req" data-id="${r.id}">${av(r.empId,"sm")}<span><b style="font-weight:600">${esc(nm(r.empId))} · ${esc(typeName(r))}</b><br><span class="small muted">${esc(r.no)} · ${range(r.start,r.end)}</span></span></button>`).join("")}`:""}`
    : `<div class="empty">No employees or requests match “${esc(S.q)}”.</div>`}</div>`;
}
function visibleRequests(){
  const m = me(); if(!m) return [];
  if(isMgmt()) return S.D.requests;
  const team = new Set(reports(m.id).map(e => e.id));
  return S.D.requests.filter(r => r.empId === m.id || team.has(r.empId) || r.steps.some(s => s.approverId === m.id));
}

/* ================= shared components ================= */
const statusPill = r => r.status === "pending" ? `<span class="pill p-pending">Pending · ${r.current+1}/${r.steps.length}</span>` :
  `<span class="pill p-${r.status}">${r.status[0].toUpperCase()+r.status.slice(1)}</span>`;
// approval journey: vertical timeline with progress, who's next, how long it's been waiting and whether the approver is away
function chain(r, preview){
  const t = today(), days = (a, b) => Math.max(0, Math.round((new Date(b) - new Date(a)) / 864e5));
  const away = id => S.D.requests.find(x => x.empId === id && x.kind === "leave" && x.status === "approved" && x.start <= t && x.end >= t);
  const n = r.steps.length, done = r.steps.filter(s => s.status === "approved").length;
  const fin = r.status === "approved" ? "ok" : r.status === "rejected" ? "no" : r.status === "cancelled" ? "skip" : "";
  const segs = r.steps.map((s, i) => `<i class="${preview ? "" : s.status === "approved" ? "ok" : s.status === "rejected" ? "no" : r.status === "pending" && i === r.current ? "cur" : ""}"></i>`).join("");
  const cur = r.steps[r.current];
  const headline = preview ? (n === 1 ? `${esc(first(r.steps[0].approverId))} decides on this request` : n ? `${n} approvals · starts with ${esc(first(r.steps[0].approverId))}` : "No approver found yet")
    : r.status === "approved" ? `Fully approved${r.steps.at(-1)?.at ? ` · ${fmt(r.steps.at(-1).at.slice(0,10))}` : ""}`
    : r.status === "rejected" ? "Rejected" : r.status === "cancelled" ? "Cancelled"
    : cur ? `Step ${r.current + 1} of ${n} · waiting for ${esc(first(cur.approverId))}` : "In progress";
  const node = (cls, inner, body) => `<li class="${cls}"><span class="fl-nd">${inner}</span><div class="fl-tx">${body}</div></li>`;
  const me0 = node("ok", av(r.empId, "sm"), `<div class="fl-top"><b>${esc(nm(r.empId))}${r.empId === S.me ? ` <span class="muted">(you)</span>` : ""}</b><em class="fl-chip ok">${preview ? "Requester" : "Submitted"}</em></div><span class="fl-sub">${r.createdAt ? `Sent ${fmt(r.createdAt.slice(0,10))}` : "You send the request"}</span>`);
  const steps = r.steps.map((s, i) => {
    let c = "wait", chip = "Up next";
    if(preview){ c = "plan"; chip = `Step ${i + 1}`; }
    else if(s.status === "approved"){ c = "ok"; chip = "Approved"; }
    else if(s.status === "rejected"){ c = "no"; chip = "Rejected"; }
    else if(s.status === "skipped" || r.status === "cancelled" || r.status === "rejected"){ c = "skip"; chip = "Not needed"; }
    else if(r.status === "pending" && i === r.current){ c = "cur"; chip = "In review"; }
    const prevAt = i === 0 ? r.createdAt : r.steps[i - 1]?.at, w = c === "cur" && prevAt ? days(prevAt.slice(0,10), t) : null;
    const ooo = (c === "cur" || c === "plan" || c === "wait") ? away(s.approverId) : null;
    const v = preview || !r.id ? null : verifyStep(r, i);
    const sig = v === "ok" ? `<span class="sig ok" title="Matches the approver's own signed decision">${ic("shield")}signed</span>` : v === "missing" || v === "mismatch" ? `<span class="sig bad" title="No matching signed decision from this approver">${ic("alert")}unverified</span>` : "";
    const meta = [esc(s.label), s.at && (c === "ok" || c === "no") ? fmt(s.at.slice(0,10)) : "", w != null ? (w === 0 ? "waiting since today" : `waiting ${w} day${w === 1 ? "" : "s"}`) : ""].filter(Boolean).join(" · ");
    return node(c, `${av(s.approverId, "sm")}<span class="fl-no">${c === "ok" ? ic("check") : c === "no" ? "✕" : i + 1}</span>`,
      `<div class="fl-top"><b>${esc(nm(s.approverId))}</b><em class="fl-chip ${c}">${chip}</em></div><span class="fl-sub">${meta}</span>${sig}
       ${ooo ? `<div class="fl-warn">${ic("alert")}On leave until ${fmt(ooo.end)} — the decision may take longer</div>` : ""}
       ${s.note && !preview ? `<div class="fl-note">“${esc(s.note)}”</div>` : ""}`);
  }).join("");
  const endTxt = preview ? "Approved → added to the Team Calendar" : fin === "ok" ? "Done — it's on the Team Calendar" : fin === "no" ? "Closed — not approved" : fin === "skip" ? "Request cancelled" : "Final decision";
  const end = node(`end ${fin}`, fin === "ok" ? ic("check") : fin === "no" ? "✕" : ic("cal"), `<div class="fl-top"><b>${endTxt}</b></div>`);
  return `<div class="flow ${preview ? "preview" : ""}"><div class="fl-head"><span>${headline}</span>${n ? `<span class="fl-count">${preview ? `${n} step${n === 1 ? "" : "s"}` : `${done}/${n}`}</span>` : ""}</div>
    <div class="fl-bar" aria-hidden="true">${segs}</div>
    <ol class="fl-list" aria-label="Approval flow">${me0}${steps}${end}</ol></div>`;
}
function reqTable(list, opts={}){
  if(!list.length) return `<div class="empty"><b>No requests yet</b>${opts.empty||"Requests will appear here."}</div>`;
  return `<div class="tw"><table class="t rt"><thead><tr>${opts.noEmp?"":"<th>Employee</th>"}<th>Type</th><th>Date</th><th>Days</th><th>Status</th><th class="r">Action</th></tr></thead><tbody>
    ${list.map(r => `<tr class="click" data-act="open-req" data-id="${r.id}">
      ${opts.noEmp?"":`<td class="wide">${who(r.empId)}</td>`}
      <td data-l="Type"><span style="display:inline-flex;gap:6px;align-items:center">${r.kind==="wfh"?ic("home","muted"):""}${esc(typeName(r))}</span></td>
      <td data-l="Date">${range(r.start, r.end)}</td><td data-l="Days" class="num">${r.days}</td>
      <td data-l="Status">${statusPill(r)}</td><td class="r"><button class="btn link" type="button" data-act="open-req" data-id="${r.id}">Details</button></td></tr>`).join("")}
  </tbody></table></div>`;
}
function balanceCard(eid, title="My Leave Balance", link=true){
  const e = emp(eid), types = typesFor(e);
  return `<section class="card"><div class="card-h"><span class="tile c1" style="width:40px;height:40px">${ic("chart")}</span><h2>${title}</h2>${link?`<button class="btn link" type="button" data-act="go" data-v="apply">Request ${ic("right")}</button>`:""}</div>
    <div class="bal">${types.map(([k,t]) => { const b = balance(eid, k);
      const pct = v => b.unlimited || !b.quota ? 0 : Math.min(100, Math.max(0, v / b.quota * 100));
      const cbN = (b.cbUsed || 0) + (b.cbPend || 0);
      return `<div class="bal-row"><div class="top"><span>${esc(t.name)}${cbN ? ` <span class="small muted" title="Collective leave days set by the government, taken from annual leave">· incl. ${cbN} cuti bersama${b.cbPend ? ` (${b.cbPend} coming)` : ""}</span>` : ""}</span><span class="num">${b.unlimited ? `${b.used} <small>days used</small>` : `${b.avail} <small>/ ${b.quota}</small>`}</span></div>
        <div class="track" role="img" aria-label="${esc(t.name)}: ${b.used} used, ${b.pend} pending${b.unlimited?"":`, ${b.avail} available of ${b.quota}`}">${b.unlimited?"":`<i class="u" style="width:${pct(b.used)}%"></i><i class="p" style="width:${pct(b.pend)}%"></i>`}</div></div>`; }).join("")}
      <div class="row small muted" style="gap:16px"><span><i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--accent);margin-right:6px"></i>Used</span><span><i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--warn);margin-right:6px"></i>Pending</span><span>Available / total granted. Quota is managed by HRD.</span></div>
    </div></section>`;
}
const stat = (c, icon, v, l, extra="") => `<div class="stat ${c}"><span class="tile ${c}">${ic(icon)}</span><div><div class="v">${v}</div><div class="l">${l}</div>${extra}</div></div>`;
const statBtn = (c, icon, v, l, view, link) => `<button type="button" class="stat ${c}" data-act="go" data-v="${view}"><span class="tile ${c}">${ic(icon)}</span><div><div class="v">${v}</div><div class="l">${l}</div>${link?`<span class="lk" style="color:var(--${c==="c3"?"t3f":"accent"})">${link} ${ic("right")}</span>`:""}</div></button>`;
function reminderList(list, limit){
  if(!list.length) return `<div class="empty"><b>Nothing scheduled</b>Contract ends, probation dates and HR sessions will show here.</div>`;
  return `<div class="list">${list.slice(0, limit||99).map(r => { const d = diffDays(today(), r.date);
    return `<div class="li"><span class="tile ${r.type==="training"?"c4":r.type==="contract"?"c2":r.type==="probation"?"c3":"c1"}" style="width:38px;height:38px">${ic(r.type==="training"?"clip":r.type==="contract"||r.type==="probation"?"doc":"clock")}</span>
      <div class="grow"><b style="font-weight:600;display:block">${esc(r.title)}</b><span class="small muted">${fmt(r.date)} · ${REM_TYPES[r.type]||"Reminder"}${r.auto?" · auto":""}</span></div>
      <span class="pill ${d<0?"p-rejected":d<=7?"p-pending":"p-neutral"}">${d<0?`${-d}d overdue`:d===0?"Today":`in ${d}d`}</span></div>`; }).join("")}</div>`;
}

/* ================= views ================= */
/* ---------- HR analytics ---------- */
const activeE = () => E().filter(e => e.status !== "Resigned");
const hcAt = d => E().filter(e => e.joinDate && e.joinDate <= d && (!e.exitDate || e.exitDate > d)).length;
function trend12(){
  const out = [], n = new Date();
  for(let i = 11; i >= 0; i--){ const end = new Date(n.getFullYear(), n.getMonth()-i+1, 0), s = i === 0 ? today() : iso(end), ym = s.slice(0,7);
    out.push({m:MON[end.getMonth()], y:end.getFullYear(), v:hcAt(s), hires:E().filter(e => e.joinDate?.slice(0,7) === ym).length, exits:E().filter(e => e.exitDate?.slice(0,7) === ym).length, now:i===0}); }
  return out;
}
function hrMetrics(){
  const t = today(), act = activeE().filter(e => e.joinDate <= t), tr = trend12();
  const avg = tr.reduce((s,x) => s + x.v, 0) / tr.length || 1;
  const exits12 = E().filter(e => e.exitDate && e.exitDate <= t && diffDays(e.exitDate, t) <= 365);
  const hires12 = E().filter(e => e.joinDate && e.joinDate <= t && diffDays(e.joinDate, t) <= 365);
  const hiresYTD = E().filter(e => e.joinDate && e.joinDate <= t && e.joinDate.slice(0,4) === t.slice(0,4));
  const tenureAvg = act.length ? act.reduce((s,e) => s + months(e.joinDate), 0) / act.length : 0;
  return {act, tr, exits12, hires12, hiresYTD, turnover:exits12.length / avg * 100, tenureAvg, upcoming:E().filter(e => e.joinDate > t && e.status !== "Resigned")};
}
const yrsMo = m => m < 12 ? `${Math.round(m)} mo` : `${(m/12).toFixed(1)} yrs`;
const nextOccur = md => { const t = today(), y = Number(t.slice(0,4)); const s = `${y}-${md}`; return s < t ? `${y+1}-${md}` : s; };
function peopleEvents(days, scope){
  const t = today(), list = [];
  for(const e of scope){
    const md = e.birthDate ? e.birthDate.slice(5) : /^\d{2}-\d{2}$/.test(e.bday || "") ? e.bday : "";
    if(md){ const d = nextOccur(md), n = diffDays(t, d); if(n <= days) list.push({id:e.id, kind:"birthday", date:d, n, label:"Birthday"}); }
    if(e.joinDate && e.joinDate < t){ const d = nextOccur(e.joinDate.slice(5)), yrs = Number(d.slice(0,4)) - Number(e.joinDate.slice(0,4)), n = diffDays(t, d);
      if(yrs >= 1 && n <= days) list.push({id:e.id, kind:"anniv", date:d, n, label:`${yrs}-year work anniversary`}); }
    if(e.joinDate && diffDays(e.joinDate, t) <= 30 && diffDays(t, e.joinDate) <= days) list.push({id:e.id, kind:"join", date:e.joinDate, n:diffDays(t, e.joinDate), label:e.joinDate > t ? "Starts work" : "New joiner"});
  }
  return list.sort((a,b) => a.n - b.n);
}
function attention(ids, supId){
  const t = today(), items = [], inS = id => !ids || ids.has(id);
  for(const e of activeE()) if(inS(e.id) && inProb(e)){ const d = diffDays(t, e.contract.probEnd);
    if(d < 0) items.push({sev:2, text:`${e.name}'s probation ended on ${fmt(e.contract.probEnd)} — confirm it (or sign off the Final review)`, act:"open-emp", id:e.id, tab:"contract", btn:"Open"});
    else if(d <= 14) items.push({sev:1, text:`${e.name}'s probation ends ${fmt(e.contract.probEnd)}`, act:"open-emp", id:e.id, tab:"contract", btn:"Open"}); }
  for(const e of activeE()){ if(!inS(e.id) || !e.contract?.end) continue; const c = e.contract, d = diffDays(t, c.end);
    if(d < 0) items.push({sev:3, text:`${e.name}'s ${c.type} contract expired on ${fmt(c.end)}`, act:"contract-new", id:e.id, btn:isHR()?"Renew":""});
    else if(d <= (cfg().contractReminderDays || 30)) items.push({sev:2, text:c.type === "Probation" ? `${e.name}'s probation ends in ${d} days — decide on the contract` : `${e.name}'s ${c.type} contract ends in ${d} days`, act:"open-emp", id:e.id, tab:"contract", btn:"Open"});
    else if(d <= flagDays(c)) items.push({sev:1, text:`${e.name}'s ${c.type} contract ends ${fmt(c.end)} (${Math.floor(d/30)} months) — plan the renewal`, act:"open-emp", id:e.id, tab:"contract", btn:"Open"}); }
  for(const k of S.D.tasks.filter(x => x.status === "open" && (!supId || x.supervisorId === supId))){ const d = diffDays(t, k.due), left = k.memberIds.length - k.done.length;
    if(d < 0) items.push({sev:3, text:`Review “${k.title}” is ${-d} day(s) overdue (${left} pending with ${nm(k.supervisorId)})`, act:"go", v:"reviews", btn:"View"});
    else if(d <= 21) items.push({sev:1, text:`${left} review(s) due ${fmt(k.due)} — ${k.title}`, act:"go", v:"reviews", btn:"View"}); }
  const stale = S.D.requests.filter(r => r.status === "pending" && inS(r.empId) && diffDays(String(r.createdAt || t).slice(0,10), t) >= 3);
  if(stale.length) items.push({sev:2, text:`${stale.length} time-off request(s) waiting more than 3 days for approval`, act:"go", v:supId ? "approvals" : "myrequests", p:supId ? "" : "all", btn:"Check"});
  if(!ids){
    for(const c of S.D.candidates.filter(x => ACTIVE_STAGES.includes(x.stage))) for(const f of ivResults(c)) items.push({sev:f.decision === "approve" ? 2 : 3,
      text:f.decision === "approve" ? `${nm(f.empId)} APPROVED ${c.name} (${c.position}) in ${stName(f.stage)} — proceed to the next stage` : `${nm(f.empId)} REJECTED ${c.name} (${c.position}) in ${stName(f.stage)} — not recommended`, act:"cand-open", id:c.id, btn:"Open"});
    for(const c of S.D.candidates.filter(x => x.stage === "offer")) items.push({sev:1, text:`${c.name} has an open offer for ${c.position}`, act:"cand-open", id:c.id, btn:"Open"});
    for(const c of S.D.candidates.filter(x => ["int1","int2"].includes(x.stage) && x.interviewAt && diffDays(t, x.interviewAt) >= 0 && diffDays(t, x.interviewAt) <= 7)) items.push({sev:1, text:`Interview with ${c.name} (${c.position}) on ${fmt(c.interviewAt)}`, act:"cand-open", id:c.id, btn:"Open"});
    const lr = S.R.links.filter(l => !l.status || l.status === "pending").length;
    if(lr && S.canEdit) items.push({sev:2, text:`${lr} account connect request(s) waiting for approval`, act:"go", v:"directory", btn:"Review"});
    const nolink = activeE().filter(e => !e.userId).length;
    if(dbOn() && nolink) items.push({sev:1, text:`${nolink} employee(s) haven't connected their account yet`, act:"go", v:realAdmin() ? "system" : "directory", btn:"View"});
    const inc = activeE().filter(e => !e.email || !e.phone || !e.birthDate);
    if(inc.length) items.push({sev:1, text:`${inc.length} employee profile(s) missing phone, email or birth date`, act:"go", v:"directory", btn:"Review"});
  }
  return items.sort((a,b) => b.sev - a.sev);
}
function attentionList(items){
  if(!items.length) return `<div class="empty"><b>Nothing needs attention</b>Contracts, probations, reviews and approvals are on track.</div>`;
  return `<div class="list">${items.map(x => `<div class="li att s${x.sev}"><span class="sevdot" aria-hidden="true"></span><span class="grow">${esc(x.text)}</span>${x.btn ? `<button class="btn sm" type="button" data-act="${x.act}" ${x.id?`data-id="${x.id}"`:""} ${x.v?`data-v="${x.v}"`:""} ${x.p?`data-p="${x.p}"`:""} ${x.tab?`data-tab="${x.tab}"`:""}>${x.btn}</button>` : ""}</div>`).join("")}</div>`;
}
function eventsList(list){
  if(!list.length) return `<div class="empty">No birthdays, anniversaries or new joiners in the next 30 days.</div>`;
  return `<div class="list">${list.slice(0,7).map(x => `<button class="li res" type="button" data-act="open-emp" data-id="${x.id}" style="border-top:1px solid var(--line)">${av(x.id,"sm")}<span class="grow" style="min-width:0"><b style="font-weight:600;display:block">${esc(nm(x.id))}</b><span class="small muted">${x.label} · ${fmt(x.date)}</span></span>
    <span class="pill ${x.kind==="birthday"?"p-info":x.kind==="join"?"p-approved":"p-pending"}">${x.n===0?"Today":x.n<0?`${-x.n}d ago`:`in ${x.n}d`}</span></button>`).join("")}</div>`;
}
const card = (title, icon, c, body, extra="") => `<section class="card"><div class="card-h">${icon?`<span class="tile ${c}" style="width:38px;height:38px">${ic(icon)}</span>`:""}<h2>${title}</h2>${extra}</div>${body}</section>`;
const kpi = (label, v, sub, cls="") => `<div class="kpi ${cls}"><span class="kl">${label}</span><span class="kval">${v}</span><span class="ks">${sub}</span></div>`;
function hbars(rows, max, fmtV = v => v){
  return `<div class="hbars">${rows.map(([l, v, c]) => `<div><span class="hl">${esc(l)}</span><i><b style="width:${max ? v/max*100 : 0}%;${c?`background:${c}`:""}"></b></i><span class="hv num">${fmtV(v)}</span></div>`).join("")}</div>`;
}
function stackbar(parts){
  const tot = parts.reduce((s,p) => s + p[1], 0) || 1;
  return `<div class="stackbar" role="img" aria-label="${parts.map(p => `${p[0]} ${p[1]}`).join(", ")}">${parts.map(([l,v,c]) => v ? `<i style="width:${v/tot*100}%;background:${c}"></i>` : "").join("")}</div>
    <div class="legend">${parts.map(([l,v,c]) => `<span><i style="background:${c}"></i>${esc(l)} <b class="num">${v}</b> <span class="muted">${Math.round(v/tot*100)}%</span></span>`).join("")}</div>`;
}
function todayStrip(scope){
  const t = today(), ids = new Set(scope.map(e => e.id)), w = parse(t).getDay();
  const out = S.D.requests.filter(r => r.status === "approved" && r.start <= t && r.end >= t && ids.has(r.empId));
  const lv = out.filter(r => r.kind === "leave"), wf = out.filter(r => r.kind === "wfh");
  const avs = list => list.length ? `<div class="avs">${list.slice(0,5).map(r => `<button type="button" data-act="open-emp" data-id="${r.empId}" title="${esc(nm(r.empId))} · ${esc(typeName(r))}" style="border:0;background:none;padding:0">${av(r.empId,"sm")}</button>`).join("")}${list.length>5?`<span class="small muted">+${list.length-5}</span>`:""}</div>` : `<span class="small muted">None</span>`;
  const pend = isMgmt() ? S.D.requests.filter(r => r.status === "pending").length : pendingFor(S.me).length;
  return `<section class="card strip">
    <div><span class="kl">In office today</span><span class="kval num">${w===0||w===6 ? "—" : Math.max(0, scope.filter(e => e.joinDate <= t).length - out.length)}</span><span class="small muted">${w===0||w===6?"Weekend":`of ${scope.filter(e => e.joinDate <= t).length} people`}</span></div>
    <div><span class="kl">On leave</span><span class="kval num">${lv.length}</span>${avs(lv)}</div>
    <div><span class="kl">Working from home</span><span class="kval num">${wf.length}</span>${avs(wf)}</div>
    <div><span class="kl">${isMgmt()?"Open time-off requests":"Waiting for you"}</span><span class="kval num">${pend}</span><button class="btn link small" type="button" data-act="go" data-v="${isMgmt()?"myrequests":"approvals"}" ${isMgmt()?'data-p="all"':""}>Open ${ic("right")}</button></div>
  </section>`;
}
const bdayToday = () => { const md = today().slice(5); return activeE().filter(e => !e.system && ((e.birthDate || "").slice(5) === md || e.bday === md || (md === "02-28" && !leapYear(Number(today().slice(0, 4))) && ((e.birthDate || "").slice(5) === "02-29" || e.bday === "02-29")))); };
const leapYear = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
function bdayBanner(m){
  const L = bdayToday(); if(!L.length) return "";
  const mine = L.some(e => e.id === m.id), others = L.filter(e => e.id !== m.id), names = others.map(e => `<b>${esc(e.nickname || e.name)}</b>${e.position ? ` <span class="small muted">(${esc(e.position)})</span>` : ""}`);
  return `<div class="note ok" style="align-items:center">${ic("star")}<div>${mine ? `<b>Happy birthday, ${esc(m.nickname || first(m.id))}!</b> Wishing you a wonderful year ahead from all of us. ` : ""}${others.length ? `Today is ${names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names.slice(-1) : names[0]}'s birthday — don't forget to wish them a happy birthday!` : ""}</div></div>`;
}
function dashHead(m, actions){
  const d = new Date(), hr = d.getHours(), greet = hr < 11 ? "Good morning" : hr < 15 ? "Good afternoon" : hr < 19 ? "Good evening" : "Good night";
  return `<div class="page-h"><div><span class="label">${DOWL[d.getDay()]}, ${fmt(today())}</span><h1 style="margin-top:4px">${greet}, ${esc(m.name.split(" ")[0])}</h1></div><div class="row">${actions}</div></div>`
   + (E().some(e => e.example) ? `<div class="note">${ic("info")}<div><b>Sample data.</b> All people and records are fictional. ${S.mode === "db" ? (realAdmin() ? `As Admin you can act on behalf of any sample person from the profile menu (top right) — e.g. <b>Budi Santoso</b> (HRD), <b>Gede Saputra</b> (Supervisor) or <b>Komang Wira</b> (Employee). Remove the sample data before going live.<div style="margin-top:10px">${sampleBtn()}</div>` : "The administrator will replace it with real data before go-live.") : `Switch roles from the profile menu at the top right.`}</div></div>` : "") + bdayBanner(m);
}

function vDashboard(){
  const m = me(); if(!isMgmt()) return isLead() ? vDashLead(m) : vDashEmp(m);
  const H = hrMetrics(), t = today();
  const actions = isHR() ? `<button class="btn" type="button" data-act="rem-new">${ic("clock")}Add reminder</button><button class="btn" type="button" data-act="ann-new">${ic("mega")}Announce</button><button class="btn" type="button" data-act="task-new">${ic("star")}Assign review</button><button class="btn" type="button" data-act="cand-new">${ic("brief")}Add candidate</button><button class="btn pri" type="button" data-act="emp-new">${ic("plus")}Add employee</button>`
    : `<button class="btn" type="button" data-act="go" data-v="directory">${ic("users")}Employees</button>`;
  const ending = activeE().filter(e => e.contract?.end && diffDays(t, e.contract.end) >= 0 && diffDays(t, e.contract.end) <= flagDays(e.contract));
  const pipeline = S.D.candidates.filter(c => ACTIVE_STAGES.includes(c.stage)), openPos = S.D.positions.filter(p => p.status === "open"), positions = openPos.length ? openPos.map(p => p.title) : [...new Set(pipeline.map(c => c.position))];
  const kpis = `<div class="grid kpis">
    ${kpi("Active employees", H.act.length, `<span class="up">+${H.hires12.length}</span> joined · <span class="down">−${H.exits12.length}</span> left (12 mo)`)}
    ${kpi("New hires "+t.slice(0,4), H.hiresYTD.length, H.upcoming.length ? `${H.upcoming.length} starting soon` : "Year to date")}
    ${kpi("Turnover rate", H.turnover.toFixed(1)+"%", `${H.exits12.length} exit(s), last 12 months`)}
    ${kpi("Average tenure", yrsMo(H.tenureAvg), `${H.act.filter(onProb).length} on probation`)}
    ${kpi("Open positions", positions.length, `${openPos.reduce((n, p) => n + (Number(p.applicants)||0), 0) || pipeline.length} ${openPos.length ? "applicants" : "candidates in pipeline"}`)}
    ${kpi("Contracts ending", ending.length, `next ${cfg().contractFlagMonths ?? 6} months`, ending.length ? "warn" : "")}
  </div>`;
  const max = Math.max(...H.tr.map(x => x.v), 1);
  const trend = card("Headcount trend", "chart", "c1", `<div class="trend" role="img" aria-label="Headcount over the last 12 months: ${H.tr.map(x => `${x.m} ${x.v}`).join(", ")}">
      ${H.tr.map(x => `<div class="tcol ${x.now?"now":""}" title="${x.m} ${x.y}: ${x.v} employees, ${x.hires} joined, ${x.exits} left"><span class="tv num">${x.v}</span><span class="tb"><i style="height:${x.v/max*100}%"></i></span><span class="tm">${x.m}</span><span class="tx">${x.hires?`<em class="up">+${x.hires}</em>`:""}${x.exits?`<em class="down">−${x.exits}</em>`:""}</span></div>`).join("")}
    </div><div class="card-b small muted" style="padding-top:0">Employees at month end. Green and red marks show joiners and leavers in that month.</div>`,
    `<span class="tag">Last 12 months</span>`);
  const st = s => H.act.filter(e => (e.contract?.type || "") === s && !onProb(e)).length;   // people in probation are counted once, under Probation
  const tb = [["< 1 year",0,12],["1–3 years",12,36],["3–5 years",36,60],["5+ years",60,1e9]].map(([l,a,b]) => [l, H.act.filter(e => { const mo = months(e.joinDate); return mo >= a && mo < b; }).length]);
  const comp = card("Workforce composition", "users", "c4", `<div class="card-b stack">
      <div><h3 class="sub">Employment status</h3>${stackbar([["Permanent (PKWTT)", st("PKWTT"), "var(--t1f)"], ["Contract (PKWT)", st("PKWT"), "var(--t2f)"], ["Probation", H.act.filter(onProb).length, "var(--t4f)"], ["Internship", st("Internship"), "var(--t5f, #8b8fa3)"]])}</div>
      <div><h3 class="sub">Gender</h3>${stackbar([["Female", H.act.filter(e => e.gender === "F").length, "var(--t6f)"], ["Male", H.act.filter(e => e.gender === "M").length, "var(--t1f)"], ["Not set", H.act.filter(e => !e.gender).length, "var(--off)"]].filter(p => p[1] || p[0] !== "Not set"))}</div>
      <div><h3 class="sub">Length of service</h3>${hbars(tb, Math.max(...tb.map(x => x[1]), 1))}</div></div>`);
  const divs = Object.entries(H.act.reduce((o,e) => { const k = e.division || "Unassigned"; o[k] = (o[k]||0) + 1; return o; }, {})).sort((a,b) => b[1] - a[1]);
  const offs = (cfg().offices||[]).map(o => [o, H.act.filter(e => e.office === o).length]);
  const deptCard = card("Headcount by division", "grid", "c1", `<div class="card-b">${hbars(divs, Math.max(...divs.map(d => d[1]), 1))}</div>`, `<button class="btn link" type="button" data-act="go" data-v="directory">All ${ic("right")}</button>`);
  const offCard = card("Headcount by office", "pinmap", "c2", `<div class="card-b">${hbars(offs, Math.max(...offs.map(d => d[1]), 1))}</div>`);
  const ams = monthsWithData(), lastM = ams[ams.length-1], AS = lastM ? attSummary(activeE(), lastM) : null;
  const attCard = card("Attendance", "fp", "c5", AS && AS.rows.length ? `<div class="card-b stack"><div class="row" style="gap:18px;align-items:flex-end"><div><span class="big">${AS.rate == null ? "—" : AS.rate.toFixed(1)+"%"}</span><p class="small muted">attendance rate · ${monthLabel(lastM)}</p></div></div>
      <div class="kv"><div><span>Average check-in</span>${AS.avgIn}</div><div><span>Late arrivals</span>${AS.late}</div><div><span>Unexcused absences</span><span class="${AS.absent?"down":""}">${AS.absent}</span></div><div><span>Missing punches</span>${AS.missingOut}</div></div></div>`
    : `<div class="empty">No attendance uploaded yet.</div>`, `<button class="btn link" type="button" data-act="go" data-v="attendance">Report ${ic("right")}</button>`);
  const funnel = STAGES.map(([k,l]) => [l, S.D.candidates.filter(c => c.stage === k).length]);
  const rec = card("Recruitment", "brief", "c5", `<div class="card-b stack">${hbars(funnel, Math.max(...funnel.map(f => f[1]), 1))}
      ${positions.length ? `<div><h3 class="sub">Open positions</h3><div class="row" style="gap:6px">${positions.map(p => `<span class="tag">${esc(p)}</span>`).join("")}</div></div>` : ""}</div>`,
    `<button class="btn link" type="button" data-act="go" data-v="recruitment">Pipeline ${ic("right")}</button>`);
  const open = S.D.tasks.filter(k => k.status === "open"), tot = open.reduce((s,k) => s + k.memberIds.length, 0), dn = open.reduce((s,k) => s + k.done.length, 0);
  const byDept = Object.entries(S.D.reviews.reduce((o,r) => { const d = divOf(emp(r.empId)) || "Other"; (o[d] = o[d] || []).push(Number(r.overall)); return o; }, {})).map(([d,a]) => [d, Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10]);
  const perf = card("Performance", "star", "c4", `<div class="card-b stack">
      <div><div class="row" style="justify-content:space-between"><h3 class="sub" style="margin:0">Open review tasks</h3><span class="num small">${dn}/${tot} done</span></div><div class="stackbar" style="margin-top:8px"><i style="width:${tot?dn/tot*100:0}%;background:var(--ok)"></i></div>
        <p class="small muted" style="margin-top:6px">${open.length} task(s) open${open.filter(k => k.due < t).length ? ` · <span class="down">${open.filter(k => k.due < t).length} overdue</span>` : ""}</p></div>
      <div><h3 class="sub">Average review score by division</h3>${byDept.length ? hbars(byDept, 5, v => v.toFixed(1)) : `<p class="small muted">No completed reviews yet.</p>`}</div></div>`,
    `<button class="btn link" type="button" data-act="go" data-v="reviews">Reviews ${ic("right")}</button>`);
  const att = card("Needs attention", "alert", "c3", attentionList(attention()), `<span class="tag">${attention().length}</span>`);
  const ev = card("Celebrations & new joiners", "users", "c6", eventsList(peopleEvents(30, E().filter(e => e.status !== "Resigned"))), `<span class="tag">Next 30 days</span>`);
  return dashHead(m, actions) + kpis + todayStrip(activeE()) +
    `<div class="grid split">${trend}${comp}</div><div class="grid split">${att}<div class="stack">${annWidget(3)}${ev}</div></div><div class="grid three">${deptCard}${offCard}${attCard}</div><div class="grid two">${rec}${perf}</div>`;
}
function vDashLead(m){
  const team = reports(m.id), ids = new Set(team.map(e => e.id)), t = today();
  const tasks = S.D.tasks.filter(k => k.supervisorId === m.id && k.status === "open");
  const pendRev = tasks.reduce((s,k) => s + k.memberIds.length - k.done.length, 0);
  const lastScore = id => { const r = S.D.reviews.filter(x => x.empId === id).sort((a,b) => b.submittedAt.localeCompare(a.submittedAt))[0]; return r ? Number(r.overall).toFixed(1) : "—"; };
  const actions = `${tasks.length ? `<button class="btn" type="button" data-act="go" data-v="reviews">${ic("star")}Write reviews</button>` : ""}<button class="btn pri" type="button" data-act="go" data-v="approvals">${ic("check")}Approvals${pendingFor(m.id).length?` · ${pendingFor(m.id).length}`:""}</button>`;
  const kpis = `<div class="grid kpis k4">${kpi("Team members", team.length, `${team.filter(onProb).length} on probation`)}
    ${kpi("Average tenure", yrsMo(team.length ? team.reduce((s,e) => s + months(e.joinDate), 0)/team.length : 0), divOf(m))}
    ${kpi("Reviews to write", pendRev, tasks.length ? `due ${fmt(tasks.map(k => k.due).sort()[0])}` : "No open tasks", pendRev ? "warn" : "")}
    ${kpi("Approvals waiting", pendingFor(m.id).length, "time off & WFH", pendingFor(m.id).length ? "warn" : "")}</div>`;
  const tbl = card("My team", "users", "c1", team.length ? `<div class="tw"><table class="t rt"><thead><tr><th>Member</th><th>Status</th><th>Contract</th><th>Tenure</th><th class="r">Last review</th></tr></thead><tbody>
      ${team.map(e => { const cs = contractState(e.contract); return `<tr class="click" data-act="open-emp" data-id="${e.id}"><td class="wide">${who(e.id, e.position)}</td><td data-l="Status">${stPill(e)}</td>
        <td data-l="Contract"><span class="pill p-${cs.k}">${esc(e.contract?.type||"")} · ${esc(cs.t)}</span></td><td data-l="Tenure">${tenure(e.joinDate)}</td><td data-l="Last review" class="r num">${lastScore(e.id)}</td></tr>`; }).join("")}</tbody></table></div>`
    : `<div class="empty">No direct reports yet.</div>`);
  return dashHead(m, actions) + myShiftCard(m) + annWidget(2) + kpis + todayStrip(team) +
    `<div class="grid split">${tbl}${card("Needs attention", "alert", "c3", attentionList(attention(ids, m.id)))}</div>
     <div class="grid two">${card("Team celebrations", "users", "c6", eventsList(peopleEvents(30, team)), `<span class="tag">Next 30 days</span>`)}${card("Reminders", "clock", "c2", reminderList(remindersFor(m), 5))}</div>`;
}
function vDashEmp(m){
  const cs = contractState(m.contract), t = today(), a = balance(m.id, "annual"), sick = balance(m.id, "sick");
  const mine = S.D.requests.filter(r => r.empId === m.id).sort((x,y) => y.createdAt.localeCompare(x.createdAt));
  const rv = S.D.reviews.filter(r => r.empId === m.id).sort((x,y) => y.submittedAt.localeCompare(x.submittedAt))[0];
  const ym = t.slice(0,7), wfh = mine.filter(r => r.kind === "wfh" && r.start.slice(0,7) === ym && ["pending","approved"].includes(r.status)).reduce((s,r) => s + r.days, 0);
  const nextHol = (cfg().holidays||[]).filter(h => h.date >= t && hCountry(h) === holCal(m) && (!h.offices?.length || h.offices.includes(m.office))).sort((x,y) => x.date.localeCompare(y.date))[0];
  const emp1 = card("My employment", "user", "c1", `<div class="card-b kv">
      <div><span>Position</span>${esc(m.position)}</div><div><span>Division</span>${esc(divOf(m))}</div><div><span>Supervisor</span>${m.supervisorId?esc(nm(m.supervisorId)):"—"}</div>
      <div><span>Employee ID</span>${esc(m.empNo)}</div><div><span>Joined</span>${fmt(m.joinDate)} · ${tenure(m.joinDate)}</div><div><span>Contract</span><span class="pill p-${cs.k}">${esc(m.contract?.type||"")} · ${esc(cs.t)}</span></div></div>`,
    `<button class="btn link" type="button" data-act="go" data-v="profile">Profile ${ic("right")}</button>`);
  const perf = card("Latest performance review", "star", "c4", rv ? `<div class="card-b row" style="gap:18px"><span class="big">${Number(rv.overall).toFixed(1)}</span><div style="flex:1;min-width:180px"><b style="font-weight:600">${esc(rv.period)}</b> · ${esc(rv.recommendation)}<p class="small muted">Reviewed by ${esc(nm(rv.reviewerId))} on ${fmt(rv.submittedAt.slice(0,10))}</p></div>
      <button class="btn sm" type="button" data-act="open-emp" data-id="${m.id}" data-tab="performance">Read review</button></div>` : `<div class="empty">No review yet. Your supervisor's reviews will appear here.</div>`);
  const time = card("Time off", "cal", "c5", `<div class="card-b kv"><div><span>Annual leave left</span><span class="num" style="font-size:1.3rem;font-weight:600">${a.avail}</span> / ${a.quota}</div><div><span>Sick leave used</span>${sick.used} day(s)</div><div><span>WFH this month</span>${wfh}${cfg().wfhMaxPerMonth?` / ${cfg().wfhMaxPerMonth}`:""} day(s)</div><div><span>Next holiday</span>${nextHol ? `${esc(nextHol.name)}, ${fmt(nextHol.date)}` : "—"}</div></div>
      ${mine.length ? `<div class="list">${mine.slice(0,3).map(r => `<button class="li res" type="button" data-act="open-req" data-id="${r.id}" style="border-top:1px solid var(--line)"><span class="grow">${esc(typeName(r))} · ${range(r.start,r.end)}</span>${statusPill(r)}</button>`).join("")}</div>` : ""}`,
    `<button class="btn link" type="button" data-act="go" data-v="apply">Request ${ic("right")}</button>`);
  return dashHead(m, `<button class="btn" type="button" data-act="go" data-v="profile">${ic("user")}My profile</button><button class="btn pri" type="button" data-act="go" data-v="apply">${ic("plus")}New request</button>`) + myShiftCard(m) + annWidget(3) +
    `<div class="grid split">${emp1}${card("Coming up for me", "clock", "c2", reminderList(remindersFor(m), 5))}</div>
     <div class="grid split">${perf}${time}</div>
     ${card("Company celebrations", "users", "c6", eventsList(peopleEvents(30, activeE())), `<span class="tag">Next 30 days</span>`)}`;
}
function taskMini(tasks){
  const open = tasks.filter(t => t.status === "open");
  if(!tasks.length) return `<div class="empty">No review tasks yet.</div>`;
  return `<div class="list">${(open.length?open:tasks).slice(0,4).map(t => `<div class="li"><div class="grow"><b style="font-weight:600;display:block">${esc(t.title)}</b><span class="small muted">${esc(nm(t.supervisorId))} · due ${fmt(t.due)}</span></div><span class="pill ${t.status==="done"?"p-approved":"p-pending"}">${t.done.length}/${t.memberIds.length}</span></div>`).join("")}</div>`;
}

/* ---------- apply ---------- */
function vApply(){
  const m = me(), kind = dv("apply","kind", S.prm.kind || "leave");
  const types = typesFor(m), type = dv("apply","type", types[0]?.[0]);
  const peers = E().filter(e => e.id !== m.id && e.status !== "Resigned");
  return `<div class="page-h"><div><h1>Apply Request</h1><p>Working days are counted automatically, excluding weekends and public holidays. The approval flow follows the rules set by HRD.</p></div></div>
  <div class="grid split">
    <form class="card" id="apply-form" data-draft="apply" data-submit="apply" novalidate>
      <div class="card-h"><div class="seg" role="group" aria-label="Request type">
        <button type="button" data-act="kind" data-v="leave" aria-pressed="${kind==="leave"}">${ic("cal")}Leave</button>
        <button type="button" data-act="kind" data-v="wfh" aria-pressed="${kind==="wfh"}">${ic("home")}Work From Home</button></div></div>
      <div class="card-b stack">
        ${kind === "leave" ? `<label class="f"><span>Leave type</span><select name="type">${types.map(([k,t]) => `<option value="${k}" ${type===k?"selected":""}>${esc(t.name)}</option>`).join("")}</select>
          <small>${leaveTypeHint(type)}</small></label>` : `<div class="note">${ic("home")}<div>WFH requests go to your direct supervisor only.${cfg().wfhMaxPerMonth?` Limit: ${cfg().wfhMaxPerMonth} WFH days per month.`:""}</div></div>`}
        <div class="fields">
          <label class="f"><span>Start date</span><input type="date" name="start" value="${esc(dv("apply","start",""))}"></label>
          <label class="f"><span>End date</span><input type="date" name="end" value="${esc(dv("apply","end",""))}"></label>
        </div>
        ${halfShown() ? `<label class="f"><span>Duration</span><select name="half">${HALF_OPTS[type].map(([k, l]) => `<option value="${k}" ${dv("apply","half","") === k ? "selected" : ""}>${l}</option>`).join("")}</select><small>Half day uses 0.5 day of ${esc(LT()[type]?.name || "")}.</small></label>` : ""}
        ${kind === "wfh" ? `<label class="f"><span>Work location</span><input type="text" name="location" placeholder="e.g. Home, Denpasar" value="${esc(dv("apply","location",""))}"></label>` : ""}
        ${kind === "leave" && LT()[type]?.doc ? `<label class="chk"><input type="checkbox" name="doc" ${dv("apply","doc",false)?"checked":""}><span>I have the supporting document (e.g. doctor's note, marriage or birth certificate) and will hand it to HRD.</span></label>` : ""}
                <label class="f"><span>Reason</span><textarea name="reason" placeholder="${kind==="wfh"?"e.g. Focus work on the Q4 report.":"e.g. Attending my sister's wedding in Surabaya."}">${esc(dv("apply","reason",""))}</textarea></label>
      </div>
      <div class="md-f"><button class="btn" type="button" data-act="apply-reset">Clear</button><button class="btn pri" type="submit">Submit ${kind==="wfh"?"WFH request":"leave request"}</button></div>
    </form>
    <aside class="card sticky" id="summary" aria-live="polite">${applySummary()}</aside>
  </div>`;
}
function leaveTypeHint(k){
  const t = LT()[k]; if(!t) return "";
  const b = balance(S.me, k), parts = [t.track ? `${b.avail} ${t.unit==="calendar"?"calendar":"working"} day(s) available on your profile` : "No quota limit", t.paid ? "paid" : "unpaid"];
  if(Number(t.maxUses) > 0) parts.push(`used ${usesOf(S.me, k)} of ${t.maxUses} times`);
  if(t.doc) parts.push("supporting document required");
  if(k === "unpaid" && LT().annual?.track && typesFor(me()).some(([x]) => x === "annual") && balance(S.me, "annual").avail > 0) parts.push(`use your ${balance(S.me, "annual").avail} day(s) of Annual Leave first`);
  return parts.join(" · ");
}
/* 4.49: half day — Annual Leave (morning or afternoon) and Sick Leave (afternoon only), one date; 0.5 day of quota.
   Attendance: a morning half day starts 4 h before the scheduled end, an afternoon half day ends 4 h after the scheduled start. */
const HALF_OPTS = {annual:[["", "Full day"], ["am", "Half day — morning"], ["pm", "Half day — afternoon"]], sick:[["", "Full day"], ["pm", "Half day — afternoon (going home sick)"]]};
const halfShown = () => dv("apply","kind", S.prm.kind || "leave") === "leave" && !!HALF_OPTS[dv("apply","type", typesFor(me())[0]?.[0])] && !!dv("apply","start","") && dv("apply","start","") === dv("apply","end","");
const halfTxt = r => r?.half ? ` · ½ day (${r.half === "am" ? "morning" : "afternoon"})` : "";
function evalApply(){
  const m = me(), kind = dv("apply","kind", S.prm.kind || "leave"), types = typesFor(m);
  const type = kind === "wfh" ? "wfh" : dv("apply","type", types[0]?.[0]);
  const f = {kind, type, start:dv("apply","start",""), end:dv("apply","end",""), reason:dv("apply","reason",""), doc:dv("apply","doc",false), location:dv("apply","location","")};
  const hv = halfShown() ? String(dv("apply","half","") || "") : ""; f.half = (HALF_OPTS[type] || []).some(([k]) => k && k === hv) ? hv : "";
  const t = kind === "leave" ? LT()[type] : null, unit = t?.unit || "work";
  const c = countDays(f.start, f.end, unit, m), errs = []; if(f.half && c.days >= 1) c.days = 0.5;
  const b = kind === "leave" ? balance(m.id, type, Number((f.start || today()).slice(0,4))) : null;
  // 4.43: Annual first — the part beyond the Annual quota left becomes Unpaid and the request follows the Unpaid Leave flow
  const annOn = !!LT().annual?.track && typesFor(m).some(([k]) => k === "annual") && !!LT().unpaid;
  let split = null;
  if(kind === "leave" && type === "annual" && annOn && c.days > 0 && c.days > b.avail){
    const ann = Math.max(0, b.avail), unp = c.days - ann; let from = f.start;
    if(ann > 0) for(let d = f.start; d <= f.end; d = addDays(d, 1)){ if(countDays(f.start, d, unit, m).days > ann){ from = d; break; } }
    split = {ann, unp, from};
  }
  const steps = buildSteps(m, split ? "unpaid" : type);
  if(!f.start || !f.end) errs.push("Choose a start and end date.");
  else {
    if(f.end < f.start) errs.push("End date must be on or after the start date.");
    if(f.start < today() && type !== "sick") errs.push("Start date is in the past. Only Sick Leave can be backdated.");
    if(f.end >= f.start && !c.days) errs.push("The selected dates contain no working days.");
    if(kind === "leave"){
      if(Number(t?.maxUses) > 0 && usesOf(m.id, type) >= Number(t.maxUses)) errs.push(`${t.name} can be taken at most ${t.maxUses} times. You've used it ${usesOf(m.id, type)} time(s).`);
      if(type === "unpaid" && annOn){ const ab = balance(m.id, "annual"); if(ab.avail > 0) errs.push(`You still have ${ab.avail} day(s) of Annual Leave — use Annual Leave first. Unpaid Leave is only for when Annual Leave is used up.`); }
      if(!split && !b.unlimited && c.days > b.avail) errs.push(b.granted ? `Not enough ${t.name} quota: ${b.avail} day(s) available, ${c.days} requested.` : `You have no ${t.name} quota yet. HRD adds quota on your profile or at contract renewal.`);
      if(t?.doc && !f.doc && !(type === "sick" && c.days <= 1)) errs.push(`${t.name} requires a supporting document.`);
      if(f.start.slice(0,4) !== f.end.slice(0,4)) errs.push("Leave can't cross into a new year. Split it into two requests.");
    } else if(cfg().wfhMaxPerMonth){
      const ym = f.start.slice(0,7), used = S.D.requests.filter(r => r.empId === m.id && r.kind === "wfh" && ["pending","approved"].includes(r.status) && r.start.slice(0,7) === ym).reduce((s,r) => s + r.days, 0);
      if(used + c.days > cfg().wfhMaxPerMonth) errs.push(`WFH limit is ${cfg().wfhMaxPerMonth} days per month. You already have ${used} day(s) in ${MONL[Number(ym.slice(5))-1]}.`);
    }
    const clash = S.D.requests.find(r => r.empId === m.id && ["pending","approved"].includes(r.status) && overlap(r.start, r.end, f.start, f.end));
    if(clash) errs.push(`Overlaps with ${clash.no} (${typeName(clash)}, ${range(clash.start, clash.end)}).`);
  }
  if(!f.reason.trim()) errs.push("Add a short reason for your approver.");
  if(!steps.length) errs.push("No approver could be found. Ask HRD to set your supervisor.");
  return {f, t, c, steps, errs, b, split};
}
function applySummary(){
  const {f, t, c, steps, errs, b, split} = evalApply(), show = S.ui.applyTried;
  return `<div class="card-h"><h2>Summary</h2></div><div class="card-b stack">
    <div><span class="big">${c.days}</span> <span class="muted">${t?.unit==="calendar"?"calendar":"working"} day${c.days===1?"":"s"}</span>
      ${f.start && f.end && f.end >= f.start ? `<p class="muted small" style="margin-top:6px">${rangeL(f.start,f.end)}</p>` : ""}
      ${c.skipped.length ? `<p class="muted small">Not counted: ${c.skipped.map(esc).join(", ")}</p>` : ""}</div>
    ${split ? `<div class="note warn">${ic("alert")}<div><b>${split.ann > 0 ? `Your Annual Leave runs out after ${split.ann} day${split.ann === 1 ? "" : "s"}.` : "Your Annual Leave is used up."}</b> ${split.ann > 0 ? `The other ${split.unp} day${split.unp === 1 ? "" : "s"} (from ${fmt(split.from)})` : `All ${split.unp} day${split.unp === 1 ? "" : "s"}`} will be <b>Unpaid Leave</b> and deducted from your salary. If you continue, the request follows the Unpaid Leave approval.</div></div>` :
    b ? (b.unlimited ? `<div class="note">${ic("info")}<div>${esc(t.name)} has no quota limit${t.paid?"":" and is unpaid"}.</div></div>` :
      `<div class="note">${ic("info")}<div>${esc(t.name)} quota: <b class="num">${b.avail}</b> day(s) available → <b class="num">${b.avail - c.days}</b> after this request.</div></div>`) : ""}
    <div><h3 style="margin-bottom:10px">Approval journey</h3>${chainH(steps)}</div>
    ${show && errs.length ? `<ul class="errs">${errs.map(e => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
  </div>`;
}
async function submitApply(){
  const {f, c, steps, errs, split} = evalApply();
  if(errs.length){ S.ui.applyTried = true; document.getElementById("summary").innerHTML = applySummary(); toast("Please fix the highlighted issues."); return; }
  if(S.preview && !S.preview.writable){ toast("Preview is read-only for people who have their own account."); return; }
  const pre = f.kind === "wfh" ? "WFH" : "LV", ym = f.start.slice(0,7).replace("-","/");
  const n = await nextNumber(pre, f.start.slice(0,4));
  const now = new Date().toISOString();
  const r = {id:uid("q"), no:`${pre}/${ym}/${n ? String(n).padStart(4,"0") : Date.now().toString(36).toUpperCase()}`, kind:f.kind, type:split && !split.ann ? "unpaid" : f.type, empId:S.me, start:f.start, end:f.end, days:c.days,
    reason:f.reason.trim(), doc:!!f.doc, location:f.location||"", ...(f.half ? {half:f.half} : {}), status:"pending", current:0, steps, createdAt:now, updatedAt:now};
  if(split && split.ann) Object.assign(r, {unpaidDays:split.unp, unpaidFrom:split.from});
  const ok = await run(async () => {
    await store.put("requests", r);
    await notify(steps[0].approverId, `${typeName(r)} needs your approval`, `${nm(S.me)} · ${range(r.start,r.end)} · ${r.days} day(s)`, "approvals", r.id, "request_new",
      {subject:`${typeName(r)} request from ${nm(S.me)}`, heading:`${typeName(r)} request needs your approval`, intro:`${nm(S.me)} submitted a request and you're the ${steps.length > 1 ? "first of " + steps.length + " approvers" : "approver"}.`, rows:reqRows(r), quote:r.reason, cta:{label:"Review request", go:"approvals", ref:r.id}});
    audit("request_submitted", r.no, `${typeName(r)} ${r.start}..${r.end} for ${nm(r.empId)}`);
  }, `${r.no} sent to ${nm(steps[0].approverId)}.`);
  if(!ok) return;
  S.drafts.apply = {kind:f.kind}; S.ui.applyTried = false; go("myrequests");
}

/* ---------- my requests ---------- */
function vMyRequests(){
  const scope = S.prm.scope || "mine", st = S.ui.reqStatus || "all", m = me();
  const scopes = [["mine","My requests"]]; if(isLead()) scopes.push(["team","My team"]); if(isMgmt()) scopes.push(["all","Company"]);
  const ids = new Set(reports(m.id).map(e => e.id));
  let list = S.D.requests.filter(r => scope === "mine" ? r.empId === m.id : scope === "team" ? ids.has(r.empId) : true);
  const counts = {all:list.length}; ["pending","approved","rejected","cancelled"].forEach(k => counts[k] = list.filter(r => r.status === k).length);
  if(st !== "all") list = list.filter(r => r.status === st);
  list.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
  return `<div class="page-h"><div><h1>${scope==="mine"?"My Requests":scope==="team"?"Team Requests":"All Requests"}</h1><p>Open a request to see every approval step and the notes left by approvers.</p></div>
    ${scopes.length > 1 ? `<div class="seg" role="group">${scopes.map(([k,l]) => `<button type="button" data-act="scope" data-v="${k}" aria-pressed="${scope===k}">${l}</button>`).join("")}</div>` : ""}</div>
  <section class="card"><div class="card-h"><div class="seg" role="group" aria-label="Status">${["all","pending","approved","rejected","cancelled"].map(k => `<button type="button" data-act="rstatus" data-v="${k}" aria-pressed="${st===k}">${k[0].toUpperCase()+k.slice(1)} <span class="muted">${counts[k]}</span></button>`).join("")}</div></div>
    ${reqTable(list, {noEmp: scope === "mine", empty:"Nothing matches this filter."})}</section>`;
}
/* 4.46: the approval journey on the apply form — a horizontal stepper: you → approvers → Team Calendar */
function chainH(steps){
  if(!steps.length) return `<div class="note warn">${ic("alert")}<div>No approver found yet — ask HRD to set your supervisor or the approval flow.</div></div>`;
  const t = today(), away = id => S.D.requests.find(x => x.empId === id && x.kind === "leave" && x.status === "approved" && x.start <= t && x.end >= t);
  const st = (avh, name, sub, cls = "") => `<div class="fh-st ${cls}"><span class="fh-av">${avh}</span><b>${name}</b><span>${sub}</span></div>`, arr = `<span class="fh-ar">${ic("right")}</span>`;
  const items = [st(av(S.me, "sm"), "You", "Request", "me")].concat(steps.map(x => st(av(x.approverId, "sm"), esc(nm(x.approverId)), esc(x.label || "") + (away(x.approverId) ? ` · <em>on leave</em>` : "")))).concat([st(ic("cal"), "Calendar", "When approved", "end")]);
  return `<div class="flowh"><div class="fh-h">${steps.length === 1 ? "1 approval" : `${steps.length} approvals`} before it's final</div><div class="fh-row">${items.join(arr)}</div></div>`;
}
function mReq(id){
  const r = S.D.requests.find(x => x.id === id); if(!r) return `<div class="md-b"><div class="empty">This request no longer exists.</div></div>`;
  const e = emp(r.empId), myTurn = r.status === "pending" && r.steps[r.current]?.approverId === S.me;
  const b = r.kind === "leave" ? balance(r.empId, r.type, Number(r.start.slice(0,4))) : null;
  return `<div class="md-h">${av(r.empId)}<h2>${esc(typeName(r))}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(r.no)} · ${esc(nm(r.empId))}</span></h2>${statusPill(r)}<button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b">
    <div class="kv">
      <div><span>Dates</span>${rangeL(r.start,r.end)}</div><div><span>Duration</span>${r.days} ${unitOf(r)==="calendar"?"calendar":"working"} day(s)</div>
      <div><span>Employee</span>${esc(e?.position||"")} · ${esc(divOf(e))}</div>
      ${r.kind==="wfh" ? `<div><span>Work location</span>${esc(r.location||"—")}</div>` : ""}
      ${b && !b.unlimited ? `<div><span>${esc(LT()[r.type]?.name)} balance</span>${b.avail} available · ${b.pend} pending</div>` : ""}
      ${r.kind==="leave" && LT()[r.type]?.doc ? `<div><span>Supporting document</span>${r.doc?"Provided":"Not provided"}</div>` : ""}
      <div style="grid-column:1/-1"><span>Reason</span>${esc(r.reason||"—")}</div>
    </div>
    <div><h3 style="margin-bottom:10px">Approval journey</h3>${chain(r)}</div>
    ${myTurn ? `<form class="stack" data-draft="dec-${r.id}" data-submit="noop"><label class="f"><span>Note to ${esc(first(r.empId))} <span class="muted" style="font-weight:400">(required when rejecting)</span></span><textarea name="note" id="note-${r.id}" placeholder="e.g. Approved — please finish the handover before you leave.">${esc(dv("dec-"+r.id,"note",""))}</textarea></label>
      ${S.ui["err-"+r.id] ? `<ul class="errs"><li>${esc(S.ui["err-"+r.id])}</li></ul>` : ""}</form>` : ""}
    ${isHR() && r.status === "pending" && (!emp(r.steps[r.current]?.approverId) || emp(r.steps[r.current]?.approverId)?.status === "Resigned") ? `<div class="note warn">${ic("alert")}<div>The current approver is no longer active. <button class="btn link" type="button" data-act="reassign" data-id="${r.id}">Reassign this step to me</button></div></div>` : ""}
    ${r.empId === S.me && r.status === "pending" && S.ui["cx-"+r.id] ? `<div class="note warn">${ic("alert")}<div>Cancel ${esc(r.no)}? Approvers won't be able to act on it anymore.</div></div>` : ""}
  </div>
  <div class="md-f">
    ${myTurn ? `<button class="btn bad" type="button" data-act="decide" data-id="${r.id}" data-v="0">Reject</button><button class="btn ok" type="button" data-act="decide" data-id="${r.id}" data-v="1">${r.current === r.steps.length-1 ? "Approve (final)" : `Approve & send to ${esc(first(r.steps[r.current+1].approverId))}`}</button>` :
      r.empId === S.me && r.status === "pending" ? (S.ui["cx-"+r.id] ? `<button class="btn" type="button" data-act="cx-no" data-id="${r.id}">Keep request</button><button class="btn bad" type="button" data-act="cx-yes" data-id="${r.id}">Yes, cancel it</button>` : `<button class="btn bad" type="button" data-act="cx" data-id="${r.id}">Cancel request</button>`) :
      `<button class="btn" type="button" data-act="close">Close</button>`}
  </div>`;
}
async function decide(id, approve){
  const r0 = S.D.requests.find(x => x.id === id); if(!r0) return;
  const r = clone(r0), s = r.steps[r.current];
  if(r.status !== "pending" || s?.approverId !== S.me){ toast("This request has already been handled."); return; }
  const note = (dv("dec-"+id,"note","") || "").trim();
  if(!approve && !note){ S.ui["err-"+id] = "Write the reason for rejecting so the employee knows what to change."; render(); document.getElementById("note-"+id)?.focus(); return; }
  const idx = r0.current, now = new Date().toISOString(); s.status = approve ? "approved" : "rejected"; s.note = note; s.at = now; r.updatedAt = now;
  let msg, n = [];
  const mine = {cta:{label:"View my request", go:"myrequests", ref:r.id}};
  if(!approve){ r.status = "rejected"; r.steps.forEach((x,i) => { if(i > r.current) x.status = "skipped"; }); msg = `${r.no} rejected.`;
    n.push([r.empId, `Your ${typeName(r)} was rejected`, `${nm(S.me)}: “${note}”`, "request_rejected",
      Object.assign({heading:`Your ${typeName(r)} request was not approved`, intro:`${nm(S.me)} rejected your request. Their note explains what to change — you can submit a new request any time.`, rows:reqRows(r), quote:note, tone:"bad"}, mine)]); }
  else if(r.current >= r.steps.length - 1){ r.status = "approved"; msg = `${r.no} fully approved.`;
    n.push([r.empId, `Your ${typeName(r)} is approved`, `${range(r.start,r.end)} · final approval by ${nm(S.me)}`, "request_approved",
      Object.assign({heading:`Your ${typeName(r)} is approved`, intro:`Good news — your request is fully approved${r.steps.length > 1 ? ` (all ${r.steps.length} steps)` : ""}. Final approval by ${nm(S.me)}.`, rows:reqRows(r), quote:note, tone:"ok"}, mine)]); }
  else { r.current++; const nx = r.steps[r.current].approverId; msg = `Approved. Sent to ${nm(nx)} (step ${r.current+1} of ${r.steps.length}).`;
    n.push([nx, `${typeName(r)} needs your approval`, `${nm(r.empId)} · ${range(r.start,r.end)} · step ${r.current+1} of ${r.steps.length}`, "request_next",
      {subject:`${typeName(r)} request from ${nm(r.empId)} — step ${r.current+1} of ${r.steps.length}`, heading:`${typeName(r)} request needs your approval`, intro:`${nm(S.me)} approved step ${r.current} and the request now waits for you (step ${r.current+1} of ${r.steps.length}).`, rows:reqRows(r), quote:r.reason, cta:{label:"Review request", go:"approvals", ref:r.id}}]);
    n.push([r.empId, `Step ${r.current} approved by ${nm(S.me)}`, `Your ${typeName(r)} moved to ${nm(nx)}`, "request_step",
      Object.assign({heading:`Step ${r.current} of ${r.steps.length} approved`, intro:`${nm(S.me)} approved your request. It now waits for ${nm(nx)}.`, rows:reqRows(r)}, mine)]); }
  delete S.drafts["dec-"+id]; delete S.ui["err-"+id];
  if(r.status === "approved") setTimeout(() => gcalSync(r.id), 1500);   // after the save reaches the database
  await run(async () => { await store.put("requests", r); await signDecision(r.id, idx, approve ? "a" : "r"); for(const [to,t,b,kd,ml] of n) await notify(to, t, b, to === r.empId ? "myrequests" : "approvals", r.id, kd, ml); audit(approve ? "request_approved" : "request_rejected", r.no, `step ${idx+1}${note ? " — " + note : ""}`); }, msg);
}
/* Google Calendar: approved leave is put on the company's shared calendar by the "gcal" function (it re-reads the request,
   so the event always matches the database). Fails quietly when the calendar isn't set up. */
async function gcalSync(id){
  if(!window.HRM?.gcal || S.mode !== "db") return;
  try { await window.HRM.gcal("sync", {id}); }
  catch(e){ if(e?.code !== "gcal_not_configured") { logErr("gcal sync " + (e?.code || "") + " " + (e?.detail || "")); if(isHR()) toast("Approved — but it couldn't be added to Google Calendar (" + (e?.message || "error") + ")."); } }
}
function gcalCard(ro){
  if(!window.HRM?.gcal || S.mode !== "db") return `<div class="note">${ic("info")}<div>Google Calendar sync works on the live site.</div></div>`;
  const st = S.ui.gcal;
  if(st === undefined){ S.ui.gcal = null; window.HRM.gcal("status").then(x => { S.ui.gcal = x; }).catch(e => { S.ui.gcal = {configured:e?.code !== "gcal_not_configured", ok:false, error:e?.message || "error"}; }).finally(render); }
  const badge = !st ? `<span class="pill p-neutral">Checking…</span>` : st.ok ? `<span class="pill p-approved">Connected</span>` : st.configured ? `<span class="pill p-rejected">Error</span>` : `<span class="pill p-pending">Not set up</span>`;
  return `<div class="card-h" style="border-top:1px solid var(--line)"><span class="tile c3">${ic("cal")}</span><h2>Google Calendar</h2>${badge}</div>
    <div class="card-b stack"><p class="muted" style="margin:0">Every leave request that is fully approved is added to the company's shared Google Calendar as an all-day event (name, leave type, backup person — never the reason). Rejected or cancelled requests don't appear.</p>
      ${st?.ok ? `<div class="kv"><div><span>Calendar</span>${esc(st.calendar || "")}</div><div><span>Added by</span><span class="small">${esc(st.account || "")}</span></div></div>` : ""}
      ${st && !st.ok ? `<div class="note warn">${ic("alert")}<div>${st.configured ? `Google refused the connection: ${esc(st.error || "")}. Check that the Google Calendar API is enabled and the calendar is shared with the service account with “Make changes to events”.` : `Not connected yet. Admin adds the Google service account key and calendar ID as Supabase secrets — see the setup steps in the README.`}</div></div>` : ""}
      ${st && !st.ok ? `<div class="row"><button class="btn" type="button" data-act="gcal-recheck">${ic("history")}Check again</button></div>` : ""}
      <label class="chk"><input type="checkbox" data-cfg="gcal.wfh" ${cfg().gcal?.wfh ? "checked" : ""} ${ro ? "disabled" : ""}><span><b>Also add approved WFH days</b><br><span class="muted small">Shown as “🏠 Name — WFH”.</span></span></label>
      ${st?.ok && !ro ? `<div class="row"><button class="btn" type="button" data-act="gcal-backfill" ${S.ui.gcalBusy ? "disabled" : ""}>${ic("history")}${S.ui.gcalBusy ? "Adding…" : "Add approved leave from the last 30 days and upcoming"}</button></div>` : ""}</div>`;
}
async function cancelReq(id){
  const r0 = S.D.requests.find(x => x.id === id); if(!r0 || r0.empId !== S.me || r0.status !== "pending") return;
  const r = clone(r0); r.status = "cancelled"; r.updatedAt = new Date().toISOString(); delete S.ui["cx-"+id];
  await run(async () => { await store.put("requests", r); await notify(r.steps[r.current].approverId, `${nm(S.me)} cancelled a request`, `${typeName(r)} · ${range(r.start,r.end)}`, "approvals", r.id, "request_cancelled",
    {heading:`${nm(S.me)} cancelled a ${typeName(r)} request`, intro:`The request that was waiting for your approval has been cancelled. No action is needed.`, rows:reqRows(r), tone:"warn", cta:{label:"Open approvals", go:"approvals", ref:""}}); audit("request_cancelled", r.no, ""); }, `${r.no} cancelled.`);
}

/* ---------- approvals ---------- */
function vApprovals(){
  const mine = pendingFor(S.me).sort((a,b) => a.start.localeCompare(b.start));
  const done = S.D.requests.filter(r => r.steps.some(s => s.approverId === S.me && ["approved","rejected"].includes(s.status))).sort((a,b) => (b.updatedAt||"").localeCompare(a.updatedAt||"")).slice(0,12);
  return `<div class="page-h"><div><h1>Pending Approvals</h1><p>Requests appear here when it's your turn in the approval flow. Approving sends the request to the next step automatically.</p></div></div>
  <div class="stack">${mine.length ? `<section class="card"><div class="apl">${mine.map(r => { const long = (r.reason || "").length > 110;
    /* 4.48: one compact row per request — name, type · dates · days, reason (2 lines), Reject / Approve / Details. Reject opens the details to write the note */
    return `<div class="apl-r"><span class="apl-av">${av(r.empId)}</span><div class="apl-m"><b>${esc(nm(r.empId))}</b>
        <span class="apl-d">${r.kind==="wfh"?ic("home","muted")+" ":""}${esc(typeName(r))} · ${rangeL(r.start,r.end)} · ${r.days} day${r.days === 1 ? "" : "s"}</span>
        ${r.reason ? `<p class="apl-why">${esc(r.reason)}</p>${long ? `<button class="apl-more" type="button" data-act="open-req" data-id="${r.id}">Show details</button>` : ""}` : ""}</div>
      <div class="apl-b"><button class="btn sm bad" type="button" data-act="open-req" data-id="${r.id}" title="Reject — write the reason in the details">Reject</button><button class="btn sm ok" type="button" data-act="decide" data-id="${r.id}" data-v="1">Approve</button><button class="btn sm" type="button" data-act="open-req" data-id="${r.id}">Details</button></div></div>`; }).join("")}</div></section>` : `<section class="card"><div class="empty"><b>You're all caught up</b>No requests are waiting for your decision.</div></section>`}
  <section class="card"><div class="card-h"><h2>Recently decided by you</h2></div>${reqTable(done, {empty:"Your past decisions will be listed here."})}</section></div>`;
}

/* ---------- calendar ---------- */
function vCalendar(){
  if(!S.ui.cal) S.ui.cal = today().slice(0,7);
  const [y,m] = S.ui.cal.split("-").map(Number), f = new Date(y, m-1, 1), start = new Date(f); start.setDate(1 - (f.getDay()+6)%7);
  const holL = {}; for(const h of (cfg().holidays||[])) (holL[h.date] ||= []).push(h); const t = today(), dept = S.ui.calDept || "", kind = S.ui.calKind || "all", depts = [...new Set((cfg().divisions||[]).concat(E().map(divOf).filter(Boolean)))];
  const reqs = S.D.requests.filter(r => r.status === "approved" && (!dept || divOf(emp(r.empId)) === dept) && (kind === "all" || r.kind === kind));
  let cells = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => `<div class="dw">${d}</div>`).join(""); const d = new Date(start);
  for(let i = 0; i < 42; i++){ const s = iso(d), w = d.getDay(), inM = d.getMonth() === m-1;
    const on = reqs.filter(r => r.start <= s && r.end >= s && (unitOf(r) === "calendar" || (w !== 0 && w !== 6 && !holMap(emp(r.empId))[s])));
    const shown = (holL[s] || []).filter(h => !S.ui.calHol || S.ui.calHol === hCountry(h));
    // whole day tinted by the strongest kind shown: public holiday › cuti bersama that deducts annual leave › cuti bersama as company holiday
    const tint = shown.some(h => h.kind !== "cuti") ? "h-ph" : shown.some(h => cbMode(h) === "deduct") ? "h-cbd" : shown.some(h => cbMode(h) === "holiday") ? "h-cbh" : "";
    cells += `<div class="d ${inM?"":"out"} ${w===0||w===6?"we":""} ${s===t?"today":""} ${tint}"><span class="dn">${d.getDate()}</span>${shown.map(h => `<span class="hol ${hCountry(h) === "AU" ? "au" : ""} ${h.kind === "cuti" ? "cb" : ""} ${cbMode(h) === "work" ? "wk" : ""}" title="${esc(HCAL[hCountry(h)])} · ${h.kind === "cuti" ? "Cuti bersama — " + CB_MODES[cbMode(h)] : "Public holiday"}"><b>${hCountry(h)}</b> ${esc(h.name)}</span>`).join("")}
      ${on.map(r => { const t = `${nm(r.empId)} · ${r.kind === "wfh" ? "WFH" : "On leave"}`;   // 4.42.5: no leave type or reason on the shared calendar
        return `<button type="button" class="chip ${r.kind==="wfh"?"wf":"lv"}" data-act="cal-pop" data-id="${r.id}" title="${esc(t)}" style="border:0;text-align:left">${esc(first(r.empId))}</button>`; }).join("")}</div>`;
    d.setDate(d.getDate()+1); if(i >= 34 && d.getMonth() !== m-1 && (i+1) % 7 === 0) break; }
  const monthList = reqs.filter(r => overlap(r.start, r.end, `${S.ui.cal}-01`, `${S.ui.cal}-31`)).sort((a,b) => a.start.localeCompare(b.start));
  return `<div class="page-h"><div><h1>Team Calendar</h1><p>Who is on leave or working from home — approved requests only. Public holidays are marked <b>ID</b> (Indonesia) or <b>AU</b> (Australia) — each employee follows one, set on their profile.</p></div>
    <div class="row"><select id="cal-dept" aria-label="Division" style="width:auto"><option value="">All divisions</option>${depts.map(x => `<option ${dept===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
    <select id="cal-hol" aria-label="Public holidays" style="width:auto"><option value="">ID + AU holidays</option><option value="ID" ${S.ui.calHol==="ID"?"selected":""}>Indonesian holidays</option><option value="AU" ${S.ui.calHol==="AU"?"selected":""}>Australian holidays</option></select>
    <div class="seg"><button type="button" data-act="calk" data-v="all" aria-pressed="${kind==="all"}">All</button><button type="button" data-act="calk" data-v="leave" aria-pressed="${kind==="leave"}">Leave</button><button type="button" data-act="calk" data-v="wfh" aria-pressed="${kind==="wfh"}">WFH</button></div></div></div>
  <section class="card" style="overflow:hidden"><div class="card-h"><h2>${MONL[m-1]} ${y}</h2><div class="row" style="gap:6px"><button class="ib" type="button" data-act="calm" data-v="-1" aria-label="Previous month">${ic("left")}</button><button class="btn sm" type="button" data-act="calm" data-v="0">Today</button><button class="ib" type="button" data-act="calm" data-v="1" aria-label="Next month">${ic("right")}</button></div></div>
    <div class="cal">${cells}</div>
    <div class="cal-legend" aria-label="Legend"><span><i class="lg h-ph"></i>Public holiday</span><span><i class="lg h-cbd"></i>Cuti bersama · deducts annual leave</span><span><i class="lg h-cbh"></i>Cuti bersama · company holiday</span>
      <span><i class="lg lv"></i>Leave</span><span><i class="lg wf"></i>WFH</span><span class="muted">ID = Indonesia · AU = Australia</span></div></section>
  <section class="card"><div class="card-h"><h2>This month</h2><span class="tag">${monthList.length}</span></div>${monthList.length ? `<div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th>Away</th><th>Dates</th></tr></thead><tbody>${monthList.map(r => `<tr class="click" data-act="cal-pop" data-id="${r.id}"><td class="wide">${who(r.empId, divOf(emp(r.empId)) || "")}</td><td data-l="Away"><span class="chip ${r.kind === "wfh" ? "wf" : "lv"}" style="display:inline-block">${r.kind === "wfh" ? "WFH" : "On leave"}</span></td><td data-l="Dates">${fmt(r.start)}${r.end !== r.start ? ` – ${fmt(r.end)}` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty"><b>Nobody away this month</b>No approved leave or WFH.</div>`}</section>`;
}
/* the details of a request (type, reason, documents) open only for the employee, their supervisor, its approvers and HRD */
const calOpen = r => r.empId === S.me || isHR() || isGMe() || emp(r.empId)?.supervisorId === S.me || (r.steps || []).some(st => st.approverId === S.me);
/* 4.45: the simple card when a name is clicked on the calendar — type, name, division, dates, days; the reason only for calOpen */
function mCalPop(id){
  const r = S.D.requests.find(x => x.id === id); if(!r) return `<div class="md-b"><div class="empty">This request no longer exists.</div></div>`;
  const e = emp(r.empId), see = calOpen(r), row = (i, t) => `<div class="row" style="gap:10px;color:var(--ink2)">${ic(i)}<span>${t}</span></div>`;
  return `<div class="md-b stack" style="gap:12px">
    <div class="row" style="justify-content:space-between"><span class="chip ${r.kind === "wfh" ? "wf" : "lv"}" style="display:inline-block;font-weight:600">${esc(typeName(r))}</span><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <h2 style="margin:0">${esc(nm(r.empId))}</h2>
    <div class="stack" style="gap:8px">${row("users", esc(divOf(e) || "—"))}${row("cal", `${fmt(r.start)}${r.end !== r.start ? ` – ${fmt(r.end)}` : ""}`)}${row("clock", `${r.days} day${r.days === 1 ? "" : "s"}`)}</div>
    ${see ? `${r.reason ? `<div style="border-top:1px solid var(--line);padding-top:12px"><span class="small muted" style="display:block;margin-bottom:4px">Reason</span>${esc(r.reason)}</div>` : ""}
      <div class="row"><button class="btn sm" type="button" data-act="open-req" data-id="${r.id}">${ic("doc")}Open request</button></div>` : ""}
  </div>`;
}

/* ---------- directory ---------- */
function vDirectory(){
  if(!isMgmt()) return vMyTeam();
  const q = (S.ui.dq||"").toLowerCase(), dept = S.ui.ddept || "", off = S.ui.doff || "", m = me();
  let list = E().filter(e => (!dept || e.division === dept) && (!off || e.office === off) && coOk(e, S.ui.dco) && (S.ui.dformer || e.status !== "Resigned") && (e.name+" "+e.position+" "+e.empNo+" "+(e.formerEmpNos||[]).join(" ")).toLowerCase().includes(q));
  list.sort((a,b) => (a.division||"").localeCompare(b.division||"") || a.name.localeCompare(b.name));
  const depts = cfg().divisions || [];
  return `<div class="page-h"><div><h1>Employees Directory</h1><p>${activeE().length} active employees across ${depts.length} divisions and ${(cfg().offices||[]).length} offices.${isHR()?" HRD can add employees here or hire them from Recruitment.":""}</p></div>
    ${isHR() ? `<div class="row"><button class="btn" type="button" data-act="emp-imp-open">${ic("upload")}Import from Excel</button><button class="btn pri" type="button" data-act="emp-new">${ic("plus")}Add employee</button></div>` : ""}</div>
  ${isHR() && S.ui.empImpOpen ? importPanel() : ""}
  ${isHR() && S.canEdit && linkRequests() ? `<section class="card"><div class="card-h"><span class="tile c1" style="width:38px;height:38px">${ic("user")}</span><h2>Account connect requests</h2></div><div class="card-b" style="padding-top:4px">${linkRequests()}<p class="small muted" style="margin-top:8px">Approve only when the email belongs to that employee. Once connected, every action in the app is tied to their own account.</p></div></section>` : ""}
  <section class="card"><div class="card-h"><div class="row" style="flex:1"><input type="search" id="dq" placeholder="Search name, position or ID" value="${esc(S.ui.dq||"")}" style="max-width:320px">
    ${coSel("dco", S.ui.dco || "")}<select id="doff" style="max-width:200px" aria-label="Office"><option value="">All offices</option>${(cfg().offices||[]).map(x => `<option ${off===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
    <select id="ddept" style="max-width:240px" aria-label="Division"><option value="">All divisions</option>${depts.map(x => `<option ${dept===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
    <label class="chk"><input type="checkbox" id="dformer" ${S.ui.dformer?"checked":""}><span>Show former employees</span></label></div></div>
    <div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th>ID</th><th>PT</th><th>Position</th><th>Division</th><th>Office</th><th>Status</th>${isMgmt()?"<th>Contract</th>":""}<th class="r"></th></tr></thead><tbody>
    ${list.map(e => { const cs = contractState(e.contract); return `<tr class="click" data-act="open-emp" data-id="${e.id}"><td class="wide">${who(e.id, jobOf(e))}</td><td data-l="ID" class="nw">${esc(e.empNo)}</td><td data-l="PT">${coTag(e) || `<span class="small muted">—</span>`}</td><td data-l="Position">${esc(e.position || "—")}<span class="small muted" style="display:block">${esc(jobOf(e))}</span></td><td data-l="Division">${esc(e.division||"—")}</td><td data-l="Office">${esc(e.office||"—")}</td>
      <td data-l="Status">${stPill(e)}</td>
      ${isMgmt()?`<td data-l="Contract"><span class="pill p-${cs.k}">${esc(e.contract?.type||"")} · ${esc(cs.t)}</span></td>`:""}<td class="r"><button class="btn link" type="button" data-act="open-emp" data-id="${e.id}">Profile</button></td></tr>`; }).join("") || `<tr><td colspan="7"><div class="empty">No employees match.</div></td></tr>`}
    </tbody></table></div></section>`;
}

// supervisors & managers: only their own people, grouped by who they report to
function vMyTeam(){
  const m = me(), all = teamAll(m.id), q = (S.ui.dq||"").toLowerCase(), t = today();
  const hit = e => !q || (e.name+" "+e.position+" "+e.empNo).toLowerCase().includes(q);
  const away = id => S.D.requests.find(r => r.empId === id && r.status === "approved" && r.start <= t && r.end >= t);
  const row = e => { const a = away(e.id), sub = reports(e.id).length;
    return `<tr class="click" data-act="open-emp" data-id="${e.id}"><td class="wide">${who(e.id, e.position || "")}</td><td data-l="ID" class="nw">${esc(e.empNo)}</td><td data-l="Division">${esc(e.division||"—")}</td><td data-l="Office">${esc(e.office||"—")}</td>
      <td data-l="Today">${a ? `<span class="pill ${a.kind==="wfh"?"p-info":"p-pending"}">${a.kind==="wfh" ? "WFH" : "On leave"} · until ${fmt(a.end)}</span>` : `<span class="pill p-active">In office</span>`}</td>
      <td data-l="Status">${stPill(e)}${sub ? ` <span class="small muted">· leads ${sub}</span>` : ""}</td>
      <td class="r"><button class="btn link" type="button" data-act="open-emp" data-id="${e.id}">Profile</button></td></tr>`; };
  // groups: my direct reports first, then each supervisor under me with their own people
  const leads = [m.id, ...all.filter(e => reports(e.id).length).map(e => e.id)];
  const groups = leads.map(l => [l, reports(l).filter(hit)]).filter(([, l]) => l.length);
  const onLeave = all.filter(e => away(e.id)?.kind === "leave").length, wfh = all.filter(e => away(e.id)?.kind === "wfh").length;
  return `<div class="page-h"><div><h1>My Team</h1><p>${all.length} ${all.length === 1 ? "person reports" : "people report"} to you${leads.length > 1 ? `, directly or through ${leads.length - 1} supervisor${leads.length > 2 ? "s" : ""}` : ""}.</p></div></div>
  <div class="grid kpis k4">${kpi("Team size", all.length, leads.length > 1 ? `${reports(m.id).length} direct · ${all.length - reports(m.id).length} via supervisors` : "direct reports")}${kpi("On leave today", onLeave, onLeave ? "approved leave" : "everyone's in")}${kpi("WFH today", wfh, "approved WFH")}${kpi("On probation", all.filter(e => e.status === "Probation").length, "reviews in Performance")}</div>
  <section class="card"><div class="card-h"><input type="search" id="dq" placeholder="Search name, position or ID" value="${esc(S.ui.dq||"")}" style="max-width:320px"></div>
    <div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th>ID</th><th>Division</th><th>Office</th><th>Today</th><th>Status</th><th class="r"></th></tr></thead>
    ${groups.map(([l, list]) => `<tbody><tr class="grp"><td colspan="7"><div class="grp-h">${av(l,"sm")}<b>${l === m.id ? "Reporting to you" : `Team of ${esc(nm(l))}`}</b><span class="muted small">${list.length} ${list.length === 1 ? "person" : "people"}${l === m.id ? "" : ` · ${esc(emp(l)?.position || "")}`}</span></div></td></tr>${list.map(row).join("")}</tbody>`).join("")
      || `<tbody><tr><td colspan="7"><div class="empty">${all.length ? "No one in your team matches." : "No one reports to you yet. HRD sets supervisors on each employee's profile."}</div></td></tr></tbody>`}
    </table></div></section>`;
}

/* ---------- profile ---------- */
function vProfile(){
  const id = S.prm.id || S.me, e = emp(id); if(!e) return `<div class="card empty">Employee not found.</div>`;
  if(!canViewEmp(id)) return `<div class="card empty"><b>Profile not available</b>You can see your own profile${isLead() ? " and the people in your team" : ""}. <button class="btn link" type="button" data-act="go" data-v="profile">Open my profile</button></div>`;
  const priv = canSeePrivate(id), tab = S.ui.ptab || "overview", self = id === S.me;
  const tabs = [["overview","Overview"],["contract","Contract"],["history","History & Notes"],["leave","Leave & Quota"],["attendance","Attendance"],["performance","Performance"],["payslips","Payslips"],["personal","Personal Data"]].filter(([k]) => k === "overview" || (k === "payslips" ? (self || isPayroll()) && !e.system : k === "personal" ? canPersonal(e.id) && !e.system : priv));
  if(!tabs.some(t => t[0] === tab)) S.ui.ptab = "overview";
  const cs = contractState(e.contract), sup = e.supervisorId;
  const body = {overview:pOverview, contract:pContract, history:pHistory, leave:pLeave, attendance:pAttendance, performance:pPerformance, payslips:pPayslips, personal:pPersonal}[S.ui.ptab||"overview"](e);
  return `${!self && isLead() ? `<div><button class="btn link" type="button" data-act="go" data-v="directory">${ic("left")}${isMgmt() ? "Employees Directory" : "My Team"}</button></div>` : ""}
  <section class="card"><div class="card-b row" style="gap:20px;align-items:center"><div class="avwrap">${av(e.id,"lg")}${canEditPhoto(e.id) ? `<label class="avbtn" title="Change photo"><input type="file" accept="image/*" data-photo="${e.id}" aria-label="Change profile photo">${ic("edit")}</label>` : ""}
      ${canEditPhoto(e.id) && e.photo ? `<button class="btn link small" type="button" data-act="photo-del" data-id="${e.id}" style="display:block;margin:6px auto 0">Remove</button>` : ""}</div>
    <div style="flex:1;min-width:220px"><h1>${esc(e.name)}${e.nickname ? ` <span class="muted" style="font-weight:400">“${esc(e.nickname)}”</span>` : ""}</h1><p class="muted">${esc(e.position)} · ${esc(divOf(e))}${e.office ? ` · ${ic("pinmap","inline")} ${esc(e.office)}` : ""}</p>
      <div class="row" style="gap:8px;margin-top:10px"><span class="tag">${esc(e.empNo)}</span>${coOf(e) ? `<span class="tag" title="Company">${esc(coOf(e).name)}</span>` : ""}${stPill(e)}<span class="tag">${esc(jobOf(e))}</span>${e.role==="hrd"?`<span class="tag">HRD admin</span>`:""}${priv?`<span class="pill p-${cs.k}">${esc(e.contract?.type||"")} · ${esc(cs.t)}</span>`:""}</div></div>
    <div class="row">${isHR() && !e.system ? `<span class="pill ${inviteState(e)[1]}" title="HRM account">${esc(inviteState(e)[0])}</span>${canInvite(e) ? `<button class="btn" type="button" data-act="invite" data-id="${e.id}">${ic("mail")}${e.invitedAt ? "Resend invitation" : "Send invitation"}</button>` : ""}` : ""}
      ${isHR() ? `<button class="btn" type="button" data-act="emp-edit" data-id="${e.id}">${ic("edit")}Edit</button>` : ""}
      ${realAdmin() && !e.system && e.id !== S.realEmpId ? `<button class="btn bad" type="button" data-act="emp-delete" data-id="${e.id}" title="Delete this employee permanently">${ic("trash")}Delete</button>` : ""}
      ${realAdmin() && window.HRM?.mfa && e.userId && e.id !== S.realEmpId ? `<button class="btn" type="button" data-act="mfa-reset" data-id="${e.id}" title="For a lost or replaced phone: ${esc(first(e.id))} sets up the authenticator again at the next sign-in">${ic("shield")}${S.ui.mfaReset === e.id ? "Tap again to reset" : "Reset 2-step"}</button>` : ""}
      ${isHR() && !self ? `<button class="btn pri" type="button" data-act="task-new" data-emp="${e.id}">${ic("star")}Request review</button>` : ""}</div></div>
    <div class="tabs" role="tablist" style="padding:0 14px">${tabs.map(([k,l]) => `<button type="button" role="tab" data-act="ptab" data-v="${k}" aria-selected="${(S.ui.ptab||"overview")===k}">${l}</button>`).join("")}</div></section>
  ${!priv ? `<div class="note">${ic("info")}<div>Contract, notes, leave and performance details are only visible to ${esc(first(id))}, their supervisor, HRD and the General Manager.</div></div>` : ""}
  ${body}`;
}
/* two-step verification (MFA) — required for Admin, HRD, GM/Director and Finance (enforced in the database), optional for others */
const mfaNeeded = e => !!(e && (e.admin || e.payroll || e.role === "hrd" || e.role === "gm"));
function mfaCell(e){
  if(e.system || !e.userId) return `<span class="muted small">no account</span>`;
  if(!window.HRM?.mfa) return mfaNeeded(e) ? `<span class="pill p-pending">Required</span>` : `<span class="muted small">Optional</span>`;
  if(S.ui.mfaUsers == null && !S.ui.mfaLoading){ S.ui.mfaLoading = true; window.HRM.mfa.users().then(u => { S.ui.mfaUsers = u; }).catch(() => { S.ui.mfaUsers = []; }).finally(() => { S.ui.mfaLoading = false; render(); }); }
  const on = (S.ui.mfaUsers || []).includes(e.userId);
  return on ? `<span class="pill p-approved">On</span>` : mfaNeeded(e) ? `<span class="pill p-pending" title="Will be asked to set it up at the next sign-in">Required · not set up</span>` : `<span class="muted small">Off (optional)</span>`;
}
function securityCard(e){
  if(!window.HRM?.mfa || e.id !== S.realEmpId) return "";
  const m = window.HRM.mfa.status(), mand = m.mandatory || mfaNeeded(e);
  return `<section class="card"><div class="card-h"><span class="tile ${m.enrolled ? "c3" : "c4"}">${ic("shield")}</span><h2>Sign-in security</h2>${m.enrolled ? `<span class="pill p-approved">2-step on</span>` : mand ? `<span class="pill p-pending">Required</span>` : `<span class="pill p-neutral">2-step off</span>`}</div>
    <div class="card-b stack"><p class="muted" style="margin:0">${m.enrolled ? "Two-step verification is on: after your password you enter a 6-digit code from your authenticator app." : "Add a second step to your sign-in: after your password you enter a 6-digit code from an authenticator app on your phone, so a stolen password alone can't open your account."}
      ${mand ? " It's required for your access (Admin, HRD, GM/Director or Finance)." : ""}</p>
      <div class="row">${!m.enrolled ? `<button class="btn pri" type="button" data-act="mfa-on">${ic("shield")}Turn on two-step verification</button>` : !mand ? `<button class="btn" type="button" data-act="mfa-off">${S.ui.mfaOff ? "Tap again to turn off" : "Turn off"}</button>` : ""}</div>
      <p class="small muted" style="margin:0">${ic("clock","inline")} For security you're signed out automatically after 30 minutes without activity.</p></div></section>`;
}
function mMfa(){
  const x = S.ui.mfaEnroll;
  return `<form data-submit="mfa" novalidate><div class="md-h"><span class="tile c3">${ic("shield")}</span><h2>Turn on two-step verification</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b stack"><ol class="auth-steps"><li>Install <b>Google Authenticator</b>, <b>Microsoft Authenticator</b> or <b>Authy</b> on your phone.</li><li>Add an account in the app and scan this code.</li><li>Enter the 6-digit code the app shows.</li></ol>
      <div class="mfa-qr">${x?.qr ? `<img src="${esc(x.qr)}" alt="QR code for the authenticator app" width="180" height="180"><small class="muted">Can't scan? Enter this key:<br><code>${esc(x.secret.replace(/(.{4})/g, "$1 ").trim())}</code></small>` : x?.error ? `<ul class="errs"><li>${esc(x.error)}</li></ul>` : `<span class="muted">Preparing…</span>`}</div>
      <label class="f"><span>6-digit code</span><input name="code" id="mfa-code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123 456" style="font-size:1.3rem;letter-spacing:.3em;text-align:center"></label>
      ${S.ui.mfaErr ? `<ul class="errs"><li>${esc(S.ui.mfaErr)}</li></ul>` : ""}</div>
    <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit" ${x?.qr ? "" : "disabled"}>Turn on</button></div></form>`;
}
async function mfaConfirm(){
  const code = document.getElementById("mfa-code")?.value || "";
  try { await window.HRM.mfa.confirm(S.ui.mfaEnroll.id, code); S.modal = null; S.ui.mfaEnroll = null; S.ui.mfaErr = ""; renderModal(); audit("mfa_enabled", nm(S.realEmpId), ""); toast("Two-step verification is on. You'll enter a code from the app each time you sign in."); render(); }
  catch(e){ S.ui.mfaErr = e?.message || "That code didn't work."; renderModal(); document.getElementById("mfa-code")?.focus(); }
}
/* ---------- personal data: only HRD and the employee themselves (personal/<empId>; the KTP / passport scans in
   personalfiles/<empId>~ktp|passport, loaded only when opened — 0013_personal_data.sql). Everything is optional and can be filled in later. */
const canPersonal = id => !!id && (isHR() || id === S.me);
const personalOf = id => (S.R.personal || []).find(x => x.id === id) || null;
const PD_OPT = {marital:["Single","Married","Divorced","Widowed"], blood:["A","B","AB","O"], religion:["Islam","Kristen Protestan","Katolik","Hindu","Buddha","Konghucu","Lainnya"],
  edu:["SD","SMP","SMA / SMK","D1","D2","D3","D4","S1","S2","S3"], rel:["Spouse","Parent","Sibling","Child","Relative","Friend"]};
const PD = [["Personal", "user", [["maritalStatus","Marital status","sel:marital"],["birthPlace","Place of birth"],["motherName","Mother's name"],["bloodType","Blood type","sel:blood"],["religion","Religion","sel:religion"],["personalEmail","Personal email","email"]]],
  ["Address", "pinmap", [["registeredAddress","Registered address (as on KTP)","area"],["currentAddress","Current address","area"]]],
  ["Identity", "shield", [["ktpNo","KTP No."],["passportNo","Passport No."]]],
  ["Emergency contact", "alert", [["emName","Name"],["emPhone","Contact No.","tel"],["emRelation","Relation","list:rel"]]],
  ["Last education", "brief", [["eduLevel","Level","sel:edu"],["eduInstitution","Institution"],["eduMajor","Major"],["eduGpa","GPA"]]]];
const PD_KEYS = PD.flatMap(g => g[2].map(f => f[0]));
const PD_FILES = [["ktp","KTP"],["passport","Passport"]];
/* personal data columns of the employee import template (optional; the scans are uploaded on the profile) */
const PD_TPL = [["maritalStatus","Marital Status","Single, Married, Divorced or Widowed"],["birthPlace","Place of Birth",""],["motherName","Mother's Name",""],
  ["bloodType","Blood Type","A, B, AB or O"],["religion","Religion",PD_OPT.religion.join(", ")],["personalEmail","Personal Email",""],
  ["registeredAddress","Registered Address (KTP)","Address as written on the KTP"],["currentAddress","Current Address","Where they live now"],
  ["ktpNo","KTP No.","16 digits — format the column as Text so Excel keeps all digits"],["passportNo","Passport No.",""],
  ["emName","Emergency Contact Name",""],["emPhone","Emergency Contact No.",""],["emRelation","Emergency Contact Relation","e.g. Spouse, Parent, Sibling"],
  ["eduLevel","Education Level",PD_OPT.edu.join(", ")],["eduInstitution","Education Institution",""],["eduMajor","Education Major",""],["eduGpa","Education GPA","0–4, e.g. 3.45"]];
/* the old single address field becomes the registered address until it is filled in */
const pdVal = (e, x, k) => k === "registeredAddress" ? (x?.registeredAddress ?? (e.address || "")) : (x?.[k] || "");
function pPersonal(e){
  if(!canPersonal(e.id)) return "";
  const x = personalOf(e.id), filled = PD_KEYS.filter(k => pdVal(e, x, k)).length, files = x?.files || {};
  const show = (k, v) => k === "personalEmail" && v ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : v ? esc(v).replace(/\n/g, "<br>") : `<span class="muted">—</span>`;
  return `<div class="note">${ic("shield")}<div style="flex:1">Only HRD and ${e.id === S.me ? "you" : esc(first(e.id))} can see this page. ${filled}/${PD_KEYS.length} fields filled${x?.updatedAt ? ` · last updated ${fmt(x.updatedAt.slice(0,10))} by ${esc(nm(x.updatedBy))}` : ""}.</div>
      <button class="btn sm pri" type="button" data-act="pd-edit" data-id="${e.id}">${ic("edit")}${filled ? "Edit" : "Fill in"}</button></div>
    <div class="grid two">${PD.map(([title, icon, fields]) => `<section class="card"><div class="card-h"><span class="tile c3">${ic(icon)}</span><h2>${title}</h2></div><div class="card-b kv">
      ${fields.map(([k, l]) => `<div><span>${esc(l)}</span>${show(k, pdVal(e, x, k))}</div>`).join("")}
      ${title === "Identity" ? PD_FILES.map(([k, l]) => { const f = files[k]; return `<div><span>${l} scan</span><div class="row" style="gap:6px;flex-wrap:wrap">${f ? `<button class="btn sm" type="button" data-act="pd-view" data-id="${e.id}" data-v="${k}">${ic("doc")}View</button><span class="small muted">${esc(f.name || "")} · ${fmt((f.at || "").slice(0,10))}</span>` : `<span class="muted">Not uploaded</span>`}
          <label class="btn sm">${ic("upload")}${f ? "Replace" : "Upload"}<input type="file" accept="image/*,application/pdf" data-pdfile="${k}" data-id="${e.id}" hidden></label>${f ? `<button class="btn sm link" type="button" data-act="pd-file-del" data-id="${e.id}" data-v="${k}">${S.ui.pdDel === e.id + k ? "Tap again to remove" : "Remove"}</button>` : ""}</div></div>`; }).join("") : ""}</div></section>`).join("")}</div>`;
}
function mPersonal(){
  const id = S.modal.id, e = emp(id), x = personalOf(id), k = "pd-" + id;
  const field = ([n, l, t = "text"]) => { const v = dv(k, n, pdVal(e, x, n));
    if(t.startsWith("sel:")) return `<label class="f"><span>${esc(l)}</span><select name="${n}"><option value="">—</option>${[...new Set(PD_OPT[t.slice(4)].concat(v ? [v] : []))].map(o => `<option ${v===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>`;
    if(t.startsWith("list:")) return `<label class="f"><span>${esc(l)}</span><input type="text" name="${n}" list="dl-${n}" value="${esc(v)}"><datalist id="dl-${n}">${PD_OPT[t.slice(5)].map(o => `<option value="${esc(o)}">`).join("")}</datalist></label>`;
    if(t === "area") return `<label class="f full"><span>${esc(l)}</span><textarea name="${n}" rows="2">${esc(v)}</textarea></label>`;
    return `<label class="f"><span>${esc(l)}</span><input type="${t}" name="${n}" value="${esc(v)}" ${n === "ktpNo" ? 'inputmode="numeric" maxlength="16"' : n === "eduGpa" ? 'inputmode="decimal" maxlength="5" placeholder="3.45"' : ""}></label>`; };
  return `<form data-draft="${k}" data-submit="pd" data-id="${id}" novalidate><div class="md-h"><span class="tile c3">${ic("user")}</span><h2>Personal data · ${esc(e.name)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><p class="small muted" style="margin:0">All fields are optional — fill in what you have now and the rest later. Only HRD and ${id === S.me ? "you" : esc(first(id))} can see this data. The KTP / passport scans are uploaded on the Personal Data page.</p>
    ${PD.map(([title, , fields]) => `<div><h3 class="sub">${title}</h3><div class="fields">${fields.map(field).join("")}</div></div>`).join("")}
    ${S.ui.pdErr ? `<ul class="errs"><li>${esc(S.ui.pdErr)}</li></ul>` : ""}</div>
  <div class="md-f"><span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save</button></div></form>`;
}
async function savePersonal(id){
  if(!canPersonal(id)) return;
  const e = emp(id), x0 = personalOf(id), k = "pd-" + id, x = Object.assign({id, empId:id}, x0 || {});
  for(const n of PD_KEYS) x[n] = String(dv(k, n, pdVal(e, x0, n)) || "").trim();
  if(x.ktpNo && !/^\d{16}$/.test(x.ktpNo)){ S.ui.pdErr = "KTP No. has 16 digits."; renderModal(); return; }
  if(x.personalEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.personalEmail)){ S.ui.pdErr = "The personal email doesn't look right."; renderModal(); return; }
  if(x.eduGpa){ x.eduGpa = x.eduGpa.replace(",", "."); if(!/^\d(\.\d{1,2})?$/.test(x.eduGpa) || Number(x.eduGpa) > 4){ S.ui.pdErr = "GPA is a number from 0 to 4, e.g. 3.45."; renderModal(); return; } }
  x.updatedAt = new Date().toISOString(); x.updatedBy = S.me; S.ui.pdErr = ""; S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("personal", x); audit("personal_data_saved", `${e.empNo} ${e.name}`, ""); }, "Personal data saved.");
}
const pdPath = (id, kind) => `personalfiles/${id}~${kind}`;
async function pdUpload(id, kind, file){
  if(!canPersonal(id) || !file) return;
  let data;
  try {
    if(/^image\//.test(file.type)){ data = await imageToDataURL(file, {maxW:1800, maxH:1800}); }
    else if(file.type === "application/pdf"){ data = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); }); }
    else { toast("Upload a photo (JPG, PNG) or a PDF."); render(); return; }
  } catch(e){ toast("This file couldn't be read."); render(); return; }
  if(data.length > 850000){ toast("The file is too large (max. about 600 KB). Take a photo of the card instead, or scan it smaller."); render(); return; }
  const at = new Date().toISOString(), doc = {id:`${id}~${kind}`, empId:id, kind, name:file.name.slice(0, 80), type:file.type, data, at, by:S.me};
  const x = Object.assign({id, empId:id}, personalOf(id) || {}); x.files = Object.assign({}, x.files || {}, {[kind]:{name:doc.name, type:doc.type, at, size:data.length}}); x.updatedAt = at; x.updatedBy = S.me;
  await run(async () => { if(S.mode === "db") await withRetry(() => S.db.doc(pdPath(id, kind)).set(doc)); else localPut("personalfiles", doc);
    await store.put("personal", x); audit("personal_file_uploaded", nm(id), kind); }, `${kind === "ktp" ? "KTP" : "Passport"} uploaded.`);
}
async function pdView(id, kind){
  let d = null;
  try { d = S.mode === "db" ? (await S.db.doc(pdPath(id, kind)).get()).data() : (S.R.personalfiles || []).find(x => x.id === `${id}~${kind}`); } catch(e){}
  if(!d?.data){ toast("The file couldn't be loaded."); return; }
  const bin = atob(d.data.split(",")[1] || ""), u8 = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  if(S.ui.pdUrl) URL.revokeObjectURL(S.ui.pdUrl); S.ui.pdUrl = URL.createObjectURL(new Blob([u8], {type:d.type || "application/octet-stream"}));
  S.modal = {kind:"pdview", id, file:kind, type:d.type, name:d.name}; renderModal();
}
function mPdView(){
  const m = S.modal, u = S.ui.pdUrl, img = /^image\//.test(m.type || "");
  return `<div class="md-h"><span class="tile c3">${ic("shield")}</span><h2>${m.file === "ktp" ? "KTP" : "Passport"} · ${esc(nm(m.id))}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b">${img ? `<img src="${esc(u)}" alt="${m.file === "ktp" ? "KTP" : "Passport"} scan" style="max-width:100%;border-radius:10px;display:block;margin:auto">` : `<iframe src="${esc(u)}" title="Document" style="width:100%;height:65vh;border:1px solid var(--line);border-radius:10px"></iframe>`}</div>
  <div class="md-f"><span style="flex:1"></span><a class="btn" href="${esc(u)}" download="${esc(m.name || m.file)}">${ic("download")}Download</a><button class="btn pri" type="button" data-act="close">Close</button></div>`;
}
async function pdFileDel(id, kind){
  if(!canPersonal(id)) return;
  if(S.ui.pdDel !== id + kind){ S.ui.pdDel = id + kind; render(); return; } S.ui.pdDel = "";
  const x = Object.assign({}, personalOf(id) || {id, empId:id}); x.files = Object.assign({}, x.files || {}); delete x.files[kind]; x.updatedAt = new Date().toISOString(); x.updatedBy = S.me;
  await run(async () => { if(S.mode === "db") await withRetry(() => S.db.doc(pdPath(id, kind)).delete()); else S.R.personalfiles = (S.R.personalfiles || []).filter(f => f.id !== `${id}~${kind}`);
    await store.put("personal", x); audit("personal_file_removed", nm(id), kind); }, "File removed.");
}
function pOverview(e){
  const priv = canSeePrivate(e.id);
  return `${securityCard(e)}${faceCard(e)}<div class="grid two"><section class="card"><div class="card-h"><h2>Employment</h2></div><div class="card-b kv">
    <div><span>Employee ID</span>${esc(e.empNo)}</div>${e.nickname ? `<div><span>Nickname</span>${esc(e.nickname)}</div>` : ""}<div><span>Position</span>${esc(e.position)}</div>
    <div><span>Direct supervisor</span>${e.supervisorId?`<button class="btn link" type="button" data-act="open-emp" data-id="${e.supervisorId}">${esc(nm(e.supervisorId))}</button>`:"—"}</div>
    <div><span>Join date</span>${fmt(e.joinDate)}</div><div><span>Length of service</span>${tenure(e.joinDate)}</div>
    <div><span>Division</span>${esc(e.division||"—")}</div><div><span>Office</span>${esc(e.office||"—")}</div><div><span>Public holidays</span>${HCAL[holCal(e)]} (${holCal(e)})</div>
    <div><span>Job level</span>${esc(jobOf(e))}${e.role==="hrd"?" · HRD admin":""}</div><div><span>Team size</span>${reports(e.id).length} direct report(s)</div></div></section>
  <section class="card"><div class="card-h"><h2>Contact</h2></div><div class="card-b kv">
    <div><span>Email</span>${esc(e.email||"—")}</div><div><span>Phone</span>${esc(e.phone||"—")}</div>
    ${priv?`<div><span>Gender</span>${e.gender==="F"?"Female":e.gender==="M"?"Male":"—"}</div><div><span>Date of birth</span>${fmt(e.birthDate)}</div>`:""}
    ${e.status==="Resigned"?`<div><span>Last working day</span>${fmt(e.exitDate)}</div>${priv?`<div><span>Exit reason</span>${esc(e.exitReason||"—")}</div>`:""}`:""}</div></section></div>
  ${bpjsCard(e)}
  ${reports(e.id).length ? `<section class="card"><div class="card-h"><h2>Team</h2></div><div class="list">${reports(e.id).map(x => `<button class="li res" type="button" data-act="open-emp" data-id="${x.id}" style="border-top:1px solid var(--line)">${who(x.id, x.position)}</button>`).join("")}</div></section>` : ""}`;
}
function pContract(e){
  const cs = contractState(e.contract), c = e.contract || {};
  const hist = [...(e.contracts||[])].sort((a,b) => (b.start||"").localeCompare(a.start||""));
  const rems = S.D.reminders.filter(r => r.empId === e.id && !r.done).concat(autoReminders().filter(r => r.empId === e.id));
  return `<div class="grid split"><section class="card"><div class="card-h"><h2>Current contract</h2><span class="pill p-${cs.k}">${esc(cs.t)}</span>
      ${isHR() && e.contract ? `<button class="btn sm" type="button" data-act="contract-edit" data-id="${e.id}">${ic("edit")}Edit</button>` : ""}${isHR() ? `<button class="btn sm" type="button" data-act="contract-new" data-id="${e.id}">${ic("plus")}New / renew</button>` : ""}</div>
    <div class="card-b kv"><div><span>Type</span>${esc(c.type||"—")}</div><div><span>Start</span>${fmt(c.start)}</div><div><span>End</span>${c.end?fmt(c.end):"Permanent (PKWTT)"}</div>
      ${c.end ? `<div><span>Remaining</span>${cs.d >= 0 ? `${cs.d} days` : "Expired"}</div>` : ""}
      ${c.prob ? `<div><span>Probation</span>${c.prob} month${c.prob > 1 ? "s" : ""} · ${c.probDone ? `confirmed ${fmt(c.probDone)}` : `until ${fmt(c.probEnd)}`}</div>` : ""}</div>
    ${inProb(e) && isHR() ? `<div class="card-b row" style="padding-top:0"><button class="btn sm pri" type="button" data-act="prob-confirm" data-id="${e.id}">${ic("check")}Confirm probation passed</button><span class="small muted">Sets the status to Active and adds the leave quota of this contract. Done automatically when HR signs off a Final review with “Confirm appointment”.</span></div>` : ""}
    <div class="card-h" style="border-top:1px solid var(--line)"><h2>Contract history</h2></div>
    <div class="tw"><table class="t rt"><thead><tr><th>Type</th><th>Start</th><th>End</th></tr></thead><tbody>${hist.map(h => `<tr><td data-l="Type"><b style="font-weight:600">${esc(h.type)}</b>${h.prob ? ` <span class="small muted">· ${h.prob} mo. probation</span>` : ""}</td><td data-l="Start">${fmt(h.start)}</td><td data-l="End">${h.end?fmt(h.end):"—"}</td></tr>`).join("")}</tbody></table></div></section>
  ${pSalaryCard(e)}
  <section class="card"><div class="card-h"><h2>Reminders</h2>${isHR()?`<button class="btn sm" type="button" data-act="rem-new" data-emp="${e.id}">${ic("plus")}Add</button>`:""}</div>${reminderList(rems)}</section></div>`;
}
/* 4.42: salary on the profile (Contract tab) — HRD, Finance and the GM see it (never their own); HRD can update it directly */
function pSalaryCard(e){
  if(!seeSalary() || e.id === (S.realEmpId || S.me)) return "";
  const cur = salaryAt(e.id, today()), hist = salHist(e.id).slice().reverse(), k = "salp-" + e.id, edit = S.ui.salEdit === e.id && isHR();
  const src = x => ({contract:"Contract", raise:"Salary review", upload:"Upload", manual:"Updated on profile"})[x.source] || x.source || "";
  return `<section class="card"><div class="card-h"><h2>Salary</h2><span class="tag">Confidential</span>${isHR() && !edit ? `<button class="btn sm" type="button" data-act="salp-edit" data-id="${e.id}">${ic("edit")}Update salary</button>` : ""}</div>
    <div class="card-b kv"><div><span>Basic salary</span>${cur ? rp(cur.basic) : "—"}</div><div><span>Transport + phone</span>${cur ? rp(cur.transport) : "—"}</div><div><span>Since</span>${cur ? fmt(cur.from) : "—"}</div></div>
    ${edit ? `<form class="card-b stack" data-draft="${k}" data-submit="noop" style="border-top:1px solid var(--line)"><div class="fields">
      <label class="f"><span>Basic salary (Rp)</span><input type="text" inputmode="numeric" name="basic" value="${esc(dv(k,"basic", cur?.basic ?? ""))}"></label>
      <label class="f"><span>Transport + phone (Rp)</span><input type="text" inputmode="numeric" name="transport" value="${esc(dv(k,"transport", cur?.transport ?? ""))}"></label>
      <label class="f"><span>Effective from</span><input type="date" name="from" value="${esc(dv(k,"from", today()))}"></label></div>
      <label class="f"><span>Note (optional)</span><input type="text" name="note" maxlength="200" value="${esc(dv(k,"note",""))}" placeholder="e.g. correction of the uploaded amount"></label>
      <p class="small muted" style="margin:0">Payroll uses the salary valid at the end of each month. Raises normally go through the salary review; use this for corrections and agreed changes.</p>
      <div class="row"><button class="btn pri" type="button" data-act="salp-save" data-id="${e.id}">${ic("check")}Save salary</button><button class="btn" type="button" data-act="salp-x">Cancel</button></div></form>` : ""}
    ${hist.length ? `<div class="tw"><table class="t rt"><thead><tr><th>From</th><th class="r">Basic</th><th class="r">Transport + phone</th><th>Source</th></tr></thead><tbody>${hist.map(x => `<tr><td data-l="From">${fmt(x.from)}</td><td data-l="Basic" class="r num">${rp(x.basic)}</td><td data-l="Transport + phone" class="r num">${rp(x.transport)}</td><td data-l="Source" class="small muted">${esc(src(x))}${x.note ? ` · ${esc(x.note)}` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<div class="card-b"><p class="small muted" style="margin:0">No salary recorded yet.</p></div>`}</section>`;
}
async function salpSave(id){
  if(!isHR() || id === (S.realEmpId || S.me)) return; const k = "salp-" + id, basic = rpIn(dv(k,"basic","")), transport = rpIn(dv(k,"transport","")), from = dv(k,"from", today());
  if(!basic){ toast("Fill in the basic salary."); return; } if(!/^\d{4}-\d{2}-\d{2}$/.test(from)){ toast("Pick the effective date."); return; }
  const note = String(dv(k,"note","") || "").trim().slice(0, 200), by = S.realEmpId || S.me;
  const ok = await run(async () => { await salaryAdd(id, Object.assign({id:uid("s"), from, basic, transport, source:"manual", by, at:new Date().toISOString()}, note ? {note} : {})); audit("salary_update", emp(id)?.name || id, `from ${from}`); }, "Salary updated.");
  if(ok){ S.ui.salEdit = null; delete S.drafts[k]; } render();
}
function pHistory(e){
  const canAdd = isHR() || e.supervisorId === S.me;
  const notes = [...(e.notes||[])].sort((a,b) => b.date.localeCompare(a.date));
  const fk = "note-"+e.id;
  return `<div class="grid split"><section class="card"><div class="card-h"><h2>Timeline</h2><span class="tag">${notes.length} entries</span></div>
    ${notes.length ? `<ul class="tl">${notes.map(n => `<li class="k-${esc(n.kind)}"><div class="meta"><span class="tag">${esc(n.kind)}</span><span>${fmt(n.date)}</span><span>by ${esc(nm(n.by))}</span></div><p>${esc(n.text)}</p></li>`).join("")}</ul>`
      : `<div class="empty"><b>No history yet</b>Training notes, achievements and HR sessions will be recorded here.</div>`}</section>
  ${canAdd ? `<form class="card sticky" data-draft="${fk}" data-submit="note" data-id="${e.id}"><div class="card-h"><h2>Add entry</h2></div><div class="card-b stack">
    <div class="fields"><label class="f"><span>Category</span><select name="kind">${NOTE_KINDS.map(k => `<option ${dv(fk,"kind","Training")===k?"selected":""}>${k}</option>`).join("")}</select></label>
      <label class="f"><span>Date</span><input type="date" name="date" value="${esc(dv(fk,"date",today()))}"></label></div>
    <label class="f"><span>Note</span><textarea name="text" placeholder="e.g. Completed customer service training, score 90/100.">${esc(dv(fk,"text",""))}</textarea><small>Visible to ${esc(first(e.id))}, their supervisor, HRD and the General Manager.</small></label>
    <div class="row end"><button class="btn pri" type="submit">Save entry</button></div></div></form>` : ""}</div>`;
}
function pLeave(e){
  const list = S.D.requests.filter(r => r.empId === e.id).sort((a,b) => b.start.localeCompare(a.start));
  const t0 = today(), cbName = d => (cfg().holidays || []).find(h => h.date === d && cbMode(h) === "deduct" && hApplies(h, e))?.name || "Cuti bersama";
  const cbLog = LT().annual?.track ? cbDays(e, "0000-01-01", `${t0.slice(0,4)}-12-31`).map(d => ({date:d, type:"annual", delta:-1, reason:`${cbName(d)} — cuti bersama${d > t0 ? " (coming, reserved)" : ""}`, cb:true})) : [];
  const types = typesFor(e), log = [...(e.quotaLog||[]), ...cbLog].sort((a,b) => b.date.localeCompare(a.date) || 0), hr = isHR();
  return `<section class="card"><div class="card-h"><span class="tile c1" style="width:38px;height:38px">${ic("chart")}</span><h2>Leave quota</h2>
      ${hr ? `<button class="btn sm pri" type="button" data-act="quota-adj" data-id="${e.id}">${ic("edit")}Adjust quota</button>` : `<span class="tag">Managed by HRD · view only</span>`}</div>
    <div class="tw"><table class="t rt"><thead><tr><th>Leave type</th><th class="r">Granted</th><th class="r">Used</th><th class="r">Pending</th><th class="r">Available</th><th class="r">Times used</th>${hr?"<th></th>":""}</tr></thead><tbody>
      ${types.map(([k,t]) => { const b = balance(e.id, k); return `<tr><td class="wide"><b style="font-weight:600">${esc(t.name)}</b>${t.track?"":` <span class="tag">No limit</span>`}</td>
        <td data-l="Granted" class="r num">${t.track?b.granted:"—"}</td><td data-l="Used" class="r num">${b.used}</td><td data-l="Pending" class="r num">${b.pend}</td>
        <td data-l="Available" class="r num"><b style="font-size:1.05rem;${t.track && b.avail<=0?"color:var(--bad)":""}">${t.track?b.avail:"∞"}</b></td>
        <td data-l="Times used" class="r num">${Number(t.maxUses) > 0 ? `${usesOf(e.id, k)} / ${t.maxUses}${hr ? `<label class="small muted" style="display:block;white-space:nowrap">before HRM <input type="number" min="0" max="20" data-uses="${e.id}:${k}" value="${Number(e.leaveUsesPrior?.[k]) || 0}" style="width:56px;min-height:28px;padding:2px 6px"></label>` : ""}` : `<span class="muted">—</span>`}</td>
        ${hr?`<td class="r">${t.track?`<button class="btn link" type="button" data-act="quota-adj" data-id="${e.id}" data-v="${k}">Adjust</button>`:""}</td>`:""}</tr>`; }).join("")}
    </tbody></table></div></section>
  <div class="grid split"><section class="card"><div class="card-h"><h2>Quota history</h2><span class="tag">${log.length}</span></div>
    ${log.length ? `<div class="tw"><table class="t rt"><thead><tr><th>Date</th><th>Leave type</th><th class="r">Change</th><th>Reason</th><th>By</th></tr></thead><tbody>${log.map(x => `<tr>
      <td data-l="Date">${fmt(x.date)}</td><td data-l="Type">${esc(LT()[x.type]?.name||x.type)}</td><td data-l="Change" class="r num"><b class="${x.delta<0?"down":"up"}">${x.delta>0?"+":""}${x.delta}</b></td>
      <td data-l="Reason" class="wide" style="white-space:normal">${esc(x.reason)}</td><td data-l="By">${x.cb ? `<span class="small muted">Government decree</span>` : esc(x.by ? nm(x.by) : "System")}</td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty"><b>No quota granted yet</b>${hr ? "Use “Adjust quota”, or quota is added automatically when a contract is created or renewed." : "HRD will add your leave quota."}</div>`}</section>
  <section class="card"><div class="card-h"><h2>Requests</h2></div>${reqTable(list, {noEmp:true, empty:"No leave or WFH requests yet."})}</section></div>`;
}
function mQuota(){
  const e = emp(S.modal.id), k = "qa-"+e.id, types = typesFor(e).filter(([x,t]) => t.track), type = dv(k,"type", S.modal.type || types[0]?.[0]);
  const b = balance(e.id, type), mode = dv(k,"mode","add"), amt = Number(dv(k,"amount","")) || 0;
  const delta = mode === "add" ? amt : mode === "deduct" ? -amt : amt - b.avail;
  return `<form data-draft="${k}" data-submit="quota" novalidate><div class="md-h">${av(e.id)}<h2>Adjust leave quota<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(e.name)} · ${esc(e.empNo)}</span></h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields">
    <label class="f"><span>Leave type</span><select name="type">${types.map(([x,t]) => `<option value="${x}" ${type===x?"selected":""}>${esc(t.name)}</option>`).join("")}</select></label>
    <label class="f"><span>Action</span><select name="mode"><option value="add" ${mode==="add"?"selected":""}>Add days</option><option value="deduct" ${mode==="deduct"?"selected":""}>Deduct days</option><option value="set" ${mode==="set"?"selected":""}>Set available to</option></select></label>
    <label class="f"><span>Days</span><input type="number" name="amount" min="0" max="365" step="0.5" value="${esc(dv(k,"amount",""))}"></label>
    <label class="f full"><span>Reason</span><input type="text" name="reason" value="${esc(dv(k,"reason",""))}" placeholder="e.g. Carry-over from 2025, correction, compensation day"></label></div>
    <div class="note">${ic("info")}<div>Now: <b class="num">${b.avail}</b> available (${b.granted} granted, ${b.used} used, ${b.pend} pending). After saving: <b class="num">${b.avail + delta}</b> available${delta?` (${delta>0?"+":""}${delta})`:""}.</div></div>
    ${S.ui.qErr ? `<ul class="errs"><li>${esc(S.ui.qErr)}</li></ul>` : ""}</div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save adjustment</button></div></form>`;
}
async function saveQuota(){
  if(staleRev(S.modal.id)) return;
  const e0 = emp(S.modal.id), k = "qa-"+e0.id, types = typesFor(e0).filter(([x,t]) => t.track), type = dv(k,"type", S.modal.type || types[0]?.[0]);
  const b = balance(e0.id, type), mode = dv(k,"mode","add"), amt = Number(dv(k,"amount","")), reason = (dv(k,"reason","")||"").trim();
  if(!(amt >= 0) || dv(k,"amount","") === ""){ S.ui.qErr = "Enter the number of days."; renderModal(); return; }
  if(!reason){ S.ui.qErr = "Write a reason so the change is traceable."; renderModal(); return; }
  const delta = mode === "add" ? amt : mode === "deduct" ? -amt : amt - b.avail;
  if(!delta){ S.ui.qErr = "This doesn't change the balance."; renderModal(); return; }
  const e = clone(e0); e.quotaLog = (e.quotaLog||[]).concat([{id:uid("g"), date:today(), type, delta, reason, by:S.me}]);
  S.ui.qErr = ""; S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("employees", e); audit("quota_adjusted", `${e.empNo} ${e.name}`, `${LT()[type].name} ${delta>0?"+":""}${delta} — ${reason}`); await notify(e.id, `Your ${LT()[type].name} quota changed (${delta>0?"+":""}${delta})`, `${reason} · by ${nm(S.me)}`, "profile", e.id, "quota",
    {heading:`Your ${LT()[type].name} balance was updated`, intro:`HR adjusted your leave quota.`, rows:[["Leave type", LT()[type].name], ["Change", `${delta>0?"+":""}${delta} day(s)`], ["Available now", `${balance(e.id, type).avail} day(s)`], ["Reason", reason], ["By", nm(S.me)]], cta:{label:"See my leave balance", go:"profile", ref:e.id}}); }, `${LT()[type].name} quota updated for ${e.name}.`);
}
function pPerformance(e){
  const list = S.D.reviews.filter(r => r.empId === e.id).sort((a,b) => b.submittedAt.localeCompare(a.submittedAt));
  const open = S.D.tasks.filter(t => t.status === "open" && t.memberIds.includes(e.id) && !t.done.includes(e.id));
  return `<div class="note">${ic("info")}<div>Performance reviews are private: visible only to ${esc(first(e.id))}, their supervisor, HRD and the General Manager.</div></div>
  ${apProfile(e)}
  ${open.map(t => `<div class="note warn">${ic("clock")}<div><b>${esc(t.title)}</b> is in progress with ${esc(nm(t.supervisorId))}, due ${fmt(t.due)}.${t.supervisorId === S.me ? ` <button class="btn link" type="button" data-act="review-open" data-task="${t.id}" data-emp="${e.id}">Write it now</button>` : ""}</div></div>`).join("")}
  ${list.length ? list.map(rv => reviewCard(rv)).join("") : apAll().some(a => a.empId === e.id) ? "" : `<section class="card"><div class="empty"><b>No reviews yet</b>Probation and performance reviews appear here once they're scheduled.</div></section>`}`;
}
function reviewCard(rv){
  const crit = Object.entries(rv.scores||{});
  return `<section class="card"><div class="card-h"><span class="tile c4" style="width:40px;height:40px">${ic("star")}</span><h2>${esc(rv.period)} review<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">by ${esc(nm(rv.reviewerId))} · ${fmt(rv.submittedAt.slice(0,10))}</span></h2>
    <div style="text-align:right"><div class="big" style="font-size:2rem">${Number(rv.overall).toFixed(1)}</div><span class="small muted">out of 5</span></div></div>
    <div class="card-b grid two"><div class="bars">${crit.map(([k,v]) => `<div><span>${esc(k)}</span><i><b style="width:${v/5*100}%"></b></i><span class="num">${v}</span></div>`).join("")}</div>
      <div class="kv" style="grid-template-columns:1fr"><div><span>Recommendation</span><span class="pill p-info">${esc(rv.recommendation)}</span></div><div><span>Strengths</span>${esc(rv.strengths||"—")}</div><div><span>Areas to improve</span>${esc(rv.improvements||"—")}</div><div><span>Goals for next period</span>${esc(rv.goals||"—")}</div></div></div></section>`;
}

/* ---------- reviews ---------- */
function vReviews(){
  const P = apPage();
  const head = `<div class="page-h"><div><h1>Performance & Probation Reviews</h1><p>Probation reviews (initial, mid, final), the salary increase review and the contract renewal review are scheduled automatically and assigned to each person's supervisor. Every review is delivered in a 1:1 session.</p></div>${isHR() ? `<button class="btn" type="button" data-act="task-new">${ic("plus")}Ad-hoc review task</button>` : ""}</div>`;
  const tabs = `<div class="tabs" role="tablist" style="padding:0 14px">${P.tabs.map(([k,l]) => `<button type="button" role="tab" data-act="aptab" data-v="${k}" aria-selected="${P.tab===k}">${l}</button>`).join("")}</div>`;
  if(P.tab !== "tasks") return head + `<section class="card">${tabs}${P.body}</section>`;
  return head + `<section class="card">${tabs}</section>` + vReviewTasks();
}
function vReviewTasks(){
  const m = me(), mine = S.D.tasks.filter(t => t.supervisorId === m.id).sort((a,b) => (a.status==="open"?0:1)-(b.status==="open"?0:1) || a.due.localeCompare(b.due));
  const all = [...S.D.tasks].sort((a,b) => b.createdAt.localeCompare(a.createdAt));
  const taskRow = (t, manage) => `<section class="card"><div class="card-h"><span class="tile c4" style="width:40px;height:40px">${ic("star")}</span><h2>${esc(t.title)}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(t.period)} · ${manage?`Supervisor ${esc(nm(t.supervisorId))} · `:`Assigned by ${esc(nm(t.createdBy))} · `}due ${fmt(t.due)}</span></h2>
      <span class="pill ${t.status==="done"?"p-approved":diffDays(today(),t.due)<0?"p-rejected":"p-pending"}">${t.status==="done"?"Completed":diffDays(today(),t.due)<0?"Overdue":"Open"} · ${t.done.length}/${t.memberIds.length}</span>
      ${manage ? `<span class="tag" title="Email notification">${ic("mail")} ${t.email==="sent"?"Email sent":t.email==="failed"?"Email failed":"In-app only"}</span>` : ""}</div>
    ${t.message ? `<div class="card-b" style="padding-bottom:0"><p class="muted">“${esc(t.message)}”</p></div>` : ""}
    <div class="list" style="margin-top:8px">${t.memberIds.map(id => { const done = t.done.includes(id), rv = S.D.reviews.find(r => r.taskId === t.id && r.empId === id);
      if(!done && pendingReview(t.id, id)) return `<div class="li">${who(id, emp(id)?.position)}<span class="grow"></span><span class="pill p-info">Submitted · HR processing</span></div>`;
      return `<div class="li">${who(id, emp(id)?.position)}<span class="grow"></span>${done ? `<span class="pill p-approved">Submitted${rv?` · ${Number(rv.overall).toFixed(1)}`:""}</span>${canSeePrivate(id)?`<button class="btn sm" type="button" data-act="open-emp" data-id="${id}" data-tab="performance">View</button>`:""}` :
        t.supervisorId === S.me ? `<button class="btn sm pri" type="button" data-act="review-open" data-task="${t.id}" data-emp="${id}">Write review</button>` : `<span class="pill p-pending">Waiting</span>`}</div>`; }).join("")}</div></section>`;
  return `<p class="muted">${isHR() ? "One-off reviews outside the automatic programs (e.g. quarterly). The finished review is saved to the employee's profile." : "Review tasks assigned to you by HRD."}</p>
  ${mine.length ? `<h2>Assigned to me</h2>${mine.map(t => taskRow(t, false)).join("")}` : (!isMgmt() ? `<section class="card"><div class="empty"><b>No review tasks</b>HRD will assign performance reviews for your team here.</div></section>` : "")}
  ${isMgmt() ? `<h2>All review tasks</h2>${all.length ? all.map(t => taskRow(t, true)).join("") : `<section class="card"><div class="empty"><b>No review tasks yet</b>Assign the first one to a supervisor.</div></section>`}` : ""}`;
}
/* ad-hoc review tasks: choose the type first; title and period are suggested from it until the user edits them */
const TASK_KINDS = [["Quarterly","progress check for the quarter"],["Annual","full-year performance"],["Project","after a project or assignment"],["Probation","extra probation check (the 3 standard ones are automatic)"],["Contract renewal","extra renewal check (the standard one is automatic)"],["Other","anything else"]];
function taskVals(pre){
  const d = S.drafts.task || {}, kind = dv("task","kind",""), y = today().slice(0,4), q = Math.floor((Number(today().slice(5,7)) - 1) / 3) + 1;
  const autoP = {Quarterly:`Q${q} ${y}`, Annual:y, Probation:`Probation ${y}`, "Contract renewal":`Contract ${y}`}[kind] || "";
  const period = d._pEdited ? dv("task","period","") : autoP;
  const autoT = !kind ? "" : `${kind === "Other" ? "Performance review" : kind + " review"}${period ? " — " + period : ""}${pre ? " — " + pre.name : ""}`;
  return {kind, period, title: d._tEdited ? dv("task","title","") : autoT};
}
function mTask(){
  const k = "task", sups = E().filter(e => reports(e.id).length && e.status !== "Resigned");
  const pre = S.modal.emp ? emp(S.modal.emp) : null;
  const sid = dv(k,"supervisorId", pre?.supervisorId || sups[0]?.id || ""), team = reports(sid);
  const members = dv(k,"members", pre ? [pre.id] : team.map(e => e.id)).filter(id => team.some(x => x.id === id));
  const s = emp(sid), tv = taskVals(pre);
  return `<form data-draft="${k}" data-submit="task" novalidate><div class="md-h"><span class="tile c4">${ic("star")}</span><h2>Assign review task</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields">
    <label class="f full"><span>Review type</span><select name="kind" data-rerender="1"><option value="">— Choose the type of review —</option>${TASK_KINDS.map(([x, h]) => `<option value="${x}" ${tv.kind===x?"selected":""}>${x} — ${h}</option>`).join("")}</select></label>
    <label class="f full"><span>Title</span><input type="text" name="title" value="${esc(tv.title)}" placeholder="${tv.kind ? "" : "Filled in automatically after you choose the type"}"><small>Suggested from the type and period — you can change it.</small></label>
    <label class="f"><span>Period</span><input type="text" name="period" value="${esc(tv.period)}" placeholder="e.g. Q4 2026"></label>
    <label class="f"><span>Supervisor (reviewer)</span><select name="supervisorId" data-rerender="1">${sups.map(e => `<option value="${e.id}" ${sid===e.id?"selected":""}>${esc(e.name)} — ${esc(divOf(e))}</option>`).join("")}</select></label>
    <label class="f"><span>Due date</span><input type="date" name="due" value="${esc(dv(k,"due",addDays(today(),14)))}"></label></div>
    <fieldset class="f" style="border:0;padding:0;margin:0"><legend style="font-size:.8rem;font-weight:600;color:var(--ink2);margin-bottom:6px">Team members to review</legend>
      <div class="stack" style="gap:8px">${team.length ? team.map(e => `<label class="chk"><input type="checkbox" name="members" data-multi="1" value="${e.id}" ${members.includes(e.id)?"checked":""}><span>${esc(e.name)} <span class="muted">· ${esc(e.position)}${onProb(e)?" · probation":""}</span></span></label>`).join("") : `<span class="muted">This supervisor has no direct reports.</span>`}</div></fieldset>
    <label class="f"><span>Message to supervisor</span><textarea name="message" placeholder="e.g. Please focus on goals for next quarter.">${esc(dv(k,"message",""))}</textarea></label>
    <label class="chk"><input type="checkbox" name="email" ${dv(k,"email", !!cfg().email?.onTask)?"checked":""}><span>Also email ${esc(s?.name||"the supervisor")} at <b>${esc(s?.email||"no email on file")}</b>.</span></label>
    ${S.ui.taskErr ? `<ul class="errs"><li>${esc(S.ui.taskErr)}</li></ul>` : ""}
  </div><div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">${ic("star")}Assign task</button></div></form>`;
}
async function saveTask(){
  const k = "task", sups = E().filter(e => reports(e.id).length);
  const pre = S.modal.emp ? emp(S.modal.emp) : null, sid = dv(k,"supervisorId", pre?.supervisorId || sups[0]?.id), team = reports(sid);
  const members = dv(k,"members", pre ? [pre.id] : team.map(e => e.id)).filter(id => team.some(x => x.id === id));
  const tv = taskVals(pre);
  const t = {id:uid("t"), title:(tv.title||"").trim(), kind:tv.kind, period:(tv.period||"").trim(),
    supervisorId:sid, memberIds:members, done:[], due:dv(k,"due",addDays(today(),14)), message:(dv(k,"message","")||"").trim(), createdBy:S.me, createdAt:new Date().toISOString(), status:"open", email:"none"};
  if(!t.kind || !t.title || !t.period || !t.due){ S.ui.taskErr = "Choose the review type and fill in the title, period and due date."; render(); return; }
  if(!members.length){ S.ui.taskErr = "Select at least one team member to review."; render(); return; }
  const wantEmail = dv(k,"email", !!cfg().email?.onTask), s = emp(sid);
  S.ui.taskErr = ""; S.modal = null; delete S.drafts[k];
  const ok = await run(async () => { await store.put("tasks", t); audit("review_task_assigned", t.title, nm(sid)); await notify(sid, `New review task: ${t.title}`, `Assigned by ${nm(S.me)} · ${members.length} member(s) · due ${fmt(t.due)}`, "reviews", t.id, "review_task"); }, wantEmail ? "Task assigned. Sending email…" : `Task assigned to ${nm(sid)}.`);
  if(!ok || !wantEmail || mailPaused()) return;
  const res = await sendRich(s, {subject:`Performance review task: ${t.title}`, heading:"You have a performance review to complete",
    intro:`${nm(S.me)} (HRD) assigned you a performance review. Please score each team member and add your feedback before the due date.`,
    rows:[["Task", t.title], ["Period", t.period], ["Team members", members.map(nm).join(", ")], ["Due date", fmt(t.due)]], quote:t.message || "", tone:"info",
    cta:{label:"Start the review", go:"reviews", ref:t.id}});
  const t2 = Object.assign(clone(t), {email: res.ok ? "sent" : "failed"});
  await run(() => store.put("tasks", t2), res.ok ? `Email sent to ${s.email}.` : `Task saved, but the email wasn't sent: ${res.reason}`);
}
function mReview(){
  const t = S.D.tasks.find(x => x.id === S.modal.task), e = emp(S.modal.emp); if(!t || !e) return `<div class="md-b">Task not found.</div>`;
  const k = `rv-${t.id}-${e.id}`, crit = cfg().criteria || [];
  const scores = crit.map(c => Number(dv(k, "s:"+c, 0))), filled = scores.filter(Boolean), avg = filled.length ? filled.reduce((a,b)=>a+b,0)/filled.length : 0;
  const recs = onProb(e) || t.kind === "Probation" ? RECS : RECS.slice(0,3);
  return `<form data-draft="${k}" data-submit="review" novalidate><div class="md-h">${av(e.id)}<h2>${esc(e.name)}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(t.title)} · ${esc(t.period)}</span></h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b">
    <div class="note">${ic("info")}<div>Rate 1 (poor) to 5 (outstanding). The review is saved to ${esc(first(e.id))}'s profile and is visible only to them, you, HRD and the General Manager.</div></div>
    ${(e.notes||[]).length ? `<details><summary style="cursor:pointer;font-weight:600">History & training notes (${e.notes.length})</summary><ul class="tl" style="padding:8px 0 0">${[...e.notes].sort((a,b)=>b.date.localeCompare(a.date)).map(n => `<li class="k-${esc(n.kind)}"><div class="meta"><span class="tag">${esc(n.kind)}</span><span>${fmt(n.date)}</span></div><p>${esc(n.text)}</p></li>`).join("")}</ul></details>` : ""}
    <div>${crit.map((c,i) => `<div class="crit"><span style="font-weight:600">${esc(c)}</span><div class="score" role="radiogroup" aria-label="${esc(c)}">${[1,2,3,4,5].map(n => `<label><input type="radio" name="s:${esc(c)}" value="${n}" ${scores[i]===n?"checked":""}><span>${n}</span></label>`).join("")}</div></div>`).join("")}
      <div class="crit"><b>Overall score</b><span class="big" id="rv-avg" style="font-size:1.8rem">${avg ? avg.toFixed(1) : "—"}</span></div></div>
    <label class="f"><span>Recommendation</span><select name="recommendation">${recs.map(r => `<option ${dv(k,"recommendation",recs[1])===r?"selected":""}>${r}</option>`).join("")}</select></label>
    <label class="f"><span>Strengths</span><textarea name="strengths">${esc(dv(k,"strengths",""))}</textarea></label>
    <label class="f"><span>Areas to improve</span><textarea name="improvements">${esc(dv(k,"improvements",""))}</textarea></label>
    <label class="f"><span>Goals for next period</span><textarea name="goals">${esc(dv(k,"goals",""))}</textarea></label>
    ${S.ui.rvErr ? `<ul class="errs"><li>${esc(S.ui.rvErr)}</li></ul>` : ""}
  </div><div class="md-f"><button class="btn" type="button" data-act="close">Save as draft</button><button class="btn pri" type="submit">Submit review</button></div></form>`;
}
async function saveReview(){
  const t0 = S.D.tasks.find(x => x.id === S.modal.task), e = emp(S.modal.emp); if(!t0 || !e) return;
  const k = `rv-${t0.id}-${e.id}`, crit = cfg().criteria || [], scores = {};
  for(const c of crit){ const v = Number(dv(k,"s:"+c,0)); if(!v){ S.ui.rvErr = `Give a score for “${c}”.`; render(); return; } scores[c] = v; }
  if(!(dv(k,"strengths","")||"").trim() || !(dv(k,"improvements","")||"").trim()){ S.ui.rvErr = "Write the strengths and areas to improve."; render(); return; }
  const recs = onProb(e) || t0.kind === "Probation" ? RECS : RECS.slice(0,3);
  const vals = Object.values(scores), overall = Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*10)/10;
  const rv = {id:uid("v"), taskId:t0.id, empId:e.id, reviewerId:S.me, period:t0.period, scores, overall, recommendation:dv(k,"recommendation",recs[1]),
    strengths:dv(k,"strengths","").trim(), improvements:dv(k,"improvements","").trim(), goals:(dv(k,"goals","")||"").trim(), submittedAt:new Date().toISOString()};
  const t = clone(t0); if(!t.done.includes(e.id)) t.done.push(e.id); if(t.done.length >= t.memberIds.length) t.status = "done";
  S.ui.rvErr = ""; S.modal = null; delete S.drafts[k];
  if(dbOn() && !S.canEdit){ await run(() => submitItem("review", {taskId:t0.id, empId:e.id, scores, overall, recommendation:rv.recommendation, strengths:rv.strengths, improvements:rv.improvements, goals:rv.goals}), `Review for ${e.name} submitted. It appears on the profile as soon as HR's app processes it.`); return; }
  await run(async () => {
    await store.put("reviews", rv); await store.put("tasks", t); audit("review_submitted", e.name, t.title);
    await notify(t.createdBy, `Review submitted: ${e.name}`, `${t.period} · by ${nm(S.me)}`, "reviews", t.id, "review_submitted",
      {intro:`${nm(S.me)} submitted the ${t.period} performance review for ${e.name}.`, rows:[["Task", t.title], ["Overall score", String(rv.overall)], ["Progress", `${t.done.length} of ${t.memberIds.length} reviewed`]]});
    await notify(e.id, `Your ${t.period} performance review is available`, `Reviewed by ${nm(S.me)}`, "profile", e.id, "review_ready",
      {intro:`Your ${t.period} performance review by ${nm(S.me)} is ready. You can read the scores and feedback on your profile under Performance.`, rows:[["Period", t.period], ["Reviewer", nm(S.me)]], cta:{label:"Read my review", go:"profile", ref:e.id}});
  }, `Review for ${e.name} submitted.`);
}

/* ---------- probation & performance reviews (appraisals) ----------
   Three programs, all delivered in a 1:1 session between the supervisor and the employee:
   • Probation — Initial (join + 8 days), Mid (+38), Final (+80); days set in Settings (config.probDays).
     Created automatically for every employee on probation, assigned to their supervisor.
   • Salary increase review — contract start + 11 months (permanent staff: every 12 months after). HR → GM → Finance (v4.31).
     General KPIs with weights → score → rating band → salary-increase recommendation.
   • Pre-renewal review — six months before a fixed-term contract ends: renew / convert / don't renew.
   Flow: Scheduled → Draft (supervisor) → Shared in the session (employee can read it) → Acknowledged by the employee
         → Signed off by HRD / GM (closed; follow-up reminders for HR).
   Visible to the employee (once shared), their reviewer, HRD, GM and Admin — enforced in the database (0007_appraisals.sql). */
const addMonths = (s, n) => { const d = parse(s), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last)); return iso(d); };
const AP_SCALE = [[1,"Unsatisfactory"],[2,"Needs improvement"],[3,"Meets expectations"],[4,"Exceeds expectations"],[5,"Outstanding"]];
const AP_PROB = [["learning","Job knowledge & learning speed","Understands the role and picks up new tasks quickly."],["quality","Quality of work","Accurate and careful; work needs little correction."],
  ["productivity","Productivity & timeliness","Finishes assigned work on time."],["discipline","Attendance & discipline","Punctual, present, follows company rules."],
  ["teamwork","Teamwork & communication","Works well with the team, communicates clearly."],["culture","Attitude & company values","Positive attitude, integrity, fits the company culture."]].map(([k,l,h]) => [k,l,1,h]);
const AP_KPI = [["results","Job results & target achievement",30,"Delivers the goals / targets of the role (sales, cases, projects, SLA)."],["quality","Quality of work",15,"Accuracy and thoroughness; little rework."],
  ["productivity","Productivity & timeliness",15,"Output and workload handled; meets deadlines."],["knowledge","Job knowledge & skills",10,"Functional / technical skill; uses tools and SOPs well."],
  ["initiative","Initiative & problem solving",10,"Takes ownership, solves problems, proposes improvements."],["teamwork","Teamwork & communication",10,"Collaborates and communicates clearly with team and clients."],
  ["discipline","Discipline & attendance",5,"Punctuality, attendance, follows company rules."],["integrity","Integrity & company values",5,"Honest, reliable, represents the company's values."]];
const AP_ACTS = [["intro","Welcome & introduction to the team"],["jobdesc","Job description & responsibilities explained"],["objectives","Probation objectives (30-60-90 days) agreed"],
  ["tools","Tools, accounts & workspace ready"],["policy","Company policies, SOP & code of conduct briefed"],["buddy","Buddy / mentor assigned"]];
const AP_ACT_ST = [["todo","Not started"],["progress","In progress"],["done","Done"],["na","Not applicable"]];
const AP_STAGE = {initial:"Initial", mid:"Mid", final:"Final"};
/* probation review dates: days after the join date (Settings → Review templates → Probation review) */
const PROB_DAYS = {initial:8, mid:38, final:80};
const probDays = () => { const c = cfg().probDays || {}, o = {}; for(const k in PROB_DAYS) o[k] = Math.max(1, Math.round(Number(c[k]) || PROB_DAYS[k])); return o; };
const AP_KIND = {probation:"Probation review", midterm:"Salary increase review", monitor:"Salary review — monitoring", renewal:"Contract renewal review", custom:"Review"};
const isSal = a => a?.kind === "midterm" || a?.kind === "monitor";
const AP_DECISIONS = {
  initial:["On track","Needs attention"],
  mid:["On track","Needs improvement — improvement plan agreed","At risk of not passing probation"],
  final:["Pass — confirm as staff","Pass with a development plan","Not pass — end employment at the end of probation"],
  midterm:["Recommend salary increase","No increase — keep developing","No increase — performance improvement plan (PIP)"],
  monitor:["Recommend salary increase","No increase","Extend the monitoring"],
  renewal:["Renew contract","Renew with conditions (PIP)","Convert to permanent (PKWTT)","Do not renew","Do not renew — employee doesn't want to continue"],
  custom:["Exceeds expectations","Meets expectations","Needs improvement — development plan","Unsatisfactory — PIP"]};
/* decisions of the probation form (4.26): derived from the answers in each stage */
const AP_DEC2 = {initial:["Objectives agreed"], mid:["On track","Needs attention"], final:["Confirm appointment","Extend probation","Do not confirm — end employment"]};
const AP_STATUS = {scheduled:["Scheduled","p-neutral"], draft:["Draft","p-info"], shared:["Shared · waiting acknowledgement","p-pending"], acknowledged:["Acknowledged · waiting sign-off","p-pending"], gm:["Waiting GM approval","p-pending"], closed:["Signed off","p-approved"], cancelled:["Cancelled","p-cancelled"]};
const AP_FLOW = ["scheduled","draft","shared","acknowledged","closed"];
const apBand = s => !s ? null : s >= 4.5 ? ["A","Outstanding","8–10%"] : s >= 3.75 ? ["B","Exceeds expectations","5–7%"] : s >= 3 ? ["C","Meets expectations","3–4%"] : s >= 2 ? ["D","Needs improvement","0% · development plan"] : ["E","Unsatisfactory","0% · PIP"];
const apKey = a => a.kind === "probation" ? a.stage : a.kind;
/* ---------- review templates (Settings → Review Templates) ----------
   config.apTemplates = [{id, type, name, divisions[], jobLevels[], …}] with type
     probation — one template for the whole group Initial → Mid → Final: crit [[id,label,1,hint]] rated on 4 levels in Mid & Final,
                 default text for Section A (objectives) and Section B (development plan) of the Initial meeting
     renewal / salary — kpi [[id,label,weight,hint]] (weights add up to 100)
     other   — kpi as above; HR starts these reviews by hand (Request review)
   The automatic reviews use the template of their type that fits the employee best (division + job level > division > job level), or
   the Standard one; the reviewer can pick another before sharing. Once started, a review keeps its own copy (a.items, a.tplId, a.tplName). */
const AP_R4 = ["Improvement required","Satisfactory","Good","Excellent"];
const AP_PCRIT = [["attendance","Attendance",1,""],["timekeeping","Timekeeping",1,""],["relations","Working relationships (with colleagues & clients)",1,""],["competency","Competency in the role",1,""]];
const AP_TYPES = [["probation","Probation review","Initial → Mid → Final in one template, scheduled automatically from the join date"],["renewal","Contract renewal review","before a fixed-term contract ends"],
  ["salary","Salary increase review","11 months after the contract starts (permanent staff: yearly)"],["other","Other reviews","annual, quarterly, project … — HR starts them with Request review"]];
const AP_STDS = {probation:{id:"", type:"probation", name:"Standard", crit:AP_PCRIT, objectives:"", devPlan:""}, renewal:{id:"", type:"renewal", name:"Standard", kpi:AP_KPI}, salary:{id:"", type:"salary", name:"Standard", kpi:AP_KPI}};
const apType = a => isSal(a) ? "salary" : a.kind === "custom" ? "other" : a.kind;
/* probation reviews in the new form (from 4.26); the ones shared earlier keep their old layout */
const apV2 = a => a.kind === "probation" && (a.fmt === 2 || ["scheduled","draft"].includes(a.status));
const AP_TPLS = type => (cfg().apTemplates || []).filter(t => t && t.id).map(t => t.type ? t : Object.assign({}, t, {type:"renewal"})).filter(t => !type || t.type === type);
const apTplById = id => AP_TPLS().find(t => t.id === id) || null;
function apTplFor(e, type){
  let best = null, bs = -1;
  if(type !== "other") for(const t of AP_TPLS(type)){ const dOk = !(t.divisions || []).length || t.divisions.includes(divOf(e)), jOk = !(t.jobLevels || []).length || t.jobLevels.includes(jobOf(e)); if(!dOk || !jOk) continue;
    const sc = ((t.divisions || []).length ? 2 : 0) + ((t.jobLevels || []).length ? 1 : 0); if(sc > bs){ best = t; bs = sc; } }
  return best || AP_STDS[type] || {id:"", type, name:"Standard", kpi:AP_KPI};
}
const apTplOf = (a, pick) => { const id = pick !== undefined ? pick : a.tplId, t = id ? apTplById(id) : null; return (t && t.type === apType(a)) ? t : apTplFor(emp(a.empId) || {}, apType(a)); };
const apTplItems = (t, a) => a.kind === "probation" ? ((t.crit || []).length ? t.crit : AP_PCRIT) : ((t.kpi || []).length ? t.kpi : AP_KPI);
const apItems = (a, pick) => {
  if(a.kind === "probation" && a.stage === "initial") return [];
  if(a.kind === "probation" && !apV2(a)) return a.items || AP_PROB;
  if(pick === undefined && a.items) return a.items;
  if(pick === undefined && !["scheduled","draft"].includes(a.status)) return a.kind === "probation" ? AP_PCRIT : AP_KPI;
  return apTplItems(apTplOf(a, pick), a);
};
const apTitle = a => a.kind === "probation" ? `Probation review — ${AP_STAGE[a.stage]}` : a.kind === "custom" ? (a.tplName || a.title || "Review") : AP_KIND[a.kind];
const apAll = () => S.R.appraisals || [];
const apOf = id => apAll().find(a => a.id === id);
const apScore = (items, scores) => { const f = items.filter(([k]) => Number(scores?.[k])); if(f.length < items.length || !items.length) return 0; const w = items.reduce((s, x) => s + x[2], 0); return Math.round(items.reduce((s, [k,,wt]) => s + Number(scores[k]) * wt, 0) / w * 100) / 100; };
const apOverdue = a => !["shared","acknowledged","gm","closed","cancelled"].includes(a.status) && a.due < today();
const apOpen = a => !["closed","cancelled"].includes(a.status);
const apCanEdit = a => !!a && apOpen(a) && ((a.reviewerId === S.me && ["scheduled","draft"].includes(a.status)) || (isMgmt() && !["acknowledged","gm"].includes(a.status) && !(isSal(a) && a.status === "shared")));
const apMine = () => apAll().filter(a => a.reviewerId === S.me && ["scheduled","draft"].includes(a.status) && a.opensAt <= today());

/* plan: create the reviews each employee needs (idempotent: one id per employee + review + cycle) — run by HRD / GM / Admin clients */
function apPlan(){
  const out = [], t = today();
  for(const e of activeE()){
    if(!e.joinDate) continue;
    const c = e.contract || {}, base = {empId:e.id, reviewerId:e.supervisorId || null};
    if(c.probEnd && !c.probDone){
      const j = c.start || e.joinDate, pd = probDays();
      for(const st of ["initial","mid","final"]){ const due = addDays(j, pd[st]); out.push(Object.assign({id:`${e.id}-prob-${st}`, kind:"probation", stage:st, cycle:j, opensAt:st === "initial" ? j : addDays(due, -7), due}, base)); }
    } else if(c.type === "Probation"){
      const j = e.joinDate, pd = probDays();   // fixed days after joining (default +8 / +38 / +80); the task opens a week before
      for(const st of ["initial","mid","final"]){ const due = addDays(j, pd[st]); out.push(Object.assign({id:`${e.id}-prob-${st}`, kind:"probation", stage:st, cycle:j, opensAt:st === "initial" ? j : addDays(due, -7), due}, base)); }
      continue;
    }
    const cyc = String(c.no || c.start || "").replace(/[^A-Za-z0-9]+/g, "-").slice(0, 30) || "c";
    // salary increase review: 11 months after the contract starts (permanent staff: every 12 months after that)
    if(c.start){
      let k = 0, due = addMonths(c.start, 11);
      if(!c.end) while(addDays(due, 30) < t && k < 60){ k++; due = addMonths(c.start, 11 + 12 * k); }
      if(!c.end || due < c.end) out.push(Object.assign({id:`${e.id}-mid-${cyc}${k ? "-" + k : ""}`, kind:"midterm", cycle:k ? `${cyc}-${k}` : cyc, opensAt:addDays(due, -14), due, window:[addDays(due, -45), addDays(due, 30)]}, base));
    }
    if(c.start && c.end){
      const renDue = [addMonths(c.end, -6), addDays(c.start, Math.round(diffDays(c.start, c.end) / 2))].sort()[1];
      out.push(Object.assign({id:`${e.id}-ren-${cyc}`, kind:"renewal", cycle:cyc, opensAt:addDays(renDue, -21), due:renDue, window:[addDays(renDue, -45), addDays(c.end, 0)]}, base));
    }
  }
  return out.filter(a => !a.window || (t >= a.window[0] && t <= a.window[1])).map(a => { const x = Object.assign({}, a); delete x.window; return x; });
}
let apBusy = false;
async function apEnsure(manual){
  if(apBusy || !(S.mode !== "db" ? isHR() : S.canEdit) || !S.loadedAll && S.mode === "db") return 0;
  apBusy = true; let n = 0; const byRev = new Map(), now = new Date().toISOString();
  try {
    for(const a of apPlan()){
      const ex = apOf(a.id);
      // not started yet: follow schedule changes (e.g. new probation days, or salary review moved to contract start + 11 months)
      if(ex && ex.status === "scheduled" && (ex.due !== a.due || ex.opensAt !== a.opensAt)){ await store.put("appraisals", Object.assign(clone(ex), {due:a.due, opensAt:a.opensAt})); continue; }
      if(ex || !a.reviewerId) continue;
      const doc = Object.assign(a, {title:apTitle(a), status:"scheduled", createdAt:now, createdBy:S.realEmpId || S.me || null, history:[{at:now, by:S.realEmpId || S.me || null, action:"scheduled", note:`Due ${a.due}`}]});
      await store.put("appraisals", doc);
      n++; (byRev.get(a.reviewerId) || byRev.set(a.reviewerId, []).get(a.reviewerId)).push(doc);
    }
    for(const [rid, list] of byRev){
      const first1 = list.sort((x, y) => x.due.localeCompare(y.due))[0];
      await notify(rid, list.length === 1 ? `${first1.title}: ${nm(first1.empId)}` : `${list.length} reviews scheduled for your team`, list.map(a => `${nm(a.empId)} · ${a.kind === "probation" ? AP_STAGE[a.stage] : AP_KIND[a.kind]} · due ${fmt(a.due)}`).join("\n").slice(0, 300), "reviews", first1.id, "appraisal_due",
        {heading:"Reviews scheduled for your team", intro:`The HRM scheduled the following review${list.length > 1 ? "s" : ""}. Fill in each one before the session with the employee, then share it during the session.`,
         rows:list.slice(0, 8).map(a => [nm(a.empId), `${apTitle(a)} — due ${fmt(a.due)}`]), tone:"info", cta:{label:"Open my reviews", go:"reviews", ref:first1.id}});
    }
    if(n) audit("reviews_scheduled", `${n} review(s)`, "");
  } finally { apBusy = false; }
  if(manual) toast(n ? `${n} review(s) scheduled and assigned to supervisors.` : "Everything is already scheduled.");
  return n;
}
function apNoSupervisor(){ return apPlan().filter(a => !a.reviewerId && !apOf(a.id)).map(a => a.empId).filter((x, i, l) => l.indexOf(x) === i); }

/* attendance summary for the review (since joining for probation, last 6 months otherwise) */
function apAttendance(a){
  const e = emp(a.empId); if(!e) return null;
  const from = a.kind === "probation" ? e.joinDate.slice(0, 7) : addMonths(today(), -6).slice(0, 7), to = today().slice(0, 7), r = {expected:0, present:0, late:0, absent:0, leave:0, wfh:0};
  for(let m = from; m <= to; m = addMonths(m + "-01", 1).slice(0, 7)){ const x = computeAtt(e, m); if(!x.hasData && !x.wfh) continue; for(const k of Object.keys(r)) r[k] += x[k] || 0; }
  if(!r.expected) return null; r.rate = Math.round((r.present + r.wfh) / Math.max(1, r.expected - r.leave) * 100); return r;
}

/* ---- UI ---- */
const apPill = a => { const [l, c] = AP_STATUS[a.status] || [a.status, "p-neutral"]; return apOverdue(a) ? `<span class="pill p-rejected">Overdue · ${esc(l)}</span>` : `<span class="pill ${c}">${esc(l)}</span>`; };
function apStepper(a){
  const flow = isSal(a) ? ["scheduled","draft","shared","acknowledged","gm","closed"] : AP_FLOW, i = flow.indexOf(a.status);
  const labels = isSal(a) ? ["Scheduled","Draft","Shared in session","Acknowledged","HR → GM","Done"] : ["Scheduled","Draft","Shared in session","Acknowledged","Signed off"];
  return `<ol class="ap-steps">${labels.map((l, k) => `<li class="${a.status === "cancelled" ? "" : k < i ? "done" : k === i ? "now" : ""}"><span>${k < i ? ic("check") : k + 1}</span>${l}</li>`).join("")}</ol>`;
}
function apRow(a, opt = {}){
  const R = apRR(a) ? rrSrc(a) : null;
  const sc = R?.rrPct != null ? `<b>${R.rrPct}%</b> <span class="small muted">${esc(R.rrBand || "")}${R.rrT2 != null ? ` · T2 ${R.rrT2}/100` : ""}</span>` : a.overall ? `<b>${Number(a.overall).toFixed(2)}</b> <span class="small muted">${esc(a.band || "")}</span>` : `<span class="muted">—</span>`;
  return `<tr class="click" data-act="ap-open" data-id="${esc(a.id)}">${opt.emp !== false ? `<td class="wide">${who(a.empId, emp(a.empId)?.position || "")}</td>` : ""}
    <td data-l="Review"><b style="font-weight:600">${esc(apTitle(a))}</b>${a.kind !== "probation" ? `<span class="small muted" style="display:block">${esc(a.cycle || "")}</span>` : ""}</td>
    <td data-l="Due" class="nw">${fmt(a.due)}</td>${opt.reviewer !== false ? `<td data-l="Reviewer">${a.reviewerId ? esc(nm(a.reviewerId)) : `<span class="pill p-rejected">No reviewer</span>`}</td>` : ""}
    <td data-l="Status">${apPill(a)}</td><td data-l="Score" class="nw">${sc}</td><td data-l="Decision" class="small">${esc(a.hrDecision || a.decision || "—")}</td></tr>`;
}
function apTable(list, opt){
  return list.length ? `<div class="tw"><table class="t rt"><thead><tr>${opt?.emp !== false ? "<th>Employee</th>" : ""}<th>Review</th><th>Due</th>${opt?.reviewer !== false ? "<th>Reviewer</th>" : ""}<th>Status</th><th>Score</th><th>Decision</th></tr></thead><tbody>${list.map(a => apRow(a, opt)).join("")}</tbody></table></div>`
    : `<div class="empty"><b>Nothing here</b>${opt?.empty || ""}</div>`;
}
function apProbationPipe(empId){
  const st = ["initial","mid","final"].map(s => apOf(`${empId}-prob-${s}`));
  if(!st.some(Boolean)) return "";
  return `<div class="ap-pipe">${st.map((a, i) => { const s = ["initial","mid","final"][i];
    return a ? `<button type="button" class="ap-node ${a.status === "closed" ? "ok" : apOverdue(a) ? "bad" : ["shared","acknowledged"].includes(a.status) ? "mid" : ""}" data-act="ap-open" data-id="${esc(a.id)}"><b>${AP_STAGE[s]}</b><span>${a.status === "closed" ? esc((a.hrDecision || a.decision || "Done").split(" — ")[0]) : `due ${fmt(a.due)}`}</span><small>${esc((AP_STATUS[a.status] || [a.status])[0].split(" · ")[0])}</small></button>`
      : `<div class="ap-node off"><b>${AP_STAGE[s]}</b><span>not visible yet</span></div>`; }).join(`<i aria-hidden="true"></i>`)}</div>`;
}
/* profile → Performance */
function apProfile(e){
  const list = apAll().filter(a => a.empId === e.id).sort((a, b) => b.due.localeCompare(a.due));
  if(!list.length) return isMgmt() && onProb(e) && !e.supervisorId ? `<div class="note warn">${ic("alert")}<div>${esc(first(e.id))} is on probation but has no direct supervisor, so the probation reviews can't be assigned. Set a supervisor on the profile.</div></div>` : "";
  const prob = list.filter(a => a.kind === "probation"), perf = list.filter(a => a.kind !== "probation");
  return `${prob.length ? `<section class="card"><div class="card-h"><span class="tile c4">${ic("star")}</span><h2>Probation pipeline</h2><span class="tag">joined ${fmt(e.joinDate)}</span></div><div class="card-b">${apProbationPipe(e.id)}</div></section>` : ""}
    ${perf.length ? `<section class="card"><div class="card-h"><span class="tile c4">${ic("chart")}</span><h2>Performance reviews</h2></div>${apTable(perf, {emp:false})}</section>` : ""}`;
}
/* Reviews page */
function apPage(){
  const tab = S.ui.aptab || (isMgmt() ? "pipeline" : "mine");
  const mine = apAll().filter(a => a.reviewerId === S.me && apOpen(a)).sort((a, b) => a.due.localeCompare(b.due));
  const tabs = [["mine", `My team's reviews${mine.length ? ` · ${mine.length}` : ""}`]].concat(isMgmt() ? [["pipeline","Company pipeline"]] : []).concat([["tasks","Ad-hoc review tasks"]]);
  let body = "";
  if(tab === "mine"){
    body = `<div class="card-b"><p class="muted" style="margin:0">Fill in each review before the session, then go through it with the employee and press <b>Share in session</b>. The employee acknowledges it in the HRM and HRD signs it off.</p></div>${apTable(mine, {reviewer:false, empty:"No reviews waiting for you."})}`;
  } else if(tab === "pipeline"){
    const f = S.ui.apf || "open", all = apAll().filter(a => f === "all" || (f === "open" ? apOpen(a) : f === "overdue" ? apOverdue(a) : f === "signoff" ? ["shared","acknowledged","gm"].includes(a.status) : f === "midterm" ? isSal(a) : a.kind === f)).sort((a, b) => a.due.localeCompare(b.due));
    const cnt = k => apAll().filter(k).length, ns = apNoSupervisor();
    const probEmps = activeE().filter(e => apOf(`${e.id}-prob-initial`) && apAll().some(a => a.empId === e.id && a.kind === "probation" && apOpen(a)));
    body = `<div class="card-b stack"><div class="grid kpis k4">${kpi("Open reviews", cnt(apOpen), "scheduled, draft or waiting")}${kpi("Overdue", cnt(apOverdue), "past due, not shared yet", cnt(apOverdue) ? "warn" : "")}${kpi("Waiting sign-off", cnt(a => ["shared","acknowledged"].includes(a.status)), "shared with the employee")}${kpi("Signed off", cnt(a => a.status === "closed"), "this year and earlier")}</div>
      ${ns.length ? `<div class="note warn">${ic("alert")}<div><b>No supervisor to assign:</b> ${ns.map(id => `<button class="btn link" type="button" data-act="open-emp" data-id="${id}">${esc(nm(id))}</button>`).join(", ")}. Set their direct supervisor so their reviews can be scheduled.</div></div>` : ""}
      <div class="row" style="justify-content:space-between"><div class="seg" role="group">${[["open","Open"],["overdue","Overdue"],["signoff","Waiting sign-off"],["probation","Probation"],["midterm","Salary"],["renewal","Pre-renewal"],["all","All"]].map(([k, l]) => `<button type="button" data-act="ap-filter" data-v="${k}" aria-pressed="${f === k}">${l}</button>`).join("")}</div>
        <button class="btn" type="button" data-act="ap-plan">${ic("history")}Schedule due reviews now</button></div></div>
      ${probEmps.length ? `<div class="card-h" style="border-top:1px solid var(--line)"><h2>Probation pipeline</h2><span class="tag">${probEmps.length}</span></div><div class="card-b stack">${probEmps.map(e => `<div class="ap-prow">${who(e.id, `${e.position} · joined ${fmt(e.joinDate)}`)}${apProbationPipe(e.id)}</div>`).join("")}</div>` : ""}
      <div class="card-h" style="border-top:1px solid var(--line)"><h2>Reviews</h2><span class="tag">${all.length}</span></div>${apTable(all, {empty:"No reviews match this filter."})}`;
  }
  return {tab, tabs, body};
}

/* ---------- probation review form (Initial meeting · Mid · Final), like the OE Probation Review Form ---------- */
const apProbOf = (a, st) => apOf(`${a.empId}-prob-${st}`);
function apProbForm(a, k, ro, pick){
  const v = (n, d) => dv(k, n, a[n] ?? d), t = apTplOf(a, pick), st = a.stage;
  const area = (n, l, ph, rows = 4, d = "") => `<label class="f"><span>${l}</span><textarea name="${n}" rows="${rows}" ${ro} placeholder="${esc(ph || "")}">${esc(v(n, d))}</textarea></label>`;
  const yn = (n, l) => `<div class="f"><span>${l}</span><div class="row" style="gap:16px">${[["yes","Yes"],["no","No"]].map(([x, xl]) => `<label class="chk"><input type="radio" name="${n}" value="${x}" data-rerender="1" ${v(n, "") === x ? "checked" : ""} ${ro}><span>${xl}</span></label>`).join("")}</div></div>`;
  const date = (n, l) => `<label class="f"><span>${l}</span><input type="date" name="${n}" ${ro} value="${esc(v(n, ""))}"></label>`;
  const sess = `<div class="fields">${date("sessionDate", st === "initial" ? "Initial meeting date" : `${AP_STAGE[st]} review meeting date`)}</div>`;
  if(st === "initial") return `<div class="note">${ic("info")}<div>To be completed by the line manager within a week of ${esc(first(a.empId))} starting, to agree objectives, expectations and development. ${t.objectives || t.devPlan ? `Pre-filled from the template <b>${esc(t.name)}</b> — adjust it to ${esc(first(a.empId))}.` : ""}</div></div>
    ${area("objectives", "Section A: Objectives or outcomes — to be achieved during the probation period, including indicators of success", "1. …\n- …\n- Success indicator: …", 12, t.objectives || "")}
    ${area("devPlan", "Section B: Development plan — how the employee is supported to reach the objectives (e.g. technical training), and when", "Month 1 – …\nMonth 2 – …\nMonth 3 – …", 10, t.devPlan || "")}${sess}`;
  const items = apItems(a, pick), init = apProbOf(a, "initial");
  const grid = `<div class="tw"><table class="t ap-r4"><thead><tr><th></th>${AP_R4.map(l => `<th class="c small">${l}</th>`).join("")}</tr></thead><tbody>${items.map(([id, l, , h]) => `<tr><td><b style="font-weight:600">${esc(l)}</b>${h ? `<small class="muted" style="display:block">${esc(h)}</small>` : ""}</td>
      ${[1,2,3,4].map(n => `<td class="c"><input type="radio" name="s:${id}" value="${n}" aria-label="${esc(l)}: ${AP_R4[n-1]}" ${Number(dv(k, "s:" + id, a.scores?.[id] || 0)) === n ? "checked" : ""} ${ro}></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const prev = init && (init.objectives || init.devPlan) ? `<details><summary class="small" style="cursor:pointer">Objectives & development plan agreed at the initial meeting</summary><div class="stack" style="margin-top:8px">${init.objectives ? `<div class="note"><div style="white-space:pre-wrap">${esc(init.objectives)}</div></div>` : ""}${init.devPlan ? `<div class="note"><div style="white-space:pre-wrap">${esc(init.devPlan)}</div></div>` : ""}</div></details>` : "";
  if(st === "mid") return `<p class="small muted" style="margin:0">To be completed by the line manager in discussion with ${esc(first(a.empId))}.</p>${prev}${grid}
    ${area("concerns", "If any areas of performance, conduct or attendance require improvement, please give details", "", 3)}
    ${area("concernPlan", "Where concerns have been identified, how will they be addressed during the probation period?", "", 3)}
    ${area("summary", "Summarize the employee's performance and progress over this period", "", 4)}
    <div class="fields">${yn("objMet", "Have the objectives for this period of probation been met?")}${yn("trainingMet", "Have the training / development needs for this period been addressed?")}</div>
    ${v("objMet", "") === "no" ? `${area("objAction", "If no, what further action is required?", "", 3)}<div class="fields">${date("objReviewDate", "Review date")}</div>` : ""}${sess}`;
  return `<p class="small muted" style="margin:0">To be completed by the line manager in discussion with ${esc(first(a.empId))}.</p>${prev}${grid}
    <div class="fields">${yn("objMet", "Have the objectives for the probation period been met?")}${yn("trainingMet", "Have the training / development needs for the probation period been addressed?")}</div>
    ${v("objMet", "") === "no" ? area("objDetail", "Objectives not met — please give details", "", 3) : ""}${v("trainingMet", "") === "no" ? area("trainingDetail", "Training / development not addressed — please give details", "", 3) : ""}
    ${area("summary", "Summarize the employee's performance and progress over the period", "", 4)}
    <div class="fields">${yn("confirmed", "Is the employee's appointment to be confirmed?")}${yn("extend", "Should the probation period be extended?")}</div>
    ${v("confirmed", "") === "no" ? area("notConfirmedReason", "If no, give the reasons and summarize what was done to address the difficulties during probation", "", 4) : ""}
    ${v("extend", "") === "yes" ? `${area("extendReason", "Reasons for the extension, areas to improve and how they will be monitored", "", 3)}<div class="fields"><label class="f"><span>Length of extension</span><input type="text" name="extendLength" ${ro} placeholder="e.g. 1 month" value="${esc(v("extendLength", ""))}"></label>${date("newEndDate", "New probation completion date")}</div>` : ""}${sess}`;
}
/* review form (modal) */
/* ---------- Retain vs Replace report (4.35) — salary increase, monitoring and contract renewal reviews ----------
   Filled by the supervisor: T1 scorecard (1–4 per item → % → RETAIN / ROLE ADJUSTMENT / REPLACE), T2 behaviour evaluation
   (1–5 per item, out of 100), T3 productivity per month (automatic: leave + attendance), role reports T4 / T4.2 / T5 / T6 / T7
   per month with evidence links (chosen per division in Settings → Review templates, adjustable per review).
   Period: salary review = the 11 months before it (from the contract start), renewal = contract start → review,
   monitoring = the monitoring months. Values: appraisal.rrv (flat map), appraisal.rrRole (chosen role reports).
   Renewal: the supervisor first records whether the employee wants to continue; "No" → offboarding preparation, no report. */
const RR_T1 = [
  ["A", "Role ownership & accountability", [["a1","Takes ownership without being asked"],["a2","Proactively solves problems"],["a3","Understands role boundaries clearly"],["a4","Escalates appropriately"],["a5","Initiative & eagerness to take a new role"]]],
  ["B", "Execution & reliability", [["b1","Meets deadlines consistently"],["b2","Minimal follow-up required"],["b3","Delivers under pressure"],["b4","Follows the standard operational procedure"],["b5","Maintains documentation discipline"],["b6","Good time management & managing multiple tasks"]]],
  ["C", "Leadership & team impact", [["c1","Coaches instead of shielding"],["c2","Gives honest performance feedback"],["c3","Delegates with control"],["c4","No communication gaps within the team"],["c5","Team performance improves"]]],
  ["D", "Mindset & professional maturity", [["d1","Focused on priorities, not gossip"],["d2","Accepts feedback without defensiveness"],["d3","Aligns with company interest"],["d4","Demonstrates a growth mindset"],["d5","Maintains positivity during work"]]],
  ["E", "SOP & rule compliance", [["e1","Compliance with attendance criteria (WFH, sick leave, unpaid, standard check-in and out, etc.)"],["e2","No issues escalated to HR or management"],["e3","Follows and applies the SOP in his/her division"],["e4","No warning letters received from management (SP / Teguran)"]]]];
const rrT1Band = p => p >= 75 ? ["RETAIN & DEVELOP", "p-approved"] : p >= 50 ? ["ROLE ADJUSTMENT / FINAL WARNING", "p-pending"] : ["REPLACE", "p-rejected"];
const RR_T2 = [
  ["Functional skills", 50, [["Quality of work", 15, [["q1","Accuracy, neatness and timeliness of work",1],["q2","Adherence to duties and procedures in the job description and work instructions",1],["q3","Synchronization with organization / functional goals",1]]],
    ["Work habits", 20, [["w1","Punctuality to the workplace",1],["w2","Attendance",1],["w3","Stays busy, looks for things to do, takes initiative at the workplace",1],["w4","Submits reports on time and meets deadlines",1]]],
    ["Job knowledge", 15, [["k1","Skill and ability to perform the job satisfactorily",1],["k2","Shows interest in learning and improving",1],["k3","Problem-solving ability",1]]]]],
  ["Interpersonal skills", 25, [["Interpersonal relations / behaviour", 25, [["i1","Responds and contributes to team efforts",1],["i2","Responds positively to suggestions, instructions and criticism",1],["i3","Keeps the supervisor informed of all details",1],["i4","Adapts well to changing circumstances",1],["i5","Seeks feedback to improve",1]]]]],
  ["Leadership skills", 25, [["Leadership", 25, [["l1","Aspires to climb the ladder, accepts challenges, new responsibilities and roles (out of 10)",2],["l2","Innovative thinking — contribution to the organization and functions, and personal growth (out of 10)",2],["l3","Work motivation (out of 5)",1]]]]]];
const RR_T2_SCALE = [[5,"Outstanding"],[4,"Exceeds requirements"],[3,"Meets requirements"],[2,"Needs improvement"],[1,"Unsatisfactory"]];
const RR_PROGRESS = ["Employee performance and learning is unsatisfactory and is failing to improve at a satisfactory rate", "Employee performance and learning is acceptable and is improving at a satisfactory rate", "Employee has successfully demonstrated outstanding overall performance"];
const RR_SM = ["Like","Share","Comment","Save","Profile visit","Follow"].map(m => [m, "n"]);
const RR_ROLE = {
  t4: {name:"Sales report", who:"Staff with sales (T4)", cols:[["ind","Individual sales","n"],["team","Team sales","n"]]},
  t42:{name:"Non-sales team report", who:"Administration roles with minimum sales — CS, MA, CSPT, after sales, full-time teacher, … (T4.2)", cols:[["leads","Total leads serviced","n"],["c1","Conversion to 1st stage (IDR/AUD)","n"],["c2","Conversion to 2nd stage (IDR/AUD) — if any","n"],["ref","Referral to other division (IDR/AUD)","n"],["resp","Average lead / client response time","t"],["sop","Client SOP compliance (%)","r"],["rev","Client review","t"],["ic","Individual clients","n"],["tc","Total clients","n"],["notes","Notes","t"]]},
  t5: {name:"Project & monthly work progress", who:"SnG, Finance & HR (T5)", cols:[["proj","Projects","t"],["work","Monthly work progress — type of work","t"],["done","Complete (Y/N)","yn"],["notes","Notes","t"],["ind","Total individual design / website tasks","n"],["team","Total team design / website tasks","n"]]},
  t6: {name:"Social media progress", who:"Digital marketing — social media campaigns (T6)", groups:["Instagram (ID)","Instagram (AU)","Facebook (ID)","Facebook (AU)","TikTok (ID)","TikTok (AU)","YouTube (ID)","YouTube (AU)"].map(g => [g, RR_SM])},
  t7: {name:"Website & ads progress", who:"Digital marketing — website & advertorial campaigns (T7)", projects:true, groups:[
    ["Website", [["Article uploaded","n"],["New landing page","n"],["Content engagement / CTR","r"],["SEO / GEO / keyword performance","r"],["Organic lead","n"],["Lead conversion to 1st stage","n"],["Lead conversion to 2nd stage (if any)","n"],["MQL from organic","n"],["Revenue from organic","n"],["ROI","r"]]],
    ["Google ads", [["Paid lead","n"],["Lead conversion to 1st stage","n"],["Lead conversion to 2nd stage (if any)","n"],["MQL from Google ads","n"],["Google ads cost","n"],["Revenue from ads","n"],["ROI","r"]]],
    ["Meta ads", [["Paid lead","n"],["Lead conversion to 1st stage","n"],["Lead conversion to 2nd stage (if any)","n"],["MQL from Meta ads","n"],["Meta ads cost","n"],["Revenue from ads","n"],["ROI","r"]]]]}};
const RR_KINDS = ["midterm","monitor","renewal"];
const apRR = a => !!a && RR_KINDS.includes(a.kind) && !(a.scores && Object.keys(a.scores).length && !a.rrv);
/* 4.38: the report content lives in apprr/<appraisal id> — reviewer, supervisors up the line, HRD and the GM only (0019) */
const rrDocOf = id => (S.R.apprr || []).find(x => x.id === id) || null;
const rrSrc = a => a?._rr || rrDocOf(a?.id) || (a?.rrv ? {rrv:a.rrv, rrRole:a.rrRole, rrPct:a.rrPct, rrBand:a.rrBand, rrT2:a.rrT2} : null);
const rrHidden = a => a.empId === (S.realEmpId || S.me) && !isHR() && !isGMe();
const rrKey = s => String(s || "").replace(/[^A-Za-z0-9]+/g, "_");
const rrPurpose = a => a.kind === "renewal" ? "Contract renewal" : a.kind === "monitor" ? "Salary review — monitoring follow-up" : "Salary increase";
function rrMonths(a){
  const e = emp(a.empId) || {}, c = e.contract || {}, due = a.due || today(); let from, to = due.slice(0, 7);
  if(a.kind === "midterm"){ from = addMonths(due, -11).slice(0, 7); to = addMonths(due, -1).slice(0, 7); const cs = (c.start || "").slice(0, 7); if(cs && from < cs) from = cs; }
  else if(a.kind === "monitor") from = String(apOf(a.parent)?.closedAt || a.createdAt || due).slice(0, 7);
  else from = (c.start || e.joinDate || due).slice(0, 7);
  if(from > to) from = to;
  const out = []; for(let m = from; m <= to && out.length < 24; m = addMonths(m + "-01", 1).slice(0, 7)) out.push(m);
  return out;
}
const rrMon = ym => `${MONL[Number(ym.slice(5, 7)) - 1].slice(0, 3)} ${ym.slice(2, 4)}`;
const hm = m => m ? `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, "0")}` : "0:00";
/* T3 — productivity per month from the leave requests and the attendance files */
function rrProd(a){
  const e = emp(a.empId); if(!e) return [];
  const brkStd = Number(schedFor(e).breakMin ?? 60) || 0;
  return rrMonths(a).map(ym => { const x = computeAtt(e, ym), lv = x.lv || leaveMonth(e, ym);
    const excess = (x.days || []).reduce((s, d) => s + (d.brk != null && d.work ? Math.max(0, Number(d.brk) - brkStd) : 0), 0);
    return {ym, data:x.hasData, sick:lv.sick || 0, leave:lv.total || 0, unpaid:lv.unpaid || 0, wfh:x.wfh || 0, untaken:x.untaken || 0, work:x.mins || 0, ot:x.ot || 0, excess, total:Math.max(0, (x.mins || 0) + (x.untaken || 0) - excess)}; });
}
/* 4.38.4: role report by position (a division has sales, digital marketing, admin… people); the division map is only a fallback */
const rrPositions = () => [...new Set(activeE().filter(e => !e.system && (e.position || "").trim()).map(e => e.position.trim()))].sort((a, b) => a.localeCompare(b));
const rrDefaultRoles = e => { const mp = (cfg().rrMapPos || {})[rrKey(e?.position)], m = mp && Object.values(mp).some(Boolean) ? mp : (cfg().rrMap || {})[rrKey(divOf(e))] || {}; return Object.keys(RR_ROLE).filter(t => m[t]); };
const rrRoles = (a, k) => Object.keys(RR_ROLE).filter(t => { const d = (rrSrc(a)?.rrRole || rrDefaultRoles(emp(a.empId) || {})).includes(t); return k ? !!dv(k, "rr:" + t, d) : d; });
const rrVal = (a, k, key) => { const v0 = rrSrc(a)?.rrv?.[key] ?? ""; return k ? dv(k, "rv:" + key, v0) : v0; };
function rrCalc(a, k){
  const v = key => rrVal(a, k, key);
  const t1 = RR_T1.flatMap(([, , it]) => it.map(([id]) => Number(v("t1:" + id)) || 0)), t1n = t1.filter(Boolean).length, t1s = t1.reduce((s, n) => s + n, 0);
  const t1pct = t1n === t1.length ? Math.round(t1s / (t1.length * 4) * 1000) / 10 : null;
  let t2 = 0, t2all = true; const t2sub = {};
  for(const [, , subs] of RR_T2) for(const [sl, , it] of subs){ let s = 0; for(const [id, , w] of it){ const n = Number(v("t2:" + id)) || 0; if(!n) t2all = false; s += n * w; } t2sub[sl] = s; t2 += s; }
  return {t1s, t1max:t1.length * 4, t1n, t1all:t1n === t1.length, t1pct, band:t1pct != null ? rrT1Band(t1pct) : null, t2, t2all, t2sub};
}
function rrSummary(a, k){
  const c = rrCalc(a, k);
  return `<div class="kv ap-kv"><div><span>Scorecard (T1)</span>${c.t1all ? `<b>${c.t1pct}%</b> (${c.t1s}/${c.t1max}) <span class="pill ${c.band[1]}">${c.band[0]}</span>` : `${c.t1n} of ${c.t1max / 4} scored`}</div>
    <div><span>Behaviour (T2)</span>${c.t2all ? `<b>${c.t2}</b> / 100` : "not complete"}</div><div><span>Period</span>${(m => m.length ? `${rrMon(m[0])} – ${rrMon(m[m.length - 1])} (${m.length} months)` : "—")(rrMonths(a))}</div></div>`;
}
const rrSum = (vals, type) => { const n = vals.map(x => Number(String(x).replace(",", "."))).filter(x => !isNaN(x) && String(x) !== ""); if(!n.length) return ""; const s = n.reduce((p, q) => p + q, 0); return type === "r" ? Math.round(s / n.length * 100) / 100 : Math.round(s * 100) / 100; };
/* recommendation, renewal length and the 1:1 session (end of every Retain vs Replace review) */
function rrSession(a, k, ro){
  const v = (n, d) => dv(k, n, a[n] ?? d), dec = AP_DECISIONS[apKey(a)] || [], leave = a.kind === "renewal" && dv(k, "rv:intent", rrSrc(a)?.rrv?.intent || "") === "leave";
  const d0 = leave ? "Do not renew — employee doesn't want to continue" : "";
  return `<div class="fields"><label class="f"><span>Recommendation</span><select name="decision" ${ro}><option value="">— choose —</option>${dec.map(d => `<option ${v("decision", d0) === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
      ${a.kind === "renewal" && !leave ? `<label class="f"><span>Renewal length</span><select name="renewMonths" ${ro}>${["","6","12","24"].map(m => `<option value="${m}" ${String(v("renewMonths", "")) === m ? "selected" : ""}>${m ? m + " months" : "—"}</option>`).join("")}</select></label>` : ""}
      <label class="f"><span>Session date</span><input type="date" name="sessionDate" ${ro} value="${esc(v("sessionDate", ""))}"><small>The 1:1 meeting where you go through this with ${esc(first(a.empId))}.</small></label></div>
    <label class="f"><span>Session notes</span><textarea name="sessionNotes" ${ro} placeholder="What was discussed and agreed in the meeting">${esc(v("sessionNotes", ""))}</textarea></label>`;
}
function apRRForm(a, k, ro){
  if(rrHidden(a)) return `<div class="note">${ic("shield")}<div><b>${esc(rrPurpose(a))} review</b> — the Retain vs Replace report is confidential: only your supervisor, HRD and the General Manager see it. Your supervisor goes through the outcome with you in the session.</div></div>${a.sessionDate ? `<div class="kv ap-kv"><div><span>Session</span>${fmt(a.sessionDate)}</div>${a.sessionNotes ? `<div style="grid-column:1/-1"><span>Session notes</span>${esc(a.sessionNotes)}</div>` : ""}</div>` : ""}`;
  const e = emp(a.empId) || {}, months = rrMonths(a), v = key => rrVal(a, k, key), c = rrCalc(a, k);
  const intent = a.kind === "renewal" ? dv(k, "rv:intent", rrSrc(a)?.rrv?.intent || "") : "continue";
  const radios = (key, n) => `<div class="score" role="radiogroup">${Array.from({length:n}, (_, i) => i + 1).map(s => `<label title="${n === 5 ? RR_T2_SCALE[5 - s][1] : s}"><input type="radio" name="rv:${key}" value="${s}" ${Number(v(key)) === s ? "checked" : ""} ${ro}><span>${s}</span></label>`).join("")}</div>`;
  const cell = (key, type) => type === "yn" ? `<select name="rv:${key}" ${ro}><option value=""></option>${["Y","N"].map(o => `<option ${v(key) === o ? "selected" : ""}>${o}</option>`).join("")}</select>`
    : `<input type="text" ${type === "t" ? "" : `inputmode="decimal"`} name="rv:${key}" value="${esc(v(key))}" ${ro} style="min-width:${type === "t" ? 120 : 70}px">`;
  const intentBox = a.kind === "renewal" ? `<div class="card" style="border-color:var(--pri)"><div class="card-b stack"><b>Contract renewal session (about 6 months before the contract ends${e.contract?.end ? ` on ${fmt(e.contract.end)}` : ""})</b>
      <p class="small muted" style="margin:0">Ask ${esc(first(a.empId))} whether they want to continue with a new contract.</p>
      <div class="row" style="gap:18px">${[["continue","Wants to continue","Fill in the Retain vs Replace report below."],["leave","Doesn't want to continue","No report needed — HR is told to prepare the offboarding."]].map(([val, l, h]) => `<label class="chk"><input type="radio" name="rv:intent" value="${val}" data-rerender="1" ${intent === val ? "checked" : ""} ${ro}><span><b>${l}</b><br><span class="small muted">${h}</span></span></label>`).join("")}</div></div></div>` : "";
  if(a.kind === "renewal" && intent !== "continue") return intentBox + (intent === "leave" ? `<div class="note warn">${ic("info")}<div>${esc(first(a.empId))} doesn't want to continue. When you share this review, HRD is notified to prepare the offboarding (handover, exit checklist, final pay) before ${e.contract?.end ? fmt(e.contract.end) : "the contract ends"}.</div></div>${rrSession(a, k, ro)}` : "");
  const roles = rrRoles(a, k);
  const t1 = RR_T1.map(([L, title, it]) => `<tr class="grp"><td colspan="2"><b>${L}. ${esc(title)}</b></td></tr>${it.map(([id, l]) => `<tr><td>${esc(l)}</td><td>${radios("t1:" + id, 4)}</td></tr>`).join("")}`).join("");
  const t2 = RR_T2.map(([g, max, subs]) => `<tr class="grp"><td colspan="2"><b>${esc(g)}</b> <span class="small muted">max ${max}</span></td></tr>${subs.map(([sl, sm, it]) => `<tr><td colspan="2" class="small"><b>${esc(sl)}</b> <span class="muted">(out of ${sm}) · ${c.t2sub[sl]}</span></td></tr>${it.map(([id, l, w]) => `<tr><td>${esc(l)}${w > 1 ? ` <span class="tag">×${w}</span>` : ""}</td><td>${radios("t2:" + id, 5)}</td></tr>`).join("")}`).join("")}`).join("");
  const prod = rrProd(a);
  const t3 = `<div class="tw"><table class="t rr"><thead><tr><th>Month</th><th class="r">Sick</th><th class="r">Leave</th><th class="r">Unpaid</th><th class="r">WFH</th><th class="r">Untaken break</th><th class="r">Working hours</th><th class="r">Excess working hours</th><th class="r">Excess break</th><th class="r">Total working hours</th></tr></thead><tbody>
    ${prod.map(p => `<tr><td>${rrMon(p.ym)}</td><td class="r num">${p.sick}</td><td class="r num">${p.leave}</td><td class="r num">${p.unpaid}</td><td class="r num">${p.wfh}</td>${p.data ? `<td class="r num">${hm(p.untaken)}</td><td class="r num">${hm(p.work)}</td><td class="r num">${hm(p.ot)}</td><td class="r num">${hm(p.excess)}</td><td class="r num">${hm(p.total)}</td>` : `<td colspan="5" class="small muted">no attendance file</td>`}</tr>`).join("")}
    <tr class="grp"><td><b>Total</b></td>${["sick","leave","unpaid","wfh"].map(f => `<td class="r num"><b>${prod.reduce((s, p) => s + p[f], 0)}</b></td>`).join("")}${["untaken","work","ot","excess","total"].map(f => `<td class="r num"><b>${hm(prod.reduce((s, p) => s + p[f], 0))}</b></td>`).join("")}</tr></tbody></table></div>`;
  const roleTbl = t => { const R = RR_ROLE[t];
    if(R.cols) return `<div class="tw"><table class="t rr"><thead><tr><th>Month</th>${R.cols.map(([, l]) => `<th>${esc(l)}</th>`).join("")}</tr></thead><tbody>${months.map(ym => `<tr><td>${rrMon(ym)}</td>${R.cols.map(([id, , ty]) => `<td>${cell(`${t}:${ym}:${id}`, ty)}</td>`).join("")}</tr>`).join("")}
      <tr class="grp"><td><b>Total</b></td>${R.cols.map(([id, , ty]) => `<td class="num"><b>${["n","r"].includes(ty) ? rrSum(months.map(ym => v(`${t}:${ym}:${id}`)), ty) : ""}</b></td>`).join("")}</tr></tbody></table></div>`;
    return `<div class="tw"><table class="t rr"><thead><tr><th>Progress</th>${months.map(ym => `<th>${rrMon(ym)}</th>`).join("")}<th>Total growth</th></tr></thead><tbody>${R.groups.map(([g, ms], gi) => `<tr class="grp"><td colspan="${months.length + 2}"><b>${gi + 1}. ${esc(g)}</b></td></tr>${ms.map(([m, ty], mi) => `<tr><td>${esc(m)}${ty === "r" ? ` <span class="small muted">(avg)</span>` : ""}</td>${months.map(ym => `<td>${cell(`${t}:${gi}:${mi}:${ym}`, ty)}</td>`).join("")}<td class="num"><b>${rrSum(months.map(ym => v(`${t}:${gi}:${mi}:${ym}`)), ty)}</b></td></tr>`).join("")}`).join("")}</tbody></table></div>
      ${R.projects ? `<div class="fields"><label class="f"><span>Projects — plans</span><textarea name="rv:${t}:plans" ${ro}>${esc(v(t + ":plans"))}</textarea></label><label class="f"><span>Projects — realisations</span><textarea name="rv:${t}:real" ${ro}>${esc(v(t + ":real"))}</textarea></label></div>` : ""}`; };
  return `${intentBox}${rrSummary(a, k)}
    <h3 class="sub">T1 · Retain vs Replace scorecard <span class="small muted" style="font-weight:400">score each item 1–4 · ≥75% retain & develop · 50–74% role adjustment / final warning · &lt;50% replace</span></h3>
    <div class="tw"><table class="t rr rr-score"><tbody>${t1}</tbody></table></div>
    <h3 class="sub">T2 · Behaviour evaluation <span class="small muted" style="font-weight:400">5 outstanding · 4 exceeds · 3 meets · 2 needs improvement · 1 unsatisfactory — total out of 100</span></h3>
    <div class="tw"><table class="t rr rr-score"><tbody>${t2}<tr class="grp"><td><b>Total</b></td><td><b>${c.t2}</b> / 100</td></tr></tbody></table></div>
    <div class="stack" style="gap:6px"><b class="small">Overall progress</b>${RR_PROGRESS.map((p, i) => `<label class="chk"><input type="radio" name="rv:prog" value="${i + 1}" ${String(v("prog")) === String(i + 1) ? "checked" : ""} ${ro}><span>${esc(p)}</span></label>`).join("")}</div>
    <div class="fields"><label class="f"><span>Recommendations</span><textarea name="rv:rec" ${ro}>${esc(v("rec"))}</textarea></label><label class="f"><span>${a.kind === "monitor" ? "Performance summary during the monitoring period" : "Final comments"}</span><textarea name="rv:final" ${ro}>${esc(v("final"))}</textarea></label></div>
    <h3 class="sub">T3 · Productivity report <span class="small muted" style="font-weight:400">from leave and attendance · excess working hours are information only, not paid overtime</span></h3>${t3}
    <h3 class="sub">Role report <span class="small muted" style="font-weight:400">per month, with links that confirm the numbers</span></h3>
    <div class="row" style="gap:14px;flex-wrap:wrap">${Object.entries(RR_ROLE).map(([t, R]) => `<label class="chk"><input type="checkbox" name="rr:${t}" data-rerender="1" ${roles.includes(t) ? "checked" : ""} ${ro}><span><b>${esc(R.name)}</b><br><span class="small muted">${esc(R.who)}</span></span></label>`).join("")}</div>
    ${roles.map(t => `<div class="card"><div class="card-h"><h2>${esc(RR_ROLE[t].name)}</h2></div><div class="card-b stack">${roleTbl(t)}
      <label class="f"><span>Evidence links (required)</span><textarea name="rv:${t}:links" ${ro} placeholder="https://… — one per line: reports, dashboards, CRM exports">${esc(v(t + ":links"))}</textarea><small>Please provide the necessary links to confirm the claims.</small></label></div></div>`).join("")}
    ${rrSession(a, k, ro)}`;
}
function rrCollect(a, k, x){
  const rv = Object.assign({}, rrSrc(a)?.rrv || {});
  for(const [n, val] of Object.entries(S.drafts[k] || {})) if(n.startsWith("rv:")) rv[n.slice(3)] = typeof val === "string" ? val.slice(0, 2000) : val;
  const rr = {id:a.id, apId:a.id, empId:a.empId, reviewerId:a.reviewerId, kind:a.kind, rrv:rv, rrRole:rrRoles(a, k), updatedAt:new Date().toISOString(), updatedBy:S.realEmpId || S.me};
  const c = rrCalc({rrv:rv}); rr.rrPct = c.t1pct; rr.rrBand = c.band ? c.band[0] : ""; rr.rrT2 = c.t2all ? c.t2 : null;
  for(const f of ["rrv","rrRole","rrPct","rrBand","rrT2"]) delete x[f];   // never on the appraisal (the employee reads it)
  x._rr = rr; x.overall = null; x.band = "";
}
function rrMissing(a, x){
  const r = x._rr || {rrv:{}, rrRole:[]};
  if(a.kind === "renewal" && !r.rrv?.intent) return "Record whether the employee wants to continue the contract.";
  if(a.kind === "renewal" && r.rrv.intent === "leave") return null;
  const c = rrCalc(r);
  if(!c.t1all) return "Score every item of the T1 scorecard (1–4).";
  if(!c.t2all) return "Score every item of the T2 behaviour evaluation (1–5).";
  if(!r.rrv.prog) return "Choose the overall progress.";
  if(a.kind === "monitor" && !String(r.rrv.final || "").trim()) return "Write the performance summary for the monitoring period.";
  if(!r.rrRole.length) return "Choose the role report (T4–T7) for this employee.";
  for(const t of r.rrRole) if(!/https?:\/\/\S+/i.test(String(r.rrv[t + ":links"] || ""))) return `Add at least one evidence link for the ${RR_ROLE[t].name}.`;
  return null;
}
/* PDF part of a Retain vs Replace review (inside apPdf) */
function rrPdf(a, P){
  if(rrHidden(a) || !rrSrc(a)){ P.para("Retain vs Replace report", "Confidential — shown only to the supervisor, HRD and the General Manager."); return; }
  a = Object.assign({}, a, {rrv:rrSrc(a).rrv, rrRole:rrSrc(a).rrRole});
  const {head, para, T} = P, tbl = o => P.tbl(Object.assign({footStyles:{fillColor:[241, 243, 248], textColor:[33, 37, 52], fontStyle:"bold"}}, o)), v = key => a.rrv?.[key] ?? "", nf = x => { const n = Number(String(x).replace(",", ".")); return String(x).trim() !== "" && !isNaN(n) && Math.abs(n) >= 1000 ? n.toLocaleString("id-ID") : String(x ?? ""); }, c = rrCalc(a), months = rrMonths(a);
  if(a.kind === "renewal") para("Renewal session", v("intent") === "leave" ? "The employee doesn't want to continue the contract — offboarding to be prepared." : "The employee wants to continue the contract.");
  if(a.kind === "renewal" && v("intent") === "leave") return;
  tbl({theme:"plain", styles:{font:"helvetica", fontSize:9.5, cellPadding:1.6}, columnStyles:{0:{cellWidth:52, fontStyle:"bold"}}, body:[["Evaluation purpose", T(rrPurpose(a))], ["Review period", T(months.length ? `${rrMon(months[0])} - ${rrMon(months[months.length - 1])} (${months.length} months)` : "-")], ["T1 scorecard", T(c.t1all ? `${c.t1pct}% (${c.t1s}/${c.t1max}) - ${c.band[0]}` : "not complete")], ["T2 behaviour evaluation", T(c.t2all ? `${c.t2} / 100` : "not complete")]]});
  head("T1 · Retain vs Replace scorecard (1-4)");
  tbl({head:[["Criteria", "Score"]], columnStyles:{1:{cellWidth:18, halign:"center"}}, body:RR_T1.flatMap(([L, t, it]) => [[{content:T(`${L}. ${t}`), colSpan:2, styles:{fontStyle:"bold", fillColor:[246, 247, 251]}}]].concat(it.map(([id, l]) => [T(l), String(v("t1:" + id) || "-")]))),
    foot:[[{content:T(`Total ${c.t1s} / ${c.t1max}${c.t1all ? `  ·  ${c.t1pct}%  ·  ${c.band[0]}` : ""}`), colSpan:2, styles:{halign:"right", fontStyle:"bold", fillColor:[241, 243, 248], textColor:[33, 37, 52]}}]]});
  head("T2 · Behaviour evaluation (1-5, out of 100)");
  tbl({head:[["Criteria", "Score", "Marks"]], columnStyles:{1:{cellWidth:16, halign:"center"}, 2:{cellWidth:16, halign:"center"}}, body:RR_T2.flatMap(([g, max, subs]) => [[{content:T(`${g} (max ${max})`), colSpan:3, styles:{fontStyle:"bold", fillColor:[246, 247, 251]}}]].concat(subs.flatMap(([sl, sm, it]) => [[{content:T(`${sl} (out of ${sm}) - ${c.t2sub[sl]}`), colSpan:3, styles:{fontStyle:"italic"}}]].concat(it.map(([id, l, w]) => [T(l), String(v("t2:" + id) || "-"), String((Number(v("t2:" + id)) || 0) * w)]))))),
    foot:[[{content:T(`Total ${c.t2} / 100`), colSpan:3, styles:{halign:"right", fontStyle:"bold", fillColor:[241, 243, 248], textColor:[33, 37, 52]}}]]});
  para("Overall progress", RR_PROGRESS[Number(v("prog")) - 1] || "-"); para("Recommendations", v("rec")); para(a.kind === "monitor" ? "Performance summary during the monitoring period" : "Final comments", v("final"));
  const prod = rrProd(a); head("T3 · Productivity report");
  tbl({head:[["Month", "Sick", "Leave", "Unpaid", "WFH", "Untaken break", "Working hours", "Excess working h.", "Excess break", "Total working h."]], styles:{font:"helvetica", fontSize:7.6, cellPadding:1.4}, columnStyles:Object.fromEntries([1,2,3,4,5,6,7,8,9].map(i => [i, {halign:"right"}])),
    body:prod.map(p => [rrMon(p.ym), p.sick, p.leave, p.unpaid, p.wfh].concat(p.data ? [hm(p.untaken), hm(p.work), hm(p.ot), hm(p.excess), hm(p.total)] : ["-", "-", "-", "-", "-"]).map(String)),
    foot:[["Total"].concat(["sick","leave","unpaid","wfh"].map(f => String(prod.reduce((s, p) => s + p[f], 0)))).concat(["untaken","work","ot","excess","total"].map(f => hm(prod.reduce((s, p) => s + p[f], 0))))]});
  for(const t of a.rrRole || []){ const R = RR_ROLE[t]; head(R.name);
    if(R.cols) tbl({head:[["Month"].concat(R.cols.map(([, l]) => T(l)))], styles:{font:"helvetica", fontSize:R.cols.length > 6 ? 7 : 8.4, cellPadding:1.3}, body:months.map(ym => [rrMon(ym)].concat(R.cols.map(([id, , ty]) => T(ty === "n" ? nf(v(`${t}:${ym}:${id}`)) : v(`${t}:${ym}:${id}`))))),
      foot:[["Total"].concat(R.cols.map(([id, , ty]) => ["n","r"].includes(ty) ? nf(rrSum(months.map(ym => v(`${t}:${ym}:${id}`)), ty)) : ""))]});
    else { tbl({head:[["Progress"].concat(months.map(rrMon)).concat(["Total"])], styles:{font:"helvetica", fontSize:6.6, cellPadding:1}, columnStyles:{0:{cellWidth:34}},
      body:R.groups.flatMap(([g, ms], gi) => [[{content:T(g), colSpan:months.length + 2, styles:{fontStyle:"bold", fillColor:[246, 247, 251]}}]].concat(ms.map(([m, ty], mi) => [T(m)].concat(months.map(ym => T(nf(v(`${t}:${gi}:${mi}:${ym}`))))).concat([nf(rrSum(months.map(ym => v(`${t}:${gi}:${mi}:${ym}`)), ty))]))))});
      if(R.projects){ para("Projects - plans", v(t + ":plans")); para("Projects - realisations", v(t + ":real")); } }
    para("Evidence links", v(t + ":links")); }
}
/* ---------- Overtime claims (4.36) — collection "overtime" (migration 0018) ----------
   overtime/<id> {no, empId, reason, lines:[{date, hours, ok}], total, okTotal, status "hr" → "gm" → "approved" | "rejected" | "cancelled",
                  createdAt, hrBy, hrAt, hrNote, gmId, gmBy, gmAt, gmNote}
   The employee claims hours per date; HRD checks them against the attendance scans and sets the hours it accepts (ok);
   the General Manager approves; Finance is notified. Pay (HRD, Finance, GM only): ok hours ÷ 7.5 × basic salary ÷ effective days
   of the month — "working days" (the employee's own working days minus public holidays) or "days in month − 4" (per company,
   Settings → Companies). Until 4.43.1 a cut-off 3 days before payday moved claims to the next month; since 4.43.2 see otPayMonth / otPm.
   */
const OT_ST = {hr:["Waiting HRD check","p-pending"], gm:["Waiting GM approval","p-pending"], approved:["Approved","p-approved"], rejected:["Rejected","p-rejected"], cancelled:["Cancelled","p-neutral"]};
const OT_H = 7.5;
const otAll = () => (S.R.overtime || []).slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
const otOf = id => (S.R.overtime || []).find(x => x.id === id) || null;
const monthEnd = ym => addDays(iso(new Date(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), 1)), -1);
function paydayOf(ym){ for(let d = monthEnd(ym); d >= `${ym}-01`; d = addDays(d, -1)) if(isWorkday(d, {holCal:"ID"})) return d; return monthEnd(ym); }
const cutoffOf = ym => addDays(paydayOf(ym), -3);
/* 4.43.2: no cut-off any more — pay day is at the end of the month, so overtime is paid with the salary of the month it was worked.
   A date of last month can still be claimed and is paid with this month's salary; older dates can't be claimed. */
function otPayMonth(date, on){ const m = date.slice(0, 7), cur = on.slice(0, 7), prev = addMonths(cur + "-01", -1).slice(0, 7); return m >= cur ? m : m === prev ? cur : null; }
/* the month a line is paid with: the month worked, or — when approved after that month ended — the month of the approval */
const otPm = (l, c) => { const dm = String(l.date || "").slice(0, 7), ref = (c?.status === "approved" ? (c.gmAt || c.updatedAt || today()) : today()).slice(0, 7); return dm >= ref ? dm : ref; };
function effDays(e, ym){
  const end = monthEnd(ym), days = Number(end.slice(8, 10));
  if(coOf(e)?.effDays === "calendar-4") return days - 4;
  let n = 0; for(let d = `${ym}-01`; d <= end; d = addDays(d, 1)) if(isWorkday(d, e)) n++; return n || 1;
}
/* pay for one line (only for people who may see salaries) */
function otLinePay(e, ln, pm){ const sal = salaryAt(e.id, monthEnd(pm)); if(!sal?.basic) return null; return Math.round(Number(ln.ok ?? ln.hours) / OT_H * sal.basic / effDays(e, pm)); }
/* unpaid leave deduction: basic salary ÷ effective days × approved unpaid leave days (working days) in the month */
function unpaidPayFor(e, ym, sal){ const d = leaveMonth(e, ym).unpaid || 0; sal = sal || salaryAt(e.id, monthEnd(ym)); return d && sal?.basic ? Math.round(sal.basic / effDays(e, ym) * d) : 0; }
/* total approved hours of the month ÷ 7.5 × basic salary ÷ effective days — rounded once, on the total */
function otPayFor(empId, ym){ const e = emp(empId); if(!e) return 0; let h = 0;
  for(const c of otAll()) if(c.empId === empId && c.status === "approved") for(const ln of c.lines || []) if(otPm(ln, c) === ym && Number(ln.ok) > 0) h += Number(ln.ok);
  return h ? (otLinePay(e, {ok:h}, ym) || 0) : 0; }
const otSpan = (a, b) => { const x = toMin(a), y = toMin(b); if(x == null || y == null || x === y) return 0; const m = y > x ? y - x : y + 1440 - x; return Math.floor(m / 30) / 2; };   // 4.38.3: hours from start–end (past midnight allowed), in steps of 0.5
const otTime = l => l.start && l.end ? `${l.start}–${l.end}` : "";
const otTotal = (lines, f) => Math.round(lines.reduce((s, l) => s + (Number(l[f]) || 0), 0) * 100) / 100;
const otSeeAll = () => isHR() || isGMe() || isPayroll();
/* what the attendance says about a day (for HRD's check) */
function otDayInfo(e, d){
  const rec = dayRec(e, d); if(!rec) return `<span class="muted">no scan</span>`;
  if(rec.wfh) return "WFH";
  const wd = isWorkday(d, e), sat = daySched(e, d), sc = schedFor(e), en = toMin(sat ? sat.end : sc.end), o = toMin(rec.out);
  const work = rec.work != null ? Number(rec.work) : (rec.in && rec.out ? toMin(rec.out) - toMin(rec.in) : 0), extra = !wd ? work : o != null ? Math.max(0, o - en) : 0;
  return `${esc(rec.in || "?")}–${esc(rec.out || "?")}${!wd ? ` <span class="tag">day off</span>` : ""} · <b>${hm(extra)}</b> ${wd ? `after ${esc(sat ? sat.end : sc.end)}` : "worked"}`;
}
function vOvertime(){
  const tabs = [["mine","My claims"]].concat(isHR() ? [["hr","To check", otAll().filter(c => c.status === "hr").length]] : []).concat(isGMe() ? [["gm","To approve", otAll().filter(c => c.status === "gm").length]] : []).concat(otSeeAll() ? [["all","All claims"]] : []).concat(isLead() && !otSeeAll() ? [["team","My team"]] : []);
  const tab = tabs.some(t => t[0] === S.ui.otTab) ? S.ui.otTab : tabs[1]?.[2] ? tabs[1][0] : "mine";
  const team = new Set(isLead() ? teamAll(S.me).map(x => x.id) : []);
  const list = otAll().filter(c => tab === "mine" ? c.empId === S.me : tab === "hr" ? c.status === "hr" : tab === "gm" ? c.status === "gm" : tab === "team" ? team.has(c.empId) : true);
  const m = today().slice(0, 7);
  return `<div class="page-h"><div><h1>Overtime</h1><p>Claim overtime hours per date. HRD checks them against the attendance, the General Manager approves, and Finance adds them to the payroll.</p></div>
    <div class="row"><button class="btn pri" type="button" data-act="ot-new">${ic("plus")}New overtime claim</button></div></div>
  <div class="note">${ic("clock")}<div>Overtime is paid with the salary of the month it was worked (payday ${fmt(paydayOf(m))}). Claims approved after that month has ended are paid with the next salary.</div></div>
  <section class="card"><div class="card-h"><div class="seg" role="group">${tabs.map(([k, l, n]) => `<button type="button" data-act="ot-tab" data-v="${k}" aria-pressed="${tab === k}">${l}${n ? ` <span class="badge">${n}</span>` : ""}</button>`).join("")}</div></div>
    ${list.length ? `<div class="tw"><table class="t rt"><thead><tr><th>No.</th>${tab === "mine" ? "" : "<th>Employee</th>"}<th>Dates</th><th class="r">Claimed</th><th class="r">Approved</th><th>Status</th></tr></thead><tbody>${list.map(c => `<tr class="click" data-act="ot-open" data-id="${esc(c.id)}">
      <td data-l="No.">${esc(c.no)}</td>${tab === "mine" ? "" : `<td data-l="Employee" class="wide">${who(c.empId, divOf(emp(c.empId)))}</td>`}<td data-l="Dates" class="small">${(c.lines || []).map(l => fmt(l.date)).join(", ")}</td>
      <td data-l="Claimed" class="r num">${c.total} h</td><td data-l="Approved" class="r num">${["gm","approved"].includes(c.status) ? `${c.okTotal} h` : "—"}</td><td data-l="Status"><span class="pill ${OT_ST[c.status]?.[1] || ""}">${OT_ST[c.status]?.[0] || esc(c.status)}</span></td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty">${tab === "mine" ? "You haven't claimed any overtime yet." : "Nothing here."}</div>`}</section>`;
}
function mOtNew(){
  const k = "ot-new", n = Math.max(1, Number(dv(k, "_n", 1)) || 1), rows = Array.from({length:n}, (_, i) => [dv(k, "d" + i, ""), dv(k, "s" + i, ""), dv(k, "e" + i, "")]);
  const tot = Math.round(rows.reduce((s, [, a, b]) => s + otSpan(a, b), 0) * 100) / 100;
  return `<form data-draft="${k}" data-submit="noop" novalidate><div class="md-h"><span class="tile c2">${ic("clock")}</span><h2>New overtime claim</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><label class="f"><span>Reason for the overtime *</span><textarea name="reason" placeholder="e.g. Month-end closing, client event in Ubud">${esc(dv(k, "reason", ""))}</textarea></label>
    <div class="tw"><table class="t"><thead><tr><th>Date *</th><th>Start *</th><th>End *</th><th class="r">Hours</th><th></th></tr></thead><tbody>${rows.map(([d, a, b], i) => `<tr><td><input type="date" name="d${i}" value="${esc(d)}" max="${today()}"></td><td><input type="time" name="s${i}" value="${esc(a)}" data-rerender="1" style="width:auto"></td><td><input type="time" name="e${i}" value="${esc(b)}" data-rerender="1" style="width:auto"></td><td class="r num"><b>${a && b ? otSpan(a, b) + " h" : "—"}</b></td><td class="r">${n > 1 ? `<button class="ib plain" type="button" data-act="ot-row-del" data-v="${i}" aria-label="Remove">${ic("x")}</button>` : ""}</td></tr>`).join("")}
      <tr class="grp"><td colspan="3"><button class="btn sm" type="button" data-act="ot-row-add">${ic("plus")}Add a date</button></td><td class="r num"><b>${tot} h</b></td><td></td></tr></tbody></table></div>
    <p class="small muted" style="margin:0">Enter when the overtime started and ended (an end before the start means past midnight). Hours are counted in steps of 0.5. HRD checks them against the attendance machine and your laptop activity, and may adjust them.</p>
    ${S.ui.otErr ? `<ul class="errs"><li>${esc(S.ui.otErr)}</li></ul>` : ""}</div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="button" data-act="ot-submit">${ic("check")}Submit claim</button></div></form>`;
}
async function otSubmit(){
  const k = "ot-new", n = Math.max(1, Number(dv(k, "_n", 1)) || 1), me0 = me(), t = today();
  const lines = Array.from({length:n}, (_, i) => { const a = dv(k, "s" + i, ""), b = dv(k, "e" + i, ""); return {date:dv(k, "d" + i, ""), start:a, end:b, hours:otSpan(a, b)}; }).filter(l => l.date || l.start || l.end);
  const reason = String(dv(k, "reason", "") || "").trim();
  const dup = lines.find((l, i) => lines.findIndex(x => x.date === l.date) !== i), taken = lines.find(l => otAll().some(c => c.empId === S.me && !["rejected","cancelled"].includes(c.status) && (c.lines || []).some(x => x.date === l.date)));
  const err = !reason ? "Write the reason for the overtime." : !lines.length ? "Add at least one date." : lines.some(l => !/^\d{4}-\d{2}-\d{2}$/.test(l.date)) ? "Every line needs a date." : lines.some(l => !l.start || !l.end) ? "Every date needs a start and an end time." : lines.some(l => !(l.hours > 0 && l.hours <= 16)) ? "Each date must be 0.5 to 16 hours (check the start and end times)." : lines.some(l => l.date > t) ? "Overtime can only be claimed after it was worked." : me0?.joinDate && lines.some(l => l.date < me0.joinDate) ? "A date is before your join date." : dup ? `${fmt(dup.date)} is listed twice.` : taken ? `You already claimed ${fmt(taken.date)}.` : lines.find(l => !otPayMonth(l.date, t)) ? `${fmt(lines.find(l => !otPayMonth(l.date, t)).date)} is too long ago — only this month and last month can be claimed.` : null;
  if(err){ S.ui.otErr = err; renderModal(); return; }
  for(const l of lines) l.pm = otPayMonth(l.date, t);
  const total = otTotal(lines, "hours"), nn = await nextNumber("OT", t.slice(0, 4)), now = new Date().toISOString(), hd = hrdApprover(me0);
  const c = {id:uid("o"), no:`OT/${t.slice(0, 7).replace("-", "/")}/${nn ? String(nn).padStart(4, "0") : Date.now().toString(36).toUpperCase()}`, empId:S.me, reason:reason.slice(0, 1000), lines:lines.sort((a, b) => a.date.localeCompare(b.date)), total, okTotal:null, status:"hr", createdAt:now, updatedAt:now};
  const ok = await run(async () => {
    await store.put("overtime", c);
    for(const h of (hd ? [hd] : activeE().filter(x => x.role === "hrd"))) await notify(h.id, `Overtime claim to check — ${nm(S.me)}`, `${total} h · ${c.lines.map(l => fmt(l.date)).join(", ")}`, "overtime", c.id, "ot_new",
      {heading:"An overtime claim needs your check", intro:`${nm(S.me)} claimed ${total} hour(s) of overtime. Please check the hours against the attendance and approve the hours you accept — it then goes to the General Manager.`, rows:[["Employee", nm(S.me)], ["Dates", c.lines.map(l => `${fmt(l.date)} ${otTime(l)} (${l.hours} h)`).join(", ")], ["Reason", c.reason]], tone:"info", cta:{label:"Open the claim", go:"overtime", ref:c.id}});
    if(me0?.supervisorId) await notify(me0.supervisorId, `${nm(S.me)} claimed overtime`, `${total} h · for your information`, "overtime", c.id, "ot_lead");
    audit("overtime_claimed", c.no, `${total} h`);
  }, `${c.no} sent to HRD.`);
  if(ok){ delete S.drafts[k]; S.ui.otErr = ""; S.modal = null; renderModal(); S.ui.otTab = "mine"; go("overtime"); }
}
function mOtView(){
  const c = otOf(S.modal.id); if(!c) return `<div class="md-b">This claim isn't available.</div>`;
  const e = emp(c.empId) || {}, k = "otv-" + c.id, hrNow = isHR() && c.status === "hr" && c.empId !== S.me, gmNow = isGMe() && c.status === "gm" && c.empId !== S.me, money = seeSalary() && c.empId !== S.me;
  const okv = (l, i) => hrNow ? Math.round((Number(dv(k, "ok" + i, l.ok ?? l.hours)) || 0) * 2) / 2 : (l.ok ?? null);
  const okSum = otTotal(c.lines.map((l, i) => ({ok:okv(l, i)})), "ok"), seeScan = isHR() || isGMe() || (isLead() && teamAll(S.me).some(x => x.id === c.empId));
  const pay = money ? [...new Set(c.lines.map(l => otPm(l, c)))].reduce((s, pm) => { const h = c.lines.reduce((t, l, i) => t + (otPm(l, c) === pm ? Number(okv(l, i)) || 0 : 0), 0), p = h ? otLinePay(e, {ok:h}, pm) : null; return p == null ? s : s + p; }, 0) : 0;
  return `<form data-draft="${k}" data-submit="noop" novalidate><div class="md-h">${av(c.empId)}<h2>Overtime claim<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(c.no)} · ${esc(nm(c.empId))}</span></h2><span class="pill ${OT_ST[c.status]?.[1] || ""}">${OT_ST[c.status]?.[0] || ""}</span><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><div class="kv"><div><span>Employee</span>${esc(e.position || "")} · ${esc(divOf(e))}</div><div><span>Submitted</span>${fmt(String(c.createdAt).slice(0, 10))}</div><div style="grid-column:1/-1"><span>Reason</span>${esc(c.reason)}</div></div>
    <div class="tw"><table class="t rt"><thead><tr><th>Date</th><th class="r">Claimed</th>${seeScan ? "<th>Attendance</th>" : ""}<th class="r">Approved</th><th>Paid with</th>${money ? `<th class="r">Amount</th>` : ""}</tr></thead><tbody>${c.lines.map((l, i) => { const v = okv(l, i), p = money && v != null ? otLinePay(e, {ok:v}, l.pm) : null; return `<tr>
      <td data-l="Date">${fmt(l.date)} <span class="small muted">${DOWL[parse(l.date).getDay()].slice(0, 3)}</span></td><td data-l="Claimed" class="r num">${otTime(l) ? `<span class="small" style="display:block">${esc(otTime(l))}</span>` : ""}${l.hours} h</td>${seeScan ? `<td data-l="Attendance" class="small">${otDayInfo(e, l.date)}</td>` : ""}
      <td data-l="Approved" class="r num">${hrNow ? `<input type="number" name="ok${i}" min="0" max="16" step="0.5" value="${esc(dv(k, "ok" + i, l.ok ?? l.hours))}" data-rerender="1" style="width:90px">` : v != null ? `<b>${v} h</b>` : "—"}</td>
      <td data-l="Paid with" class="small">${MONL[Number(otPm(l, c).slice(5)) - 1]} ${otPm(l, c).slice(0, 4)}</td>${money ? `<td data-l="Amount" class="r num">${p != null ? rp(p) : `<span class="small muted">no salary recorded</span>`}</td>` : ""}</tr>`; }).join("")}
      <tr class="grp"><td><b>Total</b></td><td class="r num"><b>${c.total} h</b></td>${seeScan ? "<td></td>" : ""}<td class="r num"><b>${okSum != null && (hrNow || c.okTotal != null) ? okSum + " h" : "—"}</b></td><td></td>${money ? `<td class="r num"><b>${pay ? rp(pay) : "—"}</b></td>` : ""}</tr></tbody></table></div>
    ${money ? `<p class="small muted" style="margin:0"><span class="tag">confidential</span> Amount = approved hours ÷ ${OT_H} × basic salary ÷ effective days of the month (${coOf(e)?.effDays === "calendar-4" ? "days in the month − 4" : "working days of the month"}).</p>` : ""}
    ${c.hrBy ? `<div class="note">${ic("check")}<div>Checked by ${esc(nm(c.hrBy))} on ${fmt(String(c.hrAt).slice(0, 10))}${c.hrNote ? ` — “${esc(c.hrNote)}”` : ""}</div></div>` : ""}
    ${c.gmBy ? `<div class="note ${c.status === "rejected" ? "warn" : "ok"}">${ic(c.status === "rejected" ? "x" : "check")}<div>${c.status === "rejected" ? "Rejected" : "Approved"} by ${esc(nm(c.gmBy))} on ${fmt(String(c.gmAt).slice(0, 10))}${c.gmNote ? ` — “${esc(c.gmNote)}”` : ""}</div></div>` : ""}
    ${c.status === "rejected" && !c.gmBy && c.hrNote ? "" : ""}
    ${hrNow || gmNow ? `<label class="f"><span>Note ${gmNow ? "(required when rejecting)" : "(required when rejecting; shown to the employee)"}</span><textarea name="note">${esc(dv(k, "note", ""))}</textarea></label>` : ""}
    ${S.ui.otErr ? `<ul class="errs"><li>${esc(S.ui.otErr)}</li></ul>` : ""}</div>
  <div class="md-f">${hrNow ? `<button class="btn bad" type="button" data-act="ot-hr" data-v="0" data-id="${esc(c.id)}">Reject</button><button class="btn ok" type="button" data-act="ot-hr" data-v="1" data-id="${esc(c.id)}">${ic("check")}Approve ${okSum} h & send to GM</button>`
    : gmNow && !((S.realEmpId || S.me) === c.hrBy && gmApprover(emp(c.empId), c.hrBy)?.id !== c.hrBy) ? `<button class="btn bad" type="button" data-act="ot-gm" data-v="0" data-id="${esc(c.id)}">Reject</button><button class="btn ok" type="button" data-act="ot-gm" data-v="1" data-id="${esc(c.id)}">${ic("check")}Approve</button>`
    : c.empId === S.me && c.status === "hr" ? `<button class="btn bad" type="button" data-act="ot-cancel" data-id="${esc(c.id)}">Cancel claim</button><button class="btn" type="button" data-act="close">Close</button>` : `<button class="btn" type="button" data-act="close">Close</button>`}</div></form>`;
}
async function otHR(id, yes){
  const c0 = otOf(id); if(!c0 || !isHR() || c0.status !== "hr" || c0.empId === S.me) return;
  const k = "otv-" + id, note = String(dv(k, "note", "") || "").trim().slice(0, 1000), by = S.realEmpId || S.me, now = new Date().toISOString(), c = clone(c0);
  if(!yes && !note){ S.ui.otErr = "Write why the claim is rejected."; renderModal(); return; }
  c.lines = c.lines.map((l, i) => Object.assign({}, l, {ok:Math.max(0, Math.min(16, Math.round((Number(dv(k, "ok" + i, l.ok ?? l.hours)) || 0) * 2) / 2))}));
  c.okTotal = otTotal(c.lines, "ok");
  if(yes && !c.okTotal){ S.ui.otErr = "No hours are approved — reject the claim instead."; renderModal(); return; }
  Object.assign(c, {hrBy:by, hrAt:now, hrNote:note, updatedAt:now});
  const gm = gmApprover(emp(c.empId), by);
  if(yes){ c.status = "gm"; c.gmId = gm?.id || null; } else c.status = "rejected";
  const ok = await run(async () => {
    await store.put("overtime", c);
    if(yes && gm) await notify(gm.id, `Overtime to approve — ${nm(c.empId)}`, `${c.okTotal} h checked by ${nm(by)}`, "overtime", c.id, "ot_gm",
      {heading:"An overtime claim is waiting for your approval", intro:`HRD (${nm(by)}) checked the overtime of ${nm(c.empId)} and approved ${c.okTotal} hour(s).`, rows:[["Employee", nm(c.empId)], ["Dates", c.lines.map(l => `${fmt(l.date)} ${otTime(l)} (${l.ok} h)`).join(", ")], ["Reason", c.reason]], tone:"info", cta:{label:"Open the claim", go:"overtime", ref:c.id}});
    if(!yes) await notify(c.empId, "Your overtime claim was rejected", `${c.no} · “${note.slice(0, 100)}”`, "overtime", c.id, "ot_result", {heading:"Your overtime claim was not approved", intro:`HRD rejected ${c.no}.`, quote:note, tone:"bad", cta:{label:"Open the claim", go:"overtime", ref:c.id}});
    audit(yes ? "overtime_checked" : "overtime_rejected", c.no, `${c.okTotal} h`);
  }, yes ? (gm ? `Sent to ${gm.name} for approval.` : "Checked — but no General Manager is set (Settings → Approval Flows).") : "Claim rejected.");
  if(ok){ delete S.drafts[k]; S.ui.otErr = ""; S.modal = null; renderModal(); render(); }
}
async function otGM(id, yes){
  const c0 = otOf(id); if(!c0 || !isGMe() || c0.status !== "gm" || c0.empId === S.me) return;
  if((S.realEmpId || S.me) === c0.hrBy && gmApprover(emp(c0.empId), c0.hrBy)?.id !== c0.hrBy){ toast("You checked this claim — another General Manager approves it."); return; }
  const k = "otv-" + id, note = String(dv(k, "note", "") || "").trim().slice(0, 1000), by = S.realEmpId || S.me, now = new Date().toISOString();
  if(!yes && !note){ S.ui.otErr = "Write why the claim is rejected."; renderModal(); return; }
  const c = Object.assign(clone(c0), {status:yes ? "approved" : "rejected", gmBy:by, gmAt:now, gmNote:note, updatedAt:now});
  /* approved after the month worked has ended → paid with this month's salary (4.43.2) */
  if(yes) c.lines = c.lines.map(l => { const pm = otPm(l, c), dm = String(l.date).slice(0, 7); return Object.assign({}, l, {pm}, pm !== dm ? {pmMoved:dm} : {}); });
  const ok = await run(async () => {
    await store.put("overtime", c);
    await notify(c.empId, yes ? "Your overtime is approved" : "Your overtime claim was rejected", yes ? `${c.okTotal} h · paid with the ${[...new Set(c.lines.filter(l => l.ok > 0).map(l => MONL[Number(l.pm.slice(5)) - 1]))].join(" / ")} salary` : `“${note.slice(0, 100)}”`, "overtime", c.id, "ot_result",
      yes ? {heading:"Your overtime is approved", intro:`The General Manager approved ${c.okTotal} hour(s) of overtime (${c.no}). It is paid with your salary.`, rows:c.lines.map(l => [fmt(l.date), `${l.ok} of ${l.hours} h`]), tone:"ok", cta:{label:"Open the claim", go:"overtime", ref:c.id}}
        : {heading:"Your overtime claim was not approved", intro:`The General Manager rejected ${c.no}.`, quote:note, tone:"bad", cta:{label:"Open the claim", go:"overtime", ref:c.id}});
    if(yes) for(const f of financeTeam()) if(f.id !== by) await notify(f.id, "Overtime approved — add it to the payroll", `${nm(c.empId)} · ${c.okTotal} h`, "overtime", c.id, "ot_finance",
      {heading:"Approved overtime for the payroll", intro:`The General Manager approved ${c.okTotal} hour(s) of overtime for ${nm(c.empId)}. The amount is filled in the Overtime column of the salary template.`, rows:[["Employee", nm(c.empId)], ["Hours", c.lines.filter(l => l.ok > 0).map(l => `${fmt(l.date)}: ${l.ok} h`).join(", ")], ["Payroll month", [...new Set(c.lines.filter(l => l.ok > 0).map(l => `${MONL[Number(l.pm.slice(5)) - 1]} ${l.pm.slice(0, 4)}`))].join(", ")]], tone:"ok", cta:{label:"Open Overtime", go:"overtime", ref:c.id}});
    if(c.hrBy && c.hrBy !== by) await notify(c.hrBy, `Overtime ${yes ? "approved" : "rejected"} by the GM — ${nm(c.empId)}`, c.no, "overtime", c.id, "ot_result");
    audit(yes ? "overtime_approved" : "overtime_rejected", c.no, `${c.okTotal} h`);
  }, yes ? "Approved — Finance was notified." : "Claim rejected.");
  if(ok){ delete S.drafts[k]; S.ui.otErr = ""; S.modal = null; renderModal(); render(); }
}
async function otCancel(id){
  const c0 = otOf(id); if(!c0 || c0.empId !== S.me || c0.status !== "hr") return;
  const ok = await run(() => store.put("overtime", Object.assign(clone(c0), {status:"cancelled", updatedAt:new Date().toISOString()})), "Claim cancelled.");
  if(ok){ S.modal = null; renderModal(); render(); }
}
function mAppr(){
  const a = apOf(S.modal.id); if(!a) return `<div class="md-b">This review isn't available.</div>`;
  const e = emp(a.empId) || {}, k = "ap-" + a.id, can = apCanEdit(a), key = apKey(a), dec = (apV2(a) ? AP_DEC2[a.stage] : AP_DECISIONS[key]) || [];
  const tplPick = can && S.drafts[k]?.tplId !== undefined ? S.drafts[k].tplId : undefined, items = apItems(a, tplPick), tplNow = a.items && tplPick === undefined ? {name:a.tplName || "Standard"} : apTplOf(a, tplPick);
  const v = (n, d) => dv(k, n, a[n] ?? d), sc = Object.fromEntries(items.map(([id]) => [id, Number(dv(k, "s:" + id, a.scores?.[id] || 0))]));
  const score = apScore(items, sc), band = apBand(score), att = apAttendance(a), init = a.kind === "probation" && a.stage !== "initial" ? apOf(`${a.empId}-prob-initial`) : null;
  const ro = can ? "" : "disabled", hr = isMgmt() && ["shared","acknowledged"].includes(a.status) && !isSal(a), mineAck = a.empId === S.me && a.status === "shared";
  const txt = (n, l, ph, hint) => `<label class="f"><span>${l}</span><textarea name="${n}" ${ro} placeholder="${esc(ph || "")}">${esc(v(n, ""))}</textarea>${hint ? `<small>${hint}</small>` : ""}</label>`;
  return `<form data-draft="${k}" data-submit="noop" novalidate><div class="md-h">${av(a.empId)}<h2>${esc(e.name || "")}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(apTitle(a))} · due ${fmt(a.due)} · reviewer ${esc(a.reviewerId ? nm(a.reviewerId) : "—")}</span></h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack">${apStepper(a)}
    <div class="kv ap-kv"><div><span>Position</span>${esc(e.position || "—")} · ${esc(jobOf(e))}</div><div><span>Joined</span>${fmt(e.joinDate)}${e.contract?.type ? ` · ${esc(e.contract.type)}${e.contract.end ? ` until ${fmt(e.contract.end)}` : ""}` : ""}</div>
      ${att ? `<div><span>Attendance ${a.kind === "probation" ? "since joining" : "last 6 months"}</span>${att.rate}% · ${att.present} present, ${att.late} late, <b${att.absent ? ` style="color:var(--bad)"` : ""}>${att.absent} absent</b>, ${att.leave} leave, ${att.wfh} WFH</div>` : ""}</div>
    ${(a.kind === "probation" && a.stage === "initial" && !apV2(a)) || apRR(a) ? "" : `<div class="row" style="gap:10px;align-items:center"><span class="small muted">Review template</span>${can && a.kind !== "custom" && (AP_TPLS(apType(a)).length || a.tplId) ? `<select name="tplId" data-rerender="1" style="width:auto" aria-label="Review template"><option value="">Automatic — ${esc(apTplFor(e, apType(a)).name)}</option>${AP_TPLS(apType(a)).map(t => `<option value="${esc(t.id)}" ${(tplPick !== undefined ? tplPick : a.tplId || "") === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select>${a.items && tplPick !== undefined && tplPick !== (a.tplId || "") ? `<span class="small" style="color:var(--warn,#b26205)">Scores for items that are not in the new template are dropped.</span>` : ""}` : `<span class="tag">${esc(tplNow.name)}</span>`}</div>`}
    ${apRR(a) ? apRRForm(a, k, ro) : apV2(a) ? apProbForm(a, k, ro, tplPick) : `${a.kind === "probation" && a.stage === "initial" ? `<h3 class="sub">Onboarding activities</h3><div class="ap-acts">${AP_ACTS.map(([id, l]) => `<div class="apq-act"><b>${esc(l)}</b><select name="act:${id}" ${ro}>${AP_ACT_ST.map(([s, sl]) => `<option value="${s}" ${dv(k, "act:" + id, a.acts?.[id]?.st || "todo") === s ? "selected" : ""}>${sl}</option>`).join("")}</select><input type="text" name="actn:${id}" ${ro} placeholder="Note (optional)" value="${esc(dv(k, "actn:" + id, a.acts?.[id]?.note || ""))}"></div>`).join("")}</div>
      ${txt("objectives", "Probation objectives (what success looks like by the final review)", "e.g. Handle 15 client cases independently by week 8; learn the CRM and visa SOP.", "These objectives are shown again in the Mid and Final reviews.")}`
    : `${init?.objectives ? `<div class="note">${ic("info")}<div><b>Probation objectives agreed at the start:</b><br>${esc(init.objectives).replace(/\n/g, "<br>")}</div></div>` : ""}
      <h3 class="sub">${a.kind === "probation" ? "Competencies" : "KPI scorecard"} <span class="small muted" style="font-weight:400">1 = ${AP_SCALE[0][1]} · 3 = ${AP_SCALE[2][1]} · 5 = ${AP_SCALE[4][1]}</span></h3>
      <div class="ap-kpis">${items.map(([id, l, w, h]) => `<div class="ap-kpi"><div><b>${esc(l)}</b>${a.kind !== "probation" ? ` <span class="tag">${w}%</span>` : ""}<small>${esc(h)}</small></div>
        <div class="score" role="radiogroup" aria-label="${esc(l)}">${[1,2,3,4,5].map(n => `<label title="${AP_SCALE[n-1][1]}"><input type="radio" name="s:${id}" value="${n}" ${sc[id] === n ? "checked" : ""} ${ro}><span>${n}</span></label>`).join("")}</div>
        <input type="text" name="kn:${id}" ${ro} placeholder="Evidence / example (optional)" value="${esc(dv(k, "kn:" + id, a.kpiNotes?.[id] || ""))}"></div>`).join("")}
        <div class="ap-total"><span>${a.kind === "probation" ? "Average" : "Weighted score"}</span><b id="ap-score">${score ? score.toFixed(2) : "—"}</b><span id="ap-band">${band ? `<span class="pill p-info">${band[0]} · ${esc(band[1])}</span>` : ""}</span></div></div>
      ${a.kind === "monitor" ? txt("monSummary", "Performance summary during the monitoring period", "How did the employee perform since the last salary review? Were the agreed points improved?", "Required. HRD reads this before deciding on the salary increase.") : ""}
      ${isSal(a) ? `<div class="note">${ic("info")}<div><b>Salary guide by rating:</b> A 8–10% · B 5–7% · C 3–4% · D 0% with a development plan · E 0% with a PIP. ${band ? `This score suggests <b>${esc(band[2])}</b>.` : ""} HRD decides the amount, the General Manager approves it. Salary amounts are never shown to you or the employee.</div></div>` : ""}
      ${txt("strengths", "Strengths", "What went well, with examples")}${txt("improvements", "Areas to improve", "Be specific — what should change, and how")}
      ${txt("goals", a.kind === "probation" ? "Plan until the next review" : "Goals & development plan for the next period", "Measurable goals, training, support from the supervisor")}`}
    <div class="fields"><label class="f"><span>${a.kind === "probation" && a.stage === "initial" ? "Status after onboarding" : "Recommendation"}</span><select name="decision" ${ro}><option value="">— choose —</option>${dec.map(d => `<option ${v("decision", "") === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
      ${a.kind === "renewal" ? `<label class="f"><span>Renewal length</span><select name="renewMonths" ${ro}>${["","6","12","24"].map(m => `<option value="${m}" ${String(v("renewMonths", "")) === m ? "selected" : ""}>${m ? m + " months" : "—"}</option>`).join("")}</select></label>` : ""}
      <label class="f"><span>Session date</span><input type="date" name="sessionDate" ${ro} value="${esc(v("sessionDate", ""))}"><small>The 1:1 meeting where you go through this with ${esc(first(a.empId))}.</small></label></div>
    ${txt("sessionNotes", "Session notes", "What was discussed and agreed in the meeting")}`}
    ${a.ackAt || a.employeeComment ? `<div class="note ${a.ackAt ? "" : "warn"}">${ic(a.ackAt ? "check" : "info")}<div><b>${esc(first(a.empId))} ${a.ackAt ? `acknowledged on ${fmt(a.ackAt.slice(0, 10))}` : "commented"}.</b>${a.employeeComment ? `<br>“${esc(a.employeeComment)}”` : ""}</div></div>` : ""}
    ${mineAck ? `<div class="card" style="border-color:var(--pri)"><div class="card-b stack"><b>Your acknowledgement</b><p class="small muted" style="margin:0">Confirm that ${esc(first(a.reviewerId))} went through this review with you. Acknowledging means you received it — not that you agree. Add your own view if you like.</p>
      <label class="f"><span>Your comment (optional)</span><textarea name="employeeComment">${esc(dv(k, "employeeComment", ""))}</textarea></label><div><button class="btn pri" type="button" data-act="ap-ack" data-id="${esc(a.id)}">${ic("check")}I've received this review</button></div></div></div>` : ""}
    ${a.status === "closed" && !isSal(a) ? `<div class="note">${ic("shield")}<div><b>Signed off by ${esc(nm(a.hrBy))} on ${fmt((a.hrAt || "").slice(0, 10))}</b> — final decision: ${esc(a.hrDecision || a.decision || "—")}${a.hrNote ? `<br>${esc(a.hrNote)}` : ""}</div></div>` : ""}
    ${hr ? `<div class="card" style="border-color:var(--warn,#b26205)"><div class="card-b stack"><b>HR sign-off</b>${a.status === "shared" ? `<p class="small muted" style="margin:0">${esc(first(a.empId))} hasn't acknowledged yet (shared ${fmt((a.sharedAt || "").slice(0, 10))}). You can still sign off.</p>` : ""}
      <div class="fields"><label class="f"><span>Final decision</span><select name="hrDecision">${dec.map(d => `<option ${dv(k, "hrDecision", a.decision) === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label></div>
      <label class="f"><span>HR note</span><textarea name="hrNote" placeholder="e.g. Contract renewal letter to be issued by 15 Nov.">${esc(dv(k, "hrNote", ""))}</textarea></label>
      <div><button class="btn pri" type="button" data-act="ap-sign" data-id="${esc(a.id)}">${ic("shield")}Sign off & close</button></div></div></div>` : ""}
    ${isSal(a) ? apSalBlock(a, k) : ""}
    ${isMgmt() && apOpen(a) ? `<details><summary class="small" style="cursor:pointer">Reassign or cancel</summary><div class="row" style="margin-top:8px"><select id="ap-reviewer">${activeE().filter(x => x.id !== a.empId).map(x => `<option value="${x.id}" ${x.id === a.reviewerId ? "selected" : ""}>${esc(x.name)} · ${esc(x.position)}</option>`).join("")}</select><button class="btn sm" type="button" data-act="ap-reassign" data-id="${esc(a.id)}">Reassign</button><button class="btn sm" type="button" data-act="ap-cancel" data-id="${esc(a.id)}">${S.ui.apCancel === a.id ? "Tap again to cancel" : "Cancel review"}</button></div></details>` : ""}
    ${(a.history || []).length ? `<details><summary class="small" style="cursor:pointer">History (${a.history.length})</summary><ul class="tl" style="padding:8px 0 0">${[...a.history].reverse().map(h => `<li><div class="meta"><span class="tag">${esc(h.action)}</span><span>${fmt(String(h.at).slice(0, 10))}</span><span>${esc(h.by ? nm(h.by) : "HRM")}</span></div>${h.note ? `<p>${esc(h.note)}</p>` : ""}</li>`).join("")}</ul></details>` : ""}
    ${S.ui.apErr ? `<ul class="errs"><li>${esc(S.ui.apErr)}</li></ul>` : ""}
  </div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Close</button>${a.status !== "scheduled" && a.status !== "cancelled" ? `<button class="btn" type="button" data-act="ap-pdf" data-id="${esc(a.id)}">${ic("download")}Download PDF</button>` : ""}${can ? `<button class="btn" type="button" data-act="ap-save" data-id="${esc(a.id)}">Save draft</button><button class="btn pri" type="button" data-act="ap-share" data-id="${esc(a.id)}">${ic("users")}Share in session</button>` : ""}</div></form>`;
}
/* ---------- review → PDF (built in the browser with jsPDF; same people who can open the review can download it) ---------- */
let pdfP = null;
function loadPDF(){
  if(window.jspdf?.jsPDF?.API?.autoTable) return Promise.resolve(window.jspdf.jsPDF);
  return pdfP = pdfP || new Promise((res, rej) => {
    const add = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    add("vendor/jspdf/jspdf.umd.min.js").then(() => add("vendor/jspdf/jspdf.plugin.autotable.min.js")).then(() => res(window.jspdf.jsPDF)).catch(e => { pdfP = null; rej(e); });
  });
}
async function imgData(src){
  if(!src) return null; if(/^data:image\//.test(src)) return src;
  return new Promise(r => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext("2d").drawImage(im, 0, 0); r(c.toDataURL("image/png")); } catch(e){ r(null); } }; im.onerror = () => r(null); im.src = src; });
}
async function apPdf(id){
  const a = apOf(id); if(!a) return; const e = emp(a.empId) || {};
  if(apV2(a)) return apPdfProb(a);
  let JsPDF; try { JsPDF = await loadPDF(); } catch(err){ toast("Couldn't load the PDF tool. Check your connection and try again."); return; }
  const T = x => String(x ?? "").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[—]/g, "-").replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF\u2013\u2022\u20AC]/g, "");
  const d = new JsPDF({unit:"mm", format:"a4"}), W = 210, M = 16, CW = W - 2 * M, CO = coOf(e), C = CO ? {name:CO.name, logo:CO.logo || company().logo} : company();
  const ink = [33, 37, 52], mute = [110, 116, 135], line = [222, 225, 232], acc = [52, 84, 209];
  let y = M;
  const logo = await imgData(C.logo || "assets/logo.png");
  if(logo){ try { const pr = d.getImageProperties(logo), h = 11, w = Math.min(60, h * pr.width / pr.height); d.addImage(logo, "PNG", M, y, w, h); } catch(err){} }
  d.setFont("helvetica", "bold"); d.setFontSize(12); d.setTextColor(...ink); d.text(T(C.name || "ONEderland"), W - M, y + 5, {align:"right"});
  d.setFont("helvetica", "normal"); d.setFontSize(8.5); d.setTextColor(...mute); d.text("Human Resources · Confidential", W - M, y + 10, {align:"right"});
  y += 15; d.setDrawColor(...acc); d.setLineWidth(.8); d.line(M, y, W - M, y); y += 9;
  d.setFont("helvetica", "bold"); d.setFontSize(16); d.setTextColor(...ink); d.text(T(apTitle(a)), M, y); y += 6;
  d.setFont("helvetica", "normal"); d.setFontSize(9.5); d.setTextColor(...mute);
  d.text(T(`Status: ${(AP_STATUS[a.status] || [a.status])[0]}  ·  Due ${fmt(a.due)}${a.sessionDate ? `  ·  Session ${fmt(a.sessionDate)}` : ""}${!(a.kind === "probation" && a.stage === "initial") && !apRR(a) ? `  ·  Template: ${a.tplName || (a.items ? "Standard" : apTplOf(a).name)}` : ""}`), M, y); y += 5;
  const tbl = (o) => { d.autoTable(Object.assign({startY:y, margin:{left:M, right:M}, theme:"grid", styles:{font:"helvetica", fontSize:9, cellPadding:2.2, textColor:ink, lineColor:line, lineWidth:.2, valign:"top"},
    headStyles:{fillColor:[241, 243, 248], textColor:ink, fontStyle:"bold"}}, o)); y = d.lastAutoTable.finalY + 6; };
  const head = t => { if(y > 265){ d.addPage(); y = M; } d.setFont("helvetica", "bold"); d.setFontSize(11); d.setTextColor(...acc); d.text(T(t), M, y); y += 2.5; };
  const para = (label, text) => { if(!String(text || "").trim()) return; head(label); tbl({body:[[T(text)]], theme:"plain", styles:{font:"helvetica", fontSize:9.5, cellPadding:{top:2, bottom:1, left:0, right:0}, textColor:ink}}); };
  const att = apAttendance(a), init = a.kind === "probation" && a.stage !== "initial" ? apOf(`${a.empId}-prob-initial`) : null;
  y += 2; tbl({theme:"plain", styles:{font:"helvetica", fontSize:9.5, cellPadding:1.6, textColor:ink}, columnStyles:{0:{textColor:mute, cellWidth:34}, 2:{textColor:mute, cellWidth:30}},
    body:[["Employee", T(e.name), "Employee ID", T(e.empNo || "-")], ["Position", T(`${e.position || "-"} · ${jobOf(e)}`), "Division", T(divOf(e) || "-")],
      ["Office", T(e.office || "-"), "Joined", T(fmt(e.joinDate))], ["Contract", T(e.contract?.type ? `${e.contract.type}${e.contract.end ? " until " + fmt(e.contract.end) : ""}` : "-"), "Reviewer", T(a.reviewerId ? nm(a.reviewerId) : "-")]]
      .concat(att ? [["Attendance", {content:T(`${a.kind === "probation" ? "Since joining" : "Last 6 months"}: ${att.rate}% · ${att.present} present, ${att.late} late, ${att.absent} absent, ${att.leave} leave, ${att.wfh} WFH`), colSpan:3}]] : [])});
  if(a.kind === "probation" && a.stage === "initial"){
    head("Onboarding activities"); tbl({head:[["Activity", "Status", "Note"]], columnStyles:{1:{cellWidth:30}}, body:AP_ACTS.map(([k, l]) => [T(l), T((AP_ACT_ST.find(x => x[0] === (a.acts?.[k]?.st || "todo")) || [, ""])[1]), T(a.acts?.[k]?.note || "")])});
    para("Probation objectives", a.objectives);
  } else if(apRR(a)){ rrPdf(a, {tbl, head, para, T});
  } else {
    if(init?.objectives) para("Probation objectives agreed at the start", init.objectives);
    const items = apItems(a), score = apScore(items, a.scores || {}), band = apBand(score);
    head(a.kind === "probation" ? "Competencies" : "KPI scorecard");
    tbl({head:[["#", a.kind === "probation" ? "Competency" : "KPI"].concat(a.kind !== "probation" ? ["Weight"] : []).concat(["Score", "Evidence / example"])],
      columnStyles:a.kind !== "probation" ? {0:{cellWidth:8}, 2:{cellWidth:16, halign:"center"}, 3:{cellWidth:34}} : {0:{cellWidth:8}, 2:{cellWidth:38}},
      body:items.map(([k, l, w], i) => { const n = Number(a.scores?.[k]) || 0; return [String(i + 1), T(l)].concat(a.kind !== "probation" ? [w + "%"] : []).concat([n ? `${n} - ${AP_SCALE[n - 1][1]}` : "-", T(a.kpiNotes?.[k] || "")]); }),
      foot:[[{content:`${a.kind === "probation" ? "Average" : "Weighted score"}: ${score ? score.toFixed(2) : "-"}${band ? `   ·   Rating ${band[0]} - ${band[1]}` : ""}`, colSpan:a.kind !== "probation" ? 5 : 4, styles:{halign:"right", fontStyle:"bold", fillColor:[241, 243, 248], textColor:ink}}]]});
    if(a.kind === "monitor") para("Performance summary during the monitoring period", a.monSummary);
    para("Strengths", a.strengths); para("Areas to improve", a.improvements); para(a.kind === "probation" ? "Plan until the next review" : "Goals & development plan", a.goals);
  }
  head(a.kind === "probation" && a.stage === "initial" ? "Status after onboarding" : "Recommendation");
  tbl({theme:"plain", styles:{font:"helvetica", fontSize:9.5, cellPadding:1.6, textColor:ink}, columnStyles:{0:{textColor:mute, cellWidth:52}},
    body:[["Reviewer's recommendation", T(a.decision || "-")]].concat(a.kind === "renewal" && a.renewMonths ? [["Renewal length", `${a.renewMonths} months`]] : [])});
  para("Session notes", a.sessionNotes);
  if(a.ackAt || a.employeeComment) para("Employee acknowledgement", `${a.ackAt ? `Acknowledged on ${fmt(a.ackAt.slice(0, 10))}.` : "Not acknowledged yet."}${a.employeeComment ? `\nComment: ${a.employeeComment}` : ""}`);
  if(a.status === "closed") para("HR sign-off", `Signed off by ${nm(a.hrBy)} on ${fmt((a.hrAt || "").slice(0, 10))}.\nFinal decision: ${a.hrDecision || a.decision || "-"}${a.hrNote ? `\n${a.hrNote}` : ""}`);
  // signatures
  if(y > 240){ d.addPage(); y = M + 4; } y += 6;
  /* e-paraf: filled in automatically from the HRM record — reviewer when shared, employee when they press "I've received this review"
     (time set by the database), HRD at sign-off */
  const sw = (CW - 12) / 3, sig = [["Reviewer", a.reviewerId ? nm(a.reviewerId) : "", a.sharedAt, "Shared in the review session"], ["Employee", e.name, a.ackAt, "Received the review"], ["HRD", a.hrBy ? nm(a.hrBy) : "", a.hrAt, "Signed off"]];
  const ini = n => String(n || "").trim().split(/\s+/).filter(Boolean).slice(0, 3).map(w => w[0].toUpperCase()).join(".") + ".";
  const tm = at => { const t = new Date(at); return isNaN(t) ? "" : `${fmt(iso(t))} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`; };
  sig.forEach(([role, name, at, what], i) => { const x = M + i * (sw + 6); d.setFont("helvetica", "normal"); d.setFontSize(9); d.setTextColor(...mute); d.text(role, x, y);
    if(at && name){ d.setDrawColor(...acc); d.setLineWidth(.35); d.roundedRect(x, y + 2.5, sw, 16, 1.5, 1.5);
      d.setFont("times", "bolditalic"); d.setFontSize(17); d.setTextColor(...acc); d.text(T(ini(name)), x + 3, y + 11.5);
      d.setFont("helvetica", "normal"); d.setFontSize(6.8); d.text(T(what), x + 3, y + 15.2); d.text("e-paraf via HRM", x + sw - 2.5, y + 15.2, {align:"right"}); }
    d.setDrawColor(...line); d.setLineWidth(.3); d.line(x, y + 20, x + sw, y + 20); d.setTextColor(...ink); d.setFont("helvetica", "bold"); d.setFontSize(9); d.text(T(name || " "), x, y + 25);
    d.setFont("helvetica", "normal"); d.setTextColor(...mute); d.text(at ? `Date: ${T(tm(at))}` : "Date:", x, y + 30); });
  const n = d.getNumberOfPages();
  for(let i = 1; i <= n; i++){ d.setPage(i); d.setFont("helvetica", "normal"); d.setFontSize(7.5); d.setTextColor(...mute);
    d.text(T(`Confidential - ${C.name || "ONEderland"} HRM · generated ${fmt(today())} by ${nm(S.me)}`), M, 290); d.text(`Page ${i} of ${n}`, W - M, 290, {align:"right"}); }
  const fname = `Review_${(e.name || "employee").replace(/[^A-Za-z0-9]+/g, "_")}_${apTitle(a).replace(/[^A-Za-z0-9]+/g, "_")}_${a.due || today()}.pdf`.replace(/_+/g, "_");
  d.save(fname); audit("review_pdf", `${e.empNo || ""} ${e.name || ""}`, apTitle(a));
}
/* ---------- Settings → Review Templates ---------- */
function apTplSettings(ro){
  const act = activeE().filter(e => !e.system), used = (t, type) => act.filter(e => apTplFor(e, type) === t).length;
  const chips = (a, none) => (a || []).length ? a.map(x => `<span class="tag">${esc(x)}</span>`).join(" ") : `<span class="muted small">${none}</span>`;
  const what = t => t.type === "probation" ? `${(t.crit || []).length || AP_PCRIT.length} rated items in Mid & Final${t.objectives ? " · objectives pre-filled" : ""}${t.devPlan ? " · development plan pre-filled" : ""}` : `${(t.kpi || []).length || AP_KPI.length} KPI items`;
  const card = (t, std, type) => `<div class="li" style="flex-wrap:wrap;gap:10px;align-items:flex-start"><div class="grow" style="min-width:240px"><b>${esc(t.name)}</b>${std ? ` <span class="tag">default</span>` : ""}
      ${type === "other" ? "" : `<div class="small" style="margin-top:4px">${std ? `<span class="muted">Used when no other template matches.</span>` : `Division: ${chips(t.divisions, "all")} · Job level: ${chips(t.jobLevels, "all")}`}</div>`}
      <div class="small muted" style="margin-top:4px">${what(t)}${type === "other" ? "" : ` · ${used(t, type)} active employee${used(t, type) === 1 ? "" : "s"}`}</div></div>
    ${ro ? "" : `<div class="row" style="gap:6px">${std ? "" : `<button class="btn sm" type="button" data-act="aptpl-edit" data-id="${esc(t.id)}">${ic("edit")}Edit</button>`}<button class="btn sm" type="button" data-act="aptpl-new" data-id="${esc(t.id)}" data-v="${type}">${ic("plus")}Copy</button>${std ? "" : `<button class="btn sm link" type="button" data-act="aptpl-del" data-id="${esc(t.id)}">${S.ui.aptplDel === t.id ? "Tap again to delete" : "Delete"}</button>`}</div>`}</div>`;
  return `<div class="card-b"><p class="muted" style="margin:0">One template per type and per division or role. The automatic reviews use the template of their type that fits the employee best — division <b>and</b> job level first, then division, then job level — or <b>Standard</b> if none fits; the reviewer can pick another one before sharing. A probation template covers the whole group <b>Initial → Mid → Final</b>. Once a review is started it keeps its own copy, so editing a template only changes reviews that haven't started.</p></div>
    ${AP_TYPES.map(([type, label, hint]) => `<div class="card-h" style="border-top:1px solid var(--line)"><span class="tile ${type === "probation" ? "c3" : type === "other" ? "c5" : "c4"}">${ic(type === "probation" ? "user" : type === "other" ? "star" : type === "salary" ? "chart" : "doc")}</span><h2>${label}</h2><span class="small muted">${hint}</span></div>
      ${type === "salary" ? `<div class="card-b stack" style="padding-bottom:0"><b>Retain vs Replace report — role report per position</b><p class="small muted" style="margin:0">Salary increase, monitoring and contract renewal reviews use the Retain vs Replace report (T1 scorecard, T2 behaviour, T3 productivity from the system). Tick which role report (T4–T7) each position fills in; the supervisor can still change it in the review. Positions come from the employee profiles — a new position appears here as soon as someone has it.</p>
        <div class="tw"><table class="t"><thead><tr><th>Position</th>${Object.values(RR_ROLE).map(R => `<th title="${esc(R.who)}">${esc(R.name)}</th>`).join("")}</tr></thead><tbody>${rrPositions().map(ps => `<tr><td class="wide">${esc(ps)}</td>${Object.keys(RR_ROLE).map(t => `<td><input type="checkbox" data-cfg="rrMapPos.${rrKey(ps)}.${t}" ${(cfg().rrMapPos || {})[rrKey(ps)]?.[t] ? "checked" : ""} ${ro ? "disabled" : ""} aria-label="${esc(ps)} — ${esc(RR_ROLE[t].name)}"></td>`).join("")}</tr>`).join("") || `<tr><td colspan="6" class="muted">No positions yet — they come from the employee profiles.</td></tr>`}</tbody></table></div></div>` : ""}
      ${type === "probation" ? `<div class="card-b row" style="gap:12px;flex-wrap:wrap;padding-bottom:0">${Object.entries(AP_STAGE).map(([k, l]) => `<label class="f" style="max-width:170px"><span>${l} review: day</span><input type="number" min="1" max="365" data-cfg="probDays.${k}" value="${probDays()[k]}" ${ro ? "disabled" : ""}><small>after the join date</small></label>`).join("")}</div>` : ""}
      <div class="list">${AP_STDS[type] ? card(AP_STDS[type], true, type) : ""}${AP_TPLS(type).map(t => card(t, false, type)).join("") || (type === "other" ? `<div class="empty">No review types yet — e.g. “Annual review”, “Quarterly check-in”, “Project review”.</div>` : "")}</div>
      ${ro ? "" : `<div class="card-b"><button class="btn sm" type="button" data-act="aptpl-new" data-id="" data-v="${type}">${ic("plus")}New ${type === "other" ? "review type" : "template"}</button></div>`}`).join("")}`;
}
function mApTpl(){
  const W = S.ui.tplEdit; if(!W) return "";
  const kpi = W.type !== "probation", sec = kpi ? "kpi" : "crit";
  const row = (it, i) => `<div class="row" style="gap:6px;align-items:flex-start;flex-wrap:wrap;padding:8px 0;border-top:1px solid var(--line)"><span class="tag" style="margin-top:8px">${i + 1}</span>
      <input type="text" data-tpl="${sec}.${i}.1" value="${esc(it[1])}" placeholder="${kpi ? "e.g. Guest satisfaction score" : "e.g. Product knowledge"}" style="flex:2 1 200px" aria-label="Item name">
      ${kpi ? `<label class="row" style="gap:4px;flex:0 0 auto"><input type="number" data-tpl="${sec}.${i}.2" value="${Number(it[2]) || 0}" min="0" max="100" style="width:72px" aria-label="Weight"><span class="small muted">%</span></label>` : ""}
      <input type="text" data-tpl="${sec}.${i}.3" value="${esc(it[3] || "")}" placeholder="What good looks like (shown to the reviewer)" style="flex:3 1 260px" aria-label="Description">
      <button class="ib plain" type="button" data-act="aptpl-row-del" data-v="${sec}.${i}" aria-label="Remove item">${ic("trash")}</button></div>`;
  const sum = (W.kpi || []).reduce((s, x) => s + (Number(x[2]) || 0), 0);
  const box = (name, list, cur) => `<div class="row" style="gap:10px;flex-wrap:wrap">${list.map(x => `<label class="chk"><input type="checkbox" data-tplset="${name}" value="${esc(x)}" ${cur.includes(x) ? "checked" : ""}><span>${esc(x)}</span></label>`).join("") || `<span class="muted small">None set up yet</span>`}</div>`;
  const typeL = (AP_TYPES.find(t => t[0] === W.type) || [, "Review"])[1];
  return `<div class="md-h"><span class="tile c4">${ic("star")}</span><h2>${W.isNew ? "New" : "Edit"} · ${esc(typeL)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><label class="f"><span>${W.type === "other" ? "Review name (shown as the title of the review)" : "Template name"}</span><input type="text" data-tpl="name" value="${esc(W.name)}" placeholder="${W.type === "other" ? "e.g. Annual review" : W.type === "probation" ? "e.g. Probation — Software Engineer" : "e.g. Hospitality — Front Office"}"></label>
    ${W.type === "other" ? "" : `<div><h3 class="sub">Used for division</h3><p class="small muted" style="margin:0 0 6px">Leave all unticked to use it for every division.</p>${box("divisions", cfg().divisions || [], W.divisions)}</div>
    <div><h3 class="sub">Used for job level</h3><p class="small muted" style="margin:0 0 6px">Leave all unticked to use it for every job level.</p>${box("jobLevels", JOBS().map(j => j.name), W.jobLevels)}</div>`}
    ${W.type === "probation" ? `<div><h3 class="sub">Initial meeting · Section A: objectives <span class="small muted" style="font-weight:400">· pre-filled on every Initial review, the supervisor adjusts it</span></h3><textarea data-tpl="objectives" rows="8" style="width:100%" placeholder="1. …\n- …\n- Success indicator: …">${esc(W.objectives || "")}</textarea></div>
      <div><h3 class="sub">Initial meeting · Section B: development plan</h3><textarea data-tpl="devPlan" rows="7" style="width:100%" placeholder="Month 1 – …\nMonth 2 – …\nMonth 3 – …\nOngoing support – …">${esc(W.devPlan || "")}</textarea></div>
      <div><h3 class="sub">Mid & Final review · rated items <span class="small muted" style="font-weight:400">· ${AP_R4.join(" / ")}</span></h3>${W.crit.map(row).join("")}
        <div style="border-top:1px solid var(--line);padding-top:8px"><button class="btn sm" type="button" data-act="aptpl-row-add" data-v="crit">${ic("plus")}Add item</button></div></div>`
    : `<div><h3 class="sub">KPI scorecard <span class="small muted" style="font-weight:400">· scored 1–5</span></h3>${W.kpi.map(row).join("")}
      <div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><button class="btn sm" type="button" data-act="aptpl-row-add" data-v="kpi">${ic("plus")}Add KPI</button><span class="small ${sum === 100 ? "muted" : ""}" style="${sum === 100 ? "" : "color:var(--warn,#b26205)"}">Total weight ${sum}%${sum === 100 ? "" : " — should be 100%"}</span></div></div>`}
    ${S.ui.tplErr ? `<ul class="errs"><li>${esc(S.ui.tplErr)}</li></ul>` : ""}</div>
  <div class="md-f"><span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="button" data-act="aptpl-save">Save</button></div>`;
}
function apTplOpen(id, copy, type){
  const src = id ? apTplById(id) : null; type = src?.type || type || "renewal";
  const base = copy ? (src || AP_STDS[type] || {kpi:AP_KPI}) : src, mk = list => (list || []).map(x => [x[0], x[1], x[2], x[3] || ""]);
  S.ui.tplEdit = {id:copy ? uid("tp") : base.id, type, isNew:!!copy, name:copy ? (src ? `${src.name} (copy)` : "") : base.name, divisions:copy ? [] : [...(base.divisions || [])], jobLevels:copy ? [] : [...(base.jobLevels || [])],
    kpi:type === "probation" ? [] : mk((base.kpi || []).length ? base.kpi : AP_KPI), crit:type === "probation" ? mk((base.crit || []).length ? base.crit : AP_PCRIT) : [], objectives:base.objectives || "", devPlan:base.devPlan || ""};
  S.ui.tplErr = ""; S.modal = {kind:"aptpl", id:S.ui.tplEdit.id}; renderModal();
}
async function apTplSave(){
  const W = S.ui.tplEdit; if(!W || !isHR()) return;
  const clean = (list, kpi) => (list || []).map(x => [x[0] || uid("k"), String(x[1] || "").trim().slice(0, 120), kpi ? Math.max(0, Math.min(100, Number(x[2]) || 0)) : 1, String(x[3] || "").trim().slice(0, 300)]).filter(x => x[1]);
  const t = {id:W.id, type:W.type, name:String(W.name || "").trim().slice(0, 80), divisions:W.type === "other" ? [] : W.divisions, jobLevels:W.type === "other" ? [] : W.jobLevels};
  if(W.type === "probation"){ t.crit = clean(W.crit, false); t.objectives = String(W.objectives || "").trim().slice(0, 8000); t.devPlan = String(W.devPlan || "").trim().slice(0, 8000); }
  else t.kpi = clean(W.kpi, true);
  const err = !t.name ? "Give it a name." : AP_TPLS(t.type).some(o => o.id !== t.id && o.name.toLowerCase() === t.name.toLowerCase()) ? "Another template of this type already has this name."
    : W.type === "probation" ? (!t.crit.length ? "Add at least one rated item." : null)
    : !t.kpi.length ? "Add at least one KPI." : t.kpi.reduce((s, x) => s + x[2], 0) !== 100 ? "The KPI weights must add up to 100%." : null;
  if(err){ S.ui.tplErr = err; renderModal(); return; }
  /* the same item names keep the same ids, so a template edit doesn't lose scores in reviews that are still in draft */
  const same = AP_TPLS().find(o => o.id === t.id);
  if(same) for(const sec of ["kpi","crit"]) for(const x of t[sec] || []){ const o = (same[sec] || []).find(y => y[1] === x[1]); if(o) x[0] = o[0]; }
  const list = (cfg().apTemplates || []).filter(o => o && o.id !== t.id).concat([t]); S.modal = null; S.ui.tplEdit = null; renderModal();
  await setCfg("apTemplates", list);
}
/* ---------- Request review: HR starts one of the "other" review types for an employee ---------- */
function mApReq(){
  const k = "apreq", e0 = S.modal.emp ? emp(S.modal.emp) : null, types = AP_TPLS("other");
  const eid = dv(k, "empId", e0?.id || ""), e = emp(eid), rid = dv(k, "reviewerId", e?.supervisorId || "");
  return `<form data-draft="${k}" data-submit="apreq" novalidate><div class="md-h"><span class="tile c4">${ic("star")}</span><h2>Request review</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack">${types.length ? `<p class="small muted" style="margin:0">Probation, contract renewal and salary increase reviews are scheduled automatically. Use this for any other review — the reviewer gets a task, shares it in a 1:1 session, ${e ? esc(first(e.id)) : "the employee"} acknowledges it and HR signs off, with a PDF and e-paraf like the other reviews.</p>
    <div class="fields"><label class="f"><span>Employee</span><select name="empId" data-rerender="1"><option value="">Select employee</option>${activeE().filter(x => !x.system).map(x => `<option value="${x.id}" ${x.id === eid ? "selected" : ""}>${esc(x.name)} · ${esc(x.position || "")}</option>`).join("")}</select></label>
      <label class="f"><span>Review</span><select name="tplId">${types.map(t => `<option value="${esc(t.id)}" ${dv(k, "tplId", types[0].id) === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>
      <label class="f"><span>Reviewer</span><select name="reviewerId"><option value="">Select reviewer</option>${activeE().filter(x => !x.system && x.id !== eid).map(x => `<option value="${x.id}" ${x.id === rid ? "selected" : ""}>${esc(x.name)} · ${esc(x.position || "")}</option>`).join("")}</select><small>Defaults to the direct supervisor.</small></label>
      <label class="f"><span>Due date</span><input type="date" name="due" value="${esc(dv(k, "due", addDays(today(), 14)))}"></label></div>
    ${S.ui.apReqErr ? `<ul class="errs"><li>${esc(S.ui.apReqErr)}</li></ul>` : ""}` : `<div class="empty"><b>No review types yet</b>Add one first in Settings → Review Templates → Other reviews (e.g. “Annual review”).${isHR() ? ` <button class="btn link" type="button" data-act="go" data-v="settings">Open Settings</button>` : ""}</div>`}</div>
  <div class="md-f"><span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button>${types.length ? `<button class="btn pri" type="submit">Request review</button>` : ""}</div></form>`;
}
async function apReqSave(){
  if(!isHR()) return; const k = "apreq", eid = dv(k, "empId", S.modal.emp || ""), types = AP_TPLS("other"), t = apTplById(dv(k, "tplId", types[0]?.id || "")), rid = dv(k, "reviewerId", emp(eid)?.supervisorId || ""), due = dv(k, "due", addDays(today(), 14));
  const err = !eid ? "Select the employee." : !t ? "Select the review." : !rid ? "Select the reviewer." : !due ? "Set the due date." : null;
  if(err){ S.ui.apReqErr = err; renderModal(); return; }
  const now = new Date().toISOString(), by = S.realEmpId || S.me;
  const a = {id:`${eid}-x-${uid("r").slice(1)}`, kind:"custom", empId:eid, reviewerId:rid, tplId:t.id, tplName:t.name, title:t.name, cycle:today(), opensAt:today(), due, status:"scheduled", createdAt:now, createdBy:by, history:[{at:now, by, action:"requested", note:`Due ${due}`}]};
  S.ui.apReqErr = ""; S.modal = null; delete S.drafts[k]; renderModal();
  await run(async () => { await store.put("appraisals", a);
    await notify(rid, `${t.name}: ${nm(eid)}`, `Requested by ${nm(by)} · due ${fmt(due)}`, "reviews", a.id, "appraisal_due",
      {heading:`${t.name} for ${nm(eid)}`, intro:`${nm(by)} asked you to review ${nm(eid)}. Fill it in before your 1:1 session, then share it in the session.`, rows:[["Review", t.name], ["Due", fmt(due)]], tone:"info", cta:{label:"Open the review", go:"reviews", ref:a.id}});
    audit("review_requested", nm(eid), t.name); }, `${t.name} requested — ${first(rid)} has a task.`);
}
/* the whole probation in one PDF, laid out like the OE "Probation Review Form": header, due dates, Initial meeting (sections A & B),
   Mid and Final review — each stage that has been shared, with the e-paraf of employee, manager and HR */
async function apPdfProb(a0){
  const e = emp(a0.empId) || {};
  let JsPDF; try { JsPDF = await loadPDF(); } catch(err){ toast("Couldn't load the PDF tool. Check your connection and try again."); return; }
  const T = x => String(x ?? "").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[—]/g, "-").replace(/[–]/g, "-").replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF\u2022\u20AC]/g, "");
  const d = new JsPDF({unit:"mm", format:"a4"}), W = 210, M = 16, CW = W - 2 * M, CO = coOf(e), C = CO ? {name:CO.name, logo:CO.logo || company().logo} : company();
  const ink = [33, 37, 52], mute = [110, 116, 135], line = [200, 204, 214], acc = [52, 84, 209], fill = [241, 243, 248];
  const st = {initial:apProbOf(a0, "initial"), mid:apProbOf(a0, "mid"), final:apProbOf(a0, "final")}, done = x => x && ["shared","acknowledged","closed"].includes(x.status);
  let y = M;
  const logo = await imgData(C.logo || "assets/logo.png");
  if(logo){ try { const pr = d.getImageProperties(logo), h = 11, w = Math.min(60, h * pr.width / pr.height); d.addImage(logo, "PNG", M, y, w, h); } catch(err){} }
  d.setFont("helvetica", "bold"); d.setFontSize(12); d.setTextColor(...ink); d.text(T(C.name || "ONEderland"), W - M, y + 5, {align:"right"});
  d.setFont("helvetica", "normal"); d.setFontSize(8.5); d.setTextColor(...mute); d.text("Human Resources · Confidential", W - M, y + 10, {align:"right"});
  y += 17; d.setFont("helvetica", "bold"); d.setFontSize(15); d.setTextColor(...ink); d.text("PROBATION REVIEW FORM", W / 2, y, {align:"center"}); y += 5;
  const grid = o => { d.autoTable(Object.assign({startY:y, margin:{left:M, right:M}, theme:"grid", styles:{font:"helvetica", fontSize:9, cellPadding:2.2, textColor:ink, lineColor:line, lineWidth:.2, valign:"top"}, headStyles:{fillColor:fill, textColor:ink, fontStyle:"bold"}}, o)); y = d.lastAutoTable.finalY + 6; };
  const B = t => ({content:T(t), styles:{fontStyle:"bold", fillColor:fill}});
  const sup = emp(a0.reviewerId) || emp(e.supervisorId) || {}, probEnd = e.contract?.type === "Probation" && e.contract.end ? e.contract.end : (st.final?.newEndDate || "");
  grid({body:[[B("Employee Name"), T(e.name)], [B("Position Title"), T(e.position || "-")], [B("Start Date"), T(fmt(e.joinDate))], [B("End of Probation Date"), T(probEnd ? fmt(probEnd) : "-")],
    [B("Manager / Supervisor Name"), T(sup.name || "-")], [B("Manager / Supervisor Position Title"), T(sup.position || "-")]], columnStyles:{0:{cellWidth:62}}});
  grid({head:[["", "Due Date", "Completed"]], columnStyles:{1:{cellWidth:40}, 2:{cellWidth:48}},
    body:[["initial","Initial Meeting / Pre Review"],["mid","Mid Review"],["final","Final Review"]].map(([k, l]) => [B(l), T(st[k] ? fmt(st[k].due) : "-"), T(done(st[k]) ? `Yes - ${fmt((st[k].sessionDate || st[k].sharedAt || "").slice(0, 10))}` : "-")])});
  const head = (t, sub) => { if(y > 250){ d.addPage(); y = M; } d.setFont("helvetica", "bold"); d.setFontSize(12); d.setTextColor(...acc); d.text(T(t), M, y); y += 2; if(sub){ d.setFont("helvetica", "italic"); d.setFontSize(8.5); d.setTextColor(...mute); const L = d.splitTextToSize(T(sub), CW); d.text(L, M, y + 4); y += 4 * L.length + 2; } else y += 2; };
  const text = (label, val) => grid({body:[[{content:T(label), styles:{fontStyle:"bold", fillColor:fill}}], [T(val || "-")]]});
  const tm = at => { const t = new Date(at); return isNaN(t) ? "" : `${fmt(iso(t))} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`; };
  const ini = n => String(n || "").trim().split(/\s+/).filter(Boolean).slice(0, 3).map(w => w[0].toUpperCase()).join(".") + ".";
  const sigs = x => { if(y > 240){ d.addPage(); y = M; } y += 2; const sw = (CW - 12) / 3;
    [["Employee's Signature", e.name, x.ackAt, "Received the review"], ["Manager's Signature", x.reviewerId ? nm(x.reviewerId) : "", x.sharedAt, "Shared in the review meeting"], ["HR's Signature", x.hrBy ? nm(x.hrBy) : "", x.hrAt, "Signed off"]].forEach(([role, name, at, what], i) => {
      const X = M + i * (sw + 6); d.setFont("helvetica", "normal"); d.setFontSize(8.5); d.setTextColor(...mute); d.text(role, X, y);
      if(at && name){ d.setDrawColor(...acc); d.setLineWidth(.35); d.roundedRect(X, y + 2.5, sw, 15, 1.5, 1.5); d.setFont("times", "bolditalic"); d.setFontSize(16); d.setTextColor(...acc); d.text(T(ini(name)), X + 3, y + 11);
        d.setFont("helvetica", "normal"); d.setFontSize(6.6); d.text(T(what), X + 3, y + 14.8); d.text("e-paraf via HRM", X + sw - 2.5, y + 14.8, {align:"right"}); }
      d.setDrawColor(...line); d.setLineWidth(.3); d.line(X, y + 19, X + sw, y + 19); d.setTextColor(...ink); d.setFont("helvetica", "bold"); d.setFontSize(8.5); d.text(T(name || " "), X, y + 23.5);
      d.setFont("helvetica", "normal"); d.setTextColor(...mute); d.text(`Date: ${at ? T(tm(at)) : ""}`, X, y + 28); });
    y += 36; };
  const yn = v => v === "yes" ? "[X] Yes   [ ] No" : v === "no" ? "[ ] Yes   [X] No" : "[ ] Yes   [ ] No";
  const ratings = x => grid({head:[["", ...AP_R4]], columnStyles:{1:{halign:"center", cellWidth:26}, 2:{halign:"center", cellWidth:24}, 3:{halign:"center", cellWidth:20}, 4:{halign:"center", cellWidth:22}},
    body:(x.items || AP_PCRIT).map(([id, l]) => [{content:T(l), styles:{fontStyle:"bold"}}, ...[1,2,3,4].map(n => Number(x.scores?.[id]) === n ? "X" : "")])});
  const I = st.initial;
  if(done(I) && apV2(I)){ head("Initial Meeting / Pre Review", "This section should be completed by the line manager within a week of the employee commencing their appointment to agree objectives, expectations and development.");
    text("Section A: Objectives or Outcomes - to be achieved during the probationary period, including indicators of success", I.objectives);
    text("Section B: Development Plan - to support the employee in achieving the objectives and outcomes outlined above, e.g. technical training. Specify how and when these needs will be addressed during the probationary period", I.devPlan); sigs(I); }
  const Mi = st.mid;
  if(done(Mi) && apV2(Mi)){ d.addPage(); y = M; head("Mid Review", "To be completed by the line manager in discussion with the employee."); ratings(Mi);
    text("If any areas of performance, conduct or attendance require improvement please provide details below.", Mi.concerns);
    text("Where concerns have been identified, please summarize how these will be addressed during the period of probation.", Mi.concernPlan);
    text("Summarize the employee's performance and progress over this period.", Mi.summary);
    grid({body:[[B("Have the objectives identified for this period of probation been met?"), yn(Mi.objMet)]].concat(Mi.objMet === "no" ? [[B("If No, what further action is required?"), T(Mi.objAction || "-")], [B("Review Date"), T(Mi.objReviewDate ? fmt(Mi.objReviewDate) : "-")]] : [])
      .concat([[B("Have the training / development needs identified for this probation period been addressed?"), yn(Mi.trainingMet)]]), columnStyles:{0:{cellWidth:110}}});
    sigs(Mi); }
  const F = st.final;
  if(done(F) && apV2(F)){ d.addPage(); y = M; head("Final Review", "To be completed by the line manager in discussion with the employee."); ratings(F);
    grid({body:[[B("Have the objectives identified for the probationary period been met?"), yn(F.objMet)]].concat(F.objMet === "no" ? [[B("Details"), T(F.objDetail || "-")]] : [])
      .concat([[B("Have the training / development needs identified for the probationary period been addressed?"), yn(F.trainingMet)]]).concat(F.trainingMet === "no" ? [[B("Details"), T(F.trainingDetail || "-")]] : []), columnStyles:{0:{cellWidth:110}}});
    text("Summarize the employee's performance and progress over the period", F.summary);
    grid({body:[[B("Is the employee's appointment to be confirmed?"), yn(F.confirmed)]], columnStyles:{0:{cellWidth:110}}});
    if(F.confirmed === "no") text("If No, please provide reasons and summarize what action has been taken to address the difficulties which have arisen during the probationary period.", F.notConfirmedReason);
    grid({body:[[B("Should the employee's probationary period be extended?"), yn(F.extend)]], columnStyles:{0:{cellWidth:110}}});
    if(F.extend === "yes"){ text("Reasons for the extension, areas of improvement required and how these will be monitored", F.extendReason);
      grid({body:[[B("Length of extension"), T(F.extendLength || "-")], [B("New probation completion date"), T(F.newEndDate ? fmt(F.newEndDate) : "-")]], columnStyles:{0:{cellWidth:110}}}); }
    if(F.status === "closed") grid({body:[[B("HR final decision"), T(`${F.hrDecision || F.decision || "-"}${F.hrNote ? `\n${F.hrNote}` : ""}`)]], columnStyles:{0:{cellWidth:62}}});
    sigs(F); }
  const n = d.getNumberOfPages();
  for(let i = 1; i <= n; i++){ d.setPage(i); d.setFont("helvetica", "normal"); d.setFontSize(7.5); d.setTextColor(...mute);
    d.text(T(`Confidential - ${C.name || "ONEderland"} HRM · generated ${fmt(today())} by ${nm(S.me)}`), M, 290); d.text(`Page ${i} of ${n}`, W - M, 290, {align:"right"}); }
  d.save(`Probation_Review_${(e.name || "employee").replace(/[^A-Za-z0-9]+/g, "_")}.pdf`.replace(/_+/g, "_")); audit("review_pdf", `${e.empNo || ""} ${e.name || ""}`, "Probation review form");
}
function apCollect2(a, k, pick, x){
  const g = (n, d = "") => String(dv(k, n, a[n] ?? d) ?? "").trim().slice(0, 6000), t = apTplOf(a, pick);
  x.fmt = 2; x.tplId = pick !== undefined ? pick : (a.tplId || ""); x.tplName = t.name; delete x.acts;
  if(a.stage === "initial"){ x.objectives = g("objectives", t.objectives || ""); x.devPlan = g("devPlan", t.devPlan || ""); x.decision = "Objectives agreed"; x.items = []; }
  else {
    const items = apItems(a, pick); x.items = clone(items);
    x.scores = Object.fromEntries(items.map(([id]) => [id, Number(dv(k, "s:" + id, a.scores?.[id] || 0)) || 0]));
    const f = items.map(([id]) => x.scores[id]).filter(Boolean); x.overall = f.length === items.length && f.length ? Math.round(f.reduce((s, n) => s + n, 0) / f.length * 100) / 100 : null; x.band = x.overall ? AP_R4[Math.round(x.overall) - 1] : "";
    const keys = a.stage === "mid" ? ["concerns","concernPlan","summary","objMet","trainingMet","objAction","objReviewDate"] : ["objMet","trainingMet","objDetail","trainingDetail","summary","confirmed","extend","notConfirmedReason","extendReason","extendLength","newEndDate"];
    for(const n of keys) x[n] = g(n);
    if(a.stage === "mid"){ if(x.objMet !== "no"){ x.objAction = ""; x.objReviewDate = ""; } x.decision = x.objMet === "yes" ? "On track" : x.objMet === "no" ? "Needs attention" : ""; }
    else { if(x.objMet !== "no") x.objDetail = ""; if(x.trainingMet !== "no") x.trainingDetail = ""; if(x.confirmed !== "no") x.notConfirmedReason = ""; if(x.extend !== "yes"){ x.extendReason = ""; x.extendLength = ""; x.newEndDate = ""; }
      x.decision = x.confirmed === "yes" ? "Confirm appointment" : x.extend === "yes" ? "Extend probation" : x.confirmed === "no" ? "Do not confirm — end employment" : ""; }
  }
  x.sessionDate = dv(k, "sessionDate", a.sessionDate ?? ""); x.updatedAt = new Date().toISOString(); x.history = (a.history || []).slice(-50);
  return x;
}
function apMissing2(a, x){
  if(a.stage === "initial") return !x.objectives ? "Fill in Section A — the objectives." : !x.devPlan ? "Fill in Section B — the development plan." : null;
  if((x.items || []).some(([k]) => !x.scores[k])) return "Rate every item.";
  if(!x.summary) return "Summarize the employee's performance and progress.";
  if(!x.objMet || !x.trainingMet) return "Answer whether the objectives and the training needs were met.";
  if(a.stage === "mid") return x.objMet === "no" && !x.objAction ? "Describe the further action that is required." : null;
  if(x.objMet === "no" && !x.objDetail) return "Give details on the objectives that were not met.";
  if(x.trainingMet === "no" && !x.trainingDetail) return "Give details on the training that was not addressed.";
  if(!x.confirmed || !x.extend) return "Answer whether the appointment is confirmed and whether probation is extended.";
  if(x.confirmed === "yes" && x.extend === "yes") return "An appointment can't be confirmed and extended at the same time.";
  if(x.confirmed === "no" && !x.notConfirmedReason) return "Give the reasons why the appointment is not confirmed.";
  if(x.extend === "yes" && (!x.extendReason || !x.newEndDate)) return "Give the reason for the extension and the new completion date.";
  return null;
}
function apCollect(a){
  const k = "ap-" + a.id, g = (n, d) => dv(k, n, a[n] ?? d), pick = S.drafts[k]?.tplId, x = clone(a), items = apItems(a, pick);
  if(apV2(a)) return apCollect2(a, k, pick, x);
  if(apRR(a)){ rrCollect(a, k, x);
    x.decision = g("decision", a.kind === "renewal" && x._rr.rrv.intent === "leave" ? "Do not renew — employee doesn't want to continue" : ""); x.sessionDate = g("sessionDate", ""); x.sessionNotes = String(g("sessionNotes", "")).trim().slice(0, 3000);
    if(a.kind === "renewal") x.renewMonths = g("renewMonths", "") ? Number(g("renewMonths", "")) : null;
    x.updatedAt = new Date().toISOString(); x.history = (a.history || []).slice(-50); return x; }
  if(!(a.kind === "probation" && a.stage === "initial")){ const t = pick !== undefined || !a.items ? apTplOf(a, pick) : null; if(t){ x.tplId = pick !== undefined ? pick : (a.tplId || ""); x.tplName = t.name; } x.items = clone(items); }
  if(a.kind === "probation" && a.stage === "initial"){ x.acts = Object.fromEntries(AP_ACTS.map(([id]) => [id, {st:dv(k, "act:" + id, a.acts?.[id]?.st || "todo"), note:(dv(k, "actn:" + id, a.acts?.[id]?.note || "") || "").trim().slice(0, 300)}])); x.objectives = String(g("objectives", "")).trim().slice(0, 3000); }
  else {
    x.scores = Object.fromEntries(items.map(([id]) => [id, Number(dv(k, "s:" + id, a.scores?.[id] || 0)) || 0]));
    x.kpiNotes = Object.fromEntries(items.map(([id]) => [id, String(dv(k, "kn:" + id, a.kpiNotes?.[id] || "")).trim().slice(0, 300)]));
    x.overall = apScore(items, x.scores) || null; const b = apBand(x.overall); x.band = b ? `${b[0]} · ${b[1]}` : "";
    for(const n of ["strengths","improvements","goals"]) x[n] = String(g(n, "")).trim().slice(0, 3000);
  }
  x.decision = g("decision", ""); x.sessionDate = g("sessionDate", ""); x.sessionNotes = String(g("sessionNotes", "")).trim().slice(0, 3000);
  if(a.kind === "monitor") x.monSummary = String(g("monSummary", "")).trim().slice(0, 3000);
  if(a.kind === "renewal") x.renewMonths = g("renewMonths", "") ? Number(g("renewMonths", "")) : null;
  x.updatedAt = new Date().toISOString(); x.history = (a.history || []).slice(-50);
  return x;
}
async function apSave(id, share){
  const a = apOf(id); if(!apCanEdit(a)) return;
  const x = apCollect(a), by = S.realEmpId || S.me, now = x.updatedAt;
  if(share){
    const miss = apRR(a) ? rrMissing(a, x) : apV2(a) ? apMissing2(a, x) : a.kind === "probation" && a.stage === "initial" ? (!x.objectives ? "Write the probation objectives." : null)
      : (x.items || apItems(a)).some(([k]) => !x.scores[k]) ? "Score every item (1–5)." : !x.strengths || !x.improvements ? "Write the strengths and areas to improve." : a.kind === "monitor" && !x.monSummary ? "Write the performance summary for the monitoring period." : null;
    const err = miss || (!x.decision && !apV2(a) ? "Choose the recommendation." : !x.sessionDate ? "Enter the session date — share it during or right after the meeting." : x.sessionDate > today() ? "The session date can't be in the future." : null);
    if(err){ S.ui.apErr = err; renderModal(); return; }
    x.status = "shared"; x.sharedAt = now; x.history.push({at:now, by, action:"shared in session", note:`Session ${x.sessionDate}${x.decision ? " · " + x.decision : ""}`});
  } else { if(x.status === "scheduled"){ x.status = "draft"; x.history.push({at:now, by, action:"started", note:""}); } }
  S.ui.apErr = "";
  const rr = x._rr; delete x._rr;
  const ok = await run(async () => {
    if(rr) await store.put("apprr", rr);
    await store.put("appraisals", x);
    if(share){
      await notify(a.empId, `Your ${apTitle(a).toLowerCase()} is ready`, `Shared by ${nm(by)} after your session · please acknowledge it`, "reviews", a.id, "appraisal_shared",
        {heading:`Your ${apTitle(a)} was shared with you`, intro:`${nm(by)} went through your review with you on ${fmt(x.sessionDate)}. Please open it in the HRM and confirm you received it — you can add your own comment.`, rows:[["Review", apTitle(a)], ["Session", fmt(x.sessionDate)]], tone:"info", cta:{label:"Open my review", go:"reviews", ref:a.id}});
      for(const h of activeE().filter(z => z.role === "hrd" && z.id !== by)) await notify(h.id, `Review shared: ${nm(a.empId)}`, `${apTitle(a)} · ${x.decision} · waiting sign-off`, "reviews", a.id, "appraisal_ack");
      if(a.kind === "renewal" && rr?.rrv?.intent === "leave"){ const hd = hrdApprover(emp(a.empId)); if(hd) await notify(hd.id, `Prepare offboarding: ${nm(a.empId)}`, `Doesn't want to continue after ${fmt(emp(a.empId)?.contract?.end)} — handover, exit checklist, final pay`, "reviews", a.id, "appraisal_ack",
        {heading:`${nm(a.empId)} doesn't want to continue the contract`, intro:`In the contract renewal session, ${nm(a.empId)} said they don't want to continue after the contract ends. Please prepare the offboarding: handover, exit checklist, return of company items and final pay.`, rows:[["Employee", nm(a.empId)], ["Contract ends", fmt(emp(a.empId)?.contract?.end)], ["Recorded by", nm(by)]], tone:"warn", cta:{label:"Open the review", go:"reviews", ref:a.id}}); }
      audit("review_shared", nm(a.empId), apTitle(a));
    }
  }, share ? `Shared with ${first(a.empId)}. They'll be asked to acknowledge it.` : "Draft saved.");
  if(ok){ delete S.drafts["ap-" + id]; if(share){ S.modal = null; } renderModal(); render(); }
}
async function apAck(id){
  const a = apOf(id); if(!a || a.empId !== S.me || a.status !== "shared") return;
  const comment = String(dv("ap-" + id, "employeeComment", "") || "").trim().slice(0, 2000);
  const ok = await run(async () => {
    if(S.mode === "db"){ const r = await window.HRM.apprAck(id, comment); if(r !== "ok") throw new Error(r === "not_shared" ? "This review isn't waiting for your acknowledgement." : "Review not found."); }
    else { const now = new Date().toISOString(); await store.put("appraisals", Object.assign(clone(a), {status:"acknowledged", ackAt:now, employeeComment:comment, history:(a.history||[]).concat([{at:now, by:S.me, action:"acknowledged", note:comment.slice(0, 300)}])})); }
    await notify(a.reviewerId, `${nm(S.me)} acknowledged the review`, `${apTitle(a)}${comment ? ` · “${comment.slice(0, 80)}”` : ""}`, "reviews", a.id, "appraisal_ack", {heading:`${nm(S.me)} acknowledged the review`, intro:`${apTitle(a)}${comment ? `\n\nTheir comment: “${comment}”` : ""}`, cta:{label:"Open the review", go:"reviews", ref:a.id}});
    for(const h of activeE().filter(z => z.role === "hrd")) await notify(h.id, `Ready to sign off: ${nm(S.me)}`, apTitle(a), "reviews", a.id, "appraisal_ack");
  }, "Thank you — your acknowledgement was recorded.");
  if(ok){ S.modal = null; renderModal(); render(); }
}
async function apSign(id){
  const a = apOf(id); if(!a || !isMgmt() || !["shared","acknowledged"].includes(a.status) || isSal(a)) return;
  const k = "ap-" + id, now = new Date().toISOString(), by = S.realEmpId || S.me, e = emp(a.empId);
  const x = Object.assign(clone(a), {status:"closed", hrDecision:dv(k, "hrDecision", a.decision), hrNote:String(dv(k, "hrNote", "") || "").trim().slice(0, 2000), hrBy:by, hrAt:now, closedAt:now});
  x.history = (a.history || []).concat([{at:now, by, action:"signed off", note:x.hrDecision}]);
  const d = x.hrDecision || "", fu = [];
  if(a.kind === "renewal" && /^Do not renew/.test(d) && e?.contract?.end) fu.push([`Prepare offboarding — ${e.name} (contract ends ${fmt(e.contract.end)}): handover, exit checklist, company items, final pay`, [addDays(e.contract.end, -30), today()].sort()[1]]);
  const inner = inProb(e);   // probation inside a PKWT / PKWTT: no new contract needed
  if(a.kind === "probation" && a.stage === "final" && inner && /^Extend/.test(d)){ if(a.newEndDate) fu.push([`Probation extended until ${fmt(a.newEndDate)} — ${e?.name}: confirm it on the profile when it ends`, a.newEndDate]); }
  else if(a.kind === "probation" && a.stage === "final" && inner && /^(Confirm|Pass)/.test(d)){ /* confirmed below */ }
  else if(a.kind === "probation" && a.stage === "final" && /^Extend/.test(d)) fu.push([`Probation extended — prepare extension letter for ${e?.name}${a.newEndDate ? ` (until ${fmt(a.newEndDate)})` : ""}`, today()]);
  else if(a.kind === "probation" && a.stage === "final") fu.push(/^(Not pass|Do not confirm)/.test(d) ? [`End of probation letter — ${e?.name}`, addMonths(e?.joinDate || today(), 3)] : [`Issue employment contract — ${e?.name} (passed probation)`, addMonths(e?.joinDate || today(), 3)]);
  if(a.kind === "renewal") fu.push(/^Do not/.test(d) ? [`Non-renewal notice — ${e?.name}`, addDays(e?.contract?.end || today(), -30)] : [`Prepare ${/permanent/i.test(d) ? "PKWTT" : "renewal"} contract — ${e?.name}${x.renewMonths ? ` (${x.renewMonths} months)` : ""}`, addDays(e?.contract?.end || today(), -30)]);
  const ok = await run(async () => {
    await store.put("appraisals", x);
    if(a.kind === "probation" && a.stage === "final" && inner && /^(Confirm|Pass)/.test(d)) await probConfirm(a.empId, "Final probation review");
    if(a.kind === "probation" && a.stage === "final" && inner && /^Extend/.test(d) && /^\d{4}-\d{2}-\d{2}$/.test(a.newEndDate || "")){ const e2 = clone(emp(a.empId)); e2.contract.probEnd = a.newEndDate; e2.contracts = (e2.contracts || []).map(z => z.start === e2.contract.start && z.type === e2.contract.type ? Object.assign({}, z, {probEnd:a.newEndDate}) : z); await store.put("employees", e2); }
    for(const [title, date] of fu) await store.put("reminders", {id:uid("m"), title, date:[date, today()].sort()[1], type:"contract", empId:a.empId, audience:["hrd"], note:`From ${apTitle(a)} signed off by ${nm(by)}.`, done:false, createdBy:by});
    for(const to of [a.empId, a.reviewerId]) if(to && to !== by) await notify(to, `${apTitle(a)} signed off`, `${to === a.empId ? "Your review" : nm(a.empId)} · ${x.hrDecision}`, "reviews", a.id, "appraisal_closed",
      {heading:`${apTitle(a)} — signed off`, intro:`HR signed off ${to === a.empId ? "your" : nm(a.empId) + "'s"} ${apTitle(a).toLowerCase()}.`, rows:[["Final decision", x.hrDecision], ...(x.hrNote ? [["HR note", x.hrNote]] : [])], tone:/Not pass|Do not|Extend/.test(d) ? "warn" : "ok", cta:{label:"Open the review", go:"reviews", ref:a.id}});
    audit("review_signed_off", nm(a.empId), `${apTitle(a)} · ${x.hrDecision}`);
  }, `Signed off.${fu.length ? ` ${fu.length} follow-up reminder(s) added for HR.` : ""}`);
  if(ok){ S.modal = null; delete S.drafts[k]; renderModal(); render(); }
}
/* ---------- confidential salary (collection "salary", migration 0015 — HRD, Finance and the General Manager only) ----------
   salary/<empId>        {history:[{id, from, basic, transport, source:"contract"|"raise", ref, by, at}]} — Year 1 from the contract,
                         later years only from an approved salary review
   salary/raise~<apId>   HRD's proposal for a salary review → General Manager: {apId, empId, status:"gm"|"approved"|"rejected",
                         old:{basic, transport}, pct, basic, transport, from, hrBy, hrAt, hrNote, gmBy, gmAt, gmNote}
   The review itself (appraisals/…) is readable by the employee, so it never holds amounts; notifications and emails carry none either. */
const isGMe = () => { const m = emp(S.realEmpId || S.me); return isGM() || (!!m && (cfg().gmApprover === m.id || jobAccess(jobOf(m)) === "gm")); };
const seeSalary = () => isHR() || isPayroll() || isGMe();
const salDoc = id => (S.R.salary || []).find(x => x.id === id) || null;
const salHist = empId => (salDoc(empId)?.history || []).slice().sort((a, b) => a.from.localeCompare(b.from) || String(a.at || "").localeCompare(String(b.at || "")));
const salaryAt = (empId, date) => { const h = salHist(empId).filter(x => x.from <= date); return h[h.length - 1] || null; };
const raiseOf = apId => salDoc("raise~" + apId);
const rpIn = v => Math.max(0, Math.round(Number(String(v ?? "").replace(/[^\d]/g, "")) || 0));
const financeTeam = () => { const f = activeE().filter(x => !x.system && x.payroll); return f.length ? f : activeE().filter(x => !x.system && x.role === "hrd"); };
async function salaryAdd(empId, entry){
  const d = clone(salDoc(empId) || {id:empId, empId, history:[]});
  d.history = (d.history || []).filter(x => !(x.from === entry.from && x.source === entry.source)).concat([entry]).sort((a, b) => a.from.localeCompare(b.from));
  d.updatedAt = new Date().toISOString(); d.updatedBy = S.realEmpId || S.me; await store.put("salary", d);
}
/* HRD's salary decision form (inside a salary review) */
function apSalForm(a, k){
  const e = emp(a.empId) || {}, cur = salaryAt(a.empId, today());
  const old = cur ? {basic:Number(cur.basic) || 0, transport:Number(cur.transport) || 0} : {basic:rpIn(dv(k, "oldBasic", "")), transport:rpIn(dv(k, "oldTransport", ""))};
  const pct = Number(String(dv(k, "pct", "")).replace(",", ".")) || 0, over = rpIn(dv(k, "newBasic", ""));
  const basic = over || (old.basic ? Math.round(old.basic * (1 + pct / 100)) : 0), pctEff = over && old.basic ? Math.round((over / old.basic - 1) * 10000) / 100 : pct;
  const tr = dv(k, "newTransport", ""), transport = tr === "" ? old.transport : rpIn(tr);
  let f0 = e.contract?.start ? addMonths(e.contract.start, 12) : ""; if(!f0 || f0 < today()) f0 = addMonths(today().slice(0, 7) + "-01", 1);
  return {dec:dv(k, "salDec", ""), cur, old, pct:pctEff, basic, transport, from:dv(k, "salFrom", f0), months:Math.min(12, Math.max(1, Number(dv(k, "monMonths", 3)) || 3)), note:String(dv(k, "salNote", "") || "").trim().slice(0, 2000)};
}
function apSalBlock(a, k){
  const r = raiseOf(a.id), gm = gmApprover(emp(a.empId)), money = rp;
  const rows = x => `<div class="kv ap-kv"><div><span>Current salary</span>${money(x.old.basic)} basic · ${money(x.old.transport)} transport + phone</div>
      <div><span>New salary</span><b>${money(x.basic)}</b> basic (${x.pct >= 0 ? "+" : ""}${x.pct}%) · ${money(x.transport)} transport + phone</div><div><span>Effective from</span>${fmt(x.from)}</div></div>`;
  if(["shared","acknowledged"].includes(a.status)){
    if(!isHR() || a.empId === (S.realEmpId || S.me)) return `<div class="note">${ic("info")}<div>Waiting for HRD's salary decision.</div></div>`;
    const f = apSalForm(a, k), opt = (v, l, h) => `<label class="chk"><input type="radio" name="salDec" value="${v}" data-rerender="1" ${f.dec === v ? "checked" : ""}><span><b>${l}</b><br><span class="small muted">${h}</span></span></label>`;
    return `<div class="card" style="border-color:var(--warn,#b26205)"><div class="card-b stack"><b>HRD · salary decision <span class="tag">confidential</span></b>
      ${a.status === "shared" ? `<p class="small muted" style="margin:0">${esc(first(a.empId))} hasn't acknowledged yet (shared ${fmt((a.sharedAt || "").slice(0, 10))}). You can still decide.</p>` : ""}
      <p class="small muted" style="margin:0">Supervisor's recommendation: <b>${esc(a.decision || "—")}</b>${rrSrc(a)?.rrPct != null ? ` · scorecard ${rrSrc(a).rrPct}% (${esc(rrSrc(a).rrBand)})${rrSrc(a).rrT2 != null ? ` · behaviour ${rrSrc(a).rrT2}/100` : ""}` : a.overall ? ` · score ${Number(a.overall).toFixed(2)} (${esc(a.band || "")})` : ""}. Amounts are seen only by HRD, Finance and the General Manager.</p>
      <div class="stack" style="gap:8px">${opt("raise", "Recommend a salary increase", `Goes to the General Manager${gm ? ` (${esc(gm.name)})` : ""} for approval, then to Finance.`)}${opt("monitor", "Monitor first", "No decision yet — the supervisor reviews again after the monitoring period.")}${opt("none", "No salary increase", "The review is closed.")}</div>
      ${f.dec === "raise" ? `${f.cur ? "" : `<div class="note warn">${ic("info")}<div>No salary is recorded for ${esc(first(a.empId))} yet — enter the current one (it is saved with the decision).</div></div>
        <div class="fields"><label class="f"><span>Current basic salary (Rp)</span><input type="text" inputmode="numeric" name="oldBasic" data-rerender="1" value="${esc(dv(k, "oldBasic", ""))}"></label><label class="f"><span>Current transport + phone (Rp)</span><input type="text" inputmode="numeric" name="oldTransport" data-rerender="1" value="${esc(dv(k, "oldTransport", ""))}"></label></div>`}
        <div class="fields"><label class="f"><span>Increase (%)</span><input type="number" name="pct" min="0" max="100" step="0.5" data-rerender="1" value="${esc(dv(k, "pct", ""))}"><small>Basic salary now ${f.old.basic ? money(f.old.basic) : "—"}</small></label>
          <label class="f"><span>New basic salary (Rp)</span><input type="text" inputmode="numeric" name="newBasic" data-rerender="1" placeholder="${f.basic ? String(f.basic) : ""}" value="${esc(dv(k, "newBasic", ""))}"><small>Leave empty to use the % · ${f.basic ? `<b>${money(f.basic)}</b> (${f.pct}%)` : "—"}</small></label>
          <label class="f"><span>New transport + phone (Rp)</span><input type="text" inputmode="numeric" name="newTransport" data-rerender="1" placeholder="${f.old.transport ? String(f.old.transport) : ""}" value="${esc(dv(k, "newTransport", ""))}"><small>Empty = unchanged</small></label>
          <label class="f"><span>Effective from</span><input type="date" name="salFrom" value="${esc(f.from)}"><small>Usually the start of the next contract year</small></label></div>` : ""}
      ${f.dec === "monitor" ? `<div class="fields"><label class="f"><span>Monitoring period</span><select name="monMonths">${[1,2,3,4,5,6,9,12].map(m => `<option value="${m}" ${f.months === m ? "selected" : ""}>${m} month${m > 1 ? "s" : ""}</option>`).join("")}</select><small>${esc(first(a.reviewerId))} gets a new review task at the end, due ${fmt(addMonths(today(), f.months))}.</small></label></div>` : ""}
      <label class="f"><span>HR note (only HRD, Finance and the GM see it)</span><textarea name="salNote">${esc(dv(k, "salNote", ""))}</textarea></label>
      <div><button class="btn pri" type="button" data-act="sal-hr" data-id="${esc(a.id)}" ${f.dec ? "" : "disabled"}>${ic(f.dec === "raise" ? "mail" : "check")}${f.dec === "raise" ? "Send to the General Manager" : f.dec === "monitor" ? "Start monitoring" : f.dec === "none" ? "Close — no increase" : "Choose a decision"}</button></div></div></div>`;
  }
  if(a.status === "gm"){
    if(!seeSalary() || !r) return `<div class="note">${ic("clock")}<div>Waiting for the General Manager's decision.</div></div>`;
    return `<div class="card" style="border-color:var(--pri)"><div class="card-b stack"><b>General Manager approval <span class="tag">confidential</span></b>${rows(r)}
      <p class="small muted" style="margin:0">Recommended by ${esc(nm(r.hrBy))} on ${fmt((r.hrAt || "").slice(0, 10))}${r.hrNote ? ` — “${esc(r.hrNote)}”` : ""}.</p>
      ${isGMe() && a.empId !== (S.realEmpId || S.me) && !((S.realEmpId || S.me) === r.hrBy && gmApprover(emp(a.empId), r.hrBy)?.id !== r.hrBy) ? `<label class="f"><span>Your note (needed when you decline)</span><textarea name="gmNote">${esc(dv(k, "gmNote", ""))}</textarea></label>
        <div class="row"><button class="btn pri" type="button" data-act="sal-gm" data-v="ok" data-id="${esc(a.id)}">${ic("check")}Approve the increase</button><button class="btn" type="button" data-act="sal-gm" data-v="no" data-id="${esc(a.id)}">${ic("x")}Decline</button></div>`
        : `<p class="small muted" style="margin:0">Waiting for ${gm ? esc(gm.name) : "the General Manager"}.</p>`}</div></div>`;
  }
  if(a.status === "closed") return `<div class="note">${ic("shield")}<div><b>${esc(a.hrDecision || "Closed")}</b>${a.closedAt ? ` · ${fmt(a.closedAt.slice(0, 10))}` : ""}${seeSalary() && r ? `<br><span class="tag">confidential</span> ${r.status === "approved" ? `Increase approved by ${esc(nm(r.gmBy))}: ${money(r.old.basic)} → <b>${money(r.basic)}</b> basic (+${r.pct}%), transport + phone ${money(r.transport)}, from ${fmt(r.from)}.` : r.status === "rejected" ? `Increase declined by ${esc(nm(r.gmBy))}${r.gmNote ? ` — “${esc(r.gmNote)}”` : ""}.` : r.status === "none" ? `No salary increase (HR ${esc(nm(r.hrBy))}).` : r.status === "monitor" ? `Monitoring for ${r.months} month(s) before deciding (HR ${esc(nm(r.hrBy))}).` : ""}${r.hrNote ? `<br>HR note: ${esc(r.hrNote)}` : ""}` : ""}</div></div>`;
  return "";
}
async function apSalHR(id){
  const a = apOf(id); if(!a || !isHR() || !isSal(a) || !["shared","acknowledged"].includes(a.status) || a.empId === (S.realEmpId || S.me)) return;
  const k = "ap-" + id, f = apSalForm(a, k), by = S.realEmpId || S.me, now = new Date().toISOString(), e = emp(a.empId);
  const err = !f.dec ? "Choose a decision." : f.dec === "raise" && !f.old.basic ? "Enter the current basic salary." : f.dec === "raise" && f.basic <= f.old.basic ? "The new basic salary must be higher than the current one." : f.dec === "raise" && !/^\d{4}-\d{2}-\d{2}$/.test(f.from) ? "Choose the date the new salary starts." : null;
  if(err){ S.ui.apErr = err; renderModal(); return; }
  const x = clone(a); x.hrBy = by; x.hrAt = now; let msg = "";
  const ok = await run(async () => {
    if(f.dec === "raise"){
      const gm = gmApprover(e, by);
      if(!f.cur) await salaryAdd(a.empId, {id:uid("s"), from:e?.contract?.start || e?.joinDate || today(), basic:f.old.basic, transport:f.old.transport, source:"contract", ref:"entered at salary review", by, at:now});
      await store.put("salary", {id:"raise~" + a.id, apId:a.id, empId:a.empId, status:"gm", old:f.old, pct:f.pct, basic:f.basic, transport:f.transport, from:f.from, hrBy:by, hrAt:now, hrNote:f.note, gmId:gm?.id || null});
      Object.assign(x, {status:"gm", hrDecision:"Waiting for the final decision"}); x.history = (a.history || []).concat([{at:now, by, action:"HR recommended an increase", note:"sent to the General Manager"}]);
      await store.put("appraisals", x);
      if(gm) await notify(gm.id, "A salary review is waiting for your approval", `Recommended by ${nm(by)} (HRD) · open it in the HRM`, "reviews", a.id, "salary_gm",
        {heading:"A salary increase is waiting for your approval", intro:`${nm(by)} (HRD) recommends a salary increase for ${nm(a.empId)}. The amount is in the HRM — it isn't sent by email because it's confidential.`, rows:[["Employee", nm(a.empId)], ["Review", apTitle(a)]], tone:"info", cta:{label:"Open the review", go:"reviews", ref:a.id}});
      msg = gm ? `Sent to ${gm.name} for approval.` : "Saved — but no General Manager is set (Settings → Approval Flows).";
    } else if(f.dec === "none"){
      Object.assign(x, {status:"closed", closedAt:now, hrDecision:"Salary review completed"}); x.history = (a.history || []).concat([{at:now, by, action:"closed by HR", note:""}]);
      await store.put("salary", {id:"raise~" + a.id, apId:a.id, empId:a.empId, status:"none", old:f.old, pct:0, basic:f.old.basic, transport:f.old.transport, from:"", hrBy:by, hrAt:now, hrNote:f.note});
      await store.put("appraisals", x); msg = "Closed — no salary increase.";
    } else {
      const root = a.root || a.id, n = apAll().filter(z => (z.root || z.id) === root && z.kind === "monitor").length + 1, due = addMonths(today(), f.months);
      Object.assign(x, {status:"closed", closedAt:now, hrDecision:`Follow-up review in ${f.months} month${f.months > 1 ? "s" : ""}`});
      await store.put("salary", {id:"raise~" + a.id, apId:a.id, empId:a.empId, status:"monitor", months:f.months, old:f.old, pct:0, basic:f.old.basic, transport:f.old.transport, from:"", hrBy:by, hrAt:now, hrNote:f.note}); x.history = (a.history || []).concat([{at:now, by, action:"monitoring", note:`${f.months} month(s), follow-up due ${due}`}]);
      await store.put("appraisals", x);
      const m = {id:`${root}~m${n}`, kind:"monitor", root, parent:a.id, cycle:a.cycle, empId:a.empId, reviewerId:a.reviewerId, opensAt:addDays(due, -7), due, status:"scheduled", createdAt:now, createdBy:by, history:[{at:now, by, action:"scheduled", note:`Monitoring ${f.months} month(s) after ${apTitle(a)}`}]};
      m.title = apTitle(m); await store.put("appraisals", m);
      if(a.reviewerId) await notify(a.reviewerId, `Salary review follow-up for ${nm(a.empId)} on ${fmt(due)}`, `HR chose ${f.months} month(s) of monitoring. You'll review ${first(a.empId)} again with a performance summary.`, "reviews", m.id, "appraisal_due",
        {heading:"Monitoring follow-up scheduled", intro:`HR decided to monitor ${nm(a.empId)} for ${f.months} month${f.months > 1 ? "s" : ""} before deciding on a salary increase. Near ${fmt(due)} you'll review ${first(a.empId)} again and summarise the performance during this period.`, rows:[["Employee", nm(a.empId)], ["Follow-up due", fmt(due)]], tone:"info", cta:{label:"Open my reviews", go:"reviews", ref:m.id}});
      msg = `Monitoring for ${f.months} month(s) — ${first(a.reviewerId)} reviews again on ${fmt(due)}.`;
    }
    audit("salary_review_hr", nm(a.empId), `${apTitle(a)} · ${f.dec}`);
  }, () => msg);
  if(ok){ S.modal = null; delete S.drafts[k]; S.ui.apErr = ""; renderModal(); render(); }
}
async function apSalGM(id, yes){
  const a = apOf(id), r = raiseOf(id), me0 = S.realEmpId || S.me; if(!a || a.status !== "gm" || !r || !isGMe() || a.empId === me0) return;
  if(me0 === r.hrBy && gmApprover(emp(a.empId), me0)?.id !== me0){ toast("You recommended this increase — another General Manager approves it."); return; }
  const k = "ap-" + id, note = String(dv(k, "gmNote", "") || "").trim().slice(0, 2000), by = S.realEmpId || S.me, now = new Date().toISOString();
  if(!yes && !note){ S.ui.apErr = "Write a short note why the increase is declined."; renderModal(); return; }
  const x = Object.assign(clone(a), {status:"closed", closedAt:now, hrDecision:"Salary review completed"});
  x.history = (a.history || []).concat([{at:now, by, action:yes ? "approved by the GM" : "declined by the GM", note:""}]);
  const ok = await run(async () => {
    await store.put("salary", Object.assign(clone(r), {status:yes ? "approved" : "rejected", gmBy:by, gmAt:now, gmNote:note}));
    if(yes) await salaryAdd(a.empId, {id:uid("s"), from:r.from, basic:r.basic, transport:r.transport, source:"raise", ref:a.id, by, at:now});
    await store.put("appraisals", x);
    if(yes) for(const f of financeTeam()) if(f.id !== by) await notify(f.id, "A salary increase was approved", "Open Payroll → Salaries for the employee and the amount", "payroll", a.id, "salary_raise",
      {heading:"Salary increase approved", intro:`The General Manager approved a salary increase for ${nm(a.empId)}. The new amount is in the HRM (Payroll → Salaries) and is used in the salary template from ${fmt(r.from)}. It isn't written in this email because it's confidential.`, rows:[["Employee", nm(a.empId)], ["Effective from", fmt(r.from)], ["Approved by", nm(by)]], tone:"ok", cta:{label:"Open Payroll", go:"payroll", ref:""}});
    if(r.hrBy && r.hrBy !== by) await notify(r.hrBy, "The General Manager decided on a salary review", "Open the review to see the decision", "reviews", a.id, "salary_result");
    audit(yes ? "salary_raise_approved" : "salary_raise_declined", nm(a.empId), `${apTitle(a)} · from ${r.from}`);
  }, yes ? "Approved — Finance was notified." : "Declined — HRD was notified.");
  if(ok){ S.modal = null; delete S.drafts[k]; S.ui.apErr = ""; renderModal(); render(); }
}
/* salary upload (HRD): Employee ID, Basic Salary, Transport + Phone, Effective from — one history entry per row (source "upload").
   Nobody can write their own salary (RLS 0019), so your own row is skipped. */
async function salTemplate(){
  try { const X = await loadXLSX(), wb = X.utils.book_new(), head = ["Employee ID","Name (info)","PT (info)","Basic Salary","Transport + Phone","Effective from (DD/MM/YYYY)"];
    const rows = activeE().filter(e => !e.system).sort((a,b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name)).map(e => { const c = salaryAt(e.id, today()); return [e.empNo, e.name, coCode(e), c?.basic || "", c?.transport || "", ""]; });
    const ws = X.utils.aoa_to_sheet([head].concat(rows)); ws["!cols"] = head.map(h => ({wch:Math.max(14, h.length + 4)}));
    X.utils.book_append_sheet(wb, ws, "Salaries");
    X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([["Salaries — how to fill"],[""],["• One row per employee; Employee ID must match the HRM. Name and PT are for your information."],["• Amounts in Rupiah: 4500000, 4.500.000 or Rp 4.500.000."],["• Effective from: the date the salary starts (DD/MM/YYYY). Empty = the start of the current contract."],["• Leave the amounts empty to skip a person. Confidential: only HRD, Finance and the GM see salaries."]]), "How to use");
    await download(`ONEderland_Basic_Salary_Transport_${today()}.xlsx`, X.write(wb, {type:"array", bookType:"xlsx"})); }
  catch(e){ toast("The template couldn't be created."); }
}
async function salRead(file){
  S.ui.salUp = {loading:true, file:file.name}; render();
  try { const X = await loadXLSX(), wb = X.read(await file.arrayBuffer(), {type:"array"}), rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, raw:false, defval:""});
    const hk = x => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, ""), head = (rows[0] || []).map(hk), col = (...l) => l.map(hk).map(x => head.findIndex(h => h.startsWith(x))).find(i => i >= 0) ?? -1;
    const ci = col("Employee ID"), cb = col("Basic Salary"), ct = col("Transport"), cf = col("Effective from"), out = [], problems = [], mine = S.realEmpId || S.me;
    if(ci < 0 || cb < 0) throw new Error("The sheet needs the columns Employee ID and Basic Salary — use the template.");
    const amt = v => { const t = String(v ?? "").trim(); if(!t) return null; if(/[a-z]/i.test(t.replace(/^rp\.?\s*/i, ""))) return NaN; return Math.round(Number(t.replace(/^rp\.?\s*/i, "").replace(/[.\s]/g, "").replace(",", "."))); };
    rows.slice(1).forEach((r, i) => { const line = i + 2, id = String(r[ci] || "").trim(); if(!id && !String(r[cb] || "").trim()) return;
      const e = empByNo(id), b = amt(r[cb]), t = ct >= 0 ? amt(r[ct]) : 0, fr = cf >= 0 ? String(r[cf] || "").trim() : "";
      if(!e){ problems.push([line, `Employee ID “${id}” isn't in the HRM.`]); return; }
      if(b == null){ return; }
      if(isNaN(b) || b <= 0 || (t != null && isNaN(t))){ problems.push([line, `${e.name}: amounts must be numbers (e.g. 4500000).`]); return; }
      if(e.id === mine){ problems.push([line, `${e.name}: your own salary can't be entered by you — ask another HRD.`]); return; }
      let from = e.contract?.start || e.joinDate || today();
      if(fr){ const m = fr.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); if(!m){ problems.push([line, `${e.name}: date “${fr}” must be DD/MM/YYYY.`]); return; } from = `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`; }
      out.push({e, basic:b, transport:t || 0, from}); });
    S.ui.salUp = {file:file.name, rows:out, problems};
  } catch(err){ S.ui.salUp = {file:file.name, rows:[], problems:[[0, err.message || "The file couldn't be read."]]}; }
  render();
}
async function salSave(){
  const u = S.ui.salUp; if(!u?.rows?.length || !isHR()) return; const by = S.realEmpId || S.me, now = new Date().toISOString();
  const ok = await run(async () => { for(const r of u.rows) await salaryAdd(r.e.id, {id:uid("s"), from:r.from, basic:r.basic, transport:r.transport, source:"upload", ref:u.file, by, at:now}); audit("salary_upload", u.file, `${u.rows.length} employees`); }, `${u.rows.length} salar${u.rows.length > 1 ? "ies" : "y"} saved.`);
  if(ok) S.ui.salUp = null; render();
}
/* Payroll → Salaries: current salary per employee and the increases (HRD + Finance) */
function paySalariesBody(){
  const L = activeE().filter(e => !e.system && coOk(e, S.ui.payCo)).sort((a, b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name));
  const raises = (S.R.salary || []).filter(x => String(x.id).startsWith("raise~")).sort((a, b) => String(b.gmAt || b.hrAt || "").localeCompare(String(a.gmAt || a.hrAt || "")));
  const st = {gm:["Waiting GM","p-pending"], approved:["Approved","p-approved"], rejected:["Declined by GM","p-rejected"], none:["No increase","p-neutral"], monitor:["Monitoring","p-info"]};
  return `<div class="card-b stack"><div class="note">${ic("shield")}<div>Confidential — only HRD, Finance and the General Manager can see salaries. Year 1 comes from the contract; later years only from an approved salary review. The salary template fills Basic Salary and Transport + Phone from here.</div></div>
    ${COS().length ? `<label class="f" style="max-width:280px"><span>Company</span>${coSel("pay-co", S.ui.payCo || "")}</label>` : ""}
    ${isHR() ? `<div class="row"><button class="btn" type="button" data-act="sal-tpl">${ic("download")}Basic salary & transport template</button><label class="btn">${ic("upload")}Upload basic salary & transport + phone<input type="file" accept=".xlsx,.xls,.csv" data-salup="1" style="display:none"></label></div>` : ""}
    ${S.ui.salUp ? (u => u.loading ? `<div class="note">${ic("clock")}<div>Reading ${esc(u.file)}…</div></div>` : `<div class="card" style="border-color:var(--pri)"><div class="card-b stack"><b>${esc(u.file)}: ${u.rows.length} salar${u.rows.length === 1 ? "y" : "ies"} ready${u.problems.length ? ` · ${u.problems.length} problem(s)` : ""}</b>
      ${u.rows.length ? `<div class="tw"><table class="t"><thead><tr><th>Employee</th><th class="r">Basic</th><th class="r">Transport + phone</th><th>From</th></tr></thead><tbody>${u.rows.map(r => `<tr><td>${esc(r.e.name)}</td><td class="r num">${rp(r.basic)}</td><td class="r num">${rp(r.transport)}</td><td>${fmt(r.from)}</td></tr>`).join("")}</tbody></table></div>` : ""}
      ${u.problems.length ? `<ul class="errs">${u.problems.map(([l, m]) => `<li>${l ? `Row ${l}: ` : ""}${esc(m)}</li>`).join("")}</ul>` : ""}
      <div class="row"><button class="btn pri" type="button" data-act="sal-save" ${u.rows.length ? "" : "disabled"}>${ic("check")}Save ${u.rows.length}</button><button class="btn" type="button" data-act="sal-up-x">Cancel</button></div></div></div>`)(S.ui.salUp) : ""}</div>
    <div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th class="r">Basic salary</th><th class="r">Transport + phone</th><th>Since</th><th>Source</th></tr></thead><tbody>
    ${L.map(e => { const c = salaryAt(e.id, today()), nx = salHist(e.id).find(x => x.from > today());
      return `<tr><td class="wide">${who(e.id, [coCode(e), divOf(e)].filter(Boolean).join(" · "))}</td><td data-l="Basic" class="r num">${c ? rp(c.basic) : `<span class="muted">not recorded</span>`}${nx ? `<span class="small muted" style="display:block">→ ${rp(nx.basic)} from ${fmt(nx.from)}</span>` : ""}</td><td data-l="Transport" class="r num">${c ? rp(c.transport) : "—"}</td><td data-l="Since" class="small">${c ? fmt(c.from) : "—"}</td><td data-l="Source" class="small muted">${c ? (c.source === "raise" ? "Salary review" : c.source === "upload" ? "Upload" : "Contract") : ""}</td></tr>`; }).join("")}</tbody></table></div>
    <div class="card-h" style="border-top:1px solid var(--line)"><h2>Salary reviews</h2><span class="tag">${raises.length}</span></div>
    ${raises.length ? `<div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th class="r">Basic</th><th class="r">Transport + phone</th><th>From</th><th>Status</th><th>Decided</th></tr></thead><tbody>${raises.map(r => `<tr class="click" data-act="ap-open" data-id="${esc(r.apId)}"><td class="wide">${who(r.empId, "")}</td><td data-l="Basic" class="r num">${["gm","approved","rejected"].includes(r.status) ? `${rp(r.old?.basic)} → <b>${rp(r.basic)}</b> <span class="small muted">+${r.pct}%</span>` : rp(r.old?.basic)}</td><td data-l="Transport" class="r num">${rp(r.transport)}</td><td data-l="From">${r.from ? fmt(r.from) : r.status === "monitor" ? `${r.months} month(s)` : "—"}</td><td data-l="Status"><span class="pill ${(st[r.status] || st.gm)[1]}">${(st[r.status] || st.gm)[0]}</span></td><td data-l="Decided" class="small muted">${r.gmAt ? `${esc(nm(r.gmBy))} · ${fmt(r.gmAt.slice(0, 10))}` : `HR ${esc(nm(r.hrBy))} · ${fmt((r.hrAt || "").slice(0, 10))}`}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">No salary reviews decided yet.</div>`}`;
}
async function probConfirm(empId, how){
  const e0 = emp(empId); if(!e0 || !isMgmt() || !inProb(e0)) return false;
  const e = clone(e0), at = today(), c = e.contract, same = x => x.start === c.start && x.type === c.type;
  const g = c.quotaPending && !noQuota(c.type) ? grantEntries(grantDefaults(e, c.type), `${c.type} contract — added after the probation was confirmed`, at) : [];
  const done = x => Object.assign(x, {probDone:at, quotaPending:false});
  done(e.contract); e.contracts = (e.contracts || []).map(x => same(x) ? done(Object.assign({}, x)) : x); e.status = "Active";
  e.quotaLog = (e.quotaLog || []).concat(g);
  e.notes = (e.notes || []).concat([{id:uid("n"), date:at, kind:"Contract", by:S.realEmpId || S.me, text:`Probation confirmed${how ? ` (${how})` : ""} — status Active.${g.length ? " Leave quota added: " + g.map(x => `${LT()[x.type].name} +${x.delta}`).join(", ") + "." : ""}`}]);
  await store.put("employees", e);
  audit("probation_confirmed", `${e.empNo} ${e.name}`, g.map(x => x.type + " " + x.delta).join(", "));
  await notify(e.id, "Your probation is complete", `Welcome aboard!${g.length ? " Your leave quota was added." : ""}`, "profile", e.id, "contract",
    {heading:"Your probation is complete", intro:`HR confirmed your probation. Your ${c.type} contract continues${c.end ? ` until ${fmt(c.end)}` : ""}.`, rows:g.length ? [["Leave quota added", g.map(x => `${LT()[x.type].name} +${x.delta}`).join(", ")]] : [], tone:"ok", cta:{label:"Open my profile", go:"profile", ref:e.id}});
  return true;
}
async function apReassign(id){
  const a = apOf(id), to = document.getElementById("ap-reviewer")?.value; if(!a || !isMgmt() || !to || to === a.reviewerId) return;
  const now = new Date().toISOString(), x = Object.assign(clone(a), {reviewerId:to, history:(a.history||[]).concat([{at:now, by:S.realEmpId || S.me, action:"reassigned", note:`${nm(a.reviewerId)} → ${nm(to)}`}])});
  await run(async () => { await store.put("appraisals", x);
    await notify(to, `${apTitle(a)}: ${nm(a.empId)}`, `Assigned to you · due ${fmt(a.due)}`, "reviews", a.id, "appraisal_due", {heading:"A review was assigned to you", intro:`${nm(S.me)} assigned you the ${apTitle(a).toLowerCase()} for ${nm(a.empId)}.`, rows:[["Due", fmt(a.due)]], cta:{label:"Open the review", go:"reviews", ref:a.id}}); }, `Reassigned to ${nm(to)}.`);
  renderModal();
}
async function apCancel(id){
  const a = apOf(id); if(!a || !isMgmt()) return;
  if(S.ui.apCancel !== id){ S.ui.apCancel = id; renderModal(); setTimeout(() => { if(S.ui.apCancel === id){ S.ui.apCancel = null; renderModal(); } }, 4000); return; }
  S.ui.apCancel = null; const now = new Date().toISOString(), x = Object.assign(clone(a), {status:"cancelled", history:(a.history||[]).concat([{at:now, by:S.realEmpId || S.me, action:"cancelled", note:""}])});
  await run(async () => { await store.put("appraisals", x); audit("review_cancelled", nm(a.empId), apTitle(a)); }, "Review cancelled."); S.modal = null; renderModal(); render();
}
function apLiveScore(k){
  const a = apOf(k.slice(3)); if(!a) return; const items = apItems(a, S.drafts[k]?.tplId), sc = Object.fromEntries(items.map(([id]) => [id, Number(dv(k, "s:" + id, a.scores?.[id] || 0))]));
  const s = apScore(items, sc), b = apBand(s), el = document.getElementById("ap-score"), bl = document.getElementById("ap-band");
  if(el) el.textContent = s ? s.toFixed(2) : "—"; if(bl) bl.innerHTML = b ? `<span class="pill p-info">${b[0]} · ${esc(b[1])}</span>` : "";
}

/* ---------- attendance ---------- */
const toMin = s => { if(!s) return null; const [h,m] = String(s).split(":").map(Number); return h*60 + (m||0); };
const hhmm = n => n == null || isNaN(n) ? "" : `${pad(Math.floor(n/60) % 24)}:${pad(Math.round(n % 60))}`;
const sched = () => Object.assign({start:"08:30", end:"17:30", grace:10, breakMin:60, workdays:[1,2,3,4,5]}, cfg().schedule || {});
// leave buckets for the report: Annual · Bereavement · Marriage · Maternity/Paternity (= Total leave days) and, separately, Sick and Unpaid
const LVB = {cb:"Cuti bersama", annual:"Annual", bereavement:"Bereavement", marriage:"Marriage", matpat:"Maternity / Paternity", other:"Other leave", sick:"Sick", unpaid:"Unpaid"};
function lvBucket(type){
  if(["annual","bereavement","marriage","sick","unpaid"].includes(type)) return type; if(type === "maternity" || type === "paternity") return "matpat";
  const n = (LT()[type]?.name || type || "").toLowerCase();
  return /sick|sakit/.test(n) ? "sick" : /unpaid|tanpa.?upah|tidak.?dibayar/.test(n) ? "unpaid" : /annual|tahunan/.test(n) ? "annual" : /bereave|duka|kematian/.test(n) ? "bereavement" : /marri|wedding|nikah/.test(n) ? "marriage" : /matern|patern|melahirkan|lahir/.test(n) ? "matpat" : "other";
}
// approved leave days inside a month, by bucket (workdays on the person's own holiday calendar; calendar-day types count every day)
function leaveMonth(e, ym){
  const o = {annual:0, bereavement:0, marriage:0, matpat:0, other:0, sick:0, unpaid:0}, from = `${ym}-01`, to = addDays(iso(new Date(Number(ym.slice(0,4)), Number(ym.slice(5,7)), 1)), -1);
  for(const r of S.D.requests){ if(r.empId !== e.id || r.kind !== "leave" || r.status !== "approved" || !overlap(r.start, r.end, from, to)) continue;
    const b = lvBucket(r.type), cal = unitOf(r) === "calendar";
    for(let d = r.start < from ? from : r.start, end = r.end > to ? to : r.end; d <= end; d = addDays(d, 1)) if(cal || isWorkday(d, e)) o[r.unpaidFrom && d >= r.unpaidFrom ? "unpaid" : b] += r.half ? 0.5 : 1; }
  o.cb = cbDays(e, from, to).length; o.annual += o.cb;
  o.total = o.annual + o.bereavement + o.marriage + o.matpat + o.other; return o;
}
/* ---------- working hours per office & shift roster ----------
   Each office works either office hours (its own, or the general ones in Settings → Attendance) or shifts:
   config.officeHours[<office name>] = {mode:""|"office"|"shift", start, end, grace, breakMin, workdays}. HR defines the shifts per
   office (config.shifts[].office) and fills a monthly roster per employee. Shift workers follow the roster on public holidays too;
   an employee can be set to office hours or shifts individually (employee.workMode). The old per-PT company.schedule is ignored. */
const offSched = off => (off && (cfg().officeHours || {})[off]) || {};
const coSched = co => (co && co.schedule) || {};   // legacy (pre-4.23), kept only to read old data
const usesShift = e => !!e && typeof e === "object" && (e.workMode ? e.workMode === "shift" : offSched(e.office).mode === "shift");
const schedBase = e => { const os = e?.workMode === "shift" ? {} : offSched(e?.office); return os.mode === "office" && os.start ? Object.assign(sched(), {start:os.start, end:os.end || sched().end, grace:os.grace ?? sched().grace, breakMin:os.breakMin ?? sched().breakMin, workdays:os.workdays || sched().workdays}) : sched(); };
/* 4.36: an employee can have their own working days (e.g. IT Support Mon–Sat) and shorter Saturday hours without a break */
const schedFor = e => { const b = schedBase(e); return Array.isArray(e?.workDays) && e.workDays.length ? Object.assign(b, {workdays:e.workDays.map(Number)}) : b; };
const satSched = e => e?.satHours?.start && e?.satHours?.end && (schedFor(e).workdays || []).includes(6) ? e.satHours : null;
/* 4.37 Saturday duty (e.g. Education ONE, English Cafe): people of the chosen divisions take turns on Saturday. In a week with
   duty (roster day "sat" on that Saturday) they work the duty hours Mon–Fri plus the Saturday hours; other weeks normal hours.
   config.satDuty = {divisions:[], wk:{start,end,breakMin}, sat:{start,end,breakMin}}. Planned on the Saturday Duty page by HR,
   the supervisors up the line and the chosen roster planners (stored in the roster docs — RLS 0012 / 0018). */
const SD = () => cfg().satDuty || {};
const sdOn = e => !!e && typeof e === "object" && e.workMode !== "shift" && offSched(e.office).mode !== "shift" && (SD().divisions || []).includes(divOf(e));
const satOfWeek = d => { const w = parse(d).getDay(); return w === 0 ? null : addDays(d, 6 - w); };
const sdDuty = (e, d) => { if(!sdOn(e)) return false; const sat = satOfWeek(d); return !!sat && rosterDoc(e.id, sat.slice(0, 7))?.days?.[sat.slice(8, 10)] === "sat"; };
function daySched(e, d){
  const w = parse(d).getDay();
  if(sdDuty(e, d)){ const x = w === 6 ? SD().sat : SD().wk; if(x?.start && x?.end) return x; }
  return w === 6 ? satSched(e) : null;
}
const SHIFTS = off => (cfg().shifts || []).filter(x => x && x.id && !x.archived && (!off || x.office === off));
const shiftById = id => (cfg().shifts || []).find(x => x.id === id) || null;
/* one roster document per employee per month: roster/<empId>_<YYYY-MM> → days[DD] = shift id | "off" (HR, or the person's
   supervisors and managers up the line, may write it — 0012_roster_leads.sql) */
const rosterDoc = (eid, ym) => (S.R.roster || []).find(r => r.id === `${eid}_${ym}`);
const rosterDivs = () => me()?.rosterFor || [];
const canRoster = e => !!e && (isHR() || (isLead() && e.id !== S.me && teamAll(S.me).some(x => x.id === e.id)) || (e.id !== S.me && rosterDivs().includes(divOf(e))));
/* undefined = not a shift worker · null = no roster for that day yet · "off" · the shift */
function rosterOf(e, s){ if(!usesShift(e)) return undefined; const v = rosterDoc(e.id, s.slice(0,7))?.days?.[s.slice(8,10)]; return v === "off" ? "off" : v ? shiftById(v) : null; }
const shiftSpan = sh => { const a = toMin(sh.start), b = toMin(sh.end); return [a, b <= a ? b + 1440 : b]; };
/* split shift (e.g. 06:00–12:00 / 21:30–22:30): start → end overall, the gap end1 → start2 is the break */
const shiftHours = sh => sh ? (sh.end1 && sh.start2 ? `${sh.start}–${sh.end1} / ${sh.start2}–${sh.end}` : `${sh.start}–${sh.end}`) : "";
const shiftLabel = sh => sh ? `${sh.code} · ${shiftHours(sh)}` : "";
const SH_COLORS = ["#2f6fed","#f08c00","#7048e8","#0ca678","#e64980","#1098ad","#5c7cfa","#a61e4d"];
const shiftChip = sh => sh ? `<span class="shc" style="--c:${esc(sh.color || "#2f6fed")}" title="${esc(sh.name)} ${esc(shiftHours(sh))}">${esc(sh.code)}</span>` : "";
const isWorkday = (s, who) => { const w = parse(s).getDay();
  if(usesShift(who)){ const r = rosterOf(who, s); return r === "off" ? false : true; }   // no roster yet → counted as a working day
  const sc = who && typeof who === "object" ? schedFor(who) : sched(); return ((sc.workdays || [1,2,3,4,5]).includes(w) || (w === 6 && sdDuty(who, s))) && !holMap(who)[s]; };
const attDoc = (eid, ym) => S.D.attendance.find(a => a.empId === eid && a.month === ym);
const monthsWithData = () => [...new Set(S.D.attendance.map(a => a.month))].sort();
function coverage(ym){ let last = ""; for(const a of S.D.attendance) if(a.month === ym) for(const d of Object.keys(a.days||{})) if(d > last) last = d; return last; }
/* the date range an office's uploads cover in a month (machine files often cover only part of a month) */
function officeCoverage(office, ym){
  const ids = new Set(E().filter(x => (x.office || "") === (office || "")).map(x => x.id)); let from = "", to = "";
  for(const a of S.D.attendance) if(a.month === ym && ids.has(a.empId)) for(const d of Object.keys(a.days || {})){ if(!from || d < from) from = d; if(d > to) to = d; }
  if(!from){ const c = coverage(ym); return c ? {from:`${ym}-01`, to:c} : null; }
  return {from, to};
}
const otMinDefault = () => { const v = ((S.R.payruns || []).find(x => x.id === "settings") || {}).otMin; return v === "" || v == null ? 30 : Number(v) || 0; };
function computeAtt(e, ym, otMinDay){
  if(usesShift(e)) return computeShiftAtt(e, ym, otMinDay);
  const sc = schedFor(e), st0 = toMin(sc.start), en0 = toMin(sc.end), grace = Number(sc.grace)||0, doc = attDoc(e.id, ym), otFloor = otMinDay != null ? Number(otMinDay) || 0 : otMinDefault();
  const r = {hasData:!!doc, expected:0, present:0, late:0, lateMin:0, early:0, missingOut:0, absent:0, leave:0, wfh:0, extra:0, mins:0, brk:0, workDays:0, inSum:0, inN:0, ot:0, otDays:0, untaken:0, untakenDays:0, days:[]};
  r.lv = leaveMonth(e, ym); const brkStd0 = Number(sc.breakMin ?? 60) || 0;
  const oc = officeCoverage(e.office, ym); if(!oc) return r;
  const from = oc.from, to = [oc.to, e.exitDate ? addDays(e.exitDate, 0) : "9999"].sort()[0];
  for(let s = from; s <= to; s = addDays(s, 1)){
    if(s.slice(0,7) !== ym) break; if(e.joinDate && s < e.joinDate) continue;
    const rec = doc?.days?.[s], wd = isWorkday(s, e);
    const lv = S.D.requests.find(q => q.empId === e.id && q.status === "approved" && q.start <= s && q.end >= s);
    let status = "";
    const sat = daySched(e, s), enOT = sat ? toMin(sat.end) : en0, brkStd = sat ? Number(sat.breakMin) || 0 : brkStd0;
    let st = sat ? toMin(sat.start) : st0, en = enOT;
    const hlf = lv && lv.kind === "leave" && lv.half;   // 4.49: half-day leave shifts the expected start (morning off) or end (afternoon off)
    if(hlf === "am") st = Math.max(st, en - 240); else if(hlf === "pm") en = Math.min(en, st + 240);
    const work = rec ? (rec.work != null ? Number(rec.work) : (rec.in && rec.out && toMin(rec.out) > toMin(rec.in) ? toMin(rec.out) - toMin(rec.in) : 0)) : 0;
    if(rec && rec.wfh){
      status = "wfh"; if(wd) r.wfh++; else r.extra++;
      r.mins += work; r.brk += Number(rec.brk) || 0; if(work) r.workDays++;
    } else if(rec && (rec.in || rec.out)){
      const i = toMin(rec.in), o = toMin(rec.out);
      status = !wd ? "extra" : (i != null && i > st + grace) ? "late" : "present";
      if(wd){ r.present++; if(status === "late"){ r.late++; r.lateMin += i - st; } if(o != null && o < en) r.early++; } else r.extra++;
      if(rec.miss || !rec.out || !rec.in) r.missingOut++;
      r.mins += work; r.brk += Number(rec.brk) || 0; if(work) r.workDays++;
      // overtime (office scans only): time after the scheduled end on workdays, all worked time on days off; days under the minimum don't count
      { const ot = !wd ? work : (o != null && rec.in && rec.out && !rec.miss ? Math.max(0, o - enOT) : 0); if(ot && ot >= otFloor){ r.ot += ot; r.otDays++; } }
      if(i != null){ r.inSum += i; r.inN++; }
      // untaken break: complete office days whose break scans add up to less than the standard break (only files that record breaks)
      if(brkStd && rec.brk != null && rec.in && rec.out && !rec.miss && work > 0){ const short = Math.max(0, brkStd - (Number(rec.brk) || 0)); if(short){ r.untaken += short; r.untakenDays++; } }
    } else if(!wd) continue;
    else if(lv && lv.kind === "leave"){ status = "leave"; r.leave++; }
    else if(lv && lv.kind === "wfh"){ status = "wfh"; r.wfh++; }
    else if(doc){ status = "absent"; r.absent++; }
    else continue;
    if(wd) r.expected++;
    r.days.push({date:s, locs:(rec?.locs || []).filter(o => o && o !== e.office), kiosk:!!(rec?.kp?.length), kh:rec?.kh || null, src:rec?.src || "", in:rec?.in||"", out:rec?.out||"", work: rec ? work : null, brk: rec ? (Number(rec.brk) || 0) : null, n:rec?.n || 0, miss: !!(rec && !rec.wfh && (rec.miss || !rec.in || !rec.out)), note:rec?.note || "", status, type:lv ? typeName(lv) : ""});
  }
  const base = r.expected - r.leave;
  r.rate = base > 0 ? (r.present + r.wfh) / base * 100 : null;
  r.avgIn = r.inN ? hhmm(r.inSum / r.inN) : "—";
  r.avgWork = r.workDays ? r.mins / r.workDays : 0; r.avgBrk = r.workDays ? r.brk / r.workDays : 0;
  return r;
}
/* scans of one calendar day in minutes (fingerprint "mp" + tablet "kp"; files with only in/out give those two) */
function dayPunches(rec){ if(!rec || rec.wfh) return []; const raw = (rec.mp || []).concat(rec.kp || []).map(Number).filter(x => !isNaN(x));
  return raw.length ? [...new Set(raw)].sort((a,b) => a-b) : [toMin(rec.in), toMin(rec.out)].filter(x => x != null); }
const dayRec = (e, s) => attDoc(e.id, s.slice(0,7))?.days?.[s] || null;
/* shift workers: each rostered shift takes the scans from 4 h before its start to 6 h after its end — across midnight for night
   shifts (a 22:55 check-in and a 07:05 check-out the next morning are one shift, counted on the day the shift starts) */
function computeShiftAtt(e, ym, otMinDay){
  const doc = attDoc(e.id, ym), otFloor = otMinDay != null ? Number(otMinDay) || 0 : otMinDefault();
  const r = {hasData:!!doc, shift:true, expected:0, present:0, late:0, lateMin:0, early:0, missingOut:0, absent:0, leave:0, wfh:0, extra:0, mins:0, brk:0, workDays:0, inSum:0, inN:0, ot:0, otDays:0, untaken:0, untakenDays:0, noRoster:0, days:[]};
  r.lv = leaveMonth(e, ym);
  const oc = officeCoverage(e.office, ym); if(!oc) return r;
  const from = oc.from, to = [oc.to, e.exitDate || "9999"].sort()[0], claimed = new Set(), out = new Map();
  const dates = []; for(let s = from; s <= to && s.slice(0,7) === ym; s = addDays(s, 1)) if(!e.joinDate || s >= e.joinDate) dates.push(s);
  // pass 1: rostered shifts claim their scans
  for(const s of dates){ const ro = rosterOf(e, s); if(!ro || ro === "off") continue;
    const [S0, E0] = shiftSpan(ro), lo = S0 - 240, hi = E0 + 360, got = [];
    for(const off of [-1, 0, 1]){ const day = addDays(s, off); for(const t of dayPunches(dayRec(e, day))){ const T = t + off * 1440, k = day + "|" + t; if(T >= lo && T <= hi && !claimed.has(k)){ claimed.add(k); got.push(T); } } }
    out.set(s, {ro, got, S0, E0}); }
  for(const s of dates){
    const ro = rosterOf(e, s), rec = dayRec(e, s), lv = S.D.requests.find(q => q.empId === e.id && q.status === "approved" && q.start <= s && q.end >= s);
    let status = "", d = null, inM = null, outM = null, work = null, brk = null;
    if(ro && ro !== "off"){
      const o = out.get(s); r.expected++;
      if(rec?.wfh){ status = "wfh"; r.wfh++; work = Number(rec.work) || 0; r.mins += work; if(work) r.workDays++; }
      else if(o.got.length){ d = dayCalc(o.got); const t = [...o.got].sort((a,b) => a-b); inM = t[0]; outM = d.n > 1 ? t[t.length - 1] : null;
        // a file with only in/out and a recorded break (structured sheets): use its numbers for a day shift
        const one = !rec?.mp && !rec?.kp && rec && o.got.length <= 2 && o.E0 <= 1440; work = one && rec.work != null ? Number(rec.work) : d.work; brk = one && rec.brk != null ? Number(rec.brk) : d.brk;
        status = inM > o.S0 + (Number(ro.grace) || 0) ? "late" : "present"; r.present++; if(status === "late"){ r.late++; r.lateMin += inM - o.S0; }
        if(outM != null && outM < o.E0) r.early++; if(d.miss || outM == null) r.missingOut++;
        r.mins += work; r.brk += brk || 0; if(work) r.workDays++; r.inSum += inM % 1440; r.inN++;
        { const ot = outM != null && !d.miss ? Math.max(0, outM - o.E0) : 0; if(ot && ot >= otFloor){ r.ot += ot; r.otDays++; } }
        const bs = Number(ro.breakMin ?? 60) || 0; if(bs && !d.miss && work > 0 && (d.n >= 4 || (one && rec.brk != null))){ const short = Math.max(0, bs - (brk || 0)); if(short){ r.untaken += short; r.untakenDays++; } } }
      else if(lv && lv.kind === "leave"){ status = "leave"; r.leave++; }
      else if(lv && lv.kind === "wfh"){ status = "wfh"; r.wfh++; }
      else if(doc){ status = "absent"; r.absent++; }
      else { r.expected--; continue; }
    } else {
      const free = dayPunches(rec).filter(t => !claimed.has(s + "|" + t));
      if(rec?.wfh){ status = "wfh"; r.extra++; work = Number(rec.work) || 0; r.mins += work; }
      else if(free.length){ d = dayCalc(free); inM = free[0]; outM = d.n > 1 ? free[free.length - 1] : null; work = d.work; brk = d.brk; r.mins += work; r.brk += brk; if(work) r.workDays++; if(d.miss) r.missingOut++;
        if(ro === "off"){ status = "extra"; r.extra++; if(work && work >= otFloor){ r.ot += work; r.otDays++; } } else { status = "noroster"; r.noRoster++; } }
      else if(ro === null && lv && lv.kind === "leave"){ status = "leave"; r.leave++; }
      else continue;
    }
    r.days.push({date:s, shift:ro && ro !== "off" ? ro : null, off:ro === "off", locs:(rec?.locs || []).filter(x => x && x !== e.office), kiosk:!!(rec?.kp?.length), kh:rec?.kh || null, src:rec?.src || "",
      in:inM != null ? hhmm(inM) : "", out:outM != null ? hhmm(outM) + (outM >= 1440 ? " +1" : "") : "", work, brk, n:d?.n || 0, miss:!!(d && (d.miss || outM == null)), note:rec?.note || "", status, type:lv ? typeName(lv) : ""});
  }
  const base = r.expected - r.leave;
  r.rate = base > 0 ? (r.present + r.wfh) / base * 100 : null; r.avgIn = r.inN ? hhmm(r.inSum / r.inN) : "—";
  r.avgWork = r.workDays ? r.mins / r.workDays : 0; r.avgBrk = r.workDays ? r.brk / r.workDays : 0;
  return r;
}
const dur = m => m == null || isNaN(m) ? "—" : `${Math.floor(m/60)}h ${pad(Math.round(m % 60))}m`;
const attPill = s => ({present:`<span class="pill p-approved">On time</span>`, late:`<span class="pill p-pending">Late</span>`, absent:`<span class="pill p-rejected">Absent</span>`,
  leave:`<span class="pill p-info">Leave</span>`, wfh:`<span class="pill p-neutral">WFH</span>`, extra:`<span class="pill p-neutral">Day off · worked</span>`, noroster:`<span class="pill p-pending" title="No shift in the roster for this day">No roster</span>`})[s] || "";
const monthLabel = ym => { const [y,m] = ym.split("-").map(Number); return `${MONL[m-1]} ${y}`; };
const shiftMonth = (ym, n) => { const [y,m] = ym.split("-").map(Number); return iso(new Date(y, m-1+n, 1)).slice(0,7); };
function attMonth(){ if(!S.ui.attMonth){ const ms = monthsWithData(); S.ui.attMonth = ms[ms.length-1] || today().slice(0,7); } return S.ui.attMonth; }
function attScope(){
  const off = S.ui.attOffice || "", div = S.ui.attDiv || "", ym = attMonth();
  return E().filter(e => (!off || e.office === off) && (!div || e.division === div) && coOk(e, S.ui.attCo) && e.joinDate <= `${ym}-31` && (!e.exitDate || e.exitDate >= `${ym}-01`));
}
function attSummary(list, ym){
  const rows = list.map(e => [e, computeAtt(e, ym)]).filter(([e,r]) => r.hasData);
  const sum = k => rows.reduce((s,[e,r]) => s + r[k], 0);
  const base = sum("expected") - sum("leave"), inN = sum("inN");
  const lvRows = list.map(e => { const hit = rows.find(([x]) => x.id === e.id); return [e, hit ? hit[1] : computeAtt(e, ym)]; }).filter(([e, r]) => r.hasData || r.lv.total || r.lv.sick || r.lv.unpaid);
  const lv = Object.fromEntries(Object.keys(LVB).concat("total").map(k => [k, lvRows.reduce((s2, [e, r]) => s2 + r.lv[k], 0)]));
  return {rows, lvRows, lv, untaken:sum("untaken"), untakenDays:sum("untakenDays"), ot:sum("ot"), otDays:sum("otDays"), rate: base > 0 ? (sum("present") + sum("wfh")) / base * 100 : null, late:sum("late"), lateMin:sum("lateMin"), absent:sum("absent"), missingOut:sum("missingOut"),
    leave:sum("leave"), wfh:sum("wfh"), avgIn: inN ? hhmm(sum("inSum") / inN) : "—", hours: sum("mins") / 60, mins:sum("mins"), brk:sum("brk"), workDays:sum("workDays")};
}
function leaveTable(A, ym){
  const rows = A.lvRows.slice().sort((a, b) => (b[1].lv.total + b[1].lv.sick + b[1].lv.unpaid) - (a[1].lv.total + a[1].lv.sick + a[1].lv.unpaid) || a[0].name.localeCompare(b[0].name));
  const n = v => v ? v : `<span class="muted">0</span>`, sc = sched();
  const cells = (lv, un, unD) => `<td data-l="Annual" class="r num">${n(lv.annual)}${lv.cb ? `<span class="small muted" style="display:block" title="Cuti bersama taken from annual leave">incl. ${lv.cb} CB</span>` : ""}</td><td data-l="Bereavement" class="r num">${n(lv.bereavement)}</td><td data-l="Marriage" class="r num">${n(lv.marriage)}</td><td data-l="Maternity / Paternity" class="r num">${n(lv.matpat)}</td>
    <td data-l="Total leave days" class="r num lv-tot"><b>${lv.total}</b>${lv.other ? ` <span class="small muted" title="Other leave types">+${lv.other} other</span>` : ""}</td><td data-l="Sick leave" class="r num">${n(lv.sick)}</td><td data-l="Unpaid leave" class="r num ${lv.unpaid ? "down" : ""}">${n(lv.unpaid)}</td>
    <td data-l="Untaken break" class="r num" title="${unD} day(s)">${un ? dur(un) : `<span class="muted">—</span>`}</td>`;
  return `<section class="card"><div class="card-h"><span class="tile c4">${ic("cal")}</span><h2>Leave &amp; breaks · ${monthLabel(ym)}</h2><span class="tag">${rows.length} employee${rows.length === 1 ? "" : "s"}</span></div>
    <div class="card-b small muted" style="padding-top:0">Leave days are approved requests in this month plus cuti bersama days taken from annual leave (workdays on each person's public-holiday calendar; maternity counts calendar days). Untaken break = how much shorter than the standard ${Number(sc.breakMin ?? 60)}-minute break someone's break scans were, on complete office days.</div>
    <div class="tw"><table class="t rt lvt"><thead><tr><th>Employee</th><th class="r">Annual</th><th class="r">Bereave&shy;ment</th><th class="r">Marriage</th><th class="r">Mat. / Pat.</th><th class="r">Total leave days</th><th class="r">Sick leave</th><th class="r">Unpaid leave</th><th class="r">Untaken break</th></tr></thead><tbody>
    ${rows.map(([e, r]) => `<tr class="click" data-act="open-emp" data-id="${e.id}" data-tab="leave"><td class="wide">${who(e.id, e.office || e.division || "")}</td>${cells(r.lv, r.untaken, r.untakenDays)}</tr>`).join("") || `<tr><td colspan="9"><div class="empty">No leave or untaken breaks this month.</div></td></tr>`}
    ${rows.length ? `<tr class="lv-sum"><td class="wide"><b>Total</b></td>${cells(A.lv, A.untaken, A.untakenDays)}</tr>` : ""}</tbody></table></div></section>`;
}
function monthNav(ym, act){
  return `<div class="row" style="gap:6px"><button class="ib" type="button" data-act="${act}" data-v="-1" aria-label="Previous month">${ic("left")}</button><span class="tag" style="font-size:.86rem;padding:8px 12px;min-width:132px;justify-content:center">${monthLabel(ym)}</span><button class="ib" type="button" data-act="${act}" data-v="1" aria-label="Next month">${ic("right")}</button></div>`;
}
function vAttendance(){
  const ym = attMonth(), list = attScope(), A = attSummary(list, ym), cov = coverage(ym), sc = sched();
  const offices = cfg().offices || [], divs = cfg().divisions || [];
  const head = `<div class="page-h"><div><h1>Attendance Report</h1><p>Built from the fingerprint machines in every office (${MACHINES().length ? `${MACHINES().length} machines` : "F1 and F2 exports"}), the attendance tablets, daily sheets and WFH logs — people are recognised on any office's machine, so branch visits count too. Worked hours exclude breaks. Working hours ${esc(sc.start)}–${esc(sc.end)}, late after ${Number(sc.grace)||0} minutes grace. Approved leave and WFH are matched automatically.</p></div>
    <div class="row"><button class="btn" type="button" data-act="att-template">${ic("doc")}Templates</button><button class="btn" type="button" data-act="att-export" ${A.rows.length?"":"disabled"}>${ic("download")}Export CSV</button>${isHR() ? `<button class="btn pri" type="button" data-act="att-upload">${ic("upload")}Upload Excel</button>` : ""}</div></div>`;
  const filters = `<div class="row" style="justify-content:space-between">${monthNav(ym, "att-month")}<div class="row">
    ${coSel("att-co", S.ui.attCo || "")}<select id="att-office" aria-label="Office" style="width:auto"><option value="">All offices</option>${offices.map(o => `<option ${S.ui.attOffice===o?"selected":""}>${esc(o)}</option>`).join("")}</select>
    <select id="att-div" aria-label="Division" style="width:auto"><option value="">All divisions</option>${divs.map(o => `<option ${S.ui.attDiv===o?"selected":""}>${esc(o)}</option>`).join("")}</select></div></div>`;
  const upload = S.ui.attUp ? uploadPanel() : "";
  if(!A.rows.length) return head + upload + filters + `<section class="card"><div class="empty"><b>No attendance data for ${monthLabel(ym)}</b>${isHR() ? "Upload the attendance export for this month to generate the report." : "HRD hasn't uploaded attendance for this month yet."}${monthsWithData().length ? `<br><span class="small">Months with data: ${monthsWithData().map(monthLabel).join(", ")}</span>` : ""}</div></section>` + (A.lvRows.length ? leaveTable(A, ym) : "") + importLog();
  const kpis = `<div class="grid kpis">${kpi("Attendance rate", A.rate == null ? "—" : A.rate.toFixed(1)+"%", `data until ${fmt(cov)}`, A.rate != null && A.rate < 95 ? "warn" : "")}
    ${kpi("Average check-in", A.avgIn, `start ${esc(sc.start)}`)}${kpi("Late arrivals", A.late, `${Math.round(A.lateMin)} minutes in total`, A.late ? "warn" : "")}
    ${kpi("Unexcused absences", A.absent, "workdays with no punch, leave or WFH", A.absent ? "warn" : "")}${kpi("Missing punches", A.missingOut, "no check-in or check-out")}
    ${kpi("On leave · WFH", `${A.leave} · ${A.wfh}`, "approved or logged days")}
    ${kpi("Hours worked", Math.round(A.mins / 60).toLocaleString(), A.workDays ? `avg ${dur(A.mins / A.workDays)} per day` : "breaks excluded")}${kpi("Break time", Math.round(A.brk / 60).toLocaleString() + " h", A.workDays ? `avg ${dur(A.brk / A.workDays)} per day` : "from punches between in and out")}
    ${kpi("Total leave days", A.lv.total, `Annual ${A.lv.annual}${A.lv.cb ? ` (incl. ${A.lv.cb} cuti bersama)` : ""} · Bereav. ${A.lv.bereavement} · Marriage ${A.lv.marriage} · Mat/Pat ${A.lv.matpat}${A.lv.other ? ` · Other ${A.lv.other}` : ""}`)}${kpi("Total sick leave", A.lv.sick, "approved sick days")}${kpi("Total unpaid leave", A.lv.unpaid, "approved unpaid days", A.lv.unpaid ? "warn" : "")}
    ${kpi("Total untaken break", dur(A.untaken), `${A.untakenDays} day(s) under ${Number(sc.breakMin ?? 60)} min break`, A.untaken ? "warn" : "")}</div>`;
  // daily chart
  const daysInM = []; for(let s = `${ym}-01`; s <= cov && s.slice(0,7) === ym; s = addDays(s,1)) if(list.some(e => isWorkday(s, e))) daysInM.push(s);
  const day = s => { const c = {present:0, late:0, wfh:0, leave:0, absent:0}; for(const [e,r] of A.rows){ const d = r.days.find(x => x.date === s); if(d && c[d.status] !== undefined) c[d.status]++; } return c; };
  const dd = daysInM.map(s => [s, day(s)]), mx = Math.max(1, ...dd.map(([s,c]) => c.present + c.late + c.wfh + c.leave + c.absent));
  const colors = {present:"var(--accent)", late:"var(--warn)", wfh:"var(--t5f)", leave:"var(--t4f)", absent:"var(--bad)"};
  const chart = card("Daily attendance", "chart", "c1", `<div class="trend att-chart" role="img" aria-label="Daily attendance for ${monthLabel(ym)}">${dd.map(([s,c]) => `<div class="tcol" title="${fmt(s)}: ${c.present} on time, ${c.late} late, ${c.wfh} WFH, ${c.leave} on leave, ${c.absent} absent">
      <span class="tv num">${c.present + c.late + c.wfh}</span><span class="tb"><span class="stackcol" style="height:${(c.present+c.late+c.wfh+c.leave+c.absent)/mx*100}%">${["absent","leave","wfh","late","present"].map(k => c[k] ? `<i style="flex:${c[k]};background:${colors[k]}"></i>` : "").join("")}</span></span><span class="tm">${Number(s.slice(8))}</span></div>`).join("")}</div>
    <div class="card-b" style="padding-top:0"><div class="legend">${Object.entries({present:"On time", late:"Late", wfh:"WFH", leave:"Leave", absent:"Absent"}).map(([k,l]) => `<span><i style="background:${colors[k]}"></i>${l}</span>`).join("")}</div></div>`, `<span class="tag">Workdays · ${monthLabel(ym)}</span>`);
  const byOff = offices.map(o => { const s = attSummary(list.filter(e => e.office === o), ym); return [o, s.rate == null ? 0 : Math.round(s.rate*10)/10, s.rows.length]; }).filter(x => x[2]);
  const offCard = card("Attendance rate by office", "grid", "c5", `<div class="card-b">${byOff.length ? hbars(byOff.map(x => [x[0], x[1]]), 100, v => v.toFixed(0)+"%") : `<p class="muted small">No office data.</p>`}</div>`);
  const tbl = `<section class="card"><div class="card-h"><h2>Employees</h2><span class="tag">${A.rows.length} with data</span></div><div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th>Office</th><th class="r">Present</th><th class="r">Late</th><th class="r">Absent</th><th class="r">Leave</th><th class="r">WFH</th><th class="r">Missing</th><th class="r">Avg in</th><th class="r">Hours</th><th class="r">Break</th><th class="r">Rate</th></tr></thead><tbody>
    ${A.rows.sort((a,b) => (a[1].rate ?? 101) - (b[1].rate ?? 101)).map(([e,r]) => `<tr class="click" data-act="open-emp" data-id="${e.id}" data-tab="attendance"><td class="wide">${who(e.id, divOf(e))}</td><td data-l="Office">${esc(e.office||"—")}</td>
      <td data-l="Present" class="r num">${r.present}/${r.expected - r.leave}</td><td data-l="Late" class="r num">${r.late}${r.late?` <span class="small muted">(${r.lateMin}m)</span>`:""}</td><td data-l="Absent" class="r num ${r.absent?"down":""}">${r.absent}</td>
      <td data-l="Leave" class="r num">${r.leave}</td><td data-l="WFH" class="r num">${r.wfh}</td><td data-l="Missing" class="r num">${r.missingOut}</td><td data-l="Avg in" class="r num">${r.avgIn}</td>
      <td data-l="Hours" class="r num" title="Average ${dur(r.avgWork)} per day">${(r.mins/60).toFixed(1)}</td><td data-l="Break" class="r num" title="Average ${dur(r.avgBrk)} per day">${(r.brk/60).toFixed(1)}</td>
      <td data-l="Rate" class="r num"><b class="${r.rate != null && r.rate < 90 ? "down" : ""}">${r.rate == null ? "—" : r.rate.toFixed(0)+"%"}</b></td></tr>`).join("")}</tbody></table></div>
    ${list.filter(e => !attDoc(e.id, ym) && e.status !== "Resigned").length ? `<div class="card-b small muted" style="border-top:1px solid var(--line)">No data this month for: ${list.filter(e => !attDoc(e.id, ym) && e.status !== "Resigned").map(e => esc(e.name)).join(", ")}. Check that their Employee ID matches the attendance machine.</div>` : ""}</section>`;
  return head + upload + filters + kpis + `<div class="grid split">${chart}${offCard}</div>` + tbl + leaveTable(A, ym) + importLog();
}
function importLog(){
  const list = [...S.D.attImports].sort((a,b) => b.at.localeCompare(a.at)).slice(0,8);
  if(!list.length) return "";
  return `<section class="card"><div class="card-h"><h2>Upload history</h2></div><div class="list">${list.map(x => `<div class="li"><span class="tile c5" style="width:36px;height:36px">${ic("doc")}</span><div class="grow"><b style="font-weight:600;display:block">${esc(x.file)}${x.fmt && ATT_FMT[x.fmt] ? ` <span class="tag">${esc(ATT_FMT[x.fmt].label.split(" · ")[0])}${x.machine ? " · " + esc(x.machine) : x.office ? " · " + esc(x.office) : ""}</span>` : ""}</b>
    <span class="small muted">${fmt(x.from)} – ${fmt(x.to)} · ${x.records} day records for ${x.employees} employees${x.unmatched?` · ${x.unmatched} unmatched ID(s)`:""} · by ${esc(nm(x.by))}, ${ago(x.at)}</span></div></div>`).join("")}</div></section>`;
}

/* --- Excel parsing --- */
let xlsxP;
function loadXLSX(){
  if(window.XLSX) return Promise.resolve(window.XLSX);
  return xlsxP = xlsxP || new Promise((res, rej) => {
    const add = (src, next) => { const s = document.createElement("script"); s.src = src; s.onload = () => res(window.XLSX); s.onerror = next; document.head.appendChild(s); };
    add("vendor/xlsx.full.min.js", () => add("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js", () => { xlsxP = null; rej(new Error("load")); }));
  });
}
const MAPS = {id:/^(id|emp.?id|employee.?(id|no|number|code)|nik|nip|badge|ac.?no\.?|no\.? ?(karyawan|pegawai)|user.?id|pin|enroll.*|staff.?(id|no))$/i,
  name:/^(name|nama|employee.?name|nama.?(karyawan|pegawai)|full.?name)$/i,
  date:/^(date|tanggal|tgl|day|work.?date|att.?date)$/i,
  in:/^(check.?in|clock.?in|in|masuk|jam.?masuk|time.?in|first.?(in|punch)|scan.?masuk)$/i,
  out:/^(check.?out|clock.?out|out|pulang|keluar|jam.?(pulang|keluar)|time.?out|last.?(out|punch)|scan.?pulang)$/i,
  dt:/^(date.?time|timestamp|waktu|datetime|punch.?time|time|jam|scan.?time)$/i};
// time columns: "Start / Out / In / Finish" (or Masuk / Istirahat / Kembali / Pulang) = check-in, break out, break in, check-out
const TC = {
  start:/^(check.?in|clock.?in|start|mulai|jam.?mulai|masuk|jam.?masuk|time.?in|first.?(in|punch)|scan.?masuk|datang)$/i,
  end:/^(check.?out|clock.?out|finish|end|selesai|jam.?selesai|pulang|jam.?pulang|time.?out|last.?(out|punch)|scan.?pulang)$/i,
  bout:/^(break.?(start|out)|out.?break|istirahat|istirahat.?(mulai|keluar)|keluar.?istirahat|lunch.?(start|out))$/i,
  bin:/^(break.?(end|in)|in.?break|kembali|istirahat.?(selesai|masuk|kembali)|masuk.?istirahat|lunch.?(end|in))$/i,
  pout:/^(out|keluar)$/i, pin:/^(in)$/i };
function timeCols(headers){
  const H = headers.map(h => String(h ?? "").replace(/\s+/g, " ").trim()), f = re => { const i = H.findIndex(h => re.test(h)); return i < 0 ? null : i; };
  let i = f(TC.start), o = f(TC.end), bs = f(TC.bout), be = f(TC.bin); const po = f(TC.pout), pi = f(TC.pin);
  if(i != null && o != null){ if(bs == null && po != null) bs = po; if(be == null && pi != null) be = pi; }   // Start … Finish present → plain Out / In are the break
  else { if(i == null) i = pi; if(o == null) o = po; }
  return {in:i, out:o, bs, be};
}
function parseTimeVal(v){
  if(v == null || v === "") return null;
  if(typeof v === "number"){ const f = v % 1; return Math.floor(f * 1440 + 1e-6) % 1440; }
  const s = String(v).trim(), m = s.match(/(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?\s*(am|pm)?/i); if(!m) return null;
  let h = Number(m[1]); const mi = Number(m[2]), ap = (m[4]||"").toLowerCase(); if(ap === "pm" && h < 12) h += 12; if(ap === "am" && h === 12) h = 0;
  return h < 24 && mi < 60 ? h*60 + mi : null;
}
function parseDateVal(v, dmy){
  if(v == null || v === "") return null;
  if(typeof v === "number"){ if(v < 20000) return null; const d = new Date(Date.UTC(1899,11,30) + Math.floor(v) * 864e5); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`; }
  const s = String(v).trim();
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/); if(m) return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
  if(m){ let a = Number(m[1]), b = Number(m[2]), y = Number(m[3]); if(y < 100) y += 2000; let d = dmy ? a : b, mo = dmy ? b : a; if(mo > 12 && d <= 12){ [d, mo] = [mo, d]; } if(mo < 1 || mo > 12 || d < 1 || d > 31) return null; return `${y}-${pad(mo)}-${pad(d)}`; }
  m = s.match(/^(\d{1,2})[\s-]([A-Za-z]{3,})[\s-,]*(\d{4})/); if(m){ const mo = MON.findIndex(x => m[2].toLowerCase().startsWith(x.toLowerCase().slice(0,3))) + 1 || ["jan","feb","mar","apr","mei","jun","jul","agu","sep","okt","nov","des"].indexOf(m[2].toLowerCase().slice(0,3)) + 1; if(mo) return `${m[3]}-${pad(mo)}-${pad(m[1])}`; }
  return null;
}
const digits = v => { const d = String(v ?? "").replace(/\D/g, ""); return d ? String(Number(d)) : ""; };
const normName = v => String(v ?? "").toLowerCase().replace(/[^a-z]/g, "");
// attendance-machine names: compared case- and space-insensitive, digits kept ("Siti 2" ≠ "Siti"); one employee may have several (comma-separated)
const attKey = v => String(v ?? "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
const attNames = v => String(v ?? "").split(",").map(attKey).filter(Boolean);
function matchEmp(idv, namev){
  const id = String(idv ?? "").trim().toUpperCase();
  if(id){ let e = empByNo(id); if(e) return e; const d = digits(id); if(d){ const hits = E().filter(x => digits(x.empNo) === d || (x.formerEmpNos||[]).some(o => digits(o) === d)); if(hits.length === 1) return hits[0]; } }
  const k = attKey(namev); if(k){ const live = E().filter(x => !x.system && x.status !== "Resigned"), byAtt = live.filter(x => attNames(x.attName).includes(k)); if(byAtt.length === 1) return byAtt[0]; }
  const n = normName(namev); if(n) return E().find(x => normName(x.name) === n) || null;
  return null;
}
// rows the file couldn't match: HR picks the employee (remembered as the "name on attendance machine")
const umKey = (idv, namev) => [String(idv ?? "").trim(), String(namev ?? "").trim()].filter(Boolean).join(" · ") || "(blank)";
function pickEmp(P, idv, namev){ const a = P.assign?.[umKey(idv, namev)]; if(a === "skip") return null; return (a && emp(a)) || matchEmp(idv, namev); }
function umSuggest(key){ const k = attKey(key.split(" · ").pop()); if(!k) return null; const c = E().filter(e => !e.system && e.status !== "Resigned" && (attKey(e.name.split(" ")[0]) === k || attKey(e.name).startsWith(k) || attKey(e.name).includes(k))); return c.length === 1 ? c[0] : null; }
function unmatchedPicker(P, res){
  if(!res.unmatched.length && !Object.keys(P.assign || {}).length) return "";
  const keys = [...new Set([...res.unmatched.map(([k]) => k), ...Object.keys(P.assign || {})])], cnt = Object.fromEntries(res.unmatched), pool = E().filter(e => !e.system && e.status !== "Resigned").sort((a,b) => a.name.localeCompare(b.name));
  return `<div><h3 class="sub">Names in the file</h3><p class="small muted">These names don't match an employee yet (by Employee ID, the profile's <b>name on attendance machine</b>, or full name). Pick who they are — the HRM saves the name on that profile so it matches automatically next time.</p>
    <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t rt"><thead><tr><th>In the file</th><th class="r">Rows</th><th>Employee</th></tr></thead><tbody>
    ${keys.map(k => { const a = P.assign?.[k], sg = !a ? umSuggest(k) : null; return `<tr><td data-l="In the file"><b style="font-weight:600">${esc(k)}</b></td><td data-l="Rows" class="r num">${cnt[k] || "✓"}</td>
      <td data-l="Employee"><select data-attassign="${esc(k)}" aria-label="Employee for ${esc(k)}"><option value="skip" ${!a || a === "skip" ? "selected" : ""}>— not imported —</option>${pool.map(e => `<option value="${e.id}" ${a === e.id ? "selected" : ""}>${esc(e.name)} · ${esc(e.empNo)}</option>`).join("")}</select>${sg ? ` <button class="btn sm link" type="button" data-act="att-suggest" data-id="${esc(k)}" data-v="${esc(sg.id)}">Use ${esc(sg.name)}?</button>` : ""}</td></tr>`; }).join("")}
    </tbody></table></div></div>`;
}
// names HR linked by hand → saved on the profile as the attendance-machine name
const attLinks = P => Object.entries(P.assign || {}).filter(([k, v]) => v && v !== "skip" && emp(v)).map(([k, v]) => ({empId:v, name:k.split(" · ").pop()})).filter(l => attKey(l.name) && !/^\d+$/.test(l.name) && !attNames(emp(l.empId)?.attName).includes(attKey(l.name)));
/* Attendance import formats
   F1  fingerprint machine export (Denpasar & Surabaya): sheet "Attendance Details" = one row per scan (ID, Name, Att.Type, Att.Time).
       Scans are paired in time order (in, out, in, out…): first = check-in, last = check-out, gaps between pairs = breaks.
       Machine IDs are per office (the same number can be a different person in each office), so a file is read for one office.
   F2  daily sheet (Jakarta & PeraONE Xperience): one row per person per day with check-in, break start/end, check-out.
   WFH work-from-home log: date, start, end, break minutes and notes; the day counts as WFH.
   other  any spreadsheet, columns matched by hand (one row per day or one row per scan). */
const ATT_FMT = {
  f1: {label:"F1 · Fingerprint machine", hint:"Denpasar Office Lt 1 · Surabaya Office — machine export (.xls), sheet “Attendance Details”", icon:"fp"},
  f2: {label:"F2 · Fingerprint machine", hint:"Denpasar Office Lt 3 · Jakarta Office · Gili Trawangan (P1) · Gili Air (Ratu Village & JBH, Gilitik) — machine export (.xls), sheet “Attend. Logs”", icon:"fp"},
  daily: {label:"Daily sheet", hint:"Manual sheet — one row per person per day", icon:"cal"},
  wfh: {label:"WFH log", hint:"Work-from-home days with start, end and break", icon:"home"},
  other: {label:"Other export", hint:"Any spreadsheet — match the columns yourself", icon:"doc"},
};
const ATT_TPL = {
  f1: {file:"ONEderland_Attendance_F1_Fingerprint.xlsx", sheet:"Attendance Details", head:["No.","Device ID","ID","Name","Att.Type","Att.Time"],
    rows:[[1,1,7,"VANISA","In","2026-11-02 07:58"],[2,1,11,"WULAN","In","2026-11-02 08:21"],[3,1,7,"VANISA","Out","2026-11-02 12:02"],[4,1,7,"VANISA","In","2026-11-02 13:01"],[5,1,11,"WULAN","Out","2026-11-02 12:30"],[6,1,11,"WULAN","In","2026-11-02 13:15"],[7,1,7,"VANISA","Out","2026-11-02 17:05"],[8,1,11,"WULAN","Out","2026-11-02 17:40"]],
    notes:["Upload the machine's own export (.xls) as it is — this template only shows the layout.","Name = the name on the fingerprint machine. It's matched to the “Name on attendance machine” on each profile in that office (the machine ID isn't used, because every machine starts at 1).","Each scan is one row. Scans are paired in time order: first scan = check-in, last scan = check-out, the time between an 'out' and the next 'in' counts as break. The In/Out/On/Off labels are ignored because people often press the wrong key.","An odd number of scans on a day is flagged as a missing scan."]},
  f2: {file:"ONEderland_Attendance_F2_Fingerprint.xlsx", sheet:"Attend. Logs", grid:true,
    head:["Attend. Logs"], rows:[[""],["Date :","","2026-11-02 ~ 2026-11-04"],[2,3,4],["ID :","",3,"","","","","Name :","","nadia","","","","","","Dept. :","","education one"],["07:00\n11:45\n12:41\n16:56","06:58\n12:10\n13:03\n16:47","07:06\n16:48"],[2,3,4],["ID :","",7,"","","","","Name :","","marlyn","","","","","","Dept. :","","education one"],["07:32\n13:05\n13:55\n17:37","","07:32\n13:28\n14:19\n18:06"]],
    notes:["Upload the machine's own export (.xls) as it is — the sheet “Attend. Logs” is read automatically. This template only shows the layout.","Each person is a block: a row of day numbers, the 'ID : … Name : …' row, then one cell per day with all scan times of that day (one per line).","Name = the name on that office's fingerprint machine, matched to the “Name on attendance machine” on each profile in that office (machine IDs aren't used — every machine starts at 1).","Scans are paired in time order: first = check-in, last = check-out, time between an 'out' and the next 'in' = break. An odd number of scans is flagged as a missing scan."]},
  daily: {file:"ONEderland_Attendance_Daily_Sheet.xlsx", sheet:"Attendance", head:["Employee ID","Name","Date","Check In","Break Start","Break End","Check Out","Break (minutes)","Notes"],
    rows:[["ONE-0001","Example Person","2026-11-02","08:25","12:00","13:00","17:35","",""],["ONE-0001","Example Person","2026-11-03","08:40","","","17:30","60","Break not scanned"],["ONE-0002","Second Person","2026-11-02","09:02","12:30","13:10","18:05","","Client visit in the afternoon"]],
    notes:["One row per person per day. Employee ID = the ID in the HRM (e.g. ONE-0031).","Dates as YYYY-MM-DD or DD/MM/YYYY, times as HH:MM (24-hour).","Break: fill Break Start + Break End, or just Break (minutes). Worked time = Check Out − Check In − break.","Leave Check Out empty if the person didn't check out — it's flagged as a missing scan."]},
  wfh: {file:"ONEderland_Attendance_WFH.xlsx", sheet:"WFH", head:["Employee ID","Name","Date","Start","End","Break (minutes)","Activity / Notes"],
    rows:[["ONE-0001","Example Person","2026-11-04","08:30","17:30","60","Monthly report and client calls"],["ONE-0002","Second Person","2026-11-04","09:00","16:00","30","Content plan Q1"]],
    notes:["One row per person per WFH day. The day is shown as WFH in the attendance report (not absent).","Worked time = End − Start − Break (minutes).","Ask employees to also submit a WFH request in the HRM so their supervisor approves it."]},
};
async function attTemplate(kind){
  const T = ATT_TPL[kind]; if(!T) return;
  try { const X = await loadXLSX(), wb = X.utils.book_new();
    const ws = X.utils.aoa_to_sheet([T.head].concat(T.rows)); ws["!cols"] = T.grid ? Array(18).fill({wch:10}) : T.head.map(h => ({wch:Math.max(12, h.length + 4)})); X.utils.book_append_sheet(wb, ws, T.sheet);
    const help = X.utils.aoa_to_sheet([["How to use this template"], [""]].concat(T.notes.map(n => ["• " + n]))); help["!cols"] = [{wch:120}]; X.utils.book_append_sheet(wb, help, "How to use");
    await download(T.file, X.write(wb, {type:"array", bookType:"xlsx"})); }
  catch(e){ toast("The template couldn't be created. Check your connection and try again."); }
}
async function readAttFile(file){
  let af = S.ui.attFmt || "f1"; const mach = isMachine(af) ? machineOf(S.ui.attMach) : null, office = mach ? mach.office : (S.ui.attFmtOffice || ""), mkey = mach ? mach.id : `office:${office}`;
  S.ui.attParse = {loading:true, file:file.name, fmt:af}; render();
  try {
    const X = await loadXLSX(), buf = await file.arrayBuffer();
    const wb = X.read(buf, {type:"array", raw:false, cellDates:false});
    const sheets = wb.SheetNames.map(n => [n, X.utils.sheet_to_json(wb.Sheets[n], {header:1, raw:true, defval:""})]).filter(([n,r]) => r.length);
    if(!sheets.length) throw new Error("empty");
    // F1 and F2 exports are told apart by their sheets, so picking the wrong one doesn't matter
    if(isMachine(af)){ const has = f => sheets.some(([n, r]) => attHeader(r, f).hi >= 0); if(!has(af)){ const other = af === "f1" ? "f2" : "f1"; if(has(other)){ af = other; S.ui.attFmt = other; } } }
    S.ui.attParse = {file:file.name, sheets, sheet:0, dmy:true, fmt:af, office, mkey, machine:mach?.name || "", assign:{}};
    if(af === "other") autoMap(); else pickAttSheet(S.ui.attParse);
    // no machine picked: recognise it from the people on it (machine exports carry no machine name — every machine says "Device ID 1")
    if(isMachine(af) && !mach && MACHINES().length){ const P = S.ui.attParse; P.mkey = ""; P.office = ""; const g = detectMachine(P);
      if(g){ P.mkey = g.id; P.machine = g.name; P.office = g.office; P.detected = Math.round(g.score * 100); } }
    render();
  } catch(err){ S.ui.attParse = {fmt:af, error: err && err.message === "load" ? "The spreadsheet reader couldn't load. Check your connection and try again." : "This file couldn't be read. Upload an .xlsx, .xls or .csv export."}; render(); }
}
const ATT_COLS = {
  id:/^(id|emp.?id|employee.?(id|no|number|code)|nik|nip|badge|ac.?no\.?|user.?id|pin|enroll.*|staff.?(id|no)|no\.? ?(karyawan|pegawai))$/i,
  name:/^(name|nama|employee.?name|nama.?(karyawan|pegawai)|full.?name)$/i,
  date:/^(date|tanggal|tgl|work.?date|att.?date)$/i,
  time:/^(att\.?\s*time|date.?time|time|timestamp|waktu|punch.?time|scan.?time)$/i,
  type:/^(att\.?\s*type|type|state|status|jenis)$/i,
  in:/^(check.?in|clock.?in|in|masuk|jam.?masuk|time.?in|start|mulai|jam.?mulai)$/i,
  out:/^(check.?out|clock.?out|out|pulang|keluar|jam.?(pulang|keluar)|time.?out|end|selesai|jam.?selesai)$/i,
  bs:/^(break.?(start|out)|istirahat.?(mulai|keluar))$/i,
  be:/^(break.?(end|in)|istirahat.?(selesai|masuk|kembali))$/i,
  bm:/^(break\s*\(?(min|minutes|menit)\)?|break.?minutes|istirahat\s*\(?menit\)?)$/i,
  note:/^(notes?|activity.*|aktivitas|keterangan|catatan|remark.?s?)$/i,
};
function pickAttSheet(P){
  const want = P.fmt === "f1" ? /attendance\s*details/i : P.fmt === "f2" ? /attend\.?\s*logs?/i : P.fmt === "wfh" ? /wfh/i : /attendance|absen/i;
  let best = -1;
  P.sheets.forEach(([n, rows], i) => { if(best < 0 && want.test(n) && attHeader(rows, P.fmt).hi >= 0) best = i; });
  if(best < 0) P.sheets.forEach(([n, rows], i) => { if(best < 0 && attHeader(rows, P.fmt).hi >= 0) best = i; });
  P.sheet = Math.max(0, best);
}
const isMachine = f => f === "f1" || f === "f2";
const f2Row = r => /^id\s*:?$/i.test(String(r[0] ?? "").trim()) && r.some(c => /^name\s*:?$/i.test(String(c).trim()));
function attHeader(rows, kind){
  if(kind === "f2") return rows.some(f2Row) ? {hi:0, col:{}} : {hi:-1, col:{}};
  for(let i = 0; i < Math.min(15, rows.length); i++){
    const H = rows[i].map(c => String(c).replace(/\s+/g, " ").trim()), col = {};
    H.forEach((h, j) => { for(const [k, re] of Object.entries(ATT_COLS)) if(col[k] == null && re.test(h)) col[k] = j; });
    const idx = H.findIndex(h => /^id$/i.test(h)); if(idx >= 0) col.id = idx;           // "ID", not "Device ID"
    if(kind !== "f1"){ const tc = timeCols(H); for(const k of ["in","out","bs","be"]) if(tc[k] != null) col[k] = tc[k]; else if(k === "bs" || k === "be") delete col[k]; }
    const ok = kind === "f1" ? (col.time != null && (col.id != null || col.name != null)) : (col.date != null && col.in != null && (col.id != null || col.name != null));
    if(ok) return {hi:i, col};
  }
  return {hi:-1, col:{}};
}
const dayCalc = list => {
  const t = [...list].sort((a,b) => a-b).filter((x, i, a) => i === 0 || x - a[i-1] >= 2);  // ignore double scans within 2 minutes
  const n = t.length; if(!n) return null;
  if(n === 1) return {in:hhmm(t[0]), out:"", work:0, brk:0, n, miss:true};
  let brk = 0; for(let k = 1; 2*k <= n - 2; k++) brk += t[2*k] - t[2*k-1];
  return {in:hhmm(t[0]), out:hhmm(t[n-1]), work:Math.max(0, t[n-1] - t[0] - brk), brk, n, miss: n % 2 === 1};
};
function attStamp(v, dmy){
  if(typeof v === "number") return {date:parseDateVal(v, dmy), t:parseTimeVal(v)};
  const str = String(v || "").trim(); return {date:parseDateVal(str, dmy), t:parseTimeVal(str.split(/\s+/).slice(1).join(" ") || "")};
}
/* F2 machine: "Attend. Logs" grid — per person a row of day numbers, an "ID : … Name : …" row, then one cell per day with that day's scans */
function f2Punches(rows, dmy = true){
  const out = []; let range = null, bad = 0;
  // "Date : 2026-09-01 ~ 2026-09-29" or "Date : 01/09/2026 ~ 30/09/2026" (machines differ)
  for(const r of rows.slice(0, 8)) for(const c of r){ const m = String(c).match(/(\d{1,4}[-/.]\d{1,2}[-/.]\d{1,4})\s*~\s*(\d{1,4}[-/.]\d{1,2}[-/.]\d{1,4})/); if(m && !range){ const a = parseDateVal(m[1], dmy), b = parseDateVal(m[2], dmy); if(a && b && a <= b) range = [a, b]; } }
  if(!range) return {out, bad:1, range:null};
  const dates = []; for(let d = range[0]; d <= range[1] && dates.length < 400; d = addDays(d, 1)) dates.push(d);
  for(let i = 0; i < rows.length; i++){
    const r = rows[i]; if(!f2Row(r)) continue;
    const after = (re) => { const j = r.findIndex(c => re.test(String(c).trim())); if(j < 0) return ""; for(let k = j + 1; k < r.length; k++){ const v = String(r[k] ?? "").trim(); if(v) return v; } return ""; };
    const mid = after(/^id\s*:?$/i), name = after(/^name\s*:?$/i);
    const dayRow = rows[i - 1] || [], cells = rows[i + 1] || [];
    let p = 0; const colDate = [];
    for(let j = 0; j < dayRow.length; j++){ const dn = Number(String(dayRow[j]).trim()); if(!dn) continue; while(p < dates.length && Number(dates[p].slice(8)) !== dn) p++; if(p < dates.length){ colDate[j] = dates[p]; p++; } }
    for(let j = 0; j < cells.length; j++){
      const raw = cells[j]; if(raw === "" || raw == null) continue;
      const date = colDate[j]; if(!date){ bad++; continue; }
      const times = (typeof raw === "number" ? [parseTimeVal(raw)] : String(raw).split(/[\n\r]+|\s{2,}/).map(t => parseTimeVal(t))).filter(t => t != null);
      if(!times.length){ bad++; continue; }
      for(const t of times) out.push({mid, name, date, t});
    }
  }
  return {out, bad, range};
}
// which listed machine a file most likely comes from: overlap of "machine ID + name" with that machine's last upload
function detectMachine(P){
  const res = buildStructured(Object.assign({}, P, {assign:{}})), mine = new Set(res.machine.map(m => `${m.mid}:${attKey(m.name)}`)); if(mine.size < 2) return null;
  const scored = MACHINES().map(m => { const last = [...S.D.attImports].filter(x => x.mkey === m.id && x.roster?.length).sort((a, b) => b.at.localeCompare(a.at))[0]; if(!last) return null;
    const theirs = new Set(last.roster), both = [...mine].filter(x => theirs.has(x)).length; return {m, score: both / Math.min(mine.size, theirs.size)}; }).filter(Boolean).sort((a, b) => b.score - a.score);
  return scored[0] && scored[0].score >= 0.6 && (!scored[1] || scored[0].score - scored[1].score >= 0.2) ? Object.assign({}, scored[0].m, {score:scored[0].score}) : null;
}
// F1 / F2 card text: the machines whose last upload was in that format, once known (else the default list)
function fmtHint(k, dflt){
  if(!isMachine(k)) return dflt;
  const used = MACHINES().filter(m => machineFmt(m) === k).map(m => m.name);
  return used.length ? `${used.join(" · ")} — machine export (.xls), sheet “${FMT_SHEET[k]}”` : dflt;
}
function machineSettings(ro){
  const ms = MACHINES(), offices = cfg().offices || [], missing = MACHINE_PRESET.filter(([n]) => !ms.some(m => presetOf(m)?.[0] === n));
  const fixable = ms.filter(m => { const pr = presetOf(m); return pr && (m.fmt !== pr[2] || (pr[3] && m.note !== pr[3]) || m.name !== pr[0]); });
  const fmtBadge = f => f ? `<span class="tag" title="Sheet “${FMT_SHEET[f]}”">${f.toUpperCase()} · “${FMT_SHEET[f]}”</span>` : `<span class="tag" style="color:var(--warn)">format not set</span>`;
  return `<div class="card-b stack" style="border-top:1px solid var(--line)"><h3 class="sub" style="margin:0">Attendance machines</h3>
    <p class="muted small">Every fingerprint machine, the office it stands in and the kind of file it exports. When HR uploads an export they pick the machine (after the first upload it's recognised by itself), and scans from several machines on the same day are added together — someone who scans on Lt 1 and Lt 3, or visits another branch, gets one complete day. People are recognised by the <b>name on attendance machine</b> on their profile, on every machine in every office.</p>
    <div class="note">${ic("info")}<div><b>F1 or F2?</b> Open the exported file and look at the sheet tabs at the bottom:<br>
      <b>F1</b> — has a sheet <b>“Attendance Details”</b>: one row per scan (No., Device ID, ID, Name, Att.Type, Att.Time).<br>
      <b>F2</b> — has a sheet <b>“Attend. Logs”</b>: one block per person, with each day's scan times in one cell.<br>
      <span class="muted">No need to get it right when uploading — the HRM checks the file and switches to the right format.</span></div></div>
    ${ms.length ? `<div class="list" style="border:1px solid var(--line);border-radius:10px">${ms.map(m => { const n = S.D.attImports.filter(x => x.mkey === m.id || x.machine === m.name).length, f = machineFmt(m);
      return `<div class="li" style="align-items:flex-start"><span class="tile c5" style="width:34px;height:34px">${ic("fp")}</span><span class="grow"><b style="font-weight:600">${esc(m.name)}</b> ${fmtBadge(f)}
        <span class="small muted" style="display:block">${esc(m.office || "—")}${m.note || presetOf(m)?.[3] ? ` · ${esc(m.note || presetOf(m)[3])}` : ""}${n ? ` · ${n} upload${n === 1 ? "" : "s"}` : " · not uploaded yet"}</span>
        ${ro ? "" : `<span class="row" style="gap:8px;margin-top:6px"><select class="cb-mode" data-machf="${esc(m.id)}|fmt" aria-label="Format of ${esc(m.name)}"><option value="">Format…</option><option value="f1" ${m.fmt === "f1" ? "selected" : ""}>F1 · Attendance Details</option><option value="f2" ${m.fmt === "f2" ? "selected" : ""}>F2 · Attend. Logs</option></select>
          <select class="cb-mode" data-machf="${esc(m.id)}|office" aria-label="Office of ${esc(m.name)}">${offices.map(o => `<option ${m.office === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></span>`}</span>
        ${ro ? "" : `<button class="ib plain" type="button" data-act="mach-del" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.name)}">${ic("trash")}</button>`}</div>`; }).join("")}</div>` : `<div class="empty" style="border:1px dashed var(--line2);border-radius:10px">No machines listed yet.</div>`}
    ${ro ? "" : `${missing.length ? `<div><button class="btn sm" type="button" data-act="mach-preset">${ic("plus")}Add ONEderland's ${missing.length === MACHINE_PRESET.length ? MACHINE_PRESET.length + " machines" : `missing machine${missing.length === 1 ? "" : "s"} (${missing.map(x => x[0]).join(", ")})`}</button></div>` : ""}
    ${fixable.length ? `<div class="note warn">${ic("alert")}<div>${fixable.length} machine${fixable.length === 1 ? "" : "s"} can be completed from ONEderland's list (format${fixable.some(m => m.name !== presetOf(m)[0]) ? ", name" : ""} and description). <button class="btn sm" type="button" data-act="mach-fill">${ic("check")}Complete the details</button></div></div>` : ""}
    <form class="row" data-draft="mach" data-submit="mach" style="align-items:flex-end"><label class="f" style="flex:1 1 220px"><span>Machine name</span><input type="text" name="name" value="${esc(dv("mach","name",""))}" placeholder="e.g. Denpasar Office Lt 1"></label>
      <label class="f" style="flex:0 1 200px"><span>Office</span><select name="office"><option value="">Choose office</option>${offices.map(o => `<option ${dv("mach","office","") === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></label>
      <label class="f" style="flex:0 1 200px"><span>Format</span><select name="fmt"><option value="">Not sure</option><option value="f1" ${dv("mach","fmt","") === "f1" ? "selected" : ""}>F1 · Attendance Details</option><option value="f2" ${dv("mach","fmt","") === "f2" ? "selected" : ""}>F2 · Attend. Logs</option></select></label>
      <label class="f" style="flex:1 1 220px"><span>Description <span class="muted" style="font-weight:400">(optional)</span></span><input type="text" name="note" value="${esc(dv("mach","note",""))}" placeholder="e.g. 3rd floor, next to the lift"></label>
      <button class="btn" type="submit">${ic("plus")}Add machine</button></form>`}</div>`;
}
function attOfficePool(office){ return E().filter(e => !e.system && (!office || e.office === office)); }
// attendance machines (Settings → Attendance): each has a name and the office it stands in. A machine is how the HRM tells two machines in one office apart
// (e.g. Denpasar Lt 1 and Lt 3), so scans from several machines on the same day are added together instead of replacing each other.
const MACHINES = () => (cfg().machines || []).filter(m => m && m.id && m.name);
const machineOf = id => MACHINES().find(m => m.id === id);
// ONEderland's machines: [name, office, format, note]
const MACHINE_PRESET = [["Denpasar Office Lt 1","Bali","f1","Denpasar office, 1st floor"],["Denpasar Office Lt 3","Bali","f2","Denpasar office, 3rd floor"],["Jakarta Office","Jakarta","f2",""],["Surabaya Office","Surabaya","f1",""],
  ["Gili Trawangan (P1)","Gili Trawangan","f2","Gili Trawangan, P1"],["Gili Air · Ratu Village & JBH","Gili Air (Ratu Village & JBH)","f2","Ratu Village and JBH villas — one machine for both, same location"],["Gili Air · Gilitik","Gili Air (Gilitik)","f2","Gilitik restaurant — separate location on Gili Air"]];
const presetOf = m => MACHINE_PRESET.find(([n]) => n === m.name || (n === "Gili Trawangan (P1)" && m.name === "Gili Trawangan"));
// a machine's export format: set on the machine › its last upload › ONEderland's list
function machineFmt(m){ if(!m) return ""; if(isMachine(m.fmt)) return m.fmt; const last = [...S.D.attImports].filter(x => x.mkey === m.id && isMachine(x.fmt)).sort((a, b) => b.at.localeCompare(a.at))[0]; return last?.fmt || presetOf(m)?.[2] || ""; }
const FMT_SHEET = {f1:"Attendance Details", f2:"Attend. Logs"};
const machLabel = m => `${m.name} · ${m.office}${machineFmt(m) ? ` · ${machineFmt(m).toUpperCase()}` : ""}`;
const mkeyOffice = k => k.startsWith("office:") ? k.slice(7) : machineOf(k)?.office || "";
const mkeyName = k => k.startsWith("office:") ? `${k.slice(7)} machine` : machineOf(k)?.name || "machine";
function buildStructured(P){
  const rows = P.sheets[P.sheet][1], {hi, col} = attHeader(rows, P.fmt);
  const out = new Map(), unmatched = new Map(), machine = new Map(); let bad = 0, total = 0;
  if(hi < 0) return {recs:[], unmatched:[], machine:[], bad:0, total:0, headerMissing:true};
  const data = rows.slice(hi + 1).filter(r => r.some(c => String(c).trim() !== ""));
  if(isMachine(P.fmt)){
    const pool = attOfficePool(P.office), punches = new Map();
    const add = (mid, mname, date, t) => { const key = mid || mname; const m = machine.get(key) || {mid, name:mname, scans:0, days:new Set()}; m.scans++; m.days.add(date); machine.set(key, m);
      const k = key + "|" + date; (punches.get(k) || punches.set(k, []).get(k)).push(t); };
    if(P.fmt === "f1") for(const r of data){
      total++; const mid = String(r[col.id] ?? "").trim(), mname = String(col.name != null ? r[col.name] : "").trim();
      const st = attStamp(r[col.time], P.dmy); if(!st.date || st.t == null){ bad++; continue; }
      add(mid, mname, st.date, st.t);
    } else { const g = f2Punches(rows, P.dmy !== false); bad = g.bad; total = g.out.length; for(const x of g.out) add(x.mid, x.name, x.date, x.t); }
    // Match by the "Name on attendance machine" on each profile — in ANY office, so people who visit another branch are still recognised
    // (machine IDs restart at 1 on every machine, so they are never used). Order: a name HR linked to this machine before › someone based in
    // this machine's office › the only person in the company with that name › exact full name. Anything else HR confirms.
    const live = E().filter(e => !e.system && e.status !== "Resigned"), home = e => (e.office || "") === (P.office || "");
    const nameCount = new Map(); for(const m of machine.values()){ const k = attKey(m.name); if(k) nameCount.set(k, (nameCount.get(k) || 0) + 1); }
    const days = [...machine.values()].reduce((s2, m) => Math.max(s2, m.days.size), 0);
    for(const [key, m] of machine){
      const a = P.assign[key], k = attKey(m.name), at = e => (e.attAt || {})[P.mkey] || [];
      m.dup = k && nameCount.get(k) > 1 ? nameCount.get(k) : 0;   // two machine users with the same name (re-enrolled, or two different people)
      const linked = live.filter(e => (m.mid && at(e).includes("#" + m.mid)) || (!m.dup && k && at(e).includes(k)));
      const byAtt = k ? live.filter(e => attNames(e.attName).includes(k)) : [], byHome = byAtt.filter(home);
      const byFull = k && !byAtt.length ? live.filter(e => attKey(e.name) === k) : [];
      let auto = null, how = "";
      if(linked.length === 1){ auto = linked[0]; how = "linked to this machine"; }
      else if(m.dup){ how = ""; }
      else if(byHome.length === 1){ auto = byHome[0]; how = "attendance name"; }
      else if(!byHome.length && byAtt.length === 1){ auto = byAtt[0]; how = "attendance name"; }
      else if(byFull.length === 1){ auto = byFull[0]; how = "full name"; }
      // someone from another office who scans here on many days is more likely a different person with the same short name: HR confirms once
      m.confirm = auto && how !== "linked to this machine" && !home(auto) && m.days.size > 3 && days > 5 ? auto : null;
      if(m.confirm) auto = null;
      m.conflict = !auto && !m.dup && !m.confirm && byAtt.length > 1 ? byAtt.map(e => `${e.name} (${e.office || "no office"})`) : null;
      const cand = k && !auto && !m.conflict && !m.confirm ? live.filter(e => !attNames(e.attName).length && (attKey(e.name.split(" ")[0]) === k || attKey(e.name).startsWith(k))) : [];
      const candH = cand.filter(home);
      m.suggest = m.confirm || (candH.length === 1 ? candH[0] : cand.length === 1 ? cand[0] : null);
      m.empId = a === "skip" ? null : (a || auto?.id || null); m.how = a ? "chosen" : how;
      m.visit = m.empId && !home(emp(m.empId) || {}) ? (emp(m.empId)?.office || "another office") : "";
    }
    // several machine users can belong to one person (e.g. re-enrolled): their scans are merged per day
    const per = new Map();
    for(const [k, list] of punches){
      const [key, date] = k.split("|"), m = machine.get(key);
      if(!m.empId){ unmatched.set(key, (unmatched.get(key) || 0) + list.length); continue; }
      const pk = m.empId + "|" + date; (per.get(pk) || per.set(pk, []).get(pk)).push(...list);
    }
    for(const [pk, list] of per){ const [empId, date] = pk.split("|"); const d = dayCalc(list); if(d) out.set(pk, Object.assign({empId, date, src:P.fmt.toUpperCase(), mk:P.mkey, mp:[...new Set(list)].sort((a,b) => a-b)}, d)); }
  } else {
    for(const r of data){
      total++; const idv = col.id != null ? r[col.id] : "", namev = col.name != null ? r[col.name] : "";
      const date = parseDateVal(r[col.date], P.dmy); if(!date){ bad++; continue; }
      const e = pickEmp(P, idv, namev);
      if(!e){ const key = umKey(idv, namev); unmatched.set(key, (unmatched.get(key) || 0) + 1); continue; }
      const ti = parseTimeVal(r[col.in]), to = col.out != null ? parseTimeVal(r[col.out]) : null;
      const bs = col.bs != null ? parseTimeVal(r[col.bs]) : null, be = col.be != null ? parseTimeVal(r[col.be]) : null;
      const bm = col.bm != null && String(r[col.bm]).trim() !== "" ? Number(r[col.bm]) || 0 : 0;
      const brk = bs != null && be != null && be > bs ? be - bs : bm;
      const work = ti != null && to != null && to > ti ? Math.max(0, to - ti - brk) : 0;
      const note = col.note != null ? String(r[col.note] || "").trim().slice(0, 200) : "";
      const rec = {empId:e.id, date, in:hhmm(ti), out:hhmm(to), work, brk, n:(ti != null) + (to != null), miss: P.fmt !== "wfh" && (ti == null || to == null), src:P.fmt === "wfh" ? "WFH" : "SHEET"};
      if(note) rec.note = note; if(P.fmt === "wfh") rec.wfh = true;
      out.set(e.id + "|" + date, rec);
    }
  }
  const recs = [...out.values()], dates = recs.map(x => x.date).sort();
  return {recs, unmatched:[...unmatched.entries()], machine:[...machine.entries()].map(([k, m]) => Object.assign({key:k}, m, {days:m.days.size})), bad, total, from:dates[0], to:dates[dates.length-1], employees:new Set(recs.map(x => x.empId)).size};
}
function attResult(P){ return P.fmt === "other" ? buildAtt() : buildStructured(P); }
function autoMap(){
  const P = S.ui.attParse, rows = P.sheets[P.sheet][1];
  let hi = 0; for(let i = 0; i < Math.min(15, rows.length); i++){ const r = rows[i].filter(c => String(c).trim() !== ""); if(r.length >= 3 && r.filter(c => typeof c === "string" && isNaN(Number(c))).length >= 2){ hi = i; break; } }
  P.hi = hi; P.headers = rows[hi].map((h,i) => String(h).trim() || `Column ${i+1}`); P.map = {};
  P.headers.forEach((h,i) => { for(const [k,re] of Object.entries(MAPS)) if(P.map[k] == null && re.test(h.replace(/\s+/g," ").trim())) P.map[k] = i; });
  const tc = timeCols(P.headers); for(const k of ["in","out","bs","be"]) if(tc[k] != null) P.map[k] = tc[k];
  if(P.map.in != null && P.map.dt === P.map.in) delete P.map.dt;
  P.assign = P.assign || {};
}
function buildAtt(){
  const P = S.ui.attParse, rows = P.sheets[P.sheet][1].slice(P.hi + 1), M = P.map, mode = M.in != null ? "inout" : "punch";
  const recs = new Map(), unmatched = new Map(); let bad = 0, total = 0;
  const tv = k => r => M[k] != null ? parseTimeVal(r[M[k]]) : null;
  for(const r of rows){
    if(!r.some(c => String(c).trim() !== "")) continue; total++;
    const idv = M.id != null ? r[M.id] : "", namev = M.name != null ? r[M.name] : "";
    const dateSrc = M.date != null ? r[M.date] : r[M.dt];
    const date = parseDateVal(dateSrc, P.dmy);
    if(!date){ bad++; continue; }
    const e = pickEmp(P, idv, namev);
    if(!e){ const key = umKey(idv, namev); unmatched.set(key, (unmatched.get(key)||0) + 1); continue; }
    const k = e.id + "|" + date, cur = recs.get(k) || {empId:e.id, date, ins:[], outs:[], brk:0, pun:[]};
    if(mode === "inout"){ const i = tv("in")(r), o = tv("out")(r), bs = tv("bs")(r), be = tv("be")(r);
      if(i != null) cur.ins.push(i); if(o != null) cur.outs.push(o);
      if(bs != null && be != null && be > bs) cur.brk += be - bs;
      for(const t of [i, bs, be, o]) if(t != null) cur.pun.push(t); }
    else { const t = parseTimeVal(M.dt != null ? r[M.dt] : null) ?? (typeof dateSrc === "number" && dateSrc % 1 ? parseTimeVal(dateSrc) : parseTimeVal(String(dateSrc).split(/\s+/)[1])); if(t != null) cur.ins.push(t); }
    recs.set(k, cur);
  }
  const brkCols = M.bs != null || M.be != null;
  const out = [...recs.values()].map(x => {
    if(mode === "punch"){ const all = x.ins.sort((a,b) => a-b); return {empId:x.empId, date:x.date, in:hhmm(all[0]), out:all.length > 1 ? hhmm(all[all.length-1]) : ""}; }
    const i = x.ins.length ? Math.min(...x.ins) : null, o = x.outs.length ? Math.max(...x.outs) : null;
    const r = {empId:x.empId, date:x.date, in:i != null ? hhmm(i) : "", out:o != null ? hhmm(o) : ""};
    if(brkCols){ Object.assign(r, {brk:x.brk, work:i != null && o != null && o > i ? Math.max(0, o - i - x.brk) : 0, n:x.pun.length, miss:i == null || o == null, src:"SHEET"}); }
    return r; });
  const dates = out.map(x => x.date).sort();
  return {mode, recs:out, unmatched:[...unmatched.entries()], bad, total, from:dates[0], to:dates[dates.length-1], employees:new Set(out.map(x => x.empId)).size};
}
function uploadPanel(){
  const P = S.ui.attParse, af = S.ui.attFmt || "f1", offices = cfg().offices || [];
  const close = `<button class="ib plain" type="button" data-act="att-upclose" aria-label="Close upload">${ic("x")}</button>`;
  if(!P || P.error){
    const needOffice = isMachine(af) && !MACHINES().length, needMach = isMachine(af) && MACHINES().length, off = S.ui.attFmtOffice || "", mach = machineOf(S.ui.attMach);
    return `<section class="card"><div class="card-h"><span class="tile c5">${ic("upload")}</span><h2>Upload attendance</h2>${close}</div><div class="card-b stack">
      <div class="att-fmts" role="radiogroup" aria-label="File format">${Object.entries(ATT_FMT).map(([k, f]) => `<button type="button" class="att-fmt" role="radio" aria-checked="${af === k}" data-act="att-fmt" data-v="${k}">
        <span class="tile ${af === k ? "c1" : "c5"}">${ic(f.icon)}</span><span><b>${esc(f.label)}</b><span class="small muted">${esc(fmtHint(k, f.hint))}</span></span></button>`).join("")}</div>
      ${MACHINES().length ? `<p class="small muted">F1 or F2 doesn't have to be right — the HRM checks the file and switches to the right one.</p>` : ""}
      ${needOffice ? `<label class="f" style="max-width:320px"><span>Which office's machine?</span><select id="att-fmt-office"><option value="">Choose office</option>${offices.map(o => `<option ${off === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select><small>Machine IDs are matched within this office only.</small></label>` : ""}
      ${ATT_TPL[af] ? `<div><button class="btn sm" type="button" data-act="att-tpl" data-v="${af}">${ic("download")}Download ${esc(ATT_FMT[af].label.split(" · ")[0])} template</button></div>` : ""}
      ${needMach ? `<label class="f" style="max-width:360px"><span>Which machine?</span><select id="att-mach"><option value="">Recognise automatically</option>${MACHINES().map(m => `<option value="${esc(m.id)}" ${S.ui.attMach === m.id ? "selected" : ""}>${esc(machLabel(m))}</option>`).join("")}</select><small>Machines are listed in Settings → Attendance. F1 or F2 is detected from the file.</small></label>` : ""}
      ${needOffice ? `<p class="small muted">Tip: list your machines in Settings → Attendance so two machines in one office (e.g. two floors) are kept apart.</p>` : ""}
      ${needMach && !mach ? `<p class="small muted">Not sure? Just select the file — the HRM recognises a machine from the people on it once it has been uploaded before.</p>` : ""}
      ${needOffice && !off ? `<div class="note">${ic("info")}<div>Choose the office first, then select the file.</div></div>`
        : `<label class="drop" id="att-drop"><input type="file" id="att-file" accept=".xlsx,.xls,.csv"><span class="tile c1">${ic("upload")}</span><b>Drop the file here or click to choose</b><span class="small muted">${isMachine(af) ? `The machine's export as it is (.xls) — the sheet “${af === "f1" ? "Attendance Details" : "Attend. Logs"}” is read automatically.` : af === "other" ? "Any export with one row per day (check-in/check-out) or one row per scan." : "Fill in the template above, or any sheet with the same column names."}</span></label>`}
      ${P?.error ? `<ul class="errs"><li>${esc(P.error)}</li></ul>` : ""}
      <p class="small muted">Uploading the same dates again replaces those days for the people in the file.</p></div></section>`;
  }
  if(P.loading) return `<section class="card"><div class="empty"><b>Reading ${esc(P.file)}…</b>Preparing the preview.</div></section>`;
  if(P.fmt === "other") return otherPanel();
  const res = buildStructured(P), rows = P.sheets[P.sheet][1], ok = res.recs.length > 0, pool = attOfficePool(P.office);
  const sample = res.recs.slice().sort((a,b) => (a.date + nm(a.empId)).localeCompare(b.date + nm(b.empId))).slice(0, 8);
  const missN = res.recs.filter(r => r.miss).length, totW = res.recs.reduce((s, r) => s + (r.work || 0), 0), totB = res.recs.reduce((s, r) => s + (r.brk || 0), 0);
  return `<section class="card"><div class="card-h"><span class="tile c5">${ic(ATT_FMT[P.fmt].icon)}</span><h2>${esc(P.file)}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${esc(ATT_FMT[P.fmt].label)}${P.machine ? " · " + esc(P.machine) : ""}${P.office ? " · " + esc(P.office) : ""} · ${res.total} rows</span></h2>${close}</div>
    <div class="card-b stack">
      ${P.sheets.length > 1 ? `<label class="f" style="max-width:260px"><span>Sheet</span><select id="att-sheet">${P.sheets.map(([n],i) => `<option value="${i}" ${P.sheet===i?"selected":""}>${esc(n)}</option>`).join("")}</select></label>` : ""}
      ${isMachine(P.fmt) && MACHINES().length ? `<div class="row" style="align-items:flex-end;gap:12px"><label class="f" style="max-width:360px;flex:1"><span>Machine</span><select id="att-pmach"><option value="">Choose the machine this file is from</option>${MACHINES().map(m => `<option value="${esc(m.id)}" ${P.mkey === m.id ? "selected" : ""}>${esc(machLabel(m))}</option>`).join("")}</select></label>
        ${P.detected && P.machine ? `<span class="pill p-approved" style="margin-bottom:10px">${ic("check")}Recognised · ${P.detected}% of the people match its last upload</span>` : !P.mkey ? `<span class="small" style="color:var(--warn);margin-bottom:10px">Pick the machine — it hasn't been uploaded before, so it can't be recognised yet.</span>` : ""}</div>` : ""}
      ${res.headerMissing ? `<ul class="errs"><li>${P.fmt === "f1" ? "This sheet has no “ID / Name / Att.Time” columns. Pick the sheet “Attendance Details”." : P.fmt === "f2" ? "This sheet has no “ID : … Name : …” blocks. Pick the sheet “Attend. Logs”." : "The columns weren't recognised. Use the template's column names (Employee ID, Name, Date, Check In / Start, Check Out / End)."}</li></ul>` : ""}
      ${isMachine(P.fmt) && res.machine.length ? `<div><h3 class="sub">People on the machine</h3><p class="small muted">Machine users are linked by the <b>name on the attendance machine</b> set on each profile — people from other offices who visited ${esc(P.machine || P.office)} are recognised too (machine IDs aren't used — every machine starts at 1). Pick the employee for anyone not linked; the HRM remembers it so it's automatic next time.</p>
        <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t rt"><thead><tr><th>Machine ID</th><th>Name on machine</th><th class="r">Days</th><th>Employee</th></tr></thead><tbody>
        ${res.machine.sort((a,b) => (!!a.empId - !!b.empId) || String(a.name).localeCompare(String(b.name))).map(m => `<tr><td data-l="Machine ID" class="num">${esc(m.mid || "—")}</td><td data-l="Name">${esc(m.name || "—")}</td><td data-l="Days" class="r num">${m.days}</td>
          <td data-l="Employee"><select data-attassign="${esc(m.key)}" aria-label="Employee for machine user ${esc(m.name || m.mid)}"><option value="skip" ${!m.empId ? "selected" : ""}>— not imported —</option>${[["In " + (P.office || "this office"), pool.filter(e => e.status !== "Resigned")], ["Other offices", E().filter(e => !e.system && e.status !== "Resigned" && (e.office || "") !== (P.office || ""))]].filter(([, l]) => l.length).map(([g, l]) => `<optgroup label="${esc(g)}">${l.sort((x, y) => x.name.localeCompare(y.name)).map(e => `<option value="${e.id}" ${m.empId === e.id ? "selected" : ""}>${esc(e.name)} · ${esc(e.empNo)}${g === "Other offices" ? ` · ${esc(e.office || "—")}` : ""}</option>`).join("")}</optgroup>`).join("")}</select>${m.visit ? ` <span class="pill p-info" title="Based in ${esc(m.visit)}">visiting from ${esc(m.visit)}</span>` : ""}${m.how && m.how !== "chosen" ? ` <span class="small muted">matched by ${esc(m.how)}</span>` : ""}${m.dup && !m.empId ? `<div class="small" style="color:var(--warn)">${m.dup} people on this machine are called “${esc(m.name)}” — pick who machine ID ${esc(m.mid || "?")} is. Same person enrolled twice? Pick the same employee for both.</div>` : ""}${m.confirm && !m.empId ? `<div class="small" style="color:var(--warn)">Scans here on ${m.days} days — is this ${esc(m.confirm.name)} from ${esc(m.confirm.office || "another office")}, or someone else with the same name?</div>` : ""}${m.conflict ? `<div class="small" style="color:var(--warn)">“${esc(m.name)}” is the attendance name of ${m.conflict.map(esc).join(" and ")} — pick who scanned on this machine; the HRM remembers it for this machine.</div>` : ""}${!m.empId && m.suggest ? ` <button class="btn sm link" type="button" data-act="att-suggest" data-id="${esc(m.key)}" data-v="${esc(m.suggest.id)}">Use ${esc(m.suggest.name)}?</button>` : ""}</td></tr>`).join("")}</tbody></table></div></div>` : ""}
      <div class="grid kpis k4">${kpi("Day records", res.recs.length, res.from ? `${fmt(res.from)} – ${fmt(res.to)}` : "—")}${kpi("Employees", res.employees, isMachine(P.fmt) ? `${res.machine.filter(m => m.visit).length ? `incl. ${new Set(res.machine.filter(m => m.visit).map(m => m.empId)).size} visiting · ` : ""}${pool.length} based in ${esc(P.office)}` : `of ${activeE().length} active`)}
        ${kpi("Hours · Break", `${Math.round(totW/60)} h · ${Math.round(totB/60)} h`, res.recs.length ? `avg ${dur(totW / res.recs.length)} worked` : "")}${kpi(P.fmt === "wfh" ? "Skipped rows" : "Missing scans", P.fmt === "wfh" ? res.bad : missN, P.fmt === "wfh" ? "no readable date" : "days with an odd number of scans", (P.fmt === "wfh" ? res.bad : missN) ? "warn" : "")}</div>
      ${sample.length ? `<div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t rt"><thead><tr><th>Employee</th><th>Date</th><th>In</th><th>Out</th><th class="r">Break</th><th class="r">Worked</th></tr></thead><tbody>
        ${sample.map(r => `<tr><td data-l="Employee">${esc(nm(r.empId))}</td><td data-l="Date">${fmt(r.date)}</td><td data-l="In" class="num">${esc(r.in || "—")}</td><td data-l="Out" class="num">${r.out ? esc(r.out) : `<span class="down">missing</span>`}</td><td data-l="Break" class="r num">${r.brk ? dur(r.brk) : "—"}</td><td data-l="Worked" class="r num">${dur(r.work)}${r.miss && isMachine(P.fmt) ? ` <span class="small down" title="${r.n} scans">!</span>` : ""}</td></tr>`).join("")}</tbody></table></div>
        <p class="small muted">Showing ${sample.length} of ${res.recs.length} day records.</p>` : ""}
      ${!isMachine(P.fmt) ? unmatchedPicker(P, res) : ""}
      ${res.bad && P.fmt !== "wfh" ? `<p class="small muted">${res.bad} row(s) without a readable date/time were skipped.</p>` : ""}
      ${!ok && !res.headerMissing ? `<ul class="errs"><li>${isMachine(P.fmt) ? "Link at least one machine user to an employee." : "No rows could be read."}</li></ul>` : ""}
      <div class="row end"><button class="btn" type="button" data-act="att-upclose">Cancel</button><button class="btn pri" type="button" data-act="att-import" ${ok && !(isMachine(P.fmt) && MACHINES().length && !P.mkey) ? "" : "disabled"}>${ic("check")}Import ${res.recs.length} records</button></div>
    </div></section>`;
}
// preview cells as people read them (Excel keeps dates as day numbers and times as fractions of a day)
function cellShow(v, i, M, dmy){
  if(typeof v !== "number") return v;
  if(i === M.date || (i === M.dt && v > 20000)){ const d = parseDateVal(v, dmy); const t = v % 1 ? hhmm(parseTimeVal(v)) : ""; return d ? `${fmt(d)}${t ? " " + t : ""}` : v; }
  if(["in","out","bs","be","dt"].some(k => M[k] === i) && v >= 0 && v < 1) return hhmm(parseTimeVal(v));
  return v;
}
function otherPanel(){
  const P = S.ui.attParse, res = buildAtt(), rows = P.sheets[P.sheet][1], H = P.headers, M = P.map;
  const close = `<button class="ib plain" type="button" data-act="att-upclose" aria-label="Close upload">${ic("x")}</button>`;
  const sel = (k, l, req) => `<label class="f"><span>${l}${req?"":` <span class="muted" style="font-weight:400">(optional)</span>`}</span><select data-attmap="${k}"><option value="">—</option>${H.map((h,i) => `<option value="${i}" ${M[k]===i?"selected":""}>${esc(h)}</option>`).join("")}</select></label>`;
  const ok = res.recs.length > 0;
  return `<section class="card"><div class="card-h"><span class="tile c5">${ic("doc")}</span><h2>${esc(P.file)}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${res.total} data rows · ${res.mode === "inout" ? "check-in / check-out per row" : "one row per scan"}</span></h2>${close}</div>
    <div class="card-b stack">
      ${P.sheets.length > 1 ? `<label class="f" style="max-width:260px"><span>Sheet</span><select id="att-sheet">${P.sheets.map(([n],i) => `<option value="${i}" ${P.sheet===i?"selected":""}>${esc(n)}</option>`).join("")}</select></label>` : ""}
      <div><h3 class="sub">Match the columns</h3><div class="fields">${sel("id","Employee ID")}${sel("name","Name")}${sel("date","Date", M.dt == null)}${sel("in","Check in", false)}${sel("bs","Break out")}${sel("be","Back from break")}${sel("out","Check out")}${sel("dt","Date & time of scan")}
        <label class="f"><span>Date format in file</span><select id="att-dmy"><option value="1" ${P.dmy?"selected":""}>Day/Month/Year</option><option value="0" ${!P.dmy?"selected":""}>Month/Day/Year</option></select></label></div></div>
      <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t"><thead><tr>${H.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.slice(P.hi+1, P.hi+5).filter(r => r.some(c => String(c).trim() !== "")).map(r => `<tr>${H.map((h,i) => `<td>${esc(cellShow(r[i], i, M, P.dmy))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      ${unmatchedPicker(P, res)}
      ${res.recs.length && M.in != null ? `<div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t rt"><thead><tr><th>Employee</th><th>Date</th><th>In</th><th>Out</th><th class="r">Break</th><th class="r">Worked</th></tr></thead><tbody>
        ${res.recs.slice().sort((a,b) => (a.date + nm(a.empId)).localeCompare(b.date + nm(b.empId))).slice(0, 8).map(r => `<tr><td data-l="Employee">${esc(nm(r.empId))}</td><td data-l="Date">${fmt(r.date)}</td><td data-l="In" class="num">${esc(r.in || "—")}</td><td data-l="Out" class="num">${r.out ? esc(r.out) : `<span class="down">missing</span>`}</td><td data-l="Break" class="r num">${r.brk ? dur(r.brk) : "—"}</td><td data-l="Worked" class="r num">${r.work != null ? dur(r.work) : "—"}</td></tr>`).join("")}</tbody></table></div>` : ""}
      <div class="grid kpis k4">${kpi("Day records", res.recs.length, res.from ? `${fmt(res.from)} – ${fmt(res.to)}` : "—")}${kpi("Employees matched", res.employees, `of ${activeE().length} active`)}${kpi("Unmatched rows", res.unmatched.reduce((s,x) => s + x[1], 0), `${res.unmatched.length} ID(s)`, res.unmatched.length ? "warn" : "")}${kpi("Skipped rows", res.bad, "no readable date", res.bad ? "warn" : "")}</div>
      ${!ok ? `<ul class="errs"><li>${res.unmatched.length && res.total - res.bad > 0 ? "The rows were read, but no name matches an employee yet — pick the employee for each name above." : "No rows could be read. Check that the Date and Check in (or scan time) columns are selected."}</li></ul>` : ""}
      <div class="row end"><button class="btn" type="button" data-act="att-upclose">Cancel</button><button class="btn pri" type="button" data-act="att-import" ${ok?"":"disabled"}>${ic("check")}Import ${res.recs.length} records</button></div>
    </div></section>`;
}
async function importAtt(){
  const P = S.ui.attParse, res = attResult(P); if(!res.recs.length) return;
  const groups = new Map(); for(const r of res.recs){ const k = r.empId + "_" + r.date.slice(0,7); (groups.get(k) || groups.set(k, []).get(k)).push(r); }
  const now = new Date().toISOString(), log = {id:uid("ai"), file:P.file, fmt:P.fmt, office:P.office || "", machine:P.machine || "", mkey:P.mkey || "", roster:isMachine(P.fmt) ? res.machine.map(m => `${m.mid}:${attKey(m.name)}`).slice(0, 400) : undefined, by:S.me, at:now, rows:res.total, records:res.recs.length, employees:res.employees, from:res.from, to:res.to, unmatched:res.unmatched.length};
  // names to remember: a new name goes on the profile ("Name on attendance machine"); a name another person already uses is remembered
  // for this machine only (e.g. two people called Siti in different offices)
  const liveE = E().filter(e => !e.system && e.status !== "Resigned");
  const atOf = (id) => (emp(id)?.attAt || {})[P.mkey] || [];
  const links = isMachine(P.fmt) ? res.machine.filter(m => m.empId && attKey(m.name)).map(m => {
      const k = attKey(m.name), e = emp(m.empId), tok = m.dup && m.mid ? "#" + m.mid : k;
      if(m.how !== "chosen" || atOf(m.empId).includes(tok)){ return attNames(e?.attName).includes(k) || atOf(m.empId).includes(tok) || m.how === "linked to this machine" ? null : Object.assign({}, m, {perMachine:false}); }
      // HR picked: same-name users on one machine are remembered by machine ID; a visitor or a shared name is remembered for this machine;
      // anything else becomes the person's attendance name
      const shared = m.dup || liveE.some(x => x.id !== m.empId && attNames(x.attName).includes(k)) || (attNames(e?.attName).includes(k) && (e?.office || "") !== (P.office || ""));
      if(!shared && attNames(e?.attName).includes(k)) return null;
      return Object.assign({}, m, {perMachine:shared, tok}); }).filter(Boolean) : attLinks(P);
  const ok = await run(async () => {
    for(const [k, list] of groups){ const [empId, month] = k.split("_"); const cur = attDoc(empId, month); const doc = cur ? clone(cur) : {id:k, empId, month, days:{}};
      for(const r of list){ let d = {in:r.in || "", out:r.out || ""}; for(const f of ["work","brk","n","miss","src","wfh","note","mp"]) if(r[f] !== undefined && r[f] !== "" && r[f] !== false) d[f] = r[f];
        const old = doc.days[r.date];
        if(d.mp && r.mk){   // machine scans: keep each machine's scans and add them together (Lt 1 + Lt 3, or a visit to another branch the same day)
          const by = Object.assign({}, old?.mpm || (old?.mp?.length ? {legacy:old.mp} : {})); by[r.mk] = d.mp;
          const all = [...new Set(Object.values(by).flat())].sort((a,b) => a-b), m = dayCalc(all);
          const locs = [...new Set(Object.keys(by).flatMap(k => k === "legacy" ? (old?.locs || []) : [mkeyOffice(k)]).filter(Boolean))];
          const srcs = [...new Set(Object.keys(by).map(k => k === "legacy" ? (old?.src || "").replace("+KIOSK", "") : r.src).filter(Boolean))];
          if(m) d = Object.assign(d, m, {mp:all, mpm:by, locs, src:srcs.join("+") || r.src}); }
        if(old?.kp?.length){   // tablet scans on the same day: merge them with the machine's scans (or keep them next to a sheet entry)
          if(d.mp){ const m = dayCalc(d.mp.concat(old.kp)); if(m) d = Object.assign(d, m, {src:`${d.src}+KIOSK`}); }
          d.kp = old.kp; if(old.kh) d.kh = old.kh;
        }
        doc.days[r.date] = d; }
      doc.updatedAt = now; doc.importId = log.id; await store.put("attendance", doc); }
    for(const m of links){ const e = emp(m.empId); if(!e) continue;
      if(m.perMachine){ const at = clone(e.attAt || {}); at[P.mkey] = [...new Set([...(at[P.mkey] || []), m.tok || attKey(m.name)])]; await putEmployee(Object.assign(clone(e), {attAt:at})); }
      else await putEmployee(Object.assign(clone(e), {attName:[e.attName, m.name.trim()].filter(Boolean).join(", ")})); }
    await store.put("attImports", log); audit("attendance_imported", P.file, `${ATT_FMT[P.fmt]?.label || P.fmt}${P.office ? " · " + P.office : ""} · ${res.recs.length} records, ${res.from}..${res.to}`);
  }, `Imported ${res.recs.length} records for ${res.employees} employees.${links.length ? ` Saved ${links.length} attendance name(s) on profiles.` : ""}`);
  if(ok){ S.ui.attUp = false; S.ui.attParse = null; S.ui.attMonth = res.to.slice(0,7); render(); }
}
async function download(filename, data){
  let dl = null; try { dl = window.claude?.use ? await window.claude.use("downloads") : null; } catch(e){}
  if(!dl){ toast("Downloads aren't available in this view."); return; }
  try { await dl.save({filename, data}); } catch(err){ if(err?.code !== "declined") toast("The file couldn't be saved."); }
}
const csvCell = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g,'""')}"` : String(v);
function attCSV(){
  const ym = attMonth(), A = attSummary(attScope(), ym);
  const head = ["Employee ID","Name","PT","Office","Division","Workdays","Present","Late","Late minutes","Absent","Leave","WFH","Missing punches","Average check-in","Hours worked","Break hours","Average hours per day","Average break per day (min)","Attendance rate %","Annual leave days","of which cuti bersama","Bereavement leave days","Marriage leave days","Maternity/Paternity leave days","Other leave days","Total leave days","Sick leave days","Unpaid leave days","Untaken break (min)","Untaken break days","Public holidays"];
  const lines = [head].concat(A.rows.map(([e,r]) => [e.empNo, e.name, coCode(e), e.office||"", divOf(e), r.expected, r.present, r.late, r.lateMin, r.absent, r.leave, r.wfh, r.missingOut, r.avgIn, (r.mins/60).toFixed(2), (r.brk/60).toFixed(2), (r.avgWork/60).toFixed(2), Math.round(r.avgBrk), r.rate == null ? "" : r.rate.toFixed(1), r.lv.annual, r.lv.cb, r.lv.bereavement, r.lv.marriage, r.lv.matpat, r.lv.other, r.lv.total, r.lv.sick, r.lv.unpaid, Math.round(r.untaken), r.untakenDays, holCal(e)]));
  return lines.map(l => l.map(csvCell).join(",")).join("\n");
}
function pAttendance(e){
  const ym = attMonth(), r = computeAtt(e, ym), sc = schedFor(e);
  return `<div class="row" style="justify-content:space-between">${monthNav(ym, "att-month")}<span class="small muted">${r.shift ? `Shift roster · ${SHIFTS(e.office).map(x => esc(shiftLabel(x))).join(" · ") || "no shifts defined yet"}${r.noRoster ? ` · <b>${r.noRoster} day(s) worked without a roster entry</b>` : ""}` : `Working hours ${esc(sc.start)}–${esc(sc.end)} · ${Number(sc.grace)||0} min grace`}</span></div>
  ${!r.hasData ? `<section class="card"><div class="empty"><b>No attendance data for ${monthLabel(ym)}</b>HRD uploads attendance from the attendance machine export.</div></section>` : `
  <div class="grid kpis">${kpi("Attendance rate", r.rate == null ? "—" : r.rate.toFixed(0)+"%", `${r.present + r.wfh} of ${r.expected - r.leave} workdays`)}${r.shift ? "" : kpi("Average check-in", r.avgIn, `start ${esc(sc.start)}`)}
    ${kpi("Late", r.late, `${r.lateMin} min total`, r.late ? "warn" : "")}${kpi("Absent", r.absent, "unexcused", r.absent ? "warn" : "")}${kpi("Leave · WFH", `${r.leave} · ${r.wfh}`, "approved")}${kpi("Hours worked", (r.mins/60).toFixed(1), r.workDays ? `avg ${dur(r.avgWork)} per day` : "breaks excluded")}${kpi("Break time", dur(r.brk), r.workDays ? `avg ${dur(r.avgBrk)} per day` : "")}</div>
  <section class="card"><div class="card-h"><h2>Daily log</h2></div><div class="tw"><table class="t rt"><thead><tr><th>Date</th>${r.shift ? "<th>Shift</th>" : ""}<th>Check in</th><th>Check out</th><th class="r">Break</th><th class="r">Worked</th><th>Status</th></tr></thead><tbody>
    ${r.days.map(d => `<tr><td class="wide"><b style="font-weight:600">${DOWL[parse(d.date).getDay()].slice(0,3)}, ${fmt(d.date)}</b>${d.kiosk ? ` <span class="tag" title="${esc((d.kh || []).map(x => `${x.t} ${x.how}`).join(", "))}">Tablet</span>${isMgmt() && S.mode === "db" ? ` <button class="btn link small" type="button" data-act="kphotos" data-v="${esc(e.id)}|${d.date}" title="Proof photos">📷</button>` : ""}` : ""}${d.note ? `<br><span class="small muted">${esc(d.note)}</span>` : ""}</td>${r.shift ? `<td data-l="Shift">${d.shift ? shiftChip(d.shift) + ` <span class="small muted">${esc(d.shift.start)}–${esc(d.shift.end)}</span>` : d.off ? `<span class="small muted">OFF</span>` : `<span class="small muted">—</span>`}</td>` : ""}<td data-l="In" class="num">${esc(d.in||"—")}</td><td data-l="Out" class="num">${d.out ? esc(d.out) : d.in ? `<span class="down">missing</span>` : "—"}</td>
      <td data-l="Break" class="r num">${d.brk ? dur(d.brk) : d.work != null ? "—" : ""}</td><td data-l="Worked" class="r num">${d.work ? dur(d.work) : "—"}${d.miss && d.n ? ` <span class="small down" title="Odd number of scans (${d.n}) — a scan is missing">!</span>` : ""}</td>
      <td data-l="Status">${attPill(d.status)}${d.type && d.status === "leave" ? ` <span class="small muted">${esc(d.type)}</span>` : ""}${d.locs?.length ? ` <span class="pill p-info" title="Scanned at another office">${ic("pin")}${d.locs.map(esc).join(" + ")}</span>` : ""}</td></tr>`).join("")}</tbody></table></div></section>`}`;
}

/* ---------- attendance tablets: face recognition + PIN (kiosk.html, edge function "kiosk") ----------
   HRD registers a tablet per office (pairing code), each employee agrees to face attendance (UU PDP consent), HRD enrolls the
   face (5 samples → descriptors, no photos kept), employees set their own PIN as fallback. Proof photos are kept 7 or 30 days. */
const KTZ = [["Asia/Jakarta","WIB (Jakarta, Surabaya)"],["Asia/Makassar","WITA (Bali, Gili, Lombok)"],["Asia/Jayapura","WIT"]];
const tzFor = office => /jakarta|surabaya|bandung|semarang|yogya|java|jawa/i.test(office || "") ? "Asia/Jakarta" : "Asia/Makassar";
const tzLabel = tz => (KTZ.find(t => t[0] === tz) || ["", tz])[1].split(" ")[0];
const kcfg = () => Object.assign({retentionDays:30, threshold:0.5}, cfg().kiosk || {});
const fstat = id => (S.R.facestat || []).find(x => x.empId === id) || {empId:id};
const kioskUrl = () => (window.HRM_CONFIG?.siteUrl || location.origin + location.pathname.replace(/[^/]*$/, "")) + "kiosk.html";
async function kioskCall(action, body){
  if(!window.HRM?.kiosk) throw new Error("Attendance tablets work on the live site.");
  return window.HRM.kiosk(action, body);
}
function kioskSettings(ro){
  const k = kcfg(), list = (S.R.kiosks || []).filter(x => !x.revoked).sort((a,b) => (a.office||"").localeCompare(b.office||""));
  const seen = x => !x.lastSeen ? "never" : diffDays(x.lastSeen.slice(0,10), today()) === 0 ? "today " + new Date(x.lastSeen).toTimeString().slice(0,5) : fmt(x.lastSeen.slice(0,10));
  const enrolled = (S.R.facestat || []).filter(x => x.enrolledAt).length, act = activeE().length;
  return `<div class="card-h" style="border-top:1px solid var(--line)"><span class="tile c1">${ic("fp")}</span><h2>Attendance tablets (face & PIN)</h2>${ro ? "" : `<button class="btn sm pri" type="button" data-act="kiosk-new" style="margin-left:auto">${ic("plus")}Add tablet</button>`}</div>
  <div class="card-b stack"><p class="muted" style="margin:0">A tablet at the office entrance records attendance by face (with a blink check), or by Employee ID + PIN. Scans go straight into the Attendance Report and payroll recap — together with fingerprint uploads. Open <b>${esc(kioskUrl())}</b> on the tablet and enter the pairing code.</p>
    <div class="grid kpis k4">${kpi("Tablets", list.length, list.filter(x => x.tokenHash).length + " paired")}${kpi("Faces enrolled", enrolled, `of ${act} active employees`)}${kpi("Consent given", (S.R.facestat || []).filter(x => x.consentAt).length, "required before enrolment")}${kpi("PINs set", (S.R.facestat || []).filter(x => x.pinSet).length, "fallback")}</div>
    <div class="fields"><label class="f"><span>Keep proof photos for</span><select data-cfg="kiosk.retentionDays" ${ro?"disabled":""}>${[7,30].map(d => `<option value="${d}" ${Number(k.retentionDays)===d?"selected":""}>${d} days</option>`).join("")}</select><small>A small photo (±15 KB) is taken at every scan for checking misuse, then deleted automatically.</small></label>
      <label class="f"><span>Face matching</span><select data-cfg="kiosk.threshold" ${ro?"disabled":""}>${[[0.45,"Strict — fewer mix-ups, more “not recognised”"],[0.5,"Normal (recommended)"],[0.55,"Relaxed — for poor lighting"]].map(([v,l]) => `<option value="${v}" ${Number(k.threshold)===v?"selected":""}>${l}</option>`).join("")}</select></label></div>
    ${list.length ? `<div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t rt"><thead><tr><th>Tablet</th><th>Office</th><th>Status</th><th>Last seen</th><th></th></tr></thead><tbody>${list.map(x => `<tr><td class="wide"><b style="font-weight:600">${esc(x.name || "Tablet")}</b></td><td data-l="Office">${esc(x.office)} <span class="tag">${tzLabel(x.tz)}</span></td>
      <td data-l="Status">${x.tokenHash ? `<span class="pill p-approved">Paired</span>` : x.pairExp && x.pairExp > new Date().toISOString() ? `<span class="pill p-pending">Waiting for code</span>` : `<span class="pill p-neutral">Not paired</span>`}</td><td data-l="Last seen" class="small muted">${seen(x)}${x.diag ? `<span style="display:block" title="${esc(x.diag.ua || "")}">${esc(x.diag.stage || "")} · ${esc(x.diag.backend || "?")} · ${Number(x.diag.detMs) || 0} ms/check · ${Number(x.diag.faces) || 0} faces · ${Number(x.diag.sent) || 0} sent${x.diag.err ? ` · <span style="color:var(--bad)">${esc(x.diag.err)}</span>` : ""}</span>` : ""}</td>
      <td class="r nw">${ro ? "" : `<button class="btn sm" type="button" data-act="kiosk-code" data-id="${esc(x.id)}">New code</button> <button class="btn sm" type="button" data-act="kiosk-revoke" data-id="${esc(x.id)}">${S.ui.kRevoke === x.id ? "Tap again" : "Remove"}</button>`}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty"><b>No tablets yet</b>Add one per office entrance.</div>`}
  </div>`;
}
function mKiosk(){
  const k = "kiosk-new", code = S.ui.kCode;
  if(code) return `<div class="md-h"><span class="tile c1">${ic("fp")}</span><h2>Pair the tablet</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b stack" style="text-align:center"><p>On the tablet, open</p><p><b style="font-size:1.1rem">${esc(kioskUrl())}</b></p><p>and enter this code (valid 15 minutes):</p>
      <div style="font-size:3rem;font-weight:700;letter-spacing:.25em;font-family:var(--f-head)">${esc(code)}</div>
      <p class="small muted">Allow the camera when the browser asks. Tip: add the page to the home screen and keep the tablet charging.</p></div>
    <div class="md-f"><button class="btn pri" type="button" data-act="close">Done</button></div>`;
  const office = dv(k, "office", (cfg().offices || [])[0] || ""), tz = dv(k, "tz", tzFor(office));
  return `<form data-draft="${k}" data-submit="kiosk" novalidate><div class="md-h"><span class="tile c1">${ic("fp")}</span><h2>Add attendance tablet</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b"><div class="fields"><label class="f full"><span>Name</span><input type="text" name="name" value="${esc(dv(k, "name", ""))}" placeholder="e.g. Denpasar — front door"></label>
      <label class="f"><span>Office</span><select name="office" data-rerender="1">${(cfg().offices || []).map(o => `<option ${office===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>
      <label class="f"><span>Time zone</span><select name="tz">${KTZ.map(([v,l]) => `<option value="${v}" ${tz===v?"selected":""}>${esc(l)}</option>`).join("")}</select><small>Scan times are recorded in this time zone.</small></label></div>
      ${S.ui.kErr ? `<ul class="errs"><li>${esc(S.ui.kErr)}</li></ul>` : ""}</div>
    <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Create pairing code</button></div></form>`;
}
async function saveKiosk(){
  const k = "kiosk-new", office = dv(k, "office", (cfg().offices || [])[0] || ""), body = {name:(dv(k, "name", "") || "").trim() || office + " tablet", office, tz:dv(k, "tz", tzFor(office))};
  try { const r = await kioskCall("create", body); S.ui.kCode = r.code; S.ui.kErr = ""; delete S.drafts[k]; audit("kiosk_added", body.name, body.office); renderModal(); }
  catch(e){ S.ui.kErr = e?.message || "Couldn't create the tablet."; renderModal(); }
}
/* profile card */
function faceCard(e){
  if(e.system || !window.HRM?.kiosk || S.mode !== "db") return "";
  const self = e.id === S.realEmpId, hr = isHR(); if(!self && !hr) return "";
  const s = fstat(e.id), c = !!s.consentAt;
  return `<section class="card"><div class="card-h"><span class="tile c1">${ic("fp")}</span><h2>Face & PIN attendance</h2>${s.enrolledAt ? `<span class="pill p-approved">Face enrolled</span>` : c ? `<span class="pill p-pending">Consent given · not enrolled</span>` : `<span class="pill p-neutral">No consent</span>`}</div>
    <div class="card-b stack"><div class="kv"><div><span>Consent</span>${c ? `Given ${fmt(s.consentAt.slice(0,10))}${String(s.consentBy||"").startsWith("hr:") ? " · written, recorded by HR" : ""}` : s.withdrawnAt ? `Withdrawn ${fmt(s.withdrawnAt.slice(0,10))}` : "Not given"}</div>
      <div><span>Face</span>${s.enrolledAt ? `${s.samples || 0} samples · ${fmt(s.enrolledAt.slice(0,10))}` : "Not enrolled"}</div><div><span>PIN</span>${s.pinSet ? `Set ${s.pinAt ? fmt(s.pinAt.slice(0,10)) : ""}` : "Not set"}</div></div>
      <p class="small muted" style="margin:0">${self ? "Sign in at the office tablet with your face, or with your Employee ID + PIN. Only numbers describing your face are stored (no photo) and they're deleted when you withdraw consent or leave." : "Face data is stored as numbers only and deleted when consent is withdrawn or the employee leaves."}</p>
      <div class="row">${self ? (c ? `<button class="btn" type="button" data-act="face-withdraw">${S.ui.fWithdraw ? "Tap again to withdraw & delete" : "Withdraw consent"}</button>` : `<button class="btn pri" type="button" data-act="face-consent">${ic("check")}I agree to face attendance</button>`)
        + `<button class="btn" type="button" data-act="pin-set">${ic("shield")}${s.pinSet ? "Change PIN" : "Set PIN"}</button>` : ""}
        ${hr && !self ? (c ? `<button class="btn ${s.enrolledAt ? "" : "pri"}" type="button" data-act="face-enroll" data-id="${e.id}">${ic("user")}${s.enrolledAt ? "Re-enroll face" : "Enroll face"}</button>` : `<button class="btn" type="button" data-act="face-hrconsent" data-id="${e.id}">${S.ui.fHrc === e.id ? "Tap again to confirm" : "Record written consent"}</button>`) : ""}
        ${hr && self && c ? `<button class="btn" type="button" data-act="face-enroll" data-id="${e.id}">${ic("user")}${s.enrolledAt ? "Re-enroll face" : "Enroll face"}</button>` : ""}
        ${hr && s.enrolledAt ? `<button class="btn" type="button" data-act="face-forget" data-id="${e.id}">${S.ui.fForget === e.id ? "Tap again to delete" : "Delete face data"}</button>` : ""}
        ${hr && s.pinSet && !self ? `<button class="btn" type="button" data-act="pin-reset" data-id="${e.id}">${S.ui.pReset === e.id ? "Tap again" : "Reset PIN"}</button>` : ""}</div></div></section>`;
}
const CONSENT_TEXT = `I agree that ONEderland uses my face to record my attendance at the office tablet. I understand that:
• only a numeric description of my face (not a photo) is stored, used only for attendance;
• a small photo is taken at each scan to check misuse and deleted automatically after the retention period;
• I can use my Employee ID + PIN instead, and I can withdraw this consent at any time — my face data is then deleted;
• my face data is deleted when I leave the company.`;
function mConsent(){
  return `<form data-draft="consent" data-submit="consent" novalidate><div class="md-h"><span class="tile c1">${ic("fp")}</span><h2>Consent for face attendance</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b stack"><div class="note">${ic("shield")}<div style="white-space:pre-line">${esc(CONSENT_TEXT)}</div></div>
      <label class="chk"><input type="checkbox" name="agree" ${dv("consent","agree",false) ? "checked" : ""}><span><b>I have read this and I agree</b> (UU PDP No. 27/2022)</span></label>
      ${S.ui.cErr ? `<ul class="errs"><li>${esc(S.ui.cErr)}</li></ul>` : ""}</div>
    <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Agree</button></div></form>`;
}
function mPin(){
  return `<form data-draft="pinset" data-submit="pinset" novalidate><div class="md-h"><span class="tile c1">${ic("shield")}</span><h2>Attendance PIN</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b stack"><p class="muted" style="margin:0">Used at the office tablet with your Employee ID when your face isn't recognised. 6 digits — not 000000, 123456 or your birth date.</p>
      <div class="fields"><label class="f"><span>New PIN</span><input type="password" name="pin" inputmode="numeric" maxlength="6" autocomplete="new-password" value="${esc(dv("pinset","pin",""))}"></label>
      <label class="f"><span>Repeat PIN</span><input type="password" name="pin2" inputmode="numeric" maxlength="6" autocomplete="new-password" value="${esc(dv("pinset","pin2",""))}"></label></div>
      ${S.ui.pErr ? `<ul class="errs"><li>${esc(S.ui.pErr)}</li></ul>` : ""}</div>
    <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save PIN</button></div></form>`;
}
async function savePin(){
  const p = String(dv("pinset","pin","") || ""), p2 = String(dv("pinset","pin2","") || ""), bd = (me()?.birthDate || "").replace(/-/g, "");
  const err = !/^\d{6}$/.test(p) ? "Use exactly 6 digits." : p !== p2 ? "The two PINs don't match." : (bd && (p === bd.slice(2) || p === bd.slice(6,8) + bd.slice(4,6) + bd.slice(2,4))) ? "Don't use your birth date." : null;
  if(err){ S.ui.pErr = err; renderModal(); return; }
  try { await kioskCall("setpin", {pin:p}); S.ui.pErr = ""; delete S.drafts.pinset; S.modal = null; renderModal(); toast("PIN saved. Use it with your Employee ID at the office tablet."); }
  catch(e){ S.ui.pErr = e?.code === "weak_pin" ? "That PIN is too easy to guess — choose another." : (e?.message || "Couldn't save."); renderModal(); }
}
async function saveConsent(){
  if(!dv("consent","agree",false)){ S.ui.cErr = "Tick the box to agree."; renderModal(); return; }
  try { await kioskCall("consent", {on:true}); S.ui.cErr = ""; delete S.drafts.consent; S.modal = null; renderModal(); audit("face_consent", nm(S.realEmpId), "given"); toast("Thank you. HR will enroll your face at the office."); }
  catch(e){ S.ui.cErr = e?.message || "Couldn't save."; renderModal(); }
}
/* enrollment: camera in the HRM (HR's laptop or the tablet), 5 samples with small head movements */
let fapiP = null;
function loadFaceApi(){
  if(window.faceapi?.nets) return Promise.resolve(window.faceapi);
  return fapiP = fapiP || new Promise((res, rej) => { const s = document.createElement("script"); s.src = "vendor/face-api/face-api.js"; s.onload = () => res(window.faceapi); s.onerror = () => rej(new Error("Face library failed to load")); document.head.appendChild(s); })
    .then(async F => { const gl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch(e){ return false; } })();
      try { if(!gl || !(await F.tf.setBackend("webgl"))) await F.tf.setBackend("cpu"); } catch(e){ await F.tf.setBackend("cpu"); } await F.tf.ready(); const b = "vendor/face-api/model"; await Promise.all([F.nets.tinyFaceDetector.loadFromUri(b), F.nets.faceLandmark68Net.loadFromUri(b), F.nets.faceRecognitionNet.loadFromUri(b)]); return F; });
}
const ENROLL_STEPS = ["Look straight at the camera","Turn your head slightly left","Turn your head slightly right","Lift your chin a little","Look straight again"];
function mEnroll(){
  const e = emp(S.modal.id);
  return `<div class="md-h">${av(e?.id)}<h2>Enroll face — ${esc(e?.name || "")}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b stack" style="align-items:center"><div class="enr-stage"><video id="enr-video" playsinline muted autoplay></video><div class="enr-ring" id="enr-ring"></div></div>
      <div id="enr-msg" style="text-align:center"><b>Starting the camera…</b></div><div class="enr-dots" id="enr-dots">${ENROLL_STEPS.map(() => "<i></i>").join("")}</div>
      <p class="small muted" style="margin:0;text-align:center">Good light on the face, no sunglasses or mask. Only numbers describing the face are saved — no photos.</p></div>
    <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="button" id="enr-save" data-act="enroll-save" disabled>Save face</button></div>`;
}
let enr = null;
async function startEnroll(){
  const msg = t => { const m = document.getElementById("enr-msg"); if(m) m.innerHTML = t; };
  try {
    const F = await loadFaceApi(), stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:"user", width:{ideal:640}, height:{ideal:480}}, audio:false});
    const v = document.getElementById("enr-video"); if(!v){ stream.getTracks().forEach(t => t.stop()); return; }
    enr = {stream, samples:[], last:0, empId:S.modal.id}; v.srcObject = stream; await v.play().catch(() => {});
    const opts = new F.TinyFaceDetectorOptions({inputSize:320, scoreThreshold:0.6});
    while(enr && enr.samples.length < ENROLL_STEPS.length && document.getElementById("enr-video") === v){
      msg(`<b>${ENROLL_STEPS[enr.samples.length]}</b><br><span class="small muted">Sample ${enr.samples.length + 1} of ${ENROLL_STEPS.length}</span>`);
      await new Promise(r => setTimeout(r, 150));
      if(Date.now() - enr.last < 900 || !v.videoWidth) continue;
      let d = null; try { d = await F.detectSingleFace(v, opts).withFaceLandmarks().withFaceDescriptor(); } catch(err){ continue; }
      const ring = document.getElementById("enr-ring");
      if(!d || d.detection.box.width < v.videoWidth * 0.25){ if(ring) ring.className = "enr-ring"; continue; }
      if(ring) ring.className = "enr-ring ok";
      enr.samples.push(Array.from(d.descriptor).map(x => Math.round(x * 1e5) / 1e5)); enr.last = Date.now();
      document.querySelectorAll("#enr-dots i").forEach((el, i) => el.classList.toggle("f", i < enr.samples.length));
    }
    if(enr && enr.samples.length >= ENROLL_STEPS.length){ msg(`<b>All samples captured ✓</b><br><span class="small muted">Press Save face.</span>`); const b = document.getElementById("enr-save"); if(b) b.disabled = false; }
  } catch(e){ msg(`<b style="color:var(--bad)">${esc(e?.name === "NotAllowedError" ? "Camera permission was denied." : e?.message || "Camera unavailable.")}</b>`); }
}
function stopEnroll(){ if(enr?.stream) enr.stream.getTracks().forEach(t => t.stop()); enr = null; }
async function saveEnroll(){
  if(!enr || enr.samples.length < 3) return;
  const id = enr.empId, list = enr.samples.slice();
  try { await kioskCall("enroll", {empId:id, descriptors:list}); stopEnroll(); S.modal = null; renderModal(); audit("face_enrolled", nm(id), `${list.length} samples`); toast(`${first(id)}'s face is enrolled. They can now sign in at the tablet.`); }
  catch(e){ toast("Couldn't save: " + (e?.code === "no_consent" ? "consent is missing." : e?.message || "error")); }
}
/* proof photos for one day (HRD / GM / Admin) */
function mPhotos(){
  const {empId, date} = S.modal, ph = S.ui.kPhotos;
  return `<div class="md-h">${av(empId)}<h2>Tablet photos — ${esc(nm(empId))}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${fmt(date)}</span></h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b">${!ph ? `<div class="empty"><b>Loading…</b></div>` : ph.error ? `<ul class="errs"><li>${esc(ph.error)}</li></ul>` : !ph.length ? `<div class="empty"><b>No photos</b>Photos are deleted after ${kcfg().retentionDays} days.</div>`
      : `<div class="kph">${ph.map(p => `<figure><img src="${esc(p.url)}" alt="Scan ${esc(p.time)}"><figcaption>${esc(p.time)} · ${esc(p.how)}</figcaption></figure>`).join("")}</div>`}</div>
    <div class="md-f"><button class="btn" type="button" data-act="close">Close</button></div>`;
}

/* ---------- payroll & payslips ----------
   Payroll staff (employee flag "payroll", HRD, Admin) upload the month's salary sheet; the server (edge function "payslip")
   builds one PDF per employee in the company layout, protects it with the employee's date of birth (DDMMYYYY) and stores it
   privately. Each employee downloads their own payslips from My Payslips; nobody else (except payroll) can read them. */
const isPayroll = () => { const m = realMe(); return S.mode !== "db" ? isHR() : !!(S.isOwner || m?.admin || m?.payroll || m?.role === "hrd"); };
const PAY_DEFAULT = {company:"PT. SATU IMPIAN BERSAMA", signerName:"", signerTitle:"Accounting", prefix:"SK-PAYSLIP/OE", place:"Denpasar",
  income:["Basic Salary","Transport + Phone","Employee Incentive","Overtime","THR","Commission","BPJS TK All","BPJS Kesehatan All"],
  deduction:["PPh 21","BPJS TK Staff","BPJS Kesehatan Staff","Loan","Unpaid Leave","BPJS TK Company","BPJS Kesehatan Company"]};
// salary sheet: the row above the headers can group columns — "Penambah" (income) and "Pengurang" (deductions); every column under
// a group becomes a payslip line, so Finance can add or rename items in the sheet itself
const PAY_INC = /^(penambah|penerimaan|pendapatan|income|earnings?)$/i, PAY_DED = /^(pengurang|potongan|deductions?)$/i;
const PAY_FIXED = ["Employee ID","Name","Payslip No","Division","Status"], PAY_BANK = ["Bank","Account No","Account Name"];
// attendance recap printed on the payslip (from the HRM, same numbers as the Attendance report)
const payAttPairs = row => row ? [["Hari kerja", row[1]], ["Hadir", row[2]], ["Terlambat", row[3]], ["Absen", row[4]], ["Cuti", row[5]], ["WFH", row[6]], ["Lembur (jam)", String(row[8] ?? 0).replace(".", ",")]].map(([k, v]) => [k, String(v ?? 0)]) : [];
const paySet = () => Object.assign({}, PAY_DEFAULT, (S.R.payruns || []).find(x => x.id === "settings") || {});
const ROMAN = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];
const periodLabel = p => { const [y, m] = String(p).split("-").map(Number); return m ? `${MONL[m-1]} ${y}` : p; };
const rp = n => "Rp " + Number(n || 0).toLocaleString("id-ID", {minimumFractionDigits:0, maximumFractionDigits:2});
const rpk = n => `<span class="kmoney">${rp(n)}</span>`;
const mySlips = id => (S.R.payslips || []).filter(x => x.empId === id).sort((a,b) => b.period.localeCompare(a.period));
const PW_HINT = "The PDF is protected with a password: your date of birth as DDMMYYYY (e.g. born 15 July 1994 → 15071994).";

async function downloadSlip(x){
  const e = emp(x.empId);
  try { await window.HRM.downloadPayslip(x.file, `Payslip_${(e?.name || x.empId).replace(/[^A-Za-z0-9]+/g, "_")}_${periodLabel(x.period).replace(" ", "_")}.pdf`, x.empId, x.period); }
  catch(err){ toast(err?.code === "no_birth_date" ? "Add the date of birth on the profile first — it is the payslip password." : "The payslip couldn't be downloaded. Try again."); }
}
function pPayslips(e){
  const list = mySlips(e.id), self = e.id === S.me;
  return `<section class="card"><div class="card-h"><span class="tile c5">${ic("doc")}</span><h2>Payslips</h2><span class="tag">${list.length}</span></div>
    <div class="card-b"><div class="note">${ic("shield")}<div>${self ? PW_HINT : `Only ${esc(first(e.id))} and payroll can open these. The PDF password is ${esc(first(e.id))}'s date of birth (DDMMYYYY).`}</div></div></div>
    ${list.length ? `<div class="tw"><table class="t rt pay-t"><thead><tr><th>Period</th><th>Payslip no.</th><th>Pay date</th><th class="r">Take home pay</th><th></th></tr></thead><tbody>
      ${list.map(x => `<tr><td class="wide"><b style="font-weight:600">${esc(periodLabel(x.period))}</b>${x.version > 1 ? ` <span class="tag">revised</span>` : ""}</td><td data-l="No" class="small">${esc(x.no || "—")}</td><td data-l="Pay date">${fmt(x.payDate)}</td>
        <td data-l="Take home" class="r num"><b>${rp(x.takeHome)}</b></td><td class="r"><button class="btn sm pri" type="button" data-act="slip-dl" data-id="${esc(x.id)}">${ic("download")}Download PDF</button></td></tr>`).join("")}</tbody></table></div>`
    : `<div class="empty"><b>No payslips yet</b>${self ? "Your payslip appears here as soon as Finance publishes it — you'll also get a notification." : "Nothing published for this person yet."}</div>`}</section>`;
}
function vMyPayslips(){ const e = me(); if(!e) return `<div class="card empty">Connect your account first.</div>`;
  return `<div class="page-h"><div><h1>My Payslips</h1><p>Your monthly payslips, issued by Finance. Download any month, any time.</p></div></div>` + pPayslips(e); }

/* payroll page */
/* ---------- Iuran BPJS (HRD) & Rekening Karyawan (Finance) — 0014_bpjs_bank.sql ----------
   bpjs/<empId> = {tk:{no, since, jhtS, jhtC, jkk, jkm, jpS, jpC}, kes:{no, since, cls, staff, co}} — read HR + payroll, write HR.
   The employee record carries only the status: employee.bpjs = {tk:true|false, kes:true|false} (shown to the employee).
   bank/<empId> = {bank, account, holder} — read HR, payroll and the employee; write Finance (payroll flag / Admin). */
const seeBpjs = () => isHR() || isPayroll();
const isFinance = () => { const m = realMe(); return S.mode !== "db" ? isHR() : !!(S.isOwner || m?.admin || m?.payroll); };
const bpjsOf = id => (S.R.bpjs || []).find(x => x.id === id) || null;
const bankOf = id => (S.R.bank || []).find(x => x.id === id) || null;
const seeBank = id => isHR() || isPayroll() || id === S.me;
const BPJS_TK = [["jhtS","JHT — staff (2%)"],["jhtC","JHT — company (3.7%)"],["jkk","JKK — company"],["jkm","JKM — company (0.3%)"],["jpS","JP — staff (1%)"],["jpC","JP — company (2%)"]];
const BPJS_KES = [["staff","Staff (1%)"],["co","Company (4%)"]];
const n0 = v => Number(v) || 0;
function bpjsAmounts(id){
  const b = bpjsOf(id); if(!b) return null; const t = b.tk || {}, k = b.kes || {};
  return {tkstaff:n0(t.jhtS) + n0(t.jpS), tkco:n0(t.jhtC) + n0(t.jkk) + n0(t.jkm) + n0(t.jpC), kesstaff:n0(k.staff), kesco:n0(k.co)};
}
const bpjsActive = (b, prog) => { const x = b?.[prog] || {}; return !!(x.no || Object.entries(x).some(([k, v]) => !["no","since","cls"].includes(k) && n0(v) > 0)); };
/* which BPJS amount a salary item stands for: ["tk"|"kes", "staff"|"co"|"all"] */
function payBpjsKey(name){
  const s = String(name || "").toLowerCase(); if(!/bpjs/.test(s)) return null;
  const prog = /(tk|ketenagakerjaan|naker|jamsostek)/.test(s) ? "tk" : /(kes|kesehatan)/.test(s) ? "kes" : null; if(!prog) return null;
  const part = /(all|total)/.test(s) ? "all" : /(company|perusahaan|employer)/.test(s) ? "co" : /(staff|karyawan|employee|pekerja)/.test(s) ? "staff" : null;
  return part ? [prog, part] : null;
}
const rpx = v => v ? rp(v) : `<span class="muted">—</span>`;
const bChip = (on, label) => `<span class="pill ${on ? "p-approved" : "p-cancelled"}">${on ? "Aktif" : "Belum terdaftar"}</span>${label ? ` <span class="small muted">${label}</span>` : ""}`;
function bpjsCard(e){
  if(e.system || !(seeBpjs() || seeBank(e.id))) return "";
  const b = bpjsOf(e.id), v = bpjsAmounts(e.id), st = e.bpjs || {}, bd = seeBank(e.id) ? bankOf(e.id) : null;
  const prog = (key, title) => { const on = seeBpjs() ? bpjsActive(b, key) : !!st[key], x = b?.[key] || {};
    return `<div><span>${title}</span>${bChip(on)}${seeBpjs() && on ? `<div class="small muted" style="margin-top:4px">${x.no ? `No. ${esc(x.no)}` : "No number yet"}${x.since ? ` · since ${fmt(x.since)}` : ""}${key === "kes" && x.cls ? ` · Kelas ${esc(x.cls)}` : ""}<br>Staff ${rp(v?.[key + "staff"])} · Company ${rp(v?.[key + "co"])} / month</div>` : ""}</div>`; };
  return `<section class="card"><div class="card-h"><span class="tile c2">${ic("shield")}</span><h2>BPJS & bank account</h2>
      ${isHR() ? `<button class="btn sm" type="button" data-act="bpjs-edit" data-id="${e.id}">${ic("edit")}Edit BPJS</button>` : ""}${isFinance() ? `<button class="btn sm" type="button" data-act="bank-edit" data-id="${e.id}">${ic("edit")}Edit bank</button>` : ""}</div>
    <div class="card-b kv">${prog("tk", "BPJS Ketenagakerjaan")}${prog("kes", "BPJS Kesehatan")}
      ${seeBank(e.id) ? `<div><span>Bank account</span>${bd?.account ? `${esc(bd.bank || "")} · <b>${esc(bd.account)}</b><br><span class="small muted">a.n. ${esc(bd.holder || e.name)}</span>` : `<span class="muted">Not recorded${isFinance() ? "" : " — Finance adds it"}</span>`}</div>` : ""}</div></section>`;
}
/* list pages */
function bpjsRows(){
  const q = (S.ui.bpQ || "").toLowerCase(), co = S.ui.bpCo || "", f = S.ui.bpF || "";
  return activeE().filter(e => !e.system && coOk(e, co) && (!q || (e.name + " " + e.empNo).toLowerCase().includes(q))
    && (!f || (f === "missing" ? !(bpjsActive(bpjsOf(e.id), "tk") && bpjsActive(bpjsOf(e.id), "kes")) : true))).sort((a,b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name));
}
function vBpjs(){
  const list = bpjsRows(), all = activeE().filter(e => !e.system), tkOn = all.filter(e => bpjsActive(bpjsOf(e.id), "tk")).length, kesOn = all.filter(e => bpjsActive(bpjsOf(e.id), "kes")).length;
  const sum = k => all.reduce((s, e) => s + (bpjsAmounts(e.id)?.[k] || 0), 0), edit = isHR();
  return `<div class="page-h"><div><h1>Iuran BPJS</h1><p class="muted">BPJS Ketenagakerjaan and Kesehatan per employee. ${edit ? "Upload the template to fill or update many at once, or edit one by one." : "Managed by HRD — read-only for Finance."} The salary template takes the amounts from here.</p></div>
      <div class="row">${edit ? `<button class="btn" type="button" data-act="bpjs-tpl">${ic("download")}Download template</button><label class="btn pri">${ic("upload")}Upload<input type="file" id="bpjs-file" accept=".xlsx,.xls" hidden></label>` : `<button class="btn" type="button" data-act="bpjs-tpl">${ic("download")}Download</button>`}</div></div>
    ${S.ui.bpUp ? bpjsUpCard() : ""}
    <div class="grid kpis k4">${kpi("BPJS Ketenagakerjaan", `${tkOn}/${all.length}`, "active", tkOn < all.length ? "warn" : "")}${kpi("BPJS Kesehatan", `${kesOn}/${all.length}`, "active", kesOn < all.length ? "warn" : "")}${kpi("Staff part / month", rpk(sum("tkstaff") + sum("kesstaff")), "deducted from salaries")}${kpi("Company part / month", rpk(sum("tkco") + sum("kesco")), "paid by the company")}</div>
    <section class="card"><div class="card-b row" style="gap:10px;flex-wrap:wrap"><input type="search" id="bp-q" placeholder="Search name or ID" value="${esc(S.ui.bpQ || "")}" style="max-width:240px">${coSel("bp-co", S.ui.bpCo || "")}
      <select id="bp-f" style="width:auto"><option value="">Everyone</option><option value="missing" ${S.ui.bpF === "missing" ? "selected" : ""}>Not fully registered</option></select></div>
      <div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th>BPJS Ketenagakerjaan</th><th class="r">TK staff</th><th class="r">TK company</th><th>BPJS Kesehatan</th><th class="r">Kes staff</th><th class="r">Kes company</th><th></th></tr></thead><tbody>
      ${list.map(e => { const b = bpjsOf(e.id), v = bpjsAmounts(e.id) || {};
        return `<tr><td data-l="Employee">${who(e.id, `${e.empNo} · ${coCode(e) || ""}`)}</td><td data-l="BPJS TK">${bChip(bpjsActive(b, "tk"))}${b?.tk?.no ? `<div class="small muted">${esc(b.tk.no)}</div>` : ""}</td><td class="r num nw" data-l="TK staff">${rpx(v.tkstaff)}</td><td class="r num nw" data-l="TK company">${rpx(v.tkco)}</td>
          <td data-l="BPJS Kes">${bChip(bpjsActive(b, "kes"))}${b?.kes?.no ? `<div class="small muted">${esc(b.kes.no)}${b.kes.cls ? ` · Kelas ${esc(b.kes.cls)}` : ""}</div>` : ""}</td><td class="r num nw" data-l="Kes staff">${rpx(v.kesstaff)}</td><td class="r num nw" data-l="Kes company">${rpx(v.kesco)}</td>
          <td class="r">${edit ? `<button class="btn sm" type="button" data-act="bpjs-edit" data-id="${e.id}">${ic("edit")}Edit</button>` : `<button class="btn sm link" type="button" data-act="open-emp" data-id="${e.id}">Profile</button>`}</td></tr>`; }).join("") || `<tr><td colspan="8"><div class="empty">Nobody matches.</div></td></tr>`}</tbody></table></div></section>
    <section class="card"><div class="card-h"><span class="tile c3">${ic("clock")}</span><h2>Upload history</h2></div><div class="card-b">${logList("bpjs")}</div></section>`;
}
function mBpjs(){
  const id = S.modal.id, e = emp(id), b = bpjsOf(id) || {}, k = "bpjs-" + id;
  const f = (n, l, v, t = "number") => `<label class="f"><span>${l}</span><input type="${t}" name="${n}" ${t === "number" ? 'min="0" step="1" inputmode="numeric"' : ""} value="${esc(dv(k, n, v ?? ""))}"></label>`;
  return `<form data-draft="${k}" data-submit="bpjs" data-id="${id}" novalidate><div class="md-h"><span class="tile c2">${ic("shield")}</span><h2>BPJS · ${esc(e.name)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><p class="small muted" style="margin:0">Monthly amounts in rupiah. They stay the same every month until you change them — the salary template takes them from here. Leave a program empty if the employee isn't registered yet.</p>
    <div><h3 class="sub">BPJS Ketenagakerjaan</h3><div class="fields">${f("tk.no", "Participant no. (KPJ)", b.tk?.no, "text")}${f("tk.since", "Active since", b.tk?.since, "date")}${BPJS_TK.map(([n, l]) => f("tk." + n, l, b.tk?.[n])).join("")}</div></div>
    <div><h3 class="sub">BPJS Kesehatan</h3><div class="fields">${f("kes.no", "Card no. (No. JKN)", b.kes?.no, "text")}${f("kes.since", "Active since", b.kes?.since, "date")}
      <label class="f"><span>Class (kelas rawat)</span><select name="kes.cls"><option value="">—</option>${["1","2","3"].map(c => `<option ${dv(k, "kes.cls", b.kes?.cls || "") === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>${BPJS_KES.map(([n, l]) => f("kes." + n, l, b.kes?.[n])).join("")}</div></div>
    ${S.ui.bpErr ? `<ul class="errs"><li>${esc(S.ui.bpErr)}</li></ul>` : ""}</div>
  <div class="md-f"><span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save</button></div></form>`;
}
const bpjsClean = (tk, kes) => ({tk:Object.fromEntries(Object.entries(tk).filter(([, v]) => v !== "" && v != null)), kes:Object.fromEntries(Object.entries(kes).filter(([, v]) => v !== "" && v != null))});
async function bpjsWrite(list, label){
  /* list: [{id, tk, kes}] → bpjs docs + the status flag on the employee record */
  const now = new Date().toISOString();
  await run(async () => { for(const x of list){ const e = emp(x.id); if(!e) continue;
      const doc = Object.assign({id:x.id, empId:x.id}, bpjsClean(x.tk, x.kes), {updatedAt:now, updatedBy:S.me}); await store.put("bpjs", doc);
      const st = {tk:bpjsActive(doc, "tk"), kes:bpjsActive(doc, "kes")}; if(e.bpjs?.tk !== st.tk || e.bpjs?.kes !== st.kes){ const e2 = clone(e); e2.bpjs = st; await store.put("employees", e2); } }
    audit("bpjs_saved", label, `${list.length} employee(s)`); }, list.length === 1 ? "BPJS saved." : `BPJS saved for ${list.length} employees.`);
}
async function saveBpjs(id){
  if(!isHR()) return; const k = "bpjs-" + id, b = bpjsOf(id) || {}, g = (n, d) => String(dv(k, n, d ?? "") ?? "").trim();
  const num = (n, d) => { const v = g(n, d); if(v === "") return ""; const x = Number(v.replace(/[^\d.]/g, "")); return isNaN(x) || x < 0 ? NaN : Math.round(x); };
  const tk = {no:g("tk.no", b.tk?.no), since:g("tk.since", b.tk?.since)}, kes = {no:g("kes.no", b.kes?.no), since:g("kes.since", b.kes?.since), cls:g("kes.cls", b.kes?.cls)};
  for(const [n] of BPJS_TK) tk[n] = num("tk." + n, b.tk?.[n]); for(const [n] of BPJS_KES) kes[n] = num("kes." + n, b.kes?.[n]);
  if([...Object.values(tk), ...Object.values(kes)].some(v => typeof v === "number" && isNaN(v))){ S.ui.bpErr = "Amounts are whole rupiah, e.g. 120000."; renderModal(); return; }
  S.ui.bpErr = ""; S.modal = null; delete S.drafts[k]; renderModal();
  await bpjsWrite([{id, tk, kes}], nm(id));
}
/* Excel template (with the current data) and upload */
const BPJS_COLS = [["empNo","Employee ID"],["name","Name (info)"],["co","PT (info)"],["tk.no","BPJS TK No. (KPJ)"],["tk.since","BPJS TK Active Since"]].concat(BPJS_TK.map(([n, l]) => ["tk." + n, "TK " + l.replace(/ \(.*\)$/, "")]),
  [["kes.no","BPJS Kes No. (JKN)"],["kes.since","BPJS Kes Active Since"],["kes.cls","BPJS Kes Class"]], BPJS_KES.map(([n, l]) => ["kes." + n, "Kes " + l.replace(/ \(.*\)$/, "")]));
async function bpjsTemplate(){
  try { const X = await loadXLSX(), wb = X.utils.book_new(), d = x => { const m = String(x || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; };
    const rows = activeE().filter(e => !e.system).sort((a,b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name)).map(e => { const b = bpjsOf(e.id) || {};
      return BPJS_COLS.map(([k]) => k === "empNo" ? e.empNo : k === "name" ? e.name : k === "co" ? coCode(e) : (() => { const [p, f] = k.split("."), v = b[p]?.[f]; return f === "since" ? d(v) : v ?? ""; })()); });
    const ws = X.utils.aoa_to_sheet([BPJS_COLS.map(c => c[1])].concat(rows)); ws["!cols"] = BPJS_COLS.map(c => ({wch:Math.max(12, c[1].length + 2)}));
    rows.forEach((r, i) => ["tk.no","kes.no"].forEach(k => { const j = BPJS_COLS.findIndex(c => c[0] === k); if(r[j]) ws[X.utils.encode_cell({r:i + 1, c:j})] = {t:"s", v:String(r[j])}; }));
    X.utils.book_append_sheet(wb, ws, "BPJS");
    X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([["Iuran BPJS — how to fill"],[""],["• One row per employee; Employee ID must match the HRM. Name and PT are for reference."],["• Amounts are monthly, in whole rupiah without dots (e.g. 120000)."],
      ["• Only filled cells are changed; an empty cell keeps what is in the HRM. To clear a value, edit the employee in Iuran BPJS."],["• Dates as DD/MM/YYYY. Format the No. columns as Text so Excel keeps every digit."],
      ["• JHT staff 2% / company 3.7%, JKK company (0.24–1.74% by risk), JKM company 0.3%, JP staff 1% / company 2%; Kesehatan staff 1% / company 4% — of the wage base, with the legal caps."]]), "How to use");
    await download(`ONEderland_BPJS_${today()}.xlsx`, X.write(wb, {type:"array", bookType:"xlsx"})); }
  catch(e){ toast("The template couldn't be created."); }
}
async function bpjsRead(file){
  S.ui.bpUp = {loading:true, file:file.name}; render();
  try { const X = await loadXLSX(), wb = X.read(await file.arrayBuffer(), {type:"array"}), rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames.find(n => /bpjs/i.test(n)) || wb.SheetNames[0]], {header:1, raw:false, defval:""});
    const hk = x => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, ""), head = (rows[0] || []).map(hk), col = l => head.indexOf(hk(l));
    const out = [], problems = [];
    for(const r of rows.slice(1)){ const no = String(r[col("Employee ID")] || "").trim(); if(!no) continue; const e = empByNo(no); if(!e){ problems.push(`No employee with ID “${no}”.`); continue; }
      const b = bpjsOf(e.id) || {}, tk = Object.assign({}, b.tk || {}), kes = Object.assign({}, b.kes || {}); let n = 0, bad = [];
      for(const [k, l] of BPJS_COLS.slice(3)){ const j = col(l); if(j < 0) continue; const raw = String(r[j] ?? "").trim(); if(raw === "") continue; const [p, f] = k.split("."), T = p === "tk" ? tk : kes;
        if(f === "no" || f === "cls") T[f] = raw.replace(/\s/g, "");
        else if(f === "since"){ const d = parseDateVal(raw, true); if(!d){ bad.push(l); continue; } T[f] = d; }
        else { const c = raw.replace(/rp\.?/i, "").replace(/\s/g, ""); const x = /^\d+([.,]\d{3})*([.,]\d{1,2})?$/.test(c) ? Number(c.replace(/[.,](?=\d{3}(\D|$))/g, "").replace(",", ".")) : NaN; if(isNaN(x) || x < 0){ bad.push(l); continue; } T[f] = Math.round(x); }
        n++; }
      if(bad.length) problems.push(`${e.name}: ${bad.join(", ")} ignored (not a valid value).`);
      if(n) out.push({id:e.id, tk, kes}); }
    S.ui.bpUp = {file:file.name, rows:out, problems}; render(); }
  catch(e){ S.ui.bpUp = {file:file.name, error:"This file couldn't be read. Use the BPJS template (.xlsx)."}; render(); }
}
function bpjsUpCard(){
  const U = S.ui.bpUp, close = `<button class="ib plain" type="button" data-act="bpjs-upclose" aria-label="Close">${ic("x")}</button>`;
  if(U.loading) return `<section class="card"><div class="empty"><b>Reading ${esc(U.file)}…</b></div></section>`;
  if(U.error) return `<section class="card"><div class="card-h"><h2>${esc(U.file)}</h2>${close}</div><div class="card-b"><ul class="errs"><li>${esc(U.error)}</li></ul></div></section>`;
  return `<section class="card"><div class="card-h"><span class="tile c2">${ic("upload")}</span><h2>${esc(U.file)}<br><span class="small muted" style="font-weight:500">${U.rows.length} employee(s) to update</span></h2>${close}</div>
    <div class="card-b stack">${U.problems.length ? `<div class="note warn">${ic("alert")}<div>${U.problems.slice(0, 10).map(esc).join("<br>")}${U.problems.length > 10 ? `<br>… ${U.problems.length - 10} more` : ""}</div></div>` : ""}
      <div class="row end"><button class="btn" type="button" data-act="bpjs-upclose">Cancel</button><button class="btn pri" type="button" data-act="bpjs-upgo" ${U.rows.length ? "" : "disabled"}>${ic("check")}Save ${U.rows.length} employee(s)</button></div></div></section>`;
}
/* ---------- Rekening Karyawan ---------- */
function vBank(){
  const q = (S.ui.bkQ || "").toLowerCase(), co = S.ui.bkCo || "", fin = isFinance();
  const list = activeE().filter(e => !e.system && coOk(e, co) && (!q || (e.name + " " + e.empNo).toLowerCase().includes(q)) && (S.ui.bkF !== "missing" || !bankOf(e.id)?.account)).sort((a,b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name));
  const all = activeE().filter(e => !e.system), done = all.filter(e => bankOf(e.id)?.account).length;
  return `<div class="page-h"><div><h1>Rekening Karyawan</h1><p class="muted">Salary bank accounts. ${fin ? "Finance keeps them up to date — one by one or with the template." : "Kept by Finance — read-only for you."} The salary template and the payslips take the account from here.</p></div>
      <div class="row">${fin ? `<button class="btn" type="button" data-act="bank-tpl">${ic("download")}Download template</button><label class="btn pri">${ic("upload")}Upload<input type="file" id="bank-file" accept=".xlsx,.xls" hidden></label>` : ""}</div></div>
    ${S.ui.bkUp ? bankUpCard() : ""}
    <div class="grid kpis k4">${kpi("Accounts recorded", `${done}/${all.length}`, "active employees", done < all.length ? "warn" : "")}</div>
    <section class="card"><div class="card-b row" style="gap:10px;flex-wrap:wrap"><input type="search" id="bk-q" placeholder="Search name or ID" value="${esc(S.ui.bkQ || "")}" style="max-width:240px">${coSel("bk-co", S.ui.bkCo || "")}
      <select id="bk-f" style="width:auto"><option value="">Everyone</option><option value="missing" ${S.ui.bkF === "missing" ? "selected" : ""}>No account yet</option></select></div>
      <div class="tw"><table class="t rt"><thead><tr><th>Employee</th><th>Bank</th><th>Account no.</th><th>Account name</th><th>Updated</th><th></th></tr></thead><tbody>
      ${list.map(e => { const b = bankOf(e.id); return `<tr><td data-l="Employee">${who(e.id, `${e.empNo} · ${coCode(e) || ""}`)}</td><td data-l="Bank">${esc(b?.bank || "—")}</td><td data-l="Account no." class="num">${b?.account ? `<b>${esc(b.account)}</b>` : `<span class="muted">—</span>`}</td><td data-l="Account name">${esc(b?.account ? (b.holder || e.name) : "—")}</td>
        <td data-l="Updated" class="small muted">${b?.updatedAt ? `${fmt(b.updatedAt.slice(0, 10))} · ${esc(first(b.updatedBy))}` : ""}</td><td class="r">${fin ? `<button class="btn sm" type="button" data-act="bank-edit" data-id="${e.id}">${ic("edit")}Edit</button>` : ""}</td></tr>`; }).join("") || `<tr><td colspan="6"><div class="empty">Nobody matches.</div></td></tr>`}</tbody></table></div></section>
    <section class="card"><div class="card-h"><span class="tile c3">${ic("clock")}</span><h2>Upload history</h2></div><div class="card-b">${logList("bank")}</div></section>`;
}
const BANKS = ["BCA","BNI","BRI","Mandiri","BSI","CIMB Niaga","Permata","Danamon","BTN","OCBC","Maybank","Panin","BPD Bali","Bank Jago","SeaBank"];
function mBank(){
  const id = S.modal.id, e = emp(id), b = bankOf(id) || {}, k = "bank-" + id;
  return `<form data-draft="${k}" data-submit="bank" data-id="${id}" novalidate><div class="md-h"><span class="tile c5">${ic("file")}</span><h2>Bank account · ${esc(e.name)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields"><label class="f"><span>Bank</span><input type="text" name="bank" list="dl-banks" value="${esc(dv(k, "bank", b.bank || ""))}" placeholder="e.g. BCA"><datalist id="dl-banks">${BANKS.map(x => `<option value="${x}">`).join("")}</datalist></label>
    <label class="f"><span>Account no.</span><input type="text" name="account" inputmode="numeric" value="${esc(dv(k, "account", b.account || ""))}"></label>
    <label class="f full"><span>Account name (atas nama)</span><input type="text" name="holder" value="${esc(dv(k, "holder", b.holder || e.name))}"></label></div>
    ${S.ui.bkErr ? `<ul class="errs"><li>${esc(S.ui.bkErr)}</li></ul>` : ""}</div>
  <div class="md-f">${b.account ? `<button class="btn link" type="button" data-act="bank-clear" data-id="${id}">${S.ui.bkClr === id ? "Tap again to remove" : "Remove account"}</button>` : ""}<span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save</button></div></form>`;
}
const cleanAcc = v => String(v || "").replace(/[\s.]/g, "").trim();
async function bankWrite(list, label){
  const now = new Date().toISOString();
  await run(async () => { for(const x of list) await store.put("bank", {id:x.id, empId:x.id, bank:x.bank, account:x.account, holder:x.holder, updatedAt:now, updatedBy:S.me}); audit("bank_saved", label, `${list.length} account(s)`); },
    list.length === 1 ? "Bank account saved." : `${list.length} bank accounts saved.`);
}
async function saveBank(id){
  if(!isFinance()) return; const k = "bank-" + id, b = bankOf(id) || {}, e = emp(id);
  const x = {id, bank:String(dv(k, "bank", b.bank || "")).trim().slice(0, 40), account:cleanAcc(dv(k, "account", b.account || "")), holder:String(dv(k, "holder", b.holder || e.name)).trim().slice(0, 80)};
  if(!x.bank || !x.account){ S.ui.bkErr = "Fill in the bank and the account number."; renderModal(); return; }
  if(!/^[0-9-]{5,30}$/.test(x.account)){ S.ui.bkErr = "The account number has only digits (and dashes)."; renderModal(); return; }
  S.ui.bkErr = ""; S.modal = null; delete S.drafts[k]; renderModal(); await bankWrite([x], nm(id));
}
async function bankTemplate(){
  try { const X = await loadXLSX(), wb = X.utils.book_new(), head = ["Employee ID","Name (info)","PT (info)","Bank","Account No","Account Name"];
    const rows = activeE().filter(e => !e.system).sort((a,b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name)).map(e => { const b = bankOf(e.id) || {}; return [e.empNo, e.name, coCode(e), b.bank || "", b.account || "", b.account ? (b.holder || e.name) : ""]; });
    const ws = X.utils.aoa_to_sheet([head].concat(rows)); ws["!cols"] = head.map(h => ({wch:Math.max(14, h.length + 4)}));
    rows.forEach((r, i) => { if(r[4]) ws[X.utils.encode_cell({r:i + 1, c:4})] = {t:"s", v:String(r[4])}; });
    X.utils.book_append_sheet(wb, ws, "Accounts");
    X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([["Rekening Karyawan — how to fill"],[""],["• One row per employee; Employee ID must match the HRM."],["• Format the Account No column as Text before typing so Excel keeps leading zeros."],["• Rows with an empty Account No are skipped; Account Name defaults to the employee's name."]]), "How to use");
    await download(`ONEderland_Bank_Accounts_${today()}.xlsx`, X.write(wb, {type:"array", bookType:"xlsx"})); }
  catch(e){ toast("The template couldn't be created."); }
}
async function bankRead(file){
  S.ui.bkUp = {loading:true, file:file.name}; render();
  try { const X = await loadXLSX(), wb = X.read(await file.arrayBuffer(), {type:"array"}), rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, raw:false, defval:""});
    const hk = x => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, ""), head = (rows[0] || []).map(hk), col = (...l) => l.map(hk).map(x => head.indexOf(x)).find(i => i >= 0) ?? -1;
    const ci = col("Employee ID"), cb = col("Bank", "Bank Name"), ca = col("Account No", "No. Rekening", "Account Number"), ch = col("Account Name", "Atas Nama"), out = [], problems = [];
    for(const r of rows.slice(1)){ const no = String(r[ci] || "").trim(); if(!no) continue; const e = empByNo(no); if(!e){ problems.push(`No employee with ID “${no}”.`); continue; }
      const acc = cleanAcc(r[ca]); if(!acc) continue;
      if(!/^[0-9-]{5,30}$/.test(acc)){ problems.push(`${e.name}: account no. “${r[ca]}” isn't valid${/e\+/i.test(String(r[ca])) ? " — Excel turned it into a number; format the column as Text" : ""}.`); continue; }
      const bank = String(r[cb] || "").trim(); if(!bank){ problems.push(`${e.name}: the bank is empty.`); continue; }
      out.push({id:e.id, bank:bank.slice(0, 40), account:acc, holder:String(r[ch] || "").trim().slice(0, 80) || e.name}); }
    S.ui.bkUp = {file:file.name, rows:out, problems}; render(); }
  catch(e){ S.ui.bkUp = {file:file.name, error:"This file couldn't be read. Use the bank account template (.xlsx)."}; render(); }
}
function bankUpCard(){
  const U = S.ui.bkUp, close = `<button class="ib plain" type="button" data-act="bank-upclose" aria-label="Close">${ic("x")}</button>`;
  if(U.loading) return `<section class="card"><div class="empty"><b>Reading ${esc(U.file)}…</b></div></section>`;
  if(U.error) return `<section class="card"><div class="card-h"><h2>${esc(U.file)}</h2>${close}</div><div class="card-b"><ul class="errs"><li>${esc(U.error)}</li></ul></div></section>`;
  return `<section class="card"><div class="card-h"><span class="tile c5">${ic("upload")}</span><h2>${esc(U.file)}<br><span class="small muted" style="font-weight:500">${U.rows.length} account(s) to save</span></h2>${close}</div>
    <div class="card-b stack">${U.problems.length ? `<div class="note warn">${ic("alert")}<div>${U.problems.slice(0, 10).map(esc).join("<br>")}</div></div>` : ""}
      <div class="row end"><button class="btn" type="button" data-act="bank-upclose">Cancel</button><button class="btn pri" type="button" data-act="bank-upgo" ${U.rows.length ? "" : "disabled"}>${ic("check")}Save ${U.rows.length} account(s)</button></div></div></section>`;
}
/* ---------- upload history (Payroll, Iuran BPJS, Rekening Karyawan) ----------
   One doc per upload / publish: <collection>/_log~<time> = {kind, at, by, file, period?, ok, failed, items:[{empId, name, error, hint}]},
   kept in the same collection so it has the same access (payroll: payruns; BPJS: bpjs; bank: bank). */
const isLog = x => String(x?.id || "").startsWith("_log~");
const LOG_FIX = [
  [/no employee (matches|with id)/i, "The Employee ID isn't in the HRM. Use the latest template (IDs like SIB-0001) or check the employee's ID on the profile, then upload again."],
  [/appears twice/i, "Delete the duplicate row in the file and upload again."],
  [/isn't a valid amount|not a valid value/i, "Use numbers only, e.g. 5000000 or 5.000.000 (no letters); dates as DD/MM/YYYY. Fix the cell and upload again."],
  [/no income/i, "The row has no income so it was skipped. Fill in the salary if this person should be paid."],
  [/no_birth_date|date of birth/i, "Add the Date of birth on the employee's profile (Edit), then publish this month again — it is the payslip password."],
  [/not_found|employee not found/i, "The employee no longer exists in the HRM (deleted or wrong ID). Remove the row or fix the ID."],
  [/storage_failed|record_failed|server|network|fetch|timeout/i, "A server or connection problem. Check the internet and publish again — people already published are just updated, not duplicated."],
  [/turned it into a number|format the column as text/i, "Excel changed the number. Format the column as Text, type the number again and upload."],
  [/account no\. .* isn't valid/i, "Account numbers contain only digits (and dashes). Fix it and upload again."],
  [/bank is empty/i, "Fill in the bank name (e.g. BCA) and upload again."]];
const logHint = msg => (LOG_FIX.find(([re]) => re.test(String(msg))) || [, "Fix the row in the file and upload again. If it keeps failing, send this message to the HRM admin."])[1];
const ERR_TXT = {no_birth_date:"No date of birth on the profile", not_found:"Employee not found", storage_failed:"Server storage error", record_failed:"Database error", bad_item:"Invalid row"};
async function logUpload(col, x){
  const at = new Date().toISOString(), doc = Object.assign({id:`_log~${at.replace(/[^0-9]/g, "")}${uid("").slice(0, 4)}`, at, by:S.realEmpId || S.me}, x);
  doc.items = (doc.items || []).slice(0, 200).map(i => Object.assign({}, i, {error:String(i.error || "").slice(0, 300), hint:i.hint || logHint(i.error)}));
  try { await store.put(col, doc); } catch(e){}
}
function logList(col){
  const L = (S.R[col] || []).filter(isLog).sort((a,b) => b.at.localeCompare(a.at)).slice(0, 40);
  if(!L.length) return `<div class="empty"><b>No uploads yet</b>Every upload is listed here with who did it, when, and what went wrong.</div>`;
  const what = {publish:"Payslips published", check:"Payroll sheet checked — not published", bpjs:"BPJS uploaded", bank:"Bank accounts uploaded"};
  return `<div class="list">${L.map(x => `<details class="li" style="display:block"><summary style="display:flex;gap:10px;align-items:center;cursor:pointer;flex-wrap:wrap">
      <span class="pill ${x.kind === "check" || (x.failed && !x.ok) ? "p-rejected" : x.failed ? "p-pending" : "p-approved"}">${x.kind === "check" ? "Not published" : x.failed ? (x.ok ? "Partly failed" : "Failed") : "OK"}</span>
      <b style="flex:1;min-width:200px">${esc(what[x.kind] || x.kind)}${x.period ? ` · ${esc(periodLabel(x.period))}` : ""}<br><span class="small muted" style="font-weight:400">${esc(x.file || "")}</span></b>
      <span class="small">${x.ok || 0} ok${x.failed ? ` · <b style="color:var(--bad)">${x.failed} problem${x.failed === 1 ? "" : "s"}</b>` : ""}</span>
      <span class="small muted nw">${fmt(x.at.slice(0, 10))} ${x.at.slice(11, 16) ? new Date(x.at).toTimeString().slice(0, 5) : ""} · ${esc(nm(x.by))}</span></summary>
    ${(x.items || []).length ? `<div class="tw" style="margin-top:8px"><table class="t"><thead><tr><th>Employee / row</th><th>Problem</th><th>How to fix</th></tr></thead><tbody>${x.items.map(i => `<tr><td>${esc(i.name || (i.empId ? nm(i.empId) : "—"))}</td><td>${esc(ERR_TXT[i.error] || i.error)}</td><td class="small">${esc(i.hint)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="small muted" style="margin:8px 0 0">No problems.</p>`}</details>`).join("")}</div>`;
}
function vPayroll(){
  if(!isPayroll()) return `<div class="card empty">Payroll is only available to Finance, HRD and Admin.</div>`;
  const tab = S.ui.paytab || "runs";
  const head = `<div class="page-h"><div><h1>Payroll</h1><p>Upload the month's payroll sheet, check it, and publish password-protected payslips to every employee's profile. Employees download them from My Payslips.</p></div>
    <div class="row"><label class="f" style="width:170px;margin:0"><span class="small">Payroll month</span><input type="month" id="pay-tpl-month" value="${esc(payMonth())}"></label><button class="btn" type="button" data-act="pay-tpl" title="Payroll sheet for ${esc(periodLabel(payMonth()))} with each person's attendance recap">${ic("doc")}Payroll template</button><button class="btn pri" type="button" data-act="pay-upload">${ic("upload")}Upload payroll</button></div></div>`;
  const tabs = `<section class="card"><div class="tabs" role="tablist" style="padding:0 14px">${[["runs","Payslips"],["salaries","Salaries"],["log","Upload history"],["settings","Payslip layout"]].map(([k,l]) => `<button type="button" role="tab" data-act="paytab" data-v="${k}" aria-selected="${tab===k}">${l}</button>`).join("")}</div>`;
  return head + (S.ui.payUp ? payUploadPanel() : "") + tabs + (tab === "settings" ? paySettingsBody() : tab === "salaries" ? paySalariesBody() : tab === "log" ? `<div class="card-b">${logList("payruns")}</div>` : payRunsBody()) + `</section>`;
}
function payRunsBody(){
  const slips = S.R.payslips || [], periods = [...new Set(slips.map(x => x.period))].sort().reverse();
  if(!periods.length) return `<div class="empty"><b>No payslips published yet</b>Download the salary template, fill in the amounts and upload it.</div>`;
  const sel = S.ui.payPeriod && periods.includes(S.ui.payPeriod) ? S.ui.payPeriod : periods[0];
  const list = slips.filter(x => x.period === sel && coOk(emp(x.empId), S.ui.payCo)).sort((a,b) => coCode(emp(a.empId)).localeCompare(coCode(emp(b.empId))) || nm(a.empId).localeCompare(nm(b.empId)));
  const tot = k => list.reduce((s, x) => s + (Number(x[k]) || 0), 0);
  return `<div class="card-b row" style="justify-content:space-between">${COS().length ? `<label class="f" style="max-width:280px"><span>Company</span>${coSel("pay-co", S.ui.payCo || "")}</label>` : ""}<label class="f" style="max-width:240px"><span>Period</span><select id="pay-period">${periods.map(p => `<option value="${p}" ${p===sel?"selected":""}>${esc(periodLabel(p))}</option>`).join("")}</select></label>
      <div class="grid kpis k4" style="flex:1;max-width:760px">${kpi("Payslips", list.length, esc(periodLabel(sel)))}${kpi("Total income", rpk(tot("gross")), "gross")}${kpi("Deductions", rpk(tot("deductions")), "BPJS, tax, loans")}${kpi("Take home", rpk(tot("takeHome")), "paid out")}</div></div>
    <div class="tw"><table class="t rt pay-t"><thead><tr><th>Employee</th><th>Payslip no.</th><th class="r">Income</th><th class="r">Deductions</th><th class="r">Take home</th><th>Issued</th><th></th></tr></thead><tbody>
    ${list.map(x => `<tr><td class="wide">${who(x.empId, [coCode(emp(x.empId)), emp(x.empId)?.division].filter(Boolean).join(" · "))}</td><td data-l="No" class="small">${esc(x.no || "")}</td><td data-l="Income" class="r num">${rp(x.gross)}</td><td data-l="Deductions" class="r num">${rp(x.deductions)}</td>
      <td data-l="Take home" class="r num"><b>${rp(x.takeHome)}</b></td><td data-l="Issued" class="small muted">${fmt(String(x.issuedAt || "").slice(0,10))}${x.version > 1 ? ` · v${x.version}` : ""}</td><td class="r"><button class="btn sm" type="button" data-act="slip-dl" data-id="${esc(x.id)}">${ic("download")}PDF</button></td></tr>`).join("")}</tbody></table></div>`;
}
function paySettingsBody(){
  const c = paySet(), u = S.ui.payImg || {};
  const coKeys = COS().flatMap(co => ["letterhead","stamp","footer"].map(f => `co:${co.id}:${f}`)), getK = k => k.startsWith("co:") ? (c.co || {})[k.split(":")[1]]?.[k.split(":")[2]] : c[k];
  if(!S.ui.payImgLoaded && window.HRM){ S.ui.payImgLoaded = true; Promise.all(["letterhead","stamp","signature","footer"].concat(coKeys).map(async k => [k, getK(k) ? await window.HRM.payAssetUrl(getK(k)).catch(() => "") : ""])).then(r => { S.ui.payImg = Object.fromEntries(r); render(); }); }
  const t = (k, l, hint) => `<label class="f"><span>${l}</span><input type="text" data-payset="${k}" value="${esc(Array.isArray(c[k]) ? c[k].join(", ") : c[k] || "")}">${hint ? `<small>${hint}</small>` : ""}</label>`;
  const pic = (k, l, hint) => `<div class="f"><span>${l}</span><div class="pay-img">${u[k] ? `<img src="${esc(u[k])}" alt="${esc(l)}">` : `<span class="small muted">${k.startsWith("co:") ? "Not uploaded" : "Not uploaded"}</span>`}</div>
    <label class="btn sm" style="width:max-content"><input type="file" accept="image/png,image/jpeg" data-payimg="${k}" hidden>${ic("upload")}${getK(k) ? "Replace" : "Upload"}</label><small>${hint}</small></div>`;
  const coBlock = COS().length ? `<h3 class="sub" style="margin:8px 0 0">Per company (PT)</h3><p class="small muted" style="margin:0">Same payslip format for everyone; the letterhead (kop), footer, stamp (cap) and company name follow the employee's PT. Empty fields use the general ones above.</p>
    ${COS().map(co => `<div class="card" style="box-shadow:none"><div class="card-b stack" style="gap:10px"><b>${esc(co.name)} <span class="muted" style="font-weight:400">· ${esc(co.code)}</span></b>
      <div class="fields"><label class="f"><span>Company name on the payslip</span><input type="text" data-payset="co:${co.id}:company" value="${esc((c.co||{})[co.id]?.company || "")}" placeholder="${esc(co.name)}"></label></div>
      <div class="fields">${pic(`co:${co.id}:letterhead`, "Letterhead (kop)", "About 1300 × 260 px.")}${pic(`co:${co.id}:footer`, "Footer", "Bottom banner, e.g. address and contacts — about 1300 × 160 px.")}${pic(`co:${co.id}:stamp`, "Company stamp (cap)", "PNG with a transparent background.")}</div>
      <div><button class="btn sm" type="button" data-act="pay-preview-sample" data-v="${co.id}">${ic("doc")}Preview a ${esc(co.code)} payslip</button></div></div></div>`).join("")}` : "";
  return `<div class="card-b stack"><div class="note">${ic("info")}<div>These details appear on every payslip. Images are stored privately — only payroll staff and the payslip generator can read them. Use PNG with a transparent background for the stamp and signature.</div></div>
    <div class="fields">${t("company","Company name","Shown when no letterhead is uploaded and in the footer.")}${t("prefix","Payslip number format","Numbers look like 106/<b>SK-PAYSLIP/OE</b>/VII/2026 when the sheet leaves “Payslip No” empty.")}
      ${t("signerName","Signed by (name)","e.g. the Accounting lead")}${t("signerTitle","Signer title","Printed under the signature, e.g. Accounting")}${t("place","City printed by the date","e.g. Denpasar → “Denpasar, 28 September 2026”")}</div>
    <div class="fields">${t("income","Income items (Penambah)","Comma-separated, in payslip order. The salary template uses these as columns. A sheet with its own Penambah / Pengurang columns is read as it is.")}${t("deduction","Deduction items (Pengurang)","Comma-separated.")}</div>
    <div class="fields">${pic("signature","Authorised signature","Signature of the person named above (Signed by). Kop, footer and cap are set per PT below.")}</div>
    ${coBlock}
    <div class="row"><button class="btn" type="button" data-act="pay-preview-sample">${ic("doc")}Preview a payslip</button><span class="small muted">Uses the first employee and sample amounts — nothing is published.</span></div></div>`;
}
async function savePaySet(k, v){
  const cur = Object.assign({id:"settings"}, (S.R.payruns || []).find(x => x.id === "settings") || {});
  if(k.startsWith("co:")){ const [, id, f] = k.split(":"); if(!coById(id) || !["company"].includes(f)) return; cur.co = clone(cur.co || {}); cur.co[id] = Object.assign({}, cur.co[id], {[f]:String(v).trim().slice(0, 120)});
    return run(async () => { await S.db.collection("payruns").doc("settings").set(cur); localPut("payruns", cur); audit("payslip_settings_changed", k, ""); }, "Saved."); }
  cur[k] = (k === "income" || k === "deduction" || k === "divisions") ? String(v).split(",").map(x => x.trim()).filter(Boolean).slice(0, 12)
    : (k === "otRate" || k === "otMin") ? (String(v).trim() === "" ? "" : Math.max(0, Number(String(v).replace(/[^\d.]/g, "")) || 0)) : String(v).trim().slice(0, 120);
  await run(async () => { await S.db.collection("payruns").doc("settings").set(cur); localPut("payruns", cur); audit("payslip_settings_changed", k, ""); }, "Saved.");
}
async function savePaySetRaw(k, v){
  const cur = Object.assign({id:"settings"}, (S.R.payruns || []).find(x => x.id === "settings") || {});
  if(k.startsWith("co:")){ const [, id, f] = k.split(":"); if(!coById(id) || !["letterhead","stamp","footer"].includes(f)) return; cur.co = clone(cur.co || {}); cur.co[id] = Object.assign({}, cur.co[id], {[f]:v}); } else cur[k] = v;
  await S.db.collection("payruns").doc("settings").set(cur); localPut("payruns", cur); audit("payslip_settings_changed", k, "image");
}
// salary month: chosen on the page, else the latest month with attendance data, else this month
function payMonth(){ if(!S.ui.payMonth) S.ui.payMonth = today().slice(0,7); return S.ui.payMonth; }   // 4.42.6: opens on the current month (pay day is the last working day of it)
const ATT_RECAP = ["Office","Work days","Present","Late","Absent","Leave","WFH","Work hours","Overtime hours"];
// attendance recap for the salary sheet — same numbers as the Attendance report
function payRecap(e, ym){
  const c = paySet(), a = computeAtt(e, ym, c.otMin === "" || c.otMin == null ? 30 : Number(c.otMin));
  const h = m => Math.round(m / 60 * 100) / 100, rate = Number(c.otRate) || 0;
  return {has:a.hasData || a.wfh > 0, row:[e.office || "", a.expected, a.present, a.late, a.absent, a.leave, a.wfh, h(a.mins), h(a.ot)], ot:h(a.ot), otPay: rate && a.ot ? Math.round(h(a.ot) * rate) : 0};
}
async function payTemplate(){
  const c = paySet(), ym = payMonth(), oti = c.income.findIndex(k => /overtime|lembur/i.test(k));
  try { const X = await loadXLSX(), wb = X.utils.book_new();
    const head = PAY_FIXED.concat(c.income, c.deduction, PAY_BANK, ["PT (info)"]);   // no attendance columns (not on the payslip since 4.26.1)
    const groups = PAY_FIXED.map(() => "").concat(["Penambah"], c.income.slice(1).map(() => ""), ["Pengurang"], c.deduction.slice(1).map(() => ""), ["Transfer"], PAY_BANK.slice(1).map(() => ""), [""]);
    const list = activeE().filter(e => !e.system && e.joinDate <= `${ym}-31` && (!e.exitDate || e.exitDate >= `${ym}-01`)).sort((a,b) => coCode(a).localeCompare(coCode(b)) || a.name.localeCompare(b.name));
    /* BPJS columns come from Iuran BPJS and the bank columns from Rekening Karyawan; "BPJS … All" = staff + company as an Excel formula */
    const items = c.income.map(k => ["i", k]).concat(c.deduction.map(k => ["d", k])), bk = items.map(([, k]) => payBpjsKey(k)), off = PAY_FIXED.length;
    const rows = list.map(e => { const v = bpjsAmounts(e.id), bd = bankOf(e.id);
      return [e.empNo, e.name, "", divOf(e), privOf(e.id).contract?.type || ""]   /* Status = contract type only; empty when no contract is recorded */
        .concat(bk.map((x, j) => { const nmI = items[j][1], sal = seeSalary() ? salaryAt(e.id, `${ym}-${String(new Date(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), 0).getDate()).padStart(2, "0")}`) : null;
          if(items[j][0] === "i" && sal && /^basic/i.test(nmI)) return sal.basic || ""; if(items[j][0] === "i" && sal && /transport/i.test(nmI)) return sal.transport || "";
          if(items[j][0] === "i" && /overtime|lembur/i.test(nmI) && seeSalary()){ const p = otPayFor(e.id, ym); if(p) return p; }   /* approved overtime claims (4.36) */
          if(items[j][0] === "d" && /unpaid/i.test(nmI) && sal?.basic){ const p = unpaidPayFor(e, ym, sal); if(p) return p; }   /* unpaid leave (4.38.2) */   /* from the contract / salary reviews (confidential) */
          return x && v && x[1] !== "all" ? (v[x[0] + x[1]] || "") : ""; }), [bd?.bank || "", bd?.account || "", bd?.account ? (bd.holder || e.name) : ""], [coOf(e)?.name || ""]); });
    const ws = X.utils.aoa_to_sheet([["Payroll month", ym, periodLabel(ym)], groups].concat([head], rows));
    const colOf = (prog, part) => bk.findIndex(x => x && x[0] === prog && x[1] === part);
    rows.forEach((row, ri) => { const R0 = ri + 3; bk.forEach((x, j) => { if(!x || x[1] !== "all") return; const a = colOf(x[0], "staff"), b = colOf(x[0], "co"), v = bpjsAmounts(list[ri].id); if(a < 0 || b < 0) { if(v) ws[X.utils.encode_cell({r:R0, c:off + j})] = {t:"n", v:v[x[0] + "staff"] + v[x[0] + "co"]}; return; }
      const A = X.utils.encode_cell({r:R0, c:off + a}), B = X.utils.encode_cell({r:R0, c:off + b}); ws[X.utils.encode_cell({r:R0, c:off + j})] = {t:"n", f:`${A}+${B}`, v:(Number(row[off + a]) || 0) + (Number(row[off + b]) || 0)}; });
      const ac = off + items.length + 1, cell = X.utils.encode_cell({r:R0, c:ac}); if(row[ac]) ws[cell] = {t:"s", v:String(row[ac])}; }); ws["!cols"] = head.map(h => ({wch:Math.max(12, h.length + 3)})); X.utils.book_append_sheet(wb, ws, "Payroll");
    const help = X.utils.aoa_to_sheet([["How to fill the payroll sheet"],[""],["• One row per employee. Employee ID must match the HRM (it's pre-filled for all active employees)."],["• Amounts in rupiah without “Rp” or dots, e.g. 10500000 (decimals with a point: 2101595.15). Leave empty or 0 for none."],["• Payslip No is optional — leave it empty to number automatically (e.g. 106/" + c.prefix + "/VII/2026)."],["• Division and Status are pre-filled from the employee's profile (Status = contract type, e.g. PKWT); change them if this payslip needs something else, or clear them to use the profile."],["• Columns under “Penambah” are income and under “Pengurang” are deductions — add, remove or rename columns there and the payslip follows. Take home pay = total Penambah − total Pengurang."],["• Bank / Account No / Account Name are printed under “Ditransfer ke” on the payslip (optional)."],["• Choose the month and pay date in the HRM when uploading. Uploading the same month again replaces those payslips (marked revised)."],["• Each payslip PDF is protected with the employee's date of birth (DDMMYYYY). Employees without a date of birth on their profile are skipped."],
      ["• The PT (info) column is for reference only and is ignored when you upload."],
      ["• BPJS columns are filled from Iuran BPJS (HRD) and the Bank columns from Rekening Karyawan (Finance). “BPJS … All” is a formula: staff + company. Change a number here only for this month — the next template uses the HRM data again."],
      ["• Overtime is filled in by Finance by hand (the HRM doesn't calculate overtime)."],
      ["• Uploading for a month: the month in cell B1 is used (you can still change it before publishing)."]]);
    help["!cols"] = [{wch:120}]; X.utils.book_append_sheet(wb, help, "How to use");
    await download(`ONEderland_Payroll_${ym}.xlsx`, X.write(wb, {type:"array", bookType:"xlsx"}));
    toast(`Payroll sheet for ${periodLabel(ym)} — ${list.length} employee${list.length === 1 ? "" : "s"}.`); }
  catch(e){ toast("The template couldn't be created."); }
}
// amounts: numbers as-is; text in Indonesian (8.000.000 / 2.101.595,15) or English (8,000,000 / 2101595.15) style
const amount = v => { if(v == null || v === "") return 0; if(typeof v === "number") return v;
  let t = String(v).replace(/rp\.?/i, "").replace(/\s/g, ""); if(t === "" || t === "-") return 0;
  if(/,\d{1,2}$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");
  else if(/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  else t = t.replace(/,/g, "");
  const n = Number(t); return isFinite(n) ? n : NaN; };
async function readPayFile(file){
  S.ui.payParse = {loading:true, file:file.name}; render();
  try { const X = await loadXLSX(), wb = X.read(await file.arrayBuffer(), {type:"array"});
    const name = wb.SheetNames.find(n => /salar|gaji|payroll/i.test(n)) || wb.SheetNames[0];
    const rows = X.utils.sheet_to_json(wb.Sheets[name], {header:1, raw:true, defval:""});
    const m0 = rows.slice(0, 3).find(r => /(salary|payroll) month/i.test(String(r[0] || "")));   // 4.42.1: "Payroll month" (older files: "Salary month")
    const per = m0 && /^\d{4}-(0[1-9]|1[0-2])$/.test(String(m0[1]).trim()) ? String(m0[1]).trim() : payMonth();
    S.ui.payParse = {file:file.name, rows, period:per, payDate:""}; render();
    const R0 = buildPay(S.ui.payParse); if(R0.problems.length) logUpload("payruns", {kind:"check", file:file.name, period:per, ok:R0.items.length, failed:R0.problems.length, items:R0.problems.map(pr => ({name:pr.split(":")[0].replace(/^No employee matches.*/, "—"), error:pr}))}); }
  catch(e){ S.ui.payParse = {error:"This file couldn't be read. Upload the salary template (.xlsx)."}; render(); }
}
function buildPay(P){
  const c = paySet(), rows = P.rows || [];
  const hi = rows.findIndex(r => r.some(x => /^employee\s*id$/i.test(String(x).trim())));
  if(hi < 0) return {items:[], problems:["The sheet needs an “Employee ID” column — use the salary template."], warn:[]};
  const H = rows[hi].map(x => String(x).replace(/\s+/g, " ").trim().toLowerCase()), col = n => H.indexOf(n.toLowerCase());
  const ci = col("employee id"), cn = col("name"), cno = col("payslip no"), cdiv = [col("division/department"), col("division"), col("department")].find(i => i >= 0) ?? -1, cst = col("status");
  const cbank = [col("bank"), col("bank name")].find(i => i >= 0) ?? -1, cacc = [col("account no"), col("no. rekening"), col("account number")].find(i => i >= 0) ?? -1, chold = [col("account name"), col("atas nama")].find(i => i >= 0) ?? -1;
  // group row (Penambah / Pengurang) above the headers decides which columns are income and deductions
  const G = hi > 0 ? rows[hi - 1].map(x => String(x).trim()) : [], gi = G.findIndex(x => PAY_INC.test(x)), gd = G.findIndex(x => PAY_DED.test(x));
  let incCols = null, dedCols = null;
  if(gi >= 0 && gd > gi){ const end = (from) => { for(let j = from + 1; j < Math.max(G.length, H.length); j++) if(G[j] && j !== from) return j; return H.length; };
    const pick = (a, b) => H.map((h, j) => j).filter(j => j >= a && j < b && H[j] && !/\(info\)$/.test(H[j]));
    incCols = pick(gi, end(gi)); dedCols = pick(gd, end(gd)); }
  const colName = j => String(rows[hi][j]).replace(/\s+/g, " ").trim();
  const incNames = incCols ? incCols.map(colName) : c.income, dedNames = dedCols ? dedCols.map(colName) : c.deduction;
  const items = [], problems = [], warn = [], seen = new Set();
  const existing = (S.R.payslips || []).filter(x => x.period === P.period);
  let seq = existing.reduce((m, x) => Math.max(m, parseInt(String(x.no)) || 0), 0);
  const [y, m] = P.period.split("-").map(Number);
  for(const r of rows.slice(hi + 1)){
    if(!r.some(x => String(x).trim() !== "")) continue;
    const e = matchEmp(r[ci], cn >= 0 ? r[cn] : ""); const label = `${r[ci] || ""} ${cn >= 0 ? r[cn] : ""}`.trim();
    if(!e){ problems.push(`No employee matches “${label}”.`); continue; }
    if(seen.has(e.id)){ problems.push(`${e.name} appears twice.`); continue; } seen.add(e.id);
    const inc = incCols ? incCols.map(j => [colName(j), amount(r[j])]) : c.income.map(k => [k, amount(col(k) >= 0 ? r[col(k)] : 0)]);
    const ded = dedCols ? dedCols.map(j => [colName(j), amount(r[j])]) : c.deduction.map(k => [k, amount(col(k) >= 0 ? r[col(k)] : 0)]);
    const bad = inc.concat(ded).filter(([, v]) => isNaN(v) || v < 0);
    if(bad.length){ problems.push(`${e.name}: “${bad.map(b => b[0]).join(", ")}” isn't a valid amount.`); continue; }
    const gross = inc.reduce((s, [, v]) => s + v, 0), dd = ded.reduce((s, [, v]) => s + v, 0);
    if(!gross){ warn.push(`${e.name}: no income — skipped.`); continue; }
    const R0 = payRecap(e, P.period), oti = incNames.findIndex(k => /overtime|lembur/i.test(k));
    const b0 = cbank >= 0 || cacc >= 0 ? {name:cbank >= 0 ? String(r[cbank]).trim() : "", account:cacc >= 0 ? String(r[cacc]).trim() : "", holder:chold >= 0 ? String(r[chold]).trim() : ""} : null, bd = bankOf(e.id);
    const bank = b0 && (b0.name || b0.account) ? b0 : bd ? {name:bd.bank || "", account:bd.account || "", holder:bd.holder || e.name} : b0;   // empty in the sheet → Rekening Karyawan
    const prev = existing.find(x => x.empId === e.id);
    const no = (cno >= 0 && String(r[cno]).trim()) || prev?.no || `${++seq}/${c.prefix}/${ROMAN[m-1]}/${y}`;
    items.push({empId:e.id, period:P.period, payDate:P.payDate || `${P.period}-28`, no, division:cdiv >= 0 ? String(r[cdiv]).trim() : "", status:cst >= 0 ? String(r[cst]).trim() : "",
      bank:bank && (bank.name || bank.account) ? bank : null, attendance:[],   /* no attendance recap on the payslip */ income:inc, deduction:ded, gross, deductions:dd, takeHome:gross - dd, revised:!!prev, att:R0.has ? R0.row : null});
  }
  if(!incCols) for(const k of c.income.concat(c.deduction)) if(col(k) < 0) warn.push(`Column “${k}” not found — treated as 0.`);
  return {items, problems, warn};
}
function payUploadPanel(){
  const P = S.ui.payParse, close = `<button class="ib plain" type="button" data-act="pay-upclose" aria-label="Close">${ic("x")}</button>`;
  if(!P || P.error) return `<section class="card"><div class="card-h"><span class="tile c5">${ic("upload")}</span><h2>Upload payroll — ${esc(periodLabel(payMonth()))}</h2>${close}</div><div class="card-b stack">
    <label class="drop" id="pay-drop"><input type="file" id="pay-file" accept=".xlsx,.xls,.csv"><span class="tile c1">${ic("upload")}</span><b>Drop the filled payroll template here or click to choose</b><span class="small muted">One row per employee with the income and deduction amounts.</span></label>
    ${P?.error ? `<ul class="errs"><li>${esc(P.error)}</li></ul>` : ""}</div></section>`;
  if(P.loading) return `<section class="card"><div class="empty"><b>Reading ${esc(P.file)}…</b></div></section>`;
  const R = buildPay(P), tot = R.items.reduce((s, x) => s + x.takeHome, 0), revised = R.items.filter(x => x.revised).length;
  const miss = S.ui.payMissing || {};
  return `<section class="card"><div class="card-h"><span class="tile c5">${ic("doc")}</span><h2>${esc(P.file)}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${R.items.length} payslip(s) ready</span></h2>${close}</div>
    <div class="card-b stack">
      <div class="fields"><label class="f"><span>Payroll month</span><input type="month" id="pay-month" value="${esc(P.period)}"></label><label class="f"><span>Pay date</span><input type="date" id="pay-date" value="${esc(P.payDate || `${P.period}-28`)}"></label></div>
      <div class="grid kpis k4">${kpi("Employees", R.items.length, esc(periodLabel(P.period)))}${kpi("Total take home", rpk(tot), "to be paid")}${kpi("Replaces", revised, revised ? "already published — will be marked revised" : "new month", revised ? "warn" : "")}${kpi("Problems", R.problems.length, R.problems.length ? "fix and upload again" : "none", R.problems.length ? "warn" : "")}</div>
      ${R.problems.length ? `<ul class="errs">${R.problems.slice(0,10).map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      ${R.warn.length ? `<div class="note warn">${ic("alert")}<div>${R.warn.slice(0,8).map(esc).join("<br>")}</div></div>` : ""}
      ${Object.keys(miss).length ? `<div class="note warn">${ic("alert")}<div><b>Missing on the profile:</b> ${Object.entries(miss).map(([id, f]) => `${esc(nm(id))} (${f.map(x => x === "birthDate" ? "date of birth — needed for the password" : x).join(", ")})`).join("; ")}. People without a date of birth are skipped; ask HRD to complete the profile.</div></div>` : ""}
      <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t rt pay-t"><thead><tr><th>Employee</th><th>Payslip no.</th><th class="r" title="Present / work days · late · absent">Attendance</th><th class="r">Income</th><th class="r">Deductions</th><th class="r">Take home</th></tr></thead><tbody>
        ${R.items.slice(0, 50).map(x => `<tr><td data-l="Employee">${esc(nm(x.empId))}${x.revised ? ` <span class="tag">revised</span>` : ""} <button class="btn link sm" type="button" data-act="pay-preview" data-id="${x.empId}" title="Preview this payslip">Preview</button></td><td data-l="No" class="small">${esc(x.no)}</td>
          <td data-l="Attendance" class="r small">${x.att ? `${x.att[2] + x.att[6]}/${x.att[1]} days${x.att[3] ? ` · ${x.att[3]} late` : ""}${x.att[4] ? ` · <b style="color:var(--bad)">${x.att[4]} absent</b>` : ""}` : `<span class="muted">no data</span>`}</td><td data-l="Income" class="r num">${rp(x.gross)}</td><td data-l="Deductions" class="r num">${rp(x.deductions)}</td><td data-l="Take home" class="r num"><b>${rp(x.takeHome)}</b></td></tr>`).join("")}</tbody></table></div>
      ${S.ui.payProgress ? `<div><b>Publishing… ${S.ui.payProgress.done}/${S.ui.payProgress.total}</b>${meter(S.ui.payProgress.done, Math.max(1, S.ui.payProgress.total), 2)}</div>` :
      `<div class="row end"><button class="btn" type="button" data-act="pay-preview" ${R.items.length ? "" : "disabled"}>${ic("doc")}Preview all ${R.items.length} payslip${R.items.length === 1 ? "" : "s"}</button><button class="btn pri" type="button" data-act="pay-publish" ${R.items.length && !R.problems.length ? "" : "disabled"}>${ic("check")}Publish ${R.items.length} payslip(s)</button></div>`}
    </div></section>`;
}
async function payCheck(){
  const P = S.ui.payParse; if(!P || !P.rows) return; const R = buildPay(P); if(!R.items.length) return;
  try { const all = {}; for(let i = 0; i < R.items.length; i += 25){ const r = await window.HRM.payslip("check", R.items.slice(i, i + 25).map(x => ({empId:x.empId, period:x.period}))); Object.assign(all, r.missing || {}); }
    S.ui.payMissing = all; render(); } catch(e){}
}
function openPdf(b64, name){
  const bin = atob(b64), a = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([a], {type:"application/pdf"})); const w = window.open(url, "_blank"); if(!w) download(name || "Payslip_preview.pdf", a); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
/* preview one payslip or all of them: one PDF with a page per employee (25 per PDF), marked PREVIEW, not saved */
/* pictures uploaded before v4.30.3 can be several MB / thousands of px: the payslip server ran out of CPU and memory decoding them.
   Shrink them once in the browser (same picture, print size) and point the settings at the small copies. */
async function ensurePayAssets(){
  if(S.ui.payOptDone || !window.HRM?.optimizePayAsset) return;
  const c = paySet(), keys = ["signature"].filter(k => c[k]).map(k => [k, c[k]]);
  for(const [id, o] of Object.entries(c.co || {})) for(const f of ["letterhead","stamp","footer"]) if(o?.[f]) keys.push([`co:${id}:${f}`, o[f]]);
  const todo = keys.filter(([, p]) => !/-s\.(png|jpg)$/.test(p)); if(!todo.length){ S.ui.payOptDone = true; return; }
  toast(`Optimizing ${todo.length} payslip picture${todo.length > 1 ? "s" : ""} (one time)…`);
  for(const [k, p] of todo){ try { const np = await window.HRM.optimizePayAsset(p); if(np && np !== p) await savePaySetRaw(k, np); } catch(e){ console.warn("optimize", k, e); } }
  S.ui.payOptDone = true; S.ui.payImgLoaded = false;
}
async function payPreview(items){
  items = [].concat(items); await ensurePayAssets(); toast(items.length > 1 ? `Building the preview of ${items.length} payslips…` : "Building preview…");
  const noDob = [];
  try { for(let i = 0; i < items.length; i += 12){ const part = items.slice(i, i + 12), r = await window.HRM.payslip("preview", part);
      if(r.preview) openPdf(r.preview, items.length > 12 ? `Payslip_preview_${i / 12 + 1}.pdf` : undefined); noDob.push(...(r.noDob || (r.hasBirthDate === false ? [part[0].empId] : []))); }
    if(noDob.length) toast(`${noDob.map(nm).join(", ")}: no date of birth — the real payslip can't be published until it's added.`); }
  catch(e){ toast("Preview failed: " + (e?.message || "server error")); }
}
async function payPublish(){
  const P = S.ui.payParse, R = buildPay(P); if(!R.items.length || R.problems.length) return;
  S.ui.payProgress = {done:0, total:R.items.length}; render(); await ensurePayAssets();
  const ok = [], fail = [];
  // 2 per request: each payslip is its own encrypted PDF, and the server has ~2 s of CPU per request
  for(let i = 0; i < R.items.length; i += 2){
    const batch = R.items.slice(i, i + 2);
    try { const r = await window.HRM.payslip("generate", batch); for(const x of r.results || []) (x.ok ? ok : fail).push(x); }
    catch(e){ for(const x of batch) fail.push({empId:x.empId, error:e?.message || "server error"}); }
    S.ui.payProgress.done = Math.min(R.items.length, i + batch.length); render();
  }
  for(const x of ok){ const it = R.items.find(y => y.empId === x.empId);
    await notify(x.empId, `Your ${periodLabel(P.period)} payslip ${x.version > 1 ? "was updated" : "is ready"}`, `Download it from My Payslips · password = your date of birth (DDMMYYYY)`, "payslips", x.empId, "payslip",
      {heading:`Your ${periodLabel(P.period)} payslip ${x.version > 1 ? "was updated" : "is ready"}`, intro:`Your payslip for ${periodLabel(P.period)} is available in the HRM.${x.version > 1 ? " It replaces the earlier version." : ""}\n\n${PW_HINT}`, rows:[["Period", periodLabel(P.period)], ["Payslip no.", it?.no || ""], ["Pay date", fmt(it?.payDate)]], tone:"ok", cta:{label:"Download payslip", go:"payslips", ref:""}}); }
  const run0 = {id:P.period, period:P.period, file:P.file, count:ok.length, failed:fail.length, takeHome:R.items.filter(x => ok.some(o => o.empId === x.empId)).reduce((s, x) => s + x.takeHome, 0), by:S.me, at:new Date().toISOString()};
  try { await S.db.collection("payruns").doc(P.period).set(run0); } catch(e){}
  await logUpload("payruns", {kind:"publish", file:P.file, period:P.period, ok:ok.length, failed:fail.length, items:fail.map(f => ({empId:f.empId, name:nm(f.empId), error:f.error}))});
  audit("payslips_published", periodLabel(P.period), `${ok.length} published${fail.length ? `, ${fail.length} failed` : ""}`);
  S.ui.payProgress = null;
  const why = {no_birth_date:"no date of birth", not_found:"employee not found", storage_failed:"storage error", record_failed:"database error"};
  if(fail.length) toast(`${ok.length} published. ${fail.length} not published: ${fail.slice(0,3).map(f => `${nm(f.empId)} (${why[f.error] || f.error})`).join(", ")}${fail.length > 3 ? "…" : ""}`);
  else toast(`${ok.length} payslip(s) published and employees notified.`);
  if(ok.length){ S.ui.payUp = false; S.ui.payParse = null; S.ui.payMissing = null; S.ui.payPeriod = P.period; }
  render();
}
/* ---------- organization settings ---------- */
const ORG = {offices:["Offices","office"], divisions:["Divisions","division"]};
function orgSection(kind, ro){
  const [label, field] = ORG[kind], list = cfg()[kind] || [];
  return `<section class="org"><div class="card-h"><h2>${label}</h2><span class="tag">${list.length}</span></div>
    <div class="list">${list.map((v,i) => { const n = E().filter(e => e[field] === v).length; return `<div class="li"><input type="text" value="${esc(v)}" data-org="${kind}" data-old="${esc(v)}" ${ro?"disabled":""} aria-label="${label} name" style="max-width:340px">
      <span class="grow small muted">${n} employee${n===1?"":"s"}</span>${ro ? "" : `<button class="ib plain" type="button" data-act="org-del" data-k="${kind}" data-v="${esc(v)}" aria-label="Remove ${esc(v)}" ${n?`title="Move the ${n} employee(s) first"`:""}>${ic("trash")}</button>`}</div>`; }).join("")}</div>
    ${ro ? "" : `<form class="card-b row" data-draft="org-${kind}" data-submit="org" data-k="${kind}" style="align-items:flex-end;border-top:1px solid var(--line)"><label class="f" style="flex:1 1 240px"><span>Add ${label.toLowerCase().slice(0,-1).replace(/ie$/,"y")}</span><input type="text" name="name" value="${esc(dv("org-"+kind,"name",""))}"></label><button class="btn pri" type="submit">Add</button></form>`}</section>`;
}
function jobSection(ro){
  const list = JOBS();
  return `<section class="org"><div class="card-h"><h2>Job levels</h2><span class="tag">${list.length}</span></div>
    <div class="card-b" style="padding-bottom:0"><p class="small muted">The access type decides what people at that level can do. Any Manager or Supervisor level can also be added as a step in Approval Flows. HRD admin access is given per person on the employee form.</p></div>
    <div class="list">${list.map(j => { const n = E().filter(e => e.jobLevel === j.name).length; return `<div class="li" style="flex-wrap:wrap"><input type="text" value="${esc(j.name)}" data-job="${esc(j.name)}" ${ro?"disabled":""} aria-label="Job level name" style="max-width:260px;flex:1 1 180px">
      <select data-jobacc="${esc(j.name)}" ${ro?"disabled":""} aria-label="Access for ${esc(j.name)}" style="max-width:300px;flex:1 1 200px">${Object.entries(ACCESS).map(([a,l]) => `<option value="${a}" ${j.access===a?"selected":""}>${l}</option>`).join("")}</select>
      <span class="grow small muted">${n} employee${n===1?"":"s"}</span>${ro ? "" : `<button class="ib plain" type="button" data-act="job-del" data-v="${esc(j.name)}" aria-label="Remove ${esc(j.name)}">${ic("trash")}</button>`}</div>`; }).join("")}</div>
    ${ro ? "" : `<form class="card-b row" data-draft="job-new" data-submit="job" style="align-items:flex-end;border-top:1px solid var(--line)"><label class="f" style="flex:1 1 200px"><span>New job level</span><input type="text" name="name" value="${esc(dv("job-new","name",""))}" placeholder="e.g. HR Manager, Team Leader"></label>
      <label class="f" style="flex:1 1 220px"><span>Access</span><select name="access">${Object.entries(ACCESS).map(([a,l]) => `<option value="${a}" ${dv("job-new","access","staff")===a?"selected":""}>${l}</option>`).join("")}</select></label><button class="btn pri" type="submit">Add</button></form>`}</section>`;
}
async function updateJobs(list, empFn, msg){
  const c = clone(cfg()); c.jobLevels = list; S.config = c;
  const changed = E().map(e => [e, empFn(e)]).filter(([e, n]) => n);
  await run(async () => { await store.config(c); for(const [e, n] of changed) await store.put("employees", n); }, msg + (changed.length ? ` ${changed.length} employee(s) updated.` : ""));
}
async function renameOrg(kind, old, nv){
  nv = nv.trim(); const [label, field] = ORG[kind], list = cfg()[kind] || [];
  if(!nv || nv === old){ render(); return; }
  if(list.includes(nv)){ toast(`“${nv}” already exists.`); render(); return; }
  const c = clone(cfg()); c[kind] = list.map(x => x === old ? nv : x);
  const affected = E().filter(e => e[field] === old);
  if(kind === "offices"){ if(c.officeHours?.[old]){ c.officeHours[nv] = c.officeHours[old]; delete c.officeHours[old]; } c.shifts = (c.shifts || []).map(x => x.office === old ? Object.assign({}, x, {office:nv}) : x); }
  await run(async () => { await store.config(c); for(const e of affected) await store.put("employees", Object.assign(clone(e), {[field]:nv})); }, `Renamed to “${nv}”${affected.length ? ` and updated ${affected.length} employee(s)` : ""}.`);
}

/* ---------- images: company logo & profile photos (resized in the browser, stored as small data URLs) ---------- */
function imageToDataURL(file, opt){
  return new Promise((res, rej) => {
    if(!/^image\//.test(file.type)) return rej(new Error("type"));
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      try {
        let w = img.naturalWidth, h = img.naturalHeight, sx = 0, sy = 0, sw = w, sh = h;
        if(opt.square){ const m = Math.min(w, h); sx = (w - m) / 2; sy = (h - m) / 2; sw = sh = m; w = h = Math.min(opt.size, m); }
        else { const k = Math.min(1, opt.maxW / w, opt.maxH / h); w = Math.round(w * k); h = Math.round(h * k); }
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        let out = c.toDataURL(opt.type || "image/jpeg", .85);
        if(out.length > 180000) out = c.toDataURL("image/jpeg", .7);
        URL.revokeObjectURL(url); res(out);
      } catch(e){ URL.revokeObjectURL(url); rej(e); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("read")); };
    img.src = url;
  });
}
const canEditPhoto = id => S.mode !== "db" ? (id === S.me || isHR()) : ((id === S.realEmpId && !S.preview) || (isHR() && S.canEdit));
async function setPhotoRef(id, ref){
  const now = new Date().toISOString();
  if(dbOn() && !S.canEdit){
    if(id !== S.realEmpId || S.preview){ toast("You can only change your own photo."); return; }
    await run(async () => { await S.db.doc("ph/" + S.uid).set({asset:ref, at:now}); audit("photo_changed", nm(id), "self"); }, ref ? "Profile photo updated." : "Photo removed.");
    return;
  }
  const e = Object.assign(clone(emp(id)), {photo:ref, photoAt:now});
  await run(async () => { await store.put("employees", e); audit("photo_changed", e.name, ""); }, ref ? (id === S.me ? "Profile photo updated." : `Photo updated for ${e.name}.`) : "Photo removed.");
}
async function setPhoto(id, file){
  try { S.ui.busy = "Uploading photo…"; await setPhotoRef(id, await uploadImage(file, {})); }
  catch(err){ toast(err?.message === "type" ? "Choose an image file (JPG, PNG or WebP)." : "This image couldn't be read. Try another file."); }
  S.ui.busy = "";
}
async function setLogo(file){
  try { await setCfg("company.logo", await uploadImage(file, {logo:true})); }
  catch(err){ toast(err?.message === "type" ? "Choose an image file (PNG, JPG, WebP or SVG)." : "This image couldn't be read. Try another file."); }
}
const company = () => Object.assign({name:"ONEderland", tagline:"HRM · Enterprise", logo:""}, cfg().company || {});
/* ---------- companies (PT) ---------- */
const COS = () => (cfg().companies || []).filter(c => c && c.id);
const coById = id => COS().find(c => c.id === id) || null;
const coOf = e => coById(e?.companyId);
const coCode = e => coOf(e)?.code || "";
const coOk = (e, f) => !f || (f === "_none" ? !coOf(e) : e?.companyId === f);
const coSel = (id, v) => COS().length ? `<select id="${id}" aria-label="Company (PT)" style="width:auto;max-width:280px"><option value="">All companies (PT)</option>${COS().map(c => `<option value="${c.id}" ${v===c.id?"selected":""}>${esc(c.code)} · ${esc(c.name)}</option>`).join("")}${E().some(e => !coOf(e)) ? `<option value="_none" ${v==="_none"?"selected":""}>No PT set</option>` : ""}</select>` : "";
const coTag = e => coOf(e) ? `<span class="tag" title="${esc(coOf(e).name)}">${esc(coOf(e).code)}</span>` : "";
/* Employee ID lookup that also knows the IDs used before renumbering */
const empByNo = (no, list = E()) => { const k = String(no ?? "").trim().toUpperCase(); if(!k) return null;
  return list.find(x => String(x.empNo||"").toUpperCase() === k) || list.find(x => (x.formerEmpNos||[]).some(o => String(o).toUpperCase() === k)) || null; };
function renderBrand(){
  const c = company(), el = document.getElementById("brand"); if(!el) return;
  const logo = c.logo || (window.HRM_CONFIG && window.HRM_CONFIG.logo) || "";
  el.innerHTML = logo ? `<div class="brand-mark"><img class="logo-wide" src="${esc(assetSrc(logo))}" alt="${esc(c.name)}"><small>HR Management</small></div>`
    : `<span class="logo" aria-hidden="true">${esc(c.name.replace(/[^A-Za-z]/g,"").slice(0,2).toUpperCase() || "HR")}</span><div style="min-width:0"><b>${esc(c.name)}</b><small>${esc(c.tagline)}</small></div>`;
}

/* ---------- employee import ---------- */
const TPL = [
  ["empNo","Employee ID",0,"Leave empty for new employees: the system creates it (company code + number, e.g. SIB-0012). Only in the export, to update existing employees."],["name","Full Name",1,""],["nickname","Nickname",0,"What colleagues call them"],["email","Work Email",0,""],["phone","Phone",0,""],
  ["gender","Gender",0,"F or M"],["birthDate","Date of Birth",1,"DD/MM/YYYY — required for new employees (password of the payslip PDF)"],["position","Position",1,"Job title, e.g. Front Office Staff"],
  ["division","Division",1,"From the Divisions list"],["office","Office",1,"From the Offices list"],["jobLevel","Job Level",1,"From the Job Levels list"],
  ["supervisorNo","Supervisor",0,"Full name of the direct supervisor, exactly as in the HRM or in this file"],["hrAdmin","HRD Admin",0,"Yes or No"],["joinDate","Join Date",1,"DD/MM/YYYY"],
  ["status","Status",0,"Active or Resigned (probation follows the contract)"],["ctype","Contract Type",0,"Probation, PKWT or PKWTT"],
  ["cstart","Contract Start",0,"DD/MM/YYYY (default: join date)"],["cend","Contract End",0,"DD/MM/YYYY (empty for PKWTT)"],
  ["q:annual","Annual Leave Balance",0,"Days available now (optional)"],["q:sick","Sick Leave Balance",0,"Days available now (optional)"],
  ["attName","Attendance Machine Name",0,"Name exactly as it appears on the fingerprint machine, e.g. Siti. If it differs per machine, separate with commas."],
  ["company","Company (PT)",0,"Company code: SIB, SSD or BR (see Settings → Company)"]
].concat(PD_TPL.map(([k, l, h]) => ["pd:" + k, l, 0, h]));
const hkey = s => String(s ?? "").toLowerCase().replace(/\*/g,"").replace(/[^a-z0-9]/g,"");
const canon = (list, v) => list.find(x => x.toLowerCase() === String(v).trim().toLowerCase());
const dmyStr = s => s ? `${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}` : "";
function tplRow(e){
  return [e.empNo, e.name, e.nickname||"", e.email||"", e.phone||"", e.gender||"", dmyStr(e.birthDate), e.position, divOf(e), e.office||"", jobOf(e),
    e.supervisorId ? emp(e.supervisorId)?.name || "" : "", e.role === "hrd" ? "Yes" : "No", dmyStr(e.joinDate), empSt(e), e.contract?.type || "",
    dmyStr(e.contract?.start), dmyStr(e.contract?.end), LT().annual?.track ? balance(e.id,"annual").avail : "", LT().sick?.track ? balance(e.id,"sick").avail : "", e.attName || "", coCode(e)].concat(PD_TPL.map(([k]) => pdVal(e, personalOf(e.id), k)));
}
async function downloadEmpTemplate(withData){
  let X; try { X = await loadXLSX(); } catch(e){ toast("The spreadsheet tool couldn't load. Check your connection."); return; }
  const cols = withData ? TPL : TPL.filter(c => c[0] !== "empNo");   // 4.40: the blank template has no Employee ID (created by the system)
  const head = cols.map(c => c[1] + (c[2] ? " *" : ""));
  const sup = activeE().find(e => ["gm","supervisor"].includes(e.role));
  const rows = withData ? E().map(tplRow) : [
    ["Example Person One","One","person.one@company.com","+62 812-0000-0001","F","14/02/1997","Front Office Staff",(cfg().divisions||[])[0]||"",(cfg().offices||[])[0]||"","Staff",sup?.name||"","No","03/11/2026","Active","Probation","03/11/2026","01/02/2027","","","Person One"],
    ["Example Person Two","","person.two@company.com","+62 812-0000-0002","M","09/09/1990","Finance Supervisor",(cfg().divisions||[])[1]||"",(cfg().offices||[])[1]||"","Supervisor",sup?.name||"","No","01/06/2024","Active","PKWT","01/06/2026","31/05/2027","10","12","P. Two"]];
  const ws = X.utils.aoa_to_sheet([head].concat(rows));
  ws["!cols"] = cols.map(c => ({wch: Math.max(14, c[1].length + 4)}));
  ws["!freeze"] = {xSplit:withData ? 2 : 1, ySplit:1};
  const lists = [["Marital Status", PD_OPT.marital],["Blood Type", PD_OPT.blood],["Religion", PD_OPT.religion],["Education Level", PD_OPT.edu],["Divisions", cfg().divisions||[]],["Offices", cfg().offices||[]],["Job Levels", JOBS().map(j => j.name)],["Gender",["F","M"]],["Status",["Active","Resigned"]],["Contract Type",["PKWT","PKWTT","Internship","SPK"]],["HRD Admin",["Yes","No"]]];
  const n = Math.max(...lists.map(l => l[1].length));
  const ws2 = X.utils.aoa_to_sheet([lists.map(l => l[0])].concat(Array.from({length:n}, (_,i) => lists.map(l => l[1][i] || ""))));
  ws2["!cols"] = lists.map(() => ({wch:24}));
  const ws3 = X.utils.aoa_to_sheet([["Column","Required","How to fill"]].concat(cols.map(c => [c[1], c[2] ? "Yes" : "No", c[3]])).concat([[],["Notes"],
    ["• Keep the header row as it is. One employee per row; delete the example rows."],["• Dates: DD/MM/YYYY or real Excel dates."],
    ["• Division, Office and Job Level must match the 'Allowed values' sheet (HRD can add new values in Settings → Organization, or tick 'Add new values' when importing)."],
    ["• New employees get their Employee ID from the system. To update employees, use “Export current employees” (it has the Employee ID column) or write the exact Full Name: a name that matches one employee updates that employee. Only filled cells are changed."],["• Supervisor: write the full name of the direct supervisor — someone already in the HRM or a row in this file."],
    ["• The personal data columns (Marital Status … Education GPA) are optional and can be filled in later. Only HRD and the employee see them in the HRM — keep this file private. KTP / passport scans are uploaded on the profile (Personal Data)."],
    ["• New employees get leave quota from Settings → Leave Types. Fill the balance columns to set a specific number of days instead."]]));
  ws3["!cols"] = [{wch:26},{wch:10},{wch:70}];
  const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, "Employees"); X.utils.book_append_sheet(wb, ws2, "Allowed values"); X.utils.book_append_sheet(wb, ws3, "Guide");
  const buf = X.write(wb, {type:"array", bookType:"xlsx"});
  await download(withData ? `${company().name}_Employees_${today()}.xlsx` : `${company().name}_Employee_Import_Template.xlsx`, new Uint8Array(buf));
}
async function readEmpFile(file){
  S.ui.empImp = {loading:true, file:file.name}; render();
  try {
    const X = await loadXLSX(), wb = X.read(await file.arrayBuffer(), {type:"array", raw:false, cellDates:false});
    const name = wb.SheetNames.find(n => /employ|karyawan/i.test(n)) || wb.SheetNames[0];
    const rows = X.utils.sheet_to_json(wb.Sheets[name], {header:1, raw:true, defval:""});
    let hi = rows.findIndex(r => r.some(c => hkey(c) === "fullname") && r.some(c => ["position","joindate","employeeid"].includes(hkey(c))));
    if(hi < 0) throw new Error("header");
    const cols = {}; rows[hi].forEach((h,i) => { const t = TPL.find(c => hkey(c[1]) === hkey(h)) || (hkey(h) === "supervisoremployeeid" ? TPL.find(c => c[0] === "supervisorNo") : null); if(t) cols[t[0]] = i; });
    S.ui.empImp = {file:file.name, rows:rows.slice(hi+1).map((r,i) => ({line:hi+i+2, r})).filter(x => x.r.some(c => String(c).trim() !== "")), cols, addNew:false};
  } catch(err){ S.ui.empImp = {error: err?.message === "header" ? "Couldn't find the template header row (Employee ID, Full Name, …). Use the template from “Download template”." : err?.message === "load" ? "The spreadsheet tool couldn't load. Check your connection and try again." : "This file couldn't be read. Upload the .xlsx template."}; }
  render();
}
function validateImport(){
  const I = S.ui.empImp, C = I.cols, out = [], seen = new Map();
  const lists = {division:cfg().divisions||[], office:cfg().offices||[], jobLevel:JOBS().map(j => j.name)};
  const adds = {division:new Set(), office:new Set(), jobLevel:new Set()};
  const g = (r, k) => C[k] == null ? "" : r[C[k]];
  const fileNos = new Set(I.rows.map(x => String(g(x.r,"empNo")).trim().toUpperCase()).filter(Boolean));
  /* 4.40: rows without an Employee ID match an existing employee by exact full name, otherwise get a new ID from the system;
     the Supervisor column takes a full name (an Employee ID still works) */
  const nk = v => String(v ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  const byName = n => { const all = E().filter(x => nk(x.name) === nk(n)), act = all.filter(x => x.status !== "Resigned"); return act.length ? act : all; };
  const coOfRow = r => { const cv = String(g(r,"company") ?? "").trim().toLowerCase(); return cv ? COS().find(c => [c.code, c.name, c.id].some(x => String(x).toLowerCase() === cv))?.id || "" : ""; };
  const taken = new Set([...fileNos]), noOf = new Map(), fileByName = new Map();
  for(const {line, r} of I.rows){ let no = String(g(r,"empNo") ?? "").trim(); const nm = String(g(r,"name") ?? "").trim();
    if(!no && nm){ const m = byName(nm); if(m.length === 1) no = m[0].empNo || ""; else if(!m.length){ no = nextEmpNo(coOfRow(r), [...taken], "EMP-"); taken.add(no.toUpperCase()); } }
    noOf.set(line, no); if(nm && no){ const k = nk(nm); fileByName.set(k, fileByName.has(k) && fileByName.get(k) !== no.toUpperCase() ? "?" : no.toUpperCase()); } }
  const supNo = v => { const u = String(v).trim().toUpperCase(); if(fileNos.has(u) || empByNo(u)) return u;
    const f = fileByName.get(nk(v)); if(f) return f === "?" ? "?" : f; const m = byName(v); return m.length === 1 ? String(m[0].empNo || "").toUpperCase() || "" : m.length ? "?" : ""; };
  for(const {line, r} of I.rows){
    const o = {line, errors:[], warnings:[]}, str = k => String(g(r,k) ?? "").trim();
    { const cv = str("company"); if(cv){ const co = COS().find(c => [c.code, c.name, c.id].some(x => String(x).toLowerCase() === cv.toLowerCase())); if(co) o.companyId = co.id; else o.errors.push(`Unknown company “${cv}” — use ${COS().map(c => c.code).join(", ")}`); } }
    o.empNo = str("empNo"); o.name = str("name"); o.nickname = str("nickname"); o.email = str("email"); o.phone = str("phone"); o.attName = str("attName"); o.position = str("position"); o.cno = str("cno"); o.supervisorNo = str("supervisorNo");
    if(!o.empNo){ const m = o.name ? byName(o.name) : []; if(m.length > 1) o.errors.push(`More than one employee is called “${o.name}” — fill the Employee ID (from “Export current employees”)`); o.empNo = noOf.get(line) || ""; o.autoNo = !m.length && !!o.empNo; if(o.autoNo && fileByName.get(nk(o.name)) === "?") o.errors.push(`“${o.name}” appears more than once in this file — use distinct full names`); }
    const key = o.empNo.toUpperCase();
    o.existing = key ? empByNo(key) : null;
    if(o.supervisorNo){ const sv = o.supervisorNo, sn = supNo(sv); if(sn === "?"){ o.warnings.push(`More than one person is called “${sv}” — supervisor left empty`); o.supervisorNo = ""; } else if(!sn){ o.warnings.push(`Supervisor “${sv}” not found — left empty`); o.supervisorNo = ""; } else o.supervisorNo = sn; }
    for(const [k,l,req] of TPL) if(req && !str(k) && (!o.existing || k === "empNo")) o.errors.push(`${l} is empty`);
    if(key){ if(seen.has(key)) o.errors.push(`${o.autoNo || !str("empNo") ? "Same employee (Full Name)" : "Employee ID"} repeats row ${seen.get(key)}`); else seen.set(key, line); }
    const gv = str("gender").toLowerCase(); o.gender = /^(f|female|p|perempuan|wanita|w)$/.test(gv) ? "F" : /^(m|male|l|laki.?laki|pria)$/.test(gv) ? "M" : ""; if(gv && !o.gender) o.warnings.push(`Gender “${str("gender")}” not recognised`);
    for(const k of ["birthDate","joinDate","cstart","cend"]){ const v = g(r,k); o[k] = v === "" ? "" : parseDateVal(v, true); if(v !== "" && !o[k]) (k === "joinDate" ? o.errors : o.warnings).push(`${TPL.find(c => c[0]===k)[1]} “${v}” isn't a valid date`); }
    for(const k of ["division","office","jobLevel"]){ const v = str(k); if(!v) continue; const c = canon(lists[k], v); if(c) o[k] = c; else if(I.addNew){ o[k] = v; adds[k].add(v); o.warnings.push(`New ${TPL.find(t => t[0]===k)[1].toLowerCase()} “${v}” will be added`); } else o.errors.push(`${TPL.find(t => t[0]===k)[1]} “${v}” isn't in Settings`); }
    const sv = str("status").toLowerCase(); o.status = {probation:"Active", active:"Active", aktif:"Active", resigned:"Resigned", keluar:"Resigned"}[sv] || ""; if(sv && !o.status) o.warnings.push(`Status “${str("status")}” not recognised`);
    const cv = str("ctype").toLowerCase(); o.ctype = {probation:"Probation", percobaan:"Probation", pkwt:"PKWT", contract:"PKWT", kontrak:"PKWT", pkwtt:"PKWTT", permanent:"PKWTT", tetap:"PKWTT", internship:"Internship", intern:"Internship", magang:"Internship", spk:"SPK"}[cv] || ""; if(cv && !o.ctype) o.warnings.push(`Contract type “${str("ctype")}” not recognised`);
    const hv = str("hrAdmin").toLowerCase(); o.hrAdmin = hv === "" ? null : /^(y|yes|ya|true|1)$/.test(hv);
    if(o.hrAdmin != null && !realAdmin()){ if(o.hrAdmin) o.warnings.push("HRD access can only be granted by Admin — ignored"); o.hrAdmin = null; }
    if(o.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o.email)) o.warnings.push("Email looks invalid");
    if(o.supervisorNo && o.supervisorNo.toUpperCase() === key) o.errors.push("Employee can't be their own supervisor");
    o.pd = {}; for(const [k, l] of PD_TPL){ let v = str("pd:" + k); if(!v) continue;
      const t = PD.flatMap(x => x[2]).find(f => f[0] === k)?.[2] || "";
      if(t.startsWith("sel:")){ const c = canon(PD_OPT[t.slice(4)], v); if(!c){ o.warnings.push(`${l} “${v}” not recognised — ignored`); continue; } v = c; }
      if(k === "ktpNo"){ v = v.replace(/\s/g, ""); if(!/^\d{16}$/.test(v)){ o.warnings.push(`KTP No. “${v}” isn't 16 digits — ignored`); continue; } }
      if(k === "eduGpa"){ v = v.replace(",", "."); if(!/^\d(\.\d{1,2})?$/.test(v) || Number(v) > 4){ o.warnings.push(`GPA “${v}” ignored`); continue; } }
      if(k === "personalEmail" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ o.warnings.push("Personal email looks invalid — ignored"); continue; }
      o.pd[k] = v; }
    o.q = {}; for(const t of ["annual","sick"]){ const v = String(g(r,"q:"+t) ?? "").trim(); if(v === "") continue; const n = Number(v.replace(",", ".")); if(isNaN(n) || n < 0) o.warnings.push(`${LT()[t]?.name} balance “${v}” ignored`); else o.q[t] = n; }
    if(!o.existing){
      o.ctype = o.ctype || "PKWT"; o.cstart = o.cstart || o.joinDate;
      if(o.ctype !== "PKWTT" && !o.cend && o.cstart){ o.cend = addDays(o.cstart, ctDays(o.ctype)); o.warnings.push(`Contract end set to ${fmt(o.cend)}`); }
      o.status = o.status || "Active";
    }
    if(o.cend && o.cstart && o.cend < o.cstart) o.errors.push("Contract end is before contract start");
    o.action = o.existing ? "update" : "new";
    out.push(o);
  }
  return {rows:out, adds};
}
function importPanel(){
  const I = S.ui.empImp, close = `<button class="ib plain" type="button" data-act="emp-imp-close" aria-label="Close import">${ic("x")}</button>`;
  const tools = `<div class="row"><button class="btn" type="button" data-act="emp-tpl">${ic("download")}Download template</button><button class="btn" type="button" data-act="emp-export">${ic("download")}Export current employees</button></div>`;
  if(!I || I.error || I.start) return `<section class="card"><div class="card-h"><span class="tile c1">${ic("upload")}</span><h2>Import employees</h2>${close}</div><div class="card-b stack">
    <ol class="steps"><li><b>Download the template.</b> It contains the exact columns, an “Allowed values” sheet with your offices, divisions and job levels, and a guide.</li>
      <li><b>Fill one employee per row</b> and save as .xlsx. To bulk-update, export current employees, edit and re-upload.</li><li><b>Upload it here</b> and review the check before importing.</li></ol>
    ${tools}
    <label class="drop" id="emp-drop"><input type="file" id="emp-file" accept=".xlsx,.xls,.csv"><span class="tile c1">${ic("upload")}</span><b>Drop the filled template here or click to choose</b><span class="small muted">.xlsx, .xls or .csv</span></label>
    ${I?.error ? `<ul class="errs"><li>${esc(I.error)}</li></ul>` : ""}</div></section>`;
  if(I.loading) return `<section class="card"><div class="empty"><b>Reading ${esc(I.file)}…</b>Checking every row.</div></section>`;
  const V = validateImport(), ok = V.rows.filter(r => !r.errors.length), nNew = ok.filter(r => r.action === "new").length, nUpd = ok.length - nNew, bad = V.rows.length - ok.length;
  const missing = TPL.filter(c => c[2] && I.cols[c[0]] == null).map(c => c[1]);
  return `<section class="card"><div class="card-h"><span class="tile c1">${ic("doc")}</span><h2>${esc(I.file)}<br><span class="small muted" style="font-family:var(--f-body);font-weight:500">${V.rows.length} rows checked</span></h2>${close}</div>
    <div class="card-b stack">
      ${missing.length ? `<ul class="errs"><li>Required columns missing from the file: ${missing.map(esc).join(", ")}. Use the latest template.</li></ul>` : ""}
      <div class="grid kpis k4">${kpi("New employees", nNew, "will be created")}${kpi("Updates", nUpd, "existing Employee IDs")}${kpi("Rows with errors", bad, "will be skipped", bad ? "warn" : "")}${kpi("Warnings", V.rows.reduce((s,r) => s + r.warnings.length, 0), "imported with defaults")}</div>
      <label class="chk"><input type="checkbox" id="emp-addnew" ${I.addNew?"checked":""} ${isAdmin()?"":"disabled"}><span>Add new offices, divisions and job levels found in the file to Settings${isAdmin() ? "" : " (Admin only — ask Admin to add them in Settings → Organization)"}</span></label>
      <div class="tw" style="border:1px solid var(--line);border-radius:10px;max-height:420px;overflow:auto"><table class="t"><thead><tr><th>Row</th><th>Employee</th><th>Action</th><th>Division · Office</th><th>Job level</th><th>Check</th></tr></thead><tbody>
        ${V.rows.map(r => `<tr><td class="num">${r.line}</td><td><b style="font-weight:600">${esc(r.name||"—")}</b><br><span class="small muted">${esc(r.empNo||"no ID")}${r.autoNo ? " (new)" : ""} · ${esc(r.position||"")}</span></td>
          <td>${r.errors.length ? `<span class="pill p-rejected">Skip</span>` : r.action === "new" ? `<span class="pill p-approved">New</span>` : `<span class="pill p-info">Update</span>`}</td>
          <td>${esc(r.division||"—")} · ${esc(r.office||"—")}</td><td>${esc(r.jobLevel||"—")}</td>
          <td style="white-space:normal;min-width:240px">${r.errors.map(x => `<div class="down small">• ${esc(x)}</div>`).join("")}${r.warnings.map(x => `<div class="small" style="color:var(--warn)">• ${esc(x)}</div>`).join("")}${!r.errors.length && !r.warnings.length ? `<span class="small up">Ready</span>` : ""}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="row end"><button class="btn" type="button" data-act="emp-imp-reset">Choose another file</button><button class="btn pri" type="button" data-act="emp-imp-run" ${ok.length && !missing.length ? "" : "disabled"}>${ic("check")}Import ${ok.length} employee${ok.length===1?"":"s"}</button></div>
    </div></section>`;
}
async function runImport(){
  const I = S.ui.empImp, V = validateImport(), rows = V.rows.filter(r => !r.errors.length); if(!rows.length) return;
  const now = today(), ids = new Map(E().map(e => [(e.empNo||"").toUpperCase(), e.id]));
  for(const r of rows) if(r.action === "new") ids.set(r.empNo.toUpperCase(), uid("e"));
  const c = clone(cfg()); let cfgChanged = false;
  for(const [k, set] of Object.entries(V.adds)) for(const v of set){ cfgChanged = true; if(k === "jobLevel") c.jobLevels = (c.jobLevels||[]).concat([{name:v, access:"staff"}]); else { const key = {dept:"departments", division:"divisions", office:"offices"}[k]; c[key] = (c[key]||[]).concat([v]); } }
  if(cfgChanged) S.config = c;
  const docs = [];
  for(const r of rows){
    const supId = r.supervisorNo ? ids.get(r.supervisorNo.toUpperCase()) || null : undefined;
    if(r.action === "new"){
      const e = {id:ids.get(r.empNo.toUpperCase()), companyId:r.companyId || "", empNo:r.empNo, name:r.name, nickname:r.nickname || "", email:r.email, phone:r.phone, attName:r.attName || "", gender:r.gender, birthDate:r.birthDate||"", position:r.position, division:r.division, office:r.office,
        jobLevel:r.jobLevel, supervisorId:supId || null, joinDate:r.joinDate, status:r.status, exitDate:"", exitReason:"", notes:[], contracts:[], quotaLog:[]};
      e.role = roleFor(e.jobLevel, !!r.hrAdmin);
      const ct = {type:r.ctype, no:r.cno, start:r.cstart, end:r.ctype === "PKWTT" ? null : (r.cend || null)}; e.contract = ct; e.contracts = [ct];
      const grants = grantDefaults(e, r.ctype); for(const t of Object.keys(r.q)) grants[t] = r.q[t];
      e.quotaLog = grantEntries(grants, `Opening balance — imported from ${I.file}`, now);
      e.notes = [{id:uid("n"), date:now, kind:"Note", by:S.me, text:`Employee record imported from ${I.file}.`}];
      docs.push(e);
    } else {
      const e = clone(r.existing);
      for(const k of ["companyId","name","nickname","email","phone","attName","gender","birthDate","position","division","office","jobLevel","joinDate","status"]) if(r[k]) e[k] = r[k];
      if(supId !== undefined) e.supervisorId = supId;
      e.role = roleFor(e.jobLevel, r.hrAdmin == null ? e.role === "hrd" : r.hrAdmin);
      if(r.ctype && r.cstart && (r.ctype !== e.contract?.type || r.cstart !== e.contract?.start)){
        const ct = {type:r.ctype, no:r.cno, start:r.cstart, end:r.ctype === "PKWTT" ? null : (r.cend || null)}; e.contract = ct; e.contracts = (e.contracts||[]).concat([ct]);
      } else if(e.contract && (r.cend || r.cno)){ e.contract = Object.assign({}, e.contract, r.cend ? {end:r.cend} : {}, r.cno ? {no:r.cno} : {}); e.contracts = (e.contracts||[]).map(x => x.start === e.contract.start && x.type === e.contract.type ? e.contract : x); }
      for(const [t, v] of Object.entries(r.q)){ const d = v - balance(e.id, t).avail; if(d) e.quotaLog = (e.quotaLog||[]).concat([{id:uid("g"), date:now, type:t, delta:d, reason:`Balance set to ${v} — imported from ${I.file}`, by:S.me}]); }
      docs.push(e);
    }
  }
  const pds = rows.filter(r => Object.keys(r.pd || {}).length).map(r => { const id = r.action === "new" ? ids.get(r.empNo.toUpperCase()) : r.existing.id;
    return Object.assign({id, empId:id}, personalOf(id) || {}, r.pd, {updatedAt:new Date().toISOString(), updatedBy:S.me}); });
  const ok = await run(async () => { if(cfgChanged) await store.config(c); for(const d of docs) await store.put("employees", d); for(const d of pds) await store.put("personal", d); audit("employees_imported", I.file, `${rows.filter(r => r.action === "new").length} new, ${rows.filter(r => r.action === "update").length} updated`); },
    `Imported ${rows.filter(r => r.action === "new").length} new and updated ${rows.filter(r => r.action === "update").length} employee(s).`);
  if(ok){ S.ui.empImp = null; S.ui.empImpOpen = false; render();
    if(autoInvite()) inviteMany(docs.filter(d => !d.invitedAt).map(d => d.id)); }
}

/* ---------- announcements ---------- */
const ANN_CATS = {general:["General","c1"], policy:["Policy","c4"], event:["Event","c5"], holiday:["Holiday","c2"], urgent:["Urgent","c6"]};
/* a.companies: [] = all of ONEderland Enterprise, else only those PTs */
const annForMe = a => !(a.companies||[]).length || (a.companies||[]).includes(me()?.companyId);
const annAud = a => (a.companies||[]).length ? a.companies.map(id => coById(id)?.code || id).join(" · ") : "All ONEderland Enterprise";
const annRecipients = cos => activeE().filter(e => !cos.length || cos.includes(e.companyId));
const annVisible = () => S.D.announcements.filter(a => isHR() || (annForMe(a) && (!a.publishAt || a.publishAt <= today()) && (!a.expires || a.expires >= today())))
  .sort((a,b) => (b.pinned?1:0) - (a.pinned?1:0) || (b.publishAt||b.createdAt).localeCompare(a.publishAt||a.createdAt));
const annIsRead = a => !!a && ((a.readBy||[]).includes(S.me) || (dbOn() && !S.preview && !!S.R.rd.find(d => d.id === S.uid)?.ann?.[a.id]));
const annReaders = a => { const s = new Set((a.readBy||[]).filter(id => emp(id) && emp(id).status !== "Resigned")); for(const d of S.R.rd) if(d.ann?.[a.id]){ const e = S.R.employees.find(x => x.userId === d.id); if(e && e.status !== "Resigned") s.add(e.id); } return s.size; };
const annUnread = () => annVisible().filter(a => !annIsRead(a) && (!a.publishAt || a.publishAt <= today()) && (!a.expires || a.expires >= today()));
const annCat = a => ANN_CATS[a.category] || ANN_CATS.general;
function annWidget(limit = 3){
  const list = annVisible().filter(a => (!a.expires || a.expires >= today()) && (!a.publishAt || a.publishAt <= today())).slice(0, limit), un = annUnread().length;
  return card("Announcements", "mega", "c3", list.length ? `<div class="list">${list.map(a => { const [cl, cc] = annCat(a), unread = !annIsRead(a);
      return `<button class="li res ann-row ${unread?"unread":""}" type="button" data-act="ann-open" data-id="${a.id}" style="border-top:1px solid var(--line);align-items:flex-start">
        <span class="tile ${cc}" style="width:36px;height:36px;border-radius:10px">${ic(a.pinned?"pin":"mega")}</span>
        <span class="grow" style="min-width:0"><span class="row" style="gap:6px"><b style="font-weight:600">${esc(a.title)}</b>${unread?`<span class="pill p-info">New</span>`:""}</span>
        <span class="small muted" style="display:block">${cl} · ${fmt((a.publishAt||a.createdAt||"").slice(0,10))} · ${esc(nm(a.authorId))}</span>
        <span class="small clamp">${esc(a.body)}</span></span></button>`; }).join("")}</div>`
    : `<div class="empty">No announcements right now.</div>`,
    `${un ? `<span class="badge">${un} new</span>` : ""}<button class="btn link" type="button" data-act="go" data-v="announcements">All ${ic("right")}</button>`);
}
function vAnnouncements(){
  const cat = S.ui.annCat || "all", all = annVisible(), list = all.filter(a => cat === "all" || a.category === cat), t = today(), staff = activeE().length;
  return `<div class="page-h"><div><h1>Announcements</h1><p>${isHR() ? "Share news, policies and events with every employee. Each announcement also sends an in-app notification." : "News, policies and events from HR for everyone at ONEderland."}</p></div>
    <div class="row">${annUnread().length ? `<button class="btn" type="button" data-act="ann-readall">${ic("check")}Mark all as read</button>` : ""}${isHR() ? `<button class="btn pri" type="button" data-act="ann-new">${ic("plus")}New announcement</button>` : ""}</div></div>
  <div class="seg" role="group" aria-label="Category"><button type="button" data-act="ann-cat" data-v="all" aria-pressed="${cat==="all"}">All <span class="muted">${all.length}</span></button>${Object.entries(ANN_CATS).map(([k,[l]]) => `<button type="button" data-act="ann-cat" data-v="${k}" aria-pressed="${cat===k}">${l}</button>`).join("")}</div>
  ${list.length ? list.map(a => { const [cl, cc] = annCat(a), unread = !annIsRead(a), open = S.ui["ann-"+a.id] || unread;
    const sched = a.publishAt && a.publishAt > t, exp = a.expires && a.expires < t, reads = annReaders(a);
    return `<article class="card ann ${a.pinned?"pinned":""}" id="ann-${a.id}"><div class="card-h" style="align-items:flex-start">
      <span class="tile ${cc}">${ic(a.category==="event"?"cal":a.category==="policy"?"doc":a.category==="urgent"?"alert":"mega")}</span>
      <div style="flex:1;min-width:0"><div class="row" style="gap:6px;margin-bottom:4px"><span class="tag">${cl}</span>${isHR() || (a.companies||[]).length ? `<span class="tag">${esc(annAud(a))}</span>` : ""}${a.pinned?`<span class="tag">${ic("pin")}Pinned</span>`:""}${unread?`<span class="pill p-info">New</span>`:""}${sched?`<span class="pill p-pending">Scheduled ${fmt(a.publishAt)}</span>`:""}${exp?`<span class="pill p-cancelled">Expired</span>`:""}</div>
        <h2>${esc(a.title)}</h2><span class="small muted">${esc(nm(a.authorId))} · ${fmt((a.publishAt||a.createdAt||"").slice(0,10))}${a.expires?` · visible until ${fmt(a.expires)}`:""}${a.updatedAt && a.updatedAt !== a.createdAt ? " · edited" : ""}</span></div>
      ${isHR() ? `<div class="row" style="gap:4px"><button class="ib plain" type="button" data-act="ann-pin" data-id="${a.id}" aria-label="${a.pinned?"Unpin":"Pin"}" title="${a.pinned?"Unpin":"Pin to top"}">${ic("pin")}</button><button class="ib plain" type="button" data-act="ann-edit" data-id="${a.id}" aria-label="Edit">${ic("edit")}</button><button class="ib plain" type="button" data-act="ann-del" data-id="${a.id}" aria-label="Delete">${ic("trash")}</button></div>` : ""}</div>
      <div class="card-b"><p class="ann-body ${open?"":"clamp"}">${esc(a.body)}</p>
        <div class="row" style="justify-content:space-between;margin-top:12px">${!open || unread ? `<button class="btn link" type="button" data-act="ann-open" data-id="${a.id}">${unread ? "Mark as read" : "Read more"}</button>` : `<span></span>`}
        ${isMgmt() ? `<span class="small muted">Read by ${reads} of ${annRecipients(a.companies||[]).length} employees</span>` : ""}</div></div></article>`; }).join("")
    : `<section class="card"><div class="empty"><b>No announcements</b>${isHR() ? "Post the first one to share news with everyone." : "HR announcements will appear here."}</div></section>`}`;
}
function mAnn(){
  const a = S.modal.id ? S.D.announcements.find(x => x.id === S.modal.id) : null, k = "ann-" + (a?.id || "new");
  return `<form data-draft="${k}" data-submit="ann" novalidate><div class="md-h"><span class="tile c3">${ic("mega")}</span><h2>${a ? "Edit announcement" : "New announcement"}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields">
    <label class="f full"><span>Title</span><input type="text" name="title" maxlength="140" value="${esc(dv(k,"title",a?.title||""))}" placeholder="e.g. Office closed for Nyepi Day"></label>
    <label class="f"><span>Category</span><select name="category">${Object.entries(ANN_CATS).map(([v,[l]]) => `<option value="${v}" ${dv(k,"category",a?.category||"general")===v?"selected":""}>${l}</option>`).join("")}</select></label>
    <label class="f"><span>Publish on</span><input type="date" name="publishAt" value="${esc(dv(k,"publishAt",a?.publishAt||today()))}"></label>
    <label class="f"><span>Visible until <span class="muted" style="font-weight:400">(optional)</span></span><input type="date" name="expires" value="${esc(dv(k,"expires",a?.expires||""))}"></label>
    <label class="f full"><span>Message</span><textarea name="body" rows="8" placeholder="Write the details staff need to know.">${esc(dv(k,"body",a?.body||""))}</textarea></label></div>
    ${(() => { const all = dv(k,"audAll", !(a?.companies||[]).length), sel = COS().filter(c => dv(k,"aud:"+c.id, (a?.companies||[]).includes(c.id))).map(c => c.id), n = annRecipients(all ? [] : sel).length;
      return `<div class="stack" style="gap:8px"><h3 class="sub" style="margin:0">Who sees it</h3>
        <label class="chk"><input type="checkbox" name="audAll" data-rerender="1" ${all?"checked":""}><span><b>All of ONEderland Enterprise</b> <span class="muted">· every PT</span></span></label>
        ${all ? "" : COS().map(c => `<label class="chk"><input type="checkbox" name="aud:${c.id}" data-rerender="1" ${sel.includes(c.id)?"checked":""}><span>${esc(c.name)} <span class="muted">· ${activeE().filter(e => e.companyId === c.id).length} people</span></span></label>`).join("")}
        <label class="chk"><input type="checkbox" name="pinned" ${dv(k,"pinned",!!a?.pinned)?"checked":""}><span>Pin to the top of Announcements and dashboards</span></label>
        <label class="chk"><input type="checkbox" name="notify" ${dv(k,"notify",!a)?"checked":""}><span>Send an in-app notification to ${all ? "all " : ""}${n} employee${n === 1 ? "" : "s"}${a ? " about this update" : ""}</span></label></div>`; })()}
    ${S.ui.annErr ? `<ul class="errs"><li>${esc(S.ui.annErr)}</li></ul>` : ""}</div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">${ic("mega")}${a ? "Save changes" : "Publish"}</button></div></form>`;
}
async function saveAnn(){
  if(!isHR()) return;
  const a0 = S.modal.id ? S.D.announcements.find(x => x.id === S.modal.id) : null, k = "ann-" + (a0?.id || "new"), now = new Date().toISOString();
  const a = a0 ? clone(a0) : {id:uid("a"), authorId:S.me, createdAt:now, readBy:[S.me]};
  a.title = (dv(k,"title",a0?.title||"")||"").trim(); a.body = (dv(k,"body",a0?.body||"")||"").trim(); a.category = dv(k,"category",a0?.category||"general");
  a.publishAt = dv(k,"publishAt",a0?.publishAt||today()) || today(); a.expires = dv(k,"expires",a0?.expires||"") || ""; a.pinned = !!dv(k,"pinned",!!a0?.pinned); a.updatedAt = now;
  if(!a.title || !a.body){ S.ui.annErr = "Add a title and a message."; renderModal(); return; }
  a.companies = dv(k,"audAll", !(a0?.companies||[]).length) ? [] : COS().filter(c => dv(k,"aud:"+c.id, (a0?.companies||[]).includes(c.id))).map(c => c.id);
  if(!dv(k,"audAll", !(a0?.companies||[]).length) && !a.companies.length){ S.ui.annErr = "Choose at least one PT, or tick “All of ONEderland Enterprise”."; renderModal(); return; }
  const to = annRecipients(a.companies);
  if(a.expires && a.expires < a.publishAt){ S.ui.annErr = "“Visible until” must be on or after the publish date."; renderModal(); return; }
  const send = dv(k,"notify",!a0);
  S.ui.annErr = ""; S.modal = null; delete S.drafts[k];
  await run(async () => {
    await store.put("announcements", a); audit(a0 ? "announcement_updated" : "announcement_published", a.title, "");
    if(send) for(const e of to) if(e.id !== S.me) await notify(e.id, `${a0 ? "Updated" : "New"} announcement: ${a.title}`, `${annCat(a)[0]} · from ${nm(S.me)}`, "announcements", a.id, "announcement",
      {subject:`${a0 ? "Updated announcement" : "Announcement"}: ${a.title}`, heading:a.title, intro:`${a0 ? "An announcement was updated" : "New announcement"} from ${nm(S.me)} · ${annCat(a)[0]}${a.expires ? ` · visible until ${fmt(a.expires)}` : ""}.`, quote:String(a.body || "").slice(0, 1800), cta:{label:"Read in HRM", go:"announcements", ref:a.id}});
  }, a0 ? "Announcement updated." : send ? `Announcement published to ${to.length} employees (${annAud(a)}).` : "Announcement published.");
  go("announcements");
}
async function markAnnRead(ids){
  const list = S.D.announcements.filter(a => ids.includes(a.id) && !annIsRead(a));
  if(!list.length || S.preview) return;
  if(!dbOn()){ for(const a of list) a.readBy = (a.readBy||[]).concat([S.me]); render(); return; }
  const cur = S.R.rd.find(d => d.id === S.uid), ann = Object.assign({}, cur?.ann || {});
  for(const a of list) ann[a.id] = new Date().toISOString();
  try { await withRetry(() => S.db.doc("rd/" + S.uid).set({ann, at:new Date().toISOString()})); } catch(e){ console.warn(e); }
}

/* ---------- recruitment ---------- */
const posCands = p => S.D.candidates.filter(c => c.positionId === p.id);
const posHired = p => posCands(p).filter(c => c.stage === "hired").length;
function vRecruitment(){
  const on = S.ui.stage || "int1", fp = S.ui.recPos || "", posF = c => !fp || c.positionId === fp;
  const cands = S.D.candidates.filter(posF), rej = cands.filter(c => c.stage === "rejected");
  const pos = [...S.D.positions].sort((a,b) => (a.status === "open" ? 0 : a.status === "hold" ? 1 : 2) - (b.status === "open" ? 0 : b.status === "hold" ? 1 : 2) || (b.openedAt||"").localeCompare(a.openedAt||""));
  const posTable = `<section class="card"><div class="card-h"><span class="tile c5">${ic("brief")}</span><h2>Open positions</h2><span class="tag">${S.D.positions.filter(p => p.status === "open").length} open</span><span style="flex:1"></span>${isHR() ? `<button class="btn sm" type="button" data-act="pos-new">${ic("plus")}Add position</button>` : ""}</div>
    ${pos.length ? `<div class="tw"><table class="t rt"><thead><tr><th>Position</th><th>Division · Office</th><th class="r">Needed</th><th class="r">Applicants</th><th class="r">In process</th><th class="r">Hired</th><th>Status</th><th>Opened</th><th></th></tr></thead><tbody>${pos.map(p => { const st = POS_STATUS[p.status] || POS_STATUS.open, inP = posCands(p).filter(c => ACTIVE_STAGES.includes(c.stage)).length, h = posHired(p);
      return `<tr><td data-l="Position"><b style="font-weight:600">${esc(p.title)}</b>${p.jdLink ? ` <a class="small" href="${esc(p.jdLink)}" target="_blank" rel="noopener noreferrer">Job description ↗</a>` : ""}</td><td data-l="Division">${esc(divOf(p)||"—")}${p.office ? ` · ${esc(p.office)}` : ""}</td>
        <td data-l="Needed" class="r num">${Number(p.headcount)||1}</td><td data-l="Applicants" class="r num"><b style="font-weight:600">${Number(p.applicants)||0}</b>${isHR() && p.status !== "closed" ? ` <button class="btn sm" type="button" data-act="pos-app" data-id="${p.id}" title="One more applicant">+1</button>` : ""}</td>
        <td data-l="In process" class="r num"><button class="btn link" type="button" data-act="rec-pos" data-v="${p.id}">${inP}</button></td><td data-l="Hired" class="r num">${h} / ${Number(p.headcount)||1}</td>
        <td data-l="Status"><span class="pill ${h >= (Number(p.headcount)||1) && p.status === "open" ? "p-info" : st[1]}">${h >= (Number(p.headcount)||1) && p.status === "open" ? "Filled — close it?" : st[0]}</span></td><td data-l="Opened" class="nw">${fmt(p.openedAt)}</td>
        <td class="r">${isHR() ? `<button class="btn link" type="button" data-act="pos-open" data-id="${p.id}">Edit</button>` : ""}</td></tr>`; }).join("")}</tbody></table></div>`
      : `<div class="empty">No positions yet. Add the roles you're hiring for so every HR member sees them and the number of applicants.</div>`}</section>`;
  return `<div class="page-h"><div><h1>Recruitment</h1><p>Open positions with the number of applicants, and the candidates who passed the first interview — from Interview 1 to Hired. Hiring a candidate creates their employee record, contract and onboarding history.</p></div>
    ${isHR() ? `<button class="btn pri" type="button" data-act="cand-new">${ic("plus")}Add candidate</button>` : ""}</div>
  ${posTable}
  <div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><h2 style="margin:0;font-size:1.05rem">Candidates</h2><span class="small muted">Only add applicants who passed Interview 1 — the others are just counted on the position.${isHR() ? " Drag a card to move it to the next stage." : ""}</span><span style="flex:1"></span>
    <select id="rec-pos" aria-label="Filter by position" style="width:auto;max-width:280px"><option value="">All positions</option>${S.D.positions.map(p => `<option value="${p.id}" ${fp===p.id?"selected":""}>${esc(p.title)}</option>`).join("")}</select></div>
  <div class="seg kseg" role="group" aria-label="Stage">${STAGES.map(([k,l]) => `<button type="button" data-act="stage" data-v="${k}" data-drop="${k}" aria-pressed="${on===k}">${l} <span class="muted">${cands.filter(c => c.stage===k).length}</span></button>`).join("")}</div>
  <div class="kan">${STAGES.map(([k,l]) => { const list = cands.filter(c => c.stage === k).sort((a,b) => (b.appliedAt||"").localeCompare(a.appliedAt||""));
    return `<div class="kcol ${on===k?"on":""}" data-drop="${k}"><h3>${l}<span class="badge zero">${list.length}</span></h3>${list.map(c => `<button class="kc" type="button" data-act="cand-open" data-id="${c.id}" ${isHR() && k !== "hired" ? `draggable="true" data-drag="${c.id}"` : ""}>
      <div class="who">${av(c.id,"sm")}<div><b>${esc(c.name)}</b><span>${esc(c.position)}</span></div></div>
      <div class="row" style="gap:6px">${divOf(c) ? `<span class="tag">${esc(divOf(c))}</span>` : ""}<span class="tag">${esc(c.source)}</span>${(c.docs||[]).length ? `<span class="tag">📎 ${c.docs.length}</span>` : ""}</div>
      ${ivOf(c, k).length ? `<div class="ivst">${ivOf(c, k).map(i => { const f = fbOf(c).find(x => x.empId === i.empId && x.stage === k);
        return !f ? `<div class="ivs wait"><b>⏳ Waiting for interview result</b><span>${esc(nm(i.empId))}</span></div>`
          : f.decision === "approve" ? `<div class="ivs ok"><b>✓ Approved — proceed to next stage</b><span>by ${esc(nm(i.empId))}${f.comment ? ` · “${esc(f.comment.slice(0, 70))}${f.comment.length > 70 ? "…" : ""}”` : ""}</span></div>`
          : `<div class="ivs no"><b>✕ Rejected — not recommended</b><span>by ${esc(nm(i.empId))}${f.comment ? ` · “${esc(f.comment.slice(0, 70))}${f.comment.length > 70 ? "…" : ""}”` : ""}</span></div>`; }).join("")}</div>` : ""}
      <span class="small muted">${["int1","int2"].includes(k)&&c.interviewAt?`Interview ${fmt(c.interviewAt)}`:k==="hired"&&c.employeeId?`Joined as ${esc(emp(c.employeeId)?.empNo||"employee")}`:`Applied ${fmt(c.appliedAt)}`}</span></button>`).join("") || `<p class="small muted" style="padding:4px">No candidates.</p>`}</div>`; }).join("")}</div>
  ${isHR() ? `<div class="kdrop" data-drop="rejected">✕ Drag a candidate here if they don't continue</div>` : ""}
  ${rej.length ? `<section class="card"><div class="card-h"><h2>Not continued</h2><span class="tag">${rej.length}</span></div><div class="list">${rej.map(c => { const r = c.rejection || {}; return `<button class="li res" type="button" data-act="cand-open" data-id="${c.id}" style="border-top:1px solid var(--line)"><div class="who">${av(c.id,"sm")}<div><b>${esc(c.name)}</b><span>${esc(c.position)}${r.from ? ` · stopped at ${esc(stName(r.from))}` : ""}${r.note ? ` · ${esc(r.note)}` : ""}</span></div></div><span style="flex:1"></span><span class="pill p-rejected">${esc(rejName(r.reason))}</span></button>`; }).join("")}</div></section>` : ""}
  ${isHR() ? dropReport(fp) : ""}`;
}
const posBlank = id => ({id, title:"", division:"", office:"", headcount:1, applicants:0, status:"open", openedAt:today(), jdLink:"", notes:""});
/* Drop-off report: where in the pipeline candidates stop and why (filter: period + position) */
function dropReport(fp){
  const per = S.ui.rejPer || "12m", from = per === "all" ? "" : per === "12m" ? addDays(today(), -365) : per + "-01-01", to = per === "all" || per === "12m" ? "9999" : per + "-12-31";
  const ev = rejEvents(S.D.candidates.filter(c => !fp || c.positionId === fp)).filter(e => !from || (e.at >= from && e.at <= to));
  const cols = ACTIVE_STAGES.concat([""]), reasons = [...new Set(ev.map(e => e.reason))].sort((a,b) => ev.filter(e => e.reason === b).length - ev.filter(e => e.reason === a).length);
  const n = (r, st) => ev.filter(e => e.reason === r && (st === "" ? stIdx(e.from) < 0 : e.from === st)).length;
  const atOffer = ev.filter(e => e.from === "offer"), topOffer = [...new Set(atOffer.map(e => e.reason))].map(r => [r, atOffer.filter(e => e.reason === r).length]).sort((a,b) => b[1] - a[1])[0];
  const cand = ev.filter(e => rejSide(e.reason) === "Candidate's choice").length, comp = ev.filter(e => rejSide(e.reason) === "Company's decision").length;
  const years = [...new Set(rejEvents(S.D.candidates).map(e => e.at.slice(0,4)).filter(y => /^\d{4}$/.test(y)))].sort().reverse();
  return `<section class="card"><div class="card-h"><span class="tile c4">${ic("chart")}</span><h2>Why candidates don't continue</h2><span style="flex:1"></span>
      <select id="rej-per" aria-label="Period" style="width:auto"><option value="12m" ${per==="12m"?"selected":""}>Last 12 months</option>${years.map(y => `<option value="${y}" ${per===y?"selected":""}>${y}</option>`).join("")}<option value="all" ${per==="all"?"selected":""}>All time</option></select>
      <button class="btn sm" type="button" data-act="rej-export">${ic("download")}Export</button></div>
    ${ev.length ? `<div class="card-b stack"><div class="row" style="gap:10px;flex-wrap:wrap"><span class="tag">${ev.length} not continued</span><span class="tag">${cand} candidate's choice</span><span class="tag">${comp} company's decision</span>${atOffer.length ? `<span class="pill p-pending">${atOffer.length} dropped at Offer${topOffer ? ` · mostly “${esc(rejName(topOffer[0]))}” (${topOffer[1]})` : ""}</span>` : ""}</div>
      <div class="tw"><table class="t"><thead><tr><th style="min-width:220px">Reason</th><th style="min-width:130px">Side</th>${cols.map(st => `<th class="r">${st ? esc(stName(st)) : "Unknown stage"}</th>`).join("")}<th class="r">Total</th></tr></thead><tbody>
        ${reasons.map(r => `<tr><td>${esc(rejName(r))}</td><td class="small muted">${esc(rejSide(r))}</td>${cols.map(st => { const v = n(r, st); return `<td class="r num" ${st === "offer" && v ? `style="font-weight:700;color:var(--bad)"` : ""}>${v || "·"}</td>`; }).join("")}<td class="r num"><b>${ev.filter(e => e.reason === r).length}</b></td></tr>`).join("")}
        <tr style="border-top:2px solid var(--line)"><td><b>Total</b></td><td></td>${cols.map(st => `<td class="r num"><b>${ev.filter(e => st === "" ? stIdx(e.from) < 0 : e.from === st).length || "·"}</b></td>`).join("")}<td class="r num"><b>${ev.length}</b></td></tr></tbody></table></div>
      <p class="small muted" style="margin:0">Counted when a candidate is marked “Not continued”, by the stage they stopped at. Use Export for the full list with notes.</p></div>`
    : `<div class="empty">No candidates marked “Not continued” in this period.</div>`}</section>`;
}
async function rejExport(){
  let X; try { X = await loadXLSX(); } catch(e){ toast("Couldn't load the Excel tool. Try again."); return; }
  const rows = rejEvents(S.D.candidates).sort((a,b) => b.at.localeCompare(a.at)).map(e => ({"Date":e.at, "Candidate":e.c.name, "Position":e.c.position, "Division":divOf(e.c), "Source":e.c.source, "Applied on":e.c.appliedAt,
    "Stopped at":e.from ? stName(e.from) : "Unknown", "Reason":rejName(e.reason), "Side":rejSide(e.reason), "Details":e.note, "Marked by":e.by ? nm(e.by) : "", "Current stage":stName(e.c.stage)}));
  if(!rows.length){ toast("Nothing to export yet."); return; }
  const wb = X.utils.book_new(), ws = X.utils.json_to_sheet(rows); ws["!cols"] = [10,24,22,18,12,11,16,34,18,50,18,16].map(w => ({wch:w}));
  X.utils.book_append_sheet(wb, ws, "Not continued"); X.writeFile(wb, `Recruitment_not_continued_${today()}.xlsx`); audit("recruitment_export", "Not continued", `${rows.length} rows`);
}
function mCandRej(){
  const c = S.D.candidates.find(x => x.id === S.modal.id); if(!c) return "";
  const k = "rej-" + c.id, ivNo = fbOf(c).some(f => f.decision === "reject"), def = ivNo ? "interviewer" : "";
  return `<form data-draft="${k}" data-submit="noop" novalidate><div class="md-h"><span class="tile c4">${ic("x")}</span><h2>Not continued · ${esc(c.name)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><p class="small muted" style="margin:0">${esc(c.position)} · stopped at <b>${esc(stName(c.stage))}</b>. The reason is kept in the candidate's history and in the drop-off report on the Recruitment page.</p>
    <label class="f"><span>Reason <b style="color:var(--bad)">*</b></span><select name="reason"><option value="">— choose —</option>${CAND_REJ.map(([g, xs]) => `<optgroup label="${esc(g)}">${xs.map(([v, l]) => `<option value="${v}" ${dv(k,"reason",def) === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</optgroup>`).join("")}</select></label>
    <label class="f"><span>Details</span><textarea name="note" placeholder="e.g. Asked IDR 9 jt, budget is 7 jt · Took an offer from another hotel">${esc(dv(k,"note",""))}</textarea></label>
    ${S.ui.rejErr ? `<ul class="errs"><li>${esc(S.ui.rejErr)}</li></ul>` : ""}</div>
  <div class="md-f"><span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="button" data-act="cand-rej-save" data-id="${c.id}">Save · not continued</button></div></form>`;
}
async function moveCand(id, to, why){
  const raw = S.R.candidates.find(x => x.id === id), c = S.D.candidates.find(x => x.id === id); if(!raw || !c || !isHR() || c.stage === to || c.stage === "hired") return;
  if(to === "hired"){ if(c.stage !== "offer"){ toast("Move the candidate to Offer first."); return; } S.ui.empErr = ""; S.modal = {kind:"emp", cand:id}; renderModal(); return; }
  if(to === "rejected" && !why){ S.ui.rejErr = ""; S.modal = {kind:"candrej", id}; renderModal(); return; }
  if(c.stage !== "rejected" && to !== "rejected" && stIdx(to) < stIdx(c.stage)){ toast("Earlier stages are locked — a candidate only moves forward."); return; }
  if(c.stage === "rejected"){ const last = [...(c.history||[])].reverse().find(h => h.to === "rejected"); to = last?.from && stIdx(last.from) >= 0 ? last.from : "int1"; }
  const x = clone(raw), h = {at:new Date().toISOString(), by:S.me, from:c.stage, to};
  if(why){ h.reason = why.reason; h.note = why.note; }
  else if(ACTIVE_STAGES.includes(c.stage)){ const sn = stageNote(c, c.stage); if(sn) h.note = sn; if(c.interviewAt && ["int1","int2"].includes(c.stage)) h.interviewAt = c.interviewAt; }
  if(ACTIVE_STAGES.includes(c.stage)){ x.stageNotes = Object.assign(x.stageNotes ? {} : {[c.stage]:x.notes || ""}, x.stageNotes || {}); if(["int1","int2"].includes(c.stage)) x.interviewAt = ""; }
  if(why) x.rejection = {reason:why.reason, note:why.note, from:c.stage, at:h.at, by:S.me}; else if(c.stage === "rejected") delete x.rejection;
  x.history = (x.history||[]).concat([h]); x.stage = to;
  const ok = await run(async () => { await store.put("candidates", x); audit("candidate_moved", x.name, `${c.stage} → ${to}${why ? ` · ${rejName(why.reason)}` : ""}`); }, `${x.name} → ${stName(to)}.`);
  if(ok && ["int2","bgcheck","offer"].includes(to) && to === "int2" && !ivOf(x, to).length){ S.ui.candErr = ""; S.modal = {kind:"cand", id}; renderModal(); toast("Tick who interviews this candidate in Interview 2."); }
}
function vInterviews(){
  const list = myIv().sort((a,b) => (a.interviewAt||"9").localeCompare(b.interviewAt||"9")), pend = myIvPending(), done = list.filter(c => !pend.includes(c));
  const card = c => { const f = fbOf(c).filter(x => x.empId === S.me).pop();
    return `<button class="li res" type="button" data-act="iv-open" data-id="${c.id}" style="border-top:1px solid var(--line)"><div class="who">${av(c.id,"sm")}<div><b>${esc(c.name)}</b><span>${esc(c.position)} · ${esc(stName(c.stage))}${c.interviewAt ? ` · interview ${fmt(c.interviewAt)}` : ""}</span></div></div>
      <span style="flex:1"></span>${f ? `<span class="pill ${f.decision === "approve" ? "p-approved" : "p-rejected"}">${f.decision === "approve" ? "✓ Approved" : "✕ Rejected"} · ${esc(stName(f.stage))}${(f.edits||[]).length ? " · edited" : ""}</span>${ivStage(c) === f.stage ? `<span class="small muted" style="margin-left:6px">can still be edited</span>` : ""}` : `<span class="pill p-pending">Waiting for your result</span>`}</button>`; };
  return `<div class="page-h"><div><h1>Interviews</h1><p>Candidates HR asked you to interview. Open one to see the CV and documents and the earlier interview results, then approve or reject with a comment.</p></div></div>
    <section class="card"><div class="card-h"><h2>To do</h2><span class="tag">${pend.length}</span></div>${pend.length ? `<div class="list">${pend.map(card).join("")}</div>` : `<div class="empty">Nothing waiting for you.</div>`}</section>
    ${done.length ? `<section class="card"><div class="card-h"><h2>Done</h2><span class="tag">${done.length}</span></div><div class="list">${done.map(card).join("")}</div></section>` : ""}`;
}
function mIv(){
  const c = S.D.candidates.find(x => x.id === S.modal.id); if(!c) return `<div class="md-b"><p>This candidate is no longer available.</p></div><div class="md-f"><button class="btn" type="button" data-act="close">Close</button></div>`;
  const fst = ivStage(c), k = "iv-"+c.id, mine = fst && fbOf(c).find(f => f.empId === S.me && f.stage === fst), canAct = !!fst && ivOf(c, fst).some(i => i.empId === S.me), editing = !mine || S.ui.ivEdit === c.id;
  return `<form data-draft="${k}" data-submit="noop" novalidate><div class="md-h"><span class="tile c5">${ic("brief")}</span><h2>${esc(c.name)}</h2><span class="pill p-info">${esc(stName(c.stage))}</span><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack">${stageBar(c, false)}
    <div class="kv"><div><span>Position</span>${esc(c.position)}</div><div><span>Division</span>${esc(divOf(c)||"—")}</div><div><span>Interview date</span>${c.interviewAt ? fmt(c.interviewAt) : "Ask HR"}</div><div><span>Email</span>${esc(c.email||"—")}</div><div><span>Phone</span>${esc(c.phone||"—")}</div><div><span>Source</span>${esc(c.source||"—")}</div></div>
    <div><h3 class="sub">Documents</h3>${docLinks(c)}</div>
    ${(() => { const ns = STAGES.map(([st]) => [st, stageNote(c, st)]).filter(x => x[1]); return ns.length ? `<div><h3 class="sub">Notes from HR</h3>${ns.map(([st, t]) => `<p style="white-space:pre-wrap;margin:0 0 6px"><span class="muted">${esc(stName(st))}:</span> ${esc(t)}</p>`).join("")}</div>` : ""; })()}
    <div><h3 class="sub">Interview history</h3>${ivTimeline(c)}</div>
    ${canAct && mine && !editing ? `<div class="card" style="border-color:${mine.decision === "approve" ? "var(--ok)" : "var(--bad)"}"><div class="card-b stack" style="gap:6px"><div class="row" style="gap:8px;align-items:center"><b>Your result · ${esc(stName(fst))}</b><span class="pill ${mine.decision === "approve" ? "p-approved" : "p-rejected"}">${mine.decision === "approve" ? "✓ Approved" : "✕ Rejected"}</span><span class="small muted">${fmt(String(mine.at).slice(0,10))}</span><span style="flex:1"></span><button class="btn sm" type="button" data-act="iv-edit" data-id="${c.id}">${ic("edit")}Edit response</button></div>${mine.comment ? `<p style="white-space:pre-wrap;margin:0">${esc(mine.comment)}</p>` : ""}${c.stage === "rejected" ? `<p class="small muted" style="margin:0">HR marked this candidate “Not continued”. If you change your answer to Approved, HR is told and can reopen the candidate.</p>` : ""}</div></div>` : ""}
    ${canAct && editing ? `<div class="stack" style="gap:8px"><h3 class="sub" style="margin:0">${mine ? "Edit your response" : "Your result"} · ${esc(stName(fst))}</h3>${mine ? `<p class="small muted" style="margin:0">Your earlier answer (“${mine.decision === "approve" ? "Approved" : "Rejected"}”) stays in the history; HR is told about the change.</p>` : ""}
      <label class="f full"><span>Comment</span><textarea name="comment" placeholder="Strengths, concerns, salary expectation, when they can start…">${esc(dv(k,"comment",mine?.comment||""))}</textarea></label>
      ${S.ui.ivErr ? `<ul class="errs"><li>${esc(S.ui.ivErr)}</li></ul>` : ""}</div>` : ""}
  </div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Close</button><span style="flex:1"></span>${canAct && editing ? `${mine ? `<button class="btn" type="button" data-act="iv-edit-cancel">Cancel edit</button>` : ""}<button class="btn" type="button" data-act="iv-dec" data-id="${c.id}" data-v="reject" style="color:var(--bad)">${ic("x")}Reject</button><button class="btn ok" type="button" data-act="iv-dec" data-id="${c.id}" data-v="approve">${ic("check")}Approve</button>` : ""}</div></form>`;
}
async function ivDecide(id, decision){
  const c = S.D.candidates.find(x => x.id === id); if(!c) return; const k = "iv-"+id, comment = String(dv(k,"comment","")||"").trim();
  if(decision === "reject" && !comment){ S.ui.ivErr = "Add a short comment explaining why the candidate doesn't fit."; renderModal(); return; }
  const uidv = myUid(); if(!uidv){ toast("Your account isn't connected to your profile yet."); return; }
  const doc = clone((S.R.ivfb||[]).find(d => d.id === uidv) || {id:uidv, empId:S.me, items:{}}); doc.empId = S.me; doc.items = doc.items || {};
  const fst = ivStage(c); if(!fst){ toast("This candidate has moved past your interview."); return; }
  const f = {candId:id, stage:fst, decision, comment, at:new Date().toISOString(), empId:S.me}, prev = doc.items[fbKey(f)] || fbOf(c).find(x => fbKey(x) === fbKey(f));
  if(prev){ f.edits = (prev.edits || []).concat([{decision:prev.decision, comment:prev.comment, at:prev.at}]); }
  doc.items[fbKey(f)] = f; const changed = prev && prev.decision !== decision;
  S.ui.ivErr = ""; S.ui.ivEdit = null; S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("ivfb", doc);
    const hrs = [...new Set(activeE().filter(e => e.role === "hrd" || e.admin).map(e => e.id).concat(ivOf(c, c.stage).filter(i => i.empId === S.me).map(i => i.by).filter(Boolean)))].filter(x => x !== S.me && emp(x));
    for(const h of hrs) await notify(h, (changed ? "Changed: " : prev ? "Updated: " : "") + (decision === "approve" ? `✓ ${c.name} approved — proceed to next stage` : `✕ ${c.name} rejected — not recommended`), `${stName(fst)} by ${nm(S.me)}${changed ? ` (was ${prev.decision === "approve" ? "Approved" : "Rejected"})` : ""}${c.stage === "rejected" && decision === "approve" ? " · candidate is Not continued — reopen to proceed" : ""} · ${c.position}${comment ? " — " + comment.slice(0, 120) : ""}`, "recruitment", c.id, "interview_feedback",
      {heading:`Interview result: ${c.name}`, intro:`${nm(S.me)} ${changed ? "changed their answer and now " : ""}${decision === "approve" ? "approved" : "rejected"} the candidate after the ${stName(fst)}.${c.stage === "rejected" && decision === "approve" ? " The candidate is marked Not continued — reopen them in the HRM to proceed." : ""}`, rows:[["Candidate", c.name], ["Position", c.position], ["Result", decision === "approve" ? "Approved" : "Rejected"], ["Comment", comment || "—"]], tone:decision === "approve" ? "ok" : "", cta:{label:"Open recruitment", go:"recruitment", ref:c.id}});
  }, `${prev ? "Response updated" : decision === "approve" ? `${c.name} approved` : `${c.name} rejected`} — HR was notified.`);
}
function mPos(){
  if(!S.modal.id && !S.modal.nid) S.modal.nid = uid("pos");
  const p = S.D.positions.find(x => x.id === S.modal.id) || posBlank(S.modal.nid);
  const k = "pos-"+p.id, isNew = !S.D.positions.some(x => x.id === p.id), offices = cfg().offices || [...new Set(E().map(e => e.office).filter(Boolean))];
  const f = (n, l, type="text", extra="", more="") => `<label class="f ${extra}"><span>${l}</span><input type="${type}" name="${n}" value="${esc(dv(k,n,p[n] ?? ""))}" ${more}></label>`;
  return `<form data-draft="${k}" data-submit="pos" data-id="${p.id}" novalidate><div class="md-h"><span class="tile c5">${ic("brief")}</span><h2>${isNew ? "New position" : esc(p.title)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields">${f("title","Position","text","full")}
    ${orgSelect(k,"division","Division","divisions",divOf(p))}
    <label class="f"><span>Office</span><select name="office"><option value="">—</option>${offices.map(o => `<option ${dv(k,"office",p.office||"")===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>
    ${f("headcount","People needed","number","",'min="1" max="999"')}${f("applicants","Applicants so far","number","",'min="0" max="99999"')}
    <label class="f"><span>Status</span><select name="status">${Object.entries(POS_STATUS).map(([v,[l]]) => `<option value="${v}" ${dv(k,"status",p.status)===v?"selected":""}>${l}</option>`).join("")}</select></label>
    ${f("openedAt","Opened on","date")}${f("jdLink","Job description / posting link","text","full",'inputmode="url" placeholder="https://…"')}
    <label class="f full"><span>Notes</span><textarea name="notes">${esc(dv(k,"notes",p.notes||""))}</textarea></label></div>
    <p class="small muted">Count every applicant here (CVs received, first interviews). Only those who pass Interview 1 get a candidate profile.</p>
    ${S.ui.posErr ? `<ul class="errs"><li>${esc(S.ui.posErr)}</li></ul>` : ""}</div>
  <div class="md-f">${!isNew && !posCands(p).length ? `<button class="btn" type="button" data-act="pos-del" data-id="${p.id}">${ic("trash")}Delete</button>` : ""}<span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save</button></div></form>`;
}
const safeUrl = u => { const v = String(u||"").trim(); return /^https?:\/\/[^\s<>"']+$/i.test(v) ? v : ""; };
async function savePos(id){
  const k = "pos-"+id, p0 = S.D.positions.find(x => x.id === id) || Object.assign(posBlank(id), {kind:"position", createdAt:new Date().toISOString(), createdBy:S.me});
  const p = clone(p0); p.kind = "position";
  for(const n of ["title","division","office","status","openedAt","jdLink","notes"]) p[n] = (dv(k,n,(n === "division" ? divOf(p0) : p0[n])||"")||"").toString().trim();
  p.headcount = Math.max(1, Math.round(Number(dv(k,"headcount",p0.headcount ?? 1))) || 1); p.applicants = Math.max(0, Math.round(Number(dv(k,"applicants",p0.applicants ?? 0))) || 0);
  if(!POS_STATUS[p.status]) p.status = "open";
  if(!p.title || !p.division){ S.ui.posErr = "Position and division are required."; renderModal(); return; }
  if(p.jdLink && !safeUrl(p.jdLink)){ S.ui.posErr = "The link must start with https:// (or http://)."; renderModal(); return; }
  if(p.status === "closed" && p0.status !== "closed") p.closedAt = today();
  S.ui.posErr = ""; S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("candidates", p); audit("position_saved", p.title, `${p.status} · needed ${p.headcount} · applicants ${p.applicants}`); }, `${p.title} saved.`);
}
function mCand(){
  if(!S.modal.id && !S.modal.nid) S.modal.nid = uid("c");   // stable id while the "new candidate" form is open, so typed text survives re-renders
  const c = S.D.candidates.find(x => x.id === S.modal.id) || {id:S.modal.nid, name:"", email:"", phone:"", position:"", division:"", source:"LinkedIn", stage:"int1", appliedAt:today(), interviewAt:"", notes:"", positionId:S.ui.recPos || ""};
  const k = "cand-"+c.id, isNew = !S.D.candidates.some(x => x.id === c.id), ro0 = !isHR();
  /* data from a stage the candidate has left is locked — only new document links can still be added */
  const locked = !isNew && c.stage !== "int1", ro = ro0 || locked, closedC = ["hired","rejected"].includes(c.stage);
  const f = (n, l, type="text", extra="") => `<label class="f ${extra}"><span>${l}</span><input type="${type}" name="${n}" value="${esc(dv(k,n,c[n]||""))}" ${ro?"disabled":""}></label>`;
  const pid = dv(k,"positionId",c.positionId||""), openP = S.D.positions.filter(p => p.status !== "closed" || p.id === c.positionId);
  const keepDocs = locked ? (c.docs||[]) : [];
  const docs = (S.drafts[k]?._docs) || (locked ? [] : (c.docs||[]).map(d => ({label:d.label, url:d.url}))).concat([{label:"", url:""}]);
  if(!S.drafts[k]) S.drafts[k] = {}; S.drafts[k]._docs = docs;
  const docRows = (keepDocs.length ? `<div class="row" style="gap:8px;flex-wrap:wrap">${keepDocs.map(d => safeUrl(d.url) ? `<a class="btn sm" href="${esc(safeUrl(d.url))}" target="_blank" rel="noopener noreferrer">📎 ${esc(d.label)} ↗</a>` : "").join("")}</div>` : "")
    + docs.map((d, i) => `<div class="row" style="gap:8px;align-items:center"><input type="text" data-doc="${i}" data-f="label" value="${esc(d.label)}" placeholder="e.g. CV, KTP, Portfolio" style="flex:1;min-width:0" ${ro0?"disabled":""}><input type="text" inputmode="url" autocomplete="off" data-doc="${i}" data-f="url" value="${esc(d.url)}" placeholder="https://drive.google.com/…" style="flex:2;min-width:0" ${ro0?"disabled":""}>${safeUrl(d.url) ? `<a class="btn sm" href="${esc(safeUrl(d.url))}" target="_blank" rel="noopener noreferrer">Open ↗</a>` : ""}</div>`).join("");
  return `<form data-draft="${k}" data-submit="cand" data-id="${c.id}" novalidate><div class="md-h"><span class="tile c5">${ic("brief")}</span><h2>${isNew?"New candidate":esc(c.name)}</h2>${!isNew?`<span class="pill ${c.stage==="hired"?"p-hired":c.stage==="rejected"?"p-rejected":"p-info"}">${esc((STAGES.find(s=>s[0]===c.stage)||["","Not continued"])[1])}</span>`:""}<button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b">${isNew ? "" : stageBar(c, !ro0)}${locked ? `<div class="note">${ic("shield")}<div>Details from earlier stages are locked so the history stays as it was. You can still ${closedC ? "" : `write the notes${IV_STAGES.includes(c.stage) ? " and interviewers" : ""} for <b>${esc(stName(c.stage))}</b> and `}add document links.</div></div>` : ""}<div class="fields">${f("name","Full name","text","full")}${f("email","Email","email")}${f("phone","Phone","tel")}
    ${openP.length ? `<label class="f"><span>Open position</span><select name="positionId" data-rerender="1" ${ro||c.stage==="hired"?"disabled":""}><option value="">— Other (type below) —</option>${openP.map(p => `<option value="${p.id}" ${pid===p.id?"selected":""}>${esc(p.title)}${p.office?` · ${esc(p.office)}`:""}</option>`).join("")}</select></label>` : ""}
    ${pid ? "" : f("position","Position applied")}
    ${orgSelect(k,"division","Division","divisions",divOf(c) || divOf(S.D.positions.find(p => p.id === pid)), ro?"disabled":"")}
    <label class="f"><span>Source</span><select name="source" ${ro?"disabled":""}>${["LinkedIn","Jobstreet","Glints","Referral","Walk-in","Website","Other"].map(s => `<option ${dv(k,"source",c.source)===s?"selected":""}>${s}</option>`).join("")}</select></label>
    ${f("appliedAt","Applied on","date")}${["int1","int2"].includes(c.stage) ? `<label class="f"><span>Interview date · ${esc(stName(c.stage))}</span><input type="date" name="interviewAt" value="${esc(dv(k,"interviewAt",c.interviewAt||""))}" ${ro0?"disabled":""}></label>` : ""}
    ${closedC ? "" : `<label class="f full"><span>HR notes · ${esc(stName(isNew ? "int1" : c.stage))}</span><textarea name="snote" ${ro0?"disabled":""} placeholder="What happened in this stage — impressions, salary expectation, next steps">${esc(dv(k,"snote",stageNote(c, isNew ? "int1" : c.stage)))}</textarea><small>Locked when the candidate moves to the next stage.</small></label>`}</div>
    ${(() => { const st = c.stage; /* interviewers only exist for the interview stages */ if(isNew || !IV_STAGES.includes(st)) return ""; const ro = ro0, pool = ivPool({division:dv(k,"division",divOf(c))}), cur = new Set(ivOf(c, st).map(i => i.empId)), extra = S.drafts[k]?._ivExtra || [];
      const box = e => `<label class="chk"><input type="checkbox" name="iv:${e.id}" ${dv(k,"iv:"+e.id, cur.has(e.id))?"checked":""} ${ro?"disabled":""}><span>${esc(e.name)} <span class="muted">· ${esc(e.position||"")}${divOf(e) ? ` · ${esc(divOf(e))}` : ""}</span>${S.mode === "db" && !e.userId ? ` <span class="pill p-pending">no HRM account yet</span>` : ""}</span></label>`;
      const shown = pool.near.concat(pool.other.filter(e => cur.has(e.id) || extra.includes(e.id)));
      return `<div class="stack" style="gap:8px;margin-top:6px"><h3 class="sub" style="margin:0">Interviewers · ${esc(stName(st))}</h3><p class="small muted" style="margin:0">Tick the manager or supervisor who interviews this candidate. They get a task in the HRM, can see the documents and the history, and approve or reject the candidate.</p>
        ${shown.length ? shown.map(box).join("") : `<p class="small muted" style="margin:0">No manager or supervisor found in ${esc(dv(k,"division",divOf(c)) || "this division")}.</p>`}
        ${ro ? "" : `<select data-ivadd="${k}" aria-label="Add another interviewer" style="max-width:320px"><option value="">+ Another manager / supervisor…</option>${pool.other.filter(e => !shown.includes(e)).map(e => `<option value="${e.id}">${esc(e.name)} — ${esc(e.position||"")}</option>`).join("")}</select>`}</div>`; })()}
    ${isNew ? "" : `<div class="stack" style="gap:8px;margin-top:6px"><h3 class="sub" style="margin:0">Interview history</h3>${ivTimeline(c)}
      ${!ro0 && ivStage(c) ? fbOf(c).filter(f => f.stage === ivStage(c) && f.decision === "reject").map(f => `<div><button class="btn sm" type="button" data-act="iv-askagain" data-id="${c.id}" data-v="${f.empId}">${ic("edit")}Ask ${esc(first(f.empId))} to review the answer again</button></div>`).join("") : ""}</div>`}
    <div class="stack" style="gap:8px;margin-top:6px"><h3 class="sub" style="margin:0">Documents (links)</h3><p class="small muted" style="margin:0">Paste links to the applicant's files (Google Drive, OneDrive…). Set the file's sharing to your company so only HR can open it.</p>${docRows}
      ${ro0 ? "" : `<div><button class="btn sm" type="button" data-act="cand-doc-add" data-k="${k}">${ic("plus")}Add link</button></div>`}</div>
    ${S.ui.candErr ? `<ul class="errs"><li>${esc(S.ui.candErr)}</li></ul>` : ""}
  </div><div class="md-f">${ro0 ? `<button class="btn" type="button" data-act="close">Close</button>` :
    `${!isNew && c.stage === "offer" ? `<button class="btn ok" type="button" data-act="hire" data-id="${c.id}">${ic("check")}Hire & create employee</button>` : ""}<span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save</button>`}</div></form>`;
}
async function saveCand(id){
  const k = "cand-"+id, c0 = S.D.candidates.find(x => x.id === id) || {id, stage:"int1", appliedAt:today(), source:"LinkedIn"};
  const c = Object.assign(clone(c0), {});
  const isNewC = !S.D.candidates.some(x => x.id === id), locked = !isNewC && c0.stage !== "int1", closedC = ["hired","rejected"].includes(c0.stage);
  if(!locked){ for(const n of ["name","email","phone","position","division","source","appliedAt","positionId"]) c[n] = (dv(k,n,(n === "division" ? divOf(c0) : c0[n])||"")||"").toString().trim();
    const P = S.D.positions.find(p => p.id === c.positionId); if(P){ c.position = P.title; if(!c.division) c.division = divOf(P); } else c.positionId = ""; }
  c.stage = c0.stage || "int1";
  if(["int1","int2"].includes(c.stage)) c.interviewAt = (dv(k,"interviewAt",c0.interviewAt||"")||"").toString().trim();
  if(!closedC){ const sn = (dv(k,"snote",stageNote(c0, c.stage))||"").toString().trim(); c.stageNotes = Object.assign({}, c0.stageNotes || {}, {[c.stage]:sn}); if(c.stage === "int1") c.notes = sn; }
  const rows = (S.drafts[k]?._docs || (locked ? [] : c0.docs) || []).map(d => ({label:String(d.label||"").trim(), url:String(d.url||"").trim()})).filter(d => d.label || d.url);
  const bad = rows.find(d => d.url && !safeUrl(d.url)); if(bad){ S.ui.candErr = `“${bad.label || bad.url}”: links must start with https:// (or http://).`; renderModal(); return; }
  const newDocs = rows.filter(d => d.url).map(d => ({label:d.label || "Document", url:d.url, at:today(), stage:c.stage}));
  c.docs = locked ? (c0.docs||[]).concat(newDocs) : newDocs.map(d => Object.assign({}, (c0.docs||[]).find(o => o.url === d.url) || {}, d));
  const ivIds = Object.keys(S.drafts[k]||{}).filter(x => x.startsWith("iv:")).map(x => x.slice(3)), had = ivOf(c0, c.stage).map(i => i.empId);
  const want = new Set(had.filter(id => !ivIds.includes(id)).concat(ivIds.filter(id => dv(k,"iv:"+id,false))));
  const added = IV_STAGES.includes(c.stage) ? [...want].filter(id => !had.includes(id)) : [];
  if(IV_STAGES.includes(c.stage)){
    c.interviewers = (c0.interviewers||[]).filter(i => i.stage !== c.stage).concat([...want].map(id => (c0.interviewers||[]).find(i => i.stage === c.stage && i.empId === id) || {empId:id, uid:emp(id)?.userId || "", stage:c.stage, assignedAt:new Date().toISOString(), by:S.me}));
    c.interviewers = c.interviewers.map(i => Object.assign({}, i, {uid:i.uid || emp(i.empId)?.userId || ""}));
    c.interviewerUids = [...new Set(c.interviewers.map(i => i.uid).filter(Boolean))];
  }
  if(!c.name || !c.position || !c.division){ S.ui.candErr = "Name, position and division are required."; render(); return; }
  S.ui.candErr = ""; S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("candidates", c); audit("candidate_saved", c.name, c.stage + (added.length ? ` · interviewers + ${added.map(nm).join(", ")}` : ""));
    for(const id of added) await notify(id, `Interview: ${c.name}`, `${c.position} · ${stName(c.stage)}${c.interviewAt ? " · " + fmt(c.interviewAt) : ""}`, "interviews", c.id, "interview_assigned",
      {heading:`Please interview ${c.name}`, intro:`HR asked you to interview a candidate for ${c.position} (${stName(c.stage)}). Open the HRM to see the CV, documents and earlier interview results, then approve or reject.`, rows:[["Candidate", c.name], ["Position", c.position], ["Stage", stName(c.stage)], ["Interview date", c.interviewAt ? fmt(c.interviewAt) : "to be agreed with HR"]], cta:{label:"Open the interview", go:"interviews", ref:c.id}}); },
    `${c.name} saved.${added.length ? ` ${added.map(first).join(", ")} notified.` : ""}`);
}
/* next free Employee ID of a company: SIB-0001, SSD-0001, BR-0001 … */
function nextEmpNo(coId, taken, fb){
  const co = coById(coId); if(!co && !fb) return ""; const pre = co ? String(co.code).toUpperCase() + "-" : fb, used = new Set(taken || []);
  const n = Math.max(0, ...S.R.employees.concat([...used].map(x => ({empNo:x}))).map(e => { const v = String(e.empNo||"").toUpperCase(); return v.startsWith(pre) && /^\d+$/.test(v.slice(pre.length)) ? Number(v.slice(pre.length)) : 0; })) + 1;
  return pre + String(n).padStart(4, "0");
}
/* When HR corrects the join date of an employee whose current contract started on the old join date,
   the contract moves by the same number of days (if HR leaves the box ticked). */
function joinShift(e0, nj){
  if(!e0 || !e0.contract?.start || !e0.joinDate || !nj || !/^(19|20)\d\d-\d\d-\d\d$/.test(nj) || nj === e0.joinDate || e0.contract.start !== e0.joinDate) return null;
  const n = diffDays(e0.joinDate, nj);
  return {n, start:nj, end:e0.contract.end ? addDays(e0.contract.end, n) : null};
}
function mEmp(){
  const fromCand = S.modal.cand ? S.D.candidates.find(c => c.id === S.modal.cand) : null;
  const e0 = S.modal.id ? emp(S.modal.id) : null, isNew = !e0, k = "emp-" + (S.modal.id || S.modal.cand || "new");
  const base = e0 || {name:fromCand?.name||"", email:fromCand?.email||"", phone:fromCand?.phone||"", position:fromCand?.position||"", division:divOf(fromCand), gender:"", role:"employee", jobLevel:"Staff", supervisorId:"", joinDate:addDays(today(),7), status:"Active", companyId:"", empNo:""};
  if(isNew) base.empNo = nextEmpNo(dv(k,"companyId",""));
  const coV = dv(k,"companyId",base.companyId||"");
  const f = (n, l, type="text", cls="") => `<label class="f ${cls}"><span>${l}</span><input type="${type}" name="${n}" value="${esc(dv(k,n,base[n]||""))}"></label>`;
  const ctype = dv(k,"ctype","PKWT"), cstart = dv(k,"cstart", dv(k,"joinDate",base.joinDate)), cprob = ctype === "PKWT" ? Number(dv(k,"cprob",3)) || 0 : 0;
  return `<form data-draft="${k}" data-submit="emp" novalidate><div class="md-h"><span class="tile c1">${ic("user")}</span><h2>${fromCand ? `Hire ${esc(fromCand.name)}` : isNew ? "Add employee" : `Edit ${esc(e0.name)}`}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields">${f("name","Full name","text","full")}${f("nickname","Nickname")}
    <label class="f"><span>Company (PT)</span><select name="companyId" data-rerender="1"><option value="">Select company</option>${COS().map(c => `<option value="${c.id}" ${coV===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select>${!isNew && e0.companyId && coV !== e0.companyId ? `<small>Moving to another PT keeps the Employee ID — give a new one in Settings → Company → Assign new Employee IDs.</small>` : ""}</label>
    <label class="f"><span>Employee ID</span><input type="text" name="empNo" value="${esc(dv(k,"empNo",base.empNo||""))}" ${isNew && !coV ? `placeholder="Choose the PT first"` : ""}>${isNew ? `<small>Filled in automatically for the chosen PT.</small>` : (e0.formerEmpNos||[]).length ? `<small>Earlier ID: ${esc(e0.formerEmpNos.join(", "))}</small>` : ""}</label>${f("email","Work email","email")}${f("phone","Phone","tel")}${f("attName","Name on attendance machine")}
    <label class="f"><span>Gender</span><select name="gender"><option value="">—</option><option value="F" ${dv(k,"gender",base.gender)==="F"?"selected":""}>Female</option><option value="M" ${dv(k,"gender",base.gender)==="M"?"selected":""}>Male</option></select></label>
    ${f("position","Position")}${orgSelect(k,"division","Division","divisions",base.division)}
    ${e0 && isHR() && (String(dv(k,"position",base.position||"")).trim() !== (base.position||"") || dv(k,"jobLevel",base.jobLevel||"") !== (base.jobLevel||"")) ? `<div class="f full card" style="padding:12px 14px;border-color:var(--pri)"><b>Position change: ${esc(base.position||"—")} → ${esc(String(dv(k,"position",base.position||"")).trim()||"—")}${dv(k,"jobLevel",base.jobLevel||"") !== (base.jobLevel||"") ? ` · ${esc(base.jobLevel||"—")} → ${esc(dv(k,"jobLevel",""))}` : ""}</b>
      <div class="row" style="gap:16px;flex-wrap:wrap;margin-top:8px">${[["promotion","Promotion","congratulations email"],["change","Position change / transfer","information email"],["correction","Correction","typo fix — no email"]].map(([v, l, h]) => `<label class="chk"><input type="radio" name="careerKind" value="${v}" ${dv(k,"careerKind","") === v ? "checked" : ""}><span><b>${l}</b><br><span class="small muted">${h}</span></span></label>`).join("")}
        <label class="f" style="max-width:180px"><span>Effective from</span><input type="date" name="careerFrom" value="${esc(dv(k,"careerFrom",today()))}"></label></div>
      <small class="muted">Recorded in the employee's history. The email goes only to ${esc(first(e0.id))} and never mentions salary.</small></div>` : ""}${orgSelect(k,"office","Office","offices",base.office)}
    ${dv(k,"workMode",base.workMode||"") !== "shift" && offSched(dv(k,"office",base.office||"")).mode !== "shift" ? (() => { const def = schedBase({office:dv(k,"office",base.office||"")}).workdays || [1,2,3,4,5], cur = (dv(k,"workDays", (base.workDays || def).join(",")) || "").split(",").filter(Boolean).map(Number);
      return `<div class="f full"><span>Working days</span><div class="row" style="gap:10px;flex-wrap:wrap">${[[1,"Mon"],[2,"Tue"],[3,"Wed"],[4,"Thu"],[5,"Fri"],[6,"Sat"],[0,"Sun"]].map(([n, l]) => `<label class="chk"><input type="checkbox" data-ewd="${k}" value="${n}" ${cur.includes(n) ? "checked" : ""}><span>${l}</span></label>`).join("")}</div>
        <small>Default follows the office (${def.map(n => DOWL[n].slice(0, 3)).join(", ")}). Used for attendance, leave days and overtime.</small>
        ${cur.includes(6) ? `<div class="row" style="gap:10px;flex-wrap:wrap;margin-top:6px"><span class="small muted" style="align-self:center">Saturday hours (leave empty = normal hours)</span><input type="time" name="satStart" value="${esc(dv(k,"satStart",base.satHours?.start||""))}" style="width:auto"><span style="align-self:center">–</span><input type="time" name="satEnd" value="${esc(dv(k,"satEnd",base.satHours?.end||""))}" style="width:auto"><label class="chk"><input type="checkbox" name="satNoBreak" ${dv(k,"satNoBreak", base.satHours ? !Number(base.satHours.breakMin) : true) ? "checked" : ""}><span>No break</span></label></div>` : ""}</div>`; })() : ""}
    ${isHR() && e0 ? `<label class="f"><span>Manages the shift roster of</span><select name="rosterFor" multiple size="3">${(cfg().divisions || []).map(d => `<option ${(dv(k,"rosterFor",(base.rosterFor||[]).join("|"))||"").split("|").includes(d) ? "selected" : ""}>${esc(d)}</option>`).join("")}</select><small>Besides HR and the supervisors: this person may plan the shifts of everyone in these divisions (Ctrl/Cmd-click for several).</small></label>` : ""}
    <label class="f"><span>Working hours</span><select name="workMode"><option value="" ${!dv(k,"workMode",base.workMode||"")?"selected":""}>Follow the office${dv(k,"office",base.office||"") ? ` (${offSched(dv(k,"office",base.office||"")).mode === "shift" ? "shifts" : `office hours ${schedFor({office:dv(k,"office",base.office||"")}).start}–${schedFor({office:dv(k,"office",base.office||"")}).end}`})` : ""}</option><option value="office" ${dv(k,"workMode",base.workMode||"")==="office"?"selected":""}>Office hours</option><option value="shift" ${dv(k,"workMode",base.workMode||"")==="shift"?"selected":""}>Shifts (roster)</option></select></label>
    <label class="f"><span>Public holidays</span><select name="holCal">${Object.entries(HCAL).map(([c, l]) => `<option value="${c}" ${(dv(k,"holCal",base.holCal||"ID")) === c ? "selected" : ""}>${l} (${c})</option>`).join("")}</select><small>Which country's public holidays count as days off for this person.</small></label>
    <label class="f"><span>Direct supervisor</span><select name="supervisorId"><option value="">None</option>${E().filter(x => x.id !== e0?.id).map(x => `<option value="${x.id}" ${dv(k,"supervisorId",base.supervisorId||"")===x.id?"selected":""}>${esc(x.name)} — ${esc(x.position)}</option>`).join("")}</select></label>
    <label class="f"><span>Job level</span><select name="jobLevel" data-rerender="1"><option value="">Select job level</option>${[...new Set(JOBS().map(j => j.name).concat(base.jobLevel ? [base.jobLevel] : []))].map(j => `<option ${dv(k,"jobLevel",base.jobLevel||"")===j?"selected":""}>${esc(j)}</option>`).join("")}</select><small>Job levels and their access are managed in Settings → Organization.</small></label>
    ${isHR() ? `<label class="chk" style="align-self:end;padding-bottom:10px"><input type="checkbox" name="payroll" ${dv(k,"payroll",!!base.payroll)?"checked":""}><span><b>Payroll access</b><br><span class="small muted">Finance: uploads salary data and publishes payslips. Sees salaries, not other confidential HR data.</span></span></label>` : ""}
    ${isAdmin() ? `<label class="chk" style="align-self:end;padding-bottom:10px"><input type="checkbox" name="hrAdmin" ${dv(k,"hrAdmin",base.role==="hrd")?"checked":""}><span><b>HRD access</b><br><span class="small muted">Manages employees, quotas, recruitment, attendance and HR settings.</span></span></label>`
      : `<div class="f"><span>System access</span><span class="small muted" style="padding-top:8px">${base.role==="hrd" ? "HRD access" : "Standard"} · only Admin can change this</span></div>`}
    ${f("joinDate","Join date","date")}${f("birthDate","Date of birth","date")}
    ${(() => { const sh = joinShift(e0, dv(k,"joinDate",base.joinDate)); return sh ? `<label class="chk" style="grid-column:1/-1"><input type="checkbox" name="shiftContract" ${dv(k,"shiftContract",true)?"checked":""}><span>Also move the ${esc(e0.contract.type)} contract: start ${fmt(e0.contract.start)} → <b>${fmt(sh.start)}</b>${sh.end ? `, end ${fmt(e0.contract.end)} → <b>${fmt(sh.end)}</b>` : ""} (the contract started on the old join date)</span></label>` : ""; })()}
    <label class="f"><span>Status</span><select name="status">${["Active","Resigned"].map(s => `<option ${dv(k,"status",empSt(base))===s?"selected":""}>${s}</option>`).join("")}</select></label>
    ${dv(k,"status",base.status) === "Resigned" ? `${f("exitDate","Last working day","date")}<label class="f"><span>Exit reason</span><input type="text" name="exitReason" value="${esc(dv(k,"exitReason",base.exitReason||""))}" placeholder="e.g. Resigned, contract ended"></label>` : ""}</div>
    ${isNew ? `<div><h3 style="margin-bottom:10px">First contract</h3><div class="fields">
      <label class="f"><span>Contract type</span><select name="ctype">${ctTypesFor({companyId:dv(k,"companyId",base.companyId)}, ctype).map(t => `<option ${ctype===t?"selected":""}>${t}</option>`).join("")}</select></label>
      ${probField(k, ctype, "cprob", 3)}
      <label class="f"><span>Start</span><input type="date" name="cstart" value="${esc(cstart)}"></label>
      ${ctype !== "PKWTT" ? `<label class="f"><span>End</span><input type="date" name="cend" value="${esc(dv(k,"cend", cstart ? addDays(cstart, ctDays(ctype)) : ""))}"></label>` : ""}</div></div>
      ${noQuota(ctype) || cprob ? noQuotaNote(ctype, cprob) : grantFields({gender:dv(k,"gender",base.gender)}, k, ctype)}` : ""}
    ${S.ui.empErr ? `<ul class="errs"><li>${esc(S.ui.empErr)}</li></ul>` : ""}
  </div><div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">${fromCand?"Hire & create employee":"Save"}</button></div></form>`;
}
/* Settings → Company: the PTs of ONEderland Enterprise and the one-time switch to per-PT Employee IDs */
function companiesSection(ro){
  const cos = COS(), plan = renumPlan();
  return `<div class="card-h" style="border-top:1px solid var(--line)"><h2>Companies (PT)</h2><span class="tag">${cos.length}</span></div>
    <div class="card-b stack"><p class="muted" style="margin:0">Each employee belongs to one PT. The PT's logo is used on its documents (review PDFs, payslips use the letterhead and stamp set in Payroll → Payslip layout), its code starts the Employee ID (e.g. <b>${esc(cos[0]?.code || "SIB")}-0001</b>), and announcements can go to all of ONEderland Enterprise or to chosen PTs.</p>
      ${cos.map((co, i) => { const n = activeE().filter(e => e.companyId === co.id).length;
        return `<div class="card" style="box-shadow:none"><div class="card-b stack" style="gap:12px"><div class="row" style="gap:16px;align-items:center">
          <div class="logo-prev">${co.logo ? `<img src="${esc(assetSrc(co.logo))}" alt="${esc(co.name)} logo">` : `<span class="logo" style="width:56px;height:56px;font-size:1rem">${esc(co.code)}</span>`}</div>
          <div style="flex:1;min-width:0"><b>${esc(co.name)}</b><div class="small muted">${n} active employee${n === 1 ? "" : "s"} · IDs ${esc(co.code)}-0001…</div></div>
          ${ro ? "" : `<label class="btn sm">${ic("upload")}${co.logo ? "Change logo" : "Upload logo"}<input type="file" accept="image/*" data-co-logo="${i}" style="display:none"></label>${co.logo ? `<button class="btn sm" type="button" data-act="co-logo-del" data-v="${i}">Remove</button>` : ""}`}</div>
          <div class="fields"><label class="f full"><span>Legal name</span><input type="text" data-cfg="companies.${i}.name" value="${esc(co.name)}" ${ro?"disabled":""}></label>
            <label class="f"><span>ID code</span><input type="text" data-cfg="companies.${i}.code" value="${esc(co.code)}" maxlength="5" ${ro || activeE().concat(E()).some(e => e.companyId === co.id && String(e.empNo||"").toUpperCase().startsWith(co.code + "-")) ? "disabled" : ""}><small>Locked once employees use it.</small></label>
            <label class="f"><span>NPWP</span><input type="text" data-cfg="companies.${i}.npwp" value="${esc(co.npwp||"")}" ${ro?"disabled":""}></label>
            <label class="f full"><span>Address</span><input type="text" data-cfg="companies.${i}.address" value="${esc(co.address||"")}" ${ro?"disabled":""}></label>
            <label class="f"><span>Effective days (overtime pay)</span><select data-cfg="companies.${i}.effDays" ${ro?"disabled":""}><option value="" ${co.effDays !== "calendar-4" ? "selected" : ""}>Working days of the month (minus public holidays)</option><option value="calendar-4" ${co.effDays === "calendar-4" ? "selected" : ""}>Days in the month − 4</option></select><small>Overtime pay = approved hours ÷ 7.5 × basic salary ÷ effective days.</small></label>
            <label class="chk full"><input type="checkbox" data-cfg="companies.${i}.spk" ${co.spk?"checked":""} ${ro?"disabled":""}><span>Uses SPK contracts <span class="small muted">(contract type SPK, default 6 months, no leave quota — Unpaid Leave only)</span></span></label></div></div></div>`; }).join("")}</div>
    <div class="card-h" style="border-top:1px solid var(--line)"><h2>Employee IDs per PT</h2></div>
    <div class="card-b stack"><p class="muted" style="margin:0">Gives every employee whose ID doesn't match their PT a new one (${cos.map(c => `${esc(c.code)}-0001`).join(", ")} …), numbered by join date. The old ID is kept as “earlier ID”, so searches, Excel imports and account connecting still find the person. Each employee gets a notification with the new ID — <b>they type the new ID for PIN attendance on the tablet</b>.</p>
      ${plan.noCo.length ? `<div class="note warn">${ic("alert")}<div><b>${plan.noCo.length} employee${plan.noCo.length === 1 ? " has" : "s have"} no PT yet</b> — set it on their profile (or with the Company (PT) column in the Excel import) first: ${plan.noCo.slice(0, 12).map(e => `<button class="btn link" type="button" data-act="open-emp" data-id="${e.id}">${esc(e.name)}</button>`).join(", ")}${plan.noCo.length > 12 ? " …" : ""}</div></div>` : ""}
      ${plan.moves.length ? `<div class="row"><span class="tag">${plan.moves.length} to renumber</span>${!isHR() ? "" : `<button class="btn pri" type="button" data-act="renum-open">${ic("doc")}Preview new Employee IDs</button>`}</div>` : `<span class="pill p-approved">Every employee with a PT already has a matching ID</span>`}</div>`;
}
function renumPlan(){
  const all = S.R.employees.filter(e => !e.system), noCo = all.filter(e => !coOf(e) && e.status !== "Resigned"), moves = [], taken = new Set(all.map(e => String(e.empNo||"").toUpperCase()));
  for(const co of COS()){ const pre = co.code.toUpperCase() + "-";
    const todo = all.filter(e => e.companyId === co.id && !(String(e.empNo||"").toUpperCase().startsWith(pre) && /^\d+$/.test(String(e.empNo).slice(pre.length))))
      .sort((a,b) => (a.joinDate||"").localeCompare(b.joinDate||"") || a.name.localeCompare(b.name));
    for(const e of todo){ const nw = nextEmpNo(co.id, [...taken]); taken.add(nw); moves.push({e, co, from:e.empNo || "", to:nw}); } }
  return {noCo, moves};
}
function mRenum(){
  const {moves} = renumPlan();
  return `<div class="md-h"><span class="tile c1">${ic("user")}</span><h2>New Employee IDs</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b stack"><p class="muted" style="margin:0">${moves.length} employee${moves.length === 1 ? "" : "s"} get a new ID. Nothing else changes — leave, attendance, payslips and reviews stay linked. The old ID is kept as the earlier ID.</p>
    <div class="tw"><table class="t"><thead><tr><th>Employee</th><th>PT</th><th>Current ID</th><th></th><th>New ID</th></tr></thead><tbody>
    ${moves.map(m => `<tr><td>${esc(m.e.name)}${m.e.status === "Resigned" ? ` <span class="small muted">(former)</span>` : ""}</td><td>${esc(m.co.code)}</td><td class="nw muted">${esc(m.from || "—")}</td><td>→</td><td class="nw"><b>${esc(m.to)}</b></td></tr>`).join("")}</tbody></table></div></div>
  <div class="md-f"><span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button>${moves.length ? `<button class="btn pri" type="button" data-act="renum-go">Assign ${moves.length} new ID${moves.length === 1 ? "" : "s"}</button>` : ""}</div>`;
}
async function renumGo(){
  if(!isHR()) return; const {moves} = renumPlan(); if(!moves.length) return; S.modal = null;
  await run(async () => {
    for(const m of moves){ const x = clone(S.R.employees.find(e => e.id === m.e.id)); if(!x) continue;
      if(x.empNo) x.formerEmpNos = [...new Set((x.formerEmpNos||[]).concat([x.empNo]))]; x.empNo = m.to;
      await store.put("employees", x); }
    audit("employee_ids_renumbered", `${moves.length} employees`, moves.slice(0, 40).map(m => `${m.from}→${m.to}`).join(", "));
    for(const m of moves) if(m.e.status !== "Resigned" && m.e.id !== S.me) await notify(m.e.id, `Your Employee ID is now ${m.to}`, `It was ${m.from || "—"} · ${m.co.name}. Use the new ID for PIN attendance on the tablet.`, "profile", "", "empno_changed",
      {heading:`Your new Employee ID: ${m.to}`, intro:`Each company in ONEderland Enterprise now has its own Employee IDs. Your ID at ${m.co.name} is ${m.to} (before: ${m.from || "—"}). Use the new ID when you record attendance with your PIN on the tablet.`, rows:[["New Employee ID", m.to], ["Earlier ID", m.from || "—"], ["Company", m.co.name]], cta:{label:"Open my profile", go:"profile"}});
  }, `${moves.length} Employee IDs updated.`);
}
/* ---------- Shift Roster page: HR plans, everyone sees their own (leads: their team) ---------- */
const shiftOffices = () => (cfg().offices || []).filter(o => offSched(o).mode === "shift" || E().some(e => e.office === o && e.workMode === "shift"));
function rsState(){
  const m = me(), team = isHR() ? null : new Set([m?.id].concat(isLead() ? teamAll(m.id).map(x => x.id) : []).concat(E().filter(x => rosterDivs().includes(divOf(x))).map(x => x.id)));
  const offs = shiftOffices().filter(o => isHR() || E().some(e => e.office === o && team.has(e.id) && usesShift(e)));
  const off = offs.includes(S.ui.rsOff) ? S.ui.rsOff : (offs.includes(m?.office) ? m.office : offs[0]), ym = S.ui.rsYm || today().slice(0, 7);
  const last = addDays(iso(new Date(Number(ym.slice(0,4)), Number(ym.slice(5,7)), 1)), -1), dds = []; for(let d = `${ym}-01`; d <= last; d = addDays(d, 1)) dds.push(d);
  let people = off ? E().filter(e => e.office === off && usesShift(e) && e.status !== "Resigned" && (!e.joinDate || e.joinDate <= last)) : [];
  if(team) people = people.filter(e => team.has(e.id));
  people.sort((a,b) => divOf(a).localeCompare(divOf(b)) || a.name.localeCompare(b.name));
  const key = `${off}_${ym}`, ed = (S.ui.rsEdit || {})[key] || {};
  const val = (eid, d) => { const dd = d.slice(8,10), x = ed[eid]?.[dd]; return x !== undefined ? x : (rosterDoc(eid, ym)?.days?.[dd] || ""); };
  const lastSaved = people.map(e => rosterDoc(e.id, ym)).filter(Boolean).sort((a,b) => (b.updatedAt||"").localeCompare(a.updatedAt||""))[0] || null;
  return {offs, off, ym, dds, people, key, doc:lastSaved, ed, val, edit:people.some(canRoster), changes:Object.values(ed).reduce((n, o) => n + Object.keys(o).length, 0)};
}
const rsCell = v => v === "off" ? `<span class="shc off">OFF</span>` : v ? shiftChip(shiftById(v)) || `<span class="shc">?</span>` : "";
function vRoster(){
  const st = rsState(), edit = st.edit; if(!st.off) return `<div class="page-h"><div><h1>Shift Roster</h1></div></div><section class="card"><div class="empty"><b>No office works in shifts yet</b>${isHR() ? "Set an office to “Shifts (roster)” in Settings → Attendance → Working hours per office, and add its shifts." : ""}</div></section>`;
  const shifts = SHIFTS(st.off), paint = S.ui.rsPaint ?? (shifts[0]?.id || "off"), hol = holMap(st.people[0] || null);
  const head = `<div class="page-h"><div><h1>${edit ? "Shift Roster" : "My Schedule"}</h1><p>${edit ? `${isHR() ? "" : "Plan your team's shifts — HR and the employees see them right away. "}Plan who works which shift each day. Pick a shift below, then click or drag over the cells. Late arrival, overtime and leave days are counted from this roster; public holidays are normal working days unless the roster says OFF.` : `Your shifts${isLead() ? " and your team's" : ""} as planned by HR.`}</p></div>
    ${edit || isHR() ? `<div class="row"><button class="btn" type="button" data-act="rs-export">${ic("download")}Excel</button><label class="btn">${ic("upload")}Import<input type="file" accept=".xlsx,.xls,.csv" id="rs-import" hidden></label></div>` : ""}</div>`;
  const bar = `<div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">${st.offs.length > 1 ? `<select id="rs-off" style="width:auto" aria-label="Office">${st.offs.map(o => `<option ${o===st.off?"selected":""}>${esc(o)}</option>`).join("")}</select>` : `<span class="tag">${esc(st.off)}</span>`}
    ${monthNav(st.ym, "rs-month")}<span class="small muted">${shifts.map(x => `${shiftChip(x)} ${esc(shiftHours(x))}`).join(" &nbsp; ")}</span></div>`;
  const tools = edit ? `<div class="row rs-pal" style="gap:8px;flex-wrap:wrap;align-items:center"><span class="small muted">Paint:</span>
      ${shifts.map(x => `<button type="button" class="btn sm ${paint===x.id?"pri":""}" data-act="rs-paint" data-v="${x.id}">${shiftChip(x)} ${esc(x.name)}</button>`).join("")}
      <button type="button" class="btn sm ${paint==="off"?"pri":""}" data-act="rs-paint" data-v="off"><span class="shc off">OFF</span> Day off</button><button type="button" class="btn sm ${paint===""?"pri":""}" data-act="rs-paint" data-v="">Clear</button>
      <span style="flex:1"></span><button class="btn sm" type="button" data-act="rs-week">Repeat week 1</button><button class="btn sm" type="button" data-act="rs-copy">Copy last month</button></div>
    <div class="note ${st.changes ? "warn" : ""}">${ic(st.changes ? "alert" : "check")}<div style="flex:1">${st.changes ? `<b>${st.changes} change${st.changes === 1 ? "" : "s"} not saved yet</b>` : st.doc?.updatedAt ? `Saved · ${fmt(st.doc.updatedAt.slice(0,10))} by ${esc(nm(st.doc.updatedBy))}` : "Not planned yet"}</div><button class="btn sm" type="button" data-act="rs-discard" ${st.changes ? "" : "disabled"}>Discard</button><button class="btn sm pri" type="button" data-act="rs-save" ${st.changes ? "" : "disabled"}>Save roster</button></div>
    ${!shifts.length ? `<div class="note warn">${ic("alert")}<div>No shifts defined for ${esc(st.off)} yet — add them in Settings → Attendance → Working hours per office.</div></div>` : ""}` : "";
  const dow = d => DOWL[parse(d).getDay()].slice(0, 2);
  const grid = st.people.length ? `<div class="tw rs-wrap"><table class="t rs"><thead><tr><th class="rs-n">Employee</th>${st.dds.map(d => `<th class="${hol[d] ? "rs-hol" : ""} ${[0,6].includes(parse(d).getDay()) ? "rs-we" : ""}" title="${esc(hol[d] || "")}">${Number(d.slice(8))}<span>${dow(d)}</span></th>`).join("")}<th class="r">Shifts</th></tr></thead><tbody>
      ${st.people.map(e => `<tr><td class="rs-n"><b>${esc(e.name)}</b><span class="small muted">${esc(e.empNo)}${divOf(e) ? " · " + esc(divOf(e)) : ""}</span></td>${st.dds.map(d => `<td class="rsc ${canRoster(e) ? "ed" : ""} ${d === today() ? "rs-today" : ""}" ${canRoster(e) ? `data-rsc="${e.id}|${d.slice(8,10)}"` : ""}>${rsCell(st.val(e.id, d))}</td>`).join("")}
        <td class="r num">${st.dds.filter(d => { const v = st.val(e.id, d); return v && v !== "off"; }).length}</td></tr>`).join("")}
      <tr class="rs-sum"><td class="rs-n small muted">On duty</td>${st.dds.map(d => `<td class="small">${shifts.map(x => { const n = st.people.filter(e => st.val(e.id, d) === x.id).length; return n ? `<div style="color:${esc(x.color)}">${esc(x.code)}${n}</div>` : ""; }).join("")}</td>`).join("")}<td></td></tr>
    </tbody></table></div>` : `<div class="empty">${edit ? `Nobody in ${esc(st.off)} works in shifts yet.` : "You're not on a shift roster."}</div>`;
  return head + `<section class="card"><div class="card-b stack">${bar}${tools}</div>${grid}</section>`;
}
function rsSet(key, eid, dd, v){ S.ui.rsEdit = S.ui.rsEdit || {}; const ed = S.ui.rsEdit[key] = S.ui.rsEdit[key] || {}; (ed[eid] = ed[eid] || {})[dd] = v; }
async function rsSave(){
  const st = rsState(); if(!st.changes) return;
  const now = new Date().toISOString(), docs = [], told = [];
  for(const [eid, o] of Object.entries(st.ed)){ const e = emp(eid); if(!canRoster(e)) continue;
    const doc = clone(rosterDoc(eid, st.ym) || {id:`${eid}_${st.ym}`, empId:eid, coId:e.companyId, office:e.office, month:st.ym, days:{}}); doc.days = doc.days || {};
    let upcoming = false; for(const [dd, v] of Object.entries(o)){ if((doc.days[dd] || "") === (v || "")) continue; if(v) doc.days[dd] = v; else delete doc.days[dd]; if(`${st.ym}-${dd}` >= today()) upcoming = true; }
    doc.coId = e.companyId; doc.office = e.office; doc.updatedAt = now; doc.updatedBy = S.me; docs.push(doc); if(upcoming && eid !== S.me) told.push(eid); }
  await run(async () => { for(const d of docs) await store.put("roster", d); delete S.ui.rsEdit[st.key];
    audit("roster_saved", `${st.off} ${st.ym}`, `${st.changes} change(s) · ${docs.length} employee(s)`);
    for(const id of told) await notify(id, `Your shifts for ${monthLabel(st.ym)} were updated`, `by ${nm(S.me)} — open My Schedule to see them`, "roster", "", "roster_changed",
      {heading:"Your shift schedule changed", intro:`${nm(S.me)} updated your shifts for ${monthLabel(st.ym)}. Open the HRM to see your schedule.`, cta:{label:"Open my schedule", go:"roster"}}); },
    `Roster saved${told.length ? ` · ${told.length} employee${told.length === 1 ? "" : "s"} notified` : ""}.`);
}
async function rsExport(){
  const st = rsState(); let X; try { X = await loadXLSX(); } catch(e){ toast("The spreadsheet tool couldn't load."); return; }
  const code = v => v === "off" ? "OFF" : v ? shiftById(v)?.code || "" : "";
  const rows = [["Employee ID","Name"].concat(st.dds.map(d => d))].concat(st.people.map(e => [e.empNo, e.name].concat(st.dds.map(d => code(st.val(e.id, d))))));
  const wb = X.utils.book_new(), ws = X.utils.aoa_to_sheet(rows); ws["!cols"] = [{wch:12},{wch:26}].concat(st.dds.map(() => ({wch:6}))); X.utils.book_append_sheet(wb, ws, "Roster");
  const help = X.utils.aoa_to_sheet([["Shift codes for " + st.off]].concat(SHIFTS(st.off).map(x => [x.code, x.name, shiftHours(x)])).concat([["OFF","Day off",""],[""],["Leave a cell empty for no plan. Keep the header row and the Employee ID column."]]));
  X.utils.book_append_sheet(wb, help, "Codes");
  await download(`Roster_${st.off.replace(/[^A-Za-z0-9]+/g, "_")}_${st.ym}.xlsx`, X.write(wb, {type:"array", bookType:"xlsx"}));
}
async function rsImport(file){
  const st = rsState(); let X; try { X = await loadXLSX(); } catch(e){ toast("The spreadsheet tool couldn't load."); return; }
  try { const wb = X.read(await file.arrayBuffer(), {type:"array", cellDates:false, raw:false}), rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, raw:false, defval:""});
    const h = rows.findIndex(r => r.some(c => /employee\s*id/i.test(String(c)))); if(h < 0){ toast("No “Employee ID” column found — use the Excel export as template."); return; }
    const head = rows[h].map(c => String(c).trim()), byCode = Object.fromEntries(SHIFTS(st.off).map(x => [x.code.toUpperCase(), x.id])); byCode.OFF = "off";
    const colDate = head.map(c => { const m = c.match(/^(\d{4})-(\d{2})-(\d{2})$/) || c.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); if(!m) return null; const d = m[1].length === 4 ? `${m[1]}-${m[2]}-${m[3]}` : `${m[3]}-${pad(m[2])}-${pad(m[1])}`; return d.slice(0,7) === st.ym ? d : null; });
    let n = 0, bad = 0, who = 0;
    for(const r of rows.slice(h + 1)){ const e = empByNo(r[head.findIndex(c => /employee\s*id/i.test(c))]); if(!e || e.office !== st.off || !canRoster(e)){ if(String(r[0]||"").trim()) who++; continue; }
      colDate.forEach((d, j) => { if(!d) return; const c = String(r[j] || "").trim().toUpperCase(); if(!c){ return; } const v = byCode[c]; if(!v){ bad++; return; } rsSet(st.key, e.id, d.slice(8,10), v); n++; }); }
    render(); toast(`${n} cells read${bad ? ` · ${bad} unknown codes skipped` : ""}${who ? ` · ${who} rows not in ${st.off}` : ""}. Check and press Save roster.`);
  } catch(e){ toast("This file couldn't be read."); }
}
/* dashboard: the next 7 days for a shift worker */
function myShiftCard(m){
  if(!usesShift(m)) return ""; const t = today(), days = Array.from({length:7}, (_, i) => addDays(t, i));
  return card("My shifts", "cal", "c3", `<div class="card-b row" style="gap:8px;flex-wrap:wrap">${days.map(d => { const r = rosterOf(m, d);
    return `<div class="rs-day ${d === t ? "today" : ""}"><span class="small muted">${DOWL[parse(d).getDay()].slice(0,3)} ${Number(d.slice(8))}</span>${r === "off" ? `<b class="muted">OFF</b>` : r ? `${shiftChip(r)}<span class="small">${esc(shiftHours(r))}</span>` : `<span class="small muted">—</span>`}</div>`; }).join("")}</div>`,
    `<button class="btn link" type="button" data-act="go" data-v="roster">Schedule ${ic("right")}</button>`);
}
function sdSettings(ro){
  const c = SD(), t = (p, l, v) => `<label class="f" style="max-width:130px"><span>${l}</span><input type="time" data-cfg="satDuty.${p}" value="${esc(v || "")}" ${ro ? "disabled" : ""}></label>`;
  return `<div class="card-h" style="border-top:1px solid var(--line)"><span class="tile c3">${ic("cal")}</span><h2>Saturday duty</h2></div>
    <div class="card-b stack"><p class="muted" style="margin:0">For divisions that take turns working on Saturday. In a week with Saturday duty the person works the shorter weekday hours plus the Saturday hours; other weeks the normal office hours. Duty is planned on the <b>Saturday Duty</b> page by HR, the supervisors and the chosen roster planners.</p>
      <div class="row" style="gap:12px;flex-wrap:wrap">${(cfg().divisions || []).map(d => `<label class="chk"><input type="checkbox" data-sddiv="${esc(d)}" ${(c.divisions || []).includes(d) ? "checked" : ""} ${ro ? "disabled" : ""}><span>${esc(d)}</span></label>`).join("")}</div>
      <div class="row" style="gap:12px;flex-wrap:wrap;align-items:end"><b class="small" style="min-width:150px">Mon–Fri in a duty week</b>${t("wk.start", "Start", c.wk?.start)}${t("wk.end", "End", c.wk?.end)}<label class="f" style="max-width:130px"><span>Break (min)</span><input type="number" min="0" max="180" data-cfg="satDuty.wk.breakMin" value="${Number(c.wk?.breakMin ?? 60)}" ${ro ? "disabled" : ""}></label></div>
      <div class="row" style="gap:12px;flex-wrap:wrap;align-items:end"><b class="small" style="min-width:150px">Saturday</b>${t("sat.start", "Start", c.sat?.start)}${t("sat.end", "End", c.sat?.end)}<label class="f" style="max-width:130px"><span>Break (min)</span><input type="number" min="0" max="180" data-cfg="satDuty.sat.breakMin" value="${Number(c.sat?.breakMin ?? 0)}" ${ro ? "disabled" : ""}></label></div></div>`;
}
/* Saturday Duty page: who works which Saturday (divisions in config.satDuty) */
function sdPeople(){
  const m = me(), mine = new Set(isHR() ? E().map(x => x.id) : [m?.id].concat(isLead() ? teamAll(m.id).map(x => x.id) : []).concat(E().filter(x => rosterDivs().includes(divOf(x))).map(x => x.id)));
  return E().filter(e => e.status !== "Resigned" && sdOn(e) && mine.has(e.id)).sort((a, b) => divOf(a).localeCompare(divOf(b)) || a.name.localeCompare(b.name));
}
function vSatDuty(){
  const ym = S.ui.sdYm || today().slice(0, 7), sats = []; for(let d = `${ym}-01`; d <= monthEnd(ym); d = addDays(d, 1)) if(parse(d).getDay() === 6) sats.push(d);
  const P = sdPeople(), c = SD(), on = (e, d) => rosterDoc(e.id, ym)?.days?.[d.slice(8, 10)] === "sat";
  const nav = `<div class="row"><button class="btn sm" type="button" data-act="sd-ym" data-v="${addMonths(ym + "-01", -1).slice(0, 7)}">${ic("left")}</button><b>${MONL[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}</b><button class="btn sm" type="button" data-act="sd-ym" data-v="${addMonths(ym + "-01", 1).slice(0, 7)}">${ic("right")}</button></div>`;
  return `<div class="page-h"><div><h1>Saturday Duty</h1><p>Tick who works on each Saturday. In that week they work ${esc(c.wk?.start || "?")}–${esc(c.wk?.end || "?")} Mon–Fri${c.wk?.breakMin ? ` (${c.wk.breakMin} min break)` : ""} and ${esc(c.sat?.start || "?")}–${esc(c.sat?.end || "?")} on Saturday${Number(c.sat?.breakMin) ? "" : " (no break)"}. Other weeks: normal office hours.</p></div>${nav}</div>
  <section class="card">${!(c.divisions || []).length ? `<div class="empty"><b>No division uses Saturday duty yet</b>${isHR() ? "Choose the divisions in Settings → Working hours → Saturday duty." : ""}</div>` : !P.length ? `<div class="empty">Nobody to show.</div>` :
    `<div class="tw"><table class="t"><thead><tr><th>Employee</th>${sats.map(d => `<th class="r">${fmtS(d)}${holMap(P[0])[d] ? ` <span class="tag">holiday</span>` : ""}</th>`).join("")}</tr></thead><tbody>
    ${P.map(e => `<tr><td class="wide">${who(e.id, divOf(e))}</td>${sats.map(d => `<td class="r">${canRoster(e) ? `<input type="checkbox" data-sd="${e.id}|${d}" ${on(e, d) ? "checked" : ""} aria-label="${esc(e.name)} ${d}">` : on(e, d) ? `<span class="pill p-info">Duty</span>` : `<span class="muted">—</span>`}</td>`).join("")}</tr>`).join("")}
    <tr class="grp"><td><b>On duty</b></td>${sats.map(d => `<td class="r"><b>${P.filter(e => on(e, d)).length}</b></td>`).join("")}</tr></tbody></table></div>`}</section>`;
}
async function sdToggle(key, val){
  const [eid, d] = key.split("|"), e = emp(eid); if(!e || !canRoster(e)) return; const ym = d.slice(0, 7), dd = d.slice(8, 10);
  const doc = clone(rosterDoc(eid, ym) || {id:`${eid}_${ym}`, empId:eid, coId:e.companyId, office:e.office, month:ym, days:{}}); doc.days = doc.days || {};
  if(val) doc.days[dd] = "sat"; else delete doc.days[dd];
  doc.coId = e.companyId; doc.office = e.office; doc.updatedAt = new Date().toISOString(); doc.updatedBy = S.realEmpId || S.me;
  await run(async () => { await store.put("roster", doc);
    if(val && eid !== S.me && d >= today()) await notify(eid, `Saturday duty on ${fmt(d)}`, `That week: ${SD().wk?.start}–${SD().wk?.end} Mon–Fri, ${SD().sat?.start}–${SD().sat?.end} on Saturday`, "satduty", "", "roster_changed"); },
    val ? `${first(eid)} is on duty on ${fmt(d)}.` : "Removed.");
}
function hoursSettings(ro){
  const offs = cfg().offices || []; if(!offs.length) return "";
  return sdSettings(ro) + `<div class="card-h" style="border-top:1px solid var(--line)"><span class="tile c3">${ic("clock")}</span><h2>Working hours per office</h2></div>
    <div class="card-b stack"><p class="muted" style="margin:0">Each office works <b>office hours</b> (the general hours above, or its own) or <b>shifts</b>. For shifts, HR defines the shifts here and plans who works when in <b>Shift Roster</b>; late arrival, early leave and overtime are then counted from each person's shift, night shifts that end the next morning count as one shift, and public holidays are normal working days when the roster says so. Single employees can be set differently on their profile (Working hours). Offices are added in Settings → Organization.</p>
    ${offs.map(o => { const os = offSched(o), mode = os.mode === "shift" ? "shift" : os.mode === "office" ? "office" : "", list = SHIFTS(o), n = E().filter(e => e.office === o && e.status !== "Resigned").length, P = `officeHours.${o}`;
      return `<div class="card" style="box-shadow:none"><div class="card-b stack" style="gap:12px"><div class="row" style="gap:12px;align-items:center"><b style="flex:1">${esc(o)} <span class="muted" style="font-weight:400">· ${n} employee${n === 1 ? "" : "s"}</span></b>
          <label class="f" style="margin:0;min-width:260px"><span>Working hours</span><select data-cfg="${esc(P)}.mode" ${ro?"disabled":""}><option value="" ${!mode?"selected":""}>Office hours — general (${esc(sched().start)}–${esc(sched().end)})</option><option value="office" ${mode==="office"?"selected":""}>Office hours — own for this office</option><option value="shift" ${mode==="shift"?"selected":""}>Shifts (roster)</option></select></label></div>
        ${mode === "office" ? `<div class="fields"><label class="f"><span>Work starts</span><input type="time" data-cfg="${esc(P)}.start" value="${esc(os.start || sched().start)}" ${ro?"disabled":""}></label>
            <label class="f"><span>Work ends</span><input type="time" data-cfg="${esc(P)}.end" value="${esc(os.end || sched().end)}" ${ro?"disabled":""}></label>
            <label class="f"><span>Grace (minutes)</span><input type="number" min="0" max="120" data-cfg="${esc(P)}.grace" value="${Number(os.grace ?? sched().grace)||0}" ${ro?"disabled":""}></label>
            <label class="f"><span>Standard break (minutes)</span><input type="number" min="0" max="240" data-cfg="${esc(P)}.breakMin" value="${Number(os.breakMin ?? sched().breakMin ?? 60)}" ${ro?"disabled":""}></label></div>
          <div class="row">${[1,2,3,4,5,6,0].map(w => `<label class="chk"><input type="checkbox" data-offwd="${esc(o)}" data-w="${w}" ${(os.workdays || sched().workdays || []).includes(w)?"checked":""} ${ro?"disabled":""}><span>${DOWL[w].slice(0,3)}</span></label>`).join("")}</div>` : ""}
        ${mode === "shift" ? `<div class="tw"><table class="t"><thead><tr><th>Code</th><th>Shift</th><th>Hours</th><th class="r">Break</th><th class="r">Grace</th><th></th></tr></thead><tbody>
            ${list.map(x => `<tr><td>${shiftChip(x)}</td><td>${esc(x.name)}</td><td class="nw">${esc(shiftHours(x))}${toMin(x.end) <= toMin(x.start) ? ` <span class="small muted">(ends next day)</span>` : ""}</td><td class="r num">${x.end1 && x.start2 ? "split" : `${Number(x.breakMin ?? 60)} min`}</td><td class="r num">${Number(x.grace)||0} min</td><td class="r">${ro ? "" : `<button class="btn link" type="button" data-act="shift-edit" data-id="${x.id}">Edit</button>`}</td></tr>`).join("") || `<tr><td colspan="6"><div class="empty">No shifts yet — add the shifts this office uses (e.g. Morning, Middle, Evening).</div></td></tr>`}</tbody></table></div>
          ${ro ? "" : `<div><button class="btn sm" type="button" data-act="shift-new" data-v="${esc(o)}">${ic("plus")}Add shift</button></div>`}` : ""}</div></div>`; }).join("")}</div>`;
}
function mShift(){
  const x = shiftById(S.modal.id) || {id:S.modal.nid || (S.modal.nid = uid("sh")), office:S.modal.off, code:"", name:"", start:"07:00", end:"15:00", end1:"", start2:"", breakMin:60, grace:10, color:SH_COLORS[SHIFTS(S.modal.off).length % SH_COLORS.length]};
  const k = "shift-" + x.id, isNew = !shiftById(x.id), f = (n, l, type, more = "") => `<label class="f"><span>${l}</span><input type="${type}" name="${n}" value="${esc(dv(k, n, x[n] ?? ""))}" ${more}></label>`;
  const used = (S.R.roster || []).some(r => Object.values(r.days || {}).some(d => Object.values(d).includes(x.id)));
  return `<form data-draft="${k}" data-submit="shift" data-id="${x.id}" novalidate><div class="md-h"><span class="tile c3">${ic("clock")}</span><h2>${isNew ? "New shift" : esc(x.name)} <span class="muted" style="font-weight:400">· ${esc(x.office || "")}</span></h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields">${f("code","Code (on the roster)","text",'maxlength="3" placeholder="P"')}${f("name","Name","text",'placeholder="Pagi"')}
    ${f("start","Starts","time")}${f("end","Ends","time")}${f("breakMin","Break (minutes)","number",'min="0" max="240"')}
    ${f("end1","Split shift — first part ends (optional)","time")}${f("start2","Split shift — second part starts (optional)","time")}${f("grace","Grace before late (minutes)","number",'min="0" max="120"')}
    <label class="f"><span>Colour</span><select name="color">${SH_COLORS.map(c => `<option value="${c}" ${dv(k,"color",x.color)===c?"selected":""} style="color:${c}">● ${c}</option>`).join("")}</select></label></div>
    <p class="small muted">A shift that ends earlier than it starts (e.g. 23:00–07:00 or 15:00–00:00) ends the next day; its scans are counted on the day it starts. For a split shift (e.g. 06:00–12:00 and 21:30–22:30) set Starts 06:00, Ends 22:30 and the two split times — the time in between counts as the break.</p>
    ${S.ui.shiftErr ? `<ul class="errs"><li>${esc(S.ui.shiftErr)}</li></ul>` : ""}</div>
  <div class="md-f">${isNew ? "" : `<button class="btn" type="button" data-act="shift-del" data-id="${x.id}">${ic("trash")}${used ? "Archive" : "Delete"}</button>`}<span style="flex:1"></span><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save</button></div></form>`;
}
async function saveShift(id){
  const k = "shift-" + id, x0 = shiftById(id) || {id, office:S.modal.off}, x = Object.assign({}, x0); delete x.coId;
  for(const n of ["code","name","start","end","end1","start2","color"]) x[n] = String(dv(k, n, x0[n] ?? (n === "start" ? "07:00" : n === "end" ? "15:00" : n === "color" ? SH_COLORS[SHIFTS(x.office).length % SH_COLORS.length] : "")) || "").trim();
  x.code = x.code.toUpperCase().slice(0, 3); x.breakMin = Math.max(0, Math.min(900, Number(dv(k,"breakMin",x0.breakMin ?? 60)) || 0)); x.grace = Math.max(0, Math.min(120, Number(dv(k,"grace",x0.grace ?? 10)) || 0));
  if(!x.code || !x.name || !/^\d\d:\d\d$/.test(x.start) || !/^\d\d:\d\d$/.test(x.end)){ S.ui.shiftErr = "Code, name, start and end are required."; renderModal(); return; }
  if(!!x.end1 !== !!x.start2){ S.ui.shiftErr = "For a split shift fill in both split times, or leave both empty."; renderModal(); return; }
  if(x.end1){ const [a, b] = shiftSpan(x), at = t => { let m = toMin(t); if(m < a) m += 1440; return m; }, e1 = at(x.end1), s2 = at(x.start2);
    if(!(a < e1 && e1 < s2 && s2 < b)){ S.ui.shiftErr = "The split times must fall between the start and the end, first part ending before the second starts."; renderModal(); return; }
    x.breakMin = s2 - e1; }
  else { delete x.end1; delete x.start2; }
  if(x.code === "OFF" || SHIFTS(x.office).some(o => o.id !== x.id && o.code === x.code)){ S.ui.shiftErr = `The code ${x.code} is already used in ${x.office}.`; renderModal(); return; }
  const list = (cfg().shifts || []).filter(o => o.id !== x.id).concat([x]); S.ui.shiftErr = ""; S.modal = null; delete S.drafts[k];
  await setCfg("shifts", list);
}
function orgSelect(k, name, label, list, cur, more=""){
  const opts = [...new Set((cfg()[list]||[]).concat(cur ? [cur] : []))], v = dv(k, name, cur || "");
  return `<label class="f"><span>${label}</span><select name="${name}" ${more}><option value="">Select ${label.toLowerCase()}</option>${opts.map(o => `<option ${v===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>`;
}
function staleRev(id){
  const cur = S.R.employees.find(x => x.id === id);
  if(S.modal?.rev != null && cur && Number(cur.rev || 0) !== Number(S.modal.rev || 0)){ toast(`${cur.name}'s record was changed by someone else while you were editing. Close it and open it again to see the latest version.`); return true; }
  return false;
}
/* permanent delete (Admin) — for wrong entries, test accounts or people who never joined. Leavers should be set to Resigned instead. */
function empFootprint(id){
  const R = S.R, n = (c, f) => (R[c] || []).filter(f).length;
  return {requests:n("requests", r => r.empId === id), approvedLeave:n("requests", r => r.empId === id && r.status === "approved"), attendance:n("attendance", a => a.empId === id),
    payslips:n("payslips", x => x.empId === id), reviews:n("reviews", r => r.empId === id) + n("appraisals", a => a.empId === id && ["shared","acknowledged","closed"].includes(a.status)),
    reports:reports(id).map(x => x.id)};
}
function mEmpDel(){
  const e = emp(S.modal.id); if(!e) return `<div class="md-b">Employee not found.</div>`;
  const fp = empFootprint(e.id), history = fp.approvedLeave + fp.attendance + fp.payslips + fp.reviews, typed = dv("empdel", "confirm", "");
  return `<form data-draft="empdel" data-submit="empdel" novalidate><div class="md-h"><span class="tile c6">${ic("trash")}</span><h2>Delete ${esc(e.name)} permanently?</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
    <div class="md-b stack">
      <div class="note warn">${ic("alert")}<div><b>This can't be undone.</b> The employee record, private data, contracts, leave requests, attendance, payslips, reviews and notifications of ${esc(first(e.id))} are removed${e.userId ? `, and their sign-in account is deleted` : ""}. The audit log keeps a record of the deletion.</div></div>
      ${history ? `<div class="note">${ic("info")}<div><b>${esc(first(e.id))} already has history:</b> ${[fp.approvedLeave && `${fp.approvedLeave} approved leave`, fp.attendance && `${fp.attendance} month(s) of attendance`, fp.payslips && `${fp.payslips} payslip(s)`, fp.reviews && `${fp.reviews} review(s)`].filter(Boolean).join(", ")}.
        If they worked here and left, set their status to <b>Resigned</b> instead — the history stays for audits and legal records. <button class="btn link" type="button" data-act="emp-edit" data-id="${e.id}">Edit status instead</button></div></div>` : ""}
      ${fp.reports.length ? `<ul class="errs"><li>${esc(first(e.id))} is the direct supervisor of ${fp.reports.map(nm).map(esc).join(", ")}. Give them another supervisor first.</li></ul>` : ""}
      <label class="f"><span>Type <b>${esc(e.name)}</b> to confirm</span><input type="text" name="confirm" autocomplete="off" value="${esc(typed)}" ${fp.reports.length ? "disabled" : ""}></label>
      ${S.ui.delErr ? `<ul class="errs"><li>${esc(S.ui.delErr)}</li></ul>` : ""}
    </div><div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn bad" type="submit" ${fp.reports.length ? "disabled" : ""}>${ic("trash")}Delete permanently</button></div></form>`;
}
async function deleteEmp(){
  const e = emp(S.modal.id); if(!e || !realAdmin() || e.id === S.realEmpId || e.system) return;
  const typed = String(dv("empdel", "confirm", "") || "").trim();
  if(typed.toLowerCase() !== e.name.trim().toLowerCase()){ S.ui.delErr = `Type the full name exactly: ${e.name}`; renderModal(); markInvalid([document.querySelector('#modal [name="confirm"]')].filter(Boolean)); return; }
  if(reports(e.id).length){ S.ui.delErr = "Reassign their team first."; renderModal(); return; }
  const id = e.id, name = e.name, R = S.R;
  const own = {requests:x => x.empId === id, attendance:x => x.empId === id, appraisals:x => x.empId === id, reviews:x => x.empId === id, notifs:x => x.to === id, reminders:x => x.empId === id, payslips:x => x.empId === id, links:x => x.empId === id};
  S.ui.delBusy = true; S.ui.delErr = "";
  const ok = await run(async () => {
    if(e.userId && S.mode === "db") await window.HRM.deleteAccount(id);
    if(S.mode === "db" && window.HRM?.kiosk){ try { await window.HRM.kiosk("forget", {empId:id, pin:true, all:true}); } catch(err){} }
    for(const [c, f] of Object.entries(own)) for(const x of (R[c] || []).filter(f)){
      if(c === "payslips" && x.file && window.HRM?.removePayslip) { try { await window.HRM.removePayslip(x.file); } catch(err){} }
      await store.del(c, x.id);
    }
    for(const t of (R.tasks || []).filter(t => (t.memberIds || []).includes(id))) await store.put("tasks", Object.assign(clone(t), {memberIds:t.memberIds.filter(m => m !== id), done:(t.done || []).filter(m => m !== id)}));
    await store.del("employees", id);
    if(e.userId && S.mode === "db") for(const p of [`pv/${e.userId}/d/self`, `pv/${e.userId}/d/team`, `rd/${e.userId}`]) { try { await S.db.doc(p).delete(); } catch(err){} }
    audit("employee_deleted", name, `${e.empNo || ""}${e.userId ? " · sign-in account deleted" : ""}`);
  }, `${name} was deleted permanently.`);
  S.ui.delBusy = false;
  if(ok){ S.modal = null; delete S.drafts.empdel; renderModal(); go("directory"); }
}
async function saveEmp(){
  const fromCand = S.modal.cand ? S.D.candidates.find(c => c.id === S.modal.cand) : null, e0 = S.modal.id ? emp(S.modal.id) : null;
  if(e0 && staleRev(e0.id)) return;
  const k = "emp-" + (S.modal.id || S.modal.cand || "new");
  const base = e0 || {name:fromCand?.name||"", email:fromCand?.email||"", phone:fromCand?.phone||"", position:fromCand?.position||"", division:divOf(fromCand), gender:"", role:"employee", jobLevel:"Staff", supervisorId:"", joinDate:addDays(today(),7), status:"Active", companyId:"", empNo:""};
  if(!e0) base.empNo = nextEmpNo(dv(k,"companyId",""));
  const e = e0 ? clone(e0) : {id:uid("e"), contracts:[], notes:[]};
  for(const n of ["workMode","companyId","name","empNo","email","phone","gender","position","supervisorId","role","joinDate","birthDate","status","exitDate","exitReason","office","division","jobLevel","attName","nickname","holCal"]) e[n] = (dv(k,n,base[n]||"")||"").toString().trim();
  if(!HCAL[e.holCal]) e.holCal = "ID";
  { const wd = String(dv(k,"workDays", (base.workDays || []).join(",")) || "").split(",").filter(x => x !== "").map(Number).filter(n => n >= 0 && n <= 6), def = schedBase(e).workdays || [1,2,3,4,5];
    e.workDays = wd.length && [...wd].sort().join() !== [...def].sort().join() ? [...new Set(wd)].sort() : null;
    const ss = dv(k,"satStart",base.satHours?.start||""), se = dv(k,"satEnd",base.satHours?.end||"");
    e.satHours = (e.workDays || def).includes(6) && /^\d\d:\d\d$/.test(ss) && /^\d\d:\d\d$/.test(se) && se > ss ? {start:ss, end:se, breakMin:dv(k,"satNoBreak", base.satHours ? !Number(base.satHours.breakMin) : true) ? 0 : Number(schedBase(e).breakMin ?? 60)} : null;
    if(isHR() && e0) e.rosterFor = String(dv(k,"rosterFor",(base.rosterFor||[]).join("|")) || "").split("|").filter(Boolean); }
  if(isHR()) e.payroll = !!dv(k,"payroll",!!base.payroll);
  e.role = roleFor(e.jobLevel, isAdmin() ? !!dv(k,"hrAdmin",base.role==="hrd") : base.role === "hrd");
  if(!e.jobLevel){ S.ui.empErr = "Choose a job level."; render(); return; }
  /* promotion / position change (4.34): HR says what kind of change it is; recorded in careerLog + timeline, the employee is emailed (no salary) */
  let career = null;
  if(e0 && isHR() && (e.position !== (e0.position || "") || e.jobLevel !== (e0.jobLevel || ""))){
    const kind = dv(k,"careerKind",""), from = dv(k,"careerFrom",today());
    if(!kind){ S.ui.empErr = "The position or job level changed — choose Promotion, Position change or Correction below the Position field."; render(); return; }
    if(kind !== "correction"){ career = {id:uid("c"), date:/^\d{4}-\d{2}-\d{2}$/.test(from) ? from : today(), kind, from:{position:e0.position || "", jobLevel:e0.jobLevel || ""}, to:{position:e.position, jobLevel:e.jobLevel}, by:S.realEmpId || S.me};
      e.careerLog = (e.careerLog || []).concat([career]);
      e.notes = (e.notes || []).concat([{id:uid("n"), date:career.date, kind:"Career", by:career.by, text:`${kind === "promotion" ? "Promotion" : "Position change"}: ${career.from.position || "—"} (${career.from.jobLevel || "—"}) → ${career.to.position || "—"} (${career.to.jobLevel || "—"}), effective ${fmt(career.date)}.`}]); }
  }
  if(e.status !== "Resigned"){ e.exitDate = ""; e.exitReason = ""; } else if(!e.exitDate){ S.ui.empErr = "Add the last working day for a resigned employee."; render(); return; }
  e.supervisorId = e.supervisorId || null;
  if(!e.name || !e.position || !e.joinDate || !e.office || !e.division){ S.ui.empErr = "Name, position, division, office and join date are required."; render(); return; }
  /* the date of birth is the password of the payslip PDF, so every employee needs one */
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.birthDate)){ S.ui.empErr = "Add the date of birth — it's the password of the payslip PDF."; render(); return; }
  if(e.birthDate > addDays(today(), -365 * 15) || e.birthDate < "1930-01-01"){ S.ui.empErr = "Check the date of birth — the employee would be younger than 15 or older than 95."; render(); return; }
  if(COS().length && !coById(e.companyId)){ S.ui.empErr = "Choose the company (PT)."; render(); return; }
  if(!e.empNo){ S.ui.empErr = "Add the Employee ID."; render(); return; }
  e.empNo = e.empNo.toUpperCase();
  { const other = empByNo(e.empNo, S.R.employees.filter(x => x.id !== e.id)); if(other){ S.ui.empErr = `Employee ID ${e.empNo} is already used${String(other.empNo).toUpperCase() !== e.empNo ? " (as the earlier ID)" : ""} by ${other.name}.`; render(); return; } }
  if(e0 && e0.companyId && e0.companyId !== e.companyId) e.notes = (e.notes||[]).concat([{id:uid("n"), date:today(), kind:"Note", by:S.me, text:`Moved from ${coById(e0.companyId)?.name || e0.companyId} to ${coById(e.companyId)?.name || e.companyId}.`}]);
  e.attName = attNames(e.attName).length ? String(e.attName).split(",").map(x => x.trim()).filter(Boolean).join(", ") : "";
  // people can scan at any office's machine, so attendance names must be unique across the whole company
  { const mine = attNames(e.attName); const dup = mine.length && E().find(x => x.id !== e.id && x.status !== "Resigned" && attNames(x.attName).some(n => mine.includes(n)));
    if(dup){ S.ui.empErr = `The attendance name “${e.attName}” is already used by ${dup.name}${dup.office ? ` (${dup.office})` : ""}. People can scan at any office, so attendance names must be unique across the company — use e.g. “Siti R”, and change it on the machine too.`; render(); return; } }
  let p = e.supervisorId, hop = 0; while(p && hop++ < 50){ if(p === e.id){ S.ui.empErr = "That supervisor would create a reporting loop."; render(); return; } p = emp(p)?.supervisorId; }
  let shifted = "";
  if(e0 && isHR()){ const sh = joinShift(e0, e.joinDate);
    if(sh && dv(k,"shiftContract",true)){ shifted = patchContract(e, {start:sh.start, end:sh.end});
      if(shifted) e.notes = (e.notes||[]).concat([{id:uid("n"), date:today(), kind:"Contract", by:S.me, text:`Join date corrected ${fmt(e0.joinDate)} → ${fmt(e.joinDate)}; ${e0.contract.type} contract moved: ${shifted}.`}]); } }
  if(!e0){
    const ctype = dv(k,"ctype","PKWT"), cstart = dv(k,"cstart", e.joinDate), cend = ctype === "PKWTT" ? null : dv(k,"cend", addDays(cstart, ctDays(ctype)));
    const cprob = ctype === "PKWT" ? Number(dv(k,"cprob",3)) || 0 : 0;
    const c = {type:ctype, no:(dv(k,"cno","")||"").trim(), start:cstart, end:cend}; if(cprob){ c.prob = cprob; c.probEnd = probEndOf(cstart, cprob); c.quotaPending = true; } if(e.status !== "Resigned") e.status = "Active";   // 4.39: probation is shown from the contract
    e.contract = c; e.contracts = [c];
    e.quotaLog = noQuota(ctype) || cprob ? [] : grantEntries(readGrants(e, k, ctype), `${ctype} contract — initial quota`, cstart);
    e.notes = [{id:uid("n"), date:today(), kind:"Contract", by:S.me, text:`${fromCand ? `Hired through recruitment (${fromCand.source}).` : "Employee record created."} ${ctype} contract ${c.start ? "from "+fmt(c.start) : ""}${c.end ? " to "+fmt(c.end) : ""}.`}];
  }
  S.ui.empErr = ""; S.modal = null; delete S.drafts[k];
  if(e0 && e0.status !== "Resigned" && e.status === "Resigned" && S.mode === "db" && window.HRM?.kiosk) window.HRM.kiosk("forget", {empId:e.id, pin:true}).catch(() => {});   // leavers: face data & PIN deleted (UU PDP)
  const changed = e0 ? Object.keys(e).filter(x => JSON.stringify(e[x]) !== JSON.stringify(e0[x]) && !["rev","updatedAt","updatedBy"].includes(x)) : [];
  await run(async () => {
    await store.put("employees", e);
    audit(e0 ? "employee_updated" : fromCand ? "employee_hired" : "employee_created", `${e.empNo} ${e.name}`, e0 ? "changed: " + changed.join(", ") + (shifted ? ` · contract moved: ${shifted}` : "") : "");
    if(fromCand){ const c = clone(fromCand); c.stage = "hired"; c.employeeId = e.id; await store.put("candidates", c); }
    if(career){ const pro = career.kind === "promotion", lv = career.from.jobLevel !== career.to.jobLevel;
      await notify(e.id, pro ? "Congratulations on your promotion!" : "Your position has been updated", `${career.to.position}${lv ? ` · ${career.to.jobLevel}` : ""} · from ${fmt(career.date)}`, "profile", e.id, "career",
        {heading:pro ? `Congratulations on your promotion, ${e.nickname || first(e.id)}!` : "Your position has been updated",
         intro:pro ? `We're pleased to let you know that you have been promoted to ${career.to.position}${lv ? ` (${career.to.jobLevel})` : ""}, effective ${fmt(career.date)}. Thank you for your hard work and dedication — we're proud to have you on the team and look forward to your continued success.` : `This is to let you know that your position has changed to ${career.to.position}${lv ? ` (${career.to.jobLevel})` : ""}, effective ${fmt(career.date)}. If you have any questions, please contact HRD.`,
         rows:[["Previous position", `${career.from.position || "—"}${lv ? ` (${career.from.jobLevel || "—"})` : ""}`], ["New position", `${career.to.position || "—"}${lv ? ` (${career.to.jobLevel || "—"})` : ""}`], ["Effective from", fmt(career.date)]].concat(divOf(e) ? [["Division", divOf(e)]] : []),
         tone:"ok", cta:{label:"Open my profile", go:"profile", ref:e.id}}); }
    if(!e0 && e.supervisorId) await notify(e.supervisorId, `New team member: ${e.name}`, `${e.position} · starts ${fmt(e.joinDate)}`, "profile", e.id, "team_member",
      {heading:`${e.name} is joining your team`, intro:`${e.name} was added to the HRM with you as their direct supervisor.`, rows:[["Position", e.position || "—"], ["Division", divOf(e) || "—"], ["Office", e.office || "—"], ["Start date", fmt(e.joinDate)]], tone:"ok", cta:{label:"View profile", go:"profile", ref:e.id}});
  }, fromCand ? `${e.name} hired as ${e.empNo}.` : `${e.name} saved.`);
  if(!e0) go("profile", {id:e.id});
  if(autoInvite() && (!e0 || (e0.email || "").toLowerCase() !== (e.email || "").toLowerCase()) && canInvite(emp(e.id))) inviteEmp(e.id);
}
/* Correct the CURRENT contract (typo in the number or dates) — no new history entry, no leave quota. */
function mContractEdit(){
  const e = emp(S.modal.id), c = e.contract || {}, k = "cte-"+e.id;
  return `<form data-draft="${k}" data-submit="ctedit" novalidate><div class="md-h"><span class="tile c2">${ic("edit")}</span><h2>Edit contract · ${esc(e.name)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="note">${ic("info")}<div>Use this to fix a mistake in the current ${esc(c.type || "")} contract. Nothing is added to the contract history or the leave quota. For an extension or a new contract use <b>New / renew</b>.</div></div>
    <div class="fields"><label class="f"><span>Contract type</span><input type="text" value="${esc(c.type || "")}" disabled></label>
    
    <label class="f"><span>Start</span><input type="date" name="start" value="${esc(dv(k,"start",c.start||""))}"></label>
    ${c.end ? `<label class="f"><span>End</span><input type="date" name="end" value="${esc(dv(k,"end",c.end))}"></label>` : ""}</div></div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save changes</button></div></form>`;
}
/* Replace contract `old` by `nw` in e.contract and in its history entry; returns a short "what changed" text or "". */
function patchContract(e, nw){
  const old = e.contract; if(!old) return "";
  const diff = [["no","Contract no."],["start","Start"],["end","End"]].filter(([f]) => f in nw && (old[f]||"") !== (nw[f]||"")).map(([f,l]) => `${l} ${f==="no" ? (old[f]||"—") : fmt(old[f])} → ${f==="no" ? (nw[f]||"—") : fmt(nw[f])}`);
  if(!diff.length) return "";
  const hist = e.contracts || [], same = x => x.type === old.type && (x.no||"") === (old.no||"") && x.start === old.start && (x.end||null) === (old.end||null);
  let i = -1; for(let j = hist.length - 1; j >= 0; j--) if(same(hist[j])){ i = j; break; }
  e.contract = Object.assign({}, old, nw); e.contracts = i >= 0 ? hist.map((x, j) => j === i ? e.contract : x) : hist.concat([e.contract]);
  return diff.join(", ");
}
async function saveContractEdit(){
  if(staleRev(S.modal.id)) return;
  const e = clone(emp(S.modal.id)), k = "cte-"+e.id, c = e.contract || {};
  const nw = {no:(dv(k,"no",c.no||"")||"").trim(), start:dv(k,"start",c.start||""), end:c.end ? dv(k,"end",c.end) : null};
  if(!nw.start){ toast("Add the start date."); return; }
  if(nw.end && nw.end < nw.start){ toast("End date must be after the start date."); return; }
  const what = patchContract(e, nw);
  if(!what){ S.modal = null; delete S.drafts[k]; renderModal(); toast("Nothing changed."); return; }
  e.notes = (e.notes||[]).concat([{id:uid("n"), date:today(), kind:"Contract", by:S.me, text:`${c.type} contract corrected: ${what}.`}]);
  S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("employees", e); audit("contract_corrected", `${e.empNo} ${e.name}`, what); }, "Contract updated.");
}
function mContract(){
  const e = emp(S.modal.id), k = "ct-"+e.id, type = dv(k,"type","PKWT"), start = dv(k,"start", e.contract?.end ? addDays(e.contract.end,1) : today());
  const prob = type === "PKWT" ? Number(dv(k,"prob", (e.contracts || []).length ? 0 : 3)) || 0 : 0;
  return `<form data-draft="${k}" data-submit="contract" novalidate><div class="md-h"><span class="tile c2">${ic("doc")}</span><h2>New contract · ${esc(e.name)}</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields"><label class="f"><span>Contract type</span><select name="type" data-rerender="1">${ctTypesFor(e, type).map(t => `<option ${type===t?"selected":""}>${t}</option>`).join("")}</select></label>
    ${probField(k, type, "prob", (e.contracts || []).length ? 0 : 3)}
    <label class="f"><span>Start</span><input type="date" name="start" value="${esc(start)}"></label>
    ${type !== "PKWTT" ? `<label class="f"><span>End</span><input type="date" name="end" value="${esc(dv(k,"end", addDays(start, ctDays(type))))}"></label>` : ""}</div>
    ${prob ? `<p class="small muted" style="margin:0">Probation until <b>${fmt(probEndOf(start, prob))}</b> · reviews on day ${probDays().initial}, ${probDays().mid} and ${probDays().final}.</p>` : ""}
    ${seeSalary() ? (() => { const cur = salaryAt(e.id, today()); return `<div class="fields"><label class="f"><span>Basic salary (Rp)</span><input type="text" inputmode="numeric" name="salBasic" placeholder="e.g. 4500000" value="${esc(dv(k,"salBasic", cur?.basic ?? ""))}"><small>Confidential — only HRD, Finance and the GM see it. Year 1 of this contract; later years come from the salary review.</small></label>
      <label class="f"><span>Transport + phone (Rp)</span><input type="text" inputmode="numeric" name="salTransport" placeholder="e.g. 500000" value="${esc(dv(k,"salTransport", cur?.transport ?? ""))}"></label></div>`; })() : ""}
    ${prob ? `<p class="small muted" style="margin:0">A <b>Probation</b> badge shows on the profile until HR confirms the probation.</p>` : `<label class="chk"><input type="checkbox" name="status" ${dv(k,"status",true)?"checked":""}><span>Set employee status to Active</span></label>`}
    ${noQuota(type) || prob ? noQuotaNote(type, prob) : grantFields(e, k, type)}
    ${dv(k,"grant",true) && (e.contracts || []).length ? (() => { const exp = expiring(e), carry = typesFor(e).filter(([x,t]) => t.track && t.carry).map(([x,t]) => [t.name, balance(e.id, x).avail]).filter(([, v]) => v > 0);
      return carry.length || exp.length ? `<div class="note">${ic("info")}<div>${carry.length ? `<b>Carried over:</b> ${carry.map(([n, v]) => `${esc(n)} ${v} day${v === 1 ? "" : "s"} left stay${v === 1 ? "s" : ""} and the new quota is added on top.`).join(" ")}` : ""}${exp.length ? `${carry.length ? "<br>" : ""}<b>Expire with this renewal:</b> ${exp.map(([x, v]) => `${esc(LT()[x].name)} ${v} day${v === 1 ? "" : "s"}`).join(", ")} (not carried over).` : ""}</div></div>` : ""; })() : ""}</div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save contract</button></div></form>`;
}
/* probation inside a PKWT (contract form + new employee form; PKWTT has none — it usually follows a PKWT). name = draft field for the months */
function probField(k, type, name, def){
  if(!type === "PKWT") return "";
  const m = Number(dv(k, name, def)) || 0, opts = [0,1,2,3,4,5,6];
  return `<label class="f"><span>Probation period</span><select name="${name}" data-rerender="1">${opts.map(n => `<option value="${n}" ${m === n ? "selected" : ""}>${n ? `${n} month${n > 1 ? "s" : ""}` : `No probation`}</option>`).join("")}</select>
    <small>${m ? "The contract still counts from its start date. Unpaid Leave only until HR confirms the probation; then the leave quota is added." : "Starts directly as Active."}</small></label>`;
}
const noQuotaNote = (type, prob) => noQuota(type) ? `<div class="note">${ic("info")}<div>${type === "SPK" ? "SPK contracts get" : "Interns get"} no leave quota — Unpaid Leave only.</div></div>`
  : prob ? `<div class="note">${ic("info")}<div>No leave quota during the probation (Unpaid Leave only). The quota for this ${esc(type)} contract is added automatically when HR confirms the probation.</div></div>` : "";
function grantFields(e, k, ctype){
  const def = grantDefaults(e, ctype), on = dv(k,"grant",true);
  if(!Object.keys(def).length) return "";
  return `<div class="stack" style="gap:10px"><label class="chk"><input type="checkbox" name="grant" ${on?"checked":""}><span><b>Add leave quota for this ${ctype === "Probation" ? "probation" : "contract"}</b><br><span class="small muted">Defaults come from Settings → Leave Types. Adjust if needed.</span></span></label>
    ${on ? `<div class="fields">${Object.entries(def).map(([t,v]) => `<label class="f"><span>${esc(LT()[t].name)}</span><input type="number" min="0" max="365" step="0.5" name="g:${t}" value="${esc(dv(k,"g:"+t,v))}"></label>`).join("")}</div>` : ""}</div>`;
}
const readGrants = (e, k, ctype) => dv(k,"grant",true) ? Object.fromEntries(Object.entries(grantDefaults(e, ctype)).map(([t,v]) => [t, Number(dv(k,"g:"+t,v)) || 0])) : {};
async function saveContract(){
  if(staleRev(S.modal.id)) return;
  const e = clone(emp(S.modal.id)), k = "ct-"+e.id, type = dv(k,"type","PKWT"), start = dv(k,"start", e.contract?.end ? addDays(e.contract.end,1) : today());
  const prob = type === "PKWT" ? Number(dv(k,"prob", (e.contracts || []).length ? 0 : 3)) || 0 : 0;
  const c = {type, no:(dv(k,"no","")||"").trim(), start, end: type === "PKWTT" ? null : dv(k,"end", addDays(start, ctDays(type)))};
  if(prob){ c.prob = prob; c.probEnd = probEndOf(start, prob); c.quotaPending = true; }
  if(c.end && c.end < c.start){ toast("End date must be after the start date."); return; }
  const gon = !!dv(k,"grant",true), exp = gon ? expiring(e) : [], at = c.start <= today() ? today() : c.start;
  const salB = seeSalary() ? rpIn(dv(k,"salBasic","")) : 0, salT = seeSalary() ? rpIn(dv(k,"salTransport","")) : 0;
  const x0 = exp.map(([t, v]) => ({id:uid("g"), date:at, type:t, delta:-v, reason:`Unused ${LT()[t].name} expired at contract renewal (not carried over)`, by:S.me}));
  e.contract = c; e.contracts = (e.contracts||[]).concat([c]); if(prob || dv(k,"status",true)) e.status = "Active";   // 4.39: status is Active / Resigned; probation shows from the contract
  e.quotaLog = (e.quotaLog||[]).concat(x0);
  const g = noQuota(type) || prob ? [] : grantEntries(readGrants(e, k, type), `${type} contract — added on ${e.contracts.length > 1 ? "renewal" : "new contract"}`, c.start <= today() ? today() : c.start);
  e.quotaLog = (e.quotaLog||[]).concat(g);
  e.notes = (e.notes||[]).concat([{id:uid("n"), date:today(), kind:"Contract", by:S.me, text:`New ${type} contract: ${fmt(c.start)}${c.end?" – "+fmt(c.end):" (permanent)"}${prob ? `, probation ${prob} month(s) until ${fmt(c.probEnd)}` : ""}.${g.length ? " Leave quota added: " + g.map(x => `${LT()[x.type].name} +${x.delta}`).join(", ") + "." : ""}${x0.length ? " Expired (not carried over): " + x0.map(x => `${LT()[x.type].name} ${x.delta}`).join(", ") + "." : ""}`}]);
  S.modal = null; delete S.drafts[k];
  await run(async () => { await store.put("employees", e);
    if(salB){ const cur = salaryAt(e.id, c.start); if(!cur || cur.basic !== salB || (cur.transport || 0) !== salT || cur.from !== c.start) await salaryAdd(e.id, {id:uid("s"), from:c.start, basic:salB, transport:salT, source:"contract", ref:`${type} ${c.start}`, by:S.realEmpId || S.me, at:new Date().toISOString()}); }
    audit("contract_added", `${e.empNo} ${e.name}`, `${type} ${c.start}..${c.end || "permanent"}${g.length ? " · quota +" + g.map(x => x.type + " " + x.delta).join(", ") : ""}`); await notify(e.id, "Your contract was updated", `${type}${c.end ? " until "+fmt(c.end) : " (permanent)"}${g.length ? " · leave quota added" : ""}`, "profile", e.id, "contract",
    {heading:"Your contract was updated", intro:`HR recorded a ${e.contracts.length > 1 ? "contract renewal" : "new contract"} on your profile.`, rows:[["Type", type], ["Start", fmt(c.start)], ["End", c.end ? fmt(c.end) : "Permanent"]].concat(prob ? [["Probation", `${prob} month(s), until ${fmt(c.probEnd)}`]] : []).concat(g.length ? [["Leave quota added", g.map(x => `${LT()[x.type].name} +${x.delta}`).join(", ")]] : []), cta:{label:"View my contract", go:"profile", ref:e.id}}); }, g.length ? "Contract saved and leave quota added." : "Contract saved.");
}

/* ---------- reminders ---------- */
function vReminders(){
  const all = S.D.reminders.concat(autoReminders()), t = today();
  const open = all.filter(r => !r.done).sort((a,b) => a.date.localeCompare(b.date)), done = all.filter(r => r.done);
  const groups = [["Overdue", open.filter(r => r.date < t)], ["Next 30 days", open.filter(r => r.date >= t && diffDays(t, r.date) <= 30)], ["Later", open.filter(r => diffDays(t, r.date) > 30)]];
  const row = r => `<div class="li"><span class="tile ${r.type==="training"?"c4":r.type==="contract"?"c2":r.type==="probation"?"c3":"c1"}" style="width:38px;height:38px">${ic(r.type==="training"?"clip":r.type==="contract"||r.type==="probation"?"doc":"clock")}</span>
    <div class="grow"><b style="font-weight:600;display:block">${esc(r.title)}</b><span class="small muted">${fmt(r.date)} · ${REM_TYPES[r.type]}${r.empId?` · ${esc(nm(r.empId))}`:""} · for ${(r.audience||[]).map(a => a==="all"?"everyone":a==="hrd"?"HRD":a).join(", ")}${r.auto?" · created automatically from the contract":""}</span>${r.note?`<br><span class="small">${esc(r.note)}</span>`:""}</div>
    ${r.auto ? (isHR()?`<button class="btn sm" type="button" data-act="contract-new" data-id="${r.empId}">Renew</button>`:"") : isHR() ? (r.done ? `<button class="btn sm" type="button" data-act="rem-undo" data-id="${r.id}">Reopen</button>` : `<button class="btn sm" type="button" data-act="rem-done" data-id="${r.id}">${ic("check")}Done</button>`) : ""}
    ${!r.auto && isHR() ? `<button class="ib plain" type="button" data-act="rem-del" data-id="${r.id}" aria-label="Delete reminder">${ic("trash")}</button>` : ""}</div>`;
  return `<div class="page-h"><div><h1>Contracts & Reminders</h1><p>Contract and probation end dates are added automatically ${cfg().contractReminderDays||30} days ahead. HRD can add sessions such as trainings or evaluations and choose who sees them.</p></div>
    ${isHR() ? `<button class="btn pri" type="button" data-act="rem-new">${ic("plus")}Add reminder</button>` : ""}</div>
  ${groups.map(([l, list]) => `<section class="card"><div class="card-h"><h2>${l}</h2><span class="tag">${list.length}</span></div>${list.length ? `<div class="list">${list.map(row).join("")}</div>` : `<div class="empty">Nothing here.</div>`}</section>`).join("")}
  ${done.length ? `<section class="card"><div class="card-h"><h2>Completed</h2></div><div class="list">${done.map(row).join("")}</div></section>` : ""}`;
}
function mRem(){
  const k = "rem", pre = S.modal.emp || "";
  const aud = dv(k,"audience", pre ? ["hrd","supervisor"] : ["hrd"]);
  return `<form data-draft="${k}" data-submit="rem" novalidate><div class="md-h"><span class="tile c2">${ic("clock")}</span><h2>Add reminder</h2><button class="ib plain" type="button" data-act="close" aria-label="Close">${ic("x")}</button></div>
  <div class="md-b"><div class="fields"><label class="f full"><span>Title</span><input type="text" name="title" value="${esc(dv(k,"title",""))}" placeholder="e.g. Customer service training"></label>
    <label class="f"><span>Date</span><input type="date" name="date" value="${esc(dv(k,"date",addDays(today(),7)))}"></label>
    <label class="f"><span>Type</span><select name="type">${Object.entries(REM_TYPES).map(([v,l]) => `<option value="${v}" ${dv(k,"type","training")===v?"selected":""}>${l}</option>`).join("")}</select></label>
    <label class="f full"><span>Employee <span class="muted" style="font-weight:400">(optional)</span></span><select name="empId"><option value="">Not about a specific employee</option>${E().map(e => `<option value="${e.id}" ${dv(k,"empId",pre)===e.id?"selected":""}>${esc(e.name)}</option>`).join("")}</select></label></div>
    <fieldset style="border:0;padding:0;margin:0"><legend style="font-size:.8rem;font-weight:600;color:var(--ink2);margin-bottom:8px">Show to</legend><div class="row">
      ${[["hrd","HRD"],["supervisor","Employee's supervisor"],["employee","The employee"],["all","Everyone"]].map(([v,l]) => `<label class="chk"><input type="checkbox" name="audience" data-multi="1" value="${v}" ${aud.includes(v)?"checked":""}><span>${l}</span></label>`).join("")}</div></fieldset>
    <label class="f"><span>Note</span><textarea name="note">${esc(dv(k,"note",""))}</textarea></label>
    ${S.ui.remErr ? `<ul class="errs"><li>${esc(S.ui.remErr)}</li></ul>` : ""}</div>
  <div class="md-f"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn pri" type="submit">Save reminder</button></div></form>`;
}
async function saveRem(){
  const k = "rem", pre = S.modal.emp || "";
  const r = {id:uid("m"), title:(dv(k,"title","")||"").trim(), date:dv(k,"date",addDays(today(),7)), type:dv(k,"type","training"), empId:dv(k,"empId",pre)||null,
    audience:dv(k,"audience", pre ? ["hrd","supervisor"] : ["hrd"]), note:(dv(k,"note","")||"").trim(), done:false, createdBy:S.me};
  if(!r.title || !r.date){ S.ui.remErr = "Add a title and date."; render(); return; }
  if(!r.audience.length){ S.ui.remErr = "Choose who should see this reminder."; render(); return; }
  S.ui.remErr = ""; S.modal = null; delete S.drafts[k];
  await run(async () => {
    await store.put("reminders", r); audit("reminder_added", r.title, r.date);
    const targets = new Set(); if(r.empId && r.audience.includes("employee")) targets.add(r.empId);
    if(r.empId && r.audience.includes("supervisor") && emp(r.empId)?.supervisorId) targets.add(emp(r.empId).supervisorId);
    if(r.audience.includes("all")) activeE().forEach(e => targets.add(e.id));
    if(r.audience.includes("hrd")) activeE().filter(e => e.role === "hrd").forEach(e => targets.add(e.id));
    for(const to of targets) if(to !== S.me) await notify(to, `Reminder: ${r.title}`, `${REM_TYPES[r.type] || "Reminder"} · ${fmt(r.date)}`, "dashboard", null, "reminder",
      {heading:r.title, intro:`${nm(S.me)} added a ${String(REM_TYPES[r.type] || "reminder").toLowerCase()} for ${fmt(r.date)}${r.empId && r.empId !== to ? ` about ${nm(r.empId)}` : ""}.`, rows:[["Date", fmt(r.date)], ["Type", REM_TYPES[r.type] || "Reminder"]], quote:r.note || "", tone:"warn", cta:{label:"Open HRM", go:"dashboard", ref:""}});
  }, "Reminder saved.");
}

/* ---------- settings ---------- */
function vSettings(){
  const tabs = [["types","Leave Types","hr"],["rules","Leave & Contract Rules","hr"],["holidays","Holidays","hr"],["attendance","Attendance","hr"],["aptpl","Review Templates","hr"],
    ["flows","Approval Flows","admin"],["org","Organization","admin"],["company","Company","admin"],["notif","Notifications","hr"]];
  if(!tabs.some(t => t[0] === S.ui.stab)) S.ui.stab = "types";
  const tab = S.ui.stab, owner = tabs.find(t => t[0] === tab)[2], ro = owner === "admin" ? !isAdmin() : !isHR(), roS = !isAdmin(), roQ = !isHR();
  let body = "";
  if(tab === "flows"){
    const rows = [["wfh","Work From Home"]].concat(Object.entries(LT()).map(([k,t]) => [k, t.name]));
    const hrds = activeE().filter(x => x.role === "hrd"), head = hrdHead(), cur = emp(cfg().hrdApprover) || head;
    const hrdCard = `<div class="card-b stack" style="border-bottom:1px solid var(--line)"><h3 class="sub" style="margin:0">Who approves the “HRD” step</h3>
      <p class="muted" style="margin:0">Every “HRD” step goes to one person. Leave it on automatic to use the head of HR (the HRD who doesn't report to another HRD)${head ? ` — now <b>${esc(head.name)}</b>` : ""}.</p>
      <div class="fields"><label class="f"><span>HRD approver</span><select data-cfg="hrdApprover" ${ro ? "disabled" : ""}><option value="">Automatic — head of HR${head ? ` (${esc(head.name)})` : ""}</option>${hrds.map(x => `<option value="${x.id}" ${cfg().hrdApprover === x.id ? "selected" : ""}>${esc(x.name)} · ${esc(x.position)}</option>`).join("")}</select></label>
        <label class="f"><span>Backup approver</span><select data-cfg="hrdBackup" ${ro ? "disabled" : ""}><option value="">None — another HRD</option>${activeE().filter(x => x.id !== cur?.id && (x.role === "hrd" || x.role === "gm" || x.admin)).map(x => `<option value="${x.id}" ${cfg().hrdBackup === x.id ? "selected" : ""}>${esc(x.name)} · ${esc(x.position)}</option>`).join("")}</select><small>Used when the HRD approver applies for leave themselves, or has left.</small></label>
        <label class="f"><span>General Manager approver</span><select data-cfg="gmApprover" ${ro ? "disabled" : ""}><option value="">Automatic${gmList()[0] ? ` — ${esc(gmList()[0].name)}` : ""}</option>${gmList().map(x => `<option value="${x.id}" ${cfg().gmApprover === x.id ? "selected" : ""}>${esc(x.name)} · ${esc(x.position || "")}</option>`).join("")}</select><small>Who approves the “General Manager” step. Choices: everyone with a General Manager job level.</small></label></div>
      ${hrds.length > 1 ? `<p class="small muted" style="margin:0">Other HRD staff (${esc(hrds.filter(x => x.id !== cur?.id).map(x => x.name).join(", "))}) keep their HRD access but don't receive approval requests.</p>` : ""}</div>`;
    const G = FLOW_GROUPS.find(x => x[0] === S.ui.flowG) || FLOW_GROUPS[0], FL = flowsOf(G[0]), cnt = g => activeE().filter(x => !x.system && flowGroup(x) === g).length;
    const noSup = activeE().filter(x => !x.system && flowGroup(x) === "nosup");
    body = hrdCard + `<div class="card-b stack"><p class="muted" style="margin:0">Each request goes through the steps in order. A step is skipped if it would be the requester themselves or the same person as an earlier step. Changes apply to new requests; requests already in progress keep their flow.</p>
      <div class="tabs" role="tablist" style="padding:0">${FLOW_GROUPS.map(([g, l]) => `<button type="button" role="tab" data-act="flow-g" data-v="${g}" aria-selected="${G[0] === g}">${esc(l)} <span class="tag">${cnt(g)}</span></button>`).join("")}</div>
      <p class="small muted" style="margin:0">${esc(G[3])}${G[0] === "nosup" && noSup.length ? ` Now: ${noSup.slice(0, 8).map(x => esc(x.name)).join(", ")}${noSup.length > 8 ? ` +${noSup.length - 8}` : ""}.` : ""}</p></div>
    <div class="tw"><table class="t rt"><thead><tr><th>Request type</th><th>Approval steps</th></tr></thead><tbody>${rows.map(([k,l]) => { const f = FL[k] || [];
      const avail = Object.keys(APPROVERS).filter(a => G[0] === "staff" || a !== "supervisor" || G[0] === "lead").concat(JOBS().filter(j => j.access !== "gm" && j.access !== "staff").map(j => "job:" + j.name)).filter(a => !f.includes(a));
      return `<tr><td class="wide"><b style="font-weight:600">${esc(l)}</b><br><span class="small muted">${f.length} layer${f.length===1?"":"s"}</span></td><td class="wide"><div class="flow-row">${f.map((a,i) => `${i?`<span class="arrow">${ic("right")}</span>`:""}<span class="flow-step">${i+1}. ${esc(apLabel(a))}${ro?"":`
        ${i>0?`<button type="button" data-act="flow-mv" data-g="${G[0]}" data-k="${k}" data-i="${i}" data-v="-1" aria-label="Move earlier">${ic("left")}</button>`:""}${i<f.length-1?`<button type="button" data-act="flow-mv" data-g="${G[0]}" data-k="${k}" data-i="${i}" data-v="1" aria-label="Move later">${ic("right")}</button>`:""}
        ${f.length>1?`<button type="button" data-act="flow-rm" data-g="${G[0]}" data-k="${k}" data-i="${i}" aria-label="Remove step">${ic("x")}</button>`:""}`}</span>`).join("")}
        ${!ro && avail.length ? `<select class="flow-add" data-g="${G[0]}" data-k="${k}" aria-label="Add approval step" style="width:auto;min-height:32px;padding:4px 8px"><option value="">+ Add step</option>${avail.map(a => `<option value="${esc(a)}">${esc(apLabel(a))}${a.startsWith("job:")?" (job level)":""}</option>`).join("")}</select>` : ""}</div></td></tr>`; }).join("")}</tbody></table></div>`;
  } else if(tab === "types"){
    body = `<div class="card-b"><p class="muted">Leave quota lives on each employee's profile. HRD sets how many days are added automatically when a contract is created or renewed: per PKWT contract, for a PKWTT contract if that is different (e.g. maternity 3 months), for staff on the Australian public-holiday calendar if different (e.g. annual 16), and for probation. At a renewal the unused days of a type are <b>carried over</b> only if “Carry over” is ticked (Annual Leave); the other types start fresh. Types without “Limit by quota” have no balance, e.g. Unpaid Leave. Changes save when you leave a field.</p>
      <p class="small muted" style="margin-top:6px">HRD sets the quota columns. Admin sets the leave type structure (name, quota limit, counting, paid, document, eligibility, active).</p></div>
    <div class="tw"><table class="t"><thead><tr><th>Name</th><th>Limit by quota</th><th>Added per contract (PKWT)</th><th>PKWTT, if different</th><th>AU holidays, if different</th><th>Added on probation</th><th>Max times (lifetime)</th><th>Carry over at renewal</th><th>Counted in</th><th>Paid</th><th>Document</th><th>For</th><th>Active</th></tr></thead><tbody>${Object.entries(LT()).map(([k,t]) => `<tr>
      <td><input type="text" data-cfg="leaveTypes.${k}.name" value="${esc(t.name)}" ${roS?"disabled":""} style="min-width:170px"></td>
      <td><input type="checkbox" data-cfg="leaveTypes.${k}.track" ${t.track?"checked":""} ${roS?"disabled":""} aria-label="Limit by quota"></td>
      <td><input type="number" min="0" max="365" data-cfg="leaveTypes.${k}.renewal" value="${Number(t.renewal)||0}" ${roQ||!t.track?"disabled":""} style="width:84px" aria-label="Days added on renewal"></td>
      <td><input type="number" min="0" max="365" data-cfg="leaveTypes.${k}.pkwtt" value="${has(t.pkwtt) ? Number(t.pkwtt) : ""}" placeholder="same" ${roQ||!t.track?"disabled":""} style="width:84px" aria-label="Days added for a permanent (PKWTT) contract"></td>
      <td><input type="number" min="0" max="365" data-cfg="leaveTypes.${k}.au" value="${has(t.au) ? Number(t.au) : ""}" placeholder="same" ${roQ||!t.track?"disabled":""} style="width:84px" aria-label="Days added for staff on the Australian public-holiday calendar"></td>
      <td><input type="number" min="0" max="365" data-cfg="leaveTypes.${k}.probation" value="${Number(t.probation)||0}" ${roQ||!t.track?"disabled":""} style="width:84px" aria-label="Days added on probation"></td>
      <td><input type="number" min="0" max="20" data-cfg="leaveTypes.${k}.maxUses" value="${Number(t.maxUses)||""}" placeholder="no limit" ${roQ?"disabled":""} style="width:84px" aria-label="Maximum times this leave can be taken (lifetime)"></td>
      <td><input type="checkbox" data-cfg="leaveTypes.${k}.carry" ${t.carry?"checked":""} ${roQ||!t.track?"disabled":""} aria-label="Carry the unused days over at renewal"></td>
      <td><select data-cfg="leaveTypes.${k}.unit" ${roS?"disabled":""}><option value="work" ${t.unit==="work"?"selected":""}>Working days</option><option value="calendar" ${t.unit==="calendar"?"selected":""}>Calendar days</option></select></td>
      <td><input type="checkbox" data-cfg="leaveTypes.${k}.paid" ${t.paid?"checked":""} ${roS?"disabled":""} aria-label="Paid"></td>
      <td><input type="checkbox" data-cfg="leaveTypes.${k}.doc" ${t.doc?"checked":""} ${roS?"disabled":""} aria-label="Requires document"></td>
      <td><select data-cfg="leaveTypes.${k}.gender" ${roS?"disabled":""}><option value="all" ${t.gender==="all"?"selected":""}>Everyone</option><option value="F" ${t.gender==="F"?"selected":""}>Female</option><option value="M" ${t.gender==="M"?"selected":""}>Male</option></select></td>
      <td><input type="checkbox" data-cfg="leaveTypes.${k}.active" ${t.active?"checked":""} ${roS?"disabled":""} aria-label="Active"></td></tr>`).join("")}</tbody></table></div>`;
  } else if(tab === "rules"){
    const n = (p, l, h) => `<label class="f"><span>${l}</span><input type="number" min="0" max="365" data-cfg="${p}" value="${p.split(".").reduce((o,x)=>o?.[x], cfg())}" ${ro?"disabled":""}><small>${h}</small></label>`;
    body = `<div class="card-b fields">${n("wfhMaxPerMonth","WFH days per month","0 means no limit.")}${n("contractFlagMonths","Flag contracts (months before end)","Fixed-term contracts (PKWT) are marked amber from this many months before they end, on the dashboard and lists. Default 6.")}${n("contractReminderDays","Contract reminder (days before end)","The last days before a contract or probation ends: marked red and added to Reminders.")}</div>`;
  } else if(tab === "holidays"){
    const hc = S.ui.holTab || "ID", hs = [...(cfg().holidays||[])].filter(h => hCountry(h) === hc).sort((a,b) => a.date.localeCompare(b.date));
    const years = [...new Set(hs.map(h => h.date.slice(0,4)))], users = activeE().filter(e => !e.system && holCal(e) === hc).length;
    const missing = (HOL_PRESET[hc] || []).filter(([d]) => !hs.some(h => h.date === d)).length;
    body = `<div class="card-b stack"><div class="row" style="justify-content:space-between"><div class="seg">${Object.entries(HCAL).map(([c, l]) => `<button type="button" data-act="holtab" data-v="${c}" aria-pressed="${hc === c}">${l} (${c})</button>`).join("")}</div><span class="small muted">${users} employee${users === 1 ? "" : "s"} follow the ${HCAL[hc]} calendar · set per person in Profile → Edit</span></div>
      <p class="muted">${hc === "ID" ? "Indonesian public holidays and collective leave days (cuti bersama) from the SKB 3 Menteri. Public holidays are days off. For each cuti bersama choose how it's treated: <b>deducts annual leave</b> (office closed, 1 day taken from everyone's annual leave — the default), <b>company holiday</b> (office closed, no deduction) or <b>normal working day</b>." : "Australian national public holidays observed in every state (New Year, Australia Day, Easter, Anzac Day, Christmas, Boxing Day and their substitute days). Add state days yourself — e.g. Labour Day or King's Birthday — and tick the office they apply to. Not counted as leave days or absences."}</p>
      ${hc === "ID" ? `<label class="f" style="max-width:340px"><span>Take cuti bersama from annual leave starting</span><input type="date" data-cfg="cbFrom" value="${esc(cfg().cbFrom || CB_FROM_DEFAULT)}" ${ro ? "disabled" : ""}><small>Earlier cuti bersama aren't deducted — set this to 1 January if you haven't deducted this year's days by hand.</small></label>` : ""}
      ${ro || !missing ? "" : `<div class="note">${ic("cal")}<div><b>${missing} official ${HCAL[hc]} holiday${missing === 1 ? "" : "s"} for 2026–2027 not added yet.</b> <button class="btn sm" type="button" data-act="hol-preset" data-v="${hc}">${ic("plus")}Add the official ${hc} list</button></div></div>`}</div>
    <div class="list">${years.map(y => `<div class="li" style="background:var(--sunk);font-weight:600">${y}<span class="small muted" style="font-weight:400">· ${hs.filter(h => h.date.startsWith(y)).length} day(s)</span></div>` + hs.filter(h => h.date.startsWith(y)).map(h => `<div class="li"><span class="tag">${fmt(h.date)} · ${DOWL[parse(h.date).getDay()].slice(0,3)}</span><span class="grow">${esc(h.name)}${h.kind === "cuti" ? ` <span class="pill ${cbMode(h) === "deduct" ? "p-pending" : cbMode(h) === "work" ? "p-neutral" : "p-info"}">cuti bersama</span>${ro ? ` <span class="small muted">· ${CB_MODES[cbMode(h)]}</span>` : ` <select class="cb-mode" data-holmode="${(cfg().holidays||[]).indexOf(h)}" aria-label="How ${esc(h.name)} is treated">${Object.entries(CB_MODES).map(([k, l]) => `<option value="${k}" ${cbMode(h) === k ? "selected" : ""}>${l}</option>`).join("")}</select>`}` : ""} <span class="small muted">· ${h.offices?.length ? h.offices.map(esc).join(", ") : "all offices"}</span></span>${ro?"":`<button class="ib plain" type="button" data-act="hol-del" data-i="${(cfg().holidays||[]).indexOf(h)}" aria-label="Remove ${esc(h.name)}">${ic("trash")}</button>`}</div>`).join("")).join("") || `<div class="empty">No ${HCAL[hc]} holidays added yet.</div>`}</div>
    ${ro ? "" : `<form class="card-b row" data-draft="hol" data-submit="hol" style="border-top:1px solid var(--line);align-items:flex-end"><label class="f" style="flex:0 1 180px"><span>Date</span><input type="date" name="date" value="${esc(dv("hol","date",""))}"></label>
      <label class="f" style="flex:1 1 220px"><span>Name</span><input type="text" name="name" value="${esc(dv("hol","name",""))}" placeholder="${hc === "AU" ? "e.g. King's Birthday" : "e.g. Hari Suci Nyepi"}"></label>
      <label class="f" style="flex:0 1 300px"><span>Type</span><select name="kind"><option value="">Public holiday — not a working day</option>${Object.entries(CB_MODES).map(([k, l]) => `<option value="cuti:${k}" ${dv("hol","kind","") === "cuti:" + k ? "selected" : ""}>Cuti bersama — ${l.toLowerCase()}</option>`).join("")}</select></label><button class="btn pri" type="submit">Add ${hc} holiday</button>
      <fieldset style="border:0;padding:0;margin:0;flex:1 1 100%"><legend class="small muted" style="margin-bottom:6px">Applies to (leave empty for all offices)</legend><div class="row">${(cfg().offices||[]).map(o => `<label class="chk"><input type="checkbox" name="offices" data-multi="1" value="${esc(o)}" ${(dv("hol","offices",[])||[]).includes(o)?"checked":""}><span>${esc(o)}</span></label>`).join("")}</div></fieldset></form>`}`;
  } else if(tab === "access"){
    const accts = [...S.D.employees].filter(e => e.status !== "Resigned").sort((a,b) => (b.admin?1:0) - (a.admin?1:0) || (b.role==="hrd"?1:0) - (a.role==="hrd"?1:0) || a.name.localeCompare(b.name));
    const ex = COLS.reduce((n,c) => n + S.D[c].filter(x => x.example).length, 0);
    const Y = `<span class="up">✓</span>`, N = `<span class="muted">—</span>`;
    const matrix = [["View own profile, apply leave & WFH", Y,Y,Y,Y,Y],["Approve team requests, write team reviews", N,Y,Y,Y,Y],["Company-wide view of all employees", N,N,Y,Y,Y],
      ["Employees, contracts, leave quotas, import", N,N,N,Y,Y],["Recruitment, attendance upload, reminders, announcements, review tasks", N,N,N,Y,Y],
      ["Leave quotas & rules, holidays, attendance hours, review criteria", N,N,N,Y,Y],["Approval flows, organization, job levels & access types", N,N,N,N,Y],
      ["Company branding", N,N,N,N,Y],["Which events send email (Settings → Notifications)", N,N,N,Y,Y],["Grant HRD / Admin access, remove sample data", N,N,N,N,Y]];
    body = `<div class="card-b stack"><h3 class="sub" style="margin:0">Who can do what</h3>
      <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t"><thead><tr><th>Permission</th><th>Staff</th><th>Supervisor / Manager</th><th>General Manager</th><th>HRD</th><th>Admin</th></tr></thead><tbody>
        ${matrix.map(r => `<tr><td style="white-space:normal">${r[0]}</td>${r.slice(1).map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="small muted">Supervisor, Manager and General Manager come from each person's job level (Organization → Job levels). HRD, Payroll (Finance) and Admin access are given per person below. Payroll can upload salaries and publish payslips; HRD and Admin can too.</p></div>
    <div class="card-h" style="border-top:1px solid var(--line)"><h2>System access</h2></div>
    <div class="tw"><table class="t rt"><thead><tr><th>Person</th><th>Job level</th><th>HRD access</th><th>Payroll</th><th>Admin</th><th>2-step sign-in</th></tr></thead><tbody>
      ${accts.map(e => `<tr><td class="wide">${who(e.id, e.system ? "System account" : e.position)}</td><td data-l="Job level">${esc(e.system ? "—" : jobOf(e))}</td>
        <td data-l="HRD access"><input type="checkbox" data-access="hrd" data-id="${e.id}" ${e.role==="hrd"?"checked":""} ${e.system?"disabled":""} aria-label="HRD access for ${esc(e.name)}"></td>
        <td data-l="Payroll"><input type="checkbox" data-access="payroll" data-id="${e.id}" ${e.payroll?"checked":""} ${e.system?"disabled":""} aria-label="Payroll access for ${esc(e.name)}"></td>
        <td data-l="Admin"><input type="checkbox" data-access="admin" data-id="${e.id}" ${e.admin?"checked":""} aria-label="Admin access for ${esc(e.name)}"></td>
        <td data-l="2-step">${mfaCell(e)}</td></tr>`).join("")}</tbody></table></div>
    <p class="small muted" style="padding:0 18px">Two-step verification is <b>required</b> for Admin, HRD, GM/Director and Payroll (Finance): until they verify with their authenticator app the database gives them no data. It's optional for everyone else. Everyone is signed out after 30 minutes without activity.</p>
    <div class="card-h" style="border-top:1px solid var(--line)"><h2>Data</h2></div>
    <div class="card-b stack"><p class="muted">Remove the fictional sample company before going live. This deletes ${ex} sample record(s) — employees, requests, candidates, reviews, attendance, announcements and notifications marked as samples — plus anything that belongs to the removed sample employees. Settings, offices, divisions and job levels are kept. This can't be undone.</p>
      <div>${ex ? sampleBtn() : `<span class="pill p-approved">No sample data left</span>`}</div></div>`;
  } else if(tab === "company"){
    const c = company();
    body = `<div class="card-b stack"><p class="muted">Shown in the sidebar for everyone. The logo is resized automatically; a wide PNG with a transparent background looks best.</p>
      <div class="row" style="gap:20px;align-items:center"><div class="logo-prev">${c.logo ? `<img src="${esc(assetSrc(c.logo))}" alt="Current logo">` : `<span class="logo" style="width:56px;height:56px;font-size:1.2rem">${esc(c.name.replace(/[^A-Za-z]/g,"").slice(0,2).toUpperCase())}</span>`}</div>
        ${ro ? "" : `<div class="row"><label class="btn">${ic("upload")}${c.logo ? "Change logo" : "Upload logo"}<input type="file" accept="image/*" id="logo-file" style="display:none"></label>${c.logo ? `<button class="btn bad" type="button" data-act="logo-del">Remove logo</button>` : ""}</div>`}</div>
      <div class="fields"><label class="f"><span>Company name</span><input type="text" data-cfg="company.name" value="${esc(c.name)}" ${ro?"disabled":""}></label>
        <label class="f"><span>Tagline under the name</span><input type="text" data-cfg="company.tagline" value="${esc(c.tagline)}" ${ro?"disabled":""}></label></div></div>
      ${companiesSection(ro)}`;
  } else if(tab === "org"){
    body = `<div class="card-b"><p class="muted">Offices and divisions used on employee profiles, filters and reports. Renaming updates every employee who uses that name. An entry can only be removed when no employee uses it.</p></div>
      ${jobSection(ro)}${orgSection("offices", ro)}${orgSection("divisions", ro)}`;
  } else if(tab === "attendance"){
    const sc = sched();
    body = `<div class="card-b stack"><p class="muted">Used to calculate late arrivals, early leave and absences in the Attendance Report.</p>
      <div class="fields"><label class="f"><span>Work starts</span><input type="time" data-cfg="schedule.start" value="${esc(sc.start)}" ${ro?"disabled":""}></label>
        <label class="f"><span>Work ends</span><input type="time" data-cfg="schedule.end" value="${esc(sc.end)}" ${ro?"disabled":""}></label>
        <label class="f"><span>Grace period (minutes)</span><input type="number" min="0" max="120" data-cfg="schedule.grace" value="${Number(sc.grace)||0}" ${ro?"disabled":""}><small>Check-ins within this many minutes after start aren't counted as late.</small></label>
        <label class="f"><span>Standard break (minutes)</span><input type="number" min="0" max="240" data-cfg="schedule.breakMin" value="${Number(sc.breakMin ?? 60)}" ${ro?"disabled":""}><small>Breaks shorter than this are reported as untaken break. 0 turns it off.</small></label></div>
      <fieldset style="border:0;padding:0;margin:0"><legend style="font-size:.8rem;font-weight:600;color:var(--ink2);margin-bottom:8px">Working days</legend><div class="row">${[1,2,3,4,5,6,0].map(w => `<label class="chk"><input type="checkbox" data-wd="${w}" ${(sc.workdays||[]).includes(w)?"checked":""} ${ro?"disabled":""}><span>${DOWL[w]}</span></label>`).join("")}</div></fieldset></div>`;
    body += hoursSettings(ro) + machineSettings(ro) + kioskSettings(ro);
  } else if(tab === "notif"){
    const groups = [...new Set(Object.values(NOTIFY).map(d => d[5]))], noMail = activeE().filter(e => !e.system && (!e.email || /@example\.com$/i.test(e.email)));
    body = `<div class="card-b stack"><div class="note ${mailPaused() ? "warn" : ""}">${ic(mailPaused() ? "alert" : "mail")}<div style="flex:1"><label class="chk"><input type="checkbox" data-cfg="mailPaused" ${mailPaused() ? "checked" : ""} ${ro ? "disabled" : ""}><span><b>Pause all email notifications</b></span></label>
        <span class="small muted">${mailPaused() ? "Paused — no notification emails are sent; everything still appears in the bell. Invitations and password emails still go out. Untick to send emails again (changes made while paused are not emailed afterwards)." : "Stops every notification email at once, e.g. while you set up data. The bell keeps working."}</span></div></div>
      <p class="muted">Every event below always appears in the person's notification bell. Tick <b>Email</b> to also send it to their work email — sent by the HRM's mail server, only to employees in the directory, with a button that opens the right page.</p>
      ${noMail.length ? `<div class="note warn">${ic("alert")}<div><b>${noMail.length} active employee${noMail.length === 1 ? "" : "s"} without a real work email</b> (${esc(noMail.slice(0, 4).map(e => e.name).join(", "))}${noMail.length > 4 ? "…" : ""}) won't receive emails. Add the email on their profile.</div></div>` : `<div class="note">${ic("check")}<div>Every active employee has a work email on file.</div></div>`}
      <label class="chk"><input type="checkbox" data-cfg="autoInvite" ${autoInvite() ? "checked" : ""} ${ro ? "disabled" : ""}><span><b>Send an invitation automatically when an employee is added</b><br><span class="muted small">New employees (added one by one or imported) and changed emails get an email with a link to set their password and sign in. You can also send or resend it from the profile or System → Accounts.</span></span></label>
      <div class="row"><button class="btn" type="button" data-act="mail-test">${ic("mail")}Send a test email to me</button><span class="small muted">${esc(me()?.email || "No email on your profile")}</span></div></div>
    ${gcalCard(ro)}
    ${groups.map(g => `<div class="card-h" style="border-top:1px solid var(--line)"><h2>${esc(g)}</h2></div>
      <div class="tw"><table class="t rt nt-t"><thead><tr><th>Event</th><th>Sent to</th><th class="c">In-app</th><th class="c">Email</th></tr></thead><tbody>
      ${Object.entries(NOTIFY).filter(([, d]) => d[5] === g).map(([k, d]) => `<tr><td data-l="Event"><span class="nt-ev"><span class="tile c${d[3]}">${ic(d[2])}</span><b>${esc(d[0])}</b></span></td>
        <td data-l="Sent to" class="muted">${esc(d[1])}</td><td data-l="In-app" class="c">${ic("check")}</td>
        <td data-l="Email" class="c"><label class="sw"><input type="checkbox" data-cfg="notify.${k}" ${emailOn(k) ? "checked" : ""} ${ro ? "disabled" : ""} aria-label="Email for ${esc(d[0])}"><span></span></label></td></tr>`).join("")}</tbody></table></div>`).join("")}`;
  } else if(tab === "aptpl"){ body = apTplSettings(ro);
  } else {
    const cr = cfg().criteria || [];
    body = `<div class="card-b"><p class="muted">Supervisors score each criterion from 1 to 5. Changing criteria affects new reviews only.</p></div>
      <div class="list">${cr.map((c,i) => `<div class="li"><span class="tag">${i+1}</span><span class="grow">${esc(c)}</span>${ro||cr.length<2?"":`<button class="ib plain" type="button" data-act="crit-del" data-i="${i}" aria-label="Remove ${esc(c)}">${ic("trash")}</button>`}</div>`).join("")}</div>
      ${ro ? "" : `<form class="card-b row" data-draft="crit" data-submit="crit" style="border-top:1px solid var(--line);align-items:flex-end"><label class="f" style="flex:1 1 240px"><span>New criterion</span><input type="text" name="name" value="${esc(dv("crit","name",""))}" placeholder="e.g. Customer focus"></label><button class="btn pri" type="submit">Add</button></form>`}`;
  }
  const roleNote = isAdmin() ? "You're signed in as Admin: you can change every setting." : isHR() ? "As HRD you manage HR policy: leave quotas, rules, holidays, attendance hours and review criteria. Tabs marked Admin are managed by the Admin." : "Only HRD and Admin can change settings. You're viewing them read-only.";
  return `<div class="page-h"><div><h1>Settings</h1><p>${roleNote}</p></div></div>
  <section class="card"><div class="tabs" role="tablist" style="padding:0 14px">${tabs.map(([k,l,o]) => `<button type="button" role="tab" data-act="stab" data-v="${k}" aria-selected="${tab===k}">${l}${o==="admin" && !isAdmin() ? ` <span class="tag" style="margin-left:4px">Admin</span>` : ""}</button>`).join("")}</div>
    ${ro && isHR() ? `<div class="card-b" style="padding-bottom:0"><div class="note">${ic("info")}<div>This section is managed by the Admin. You can view it but not change it.</div></div></div>` : ""}${body}</section>`;
}
/* Who may change which settings: Admin owns system structure; HRD owns HR policy. */
const ADMIN_CFG = /^companies\.\d+\.(name|code|logo|address|npwp)$|^companies$|^(company|jobLevels|offices|divisions|departments|flows|flowsLead|flowsGM|flowsNoSup|hrdApprover|gmApprover|hrdBackup|email|system|timezone|schemaVersion|signingSince)(\.|$)|^leaveTypes\.[^.]+\.(name|track|unit|paid|doc|gender|active)$/;
const canCfg = path => isAdmin() || (isHR() && !ADMIN_CFG.test(path));
async function setCfg(path, value){
  if(!canCfg(path)){ toast(ADMIN_CFG.test(path) ? "Only Admin can change this setting." : "Only HRD can change this setting."); render(); return; }
  const c = clone(cfg()), ks = path.split("."); let o = c; for(let i = 0; i < ks.length-1; i++){ o[ks[i]] = o[ks[i]] || {}; o = o[ks[i]]; } const old = o[ks[ks.length-1]]; o[ks[ks.length-1]] = value;
  await run(async () => { await store.config(c); S.config = c; audit("setting_changed", path, `${JSON.stringify(old ?? null).slice(0,80)} → ${JSON.stringify(value).slice(0,80)}`); }, "Settings saved.");
}

/* ================= modal & render ================= */
/* ---- forms: required fields (*), shake on missing, confirm before an accidental close ---- */
const REQ = {cand:["name"], pos:["title","division"], emp:["companyId","empNo","name","position","division","office","jobLevel","joinDate","birthDate","exitDate"], task:["kind","title","period","supervisorId","due"],
  rem:["title","date"], ann:["title","body"], quota:["amount","reason"], contract:["type","start","end"], ctedit:["start","end"], note:["text","date"], review:["strengths","improvements"], hol:["date","name"], link:["no","name"], apply:["start","end"]};
function decorate(root){
  if(!root) return;
  for(const d of root.querySelectorAll('input[type="date"]')){ if(!d.max) d.max = "9999-12-31"; }   // year: 4 digits
  for(const f of root.querySelectorAll("form[data-submit]")) for(const n of REQ[f.dataset.submit] || []){
    const el = f.querySelector(`[name="${n}"]`); if(!el || el.type === "radio" || el.type === "checkbox") continue;
    el.required = true; el.setAttribute("aria-required", "true"); el.closest(".f")?.classList.add("req");
  }
}
function markInvalid(els){
  els.forEach((el, i) => { el.classList.remove("inv"); void el.offsetWidth; el.classList.add("inv"); el.closest(".f")?.classList.add("inv-l"); el.setAttribute("aria-invalid", "true"); if(!i){ el.focus({preventScroll:true}); el.scrollIntoView({block:"center", behavior:"smooth"}); } });
}
function missingRequired(f){
  if(f.dataset.submit === "apply" || f.dataset.submit === "review") return [];
  return [...f.querySelectorAll("[required]")].filter(el => !el.disabled && el.offsetParent !== null && !String(el.value || "").trim());
}
const modalDraftKey = () => document.querySelector("#modal form[data-draft]")?.dataset.draft;
function askClose(){
  if(!S.modal) return;
  if(!S.modalDirty){ S.modal = null; renderModal(); return; }
  S.ui.confirmClose = true; const mb = document.querySelector("#modal .mb");
  if(mb && !mb.querySelector(".mconf")){ mb.insertAdjacentHTML("beforeend", confirmCloseHtml()); mb.querySelector("[data-act=mc-keep]")?.focus(); }
}
const confirmCloseHtml = () => `<div class="mconf" role="alertdialog" aria-labelledby="mconf-t"><div class="mconf-c"><span class="tile c3">${ic("alert")}</span><h3 id="mconf-t">Discard your changes?</h3><p class="muted">You've started filling in this form. If you close it now, what you entered won't be saved.</p>
  <div class="row end"><button class="btn" type="button" data-act="mc-keep">Keep editing</button><button class="btn bad" type="button" data-act="mc-discard">Discard & close</button></div></div></div>`;
function renderModal(){
  const el = document.getElementById("modal");
  if(S.modal !== S._lastModal){ if(S._lastModal?.kind === "enroll") stopEnroll(); S._lastModal = S.modal; S.modalDirty = false; S.ui.confirmClose = false; }
  if(S.modal?.kind === "enroll" && el.dataset.k === "enroll:" + S.modal.id && el.querySelector("#enr-video")) return;   // keep the live camera
  if(!S.modal){ el.innerHTML = ""; return; }
  const inner = {calpop:() => mCalPop(S.modal.id), req:() => mReq(S.modal.id), task:mTask, review:mReview, cand:mCand, pos:mPos, iv:mIv, candrej:mCandRej, renum:mRenum, shift:mShift, bpjs:mBpjs, bank:mBank, aptpl:mApTpl, apreq:mApReq, pd:mPersonal, pdview:mPdView, emp:mEmp, contract:mContract, ctedit:mContractEdit, rem:mRem, quota:mQuota, ann:mAnn, mfa:mMfa, appr:mAppr, otnew:mOtNew, otview:mOtView, empdel:mEmpDel, kiosk:mKiosk, consent:mConsent, pinset:mPin, enroll:mEnroll, kphotos:mPhotos}[S.modal.kind]?.() || "";
  // keep the scroll position and the focused field when the open form re-renders (no jumping back to the top)
  const same = el.dataset.k === S.modal.kind + ":" + (S.modal.id || ""), mb0 = el.querySelector(".mb"), sc = mb0 ? mb0.scrollTop : 0, wsc = window.scrollY;
  const a = document.activeElement, inM = a && el.contains(a), fn = inM && a.name, fv = inM && a.type === "radio" ? a.value : null, fid = inM && a.id;
  let sel = null; try { if(inM && "selectionStart" in a && a.selectionStart != null) sel = [a.selectionStart, a.selectionEnd]; } catch(e){}
  el.innerHTML = `<div class="mb" data-act="backdrop"><div class="md ${S.modal.kind==="review"||S.modal.kind==="emp"||S.modal.kind==="appr"?"wide":S.modal.kind==="calpop"?"sm":""}" role="dialog" aria-modal="true">${inner}</div>${S.ui.confirmClose ? confirmCloseHtml() : ""}</div>`;
  el.dataset.k = S.modal.kind + ":" + (S.modal.id || "");
  decorate(el);
  if(S.modal.kind === "enroll" && !same) setTimeout(startEnroll, 50);
  if(same){ const mb = el.querySelector(".mb"); if(mb) mb.scrollTop = sc; if(window.scrollY !== wsc) window.scrollTo(0, wsc);
    const t = fid ? document.getElementById(fid) : fn ? el.querySelector(`[name="${CSS.escape(fn)}"]${fv != null ? `[value="${CSS.escape(fv)}"]` : ""}`) : null;
    if(t && t !== document.activeElement){ try { t.focus({preventScroll:true}); if(sel && t.setSelectionRange) t.setSelectionRange(sel[0], sel[1]); } catch(e){} } }
}
async function wipeSample(){
  const gone = new Set(S.R.employees.filter(e => e.example && !e.system).map(e => e.id));
  const owned = (c, x) => x.example || ({private:gone.has(x.id), requests:gone.has(x.empId), attendance:gone.has(x.empId), reviews:gone.has(x.empId), notifs:gone.has(x.to), tasks:gone.has(x.supervisorId), reminders:x.empId && gone.has(x.empId)})[c];
  const plan = COLS.flatMap(c => (S.R[c] || []).filter(x => (c === "employees" ? gone.has(x.id) : owned(c, x))).map(x => [c, x.id]));
  const ok = await run(async () => { for(const [c, id] of plan) await withRetry(() => dbOn() ? S.db.collection(c).doc(id).delete() : (S.R[c] = S.R[c].filter(x => x.id !== id), rebuild())); audit("sample_data_removed", plan.length + " records", ""); }, `Removed ${plan.length} sample record(s). You can now add or import your real employees.`);
  if(ok){ S.view = "dashboard"; render(); }
}
/* ================= schema migrations (pure functions, also used when restoring older backups) ================= */
function splitEmployees(list){
  const pub = [], priv = [];
  for(const e0 of list){
    const e = Object.assign({}, e0), p = {id:e.id};
    for(const k of PRIVATE_FIELDS) if(e[k] !== undefined){ p[k] = e[k]; delete e[k]; }
    e.granted = grantedOf(p.quotaLog); e.bday = p.birthDate ? p.birthDate.slice(5) : (e.bday || ""); e.rev = Number(e.rev) || 1;
    p.rev = e.rev; pub.push(e); priv.push(p);
  }
  return {pub, priv};
}
const MIGRATIONS = {
  /* 1 → 2: confidential employee fields move to the private collection; signing starts */
  1: (data, config, now) => {
    const priv = new Map((data.private || []).map(p => [p.id, p]));
    const s = splitEmployees(data.employees || []);
    for(const p of s.priv){ const ex = priv.get(p.id); priv.set(p.id, ex ? Object.assign({}, p, ex) : p); }
    data.employees = s.pub.map(e => Object.assign(e, {granted:grantedOf(priv.get(e.id)?.quotaLog)}));
    data.private = [...priv.values()];
    config.schemaVersion = 2; config.signingSince = config.signingSince || now;
    return {data, config};
  }
};
function migrateData(data, config, from){
  const now = new Date().toISOString(); let v = from || 1;
  data = Object.assign({}, data); config = Object.assign({}, config || {});
  while(v < SCHEMA){ const m = MIGRATIONS[v]; if(!m) throw new Error("No migration from schema " + v); ({data, config} = m(data, config, now)); v++; }
  return {data, config};
}
const dbSchema = () => Number(cfg().schemaVersion) || 1;
async function runMigration(){
  if(!realAdmin()) return;
  S.ui.migrating = true; render();
  try {
    const b = await buildBackup(); await download(backupName(b, "before-upgrade"), JSON.stringify(b));
    const {data, config} = migrateData({employees:S.R.employees, private:S.R.private}, cfg(), dbSchema());
    for(const p of data.private) await withRetry(() => S.db.collection("private").doc(p.id).set(p));
    for(const e of data.employees) await withRetry(() => S.db.collection("employees").doc(e.id).set(e));
    await S.db.collection("config").doc("main").set(config);
    audit("schema_migrated", "schema " + SCHEMA, "app " + APP_VERSION);
    toast(`Database upgraded to schema ${SCHEMA}.`); scheduleSync(true);
  } catch(e){ console.error(e); toast("The upgrade stopped before finishing. Your pre-upgrade backup was downloaded; run it again or restore."); }
  S.ui.migrating = false; render();
}

/* ================= backup & restore ================= */
const backupName = (b, tag) => `${(company().name||"HRM").replace(/[^A-Za-z0-9]+/g,"-")}-HRM-backup-${b.createdAt.slice(0,16).replace(/[:T]/g,"-")}${tag ? "-" + tag : ""}.json`;
async function buildBackup(){
  const data = {};
  if(dbOn()){ for(const c of BACKUP_COLS){ const snap = await withRetry(() => S.db.collection(c).get()); data[c] = snap.docs.map(d => Object.assign({id:d.id}, d.data())); } }
  else { for(const c of BACKUP_COLS) data[c] = clone(S.R[c] || []); }
  const config = clone(cfg()), createdAt = new Date().toISOString();
  const counts = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length]));
  const body = JSON.stringify({schema:dbSchema(), data, config});
  return {format:"onederland-hrm-backup", version:1, app:APP_VERSION, schema:dbSchema(), createdAt, by:{id:S.realEmpId || S.me, name:nm(S.realEmpId || S.me)}, counts, checksum:await sha256(body), data, config};
}
const lastBackup = () => [...S.D.backups].sort((a,b) => b.at.localeCompare(a.at))[0];
const backupAgeDays = () => { const b = lastBackup(); return b ? Math.floor((Date.now() - new Date(b.at)) / 864e5) : null; };
async function recordBackup(b, dest, extra){
  const meta = Object.assign({id:uid("bk"), at:b.createdAt, by:S.realEmpId || S.me, dest, name:backupName(b), schema:b.schema, counts:b.counts, checksum:b.checksum, size:JSON.stringify(b).length}, extra || {});
  if(dbOn()) await withRetry(() => S.db.collection("backups").doc(meta.id).set(meta)); else S.R.backups.push(meta), rebuild();
  audit("backup_" + dest, meta.name, `${Object.values(b.counts).reduce((s,n) => s+n, 0)} records`);
}
async function backupNow(dest){
  if(!S.canEdit && dbOn()){ toast("Backups need HRD or Admin (Editor) access."); return; }
  S.ui.busy = "Preparing backup…"; render();
  try {
    const b = await buildBackup(), text = JSON.stringify(b);
    if(dest === "drive"){
      const r = await saveToDrive(backupName(b), text);
      if(!r.ok){ toast(r.reason); S.ui.busy = ""; render(); return; }
      await recordBackup(b, "drive", {fileId:r.id || "", link:r.link || ""}); toast("Backup saved to cloud storage.");
    } else { await download(backupName(b), text); await recordBackup(b, "download"); }
  } catch(e){ console.error(e); toast("The backup couldn't be completed. Check your connection and try again."); }
  S.ui.busy = ""; render();
}
async function saveToDrive(name, text){
  const mcp = await getMcp(); if(!mcp) return {ok:false, reason:"Cloud storage isn't available right now. Use “Download” instead."};
  try {
    const args = {title:name, textContent:text, contentMimeType:"application/json", disableConversionToGoogleType:true};
    if(cfg().system?.driveFolder) args.parentId = cfg().system.driveFolder;
    const res = await mcp.callTool("Google Drive", "create_file", args);
    const p = res?.payload || {};
    return {ok:true, id:p.id || p.fileId || p.file?.id || "", link:p.webViewLink || p.alternateLink || p.url || ""};
  } catch(err){ const c = err && err.code;
    return {ok:false, reason: "Cloud storage couldn't save the file. Use “Download” instead."}; }
}
async function readRestoreFile(file){
  S.ui.restore = {loading:true, file:file.name}; render();
  try {
    const obj = JSON.parse(await file.text());
    if(obj.format !== "onederland-hrm-backup" || !obj.data) throw new Error("format");
    const ok = (await sha256(JSON.stringify({schema:obj.schema, data:obj.data, config:obj.config}))) === obj.checksum;
    const sel = Object.fromEntries(Object.keys(obj.data).map(c => [c, !["notifs","rd","dec","links"].includes(c)])); sel.config = true;
    S.ui.restore = {file:file.name, obj, valid:ok, sel, mode:"replace", confirm:""};
  } catch(e){ S.ui.restore = {error: e.message === "format" ? "This isn't an ONEderland HRM backup file." : "The file couldn't be read as a backup (JSON)."}; }
  render();
}
function restorePlan(){
  const R0 = S.ui.restore, out = [];
  let {data, config} = {data:R0.obj.data, config:R0.obj.config};
  if((R0.obj.schema || 1) < SCHEMA) ({data, config} = migrateData(clone(data), clone(config), R0.obj.schema || 1));
  for(const [c, docs] of Object.entries(data)){
    if(!R0.sel[c]) continue;
    const cur = new Map((S.R[c] || []).map(d => [d.id, d])), inB = new Set(docs.map(d => d.id));
    const upsert = docs.filter(d => JSON.stringify(cur.get(d.id)) !== JSON.stringify(d));
    const del = R0.mode === "replace" ? [...cur.keys()].filter(id => !inB.has(id)) : [];
    out.push({c, total:docs.length, upsert, del});
  }
  return {plan:out, config, migrated:(R0.obj.schema || 1) < SCHEMA};
}
async function runRestore(){
  const R0 = S.ui.restore; if(!realAdmin() || !R0?.obj) return;
  if(R0.confirm !== "RESTORE"){ toast("Type RESTORE to confirm."); return; }
  const {plan, config} = restorePlan(), total = plan.reduce((s,p) => s + p.upsert.length + p.del.length, 0) + (R0.sel.config ? 1 : 0);
  R0.progress = {done:0, total}; render();
  try {
    const safety = await buildBackup(); await download(backupName(safety, "before-restore"), JSON.stringify(safety)); await recordBackup(safety, "download", {note:"automatic, before restore"});
    for(const p of plan){
      for(const d of p.upsert){ await withRetry(() => S.db.collection(p.c).doc(d.id).set(d)); R0.progress.done++; if(R0.progress.done % 10 === 0) render(); }
      for(const id of p.del){ await withRetry(() => S.db.collection(p.c).doc(id).delete()); R0.progress.done++; if(R0.progress.done % 10 === 0) render(); }
    }
    if(R0.sel.config) await S.db.collection("config").doc("main").set(config);
    audit("restore", R0.file, `${total} writes from backup of ${R0.obj.createdAt}`);
    toast(`Restore finished: ${total} change(s) applied.`); S.ui.restore = null; scheduleSync(true);
  } catch(e){ console.error(e); toast("The restore stopped part-way. Your pre-restore backup was downloaded; you can restore it to go back."); R0.progress = null; }
  render();
}

/* ================= health & integrity ================= */
function docSizes(){
  const out = [];
  for(const c of SUB_COLS) for(const d of (S.R[c] || [])) out.push({c, id:d.id, size:JSON.stringify(d).length});
  return out.sort((a,b) => b.size - a.size);
}
function integrity(){
  const items = [], t = today(), ids = new Set(S.R.employees.map(e => e.id));
  for(const r of S.D.requests){
    if(!ids.has(r.empId)) items.push({sev:2, text:`${r.no}: requester no longer exists`, req:r.id});
    if(r.status === "pending"){ const a = emp(r.steps[r.current]?.approverId); if(!a || a.status === "Resigned") items.push({sev:3, text:`${r.no} is stuck: the current approver ${a ? a.name + " has left" : "no longer exists"}`, req:r.id, fix:"reassign"}); }
    r.steps.forEach((s, i) => { const v = verifyStep(r, i); if(v === "missing" || v === "mismatch") items.push({sev:3, text:`${r.no}: step ${i+1} (${nm(s.approverId)}) has no matching signed decision — it may have been edited outside the approval screen`, req:r.id}); });
    if(r.status !== "cancelled"){ const e = emp(r.empId), c = countDays(r.start, r.end, unitOf(r), e); if(e && !usesShift(e) && c.days !== r.days) items.push({sev:1, text:`${r.no}: saved as ${r.days} day(s) but the dates give ${c.days}`, req:r.id}); }
  }
  for(const e of activeE()){
    let p = e.supervisorId, hop = 0; while(p && hop++ < 60){ if(p === e.id){ items.push({sev:2, text:`${e.name}: supervisor chain loops back to themselves`, emp:e.id}); break; } p = emp(p)?.supervisorId; }
    if(e.supervisorId && !ids.has(e.supervisorId)) items.push({sev:2, text:`${e.name}: supervisor record is missing`, emp:e.id});
    if(!e.supervisorId && e.role !== "gm") items.push({sev:1, text:`${e.name} has no direct supervisor — approvals skip straight to HRD`, emp:e.id});
    if(S.canEdit || S.mode !== "db") for(const [k, t2] of typesFor(e)) if(t2.track){ const b = balance(e.id, k); if(b.avail < 0) items.push({sev:2, text:`${e.name}: ${t2.name} balance is negative (${b.avail})`, emp:e.id}); }
  }
  const nos = new Map(); for(const e of E()){ const k = (e.empNo||"").toUpperCase(); if(nos.has(k)) items.push({sev:2, text:`Employee ID ${e.empNo} is used by ${nos.get(k)} and ${e.name}`, emp:e.id}); else nos.set(k, e.name); }
  if(S.canEdit) for(const p of S.R.private) if(!ids.has(p.id)) items.push({sev:1, text:`Orphan confidential record ${p.id} (employee deleted)`});
  for(const a of S.D.attendance) if(!ids.has(a.empId)) items.push({sev:1, text:`Attendance for an unknown employee (${a.id})`});
  return items.sort((a,b) => b.sev - a.sev);
}
function health(){
  const counts = Object.fromEntries(SUB_COLS.map(c => [c, (S.R[c] || []).length]));
  const total = Object.values(counts).reduce((s,n) => s+n, 0);
  const est = total + (S.R.employees.filter(e => e.userId).length * 2) + 40;
  const sizes = docSizes();
  return {counts, total, est, sizes, big:sizes.filter(s => s.size > 150000), age:backupAgeDays(), schemaOk:dbSchema() >= SCHEMA,
    unlinked:activeE().filter(e => !e.userId), pendingLinks:S.R.links.filter(l => !l.status || l.status === "pending"),
    pendingSubs:S.R.sub.reduce((s,d) => s + Object.keys(d.items||{}).filter(k => !(S.R.ingest?.done||{})[d.id + ":" + k]).length, 0)};
}

/* ================= maintenance actions ================= */
const SYS = () => Object.assign({notifDays:90, attMonths:24, reqYears:3, anonYears:5, backupDays:7, driveFolder:""}, cfg().system || {});
const recentBackup = hrs => { const b = lastBackup(); return b && (Date.now() - new Date(b.at)) < hrs * 36e5; };
async function maint(kind){
  if(!realAdmin()) return;
  const sys = SYS(), cut = d => { const x = new Date(); x.setDate(x.getDate() - d); return x.toISOString(); };
  let plan = [], label = "";
  if(kind === "notifs"){ const c = cut(sys.notifDays); plan = S.R.notifs.filter(n => (n.at || "") < c).map(n => ["notifs", n.id]); label = `notifications older than ${sys.notifDays} days`; }
  if(kind === "archive"){
    if(!recentBackup(24)){ toast("Make a backup first (within the last 24 hours) — archived records are deleted from the app."); return; }
    const reqCut = addDays(today(), -365 * sys.reqYears), attCut = shiftMonth(today().slice(0,7), -sys.attMonths);
    plan = S.R.requests.filter(r => r.status !== "pending" && r.end < reqCut).map(r => ["requests", r.id])
      .concat(S.R.attendance.filter(a => a.month < attCut).map(a => ["attendance", a.id]))
      .concat(S.R.attImports.filter(a => (a.to || "") < attCut + "-01").map(a => ["attImports", a.id]));
    label = `requests older than ${sys.reqYears} years and attendance older than ${sys.attMonths} months`;
  }
  if(kind === "anon"){
    if(!recentBackup(24)){ toast("Make a backup first (within the last 24 hours)."); return; }
    const c = addDays(today(), -365 * sys.anonYears), targets = E().filter(e => e.status === "Resigned" && e.exitDate && e.exitDate < c && !e.anonymized);
    if(!targets.length){ toast("No former employees past the retention period."); return; }
    if(S.ui.confirmMaint !== kind){ S.ui.confirmMaint = kind; toast(`Click again to anonymize ${targets.length} former employee(s).`); render(); return; }
    S.ui.confirmMaint = null;
    await run(async () => {
      for(const e0 of targets){
        const e = Object.assign(clone(e0), {name:"Former employee " + e0.empNo, email:"", phone:"", birthDate:"", gender:"", photo:"", userId:null, notes:[], exitReason:"", anonymized:today()});
        e.contracts = (e.contracts || []).map(c2 => ({type:c2.type, start:c2.start, end:c2.end})); e.contract = e.contracts[e.contracts.length - 1] || null;
        await putEmployee(e);
        for(const r of S.R.reviews.filter(r => r.empId === e.id)) await S.db.collection("reviews").doc(r.id).delete();
      }
      audit("anonymized", `${targets.length} former employee(s)`, `left before ${c}`);
    }, `${targets.length} former employee(s) anonymized.`);
    return;
  }
  if(kind === "resync"){ scheduleSync(true); toast("Refreshing private copies for every linked account…"); return; }
  if(!plan.length){ toast(`Nothing to clean up: no ${label}.`); return; }
  if(S.ui.confirmMaint !== kind){ S.ui.confirmMaint = kind; toast(`Click again to delete ${plan.length} record(s): ${label}.`); render(); return; }
  S.ui.confirmMaint = null;
  await run(async () => { for(const [c, id] of plan) await withRetry(() => S.db.collection(c).doc(id).delete()); audit("cleanup_" + kind, label, plan.length + " records"); }, `Deleted ${plan.length} record(s).`);
}
async function reassignStep(reqId){
  const r0 = S.D.requests.find(r => r.id === reqId); if(!r0 || !isHR()) return;
  const r = clone(r0), s = r.steps[r.current], hr = S.realEmpId || S.me;
  s.reassignedFrom = s.approverId; s.approverId = hr; s.label = s.label + " (reassigned)"; r.updatedAt = new Date().toISOString();
  await run(async () => { await store.put("requests", r); audit("approver_reassigned", r.no, `${nm(s.reassignedFrom)} → ${nm(hr)}`); }, `${r.no} now waits for ${nm(hr)}.`);
}

/* ================= account linking screen ================= */
function vLink(){
  const mine = S.R.links.find(l => l.id === S.uid), w = S.who || {}, email = (w.email || "").toLowerCase();
  const match = email ? S.R.employees.find(e => !e.system && (e.email || "").toLowerCase() === email && !e.userId) : null;
  const viewOnly = S.canWrite === false;
  const target = mine ? S.R.employees.find(e => e.id === mine.empId) : null;
  return `<div class="link-wrap"><section class="card"><div class="card-b stack" style="padding:32px">
    <span class="tile c1" style="width:52px;height:52px">${ic("user")}</span>
    <div><h1>Connect your account</h1><p class="muted" style="margin-top:6px">You're signed in${w.email ? " as <b>" + esc(w.email) + "</b>" : ""}, but this email isn't on an employee profile yet. Ask HRD to put this email on your profile (it then connects automatically within a minute), or send a request below with your Employee ID.</p></div>
    ${viewOnly ? `<div class="note warn">${ic("alert")}<div>Your account can't send requests. Contact HRD.</div></div>` :
    mine && mine.status === "rejected" ? `<div class="note warn">${ic("alert")}<div>Your request to link to <b>${esc(target?.name || mine.empName || mine.empNo || "")}</b> was declined by HR. Check the Employee ID and try again, or contact HRD.</div></div>${linkForm(match)}` :
    mine ? `<div class="note">${ic("clock")}<div>Request sent to link your account to <b>${esc(target?.name || mine.empName || "")}</b> (${esc(mine.empNo || "")}). HRD or Admin will confirm it — let them know you've sent it.</div></div>
      <div><button class="btn" type="button" data-act="link-cancel">Change request</button></div>` : linkForm(match)}
  </div></section></div>`;
}
function linkForm(match){
  return match ? `<div class="note">${ic("info")}<div>We found an employee profile with your email: <b>${esc(match.name)}</b> · ${esc(match.empNo)} · ${esc(match.position)}.</div></div>
    <div class="row"><button class="btn pri" type="button" data-act="link-claim" data-id="${match.id}">${ic("check")}This is me — connect</button><button class="btn" type="button" data-act="link-manual">Use a different Employee ID</button></div>${S.ui.linkManual ? linkManual() : ""}`
    : linkManual();
}
function linkManual(){
  return `<form class="stack" data-draft="link" data-submit="link"><div class="fields"><label class="f"><span>Employee ID</span><input type="text" name="empNo" value="${esc(dv("link","empNo",""))}" placeholder="e.g. ONE-0031"><small>Printed on your contract or ask HRD.</small></label>
    <label class="f"><span>Full name as registered</span><input type="text" name="name" value="${esc(dv("link","name",""))}"></label></div>
    ${S.ui.linkErr ? `<ul class="errs"><li>${esc(S.ui.linkErr)}</li></ul>` : ""}
    <div><button class="btn pri" type="submit">Send link request</button></div></form>`;
}
async function claimLink(empId){
  const e = S.R.employees.find(x => x.id === empId); if(!e) return;
  try { await S.db.doc("links/" + S.uid).set({empId:e.id, empNo:e.empNo, status:"pending", at:new Date().toISOString()}); toast("Request sent."); }
  catch(err){ toast(err?.code === "invalid_argument" ? "Your account can't send requests. Contact HRD." : "Couldn't send the request. Try again."); }
}

/* ================= banners ================= */
function banners(){
  const out = [], age = backupAgeDays(), sys = SYS();
  if(S.offline) out.push(["warn", "alert", "You're offline. Changes won't be saved until the connection is back."]);
  if(S.preview) out.push([S.preview.writable ? "warn" : "", "info", S.preview.writable
    ? `Acting on behalf of <b>${esc(nm(S.me))}</b> (no account linked yet). Actions are recorded under your own name in the audit log. <button class="btn link" type="button" data-act="preview-exit">Exit</button>`
    : `Previewing as <b>${esc(nm(S.me))}</b> — read only. <button class="btn link" type="button" data-act="preview-exit">Exit preview</button>`]);
  if(dbOn() && realAdmin() && dbSchema() < SCHEMA) out.push(["warn", "alert", `Database upgrade available (schema ${dbSchema()} → ${SCHEMA}). A backup is downloaded first. <button class="btn link" type="button" data-act="migrate">${S.ui.migrating ? "Upgrading…" : "Upgrade now"}</button>`]);
  if(dbOn() && isMgmt() && !S.canEdit) out.push(["warn", "alert", "Your HR access is being applied — reload the page in a minute if confidential data stays hidden."]);
  if(dbOn() && S.canEdit && isHR() && !S.preview && (age === null || age >= sys.backupDays)) out.push(["warn", "clock", `${age === null ? "No backup has been made yet." : `Last backup was ${age} days ago.`} <button class="btn link" type="button" data-act="backup" data-v="drive">Back up to cloud storage</button> · <button class="btn link" type="button" data-act="backup" data-v="download">Download</button>`]);
  if(realAdmin() && S.errors.length) out.push(["", "info", `${S.errors.length} app error(s) this session were recorded in the audit log. <button class="btn link" type="button" data-act="go" data-v="system">Open System</button>`]);
  return out.length ? `<div class="banners">${out.map(([k, i, h]) => `<div class="note ${k}">${ic(i)}<div>${h}</div></div>`).join("")}</div>` : "";
}

/* ================= System page (Admin) ================= */
function vSystem(){
  const tab = S.ui.systab || "health", tabs = [["health","Health"],["accounts","Accounts & Access"],["backup","Backup & Restore"],["audit","Audit Log"],["maint","Maintenance"],["runbook","Runbook"]];
  const body = {health:sysHealth, accounts:sysAccounts, backup:sysBackup, audit:sysAudit, maint:sysMaint, runbook:sysRunbook}[tab]();
  return `<div class="page-h"><div><h1>System</h1><p>Security, backups and maintenance for the HRM. App ${APP_VERSION} · database schema ${dbSchema()}${dbSchema() < SCHEMA ? ` (upgrade to ${SCHEMA} available)` : ""} · time zone ${esc(TZ())}.</p></div>
    <div class="row"><button class="btn" type="button" data-act="backup" data-v="download">${ic("download")}Download backup</button><button class="btn pri" type="button" data-act="backup" data-v="drive">${ic("upload")}Back up to cloud</button></div></div>
  ${S.ui.busy ? `<div class="note">${ic("clock")}<div>${esc(S.ui.busy)}</div></div>` : ""}
  <section class="card"><div class="tabs" role="tablist" style="padding:0 14px">${tabs.map(([k,l]) => `<button type="button" role="tab" data-act="systab" data-v="${k}" aria-selected="${tab===k}">${l}</button>`).join("")}</div>${body}</section>`;
}
const meter = (v, max, warnAt) => `<div class="stackbar" style="margin-top:6px"><i style="width:${Math.min(100, v/max*100)}%;background:${v/max > (warnAt||.8) ? "var(--bad)" : v/max > .5 ? "var(--warn)" : "var(--ok)"}"></i></div>`;
function sysHealth(){
  const H = health(), I = integrity(), age = H.age, sys = SYS();
  const tile = (l, v, s, bad) => `<div class="kpi ${bad?"warn":""}"><span class="kl">${l}</span><span class="kval" style="font-size:1.5rem">${v}</span><span class="ks">${s}</span></div>`;
  return `<div class="card-b stack">
    <div class="grid kpis">${tile("Records stored", "≈ " + H.est.toLocaleString(), "free plan fits ~200,000" + meter(H.est, 200000), H.est > 150000)}
      ${tile("Last backup", age === null ? "Never" : age === 0 ? "Today" : age + " days ago", `target every ${sys.backupDays} days`, age === null || age >= sys.backupDays)}
      ${tile("Schema", dbSchema() + " / " + SCHEMA, H.schemaOk ? "up to date" : "upgrade available", !H.schemaOk)}
      ${tile("Accounts linked", `${activeE().length - H.unlinked.length}/${activeE().length}`, `${H.pendingLinks.length} request(s) waiting`, H.pendingLinks.length > 0)}
      ${tile("Integrity issues", I.length, `${I.filter(x => x.sev === 3).length} critical`, I.some(x => x.sev === 3))}
      ${tile("Private copies", S.ui.lastSync ? ago(S.ui.lastSync) : (S.canEdit ? "pending" : "—"), `${H.pendingSubs} submission(s) to process`, !!S.ui.syncErr)}</div>
    ${H.big.length ? `<div class="note warn">${ic("alert")}<div>Large records (limit 256 KB each): ${H.big.map(b => `${esc(b.c)}/${esc(b.id)} ${(b.size/1024).toFixed(0)} KB`).join(", ")}. Archive old data in Maintenance.</div></div>` : ""}
    <div class="grid two"><div><h3 class="sub">Records per collection</h3>${hbars(Object.entries(H.counts).filter(x => x[1]).sort((a,b) => b[1]-a[1]), Math.max(...Object.values(H.counts), 1))}</div>
      <div><h3 class="sub">Largest records</h3><div class="list">${H.sizes.slice(0,6).map(s => `<div class="li" style="padding:8px 0"><span class="grow small">${esc(s.c)} / ${esc(s.id)}</span><span class="num small">${(s.size/1024).toFixed(1)} KB</span></div>`).join("")}</div></div></div>
  </div>
  <div class="card-h" style="border-top:1px solid var(--line)"><h2>Integrity checks</h2><span class="tag">${I.length}</span></div>
  ${I.length ? `<div class="list">${I.slice(0,60).map(x => `<div class="li att s${x.sev}"><span class="sevdot"></span><span class="grow">${esc(x.text)}</span>
      ${x.fix === "reassign" ? `<button class="btn sm" type="button" data-act="reassign" data-id="${x.req}">Reassign to me</button>` : ""}${x.req ? `<button class="btn sm" type="button" data-act="open-req" data-id="${x.req}">Open</button>` : x.emp ? `<button class="btn sm" type="button" data-act="open-emp" data-id="${x.emp}">Open</button>` : ""}</div>`).join("")}</div>`
    : `<div class="empty"><b>All checks passed</b>Approvals are signed, balances are consistent and the reporting lines are valid.</div>`}`;
}
function sysAccounts(){
  const ids = S.R.links.map(l => l.id).concat(E().filter(e => e.userId).map(e => e.userId));
  ensureProfiles(ids);
  const prof = id => S.prof[id] || {};
  const accts = [...S.D.employees].filter(e => e.status !== "Resigned").sort((a,b) => (b.admin?1:0) - (a.admin?1:0) || (b.role==="hrd"?1:0) - (a.role==="hrd"?1:0) || a.name.localeCompare(b.name));
  const Y = `<span class="up">✓</span>`, N = `<span class="muted">—</span>`;
  const matrix = [["View own profile, apply leave & WFH", Y,Y,Y,Y,Y],["Approve team requests, write team reviews", N,Y,Y,Y,Y],["Company-wide view of all employees", N,N,Y,Y,Y],
    ["Employees, contracts, leave quotas, import", N,N,N,Y,Y],["Recruitment, attendance upload, reminders, announcements, review tasks", N,N,N,Y,Y],
    ["Leave quotas & rules, holidays, attendance hours, review criteria", N,N,N,Y,Y],["Backups (download / cloud storage)", N,N,N,Y,Y],
    ["Approval flows, organization, job levels, branding, email settings", N,N,N,N,Y],["Grant HRD / Admin, link accounts, restore, maintenance", N,N,N,N,Y]];
  return `<div class="card-b stack">
    <div class="note">${ic("info")}<div><b>How access is enforced.</b> Each person signs in with their own email account, connected once to their employee profile (automatically when the verified email matches the profile, otherwise approved by HRD/Admin). The database derives the access level from the profile: <b>HRD, General Manager and Admin</b> can read and change confidential HR data; <b>everyone else</b> can submit requests, approve their team and write reviews, but the database refuses confidential data, quotas, contracts and settings — even outside this screen. Signed-in people without a profile see nothing.</div></div>
    <h3 class="sub" style="margin:0">Link requests</h3>
    ${linkRequests() || `<p class="small muted">No pending requests.</p>`}
    <h3 class="sub" style="margin:0">Who can do what</h3>
    <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t"><thead><tr><th>Permission</th><th>Staff</th><th>Supervisor / Manager</th><th>General Manager</th><th>HRD</th><th>Admin</th></tr></thead><tbody>
      ${matrix.map(r => `<tr><td style="white-space:normal">${r[0]}</td>${r.slice(1).map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>
  <div class="card-h" style="border-top:1px solid var(--line)"><h2>People & access</h2>${activeE().some(x => canInvite(x) && !x.invitedAt) ? `<button class="btn sm pri" type="button" data-act="invite-all" style="margin-left:auto">${ic("mail")}Invite everyone not yet invited (${activeE().filter(x => canInvite(x) && !x.invitedAt).length})</button>` : ""}</div>
  <div class="tw"><table class="t rt"><thead><tr><th>Person</th><th>Signed-in account</th><th>Access level</th><th>HRD</th><th>Admin</th><th>2-step sign-in</th><th></th></tr></thead><tbody>
    ${accts.map(e => { const p = e.userId ? prof(e.userId) : null, need = e.admin || e.role === "hrd" || e.role === "gm" ? "HR editor" : "Employee";
      return `<tr><td class="wide">${who(e.id, e.system ? "System account" : e.position)}</td><td data-l="Account">${e.userId ? `<span class="pill p-active">Linked</span> <span class="small muted">${esc(p?.name || "")}</span>` : `<span class="pill ${inviteState(e)[1]}">${esc(inviteState(e)[0])}</span>${canInvite(e) ? ` <button class="btn link small" type="button" data-act="invite" data-id="${e.id}">${e.invitedAt ? "Resend" : "Invite"}</button>` : !e.system && (!e.email || /@example\.com$/i.test(e.email)) ? ` <span class="small muted">no work email</span>` : ""}`}</td>
        <td data-l="Access">${need}</td>
        <td data-l="HRD"><input type="checkbox" data-access="hrd" data-id="${e.id}" ${e.role==="hrd"?"checked":""} ${e.system?"disabled":""} aria-label="HRD access for ${esc(e.name)}"></td>
        <td data-l="Admin"><input type="checkbox" data-access="admin" data-id="${e.id}" ${e.admin?"checked":""} aria-label="Admin access for ${esc(e.name)}"></td>
        <td data-l="2-step">${mfaCell(e)}${e.userId && window.HRM?.mfa && (S.ui.mfaUsers || []).includes(e.userId) && e.id !== S.realEmpId ? ` <button class="btn link small" type="button" data-act="mfa-reset" data-id="${e.id}">${S.ui.mfaReset === e.id ? "Tap again" : "Reset"}</button>` : ""}</td>
        <td class="r">${e.userId ? `<button class="btn sm" type="button" data-act="unlink" data-id="${e.id}">${S.ui.unlink === e.id ? "Click to confirm" : "Unlink"}</button>` : ""}<button class="btn sm" type="button" data-act="preview-as" data-id="${e.id}">${e.userId ? "Preview" : "Act as"}</button></td></tr>`; }).join("")}</tbody></table></div>`;
}
function sysBackup(){
  const list = [...S.D.backups].sort((a,b) => b.at.localeCompare(a.at)).slice(0,20), R0 = S.ui.restore, sys = SYS();
  let restore;
  if(!R0 || R0.error) restore = `<label class="drop" id="restore-drop"><input type="file" id="restore-file" accept=".json,application/json"><span class="tile c2">${ic("upload")}</span><b>Choose a backup file (.json) to restore</b><span class="small muted">Nothing changes until you review the plan and type RESTORE.</span></label>${R0?.error ? `<ul class="errs"><li>${esc(R0.error)}</li></ul>` : ""}`;
  else if(R0.loading) restore = `<div class="empty"><b>Checking ${esc(R0.file)}…</b></div>`;
  else { const P = restorePlan(), writes = P.plan.reduce((s,p) => s + p.upsert.length + p.del.length, 0);
    restore = `<div class="stack"><div class="note ${R0.valid ? "" : "warn"}">${ic(R0.valid ? "check" : "alert")}<div><b>${esc(R0.file)}</b> · made ${fmt(R0.obj.createdAt)} ${R0.obj.createdAt.slice(11,16)} by ${esc(R0.obj.by?.name || "")} · schema ${R0.obj.schema}${P.migrated ? ` (will be upgraded to ${SCHEMA})` : ""} · ${R0.valid ? "checksum verified" : "<b>checksum does not match — the file was modified or damaged</b>"}</div></div>
      <div class="seg" role="group"><button type="button" data-act="rmode" data-v="replace" aria-pressed="${R0.mode==="replace"}">Replace (exact copy of backup)</button><button type="button" data-act="rmode" data-v="merge" aria-pressed="${R0.mode==="merge"}">Merge (add/overwrite, keep newer records)</button></div>
      <div class="tw" style="border:1px solid var(--line);border-radius:10px"><table class="t"><thead><tr><th></th><th>Collection</th><th class="r">In backup</th><th class="r">Add / update</th><th class="r">Delete</th></tr></thead><tbody>
        ${Object.keys(R0.obj.data).map(c => { const p = P.plan.find(x => x.c === c); return `<tr><td><input type="checkbox" data-rsel="${c}" ${R0.sel[c]?"checked":""} aria-label="Restore ${c}"></td><td>${esc(c)}</td><td class="r num">${R0.obj.data[c].length}</td><td class="r num">${p ? p.upsert.length : "—"}</td><td class="r num ${p?.del.length ? "down" : ""}">${p ? p.del.length : "—"}</td></tr>`; }).join("")}
        <tr><td><input type="checkbox" data-rsel="config" ${R0.sel.config?"checked":""} aria-label="Restore settings"></td><td>settings</td><td class="r">1</td><td class="r">${R0.sel.config ? 1 : 0}</td><td class="r">0</td></tr></tbody></table></div>
      ${R0.progress ? `<div><b>Restoring… ${R0.progress.done}/${R0.progress.total}</b>${meter(R0.progress.done, Math.max(1, R0.progress.total), 2)}</div>` :
      `<div class="note warn">${ic("alert")}<div>${writes} change(s) will be written. A backup of the current data is downloaded automatically first, so you can undo by restoring it.</div></div>
       <div class="row"><input type="text" id="restore-confirm" placeholder="Type RESTORE" value="${esc(R0.confirm||"")}" style="max-width:200px" aria-label="Type RESTORE to confirm">
        <button class="btn bad" type="button" data-act="restore-run" ${realAdmin() ? "" : "disabled"}>Restore now</button><button class="btn" type="button" data-act="restore-cancel">Cancel</button></div>`}</div>`; }
  return `<div class="card-b stack">
    <div class="note">${ic("info")}<div><b>3-2-1 rule.</b> Three layers protect the data: the server takes an automatic snapshot every night (below), “Back up to cloud” keeps a copy in the project's private storage, and a downloaded copy belongs on a company laptop or shared drive — outside Supabase. Backups include every employee record, confidential data, requests, attendance, settings and approval signatures. Store them like payroll files — they contain personal data.</div></div>
    <div class="fields"><label class="f"><span>Remind to back up every (days)</span><input type="number" min="1" max="60" data-cfg="system.backupDays" value="${sys.backupDays}" ${realAdmin()?"":"disabled"}></label>
</div></div>
  <div class="card-h" style="border-top:1px solid var(--line)"><h2>Backup history</h2><span class="tag">${S.D.backups.length}</span></div>
  ${list.length ? `<div class="tw"><table class="t rt"><thead><tr><th>When</th><th>Where</th><th>By</th><th class="r">Records</th><th>Checksum</th></tr></thead><tbody>${list.map(b => `<tr><td data-l="When">${fmt(b.at)} ${b.at.slice(11,16)}</td>
    <td data-l="Where">${b.dest === "drive" ? (b.fileId ? `<button class="btn link" type="button" data-act="cloud-dl" data-v="${esc(b.fileId)}">Cloud storage</button>` : "Cloud storage") : "Downloaded"}${b.note ? ` <span class="small muted">· ${esc(b.note)}</span>` : ""}</td>
    <td data-l="By">${esc(nm(b.by))}</td><td data-l="Records" class="r num">${Object.values(b.counts||{}).reduce((s,n) => s+n, 0)}</td><td data-l="Checksum" class="small muted">${esc((b.checksum||"").slice(0,12))}…</td></tr>`).join("")}</tbody></table></div>`
    : `<div class="empty"><b>No backups yet</b>Make the first one now.</div>`}
  ${sysSnapshots()}
  <div class="card-h" style="border-top:1px solid var(--line)"><h2>Restore</h2>${realAdmin() ? "" : `<span class="tag">Admin only</span>`}</div>
  <div class="card-b">${realAdmin() ? restore : `<p class="muted">Only Admin can restore a backup.</p>`}</div>`;
}
function sysSnapshots(){
  if(!window.HRM) return "";
  const U = S.ui.snaps;
  if(!U){ S.ui.snaps = {loading:true}; window.HRM.snapshots().then(l => { S.ui.snaps = {list:l}; render(); }).catch(() => { S.ui.snaps = {error:true}; render(); }); }
  const list = (U && U.list) || [];
  return `<div class="card-h" style="border-top:1px solid var(--line)"><h2>Server snapshots</h2><span class="tag">automatic · daily 02:00 WITA</span>
      <button class="btn sm" type="button" data-act="snap-now" style="margin-left:auto">${ic("plus")}Snapshot now</button></div>
    <div class="card-b stack"><p class="muted small">The database copies itself every night: daily snapshots are kept 30 days, Sunday snapshots 6 months, manual ones 90 days. Load one into Restore to bring data back.</p>
    ${!U || U.loading ? `<div class="empty"><b>Loading…</b></div>` : U.error ? `<div class="note warn">${ic("alert")}<div>Snapshots couldn't be loaded.</div></div>` :
      list.length ? `<div class="tw"><table class="t rt"><thead><tr><th>When</th><th>Kind</th><th class="r">Records</th><th class="r">Size</th><th></th></tr></thead><tbody>${list.slice(0, 40).map(s => `<tr>
        <td data-l="When">${fmt(s.at.slice(0,10))} ${new Date(s.at).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}</td><td data-l="Kind">${esc(s.kind)}</td><td data-l="Records" class="r num">${s.docs}</td><td data-l="Size" class="r num">${Math.max(1, Math.round(s.bytes/1024))} KB</td>
        <td class="r"><button class="btn sm" type="button" data-act="snap-dl" data-v="${s.id}">Download</button>${realAdmin() ? `<button class="btn sm" type="button" data-act="snap-load" data-v="${s.id}">Load into Restore</button>` : ""}</td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty"><b>No snapshots yet</b>The first one is taken tonight, or press “Snapshot now”.</div>`}</div>`;
}
async function snapToBackup(id){
  const s = await window.HRM.snapshot(Number(id)); if(!s) throw new Error("missing");
  const data = Object.fromEntries(BACKUP_COLS.map(c => [c, []])); let config = clone(cfg());
  for(const [path, v] of Object.entries(s.data || {})){ const parts = path.split("/"); if(parts.length !== 2) continue;
    const [c, id2] = parts; if(c === "config" && id2 === "main"){ config = v.data; continue; } if(data[c]) data[c].push(Object.assign({id:id2}, v.data)); }
  const schema = Number(config.schemaVersion) || 1, counts = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length]));
  const checksum = await sha256(JSON.stringify({schema, data, config}));
  return {format:"onederland-hrm-backup", version:1, app:APP_VERSION, schema, createdAt:new Date(s.at).toISOString(), by:{id:null, name:"Server snapshot #" + s.id}, counts, checksum, data, config};
}
function sysAudit(){
  const A = S.ui.audit || {ym:today().slice(0,7)}, rows = (A.rows || []).filter(r => (!A.q || (r.a + " " + r.x + " " + r.i + " " + nm(r.by)).toLowerCase().includes(A.q.toLowerCase())));
  return `<div class="card-b stack"><p class="muted">Every person's actions are written to their own monthly log, which only they can append to and only Admin can read. Use it to answer “who changed this and when”.</p>
    <div class="row" style="justify-content:space-between">${monthNav(A.ym, "aud-month")}<div class="row"><input type="search" id="aud-q" placeholder="Filter by person, action or record" value="${esc(A.q||"")}" style="width:260px">
      <button class="btn" type="button" data-act="aud-load">${ic("history")}${A.rows ? "Reload" : "Load"} ${monthLabel(A.ym)}</button>${A.rows?.length ? `<button class="btn" type="button" data-act="aud-export">${ic("download")}CSV</button>` : ""}</div></div></div>
  ${A.loading ? `<div class="empty"><b>Loading audit log…</b></div>` : A.rows ? (rows.length ? `<div class="tw"><table class="t rt"><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Record</th><th>Details</th></tr></thead><tbody>
    ${rows.slice(0,400).map(r => `<tr><td data-l="When" class="small">${fmt(r.t)} ${r.t.slice(11,19)}</td><td data-l="Who">${esc(r.by ? nm(r.by) : "—")}${r.as ? `<br><span class="small muted">as ${esc(nm(r.as))}</span>` : ""}</td><td data-l="Action"><span class="tag">${esc(r.a)}</span></td><td data-l="Record" class="wide" style="white-space:normal">${esc(r.x)}</td><td data-l="Details" class="wide small muted" style="white-space:normal">${esc(r.i)}</td></tr>`).join("")}</tbody></table></div>`
    : `<div class="empty">No events match.</div>`) : `<div class="empty">Choose a month and load the log.</div>`}`;
}
async function loadAudit(){
  const A = S.ui.audit = S.ui.audit || {ym:today().slice(0,7)}; A.loading = true; render();
  const uids = [...new Set(S.R.employees.filter(e => e.userId).map(e => e.userId).concat(S.uid ? [S.uid] : []))], rows = [];
  for(const u of uids){ try { const s = await S.db.doc(`audit/${u}/m/${A.ym}`).get(); if(s.exists) rows.push(...(s.data().ev || [])); } catch(e){} }
  A.rows = rows.sort((a,b) => b.t.localeCompare(a.t)); A.loading = false; render();
}
/* invitations: an email with a link to set a password, sent by the server (Supabase Auth) */
const canInvite = e => !!e && !e.system && e.status !== "Resigned" && !e.userId && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email || "") && !/@example\.com$/i.test(e.email);
const inviteState = e => e?.userId ? ["Account active", "p-active"] : e?.invitedAt ? [`Invited ${fmtS(e.invitedAt.slice(0,10))}`, "p-pending"] : ["Not invited", "p-neutral"];
async function inviteEmp(id, quiet){
  const e = emp(id); if(!window.HRM || !e) return {status:"skip"};
  if(!canInvite(e)){ if(!quiet) toast(e.userId ? `${e.name} already uses the HRM.` : !e.email || /@example\.com$/i.test(e.email) ? `Add ${e.name}'s real work email first.` : "This person can't be invited."); return {status:"skip"}; }
  // one invitation at a time per person: a second link cancels the first ("Email link is invalid or has expired")
  const busy = (S._inv ||= {}), last = busy[id];
  if(last === "busy" || (last && Date.now() - last < 120000)){ if(!quiet) toast(`An invitation to ${e.email} was just sent — ask ${e.name} to open the newest email.`); return {status:"recent"}; }
  busy[id] = "busy";
  try { const r = await window.HRM.invite(id);
    busy[id] = (r.status === "sent" || r.status === "reset" || r.status === "recent") ? Date.now() : 0;
    if(!quiet) toast(r.status === "recent" ? `An invitation to ${e.email} was sent less than 2 minutes ago — ask ${e.name} to open the newest email.` : r.status === "sent" ? `Invitation sent to ${e.email}.` : r.status === "reset" ? `${e.name} already had an account — a link to set the password was sent to ${e.email}.` : r.status === "linked" ? `${e.name} already uses the HRM.` : `Invitation not sent: ${r.reason || r.status}.`);
    if(r.status === "sent" || r.status === "reset") audit("invitation_sent", `${e.empNo} ${e.name}`, e.email);
    return r; }
  catch(err){ busy[id] = 0; if(!quiet) toast(`Invitation not sent: ${err?.message || "the server didn't respond"}.`); return {status:"error", reason:err?.message}; }
}
async function inviteMany(ids){
  const list = ids.filter(id => canInvite(emp(id))); if(!list.length) return;
  toast(`Sending ${list.length} invitation(s)…`); let ok = 0, fail = 0;
  for(const id of list){ const r = await inviteEmp(id, true); if(r.status === "sent" || r.status === "reset") ok++; else fail++; }
  toast(`${ok} invitation(s) sent${fail ? `, ${fail} failed — check System → Accounts` : ""}.`); render();
}
const autoInvite = () => cfg().autoInvite !== false;
const sampleCount = () => COLS.reduce((n,c) => n + (S.D[c] || []).filter(x => x.example).length, 0);
const sampleBtn = () => `<button class="btn bad" type="button" data-act="wipe-sample">${ic("trash")}${S.ui.wipe ? "Click again to delete permanently" : "Remove sample data"}</button>`;
/* ---------- Admin: delete uploaded finance data (e.g. dummy data from testing) ----------
   payroll: published payslips (records + PDF files), payroll runs and upload history — the payslip layout (kop, footer, stamp) is kept
   bpjs:    every Iuran BPJS record, its upload history and the BPJS status on the profiles
   bank:    every Rekening Karyawan record and its upload history */
const WIPE = [["payroll","Payroll — published payslips","payslip PDFs, payroll runs and upload history (the payslip layout, kop, footer and stamp stay)"],["bpjs","Iuran BPJS","all BPJS records, upload history and the BPJS status on profiles"],["bank","Rekening Karyawan","all bank accounts and upload history"]];
const wipeCount = k => k === "payroll" ? (S.R.payslips || []).length + (S.R.payruns || []).filter(x => x.id !== "settings").length : (S.R[k] || []).length;
function wipeCard(){
  if(!realAdmin()) return "";
  const W = S.ui.wipe || {}, sel = WIPE.filter(([k]) => W[k]), word = "HAPUS";
  return `<div class="card-b stack" style="border-bottom:1px solid var(--line)"><h3 class="sub" style="margin:0">Delete uploaded finance data</h3>
    <p class="muted" style="margin:0">For test or dummy uploads. Deleted data can't be brought back except from a backup — download one first in Backup & Restore.</p>
    ${WIPE.map(([k, l, h]) => `<label class="chk"><input type="checkbox" data-wipe="${k}" ${W[k] ? "checked" : ""}><span><b>${l}</b> <span class="tag">${wipeCount(k)}</span><br><span class="small muted">${h}</span></span></label>`).join("")}
    ${sel.length ? `<div class="note warn">${ic("alert")}<div style="flex:1">This permanently deletes ${sel.map(([, l]) => `<b>${l}</b>`).join(", ")}. Employees no longer see deleted payslips. Type <b>${word}</b> to confirm.
      <div class="row" style="margin-top:8px;gap:8px"><input type="text" id="wipe-word" placeholder="${word}" style="max-width:160px" autocomplete="off" value="${esc(W.word || "")}"><button class="btn bad" type="button" data-act="wipe-go" ${String(W.word || "").trim().toUpperCase() === word ? "" : "disabled"}>${ic("trash")}Delete</button></div></div></div>` : ""}</div>`;
}
async function wipeGo(){
  if(!realAdmin()) return; const W = S.ui.wipe || {}; if(String(W.word || "").trim().toUpperCase() !== "HAPUS") return;
  const done = [];
  await run(async () => {
    if(W.payroll){ let n = 0;
      for(const p of (S.R.payslips || []).slice()){ if(p.file && window.HRM?.removePayslip) try { await window.HRM.removePayslip(p.file); } catch(e){} await store.del("payslips", p.id); n++; }
      for(const r of (S.R.payruns || []).filter(x => x.id !== "settings")) await store.del("payruns", r.id);
      done.push(`${n} payslip(s)`); }
    if(W.bpjs){ const L = (S.R.bpjs || []).slice(); for(const b of L) await store.del("bpjs", b.id);
      for(const e of E().filter(x => x.bpjs)){ const e2 = clone(e); delete e2.bpjs; await store.put("employees", e2); }
      done.push(`${L.filter(x => !isLog(x)).length} BPJS record(s)`); }
    if(W.bank){ const L = (S.R.bank || []).slice(); for(const b of L) await store.del("bank", b.id); done.push(`${L.filter(x => !isLog(x)).length} bank account(s)`); }
    audit("finance_data_deleted", done.join(", "), "");
  }, `Deleted: ${WIPE.filter(([k]) => W[k]).map(([, l]) => l).join(", ")}.`);
  S.ui.wipe = {}; render();
}
function sysMaint(){
  const exN = sampleCount();
  const sampleCard = exN ? `<div class="card-b stack" style="border-bottom:1px solid var(--line)"><h3 class="sub" style="margin:0">Sample data</h3>
    <p class="muted">${exN} fictional record(s) from the demo company are still in the database (Budi Santoso, Siti Rahmawati and others, with their requests, reviews and attendance). Remove them before entering real employees. Your own Admin account is kept. A backup is a good idea first.</p>
    <div>${realAdmin() ? sampleBtn() : `<span class="small muted">Only Admin can remove sample data.</span>`}</div></div>` : "";
  const sys = SYS(), n = (k, l, h, min, max) => `<label class="f"><span>${l}</span><input type="number" min="${min}" max="${max}" data-cfg="system.${k}" value="${sys[k]}"><small>${h}</small></label>`;
  const btn = (k, l, cls) => `<button class="btn sm ${cls||""}" type="button" data-act="maint" data-v="${k}">${S.ui.confirmMaint === k ? "Click again to confirm" : l}</button>`;
  return `${sampleCard}${wipeCard()}<div class="card-b stack"><h3 class="sub" style="margin:0">Data retention</h3>
    <div class="fields">${n("notifDays","Keep notifications (days)","Older notifications are removed by the cleanup below.",14,730)}${n("reqYears","Keep leave & WFH requests (years)","Older closed requests are archived (deleted after a backup).",1,10)}
      ${n("attMonths","Keep attendance (months)","Older attendance months are archived.",6,120)}${n("anonYears","Anonymize former employees after (years)","Personal data of people who left is removed; headcount history stays.",1,10)}</div>
    <label class="f" style="max-width:320px"><span>Company time zone</span><select data-cfg="timezone">${[["Asia/Makassar","WITA — Bali, Gili, Lombok (UTC+8)"],["Asia/Jakarta","WIB — Jakarta, Surabaya (UTC+7)"],["Asia/Jayapura","WIT (UTC+9)"]].map(([v,l]) => `<option value="${v}" ${TZ()===v?"selected":""}>${l}</option>`).join("")}</select><small>Decides what “today” means for deadlines, reminders and backdating rules.</small></label></div>
  <div class="card-h" style="border-top:1px solid var(--line)"><h2>Tasks</h2></div>
  <div class="list">
    <div class="li"><div class="grow"><b style="font-weight:600">Clean up old notifications</b><br><span class="small muted">${S.R.notifs.filter(x => (x.at||"") < new Date(Date.now() - sys.notifDays*864e5).toISOString()).length} older than ${sys.notifDays} days</span></div>${btn("notifs","Clean up")}</div>
    <div class="li"><div class="grow"><b style="font-weight:600">Archive old requests & attendance</b><br><span class="small muted">Needs a backup from the last 24 hours. Keeps the database fast and under its limits.</span></div>${btn("archive","Archive")}</div>
    <div class="li"><div class="grow"><b style="font-weight:600">Anonymize former employees</b><br><span class="small muted">For data-protection (UU PDP) retention. Removes name, contact, notes and reviews of people who left more than ${sys.anonYears} years ago.</span></div>${btn("anon","Anonymize","bad")}</div>
    <div class="li"><div class="grow"><b style="font-weight:600">Refresh private copies</b><br><span class="small muted">Rebuilds each person's copy of their own confidential data. Runs automatically when HRD or Admin has the app open.</span></div>${btn("resync","Refresh now")}</div>
    <div class="li"><div class="grow"><b style="font-weight:600">Unused images</b><br><span class="small muted">Photos and logos that no profile points to any more.</span></div><button class="btn sm" type="button" data-act="assets-scan">${S.ui.assetScan ? `${S.ui.assetScan.unused.length} unused · ${(S.ui.assetScan.usage.bytes/1048576).toFixed(1)} MB used` : "Scan"}</button>${S.ui.assetScan?.unused.length ? `<button class="btn sm bad" type="button" data-act="assets-clean">Delete unused</button>` : ""}</div>
  </div>`;
}
function sysRunbook(){
  const sec = (t, items) => `<div><h3 style="margin-bottom:8px">${t}</h3><ol class="steps">${items.map(i => `<li>${i}</li>`).join("")}</ol></div>`;
  return `<div class="card-b stack" style="max-width:860px">
    ${sec("Go-live checklist", ["Remove sample data (System → Maintenance) and import your employees from the Excel template.", "Make sure every employee profile has the person's work email — accounts connect automatically when the verified email matches.", "Invitations go out automatically when employees are added (or use System → Accounts → Invite everyone). Each person sets a password from the email and signs in.", "Make the first backup to cloud storage and download a second copy."])}
    ${sec("Weekly (HRD)", ["Back up when the banner asks (default every 7 days).", "Clear <b>Needs attention</b> on the dashboard: contracts ending, overdue reviews, stuck approvals."])}
    ${sec("Monthly (HRD / Admin)", ["Upload last month's attendance export.", "Open System → Health: integrity issues should be zero.", "Check Accounts: new joiners are connected, people who left are unlinked."])}
    ${sec("Quarterly (Admin)", ["Restore drill: download a backup and check it opens in the Restore screen (stop before typing RESTORE).", "Run Maintenance → clean up notifications and archive old records after a fresh backup.", "Review the audit log for unexpected changes to quotas, access or settings."])}
    ${sec("When someone leaves", ["Set status to Resigned with the last working day.", "System → Accounts → Unlink (a resigned profile loses access automatically).", "Reassign any approvals waiting for them (Health shows stuck requests)."])}
    ${sec("If something goes wrong", ["Wrong data saved: find the change in the Audit Log, fix it by hand or restore only that collection (Merge mode).", "Mass mistake (bad import): Restore → Replace from the last good backup; a safety copy of the current state is downloaded first.", "App won't load for everyone: check status.supabase.com, then revert the last change in GitHub (the site redeploys in ~1 minute) — data is stored separately and is not affected.", "Data lost or corrupted: Backup & Restore → Server snapshots → Load into Restore (nightly copies), or restore a downloaded backup."])}
    <div class="note">${ic("info")}<div><b>Where it runs.</b> The site is hosted on GitHub Pages; data, sign-in and files live in Supabase (PostgreSQL with row-level security, region Tokyo). On the free plan a project pauses after a week without visits and has no provider backups — for production use the Pro plan adds daily provider backups and no pausing. The JSON backup stays the portable format.</div></div>
  </div>`;
}
function linkRequests(){
  const links = S.R.links.filter(l => !l.status || l.status === "pending"); if(!links.length) return "";
  ensureProfiles(links.map(l => l.id));
  return `<div class="list">${links.map(l => { const e = S.R.employees.find(x => x.id === l.empId), p = S.prof[l.id] || {};
    return `<div class="li" style="flex-wrap:wrap;padding-left:0;padding-right:0"><div class="grow"><b style="font-weight:600">${esc(p.name || "A signed-in person")}</b> <span class="small muted">(${esc(p.email || "email not verified")})</span><br>
      <span class="small">wants to connect as <b>${esc(e?.name || "unknown")}</b> · ${esc(l.empNo || "")}${e?.userId ? " · <span class='down'>this profile is already connected</span>" : ""} · ${ago(l.at)}</span></div>
      <button class="btn sm ok" type="button" data-act="link-approve" data-id="${l.id}" ${e && !e.userId ? "" : "disabled"}>Approve</button><button class="btn sm bad" type="button" data-act="link-reject" data-id="${l.id}">Decline</button></div>`; }).join("")}</div>`;
}
function ensureProfiles(ids){
  const need = ids.filter(id => id && !(id in S.prof) && !S.profAsk.has(id)); if(!need.length || !S.user) return;
  need.forEach(id => S.profAsk.add(id));
  S.user.profiles(need).then(ps => { Object.assign(S.prof, ps); render(); }).catch(() => {});
}

function vEmpty(){
  return `<div class="page-h"><div><h1>Set up your HRM</h1><p>There are no employees yet. Import your team from the Excel template, add people one by one, or load the sample company to explore.</p></div></div>
  <div class="row">${isHR() ? `<button class="btn pri" type="button" data-act="emp-imp-open">${ic("upload")}Import employees from Excel</button><button class="btn" type="button" data-act="first-hr">${ic("plus")}Add first employee</button>` : ""}<button class="btn" type="button" data-act="seed">Load sample data</button></div>
  ${isHR() && S.ui.empImpOpen ? importPanel() : ""}`;
}
function render(){
  const a = document.activeElement, aid = a && a.id, aname = a && a.name, aform = a?.form?.dataset?.draft, sel = a && "selectionStart" in a ? (() => { try { return [a.selectionStart, a.selectionEnd]; } catch(e){ return null; } })() : null;
  renderNav(); renderTop();
  const main = document.getElementById("main"); let html;
  let link = false;
  if(S.mode === "loading" || (S.mode === "db" && !S.loadedAll)) html = `<div class="card empty"><b>Loading HR data…</b>Employees, requests and settings are being loaded.</div>`;
  else if(S.mode === "db" && !S.me){ html = vLink(); link = true; }
  else if(!E().length) html = vEmpty();
  else {
    if(S.mode !== "db" && !emp(S.me)) pickMe();
    if(S.view === "system" && !realAdmin()) S.view = "dashboard";
    const views = {system:vSystem, attendance:vAttendance, announcements:vAnnouncements, dashboard:vDashboard, apply:vApply, myrequests:vMyRequests, overtime:vOvertime, satduty:vSatDuty, profile:vProfile, approvals:vApprovals, calendar:vCalendar, directory:vDirectory, reviews:vReviews, recruitment:vRecruitment, interviews:vInterviews, roster:vRoster, payroll:vPayroll, bpjs:vBpjs, bank:vBank, payslips:vMyPayslips, reminders:vReminders, settings:vSettings};
    if(["recruitment","reminders","settings","attendance"].includes(S.view) && !isMgmt()) S.view = "dashboard";
    if((S.view === "bpjs" && !seeBpjs()) || (S.view === "bank" && !isPayroll())) S.view = "dashboard";
    if(S.view === "directory" && !isLead()) S.view = "dashboard";
    html = (views[S.view] || vDashboard)();
  }
  main.innerHTML = `<div class="wrap">${link || S.mode === "loading" ? "" : banners()}${html}</div>`;
  decorate(main);
  // background refreshes (live data) don't redraw a form the user is typing in — explicit actions still call renderModal()
  const af = document.activeElement;
  if(!(S._bg && S.modal && af && document.getElementById("modal").contains(af) && /^(INPUT|TEXTAREA|SELECT)$/.test(af.tagName))) renderModal();
  let el = aid ? document.getElementById(aid) : null;
  if(!el && aname && aform) el = document.querySelector(`form[data-draft="${CSS.escape(aform)}"] [name="${CSS.escape(aname)}"]`);
  if(el && el !== document.body && el !== document.activeElement){ try { el.focus({preventScroll:true}); if(sel && el.setSelectionRange) el.setSelectionRange(sel[0], sel[1]); } catch(e){} }
}
function go(view, prm={}){
  S.view = view; S.prm = prm; S.pop = null; document.getElementById("app").classList.remove("open");
  if(view === "profile") S.ui.ptab = prm.tab || "overview";
  if(view === "apply" && prm.kind){ S.drafts.apply = Object.assign(S.drafts.apply||{}, {kind:prm.kind}); }
  render(); window.scrollTo({top:0});
}
function pickMe(){ const s = LS("hrm.me"); S.me = (s && emp(s)) ? s : (byRole("hrd") || E()[0] || S.D.employees.find(e => e.admin) || {}).id || null; }

/* ================= events ================= */
document.addEventListener("click", async ev => {
  const b = ev.target.closest("[data-act]");
  if(S.pop && !ev.target.closest(".pop") && !(b && b.dataset.act === "pop") && !ev.target.closest("#searchbox")){ S.pop = null; if(!b){ renderTop(); return; } }
  if(!b) return;
  const act = b.dataset.act, id = b.dataset.id, v = b.dataset.v;
  switch(act){
    case "backdrop": if(ev.target === b) askClose(); return;
    case "mc-keep": S.ui.confirmClose = false; document.querySelector("#modal .mconf")?.remove(); return;
    case "mc-discard": { const k = modalDraftKey(); if(k && k !== "apply") delete S.drafts[k]; S.ui.confirmClose = false; S.modal = null; renderModal(); return; }
    case "close": S.modal = null; renderModal(); return;
    case "go": { const p = {}; if(b.dataset.p === "wfh") p.kind = "wfh"; else if(b.dataset.p === "leave") p.kind = "leave"; if(v === "myrequests" && b.dataset.p) p.scope = b.dataset.p; return go(v, p); }
    case "nav-open": document.getElementById("app").classList.add("open"); return;
    case "nav-close": document.getElementById("app").classList.remove("open"); return;
    case "pop": S.pop = S.pop === v ? null : v; renderTop(); return;
    case "search-toggle": S.ui.searchOpen = !S.ui.searchOpen; renderTop(); if(S.ui.searchOpen) document.getElementById("q")?.focus(); return;
    case "theme": { const r = document.documentElement, dark = r.dataset.theme === "dark" || (!r.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches); r.dataset.theme = dark ? "light" : "dark"; LS("hrm.theme", r.dataset.theme); renderTop(); return; }
    case "view-as": if(S.mode === "db") return; S.me = id; LS("hrm.me", id); S.pop = null; S.modal = null; S.drafts.apply = {}; S.ui.applyTried = false; if(S.view === "profile") S.prm = {}; render(); toast(`Now viewing as ${nm(id)} (${emp(id).admin ? "Admin" : jobOf(emp(id)) + (emp(id).role==="hrd"?" · HRD":"")}).`); return;
    case "read-all": { const list = S.D.notifs.filter(n => n.to === S.me && !n.read); await run(async () => { for(const n of list) await store.put("notifs", Object.assign(clone(n), {read:true})); }); return; }
    case "open-notif": { S.pop = null; const n = S.D.notifs.find(x => x.id === id);
      if(n && !n.read) run(() => store.put("notifs", Object.assign(clone(n), {read:true})));
      const item = n || notifList().due.find(x => x.id === id); if(!item) return render();
      if(item.view === "profile" && item.ref){ const kd = n ? notifKind(n) : ""; return go("profile", {id:item.ref, tab: kd === "review_ready" ? "performance" : kd === "contract" ? "contract" : kd === "quota" ? "leave" : kd === "note" ? "history" : undefined}); }
      if(item.view === "interviews" && item.ref){ go("interviews"); S.ui.ivErr = ""; S.modal = {kind:"iv", id:item.ref}; renderModal(); return; }
      if(item.view === "recruitment" && item.ref && isHR()){ go("recruitment"); S.ui.candErr = ""; S.modal = {kind:"cand", id:item.ref}; renderModal(); return; }
      if(item.view === "announcements" && item.ref){ S.ui["ann-"+item.ref] = true; go("announcements"); markAnnRead([item.ref]); return; }
      if(["approvals","myrequests"].includes(item.view) && item.ref && S.D.requests.some(r => r.id === item.ref)){ go(item.view === "approvals" && isLead() ? "approvals" : "myrequests"); S.modal = {kind:"req", id:item.ref}; return renderModal(); }
      return go(item.view || "dashboard"); }
    case "mail-test": { const m0 = me(); if(!m0?.email){ toast("Add your email to your profile first."); return; }
      const r = await sendRich(m0, {subject:"Test email", heading:"Email notifications are working", intro:"This is a test from the ONEderland HRM. If you can read this, approvals, reviews, announcements and reminders will reach people by email too.", rows:[["Sent by", nm(m0.id)], ["Time", new Date().toLocaleString()]], tone:"ok", cta:{label:"Open HRM", go:"dashboard", ref:""}});
      toast(r.ok ? `Test email sent to ${m0.email}.` : `Not sent: ${r.reason}.`); return; }
    case "notif-settings": S.pop = null; S.ui.stab = "notif"; return go("settings");
    case "cal-pop": S.pop = null; S.modal = {kind:"calpop", id}; renderModal(); return;
    case "open-req": { const r0 = S.D.requests.find(x => x.id === id); if(r0 && !calOpen(r0)) return; S.pop = null; S.modal = {kind:"req", id}; renderTop(); renderModal(); return; }
    case "open-emp": S.modal = null; S.q = ""; return go("profile", {id, tab:b.dataset.tab});
    case "kind": S.drafts.apply = Object.assign(S.drafts.apply||{}, {kind:v}); S.ui.applyTried = false; render(); return;
    case "apply-reset": S.drafts.apply = {kind:dv("apply","kind","leave")}; S.ui.applyTried = false; render(); return;
    case "decide": await decide(id, v === "1"); if(S.modal?.kind === "req" && !S.D.requests.find(r => r.id === id && r.status === "pending" && r.steps[r.current]?.approverId === S.me)) {} render(); return;
    case "cx": S.ui["cx-"+id] = true; renderModal(); return;
    case "cx-no": delete S.ui["cx-"+id]; renderModal(); return;
    case "cx-yes": await cancelReq(id); render(); return;
    case "scope": S.prm.scope = v; render(); return;
    case "rstatus": S.ui.reqStatus = v; render(); return;
    case "calm": { const [y,m] = (S.ui.cal || today().slice(0,7)).split("-").map(Number); S.ui.cal = v === "0" ? today().slice(0,7) : iso(new Date(y, m-1+Number(v), 1)).slice(0,7); render(); return; }
    case "calk": S.ui.calKind = v; render(); return;
    case "ptab": S.ui.ptab = v; render(); return;
    case "stab": S.ui.stab = v; render(); return;
    case "stage": S.ui.stage = v; render(); return;
    case "task-new": S.drafts.apreq = {}; S.ui.apReqErr = ""; S.modal = {kind:"apreq", emp:b.dataset.emp}; renderModal(); return;
    case "review-open": S.ui.rvErr = ""; S.modal = {kind:"review", task:b.dataset.task, emp:b.dataset.emp}; renderModal(); return;
    case "cand-new": S.ui.candErr = ""; S.modal = {kind:"cand", id:null}; renderModal(); return;
    case "pos-new": S.ui.posErr = ""; S.modal = {kind:"pos", id:null}; renderModal(); return;
    case "iv-open": S.ui.ivErr = ""; S.ui.ivEdit = null; S.modal = {kind:"iv", id}; renderModal(); return;
    case "cand-move": return moveCand(id, v);
    case "cand-rej-save": { const k = "rej-" + id, reason = dv(k,"reason", fbOf(S.D.candidates.find(x => x.id === id) || {}).some(f => f.decision === "reject") ? "interviewer" : ""), note = String(dv(k,"note","")||"").trim();
      if(!reason){ S.ui.rejErr = "Choose the reason."; renderModal(); return; } S.modal = null; delete S.drafts[k]; return moveCand(id, "rejected", {reason, note}); }
    case "rej-export": return rejExport();
    case "ap-pdf": return apPdf(id);
    case "iv-dec": return ivDecide(id, v);
    case "iv-edit": S.ui.ivEdit = id; S.ui.ivErr = ""; renderModal(); return;
    case "iv-edit-cancel": S.ui.ivEdit = null; S.ui.ivErr = ""; renderModal(); return;
    case "iv-askagain": { const c = S.D.candidates.find(x => x.id === id); if(!c || !isHR()) return;
      await run(() => notify(v, `Please review your answer: ${c.name}`, `${stName(ivStage(c))} · HR asks whether you'd reconsider — open it and use “Edit response”`, "interviews", c.id, "interview_assigned",
        {heading:`HR asks you to look at ${c.name} again`, intro:`You rejected ${c.name} (${c.position}) after the ${stName(ivStage(c))}. HR would like you to review that answer — for example because the position is hard to fill or an answer was chosen by mistake. Open the candidate and use “Edit response” to keep or change it.`, rows:[["Candidate", c.name], ["Position", c.position]], cta:{label:"Open the interview", go:"interviews", ref:c.id}}), `${first(v)} was asked to review the answer.`); return; }
    case "pos-open": S.ui.posErr = ""; S.modal = {kind:"pos", id}; renderModal(); return;
    case "rec-pos": S.ui.recPos = v; render(); return;
    case "cand-doc-add": { const d = S.drafts[b.dataset.k]; if(d){ d._docs = (d._docs||[]).concat([{label:"", url:""}]); renderModal(); } return; }
    case "pos-app": { const p = S.D.positions.find(x => x.id === id); if(!p || !isHR()) return; const x = clone(p); x.applicants = (Number(x.applicants)||0) + 1;
      await run(async () => { await store.put("candidates", x); }, `${x.title}: ${x.applicants} applicants.`); return; }
    case "pos-del": { const p = S.D.positions.find(x => x.id === id); if(!p || !isHR() || posCands(p).length) return; S.modal = null;
      await run(async () => { await store.del("candidates", p.id); audit("position_deleted", p.title, ""); }, `${p.title} deleted.`); return; }
    case "cand-open": S.ui.candErr = ""; S.modal = {kind:"cand", id}; renderModal(); return;
    case "hire": S.ui.empErr = ""; S.modal = {kind:"emp", cand:id}; renderModal(); return;
    case "emp-new": S.ui.empErr = ""; S.modal = {kind:"emp"}; renderModal(); return;
    case "first-hr": S.ui.empErr = ""; S.drafts["emp-new"] = {hrAdmin:isAdmin(), jobLevel:"Supervisor", position:"HR Manager", status:"Active", ctype:"PKWTT", joinDate:today()}; S.modal = {kind:"emp"}; renderModal(); return;
    case "invite": await inviteEmp(id); render(); return;
    case "invite-all": await inviteMany(activeE().filter(x => canInvite(x) && !x.invitedAt).map(x => x.id)); return;
    case "kiosk-new": if(!isHR()) return; S.ui.kCode = null; S.ui.kErr = ""; S.modal = {kind:"kiosk"}; renderModal(); return;
    case "kiosk-code": if(!isHR()) return; try { const r = await kioskCall("repair", {id}); S.ui.kCode = r.code; S.modal = {kind:"kiosk"}; renderModal(); } catch(e){ toast(e?.message || "Error"); } return;
    case "kiosk-revoke": if(!isHR()) return; if(S.ui.kRevoke !== id){ S.ui.kRevoke = id; render(); setTimeout(() => { if(S.ui.kRevoke === id){ S.ui.kRevoke = null; render(); } }, 4000); return; }
      S.ui.kRevoke = null; try { await kioskCall("revoke", {id}); audit("kiosk_removed", id, ""); toast("Tablet removed. It can't record attendance any more."); } catch(e){ toast(e?.message || "Error"); } return;
    case "face-consent": S.ui.cErr = ""; delete S.drafts.consent; S.modal = {kind:"consent"}; renderModal(); return;
    case "face-withdraw": if(!S.ui.fWithdraw){ S.ui.fWithdraw = true; render(); setTimeout(() => { S.ui.fWithdraw = false; render(); }, 4000); return; }
      S.ui.fWithdraw = false; try { await kioskCall("consent", {on:false}); audit("face_consent", nm(S.realEmpId), "withdrawn"); toast("Consent withdrawn — your face data was deleted. You can still use your PIN."); } catch(e){ toast(e?.message || "Error"); } return;
    case "face-hrconsent": if(!isHR()) return; if(S.ui.fHrc !== id){ S.ui.fHrc = id; render(); setTimeout(() => { if(S.ui.fHrc === id){ S.ui.fHrc = null; render(); } }, 4000); return; }
      S.ui.fHrc = null; try { await kioskCall("hrconsent", {empId:id, on:true}); audit("face_consent", nm(id), "written consent recorded by HR"); toast("Written consent recorded."); } catch(e){ toast(e?.message || "Error"); } return;
    case "face-enroll": if(!isHR()) return; S.modal = {kind:"enroll", id}; renderModal(); return;
    case "enroll-save": await saveEnroll(); return;
    case "face-forget": if(!isHR()) return; if(S.ui.fForget !== id){ S.ui.fForget = id; render(); setTimeout(() => { if(S.ui.fForget === id){ S.ui.fForget = null; render(); } }, 4000); return; }
      S.ui.fForget = null; try { await kioskCall("forget", {empId:id}); audit("face_deleted", nm(id), ""); toast("Face data deleted."); } catch(e){ toast(e?.message || "Error"); } return;
    case "pin-set": S.ui.pErr = ""; delete S.drafts.pinset; S.modal = {kind:"pinset"}; renderModal(); return;
    case "pin-reset": if(!isHR()) return; if(S.ui.pReset !== id){ S.ui.pReset = id; render(); setTimeout(() => { if(S.ui.pReset === id){ S.ui.pReset = null; render(); } }, 4000); return; }
      S.ui.pReset = null; try { await kioskCall("resetpin", {empId:id}); audit("pin_reset", nm(id), ""); toast("PIN reset. They can set a new one in My Profile."); } catch(e){ toast(e?.message || "Error"); } return;
    case "kphotos": { const [empId, date] = String(v).split("|"); S.ui.kPhotos = null; S.modal = {kind:"kphotos", empId, date, id:empId + date}; renderModal();
      try { S.ui.kPhotos = await window.HRM.kioskPhotos(date, empId); } catch(e){ S.ui.kPhotos = {error:e?.message || "Couldn't load photos"}; } renderModal(); return; }
    case "emp-delete": if(!realAdmin()) return; S.ui.delErr = ""; delete S.drafts.empdel; S.modal = {kind:"empdel", id}; renderModal(); return;
    case "emp-edit": S.ui.empErr = ""; S.modal = {kind:"emp", id, rev:emp(id)?.rev}; renderModal(); return;
    case "contract-new": S.modal = {kind:"contract", id, rev:emp(id)?.rev}; renderModal(); return;
    case "contract-edit": if(!isHR() || !emp(id)?.contract) return; S.modal = {kind:"ctedit", id, rev:emp(id)?.rev}; renderModal(); return;
    case "quota-adj": if(!isHR()) return; S.ui.qErr = ""; delete S.drafts["qa-"+id]; S.modal = {kind:"quota", id, type:v, rev:emp(id)?.rev}; renderModal(); return;
    case "rem-new": S.drafts.rem = {}; S.ui.remErr = ""; S.modal = {kind:"rem", emp:b.dataset.emp}; renderModal(); return;
    case "rem-done": case "rem-undo": { const r = S.D.reminders.find(x => x.id === id); if(r) await run(() => store.put("reminders", Object.assign(clone(r), {done: act === "rem-done"})), act === "rem-done" ? "Marked as done." : "Reminder reopened."); return; }
    case "rem-del": if(S.ui.delRem !== id){ S.ui.delRem = id; toast("Tap delete again to remove this reminder."); setTimeout(() => { if(S.ui.delRem === id) S.ui.delRem = null; }, 4000); return; }
      S.ui.delRem = null; await run(() => store.del("reminders", id), "Reminder deleted."); return;
    case "flow-g": S.ui.flowG = v; render(); return;
    case "flow-mv": if(!isAdmin()) return; { const g = b.dataset.g || "staff", key = FLOW_GROUPS.find(x => x[0] === g)[2], f = clone(flowsOf(g)[b.dataset.k] || []), i = Number(b.dataset.i), j = i + Number(v); [f[i], f[j]] = [f[j], f[i]]; await setCfg(key + "." + b.dataset.k, f); return; }
    case "flow-rm": if(!isAdmin()) return; { const g = b.dataset.g || "staff", key = FLOW_GROUPS.find(x => x[0] === g)[2], f = clone(flowsOf(g)[b.dataset.k] || []); f.splice(Number(b.dataset.i), 1); await setCfg(key + "." + b.dataset.k, f); return; }
    case "mach-del": return setCfg("machines", MACHINES().filter(m => m.id !== id));
    case "mach-fill": return setCfg("machines", MACHINES().map(m => { const pr = presetOf(m); return pr ? Object.assign({}, m, {name:pr[0], fmt:pr[2]}, pr[3] ? {note:pr[3]} : {}) : m; }));
    case "mach-preset": { const add = MACHINE_PRESET.filter(([n]) => !MACHINES().some(m => presetOf(m)?.[0] === n)).map(([name, office, fmt, note]) => Object.assign({id:uid("m"), name, office, fmt}, note ? {note} : {}));
      let offs = cfg().offices || []; const missO = [...new Set(add.map(m => m.office))].filter(o => !offs.includes(o));
      if(offs.includes("Gili Air") && missO.some(o => o.startsWith("Gili Air (")) && !S.D.employees.some(e => e.office === "Gili Air")) offs = offs.filter(o => o !== "Gili Air");
      if(missO.length || offs.length !== (cfg().offices || []).length) await setCfg("offices", offs.concat(missO));
      return setCfg("machines", MACHINES().concat(add)); }
    case "holtab": S.ui.holTab = v; render(); return;
    case "hol-preset": { const cur = cfg().holidays || [], add = (HOL_PRESET[v] || []).filter(([d]) => !cur.some(h => h.date === d && hCountry(h) === v)).map(([date, name, kind]) => Object.assign({date, name, offices:[], country:v}, kind ? {kind, mode:"deduct"} : {}));
      await setCfg("holidays", cur.concat(add)); audit("holidays_added", `${HCAL[v]} official list`, `${add.length} day(s)`); toast(`${add.length} ${HCAL[v]} holiday${add.length === 1 ? "" : "s"} added.`); return; }
    case "hol-del": await setCfg("holidays", (cfg().holidays||[]).filter((h, i) => String(i) !== b.dataset.i)); return;
    case "crit-del": { const c = clone(cfg().criteria); c.splice(Number(b.dataset.i), 1); await setCfg("criteria", c); return; }
    case "seed": await seed(); return;
    case "preview-as": if(!realAdmin() || S.mode !== "db") return; S.preview = {id, writable:!emp(id)?.userId}; S.me = id; S.pop = null; S.modal = null; S.drafts.apply = {}; if(S.view === "profile") S.prm = {}; if(S.view === "system") S.view = "dashboard"; audit("preview_started", nm(id), S.preview.writable ? "acting on behalf" : "read-only"); render(); return;
    case "preview-exit": S.preview = null; S.me = S.realEmpId; S.pop = null; S.modal = null; render(); return;
    case "systab": S.ui.systab = v; render(); return;
    case "backup": await backupNow(v); return;
    case "sign-out": if(window.HRM) await window.HRM.signOut(); return;
    case "cloud-dl": try { await window.HRM.downloadCloudBackup(v); } catch(e){ toast("That backup couldn't be downloaded."); } return;
    case "snap-now": try { await window.HRM.snapshotNow(); toast("Snapshot taken."); audit("snapshot_manual", "", ""); } catch(e){ toast(/too many/.test(e?.message || "") ? "Too many snapshots this hour — try later." : "The snapshot couldn't be taken."); } S.ui.snaps = null; render(); return;
    case "snap-dl": try { const b = await snapToBackup(v); await download(backupName(b).replace(".json", "-snapshot.json"), JSON.stringify(b)); } catch(e){ toast("That snapshot couldn't be downloaded."); } return;
    case "snap-load": if(!realAdmin()) return; try { const b = await snapToBackup(v); await readRestoreFile({name:"Server snapshot #" + v, text: async () => JSON.stringify(b)}); document.getElementById("restore-confirm")?.scrollIntoView({block:"center"}); } catch(e){ toast("That snapshot couldn't be loaded."); } return;
    case "migrate": if(!S.ui.migrating) await runMigration(); return;
    case "reassign": await reassignStep(id); return;
    case "link-claim": await claimLink(id); return;
    case "link-manual": S.ui.linkManual = true; render(); return;
    case "link-cancel": try { await S.db.doc("links/" + S.uid).delete(); } catch(e){} return;
    case "link-approve": { const L = S.R.links.find(l => l.id === id); if(L && (realAdmin() || (isHR() && S.canEdit))) await run(() => approveLink(L, "approved by " + nm(S.realEmpId)), "Account linked."); return; }
    case "link-reject": { const L = S.R.links.find(l => l.id === id); if(L && (realAdmin() || (isHR() && S.canEdit))) await run(async () => { await S.db.doc("links/" + id).set(Object.assign({}, L, {status:"rejected", decidedBy:S.realEmpId, decidedAt:new Date().toISOString()})); audit("account_link_declined", L.empNo || "", ""); }, "Request declined."); return; }
    case "unlink": { if(!realAdmin()) return; if(S.ui.unlink !== id){ S.ui.unlink = id; render(); setTimeout(() => { if(S.ui.unlink === id){ S.ui.unlink = null; render(); } }, 5000); return; }
      S.ui.unlink = null; const e = emp(id), u = e?.userId; if(!e) return;
      await run(async () => { await putEmployee(Object.assign(clone(e), {userId:null})); if(u) await S.db.doc("links/" + u).set({empId:e.id, empNo:e.empNo, status:"unlinked", decidedBy:S.realEmpId, decidedAt:new Date().toISOString()}); audit("account_unlinked", `${e.empNo} ${e.name}`, ""); }, `${e.name} unlinked.`); return; }
    case "rmode": if(S.ui.restore) S.ui.restore.mode = v; render(); return;
    case "restore-run": if(!dbOn()){ toast("Restore works on the live database only."); return; } await runRestore(); return;
    case "restore-cancel": S.ui.restore = null; render(); return;
    case "aud-month": S.ui.audit = {ym:shiftMonth((S.ui.audit||{ym:today().slice(0,7)}).ym, Number(v))}; render(); return;
    case "aud-load": if(dbOn()) await loadAudit(); return;
    case "aud-export": { const rows = (S.ui.audit?.rows || []); await download(`Audit_${S.ui.audit.ym}.csv`, [["Time","Person","Acting as","Action","Record","Details"]].concat(rows.map(r => [r.t, nm(r.by), r.as ? nm(r.as) : "", r.a, r.x, r.i])).map(l => l.map(csvCell).join(",")).join("\n")); return; }
    case "maint": await maint(v); return;
    case "assets-scan": { const a = await getAssets(); if(!a){ toast("Image storage isn't available in this view."); return; }
      try { const L = await a.list(), used = new Set(S.R.employees.map(e => e.photo).concat(S.R.ph.map(x => x.asset), [cfg().company?.logo]).filter(Boolean)); S.ui.assetScan = {usage:L.usage, unused:L.assets.filter(x => !used.has(x.id)).map(x => x.id)}; render(); } catch(e){ toast("Couldn't list stored images."); } return; }
    case "assets-clean": { const a = await getAssets(), ids = S.ui.assetScan?.unused || []; if(!a || !ids.length) return; let n = 0; for(const x of ids){ try { await a.delete(x); n++; } catch(e){} } audit("assets_cleaned", n + " images", ""); S.ui.assetScan = null; toast(`Deleted ${n} unused image(s).`); render(); return; }
    case "emp-imp-open": S.ui.empImpOpen = true; S.ui.empImp = null; render(); return;
    case "emp-imp-close": S.ui.empImpOpen = false; S.ui.empImp = null; render(); return;
    case "emp-imp-reset": S.ui.empImp = null; render(); return;
    case "emp-imp-run": await runImport(); return;
    case "emp-tpl": await downloadEmpTemplate(false); return;
    case "emp-export": await downloadEmpTemplate(true); return;
    case "photo-del": if(canEditPhoto(id)) await setPhotoRef(id, ""); return;
    case "logo-del": await setCfg("company.logo", ""); return;
    case "co-logo-del": await setCfg(`companies.${Number(v)}.logo`, ""); return;
    case "renum-open": S.modal = {kind:"renum"}; renderModal(); return;
    case "renum-go": return renumGo();
    case "rs-paint": S.ui.rsPaint = v; render(); return;
    case "rs-month": S.ui.rsYm = shiftMonth(rsState().ym, Number(v)); render(); return;
    case "rs-save": return rsSave();
    case "rs-discard": { const st = rsState(); delete (S.ui.rsEdit || {})[st.key]; render(); return; }
    case "rs-export": return rsExport();
    case "rs-week": { const st = rsState(); for(const e of st.people.filter(canRoster)) st.dds.forEach((d, i) => { if(i < 7) return; const v = st.val(e.id, st.dds[i % 7]); if(v) rsSet(st.key, e.id, d.slice(8,10), v); }); render(); toast("Week 1 repeated — check and Save roster."); return; }
    case "rs-copy": { const st = rsState(); let n = 0; for(const e of st.people.filter(canRoster)) for(const d of st.dds){ const src = addDays(d, -28), v = rosterDoc(e.id, src.slice(0,7))?.days?.[src.slice(8,10)]; if(v){ rsSet(st.key, e.id, d.slice(8,10), v); n++; } }
      render(); toast(n ? `${n} days copied from 4 weeks earlier — check and Save roster.` : "Nothing to copy from last month."); return; }
    case "aptpl-new": apTplOpen(id, true, v); return;
    case "aptpl-edit": apTplOpen(id, false); return;
    case "aptpl-del": if(S.ui.aptplDel !== id){ S.ui.aptplDel = id; render(); return; } S.ui.aptplDel = ""; await setCfg("apTemplates", AP_TPLS().filter(t => t.id !== id)); return;
    case "aptpl-row-add": { const W = S.ui.tplEdit; if(!W) return; W[v].push([uid("k"), "", v === "kpi" ? 0 : 1, ""]); renderModal(); return; }
    case "aptpl-row-del": { const W = S.ui.tplEdit, [sec, i] = v.split("."); if(!W) return; W[sec].splice(Number(i), 1); renderModal(); return; }
    case "aptpl-save": apTplSave(); return;
    case "bpjs-edit": if(!isHR()) return; S.ui.bpErr = ""; S.modal = {kind:"bpjs", id}; renderModal(); return;
    case "bpjs-tpl": bpjsTemplate(); return;
    case "bpjs-upclose": S.ui.bpUp = null; render(); return;
    case "bpjs-upgo": { const U = S.ui.bpUp; if(!U?.rows?.length || !isHR()) return; S.ui.bpUp = null; await bpjsWrite(U.rows, `upload ${U.file}`);
      await logUpload("bpjs", {kind:"bpjs", file:U.file, ok:U.rows.length, failed:U.problems.length, items:U.problems.map(pr => ({name:pr.split(":")[0].replace(/^No employee with ID.*/, "—"), error:pr}))}); render(); return; }
    case "bank-edit": if(!isFinance()) return; S.ui.bkErr = ""; S.ui.bkClr = ""; S.modal = {kind:"bank", id}; renderModal(); return;
    case "bank-clear": if(!isFinance()) return; if(S.ui.bkClr !== id){ S.ui.bkClr = id; renderModal(); return; } S.ui.bkClr = ""; S.modal = null; renderModal();
      await run(async () => { await store.del("bank", id); audit("bank_removed", nm(id), ""); }, "Bank account removed."); return;
    case "bank-tpl": bankTemplate(); return;
    case "bank-upclose": S.ui.bkUp = null; render(); return;
    case "bank-upgo": { const U = S.ui.bkUp; if(!U?.rows?.length || !isFinance()) return; S.ui.bkUp = null; await bankWrite(U.rows, `upload ${U.file}`);
      await logUpload("bank", {kind:"bank", file:U.file, ok:U.rows.length, failed:U.problems.length, items:U.problems.map(pr => ({name:pr.split(":")[0].replace(/^No employee with ID.*/, "—"), error:pr}))}); render(); return; }
    case "wipe-go": wipeGo(); return;
    case "pd-edit": S.ui.pdErr = ""; S.modal = {kind:"pd", id}; renderModal(); return;
    case "pd-view": pdView(id, v); return;
    case "pd-file-del": pdFileDel(id, v); return;
    case "shift-new": S.ui.shiftErr = ""; S.modal = {kind:"shift", off:v}; renderModal(); return;
    case "shift-edit": S.ui.shiftErr = ""; S.modal = {kind:"shift", id}; renderModal(); return;
    case "shift-del": { const x = shiftById(id); if(!x) return; const used = (S.R.roster || []).some(r => Object.values(r.days || {}).some(d => Object.values(d).includes(id)));
      S.modal = null; await setCfg("shifts", (cfg().shifts || []).map(o => o.id === id ? Object.assign({}, o, {archived:true}) : o).filter(o => used || o.id !== id)); return; }
    case "att-month": S.ui.attMonth = shiftMonth(attMonth(), Number(v)); render(); return;
    case "att-upload": S.ui.attUp = true; S.ui.attParse = null; render(); return;
    case "att-upclose": S.ui.attUp = false; S.ui.attParse = null; render(); return;
    case "att-import": await importAtt(); return;
    case "att-export": await download(`Attendance_${attMonth()}${S.ui.attCo && coById(S.ui.attCo) ? "_" + coById(S.ui.attCo).code : ""}${S.ui.attOffice?"_"+S.ui.attOffice.replace(/\s+/g,"-"):""}.csv`, attCSV()); return;
    case "att-template": S.ui.attUp = true; S.ui.attParse = null; render(); return;
    case "att-fmt": S.ui.attFmt = v; S.ui.attParse = null; render(); return;
    case "att-tpl": await attTemplate(v); return;
    case "mfa-on": S.ui.mfaEnroll = null; S.ui.mfaErr = ""; S.modal = {kind:"mfa"}; renderModal();
      try { S.ui.mfaEnroll = await window.HRM.mfa.start(); } catch(e){ S.ui.mfaEnroll = {error:e?.message || "Couldn't start. Try again."}; }
      if(S.modal?.kind === "mfa"){ renderModal(); document.getElementById("mfa-code")?.focus(); } return;
    case "mfa-off": if(!S.ui.mfaOff){ S.ui.mfaOff = true; render(); setTimeout(() => { S.ui.mfaOff = false; render(); }, 4000); return; }
      S.ui.mfaOff = false; try { await window.HRM.mfa.disable(); audit("mfa_disabled", nm(S.realEmpId), ""); toast("Two-step verification is off."); } catch(e){ toast(e?.message || "Couldn't turn it off."); } render(); return;
    case "mfa-reset": if(!realAdmin()) return; if(S.ui.mfaReset !== id){ S.ui.mfaReset = id; render(); setTimeout(() => { if(S.ui.mfaReset === id){ S.ui.mfaReset = null; render(); } }, 4000); return; }
      S.ui.mfaReset = null; try { await window.HRM.mfa.reset(id); audit("mfa_reset", nm(id), ""); toast(`Two-step verification reset. ${first(id)} sets it up again at the next sign-in.`); S.ui.mfaUsers = null; } catch(e){ toast("Reset failed: " + (e?.message || "server error")); } render(); return;
    case "gcal-recheck": S.ui.gcal = undefined; render(); return;
    case "gcal-backfill": if(!isHR() || S.ui.gcalBusy) return; S.ui.gcalBusy = true; render();
      try { const r = await window.HRM.gcal("backfill"); const n = Object.values(r.synced || {}).reduce((a, b) => a + b, 0); toast(`${n} approved request(s) are on Google Calendar${r.failed ? `, ${r.failed} failed` : ""}.`); audit("gcal_backfill", `${n} synced`, r.failed ? `${r.failed} failed` : ""); }
      catch(e){ toast("Couldn't sync: " + (e?.message || "error")); } S.ui.gcalBusy = false; render(); return;
    case "ap-open": S.ui.apErr = ""; S.modal = {kind:"appr", id}; renderModal(); return;
    case "ot-new": S.ui.otErr = ""; S.modal = {kind:"otnew"}; renderModal(); return;
    case "ot-open": S.ui.otErr = ""; S.modal = {kind:"otview", id}; renderModal(); return;
    case "ot-tab": S.ui.otTab = v; render(); return;
    case "sd-ym": S.ui.sdYm = v; render(); return;
    case "sal-tpl": await salTemplate(); return;
    case "sal-save": await salSave(); return;
    case "sal-up-x": S.ui.salUp = null; render(); return;
    case "salp-edit": if(!isHR()) return; S.ui.salEdit = id; render(); return;
    case "salp-x": S.ui.salEdit = null; render(); return;
    case "salp-save": await salpSave(id); return;
    case "ot-row-add": { const d = S.drafts["ot-new"] = S.drafts["ot-new"] || {}; d._n = Math.min(31, (Number(d._n) || 1) + 1); renderModal(); return; }
    case "ot-row-del": { const d = S.drafts["ot-new"] = S.drafts["ot-new"] || {}, n = Number(d._n) || 1, i = Number(v);
      for(let j = i; j < n - 1; j++) for(const f of ["d","s","e"]) d[f + j] = d[f + (j + 1)] || ""; for(const f of ["d","s","e"]) delete d[f + (n - 1)]; d._n = Math.max(1, n - 1); renderModal(); return; }
    case "ot-submit": await otSubmit(); return;
    case "ot-hr": await otHR(id, v === "1"); return;
    case "ot-gm": await otGM(id, v === "1"); return;
    case "ot-cancel": await otCancel(id); return;
    case "ap-save": await apSave(id, false); return;
    case "ap-share": await apSave(id, true); return;
    case "sal-hr": await apSalHR(id); return;
    case "prob-confirm": if(!isHR()) return; await run(() => probConfirm(id, "confirmed by HR"), "Probation confirmed — status Active, leave quota added."); return;
    case "sal-gm": await apSalGM(id, v === "ok"); return;
    case "ap-ack": await apAck(id); return;
    case "ap-sign": await apSign(id); return;
    case "ap-reassign": await apReassign(id); return;
    case "ap-cancel": await apCancel(id); return;
    case "ap-filter": S.ui.apf = v; render(); return;
    case "aptab": S.ui.aptab = v; render(); return;
    case "ap-plan": if(isMgmt()) await apEnsure(true); render(); return;
    case "att-suggest": if(S.ui.attParse){ S.ui.attParse.assign[id] = v; render(); } return;
    case "paytab": S.ui.paytab = v; if(v === "settings") S.ui.payImgLoaded = false; render(); return;
    case "pay-tpl": if(isPayroll()) await payTemplate(); return;
    case "pay-upload": if(!isPayroll()) return; S.ui.payUp = true; S.ui.payParse = null; S.ui.payMissing = null; render(); return;
    case "pay-upclose": S.ui.payUp = false; S.ui.payParse = null; S.ui.payMissing = null; render(); return;
    case "pay-preview": { if(!isPayroll()) return; const R = buildPay(S.ui.payParse || {}), list = id ? R.items.filter(x => x.empId === id) : R.items; if(list.length) await payPreview(list); return; }
    case "pay-preview-sample": { if(!isPayroll()) return; const c = paySet(), e = activeE().find(x => !x.system && (!v || x.companyId === v)); if(!e){ toast(v ? "No employee in this PT yet." : "Add an employee first."); return; }
      const per = today().slice(0,7), [y, m] = per.split("-").map(Number);
      await payPreview({empId:e.id, period:per, payDate:today(), no:`1/${c.prefix}/${ROMAN[m-1]}/${y}`, attendance:[], bank:{name:"BCA", account:"0000000000", holder:e.name}, income:c.income.map((k, i) => [k, i === 0 ? 10000000 : i === 1 ? 500000 : 0]), deduction:c.deduction.map((k, i) => [k, i === 0 ? 200000 : i === 1 ? 100000 : 0])}); return; }
    case "pay-publish": if(isPayroll() && !S.ui.payProgress) await payPublish(); return;
    case "slip-dl": { const x = (S.R.payslips || []).find(y => y.id === id); if(x) await downloadSlip(x); return; }
    case "wipe-sample": if(!realAdmin()) return; if(!S.ui.wipe){ S.ui.wipe = true; render(); setTimeout(() => { if(S.ui.wipe){ S.ui.wipe = false; render(); } }, 5000); return; }
      S.ui.wipe = false; await wipeSample(); return;
    case "job-del": if(!isAdmin()) return; { const n = E().filter(e => e.jobLevel === v).length; if(n){ toast(`${n} employee(s) still have the “${v}” level. Change them first.`); return; }
      if(FLOW_GROUPS.some(([g]) => Object.values(flowsOf(g)).some(f => f.includes("job:" + v)))){ toast(`“${v}” is used in an approval flow. Remove that step first.`); return; }
      await setCfg("jobLevels", JOBS().filter(j => j.name !== v)); return; }
    case "org-del": if(!isAdmin()) return; { const kind = b.dataset.k, [label, field] = ORG[kind], n = E().filter(e => e[field] === v).length;
      if(n){ toast(`${n} employee(s) still use “${v}”. Move them first.`); return; } await setCfg(kind, (cfg()[kind]||[]).filter(x => x !== v)); return; }
    case "ann-new": if(!isHR()) return; S.ui.annErr = ""; delete S.drafts["ann-new"]; S.modal = {kind:"ann"}; renderModal(); return;
    case "ann-edit": if(!isHR()) return; S.ui.annErr = ""; delete S.drafts["ann-"+id]; S.modal = {kind:"ann", id}; renderModal(); return;
    case "ann-cat": S.ui.annCat = v; render(); return;
    case "ann-open": S.ui["ann-"+id] = true; if(S.view !== "announcements") go("announcements"); else render();
      await markAnnRead([id]); document.getElementById("ann-"+id)?.scrollIntoView({block:"start", behavior:"smooth"}); return;
    case "ann-readall": await markAnnRead(annUnread().map(a => a.id)); toast("All announcements marked as read."); return;
    case "ann-pin": { const a = S.D.announcements.find(x => x.id === id); if(a && isHR()) await run(() => store.put("announcements", Object.assign(clone(a), {pinned:!a.pinned})), a.pinned ? "Unpinned." : "Pinned to the top."); return; }
    case "ann-del": if(!isHR()) return; if(S.ui.delAnn !== id){ S.ui.delAnn = id; toast("Tap delete again to remove this announcement."); setTimeout(() => { if(S.ui.delAnn === id) S.ui.delAnn = null; }, 4000); return; }
      S.ui.delAnn = null; await run(() => store.del("announcements", id), "Announcement deleted."); return;
  }
});
function syncDraft(t){
  const f = t.closest("form[data-draft]"); if(!f || !t.name) return false;
  const d = S.drafts[f.dataset.draft] = S.drafts[f.dataset.draft] || {};
  if(t.dataset.multi) d[t.name] = [...f.querySelectorAll(`input[name="${CSS.escape(t.name)}"]:checked`)].map(x => x.value);
  else if(t.multiple) d[t.name] = [...t.selectedOptions].map(o => o.value).join("|");
  else d[t.name] = t.type === "checkbox" ? t.checked : t.value;
  return f;
}
document.addEventListener("input", ev => {
  const t = ev.target;
  if(t.closest?.("#modal form") && t.id !== "mfa-code") S.modalDirty = true;
  if(t.classList?.contains("inv")){ t.classList.remove("inv"); t.removeAttribute("aria-invalid"); t.closest(".f")?.classList.remove("inv-l"); }
  if(t.id === "q"){ S.q = t.value; S.pop = t.value.trim() ? "search" : null; renderTop(); const q = document.getElementById("q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); return; }
  if(t.id === "dq"){ S.ui.dq = t.value; render(); return; }
  if(t.id === "wipe-word"){ S.ui.wipe = Object.assign({}, S.ui.wipe, {word:t.value}); const b = document.querySelector('[data-act="wipe-go"]'); if(b) b.disabled = t.value.trim().toUpperCase() !== "HAPUS"; return; }
  if(t.id === "bp-q" || t.id === "bk-q"){ S.ui[t.id === "bp-q" ? "bpQ" : "bkQ"] = t.value; render(); const q = document.getElementById(t.id); if(q){ q.focus(); q.setSelectionRange(q.value.length, q.value.length); } return; }
  if(t.id === "aud-q"){ S.ui.audit.q = t.value; render(); return; }
  if(t.id === "restore-confirm"){ S.ui.restore.confirm = t.value.trim(); return; }
  if(t.dataset?.tpl !== undefined && S.ui.tplEdit){ const W = S.ui.tplEdit, [a, i, j] = t.dataset.tpl.split("."); if(i === undefined) W[a] = t.value; else W[a][Number(i)][Number(j)] = j === "2" ? Number(t.value) || 0 : t.value;
    if(j === "2"){ const sum = W.kpi.reduce((s, x) => s + (Number(x[2]) || 0), 0), el = [...document.querySelectorAll("#modal .small")].find(x => /^Total weight/.test(x.textContent)); if(el){ el.textContent = `Total weight ${sum}%${sum === 100 ? "" : " — should be 100%"}`; el.style.color = sum === 100 ? "" : "var(--warn,#b26205)"; } } return; }
  if(t.dataset?.doc !== undefined){ const f = t.closest("form[data-draft]"), d = f && S.drafts[f.dataset.draft]; if(d?._docs?.[t.dataset.doc]) d._docs[t.dataset.doc][t.dataset.f] = t.value; return; }
  const f = syncDraft(t); if(!f) return;
  if(f.dataset.draft === "task" && (t.name === "title" || t.name === "period")) S.drafts.task[t.name === "title" ? "_tEdited" : "_pEdited"] = true;
  if(f.dataset.draft === "apply" && t.type !== "radio") document.getElementById("summary") && (document.getElementById("summary").innerHTML = applySummary());
  if(f.dataset.draft.startsWith("dec-") && t.value.trim()) delete S.ui["err-"+f.dataset.draft.slice(4)];
});
document.addEventListener("change", async ev => {
  const t = ev.target;
  if(t.closest?.("#modal form") && t.id !== "mfa-code") S.modalDirty = true;
  if(t.classList?.contains("inv")){ t.classList.remove("inv"); t.removeAttribute("aria-invalid"); t.closest(".f")?.classList.remove("inv-l"); }
  if(t.id === "cal-dept"){ S.ui.calDept = t.value; render(); return; }
  if(t.id === "cal-hol"){ S.ui.calHol = t.value; render(); return; }
  if(t.id === "ddept"){ S.ui.ddept = t.value; render(); return; }
  if(t.id === "dformer"){ S.ui.dformer = t.checked; render(); return; }
  if(t.id === "doff"){ S.ui.doff = t.value; render(); return; }
  if(t.id === "dco"){ S.ui.dco = t.value; render(); return; }
  if(t.id === "rs-off"){ S.ui.rsOff = t.value; render(); return; }
  if(t.id === "rs-import"){ const f = t.files?.[0]; t.value = ""; if(f && rsState().edit) await rsImport(f); return; }
  if(t.dataset?.coLogo !== undefined){ const f = t.files?.[0]; if(f) try { await setCfg(`companies.${Number(t.dataset.coLogo)}.logo`, await uploadImage(f, {logo:true})); } catch(err){ toast("This image couldn't be read. Try another file."); } return; }
  if(t.id === "att-office"){ S.ui.attOffice = t.value; render(); return; }
  if(t.id === "att-co"){ S.ui.attCo = t.value; render(); return; }
  if(t.id === "pay-co"){ S.ui.payCo = t.value; render(); return; }
  if(t.id === "rec-pos"){ S.ui.recPos = t.value; render(); return; }
  if(t.id === "rej-per"){ S.ui.rejPer = t.value; render(); return; }
  if(t.dataset?.ivadd && t.value){ const d = S.drafts[t.dataset.ivadd] = S.drafts[t.dataset.ivadd] || {}; d._ivExtra = (d._ivExtra||[]).concat([t.value]); d["iv:"+t.value] = true; renderModal(); return; }
  if(t.id === "att-div"){ S.ui.attDiv = t.value; render(); return; }
  if(t.dataset.photo){ if(t.files?.[0]) setPhoto(t.dataset.photo, t.files[0]); return; }
  if(t.dataset.pdfile){ if(t.files?.[0]) pdUpload(t.dataset.id, t.dataset.pdfile, t.files[0]); return; }
  if(t.id === "logo-file"){ if(t.files?.[0]) setLogo(t.files[0]); return; }
  if(t.id === "emp-file"){ if(t.files?.[0]) readEmpFile(t.files[0]); return; }
  if(t.id === "emp-addnew"){ S.ui.empImp.addNew = t.checked; render(); return; }
  if(t.id === "att-file"){ if(t.files?.[0]) readAttFile(t.files[0]); return; }
  if(t.id === "bpjs-file"){ if(t.files?.[0]) bpjsRead(t.files[0]); t.value = ""; return; }
  if(t.id === "bank-file"){ if(t.files?.[0]) bankRead(t.files[0]); t.value = ""; return; }
  if(["bp-co","bp-f","bk-co","bk-f"].includes(t.id)){ S.ui[{"bp-co":"bpCo","bp-f":"bpF","bk-co":"bkCo","bk-f":"bkF"}[t.id]] = t.value; render(); return; }
  if(t.id === "pay-file"){ if(t.files?.[0]){ await readPayFile(t.files[0]); payCheck(); } return; }
  if(t.id === "pay-month" && S.ui.payParse){ if(/^\d{4}-\d{2}$/.test(t.value)){ S.ui.payParse.period = t.value; S.ui.payParse.payDate = ""; } render(); return; }
  if(t.id === "pay-date" && S.ui.payParse){ S.ui.payParse.payDate = t.value; render(); return; }
  if(t.id === "pay-period"){ S.ui.payPeriod = t.value; render(); return; }
  if(t.id === "pay-tpl-month"){ if(/^\d{4}-\d{2}$/.test(t.value)) S.ui.payMonth = t.value; render(); return; }
  if(t.dataset.payset){ if(isPayroll()) await savePaySet(t.dataset.payset, t.value); return; }
  if(t.dataset.payimg){ const f = t.files?.[0]; if(!f || !isPayroll()) return; if(f.size > 10e6){ toast("Use an image under 10 MB."); return; }
    try { const path = await window.HRM.uploadPayAsset(t.dataset.payimg.split(":").pop(), f); await savePaySetRaw(t.dataset.payimg, path); S.ui.payImgLoaded = false; toast("Uploaded."); render(); } catch(e){ toast("Upload failed: " + (e?.message || "try again")); } return; }
  if(t.id === "restore-file"){ if(t.files?.[0]) readRestoreFile(t.files[0]); return; }
  if(t.dataset.rsel){ S.ui.restore.sel[t.dataset.rsel] = t.checked; render(); return; }
  if(t.id === "att-sheet"){ S.ui.attParse.sheet = Number(t.value); if(S.ui.attParse.fmt === "other") autoMap(); render(); return; }
  if(t.id === "att-fmt-office"){ S.ui.attFmtOffice = t.value; render(); return; }
  if(t.id === "att-mach"){ S.ui.attMach = t.value; const f = machineFmt(machineOf(t.value)); if(f) S.ui.attFmt = f; render(); return; }
  if(t.id === "att-pmach" && S.ui.attParse){ const P = S.ui.attParse, m = machineOf(t.value); P.mkey = m ? m.id : ""; P.machine = m ? m.name : ""; P.office = m ? m.office : ""; P.detected = 0; P.assign = {}; render(); return; }
  if(t.dataset.attassign !== undefined){ S.ui.attParse.assign[t.dataset.attassign] = t.value; render(); return; }
  if(t.id === "att-dmy"){ S.ui.attParse.dmy = t.value === "1"; render(); return; }
  if(t.dataset.attmap){ S.ui.attParse.map[t.dataset.attmap] = t.value === "" ? null : Number(t.value); render(); return; }
  if((t.dataset.org || t.dataset.job !== undefined || t.dataset.jobacc !== undefined || t.classList.contains("flow-add")) && !isAdmin()){ toast("Only Admin can change this setting."); render(); return; }
  if(t.dataset.access){ if(!realAdmin() && !(t.dataset.access === "payroll" && isHR() && S.canEdit)) return; const e0 = emp(t.dataset.id), e = clone(e0);
    if(t.dataset.access === "payroll"){ e.payroll = t.checked; return run(async () => { await store.put("employees", e); audit("access_changed", e.name, `payroll ${t.checked ? "granted" : "removed"}`); }, `${e.name}: payroll access ${t.checked ? "granted" : "removed"}.`); }
    if(t.dataset.access === "admin"){ if(!t.checked && S.D.employees.filter(x => x.admin).length <= 1){ toast("Keep at least one Admin."); render(); return; } e.admin = t.checked; }
    else e.role = roleFor(e.jobLevel, t.checked);
    await run(async () => { await store.put("employees", e); audit("access_changed", e.name, `${t.dataset.access} ${t.checked ? "granted" : "removed"}`); }, `${e.name}: ${t.dataset.access === "admin" ? "Admin" : "HRD"} access ${t.checked ? "granted" : "removed"}.`); return; }
  if(t.dataset.org){ await renameOrg(t.dataset.org, t.dataset.old, t.value); return; }
  if(t.dataset.job !== undefined){ const old = t.dataset.job, nv = t.value.trim(); if(!nv || nv === old) return render(); if(JOBS().some(j => j.name === nv)){ toast(`“${nv}” already exists.`); return render(); }
    const fx = {}; for(const [g, , key] of FLOW_GROUPS){ const fl = clone(flowsOf(g)); for(const k in fl) fl[k] = fl[k].map(x => x === "job:" + old ? "job:" + nv : x); fx[key] = fl; } S.config = Object.assign(clone(cfg()), fx);
    return updateJobs(JOBS().map(j => j.name === old ? Object.assign({}, j, {name:nv}) : j), e => e.jobLevel === old ? Object.assign(clone(e), {jobLevel:nv}) : null, `Renamed to “${nv}”.`); }
  if(t.dataset.jobacc !== undefined){ const name = t.dataset.jobacc, list = JOBS().map(j => j.name === name ? Object.assign({}, j, {access:t.value}) : j); S.config = Object.assign(clone(cfg()), {jobLevels:list});
    return updateJobs(list, e => { if(e.jobLevel !== name || e.role === "hrd") return null; const r = roleFor(name, false); return r !== e.role ? Object.assign(clone(e), {role:r}) : null; }, `Access for ${name} updated.`); }
  if(t.dataset.tplset && S.ui.tplEdit){ const W = S.ui.tplEdit, k = t.dataset.tplset; W[k] = t.checked ? [...new Set(W[k].concat([t.value]))] : W[k].filter(x => x !== t.value); return; }
  if(t.dataset.wipe){ S.ui.wipe = Object.assign({}, S.ui.wipe, {[t.dataset.wipe]:t.checked}); render(); return; }
  if(t.dataset.offwd !== undefined){ const o = t.dataset.offwd, w = Number(t.dataset.w), cur = offSched(o).workdays || sched().workdays || [];
    await setCfg(`officeHours.${o}.workdays`, t.checked ? [...new Set(cur.concat([w]))].sort() : cur.filter(x => x !== w)); return; }
  if(t.dataset.sd){ await sdToggle(t.dataset.sd, t.checked); return; }
  if(t.dataset.salup){ const f = t.files?.[0]; t.value = ""; if(f) await salRead(f); return; }
  if(t.dataset.sddiv !== undefined){ const cur = SD().divisions || [], d = t.dataset.sddiv; await setCfg("satDuty.divisions", t.checked ? [...new Set(cur.concat([d]))] : cur.filter(x => x !== d)); return; }
  if(t.dataset.wd){ const w = Number(t.dataset.wd), cur = sched().workdays || []; await setCfg("schedule.workdays", t.checked ? [...new Set(cur.concat([w]))].sort() : cur.filter(x => x !== w)); return; }
  if(t.classList.contains("flow-add") && t.value){ const g = t.dataset.g || "staff", key = FLOW_GROUPS.find(x => x[0] === g)[2]; await setCfg(key + "." + t.dataset.k, (flowsOf(g)[t.dataset.k] || []).concat([t.value])); return; }
  if(t.dataset.machf){ const [id, f] = t.dataset.machf.split("|"); if(!["fmt","office"].includes(f)) return; return setCfg("machines", MACHINES().map(m => m.id === id ? Object.assign({}, m, {[f]:t.value}) : m)); }
  if(t.dataset.holmode !== undefined){ const hs = clone(cfg().holidays || []), h = hs[Number(t.dataset.holmode)]; if(h && CB_MODES[t.value]){ h.mode = t.value; await setCfg("holidays", hs); } return; }
  if(t.dataset.ewd){ const k = t.dataset.ewd, box = t.closest(".f"); S.drafts[k] = S.drafts[k] || {}; S.drafts[k].workDays = [...box.querySelectorAll("[data-ewd]")].filter(x => x.checked).map(x => x.value).join(","); renderModal(); return; }
  if(t.dataset.uses && isHR()){ const [eid, lt] = t.dataset.uses.split(":"), e = clone(emp(eid)); if(!e) return; const n = Math.max(0, Math.min(20, Math.round(Number(t.value) || 0)));
    e.leaveUsesPrior = Object.assign({}, e.leaveUsesPrior || {}, {[lt]:n}); await run(() => store.put("employees", e), `${LT()[lt]?.name}: ${n} time(s) before the HRM saved.`); return; }
  if(t.dataset.cfg){ const val = t.type === "checkbox" ? t.checked : t.type === "number" ? (t.value === "" && t.placeholder ? "" : Number(t.value||0)) : t.value; await setCfg(t.dataset.cfg, val); if(/^hrd(Approver|Backup)$/.test(t.dataset.cfg) && canCfg(t.dataset.cfg)) await reassignHrdSteps(); return; }
  const f = syncDraft(t); if(!f) return;
  const dk = f.dataset.draft;
  // dates: while the year is still being typed (e.g. 0202) only save the value; re-render once it's a real year or the field loses focus
  if(t.type === "date" && t.value && !/^(19|20)\d\d-/.test(t.value) && !ev.hrmBlur) return;
  if(dk === "apply" && (t.name === "type" || ((t.name === "start" || t.name === "end") && halfShown() !== !!document.querySelector('#apply-form [name="half"]')))){ render(); return; }
  if(dk === "apply") { document.getElementById("summary").innerHTML = applySummary(); return; }
  if(dk.startsWith("ap-") && t.type === "radio" && t.name.startsWith("s:")){ apLiveScore(dk); return; }
  if(dk.startsWith("rv-") && t.type === "radio"){ const crit = cfg().criteria||[], vals = crit.map(c => Number(dv(dk,"s:"+c,0))).filter(Boolean); document.getElementById("rv-avg").textContent = vals.length ? (vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1) : "—"; return; }
  if(t.dataset.rerender || (dk === "task" && t.name === "supervisorId")){ if(dk === "task") delete S.drafts.task.members; renderModal(); return; }
  if(dk.startsWith("emp-") && (t.name === "status" || t.name === "gender")){ renderModal(); return; }
  // join date / contract start: update the dependent dates in place (no re-render, so typing a date never loses the cursor)
  if(dk.startsWith("emp-") && (t.name === "cstart" || t.name === "joinDate")){
    const d = S.drafts[dk], fm = t.form, ctype = dv(dk, "ctype", "PKWT");
    if(t.name === "joinDate"){ delete d.cstart; const cs = fm.querySelector('[name="cstart"]'); if(cs) cs.value = t.value; }
    delete d.cend; const start = t.name === "joinDate" ? t.value : t.value, ce = fm.querySelector('[name="cend"]');
    if(ce && start && /^(19|20)\d\d-/.test(start)) ce.value = addDays(start, ctDays(ctype));
    if(ev.hrmBlur) renderModal();   // after leaving the field: refresh the leave grants that depend on the dates
    return;
  }
  if(dk.startsWith("emp-") && t.name === "ctype"){ if(t.name !== "cend") delete S.drafts[dk].cend; if(t.name === "ctype") for(const x of Object.keys(S.drafts[dk])) if(x.startsWith("g:")) delete S.drafts[dk][x]; if(t.name === "joinDate") delete S.drafts[dk].cstart; renderModal(); return; }
  if(dk.startsWith("ct-") && t.name === "start" && !ev.hrmBlur){ delete S.drafts[dk].end; return; }
  if(dk.startsWith("ct-") && (t.name === "type" || t.name === "start")){ delete S.drafts[dk].end; if(t.name === "type") for(const x of Object.keys(S.drafts[dk])) if(x.startsWith("g:")) delete S.drafts[dk][x]; renderModal(); return; }
  if((dk.startsWith("ct-") || dk.startsWith("emp-")) && t.name === "grant"){ renderModal(); return; }
  if(dk.startsWith("qa-")){ if(t.name === "type") delete S.drafts[dk].amount; renderModal(); return; }
});
/* shift roster: click or drag over cells to paint the chosen shift */
function rsPaintCell(td){ if(!td || !canRoster(emp(td.dataset.rsc.split("|")[0]))) return; const [eid, dd] = td.dataset.rsc.split("|"), st = rsState(), v = S.ui.rsPaint ?? (SHIFTS(st.coId)[0]?.id || "off");
  rsSet(st.key, eid, dd, v); td.innerHTML = rsCell(v); td.classList.add("chg"); }
const rsEnd = () => { if(S.ui.rsDrag){ S.ui.rsDrag = false; setTimeout(render, 0); } };   // re-render after the click has finished
document.addEventListener("pointerdown", ev => { const td = ev.target.closest?.("[data-rsc]"); if(!td){ if(S.ui.rsDrag) rsEnd(); return; } ev.preventDefault(); S.ui.rsDrag = true; rsPaintCell(td); });
document.addEventListener("pointerover", ev => { if(!S.ui.rsDrag) return; const td = ev.target.closest?.("[data-rsc]"); if(td) rsPaintCell(td); });
for(const t of ["pointerup","pointercancel","mouseup","click"]) window.addEventListener(t, rsEnd, true);   // cell content is pointer-events:none, so the cell itself stays the event target
window.addEventListener("blur", rsEnd);
/* recruitment pipeline: drag a candidate card onto another stage (column, stage tab or the "not continued" strip) */
document.addEventListener("dragstart", ev => { const c = ev.target.closest?.("[data-drag]"); if(!c) return; S.ui.dragCand = c.dataset.drag; ev.dataTransfer.effectAllowed = "move"; try { ev.dataTransfer.setData("text/plain", c.dataset.drag); } catch(e){} c.classList.add("dragging"); document.body.classList.add("dnd"); });
document.addEventListener("dragend", ev => { ev.target.closest?.("[data-drag]")?.classList.remove("dragging"); document.body.classList.remove("dnd"); document.querySelectorAll(".over").forEach(x => x.classList.remove("over")); });
document.addEventListener("dragover", ev => { const z = ev.target.closest?.("[data-drop]"); if(!z || !S.ui.dragCand) return; ev.preventDefault(); ev.dataTransfer.dropEffect = "move"; document.querySelectorAll(".over").forEach(x => x !== z && x.classList.remove("over")); z.classList.add("over"); });
document.addEventListener("drop", ev => { const z = ev.target.closest?.("[data-drop]"); if(!z || !S.ui.dragCand) return; ev.preventDefault(); const id = S.ui.dragCand; S.ui.dragCand = null; z.classList.remove("over"); document.body.classList.remove("dnd"); moveCand(id, z.dataset.drop); });
document.addEventListener("focusin", ev => { if(ev.target?.type === "date") ev.target._v0 = ev.target.value; });
document.addEventListener("focusout", ev => {
  const t = ev.target; if(t?.type !== "date" || !t.closest?.("form[data-draft]") || t.value === t._v0) return;
  setTimeout(() => { if(!t.isConnected) return; const e2 = new Event("change", {bubbles:true}); e2.hrmBlur = true; t.dispatchEvent(e2); }, 0);
});
document.addEventListener("submit", async ev => {
  ev.preventDefault(); const f = ev.target, s = f.dataset.submit;
  { const miss = missingRequired(f); if(miss.length){ markInvalid(miss); toast(miss.length === 1 ? `Please fill in “${(miss[0].closest(".f")?.querySelector("span")?.textContent || "this field").replace(/\s*\*$/, "")}”.` : `Please fill in the ${miss.length} fields marked *.`); return; } }
  if(s === "apply") return submitApply();
  if(s === "task") return saveTask();
  if(s === "review") return saveReview();
  if(s === "cand") return saveCand(f.dataset.id);
  if(s === "pos") return savePos(f.dataset.id);
  if(s === "emp") return saveEmp();
  if(s === "mfa") return mfaConfirm();
  if(s === "empdel") return deleteEmp();
  if(s === "kiosk") return saveKiosk();
  if(s === "consent") return saveConsent();
  if(s === "pinset") return savePin();
  if(s === "contract") return saveContract();
  if(s === "ctedit") return saveContractEdit();
  if(s === "shift") return saveShift(f.dataset.id);
  if(s === "pd") return savePersonal(f.dataset.id);
  if(s === "bpjs") return saveBpjs(f.dataset.id);
  if(s === "bank") return saveBank(f.dataset.id);
  if(s === "apreq") return apReqSave();
  if(s === "quota") return saveQuota();
  if(s === "ann") return saveAnn();
  if((s === "job" || s === "org") && !isAdmin()) return;
  if(s === "job"){ const n = (dv("job-new","name","")||"").trim(); if(!n) return; if(JOBS().some(j => j.name === n)){ toast(`“${n}” already exists.`); return; } const a = dv("job-new","access","staff"); delete S.drafts["job-new"]; return setCfg("jobLevels", JOBS().concat([{name:n, access:a}])); }
  if(s === "org"){ const kind = f.dataset.k, n = (dv("org-"+kind,"name","")||"").trim(); if(!n) return; if((cfg()[kind]||[]).includes(n)){ toast(`“${n}” already exists.`); return; } delete S.drafts["org-"+kind]; return setCfg(kind, (cfg()[kind]||[]).concat([n])); }
  if(s === "rem") return saveRem();
  if(s === "link" && window.HRM){ const no = (dv("link","empNo","")||"").trim(), nmv = (dv("link","name","")||"").trim();
    if(!no || !nmv){ S.ui.linkErr = "Enter your Employee ID and full name."; render(); return; }
    try { const r = await window.HRM.claim(no, nmv);
      S.ui.linkErr = r === "pending" ? "" : r === "taken" ? "That profile is already connected to another account. Contact HRD." : "No employee matches that Employee ID and name. Check with HRD.";
      if(r === "pending") toast("Request sent. HRD or Admin will confirm it."); render(); } catch(e){ S.ui.linkErr = "Couldn't send the request. Try again."; render(); }
    return; }
  if(s === "link"){ const no = (dv("link","empNo","")||"").trim().toUpperCase(), nmv = normName(dv("link","name",""));
    const e = S.R.employees.filter(x => !x.system).find(x => [x.empNo].concat(x.formerEmpNos||[]).some(v => String(v||"").toUpperCase() === no) && (!nmv || normName(x.name) === nmv));
    if(!e){ S.ui.linkErr = "No employee matches that Employee ID and name. Check with HRD."; render(); return; }
    S.ui.linkErr = ""; return claimLink(e.id); }
  if(s === "note"){ const e0 = emp(f.dataset.id), k = "note-"+e0.id, text = (dv(k,"text","")||"").trim(); if(!text){ toast("Write the note first."); return; }
    if(dbOn() && !S.canEdit){ const nk = dv(k,"kind","Training"), date = dv(k,"date",today()); delete S.drafts[k]; return run(() => submitItem("note", {empId:e0.id, noteKind:nk, date, text}), "Note submitted. It appears on the timeline as soon as HR's app processes it."); }
    const e = clone(e0); e.notes = (e.notes||[]).concat([{id:uid("n"), date:dv(k,"date",today()), kind:dv(k,"kind","Training"), by:S.me, text}]); delete S.drafts[k];
    return run(async () => { await store.put("employees", e); audit("note_added", e.name, dv(k,"kind","Training")); if(e.id !== S.me) await notify(e.id, `New ${dv(k,"kind","Training").toLowerCase()} note on your profile`, `Added by ${nm(S.me)}`, "profile", e.id, "note",
      {intro:`${nm(S.me)} added a ${dv(k,"kind","Training").toLowerCase()} entry to your history.`, quote:text, cta:{label:"View my history", go:"profile", ref:e.id}}); }, "Entry saved."); }
  if(s === "hol"){ const date = dv("hol","date",""), name = (dv("hol","name","")||"").trim(); if(!date || !name){ toast("Enter a date and a name."); return; }
    const offices = dv("hol","offices",[]) || [], country = S.ui.holTab || "ID", kv = String(dv("hol","kind","") || ""), mode = kv.startsWith("cuti") ? (kv.split(":")[1] || "deduct") : ""; delete S.drafts.hol;
    return setCfg("holidays", (cfg().holidays||[]).filter(h => !(h.date === date && hCountry(h) === country && JSON.stringify(h.offices||[]) === JSON.stringify(offices))).concat([Object.assign({date, name, offices, country}, mode ? {kind:"cuti", mode} : {})])); }
  if(s === "mach"){ const name = (dv("mach","name","") || "").trim(), office = dv("mach","office","") || ""; if(!name || !office){ toast("Enter the machine name and choose its office."); return; }
    if(MACHINES().some(m => m.name.toLowerCase() === name.toLowerCase())){ toast("A machine with that name is already listed."); return; }
    const fmt = isMachine(dv("mach","fmt","")) ? dv("mach","fmt","") : "", note = (dv("mach","note","") || "").trim().slice(0, 120);
    delete S.drafts.mach; return setCfg("machines", MACHINES().concat([Object.assign({id:uid("m"), name, office}, fmt ? {fmt} : {}, note ? {note} : {})])); }
  if(s === "crit"){ const n = (dv("crit","name","")||"").trim(); if(!n) return; delete S.drafts.crit; return setCfg("criteria", (cfg().criteria||[]).concat([n])); }
});
document.addEventListener("dragover", ev => { const d = ev.target.closest?.("#att-drop,#emp-drop,#restore-drop,#pay-drop"); if(d){ ev.preventDefault(); d.classList.add("over"); } });
document.addEventListener("dragleave", ev => { ev.target.closest?.("#att-drop,#emp-drop,#restore-drop,#pay-drop")?.classList.remove("over"); });
document.addEventListener("drop", ev => { const d = ev.target.closest?.("#att-drop,#emp-drop,#restore-drop,#pay-drop"); if(!d) return; ev.preventDefault(); const f = ev.dataTransfer?.files?.[0]; if(f) (d.id === "pay-drop" ? (x => readPayFile(x).then(payCheck)) : d.id === "emp-drop" ? readEmpFile : d.id === "restore-drop" ? readRestoreFile : readAttFile)(f); });
document.addEventListener("keydown", ev => {
  if(ev.key === "Escape"){ if(S.modal){ if(S.ui.confirmClose){ S.ui.confirmClose = false; document.querySelector("#modal .mconf")?.remove(); } else askClose(); } else if(S.pop){ S.pop = null; renderTop(); } document.getElementById("app").classList.remove("open"); }
});

/* ================= boot ================= */
async function seed(){
  const d = sample();
  if(S.mode !== "db"){ for(const c of COLS) S.R[c] = d[c] || []; S.config = d.config; rebuild(); pickMe(); render(); return; }
  const {data, config} = migrateData(d, d.config, 1);
  const keepUid = id => S.R.employees.find(e => e.id === id)?.userId;
  await run(async () => {
    for(const c of COLS) for(const x of (data[c] || [])){ const doc = c === "employees" && keepUid(x.id) ? Object.assign({}, x, {userId:keepUid(x.id)}) : x; await withRetry(() => S.db.collection(c).doc(x.id).set(doc)); }
    await S.db.collection("config").doc("main").set(config); audit("sample_data_loaded", "", "");
  }, "Sample data loaded.");
}
function startDemo(){ const d = sample(); S.mode = "demo"; for(const c of COLS) S.R[c] = d[c] || []; S.config = d.config; rebuild(); pickMe(); render(); setTimeout(apEnsure, 300); }
function resolveMe(){
  if(S.mode !== "db") return;
  const linked = S.R.employees.find(e => e.userId && e.userId === S.uid);
  S.realEmpId = linked?.id || null;
  if(S.preview && (!S.realEmpId || !S.R.employees.some(e => e.id === S.preview.id))) S.preview = null;
  S.me = S.preview ? S.preview.id : S.realEmpId;
}
let bootstrapping = false;
async function ownerBootstrap(){
  if(bootstrapping || !S.isOwner || !S.canEdit || !S.uid || S.realEmpId) return;
  if(S.R.employees.some(e => e.admin && e.userId)) return;
  bootstrapping = true;
  try {
    const sys = S.R.employees.find(e => e.system && e.admin && !e.userId);
    const base = sys ? emp(sys.id) : {id:"e00", empNo:"SYS-0001", name:"Admin", system:true, admin:true, role:"employee", jobLevel:"", position:"System Administrator", dept:"", division:"", office:"", supervisorId:null, joinDate:today(), status:"Active", email:S.who?.email || "", contracts:[], notes:[], quotaLog:[]};
    await putEmployee(Object.assign(clone(base), {userId:S.uid})); audit("owner_linked_as_admin", base.empNo, "");
  } catch(e){ console.warn("bootstrap", e); }
  bootstrapping = false;
}
/* links in notification emails open the right page: ?go=<view>&ref=<id> */
let DEEP = null;
try { const q = new URLSearchParams(location.search), v = q.get("go");
  if(v && /^[a-z]{3,20}$/.test(v)){ DEEP = {view:v, ref:/^[A-Za-z0-9_-]{1,60}$/.test(q.get("ref") || "") ? q.get("ref") : ""}; history.replaceState(null, "", location.pathname + location.hash); } } catch(e){}
function openDeep(){
  const d = DEEP; DEEP = null; if(!d || !S.me) return;
  if(d.view === "approvals" || d.view === "myrequests"){ const r = S.D.requests.find(x => x.id === d.ref); go(d.view === "approvals" && isLead() ? "approvals" : "myrequests"); if(r){ S.modal = {kind:"req", id:r.id}; renderModal(); } return; }
  if(d.view === "profile") return go("profile", d.ref ? {id:d.ref} : {});
  if(d.view === "announcements"){ if(d.ref){ S.ui["ann-"+d.ref] = true; markAnnRead([d.ref]); } return go("announcements"); }
  if(d.view === "reviews" && d.ref && apOf(d.ref)){ const a = apOf(d.ref); if(a.empId === S.me && !isLead()) go("profile", {id:S.me, tab:"performance"}); else go("reviews"); S.modal = {kind:"appr", id:a.id}; renderModal(); return; }
  if(["reviews","reminders","directory","dashboard","payslips"].includes(d.view)) return go(d.view);
}
function logErr(msg){ if(!msg || S.errors.length > 20) return; S.errors.push(msg); if(S.errors.length <= 5) audit("client_error", String(msg).slice(0,160), APP_VERSION); }
async function boot(){
  try { const th = LS("hrm.theme"); if(th) document.documentElement.dataset.theme = th; } catch(e){}
  S.offline = typeof navigator !== "undefined" && navigator.onLine === false;
  window.addEventListener?.("online", () => { S.offline = false; render(); });
  window.addEventListener?.("offline", () => { S.offline = true; render(); });
  window.addEventListener?.("error", ev => logErr(ev.message));
  window.addEventListener?.("unhandledrejection", ev => logErr(String(ev.reason?.message || ev.reason || "")));
  render();
  if(window.HRM) window.HRM.onAssets = () => render();
  let db = null; try { db = window.claude?.use ? await window.claude.use("db") : null; } catch(e){ db = null; }
  if(!db){ startDemo(); return; }
  S.db = db; S.mode = "db";
  try { S.user = await window.claude.use("user"); } catch(e){ S.user = null; }
  if(S.user){ const m = await S.user.me(); S.uid = m.id; S.who = m; S.canEdit = !!m.canEdit; S.isOwner = !!m.isOwner; try { S.canWrite = await S.user.can("data.write"); } catch(e){} }
  const fail = e => { if(e && ["revoked","not_granted"].includes(e.code)) toast("Your access to this page changed. Reload to continue."); };
  const tick = () => {
    if(!S.loadedAll && CORE_COLS.every(c => S.loaded[c]) && S.loaded.config) S.loadedAll = true;
    rebuild(); resolveMe();
    if(S.loadedAll){ if(!S.realEmpId) ownerBootstrap(); S._bg = true; try { render(); } finally { S._bg = false; } scheduleSync(); pruneOwnSubs(); if(DEEP && S.me) openDeep(); if(!S.ui.apPlanned && S.loaded.appraisals){ S.ui.apPlanned = true; setTimeout(apEnsure, 3000); } }
  };
  for(const c of SUB_COLS) db.collection(c).onSnapshot(snap => { S.R[c] = snap.docs.map(x => Object.assign({id:x.id}, x.data())); if(!snap.metadata.fromCache) S.loaded[c] = true; tick(); }, fail);
  db.collection("config").doc("main").onSnapshot(snap => {
    if(snap.exists){ const c = snap.data(); S.config = Object.assign(clone(DEFAULT_CONFIG), c, {flows:Object.assign(clone(DEFAULT_CONFIG.flows), c.flows), leaveTypes:Object.fromEntries(Object.entries(Object.assign(clone(DEFAULT_CONFIG.leaveTypes), c.leaveTypes||{})).map(([k,t]) => [k, Object.assign({}, DEFAULT_CONFIG.leaveTypes[k]||{}, t)])), email:Object.assign({}, DEFAULT_CONFIG.email, c.email), schedule:Object.assign({}, DEFAULT_CONFIG.schedule, c.schedule), jobLevels:c.jobLevels || clone(DEFAULT_CONFIG.jobLevels)}); }
    else S.config = Object.assign(clone(DEFAULT_CONFIG), {schemaVersion:SCHEMA});
    if(!snap.metadata.fromCache) S.loaded.config = true; tick(); }, fail);
  db.doc("ingest/state").onSnapshot(s2 => { S.R.ingest = s2.exists ? s2.data() : null; tick(); }, fail);
  if(S.canEdit) db.doc("sync/state").onSnapshot(s2 => { S.R.sync = s2.exists ? s2.data() : null; }, () => {});
  if(S.uid) db.collection(`pv/${S.uid}/d`).onSnapshot(snap => { S.pv = Object.fromEntries(snap.docs.map(d => [d.id, d.data()])); tick(); }, fail);
  setTimeout(() => { if(!S.loadedAll){ CORE_COLS.forEach(c => S.loaded[c] = true); S.loaded.config = true; tick(); } }, 8000);
}
boot();
})();
