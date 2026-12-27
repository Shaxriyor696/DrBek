import { h, icon, mount, toast, confirmBox } from '../ui.js?v=c3d9a217';
import { get, patch, post } from '../api.js?v=c3d9a217';
import { loadMe, logout, navigate, state } from '../main.js?v=c3d9a217';
import { READER_BGS, ROLES, courseText, getReaderBg, readerBgSwatches, roleFields } from '../common.js?v=c3d9a217';

const TZS = ['Asia/Tashkent', 'Asia/Samarkand', 'Asia/Almaty', 'Asia/Bishkek', 'Asia/Dushanbe', 'Europe/Moscow', 'Europe/Istanbul', 'UTC'];
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v === '1'; } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* */ } };

export function settings({ el, state }) {
  const p = state.me.profile;
  let tab = 'profile';
  const save = async (body, msg = 'Saqlandi.') => { try { await patch('/api/profile', body); await loadMe(); toast(msg); return true; } catch (e) { toast(e.fieldErrors ? Object.values(e.fieldErrors).join(' ') : e.message); return false; } };

  // ---------- left: profile form
  const name = h('input', { id: 's-name', value: p.name || '', autocomplete: 'name', required: true });
  const email = h('input', { id: 's-email', value: state.me.email, readonly: true, title: 'Email hozirça özgartirilmaydi' });
  const who = roleFields(p);
  let lang = p.studyLang || 'uz';
  const langBtns = [['uz', 'Özbekça'], ['ru', 'Русский'], ['en', 'English']].map(([v, l]) => h('button', { type: 'button', 'aria-pressed': String(v === lang), onclick: () => { lang = v; langBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(['uz', 'ru', 'en'][i] === v))); } }, l));
  // avatar: own photo if chosen, else the first letter of the name
  const letter = () => (name.value.trim() || p.name || state.me.email).slice(0, 1).toUpperCase();
  let photo = p.avatar || '';
  const face = h('span', { class: 'avatar pf-av' });
  const drawFace = () => {
    face.replaceChildren(photo ? h('img', { src: photo, alt: '' }) : letter());
    document.querySelectorAll('.profile-chip .avatar, .user-btn .ini').forEach((s) => s.replaceChildren(photo ? h('img', { src: photo, alt: '' }) : letter()));
  };
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async () => {
    const f = file.files[0]; file.value = ''; if (!f) return;
    try { const url = await squareImage(f, 192); if (await save({ avatar: url }, 'Rasm saqlandi.')) { photo = url; drawFace(); drawAvBtns(); } } catch { toast('Bu rasmni öqib bölmadi. Boşqa rasm tanlang.'); }
  } });
  const avBtns = h('div', { class: 'pf-av-btns' });
  const drawAvBtns = () => mount(avBtns,
    h('button', { type: 'button', class: 'btn small', onclick: () => file.click() }, icon('camera', 'sm'), photo ? 'Almaştiriş' : 'Rasm qöyiş'),
    photo ? h('button', { type: 'button', class: 'btn small ghost', onclick: async () => { if (await save({ avatar: '' }, 'Rasm olib taşlandi.')) { photo = ''; drawFace(); drawAvBtns(); } } }, 'Olib taşlaş') : null);
  drawFace(); drawAvBtns();
  name.addEventListener('input', () => { if (!photo) drawFace(); });
  const cam = h('button', { type: 'button', class: 'pf-cam', 'aria-label': 'Profil rasmini tanlaş', title: 'Rasm tanlaş', onclick: () => file.click() }, icon('camera', 'sm'));
  const avPhoto = h('div', { class: 'pf-photo' }, h('span', { class: 'muted small grow' }, 'Profil rasmi'), avBtns);
  const row = (ic, label, id, input, req) => h('div', { class: 'form-row' }, h('label', { for: id }, icon(ic), h('span', {}, label, req ? h('span', { style: { color: 'var(--danger)' } }, ' *') : null)), input);
  const profileForm = h('form', { class: 'stack', style: { gap: '4px' }, novalidate: true, onsubmit: async (e) => {
    e.preventDefault();
    if (name.value.trim().length < 2) { toast('Ismingizni kiriting.'); name.focus(); return; }
    const whoV = who.collect(); if (!whoV) { toast('Maydonlarni tekşiring.'); return; }
    if (await save({ name: name.value.trim(), ...whoV, studyLang: lang }, 'Profil saqlandi.')) settings({ el, state });
  } },
    h('div', { class: 'pf-form-head' }, h('button', { type: 'button', class: 'icon-btn pf-back', 'aria-label': 'Orqaga', onclick: () => { editing = false; drawTab(); } }, icon('right')), h('h2', {}, 'Profilni tahrirlaş')),
    avPhoto,
    row('user', 'Ism', 's-name', name, true),
    row('mail', 'Email', 's-email', email, true),
    who.el,
    h('div', { class: 'form-row' }, h('span', { class: 'l' }, icon('globe'), h('span', {}, 'Öqiş tili', h('span', { style: { color: 'var(--danger)' } }, ' *'))), h('div', { class: 'lang-opts', role: 'group', 'aria-label': 'Öqiş tili' }, langBtns)),
    h('div', { class: 'grid g2', style: { marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border)' } },
      h('button', { type: 'submit', class: 'btn primary' }, icon('check'), 'Özgarişlarni saqlaş'),
      h('button', { type: 'button', class: 'btn', onclick: () => { settings({ el, state }); } }, 'Bekor qiliş')));

  // ---------- profile card (view mode): who the user is + a few numbers; "Tahrirlaş" opens the form
  let editing = false;
  const roleName = ROLES.find(([v]) => v === p.role)?.[1] || '';
  const meta = (ic, t) => (t ? h('li', {}, icon(ic, 'sm'), h('span', {}, t)) : null);
  const stat = (ic, label) => { const v = h('b', {}, '…'); return { v, el: h('div', { class: 'pf-stat' }, h('span', { class: 'pf-stat-ic' }, icon(ic, 'sm')), h('div', {}, h('span', {}, label), v)) }; };
  const sTime = stat('clock', 'Umumiy öqiş'); const sLes = stat('layers', 'Öqilgan bölim'); const sAcc = stat('target', 'Test aniqligi'); const sStreak = stat('flame', 'Ketma-ket');
  get('/api/dashboard').then(({ stats: st }) => {
    const m = Math.round(st.totalMinutes || 0);
    sTime.v.textContent = m >= 60 ? `${Math.floor(m / 60)} soat ${m % 60} daq` : `${m} daq`;
    sLes.v.textContent = `${st.lessonsRead} / ${st.lessonsTotal}`;
    sAcc.v.textContent = st.accuracy === null || st.accuracy === undefined ? '—' : `${st.accuracy}%`;
    sStreak.v.textContent = `${st.streak || 0} kun`;
  }).catch(() => { [sTime, sLes, sAcc, sStreak].forEach((x) => { x.v.textContent = '—'; }); });
  const viewCard = h('div', { class: 'pf-view' },
    h('div', { class: 'pf-top' },
      h('div', { class: 'pf-av-wrap' }, face, cam),
      h('div', { class: 'pf-id' }, h('h2', {}, p.name || 'Profil'), h('span', { class: 'muted' }, state.me.email))),
    h('ul', { class: 'pf-meta' },
      meta('cap', p.role === 'student' ? [roleName, courseText(p.course)].filter(Boolean).join(' · ') : roleName),
      meta('steth', p.role === 'student' ? p.direction : ''),
      meta('home', p.role === 'student' ? p.university : ''),
      meta('globe', { uz: 'Özbekça', ru: 'Русский', en: 'English' }[p.studyLang || 'uz'])),
    h('button', { type: 'button', class: 'btn pf-edit', onclick: () => { editing = true; drawTab(); } }, icon('edit', 'sm'), 'Profilni tahrirlaş'),
    h('div', { class: 'pf-stats' }, sTime.el, sLes.el, sAcc.el, sStreak.el));

  const fontPrev = h('p', { class: 'prose', style: { margin: 0, fontSize: `${p.readerFont || 18}px` } }, 'Yurak sikli — yurakning bir urişidan keyingi urişigaça bölgan jarayonlar ketma-ketligi.');
  const bgPrev = h('div', { class: 'card pad prose', style: { margin: 0, maxWidth: 'none', fontSize: '17px', background: READER_BGS.find((b) => b.id === getReaderBg()).color } }, 'Yurak qonni öpkaga va tananing qolgan qismlariga haydaydi.');
  const readingTab = h('div', { class: 'stack' }, h('h2', { style: { margin: 0, fontSize: '26px' } }, 'Öqiş sozlamalari'),
    h('p', { class: 'muted', style: { margin: 0 } }, 'Şrift ölçami barça darslarda qöllanadi; darsdagi A− / A+ tugmalari ham şu sozlamani özgartiradi.'),
    h('div', { class: 'card pad', style: { background: '#F6F9FC' } }, fontPrev),
    h('h3', { style: { margin: '6px 0 0' } }, 'Öqiş foni'),
    h('p', { class: 'muted', style: { margin: 0 } }, 'Darslardagi matn orqasidagi rangni tanlang. Darsdagi doiraçali tugma ham şu sozlamani özgartiradi.'),
    bgPrev,
    readerBgSwatches((id) => { bgPrev.style.background = READER_BGS.find((b) => b.id === id).color; toast(`Fon: ${READER_BGS.find((b) => b.id === id).name}`); }),
    h('p', { class: 'small muted', style: { margin: 0 } }, 'Oxirgi öqilgan joy avtomatik eslab qolinadi. Faqat faol öqiş vaqti statistikaga yoziladi.'));
  const toggle = (key, def, title, text, ic) => {
    let on = lsGet(key, def);
    const sw = h('button', { type: 'button', class: 'switch', role: 'switch', 'aria-checked': String(on), 'aria-label': title, onclick: () => { on = !on; lsSet(key, on); sw.setAttribute('aria-checked', String(on)); } });
    return h('div', { class: 'row', style: { flexWrap: 'nowrap', padding: '10px 0', borderTop: '1px solid #E9EFF7' } }, h('span', { style: { color: 'var(--primary)' } }, icon(ic)), h('div', { class: 'grow' }, h('b', {}, title), h('div', { class: 'small muted' }, text)), sw);
  };
  const notifTab = h('div', { class: 'stack' }, h('h2', { style: { margin: 0, fontSize: '26px' } }, 'Bildirişnomalar'),
    toggle('ds-n-daily', true, 'Kunlik eslatma', 'Tanlagan vaqtda öqiş eslatmasini yuboriş.', 'calendar'),
    toggle('ds-n-review', true, 'Takrorlaş tavsiyasi', 'Örgangan mavzularni takrorlaş haqida eslatiş.', 'refresh'),
    h('p', { class: 'xs muted', style: { margin: 0 } }, 'Eslatmalar email orqali yuboriladi — SMTP hali ulanmagan, şuning uçun tanlov hozirça şu brauzerda saqlanadi.'));

  const left = h('section', { class: 'card pad' });
  const tabsDef = [['profile', 'Profil', 'user'], ['reading', 'Öqiş', 'book'], ['notif', 'Bildirişnomalar', 'bell']];
  const tabBtns = tabsDef.map(([k, l, ic]) => h('button', { type: 'button', role: 'tab', onclick: () => { tab = k; editing = false; drawTab(); } }, icon(ic, 'sm'), l));
  const drawTab = () => {
    tabBtns.forEach((b, i) => b.setAttribute('aria-selected', String(tabsDef[i][0] === tab)));
    mount(left, tab === 'profile' ? (editing ? profileForm : viewCard) : tab === 'reading' ? readingTab : notifTab);
  };

  // ---------- right column
  let goal = p.dailyGoalMin || 30;
  const goalBtns = [15, 30, 45].map((g) => h('button', { type: 'button', 'aria-pressed': String(g === goal), onclick: async () => { if (await save({ dailyGoalMin: g }, `Kunlik maqsad: ${g} daqiqa.`)) { goal = g; goalBtns.forEach((b, i) => b.setAttribute('aria-pressed', String([15, 30, 45][i] === g))); } } }, `${g} daq`));
  const tz = h('select', { 'aria-label': 'Vaqt zonasi', style: { width: '100%', minHeight: '48px', padding: '0 12px', border: '1px solid #CCDAEB', borderRadius: '12px', background: '#fff' }, onchange: (e) => save({ timezone: e.target.value }, 'Vaqt zonasi saqlandi.') },
    [...new Set([p.timezone || 'Asia/Tashkent', ...TZS])].map((z) => h('option', { value: z, selected: (p.timezone || 'Asia/Tashkent') === z }, z)));
  let ft;
  const font = h('input', { type: 'range', min: 15, max: 24, step: 1, value: p.readerFont || 18, 'aria-label': 'Öqiş şrift ölçami', class: 'grow', style: { accentColor: 'var(--primary)' }, oninput: (e) => { fontPrev.style.fontSize = `${e.target.value}px`; clearTimeout(ft); ft = setTimeout(() => save({ readerFont: Number(e.target.value) }, `Şrift: ${e.target.value}px`), 500); } });
  const card = (ic, title, sub, ...body) => h('section', { class: 'card pad set-card stack', style: { gap: '12px' } }, h('div', {}, h('h3', {}, icon(ic), title), sub ? h('p', { class: 'small muted', style: { margin: '2px 0 0 40px' } }, sub) : null), ...body);
  const right = h('div', { class: 'stack', style: { gap: '16px' } },
    card('target', 'Kunlik maqsad', 'Har kuni neçça daqiqa öqişni rejalaştiryapsiz?', h('div', { class: 'goal-opts' }, goalBtns)),
    card('globe', 'Vaqt zonasi', 'Eslatma va öqiş statistikasi uçun.', tz),
    card('type', 'Öqiş şrift ölçami', 'Matnni öqiş uçun qulay hajmni tanlang.', h('div', { class: 'row', style: { flexWrap: 'nowrap' } }, h('b', {}, 'A−'), font, h('b', { style: { fontSize: '20px' } }, 'A+'))),
    card('bell', 'Bildirişnoma sozlamalari', 'Öqişni muntazam qilişda yordam beradi.',
      toggle('ds-n-daily', true, 'Kunlik eslatma', 'Tanlagan vaqtda öqiş eslatmasi.', 'calendar'),
      toggle('ds-n-review', true, 'Takrorlaş tavsiyasi', 'Takrorlaş haqida eslatiş.', 'refresh')),
    card('shield', 'Xavfsizlik', 'Hisobingiz xavfsizligi va kiriş boşqaruvi.',
      h('a', { class: 'link-row', href: '/forgot-password' }, icon('lock'), h('span', { class: 'grow' }, 'Parolni özgartiriş'), icon('right')),
      h('button', { type: 'button', class: 'link-row danger', onclick: () => logout() }, icon('logout'), h('span', { class: 'grow', style: { textAlign: 'left' } }, 'Hisobdan çiqiş'), icon('right')),
      h('button', { type: 'button', class: 'link-row danger', onclick: () => deleteAccount() }, icon('trash'), h('span', { class: 'grow', style: { textAlign: 'left' } }, 'Hisobni öçiriş'), icon('right'))));

  mount(el,
    h('h1', { style: { margin: 0 } }, 'Profil va öqiş sozlamalari'),
    h('p', { class: 'sub', style: { marginTop: '4px' } }, 'Şaxsiy ma’lumotlaringiz, öqiş afzalliklari va bildirişnoma sozlamalarini boşqaring.'),
    h('div', { class: 'set-layout' },
      h('div', { class: 'stack', style: { gap: '14px' } }, h('div', { class: 'set-tabs', role: 'tablist' }, tabBtns), left),
      right), file);
  drawTab();
}

async function deleteAccount() {
  if (!(await confirmBox('Hisobni öçiriş', 'Hisobingiz va undagi barça ma’lumotlar (natijalar, eslatmalar, suhbatlar) butunlay öçiriladi. Buni qaytarib bölmaydi.', 'Öçiriş', true))) return;
  try { await post('/api/auth/delete'); } catch (e) { toast(e.message); return; }
  state.me = null;
  toast('Hisob öçirildi.');
  navigate('/register', { replace: true });
}

// crop the picture to a centred square and shrink it to a small JPEG data URL (a few KB)
function squareImage(file, size) {
  return new Promise((resolve, reject) => {
    const img = new Image(); const src = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(img.naturalWidth, img.naturalHeight); if (!s) { reject(new Error('empty')); return; }
      const c = document.createElement('canvas'); c.width = size; c.height = size;
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
      x.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(src); resolve(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(src); reject(new Error('bad image')); };
    img.src = src;
  });
}
