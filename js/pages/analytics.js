import { h, icon, mount, fmtMin, uiZoom, toast, modal } from '../ui.js?v=d2b5e317';
import { get, patch } from '../api.js?v=d2b5e317';
import { state } from '../main.js?v=d2b5e317';
import { ringBox, kpi, bar } from './home.js?v=d2b5e317';

const RANGES = [['day', 'Kunlik'], ['week', 'Haftalik'], ['month', 'Oylik']];
const MON = ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'];
const MONTHS_L = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const WD = ['Du', 'Se', 'Ç', 'Pa', 'Ju', 'Şa', 'Ya'];
const WD_FULL = ['Duşanba', 'Seşanba', 'Çorşanba', 'Payşanba', 'Juma', 'Şanba', 'Yakşanba'];
const wdIdx = (key) => (new Date(`${key}T12:00:00Z`).getUTCDay() + 6) % 7;
const dayNum = (key) => +key.slice(8, 10);
const NS = 'http://www.w3.org/2000/svg';

// Four results as one tilted, glassy 3D pie that is exact: the disc is cut into four equal
// quarters, one per measure, and inside each quarter the strong slice covers exactly that
// measure's percent of the quarter (40% → 40% of it); the pale slice is what is left. Quarters
// are pulled slightly apart and every slice is drawn back-to-front with its own side walls.
const PIE_C = {
  blue: { a: '#6FA8F7', b: '#2F7FEA', d: '#1F5FBF', l: '#BCD7FB', m: '#8EB5EC', t: '#0E3A7A' },
  violet: { a: '#B39BFA', b: '#7C5CEB', d: '#5B3DC4', l: '#D8CCFC', m: '#B19EEE', t: '#371D8C' },
  green: { a: '#6FD8A6', b: '#25AE6E', d: '#178553', l: '#B7EBD3', m: '#84D0AC', t: '#0B5233' },
  amber: { a: '#FBC274', b: '#EE922F', d: '#C26F14', l: '#FCDDB2', m: '#EDBB7C', t: '#6E3906' },
};
function pie3d(items) {
  const W = 240, cx = 120, cy = 92, rx = 106, ry = 76, D = 16, X = 0;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${cy + ry + D + 14}`);
  svg.setAttribute('class', 'pie3d');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', items.map((it) => `${it.label}: ${it.none ? 'yöq' : `${it.pct}%`}`).join(', '));
  const el = (t, a, parent = svg) => { const e = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); parent.appendChild(e); return e; };
  const defs = el('defs', {});
  defs.innerHTML = Object.entries(PIE_C).map(([k, c]) => `<linearGradient id="pg-${k}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient>`).join('')
    + '<radialGradient id="pie-gloss" cx="0.35" cy="0.2" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="pie-wall" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#0B1F3F" stop-opacity="0"/><stop offset="1" stop-color="#0B1F3F" stop-opacity=".16"/></linearGradient>'
    + '<filter id="pie-sh" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>';
  el('ellipse', { cx, cy: cy + D + 8, rx: rx * 0.9, ry: ry * 0.5, fill: '#1F3B66', opacity: '.18', filter: 'url(#pie-sh)' });
  const g = el('g', {});
  const f = (n) => n.toFixed(2);
  const Q = Math.PI / 2;
  const draw = (k) => {
    g.replaceChildren();
    const slices = [], labels = [];
    items.forEach((it, i) => {
      const a0 = -Q + i * Q, a1 = a0 + Q, m = a0 + Q / 2, cut = a0 + Q * (it.pct / 100) * k;
      const ox = cx + X * Math.cos(m), oy = cy + X * Math.sin(m);
      if (cut - a0 > 0.001) slices.push({ a0, a1: cut, ox, oy, top: `url(#pg-${it.color})`, wall: PIE_C[it.color].d });
      if (a1 - cut > 0.001) slices.push({ a0: cut, a1, ox, oy, top: PIE_C[it.color].l, wall: PIE_C[it.color].m });
      labels.push({ it, m, ox, oy });
    });
    slices.sort((p, q) => Math.sin((p.a0 + p.a1) / 2) - Math.sin((q.a0 + q.a1) / 2)).forEach(({ a0, a1, ox, oy, top, wall }) => {
      const P = (t) => [ox + rx * Math.cos(t), oy + ry * Math.sin(t)];
      const [x0, y0] = P(a0), [x1, y1] = P(a1);
      el('path', { d: `M${f(ox)},${f(oy + D)}L${f(x0)},${f(y0 + D)}A${rx},${ry} 0 0 1 ${f(x1)},${f(y1 + D)}Z`, fill: wall }, g);
      for (const [x, y] of [[x0, y0], [x1, y1]]) el('path', { d: `M${f(ox)},${f(oy)}L${f(x)},${f(y)}L${f(x)},${f(y + D)}L${f(ox)},${f(oy + D)}Z`, fill: wall }, g);
      const b0 = Math.max(a0, 0), b1 = Math.min(a1, Math.PI);
      if (b1 - b0 > 0.001) {
        const [u0, v0] = P(b0), [u1, v1] = P(b1);
        el('path', { d: `M${f(u0)},${f(v0)}A${rx},${ry} 0 0 1 ${f(u1)},${f(v1)}L${f(u1)},${f(v1 + D)}A${rx},${ry} 0 0 0 ${f(u0)},${f(v0 + D)}Z`, fill: wall }, g);
      }
      el('path', { d: `M${f(ox)},${f(oy)}L${f(x0)},${f(y0)}A${rx},${ry} 0 0 1 ${f(x1)},${f(y1)}Z`, fill: top, stroke: top, 'stroke-width': '.6' }, g);
    });
    // one smooth disc: soft shade down the side wall, thin white quarter lines, a light rim and gloss
    el('path', { d: `M${cx - rx},${cy}A${rx},${ry} 0 0 0 ${cx + rx},${cy}L${cx + rx},${cy + D}A${rx},${ry} 0 0 1 ${cx - rx},${cy + D}Z`, fill: 'url(#pie-wall)', 'pointer-events': 'none' }, g);
    for (let i = 0; i < 4; i++) { const t = -Q + i * Q; el('line', { x1: cx, y1: cy, x2: f(cx + rx * Math.cos(t)), y2: f(cy + ry * Math.sin(t)), stroke: '#fff', 'stroke-width': '1.6', 'stroke-opacity': '.95', 'stroke-linecap': 'round' }, g); }
    el('line', { x1: cx, y1: cy + ry, x2: cx, y2: cy + ry + D, stroke: '#fff', 'stroke-width': '1.4', 'stroke-opacity': '.8' }, g);
    el('ellipse', { cx, cy, rx, ry, fill: 'url(#pie-gloss)', stroke: '#fff', 'stroke-width': '1.4', 'stroke-opacity': '.7', 'pointer-events': 'none' }, g);
    labels.forEach(({ it, m, ox, oy }) => {
      const t = el('text', { x: f(ox + rx * 0.55 * Math.cos(m)), y: f(oy + ry * 0.55 * Math.sin(m) + 6), 'text-anchor': 'middle', class: 'pie-pct', fill: PIE_C[it.color].t }, g);
      t.textContent = it.none ? '—' : `${Math.round(it.pct * k)}%`;
    });
  };
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (still) draw(1);
  else {
    draw(0);
    const t0 = performance.now();
    const step = (now) => { const p = Math.min(1, (now - t0) / 900); draw(1 - (1 - p) ** 3); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  return svg;
}
// Today's goal as a stopwatch: a lavender case with a crown and a side button, a white dial with
// minute ticks, and the progress drawn round the dial in a violet→blue arc. Text sits in the middle.
function stopwatch(pct, big, label) {
  const S = 150, cx = 75, cy = 84, R = 56, r = 46;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${S} ${S + 6}`);
  svg.setAttribute('class', 'sw-svg');
  svg.setAttribute('aria-hidden', 'true');
  const C = 2 * Math.PI * (R - 5);
  const p = Math.max(0, Math.min(100, pct));
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2, l = i % 3 === 0 ? 6 : 3.5;
    const x0 = cx + Math.sin(a) * (r - 3), y0 = cy - Math.cos(a) * (r - 3), x1 = cx + Math.sin(a) * (r - 3 - l), y1 = cy - Math.cos(a) * (r - 3 - l);
    return `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#2A3A66" stroke-opacity="${i % 3 === 0 ? '.75' : '.4'}" stroke-width="${i % 3 === 0 ? 2.2 : 1.6}" stroke-linecap="round"/>`;
  }).join('');
  svg.innerHTML = '<defs>'
    + '<linearGradient id="sw-case" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4DCFF"/><stop offset="1" stop-color="#B9A8F5"/></linearGradient>'
    + '<linearGradient id="sw-arc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#3D7BEA"/></linearGradient>'
    + '<radialGradient id="sw-face" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#F1EEFD"/></radialGradient>'
    + '<filter id="sw-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#5B47C9" flood-opacity=".22"/></filter>'
    + '</defs>'
    + `<rect x="${cx - 7}" y="${cy - R - 16}" width="14" height="12" rx="3" fill="#A996F2"/>`
    + `<rect x="${cx - 15}" y="${cy - R - 24}" width="30" height="11" rx="5" fill="url(#sw-case)" stroke="#9C88EE" stroke-width="1"/>`
    + `<g transform="rotate(42 ${cx} ${cy})"><rect x="${cx - 6}" y="${cy - R - 12}" width="12" height="10" rx="3" fill="#B3A2F4"/></g>`
    + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#sw-case)" filter="url(#sw-sh)"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${R - 5}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="7"/>`
    + `<circle class="sw-arc" cx="${cx}" cy="${cy}" r="${R - 5}" fill="none" stroke="url(#sw-arc)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" data-to="${(C * (1 - p / 100)).toFixed(1)}"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sw-face)"/>`
    + ticks
    + `<circle cx="${cx}" cy="${cy - r + 4}" r="3.2" fill="#3D7BEA"/>`;
  const arc = svg.querySelector('.sw-arc');
  if (p > 0) requestAnimationFrame(() => requestAnimationFrame(() => { arc.style.strokeDashoffset = arc.dataset.to; }));
  return h('div', { class: 'sw', role: 'img', 'aria-label': label }, svg,
    h('div', { class: 'sw-label' }, h('b', {}, big), h('small', {}, 'daqiqa')));
}
function pieCard(items) {
  return h('section', { class: 'card pad pie-card' },
    h('div', { class: 'pie-head' }, h('h3', {}, 'Umumiy natija'), h('p', { class: 'small muted' }, 'Har çorak — bitta körsatkiç, töq qismi — aniq foiz')),
    h('div', { class: 'pie-body' },
      h('div', { class: 'pie-fig' }, pie3d(items.map((it) => ({ ...it, none: it.pct == null, pct: it.pct == null ? 0 : Math.max(0, Math.min(100, it.pct)) })))),
      h('ul', { class: 'pie-legend' }, items.map((it) => h('li', { class: `pl-${it.color}` },
        h('span', { class: 'pl-ic' }, icon(it.icon)),
        h('span', { class: 'pl-tx' }, h('span', { class: 'pl-l' }, it.label), h('span', { class: 'pl-v' }, h('b', {}, it.value), it.of ? h('small', {}, ` / ${it.of}`) : null)))))));
}

