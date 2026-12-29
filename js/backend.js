/* ONEderland HRM — Supabase backend adapter.
   The app (app.js) talks to a small document API: collection(path).doc(id).get/set/delete/onSnapshot, plus user,
   downloads, assets and mail. This file provides that API on top of Supabase (Postgres + RLS, Auth, Storage,
   Realtime, Edge Functions) and shows the sign-in screen before the app starts.
   Access is enforced in the database (supabase/migrations) — nothing here is trusted for security. */
(function () {
  "use strict";
  const CFG = window.HRM_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // payslip pictures: kop/footer at most 1400×400 px, cap/tanda tangan at most 420×420 px (plenty for print on an A4 payslip)
  async function shrinkPayImage(blob, kind) {
    const wide = kind === "letterhead" || kind === "footer", maxW = wide ? 1400 : 420, maxH = wide ? 400 : 420;
    let bmp; try { bmp = await createImageBitmap(blob); } catch (e) { throw { message: "the picture couldn't be read — use a PNG or JPG" }; }
    const k = Math.min(1, maxW / bmp.width, maxH / bmp.height), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const cx = cv.getContext("2d"); cx.imageSmoothingQuality = "high"; cx.drawImage(bmp, 0, 0, w, h); if (bmp.close) bmp.close();
    const jpg = blob.type === "image/jpeg";
    return await new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no({ message: "the picture couldn't be resized" })), jpg ? "image/jpeg" : "image/png", 0.9));
  }

  if (!window.supabase || !CFG.supabaseUrl || !CFG.supabaseKey) {
    document.addEventListener("DOMContentLoaded", () => showFatal("The app isn't configured yet (js/config.js)."));
    return;
  }
  // links from invitation / password-reset emails land here with #...&type=invite|recovery
  // links from invitation / password-reset emails: new style "#vt=invite|recovery&th=<hashed token>&em=<email>" (verified only
  // when the person submits a password, so mail scanners can't use the link up), old style "#...&type=invite|recovery"
  const LINK = (() => { try { const h = new URLSearchParams(location.hash.slice(1)); return { type: h.get("vt") || h.get("type") || "", th: h.get("th") || "", em: h.get("em") || "", view: h.get("v") || "", error: h.get("error_description") || "" }; } catch (e) { return { type: "", th: "", em: "", view: "", error: "" }; } })();
  if (LINK.th) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ } }
  const sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });

  /* ------------------------------------------------------------------ session & identity */
  let who = null;          // {id, email, name, confirmed, level}
  let readyResolve;
  const ready = new Promise((r) => (readyResolve = r));

  async function whoami() {
    const { data, error } = await sb.rpc("hrm_whoami");
    if (error) throw error;
    return data;
  }
  let entering = false;
  async function enter() {
    if (entering || who) return;
    entering = true;
    let w;
    try { w = await whoami(); } catch (e) { entering = false; throw e; }
    if (w && w.level === 0) {
      try {
        const { data } = await sb.rpc("hrm_link_by_email");
        if (data === "linked") w = await whoami();
      } catch (e) { /* stays unlinked; the app shows the link screen */ }
    }
    // two-step verification: required for Admin, HRD, GM/Director, Finance (and anyone who turned it on) — the database
    // returns no data until the session is verified, this only shows the right screen
    if (w && w.mfa && w.mfa.required && w.mfa.aal !== "aal2") {
      entering = false; mfaWho = w;
      authView = w.mfa.enrolled ? "mfa" : "mfa-setup"; authMsg = ""; showAuth();
      return;
    }
    who = w;
    hideAuth();
    readyResolve();
    watchLevel();
    idleStart();
  }
  let mfaWho = null, mfaEnroll = null;
  async function mfaStartEnroll() {
    const { data: list } = await sb.auth.mfa.listFactors();
    for (const f of (list && list.all) || []) if (f.factor_type === "totp" && f.status !== "verified") await sb.auth.mfa.unenroll({ factorId: f.id });
    const { data, error } = await sb.auth.mfa.enroll({ factorType: "totp", friendlyName: "ONEderland HRM " + new Date().toISOString().slice(0, 16) });
    if (error) throw error;
    return { id: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
  }
  async function mfaVerify(factorId, code) {
    const c = String(code || "").replace(/\D/g, "");
    if (c.length !== 6) throw { message: "Enter the 6-digit code from the app." };
    const { error } = await sb.auth.mfa.challengeAndVerify({ factorId, code: c });
    if (error) throw /invalid|expired/i.test(error.message) ? { message: "That code isn't right. Enter the code currently shown in the app (it changes every 30 seconds)." } : error;
  }
  async function mfaFactorId() {
    const { data } = await sb.auth.mfa.listFactors();
    const f = ((data && data.totp) || []).find((x) => x.status === "verified");
    if (!f) throw { message: "No authenticator is set up for this account." };
    return f.id;
  }

  /* ------------------------------------------------------------------ idle sign-out (30 minutes, shared across tabs) */
  const IDLE_MS = (Number(CFG.idleMinutes) || 30) * 60000, WARN_MS = 2 * 60000, LAST = "hrm.lastActive";
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  let lastLocal = Date.now(), idleTimer = null, lastWrite = 0;
  const lastActive = () => Number(lsGet(LAST)) || lastLocal;   // shared by all tabs (written at most every 10 s)
  function bump() { lastLocal = Date.now(); const w = $("idle-warn"); if (w || lastLocal - lastWrite > 10000) { lastWrite = lastLocal; lsSet(LAST, String(lastLocal)); } if (w) w.remove(); }
  async function idleSignOut() {
    lsSet("hrm.idleOut", "1");
    try { await sb.auth.signOut({ scope: "local" }); } catch (e) { /* offline */ }
    location.reload();
  }
  function idleTick() {
    const left = IDLE_MS - (Date.now() - lastActive());
    if (left <= 0) return idleSignOut();
    if (left <= WARN_MS) {
      let w = $("idle-warn");
      if (!w) { w = document.createElement("div"); w.id = "idle-warn"; w.setAttribute("role", "alertdialog"); w.setAttribute("aria-live", "polite");
        w.innerHTML = `<div><b>Still there?</b><span>For security you'll be signed out in <time id="idle-left"></time> because there's been no activity.</span></div><button class="btn pri" type="button" id="idle-stay">Stay signed in</button>`;
        document.body.appendChild(w); }
      const s = Math.ceil(left / 1000), t = $("idle-left"); if (t) t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    }
  }
  function idleStart() {
    if (idleTimer) return;
    bump(); lsSet(LAST, String(Date.now()));
    for (const ev of ["pointerdown", "keydown", "wheel", "touchstart", "scroll", "mousemove"]) window.addEventListener(ev, bump, { passive: true, capture: true });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") idleTick(); });
    idleTimer = setInterval(idleTick, 1000);
  }
  document.addEventListener("click", (ev) => { if (ev.target && ev.target.id === "idle-stay") bump(); });
  // Re-check access periodically: when HR links/unlinks an account or changes a role, reload into the new access level.
  function watchLevel() {
    const tick = async () => {
      if (document.visibilityState === "visible") {
        try {
          const w = await whoami();
          if (!w) return location.reload();
          if (w.level !== who.level) return location.reload();
        } catch (e) { /* offline: try later */ }
      }
      setTimeout(tick, who.level <= 0 ? 15000 : 60000);
    };
    setTimeout(tick, who.level <= 0 ? 15000 : 60000);
  }

  sb.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") { if (!setsPassword()) { authView = "newpass"; showAuth(); } return; }
    if (event === "SIGNED_OUT") { location.reload(); return; }
    if (session && !who && !setsPassword() && event !== "INITIAL_SESSION") enter().catch(fatalFromError);
  });

  async function start() {
    const hashErr = LINK.error;
    const { data } = await sb.auth.getSession();
    const last = Number(lsGet(LAST)) || 0;
    if (data.session && !setsPassword() && last && Date.now() - last > IDLE_MS) { await idleSignOut(); return; }
    if (lsGet("hrm.idleOut")) { lsSet("hrm.idleOut", ""); if (!data.session) { showAuth("You were signed out after " + Math.round(IDLE_MS / 60000) + " minutes without activity. Sign in again to continue."); return; } }
    if (data.session && !setsPassword()) {
      try { await enter(); } catch (e) { fatalFromError(e); }
    } else {
      showAuth(hashErr ? decodeURIComponent(hashErr.replace(/\+/g, " ")) : "");
    }
  }

  /* ------------------------------------------------------------------ sign-in screen */
  let authView = LINK.view === "welcome" || LINK.type === "invite" ? "welcome" : LINK.type === "recovery" ? "newpass" : "signin";
  let authMsg = "", authVals = {}, authBad = null;   // typed values survive a failed attempt; authBad = field to highlight
  const setsPassword = () => authView === "newpass" || authView === "welcome";
  function showAuth(msg) {
    if (msg !== undefined) authMsg = msg;
    const el = $("auth");
    el.hidden = false;
    document.body.classList.add("auth-on");
    const name = CFG.appName || "HRM";
    const f = (inner, submit) => `<form class="auth-form" data-auth="${authView}" novalidate>${inner}
      <button class="btn pri" type="submit">${submit}</button></form>`;
    const email = `<label class="f"><span>Work email</span><input type="email" name="email" autocomplete="email" required placeholder="name@company.com" value="${esc(authVals.email || "")}"></label>`;
    // password field with a show / hide button (the eye)
    const pw = (n, ac, val) => `<span class="pw-wrap"><input type="password" name="${n}" autocomplete="${ac}" required minlength="8" value="${esc(val || "")}" spellcheck="false" autocapitalize="off"><button type="button" class="pw-eye" data-pw aria-label="Show password" aria-pressed="false" title="Show password">${EYE}</button></span>`;
    const pass = (lbl, ac) => `<label class="f"><span>${lbl}</span>${pw("password", ac, authVals.password)}</label>`;
    let body = "";
    if (authView === "signin") body = f(email + pass("Password", "current-password"), "Sign in") +
      `<div class="auth-links auth-links-end"><button type="button" class="btn link" data-av="forgot">Forgot password?</button></div>
       <p class="auth-alt">No account yet? HR sends you an invitation by email.</p>`;
    if (authView === "forgot") body = f(email, "Send reset link") +
      `<p class="auth-alt"><button type="button" class="btn link" data-av="signin">Back to sign in</button></p>`;
    if (authView === "newpass" || authView === "welcome") body = f(pass("New password (min. 8 characters)", "new-password") +
      `<label class="f"><span>Repeat the password</span>${pw("password2", "new-password", authVals.password2)}</label>`, authView === "welcome" ? "Set password & sign in" : "Save new password") +
      (authView === "welcome" ? `<p class="auth-hint">${LINK.em ? `Your sign-in email: <b>${esc(LINK.em)}</b>. ` : ""}You'll use your work email and this password to sign in from now on.</p>` : "");
    const code = `<label class="f"><span>6-digit code</span><input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]*" maxlength="7" required placeholder="123 456" style="font-size:1.4rem;letter-spacing:.3em;text-align:center"></label>`;
    const out = `<p class="auth-alt"><button type="button" class="btn link" data-av="signout">Sign out</button></p>`;
    if (authView === "mfa") body = `<p class="auth-hint">Open your authenticator app (Google Authenticator, Microsoft Authenticator, Authy…) and enter the code shown for <b>ONEderland HRM</b>.</p>` +
      f(code, "Verify") + `<p class="auth-hint">Lost your phone? Ask an Admin to reset your two-step verification.</p>` + out;
    if (authView === "mfa-setup") body = `<p class="auth-hint">${mfaWho && mfaWho.mfa && mfaWho.mfa.mandatory ? "Your access (Admin, HRD, GM/Director or Finance) protects sensitive data, so two-step verification is required." : "You turned on two-step verification for your account."} Set it up once — it takes a minute.</p>
      <ol class="auth-steps"><li>Install an authenticator app on your phone: <b>Google Authenticator</b>, <b>Microsoft Authenticator</b> or <b>Authy</b>.</li><li>In the app, add an account and scan this QR code.</li><li>Enter the 6-digit code the app shows.</li></ol>
      <div class="auth-qr">${mfaEnroll ? `<img src="${esc(mfaEnroll.qr)}" alt="QR code for the authenticator app" width="180" height="180"><small>Can't scan? Enter this key in the app:<br><code>${esc(mfaEnroll.secret.replace(/(.{4})/g, "$1 ").trim())}</code></small>` : `<span class="auth-hint">Preparing…</span>`}</div>` +
      f(code, "Turn on & continue") + out;
    const titles = { signin: "Sign in", forgot: "Reset your password", newpass: "Set a new password", welcome: "Welcome! Set your password", mfa: "Two-step verification", "mfa-setup": "Set up two-step verification" };
    el.innerHTML = `<div class="auth-card" role="dialog" aria-labelledby="auth-t">
      ${CFG.logo ? `<div class="auth-brand auth-logo"><img src="${esc(CFG.logo)}" alt="${esc(name)}"></div>`
        : `<div class="auth-brand"><span class="logo" aria-hidden="true">${esc(name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase())}</span><div><b>${esc(name)}</b><small>${esc(CFG.tagline || "Human Resource Management")}</small></div></div>`}
      <h1 id="auth-t">${titles[authView]}</h1>
      ${authMsg ? `<div class="note ${/sent|check|saved|created/i.test(authMsg) ? "" : "warn"}" role="status"><div>${esc(authMsg)}</div></div>` : ""}
      ${body}</div>`;
    const bad = authBad && el.querySelector(`[name="${authBad}"]`);
    if (bad) { bad.classList.add("inv"); bad.setAttribute("aria-invalid", "true"); bad.closest(".f")?.classList.add("inv-l"); bad.focus(); if (bad.type === "password" || bad.type === "email") bad.select(); }
    else { const first = [...el.querySelectorAll("input")].find((i) => !i.value) || el.querySelector("input"); if (first) first.focus(); }
    if (authView === "mfa-setup" && !mfaEnroll) mfaStartEnroll().then((x) => { mfaEnroll = x; if (authView === "mfa-setup") showAuth(); }).catch((e) => { authMsg = friendly(e); mfaEnroll = { id: "", qr: "", secret: "" }; showAuth(); });
  }
  function hideAuth() { const el = $("auth"); if (el) { el.hidden = true; el.innerHTML = ""; } document.body.classList.remove("auth-on"); }
  function redirectTo() { return CFG.siteUrl || (location.origin + location.pathname); }
  const friendly = (e) => {
    const m = (e && (e.message || e.error_description)) || "Something went wrong.";
    if (e && e.own) return m;   // our own wording
    if (/invalid login/i.test(m)) return "Email or password is incorrect.";
    if (/email not confirmed/i.test(m)) return "Confirm your email first — open the link we sent you, then sign in.";
    if (/rate limit|too many/i.test(m)) return "Too many attempts. Wait a few minutes and try again.";
    if (/same.*password|different from the old/i.test(m)) return "Choose a password you haven't used before.";
    if (/session missing|expired|invalid.*token/i.test(m)) return "This link has expired or was already used. Ask HR to resend the invitation, or use “Forgot password?”.";
    if (/fetch|network/i.test(m)) return "Can't reach the server. Check your connection.";
    return m;
  };

  const EYE = `<svg class="eye-on" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="eye-off" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.7 17.7 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7c1.7 0 3.2-.5 4.5-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`;
  document.addEventListener("click", (ev) => {
    const eye = ev.target.closest && ev.target.closest("[data-pw]");
    if (eye) {   // show / hide every password field in this form together, keep the cursor where it was
      ev.preventDefault();
      const on = eye.getAttribute("aria-pressed") !== "true", form = eye.closest("form") || document;
      form.querySelectorAll(".pw-wrap").forEach((w) => { const i = w.querySelector("input"), b = w.querySelector("[data-pw]"); i.type = on ? "text" : "password";
        b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "Hide password" : "Show password"); b.title = on ? "Hide password" : "Show password"; });
      const inp = eye.parentElement.querySelector("input"); inp.focus({ preventScroll: true }); try { const n = inp.value.length; inp.setSelectionRange(n, n); } catch (e) { /* ignore */ }
      return;
    }
    const b = ev.target.closest && ev.target.closest("[data-av]");
    if (!b || !$("auth") || $("auth").hidden) return;
    if (b.dataset.av === "signout") { sb.auth.signOut({ scope: "local" }).finally(() => location.reload()); return; }
    authView = b.dataset.av; authMsg = ""; authBad = null; authVals = { email: authVals.email }; showAuth();
  });
  document.addEventListener("input", (ev) => { const t = ev.target; if (t.closest && t.closest("#auth") && t.classList.contains("inv")) { t.classList.remove("inv"); t.removeAttribute("aria-invalid"); t.closest(".f")?.classList.remove("inv-l"); authBad = null; } });
  document.addEventListener("submit", async (ev) => {
    const form = ev.target.closest && ev.target.closest("form[data-auth]");
    if (!form) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    const v = Object.fromEntries(new FormData(form).entries());
    const email = String(v.email || "").trim().toLowerCase();
    const btn = form.querySelector("button[type=submit]"); btn.disabled = true;
    authVals = { email: v.email || authVals.email || "", password: v.password || "", password2: v.password2 || "" }; authBad = null;
    try {
      const kind = form.dataset.auth;
      if (kind === "mfa" || kind === "mfa-setup") {
        await mfaVerify(kind === "mfa" ? await mfaFactorId() : mfaEnroll && mfaEnroll.id, v.code);
        mfaEnroll = null; authView = "signin"; await enter();
        return;
      }
      if (kind !== "newpass" && kind !== "welcome" && !/^\S+@\S+\.\S+$/.test(email)) throw { message: "Enter a valid work email address.", field: "email" };
      if (kind === "signin") {
        if (!v.password) throw { message: "Enter your password.", field: "password" };
        const { error } = await sb.auth.signInWithPassword({ email, password: v.password });
        if (error && /invalid login/i.test(error.message || "")) {
          let st = "ok"; try { const r = await sb.rpc("hrm_email_status", { p_email: email }); if (!r.error && r.data) st = r.data; } catch (x) { /* fall back to "wrong password" */ }
          throw st === "none" ? { message: "We couldn't find an account with this email. Check the spelling, or ask HR for an invitation.", field: "email" }
            : st === "not_invited" ? { message: "You haven't been invited yet. Ask HR to send your invitation email.", field: "email" }
            : st === "no_password" ? { message: "This account has no password yet. Open your invitation email, or use “Forgot password?”.", field: "email" }
            : { message: "Incorrect password. Try again, or use “Forgot password?”.", field: "password" };
        }
        if (error) throw error;
        authVals = { email };   // don't keep the password around after signing in
      } else if (kind === "forgot") {
        // the HRM's own reset email (branded, scanner-proof link); Supabase's built-in email only if that function isn't available
        const r = await sb.functions.invoke("auth-mail", { body: { action: "recover", email } }).catch((e) => ({ error: e }));
        if (r.error || !r.data || !r.data.ok) {
          if (r.data && r.data.error === "bad_email") throw { message: "Enter a valid work email address.", field: "email" };
          const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirectTo() });
          if (error) throw error;
        }
        authView = "signin"; showAuth("If that email has an account, a reset link was sent.");
        return;
      } else if (kind === "newpass" || kind === "welcome") {
        if (String(v.password || "").length < 8) throw { message: "Use at least 8 characters for the password.", field: "password" };
        if (v.password !== v.password2) throw { message: "The two passwords don't match.", field: "password2" };
        if (LINK.th) {   // new-style link: verify the token now (this also signs the person in)
          const { error: verr } = await sb.auth.verifyOtp({ token_hash: LINK.th, type: LINK.type === "recovery" ? "recovery" : "invite" });
          if (verr) throw { message: /expired|invalid|not found/i.test(verr.message || "") ? "This link has expired or a newer invitation was sent. Open the newest email, or ask HR to resend it." : verr.message, own: true };
          LINK.th = "";
        }
        const { data: cur } = await sb.auth.getSession();
        if (!cur.session) throw { message: "This link has expired or was already used. Ask HR to resend the invitation, or use “Forgot password?”." };
        const { error } = await sb.auth.updateUser({ password: v.password });
        if (error) throw error;
        authView = "signin"; history.replaceState(null, "", location.pathname);
        await enter();
        return;
      }
    } catch (e) {
      authMsg = friendly(e); authBad = e && e.field || (/password/i.test(authMsg) ? "password" : null); showAuth();
    } finally { if (btn.isConnected) btn.disabled = false; }
  }, true);

  function showFatal(msg) {
    const el = $("auth"); if (!el) return;
    el.hidden = false; document.body.classList.add("auth-on");
    el.innerHTML = `<div class="auth-card"><h1>Can't open the HRM</h1><div class="note warn"><div>${esc(msg)}</div></div><button class="btn" type="button" id="auth-retry">Try again</button></div>`;
    const r = document.getElementById("auth-retry"); if (r) r.addEventListener("click", () => location.reload());
  }
  function fatalFromError(e) { console.error(e); showFatal(friendly(e)); }

  /* ------------------------------------------------------------------ document store */
  const segs = (p) => p.split("/");
  const colOf = (p) => p.replace(/\/[^/]+$/, "");
  const clone = (o) => (o == null ? o : JSON.parse(JSON.stringify(o)));
  function mapErr(e) {
    const m = (e && e.message) || "";
    if (e && (e.code === "42501" || e.status === 403 || /row-level security|denied|permission/i.test(m))) return { code: "invalid_argument", message: m };
    if ((typeof navigator !== "undefined" && navigator.onLine === false) || /fetch|network|timeout/i.test(m) || (e && e.status >= 500)) return { code: "unavailable", message: m };
    return { code: "internal", message: m };
  }
  const snapOf = (path, row) => ({
    id: segs(path).pop(), exists: !!row,
    data: () => (row ? clone(row.data) : undefined),
    metadata: { fromCache: false, hasPendingWrites: false },
  });

  // live cache: collections and single docs that the app listens to
  const cols = new Map();   // col -> {rows: Map(path,row), subs:Set, loaded}
  const docs = new Map();   // path -> {row, subs:Set, loaded}
  const pending = new Set();
  let flushT = null;
  function schedule(entry) { pending.add(entry); if (!flushT) flushT = setTimeout(flush, 30); }
  function flush() {
    flushT = null;
    const list = [...pending]; pending.clear();
    for (const en of list) {
      if (!en.loaded) continue;
      if (en.rows) {
        const snap = { docs: [...en.rows.values()].sort((a, b) => (a.path < b.path ? -1 : 1)).map((r) => snapOf(r.path, r)), metadata: { fromCache: false } };
        snap.size = snap.docs.length;
        for (const s of en.subs) try { s.next(snap); } catch (e) { console.error(e); }
      } else {
        for (const s of en.subs) try { s.next(snapOf(en.path, en.row)); } catch (e) { console.error(e); }
      }
    }
  }
  function applyRow(row) {          // newer versions win
    const c = cols.get(row.col);
    if (c) { const cur = c.rows.get(row.path); if (!cur || (row.version || 0) >= (cur.version || 0)) { c.rows.set(row.path, row); schedule(c); } }
    const d = docs.get(row.path);
    if (d) { if (!d.row || (row.version || 0) >= (d.row.version || 0)) { d.row = row; schedule(d); } }
  }
  function removePath(path) {
    const c = cols.get(colOf(path));
    if (c && c.rows.delete(path)) schedule(c);
    const d = docs.get(path);
    if (d && d.row) { d.row = null; schedule(d); }
  }

  async function fetchCol(col) {
    const out = []; const page = 1000;
    for (let from = 0; ; from += page) {
      const { data, error } = await sb.from("docs").select("path,col,data,version").eq("col", col).order("path").range(from, from + page - 1);
      if (error) throw error;
      out.push(...data);
      if (data.length < page) break;
    }
    return out;
  }
  async function fetchDoc(path) {
    const { data, error } = await sb.from("docs").select("path,col,data,version").eq("path", path).maybeSingle();
    if (error) throw error;
    return data;
  }
  async function loadCol(col, en) {
    const rows = await fetchCol(col);
    const fresh = new Map(rows.map((r) => [r.path, r]));
    for (const [p, cur] of en.rows) { const f = fresh.get(p); if (f && (cur.version || 0) > (f.version || 0)) fresh.set(p, cur); }
    en.rows = fresh; en.loaded = true; schedule(en);
  }
  async function loadDoc(path, en) {
    const row = await fetchDoc(path);
    if (!(en.row && row && (en.row.version || 0) > (row.version || 0))) en.row = row;
    en.loaded = true; schedule(en);
  }
  async function refreshAll() {
    for (const [col, en] of cols) if (en.subs.size) loadCol(col, en).catch((e) => en.subs.forEach((s) => s.error && s.error(mapErr(e))));
    for (const [path, en] of docs) if (en.subs.size) loadDoc(path, en).catch(() => {});
  }

  let channel = null, wasDown = false;
  function startRealtime() {
    if (channel) return;
    channel = sb.channel("hrm-docs")
      .on("postgres_changes", { event: "*", schema: "public", table: "docs" }, (p) => {
        if (p.eventType === "DELETE") { if (p.old && p.old.path) removePath(p.old.path); }
        else if (p.new && p.new.path) applyRow(p.new);
      })
      .subscribe((status) => {
        if (status === "SUBSCRIBED") { if (wasDown) refreshAll(); wasDown = false; }
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") wasDown = true;
      });
    // safety net: catch anything realtime missed
    setInterval(() => { if (document.visibilityState === "visible") refreshAll(); }, 120000);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refreshAll(); });
    window.addEventListener("online", refreshAll);
  }

  function docRef(path) {
    if (segs(path).length % 2) throw new Error("A document path needs an even number of segments: " + path);
    return {
      id: segs(path).pop(), path,
      async get() { try { return snapOf(path, await fetchDoc(path)); } catch (e) { throw mapErr(e); } },
      async set(data) {
        // notifications are readable only by their recipient (0016): a new one for someone else is inserted without reading it back
        if (path.startsWith("notifs/")) {
          const ins = await sb.from("docs").insert({ path, data: clone(data) });
          if (!ins.error) return;
          if (ins.error.code !== "23505") throw mapErr(ins.error);   // already exists → update (mark as read)
          const { data: row, error } = await sb.from("docs").update({ data: clone(data) }).eq("path", path).select("path,col,data,version").maybeSingle();
          if (error) throw mapErr(error);
          if (row) applyRow(row);
          return;
        }
        // collections with separate insert / update rules (requests 0019, overtime 0018, apprr 0019): an upsert would check the
        // changed row against the insert rule (e.g. "only your own pending request"), so update first and insert only when new
        if (/^(requests|overtime|apprr|salary)\//.test(path)) {
          const up = await sb.from("docs").update({ data: clone(data) }).eq("path", path).select("path,col,data,version");
          if (up.error) throw mapErr(up.error);
          if (up.data && up.data.length) { applyRow(up.data[0]); return; }
          const ins = await sb.from("docs").insert({ path, data: clone(data) }).select("path,col,data,version").maybeSingle();
          if (ins.error) throw mapErr(ins.error);
          if (ins.data) applyRow(ins.data);
          return;
        }
        const { data: row, error } = await sb.from("docs").upsert({ path, data: clone(data) }, { onConflict: "path" }).select("path,col,data,version").maybeSingle();
        if (error) throw mapErr(error);
        if (row) applyRow(row);
      },
      async update(patch) {
        const cur = await fetchDoc(path);
        if (!cur) throw { code: "invalid_argument", message: "no such document" };
        return this.set(Object.assign({}, cur.data, clone(patch)));
      },
      async delete() {
        const { data: gone, error } = await sb.from("docs").delete().eq("path", path).select("path");
        if (error) throw mapErr(error);
        if (!gone || !gone.length) {           // nothing deleted: either already gone, or the rules refused it
          const still = await fetchDoc(path).catch(() => null);
          if (still) throw { code: "invalid_argument", message: "delete refused" };
        }
        removePath(path);
      },
      async acquire(o) {
        const { data, error } = await sb.rpc("hrm_acquire", { p: path, holder: String((o && o.holder) || "anon"), ttl_ms: Math.round((o && o.ttlMs) || 30000) });
        if (error) throw mapErr(error);
        return data;
      },
      onSnapshot(next, error) {
        startRealtime();
        let en = docs.get(path);
        if (!en) { en = { path, row: null, subs: new Set(), loaded: false }; docs.set(path, en); }
        const sub = { next, error }; en.subs.add(sub);
        if (en.loaded) schedule(en); else loadDoc(path, en).catch((e) => error && error(mapErr(e)));
        return () => en.subs.delete(sub);
      },
      collection: (sub) => colRef(path + "/" + sub),
    };
  }
  function colRef(col) {
    if (segs(col).length % 2 === 0) throw new Error("A collection path needs an odd number of segments: " + col);
    return {
      path: col,
      doc: (id) => docRef(col + "/" + (id || randomId(20))),
      async get() {
        try { const rows = await fetchCol(col); const d = rows.map((r) => snapOf(r.path, r)); return { docs: d, size: d.length, metadata: { fromCache: false } }; }
        catch (e) { throw mapErr(e); }
      },
      onSnapshot(next, error) {
        startRealtime();
        let en = cols.get(col);
        if (!en) { en = { col, rows: new Map(), subs: new Set(), loaded: false }; cols.set(col, en); }
        const sub = { next, error }; en.subs.add(sub);
        if (en.loaded) schedule(en); else loadCol(col, en).catch((e) => error && error(mapErr(e)));
        return () => en.subs.delete(sub);
      },
    };
  }
  const db = { collection: colRef, doc: docRef };

  /* ------------------------------------------------------------------ user */
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const user = {
    async me() { return { id: who.id, email: who.email, name: who.name || "", canEdit: who.level >= 2, isOwner: who.level >= 3, avatarUrl: "", color: "" }; },
    async id() { return who.id; },
    async can(what) { return what === "data.write" ? who.level >= 0 : who.level >= 1; },
    async canEdit() { return who.level >= 2; },
    async isOwner() { return who.level >= 3; },
    async profiles(ids) {
      const list = (Array.isArray(ids) ? ids : [ids]).filter((x) => UUID.test(String(x)));
      const out = Object.fromEntries((Array.isArray(ids) ? ids : [ids]).map((i) => [i, { id: i, name: "", email: null }]));
      if (!list.length) return out;
      const { data } = await sb.rpc("hrm_profiles", { ids: list });
      for (const [k, v] of Object.entries(data || {})) out[k] = Object.assign({ id: k, name: "", email: null }, v);
      return out;
    },
  };

  /* ------------------------------------------------------------------ files */
  function randomId(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map((x) => (x % 36).toString(36)).join(""); }
  function hex32() { const a = new Uint8Array(16); crypto.getRandomValues(a); return [...a].map((x) => x.toString(16).padStart(2, "0")).join(""); }
  const assets = {
    async upload(blob, o) {
      const id = hex32(), type = (o && o.type) || blob.type || "image/jpeg";
      const { error } = await sb.storage.from("files").upload(id, blob, { contentType: type, upsert: false, cacheControl: "31536000" });
      if (error) throw mapErr(error);
      return { id, url: "", sizeBytes: blob.size, contentType: type };
    },
  };
  // signed URLs for stored images, fetched in batches and cached; the app re-renders when they arrive
  const urlCache = new Map(); const want = new Set(); let urlT = null;
  function assetUrl(id) {
    const c = urlCache.get(id);
    if (c && c.exp > Date.now()) return c.url;
    if (!want.has(id)) { want.add(id); if (!urlT) urlT = setTimeout(fetchUrls, 40); }
    return c ? c.url : "";
  }
  async function fetchUrls() {
    urlT = null; const ids = [...want]; want.clear(); if (!ids.length || !who) return;
    const ttl = 6 * 24 * 3600;
    const { data } = await sb.storage.from("files").createSignedUrls(ids, ttl);
    let any = false;
    for (const r of data || []) if (r.signedUrl) { urlCache.set(r.path, { url: r.signedUrl, exp: Date.now() + (ttl - 3600) * 1000 }); any = true; }
    if (any && typeof HRM.onAssets === "function") HRM.onAssets();
  }

  const downloads = {
    async save({ filename, data }) {
      const blob = data instanceof Blob ? data : new Blob([data], { type: /\.json$/i.test(filename) ? "application/json" : /\.csv$/i.test(filename) ? "text/csv" : /\.xlsx$/i.test(filename) ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : "application/octet-stream" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    },
  };

  /* ------------------------------------------------------------------ mail & cloud backups (replace Claude connectors) */
  const mcp = {
    async callTool(server, tool, args) {
      if (server === "Gmail" && tool === "send_message") {
        const pick = ["to", "subject", "body", "heading", "name", "intro", "rows", "quote", "tone", "cta"];
        const payload = Object.fromEntries(pick.filter((k) => args[k] !== undefined && args[k] !== "").map((k) => [k, args[k]]));
        const { data, error } = await sb.functions.invoke("send-email", { body: payload });
        if (error) {
          let status = error.context && error.context.status;
          throw { code: status === 503 ? "server_not_connected" : status === 403 ? "not_in_manifest" : "tool_error", message: error.message };
        }
        return { payload: data };
      }
      if (server === "Google Drive" && tool === "create_file") {
        const name = String(args.title || "backup.json").replace(/[^A-Za-z0-9._-]/g, "_");
        const path = new Date().toISOString().slice(0, 7) + "/" + name;
        const { error } = await sb.storage.from("backups").upload(path, new Blob([args.textContent], { type: "application/json" }), { contentType: "application/json", upsert: false });
        if (error) throw { code: "tool_error", message: error.message };
        return { payload: { id: path, url: "" } };
      }
      throw { code: "not_in_manifest" };
    },
  };

  /* ------------------------------------------------------------------ public helpers for app.js */
  const HRM = window.HRM = {
    onAssets: null,
    assetUrl,
    backend: "supabase",
    async signOut() { await sb.auth.signOut({ scope: "local" }); location.reload(); },
    async invite(empId) {
      const { data, error } = await sb.functions.invoke("send-email", { body: { action: "invite", empId } });
      if (error) {
        let detail = {}; try { detail = await error.context.json(); } catch (e) { /* no body */ }
        const r = detail.error || error.message;
        throw { message: r === "email_not_configured" ? "email isn't set up yet (SMTP secrets in Supabase)" : r === "not_allowed" ? "only HRD or Admin can invite" : r === "no_email" ? "add a real work email first" : String(r || "server error").replace(/_/g, " ") };
      }
      return data;
    },
    async claim(empNo, name) { const { data, error } = await sb.rpc("hrm_claim", { emp_no: empNo, full_name: name }); if (error) throw mapErr(error); return data; },
    async downloadCloudBackup(path) {
      const { data, error } = await sb.storage.from("backups").download(path);
      if (error) throw mapErr(error);
      await downloads.save({ filename: path.split("/").pop(), data });
    },
    async snapshots() { const { data, error } = await sb.rpc("hrm_snapshots"); if (error) throw mapErr(error); return data || []; },
    async snapshot(id) { const { data, error } = await sb.rpc("hrm_snapshot", { sid: id }); if (error) throw mapErr(error); return data; },
    async snapshotNow() { const { data, error } = await sb.rpc("hrm_snapshot_now"); if (error) throw mapErr(error); return data; },
    async changelog(n) { const { data, error } = await sb.rpc("hrm_changelog", { lim: n || 200 }); if (error) throw mapErr(error); return data || []; },
    async payslip(action, items) {
      const { data, error } = await sb.functions.invoke("payslip", { body: { action, items } });
      if (error) {
        let detail = {}; try { detail = await error.context.json(); } catch (e) { /* no body */ }
        const r = detail.error || error.message;
        throw { message: r === "not_allowed" ? "only Finance (Payroll access), HRD or Admin can do this" : String(r || "server error").replace(/_/g, " ") };
      }
      return data;
    },
    async apprAck(id, comment) { const { data, error } = await sb.rpc("hrm_appraisal_ack", { aid: id, comment: comment || "" }); if (error) throw mapErr(error); return data; },
    async deleteAccount(empId) {
      const { data, error } = await sb.functions.invoke("send-email", { body: { action: "delete_user", empId } });
      if (error) { let d = {}; try { d = await error.context.json(); } catch (e) { /* none */ } throw { message: d.error === "not_allowed" ? "only Admin can delete accounts (not the owner's or your own)" : "the sign-in account couldn't be deleted (" + String(d.error || error.message || "server error").replace(/_/g, " ") + ")" }; }
      return data;
    },
    async removePayslip(path) { const { error } = await sb.storage.from("payslips").remove([path, "_data/" + String(path).replace(/\.pdf$/, ".json")]); if (error) throw mapErr(error); },
    async kiosk(action, extra) {
      const { data, error } = await sb.functions.invoke("kiosk", { body: Object.assign({ action }, extra || {}) });
      if (error) { let d = {}; try { d = await error.context.json(); } catch (e) { /* none */ } throw { code: d.error || "server_error", message: ({ not_allowed: "not allowed", no_consent: "the employee hasn't given consent", weak_pin: "PIN too easy to guess", bad_request: "invalid input" })[d.error] || String(d.error || error.message || "server error").replace(/_/g, " ") }; }
      return data;
    },
    async kioskPhotos(date, empId) {
      const { data, error } = await sb.storage.from("kiosk").list(date, { limit: 200, search: empId + "-" });
      if (error) throw mapErr(error);
      const files = (data || []).filter((f) => f.name.startsWith(empId + "-")).sort((a, b) => a.name.localeCompare(b.name));
      if (!files.length) return [];
      const { data: urls } = await sb.storage.from("kiosk").createSignedUrls(files.map((f) => `${date}/${f.name}`), 600);
      return files.map((f, i) => { const m = f.name.match(/-(\d{2})(\d{2})(\d{2})-(\w+)\.jpg$/); return { url: urls?.[i]?.signedUrl || "", time: m ? `${m[1]}:${m[2]}` : "", how: m ? m[4] : "" }; });
    },
    async gcal(action, extra) {
      const { data, error } = await sb.functions.invoke("gcal", { body: Object.assign({ action }, extra || {}) });
      if (error) { let d = {}; try { d = await error.context.json(); } catch (e) { /* none */ } throw { code: d.error || "server_error", message: String(d.error || error.message || "server error").replace(/_/g, " "), detail: d.detail || "" }; }
      return data;
    },
    // 4.41: the server rebuilds the PDF with the employee's current date of birth as password; slips published before that use the stored PDF
    async downloadPayslip(path, filename, empId, period) {
      if (empId && period) {
        const { data: r, error: fe } = await sb.functions.invoke("payslip", { body: { action: "download", items: [{ empId, period }] } });
        if (fe) { let d = {}; try { d = await fe.context.json(); } catch (e) { /* none */ } throw { code: d.error || "server_error", message: String(d.error || fe.message || "server error").replace(/_/g, " ") }; }
        if (r?.error) throw { code: r.error, message: String(r.error).replace(/_/g, " ") };
        if (r?.pdf) { const bin = atob(r.pdf), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); await downloads.save({ filename, data: new Blob([u], { type: "application/pdf" }) }); return; }
      }
      const { data, error } = await sb.storage.from("payslips").download(path);
      if (error) throw mapErr(error);
      await downloads.save({ filename, data });
    },
    async uploadPayAsset(kind, file) {
      if (!/^(letterhead|stamp|signature|footer)$/.test(kind)) throw { message: "bad asset" };
      const small = await shrinkPayImage(file, kind);   // resized in the browser so the payslip server never has to decode a huge picture
      const type = small.type === "image/jpeg" ? "image/jpeg" : "image/png";
      const path = `_assets/${kind}-${Date.now()}-s.${type === "image/jpeg" ? "jpg" : "png"}`;
      const { error } = await sb.storage.from("payslips").upload(path, small, { contentType: type, upsert: false });
      if (error) throw mapErr(error);
      return path;
    },
    // re-size an image uploaded before resizing existed; returns the new path (or the same one if it is already small)
    async optimizePayAsset(path) {
      if (!path || /-s\.(png|jpg)$/.test(path)) return path;
      const kind = (String(path).match(/^_assets\/(letterhead|stamp|signature|footer)-/) || [])[1];
      if (!kind) return path;
      const { data, error } = await sb.storage.from("payslips").download(path);
      if (error || !data) throw mapErr(error || { message: "download failed" });
      return this.uploadPayAsset(kind, data);
    },
    async payAssetUrl(path) {
      const { data, error } = await sb.storage.from("payslips").createSignedUrl(path, 600);
      if (error) throw mapErr(error);
      return data.signedUrl;
    },
    // two-step verification from inside the app (optional for staff; required roles are handled at sign-in)
    mfa: {
      status: () => (who && who.mfa) || { required: false, mandatory: false, enrolled: false, aal: "aal1" },
      start: mfaStartEnroll,
      async confirm(id, code) { await mfaVerify(id, code); const w = await whoami(); if (w) who.mfa = w.mfa; return who.mfa; },
      async disable() {
        if (who && who.mfa && who.mfa.mandatory) throw { message: "Two-step verification is required for your access." };
        const { data } = await sb.auth.mfa.listFactors();
        for (const f of (data && data.all) || []) { const { error } = await sb.auth.mfa.unenroll({ factorId: f.id }); if (error) throw mapErr(error); }
        await sb.auth.refreshSession(); const w = await whoami(); if (w) who.mfa = w.mfa; return who.mfa;
      },
      async users() { const { data, error } = await sb.rpc("hrm_mfa_users"); if (error) throw mapErr(error); return data || []; },
      async reset(empId) {
        const { data, error } = await sb.functions.invoke("send-email", { body: { action: "mfa_reset", empId } });
        if (error) { let d = {}; try { d = await error.context.json(); } catch (e) { /* none */ } throw { message: d.error === "not_allowed" ? "only Admin can reset two-step verification" : String(d.error || error.message || "server error").replace(/_/g, " ") }; }
        return data;
      },
    },
    who: () => who,
  };

  /* ------------------------------------------------------------------ the capability entry point app.js uses */
  window.claude = {
    async use(name) {
      await ready;
      if (name === "db") return db;
      if (name === "user") return user;
      if (name === "downloads") return downloads;
      if (name === "assets") return who.level >= 1 ? assets : null;
      if (name === "mcp") return mcp;
      return null;
    },
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
