// 3D Anatomiya: the whole body (Écorché skeleton + muscles, BodyParts3D organs, vessels and nerves) in one three.js scene.
// Every system is merged into one mesh (a few draw calls even on phones); parts are index ranges inside it, so a part can be
// picked, highlighted, hidden or isolated without thousands of objects.
import { h, icon, mount, toast } from '../ui.js?v=d8b6e481';
import { uzName, SYSTEMS } from '../atlas-names.js?v=d8b6e481';

const V = '/vendor/three/';
const A = '/assets/atlas/';
let LIB = null;
async function libs() {
  if (LIB) return LIB;
  const [THREE, { GLTFLoader }, { OrbitControls }, { RoomEnvironment }, { MeshoptDecoder }] = await Promise.all([
    import(`${V}three.module.min.js`), import(`${V}addons/loaders/GLTFLoader.js`), import(`${V}addons/controls/OrbitControls.js`),
    import(`${V}addons/environments/RoomEnvironment.js`), import(`${V}addons/libs/meshopt_decoder.module.js`)]);
  LIB = { THREE, GLTFLoader, OrbitControls, RoomEnvironment, MeshoptDecoder };
  return LIB;
}

// natural tissue colours (linear-ish sRGB hex), picked per part name inside a system
const C = {
  cardiac: [[/valve|cusp|leaflet/i, 0xf1d9c6], [/cavity/i, 0x7e1f1f], [/./, 0xa5322c]],
  arterial: [[/./, 0xc0302b]],
  venous: [[/portal|mesenteric|splenic/i, 0x5a4f9a], [/./, 0x2f5aa6]],
  nervous: [[/nerve|ganglion|cauda|root|plexus|ansa/i, 0xf0d27a], [/spinal cord/i, 0xf0e1c0], [/ventricle|aqueduct|foramen|canal/i, 0x7fb2d9], [/dura|falx|tentorium/i, 0xd9c8b4], [/./, 0xe9c3b6]],
  respiratory: [[/parenchyma/i, 0xe3a3a6], [/trachea|bronch/i, 0xf0dccd], [/./, 0xe8c3b2]],
  digestive: [[/hepatovenous|liver/i, 0x7c2d25], [/gallbladder|cystic/i, 0x4f7f3d], [/biliary|hepatic duct|bile/i, 0x6f9a52], [/pancrea/i, 0xe5b27c],
    [/stomach|esophag|duoden|jejun|ileum/i, 0xdd8f82], [/colon|rectum|appendix|taenia/i, 0xc98770], [/tongue/i, 0xc55f5c], [/gland/i, 0xe2b48c], [/mesent|mesocolon|mesoapp/i, 0xf0d2a8], [/./, 0xd99a8a]],
  urinary: [[/kidney/i, 0x8c3a30], [/./, 0xd9a390]],
  reproductive: [[/testis|epididym/i, 0xe4c2b2], [/./, 0xcf8f98]],
  endocrine: [[/thyroid/i, 0xa8443f], [/adrenal/i, 0xd9a146], [/./, 0xc9857f]],
  lymphatic: [[/spleen/i, 0x7a2b40], [/./, 0xd8a3a0]],
  sensory: [[/sclera/i, 0xf4f0ea], [/cornea|lens|chamber|vitreous/i, 0xdcecf5], [/iris/i, 0x5b7fa6], [/choroid|retina/i, 0xa14d3d], [/ear/i, 0xe2b49b], [/./, 0xe6c0a9]],
  connective: [[/./, 0xe3dac7]],
  integumentary: [[/hair|eyebrow/i, 0x3a2a22], [/lip/i, 0xc47c72], [/./, 0xe2b59b]],
};
const colorFor = (sys, name) => (C[sys] || [[/./, 0xcccccc]]).find(([re]) => re.test(name))[1];