// "11–17 noyabr" / "28 oktabr – 3 noyabr" for a run of day keys
function spanText(first, last) {
  const m1 = +first.slice(5, 7) - 1; const m2 = +last.slice(5, 7) - 1;
  return m1 === m2 ? `${dayNum(first)}–${dayNum(last)} ${MONTHS_L[m2]}` : `${dayNum(first)} ${MONTHS_L[m1]} – ${dayNum(last)} ${MONTHS_L[m2]}`;
}

// Reading-rhythm chart: one series (minutes), so one hue. Bars have rounded data-ends on a
// flat baseline; the current bucket is solid, the rest lighter; a dashed reference line marks
// the average. Only the peak and the current bucket carry value labels; every bar has a
// hover/focus tooltip with the exact value.
function rhythmChart(rows, { labels, sub, fullLabels, currentIdx, avg }) {
  // drawn in real pixels at the container's width (redrawn on resize), so the height and the
  // text size stay fixed instead of the whole chart scaling up on wide screens
  const L = 36; const R = 12; const T = 26; const B = 44;
  const vals = rows.map((r) => Math.round(r.activeMinutes));
  const max = Math.max(...vals, 0);
  const step = max <= 10 ? 2 : max <= 25 ? 5 : max <= 60 ? 10 : 30;
  const vmax = Math.max(step * 3, Math.ceil((max * 1.15) / step) * step);
  let H = 300;
  const y = (v) => H - B - ((H - B - T) * v) / vmax;
  const wrap = h('div', { class: 'rh-chart' });
  const tip = h('div', { class: 'rh-tip', role: 'status', 'aria-live': 'polite' });
  const render = (W) => {
  H = W < 560 ? 200 : 300;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('class', 'chart rh-svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `Öqiş vaqti: ${rows.map((r, i) => `${fullLabels[i]} ${vals[i]} daqiqa`).join(', ')}`);
  const el = (t, a, txt, parent = svg) => { const e = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (txt !== undefined) e.textContent = txt; parent.appendChild(e); return e; };
  const defs = el('defs', {});
  defs.innerHTML = '<linearGradient id="rh-soft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD3F7"/><stop offset="1" stop-color="#B9C8FF"/></linearGradient>'
    + '<linearGradient id="rh-now" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B5CF6"/><stop offset=".55" stop-color="#4F6BEF"/><stop offset="1" stop-color="#0B66D0"/></linearGradient>';
  for (let v = 0; v <= vmax; v += step) {
    el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: v === 0 ? '#C3D4E8' : '#E6EDF5', 'stroke-width': 1 });
    el('text', { x: L - 8, y: y(v) + 4, 'font-size': 11.5, 'text-anchor': 'end', fill: '#788595' }, v);
  }
  const n = rows.length; const bw = (W - L - R) / n; const w = Math.min(44, bw * 0.56);
  const bars = [];
  rows.forEach((r, i) => {
    const v = vals[i]; const cx = L + i * bw + bw / 2; const x = cx - w / 2; const top = y(v); const base = y(0);
    const now = i === currentIdx;
    const g = el('g', { class: `rh-col${now ? ' now' : ''}`, tabindex: 0, role: 'listitem', 'aria-label': `${fullLabels[i]}: ${v} daqiqa` });
    el('rect', { x: L + i * bw, y: T - 10, width: bw, height: H - B - T + 10, fill: 'transparent', class: 'rh-hit' }, undefined, g);
    if (v > 0) {
      const hh = Math.max(3, base - top); const rr = Math.min(6, hh / 2, w / 2); const yt = base - hh;
      el('path', { d: `M${x},${base} V${yt + rr} Q${x},${yt} ${x + rr},${yt} H${x + w - rr} Q${x + w},${yt} ${x + w},${yt + rr} V${base} Z`, fill: now ? 'url(#rh-now)' : 'url(#rh-soft)', class: 'rh-bar' }, undefined, g);
    } else {
      el('rect', { x, y: base - 3, width: w, height: 3, rx: 1.5, fill: '#D4E0EF' }, undefined, g);
    }
    if (v > 0 && (v === max || now)) el('text', { x: cx, y: top - 8, 'font-size': 13, 'font-weight': 800, 'text-anchor': 'middle', fill: '#0B1F3F' }, v, g);
    el('text', { x: cx, y: H - B + 20, 'font-size': 12.5, 'font-weight': now ? 800 : 600, 'text-anchor': 'middle', fill: now ? '#6D4AE0' : '#4C5F7A' }, labels[i], g);
    if (sub) el('text', { x: cx, y: H - B + 36, 'font-size': 11, 'text-anchor': 'middle', fill: '#97A1AE' }, sub[i], g);
    bars.push({ g, cx, top: v > 0 ? top : y(0) - 3, v, i });
  });
  if (avg > 0) {
    const ya = y(avg);
    el('line', { x1: L, x2: W - R, y1: ya, y2: ya, stroke: '#E07A5F', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
    const lbl = `örtaça ${avg < 10 ? Math.round(avg * 10) / 10 : Math.round(avg)} daq`;
    el('rect', { x: W - R - 104, y: ya - 21, width: 104, height: 17, rx: 8.5, fill: '#FFF1EC' });
    el('text', { x: W - R - 52, y: ya - 9, 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', fill: '#9A3F27' }, lbl);
  }
  const show = (b) => {
    bars.forEach((o) => o.g.classList.toggle('hover', o === b));
    tip.textContent = '';
    tip.append(h('b', {}, fullLabels[b.i]), h('span', {}, b.v ? `${b.v} daqiqa öqilgan` : 'Öqilmagan'));
    const bw = svg.getBoundingClientRect().width / uiZoom(); const sx = bw / W;
    tip.style.left = `${Math.min(Math.max(b.cx * sx, 70), bw - 70)}px`;
    tip.style.top = `${Math.max(0, b.top * sx - 12)}px`;
    tip.classList.add('on');
  };
  const hide = () => { bars.forEach((o) => o.g.classList.remove('hover')); tip.classList.remove('on'); };
  bars.forEach((b) => { b.g.addEventListener('mouseenter', () => show(b)); b.g.addEventListener('focus', () => show(b)); b.g.addEventListener('mouseleave', hide); b.g.addEventListener('blur', hide); });
  wrap.replaceChildren(svg, tip);
  };
  let lastW = 0;
  const fit = () => { const w = Math.round(wrap.clientWidth); if (w > 0 && w !== lastW) { lastW = w; render(Math.max(320, w)); } };
  render(720);
  new ResizeObserver(() => requestAnimationFrame(fit)).observe(wrap);
  return wrap;
}

// 14-day activity heatmap: sequential teal, light → dark by minutes; today is outlined.
const heatLevel = (m) => (m <= 0 ? 0 : m < 5 ? 1 : m < 15 ? 2 : m < 30 ? 3 : 4);
function heatmap(days, today) {
  return h('div', { class: 'hm' },
    h('div', { class: 'hm-grid', role: 'list' }, days.map((d) => {
      const m = Math.round(d.activeMinutes); const lv = heatLevel(m);
      return h('div', { class: `hm-cell l${lv}${d.bucket === today ? ' today' : ''}`, role: 'listitem', title: `${dayNum(d.bucket)} ${MONTHS_L[+d.bucket.slice(5, 7) - 1]}, ${WD_FULL[wdIdx(d.bucket)]}: ${m ? `${m} daqiqa` : 'öqilmagan'}` },
        h('span', { class: 'hm-wd' }, WD[wdIdx(d.bucket)]), h('b', {}, dayNum(d.bucket)));
    })),
    h('div', { class: 'hm-legend', 'aria-hidden': 'true' }, h('span', {}, 'Kam'), [0, 1, 2, 3, 4].map((l) => h('i', { class: `hm-sw l${l}` })), h('span', {}, 'Köp')));
}

const scoreCls = (v) => (v === null ? 'n' : v >= 80 ? 'g' : v >= 60 ? 'y' : 'r');
const scoreWord = (v) => (v === null ? 'test yöq' : v >= 80 ? 'a’lo' : v >= 60 ? 'yaxshi' : 'takrorlang');

export async function analytics({ el, query }) {
  let range = RANGES.some(([k]) => k === query.range) ? query.range : 'week';
  const body = h('div', { class: 'an2' });
  const spanChip = h('span', { class: 'an2-span' });
  const btns = RANGES.map(([k, l]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(k === range), onclick: () => { range = k; btns.forEach((b, i) => b.setAttribute('aria-selected', String(RANGES[i][0] === k))); load(); } }, l));
  const rq = await get('/api/review-queue');

  // daily goal: the user sets any value (5–240 min) with − / + and a slider
  async function pickGoal(cur) {
    let v = cur || 30;
    const out = h('b', { class: 'gp-val' });
    const range = h('input', { type: 'range', min: 5, max: 240, step: 5, 'aria-label': 'Kunlik maqsad, daqiqa', class: 'gp-range' });
    const show = () => { out.textContent = v >= 60 ? `${Math.floor(v / 60)} soat${v % 60 ? ` ${v % 60} daq` : ''}` : `${v} daqiqa`; range.value = v; };
    const step = (d) => { v = Math.min(240, Math.max(5, v + d)); show(); };
    range.addEventListener('input', () => { v = +range.value; show(); });
    show();
    const body = h('div', { class: 'gp' },
      h('p', { class: 'muted small', style: { margin: '0 0 14px' } }, 'Har kuni neçça daqiqa öqimoqçisiz?'),
      h('div', { class: 'gp-row' },
        h('button', { type: 'button', class: 'gp-btn', 'aria-label': '5 daqiqa kam', onclick: () => step(-5) }, '−'), out,
        h('button', { type: 'button', class: 'gp-btn', 'aria-label': '5 daqiqa köp', onclick: () => step(5) }, '+')),
      range);
    const ok = await modal({ title: 'Kunlik maqsad', body, actions: [{ label: 'Bekor qiliş', value: false }, { label: 'Saqlaş', value: true, primary: true }] });
    if (!ok || v === cur) return;
    try { await patch('/api/profile', { dailyGoalMin: v }); if (state.me?.profile) state.me.profile.dailyGoalMin = v; toast(`Kunlik maqsad: ${v} daqiqa.`); load(); }
    catch (e) { toast(e.message || 'Saqlanmadi.'); }
  }

  async function load() {
    // Kunlik = last 14 days; Haftalik = this week's 7 days (vs the 7 before); Oylik = last 12 months
    const [dayA, dash] = await Promise.all([get('/api/analytics?range=day'), get('/api/dashboard').catch(() => null)]);
    // "Öqiş" opens the section read last, at the place it was left; with none yet, the topic list
    const c = dash?.continue && !dash.continue.archived ? dash.continue : null;
    const readHref = c ? `/topics/${c.topicId}/sections/${c.lessonId}${c.lastBlock ? `#${c.lastBlock}` : ''}` : '/topics';
    const a = range === 'month' ? await get('/api/analytics?range=month') : dayA;
    const all = a.series;
    const rows = range === 'week' ? all.slice(-7) : all;
    const prev = range === 'week' ? all.slice(0, 7) : range === 'month' ? all.slice(-2, -1) : null;
    const cur = range === 'month' ? all.slice(-1) : rows;
    const labels = rows.map((r) => (range === 'month' ? MON[+r.bucket.slice(5, 7) - 1] : WD[wdIdx(r.bucket)]));
    const sub = range === 'month' ? null : rows.map((r) => String(dayNum(r.bucket)));
    const fullLabels = rows.map((r) => (range === 'month' ? `${MONTHS_L[+r.bucket.slice(5, 7) - 1]} ${r.bucket.slice(0, 4)}` : `${WD_FULL[wdIdx(r.bucket)]}, ${dayNum(r.bucket)} ${MONTHS_L[+r.bucket.slice(5, 7) - 1]}`));
    const sumOf = (list) => list.reduce((t, r) => ({ min: t.min + r.activeMinutes, c: t.c + r.correct, q: t.q + r.questions }), { min: 0, c: 0, q: 0 });
    const sum = sumOf(range === 'month' ? cur : rows); const psum = prev ? sumOf(prev) : null;
    const acc = sum.q ? Math.round((sum.c / sum.q) * 100) : (a.allTimeAccuracy != null ? Math.round(a.allTimeAccuracy) : null);
    const delta = psum ? Math.round(sum.min - psum.min) : null;
    const activeDays = rows.filter((r) => r.activeMinutes > 0).length;
    const avg = rows.length ? rows.reduce((t, r) => t + r.activeMinutes, 0) / rows.length : 0;
    const peak = rows.reduce((b, r, i) => (r.activeMinutes > (rows[b]?.activeMinutes ?? -1) ? i : b), 0);
    const per = { day: 'sönggi 14 kun', week: 'şu hafta', month: 'şu oy' }[range];
    spanChip.textContent = '';
    spanChip.append(icon('calendar', 'sm'), range === 'month' ? `${MON[+all[0].bucket.slice(5, 7) - 1]} ${all[0].bucket.slice(0, 4)} – ${MON[+all.at(-1).bucket.slice(5, 7) - 1]} ${all.at(-1).bucket.slice(0, 4)}` : spanText(rows[0].bucket, rows.at(-1).bucket));

    // one rounding for every number on the goal card: whole minutes done (rounded down), so
    // done + left = goal and the percent matches the "done / goal" shown on the dial
    const gDone = Math.floor(dayA.todayMinutes); const left = Math.max(0, a.dailyGoal - gDone);
    const gPct = Math.min(100, Math.floor((gDone * 100) / a.dailyGoal));
    // Time quarter: minutes studied in the chosen period against the daily goal for that many days.
    const goalMin = a.dailyGoal * (range === 'month' ? new Date().getDate() : rows.length);
    const topicPct = Math.round((a.topicsRead / 15) * 100);
    const lessonPct = a.lessonsTotal ? Math.round((a.lessonsRead / a.lessonsTotal) * 100) : 0;
    const shownTopics = a.topics.filter((t) => t.read > 0 || t.quizzes > 0);
    const tRows = (shownTopics.length ? shownTopics : a.topics.slice(0, 3)).slice(0, 6);

    mount(body,
      h('div', { class: 'an2-top' },
          h('section', { class: 'card pad an2-goal', id: 'goal' },
            h('h3', { class: 'gl-title' }, h('span', { class: 'gl-ic' }, icon('target', 'sm')), 'Bugungi maqsad'),
            h('span', { class: 'gl-deco', 'aria-hidden': 'true' }, icon('steth')),
            h('div', { class: 'goal-row' },
              stopwatch(gPct, `${gDone} / ${a.dailyGoal}`, `Bugun ${gDone} daqiqa, maqsad ${a.dailyGoal}`),
              h('div', { class: 'goal-txt' },
                left > 0 ? [h('small', {}, 'Qolgan vaqt'), h('b', {}, `${left}`, h('i', {}, ' daqiqa')), h('span', { class: 'pill' }, `${gPct}% bajarildi`)]
                  : [h('small', {}, 'Bugungi maqsad'), h('b', {}, 'Bajarildi!'), h('span', { class: 'pill done' }, '100% ✓')])),
            h('div', { class: 'goal-foot' },
              h('button', { type: 'button', class: 'goal-pick', onclick: () => pickGoal(a.dailyGoal) }, icon('clock', 'sm'), h('span', {}, 'Maqsad: ', h('b', {}, `${a.dailyGoal} daqiqa`)), icon('edit', 'sm')),
              h('a', { class: 'goal-go', href: readHref, title: c ? `Davom etiş: ${c.lessonTitle}` : 'Mavzu tanlaş' }, c ? 'Öqiş' : 'Boşlaş', icon('right', 'sm')))),
      pieCard([
        { color: 'blue', icon: 'grid', label: 'Öqilgan mavzular', value: a.topicsRead, of: 15, pct: topicPct },
        { color: 'violet', icon: 'layers', label: 'Öqilgan bölimlar', value: a.lessonsRead, of: a.lessonsTotal, pct: lessonPct },
        { color: 'green', icon: 'target', label: 'Test aniqligi', value: acc === null ? 'test yöq' : `${acc}%`, pct: acc },
        { color: 'amber', icon: 'clock', label: 'Öqiş vaqti', value: Math.round(sum.min), of: `${goalMin} daq`, pct: goalMin ? Math.round((sum.min / goalMin) * 100) : 0 },
      ])),

      h('div', { class: 'an2-main' },
        h('section', { class: 'card pad an2-rhythm' },
          h('div', { class: 'an2-head' },
            h('div', {}, h('h3', {}, 'Öqiş ritmi'), h('p', { class: 'small muted' }, range === 'month' ? 'Oylar kesimida, daqiqada' : 'Kunlar kesimida faol öqiş vaqti, daqiqada')),
            h('div', { class: 'an2-pills' },
              h('span', { class: 'pill-stat' }, h('small', {}, 'Jami'), h('b', {}, fmtMin(rows.reduce((t, r) => t + r.activeMinutes, 0)))),
              h('span', { class: 'pill-stat' }, h('small', {}, range === 'month' ? 'Örtaça / oy' : 'Örtaça / kun'), h('b', {}, `${Math.round(avg)} daq`)),
              range === 'month' ? null : h('span', { class: 'pill-stat' }, h('small', {}, 'Faol kunlar'), h('b', {}, `${activeDays} / ${rows.length}`)))),
          rhythmChart(rows, { labels, sub, fullLabels, currentIdx: rows.length - 1, avg }),
          h('p', { class: 'an2-insight' }, icon('sparkles', 'sm'),
            h('span', {}, rows[peak]?.activeMinutes > 0 ? ['Eng faol: ', h('b', {}, fullLabels[peak]), ` — ${Math.round(rows[peak].activeMinutes)} daqiqa. Kunlik maqsadingiz ${a.dailyGoal} daqiqa.`] : 'Hali öqiş vaqti yöq — birinçi darsni oçing, grafik şu yerda paydo böladi.'))),

        h('div', { class: 'an2-side' },
          h('section', { class: 'card pad an2-heat' },
            h('div', { class: 'row between', style: { flexWrap: 'nowrap' } }, h('h3', {}, icon('calendar', 'sm'), '14 kunlik faollik'),
              h('span', { class: 'streak', title: 'Ketma-ket dars yoki test bilan ötgan kunlar' }, h('b', {}, a.streak ?? dayA.streak), ' kun seriya')),
            heatmap(dayA.series, dayA.today)))),

      h('div', { class: 'an2-bottom' },
        h('section', { class: 'card pad an2-topics' },
          h('h3', {}, icon('layers', 'sm'), 'Mavzular böyiça'),
          h('div', { class: 'tp-list', role: 'list' }, tRows.map((t) => {
            const pct = t.lessons ? Math.round((t.read / t.lessons) * 100) : 0;
            return h('a', { class: 'tp-row', role: 'listitem', href: `/topics/${t.id}`, 'aria-label': `${t.id} ${t.title}: ${t.read} / ${t.lessons} bölim, test ${t.quizAccuracy === null ? 'yöq' : `${t.quizAccuracy}%`}` },
              h('span', { class: 'tp-n' }, t.id),
              t.cardImage ? h('img', { class: 'tp-img', src: `${t.cardImage}?v=3`, alt: '', loading: 'lazy' }) : null,
              h('div', { class: 'tp-main' }, h('b', {}, t.title), h('div', { class: 'tp-prog' }, bar(pct), h('span', { class: 'xs muted' }, `${t.read}/${t.lessons} bölim`))),
              h('span', { class: `score ${scoreCls(t.quizAccuracy)}` }, t.quizAccuracy === null ? '—' : `${t.quizAccuracy}%`),
              icon('right', 'sm'));
          })),
          h('p', { class: 'xs muted', style: { margin: '10px 0 0' } }, shownTopics.length ? `${shownTopics.length} ta mavzuda faollik bor.` : 'Hali faollik yöq — dars öqing yoki test yeçing.')),

        h('section', { class: 'card rq-card' },
          h('div', { class: 'rq-head' },
            h('a', { class: 'rq-bot', href: '/assistant', title: 'Doktor AI ni oçiş', 'aria-label': 'Doktor AI ni oçiş' }, h('img', { src: '/assets/ai-mascot.webp', alt: '', width: 48, height: 48 })),
            h('div', {}, h('h3', {}, rq.items.length ? 'Takrorlaş tavsiyasi' : 'Hozirça takrorlaş şart emas'),
              h('p', {}, rq.items.length ? 'Şu bölimlarni yana bir köring' : 'Past natijali bölimlar şu yerda çiqadi'))),
          rq.items.length
            ? h('div', { class: 'rq-list' }, rq.items.slice(0, 3).map((it) => h('a', { class: 'rq-item', href: `/topics/${it.topicId}/sections/${it.lessonId}` },
                h('div', { class: 'rq-tx' }, h('b', {}, it.title),
                  h('span', {}, it.reason === 'low_score' ? ['Oxirgi test ', h('i', { class: `score ${scoreCls(it.percent)}` }, `${it.percent}%`)] : 'Siz belgilagansiz')),
                h('span', { class: 'rq-go' }, icon('refresh', 'sm'), 'Takrorlaş'))))
            : h('a', { class: 'btn primary rq-btn', href: '/practice' }, icon('test', 'sm'), 'Test yeçib köriş'))));
  }

  mount(el,
    h('div', { class: 'title-row an2-title' },
      h('div', {}, h('h1', {}, 'Örganişingiz raqamlarda'), h('p', { class: 'sub' }, 'Faollik, bilim va keyingi qadamlar — bir joyda.')),
      h('div', { class: 'row', style: { gap: '10px' } }, h('div', { class: 'seg', role: 'tablist', 'aria-label': 'Davr' }, btns), spanChip)),
    body);
  await load();
  if (query.focus === 'goal') document.getElementById('goal')?.scrollIntoView({ block: 'center' });
}
