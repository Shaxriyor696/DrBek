import { h, icon, mount, ring, fmtMin, toast } from '../ui.js?v=c3a8d61f';
import { get } from '../api.js?v=c3a8d61f';
import { topicCard } from './topics.js?v=c3a8d61f';
import { state } from '../main.js?v=c3a8d61f';
import { themeVars } from '../topic-theme.js?v=c3a8d61f';
import { bookmarkButton } from '../common.js?v=c3a8d61f';

const WD = ['Du', 'Se', 'Ç', 'Pa', 'Ju', 'Şa', 'Ya'];
const greeting = () => { const hr = new Date().getHours(); return hr < 5 ? 'Xayrli tun' : hr < 11 ? 'Xayrli tong' : hr < 18 ? 'Xayrli kun' : 'Xayrli keç'; };

export function ringBox(percent, size, big, small, label) {
  return h('div', { class: 'ring-wrap', style: { width: `${size}px`, height: `${size}px` } }, ring(percent, size, label),
    h('div', { class: 'ring-label' }, h('span', {}, big, h('small', {}, small))));
}
// KPI tile with a small line icon, shared by the dashboard and the results page
const KPI_IC = { topics: 'grid', library: 'layers', practice: 'target', analytics: 'clock' };
export function kpi({ img, value, label, foot, tone = '' }) {
  return h('div', { class: `kpi ${tone}` },
    h('div', { class: 'kpi-head' }, h('span', { class: 'kpi-ic', 'aria-hidden': 'true' }, icon(KPI_IC[img] || 'chart')), h('div', { class: 'kpi-val' }, value)),
    h('div', { class: 'kpi-lbl' }, label), foot);
}
export const bar = (pct, cls = '') => h('div', { class: `kpi-bar ${cls}`, role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct }, h('i', { style: { width: `${Math.max(pct, pct > 0 ? 4 : 0)}%` } }));
export const statTile = (ic, cls, value, label) => h('div', { class: `card stat tint-${cls || 'teal'}` }, h('span', { class: `ic ${cls === 'teal' ? '' : cls}` }, icon(ic)), h('div', {}, h('b', {}, value), h('span', { class: 'muted' }, label)));

