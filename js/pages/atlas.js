// 3D Anatomiya: the whole body (Écorché skeleton + muscles, BodyParts3D organs, vessels and nerves) in one three.js scene.
// Every system is merged into one mesh (a few draw calls even on phones); parts are index ranges inside it, so a part can be
// picked, highlighted, hidden or isolated without thousands of objects.
import { h, icon, mount, toast } from '../ui.js?v=a8b5c0d3';
import { uzName, SYSTEMS, SPECS } from '../atlas-names.js?v=a8b5c0d3';
import { partInfo } from '../atlas-info.js?v=a8b5c0d3';
import { navigate } from '../main.js?v=a8b5c0d3';

const V = '/vendor/three/';
const A = '/assets/atlas/';
let LIB = null;
async function libs() {
  if (LIB) return LIB;
  const [THREE, { GLTFLoader }, { OrbitControls }, { RoomEnvironment }, { MeshoptDecoder }, { EffectComposer }, { RenderPass }, { GTAOPass }, { OutputPass }] = await Promise.all([
    import(`${V}three.module.min.js`), import(`${V}addons/loaders/GLTFLoader.js`), import(`${V}addons/controls/OrbitControls.js`),
    import(`${V}addons/environments/RoomEnvironment.js`), import(`${V}addons/libs/meshopt_decoder.module.js`),
    import(`${V}addons/postprocessing/EffectComposer.js`), import(`${V}addons/postprocessing/RenderPass.js`),
    import(`${V}addons/postprocessing/GTAOPass.js`), import(`${V}addons/postprocessing/OutputPass.js`)]);
  LIB = { THREE, GLTFLoader, OrbitControls, RoomEnvironment, MeshoptDecoder, EffectComposer, RenderPass, GTAOPass, OutputPass };
  return LIB;
}

// ---------- tissue micro-surface (procedural, no textures) ----------
// Height in mm from band-limited value noise; each octave fades out before it would alias. Muscles get fibres running along
// the muscle's main axis (vTP = position in a fibre-aligned frame), bones fine pores, organs a soft lobular wet surface.
const NOISE = `
float tHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float tNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(tHash(i),tHash(i+vec3(1,0,0)),f.x),mix(tHash(i+vec3(0,1,0)),tHash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(tHash(i+vec3(0,0,1)),tHash(i+vec3(1,0,1)),f.x),mix(tHash(i+vec3(0,1,1)),tHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float tOct(vec3 q,float a){float w=length(fwidth(q));return a*(tNoise(q)-.5)*clamp((.6-w)/.35,0.,1.);}`;
const HEIGHT = {
  muscle: 'float tK=1.-vTis; float tH=(tOct(vTP*vec3(170.,170.,11.),.30)+tOct(vTP*vec3(620.,620.,38.),.12))*tK+tOct(vTP*vec3(380.),.03)*vTis; float tC=1.3*tK+.5;',
  bone: 'float tH=tOct(vTP*380.,.05)+tOct(vTP*1400.,.03); float tC=1.6;',
  organ: 'float tH=tOct(vTP*140.,.07)+tOct(vTP*560.,.025); float tC=.9;',
  heart: '',
};
// Lungs: pink parenchyma with the polygonal outlines of the secondary lobules (greyish septa) and scattered dark
// anthracotic specks, drawn per pixel from cellular noise.
const CELL = `vec2 tCell(vec3 p){vec3 i=floor(p),f=fract(p);float d1=9.,d2=9.;
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(float(x),float(y),float(z));
vec3 o=vec3(tHash(i+g),tHash(i+g+19.1),tHash(i+g+47.3));float d=length(g+o-f);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return vec2(d1,d2);}`;
HEIGHT.lung = `vec3 q=vTP*1000.; vec2 cc=tCell(q/8.); float sep=1.-smoothstep(.02,.1,cc.y-cc.x);
float mot=tNoise(q/5.)*.6+tNoise(q/1.6)*.4; vec3 col=diffuseColor.rgb*(.86+.28*mot);
col=mix(col,col*vec3(.62,.56,.62),.55*sep);
float sp=smoothstep(.8,.95,tNoise(q/.8+7.))*smoothstep(.35,.85,tNoise(q/14.+3.));
col=mix(col,vec3(.045,.04,.045),.6*sp+.25*sep*smoothstep(.5,.9,tNoise(q/6.+1.)));
diffuseColor.rgb=col; float tH=tOct(q/1.1,.05)+tOct(q/.45,.02)-sep*.1; float tC=.9;`;
// Heart wall: mottled red-brown myocardium and epicardial fat drawn per pixel. The build bakes a smooth fat field (_FAT:
// near the coronary vessels, in the grooves between the chambers and round the great vessels); noise breaks its edge into
// lobules, cells of yellow fat with darker seams, and an orange veil where the fat thins out over the muscle.
const gl3 = (hex) => { const c = [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255].map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return `vec3(${c.map((v) => v.toFixed(4)).join(',')})`; };
HEIGHT.heart = `vec3 q=vTP*1000.;
float m1=tNoise(q/7.)*.55+tNoise(q/3.)*.45, m2=tNoise(q/1.3+9.), m3=tNoise(q/.45+2.);
vec3 myo=mix(${gl3(0x7c1d16)},${gl3(0xb2412f)},smoothstep(.2,.8,m1));
myo=mix(myo,${gl3(0x5a140f)},.35*smoothstep(.55,.85,m2));
myo=mix(myo,${gl3(0xc8763a)},.32*smoothstep(.62,.92,m3)*smoothstep(.3,.7,m1)); // fine yellow-orange speckle of fat in the muscle
float lob=tNoise(q/5.+40.)*.65+tNoise(q/2.2+3.)*.35;
float fat=smoothstep(.44,.62,vFat+.46*(lob-.5));
// fat relief: ridged noise gives rounded lobules with creases between them
float r1=1.-abs(2.*tNoise(q/2.6+11.)-1.), r2=1.-abs(2.*tNoise(q/1.25+31.)-1.);
float rid=r1*.65+r2*.35;
vec3 fc=mix(${gl3(0xb57a2e)},${gl3(0xdcae55)},smoothstep(.2,.85,rid));
fc=mix(fc,${gl3(0xe9c774)},.35*smoothstep(.8,1.,r1));
float veil=smoothstep(.15,.5,vFat+.46*(lob-.5))*(1.-fat);
vec3 hc=mix(myo,mix(myo,${gl3(0xd08a3c)},.55),veil); hc=mix(hc,fc,fat);
diffuseColor.rgb=hc;
float tH=fat*(rid*.55+tOct(q/.6,.04))+veil*tOct(q/1.2,.08)+(1.-fat)*(tOct(vTP*300.,.05)+tOct(vTP*1000.,.02)); float tC=.9;`;
// Eyes: the Écorché cornea carries a flat disc coordinate (eyeuv.xy, 0 at its centre, 1 at its rim; eyeuv.z = 1 cornea,
// 2 sclera); the iris (brown, with radial fibres), the pupil and the dark limbal ring are drawn per pixel, so they stay sharp.
const EYE = `
if(vEye.z>.5){ tH=0.;
 if(vEye.z<1.5){ float r=length(vEye.xy); float an=atan(vEye.y,vEye.x);
  float st=tNoise(vec3(an*11.,r*5.,1.))*.55+tNoise(vec3(an*29.,r*12.,7.))*.45;
  vec3 iris=mix(vec3(.055,.024,.010),vec3(.24,.12,.045),smoothstep(.32,.8,r))*(.65+.7*st);
  iris=mix(iris,vec3(.33,.2,.07),smoothstep(.34,.42,r)*(1.-smoothstep(.42,.5,r))*.55);
  vec3 c=mix(vec3(.003),iris,smoothstep(.26,.3,r));
  c=mix(c,vec3(.025,.014,.008),smoothstep(.8,.9,r));
  diffuseColor.rgb=mix(c,diffuseColor.rgb,smoothstep(.93,1.,r)); } }`;
