import { h, icon, mount, toast } from '../ui.js?v=d8a2b594';
import { post, patch } from '../api.js?v=d8a2b594';
import { loadMe, state } from '../main.js?v=d8a2b594';
import { roleFields } from '../common.js?v=d8a2b594';

function layout(title, sub, form, which) {
  return h('div', { class: 'auth' },
    h('section', { class: 'auth-art', 'aria-hidden': 'true' },
      h('div', { class: 'row', style: { gap: '0' } }, h('img', { src: '/assets/imedu-mono-64.png', alt: '', width: 40, height: 40 }), h('img', { src: '/assets/imedu-wordmark.png?v=3', alt: '', style: { height: '26px', width: 'auto', marginLeft: '10px' } })),
      h('h1', {}, 'Şifokorlik sari', h('br'), 'işonçli qadam.'),
      h('p', { class: 'muted', style: { fontSize: '20px', margin: 0, maxWidth: '460px' } }, 'Tibbiyotni tuşunib örganing, bilimlaringizni mustahkamlang va kelajak kasbingizga tayyorlaning.'),
      h('div', { class: 'feat' },
        h('div', {}, h('span', { class: 'ic' }, icon('layers')), 'Tizimli tibbiy bilimlar'),
        h('div', {}, h('span', { class: 'ic' }, icon('target')), 'Testlar bilan mustahkamlaş'),
        h('div', {}, h('span', { class: 'ic' }, icon('sparkles')), 'AI yordamida örganiş')),
      h('img', { class: 'art', src: '/assets/topics/topic_03.webp', alt: '' })),
    h('main', { class: 'auth-form', id: 'main' },
      h('header', { class: 'auth-m-head', 'aria-hidden': 'true' },
        h('div', { class: 'amh-brand' }, h('img', { src: '/assets/imedu-mono-64.png', alt: '', width: 34, height: 34 }), h('img', { class: 'amh-word', src: '/assets/imedu-wordmark.png?v=3', alt: '' })),
        h('p', {}, 'Şifokorlik sari', h('br'), 'işonçli qadam'),
        h('img', { class: 'amh-art', src: '/assets/topics/topic_03.webp', alt: '' })),
      h('div', { class: 'box stack' },
        which ? h('nav', { class: 'seg full', 'aria-label': 'Kiriş yoki röyxatdan ötiş' }, h('a', { href: '/login', 'aria-current': which === 'login' ? 'page' : null }, 'Kiriş'), h('a', { href: '/register', 'aria-current': which === 'register' ? 'page' : null }, 'Röyxatdan ötiş'))
          : h('div', { class: 'row', style: { gap: '0' } }, h('img', { src: '/assets/imedu-mono-64.png', alt: '', width: 40, height: 40 }), h('img', { src: '/assets/imedu-wordmark.png?v=3', alt: 'iMedu', style: { height: '24px', width: 'auto', marginLeft: '10px' } })),
        h('h1', { style: { margin: '10px 0 0' } }, title), sub ? h('p', { class: 'muted', style: { margin: 0 } }, sub) : null, form)));
}

function field(name, label, attrs = {}) {
  const input = h('input', { id: `f-${name}`, name, ...attrs });
  const err = h('div', { class: 'err', id: `e-${name}`, role: 'alert' });
  input.setAttribute('aria-describedby', `e-${name}`);
  let box = input;
  if (attrs.type === 'password') {
    const eye = h('button', { type: 'button', class: 'pw-eye', 'aria-label': 'Parolni körsatiş', 'aria-pressed': 'false' }, icon('eyeOff'));
    eye.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.setAttribute('aria-pressed', String(show));
      eye.setAttribute('aria-label', show ? 'Parolni yaşiriş' : 'Parolni körsatiş');
      eye.replaceChildren(icon(show ? 'eye' : 'eyeOff'));
      const n = input.value.length; input.focus({ preventScroll: true }); try { input.setSelectionRange(n, n); } catch { /* ignore */ }
    });
    box = h('div', { class: 'pw-wrap' }, input, eye);
  }
  return { wrap: h('div', { class: 'field' }, h('label', { for: `f-${name}` }, label), box, err), input, err };
}

