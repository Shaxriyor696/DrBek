import { h, icon, mount, modal } from '../ui.js?v=b9f4c268';
import { get } from '../api.js?v=b9f4c268';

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

  const rules = () => modal({
    title: 'Qanday hisoblanadi?',
    body: h('ul', { class: 'rv-rules' },
      h('li', {}, 'Bölim böyiça testda 70% dan past natija olsangiz — bölim şu yerga tuşadi.'),
      h('li', {}, 'Bölimni öqiyotganda belgilasangiz ham şu yerga tuşadi.'),
      h('li', {}, 'Har bir bölim 2 kun (48 soat) turadi. Takrorlanmasa, öçib ketadi — yiğilib qolmaydi.'),
      h('li', {}, 'Qayta test topşirib 70% va undan yuqori olsangiz, darhol öçadi. Yana past olsangiz, yana 2 kunga qöşiladi.')),
    actions: [{ label: 'Tuşunarli', value: true, primary: true }],
  });

  mount(el,
    h('div', { class: 'rv-head' },
      h('h1', {}, 'Takrorlaş'),
      h('button', { type: 'button', class: 'rv-info', onclick: rules, 'aria-label': 'Qanday hisoblanadi?', title: 'Qanday hisoblanadi?' }, icon('info', 'sm'), 'Qanday hisoblanadi?')),
    items.length
      ? h('div', { class: 'rv-list' }, items.map(card))
      : h('section', { class: 'card pad rv-empty' },
        h('span', { class: 'rv-empty-ic' }, icon('checkCircle')),
        h('h3', {}, 'Hozirça takrorlaş kerak emas'),
        h('p', {}, 'Testda 70% dan past natija olsangiz yoki bölimni belgilasangiz, u şu yerda 2 kun turadi.'),
        h('a', { class: 'btn primary', href: '/practice' }, icon('test', 'sm'), 'Test yeçiş')));
}
