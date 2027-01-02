import { h, icon, mount, emptyBox } from '../ui.js?v=c2a5d379';
import { get } from '../api.js?v=c2a5d379';
import { bookmarkButton } from '../common.js?v=c2a5d379';
import { loc } from '../main.js?v=c2a5d379';
import { normalizeSearchText as norm } from '../search-text.js?v=c2a5d379';
import { themeVars } from '../topic-theme.js?v=c2a5d379';

export const wide = (u) => String(u || '').replace(/\.webp$/, '_wide.webp?v=4');

// Home-page card: wide 3D cover, number | title, bookmark, chevron, small progress.
export function topicCard(tp) {
  const pct = tp.lessonsTotal ? Math.round((tp.lessonsRead / tp.lessonsTotal) * 100) : 0;
  return h('article', { class: 'card tcard', id: `topic-${tp.id}` },
    h('div', { class: 'img' }, h('img', { src: wide(tp.cardImage), alt: '', loading: 'lazy', decoding: 'async', fetchpriority: 'low' })),
    h('div', { class: 'row1' },
      h('span', { class: 'num' }, tp.id),
      h('a', { class: 'ttl', href: `/topics/${tp.id}` }, tp.title),
      bookmarkButton({ targetType: 'topic', targetId: tp.id, title: `${tp.id} ${tp.title}` }, tp.saved, 'bm'),
      h('span', { class: 'chev', 'aria-hidden': 'true' }, icon('right'))),
    tp.lessonsRead ? h('div', { class: 'prog' },
      h('div', { class: 'progress grow', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': `${tp.title} progressi` }, h('span', { style: { width: `${pct}%` } })),
      h('span', { class: 'xs muted' }, `${tp.lessonsRead}/${tp.lessonsTotal}`)) : null);
}

// Catalog card: cover, number + title + bookmark, description, "Mavzuni ochish".
function catalogCard(tp) {
  // Compact horizontal card: square thumbnail | number, title, progress | bookmark.
  const total = tp.lessonsTotal || 0;
  const pct = total ? Math.round(((tp.lessonsRead || 0) / total) * 100) : 0;
  return h('article', { class: 'card tcard cat hz', id: `topic-${tp.id}`, title: tp.description || '' },
    h('div', { class: 'img' }, h('img', { src: tp.cardImage, alt: '', loading: 'lazy' })),
    h('div', { class: 'hz-body' },
      h('span', { class: 'num' }, tp.id),
      h('a', { class: 'ttl', href: `/topics/${tp.id}` }, tp.title),
      h('div', { class: 'hz-prog' },
        h('div', { class: 'progress grow', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': `${tp.title} progressi` }, h('span', { style: { width: `${pct}%` } })),
        h('span', { class: 'xs muted' }, `${tp.lessonsRead || 0}/${total} bölim`))),
    bookmarkButton({ targetType: 'topic', targetId: tp.id, title: `${tp.id} ${tp.title}` }, tp.saved, 'bm'));
}

// Subjects in three groups (fundamental / preclinical / clinical), each in the order of the user's catalogue. Physiology holds the
// 15 topics below; every other subject is a placeholder until its lessons are uploaded (it opens a short "coming soon" page).
const F = (id, n, name, sub, extra) => ({ id, n, name, sub, group: 'fundamental', img: id, ...extra });
const P = (id, n, name, sub) => ({ id, n, name, sub, group: 'preklinik', img: id });
const K = (id, imgNo, name, sub) => ({ id, name, sub, group: 'klinik', img: `klinik-${imgNo}` });
export const FANLAR = [
  F('fiziologiya', '01', 'Fiziologiya', 'A’zolar va tana tizimlarining işlaşi', { live: true }),
  F('embriologiya', '02', 'Embriologiya', 'Embrionning şakllanişi va rivojlanişi'),
  F('anatomiya', '03', 'Anatomiya', 'Inson tanasining tuzilişi'),
  F('biokimyo', '04', 'Biokimyo', 'Biomolekulalar, fermentlar va metabolizm'),
  F('mikrobiologiya', '05', 'Mikrobiologiya', 'Mikroorganizmlar va ularni örganiş'),
  F('gistologiya', '06', 'Gistologiya', 'Töqimalarning mikroskopik tuzilişi'),
  P('umumiy-patologiya', '01', 'Umumiy patologiya', 'Töqimalardagi kasallik özgarişlarini örganiş'),
  P('farmakologiya', '02', 'Farmakologiya', 'Dori vositalari va ularning organizmga ta’siri'),
  P('gematologiya', '03', 'Gematologiya', 'Qon hujayralari va qon kasalliklari'),
  P('kardiologiya', '04', 'Kardiologiya', 'Yurak tuzilişi, faoliyati va EKG asoslari'),
  K('dalillarga-asoslangan-tibbiyot', '01', 'Dalillarga asoslangan tibbiyot', 'Klinik tadqiqot dalillarini baholaş'),
  K('shoshilinch-tibbiy-yordam', '02', 'Şoşilinç tibbiy yordam', 'Keçiktirib bölmaydigan klinik holatlar'),
  K('pulmonologiya', '03', 'Pulmonologiya', 'Nafas tizimi kasalliklari'),
  K('gastroenterologiya', '04', 'Gastroenterologiya', 'Hazm tizimi kasalliklari'),
  K('revmatologiya', '05', 'Revmatologiya', 'Böğim va biriktiruvçi töqima kasalliklari'),
  K('ekg', '06', 'EKG', 'Elektrokardiogramma va yurak kasalliklari'),
  K('nevrologiya', '08', 'Nevrologiya', 'Asab tizimi kasalliklari'),
  K('akusherlik', '09', 'Akuşerlik', 'Homiladorlik va tuğruq'),
  K('ginekologiya', '10', 'Ginekologiya', 'Ayollar reproduktiv tizimi kasalliklari'),
  K('endokrinologiya', '11', 'Endokrinologiya', 'Gormonlar va içki sekretsiya bezlari'),
  K('diabet-1-tur', '12', 'Diabet maktabi — 1-tur', '1-tur diabet böyiça ta’lim'),
  K('reproduktiv-salomatlik', '14', 'Ayollar reproduktiv salomatligi', 'Reproduktiv salomatlik va profilaktika'),
  K('pediatriya', '15', 'Pediatriya', 'Bolalar salomatligi va kasalliklari'),
  K('klinik-laboratoriya', '16', 'Klinik laboratoriya diagnostikasi', 'Laboratoriya tahlillari va natijalar talqini'),
  K('otolaringologiya', '17', 'Otolaringologiya (LOR)', 'Quloq, burun va tomoq kasalliklari'),
  K('urologiya', '18', 'Urologiya', 'Siydik yöllari va erkaklar urogenital tizimi'),
  K('mammologiya', '19', 'Mammologiya', 'Kökrak bezi kasalliklari'),
  K('radiologiya-asoslari', '20', 'Radiologiya asoslari', 'Tibbiy tasvirlaş usullariga kiriş'),
  K('ultrasonografiya', '21', 'Ultrasonografiya (UTT)', 'Ultratovuş tekşiruvi asoslari'),
  K('kokrak-radiologiyasi', '22', 'Kökrak qafasi radiologiyasi', 'Kökrak qafasining tibbiy tasvirlari'),
  K('neyrosonografiya', '23', 'Neyrosonografiya', 'Bosh miyaning ultratovuş tekşiruvi'),
  K('nefrologiya', '24', 'Nefrologiya', 'Buyrak faoliyati va kasalliklari'),
  K('neonatologiya', '25', 'Neonatologiya', 'Yangi tuğilgan çaqaloqlar parvarişi'),
  K('yuqumli-kasalliklar', '26', 'Yuqumli kasalliklar', 'Infeksiyalar va ularning profilaktikasi'),
];
// Clinical cards are numbered in display order (their image files keep the catalogue number).
FANLAR.filter((f) => f.group === 'klinik').forEach((f, i) => { f.n = String(i + 1).padStart(2, '0'); });
export const FAN_GROUPS = [
  { id: 'fundamental', label: 'Fundamental', one: 'Fundamental fan' },
  { id: 'preklinik', label: 'Preklinik', one: 'Preklinik fan' },
  { id: 'klinik', label: 'Klinik', one: 'Klinik fan' },
];
const fanImg = (f) => `/assets/fanlar/${f.img}.webp`;
const GROUP_KEY = 'imedu.fanGroup';
function fanStrip(count) {
  let cur = sessionStorage.getItem(GROUP_KEY);
  if (!FAN_GROUPS.some((g) => g.id === cur)) cur = 'fundamental';
  const row = h('div', { class: 'fan-row' });
  const tabs = FAN_GROUPS.map((g) => h('button', {
    type: 'button', class: 'fan-tab', 'aria-pressed': String(g.id === cur),
    onclick: () => { cur = g.id; sessionStorage.setItem(GROUP_KEY, cur); draw(); },
  }, g.label, h('i', {}, String(FANLAR.filter((f) => f.group === g.id).length))));
  const card = (f) => h('a', {
    class: `fan-card${f.live ? ' on' : ''}`,
    href: f.live ? '#fan-list' : `/fanlar/${f.id}`,
    onclick: f.live ? (e) => { e.preventDefault(); document.getElementById('fan-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } : null,
  },
    h('span', { class: 'fan-img' }, h('img', { src: fanImg(f), alt: '', loading: 'lazy', width: 320, height: 180 })),
    h('span', { class: 'fan-tx' },
      h('span', { class: 'fan-n' }, f.n), h('b', {}, f.name),
      f.live ? h('span', { class: 'fan-tag live' }, `${count} ta mavzu`) : null));
  function draw() {
    tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(FAN_GROUPS[i].id === cur)));
    row.className = `fan-row g-${cur}`;
    row.replaceChildren(...FANLAR.filter((f) => f.group === cur).map(card));
    row.scrollLeft = 0;
  }
  draw();
  return h('section', { class: 'fan-strip', 'aria-label': 'Fanlar' },
    h('div', { class: 'fan-head' }, h('h2', {}, 'Fanlar'), h('div', { class: 'fan-tabs', role: 'group', 'aria-label': 'Fanlar bölimi' }, tabs)),
    row);
}

export async function fan({ el, params, setTitle, navigate }) {
  const f = FANLAR.find((x) => x.id === params.fanId);
  if (!f) { navigate('/topics', { replace: true }); return; }
  if (f.live) { navigate('/topics', { replace: true }); return; }
  setTitle?.(f.name);
  mount(el,
    h('nav', { class: 'crumbs fan-crumbs' }, h('a', { href: '/topics' }, 'Mavzular'), ' / ', h('span', {}, f.name)),
    h('section', { class: 'fan-hero' },
      h('img', { src: fanImg(f), alt: f.name }),
      h('div', { class: 'fan-hero-tx' }, h('span', { class: 'fan-n' }, `${f.n} · ${FAN_GROUPS.find((g) => g.id === f.group).one}`), h('h1', {}, f.name), h('p', {}, f.sub))),
    h('section', { class: 'fan-soon' },
      h('span', { class: 'fan-soon-ic' }, icon('clock')),
      h('div', {}, h('b', {}, 'Darslar tez orada yuklanadi'), h('p', {}, `${f.name} böyiça mavzular va darslar tayyorlanmoqda. Yuklangaç, ular şu yerda paydo böladi.`))),
    h('a', { class: 'btn primary fan-back', href: '/topics' }, icon('layers', 'sm'), 'Fiziologiya mavzulariga ötiş'));
}

export async function catalog({ el }) {
  const { topics, access } = await get('/api/topics');
  let q = ''; let filter = 'all';
  const grid = h('div', { class: 'grid g3 topic-grid' });
  const count = h('span', { class: 'small muted', 'aria-live': 'polite' });
  const draw = () => {
    const list = topics.filter((t) => (filter === 'all' || t.state === filter || (filter === 'saved' && t.saved)) && (!q || norm(`${t.id} ${t.title} ${t.description}`).includes(norm(q))));
    count.textContent = `${list.length} ta mavzu`;
    mount(grid, list.length ? list.map(catalogCard) : emptyBox('search', 'Mos mavzu topilmadi', 'Qidiruv sözini yoki filtrni özgartiring.'));
  };
  const chipDefs = [['all', 'Barçasi', null], ['started', 'Boşlangan', 'book'], ['read', 'Öqilgan', 'checkCircle'], ['saved', 'Saqlangan', 'bookmark']];
  const chips = chipDefs.map(([k, l, ic]) => {
    const b = h('button', { type: 'button', class: 'chip', 'aria-pressed': String(k === filter), onclick: () => { filter = k; chips.forEach((c) => c.setAttribute('aria-pressed', String(c === b))); draw(); } }, ic ? icon(ic, 'sm') : null, l);
    return b;
  });
  const input = h('input', { type: 'search', class: 'big-search', placeholder: 'Mavzular orasidan qidiriş', 'aria-label': 'Mavzularni qidiriş', oninput: (e) => { q = e.target.value.trim(); draw(); } });
  mount(el,
    fanStrip(topics.length),
    h('div', { class: 'title-row', id: 'fan-list' },
      h('div', {}, h('h1', {}, 'Fiziologiya: 15 asosiy mavzu'), h('p', { class: 'sub' }, 'Mavzuni tanlang va içki bölimlar orqali çuqur örganing')),
      h('div', { class: 'row', role: 'group', 'aria-label': 'Filtr' }, chips)),
    h('div', { class: 'row', style: { marginBottom: '16px' } },
      h('div', { class: 'grow', style: { position: 'relative' } }, h('span', { style: { position: 'absolute', left: '14px', top: '13px', color: 'var(--text-2)' } }, icon('search')),
        input),
      count),
    grid);
  draw();
  if (loc.anchor) document.getElementById(loc.anchor.slice(1))?.scrollIntoView({ block: 'center' });
}

export async function topic({ el, params, setTitle }) {
  const d = await get(`/api/topics/${params.topicId}`);
  const t = d.topic;
  setTitle(`${t.id} ${t.title}`);
  const visible = d.sections.filter((s) => s.visible);
  const done = visible.filter((s) => s.progress.completed).length;
  const first = visible.find((s) => !s.progress.completed) || visible[0];
  const cov = d.coverage;
  const pct = visible.length ? (done / visible.length) * 100 : 0;

  const row = (s, i) => {
    const cur = first && s.id === first.id && done > 0 && !s.progress.completed;
    const state = s.progress.completed ? h('span', { class: 'state done' }, icon('checkCircle', 'sm'), 'Öqilgan')
      : cur || s.progress.opened ? h('span', { class: 'state go' }, icon('book', 'sm'), 'Davom etiş')
        : h('span', { class: 'state todo' }, 'Öqilmagan');
    const inner = [h('span', { class: 'n' }, String(i + 1).padStart(2, '0')),
      h('div', { style: { minWidth: 0 } }, h('div', { class: 't' }, s.titleUz)),
      state, icon('right')];
    return s.visible ? h('a', { class: `sec-row ${cur ? 'cur' : ''}`, href: `/topics/${t.id}/sections/${s.id}` }, inner)
      : h('div', { class: 'sec-row', 'aria-disabled': 'true', style: { opacity: 0.6 } }, inner.slice(0, 2), h('span', { class: 'xs muted' }, 'Tayyorlanmoqda'), h('span'));
  };
  const has = [
    ['lightbulb', 'Tuşuntirişlar', cov.summaryUz.found > 0],
    ['file', 'Atamalar', true],
    ['image', 'Rasmlar', cov.figures.included > 0],
    ['book', 'Ma’lumot', d.sections.some((s) => s.translation || s.own)],
    ['test', 'Test', d.topicQuestionCount > 0],
    ['layers', 'Manbalar', d.books.length > 0],
  ];
  const ck = (on) => h('span', { class: `ck ${on ? 'on' : ''}`, 'aria-label': on ? 'bor' : 'hali yöq' }, on ? icon('check') : null);

  mount(el,
    h('nav', { class: 'crumbs', 'aria-label': 'Yöl' }, h('a', { href: '/dashboard', 'aria-label': 'Boş sahifa' }, icon('home', 'sm')), h('span', {}, '/'), h('a', { href: '/topics' }, '15 ta mavzu'), h('span', {}, '/'), h('b', { style: { color: 'var(--text)' } }, `${t.id} ${t.title}`)),
    h('div', { class: 'topic-layout' },
      h('div', { class: 'stack', style: { gap: '18px' } },
        h('section', { class: 't-hero hero-dark', style: themeVars(t.id) },
          h('img', { src: t.cardImage.replace(/\.webp$/, '_banner.webp?v=4'), alt: '', fetchpriority: 'high' }),
          h('div', { class: 'txt' },
            h('span', { class: 'eyebrow' }, `Asosiy mavzu: Fiziologiya · ${t.bookUnit.unit}-qism`),
            h('h1', {}, t.title),
            h('p', { class: 'lead' }, t.description),
            h('div', { class: 'hero-prog' }, h('div', { class: 'track', role: 'progressbar', 'aria-valuenow': done, 'aria-valuemin': 0, 'aria-valuemax': visible.length, 'aria-label': 'Mavzu progressi' }, h('span', { style: { width: `${pct ? Math.max(pct, 4) : 0}%` } })), h('b', {}, `${done} / ${visible.length} bölim öqilgan`)),
            h('div', { class: 'row' },
              first ? h('a', { class: 'btn hero-btn lg', href: `/topics/${t.id}/sections/${first.id}` }, icon('play'), done || first.progress.opened ? 'Davom etiş' : 'Öqişni boşlaş') : null,
              bookmarkButton({ targetType: 'topic', targetId: t.id, title: `${t.id} ${t.title}` }, t.saved, 'bm')))),
        h('section', { class: 'card pad' },
          h('div', { class: 'row between', style: { marginBottom: '14px' } }, h('h2', { style: { margin: 0, fontSize: '26px' } }, 'Mavzu bölimlari'), h('span', { class: 'pill' }, `Jami: ${d.sections.length} ta bölim`)),
          h('div', { class: 'sec-rows' }, d.sections.map(row)))),
      h('aside', { class: 'stack', style: { gap: '18px' } },
        h('section', { class: 'card pad in-topic-card' }, h('h2', {}, 'Uşbu mavzuda'),
          h('ul', { class: 'in-topic-grid' }, has.map(([ic, l, on]) => h('li', { class: on ? 'on' : 'off', title: on ? `${l}: bor` : `${l}: hali yöq` },
            h('span', { class: 'it-ic' }, icon(ic)), h('span', { class: 'it-l' }, l), ck(on))))),
        h('section', { class: 'card act-card' },
          h('a', { class: 'act-row', href: `/assistant?topic=${t.id}` },
            h('span', { class: 'act-ic bot' }, h('img', { src: '/assets/ai-mascot.webp', alt: '', width: 40, height: 40 })),
            h('span', { class: 'grow' }, h('b', {}, 'Doktor AI dan söraş'), h('span', {}, 'Mavzuni sodda tuşuntirib beradi')),
            icon('right')),
          d.topicQuestionCount
            ? h('a', { class: 'act-row', href: `/practice?topic=${t.id}` },
              h('span', { class: 'act-ic' }, icon('test')),
              h('span', { class: 'grow' }, h('b', {}, 'Mavzu böyiça test'), h('span', {}, `Jami ${d.topicQuestionCount} ta savol · har safar 10 tasi`)),
              icon('right'))
            : h('div', { class: 'act-row off', 'aria-disabled': 'true' },
              h('span', { class: 'act-ic' }, icon('test')),
              h('span', { class: 'grow' }, h('b', {}, 'Mavzu böyiça test'), h('span', {}, 'Hali tayyorlanmagan')))),
        h('details', { class: 'card src-box' },
          h('summary', {}, h('span', { class: 'src-ic' }, icon('info', 'sm')), h('span', { class: 'grow' }, 'Material qamrovi va manbalar'), h('span', { class: 'src-chev' }, icon('chevDown', 'sm'))),
          h('ul', { class: 'list small stack', style: { gap: '6px', marginTop: '10px' } },
            h('li', {}, `Kitob boblari: ${cov.chapters.join(', ')}`),
            h('li', {}, `Sarlavhalar: ${cov.sourceSections.found} (kutilgan ~${cov.sourceSections.expected})`),
            h('li', {}, `Rasm va jadvallar: ${cov.figures.included}/${cov.figures.expected}`),
            h('li', {}, `Özbekça izoh: ${cov.summaryUz.found}/${cov.summaryUz.chapters} bob`),
            h('li', {}, `Ekspert tasdiği: ${cov.sourceSections.published} bölim`),
            d.books.map((b) => h('li', {}, h('a', { href: `/library/${b.id}` }, b.title), ` — ${b.edition}`)))))),
    h('nav', { class: 'nav-cards', 'aria-label': 'Mavzular orasida' },
      d.prevTopic ? h('a', { class: 'tnav', href: `/topics/${d.prevTopic.id}` }, h('span', { class: 'tnav-ar' }, icon('left', 'sm')), h('span', { class: 'tnav-tx' }, h('small', {}, `Oldingi · ${d.prevTopic.id}`), h('b', {}, d.prevTopic.title))) : h('span'),
      d.nextTopic ? h('a', { class: 'tnav next', href: `/topics/${d.nextTopic.id}` }, h('span', { class: 'tnav-tx' }, h('small', {}, `Keyingi · ${d.nextTopic.id}`), h('b', {}, d.nextTopic.title)), h('span', { class: 'tnav-ar' }, icon('right', 'sm'))) : h('span')));
}
