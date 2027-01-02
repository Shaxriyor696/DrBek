// Source-grounded AI chat widget, shared by the reader side panel and the assistant page.
import { h, icon, mount, toast } from './ui.js?v=d5e2f7a9';
import { get, post, streamPost } from './api.js?v=d5e2f7a9';
import { openFigure } from './common.js?v=d5e2f7a9';
import { navigate } from './main.js?v=d5e2f7a9';
import { mascotArt } from './mascot.js?v=d5e2f7a9';
// browser network errors ("Failed to fetch", "Load failed") become a plain Uzbek message
const netMsg = (t) => t.replace(/Failed to fetch|Load failed|NetworkError[^\n]*/g, 'Internetga ulanib bölmadi. Aloqani tekşirib, savolni qayta yuboring.');

const QUICK = [['explain', 'Soddalaştir', 'zap'], ['example', 'Misol keltir', 'book'], ['term', 'Atamani izohla', 'file'], ['quiz', 'Savol ber', 'help']];

export function createChat({ lessonId = null, topicId = null, threadId = null, onThread, compact = false, onSaveNote, onSources } = {}) {
  let tid = threadId;
  let status = null;
  let busy = null; // AbortController while streaming
  let msgs = []; // { role, content } of this conversation, for PDF/Word export
  const log = h('div', { class: 'chat-log', 'aria-live': 'polite' });
  const ta = h('textarea', { rows: 1, placeholder: 'Savolingizni yozing…', 'aria-label': 'AI ga savol', maxlength: 2000 });
  const sendBtn = h('button', { type: 'submit', class: 'btn primary', 'aria-label': 'Yuboriş' }, icon('send'));
  const micBtn = h('button', { type: 'button', class: 'btn mic-btn hidden', 'aria-label': 'Ovozli savol', title: 'Ovozli savol: bosing, gapiring, yana bosing' }, icon('mic'));
  const ctxChip = h('div', { class: 'ctx-chip hidden' });
  let pendingSel = null;
  const notice = h('div', { class: 'banner info hidden', style: { marginBottom: '8px' } });

  // Attached file (photo, scan, PDF or text) goes to the AI together with the next question.
  // Only for this one question: it is not kept in the saved chat (localStorage is small).
  const FILE_MAX = 7 * 1024 * 1024;
  const IMG = ['image/png', 'image/jpeg', 'image/webp', 'image/heic', 'image/heif'];
  let pendingFile = null; // { name, mimeType, data (base64) | text }
  const fileIn = h('input', { type: 'file', accept: 'image/*,application/pdf,text/plain,.txt,.md', class: 'hidden', 'aria-hidden': 'true', tabindex: '-1' });
  const fileChip = h('div', { class: 'file-chip hidden' });
  const setFile = (f) => {
    pendingFile = f;
    fileChip.classList.toggle('hidden', !f);
    mount(fileChip, f ? [h('span', { class: 'file-ic' }, icon(f.mimeType.startsWith('image/') ? 'image' : 'file', 'sm')), h('span', { class: 'file-name' }, f.name),
      h('button', { type: 'button', class: 'file-x', 'aria-label': 'Faylni olib taşlaş', onclick: () => setFile(null) }, icon('x', 'sm'))] : []);
  };
  fileIn.addEventListener('change', async () => {
    const f = fileIn.files?.[0]; fileIn.value = '';
    if (!f) return;
    const type = f.type || (/\.(txt|md)$/i.test(f.name) ? 'text/plain' : '');
    if (f.size > FILE_MAX) { toast('Fayl juda katta (7 MB gaça bölişi kerak).'); return; }
    try {
      if (type === 'text/plain' || type === 'text/markdown') setFile({ name: f.name, mimeType: 'text/plain', text: (await f.text()).slice(0, 60000) });
      else if (IMG.includes(type) || type === 'application/pdf') setFile({ name: f.name, mimeType: type, data: await toB64(f) });
      else toast('Bu turdagi fayl qöllanmaydi. Rasm (JPG, PNG), PDF yoki matn (.txt) yuklang.');
    } catch { toast('Faylni öqib bölmadi.'); }
    ta.focus();
  });

  // Quick actions sit behind a "+" button in the input (like other AI chats), not always on screen.
  const toolsBtn = h('button', { type: 'button', class: 'btn tools-btn', 'aria-label': 'Tezkor amallar', 'aria-expanded': 'false', title: 'Tezkor amallar' }, icon('plus'));
  const closeTools = () => { quick.classList.add('hidden'); toolsBtn.classList.remove('open'); toolsBtn.setAttribute('aria-expanded', 'false'); };
  const item = (ic, l, fn) => h('button', { type: 'button', role: 'menuitem', onclick: () => { closeTools(); fn(); } }, h('span', { style: { color: 'var(--primary)' } }, icon(ic, 'sm')), l);
  const quick = h('div', { class: 'quick-menu hidden', role: 'menu' },
    item('clip', 'Fayl yuklaş (rasm, PDF)', () => fileIn.click()),
    h('div', { class: 'quick-sep', role: 'separator' }),
    QUICK.map(([a, l, ic]) => item(ic, l, () => ask({ action: a, text: ta.value.trim() }))),
    h('div', { class: 'quick-sep', role: 'separator' }),
    item('download', 'PDF qilib yuklab oliş', () => exportChat('pdf')),
    item('file', 'Word (.doc) qilib yuklab oliş', () => exportChat('doc')));
  toolsBtn.addEventListener('click', () => {
    const open = quick.classList.toggle('hidden') === false;
    toolsBtn.classList.toggle('open', open); toolsBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('pointerdown', (e) => { if (!quick.classList.contains('hidden') && !quick.contains(e.target) && !toolsBtn.contains(e.target)) closeTools(); });
  const form = h('form', { class: 'stack chat-form', style: { gap: '8px' }, onsubmit: (e) => { e.preventDefault(); closeTools(); ask({ text: ta.value.trim() }); } },
    ctxChip,
    fileChip,
    fileIn,
    quick,
    h('div', { class: 'chat-input' }, ta, h('div', { class: 'chat-bar' }, toolsBtn, h('span', { class: 'grow' }), micBtn, sendBtn)));

  // Voice question: record with MediaRecorder (max 60 s), the server turns it into
  // text, and the text lands in the input box for the student to check and send.
  let rec = null;
  const MAX_REC_MS = 60000;
  const audioType = (t) => { const base = (t || '').split(';')[0]; return base === 'audio/mp4' || base === 'audio/x-m4a' ? 'audio/m4a' : base; };
  const toB64 = (blob) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result).split(',')[1] || ''); r.onerror = reject; r.readAsDataURL(blob); });
  const micIdle = () => { micBtn.classList.remove('recording'); micBtn.disabled = false; mount(micBtn, icon('mic')); micBtn.setAttribute('aria-label', 'Ovozli savol'); };
  micBtn.addEventListener('click', async () => {
    if (rec) { rec.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { toast('Bu brauzer ovoz yozişni qöllamaydi.'); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { toast('Mikrofonga ruxsat berilmadi.'); return; }
    const pref = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'].find((t) => MediaRecorder.isTypeSupported?.(t));
    const r = new MediaRecorder(stream, pref ? { mimeType: pref } : undefined);
    const parts = [];
    const timer = setTimeout(() => r.state === 'recording' && r.stop(), MAX_REC_MS);
    // Loudness meter: count the time the input is clearly above the room noise. A recording
    // with no speech in it is never sent, so the speech-to-text model cannot invent words.
    let meter = null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC(); ac.resume?.();
      const an = ac.createAnalyser(); an.fftSize = 1024;
      ac.createMediaStreamSource(stream).connect(an);
      const buf = new Float32Array(an.fftSize);
      meter = { ac, voicedMs: 0, floor: null, iv: setInterval(() => {
        an.getFloatTimeDomainData(buf);
        let sum = 0; for (const x of buf) sum += x * x;
        const rms = Math.sqrt(sum / buf.length);
        meter.floor = meter.floor == null ? rms : Math.min(rms, meter.floor * 1.01 + 0.00005); // room noise: lowest level, slowly rising
        if (rms > 0.02 && rms > meter.floor * 3) meter.voicedMs += 50;
      }, 50) };
    } catch { meter = null; }
    r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    r.onstop = async () => {
      clearTimeout(timer); rec = null;
      stream.getTracks().forEach((t) => t.stop());
      const voiced = meter ? meter.voicedMs : null;
      if (meter) { clearInterval(meter.iv); meter.ac.close?.(); }
      const blob = new Blob(parts, { type: r.mimeType || pref || 'audio/webm' });
      if (blob.size < 1000) { micIdle(); return; }
      if (voiced !== null && voiced < 300) { micIdle(); toast('Ovoz eşitilmadi. Mikrofonga yaqinroq gapirib, qayta urinib köring.'); return; }
      micBtn.classList.remove('recording'); micBtn.disabled = true; mount(micBtn, h('span', { class: 'xs' }, '…'));
      const ph = ta.placeholder; ta.placeholder = 'Ovoz matnga aylantirilmoqda…';
      try {
        const res = await post('/api/chat/transcribe', { mimeType: audioType(blob.type), audio: await toB64(blob) });
        if (res.text) { ta.value = [ta.value.trim(), res.text].filter(Boolean).join(' '); ta.focus(); }
        else toast('Nutq eşitilmadi yoki tuşunilmadi. Qayta urinib köring.');
      } catch (e) { toast(e.message); }
      ta.placeholder = ph;
      micIdle();
    };
    r.start();
    rec = r;
    micBtn.classList.add('recording'); mount(micBtn, icon('stop')); micBtn.setAttribute('aria-label', 'Yozişni töxtatiş');
  });
  const grow = () => { if (!ta.value) { ta.style.height = ''; return; } ta.style.height = 'auto'; ta.style.height = `${Math.min(ta.scrollHeight, 280)}px`; };
  ta.addEventListener('input', grow);
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });

  const el = h('div', { class: 'chat stack', style: { gap: '8px', minHeight: 0 } }, notice, log, form);

  function setSelection(sel) {
    pendingSel = sel;
    if (!sel) { ctxChip.classList.add('hidden'); return; }
    mount(ctxChip, icon('file', 'sm'), h('span', { class: 'grow' }, `Belgilangan matn: “${sel.text.slice(0, 140)}${sel.text.length > 140 ? '…' : ''}”`),
      h('button', { type: 'button', class: 'icon-btn', style: { width: '28px', height: '28px', minHeight: 0 }, 'aria-label': 'Olib taşlaş', onclick: () => setSelection(null) }, icon('x', 'sm')));
    ctxChip.classList.remove('hidden');
  }

  function sourceList(sources, citations) {
    if (!sources?.length) return null;
    const cited = new Set((citations || []).map((c) => c.sourceId));
    const shown = cited.size ? sources.filter((s) => cited.has(s.sourceId)) : sources;
    return h('details', { open: !cited.size },
      h('summary', { class: 'xs', style: { cursor: 'pointer', fontWeight: 700 } }, cited.size ? `Manbalar (${shown.length})` : `Topilgan manba parçalari (${shown.length})`),
      h('ul', { class: 'src-list' }, shown.map((s) => h('li', { id: `src-${s.sourceId}` },
        h('b', {}, `[${s.n}] `), srcLink(s),
        h('div', { class: 'xs muted' }, `${s.lang === 'en' ? 'Ma’lumot (EN)' : s.kind === 'figure' ? 'Kitob rasmi' : 'Umumiy ma’lumot'}${s.pdfPage ? ` · kitob ${s.printedPage}-bet (PDF ${s.pdfPage})` : ''}${s.lessonStatus && s.lessonStatus !== 'published' ? ' · tekşiruvda' : ''}`),
        s.snippet ? h('div', { class: 'xs', style: { marginTop: '4px' } }, `“${s.snippet.replace(/\*\*/g, '')}…”`) : null))));
  }
  function srcLink(s) {
    if (s.imageId) return h('button', { type: 'button', class: 'figref', onclick: () => openFigure(s.imageId) }, s.title);
    if (s.lessonId) return h('a', { href: `/topics/${s.topicId}/sections/${s.lessonId}?tab=${s.lang === 'en' ? 'full' : 'simple'}${s.blockId ? `#${s.blockId}` : ''}` }, s.title);
    return h('span', {}, s.title);
  }

  // Render answer text with citation markers inserted at their character offsets.
  function answerBody(text, citations, sources) {
    const box = h('div', { class: 'bubble' });
    const marks = [...(citations || [])].sort((a, b) => a.at - b.at);
    let last = 0;
    const seenAt = new Set();
    for (const c of marks) {
      const key = `${c.at}:${c.n}`;
      if (seenAt.has(key)) continue; seenAt.add(key);
      box.appendChild(document.createTextNode(text.slice(last, c.at)));
      box.appendChild(h('button', { type: 'button', class: 'cite', title: c.citedText ? `“${c.citedText}”` : c.title, 'aria-label': `Manba ${c.n}: ${c.title}`, onclick: () => {
        if (c.imageId) openFigure(c.imageId);
        else if (c.lessonId) navigate(`/topics/${(sources || []).find((s) => s.sourceId === c.sourceId)?.topicId || ''}/sections/${c.lessonId}${c.blockId ? `#${c.blockId}` : ''}`);
      } }, String(c.n)));
      last = c.at;
    }
    box.appendChild(document.createTextNode(text.slice(last)));
    return box;
  }

  function renderMsg(m) {
    if (m.role === 'user') {
      return h('div', { class: 'msg user' }, m.context?.selection ? h('div', { class: 'xs muted', style: { marginLeft: '24px' } }, `Belgilangan: “${m.context.selection.slice(0, 100)}…”`) : null, h('div', { class: 'bubble' }, m.content));
    }
    const sources = m.context?.sources || [];
    const warn = { no_source: 'Manbada topilmadi', unavailable: 'AI ulanmagan', timeout: 'Vaqt tugadi', error: 'Xato', stopped: 'Töxtatildi', refused: 'Javob berilmadi' }[m.status];
    return h('div', { class: 'msg ai' },
      h('div', { class: 'row xs muted', style: { gap: '6px', marginBottom: '4px' } }, h('img', { class: 'ai-ava', src: '/assets/ai-mascot.webp', alt: '', width: 26, height: 26 }), 'Doktor AI', warn ? h('span', { class: 'badge warn' }, warn) : null,
      ),
      answerBody(m.status === 'error' ? netMsg(m.content || '') : m.content || '', m.citations, sources),
      sourceList(sources, m.citations),
      m.id && ['complete'].includes(m.status) ? h('div', { class: 'row', style: { gap: '6px', marginTop: '6px' } },
        h('button', { type: 'button', class: 'btn small', onclick: async () => { try { await post('/api/bookmarks', { targetType: 'ai_answer', targetId: m.id, title: (m.content || '').slice(0, 80), snippet: (m.content || '').slice(0, 600) }); toast('Javob saqlandi.'); } catch (e) { toast(e.message); } } }, icon('bookmark', 'sm'), 'Saqlaş'),
        onSaveNote ? h('button', { type: 'button', class: 'btn small', onclick: () => onSaveNote(m) }, icon('note', 'sm'), 'Qaydga') : null) : null);
  }

  // Conversation → PDF (the browser's print dialog, "Save as PDF") or Word (.doc = HTML Word opens).
  function exportChat(kind) {
    const list = msgs.filter((m) => m.content);
    if (!list.length) { toast('Hali suhbat yöq: avval savol bering.'); return; }
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const date = new Date().toLocaleString('uz-UZ', { dateStyle: 'medium', timeStyle: 'short' });
    const body = list.map((m) => `<div class="m ${m.role === 'user' ? 'q' : 'a'}"><div class="who">${m.role === 'user' ? 'Savol' : 'Doktor AI'}</div><div class="t">${esc(m.content).replace(/\n/g, '<br>')}</div></div>`).join('');
    const css = 'body{font-family:Arial,Helvetica,sans-serif;color:#0B1F3F;line-height:1.55;margin:24px;font-size:12pt}h1{color:#0B66D0;font-size:18pt;margin:0 0 4px}.d{color:#5B6B82;font-size:10pt;margin-bottom:18px}.m{margin:0 0 14px;padding:10px 12px;border-radius:8px}.q{background:#EAF2FB}.a{border:1px solid #DFE8F3}.who{font-weight:bold;font-size:10pt;color:#0B66D0;margin-bottom:4px}';
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Doktor AI — suhbat</title><style>${css}</style></head><body><h1>iMedu · Doktor AI</h1><div class="d">${esc(date)}</div>${body}</body></html>`;
    const name = `doktor-ai-${new Date().toISOString().slice(0, 10)}`;
    if (kind === 'doc') {
      const doc = html.replace('<html>', '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">');
      const url = URL.createObjectURL(new Blob(['\ufeff', doc], { type: 'application/msword' }));
      const a = h('a', { href: url, download: `${name}.doc` }); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      return;
    }
    const w = window.open('', '_blank');
    if (!w) { toast('Yangi oyna oçilmadi: brauzerda qalqib çiquvçi oynalarga ruxsat bering.'); return; }
    w.document.write(html.replace('</body>', '<script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body>'));
    w.document.close();
    toast('Çop etiş oynasida “PDF sifatida saqlaş” ni tanlang.');
  }

  async function load() {
    try {
      status = await get('/api/chat/status');
      if (!status.available) { notice.textContent = status.demo ? 'Web körinişda AI ulanmagan. Savol yuborsangiz, kitobdan mos parçalar körsatiladi.' : `AI hali ulanmagan: serverda ${({ gemini: 'GEMINI_API_KEY', grok: 'XAI_API_KEY' })[status.provider] || 'ANTHROPIC_API_KEY'} yöq. Savol yuborsangiz, kitobdan mos parçalar körsatiladi.`; notice.classList.remove('hidden'); }
      if (status.voice) micBtn.classList.remove('hidden');
      if (tid) {
        const r = await get(`/api/chat/threads/${tid}`);
        msgs = r.messages.map((m) => ({ role: m.role, content: m.content }));
        mount(log, r.messages.map(renderMsg));
        const lastAi = [...r.messages].reverse().find((m) => m.role !== 'user');
        onSources?.(lastAi?.context?.sources || []);
      } else mount(log, compact
        ? h('div', { class: 'msg ai chat-hello' }, h('div', { class: 'bubble' }, 'Salom! Men Doktor AI. Savolingizni yozing yoki mikrofon orqali ayting.'))
        : aiHello());
      log.scrollTop = log.scrollHeight;
    } catch (e) { mount(log, h('p', { class: 'small' }, e.message)); }
  }

  // first visit to an empty chat: the mascot pops in, waves, smiles and introduces itself
  function aiHello() {
    const line = h('p', { class: 'ai-hello-text' });
    const full = 'Salom! Men Doktor AI 👋 Tibbiyot böyiça istalgan savolingizga javob beraman. Savolingizni yozing yoki mikrofon orqali ayting.';
    const box = h('div', { class: 'ai-hello', 'aria-live': 'polite' }, h('div', { class: 'ai-hello-bot' }, mascotArt()), h('div', { class: 'ai-hello-bubble' }, line));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) line.textContent = full;
    else {
      let i = 0;
      const tick = () => { if (!box.isConnected && i > 0) return; line.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(tick, 22); };
      setTimeout(tick, 650);
    }
    return box;
  }

  async function ask({ text = '', action = null, selection = null, blockId = null } = {}) {
    if (busy) return;
    const sel = selection || pendingSel;
    const file = pendingFile;
    if (!text && !action && !file) { ta.focus(); return; }
    if (!tid) {
      try { const r = await post('/api/chat/threads', { lessonId: lessonId || undefined, topicId: !lessonId && topicId ? topicId : undefined }); tid = r.thread.id; onThread?.(r.thread); }
      catch (e) { toast(e.message); return; }
      mount(log);
    }
    ta.value = ''; grow(); setSelection(null); setFile(null);
    if (matchMedia('(max-width: 720px)').matches) ta.blur(); // phone: hide the keyboard, shrink the box so the answer has room
    const userText = [file ? `📎 ${file.name}` : '', [action ? QUICK.find((q) => q[0] === action)?.[1] || action : '', text].filter(Boolean).join(': ')].filter(Boolean).join('\n');
    msgs.push({ role: 'user', content: userText });
    log.appendChild(renderMsg({ role: 'user', content: userText, context: { selection: sel?.text } }));
    const typing = () => h('span', { class: 'typing', role: 'status', 'aria-label': 'Javob tayyorlanmoqda' }, h('i'), h('i'), h('i'));
    const live = h('div', { class: 'bubble' }, typing());
    const liveWrap = h('div', { class: 'msg ai' }, h('div', { class: 'row xs muted', style: { gap: '6px', marginBottom: '4px' } }, h('img', { class: 'ai-ava', src: '/assets/ai-mascot.webp', alt: '', width: 26, height: 26 }), 'Doktor AI'), live);
    log.appendChild(liveWrap); log.scrollTop = log.scrollHeight;
    busy = new AbortController();
    mount(sendBtn, icon('stop')); sendBtn.type = 'button'; sendBtn.setAttribute('aria-label', 'Töxtatiş');
    const stop = () => busy?.abort();
    sendBtn.addEventListener('click', stop, { once: true });
    let sources = []; let textAcc = ''; const cits = [];
    try {
      await streamPost(`/api/chat/threads/${tid}/messages`, { text: text || undefined, action: action || undefined, file: file || undefined, selection: sel?.text, blockId: sel?.blockId || blockId || undefined, lessonId: lessonId || undefined }, {
        signal: busy.signal,
        onEvent: (ev, d) => {
          if (ev === 'sources') { sources = d.sources; onSources?.(d.sources); }
          else if (ev === 'delta') { if (!textAcc) mount(live); textAcc += d.text; live.textContent = textAcc; log.scrollTop = log.scrollHeight; }
          else if (ev === 'citation') cits.push(d);
          else if (ev === 'done') {
            msgs.push({ role: 'assistant', content: d.content });
            liveWrap.replaceWith(renderMsg({ id: d.messageId, role: 'assistant', content: d.content, citations: d.citations, status: d.status === 'complete_uncited' ? 'complete' : d.status, context: { sources } }));
          }
          else if (ev === 'error') liveWrap.replaceWith(renderMsg({ role: 'assistant', content: `${d.partial || ''}${d.partial ? '\n\n' : ''}${netMsg(d.message || '')}`, citations: cits, status: d.status, context: { sources } }));
        },
      });
    } catch (e) {
      if (e.name === 'AbortError') liveWrap.replaceWith(renderMsg({ role: 'assistant', content: `${textAcc}\n\n(Töxtatildi)`, citations: cits, status: 'stopped', context: { sources } }));
      else liveWrap.replaceWith(h('div', { class: 'banner danger' }, netMsg(e.message || '')));
    } finally {
      sendBtn.removeEventListener('click', stop);
      busy = null; mount(sendBtn, icon('send')); sendBtn.type = 'submit'; sendBtn.setAttribute('aria-label', 'Yuboriş');
      log.scrollTop = log.scrollHeight;
    }
  }

  load();
  return { el, ask, setSelection, stop: () => busy?.abort(), get threadId() { return tid; } };
}
