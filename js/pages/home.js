import { h, icon, mount, ring, toast } from '../ui.js?v=f7d2a946';
import { get } from '../api.js?v=f7d2a946';
import { topicCard } from './topics.js?v=f7d2a946';
import { state } from '../main.js?v=f7d2a946';
import { themeVars } from '../topic-theme.js?v=f7d2a946';
import { bookmarkButton } from '../common.js?v=f7d2a946';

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
  const lessonHref = c ? `/topics/${c.topicId}/sections/${c.lessonId}${c.lastBlock ? `#${c.lastBlock}` : ''}` : '/topics';
  // whole minutes done (rounded down) everywhere, so done + left = goal and the percent matches
  const gDone = Math.floor(s.todayMinutes || 0); const left = Math.max(0, s.dailyGoal - gDone);
  const gPct = Math.min(100, Math.floor((gDone * 100) / s.dailyGoal));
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
  mount(el,
    h('div', { class: 'title-row', style: { marginBottom: '14px' } },
      h('p', { class: 'm-hello m-only' }, `Salom${state.me?.profile?.name ? `, ${state.me.profile.name.split(' ')[0]}` : ''}`),
      h('div', { class: 'd-only' }, h('p', { class: 'hello' }, `${greeting()}${state.me?.profile?.name ? `, ${state.me.profile.name.split(' ')[0]}` : ''}!`), h('h1', {}, 'Fiziologiyani tizimli örganing'), h('p', { class: 'sub' }, '15 asosiy mavzu · kitob asosida · Doktor AI bilan.')),
      t.access === 'review_preview' ? h('span', { class: 'preview-chip', title: 'Darslar kitobga asoslangan; özbekça matnlar Claude yordamida tayyorlangan va ekspert tekşiruvini kutmoqda.' }, icon('info', 'sm'), 'Oldindan köriş rejimi') : null),
    // phone: plain stacked order; laptop: a grid (promo left, continue/goal/test right, tiles below)
    h('div', { class: 'home-top' }, mPromo, mCont, mTiles, mGoal, mTest),
    h('div', { class: 'sec-title' }, h('h2', {}, 'Asosiy mavzular'), h('a', { href: '/topics' }, 'Barça 15 mavzu', icon('arrowRight', 'sm d-icon'))),
    mTopics,
    h('div', { class: 'grid g3 d-grid' }, t.topics.slice(0, 6).map((tp) => topicCard(tp))),
    h('a', { class: 'more-bar d-grid', href: '/topics#topic-07' }, icon('eye'), '07–15 mavzularni köriş', icon('arrowRight', 'sm')));
}