function bindForm(form, fields, submitBtn, action) {
  const general = h('div', { class: 'banner danger hidden', role: 'alert' });
  form.prepend(general);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    Object.values(fields).forEach((f) => { f.err.textContent = ''; f.input.removeAttribute('aria-invalid'); });
    general.classList.add('hidden');
    const label = submitBtn.textContent;
    submitBtn.disabled = true; submitBtn.textContent = 'Yuborilmoqda…';
    try { await action(Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, f.input.value]))); }
    catch (err) {
      if (err.fieldErrors) for (const [k, m] of Object.entries(err.fieldErrors)) if (fields[k]) { fields[k].err.textContent = m; fields[k].input.setAttribute('aria-invalid', 'true'); }
      general.textContent = err.message; general.classList.remove('hidden');
    } finally { submitBtn.disabled = false; submitBtn.textContent = label; }
  });
}

// ---- Google: the official "Sign in with Google" button (Google Identity Services)
const GOOGLE_ID = '998090848771-f8r3msok3dmsc43no3c3dlsbfehr26u6.apps.googleusercontent.com';
let gsi = null;
const loadGsi = () => (gsi ||= new Promise((ok, no) => {
  if (window.google?.accounts?.id) return ok();
  const sc = document.createElement('script');
  sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.onload = () => ok(); sc.onerror = () => { gsi = null; no(new Error('gsi')); };
  document.head.append(sc);
}));
function googleButton(done) {
  const box = h('div', { class: 'g-btn' }, h('div', { class: 'g-wait' }, 'Google yuklanmoqda…'));
  loadGsi().then(() => {
    window.google.accounts.id.initialize({ client_id: GOOGLE_ID, ux_mode: 'popup', auto_select: false, itp_support: true, use_fedcm_for_prompt: true,
      callback: async (r) => {
        box.classList.add('busy');
        try { await post('/api/auth/google', { credential: r.credential }); await done(); }
        catch (e) { toast(e.message || 'Google orqali kiriş bölmadi.'); }
        finally { box.classList.remove('busy'); }
      } });
    requestAnimationFrame(() => {
      box.replaceChildren();
      window.google.accounts.id.renderButton(box, { type: 'standard', theme: 'outline', size: 'large', shape: 'rectangular', text: 'continue_with', logo_alignment: 'center', locale: 'uz', width: Math.max(220, Math.min(400, Math.round(box.getBoundingClientRect().width || 320))) });
    });
  }).catch(() => box.replaceChildren(h('p', { class: 'small muted', style: { margin: 0, textAlign: 'center' } }, 'Google xizmati yuklanmadi. Email va parol bilan kiring.')));
  return box;
}
const orLine = () => h('div', { class: 'or-line' }, h('span', {}, 'yoki'));
const goNext = (query, navigate) => navigate(query?.next && query.next.startsWith('/') && !query.next.startsWith('//') ? query.next : '/dashboard', { replace: true });

// ---- the 6-digit code from the email (registration and password reset)
function codeStep({ el, email, purpose, query, navigate }) {
  const f = { code: field('code', 'Emailga kelgan 6 xonali kod', { inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: 7, required: true, placeholder: '••••••', class: 'code-in' }) };
  if (purpose === 'reset') f.password = field('password', 'Yangi parol (kamida 8 belgi)', { type: 'password', autocomplete: 'new-password', required: true, minlength: 8 });
  const btn = h('button', { class: 'btn primary block lg', type: 'submit' }, purpose === 'reset' ? 'Parolni saqlaş' : 'Tasdiqlaş');
  const again = h('button', { type: 'button', class: 'linkish' });
  let left = 60, timer = null;
  const tick = () => { again.disabled = left > 0; again.textContent = left > 0 ? `Kodni qayta yuboriş (${left})` : 'Kodni qayta yuboriş'; if (left-- <= 0) clearInterval(timer); };
  const start = (s = 60) => { left = s; clearInterval(timer); timer = setInterval(tick, 1000); tick(); };
  again.onclick = async () => {
    again.disabled = true;
    try { await post('/api/auth/resend', { email, purpose }); toast('Yangi kod yuborildi.'); start(); }
    catch (e) { toast(e.message); start(e.body?.wait || 0); }
  };
  f.code.input.addEventListener('input', () => { f.code.input.value = f.code.input.value.replace(/\D/g, '').slice(0, 6); if (f.code.input.value.length === 6 && purpose !== 'reset') form.requestSubmit(); });
  const form = h('form', { class: 'stack', novalidate: true },
    h('p', { class: 'code-note' }, 'Kod ', h('b', {}, email), ' manziliga yuborildi. Xat kelmasa, «Spam» papkasini ham tekşiring.'),
    ...Object.values(f).map((x) => x.wrap), btn,
    h('div', { class: 'row between code-links' }, again, h('a', { href: purpose === 'reset' ? '/forgot-password' : '/register', class: 'small' }, 'Boşqa email')));
  bindForm(form, f, btn, async (d) => {
    if (purpose === 'reset') await post('/api/auth/reset-password', { email, code: d.code, password: d.password });
    else await post('/api/auth/verify-code', { email, code: d.code });
    clearInterval(timer);
    await loadMe();
    if (purpose === 'reset') toast('Parol yangilandi.');
    goNext(query, navigate);
  });
  mount(el, layout(purpose === 'reset' ? 'Parolni tiklaş' : 'Emailni tasdiqlang', null, form));
  start();
  setTimeout(() => f.code.input.focus(), 50);
}

