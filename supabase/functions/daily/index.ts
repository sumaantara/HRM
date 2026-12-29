// ONEderland HRM — daily server job (called by pg_cron at 00:00 UTC = 08:00 WITA, see migration 0017).
// action "birthdays": everyone (not resigned) whose birthday is today (Asia/Makassar) gets
//   • a bell notification (always), and
//   • a "Happy birthday" email — unless email is paused (config.mailPaused) or the "birthday" email is
//     switched off in Settings → Notifications.
// Each person is handled once per day (marker doc sync/bday-<date>-<employee id>).
// Auth: header x-hrm-cron must equal the random key kept in Supabase Vault ("hrm_cron_key", created by migration 0017,
// read with public.hrm_cron_key() — service role only). No user session; verify_jwt is off.
// Secrets: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, optional HRM_SITE_URL.
import nodemailer from "npm:nodemailer@6.9.16";
import { createClient } from "npm:@supabase/supabase-js@2.117.2";

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const same = (a: string, b: string) => { if (!a || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

function card(name: string, company: string, site: string) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f6fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#151a2d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f6fa;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e6e8f0;border-radius:14px;overflow:hidden">
  <tr><td style="height:6px;background:linear-gradient(90deg,#3554f5,#f5a524,#e5487a);line-height:6px;font-size:0">&nbsp;</td></tr>
  <tr><td style="padding:24px 28px 0"><img src="${esc(site)}assets/logo.png" alt="ONEderland" width="170" style="display:block;width:170px;max-width:60%;height:auto"></td></tr>
  <tr><td style="padding:28px 28px 8px;text-align:center">
    <div style="font-size:54px;line-height:1">🎂</div>
    <h1 style="margin:16px 0 8px;font-size:26px;line-height:1.3;font-weight:700;color:#151a2d">Happy Birthday, ${esc(name)}!</h1>
    <p style="margin:0 auto 14px;max-width:460px;font-size:15px;line-height:1.7;color:#3a4157">On behalf of everyone at ${esc(company || "ONEderland")}, we wish you a wonderful birthday and a year full of health, happiness and success.</p>
    <p style="margin:0 auto 14px;max-width:460px;font-size:15px;line-height:1.7;color:#3a4157">Thank you for everything you bring to the team. Enjoy your special day!</p>
    <p style="margin:18px 0 0;font-size:15px;line-height:1.6;color:#151a2d;font-weight:600">Warm wishes,<br>HRD · ${esc(company || "ONEderland")}</p>
  </td></tr>
  <tr><td style="padding:22px 28px 26px;text-align:center"><a href="${esc(site)}?go=dashboard" style="display:inline-block;background:#3554f5;color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:11px 20px;border-radius:9px">Open HRM</a></td></tr>
  <tr><td style="padding:16px 28px;border-top:1px solid #e6e8f0;font-size:12px;line-height:1.5;color:#6e7489">ONEderland HRM · automatic message.</td></tr>
</table></td></tr></table></body></html>`;
  const text = `Happy Birthday, ${name}!\n\nOn behalf of everyone at ${company || "ONEderland"}, we wish you a wonderful birthday and a year full of health, happiness and success.\n\nThank you for everything you bring to the team. Enjoy your special day!\n\nWarm wishes,\nHRD · ${company || "ONEderland"}\n\n${site}`;
  return { html, text };
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  const env = (k: string) => Deno.env.get(k) || "";
  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const { data: key } = await db.rpc("hrm_cron_key");
  if (!same(req.headers.get("x-hrm-cron") || "", String(key || ""))) return json(403, { error: "not_allowed" });
  let body: { action?: string; dry?: boolean; date?: string } = {};
  try { body = await req.json(); } catch { /* empty body */ }
  if (body.action !== "birthdays") return json(400, { error: "unknown_action" });

  let site = env("HRM_SITE_URL") || "https://sumaantara.github.io/HRM/"; if (!site.endsWith("/")) site += "/";

  // today in Bali (UTC+8); 29 Feb birthdays are celebrated on 28 Feb in other years
  const date = /^\d{4}-\d{2}-\d{2}$/.test(body.date || "") ? body.date! : new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
  const md = date.slice(5), y = Number(date.slice(0, 4)), mds = md === "02-28" && !leap(y) ? ["02-28", "02-29"] : [md];

  const { data: cfgRow } = await db.from("docs").select("data").eq("path", "config/main").maybeSingle();
  const cfg = (cfgRow?.data || {}) as Record<string, any>;
  const notifyOn = cfg.notify && "birthday" in cfg.notify ? !!cfg.notify.birthday : true;
  const mailOn = !cfg.mailPaused && notifyOn;
  const cos: Record<string, string> = {}; for (const c of Array.isArray(cfg.companies) ? cfg.companies : []) if (c?.id) cos[c.id] = c.name || "";

  const { data: rows, error } = await db.from("docs").select("path,data").eq("col", "employees");
  if (error) return json(500, { error: "read_failed" });
  const people: Record<string, any>[] = (rows || []).map((r): Record<string, any> => ({ ...(r.data as Record<string, any>), id: String(r.path).split("/")[1] }))
    .filter((e) => !e.system && e.status !== "Resigned" && mds.includes(String(e.bday || "")));

  const host = env("SMTP_HOST"), user = env("SMTP_USER"), pass = env("SMTP_PASS"), port = Number(env("SMTP_PORT") || 465);
  const transport = mailOn && host && user && pass ? nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } }) : null;
  const out: { id: string; mail: string }[] = [];

  for (const e of people) {
    const mark = `sync/bday-${date}-${e.id}`;
    const { data: done } = await db.from("docs").select("path").eq("path", mark).maybeSingle();
    if (done) { out.push({ id: e.id, mail: "already done" }); continue; }
    const name = String(e.nickname || String(e.name || "").split(" ")[0] || "there");
    if (body.dry) { out.push({ id: e.id, mail: mailOn ? "would send" : "paused" }); continue; }
    const at = new Date().toISOString();
    await db.from("docs").insert({ path: `notifs/bd${date.replace(/-/g, "")}${e.id}`, data: { id: `bd${date.replace(/-/g, "")}${e.id}`, to: e.id, title: `Happy birthday, ${name}!`, body: "Wishing you a wonderful year ahead from all of us.", view: "dashboard", ref: null, kind: "birthday", at, read: false } });
    let mail = mailOn ? "no address" : cfg.mailPaused ? "paused" : "switched off";
    const to = String(e.email || "");
    if (transport && to && !/@example\.com$/i.test(to)) {
      try { const { html, text } = card(name, cos[e.companyId] || "", site); await transport.sendMail({ from: env("SMTP_FROM") || user, to, subject: `Happy Birthday, ${name}! 🎂`, text, html }); mail = "sent"; }
      catch (_) { mail = "failed"; }
    } else if (mailOn && !transport) mail = "email not configured";
    await db.from("docs").insert({ path: mark, data: { id: mark.split("/")[1], empId: e.id, date, mail, at } });
    out.push({ id: e.id, mail });
  }
  return json(200, { date, mailOn, people: out });
});
