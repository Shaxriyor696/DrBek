// Shared client helpers: bookmark toggling, figure lightbox, status badges.
import { h, icon, inline, toast } from './ui.js?v=f1a8c3d5';
import { get, post, del } from './api.js?v=f1a8c3d5';
import { UNIVERSITIES, DIRECTIONS, COURSE_HINTS, suggest, norm, checkUniversity, checkCourse, checkDirection } from './edu-check.js?v=f1a8c3d5';

// Toggle a bookmark. POST is idempotent (returns the existing one), so removal = POST then DELETE.
export async function toggleBookmark(btn, { targetType, targetId, title, snippet, meta }, saved) {
  btn.disabled = true;
  try {
    const r = await post('/api/bookmarks', { targetType, targetId, title, snippet, meta });
    if (saved) {
      await del(`/api/bookmarks/${r.bookmark.id}`);
      setBookmarkBtn(btn, false);
      toast('Saqlanganlardan olib taşlandi.', { action: 'Qaytariş', onAction: async () => { await post(`/api/bookmarks/${r.bookmark.id}/restore`); setBookmarkBtn(btn, true); } });
      return false;
    }
    setBookmarkBtn(btn, true);
    toast('Saqlanganlarga qöşildi.');
    return true;
  } catch (err) { toast(err.message); return saved; } finally { btn.disabled = false; }
}
export function setBookmarkBtn(btn, on) {
  btn.setAttribute('aria-pressed', String(on));
  btn.replaceChildren(icon(on ? 'bookmarkFill' : 'bookmark'));
  btn.title = on ? 'Saqlangan (olib taşlaş)' : 'Saqlaş';
  btn.setAttribute('aria-label', btn.title);
}
export function bookmarkButton(target, saved, extraClass = '') {
  let on = !!saved;
  const btn = h('button', { type: 'button', class: `icon-btn ${extraClass}` });
  setBookmarkBtn(btn, on);
  btn.addEventListener('click', async (e) => { e.preventDefault(); e.stopPropagation(); on = await toggleBookmark(btn, target, on); });
  return btn;
}

export const STATUS_LABEL = { published: 'Tasdiqlangan', in_review: 'Tekşiruvda', draft: 'Qoralama', archived: 'Arxiv', needs_review: 'Tekşirilişi kerak', approved: 'Tasdiqlangan', rejected: 'Rad etilgan', not_found: 'Topilmadi' };
export function statusBadge(s) {
  const cls = s === 'published' || s === 'approved' ? 'ok' : s === 'archived' || s === 'rejected' ? 'gray' : 'warn';
  return h('span', { class: `badge ${cls}` }, STATUS_LABEL[s] || s);
}