export function login({ el, query, navigate }) {
  const f = { email: field('email', 'Email', { type: 'email', autocomplete: 'username email', inputmode: 'email', required: true }), password: field('password', 'Parol', { type: 'password', autocomplete: 'current-password', required: true }) };
  const btn = h('button', { class: 'btn primary block lg', type: 'submit' }, 'Kiriş');
  const done = async () => { await loadMe(); goNext(query, navigate); };
  const form = h('form', { class: 'stack', novalidate: true }, f.email.wrap, f.password.wrap,
    h('div', { class: 'row between' }, h('a', { href: '/forgot-password', class: 'small' }, 'Parolni unutdingizmi?')), btn,
    orLine(), googleButton(done),
    h('p', { style: { textAlign: 'center', margin: 0 } }, 'Hisobingiz yöqmi? ', h('a', { href: '/register', style: { fontWeight: 800 } }, 'Röyxatdan ötiş')),
    h('p', { class: 'small muted', style: { textAlign: 'center', margin: 0 } }, h('a', { href: '/privacy' }, 'Maxfiylik siyosati')));
  bindForm(form, f, btn, async (d) => { await post('/api/auth/login', { email: d.email.trim(), password: d.password }); await done(); });
  mount(el, layout('Yana körişganimizdan xursandmiz', null, form, 'login'));
}

export function register({ el, query, navigate }) {
  const f = {
    name: field('name', 'Ism', { autocomplete: 'name', required: true }),
    email: field('email', 'Email', { type: 'email', autocomplete: 'username email', inputmode: 'email', required: true }),
    password: field('password', 'Parol (kamida 8 belgi)', { type: 'password', autocomplete: 'new-password', required: true, minlength: 8 }),
  };
  const btn = h('button', { class: 'btn primary block lg', type: 'submit' }, 'Davom etiş');
  const done = async () => { await loadMe(); goNext(query, navigate); };
  const form = h('form', { class: 'stack', novalidate: true }, f.name.wrap, f.email.wrap, f.password.wrap, btn,
    orLine(), googleButton(done),
    h('p', { class: 'small muted', style: { textAlign: 'center', margin: 0 } }, 'Davom etib, ', h('a', { href: '/privacy' }, 'maxfiylik siyosati'), 'ga rozilik bildirasiz.'));
  bindForm(form, f, btn, async (d) => {
    const email = d.email.trim();
    await post('/api/auth/register', { name: d.name.trim(), email, password: d.password });
    codeStep({ el, email: email.toLowerCase(), purpose: 'register', query, navigate });
  });
  mount(el, layout('Yangi hisob', 'Emailingizga 6 xonali kod yuboramiz.', form, 'register'));
}

export function forgot({ el, query, navigate }) {
  const f = { email: field('email', 'Email', { type: 'email', autocomplete: 'username email', inputmode: 'email', required: true }) };
  const btn = h('button', { class: 'btn primary block lg', type: 'submit' }, 'Kod yuboriş');
  const form = h('form', { class: 'stack', novalidate: true }, f.email.wrap, btn, h('a', { href: '/login', class: 'small' }, 'Kiriş sahifasiga qaytiş'));
  bindForm(form, f, btn, async (d) => {
    const email = d.email.trim().toLowerCase();
    await post('/api/auth/forgot-password', { email });
    codeStep({ el, email, purpose: 'reset', query, navigate });
  });
  mount(el, layout('Parolni tiklaş', 'Hisobingiz emailini kiriting, unga kod yuboramiz.', form));
}

export function reset({ el, navigate }) { navigate('/forgot-password', { replace: true }); void el; }

