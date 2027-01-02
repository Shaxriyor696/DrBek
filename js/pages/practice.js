import { h, icon, mount, toast, rid, emptyBox, confirmBox, fmtDate, inline, ring } from '../ui.js?v=c2a5d379';
import { get, post, put } from '../api.js?v=c2a5d379';
import { setDirty } from '../main.js?v=c2a5d379';

const pct = (a) => (a.percent === null || a.percent === undefined ? '—' : `${a.percent}%`);

export async function practice({ el, query, navigate, state }) {
  const d = await get('/api/practice/overview');
  const withQ = d.topics.filter((t) => t.available > 0);
  let scopeType = query.lesson ? 'lesson' : 'topic';
  let scopeId = query.lesson || query.topic || withQ[0]?.id || '';
  let count = 10; let mode = 'practice';

  // Two plain choices instead of one long mixed list: first the topic (01–15), then a section
  // of it or the whole topic. On a phone the native picker shows each list on its own.
  withQ.sort((a, b) => String(a.id).localeCompare(String(b.id)));
  let topic = (scopeType === 'lesson' ? withQ.find((t) => t.lessons.some((l) => l.id === scopeId)) : withQ.find((t) => t.id === scopeId)) || withQ[0];
  const topicSel = h('select', { id: 'q-topic', 'aria-label': 'Mavzu' },
    withQ.map((t) => h('option', { value: t.id, selected: t === topic }, `${t.id}. ${t.title}`)));
  const lessonSel = h('select', { id: 'q-lesson', 'aria-label': 'Bölim' });
  const fillLessons = () => {
    const ls = topic.lessons.filter((l) => l.available > 0);
    mount(lessonSel, h('option', { value: '' }, `Butun mavzu (${topic.available} ta savol)`),
      ls.map((l, k) => h('option', { value: l.id, selected: scopeType === 'lesson' && scopeId === l.id }, `${k + 1}. ${l.title} (${l.available} ta savol)`)));
    if (!(scopeType === 'lesson' && ls.some((l) => l.id === scopeId))) { scopeType = 'topic'; scopeId = topic.id; }
    hint();
  };
  // One plain sentence under the count, so "5 / 10 / 20" and "30 ta savol" no longer look like
  // two different numbers for the same thing.
  const countHint = h('p', { class: 'q-hint' });
  const modeHint = h('p', { class: 'q-hint' });
  const avail = () => (scopeType === 'lesson' ? topic.lessons.find((l) => l.id === scopeId)?.available : topic.available) || 0;
  function hint() {
    const n = avail();
    countHint.textContent = n
      ? `Bu yerda jami ${n} ta savol bor. Har safar ${Math.min(count, n)} tasi tasodifiy tanlanadi — qayta topşirsangiz, boşqa savollar ham çiqadi.`
      : '';
    modeHint.textContent = mode === 'exam' ? 'Javoblar va natija test oxirida körsatiladi.' : 'Har savoldan keyin töğri javob va izoh darhol körsatiladi.';
  }
  if (topic) fillLessons();
  topicSel.addEventListener('change', () => { topic = withQ.find((t) => t.id === topicSel.value); scopeType = 'topic'; scopeId = topic.id; fillLessons(); });
  lessonSel.addEventListener('change', () => { if (lessonSel.value) { scopeType = 'lesson'; scopeId = lessonSel.value; } else { scopeType = 'topic'; scopeId = topic.id; } hint(); });
  const chipGroup = (vals, cur, set, label) => {
    const bs = vals.map(([v, l]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(v === cur), onclick: () => { set(v); hint(); bs.forEach((b, i) => b.setAttribute('aria-pressed', String(vals[i][0] === v))); } }, l));
    return h('div', { class: 'row', role: 'group', 'aria-label': label, style: { flexWrap: 'wrap' } }, bs);
  };
  let key = rid();
  const startBtn = h('button', { type: 'button', class: 'btn primary' }, icon('test'), 'Testni boşlaş');
  startBtn.addEventListener('click', async () => {
    if (!scopeId) return;
    startBtn.disabled = true;
    try {
      const r = await post('/api/quiz-attempts', { scopeType, scopeId, count, mode, clientKey: key });
      if (r.insufficient) toast(`Bu yerda faqat ${r.available} ta savol bor — hammasi berildi.`);
      key = rid();
      navigate(`/practice/${r.attemptId}`);
    } catch (e) { toast(e.message); startBtn.disabled = false; }
  });

  const setup = withQ.length ? h('section', { class: 'card pad stack q-setup' },
    h('h2', { style: { margin: 0 } }, 'Yangi test'),
    h('div', { class: 'field' }, h('label', { for: 'q-topic' }, 'Mavzu'), topicSel),
    h('div', { class: 'field' }, h('label', { for: 'q-lesson' }, 'Bölim'), lessonSel),
    h('div', { class: 'field' }, h('span', { class: 'q-lbl' }, 'Testda neçta savol bölsin?'), chipGroup([[5, '5 ta'], [10, '10 ta'], [20, '20 ta']], count, (v) => { count = v; }, 'Testda neçta savol bölsin?'), countHint),
    h('div', { class: 'field' }, h('span', { class: 'q-lbl' }, 'Rejim'), chipGroup([['practice', 'Maşq'], ['exam', 'Imtihon']], mode, (v) => { mode = v; }, 'Rejim'), modeHint),
    startBtn)
    : emptyBox('test', 'Test savollari hali tayyor emas', 'Savollar faqat tekşirilgan manbadan tuziladi. Hozirça savollar yöq.');

  // History as tappable cards (a table was cramped on a phone): score on the left, title and
  // details in the middle, the whole card opens the result or continues the test.
  const tone = (p) => (p >= 80 ? 'ok' : p >= 50 ? 'warn' : 'bad');
  // Only the last 2 days are listed, so the history stays short; older attempts still count in
  // the results page (accuracy, topics), they are just not shown here.
  const SHOW_MS = 48 * 3600e3;
  const recent = d.attempts.filter((a) => Date.now() - Date.parse(a.submittedAt || a.startedAt) < SHOW_MS);
  const hist = d.attempts.length ? h('section', { class: 'card pad att-card' },
    h('div', { class: 'att-head' }, h('h2', {}, 'Urinişlar tarixi'), h('span', { class: 'att-span' }, icon('clock', 'sm'), 'sönggi 2 kun')),
    recent.length ? h('div', { class: 'att-list' }, recent.map((a) => {
      const done = a.status === 'submitted';
      return h('a', { class: 'att', href: done ? `/practice/${a.id}/results` : `/practice/${a.id}` },
        h('div', { class: `att-score ${done ? tone(a.percent ?? 0) : 'wip'}` }, done ? pct(a) : icon('clock', 'sm')),
        h('div', { class: 'att-body' },
          h('div', { class: 'att-trow' }, h('span', { class: 'att-title' }, a.scopeTitle),
            a.isBest ? h('span', { class: 'att-tag best' }, 'Eng yaxşi') : a.isLatest ? h('span', { class: 'att-tag' }, 'Oxirgi') : null),
          h('div', { class: 'att-meta' },
            a.mode === 'exam' ? 'Imtihon' : 'Maşq', h('i'), done ? `${a.correct}/${a.total}` : 'Tugallanmagan', h('i'), fmtDate(a.submittedAt || a.startedAt, state.me.profile.timezone))),
        h('span', { class: 'att-go' }, done ? 'Natija' : 'Davom etiş', icon('arrowRight', 'sm')));
    })) : h('p', { class: 'att-none' }, 'Sönggi 2 kunda urinişlar yöq. Yangi test boşlang.')) : null;

  mount(el, h('h1', {}, 'Testlar'), h('p', { class: 'muted' }, 'Özingizni tekşiriş uçun ixtiyoriy testlar. Öqiş progressi testga boğliq emas.'),
    h('div', { class: 'grid', style: { gridTemplateColumns: 'minmax(0,1fr)', gap: '18px' } }, setup, hist));
}

