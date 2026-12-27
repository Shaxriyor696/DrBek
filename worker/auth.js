// Accounts and sync for the static site (D1 database `DB`, Resend for email codes).
//   POST /auth/register   { name, email, password }  → sends a 6-digit code
//   POST /auth/verify     { email, code }            → { token, user }  (finishes registration)
//   POST /auth/login      { email, password }        → { token, user }
//   POST /auth/google     { credential }             → { token, user }  (Google ID token)
//   POST /auth/forgot     { email }                  → sends a reset code
//   POST /auth/reset      { email, code, password }  → { token, user }
//   POST /auth/resend     { email, purpose }         → sends the code again
//   POST /auth/me | /auth/logout | /auth/delete                     (Authorization: Bearer <token>)
//   POST /sync/pull → { data } ;  POST /sync/push { data } → merged with the stored copy
// Passwords: PBKDF2-SHA256; session tokens and codes are stored only as SHA-256 hashes.
import { mergeState } from '../public/js/sync-merge.js';

const DAY = 864e5;
const SESSION_DAYS = 60;
const CODE_MIN = 10;
const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const randId = (n = 16) => hex(crypto.getRandomValues(new Uint8Array(n)));

class Fail extends Error {
  constructor(status, message, extra = {}) { super(message); this.status = status; this.extra = extra; }
}
const bad = (field, message) => new Fail(422, message, { fieldErrors: { [field]: message } });

const ITER = 100000;
async function hashPw(pw, salt = crypto.getRandomValues(new Uint8Array(16)), iter = ITER) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256);
  return `pbkdf2$${iter}$${b64(salt)}$${b64(bits)}`;
}
async function checkPw(pw, stored) {
  const [alg, iter, salt] = String(stored || '').split('$');
  if (alg !== 'pbkdf2') return false;
  const again = await hashPw(pw, unb64(salt), Number(iter));
  // constant-time compare of equal-length strings
  if (again.length !== stored.length) return false;
  let d = 0; for (let i = 0; i < again.length; i++) d |= again.charCodeAt(i) ^ stored.charCodeAt(i);
  return d === 0;
}

const cleanEmail = (v) => String(v || '').trim().toLowerCase().slice(0, 200);
function needEmail(v) {
  const e = cleanEmail(v);
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e)) throw bad('email', 'Email manzilini töğri yozing.');
  return e;
}
function needPw(v) {
  const p = String(v || '');
  if (p.length < 8) throw bad('password', 'Parol kamida 8 belgidan iborat bölsin.');
  if (p.length > 200) throw bad('password', 'Parol juda uzun.');
  return p;
}
const userOut = (u) => ({ id: u.id, email: u.email, name: u.name || '', google: !!u.google_sub, hasPassword: !!u.pw });

async function newSession(env, userId) {
  const token = randId(32), now = Date.now();
  await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?,?,?,?)')
    .bind(await sha(token), userId, now, now + SESSION_DAYS * DAY).run();
  // old sessions of everyone are cleaned now and then
  if (Math.random() < 0.05) await env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run();
  return token;
}
async function sessionUser(env, req) {
  const m = /^Bearer\s+([a-f0-9]{64})$/i.exec(req.headers.get('authorization') || '');
  if (!m) throw new Fail(401, 'Avval tizimga kiring.');
  const th = await sha(m[1]), now = Date.now();
  const row = await env.DB.prepare('SELECT s.expires_at AS exp, u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?').bind(th).first();
  if (!row || row.exp < now) throw new Fail(401, 'Sessiya tugagan. Qaytadan kiring.');
  // sliding expiry: a session in use keeps living
  if (row.exp - now < (SESSION_DAYS - 7) * DAY) await env.DB.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?').bind(now + SESSION_DAYS * DAY, th).run();
  return { user: row, tokenHash: th };
}

