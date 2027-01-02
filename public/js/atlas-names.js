// Uzbek names for the 3D atlas (iMedu alphabet: ö ğ ş ç). English anatomical names come from BodyParts3D / Écorché.
// uzName(en) returns the Uzbek name, or '' when the structure has no curated translation yet (the English name is shown then).
const D = {
  // bones
  'femur': 'son suyagi', 'tibia': 'katta boldir suyagi', 'fibula': 'kiçik boldir suyagi', 'patella': 'tizza qopqoği',
  'humerus': 'yelka suyagi', 'radius': 'bilak suyagi', 'ulna': 'tirsak suyagi', 'clavicle': 'ömrov suyagi', 'scapula': 'kurak suyagi',
  'body of sternum': 'töş suyagi tanasi', 'manubrium': 'töş suyagi dastasi', 'manubrium of sternum': 'töş suyagi dastasi', 'xiphoid process': 'xanjarsimon ösiq',
  'sacrum': 'dumğaza suyagi', 'coccyx': 'dum suyagi', 'hip bone': 'çanoq suyagi',
  'frontal bone': 'peşona suyagi', 'parietal bone': 'tepa suyagi', 'occipital bone': 'ensa suyagi', 'temporal bone': 'çakka suyagi',
  'sphenoid': 'ponasimon suyak', 'sphenoid bone': 'ponasimon suyak', 'ethmoid': 'ğalvirsimon suyak', 'ethmoid bone': 'ğalvirsimon suyak',
  'mandible': 'pastki jağ suyagi', 'maxilla': 'yuqori jağ suyagi', 'zygomatic bone': 'yonoq suyagi', 'nasal bone': 'burun suyagi',
  'lacrimal bone': 'köz yoşi suyagi', 'palatine bone': 'tanglay suyagi', 'vomer': 'dimoğ suyagi', 'inferior nasal concha': 'pastki burun çiğanoği',
  'hyoid bone': 'til osti suyagi', 'atlas': 'atlant (I böyin umurtqasi)', 'axis': 'aksis (II böyin umurtqasi)',
  'calcaneus': 'tovon suyagi', 'talus': 'oşiq suyagi', 'navicular bone': 'qayiqsimon suyak', 'navicular': 'qayiqsimon suyak', 'cuboid': 'kubsimon suyak', 'cuboid bone': 'kubsimon suyak',
  'medial cuneiform': 'medial ponasimon suyak', 'intermediate cuneiform': 'oraliq ponasimon suyak', 'lateral cuneiform': 'lateral ponasimon suyak',
  'scaphoid': 'qayiqsimon suyak', 'lunate': 'yarimoysimon suyak', 'triquetral': 'uçqirrali suyak', 'pisiform': 'nöxatsimon suyak',
  'trapezium': 'katta trapetsiyasimon suyak', 'trapezoid': 'kiçik trapetsiyasimon suyak', 'capitate': 'boşçali suyak', 'hamate': 'ilmoqli suyak',
  'eyeball': 'köz olmasi', 'intervertebral disc': 'umurtqalararo disk',
  // muscles
  'deltoid': 'deltasimon muşak', 'biceps brachii': 'yelkaning ikki boşli muşagi', 'triceps brachii': 'yelkaning uç boşli muşagi',
  'pectoralis major': 'katta kökrak muşagi', 'pectoralis minor': 'kiçik kökrak muşagi', 'trapezius': 'trapetsiyasimon muşak',
  'latissimus dorsi': 'orqaning serbar muşagi', 'gluteus maximus': 'katta dumba muşagi', 'gluteus medius': 'örta dumba muşagi', 'gluteus minimus': 'kiçik dumba muşagi',
  'rectus femoris': 'sonning töğri muşagi', 'vastus lateralis': 'sonning lateral keng muşagi', 'vastus medialis': 'sonning medial keng muşagi', 'vastus intermedius': 'sonning oraliq keng muşagi',
  'sartorius': 'tikuvçi muşak', 'gracilis': 'nozik muşak', 'biceps femoris': 'sonning ikki boşli muşagi', 'semitendinosus': 'yarim payli muşak', 'semimembranosus': 'yarim pardali muşak',
  'gastrocnemius': 'boldir muşagi', 'soleus': 'kambalasimon muşak', 'tibialis anterior': 'oldingi katta boldir muşagi', 'tibialis posterior': 'orqa katta boldir muşagi',
  'fibularis longus': 'uzun kiçik boldir muşagi', 'fibularis brevis': 'kalta kiçik boldir muşagi', 'plantaris': 'tovon muşagi', 'popliteus': 'taqim muşagi',
  'sternocleidomastoid': 'töş-ömrov-sörğiçsimon muşak', 'rectus abdominis': 'qorinning töğri muşagi', 'external oblique': 'qorinning taşqi qiyşiq muşagi',
  'internal oblique': 'qorinning içki qiyşiq muşagi', 'transversus abdominis': 'qorinning köndalang muşagi', 'serratus anterior': 'oldingi tişsimon muşak',
  'infraspinatus': 'qirra osti muşagi', 'supraspinatus': 'qirra usti muşagi', 'teres major': 'katta yumaloq muşak', 'teres minor': 'kiçik yumaloq muşak',
  'subscapularis': 'kurak osti muşagi', 'brachialis': 'yelka muşagi', 'brachioradialis': 'yelka-bilak muşagi', 'coracobrachialis': 'tumşuq-yelka muşagi',
  'masseter': 'çaynov muşagi', 'temporalis': 'çakka muşagi', 'diaphragm': 'diafragma', 'psoas major': 'katta bel muşagi', 'iliacus': 'yonboş muşagi',
  'adductor longus': 'uzun yaqinlaştiruvçi muşak', 'adductor brevis': 'kalta yaqinlaştiruvçi muşak', 'adductor magnus': 'katta yaqinlaştiruvçi muşak',
  'tensor fasciae latae': 'keng fassiyani taranglovçi muşak', 'platysma': 'böyin teri osti muşagi', 'orbicularis oculi': 'közning aylana muşagi', 'orbicularis oris': 'oğizning aylana muşagi',
  'levator scapulae': 'kurakni kötaruvçi muşak', 'rhomboid major': 'katta rombsimon muşak', 'rhomboid minor': 'kiçik rombsimon muşak', 'quadratus lumborum': 'belning kvadrat muşagi',
  'piriformis': 'noksimon muşak', 'pectineus': 'taroqsimon muşak', 'supinator': 'supinator muşak', 'pronator teres': 'yumaloq pronator muşak', 'pronator quadratus': 'kvadrat pronator muşak',
  'flexor carpi radialis': 'kaftni bukuvçi bilak muşagi', 'flexor carpi ulnaris': 'kaftni bukuvçi tirsak muşagi', 'palmaris longus': 'uzun kaft muşagi',
  'extensor digitorum': 'barmoqlarni yozuvçi muşak', 'flexor digitorum superficialis': 'barmoqlarni bukuvçi yuza muşak', 'flexor digitorum profundus': 'barmoqlarni bukuvçi çuqur muşak',
  'splenius capitis': 'boşning tasmasimon muşagi', 'semispinalis capitis': 'boşning yarim qirrali muşagi', 'scalenus anterior': 'oldingi narvonsimon muşak', 'scalenus medius': 'örta narvonsimon muşak', 'scalenus posterior': 'orqa narvonsimon muşak',
  'calcaneal tendon': 'tovon payi (Axill payi)', 'iliotibial tract': 'yonboş-katta boldir tutami', 'linea alba': 'oq çiziq',
  // heart
  'wall of left atrium': 'çap bölmaça devori', 'wall of right atrium': 'öng bölmaça devori', 'wall of ventricle': 'qorinçalar devori',
  'cavity of left ventricle': 'çap qorinça böşliği', 'cavity of right ventricle': 'öng qorinça böşliği',
  'anterior cusp of aortic valve': 'aortal qopqoqning oldingi tavaqasi', 'posterior cusp of aortic valve': 'aortal qopqoqning orqa tavaqasi',
  'anterior leaflet of mitral valve': 'mitral qopqoqning oldingi tavaqasi', 'posterior leaflet of mitral valve': 'mitral qopqoqning orqa tavaqasi',
  'anterior leaflet of tricuspid valve': 'uç tavaqali qopqoqning oldingi tavaqasi', 'posterior leaflet of tricuspid valve': 'uç tavaqali qopqoqning orqa tavaqasi', 'septal leaflet of tricuspid valve': 'uç tavaqali qopqoqning töşiq tavaqasi',
  'anterior cusp of pulmonary valve': 'öpka poyasi qopqoğining oldingi tavaqasi', 'posterior cusp of pulmonary valve': 'öpka poyasi qopqoğining orqa tavaqasi',
  // vessels
  'ascending aorta': 'kötariluvçi aorta', 'arch of aorta': 'aorta ravoği', 'descending aorta': 'tuşuvçi aorta', 'thoracic aorta': 'kökrak aortasi', 'abdominal aorta': 'qorin aortasi',
  'inferior vena cava': 'pastki kovak vena', 'superior vena cava': 'yuqori kovak vena', 'pulmonary trunk': 'öpka poyasi', 'pulmonary arterial trunk': 'öpka poyasi',
  'common carotid artery': 'umumiy uyqu arteriyasi', 'internal carotid artery': 'içki uyqu arteriyasi', 'external carotid artery': 'taşqi uyqu arteriyasi',
  'subclavian artery': 'ömrov osti arteriyasi', 'subclavian vein': 'ömrov osti venasi', 'brachiocephalic trunk': 'yelka-boş poyasi', 'brachiocephalic vein': 'yelka-boş venasi',
  'axillary artery': 'qöltiq arteriyasi', 'axillary vein': 'qöltiq venasi', 'brachial artery': 'yelka arteriyasi', 'radial artery': 'bilak arteriyasi', 'ulnar artery': 'tirsak arteriyasi',
  'femoral artery': 'son arteriyasi', 'femoral vein': 'son venasi', 'popliteal artery': 'taqim arteriyasi', 'popliteal vein': 'taqim venasi',
  'common iliac artery': 'umumiy yonboş arteriyasi', 'external iliac artery': 'taşqi yonboş arteriyasi', 'internal iliac artery': 'içki yonboş arteriyasi',
  'common iliac vein': 'umumiy yonboş venasi', 'external iliac vein': 'taşqi yonboş venasi', 'internal iliac vein': 'içki yonboş venasi',
  'internal jugular vein': 'içki böyinturuq venasi', 'external jugular vein': 'taşqi böyinturuq venasi', 'great saphenous vein': 'katta teri osti venasi', 'small saphenous vein': 'kiçik teri osti venasi',
  'renal artery': 'buyrak arteriyasi', 'renal vein': 'buyrak venasi', 'celiac trunk': 'qorin poyasi', 'portal vein': 'darvoza venasi', 'hepatic portal vein': 'darvoza venasi',
  'superior mesenteric artery': 'yuqori tutqiç arteriyasi', 'inferior mesenteric artery': 'pastki tutqiç arteriyasi', 'superior mesenteric vein': 'yuqori tutqiç venasi',
  'splenic artery': 'taloq arteriyasi', 'splenic vein': 'taloq venasi', 'vertebral artery': 'umurtqa arteriyasi', 'basilar artery': 'asosiy arteriya',
  'anterior tibial artery': 'oldingi katta boldir arteriyasi', 'posterior tibial artery': 'orqa katta boldir arteriyasi', 'coronary sinus': 'toj sinus',
  'left coronary artery': 'çap toj arteriya', 'right coronary artery': 'öng toj arteriya', 'pulmonary vein': 'öpka venasi', 'azygos vein': 'toq vena',
  // nervous system
  'cerebellum': 'miyaça', 'corpus callosum': 'qadoqsimon tana', 'thalamus': 'talamus', 'hypothalamus': 'gipotalamus', 'pons': 'Varoliy köprigi',
  'medulla oblongata': 'uzunçoq miya', 'spinal cord': 'orqa miya', 'neural tissue of spinal cord': 'orqa miya', 'hippocampus proper': 'gippokamp', 'amygdala': 'bodomsimon tana',
  'insula': 'oroliça', 'caudate nucleus': 'dumli yadro', 'putamen': 'qobiq (putamen)', 'globus pallidus': 'oqiş şar', 'substantia nigra': 'qora modda', 'red nucleus': 'qizil yadro',
  'precentral gyrus': 'markaz oldi puştasi', 'postcentral gyrus': 'markaz orqa puştasi', 'superior frontal gyrus': 'yuqori peşona puştasi', 'middle frontal gyrus': 'örta peşona puştasi', 'inferior frontal gyrus': 'pastki peşona puştasi',
  'superior temporal gyrus': 'yuqori çakka puştasi', 'middle temporal gyrus': 'örta çakka puştasi', 'inferior temporal gyrus': 'pastki çakka puştasi',
  'cuneus': 'ponaça', 'precuneus': 'ponaça oldi', 'lingual gyrus': 'tilsimon puşta', 'fusiform gyrus': 'duksimon puşta', 'cingulate gyrus': 'belbağ puştasi',
  'supramarginal gyrus': 'qirra usti puştasi', 'angular gyrus': 'burçak puştasi', 'parahippocampal gyrus': 'gippokamp yoni puştasi', 'lateral occipital gyrus': 'lateral ensa puştasi',
  'lateral ventricle': 'yon qorinça', 'third ventricle': 'III qorinça', 'fourth ventricle': 'IV qorinça', 'cerebral aqueduct': 'miya suv yöli', 'cauda equina': 'ot dumi',
  'optic nerve': 'körish nervi', 'optic chiasm': 'körish nervlari kesişmasi', 'optic tract': 'körish yöli', 'sciatic nerve': 'quymuç nervi', 'vagus nerve': 'adaşgan nerv',
  'femoral nerve': 'son nervi', 'median nerve': 'örta nerv', 'ulnar nerve': 'tirsak nervi', 'radial nerve': 'bilak nervi', 'facial nerve': 'yuz nervi', 'trigeminal nerve': 'uç şoxli nerv',
  'oculomotor nerve': 'köz harakatlantiruvçi nerv', 'olfactory tract': 'hid biliş yöli', 'fornix of forebrain': 'gumbaz (forniks)', 'internal capsule': 'içki kapsula', 'falx cerebri': 'katta miya örağı',
  'pituitary gland': 'gipofiz', 'pineal body': 'epifiz', 'mammillary body': 'sörğiçsimon tana',
  // respiratory
  'trachea': 'traxeya', 'main bronchus': 'bosh bronx', 'main bronchus proper': 'bosh bronx', 'epiglottis': 'hiqildoq usti tağayi', 'larynx': 'hiqildoq', 'lung': 'öpka',
  // digestive
  'esophagus': 'qizilöngaç', 'stomach': 'oşqozon', 'duodenum': 'ön ikki barmoq içak', 'appendix': 'çuvalçangsimon ösiq',
  'proximal part of jejunum': 'och içakning boşlanğiç qismi', 'middle part of jejunum': 'och içakning örta qismi', 'distal part of jejunum': 'och içakning oxirgi qismi',
  'proximal part of ileum': 'yonboş içakning boşlanğiç qismi', 'middle part of ileum': 'yonboş içakning örta qismi', 'distal part of ileum': 'yonboş içakning oxirgi qismi',
  'ascending colon': 'kötariluvçi çambar içak', 'transverse colon': 'köndalang çambar içak', 'descending colon': 'tuşuvçi çambar içak', 'sigmoid colon': 'sigmasimon içak', 'rectum': 'töğri içak',
  'gallbladder': 'öt pufagi', 'caudate lobe of liver': 'jigarning dumli bölagi', 'parenchyma of pancreas': 'meda osti bezi', 'pancreatic duct tree': 'meda osti bezi yöllari',
  'tongue': 'til', 'common hepatic duct': 'umumiy jigar yöli', 'hepatic duct': 'jigar yöli', 'cystic duct': 'öt pufagi yöli', 'common bile duct': 'umumiy öt yöli',
  'submandibular gland': 'jağ osti sölak bezi', 'sublingual gland': 'til osti sölak bezi', 'parotid gland': 'quloq oldi sölak bezi',
  'mesentery of small intestine': 'ingiçka içak tutqiçi', 'transverse mesocolon': 'köndalang çambar içak tutqiçi', 'mesoappendix': 'çuvalçangsimon ösiq tutqiçi',
  'superior pharyngeal constrictor': 'halqumni qisuvçi yuqori muşak', 'middle pharyngeal constrictor': 'halqumni qisuvçi örta muşak', 'inferior pharyngeal constrictor': 'halqumni qisuvçi pastki muşak',
  // urinary and reproductive
  'kidney': 'buyrak', 'ureter': 'siydik yöli', 'urinary bladder': 'siydik pufagi', 'urethra': 'siydik çiqariş kanali',
  'testis': 'moyak', 'epididymis': 'moyak ortiği', 'deferent duct': 'uruğ yöli', 'seminal vesicle': 'uruğ pufakçasi', 'prostate': 'prostata bezi',
  'glans penis': 'olat boşçasi', 'corpus cavernosum of penis': 'olatning ğovak tanasi', 'corpus spongiosum of penis': 'olatning bulutsimon tanasi',
  // glands, lymphatic
  'lobe of thyroid gland': 'qalqonsimon bez bölagi', 'isthmus of thyroid gland': 'qalqonsimon bez böğizi', 'superior parathyroid gland': 'yuqori qalqonsimon bez oldi bezi',
  'inferior parathyroid gland': 'pastki qalqonsimon bez oldi bezi', 'adrenal gland': 'buyrak usti bezi', 'spleen': 'taloq', 'lobe of thymus': 'ayrisimon bez bölagi',
  // senses, skin
  'cornea': 'şox parda', 'sclera': 'oqsil parda', 'iris': 'rangdor parda', 'lens': 'gavhar', 'vitreous body': 'şişasimon tana', 'choroid': 'tomirli parda',
  'optic part of retina': 'tör parda', 'lacrimal gland': 'köz yoşi bezi', 'lacrimal sac': 'köz yoşi xaltasi', 'nasolacrimal duct': 'burun-köz yoşi yöli', 'external ear': 'taşqi quloq',
  'skin': 'teri', 'hair of head': 'soç', 'eyebrow': 'qoş', 'lip': 'lab', 'pubic hair': 'qov tuklari', 'skin of umbilicus': 'kindik terisi',
  'inguinal ligament': 'çov boğlami', 'interosseous membrane of forearm': 'bilakning suyaklararo pardasi', 'interosseous membrane of leg': 'boldirning suyaklararo pardasi',
};
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const SEG = { apical: 'çöqqi', posterior: 'orqa', anterior: 'oldingi', lateral: 'lateral', medial: 'medial', superior: 'yuqori', apicoposterior: 'çöqqi-orqa',
  'superior lingular': 'yuqori tilça', 'inferior lingular': 'pastki tilça', 'anterior basal': 'oldingi bazal', 'medial basal': 'medial bazal', 'lateral basal': 'lateral bazal', 'posterior basal': 'orqa bazal' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function uzName(en) {
  if (!en) return '';
  let n = en.trim().replace(/\s*\(2\)$/, '');
  if (D[n.toLowerCase()]) return cap(D[n.toLowerCase()]);
  let side = '';
  const m = n.match(/^(left|right)\s+(.*)$/i) || n.match(/^(.*)\s+of\s+(left|right)\s+(.*)$/i);
  if (/^(left|right)\s/i.test(n)) { side = /^left/i.test(n) ? 'Çap' : 'Öng'; n = n.replace(/^(left|right)\s+/i, ''); }
  else if (m && m.length === 4) { side = m[2].toLowerCase() === 'left' ? 'Çap' : 'Öng'; n = `${m[1]} of ${m[3]}`; }
  const low = n.toLowerCase();
  let uz = D[low];
  let mm;
  if (!uz && (mm = low.match(/^(\w+) (cervical|thoracic|lumbar) vertebra$/))) { const i = ORD.indexOf(mm[1]); if (i >= 0) uz = `${ROM[i]} ${{ cervical: 'böyin', thoracic: 'kökrak', lumbar: 'bel' }[mm[2]]} umurtqasi`; }
  if (!uz && (mm = low.match(/^(\w+) rib$/))) { const i = ORD.indexOf(mm[1]); if (i >= 0) uz = `${ROM[i]} qovurğa`; }
  if (!uz && (mm = low.match(/^(\w+) costal cartilage$/))) { const i = ORD.indexOf(mm[1]); if (i >= 0) uz = `${ROM[i]} qovurğa tağayi`; }
  if (!uz && (mm = low.match(/^hepatovenous segment ([ivx]+)$/))) uz = `jigarning ${mm[1].toUpperCase()} segmenti`;
  if (!uz && (mm = low.match(/^parenchyma of (?:(left|right) )?(.+?) bronchopulmonary segment$/))) {
    const s = mm[1] ? (mm[1] === 'left' ? 'çap' : 'öng') : /lingular|apicoposterior/.test(mm[2]) ? 'çap' : 'öng';
    uz = `${s} öpkaning ${SEG[mm[2]] || mm[2]} segmenti`; side = '';
  }
  if (!uz && (mm = low.match(/^(?:(left|right) )?(.+?) segmental bronchial tree$|^(superior|inferior) lingular bronchial tree$/))) uz = `${SEG[mm[2] || `${mm[3]} lingular`] || ''} segmentar bronx`.trim();
  if (!uz && /metacarpal bone$/.test(low)) uz = 'kaft suyagi';
  if (!uz && /metatarsal bone$/.test(low)) uz = 'oyoq kafti suyagi';
  if (!uz && /phalanx of .*(finger|thumb)/.test(low)) uz = 'qöl barmoği falangasi';
  if (!uz && /phalanx of .*(toe|great toe)/.test(low)) uz = 'oyoq barmoği falangasi';
  if (!uz && /incisor/.test(low)) uz = 'kurak tiş';
  if (!uz && /canine/.test(low)) uz = 'qoziq tiş';
  if (!uz && /premolar/.test(low)) uz = 'kiçik oziq tiş';
  if (!uz && /molar/.test(low)) uz = 'katta oziq tiş';
  if (!uz) return '';
  return side ? `${side} ${uz}` : cap(uz);
}

export const SYSTEMS = [
  { id: 'skeleton', label: 'Suyaklar', src: 'body', layer: 'skeleton', on: true },
  { id: 'muscle-deep', label: 'Çuqur muşaklar', src: 'body', layer: 'deep muscles', on: false },
  { id: 'muscle-sup', label: 'Yuza muşaklar', src: 'body', layer: 'superficial muscles', on: true, outer: true },
  { id: 'cardiac', label: 'Yurak', file: 'cardiac' },
  { id: 'arterial', label: 'Arteriyalar', file: 'arterial' },
  { id: 'venous', label: 'Venalar', file: 'venous' },
  { id: 'nervous', label: 'Nerv tizimi', file: 'nervous' },
  { id: 'respiratory', label: 'Nafas tizimi', file: 'respiratory' },
  { id: 'digestive', label: 'Hazm tizimi', file: 'digestive' },
  { id: 'urinary', label: 'Siydik tizimi', file: 'urinary' },
  { id: 'reproductive', label: 'Jinsiy a’zolar', file: 'reproductive' },
  { id: 'endocrine', label: 'Bezlar', file: 'endocrine' },
  { id: 'lymphatic', label: 'Limfa tizimi', file: 'lymphatic' },
  { id: 'sensory', label: 'Sezgi a’zolari', file: 'sensory' },
  { id: 'connective', label: 'Boğlamlar', file: 'connective' },
  { id: 'integumentary', label: 'Teri', file: 'integumentary', outer: true },
];
