import { h, icon, mount } from '../ui.js?v=b8f3c752';
import { get } from '../api.js?v=b8f3c752';

// "Takrorlaş": sections to look at again — a latest test below 70% or a flag set by the
// student. Every entry stays 2 days from when it was added and then leaves on its own
// (the rule lives in the review-queue API), so this list holds only fresh, short work.
const left = (ms) => {
  const hrs = Math.ceil(ms / 3600e3);
  if (hrs >= 24) return `${Math.floor(hrs / 24)} kun${hrs % 24 ? ` ${hrs % 24} soat` : ''} qoldi`;
  if (ms >= 3600e3) return `${hrs} soat qoldi`;
  return `${Math.max(1, Math.ceil(ms / 60e3))} daqiqa qoldi`;
};
const scoreCls = (v) => (v >= 80 ? 'g' : v >= 60 ? 'y' : 'r');

export async function review({ el }) {
  const [rq, t] = await Promise.all([get('/api/review-queue'), get('/api/topics').catch(() => null)]);
  const topicTitle = (id) => t?.topics?.find((x) => x.id === id)?.title || '';
  const items = rq.items || [];

  const card = (it) => h('article', { class: `rv-item${it.msLeft < 12 * 3600e3 ? ' soon' : ''}` },
    h('div', { class: 'rv-main' },
      h('span', { class: 'rv-topic' }, `${it.topicId} · ${topicTitle(it.topicId)}`),
      h('b', { class: 'rv-title' }, it.title),
      h('div', { class: 'rv-meta' },
        it.reason === 'low_score'
          ? h('span', { class: `score ${scoreCls(it.percent)}` }, `Oxirgi test ${it.percent}%`)
          : null,
        it.flagged ? h('span', { class: 'rv-flag' }, icon('flag', 'sm'), 'Belgilagansiz') : null,
        h('span', { class: 'rv-time', title: `Navbatdan öçadi: ${new Date(it.expiresAt).toLocaleString('uz-UZ', { dateStyle: 'medium', timeStyle: 'short' })}` }, icon('clock', 'sm'), left(it.msLeft)))),
    h('div', { class: 'rv-acts' },
      h('a', { class: 'rv-btn', href: `/topics/${it.topicId}/sections/${it.lessonId}` }, icon('book', 'sm'), 'Öqiş'),
      h('a', { class: 'rv-btn primary', href: `/practice?lesson=${it.lessonId}` }, icon('test', 'sm'), 'Test')));

  mount(el,
    h('div', { class: 'page-head rv-head' },
      h('div', {}, h('h1', {}, 'Takrorlaş'),
        h('p', { class: 'sub' }, 'Past natija olgan va siz belgilagan bölimlar. Har biri 2 kun turadi — takrorlanmasa, öziça öçadi.'))),
    items.length
      ? h('div', { class: 'rv-list' }, h('div', { class: 'rv-count' }, h('b', {}, items.length), ' ta bölim takrorlaşni kutyapti'), items.map(card))
      : h('section', { class: 'card pad rv-empty' },
        h('span', { class: 'rv-empty-ic' }, icon('checkCircle')),
        h('h3', {}, 'Hozirça takrorlaş kerak emas'),
        h('p', {}, 'Testda 70% dan past natija olsangiz yoki bölimni belgilasangiz, u şu yerda 2 kun turadi.'),
        h('a', { class: 'btn primary', href: '/practice' }, icon('test', 'sm'), 'Test yeçiş')),
    h('details', { class: 'rv-rule' },
      h('summary', {}, icon('info', 'sm'), 'Qanday hisoblanadi?'),
      h('ul', {},
        h('li', {}, 'Bölim böyiça testda 70% dan past natija olsangiz — bölim navbatga tuşadi.'),
        h('li', {}, 'Bölimni öqiyotganda belgilasangiz ham navbatga tuşadi.'),
        h('li', {}, 'Har bir bölim navbatda 2 kun (48 soat) turadi, keyin öziça öçadi — yiğilib qolmaydi.'),
        h('li', {}, 'Şu bölimdan qayta test topşirib 70% va undan yuqori olsangiz, darhol öçadi. Yana past olsangiz, yana 2 kunga qöşiladi.'))));
}
