#!/usr/bin/env node
// Builds the static web preview ("demo") of iMedu: the same SPA as the real app,
// but API calls are answered in the browser (public/js/demo-api.js) from JSON
// snapshots of the real API plus the student's state in localStorage.
//
//   node tools/build-demo.mjs [outDir]      (default: dist/demo)
//
// Starts the real server on a temporary database, registers a fresh student,
// snapshots every read-only endpoint, writes book figures as separate files.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist', 'demo'));
const PORT = 3299;
const BASE = `http://127.0.0.1:${PORT}`;
const tmpDb = path.join(os.tmpdir(), `drstudy-demo-${Date.now()}.db`);

const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const mk = (p) => fs.mkdirSync(p, { recursive: true });
const write = (rel, data) => { const f = path.join(OUT, rel); mk(path.dirname(f)); fs.writeFileSync(f, typeof data === 'string' ? data : JSON.stringify(data)); };
const relAssets = (s) => s.replace(/"\/assets\//g, '"assets/');

async function main() {
  rm(OUT); mk(OUT);
  const srv = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', 'server/index.js'], { cwd: ROOT, env: { ...process.env, PORT: String(PORT), DATABASE_FILE: tmpDb, ANTHROPIC_API_KEY: '', BOOK_PDF_PATH: '', CONTENT_ACCESS: 'review_preview', MAIL_OUTBOX: path.join(os.tmpdir(), 'drstudy-demo-outbox.log') }, stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    for (let i = 0; i < 50; i++) { try { if ((await fetch(`${BASE}/api/health`)).ok) break; } catch { /* */ } await new Promise((r) => setTimeout(r, 200)); }
    let cookie = '';
    const call = async (p, method = 'GET', body) => {
      const r = await fetch(BASE + p, { method, headers: { 'x-requested-with': 'drstudy', cookie, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
      const sc = r.headers.getSetCookie?.() || [];
      if (sc.length) cookie = sc.map((c) => c.split(';')[0]).join('; ');
      const t = await r.text();
      if (!r.ok) throw new Error(`${method} ${p} -> ${r.status} ${t.slice(0, 200)}`);
      return t;
    };
    await call('/api/auth/register', 'POST', { name: 'Mehmon', email: 'demo@drstudy.local', password: 'demo-parol-123' });
    await call('/api/auth/login', 'POST', { email: 'demo@drstudy.local', password: 'demo-parol-123' });
    await call('/api/profile', 'PATCH', { name: 'Mehmon', course: 2, direction: 'Davolash ishi', completeOnboarding: true });

    const topics = JSON.parse(await call('/api/topics'));
    write('demo/data/topics.json', relAssets(JSON.stringify(topics)));
    write('demo/data/library.json', relAssets(await call('/api/library')));
    // shelf without file links: PDFs/covers are the user's private copies and are never published
    const shelf = JSON.parse(await call('/api/shelf'));
    write('demo/data/shelf.json', { fields: shelf.fields, books: shelf.books.map((b) => ({ ...b, saved: false, coverUrl: null, pdfUrl: null })) });
    write('demo/data/practice.json', relAssets(await call('/api/practice/overview')));
    const lessons = [];
    for (const t of topics.topics) {
      // lesson calls create progress rows; fetch topic first so its snapshot is clean
      const td = JSON.parse(await call(`/api/topics/${t.id}`));
      write(`demo/data/topic-${t.id}.json`, relAssets(JSON.stringify(td)));
      for (const s of td.sections) lessons.push({ id: s.id, topicId: t.id });
    }
    const search = [];
    const figIndex = {};
    for (const { id, topicId } of lessons) {
      const raw = await call(`/api/lessons/${id}`);
      const d = JSON.parse(raw);
      write(`demo/data/lesson-${id}.json`, relAssets(raw));
      const L = d.lesson;
      search.push({ k: 'lesson', t: topicId, l: id, title: L.titleUz, en: L.titleOriginal });
      for (const b of L.blocks.full) if (b.type === 'heading') search.push({ k: 'original', t: topicId, l: id, b: b.id || b.bid, title: b.text, lang: 'en', p: b.pdfPage });
      for (const b of L.blocks.simple) {
        if (b.type === 'heading') search.push({ k: 'summary', t: topicId, l: id, b: b.id || b.bid, title: b.text, lang: 'uz' });
        else if (b.type === 'paragraph') search.push({ k: 'summary', t: topicId, l: id, b: b.id || b.bid, title: L.titleUz, text: b.text.slice(0, 600), lang: 'uz' });
      }
      if (d.translation) for (const b of L.blocks.full) { const x = d.translation.blocks[b.bid]; if (x && b.type === 'paragraph') search.push({ k: 'translation', t: topicId, l: id, b: b.id || b.bid, title: L.titleUz, text: x.text.slice(0, 600), lang: 'uz', p: b.pdfPage }); }
      for (const g of L.glossary || []) search.push({ k: 'term', t: topicId, l: id, title: g.termUz, en: g.original || '', text: (g.contextUz || '').slice(0, 300), lang: 'uz' });
      for (const f of d.figures) { figIndex[f.imageId] = id; search.push({ k: 'figure', t: topicId, l: id, f: f.imageId, title: (f.figureNumber || '').replace(/^Figure/, 'Rasm').replace(/^Table/, 'Jadval'), text: (f.captionUz || f.originalCaption || '').slice(0, 300), lang: f.captionUz ? 'uz' : 'en', p: f.pdfPage }); }
    }
    write('demo/data/search.json', search);
    write('demo/data/figindex.json', figIndex);
    // question bank with answers (graded in the browser in demo mode)
    const qs = [];
    for (const f of fs.readdirSync(path.join(ROOT, 'content', 'questions')).filter((x) => x.endsWith('.json'))) qs.push(...JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'questions', f), 'utf8')).questions);
    write('demo/data/questions.json', qs);
    // first-visit sample activity needs only 5 questions: don't make the first page wait for all
    write('demo/data/sample-questions.json', qs.filter((q) => q.topicId === '03').slice(0, 5));
    console.log(`snapshots: ${topics.topics.length} topics, ${lessons.length} lessons, ${search.length} search rows, ${qs.length} questions`);
  } finally { srv.kill(); rm(tmpDb); }

  // figures: one JSON pack per chapter {imageId: dataURL}. Files up to 2200 px wide are copied
  // byte-for-byte (re-encoding blurred the small labels); only wider ones are scaled down.
  const imgDir = path.join(ROOT, 'content', 'figures', 'img');
  const tmpImg = fs.mkdtempSync(path.join(os.tmpdir(), 'dsfig-'));
  execFileSync('python3', ['-I', '-c', `
import sys, os, shutil
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
for f in os.listdir(src):
    if not f.endswith('.webp'): continue
    im = Image.open(os.path.join(src, f))
    if im.width <= 2200:
        shutil.copyfile(os.path.join(src, f), os.path.join(dst, f)); continue
    im.load()
    im = im.resize((2200, round(im.height * 2200 / im.width)), Image.LANCZOS)
    im.save(os.path.join(dst, f), 'WEBP', quality=85, method=6)
`, imgDir, tmpImg]);
  // Each figure is its own file (demo/media/img/<id>.webp) so the reader's <img loading="lazy">
  // fetches only the figures that come into view. (Per-chapter JSON packs of data URLs made
  // a lesson wait for every figure of the chapter at once: up to 7 MB before the first one.)
  // demo/media/index.json maps id -> short content hash, used as ?h= to bust stale caches.
  const crypto = await import('node:crypto');
  const figIndex = {}; let total = 0;
  mk(path.join(OUT, 'demo', 'media', 'img'));
  for (const f of fs.readdirSync(tmpImg).sort()) {
    if (!/^(?:gh14-(?:fig|tab)-|r-ch)\d{2}-/.test(f)) continue;
    const buf = fs.readFileSync(path.join(tmpImg, f)); total += buf.length;
    figIndex[f.replace(/\.webp$/, '')] = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8);
    fs.writeFileSync(path.join(OUT, 'demo', 'media', 'img', f), buf);
  }
  write('demo/media/index.json', figIndex);
  rm(tmpImg);
  console.log(`figures: ${Object.keys(figIndex).length} files, ${(total / 1e6).toFixed(1)} MB`);

  // app shell: public/ with absolute asset paths made relative
  const copy = (from, to) => {
    for (const e of fs.readdirSync(from, { withFileTypes: true })) {
      const a = path.join(from, e.name); const b = path.join(to, e.name);
      if (e.isDirectory()) { mk(b); copy(a, b); continue; }
      if (/\.(js|css)$/.test(e.name)) fs.writeFileSync(b, fs.readFileSync(a, 'utf8').replace(/(['"`(])\/assets\//g, '$1assets/'));
      else fs.copyFileSync(a, b);
    }
  };
  mk(path.join(OUT, 'js')); copy(path.join(ROOT, 'public', 'js'), path.join(OUT, 'js'));
  // GitHub Pages serves the demo under /<repo>/: make hard-coded /assets/ paths relative.
  const relJs = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) relJs(f); else if (f.endsWith('.js')) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(['"`])\/assets\//g, '$1assets/')); } };
  relJs(path.join(OUT, 'js'));
  // Cache-busting: phones keep old module files for a long time, so every build stamps all
  // relative JS imports (and main.js / app.css in index.html) with the same ?v=<build id>.
  const V = Date.now().toString(36);
  const stamp = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) stamp(f); else if (f.endsWith('.js')) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(from\s*|import\(\s*)(['"`])(\.{1,2}\/[^'"`]+?\.js)\2/g, `$1$2$3?v=${V}$2`)); } };
  stamp(path.join(OUT, 'js'));
  mk(path.join(OUT, 'assets')); copy(path.join(ROOT, 'public', 'assets'), path.join(OUT, 'assets'));
  for (const big of ['imedu-mono-512.png', 'imedu-mono-192.png']) rm(path.join(OUT, 'assets', big));
  fs.writeFileSync(path.join(OUT, 'app.css'), fs.readFileSync(path.join(ROOT, 'public', 'styles.css'), 'utf8').replace(/url\(\/assets\//g, 'url(assets/'));
  // Module preloads: the browser otherwise discovers imports one level at a time (main.js ->
  // ui.js -> demo-api.js -> ...), a chain of round trips that is slow on phones. Preload
  // main.js's static import tree plus the first page (home) and its imports, all at once.
  const staticDeps = (rel, seen = new Set()) => {
    if (seen.has(rel)) return seen; seen.add(rel);
    const src = fs.readFileSync(path.join(OUT, 'js', rel), 'utf8');
    for (const m of src.matchAll(/(?:^|[;\n])\s*import\s[^'"`]*?from\s*(['"`])(\.{1,2}\/[^'"`?]+\.js)/g)) staticDeps(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[2])), seen);
    return seen;
  };
  const pre = new Set([...staticDeps('main.js'), ...staticDeps('demo-api.js'), ...staticDeps('pages/home.js')]);
  // Data preloads: every first screen needs topics.json and then all 15 topic files; without this
  // they wait for the JS to run and then for topics.json (two extra round trips on a phone)
  const tj = path.join(OUT, 'demo', 'data', 'topics.json');
  const dataPre = fs.existsSync(tj) ? ['demo/data/topics.json', ...JSON.parse(fs.readFileSync(tj, 'utf8')).topics.map((t) => `demo/data/topic-${t.id}.json`)] : [];
  const preloads = [...[...pre].map((r) => `<link rel="modulepreload" href="js/${r}?v=${V}">`), ...dataPre.map((u) => `<link rel="preload" as="fetch" crossorigin href="${u}">`)].join('\n');
  // Artifact-style page fragment (the host adds the document skeleton); also works as a plain file.
  write('index.html', `<!doctype html>
<html lang="uz">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="claude:viewport-fit-sides" content="cover">
<title>iMedu — fiziologiya</title>
<link rel="icon" type="image/png" href="assets/imedu-mono-64.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="app.css?v=${V}">
${preloads}
<style>:root{color-scheme:light}body{background-color:#FFFFFF}</style>
<div id="root"><div class="empty" role="status">Yuklanmoqda…</div></div>
<div class="toast-wrap" id="toasts" aria-live="polite"></div>
<script>window.DS_DEMO = true;${process.env.DS_AI_URL ? `window.DS_AI_URL = ${JSON.stringify(process.env.DS_AI_URL.replace(/\/$/, ''))};` : ''}${process.env.DS_AI_URL2 ? `window.DS_AI_URL2 = ${JSON.stringify(process.env.DS_AI_URL2.replace(/\/$/, ''))};` : ''}</script>
<script type="module" src="js/main.js?v=${V}"></script>
<!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "c644f43a6b9943be95956e9e39381403"}'></script>
`);
  // GitHub Pages custom domain (e.g. DS_CNAME=app.imedu.uz): the CNAME file must be in every deploy
  // static privacy policy (Google sign-in consent screen links to it)
  fs.copyFileSync(path.join(ROOT, 'public', 'privacy.html'), path.join(OUT, 'privacy.html'));
  if (process.env.DS_CNAME) write('CNAME', `${process.env.DS_CNAME.trim()}\n`);
  const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0);
  console.log(`demo written to ${OUT} (${count(OUT)} files)`);
}
main().catch((e) => { console.error(e); process.exit(1); });