export async function attempt({ el, params, navigate }) {
  const d = await get(`/api/quiz-attempts/${params.attemptId}`);
  if (d.attempt.status === 'submitted') { navigate(`/practice/${params.attemptId}/results`, { replace: true }); return; }
  const A = d.attempt; const Q = d.questions;
  let i = Math.max(0, Q.findIndex((q) => !q.selected)); if (i < 0) i = 0;
  const qnav = h('div', { class: 'qnav', role: 'list', 'aria-label': 'Savollar' });
  const card = h('div', {});
  const saveState = h('span', { class: 'xs muted', 'aria-live': 'polite' });
  setDirty(null);

  const drawNav = () => mount(qnav, Q.map((q, k) => h('button', { type: 'button', role: 'listitem', class: [q.selected ? 'answered' : '', k === i ? 'current' : '', q.flagged ? 'flag' : '', q.checked ? (q.correct ? 'right' : 'wrongq') : ''].join(' '), 'aria-label': `${k + 1}-savol${q.selected ? ', javob berilgan' : ''}${q.flagged ? ', belgilangan' : ''}`, 'aria-current': k === i ? 'step' : null, onclick: () => { i = k; draw(); } }, String(k + 1))));

  async function choose(q, optId) {
    if (q.checked) return;
    const prev = q.selected; q.selected = optId; draw();
    saveState.textContent = 'Saqlanmoqda…';
    try { await put(`/api/quiz-attempts/${A.id}/answers/${q.id}`, { optionId: optId, flagged: q.flagged }); saveState.textContent = 'Javob saqlandi'; }
    catch (e) { q.selected = prev; draw(); saveState.textContent = ''; toast(e.message); }
  }
  async function flag(q) {
    q.flagged = !q.flagged; draw();
    try { await put(`/api/quiz-attempts/${A.id}/answers/${q.id}`, { flagged: q.flagged }); } catch (e) { toast(e.message); }
  }
  async function check(q) {
    try { const r = await post(`/api/quiz-attempts/${A.id}/check`, { questionId: q.id }); Object.assign(q, { checked: true, correct: r.correct, answerOptionId: r.answerOptionId, explanation: r.explanation, source: r.source }); draw(); }
    catch (e) { toast(e.message); }
  }
  async function submit() {
    const un = Q.filter((q) => !q.selected).length;
    if (!(await confirmBox('Testni yakunlaş', un ? `${un} ta savolga javob berilmagan. Ular notöğri hisoblanadi. Yakunlaysizmi?` : 'Barça savollarga javob berdingiz. Yakunlaysizmi?', 'Yakunlaş'))) return;
    try { await post(`/api/quiz-attempts/${A.id}/submit`); navigate(`/practice/${A.id}/results`, { replace: true }); } catch (e) { toast(e.message); }
  }

  function draw() {
    drawNav();
    const q = Q[i];
    const answered = Q.filter((x) => x.selected).length;
    mount(card,
      h('div', { class: 'qtop' }, h('b', {}, `Savol ${i + 1}`, h('small', {}, ` / ${Q.length}`)),
        h('div', { class: 'qtop-r' }, q.unreviewed ? h('span', { class: 'badge warn' }, 'Tekşirilmagan') : null,
          h('button', { type: 'button', class: 'btn small', 'aria-pressed': String(q.flagged), onclick: () => flag(q) }, icon('flag', 'sm'), h('span', { class: 'fl-tx' }, q.flagged ? 'Belgilangan' : 'Keyinroq')))),
      h('div', { class: 'row', style: { flexWrap: 'nowrap', margin: '12px 0 0' } }, h('div', { class: 'progress grow', role: 'progressbar', 'aria-valuenow': answered, 'aria-valuemin': 0, 'aria-valuemax': Q.length, 'aria-label': 'Javob berilgan savollar' }, h('span', { style: { width: `${(answered / Q.length) * 100}%` } })), h('b', { class: 'q-pct' }, `${Math.round((answered / Q.length) * 100)}%`)),
      h('div', { class: 'stem' }, inline(q.stem)),
      h('div', { role: 'radiogroup', 'aria-label': 'Javob variantlari' }, q.options.map((o, k) => {
        const isSel = q.selected === o.id;
        const st = q.checked ? (o.id === q.answerOptionId ? 'right' : isSel ? 'wrong' : '') : '';
        return h('label', { class: `opt ${isSel ? 'sel' : ''} ${st}` },
          h('input', { type: 'radio', name: `q-${q.id}`, value: o.id, checked: isSel, disabled: q.checked, onchange: () => choose(q, o.id) }),
          h('span', { class: 'L' }, 'ABCDEF'[k]), h('span', { class: 'ot' }, inline(o.text)));
      })),
      q.checked ? h('div', { class: `banner ${q.correct ? 'ok' : 'danger'}`, style: { marginTop: '14px' } }, icon(q.correct ? 'checkCircle' : 'x', 'sm'), h('div', {}, h('b', {}, q.correct ? 'Töğri! ' : 'Notöğri. '), inline(q.explanation || ''),
        q.source ? h('div', { class: 'xs', style: { marginTop: '6px' } }, srcLink(q.source)) : null)) : null,
      A.mode === 'practice' && !q.checked
        ? h('button', { type: 'button', class: 'btn primary lg block', style: { marginTop: '18px' }, disabled: !q.selected, onclick: () => check(q) }, icon('check'), 'Javobni tekşiriş')
        : i < Q.length - 1 ? h('button', { type: 'button', class: 'btn primary lg block', style: { marginTop: '18px' }, onclick: () => { i++; draw(); } }, 'Keyingi savol', icon('right'))
          : h('button', { type: 'button', class: 'btn primary lg block', style: { marginTop: '18px' }, onclick: submit }, icon('flag'), 'Yakunlaş'),
      h('div', { class: 'q-nav2' },
        h('button', { type: 'button', class: 'btn', disabled: i === 0, onclick: () => { i--; draw(); } }, icon('left'), 'Oldingi'),
        h('button', { type: 'button', class: 'btn', disabled: i === Q.length - 1, onclick: () => { i++; draw(); } }, 'Ötkazib turiş', icon('right'))));
  }

  const scopeLabel = A.scopeType === 'lesson' ? 'Bölim' : A.scopeType === 'topic' ? 'Mavzu' : 'Qamrov';
  mount(el,
    h('div', { class: 'quiz-head' },
      h('span', { class: 'qi' }, icon('test')),
      h('div', { class: 'grow qh-tx' }, h('h1', {}, `${A.scopeTitle} böyiça test`), h('p', { class: 'muted' }, `${A.mode === 'exam' ? 'Imtihon rejimi' : 'Maşq rejimi'} · ${Q.length} savol`)),
      h('span', { class: 'pill' }, icon('cap', 'sm'), 'Ixtiyoriy test')),
    h('div', { class: 'quiz-layout' },
      h('div', {}, h('section', { class: 'card q-card', 'aria-live': 'polite' }, card)),
      h('aside', { class: 'stack', style: { gap: '18px' } },
        h('section', { class: 'card pad' }, h('h2', { style: { fontSize: '22px' } }, 'Savollar navigatsiyasi'), qnav,
          h('ul', { class: 'legend' }, h('li', {}, h('span', { class: 'sw a' }), 'Javob berilgan'), h('li', {}, h('span', { class: 'sw c' }), 'Joriy savol'), h('li', {}, h('span', { class: 'sw' }), 'Javob berilmagan'))),
        h('section', { class: 'card pad' },
          h('ul', { class: 'list info-list' },
            h('li', {}, icon('heart'), h('span', {}, h('b', {}, `${scopeLabel}: `), A.scopeTitle)),
            h('li', {}, icon('layers'), h('span', {}, h('b', {}, 'Rejim: '), A.mode === 'exam' ? 'imtihon (javoblar oxirida)' : 'maşq (har savolni tekşiriş)')),
            h('li', {}, icon('target'), h('span', {}, 'Test ixtiyoriy'))),
          h('button', { type: 'button', class: 'btn primary lg block', style: { marginTop: '16px' }, onclick: submit }, icon('flag'), 'Yakunlaş')))),
    h('div', { class: 'autosave' }, h('span', { class: 'row', style: { gap: '8px' } }, icon('cloud', 'sm'), saveState), h('span', {}, 'Manba: iMedu bölimlari · savollar tekşirilmagan')));
  saveState.textContent = 'Javoblar avtomatik saqlanadi';
  draw();
}