// Book figure lightbox: zoom (buttons, wheel, pinch), caption, source page.
export async function openFigure(imageIdOrFigure, { onSave, onNote } = {}) {
  let f = imageIdOrFigure;
  if (typeof f === 'string') {
    try { f = (await get(`/api/figures/${encodeURIComponent(f)}`)).figure; } catch (err) { toast(err.message); return; }
  }
  let scale = 1;
  const img = f.url ? h('img', { src: f.url, alt: f.altTextUz || f.originalCaption || f.figureNumber, draggable: 'false' }) : null;
  const stage = h('div', { class: 'lb-stage' }, img || h('div', { class: 'empty' }, icon('image'), h('p', {}, 'Rasm hali kesib olinmagan. Kitob sahifasini oçing.')));
  const apply = () => { if (img) img.style.transform = `scale(${scale})`; zl.textContent = `${Math.round(scale * 100)}%`; };
  const zl = h('span', { class: 'small', 'aria-live': 'polite' }, '100%');
  const zoom = (d) => { scale = Math.min(4, Math.max(0.5, +(scale + d).toFixed(2))); apply(); };
  stage.addEventListener('wheel', (e) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(e.deltaY < 0 ? 0.2 : -0.2); } }, { passive: false });
  let pinch = null;
  stage.addEventListener('touchstart', (e) => { if (e.touches.length === 2) pinch = { d: dist(e.touches), s: scale }; }, { passive: true });
  stage.addEventListener('touchmove', (e) => { if (pinch && e.touches.length === 2) { scale = Math.min(4, Math.max(0.5, pinch.s * (dist(e.touches) / pinch.d))); apply(); } }, { passive: true });
  stage.addEventListener('touchend', () => { pinch = null; });
  const pdfHref = `/source-pdf/${f.bookEditionId || 'guyton-hall-14'}#page=${f.pdfPage}`;
  const prev = document.activeElement;
  const close = () => { box.remove(); document.removeEventListener('keydown', onKey); prev?.focus?.(); };
  const onKey = (e) => { if (e.key === 'Escape') close(); if (e.key === '+' || e.key === '=') zoom(0.25); if (e.key === '-') zoom(-0.25); };
  const closeBtn = h('button', { type: 'button', class: 'icon-btn', onclick: close, 'aria-label': 'Yopiş' }, icon('x'));
  const box = h('div', { class: 'lightbox', role: 'dialog', 'aria-modal': 'true', 'aria-label': figLabel(f) },
    h('div', { class: 'lb-top' },
      h('b', { class: 'grow' }, figLabel(f)),
      h('button', { type: 'button', class: 'icon-btn', onclick: () => zoom(-0.25), 'aria-label': 'Kiçiklaştiriş' }, icon('zoomOut')), zl,
      h('button', { type: 'button', class: 'icon-btn', onclick: () => zoom(0.25), 'aria-label': 'Kattalaştiriş' }, icon('zoomIn')),
      h('button', { type: 'button', class: 'btn small', onclick: () => { scale = 1; apply(); } }, '100%'),
      onSave ? h('button', { type: 'button', class: 'btn small', onclick: () => onSave(f) }, icon('bookmark'), 'Saqlaş') : null,
      onNote ? h('button', { type: 'button', class: 'btn small', onclick: () => { close(); onNote(f); } }, icon('note'), 'Qayd') : null,
      window.DS_DEMO || f.bookEditionId === 'imedu' ? null : h('a', { class: 'btn small', href: pdfHref, target: '_blank', rel: 'noopener' }, icon('external'), 'Kitobdagi sahifani oçiş'),
      closeBtn),
    stage,
    h('div', { class: 'lb-cap' },
      h('p', { style: { margin: '0 0 6px' } }, h('b', {}, `${f.figureNumber}. `), (f.originalCaption || '').replace(/^(Figure|Table)\s*\d+-\d+\.?\s*/, '')),
      f.captionUz ? h('p', { style: { margin: '0 0 6px' } }, inline(f.captionUz)) : null,
      f.bookEditionId === 'imedu' ? null : h('div', { class: 'row xs', style: { flexWrap: 'wrap', gap: '8px' } },
        h('span', {}, `Manba: Guyton & Hall, 14-naşr · kitob sahifasi ${f.printedPageLabel ?? '—'} (PDF ${f.pdfPage})`),
        statusBadge(f.reviewStatus),
        f.cropMethod === 'full_page_fallback' || !f.cropMethod ? h('span', { class: 'badge warn' }, 'Qölda kesiş kerak') : null)));
  document.body.appendChild(box);
  document.addEventListener('keydown', onKey);
  closeBtn.focus();
}
export const figLabel = (f) => (f.figureNumber || '').replace(/^Figure/, 'Rasm').replace(/^Table/, 'Jadval');
const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

export function figureBlock(f, onOpen) {
  if (!f) return null;
  const own = f.bookEditionId === 'imedu';
  const tall = own && f.dimensions && f.dimensions[1] > 1.3 * f.dimensions[0];
  return h('figure', { class: own ? (tall ? 'book-fig own tall' : 'book-fig own') : 'book-fig', id: `fig-${f.imageId}` },
    h('button', { type: 'button', class: 'fig-btn', onclick: () => onOpen(f), 'aria-label': `${figLabel(f)} — kattalaştiriş` },
      f.url ? h('img', { src: f.url, alt: f.altTextUz || f.originalCaption || figLabel(f), loading: 'lazy', width: f.dimensions?.[0], height: f.dimensions?.[1] }) : h('div', { class: 'empty small' }, icon('image'), 'Rasm kesib olinmagan — kitob sahifasini oçing')),
    h('figcaption', {}, h('b', {}, `${figLabel(f)}. `), f.captionUz ? inline(f.captionUz) : (f.originalCaption || '').replace(/^(Figure|Table)\s*\d+-\d+\.?\s*/, ''),
      own ? null : h('span', { class: 'xs muted', style: { display: 'block' } }, `Kitob, ${f.printedPageLabel ?? '—'}-bet · `, f.reviewStatus === 'approved' ? 'tasdiqlangan' : 'tekşirilişi kerak')));
}