// ---------------------------------------------------------------- email codes
function mailHtml(code, purpose) {
  const what = purpose === 'reset' ? 'parolni tiklaş' : 'röyxatdan ötiş';
  return `<!doctype html><html><body style="margin:0;background:#F2F6FB;font-family:Arial,Helvetica,sans-serif;color:#10233F">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" style="max-width:440px;background:#fff;border-radius:16px;padding:28px" cellpadding="0" cellspacing="0"><tr><td>
<div style="font-size:22px;font-weight:800;color:#0B66D0">iMedu</div>
<p style="font-size:16px;margin:18px 0 6px">iMedu’da ${what} uçun tasdiqlaş kodi:</p>
<div style="font-size:34px;font-weight:800;letter-spacing:8px;color:#0B66D0;background:#EAF2FB;border-radius:12px;padding:14px 0;text-align:center;margin:10px 0 16px">${code}</div>
<p style="font-size:14px;color:#4C5F7A;margin:0">Kod ${CODE_MIN} daqiqa amal qiladi. Bu kodni hech kimga bermang.</p>
<p style="font-size:13px;color:#4C5F7A;margin:16px 0 0">Agar siz söramagan bölsangiz, bu xatni e’tiborsiz qoldiring.</p>
</td></tr></table></td></tr></table></body></html>`;
}

async function sendCode(env, email, purpose, payload = null) {
  const now = Date.now();
  const old = await env.DB.prepare('SELECT * FROM codes WHERE email = ? AND purpose = ?').bind(email, purpose).first();
  if (old && now - old.sent_at < 60e3) throw new Fail(429, 'Kod hozirgina yuborildi. Bir daqiqadan söng qayta söraş mumkin.', { code: 'too_soon', wait: Math.ceil((60e3 - (now - old.sent_at)) / 1000) });
  const fresh = !old || now - old.window_at > 3600e3;
  const sends = fresh ? 1 : old.sends + 1;
  if (sends > 6) throw new Fail(429, 'Juda köp kod söraldi. Bir soatdan söng urinib köring.');
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'iMedu <noreply@mail.imedu.uz>', to: [email], subject: `iMedu kodi: ${code}`, html: mailHtml(code, purpose), text: `iMedu tasdiqlaş kodi: ${code}\nKod ${CODE_MIN} daqiqa amal qiladi.` }),
  });
  if (!r.ok) { console.error('[resend]', r.status, (await r.text()).slice(0, 300)); throw new Fail(502, 'Xat yuborib bölmadi. Birozdan söng qayta urinib köring.'); }
  await env.DB.prepare(`INSERT INTO codes (email, purpose, code_hash, payload, expires_at, tries, sent_at, sends, window_at) VALUES (?,?,?,?,?,0,?,?,?)
    ON CONFLICT(email, purpose) DO UPDATE SET code_hash = excluded.code_hash, payload = COALESCE(excluded.payload, codes.payload), expires_at = excluded.expires_at, tries = 0, sent_at = excluded.sent_at, sends = excluded.sends, window_at = excluded.window_at`)
    .bind(email, purpose, await sha(`${email}:${code}`), payload, now + CODE_MIN * 60e3, now, sends, fresh ? now : old.window_at).run();
}

async function takeCode(env, email, purpose, code) {
  const row = await env.DB.prepare('SELECT * FROM codes WHERE email = ? AND purpose = ?').bind(email, purpose).first();
  if (!row) throw bad('code', 'Avval kod sörang.');
  if (row.expires_at < Date.now()) throw bad('code', 'Kodning muddati tugagan. Yangi kod sörang.');
  if (row.tries >= 5) throw bad('code', 'Urinişlar köp böldi. Yangi kod sörang.');
  if ((await sha(`${email}:${String(code || '').replace(/\D/g, '')}`)) !== row.code_hash) {
    await env.DB.prepare('UPDATE codes SET tries = tries + 1 WHERE email = ? AND purpose = ?').bind(email, purpose).run();
    throw bad('code', 'Kod notöğri.');
  }
  await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = ?').bind(email, purpose).run();
  return row.payload ? JSON.parse(row.payload) : {};
}

const byEmail = (env, email) => env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();