// Section ("Kesma"): one clipping plane for the whole scene. The back faces seen through the cut are drawn as the cut
// surface: flat, facing the viewer, in the tissue's own colour a little darker, so a closed part reads as solid inside.
export const CUT = { on: { value: 0 }, n: { value: null } };
function tissue(mat, kind) {
  const m = kind === 'muscle', b = kind === 'bone', ht = kind === 'heart', lu = kind === 'lung';
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCutOn = CUT.on; sh.uniforms.uCapN = CUT.n;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vTP;${m ? '\nattribute vec3 fib; attribute float tis; varying float vTis;' : ''}${b ? '\nattribute vec3 eyeuv; varying vec3 vEye;' : ''}${ht ? '\nattribute float _fat; varying float vFat;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${m
        ? 'vec3 fa=normalize(fib+vec3(1e-6));vec3 fu=normalize(cross(fa,abs(fa.y)<.95?vec3(0.,1.,0.):vec3(1.,0.,0.)));vec3 fv=cross(fa,fu);vTP=vec3(dot(position,fu),dot(position,fv),dot(position,fa));vTis=tis;'
        : `vTP=position;${b ? 'vEye=eyeuv;' : ''}${ht ? 'vFat=_fat;' : ''}`}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uCutOn; uniform vec3 uCapN;\nvarying vec3 vTP;${m ? '\nvarying float vTis;' : ''}${b ? '\nvarying vec3 vEye;' : ''}${ht ? '\nvarying float vFat;' : ''}\n${NOISE}${lu ? CELL : ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${HEIGHT[kind]}\ndiffuseColor.rgb*=clamp(1.+tH*tC,.6,1.4);${b ? EYE : ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>${m ? '\nroughnessFactor=mix(roughnessFactor,.3,vTis);' : ''}${b ? '\nif(vEye.z>.5) roughnessFactor=vEye.z<1.5?.06:.2;' : ''}${ht ? '\nroughnessFactor=mix(.34,.42,fat)-.08*rid*fat;' : ''}`)
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
{vec3 dpx=dFdx(-vViewPosition)*1000.,dpy=dFdy(-vViewPosition)*1000.;vec2 dH=vec2(dFdx(tH),dFdy(tH));
 vec3 R1=cross(dpy,normal),R2=cross(normal,dpx);float det=dot(dpx,R1)*faceDirection;
 if(abs(det)>1e-9) normal=normalize(abs(det)*normal-sign(det)*(dH.x*R1+dH.y*R2));}
if(uCutOn>.5&&!gl_FrontFacing){normal=normalize(uCapN+.18*normal*vec3(1.,1.,0.));diffuseColor.rgb*=.78;}`);
    if (b) sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nif(vEye.z>.5){material.clearcoat=1.;material.clearcoatRoughness=.04;}\n#endif');
  };
  mat.customProgramCacheKey = () => `tissue-${kind}-4`;
  return mat;
}
const hash1 = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619); return ((x >>> 0) / 4294967295) * 2 - 1; };
const TENDON_RE = /tendon|aponeuro|linea alba|retinacul|thoracolumbar fascia|iliotibial|galea|bicipital|palmar fascia|plantar fascia/i;

// natural tissue colours (linear-ish sRGB hex), picked per part name inside a system
const C = {
  cardiac: [[/valve|cusp|leaflet|chorda/i, 0xf3e3cf], [/cavity/i, 0x6e1518], [/coronary|aort|pulmonary trunk/i, 0xc4201c], [/./, 0x9c2423]],
  arterial: [[/pulmonary arter|pulmonary trunk/i, 0x3a5fc0], [/./, 0xcf231d]],
  venous: [[/portal|mesenteric|splenic/i, 0x6a3fa8], [/pulmonary vein/i, 0xd0302a], [/./, 0x2452b8]],
  nervous: [[/nerve|ganglion|cauda|root|plexus|ansa|trunk/i, 0xf5cf4f], [/spinal cord|medulla oblong/i, 0xf2e2c4], [/ventricle|aqueduct|foramen|canal/i, 0x5fa9e8],
    [/dura|falx|tentorium/i, 0xdcc9b0], [/white matter|corpus callosum|capsule/i, 0xf4e9dd], [/./, 0xeab7a8]],
  respiratory: [[/parenchyma|lobe|segment/i, 0xe7959a], [/trachea|bronch|cartila/i, 0xf2e1cf], [/laryn|epiglott|vocal/i, 0xe9b4a4], [/./, 0xe3b0a2]],
  digestive: [[/hepatovenous|liver/i, 0x7a2218], [/gallbladder|cystic/i, 0x3f8a3a], [/biliary|hepatic duct|bile/i, 0x5fa34a], [/pancrea/i, 0xeab06a],
    [/stomach|esophag|duoden/i, 0xd98f86], [/jejun|ileum|small intestine/i, 0xe6a8a0], [/colon|rectum|appendix|taenia|cecum/i, 0xd9a08f], [/tongue/i, 0xcc4f4f], [/tooth|teeth|incisor|canine|molar/i, 0xf7f1e4],
    [/gland/i, 0xe9b07c], [/mesent|mesocolon|mesoapp|omentum/i, 0xf3cf8e], [/./, 0xdc9a8c]],
  urinary: [[/kidney|renal/i, 0x8a2a22], [/bladder/i, 0xe4a08e], [/./, 0xe0a590]],
  reproductive: [[/testis|epididym/i, 0xeec9b4], [/prostat/i, 0xc9735f], [/./, 0xd9838f]],
  endocrine: [[/thyroid/i, 0xb2352f], [/adrenal|suprarenal/i, 0xe3a23c], [/pituitar|hypophys/i, 0xd48a6a], [/./, 0xcf7f76]],
  lymphatic: [[/spleen/i, 0x7c1f3c], [/thymus/i, 0xe7b48a], [/./, 0xdf9c8e]],
  sensory: [[/sclera/i, 0xf7f4ee], [/cornea|lens|chamber|vitreous/i, 0xd6ecfa], [/iris/i, 0x4f82c0], [/choroid|retina/i, 0xa63a2c], [/ear|cochlea|ossicle|malleus|incus|stapes/i, 0xeed7b8], [/./, 0xe9bca4]],
  connective: [[/./, 0xeee7da]],
  integumentary: [[/hair|eyebrow/i, 0x33241c], [/lip/i, 0xc9736a], [/./, 0xe8b496]],
  // fresh brain: pink-tan grey matter, cream white matter, darker deep grey nuclei, CSF blue
  'b-cortex': [[/./, 0xd8c0b6]], 'b-white': [[/./, 0xf3e9dd]], 'b-vent': [[/./, 0x62a9e6]], 'b-stem': [[/./, 0xe8d2c3]], 'b-nerve': [[/./, 0xf3e6bf]],
  'b-deep': [[/substantia nigra/i, 0x4a3430], [/red nucleus/i, 0xb0564b], [/pineal/i, 0xcfa58c], [/hypophysis|infundibulum/i, 0xdb8f80], [/hippocamp|amygdala/i, 0xdcb2a5],
    [/thalam|pulvinar|geniculate/i, 0xd5aa9c], [/mammillary/i, 0xe0b9aa], [/./, 0xc7978b]],
  'b-cereb': [[/white matter/i, 0xf1e5d8], [/dentate|fage/i, 0xbf8c80], [/./, 0xd3a495]],
  'b-veins': [[/./, 0x2f57b8]],
  'b-tracts': [[/callosum|commissure/i, 0xd9534f], [/fornix/i, 0xe3a23c], [/cerebellar|peduncle/i, 0x9b6bd3], [/nerve/i, 0xf5cf4f],
    [/fasciculus|cingulum|aslant|capsule/i, 0x4caf6a], [/./, 0x4d7fd6]],
  'b-head': [[/eyeball/i, 0xf4f0ea], [/tongue|uvula/i, 0xcc5a55], [/./, 0xb8392f]],
  's-bone': [[/./, 0xe9e1d0]], 's-suture': [[/./, 0x9c7a55]],
  'n-bone': [[/cartilage/i, 0xe9ecea], [/./, 0xe9e1d0]], 'n-vessel': [[/vein|vena cava/i, 0x2452b8], [/./, 0xcf231d]], 'n-muscle': [[/./, 0xb8392f]],
  'n-gland': [[/thyroid/i, 0xb2352f], [/./, 0xe9b07c]],
  'e-bone': [[/canal wall/i, 0xe6c9b4], [/./, 0xe9e1d0]], 'e-inner': [[/stapes|incus|malleus/i, 0xeadcc2], [/membrane/i, 0xe9b8a6], [/./, 0x7cc4ec]],
  'e-nerve': [[/./, 0xf5cf4f]], 'e-vessel': [[/sinus/i, 0x2f57b8], [/./, 0xcf231d]],
  'c-other': [[/rootlet/i, 0xf5d36a], [/./, 0x9fd0f0]], 'c-grey': [[/./, 0xc99f95]],
  'c-tract': [[/corticospinal/i, 0x4d7fd6], [/gracilis|cuneatus/i, 0x4caf6a], [/lemniscus|spinothalamic/i, 0xe3a23c], [/spinocerebellar|olivary/i, 0x9b6bd3], [/./, 0x56b6c2]],
};
const colorFor = (sys, name) => (C[sys] || [[/./, 0xcccccc]]).find(([re]) => re.test(name))[1];