// ---------------------------------------------------------------- reading background
export const READER_BGS = [
  { id: 'white', name: 'Oq', color: '#FFFFFF' },
  { id: 'bej', name: 'Och bej', color: '#EFE8DC' },
  { id: 'pushti', name: 'Och pushti-kulrang', color: '#F5EEF0' },
  { id: 'sepia', name: 'Yumşoq sepiya', color: '#F2E7D5' },
];
export function getReaderBg() {
  try { const v = localStorage.getItem('ds-reader-bg'); return READER_BGS.some((b) => b.id === v) ? v : 'white'; } catch { return 'white'; }
}
export function setReaderBg(id) {
  try { localStorage.setItem('ds-reader-bg', id); } catch { /* */ }
}
export function applyReaderBg(el, id = getReaderBg()) {
  if (id === 'white') el.removeAttribute('data-bg'); else el.setAttribute('data-bg', id);
}
// Row of round colour swatches; onPick(id) is called after the choice is saved.
export function readerBgSwatches(onPick) {
  let cur = getReaderBg();
  const btns = READER_BGS.map((b) => h('button', {
    type: 'button', class: 'bg-swatch', title: b.name, 'aria-label': `Fon: ${b.name}`, 'aria-pressed': String(b.id === cur),
    style: { background: b.color },
    onclick: () => { cur = b.id; setReaderBg(cur); btns.forEach((x, i) => x.setAttribute('aria-pressed', String(READER_BGS[i].id === cur))); onPick?.(cur); },
  }));
  return h('div', { class: 'bg-swatches', role: 'group', 'aria-label': 'Öqiş foni' }, btns);
}

