// Content protection: makes copying text, saving images, printing and screenshots hard.
// A web page cannot fully stop a phone's screenshot buttons or a second camera, so the
// last line is a faint watermark with the signed-in user's email: a leaked picture shows who took it.
// Selecting, copying and pasting work inside iMedu; only the way out (to other apps) is closed.

const editable = (t) => t instanceof Element && !!t.closest('input, textarea, select, [contenteditable="true"]');

const CLIP_NOTICE = 'iMedu: matnni faqat iMedu içida qöyiş mumkin.';
let innerClip = '';
let shield = null;
let macShot = false;
let hideTimer = null;
function hideContent(ms = 0) {
  document.documentElement.classList.add('ds-hidden');
  clearTimeout(hideTimer);
  if (ms) hideTimer = setTimeout(showContent, ms);
}
function showContent() {
  clearTimeout(hideTimer);
  if (document.hasFocus() && !document.hidden) document.documentElement.classList.remove('ds-hidden');
}

export function initProtection() {
  shield = document.createElement('div');
  shield.className = 'ds-shield';
  shield.setAttribute('aria-hidden', 'true');
  shield.textContent = 'iMedu — mazmun himoyalangan';
  document.body.appendChild(shield);

  // copy / cut / paste work inside iMedu only. The copied text is kept in the page's own
  // buffer; the system clipboard gets just a short notice, so pasting into another app
  // (Word, Telegram, notes…) gives that notice. Pasting inside iMedu swaps the notice for
  // the real text. Text copied from other apps still pastes into iMedu as usual.
  for (const ev of ['copy', 'cut']) {
    document.addEventListener(ev, (e) => {
      const t = e.target instanceof Element ? e.target : null;
      const field = t && t.matches('input, textarea') ? t : null;
      if (field && field.type === 'password') { e.preventDefault(); return; }
      const text = field ? field.value.slice(field.selectionStart ?? 0, field.selectionEnd ?? 0) : String(window.getSelection() || '');
      e.preventDefault();
      if (!text) return;
      innerClip = text;
      try { e.clipboardData?.setData('text/plain', CLIP_NOTICE); } catch { /* */ }
      if (ev === 'cut' && editable(t)) document.execCommand('delete');
    }, true);
  }
  document.addEventListener('paste', (e) => {
    if (!innerClip || !editable(e.target)) return;
    const sys = e.clipboardData?.getData('text/plain') ?? '';
    if (sys.trim() !== CLIP_NOTICE) return; // something copied elsewhere since: normal paste
    e.preventDefault();
    if (!document.execCommand('insertText', false, innerClip)) {
      const f = e.target.closest('input, textarea');
      if (f) { f.setRangeText(innerClip, f.selectionStart, f.selectionEnd, 'end'); f.dispatchEvent(new Event('input', { bubbles: true })); }
    }
  }, true);
  // dragging text or a picture out of the window would carry it to another app
  document.addEventListener('dragstart', (e) => e.preventDefault(), true);
  // right click / long-press: the text menu (Copy, Select all) stays; on pictures there is
  // no menu, so no "save image", "copy image" or "open image in new tab"
  document.addEventListener('contextmenu', (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (t && t.closest('img, svg, canvas, video, figure, .lightbox, .fig-btn, .mascot-art')) e.preventDefault();
  }, true);

  // keyboard: save, print, view source, devtools shortcuts; PrintScreen and the macOS
  // screenshot combo (Cmd+Shift+3/4/5) blank the page while the keys are held
  document.addEventListener('keydown', (e) => {
    const k = (e.key || '').toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (k === 'printscreen') { hideContent(1500); try { navigator.clipboard?.writeText(''); } catch { /* */ } e.preventDefault(); return; }
    // macOS screenshot keys reach the page only as Cmd+Shift; the region is picked after the
    // keys are let go, so the page stays blank for a few seconds (or until the next click here)
    if (e.metaKey && e.shiftKey) { macShot = true; hideContent(); return; }
    if (macShot && !['meta', 'shift'].includes(k)) { macShot = false; showContent(); }
    if (mod && ['s', 'p', 'u'].includes(k)) { e.preventDefault(); return; }
    if (k === 'f12' || (mod && e.shiftKey && ['i', 'j', 'c'].includes(k)) || (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(k))) e.preventDefault();
  }, true);
  document.addEventListener('keyup', (e) => {
    if ((e.key || '').toLowerCase() === 'printscreen') { try { navigator.clipboard?.writeText(''); } catch { /* */ } }
    if (macShot && (!e.metaKey || !e.shiftKey)) hideContent(4000);
  }, true);
  document.addEventListener('mousedown', () => { if (macShot) { macShot = false; showContent(); } }, true);

  // screen-capture tools (Snipping Tool, screen recorders, app switchers) take focus away:
  // the page goes blank while it is not the active window
  window.addEventListener('blur', () => hideContent());
  window.addEventListener('focus', () => setTimeout(showContent, 150));
  document.addEventListener('visibilitychange', () => { if (document.hidden) hideContent(); else setTimeout(showContent, 150); });

  // printing / "save as PDF" prints an empty page (CSS @media print does the rest)
  window.addEventListener('beforeprint', () => hideContent());
  window.addEventListener('afterprint', () => showContent());
}

// faint, tiled watermark with the user's identity over every page, figure viewer included
let mark = null;
export function setWatermark(text) {
  if (!text) { mark?.remove(); mark = null; return; }
  if (!mark) {
    mark = document.createElement('div');
    mark.className = 'ds-watermark';
    mark.setAttribute('aria-hidden', 'true');
    document.body.appendChild(mark);
  }
  const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const day = new Date().toISOString().slice(0, 10);
  const line = esc(`${text} · iMedu · ${day}`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240"><text x="20" y="150" transform="rotate(-24 210 120)" font-family="Manrope, Arial, sans-serif" font-size="15" font-weight="600" fill="rgb(40,40,60)">${line}</text></svg>`;
  mark.style.backgroundImage = `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
}