export async function atlas({ el, setTitle }) {
  setTitle?.('3D Anatomiya');
  const stage = h('div', { class: 'atl-stage' });
  const loading = h('div', { class: 'atl-loading' }, h('span', { class: 'atl-spin' }), h('b', {}, '3D model yuklanmoqda…'), h('small', {}, ''));
  const info = h('div', { class: 'atl-info', hidden: true });
  const viewBar = h('div', { class: 'atl-views' });
  const sysList = h('div', { class: 'atl-sys' });
  const searchIn = h('input', { class: 'atl-search', type: 'search', placeholder: 'Qism nomini qidiriş (masalan: yurak, femur)', 'aria-label': 'Qism qidiriş' });
  const results = h('div', { class: 'atl-results', hidden: true });
  const xray = h('input', { type: 'range', min: 0, max: 100, value: 100, 'aria-label': 'Taşqi qatlam şaffofligi' });
  const side = h('aside', { class: 'atl-side' },
    h('div', { class: 'atl-sbox' }, icon('search', 'sm'), searchIn, results),
    h('div', { class: 'atl-h' }, 'Tizimlar'), sysList,
    h('label', { class: 'atl-xray' }, h('span', {}, icon('eye', 'sm'), 'Taşqi qatlam'), xray),
    h('p', { class: 'atl-credit' }, 'Modellar: BodyParts3D © DBCLS (CC BY 4.0), Écorché va Z-Anatomy (CC BY-SA 4.0). Faqat ta’lim uçun.'));
  mount(el, h('div', { class: 'atl' },
    h('div', { class: 'atl-head' }, h('h1', {}, '3D Anatomiya'), h('span', {}, 'Butun inson tanasi: suyaklar, muşaklar, a’zolar, qon tomirlar va nervlar')),
    h('div', { class: 'atl-wrap' }, h('div', { class: 'atl-view' }, stage, loading, viewBar, info), side)));

  let L;
  try { L = await libs(); } catch (e) { loading.querySelector('b').textContent = '3D kutubxona yuklanmadi. Sahifani yangilang.'; return; }
  const { THREE, GLTFLoader, OrbitControls, RoomEnvironment, MeshoptDecoder } = L;

  // ---------- renderer, camera, light ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.1;
  stage.append(renderer.domElement);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xfff3e6, 1.5); key.position.set(1.6, 3, 2.4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xdfeaff, 0.8); rim.position.set(-2.4, 2, -2.2); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8e2ef, 0.35));
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 0.15; controls.maxDistance = 7; controls.screenSpacePanning = true;
  const HOME = { t: new THREE.Vector3(0, 0.9, 0), d: 4.0, dir: new THREE.Vector3(0, 0.08, 1).normalize() };
  function setView(dir, t = HOME.t, d = HOME.d, instant = false) {
    flyTo(t.clone(), t.clone().add(dir.clone().normalize().multiplyScalar(d)), instant);
  }
  let fly = null;
  function flyTo(target, pos, instant) {
    if (instant) { controls.target.copy(target); camera.position.copy(pos); controls.update(); return; }
    fly = { t0: performance.now(), a: { t: controls.target.clone(), p: camera.position.clone() }, b: { t: target, p: pos } };
  }
  setView(HOME.dir, HOME.t, HOME.d, true);

  function resize() {
    const w = stage.clientWidth, hh = stage.clientHeight; if (!w || !hh) return;
    renderer.setSize(w, hh, false); camera.aspect = w / hh; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();

  // ---------- materials ----------
  const mats = {
    bone: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, metalness: 0, clearcoat: 0.12, clearcoatRoughness: 0.6 }),
    muscle: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.45, sheen: 0.6, sheenRoughness: 0.45, sheenColor: new THREE.Color(0xffc8bc), clearcoat: 0.3, clearcoatRoughness: 0.35 }),
    organ: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.28, sheen: 0.3, sheenColor: new THREE.Color(0xffe0d6) }),
    skin: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, sheen: 0.5, sheenColor: new THREE.Color(0xffd9c8), transparent: true, opacity: 0.35, depthWrite: false }),
  };
  mats.muscleSup = mats.muscle.clone();
  // the selected part glows through whatever covers it (depth test off), drawn last
  const hiMat = new THREE.MeshStandardMaterial({ color: 0x5aa9ff, emissive: 0x0b66d0, emissiveIntensity: 0.6, roughness: 0.4, transparent: true, opacity: 0.78, depthTest: false, depthWrite: false });

  // ---------- systems ----------
  const sys = new Map(SYSTEMS.map((s) => [s.id, { ...s, mesh: null, parts: [], hidden: new Set(), loading: null }]));
  const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const loadGlb = (url, onProgress) => new Promise((res, rej) => gltf.load(url, res, onProgress, rej));
  const tmp = new THREE.Vector3(); const nm3 = new THREE.Matrix3(); const col = new THREE.Color();

  // merge a list of meshes into one geometry; parts keep their index range
  function merge(list, colorOf) {
    let nv = 0, ni = 0;
    for (const { mesh } of list) { nv += mesh.geometry.attributes.position.count; ni += mesh.geometry.index ? mesh.geometry.index.count : mesh.geometry.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), K = new Float32Array(nv * 3), I = new Uint32Array(ni);
    const parts = []; let vo = 0, io = 0;
    for (const { mesh, name } of list) {
      mesh.updateWorldMatrix(true, false); nm3.getNormalMatrix(mesh.matrixWorld);
      const g = mesh.geometry, p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color;
      const base = colorOf ? col.setHex(colorOf(name)).convertSRGBToLinear() : null;
      const mw = mesh.matrixWorld;
      for (let i = 0; i < p.count; i++) {
        const o = (vo + i) * 3;
        tmp.fromBufferAttribute(p, i).applyMatrix4(mw); P[o] = tmp.x; P[o + 1] = tmp.y; P[o + 2] = tmp.z;
        if (n) { tmp.fromBufferAttribute(n, i).applyMatrix3(nm3).normalize(); N[o] = tmp.x; N[o + 1] = tmp.y; N[o + 2] = tmp.z; }
        if (c) { K[o] = c.getX(i); K[o + 1] = c.getY(i); K[o + 2] = c.getZ(i); } else if (base) { K[o] = base.r; K[o + 1] = base.g; K[o + 2] = base.b; } else { K[o] = K[o + 1] = K[o + 2] = 1; }
      }
      const start = io;
      if (g.index) { const ix = g.index; for (let k = 0; k < ix.count; k++) I[io++] = ix.getX(k) + vo; } else for (let k = 0; k < p.count; k++) I[io++] = k + vo;
      parts.push({ name, uz: uzName(name), start, count: io - start });
      vo += p.count;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('color', new THREE.BufferAttribute(K, 3));
    geo.setIndex(new THREE.BufferAttribute(I, 1)); geo.userData.full = I; geo.computeBoundingSphere(); geo.computeBoundingBox();
    return { geo, parts };
  }
  function partBox(S, part) {
    const b = new THREE.Box3(); const I = S.mesh.geometry.userData.full; const P = S.mesh.geometry.attributes.position;
    for (let k = part.start; k < part.start + part.count; k += 3) b.expandByPoint(tmp.fromBufferAttribute(P, I[k]));
    return b;
  }
  function rebuildIndex(S) {
    const full = S.mesh.geometry.userData.full;
    if (!S.hidden.size) { S.mesh.geometry.setIndex(new THREE.BufferAttribute(full, 1)); return; }
    let n = 0; for (const p of S.parts) if (!S.hidden.has(p)) n += p.count;
    const I = new Uint32Array(n); let o = 0;
    for (const p of S.parts) if (!S.hidden.has(p)) { I.set(full.subarray(p.start, p.start + p.count), o); o += p.count; }
    S.mesh.geometry.setIndex(new THREE.BufferAttribute(I, 1));
  }

  let bodyDoc = null;
  async function loadBody(onp) {
    if (!bodyDoc) bodyDoc = loadGlb(`${A}body.glb`, onp);
    const g = await bodyDoc;
    const byLayer = { skeleton: [], 'deep muscles': [], 'superficial muscles': [] };
    g.scene.traverse((o) => { if (o.isMesh) { const u = o.userData.name ? o.userData : o.parent?.userData || {}; (byLayer[u.layer] ||= []).push({ mesh: o, name: u.name || o.name }); } });
    return byLayer;
  }
  let bodyLayers = null;
  async function ensure(S, onp) {
    if (S.mesh) return S;
    if (!S.loading) S.loading = (async () => {
      let list, colorOf = null, mat;
      if (S.src === 'body') {
        bodyLayers ||= await loadBody(onp);
        list = bodyLayers[S.layer]; mat = S.layer === 'skeleton' ? mats.bone : S.outer ? mats.muscleSup : mats.muscle;
      } else {
        const g = await loadGlb(`${A}${S.file}.glb`, onp);
        list = []; g.scene.traverse((o) => { if (o.isMesh) { const u = o.userData.name ? o.userData : o.parent?.userData || {}; list.push({ mesh: o, name: u.name || o.name }); } });
        colorOf = (n) => colorFor(S.id, n); mat = S.id === 'integumentary' ? mats.skin : mats.organ;
      }
      const { geo, parts } = merge(list, colorOf);
      S.mesh = new THREE.Mesh(geo, mat); S.mesh.userData.sys = S; S.parts = parts; S.mesh.visible = false; scene.add(S.mesh);
      return S;
    })();
    return S.loading;
  }

  // ---------- system chips ----------
  const chips = new Map();
  function paintChip(S) { const b = chips.get(S.id); b.setAttribute('aria-pressed', String(!!S.on)); b.classList.toggle('busy', !!S.busy); }
  async function setOn(S, on) {
    S.on = on; paintChip(S);
    if (on && !S.mesh) { S.busy = true; paintChip(S); try { await ensure(S); } catch (e) { S.on = false; toast('Model yuklanmadi. Internetni tekşiring.'); } S.busy = false; paintChip(S); }
    if (S.mesh) S.mesh.visible = S.on;
    if (sel && sel.S === S && !on) select(null);
  }
  for (const S of sys.values()) {
    const b = h('button', { type: 'button', class: `atl-chip c-${S.id}`, 'aria-pressed': String(!!S.on), onclick: () => setOn(S, !S.on) }, h('i', {}), h('span', {}, S.label));
    chips.set(S.id, b); sysList.append(b);
  }
  xray.addEventListener('input', () => {
    const v = xray.value / 100;
    for (const m of [mats.muscleSup]) { m.transparent = v < 1; m.opacity = Math.max(0.06, v); m.depthWrite = v >= 1; m.needsUpdate = true; }
    mats.skin.opacity = 0.35 * Math.max(0.15, v); mats.skin.needsUpdate = true;
  });

  // ---------- views ----------
  const VIEWS = [['Old', [0, 0.08, 1]], ['Orqa', [0, 0.08, -1]], ['Çap', [1, 0.05, 0]], ['Öng', [-1, 0.05, 0]]];
  viewBar.append(...VIEWS.map(([t, d]) => h('button', { type: 'button', onclick: () => setView(new THREE.Vector3(...d)) }, t)),
    h('button', { type: 'button', class: 'ic', title: 'Boşlanğiç holat', 'aria-label': 'Boşlanğiç holat', onclick: () => resetAll() }, icon('refresh', 'sm')));

  // ---------- picking, selection ----------
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  let sel = null; let hiMesh = null;
  function findPart(S, tri) { const k = tri * 3; const P = S.parts; let lo = 0, hi = P.length - 1;
    // the live index skips hidden parts, so map by walking visible ranges
    if (S.hidden.size) { let acc = 0; for (const p of P) { if (S.hidden.has(p)) continue; if (k < acc + p.count) return p; acc += p.count; } return null; }
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (P[m].start <= k) lo = m; else hi = m - 1; } return P[lo]; }
  function select(hit) {
    if (hiMesh) { scene.remove(hiMesh); hiMesh.geometry.dispose(); hiMesh = null; }
    sel = hit; info.hidden = !hit;
    if (!hit) return;
    const { S, part } = hit; const g = S.mesh.geometry;
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', g.attributes.position); hg.setAttribute('normal', g.attributes.normal);
    hg.setIndex(new THREE.BufferAttribute(g.userData.full.slice(part.start, part.start + part.count), 1));
    hiMesh = new THREE.Mesh(hg, hiMat); hiMesh.renderOrder = 10; scene.add(hiMesh);
    mount(info,
      h('button', { type: 'button', class: 'atl-x', 'aria-label': 'Yopiş', onclick: () => select(null) }, icon('x', 'sm')),
      h('span', { class: 'atl-tag' }, S.label),
      h('b', {}, part.uz || part.name), part.uz ? h('span', { class: 'atl-en' }, part.name) : null,
      h('div', { class: 'atl-acts' },
        h('button', { type: 'button', onclick: () => focusPart(S, part) }, icon('zoomIn', 'sm'), 'Yaqinlaştiriş'),
        h('button', { type: 'button', onclick: () => { S.hidden.add(part); rebuildIndex(S); select(null); showAllBtn(); } }, icon('eyeOff', 'sm'), 'Yaşiriş'),
        h('button', { type: 'button', onclick: () => isolate(S, part) }, icon('target', 'sm'), 'Faqat şuni')));
  }
  function focusPart(S, part) {
    const b = partBox(S, part); const c = b.getCenter(new THREE.Vector3()); const r = Math.max(0.05, b.getSize(new THREE.Vector3()).length());
    const dir = camera.position.clone().sub(controls.target).normalize();
    flyTo(c, c.clone().add(dir.multiplyScalar(r * 2.2 + 0.12)));
  }
  let isolated = null;
  function isolate(S, part) {
    isolated = { vis: [...sys.values()].map((x) => [x, x.on]) };
    for (const x of sys.values()) if (x !== S && x.mesh) { x.mesh.visible = false; }
    S.hidden = new Set(S.parts.filter((p) => p !== part)); rebuildIndex(S); showAllBtn(); focusPart(S, part);
  }
  const allBtn = h('button', { type: 'button', class: 'atl-all', hidden: true, onclick: () => showAll() }, icon('eye', 'sm'), 'Hammasini körsatiş');
  viewBar.after(allBtn);
  function showAllBtn() { allBtn.hidden = ![...sys.values()].some((x) => x.hidden.size) && !isolated; }
  function showAll() {
    for (const x of sys.values()) { if (x.hidden.size) { x.hidden.clear(); rebuildIndex(x); } if (x.mesh) x.mesh.visible = x.on; }
    isolated = null; showAllBtn();
  }
  function resetAll() { showAll(); select(null); setView(HOME.dir); }

  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const vis = [...sys.values()].filter((x) => x.mesh && x.mesh.visible && !(x.outer && xray.value < 35)).map((x) => x.mesh);
    const hit = ray.intersectObjects(vis, false)[0];
    if (!hit) { select(null); return; }
    const S = hit.object.userData.sys; const part = findPart(S, hit.faceIndex);
    select(part ? { S, part } : null);
  });

  // ---------- search ----------
  let index = null;
  async function loadIndex() { if (!index) index = fetch(`${A}index.json`).then((r) => r.json()).then((rows) => rows.map(([n, s]) => ({ n, s, uz: uzName(n) }))); return index; }
  const norm = (s) => s.toLowerCase().replace(/[’'`ʻ]/g, '').replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/ö/g, 'o').replace(/ğ/g, 'g');
  let st = 0;
  searchIn.addEventListener('input', () => { clearTimeout(st); st = setTimeout(runSearch, 120); });
  async function runSearch() {
    const q = norm(searchIn.value.trim());
    if (q.length < 2) { results.hidden = true; return; }
    const rows = await loadIndex();
    const hits = rows.filter((r) => norm(r.n).includes(q) || (r.uz && norm(r.uz).includes(q))).slice(0, 30);
    results.hidden = false;
    mount(results, hits.length ? hits.map((r) => h('button', { type: 'button', onclick: () => pick(r) },
      h('b', {}, r.uz || r.n), h('span', {}, `${r.uz ? `${r.n} · ` : ''}${sys.get(r.s)?.label || ''}`))) : h('p', {}, 'Hech narsa topilmadi'));
  }
  async function pick(r) {
    results.hidden = true; searchIn.value = r.uz || r.n;
    const S = sys.get(r.s); if (!S) return;
    if (!S.on) await setOn(S, true); else await ensure(S);
    const part = S.parts.find((p) => p.name === r.n); if (!part) return;
    if (S.hidden.has(part)) { S.hidden.delete(part); rebuildIndex(S); }
    select({ S, part }); focusPart(S, part);
  }

  // ---------- first load ----------
  const small = loading.querySelector('small');
  try {
    for (const S of sys.values()) if (S.on) await ensure(S, (e) => { if (e.total) small.textContent = `${Math.round((e.loaded / e.total) * 100)}%`; });
    for (const S of sys.values()) if (S.mesh) S.mesh.visible = !!S.on;
    loading.classList.add('done');
  } catch (e) { loading.querySelector('b').textContent = 'Model yuklanmadi. Internetni tekşirib, sahifani yangilang.'; return; }

  // ---------- loop ----------
  let alive = true;
  function frame(now) {
    if (!renderer.domElement.isConnected) { alive = false; ro.disconnect(); renderer.dispose(); pmrem.dispose(); return; }
    if (fly) {
      const t = Math.min(1, (now - fly.t0) / 650); const e = 1 - (1 - t) ** 3;
      controls.target.lerpVectors(fly.a.t, fly.b.t, e); camera.position.lerpVectors(fly.a.p, fly.b.p, e);
      if (t >= 1) fly = null;
    }
    controls.update(); renderer.render(scene, camera);
    if (alive) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
