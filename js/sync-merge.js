// Merges two copies of a student's state (this device and the server, or two devices).
// Used by the page (demo-api.js) and by the Worker (worker/auth.js), so both sides agree.
// Lists are joined by id (the newer copy of an item wins), deleted ids live in `gone`
// so a deletion on one phone is not undone by the other, progress keeps the newer entry.
const LISTS = ['bookmarks', 'collections', 'notes', 'attempts', 'threads', 'messages'];
const stamp = (x) => [x?.updatedAt, x?.deletedAt, x?.submittedAt, x?.createdAt, x?.startedAt].filter(Boolean).sort().pop() || '';

function joinById(a = [], b = [], gone) {
  const m = new Map();
  for (const x of [...a, ...b]) {
    if (!x || !x.id || gone[x.id]) continue;
    const y = m.get(x.id);
    if (!y || stamp(x) > stamp(y) || (stamp(x) === stamp(y) && x.status === 'submitted')) m.set(x.id, x);
  }
  return [...m.values()];
}

function joinIntervals(a = [], b = []) {
  const all = [...a, ...b].filter((p) => Array.isArray(p) && p[1] > p[0]).sort((x, y) => x[0] - y[0]);
  const out = [];
  for (const [s, e] of all) { const l = out[out.length - 1]; if (l && s <= l[1]) l[1] = Math.max(l[1], e); else out.push([s, e]); }
  return out;
}

export function mergeState(a, b) {
  if (!a || typeof a !== 'object') return b || null;
  if (!b || typeof b !== 'object') return a;
  const gone = { ...(a.gone || {}), ...(b.gone || {}) };
  const out = { ...b, ...a, v: 1, gone };
  for (const k of LISTS) out[k] = joinById(a[k], b[k], gone);
  out.messages = out.messages.filter((m) => !gone[m.threadId]).sort((x, y) => (x.createdAt < y.createdAt ? -1 : 1));
  out.progress = { ...(b.progress || {}) };
  for (const [k, p] of Object.entries(a.progress || {})) {
    const q = out.progress[k];
    if (!q || (p.updatedAt || '') >= (q.updatedAt || '')) out.progress[k] = { ...p, completedAt: p.completedAt || q?.completedAt || null };
    else if (!q.completedAt && p.completedAt) out.progress[k] = { ...q, completedAt: p.completedAt };
  }
  out.answers = { ...(b.answers || {}) };
  for (const [id, ans] of Object.entries(a.answers || {})) out.answers[id] = { ...(out.answers[id] || {}), ...ans };
  for (const id of Object.keys(out.answers)) if (gone[id]) delete out.answers[id];
  out.intervals = joinIntervals(a.intervals, b.intervals);
  out.hbSeen = [...new Set([...(b.hbSeen || []), ...(a.hbSeen || [])])].slice(-200);
  const pa = a.profile || {}, pb = b.profile || {};
  out.profile = (pa.updatedAt || '') >= (pb.updatedAt || '') ? { ...pb, ...pa } : { ...pa, ...pb };
  return out;
}