export async function dashboard({ el }) {
  const [d, t, rq] = await Promise.all([get('/api/dashboard'), get('/api/topics'), get('/api/review-queue')]);
  const s = d.stats;
  const c = d.continue && !d.continue.archived ? d.continue : null;
  const heroTopic = c ? c.topicId : '03';
  const heroImg = (c?.cardImage || '/assets/topics/topic_03.webp').replace(/\.webp$/, '_banner.webp?v=4');
  const lessonHref = c ? `/topics/${c.topicId}/sections/${c.lessonId}${c.lastBlock ? `#${c.lastBlock}` : ''}` : '/topics';
  const contCard = h('section', { class: 'cont-card hero-dark', style: themeVars(heroTopic) },
    h('img', { src: heroImg, alt: '', fetchpriority: 'high' }),
    h('div', { class: 'txt' },
      c ? h('span', { class: 'eyebrow' }, `Öqişni davom ettiring · ${c.topicTitle}`) : null,
      h('h2', {}, c ? c.lessonTitle : 'Birinçi mavzuni tanlang'),
      c ? null : h('span', { class: 'sub' }, `15 ta mavzu · ${s.lessonsTotal} ta bölim`),
      c ? h('div', { class: 'hero-prog' }, h('b', {}, `${c.read}/${c.total} bölim`), h('div', { class: 'track', role: 'progressbar', 'aria-valuenow': c.read, 'aria-valuemin': 0, 'aria-valuemax': c.total, 'aria-label': 'Mavzu progressi' }, h('span', { style: { width: `${c.total ? Math.max(4, (c.read / c.total) * 100) : 0}%` } }))) : null,
      h('a', { class: 'btn hero-btn', href: lessonHref }, c ? 'Davom etiş' : 'Mavzularni köriş', icon('arrowRight'))));
  // whole minutes done (rounded down) everywhere, so done + left = goal and the percent matches
  const gDone = Math.floor(s.todayMinutes || 0); const left = Math.max(0, s.dailyGoal - gDone);
  const gPct = Math.min(100, Math.floor((gDone * 100) / s.dailyGoal));
  // last 7 days as mini bars (today solid); older API responses without `week` just skip it
  const week = s.week || [];
  const wmax = Math.max(s.dailyGoal, ...week.map((x) => x.minutes), 1);
  const goal = h('section', { class: 'card pad dgoal' },
    h('div', { class: 'row between', style: { flexWrap: 'nowrap' } }, h('h3', {}, icon('target', 'sm'), 'Bugungi maqsad'),
      s.streak ? h('span', { class: 'streak-chip', title: 'Ketma-ket dars yoki test bilan ötgan kunlar' }, h('b', {}, s.streak), ' kun seriya') : null),
    h('div', { class: 'dgoal-body' },
      ringBox(gPct, 116, `${gDone} / ${s.dailyGoal}`, 'daqiqa', `Bugun ${gDone} daqiqa, maqsad ${s.dailyGoal}`),
      h('div', { class: 'dgoal-txt' }, left > 0 ? [h('small', {}, 'Yana'), h('b', {}, `${left} daqiqa`), h('span', { class: 'xs muted' }, 'kunlik maqsadgaça')] : [h('b', {}, 'Bajarildi!'), h('span', { class: 'xs muted' }, 'Bugungi maqsad yopildi')])),
    week.length ? h('div', { class: 'mini-week', role: 'img', 'aria-label': `Oxirgi 7 kun: ${week.map((x) => `${WD[(new Date(`${x.day}T12:00:00Z`).getUTCDay() + 6) % 7]} ${Math.round(x.minutes)} daqiqa`).join(', ')}` },
      week.map((x, i) => h('div', { class: `mw-col${i === week.length - 1 ? ' now' : ''}`, title: `${x.day}: ${Math.round(x.minutes)} daqiqa` },
        h('div', { class: 'mw-track' }, h('i', { style: { height: `${x.minutes > 0 ? Math.max(8, (x.minutes / wmax) * 100) : 0}%` } })),
        h('span', {}, WD[(new Date(`${x.day}T12:00:00Z`).getUTCDay() + 6) % 7])))) : null);
  // phone layout: atlas banner, compact "continue" card, quick tiles, goal row, topic list
  const gp = gPct;
  const mAtlas = h('a', { class: 'm-atlas', href: 'https://imedu.uz/#atlas' },
    h('div', { class: 'ma-txt' },
      h('span', { class: 'ma-eyebrow' }, icon('box', 'sm'), '3D ANATOMIYA ATLASI'),
      h('h2', {}, 'Inson tanasi'),
      h('p', {}, 'Skelet, muşaklar va içki a’zolarni 3D köring.'),
      h('span', { class: 'ma-btn' }, 'Atlasni oçiş', icon('right', 'sm'))),
    h('img', { src: '/assets/atlas-head.webp', alt: '', loading: 'lazy' }));
  const mVideo = h('button', { type: 'button', class: 'm-video', onclick: () => toast('Video darslar tez orada qöşiladi.') },
    h('img', { src: '/assets/topics/topic_03.webp', alt: '', loading: 'lazy' }),
    h('div', { class: 'ma-txt' },
      h('span', { class: 'ma-eyebrow' }, icon('video', 'sm'), 'ANIMATSION DARSLAR'),
      h('h2', {}, 'Video darslar'),
      h('p', {}, 'Yurak, hujayra va qon asoslarini qisqa videolarda örganing.'),
      h('span', { class: 'ma-btn' }, 'Videolarni köriş', icon('play', 'sm'))));
  const promo = (cls, href, img, ic, eyebrow, title, text, btn) => h('a', { class: `m-video ${cls}`, href },
    h('img', { src: img, alt: '', loading: 'lazy' }),
    h('div', { class: 'ma-txt' },
      h('span', { class: 'ma-eyebrow' }, icon(ic, 'sm'), eyebrow),
      h('h2', {}, title),
      h('p', {}, text),
      h('span', { class: 'ma-btn' }, btn, icon('right', 'sm'))));
  const mTopicsCard = promo('pv-topics', '/topics', '/assets/topics/topic_01.webp', 'book', 'FIZIOLOGIYA', 'Mavzular', 'Hujayradan qon aylanişigaça mavzularni tartib bilan öqing.', 'Mavzularni oçiş');
  const mQuiz = promo('pv-quiz', '/practice?topic=04', '/assets/topics/topic_04.webp', 'test', 'BILIMNI MUSTAHKAMLAŞ', 'Qon aylaniş testi', 'Bosim, oqim va qarşilik qanday boğlangan?', 'Testni boşlaş');
  const slides = [mAtlas, mVideo, mTopicsCard, mQuiz];
  const track = h('div', { class: 'm-promo-track' }, slides);
  const dots = slides.map((_, i) => h('button', { type: 'button', class: `m-dot${i ? '' : ' on'}`, 'aria-label': `${i + 1}-karta`, onclick: () => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }) }));
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); dots.forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true });
  const mPromo = h('section', { class: 'm-only m-promo', 'aria-label': 'Atlas va video darslar' }, track, h('div', { class: 'm-dots' }, dots));
  const [lt, ...ls] = (c ? c.lessonTitle : 'Birinçi mavzuni tanlang').split(': ');
  const lsub = ls.join(': ');
  const cpct = c && c.total ? Math.round((c.read / c.total) * 100) : 0;
  const mCont = h('a', { class: 'm-only m-cont', href: lessonHref, style: themeVars(heroTopic) },
    h('img', { src: c?.cardImage || '/assets/topics/topic_03.webp', alt: '' }),
    h('div', { class: 'mc-txt' },
      h('span', { class: 'mc-chip' }, icon('book', 'sm'), c ? 'Öqişni davom ettiring' : 'Boşlaş'),
      h('h2', {}, lt),
      lsub ? h('p', {}, lsub.charAt(0).toUpperCase() + lsub.slice(1)) : (c ? null : h('p', {}, `15 ta mavzu · ${s.lessonsTotal} ta bölim`))),
    h('div', { class: 'mc-foot' },
      c ? h('div', { class: 'mc-prog' }, h('span', {}, `${c.read} / ${c.total} bölim`),
        h('div', { class: 'track', role: 'progressbar', 'aria-valuenow': cpct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Mavzu progressi' }, h('i', { style: { width: `${cpct ? Math.max(cpct, 4) : 0}%` } }))) : h('div', { class: 'grow' }),
      h('span', { class: 'mc-btn' }, icon('play', 'sm'), c ? 'Davom etiş' : 'Mavzular')));
  const rqHref = '/review';
  const tile = (img, label, href, badge) => h('a', { class: 'm-tile', href }, h('span', { class: 'mt-ic' }, img, badge ? h('i', { class: 'mt-badge', 'aria-label': `${badge} ta bölim` }, badge) : null), h('span', {}, label));
  const mTiles = h('nav', { class: 'm-only m-tiles', 'aria-label': 'Tezkor bölimlar' },
    tile(h('img', { src: '/assets/nav/library.webp', alt: '' }), 'Mavzular', '/topics'),
    tile(h('img', { src: '/assets/nav/practice.webp', alt: '' }), 'Testlar', '/practice'),
    tile(h('span', { class: 'mt-svg' }, icon('refresh')), 'Takrorlaş', rqHref, rq.items.length),
    tile(h('img', { src: '/assets/nav/analytics.webp', alt: '' }), 'Natijalar', '/analytics'));
  const mGoal = h('a', { class: 'card m-goal m-only', href: '/analytics?focus=goal', 'aria-label': 'Bugungi maqsad: batafsil va özgartiriş' },
    h('div', { class: 'mg-row' },
      h('span', { class: 'mg-ic' }, icon('clock')),
      h('div', { class: 'grow' }, h('b', {}, 'Bugungi maqsad'), h('span', {}, left > 0 ? `${left} daqiqa qoldi` : 'Bajarildi!')),
      h('b', { class: 'mg-val' }, `${gDone} / ${s.dailyGoal} daq`)),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': gp, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Bugungi maqsad' }, h('span', { style: { width: `${gp ? Math.max(gp, 3) : 0}%` } })));
  const mTest = h('a', { class: 'm-only m-test', href: c ? `/practice?topic=${c.topicId}` : '/practice' },
    h('span', { class: 'mt-ic' }, h('img', { src: '/assets/nav/practice.webp', alt: '' })),
    h('span', { class: 'grow' }, h('b', {}, 'Mavzudan test'), h('span', {}, c ? c.topicTitle : 'Avval mavzu tanlang')),
    icon('right'));
  const mTopics = h('div', { class: 'm-only m-tlist card' }, t.topics.slice(0, 3).map((tp) => h('div', { class: 'm-trow' },
    h('a', { class: 'm-tlink', href: `/topics/${tp.id}` },
      h('img', { src: tp.cardImage, alt: '', loading: 'lazy' }),
      h('span', { class: 'grow' }, h('b', {}, tp.title), h('span', {}, tp.description || ''))),
    bookmarkButton({ targetType: 'topic', targetId: tp.id, title: `${tp.id} ${tp.title}` }, tp.saved, 'bm'))));
  const covPct = Math.round((s.topicsRead / 15) * 100);
  const lessPct = s.lessonsTotal ? Math.round((s.lessonsRead / s.lessonsTotal) * 100) : 0;
  const cov = h('section', { class: 'card pad dcov' },
    h('div', { class: 'row between', style: { flexWrap: 'nowrap' } }, h('h3', {}, icon('layers', 'sm'), '15 mavzu qamrovi'), h('b', { class: 'dcov-pct' }, `${covPct}%`)),
    h('div', { class: 'topic-dots', role: 'list', 'aria-label': 'Mavzular holati' }, t.topics.map((tp) => {
      const st = tp.lessonsTotal && tp.lessonsRead >= tp.lessonsTotal ? 'done' : tp.lessonsRead > 0 ? 'part' : '';
      return h('a', { class: `tdot ${st}`, role: 'listitem', href: `/topics/${tp.id}`, title: `${tp.id} ${tp.title}: ${tp.lessonsRead || 0}/${tp.lessonsTotal} bölim` }, tp.id);
    })),
    h('div', { class: 'dcov-meta' },
      h('div', {}, h('b', {}, `${s.lessonsRead} / ${s.lessonsTotal}`), h('span', { class: 'xs muted' }, ' bölim öqilgan')),
      h('div', { class: 'dcov-legend', 'aria-hidden': 'true' }, h('i', { class: 'tdot-sw done' }), 'tugagan', h('i', { class: 'tdot-sw part' }), 'boshlangan')),
    bar(lessPct),
    h('a', { class: 'dcov-link', href: '/analytics' }, 'Batafsil natijalar', icon('arrowRight', 'sm')));
  const rqCls = (v) => (v >= 80 ? 'g' : v >= 60 ? 'y' : 'r');
  // desktop only: on a phone the "Takrorlaş" tile opens the full list at /review
  const review = rq.items.length ? h('section', { class: 'card rq-card d-only', style: { marginTop: '18px' } },
    h('div', { class: 'rq-head' },
      h('span', { class: 'rq-bot' }, icon('refresh')),
      h('div', { class: 'grow' }, h('h3', {}, 'Takrorlaş navbati'), h('p', {}, 'Har bir bölim 2 kun turadi')),
      h('a', { class: 'rq-all', href: '/review' }, 'Barçasi', icon('right', 'sm'))),
    h('div', { class: 'rq-list' }, rq.items.slice(0, 4).map((it) => h('a', { class: 'rq-item', href: `/topics/${it.topicId}/sections/${it.lessonId}` },
      h('div', { class: 'rq-tx' }, h('b', {}, it.title),
        h('span', {}, it.reason === 'low_score' ? ['Oxirgi test ', h('i', { class: `score ${rqCls(it.percent)}` }, `${it.percent}%`)] : 'Siz belgilagansiz')),
      h('span', { class: 'rq-go' }, icon('refresh', 'sm'), 'Takrorlaş'))))) : null;
  mount(el,
    h('div', { class: 'title-row', style: { marginBottom: '14px' } },
      h('p', { class: 'm-hello m-only' }, `Salom${state.me?.profile?.name ? `, ${state.me.profile.name.split(' ')[0]}` : ''}`),
      h('div', { class: 'd-only' }, h('p', { class: 'hello' }, `${greeting()}${state.me?.profile?.name ? `, ${state.me.profile.name.split(' ')[0]}` : ''}!`), h('h1', {}, 'Fiziologiyani tizimli örganing'), h('p', { class: 'sub' }, '15 asosiy mavzu · kitob asosida · Doktor AI bilan.')),
      t.access === 'review_preview' ? h('span', { class: 'preview-chip', title: 'Darslar kitobga asoslangan; özbekça matnlar Claude yordamida tayyorlangan va ekspert tekşiruvini kutmoqda.' }, icon('info', 'sm'), 'Oldindan köriş rejimi') : null),
    mPromo, mCont, mTiles, mGoal, mTest,
    h('div', { class: 'dash-hero' }, contCard, goal, cov),
    h('div', { class: 'kpi-row dash-kpis' },
      kpi({ img: 'topics', value: `${s.topicsRead} / 15`, label: 'mavzu öqilgan', foot: bar(covPct) }),
      kpi({ img: 'library', value: `${s.lessonsRead} / ${s.lessonsTotal}`, label: 'bölim öqilgan', foot: bar(lessPct, 'blue') }),
      kpi({ img: 'practice', value: s.accuracy === null ? '—' : `${Math.round(s.accuracy)}%`, label: 'test aniqligi', foot: s.accuracy === null ? h('a', { class: 'kpi-link', href: '/practice' }, 'Birinçi testni yeçing', icon('arrowRight', 'sm')) : h('span', { class: `score ${s.accuracy >= 80 ? 'g' : s.accuracy >= 60 ? 'y' : 'r'}` }, `${s.attempts} ta uriniş`) }),
      kpi({ img: 'analytics', value: fmtMin(s.todayMinutes), label: 'bugun öqilgan vaqt', foot: h('span', { class: 'kpi-note' }, s.streak ? `${s.streak} kunlik seriya` : 'Seriyani bugun boşlang') })),
    review,
    h('div', { class: 'sec-title' }, h('h2', {}, 'Asosiy mavzular'), h('a', { href: '/topics' }, 'Barça 15 mavzu', icon('arrowRight', 'sm d-icon'))),
    mTopics,
    h('div', { class: 'grid g3 d-grid' }, t.topics.slice(0, 6).map((tp) => topicCard(tp))),
    h('a', { class: 'more-bar d-grid', href: '/topics#topic-07' }, icon('eye'), '07–15 mavzularni köriş', icon('arrowRight', 'sm')));
}