function srcLink(s) {
  if (!s) return null;
  const txt = `Manba: ${s.lessonTitle || (s.lessonId ? `${+s.lessonId.slice(2)}-bob` : '')}${s.printedPage ? `, kitob ${s.printedPage}-bet` : ''}${s.figure ? `, ${s.figure}` : ''}`;
  return s.lessonId && s.topicId ? h('a', { href: `/topics/${s.topicId}/sections/${s.lessonId}?tab=${/-f\d+$/.test(s.blockId || '') ? 'uzfull' : /-o\d+$/.test(s.blockId || '') ? 'full' : 'simple'}${s.blockId ? `#${s.blockId}` : ''}` }, txt) : h('span', {}, txt);
}

const MEDAL = '<svg viewBox="0 0 120 140" width="140" height="160" aria-hidden="true"><path d="M38 78 22 134l22-10 12 18 14-52Z" fill="#0B66D0"/><path d="M82 78l16 56-22-10-12 18-14-52Z" fill="#0B66D0"/><circle cx="60" cy="56" r="46" fill="#E9B949"/><circle cx="60" cy="56" r="37" fill="#F5D16E" stroke="#D49B21" stroke-width="3"/><path d="m60 34 7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2Z" fill="#D49B21"/></svg>';

export async function results({ el, params, navigate }) {
  const d = await get(`/api/quiz-attempts/${params.attemptId}/results`);
  const A = d.attempt;
  const c = d.items.filter((x) => x.result === 'correct').length;
  const w = d.items.filter((x) => x.result === 'wrong').length;
  const u = d.items.filter((x) => x.result === 'unanswered').length;
  const wrong = d.items.filter((x) => x.result !== 'correct');
  const topicId = d.items[0]?.source?.topicId || (A.scopeType === 'topic' ? A.scopeId : null);
  const tp = topicId ? await get(`/api/topics/${topicId}`).catch(() => null) : null;
  const vis = tp ? tp.sections.filter((s) => s.visible) : [];
  const read = vis.filter((s) => s.progress.completed).length;
  const retry = async (type, id) => {
    try { const r = await post('/api/quiz-attempts', { scopeType: type, scopeId: id, count: 10, mode: A.mode, clientKey: rid() }); navigate(`/practice/${r.attemptId}`); } catch (e) { toast(e.message); }
  };
  const mins = Math.floor(d.durationSec / 60); const secs = d.durationSec % 60;
  const p = Math.round(A.percent || 0);
  const item = (x, k) => h('details', { class: 'rv', open: k === 0 },
    h('summary', {}, h('span', { class: 'rv-n' }, `${k + 1} / ${wrong.length}`), h('span', { class: 'rv-stem' }, inline(x.stem)), h('span', { class: 'rv-chev' }, icon('chevDown', 'sm'))),
    h('div', { class: 'rv-opts' }, x.options.map((o) => {
      const ok = o.id === x.answerOptionId; const bad = o.id === x.selected && !ok;
      return h('div', { class: `rv-opt ${ok ? 'ok' : bad ? 'bad' : ''}` },
        h('span', { class: 'rv-mk', 'aria-hidden': 'true' }, ok ? icon('check', 'sm') : bad ? icon('x', 'sm') : null),
        h('span', { class: 'rv-tx' }, inline(o.text), ok ? h('small', {}, 'Töğri javob') : bad ? h('small', {}, 'Sizning javobingiz') : null));
    })),
    x.result === 'unanswered' ? h('p', { class: 'rv-note' }, 'Bu savolga javob berilmagan.') : null,
    h('div', { class: 'rv-exp' }, h('b', {}, 'Izoh'), h('div', {}, inline(x.explanation || '')), h('div', { class: 'rv-src' }, srcLink({ ...x.source, lessonId: x.lessonId, lessonTitle: x.lessonTitle, topicId: x.source?.topicId }))));
  const recLessons = [...new Map(wrong.map((x) => [x.lessonId, x])).values()].slice(0, 3);
  const recs = (recLessons.length ? recLessons : d.items.slice(0, 2)).map((x) => {
    const sec = tp?.sections.find((s) => s.id === x.lessonId);
    return h('a', { class: 'rec', href: `/topics/${x.source?.topicId || topicId}/sections/${x.lessonId}` },
      h('img', { src: tp ? tp.topic.cardImage.replace(/\.webp$/, '_wide.webp?v=4') : '/assets/topics/topic_03_wide.webp?v=4', alt: '', loading: 'lazy', decoding: 'async' }),
      h('div', { class: 'rec-tx' }, h('b', {}, x.lessonTitle), h('span', {}, `${tp ? `${tp.topic.id} ${tp.topic.title} · ` : ''}${sec ? `${String(sec.order).padStart(2, '0')}-bölim` : ''}`)), icon('right', 'sm'));
  });
  mount(el,
    h('div', { style: { marginBottom: '16px' } }, h('h1', { style: { margin: 0 } }, 'Natijangiz va keyingi qadam'), h('p', { class: 'sub', style: { margin: '4px 0 0' } }, `${A.scopeTitle} · ${A.mode === 'exam' ? 'Imtihon' : 'Maşq'} natijasi${A.isBest ? ' · eng yaxşi natija' : ''}`)),
    h('section', { class: 'rs-hero' },
      (() => { const r = h('div', { class: 'rs-ring' }, ring(p, 112, `${p}% töğri`), h('b', {}, `${p}%`)); return r; })(),
      h('div', { class: 'rs-main' },
        h('div', { class: 'rs-title' }, p >= 80 ? 'Ajoyib natija!' : p >= 50 ? 'Yaxşi, yana biroz!' : 'Mavzuni takrorlang'),
        h('div', { class: 'rs-stats' },
          h('span', { class: 'ok' }, icon('check', 'sm'), h('b', {}, c), ' töğri'),
          h('span', { class: 'bad' }, icon('x', 'sm'), h('b', {}, w), ' xato'),
          u ? h('span', {}, h('b', {}, u), ' javobsiz') : null,
          h('span', {}, icon('clock', 'sm'), h('b', {}, `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`))))),
    h('section', { class: 'rs-prog' },
      h('div', { class: 'rs-row' }, h('span', { class: 'rs-ic' }, icon('book', 'sm')),
        h('div', { class: 'grow' }, h('div', { class: 'rs-line' }, h('b', {}, 'Öqiş'), h('span', {}, `${read} / ${vis.length} bölim`)),
          h('div', { class: 'rs-bar' }, h('i', { style: { width: `${vis.length ? (read / vis.length) * 100 : 0}%` } })))),
      h('div', { class: 'rs-row' }, h('span', { class: 'rs-ic' }, icon('target', 'sm')),
        h('div', { class: 'grow' }, h('div', { class: 'rs-line' }, h('b', {}, 'Test'), h('span', {}, `${c} / ${A.total} töğri`)),
          h('div', { class: 'rs-bar' }, h('i', { style: { width: `${p}%` } }))))),
    h('div', { class: 'res-grid' },
      h('section', {}, h('h2', { class: 'rs-h2' }, wrong.length ? 'Xatolarni tuşunib oling' : 'Barça javoblar töğri!'),
        wrong.length ? h('div', { class: 'stack' }, wrong.map(item)) : h('div', { class: 'card pad' }, h('p', { style: { margin: 0 } }, 'Ajoyib natija. Keyingi bölimga öting yoki boşqa mavzu testini yeçing.')),
        h('details', { class: 'card src-box', style: { marginTop: '14px' } }, h('summary', {}, h('span', { class: 'src-ic' }, icon('list')), `Barça savollar (${d.items.length})`, h('span', { class: 'src-chev' }, icon('chevDown'))),
          h('ol', { class: 'small', style: { padding: '0 16px 14px 36px', margin: 0 } }, d.items.map((x) => h('li', { style: { margin: '6px 0' } }, inline(x.stem), ' — ', h('b', { style: { color: x.result === 'correct' ? 'var(--primary)' : 'var(--danger)' } }, x.result === 'correct' ? 'töğri' : x.result === 'wrong' ? 'xato' : 'javobsiz')))))),
      h('section', { class: 'rs-recs' }, h('h2', { class: 'rs-h2' }, 'Keyingi örganiş uçun tavsiyalar'), h('div', { class: 'rec-list' }, recs),
        d.history.length > 1 ? h('div', { class: 'rs-hist' }, h('b', {}, 'Urinişlar: '), d.history.slice(0, 5).map((x, k) => [k ? ', ' : '', h('a', { href: `/practice/${x.id}/results` }, `${Math.round(x.percent)}%`)])) : null)),
    h('section', { class: 'rs-foot' },
      h('a', { href: topicId ? `/topics/${topicId}` : '/practice', class: 'rs-back', 'aria-label': tp ? `${tp.topic.title} mavzusiga qaytiş` : 'Testlarga qaytiş', title: tp ? `${tp.topic.title} mavzusiga qaytiş` : 'Testlarga qaytiş' }, icon('left')),
      wrong.length ? h('button', { type: 'button', class: 'btn', onclick: () => retry('mistakes', A.id) }, icon('refresh', 'sm'), 'Xatolarni qayta') : null,
      A.scopeType !== 'mistakes' ? h('button', { type: 'button', class: 'btn primary', onclick: () => retry(A.scopeType, A.scopeId) }, icon('refresh', 'sm'), 'Yangi uriniş') : null));
}