export async function verify({ el, query }) {
  const box = h('div', { class: 'stack' }, h('p', {}, 'Tekshirilmoqda…'));
  mount(el, layout('Emailni tasdiqlaş', null, box));
  try {
    await post('/api/auth/verify-email', { token: query.token || '' });
    await loadMe();
    mount(box, h('div', { class: 'banner ok' }, 'Email tasdiqlandi.'), h('a', { class: 'btn primary', href: state.me ? '/dashboard' : '/login' }, 'Davom etiş'));
  } catch (err) {
    mount(box, h('div', { class: 'banner danger' }, err.message), h('a', { class: 'btn', href: '/dashboard' }, 'Boş sahifa'));
  }
}

export function onboarding({ el, navigate }) {
  const p = state.me.profile;
  const name = h('input', { id: 'o-name', value: p.name || '', required: true, autocomplete: 'name' });
  const who = roleFields(p);
  const err = h('div', { class: 'banner danger hidden', role: 'alert' });
  const btn = h('button', { class: 'btn primary block', type: 'submit' }, 'Saqlaş va boşlaş');
  const fld = (id, label, input) => h('div', { class: 'field' }, h('label', { for: id }, label), input);
  const form = h('form', { class: 'stack', novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); err.classList.add('hidden');
    if (name.value.trim().length < 2) { err.textContent = 'Ismingizni kiriting.'; err.classList.remove('hidden'); name.focus(); return; }
    const whoV = who.collect(); if (!whoV) return;
    btn.disabled = true;
    try {
      await patch('/api/profile', { name: name.value.trim(), ...whoV, completeOnboarding: true });
      await loadMe();
      navigate('/dashboard', { replace: true });
    } catch (ex) { err.textContent = ex.fieldErrors ? Object.values(ex.fieldErrors).join(' ') : ex.message; err.classList.remove('hidden'); }
    finally { btn.disabled = false; }
  } }, err,
    fld('o-name', 'Ism', name), who.el,
    btn);
  mount(el, layout('Dastlabki sozlaş', 'Öqiş rejangizni moslaymiz.', form));
  void icon;
}