// Profile "Yönalişingiz": Talaba / Öqituvçi / Şifokor / Boşqa. Only a student is asked for
// university, course and direction: typed with suggestions, and checked (edu-check.js).
export const ROLES = [['student', 'Talaba'], ['teacher', 'Öqituvçi'], ['doctor', 'Şifokor'], ['other', 'Boşqa']];
export const courseText = (c) => { const t = String(c ?? '').trim(); return !t ? '' : /^\d+$/.test(t) ? `${t}-kurs` : t; };
export function profileSub(p) {
  if (!p) return '';
  const r = ROLES.find(([v]) => v === p.role);
  if (p.role === 'student') return [courseText(p.course), p.direction].filter(Boolean).join(' · ') || 'Talaba';
  return r ? r[1] : '';
}
// Text input with a suggestion list under it and its own error line.
function pickField(id, label, { value = '', placeholder, list, check }) {
  const input = h('input', { id, value, placeholder, autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false', maxlength: 120, 'aria-autocomplete': 'list', 'aria-controls': `${id}-sug` });
  const sug = h('ul', { class: 'pk-sug', id: `${id}-sug`, role: 'listbox', hidden: true });
  const err = h('div', { class: 'pk-err', role: 'alert', hidden: true });
  let inList = false; // finger/mouse is on the list (scrolling it): don't close or check yet
  const vv = window.visualViewport;
  // fit the list into the part of the screen the phone keyboard leaves free: below the field
  // if there is room, otherwise above it
  const place = () => {
    if (sug.hidden) return;
    const r = input.getBoundingClientRect();
    const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    const top = (vv ? vv.offsetTop : 0) + 64; // under the sticky top bar
    const below = bottom - r.bottom - 10; const above = r.top - top - 10;
    const up = below < 170 && above > below;
    sug.classList.toggle('up', up);
    sug.style.maxHeight = `${Math.max(110, Math.min(260, up ? above : below))}px`;
  };
  // after the keyboard opens, lift the field towards the top so the list has room under it
  const lift = () => setTimeout(() => {
    if (document.activeElement !== input) return;
    const r = input.getBoundingClientRect();
    const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    if (bottom - r.bottom < 230) window.scrollBy({ top: r.top - (vv ? vv.offsetTop : 0) - 84, behavior: 'smooth' });
    setTimeout(place, 320);
  }, 320);
  const onVV = () => place();
  const close = () => { sug.hidden = true; inList = false; document.removeEventListener('pointerdown', outside, true); vv?.removeEventListener('resize', onVV); document.body.classList.remove('pk-open'); };
  const outside = (e) => { if (!wrap.contains(e.target)) { close(); if (input.value.trim()) run(); } };
  const show = () => {
    const items = list(input.value);
    sug.replaceChildren(...items.map((t) => h('li', { role: 'option', onclick: () => { input.value = t; close(); run(); } }, t)));
    if (!items.length) { close(); return; }
    sug.hidden = false; document.addEventListener('pointerdown', outside, true); vv?.addEventListener('resize', onVV); document.body.classList.add('pk-open');
    place();
  };
  const run = () => { const r = check(input.value); err.hidden = r.ok; err.textContent = r.ok ? '' : r.error; input.setAttribute('aria-invalid', String(!r.ok)); if (r.ok) input.value = r.value; return r; };
  sug.addEventListener('pointerdown', () => { inList = true; });
  input.addEventListener('focus', () => { show(); lift(); });
  input.addEventListener('input', () => { err.hidden = true; input.removeAttribute('aria-invalid'); show(); });
  input.addEventListener('blur', () => { setTimeout(() => { if (inList || !sug.hidden) return; if (input.value.trim()) run(); }, 0); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter') { close(); if (e.key === 'Enter' && sug.children.length && !input.value.trim()) e.preventDefault(); } });
  const wrap = h('div', { class: 'pk-wrap' }, input, sug);
  const el = h('div', { class: 'field pk' }, h('label', { for: id }, label), wrap, err);
  return { el, input, run };
}
export function roleFields(p) {
  let role = p.role || '';
  const ok = (fn, v) => (v && fn(String(v)).ok ? fn(String(v)).value : '');
  const uni = pickField('pf-uni', 'Universitet', { value: ok(checkUniversity, p.university), placeholder: 'Masalan: Toshkent tibbiyot akademiyasi', list: (t) => suggest(UNIVERSITIES, t), check: checkUniversity });
  const course = pickField('pf-course', 'Kurs', { value: ok(checkCourse, p.course), placeholder: 'Masalan: 2-kurs', list: (t) => COURSE_HINTS.filter((c) => !t.trim() || norm(c).includes(norm(t))), check: checkCourse });
  const dir = pickField('pf-dir', 'Ta’lim yönalişi', { value: ok(checkDirection, p.direction), placeholder: 'Masalan: Davolaş işi', list: (t) => suggest(DIRECTIONS, t), check: checkDirection });
  const student = h('div', { class: 'pf-student', hidden: role !== 'student' }, uni.el, course.el, dir.el);
  const roleErr = h('div', { class: 'pk-err', role: 'alert', hidden: true }, 'Birini tanlang.');
  const btns = ROLES.map(([v, l]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(v === role), onclick: () => {
    role = v; roleErr.hidden = true; btns.forEach((b, i) => b.setAttribute('aria-pressed', String(ROLES[i][0] === v))); student.hidden = v !== 'student';
  } }, l));
  const el = h('div', { class: 'pf-role' },
    h('div', { class: 'pf-q' }, 'Yönalişingiz'),
    h('div', { class: 'pf-chips', role: 'group', 'aria-label': 'Yönalişingiz' }, btns), roleErr,
    student);
  return {
    el,
    // checks the fields, shows the errors; returns the profile part or null
    collect() {
      if (!role) { roleErr.hidden = false; return null; }
      if (role !== 'student') return { role, university: '', course: '', direction: '' };
      const rs = [uni, course, dir].map((f) => f.run());
      const bad = rs.findIndex((r) => !r.ok);
      if (bad >= 0) { [uni, course, dir][bad].input.focus(); return null; }
      return { role, university: rs[0].value, course: rs[1].value, direction: rs[2].value };
    },
  };
}