// ---------------------------------------------------------------- handlers
const H = {
  async register(env, b) {
    const email = needEmail(b.email), pw = needPw(b.password);
    const name = String(b.name || '').trim().slice(0, 80);
    if (name.length < 2) throw bad('name', 'Ismingizni yozing.');
    const u = await byEmail(env, email);
    if (u?.pw) throw new Fail(409, 'Bu email bilan hisob bor. «Kiriş» bölimidan kiring.', { code: 'exists', fieldErrors: { email: 'Bu email band.' } });
    await sendCode(env, email, 'register', JSON.stringify({ name, pw: await hashPw(pw) }));
    return { ok: true, email };
  },
  async verify(env, b) {
    const email = needEmail(b.email);
    const p = await takeCode(env, email, 'register', b.code);
    let u = await byEmail(env, email);
    if (u) { // the email already signed in with Google: this adds a password to that account
      await env.DB.prepare('UPDATE users SET pw = ?, name = COALESCE(NULLIF(name, \'\'), ?) WHERE id = ?').bind(p.pw, p.name, u.id).run();
    } else {
      const id = `u${randId(10)}`;
      await env.DB.prepare('INSERT INTO users (id, email, name, pw, created_at) VALUES (?,?,?,?,?)').bind(id, email, p.name, p.pw, Date.now()).run();
    }
    u = await byEmail(env, email);
    return { token: await newSession(env, u.id), user: userOut(u), isNew: true };
  },
  async login(env, b) {
    const email = needEmail(b.email), pw = String(b.password || '');
    if (!pw) throw bad('password', 'Parolni yozing.');
    const u = await byEmail(env, email);
    if (!u) throw new Fail(404, 'Bu email bilan hisob topilmadi. Avval röyxatdan öting.', { code: 'no_user', fieldErrors: { email: 'Hisob topilmadi.' } });
    if (u.lock_until > Date.now()) throw new Fail(429, 'Parol köp marta notöğri kiritildi. 15 daqiqadan söng urinib köring yoki parolni tiklang.');
    if (!u.pw) throw new Fail(400, 'Bu hisob Google orqali oçilgan. «Google bilan davom etiş» tugmasini bosing yoki parolni tiklang.', { code: 'google_only' });
    if (!(await checkPw(pw, u.pw))) {
      const fails = u.fails + 1;
      await env.DB.prepare('UPDATE users SET fails = ?, lock_until = ? WHERE id = ?').bind(fails >= 8 ? 0 : fails, fails >= 8 ? Date.now() + 15 * 60e3 : 0, u.id).run();
      throw new Fail(401, 'Parol notöğri.', { code: 'bad_password', fieldErrors: { password: 'Parol notöğri.' } });
    }
    if (u.fails) await env.DB.prepare('UPDATE users SET fails = 0 WHERE id = ?').bind(u.id).run();
    return { token: await newSession(env, u.id), user: userOut(u) };
  },
  async google(env, b) {
    const cred = String(b.credential || '');
    if (!cred || cred.length > 4096) throw new Fail(400, 'Google javobi notöğri.');
    const r = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(cred)}`);
    const t = r.ok ? await r.json() : null;
    if (!t || t.aud !== env.GOOGLE_CLIENT_ID || !['accounts.google.com', 'https://accounts.google.com'].includes(t.iss) || String(t.email_verified) !== 'true' || Number(t.exp) * 1000 < Date.now()) {
      throw new Fail(401, 'Google orqali kiriş tasdiqlanmadi. Qayta urinib köring.');
    }
    const email = cleanEmail(t.email);
    let u = await env.DB.prepare('SELECT * FROM users WHERE google_sub = ?').bind(t.sub).first() || await byEmail(env, email);
    let isNew = false;
    if (!u) {
      isNew = true;
      await env.DB.prepare('INSERT INTO users (id, email, name, google_sub, created_at) VALUES (?,?,?,?,?)').bind(`u${randId(10)}`, email, String(t.name || '').slice(0, 80), t.sub, Date.now()).run();
    } else if (!u.google_sub) {
      await env.DB.prepare('UPDATE users SET google_sub = ? WHERE id = ?').bind(t.sub, u.id).run();
    }
    u = await env.DB.prepare('SELECT * FROM users WHERE google_sub = ?').bind(t.sub).first();
    return { token: await newSession(env, u.id), user: userOut(u), isNew };
  },
  async forgot(env, b) {
    const email = needEmail(b.email);
    const u = await byEmail(env, email);
    if (!u) throw new Fail(404, 'Bu email bilan hisob topilmadi.', { code: 'no_user', fieldErrors: { email: 'Hisob topilmadi.' } });
    await sendCode(env, email, 'reset');
    return { ok: true, email };
  },
  async reset(env, b) {
    const email = needEmail(b.email), pw = needPw(b.password);
    await takeCode(env, email, 'reset', b.code);
    const u = await byEmail(env, email);
    if (!u) throw new Fail(404, 'Hisob topilmadi.');
    await env.DB.prepare('UPDATE users SET pw = ?, fails = 0, lock_until = 0 WHERE id = ?').bind(await hashPw(pw), u.id).run();
    await env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(u.id).run(); // other devices sign in again
    return { token: await newSession(env, u.id), user: userOut(await byEmail(env, email)) };
  },
  async resend(env, b) {
    const email = needEmail(b.email), purpose = b.purpose === 'reset' ? 'reset' : 'register';
    const row = await env.DB.prepare('SELECT payload FROM codes WHERE email = ? AND purpose = ?').bind(email, purpose).first();
    if (!row && purpose === 'register') throw new Fail(400, 'Qaytadan röyxatdan ötiş formasini töldiring.');
    if (purpose === 'reset' && !(await byEmail(env, email))) throw new Fail(404, 'Hisob topilmadi.');
    await sendCode(env, email, purpose, row?.payload ?? null);
    return { ok: true };
  },
};

const AUTHED = {
  async me(env, _b, s) { return { user: userOut(s.user) }; },
  async delete(env, _b, s) {
    const id = s.user.id;
    await env.DB.batch([
      env.DB.prepare('DELETE FROM user_state WHERE user_id = ?').bind(id),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id),
      env.DB.prepare('DELETE FROM codes WHERE email = ?').bind(s.user.email),
      env.DB.prepare('DELETE FROM users WHERE id = ?').bind(id),
    ]);
    return { ok: true };
  },
  async logout(env, _b, s) { await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(s.tokenHash).run(); return { ok: true }; },
  async pull(env, _b, s) {
    const row = await env.DB.prepare('SELECT data, updated_at FROM user_state WHERE user_id = ?').bind(s.user.id).first();
    return { data: row ? JSON.parse(row.data) : null, updatedAt: row?.updated_at || 0 };
  },
  async push(env, b, s) {
    if (!b.data || typeof b.data !== 'object') throw new Fail(400, 'Ma’lumot yöq.');
    const row = await env.DB.prepare('SELECT data FROM user_state WHERE user_id = ?').bind(s.user.id).first();
    const merged = mergeState(b.data, row ? JSON.parse(row.data) : null);
    const text = JSON.stringify(merged);
    if (text.length > 1.9e6) throw new Fail(413, 'Ma’lumot juda katta.', { code: 'too_big' });
    const now = Date.now();
    await env.DB.prepare('INSERT INTO user_state (user_id, data, updated_at) VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at').bind(s.user.id, text, now).run();
    return { ok: true, updatedAt: now };
  },
};

const tries = new Map(); // per-IP limit for account calls (per Worker instance)
function limited(ip) {
  const now = Date.now();
  const list = (tries.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now); tries.set(ip, list);
  if (tries.size > 5000) tries.clear();
  return list.length > 40;
}

export async function accountRoute(req, env, url, reply) {
  const name = url.pathname.split('/')[2] || '';
  const fn = url.pathname.startsWith('/sync/') ? AUTHED[name] : (H[name] || AUTHED[name]);
  if (!fn || (url.pathname.startsWith('/sync/') && !['pull', 'push'].includes(name))) return reply(404, { message: 'Topilmadi.' });
  if (!env.DB) return reply(503, { message: 'Hisoblar bazasi ulanmagan.' });
  if (limited(req.headers.get('cf-connecting-ip') || 'x')) return reply(429, { message: 'Juda köp sörov. Bir daqiqadan söng urinib köring.' });
  let body = {};
  try { body = (await req.json()) || {}; } catch { /* empty body is fine for me/logout/pull */ }
  try {
    const out = AUTHED[name] && !H[name] ? await fn(env, body, await sessionUser(env, req)) : await fn(env, body);
    return reply(200, out);
  } catch (e) {
    if (e instanceof Fail) return reply(e.status, { message: e.message, ...e.extra });
    console.error('[account]', name, e.message);
    return reply(500, { message: 'Serverda xato. Birozdan söng qayta urinib köring.' });
  }
}