export async function atlas({ el, setTitle }) {
  setTitle?.('3D Anatomiya');
  const stage = h('div', { class: 'atl-stage' });
  const loading = h('div', { class: 'atl-loading' }, h('span', { class: 'atl-spin' }), h('b', {}, '3D model yuklanmoqda…'), h('small', {}, ''));
  const info = h('div', { class: 'atl-info', hidden: true });
  const viewBar = h('div', { class: 'atl-views' });
  const sysList = h('div', { class: 'atl-sys' });
  const searchIn = h('input', { class: 'atl-search', type: 'search', placeholder: 'Qidiriş: yurak, femur…', 'aria-label': 'Qism qidiriş' });
  const results = h('div', { class: 'atl-results', hidden: true });
  const xray = h('input', { type: 'range', min: 0, max: 100, value: 100, 'aria-label': 'Taşqi qatlam şaffofligi' });
  // On phones the side panel becomes a bar over the bottom of the model (search + "Tizimlar"); the systems open as a sheet.
  const sheet = (open) => { side.classList.toggle('open', open); sysBtn.setAttribute('aria-expanded', String(open)); };
  const sysBtn = h('button', { type: 'button', class: 'atl-sysbtn', 'aria-expanded': 'false', onclick: () => sheet(!side.classList.contains('open')) }, icon('layers', 'sm'), h('span', {}, 'Tizimlar'));
  const side = h('aside', { class: 'atl-side' },
    h('div', { class: 'atl-bar' }, h('div', { class: 'atl-sbox' }, icon('search', 'sm'), searchIn, results), sysBtn),
    h('div', { class: 'atl-more' },
      h('div', { class: 'atl-h' }, h('span', {}, 'Tizimlar'), h('button', { type: 'button', class: 'atl-shut', 'aria-label': 'Yopiş', onclick: () => sheet(false) }, icon('x', 'sm'))), sysList,
      h('label', { class: 'atl-xray' }, h('span', {}, icon('eye', 'sm'), 'Taşqi qatlam'), xray),
      h('p', { class: 'atl-credit' }, 'Modellar: BodyParts3D © DBCLS (CC BY 4.0; a’zolar va yurak iMedu tomonidan qayta işlangan), Écorché va Z-Anatomy (CC BY-SA 4.0); miya va bosh: SPL/PNL atlaslari (3D Slicer litsenziyasi), HCP-1065 traktlar (CC BY-SA 4.0), VENAT venalar (CC BY 4.0), OpenEar (CC BY 4.0), PAM50 orqa miya (MIT); buyrak va yurak içi, ayol jinsiy a’zolari: HuBMAP Human Reference Atlas (CC BY 4.0). Faqat ta’lim uçun.')));
  const wrap = h('div', { class: 'atl-wrap' }, h('div', { class: 'atl-view' }, stage, loading, viewBar, info), side);
  mount(el, h('div', { class: 'atl' },
    h('div', { class: 'atl-head' }, h('h1', {}, '3D Anatomiya'), h('span', {}, 'Butun inson tanasi: suyaklar, muşaklar, a’zolar, qon tomirlar va nervlar')), wrap));
  // phones: the viewer fills exactly the screen between the top bar and the bottom menu, so nothing scrolls away
  const phoneQ = window.matchMedia('(max-width: 720px)');
  function fit() {
    if (!wrap.isConnected) { window.removeEventListener('resize', fit); return; }
    if (!phoneQ.matches) { wrap.style.height = ''; return; }
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    const nav = document.querySelector('.bottom-nav'); const nb = nav && getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect().height : 0;
    wrap.style.height = `${Math.max(360, window.innerHeight - top - nb - 8)}px`;
  }
  window.scrollTo(0, 0); fit(); window.addEventListener('resize', fit);

  let L;
  try { L = await libs(); } catch (e) { loading.querySelector('b').textContent = '3D kutubxona yuklanmadi. Sahifani yangilang.'; return; }
  const { THREE, GLTFLoader, OrbitControls, RoomEnvironment, MeshoptDecoder, EffectComposer, RenderPass, GTAOPass, OutputPass } = L;

  // ---------- renderer, camera, light ----------
  // Rendered supersampled (at least 1.5x, up to 2x) into a 4x MSAA half-float target, then ambient occlusion for the contact
  // shadows between muscles, organs and bones, then Khronos PBR Neutral tone mapping, which keeps tissue colours true.
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  stage.append(renderer.domElement);
  const cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e3); CUT.n.value = new THREE.Vector3(0, 0, 1); CUT.on.value = 0;
  const kept = (p) => !CUT.on.value || cutPlane.distanceToPoint(p) >= -1e-4; // a point the section has not cut away
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  // studio lighting that turns with the camera (the model is always lit from the viewer's upper right): a warm key,
  // a soft fill, and two cool rim lights from behind that outline the model against the dark background
  const camLight = (color, i, x, y, z) => { const l = new THREE.DirectionalLight(color, i); l.position.set(x, y, z); const t = new THREE.Object3D(); t.position.set(0, 0, -1); l.target = t; camera.add(l, t); return l; };
  scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xdfe8f5, 0x1a2436, 0.35));
  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 50);
  scene.add(camera);
  camLight(0xfff1e4, 2.6, 0.9, 1.1, 0.9); camLight(0xdfe9ff, 0.5, -1.2, 0.2, 0.6);
  camLight(0xc9dcff, 1.9, -1.0, 0.55, -1.0); camLight(0xffe2cf, 1.0, 1.1, 0.2, -1.0);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 0.15; controls.maxDistance = 7; controls.screenSpacePanning = true;
  // phones: a tall narrow view with the search bar over its bottom, so the body sits a little higher and further away
  const HOME = phoneQ.matches ? { t: new THREE.Vector3(0, 0.9, 0), d: 5.1, dir: new THREE.Vector3(0, 0.08, 1).normalize() } : { t: new THREE.Vector3(0, 0.98, 0), d: 4.75, dir: new THREE.Vector3(0, 0.08, 1).normalize() };
  function setView(dir, t = HOME.t, d = HOME.d, instant = false) {
    flyTo(t.clone(), t.clone().add(dir.clone().normalize().multiplyScalar(d)), instant);
  }
  let fly = null;
  function flyTo(target, pos, instant) {
    if (instant) { controls.target.copy(target); camera.position.copy(pos); controls.update(); return; }
    fly = { t0: performance.now(), a: { t: controls.target.clone(), p: camera.position.clone() }, b: { t: target, p: pos } };
  }
  setView(HOME.dir, HOME.t, HOME.d, true);

  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, 1, 1, undefined, { radius: 0.045, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 16, distanceFallOff: 1 },
    { lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
  ao.blendIntensity = 1;
  // see-through layers (skin, x-rayed muscles, the highlight) must not cast occlusion on what shows through them
  const ov = ao.overrideVisibility.bind(ao);
  ao.overrideVisibility = () => { ov(); scene.traverse((o) => { if (o.isMesh && o.material?.transparent) o.visible = false; }); };
  composer.addPass(ao); composer.addPass(new OutputPass());
  let dirty = 2; const need = () => { dirty = Math.max(dirty, 2); };
  let sel = null; let hiMesh = null;
  let quality = 2, slow = 0, last = 0;
  function degrade() {
    quality--; slow = 0;
    if (quality === 1) ao.enabled = false;
    else { renderer.setPixelRatio(1); composer.setPixelRatio(1); resize(); }
    need();
  }

  function resize() {
    const w = stage.clientWidth, hh = stage.clientHeight; if (!w || !hh) return;
    renderer.setSize(w, hh, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, hh);
    camera.aspect = w / hh; camera.updateProjectionMatrix(); if (sel) shiftView(); need();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();

  // ---------- materials ----------
  const mats = {
    bone: tissue(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.35 }), 'bone'),
    muscle: tissue(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, sheen: 0.45, sheenRoughness: 0.55, sheenColor: new THREE.Color(0xff8a78), clearcoat: 0.32, clearcoatRoughness: 0.3 }), 'muscle'),
    organ: tissue(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.48, clearcoat: 0.45, clearcoatRoughness: 0.24, sheen: 0.25, sheenColor: new THREE.Color(0xffd0c4) }), 'organ'),
    skin: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color(0xffc4b0), transparent: true, opacity: 0.35, depthWrite: false }),
  };
  mats.muscleSup = tissue(mats.muscle.clone(), 'muscle');
  // vessels and nerves: wet, glossy tubes
  mats.vessel = tissue(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.85, clearcoatRoughness: 0.14, sheen: 0.2, sheenColor: new THREE.Color(0xffd6cc) }), 'organ');
  const VESSEL_RE = /^(arterial|venous|nervous)$|art$|vein$|veins$|^h-cor[av]$|^h-great$|vessel$|nerve$|^o-mves$|^o-portal$/;
  const outerMats = [mats.muscleSup];
  // the selected part glows through whatever covers it (depth test off), drawn last
  const hiMat = new THREE.MeshStandardMaterial({ color: 0x5aa9ff, emissive: 0x0b66d0, emissiveIntensity: 0.6, roughness: 0.4, transparent: true, opacity: 0.78, depthTest: false, depthWrite: false });

  // ---------- systems ----------
  const sys = new Map(SYSTEMS.map((s) => [s.id, { ...s, mesh: null, parts: [], hidden: new Set(), loading: null }]));
  let cur = 'body'; const vis = (x) => !!x.on && x.spec === cur;
  const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const loadGlb = (url, onProgress) => new Promise((res, rej) => gltf.load(url, res, onProgress, rej));
  const tmp = new THREE.Vector3(); const nm3 = new THREE.Matrix3(); const col = new THREE.Color();

  // merge a list of meshes into one geometry; parts keep their index range
  // Écorché vertex colours carry baked occlusion (value) and a muscle-belly / tendon mask (saturation) but muddy hues;
  // keep the shading and the mask, repaint with fresh tissue colours, and give every part a slight tone of its own.
  const lin = (hex) => new THREE.Color().setHex(hex).convertSRGBToLinear();
  const TONE = { belly: lin(0xbd3b33), deep: lin(0xad3631), tendon: lin(0xf3f1ee), bone: lin(0xeadcc0), cart: lin(0xe9ecea), sclera: lin(0xf4efe9) };
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function merge(list, colorOf, kind) {
    let nv = 0, ni = 0;
    for (const { mesh } of list) { nv += mesh.geometry.attributes.position.count; ni += mesh.geometry.index ? mesh.geometry.index.count : mesh.geometry.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), K = new Float32Array(nv * 3), I = new Uint32Array(ni);
    const musc = kind === 'muscle' || kind === 'deep';
    const T = musc ? new Float32Array(nv) : null, F = musc ? new Float32Array(nv * 3) : null, E = kind === 'bone' ? new Float32Array(nv * 3) : null;
    const FT = list.some(({ mesh }) => mesh.geometry.attributes._fat) ? new Float32Array(nv) : null;
    const parts = []; let vo = 0, io = 0;
    for (const { mesh, name } of list) {
      mesh.updateWorldMatrix(true, false); nm3.getNormalMatrix(mesh.matrixWorld);
      const g = mesh.geometry, p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color;
      const j = hash1(name);
      const base = colorOf ? col.setHex(colorOf(name)).convertSRGBToLinear().multiplyScalar(1 + 0.06 * j) : null;
      const mw = mesh.matrixWorld;
      let maxV = 1e-4;
      if (c && kind) for (let i = 0; i < c.count; i++) maxV = Math.max(maxV, c.getX(i), c.getY(i), c.getZ(i));
      const forcedTendon = musc && TENDON_RE.test(name) && !/tensor fasciae/i.test(name);
      const cartil = kind === 'bone' && /cartilage|disc|menisc|symphysis/i.test(name);
      const eye = kind === 'bone' ? (/cornea/i.test(name) ? 1 : /sclera/i.test(name) ? 2 : 0) : 0;
      const belly = kind === 'deep' ? TONE.deep : TONE.belly;
      const bj = 1 + 0.08 * j, bg = 1 + 0.12 * hash1(name + '#');
      for (let i = 0; i < p.count; i++) {
        const o = (vo + i) * 3;
        tmp.fromBufferAttribute(p, i).applyMatrix4(mw); P[o] = tmp.x; P[o + 1] = tmp.y; P[o + 2] = tmp.z;
        if (n) { tmp.fromBufferAttribute(n, i).applyMatrix3(nm3).normalize(); N[o] = tmp.x; N[o + 1] = tmp.y; N[o + 2] = tmp.z; }
        if (c && kind) {
          const r = c.getX(i), gg = c.getY(i), b = c.getZ(i), v = Math.max(r, gg, b), s = (v - Math.min(r, gg, b)) / (v + 1e-4);
          const aoV = Math.min(1, v / maxV);
          if (kind === 'bone') {
            const sh = eye ? 0.8 + 0.2 * aoV : 0.5 + 0.5 * aoV * (1 + 0.04 * j), bt = eye ? TONE.sclera : cartil ? TONE.cart : TONE.bone;
            K[o] = bt.r * sh; K[o + 1] = bt.g * sh; K[o + 2] = bt.b * sh;
          } else {
            const t = forcedTendon ? 1 : smooth(0.84, 0.46, s); const sh = 0.5 + 0.5 * aoV;
            K[o] = (belly.r * bj * (1 - t) + TONE.tendon.r * t) * sh;
            K[o + 1] = (belly.g * bj * bg * (1 - t) + TONE.tendon.g * t) * sh;
            K[o + 2] = (belly.b * bj * (1 - t) + TONE.tendon.b * t) * sh;
            T[vo + i] = t;
          }
        } else if (c) { K[o] = c.getX(i); K[o + 1] = c.getY(i); K[o + 2] = c.getZ(i); } else if (base) { K[o] = base.r; K[o + 1] = base.g; K[o + 2] = base.b; } else { K[o] = K[o + 1] = K[o + 2] = 1; }
      }
      if (eye) { // eye disc coordinates: the cornea faces +z, so its x/y extent is the iris disc
        let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        for (let i = 0; i < p.count; i++) { const o = (vo + i) * 3; x0 = Math.min(x0, P[o]); x1 = Math.max(x1, P[o]); y0 = Math.min(y0, P[o + 1]); y1 = Math.max(y1, P[o + 1]); }
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.max(x1 - x0, y1 - y0) / 2 || 1;
        for (let i = 0; i < p.count; i++) { const o = (vo + i) * 3; E[o] = eye === 1 ? (P[o] - cx) / R : 2; E[o + 1] = eye === 1 ? (P[o + 1] - cy) / R : 2; E[o + 2] = eye; }
      }
      if (F) { // fibre direction = the part's longest principal axis (power iteration on the covariance)
        let mx = 0, my = 0, mz = 0; const cnt = p.count;
        for (let i = 0; i < cnt; i++) { const o = (vo + i) * 3; mx += P[o]; my += P[o + 1]; mz += P[o + 2]; }
        mx /= cnt; my /= cnt; mz /= cnt;
        let xx = 0, xy = 0, xz = 0, yy = 0, yz = 0, zz = 0;
        for (let i = 0; i < cnt; i++) { const o = (vo + i) * 3, dx = P[o] - mx, dy = P[o + 1] - my, dz = P[o + 2] - mz; xx += dx * dx; xy += dx * dy; xz += dx * dz; yy += dy * dy; yz += dy * dz; zz += dz * dz; }
        let ax = 0.3, ay = 1, az = 0.2;
        for (let it = 0; it < 24; it++) { const nx = xx * ax + xy * ay + xz * az, ny = xy * ax + yy * ay + yz * az, nz = xz * ax + yz * ay + zz * az; const l = Math.hypot(nx, ny, nz) || 1; ax = nx / l; ay = ny / l; az = nz / l; }
        for (let i = 0; i < cnt; i++) { const o = (vo + i) * 3; F[o] = ax; F[o + 1] = ay; F[o + 2] = az; }
      }
      if (FT && g.attributes._fat) { const fa = g.attributes._fat; for (let i = 0; i < p.count; i++) FT[vo + i] = fa.getX(i); }
      const start = io;
      if (g.index) { const ix = g.index; for (let k = 0; k < ix.count; k++) I[io++] = ix.getX(k) + vo; } else for (let k = 0; k < p.count; k++) I[io++] = k + vo;
      parts.push({ name, uz: uzName(name), start, count: io - start });
      vo += p.count;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('color', new THREE.BufferAttribute(K, 3));
    if (E) geo.setAttribute('eyeuv', new THREE.BufferAttribute(E, 3));
    if (FT) geo.setAttribute('_fat', new THREE.BufferAttribute(FT, 1));
    if (T) { geo.setAttribute('tis', new THREE.BufferAttribute(T, 1)); geo.setAttribute('fib', new THREE.BufferAttribute(F, 3)); }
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
    if (!S.hidden.size) { S.mesh.geometry.setIndex(new THREE.BufferAttribute(full, 1)); need(); return; }
    let n = 0; for (const p of S.parts) if (!S.hidden.has(p)) n += p.count;
    const I = new Uint32Array(n); let o = 0;
    for (const p of S.parts) if (!S.hidden.has(p)) { I.set(full.subarray(p.start, p.start + p.count), o); o += p.count; }
    S.mesh.geometry.setIndex(new THREE.BufferAttribute(I, 1)); need();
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
      let list, colorOf = null, mat, kind = null;
      if (S.src === 'body') {
        bodyLayers ||= await loadBody(onp);
        list = bodyLayers[S.layer]; mat = S.layer === 'skeleton' ? mats.bone : S.outer ? mats.muscleSup : mats.muscle;
        kind = S.layer === 'skeleton' ? 'bone' : S.outer ? 'muscle' : 'deep';
      } else {
        const g = await loadGlb(`${A}${S.file}.glb`, onp);
        list = []; g.scene.traverse((o) => { if (o.isMesh) { const u = o.userData.name ? o.userData : o.parent?.userData || {}; list.push({ mesh: o, name: u.name || o.name }); } });
        colorOf = (n) => colorFor(S.id, n);
        kind = S.mat === 'bone' ? 'bone' : S.mat === 'muscle' ? 'muscle' : null;
        const base = S.id === 'integumentary' ? mats.skin : S.mat === 'bone' ? mats.bone : S.mat === 'muscle' ? mats.muscle : S.mat === 'heart' ? (mats.heart ||= tissue(mats.organ.clone(), 'heart')) : S.mat === 'lung' ? (mats.lung ||= tissue(mats.organ.clone(), 'lung'))
          : VESSEL_RE.test(S.id) && !S.mat ? mats.vessel : S.mat === 'glass' ? (mats.glass ||= new THREE.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: 0.07, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false })) : mats.organ;
        mat = S.outer && S.id !== 'integumentary' ? tissue(base.clone(), kind || (S.mat === 'heart' ? 'heart' : S.mat === 'lung' ? 'lung' : 'organ')) : base;
        if (mat !== base) outerMats.push(mat);
      }
      const { geo, parts } = merge(list, colorOf, kind);
      S.mesh = new THREE.Mesh(geo, mat); S.mesh.userData.sys = S; S.parts = parts; S.mesh.visible = false; scene.add(S.mesh); need();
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
    if (S.mesh) S.mesh.visible = vis(S);
    need();
    if (sel && sel.S === S && !on) select(null);
  }
  for (const S of sys.values()) {
    const b = h('button', { type: 'button', class: `atl-chip c-${S.id}`, 'aria-pressed': String(!!S.on), onclick: () => setOn(S, !S.on) }, h('i', {}), h('span', {}, S.label));
    chips.set(S.id, b); sysList.append(b); b.hidden = S.spec !== cur;
  }
  xray.addEventListener('input', () => {
    const v = xray.value / 100;
    for (const m of outerMats) { m.transparent = v < 1; m.opacity = Math.max(0.06, v); m.depthWrite = v >= 1; m.needsUpdate = true; }
    mats.skin.opacity = 0.35 * Math.max(0.15, v); mats.skin.needsUpdate = true; need();
  });

  // ---------- specimens (whole body, brain, skull, head & neck, temporal bone, spinal cord) ----------
  const BODY_HOME = { t: HOME.t.clone(), d: HOME.d };
  const specBar = h('div', { class: 'atl-specs', role: 'tablist', 'aria-label': 'Körinişlar' });
  const specBtns = SPECS.map((sp) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(sp.id === cur), onclick: () => switchSpec(sp.id) }, sp.label));
  specBar.append(...specBtns); viewBar.after(specBar);
  let switching = null;
  async function switchSpec(id) {
    if (id === cur) return;
    cur = id; select(null); isolated = null;
    specBtns.forEach((b, i) => b.setAttribute('aria-selected', String(SPECS[i].id === id)));
    for (const S of sys.values()) { chips.get(S.id).hidden = S.spec !== id; if (S.hidden.size) { S.hidden.clear(); if (S.mesh) rebuildIndex(S); } if (S.mesh) S.mesh.visible = false; }
    showAllBtn();
    const todo = [...sys.values()].filter((S) => vis(S) && !S.mesh);
    if (todo.length) { loading.classList.remove('done'); loading.querySelector('b').textContent = `${SPECS.find((x) => x.id === id).label} yuklanmoqda…`; small.textContent = ''; }
    const job = switching = Promise.all(todo.map((S) => ensure(S).catch(() => { S.on = false; paintChip(S); })));
    await job; if (switching !== job || cur !== id) return;
    loading.classList.add('done');
    xray.value = id === 'cord' ? 30 : 100; xray.dispatchEvent(new Event('input')); // the CSF sleeve hides the cord itself
    for (const S of sys.values()) if (S.mesh) S.mesh.visible = vis(S);
    fitHome(); setView(HOME.dir, HOME.t, HOME.d, false); buildTools(); need();
  }
  function fitHome() {
    if (cur === 'body') { HOME.t.copy(BODY_HOME.t); HOME.d = BODY_HOME.d; }
    else {
      const fitIds = SPEC_UI[cur]?.fit; const b = new THREE.Box3(); for (const S of sys.values()) if (S.mesh && S.spec === cur && (!fitIds || fitIds.includes(S.id))) { S.mesh.geometry.computeBoundingBox(); b.union(S.mesh.geometry.boundingBox); }
      if (b.isEmpty()) return;
      const sz = b.getSize(new THREE.Vector3()); b.getCenter(HOME.t);
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      HOME.d = (Math.max(sz.y, sz.x / camera.aspect) / (2 * tan) + sz.z / 2) * (phoneQ.matches ? 1.3 : 1.38) * (SPEC_UI[cur]?.labels ? (phoneQ.matches ? 1.25 : 1.0) : 1);
      HOME.t.y += sz.y * (phoneQ.matches ? (SPEC_UI[cur]?.labels ? 0.14 : 0.02) : 0.07); // keep it clear of the view and specimen bars on top
    }
    HOME.dir.set(...(SPEC_UI[cur]?.dir || [0, 0.08, 1])).normalize();
    controls.minDistance = HOME.d * 0.04; controls.maxDistance = HOME.d * 2.4;
    ao.updateGtaoMaterial({ radius: 0.045 * (HOME.d / BODY_HOME.d) });
  }

  // ---------- organ tools: preset views, labels with leader lines, the beating heart ----------
  // Each organ specimen may give views (which of its layers show, and how see-through the outer one is), main labels
  // (part name -> short Uzbek label; only the ones facing the camera and not hidden behind something are drawn) and a beat.
  const BODY_IDS = ['skeleton','muscle-deep','muscle-sup','cardiac','arterial','venous','nervous','respiratory','digestive','urinary','reproductive','endocrine','lymphatic','sensory','connective','integumentary'];
  const only = (on, extra = {}) => ({ on, off: BODY_IDS.filter((x) => !on.includes(x)), xray: 100, ...extra });
  const SPEC_UI = {
    body: {
      views: [['Muşaklar', only(['skeleton', 'muscle-sup'])],
        ['Barça tizimlar', only(['skeleton', 'cardiac', 'arterial', 'venous', 'nervous', 'respiratory', 'digestive', 'urinary', 'reproductive', 'endocrine', 'lymphatic', 'sensory'])],
        ['Skelet', only(['skeleton', 'connective'])], ['Qon aylaniş', only(['skeleton', 'cardiac', 'arterial', 'venous'])], ['Nerv tizimi', only(['skeleton', 'nervous', 'sensory'])],
        ['A’zolar', only(['skeleton', 'cardiac', 'respiratory', 'digestive', 'urinary', 'reproductive', 'endocrine', 'lymphatic'], { xray: 100 })]],
    },
    kidin: {
      views: [['Kesma', { on: ['k-cortex', 'k-col', 'k-pyr', 'k-sinus'], off: ['k-caps'], xray: 100, cut: 50 }], ['Taşqi', { on: ['k-cortex', 'k-caps'], xray: 100, cut: 0 }], ['Piramidalar', { on: ['k-pyr', 'k-sinus'], off: ['k-cortex', 'k-col', 'k-caps'], xray: 100, cut: 0 }]],
      labels: [['Renal cortex', 'Pöstloq qavat'], ['Renal columns', 'Buyrak ustuni'], ['Renal pyramid 1', 'Piramida'], ['Renal pyramid 7', 'Piramida'], ['Renal pyramid 11', 'Piramida'], ['Renal sinus', 'Buyrak sinusi'], ['Fibrous capsule of kidney', 'Fibroz kapsula']],
      cut: 50,
    },
    heartin: {
      views: [['Kesma', { on: ['hi-wall', 'hi-pap', 'hi-valve'], xray: 100, cut: 50 }], ['Taşqi', { on: ['hi-wall', 'hi-pap', 'hi-valve'], xray: 100, cut: 0 }], ['Qopqoqlar', { on: ['hi-valve', 'hi-pap'], off: ['hi-wall'], xray: 100, cut: 0 }]],
      labels: [['Left ventricle', 'Çap qorinça'], ['Right ventricle', 'Öng qorinça'], ['Left atrium', 'Çap bölmaça'], ['Right atrium', 'Öng bölmaça'], ['Interventricular septum', 'Qorinçalararo tösiq'],
        ['Mitral valve', 'Mitral qopqoq'], ['Tricuspid valve', 'Uç tavaqali qopqoq'], ['Aortic valve', 'Aorta qopqoği'], ['Pulmonary valve', 'Öpka poyasi qopqoği'], ['Anterolateral papillary muscle', 'Sörğiçsimon muşak'], ['Posteromedial papillary muscle', 'Sörğiçsimon muşak']],
      cut: 50, beat: true,
    },
    fem: {
      views: [['Taşqi', { on: ['f-uterus', 'f-tube', 'f-ovary'], xray: 100, cut: 0 }], ['Kesma', { on: ['f-uterus', 'f-tube', 'f-ovary'], xray: 100, cut: 50 }]],
      labels: [['Fundus of uterus', 'Baçadon tubi'], ['Body of uterus', 'Baçadon tanasi'], ['Cervix', 'Baçadon böyni'], ['Left ovary', 'Tuxumdon'], ['Right ovary', 'Tuxumdon'],
        ['Left ampulla of uterine tube', 'Nay ampulasi'], ['Right fimbriae of uterine tube', 'Popukçalar'], ['Left isthmus of uterine tube', 'Nay böyinçasi'], ['Right infundibulum of uterine tube', 'Nay voronkasi']],
      dir: [0, 0.75, 1],
    },
    heart: {
      views: [
        ['Taşqi', { on: ['h-wall', 'h-cora', 'h-corv', 'h-great'], off: ['h-valve'], xray: 100, dir: [0.32, 0.06, 1] }],
        ['Qon bilan ta’minlaş', { on: ['h-wall', 'h-cora', 'h-corv'], off: ['h-valve', 'h-great'], xray: 30 }],
        ['Qopqoqlar', { on: ['h-valve', 'h-cora'], off: ['h-wall', 'h-corv', 'h-great'], xray: 100, dir: [-0.25, 1, 0.55], zoom: 0.72 }],
      ],
      labels: [
        ['Trunk of brachiocephalic artery', 'Yelka-bosh poyasi'], ['Trunk of left subclavian artery', 'Çap ömrov osti arteriyasi'],
        ['Arch of aorta', 'Aorta yoyi'], ['Ascending aorta', 'Kötariluvçi aorta'], ['Superior vena cava', 'Yuqori kovak vena'], ['Inferior vena cava', 'Pastki kovak vena'],
        ['Pulmonary trunk', 'Öpka poyasi'], ['Trunk of left pulmonary artery', 'Çap öpka arteriyasi'], ['Trunk of right pulmonary artery', 'Öng öpka arteriyasi'],
        ['Trunk of left superior pulmonary vein', 'Öpka venalari'], ['Wall of right atrium', 'Öng bölmaça'], ['Wall of left atrium', 'Çap bölmaça'], ['Wall of ventricle', 'Qorinçalar'],
        ['Trunk of right coronary artery', 'Öng toj arteriya'], ['Trunk of anterior interventricular branch of left coronary artery', 'Oldingi qorinçalararo arteriya'],
        ['Trunk of circumflex branch of left coronary artery', 'Aylanma arteriya'], ['Great cardiac vein', 'Katta yurak venasi'], ['Coronary sinus', 'Toj sinus'],
        ['Middle cardiac vein', 'Örta yurak venasi'], ['Posterior interventricular branch of right coronary artery', 'Orqa qorinçalararo arteriya'],
        ['Anterior leaflet of mitral valve', 'Mitral qopqoq'], ['Anterior leaflet of tricuspid valve', 'Uç tavaqali qopqoq'], ['Anterior cusp of aortic valve', 'Aortal qopqoq'],
        ['Posterior cusp of pulmonary valve', 'Öpka poyasi qopqoği'],
      ],
      beat: true, dir: [0.32, 0.06, 1],
    },
    lung: {
      views: [['Taşqi', { on: ['o-lung', 'o-bronch', 'o-lart', 'o-lvein'], xray: 100 }], ['Bronxlar va tomirlar', { on: ['o-lung', 'o-bronch', 'o-lart', 'o-lvein'], xray: 20 }], ['Faqat bronxlar', { on: ['o-bronch'], off: ['o-lung', 'o-lart', 'o-lvein'], xray: 100 }]],
      labels: [['Trachea', 'Traxeya'], ['Right main bronchus', 'Öng bosh bronx'], ['Left main bronchus', 'Çap bosh bronx'], ['Parenchyma of right apical bronchopulmonary segment', 'Öng öpka: yuqori bölak'],
        ['Parenchyma of medial bronchopulmonary segment', 'Öng öpka: örta bölak'], ['Parenchyma of right anterior basal bronchopulmonary segment', 'Öng öpka: pastki bölak'], ['Parenchyma of apicoposterior bronchopulmonary segment', 'Çap öpka: yuqori bölak'],
        ['Parenchyma of superior lingular bronchopulmonary segment', 'Tilçasimon qism'], ['Parenchyma of left anterior basal bronchopulmonary segment', 'Çap öpka: pastki bölak'], ['Right anterior segmental artery', 'Öpka arteriyasi'], ['Right superior segmental vein', 'Öpka venasi']],
      anim: 'breath',
    },
    liver: {
      views: [['Taşqi', { on: ['o-liver', 'o-gall', 'o-portal', 'o-hvein', 'o-hart'], xray: 100 }], ['Içki tomirlar', { on: ['o-liver', 'o-gall', 'o-portal', 'o-hvein', 'o-hart'], xray: 22 }]],
      labels: [['Hepatovenous segment IV', 'IV segment'], ['Hepatovenous segment II', 'II segment'], ['Hepatovenous segment III', 'III segment'], ['Hepatovenous segment V', 'V segment'], ['Hepatovenous segment VI', 'VI segment'],
        ['Hepatovenous segment VIII', 'VIII segment'], ['Caudate lobe of liver', 'Dumli bölak'], ['Gallbladder', 'Öt pufagi'], ['Pre-hepatic portal vein', 'Darvoza venasi'], ['Inferior vena cava', 'Pastki kovak vena'],
        ['Common hepatic duct', 'Umumiy jigar yöli'], ['Trunk of hepatic artery proper', 'Xususiy jigar arteriyasi'], ['Cystic duct', 'Öt pufagi yöli']],
    },
    stomach: {
      labels: [['Esophagus', 'Qizilöngaç'], ['Stomach', 'Oşqozon'], ['Duodenum', 'Ün ikki barmoqli içak'], ['Left gastric artery', 'Çap oşqozon arteriyasi'], ['Right gastric artery', 'Öng oşqozon arteriyasi'],
        ['Splenic artery', 'Taloq arteriyasi'], ['Celiac trunk', 'Qorin poyasi'], ['Trunk of gastroduodenal artery', 'Oşqozon-ün ikki barmoq arteriyasi'], ['Right gastroepiploic vein', 'Öng oşqozon-çarvi venasi'], ['Left gastroepiploic vein', 'Çap oşqozon-çarvi venasi']],
    },
    gut: {
      labels: [['Transverse colon', 'Köndalang çambar içak'], ['Ascending colon', 'Kötariluvçi çambar içak'], ['Descending colon', 'Tuşuvçi çambar içak'], ['Rectum', 'Töğri içak'], ['Appendix', 'Çuvalçangsimon ösimta'],
        ['Proximal part of jejunum', 'Och içak'], ['Middle part of ileum', 'Yonbos içak'], ['Taenia libera', 'Çambar içak tasmasi'], ['Trunk of superior mesenteric artery', 'Yuqori tutqiç arteriyasi'], ['Superior mesenteric vein', 'Yuqori tutqiç venasi']],
    },
    panc: {
      labels: [['Parenchyma of pancreas', 'Me’da osti bezi'], ['Spleen', 'Taloq'], ['Duodenum', 'Ün ikki barmoqli içak'], ['Gallbladder', 'Öt pufagi'], ['Splenic artery', 'Taloq arteriyasi'], ['Splenic vein', 'Taloq venasi'],
        ['Superior mesenteric vein', 'Yuqori tutqiç venasi'], ['Celiac trunk', 'Qorin poyasi'], ['Trunk of superior mesenteric artery', 'Yuqori tutqiç arteriyasi'], ['Cystic duct', 'Öt pufagi yöli']],
    },
    kidney: {
      labels: [['Right kidney', 'Öng buyrak'], ['Left kidney', 'Çap buyrak'], ['Right adrenal gland', 'Öng buyrak usti bezi'], ['Left adrenal gland', 'Çap buyrak usti bezi'], ['Right ureter', 'Öng siydik yöli'], ['Left ureter', 'Çap siydik yöli'],
        ['Urinary bladder', 'Siydik pufagi'], ['Descending aorta', 'Aorta'], ['Inferior vena cava', 'Pastki kovak vena'], ['Left renal vein', 'Çap buyrak venasi'], ['Trunk of right renal artery', 'Öng buyrak arteriyasi'], ['Trunk of left renal artery', 'Çap buyrak arteriyasi']],
    },
    eye: {
      views: [['Taşqi', { on: ['o-globe', 'o-cornea', 'o-inner', 'o-enerve'], xray: 100, dir: [0.12, 0.08, 1] }], ['Içki tuzilişi', { on: ['o-globe', 'o-cornea', 'o-inner', 'o-enerve'], xray: 18, dir: [1, 0.15, 0.35] }]],
      labels: [['Right cornea', 'Şox parda'], ['Right sclera', 'Sklera (köz oqi)'], ['Right iris', 'Kamalak parda'], ['Right lens', 'Köz gavhari'], ['Right vitreous body', 'Şişasimon tana'],
        ['Optic part of right retina', 'Tör parda'], ['Right choroid', 'Tomirli parda'], ['Right optic nerve', 'Körish nervi'], ['Anterior chamber of right eyeball', 'Oldingi kamera']],
      dir: [0.12, 0.08, 1], fit: ['o-globe'],
    },
    male: {
      labels: [['Right testis', 'Moyak'], ['Left epididymis', 'Moyak ortiği'], ['Prostate', 'Prostata bezi'], ['Left seminal vesicle', 'Urug‘ pufakçasi'], ['Corpus cavernosum of penis', 'Ğovak tana'],
        ['Corpus spongiosum of penis', 'Bulutsimon tana'], ['Glans penis', 'Olat boşi'], ['Urinary bladder', 'Siydik pufagi'], ['Right testicular artery', 'Moyak arteriyasi'], ['Deep dorsal vein of penis', 'Çuqur dorsal vena']],
    },
  };
  const tools = h('div', { class: 'atl-tools', hidden: true });
  specBar.after(tools);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const lblSvg = document.createElementNS(SVGNS, 'svg'); lblSvg.setAttribute('class', 'atl-lsvg');
  const lblLayer = h('div', { class: 'atl-labels', hidden: true }); lblLayer.append(lblSvg);
  stage.after(lblLayer);
  let labelsOn = true, beating = false, anchors = [], pickT = 0;
  // Kesma: a slider moves a cutting plane through the specimen from the side the viewer looks at (snapped to the nearest
  // anatomical plane: frontal, sagittal or horizontal), so the inside (chambers, pyramids, cavities) shows.
  let cutV = 0, cutAx = null;
  function cutAxis(dir) {
    const d = dir ? new THREE.Vector3(...dir) : camera.position.clone().sub(controls.target); const a = [Math.abs(d.x), Math.abs(d.y), Math.abs(d.z)];
    const i = a.indexOf(Math.max(...a)); const v = new THREE.Vector3(); v.setComponent(i, Math.sign(d.getComponent(i)) || 1); return v;
  }
  function applyCut() {
    const on = cutV > 0; const was = !!CUT.on.value; CUT.on.value = on ? 1 : 0;
    renderer.clippingPlanes = on ? [cutPlane] : [];
    if (on !== was) scene.traverse((o) => { if (o.isMesh && o.material?.onBeforeCompile && o.material !== hiMat) { o.material.side = on ? THREE.DoubleSide : THREE.FrontSide; o.material.needsUpdate = true; } });
    if (on) {
      if (!cutAx) cutAx = cutAxis();
      let lo = Infinity, hi = -Infinity; const c = new THREE.Vector3();
      for (const S of sys.values()) if (S.mesh && S.mesh.visible) { const b = S.mesh.geometry.boundingBox; for (let k = 0; k < 8; k++) { c.set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z); const t = c.dot(cutAx); lo = Math.min(lo, t); hi = Math.max(hi, t); } }
      if (lo < hi) cutPlane.set(cutAx.clone().negate(), hi - (cutV / 100) * (hi - lo) * 0.98);
    }
    need(); schedulePick(120);
  }
  function resetCut() { cutV = 0; cutAx = null; applyCut(); }
  let cutUI = null; // set the slider, the button and the plane together (dir: the view the cut is made from)
  function setCut(v, dir) { cutV = v; cutAx = v ? cutAxis(dir) : null; if (cutUI) { cutUI.cb.setAttribute('aria-pressed', String(v > 0)); cutUI.cw.hidden = !v; cutUI.cr.value = v; } applyCut(); }
  function buildTools() {
    const U = SPEC_UI[cur] || {}; beat(false); resetCut();
    const vbs = (U.views || []).map(([t, v], i) => h('button', { type: 'button', 'aria-pressed': String(i === 0), onclick: (e) => { vbs.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); applyPreset(v); } }, t));
    const lb = U.labels ? h('button', { type: 'button', class: 'tg', 'aria-pressed': String(labelsOn), onclick: () => { labelsOn = !labelsOn; lb.setAttribute('aria-pressed', String(labelsOn)); schedulePick(0); } }, icon('type', 'sm'), 'Yozuvlar') : null;
    const bb = U.beat || U.anim ? h('button', { type: 'button', class: 'tg', 'aria-pressed': 'false', onclick: () => { beat(!beating); bb.setAttribute('aria-pressed', String(beating)); } }, icon(U.anim === 'breath' ? 'cloud' : 'heart', 'sm'), U.anim === 'breath' ? 'Nafas' : 'Uriş') : null;
    const cr = h('input', { type: 'range', min: 0, max: 100, value: 0, 'aria-label': 'Kesma çuqurligi' });
    cr.addEventListener('pointerdown', () => { if (!cutV) cutAx = null; });
    cr.addEventListener('input', () => { cutV = +cr.value; if (!cutV) cutAx = null; applyCut(); });
    const cw = h('label', { class: 'atl-cutr', hidden: true }, cr);
    const cb = h('button', { type: 'button', class: 'tg', 'aria-pressed': 'false', title: 'A’zoni kesib, içini körsatiş', onclick: () => {
      const on = cb.getAttribute('aria-pressed') !== 'true'; cb.setAttribute('aria-pressed', String(on)); cw.hidden = !on;
      setCut(on ? 50 : 0); } }, icon('scissors', 'sm'), 'Kesma');
    cutUI = { cb, cw, cr };
    mount(tools, vbs.length ? h('div', { class: 'atl-tseg' }, ...vbs) : null, lb, bb, cb, cw);
    tools.hidden = false; if (U.cut) setCut(U.cut, U.dir || [0, 0.08, 1]); schedulePick(0);
  }
  async function applyPreset(v) {
    select(null);
    await Promise.all([...(v.on || []).map((id) => sys.get(id) && setOn(sys.get(id), true)), ...(v.off || []).map((id) => sys.get(id) && setOn(sys.get(id), false))]);
    xray.value = v.xray ?? 100; xray.dispatchEvent(new Event('input'));
    if (v.cut !== undefined) setCut(v.cut, v.dir || SPEC_UI[cur]?.dir || [0, 0.08, 1]);
    if (v.zoom) { const b = new THREE.Box3(); for (const x of sys.values()) if (x.mesh && x.mesh.visible) b.union(x.mesh.geometry.boundingBox); setView(new THREE.Vector3(...v.dir), b.getCenter(new THREE.Vector3()), HOME.d * v.zoom); }
    else if (v.dir) setView(new THREE.Vector3(...v.dir)); else schedulePick(0);
  }
  // heartbeat: "lub" (ventricles) then a smaller "dub", about 70 beats a minute; the heart shrinks a little about its centre
  const beatC = new THREE.Vector3();
  function beat(on) {
    beating = on && !!(SPEC_UI[cur]?.beat || SPEC_UI[cur]?.anim);
    if (beating) { const b = new THREE.Box3(); for (const S of sys.values()) if (S.mesh && S.spec === cur) b.union(S.mesh.geometry.boundingBox); b.getCenter(beatC); }
    else for (const S of sys.values()) if (S.mesh && (S.mesh.scale.x !== 1 || S.mesh.scale.y !== 1)) { S.mesh.scale.setScalar(1); S.mesh.position.set(0, 0, 0); }
    if (!beating && hiMesh) { hiMesh.scale.setScalar(1); hiMesh.position.set(0, 0, 0); }
    need();
  }
  function beatStep(now) {
    const sc = new THREE.Vector3();
    if (SPEC_UI[cur]?.anim === 'breath') { // about 14 breaths a minute: the chest fills more downwards and sideways than front to back
      const b = 0.5 - 0.5 * Math.cos((now / 4300) * Math.PI * 2); sc.set(1 + 0.03 * b, 1 + 0.045 * b, 1 + 0.02 * b);
    } else {
      const ph = (now / 860) % 1;
      const p = Math.exp(-(((ph - 0.08) / 0.055) ** 2)) + 0.45 * Math.exp(-(((ph - 0.31) / 0.05) ** 2)); sc.setScalar(1 - 0.032 * p);
    }
    const set = (m) => { m.scale.copy(sc); m.position.set(beatC.x * (1 - sc.x), beatC.y * (1 - sc.y), beatC.z * (1 - sc.z)); };
    for (const S of sys.values()) if (S.mesh && S.spec === cur) set(S.mesh);
    if (hiMesh) set(hiMesh);
  }
  function schedulePick(ms = 160) { clearTimeout(pickT); pickT = setTimeout(pickAnchors, ms); }
  // choose, for each label, a point of its part that faces the camera and that a ray from the camera reaches first
  const lray = new THREE.Raycaster(); const lv = new THREE.Vector3(); const ln = new THREE.Vector3(); const lc = new THREE.Vector3();
  function pickAnchors() {
    const U = SPEC_UI[cur];
    if (!U || !U.labels || !labelsOn) { lblLayer.hidden = true; anchors = []; return; }
    const meshes = [...sys.values()].filter((x) => x.mesh && x.mesh.visible && !(x.outer && xray.value < 35)).map((x) => x.mesh);
    const cam = camera.position; const out = [];
    for (const [name, text] of U.labels) {
      let S = null, part = null;
      for (const x of sys.values()) if (x.spec === cur && x.mesh && x.mesh.visible) { const p = x.parts.find((q) => q.name === name); if (p && !x.hidden.has(p)) { S = x; part = p; break; } }
      if (!part) continue;
      const g = S.mesh.geometry, P = g.attributes.position, N = g.attributes.normal, I = g.userData.full;
      const b = partBox(S, part); const ctr = b.getCenter(lc); const rad = Math.max(1e-3, b.getSize(lv).length() / 2);
      const step = Math.max(3, Math.floor(part.count / 160 / 3) * 3); const cand = [];
      for (let k = part.start; k < part.start + part.count; k += step) {
        const vi = I[k]; lv.fromBufferAttribute(P, vi); ln.fromBufferAttribute(N, vi);
        if (!kept(lv)) continue; const to = cam.clone().sub(lv).normalize(); const f = ln.dot(to); if (f < 0.35) continue;
        cand.push([f - 0.6 * lv.distanceTo(ctr) / rad, vi]);
      }
      cand.sort((a, c) => c[0] - a[0]);
      for (const [, vi] of cand.slice(0, 3)) {
        const pw = new THREE.Vector3().fromBufferAttribute(P, vi); const d = pw.distanceTo(cam);
        lray.set(cam, pw.clone().sub(cam).normalize()); lray.far = d + 0.01;
        const hit = lray.intersectObjects(meshes, false).find((x) => kept(x.point));
        if (hit && (hit.distance > d - 0.0025 || (hit.object === S.mesh && findPart(S, hit.faceIndex) === part))) { out.push({ S, part, vi, text }); break; }
      }
    }
    anchors = out; lblLayer.hidden = !out.length; need();
  }
  const sp = new THREE.Vector3();
  function placeLabels() {
    if (lblLayer.hidden || !anchors.length) return;
    const w = stage.clientWidth, hh = stage.clientHeight; const phone = phoneQ.matches;
    const pts = anchors.map((a) => { sp.fromBufferAttribute(a.S.mesh.geometry.attributes.position, a.vi); a.S.mesh.localToWorld(sp).project(camera); return { a, x: (sp.x + 1) / 2 * w, y: (1 - sp.y) / 2 * hh }; });
    // the columns stand just outside the model's on-screen outline (its box corners, projected)
    let minX = Infinity, maxX = -Infinity;
    for (const S of sys.values()) if (S.mesh && S.mesh.visible) { const bb = S.mesh.geometry.boundingBox;
      for (let c = 0; c < 8; c++) { sp.set(c & 1 ? bb.max.x : bb.min.x, c & 2 ? bb.max.y : bb.min.y, c & 4 ? bb.max.z : bb.min.z); S.mesh.localToWorld(sp).project(camera); const x = (sp.x + 1) / 2 * w; minX = Math.min(minX, x); maxX = Math.max(maxX, x); } }
    const mid = (minX + maxX) / 2; const gap = 28, lh = phone ? 30 : 26;
    const cols = { l: pts.filter((p) => p.x < mid).sort((a, b) => a.y - b.y), r: pts.filter((p) => p.x >= mid).sort((a, b) => a.y - b.y) };
    const max = phone ? 4 : 9; let html = ''; const nodes = [];
    for (const side of ['l', 'r']) {
      let list = cols[side]; if (list.length > max) list = list.filter((_, i) => i % Math.ceil(list.length / max) === 0);
      let y = phone ? 132 : 64;
      // desktop: the column hugs the model; phone: it hugs the screen edge and the text wraps onto two lines
      const X = phone ? (side === 'l' ? 6 : w - 6) : side === 'l' ? Math.max(16, minX - gap) : Math.min(w - 16, maxX + gap);
      for (const p of list) {
        y = Math.max(y, p.y); const ly = Math.min(y, hh - (phone ? 80 : 24)); y = ly + lh;
        nodes.push({ p, side, X, ly });
      }
    }
    for (const el of [...lblLayer.querySelectorAll('.atl-lbl')]) el.remove();
    for (const n of nodes) {
      const { p, side, X, ly } = n;
      n.b = h('button', { type: 'button', class: `atl-lbl ${side}`, style: `top:${ly}px;${side === 'l' ? `right:${w - X}px` : `left:${X}px`}`, onclick: () => select({ S: p.a.S, part: p.a.part }) }, p.a.text);
      if (phone) n.b.style.cssText = `top:${ly}px;${side === 'l' ? `left:${X}px` : `right:${w - X}px`}`;
      lblLayer.append(n.b);
    }
    for (const { p, side, X, ly, b } of nodes) {
      const x1 = phone ? (side === 'l' ? X + b.offsetWidth + 3 : X - b.offsetWidth - 3) : X + (side === 'l' ? 6 : -6);
      html += `<line x1="${x1}" y1="${ly}" x2="${p.x}" y2="${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="3.2"/>`;
    }
    lblSvg.setAttribute('viewBox', `0 0 ${w} ${hh}`); lblSvg.innerHTML = html;
  }
  controls.addEventListener('end', () => schedulePick());

  // ---------- views ----------
  const VIEWS = [['Old', [0, 0.08, 1]], ['Orqa', [0, 0.08, -1]], ['Çap', [1, 0.05, 0]], ['Öng', [-1, 0.05, 0]]];
  viewBar.append(...VIEWS.map(([t, d]) => h('button', { type: 'button', onclick: () => setView(new THREE.Vector3(...d)) }, t)),
    h('button', { type: 'button', class: 'ic', title: 'Boşlanğiç holat', 'aria-label': 'Boşlanğiç holat', onclick: () => resetAll() }, icon('refresh', 'sm')));

  // ---------- picking, selection ----------
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  function findPart(S, tri) { const k = tri * 3; const P = S.parts; let lo = 0, hi = P.length - 1;
    // the live index skips hidden parts, so map by walking visible ranges
    if (S.hidden.size) { let acc = 0; for (const p of P) { if (S.hidden.has(p)) continue; if (k < acc + p.count) return p; acc += p.count; } return null; }
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (P[m].start <= k) lo = m; else hi = m - 1; } return P[lo]; }
  function select(hit) {
    if (hiMesh) { scene.remove(hiMesh); hiMesh.geometry.dispose(); hiMesh = null; }
    sel = hit; info.hidden = !hit; need();
    if (!hit) { shiftView(); return; }
    const { S, part } = hit; const g = S.mesh.geometry; const pi = partInfo(part.name, S.id);
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', g.attributes.position); hg.setAttribute('normal', g.attributes.normal);
    hg.setIndex(new THREE.BufferAttribute(g.userData.full.slice(part.start, part.start + part.count), 1));
    hiMesh = new THREE.Mesh(hg, hiMat); hiMesh.renderOrder = 10; scene.add(hiMesh);
    mount(info,
      h('button', { type: 'button', class: 'atl-x', 'aria-label': 'Yopiş', onclick: () => select(null) }, icon('x', 'sm')),
      h('div', { class: 'atl-tags' }, h('span', { class: `atl-tag c-${S.id}` }, h('i', {}), S.label), h('span', { class: 'atl-tag soft' }, pi.kind), pi.side ? h('span', { class: 'atl-tag soft' }, pi.side) : null),
      h('b', {}, part.uz || part.name), part.uz ? h('span', { class: 'atl-en' }, part.name) : null,
      pi.note ? h('p', { class: 'atl-note' }, pi.note) : null,
      h('div', { class: 'atl-acts' },
        h('button', { type: 'button', onclick: () => focusPart(S, part) }, icon('zoomIn', 'sm'), 'Yaqinlaştiriş'),
        h('button', { type: 'button', onclick: () => { S.hidden.add(part); rebuildIndex(S); select(null); showAllBtn(); } }, icon('eyeOff', 'sm'), 'Yaşiriş'),
        h('button', { type: 'button', onclick: () => isolate(S, part) }, icon('target', 'sm'), 'Faqat şuni')),
      h('button', { type: 'button', class: 'atl-ask', onclick: () => navigate(`/assistant?ask=${encodeURIComponent(`${part.uz || part.name} (${part.name}) haqida tuşuntirib ber: joylaşuvi, tuzilişi, vazifasi, qon bilan ta’minlanişi va innervatsiyasi, klinik ahamiyati.`)}`) },
        icon('sparkles', 'sm'), 'Doktor AI’dan batafsil söraş'));
    sheet(false); shiftView();
  }
  // phones: the info card covers the lower part of the view, so the picture's centre moves up above it
  function shiftView() {
    const w = stage.clientWidth, hh = stage.clientHeight;
    if (sel && phoneQ.matches && w && hh) camera.setViewOffset(w, hh, 0, Math.round(Math.min(info.offsetHeight, hh * 0.6) * 0.55), w, hh);
    else camera.clearViewOffset();
    need();
  }
  function focusPart(S, part) {
    const b = partBox(S, part); const c = b.getCenter(new THREE.Vector3()); const r = Math.max(0.05, b.getSize(new THREE.Vector3()).length());
    const dir = camera.position.clone().sub(controls.target).normalize();
    flyTo(c, c.clone().add(dir.multiplyScalar(phoneQ.matches ? r * 2.8 + 0.16 : r * 2.2 + 0.12)));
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
    for (const x of sys.values()) { if (x.hidden.size) { x.hidden.clear(); rebuildIndex(x); } if (x.mesh) x.mesh.visible = vis(x); }
    isolated = null; showAllBtn(); need();
  }
  function resetAll() { showAll(); select(null); fitHome(); setView(HOME.dir); }

  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; if (side.classList.contains('open')) sheet(false); results.hidden = true; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const vis = [...sys.values()].filter((x) => x.mesh && x.mesh.visible && !(x.outer && xray.value < 35)).map((x) => x.mesh);
    const hit = ray.intersectObjects(vis, false).find((x) => kept(x.point));
    if (!hit) { select(null); return; }
    const S = hit.object.userData.sys; const part = findPart(S, hit.faceIndex);
    select(part ? { S, part } : null);
  });

  // ---------- search ----------
  let index = null;
  async function loadIndex() { if (!index) index = Promise.all([`${A}index.json`, `${A}nsa/index.json`, `${A}organs/index.json`, `${A}organs/index2.json`, `${A}organs/index3.json`].map((u) => fetch(u).then((r) => (r.ok ? r.json() : [])).catch(() => []))).then((ls) => ls.flat().map(([n, s]) => ({ n, s, uz: uzName(n) }))); return index; }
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
      h('b', {}, r.uz || r.n), h('span', {}, `${r.uz ? `${r.n} · ` : ''}${sys.get(r.s)?.label || ''}${sys.get(r.s) && sys.get(r.s).spec !== 'body' ? ` · ${SPECS.find((x) => x.id === sys.get(r.s).spec).label}` : ''}`))) : h('p', {}, 'Hech narsa topilmadi'));
  }
  async function pick(r) {
    results.hidden = true; searchIn.value = r.uz || r.n;
    const S = sys.get(r.s); if (!S) return;
    if (S.spec !== cur) await switchSpec(S.spec);
    if (!S.on) await setOn(S, true); else await ensure(S);
    const part = S.parts.find((p) => p.name === r.n); if (!part) return;
    if (S.hidden.has(part)) { S.hidden.delete(part); rebuildIndex(S); }
    select({ S, part }); focusPart(S, part);
  }

  // ---------- first load ----------
  const small = loading.querySelector('small');
  try {
    for (const S of sys.values()) if (vis(S)) await ensure(S, (e) => { if (e.total) small.textContent = `${Math.round((e.loaded / e.total) * 100)}%`; });
    for (const S of sys.values()) if (S.mesh) S.mesh.visible = vis(S);
    need(); loading.classList.add('done'); buildTools();
  } catch (e) { loading.querySelector('b').textContent = 'Model yuklanmadi. Internetni tekşirib, sahifani yangilang.'; return; }

  // ---------- loop ----------
  let alive = true;
  function frame(now) {
    if (!renderer.domElement.isConnected) { alive = false; ro.disconnect(); composer.dispose(); ao.dispose(); rt.dispose(); renderer.dispose(); pmrem.dispose(); return; }
    if (fly) {
      const t = Math.min(1, (now - fly.t0) / 650); const e = 1 - (1 - t) ** 3;
      controls.target.lerpVectors(fly.a.t, fly.b.t, e); camera.position.lerpVectors(fly.a.p, fly.b.p, e);
      if (t >= 1) { fly = null; schedulePick(60); }
      need();
    }
    if (controls.update()) need();
    if (beating) { beatStep(now); need(); }
    if (dirty > 0) {
      // weak GPUs: if frames keep coming slower than ~22 fps while moving, drop AO, then the supersampling
      if (last && now - last < 250) { slow = slow * 0.9 + (now - last > 45 ? 0.1 : 0); if (slow > 0.88 && quality > 0) degrade(); }
      last = now; dirty--; if (CUT.on.value) { camera.updateMatrixWorld(); CUT.n.value.copy(cutPlane.normal).negate().transformDirection(camera.matrixWorldInverse); }
      composer.render(); placeLabels();
    } else last = 0;
    if (alive) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