export function privacy({ el }) {
  const sec = (t, ...p) => h('section', { class: 'pv-sec' }, h('h2', {}, t), ...p.map((x) => h('p', {}, x)));
  mount(el, h('main', { class: 'privacy', id: 'main' },
    h('a', { class: 'pv-back', href: state.me ? '/settings' : '/register' }, icon('left', 'sm'), 'Orqaga'),
    h('h1', {}, 'Maxfiylik siyosati'),
    h('p', { class: 'muted' }, 'iMedu — tibbiyot talabalari uçun yaratilgan öquv ilovasi. Biz siz bilan birga örganiş yölini qulay va işonçli qilişni istaymiz, şuning uçun ma’lumotlaringizga xuddi özimiznikidek ehtiyotkorlik bilan qaraymiz.'),
    h('p', { class: 'muted' }, 'Bu sahifada qaysi ma’lumotlar saqlanişi, ular nima uçun kerakligi, qayerda turişi va qanday himoyalanişi oddiy tilda tuşuntirilgan. Biror savol tug‘ilsa, bemalol bizga murojaat qiliş mumkin.'),
    sec('Bizning asosiy tamoyillarimiz',
      'Faqat keragini saqlaymiz. Ilova işlaşi uçun zarur bölmagan narsalarni söramaymiz va yig‘maymiz.',
      'Ma’lumotlaringiz — sizniki. Ularni heç kimga sotmaymiz, reklama uçun işlatmaymiz va ruxsatingizsiz boşqalarga bermaymiz.',
      'Hammasi ochiq. Nimani, nima uçun va qayerda saqlayotganimizni şu sahifada yaşirmasdan aytamiz.',
      'Nazorat sizda. Istalgan vaqtda ma’lumotlaringizni özgartirişingiz yoki hisobingizni butunlay öçirişingiz mumkin.'),
    sec('Qaysi ma’lumotlar saqlanadi',
      'Hisob: ismingiz va email manzilingiz. Parolingiz esa heç kim — hatto biz ham — köra olmaydigan maxsus şifrlangan körinişda saqlanadi. Google orqali kirsangiz, Google’dan faqat ismingiz va emailingiz olinadi; Google hisobingizdagi boşqa narsalarga kirmaymiz.',
      'Profil: yönalişingiz, universitet, kurs va ta’lim yönalişi — özingiz kiritgan bölsangiz. Profil rasmini qöysangiz, u faqat profilingizda körinadi va boşqa maqsadda işlatilmaydi.',
      'Öqiş jarayoni: öqilgan bölimlar, test natijalari, saqlanganlar, eslatmalar, öqiş vaqti va Doktor AI bilan suhbatlar. Ular hisobingizda saqlanadi — şuning uçun telefondan ham, kompyuterdan ham kirsangiz, hammasi joyida turadi.',
      'Qurilmangizda: ilova tez va qulay işlaşi uçun ba’zi ma’lumotlarning nusxasi brauzeringizda ham saqlanadi. Hisobdan çiqsangiz, ular şu qurilmadan tozalanadi.'),
    sec('Ma’lumotlar nima uçun kerak',
      'Faqat ilova siz uçun qulay işlaşi uçun: hisobingizga xavfsiz kiriş, natijalaringiz va öqiş ritmingizni körsatiş, qaysi mavzularni takrorlaş kerakligini eslatiş hamda qurilmalaringiz orasida sinxronlaş.',
      'Ilovani yaxşilaş uçun esa faqat umumiy, heç kimni aniqlab bölmaydigan sonlardan foydalanamiz — masalan, bugun neçça kişi kirgani yoki öqiş vaqti qançaligi.'),
    sec('Qayerda saqlanadi va kimlar yordam beradi',
      'Ma’lumotlar dunyodagi eng işonçli xizmatlardan biri — Cloudflare’ning Yevropadagi xavfsiz serverlarida saqlanadi. Ilova işlaşi uçun bir neçta taniqli xizmatlar ham yordam beradi:',
      'Tasdiqlaş kodlari: emailingizga kodni Resend xizmati yetkazadi. Unga faqat email manzilingiz va kodning özi beriladi.',
      'Doktor AI: sizga javob tayyorlaş uçun savolingiz (va yuklagan faylingiz) Google’ning Gemini xizmatiga yuboriladi. Ismingiz yoki emailingiz unga qöşib yuborilmaydi. Şunday bölsa ham, Doktor AI’ga şaxsiy ma’lumotlaringizni (telefon, manzil, hujjatlar) yozmasligingizni tavsiya qilamiz.',
      'Google orqali kiriş: bu tugmani tanlasangiz, kiriş jarayonini Google xavfsiz tarzda amalga oşiradi.',
      'Foydalaniş statistikasi: Cloudflare Web Analytics faqat umumiy sonlarni hisoblaydi — cookie’siz va heç kimni aniqlamasdan.'),
    sec('Ma’lumotlaringiz qanday himoyalanadi',
      'Siz va ilova orasidagi barça aloqa HTTPS orqali şifrlanadi — uni yöl-yölakay heç kim öqiy olmaydi.',
      'Parollar qaytarib bölmaydigan usulda şifrlanadi, kiriş kodlari esa qisqa muddat amal qiladi va bir neçta xato urinişdan söng bekor böladi.',
      'Parolni taxmin qilib kirişga urinişlar avtomatik töxtatiladi, uzoq vaqt foydalanilmagan kiriş seanslari esa özi tugaydi.',
      'Ma’lumotlarga faqat ilova işlaşi uçun kerak bölgan holatlardagina murojaat qilinadi.'),
    sec('Sizning huquqlaringiz',
      'Istalgan vaqtda profilingizni Sozlamalar bölimida köriş va özgartiriş mumkin.',
      'Eslatmalar, saqlanganlar va suhbatlarni özingiz xohlagança öçirişingiz mumkin.',
      'Ma’lumotlaringiz haqida savol yoki istagingiz bölsa, bizga murojaat qilsangiz, imkon qadar tez yordam beramiz.'),
    sec('Hisobni öçiriş',
      'Hisobingiz doim özingizning nazoratingizda: Sozlamalar → «Hisobni öçiriş» orqali uni va undagi barça ma’lumotlarni istalgan vaqtda butunlay öçirişingiz mumkin. Öçirilgan ma’lumotlar xavfsizlik uçun saqlanadigan zaxira nusxalardan ham qisqa vaqt içida özi yöqoladi.'),
    sec('Siyosatdagi özgarişlar',
      'Ilova rivojlangani sari bu sahifa ham yangilanib borişi mumkin. Muhim özgarişlar bölsa, bu haqda ilovada oldindan xabar beramiz.',
      'iMedu’dan foydalanayotganingiz va bizga işonç bildirganingiz uçun rahmat!'),
    h('p', { class: 'small muted' }, 'Oxirgi yangilaniş: 2026-yil 28-dekabr.')));
}
