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
  'anterior tibial artery': 'oldingi katta boldir arteriyasi', 'posterior tibial artery': 'orqa katta boldir arteriyasi', 'coronary sinus': 'toj sinus', 'renal cortex': 'buyrak pöstloq qavati', 'fibrous capsule of kidney': 'buyrakning fibroz kapsulasi', 'renal columns': 'buyrak ustunlari (Bertin ustunlari)', 'renal sinus': 'buyrak sinusi', 'left atrium': 'çap bölmaça', 'right atrium': 'öng bölmaça', 'left ventricle': 'çap qorinça', 'right ventricle': 'öng qorinça', 'interventricular septum': 'qorinçalararo tösiq', 'anterior papillary muscle': 'oldingi sörğiçsimon muşak', 'anterolateral papillary muscle': 'oldingi-yon sörğiçsimon muşak', 'septal papillary muscle': 'tösiq sörğiçsimon muşagi', 'posterior papillary muscle': 'orqa sörğiçsimon muşak', 'posteromedial papillary muscle': 'orqa-medial sörğiçsimon muşak', 'aortic valve': 'aorta qopqoği', 'pulmonary valve': 'öpka poyasi qopqoği', 'mitral valve': 'mitral (ikki tavaqali) qopqoq', 'tricuspid valve': 'uç tavaqali qopqoq', 'body of uterus': 'baçadon tanasi', 'fundus of uterus': 'baçadon tubi', 'lower uterine segment': 'baçadonning pastki segmenti', 'posterior wall of uterus': 'baçadonning orqa devori', 'anterior wall of uterus': 'baçadonning oldingi devori', 'cervix': 'baçadon böyni', 'internal cervical os': 'baçadon böynining içki teşigi', 'external cervical os': 'baçadon böynining taşqi teşigi', 'uterine horn': 'baçadon burçagi', 'uterine ostium of uterine tube': 'baçadon nayining baçadon teşigi', 'ampulla of uterine tube': 'baçadon nayining ampulasi', 'isthmus of uterine tube': 'baçadon nayining böyinçasi', 'fimbriae of uterine tube': 'baçadon nayining popukçalari', 'infundibulum of uterine tube': 'baçadon nayining voronkasi', 'ovary': 'tuxumdon', 'renal pyramid 1': 'buyrak piramidasi (1)', 'renal pyramid 2': 'buyrak piramidasi (2)', 'renal pyramid 3': 'buyrak piramidasi (3)', 'renal pyramid 4': 'buyrak piramidasi (4)', 'renal pyramid 5': 'buyrak piramidasi (5)', 'renal pyramid 6': 'buyrak piramidasi (6)', 'renal pyramid 7': 'buyrak piramidasi (7)', 'renal pyramid 8': 'buyrak piramidasi (8)', 'renal pyramid 9': 'buyrak piramidasi (9)', 'renal pyramid 10': 'buyrak piramidasi (10)', 'renal pyramid 11': 'buyrak piramidasi (11)', 'mediobasal branch of right posterior basal segmental artery': 'öng orqa bazal segment arteriyasining medial-bazal tarmoği', 'accessory subsuperior branch of right posterior basal segmental artery': 'öng orqa bazal segment arteriyasining qöşimça tarmoği', 'laterobasal branch of right posterior basal segmental artery': 'öng orqa bazal segment arteriyasining lateral-bazal tarmoği', 'caudate lobe tributary of left hepatic biliary tree': 'çap jigar öt yöllarining dumli bölak irmoği', 'anterior superior tributary of right hepatic biliary tree': 'öng jigar öt yöllarining oldingi yuqori irmoği', 'anterior inferior tributary of right hepatic biliary tree': 'öng jigar öt yöllarining oldingi pastki irmoği', 'lateral superior tributary of left hepatic biliary tree': 'çap jigar öt yöllarining lateral yuqori irmoği', 'lateral inferior tributary of left hepatic biliary tree': 'çap jigar öt yöllarining lateral pastki irmoği', 'left duct of caudate lobe of liver': 'jigar dumli bölagining çap yöli', 'medial inferior tributary of left hepatic biliary tree': 'çap jigar öt yöllarining medial pastki irmoği', 'medial superior tributary of left hepatic biliary tree': 'çap jigar öt yöllarining medial yuqori irmoği', 'posterior inferior tributary of right hepatic biliary tree': 'öng jigar öt yöllarining orqa pastki irmoği', 'posterior superior tributary of right hepatic biliary tree': 'öng jigar öt yöllarining orqa yuqori irmoği', 'caudate lobe branch of right portal vein': 'öng darvoza venasining dumli bölak tarmoği', 'pre-hepatic portal vein': 'darvoza venasi', 'caudate lobe branch of left portal vein': 'çap darvoza venasining dumli bölak tarmoği', 'anterior inferior segmental tributary of middle hepatic vein': 'örta jigar venasining oldingi pastki segment irmoği', 'medial inferior segmental tributary of middle hepatic vein': 'örta jigar venasining medial pastki segment irmoği', 'lateral inferior segmental tributary of left hepatic vein': 'çap jigar venasining lateral pastki segment irmoği', 'lateral superior segmental tributary of left hepatic vein': 'çap jigar venasining lateral yuqori segment irmoği', 'medial superior segmental tributary of left hepatic vein': 'çap jigar venasining medial yuqori segment irmoği', 'posterior inferior segmental tributary of right hepatic vein': 'öng jigar venasining orqa pastki segment irmoği', 'posterior superior segmental tributary of right hepatic vein': 'öng jigar venasining orqa yuqori segment irmoği', 'anterior superior segmental tributary of right hepatic vein': 'öng jigar venasining oldingi yuqori segment irmoği', 'left lobe branch of left hepatic artery': 'çap jigar arteriyasining çap bölak tarmoği', 'caudate lobe branch of right hepatic artery': 'öng jigar arteriyasining dumli bölak tarmoği', 'right lobe branch of right hepatic artery': 'öng jigar arteriyasining öng bölak tarmoği', 'caudate lobe branch of left hepatic artery': 'çap jigar arteriyasining dumli bölak tarmoği', 'trunk of hepatic artery proper': 'xususiy jigar arteriyasi', 'anterior inferior pancreaticoduodenal artery': 'oldingi pastki me’da osti-ün ikki barmoq arteriyasi', 'anterior superior pancreaticoduodenal artery': 'oldingi yuqori me’da osti-ün ikki barmoq arteriyasi', 'inferior pancreaticoduodenal artery': 'pastki me’da osti-ün ikki barmoq arteriyasi', 'posterior inferior pancreaticoduodenal artery': 'orqa pastki me’da osti-ün ikki barmoq arteriyasi', 'posterior superior pancreaticoduodenal artery': 'orqa yuqori me’da osti-ün ikki barmoq arteriyasi', 'pancreaticoduodenal vein': 'me’da osti-ün ikki barmoq venasi', 'taenia libera': 'erkin tasma', 'taenia omentalis': 'çarvi tasmasi', 'ileal branch of inferior branch of ileocolic artery': 'yonbos-çambar arteriyasining yonbos içak tarmoği', 'appendicular artery': 'çuvalçangsimon ösimta arteriyasi', 'ileal vein': 'yonbos içak venasi', 'anterior division of left renal artery': 'çap buyrak arteriyasining oldingi tarmoği', 'posterior division of left renal artery': 'çap buyrak arteriyasining orqa tarmoği', 'ureteric segment of left renal artery': 'çap buyrak arteriyasining siydik yöli tarmoği', 'anterior division of right renal artery': 'öng buyrak arteriyasining oldingi tarmoği', 'posterior division of right renal artery': 'öng buyrak arteriyasining orqa tarmoği', 'ureteric segment of right renal artery': 'öng buyrak arteriyasining siydik yöli tarmoği', 'anterior chamber of right eyeball': 'öng köz olmasining oldingi kamerasi', 'deep dorsal vein of penis': 'olatning çuqur dorsal venasi', 'left dorsal artery of penis': 'olatning çap dorsal arteriyasi', 'superficial dorsal vein of penis': 'olatning yuza dorsal venasi', 'left superficial dorsal vein of penis': 'olatning çap yuza dorsal venasi', 'right dorsal artery of penis': 'olatning öng dorsal arteriyasi', 'right superficial dorsal vein of penis': 'olatning öng yuza dorsal venasi', 'great cardiac vein': 'yurakning katta venasi', 'middle cardiac vein': 'yurakning örta venasi', 'small cardiac vein': 'yurakning kiçik venasi', 'anterior cardiac vein': 'yurakning oldingi venasi', 'posterior vein of left ventricle': 'çap qorinça orqa venasi', 'conus branch of right coronary artery': 'öng toj arteriyaning konus tarmoği', 'conus branch of anterior interventricular branch of left coronary artery': 'oldingi qorinçalararo tarmoqning konus tarmoği', 'first right anterior branch of anterior interventricular branch of left coronary artery': 'oldingi qorinçalararo tarmoqning 1-öng oldingi tarmoği', 'second right anterior branch of anterior interventricular branch of left coronary artery': 'oldingi qorinçalararo tarmoqning 2-öng oldingi tarmoği', 'third right anterior branch of anterior interventricular branch of left coronary artery': 'oldingi qorinçalararo tarmoqning 3-öng oldingi tarmoği',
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

// more muscles (Uzbek textbook names)
Object.assign(D, Object.fromEntries(Object.entries({
  'abductor digiti minimi': 'jimjiloqni uzoqlaştiruvçi muşak', 'flexor digiti minimi brevis': 'jimjiloqni bukuvçi kalta muşak', 'abductor hallucis': 'bosh barmoqni uzoqlaştiruvçi muşak',
  'abductor pollicis brevis': 'bosh barmoqni uzoqlaştiruvçi kalta muşak', 'abductor pollicis longus': 'bosh barmoqni uzoqlaştiruvçi uzun muşak', 'adductor pollicis': 'bosh barmoqni yaqinlaştiruvçi muşak',
  'anconeus': 'tirsak muşagi', 'depressor anguli oris': 'oğiz burçagini tuşiruvçi muşak', 'depressor labii inferioris': 'pastki labni tuşiruvçi muşak',
  'extensor carpi radialis brevis': 'bilakning kalta bilak tomon yozuvçisi', 'extensor carpi radialis longus': 'bilakning uzun bilak tomon yozuvçisi', 'extensor carpi ulnaris': 'bilakning tirsak tomon yozuvçisi',
  'extensor digiti minimi': 'jimjiloqni yozuvçi muşak', 'extensor digitorum': 'barmoqlarni yozuvçi muşak', 'extensor digitorum longus': 'barmoqlarni yozuvçi uzun muşak', 'extensor digitorum brevis': 'barmoqlarni yozuvçi kalta muşak',
  'extensor hallucis longus': 'bosh barmoqni yozuvçi uzun muşak', 'extensor pollicis longus': 'bosh barmoqni yozuvçi uzun muşak', 'extensor pollicis brevis': 'bosh barmoqni yozuvçi kalta muşak', 'extensor indicis': 'körsatkiç barmoqni yozuvçi muşak',
  'flexor carpi radialis': 'bilakning bilak tomon bukuvçisi', 'flexor carpi ulnaris': 'bilakning tirsak tomon bukuvçisi', 'flexor digitorum superficialis': 'barmoqlarning yuza bukuvçisi', 'flexor digitorum profundus': 'barmoqlarning çuqur bukuvçisi',
  'flexor digitorum longus': 'barmoqlarni bukuvçi uzun muşak', 'flexor digitorum brevis': 'barmoqlarni bukuvçi kalta muşak', 'flexor hallucis longus': 'bosh barmoqni bukuvçi uzun muşak', 'flexor hallucis brevis': 'bosh barmoqni bukuvçi kalta muşak',
  'flexor pollicis longus': 'bosh barmoqni bukuvçi uzun muşak', 'flexor pollicis brevis': 'bosh barmoqni bukuvçi kalta muşak', 'opponens pollicis': 'bosh barmoqni qarşi qöyuvçi muşak', 'opponens digiti minimi': 'jimjiloqni qarşi qöyuvçi muşak',
  'palmaris longus': 'uzun kaft muşagi', 'palmaris brevis': 'kalta kaft muşagi', 'pronator teres': 'yumaloq pronator', 'pronator quadratus': 'kvadrat pronator', 'supinator': 'supinator muşak',
  'fibularis longus': 'uzun kiçik boldir muşagi', 'fibularis brevis': 'kalta kiçik boldir muşagi', 'fibularis tertius': 'uçinçi kiçik boldir muşagi', 'tibialis posterior': 'katta boldir orqa muşagi', 'plantaris': 'tovon muşagi', 'popliteus': 'taqim muşagi',
  'gemellus superior': 'yuqori egizak muşak', 'gemellus inferior': 'pastki egizak muşak', 'obturator internus': 'içki yopqiç muşak', 'obturator externus': 'taşqi yopqiç muşak', 'quadratus femoris': 'sonning kvadrat muşagi', 'piriformis': 'noksimon muşak',
  'adductor minimus': 'eng kiçik yaqinlaştiruvçi muşak', 'iliacus': 'yonboş muşagi', 'psoas major': 'katta bel muşagi', 'psoas minor': 'kiçik bel muşagi', 'tensor fasciae latae': 'sonning keng fastsiyasini taranglovçi muşak',
  'iliocostalis cervicis': 'böyinning yonboş-qovurğa muşagi', 'iliocostalis thoracis': 'kökrakning yonboş-qovurğa muşagi', 'iliocostalis lumborum': 'belning yonboş-qovurğa muşagi',
  'longissimus capitis': 'boşning eng uzun muşagi', 'longissimus cervicis': 'böyinning eng uzun muşagi', 'longissimus thoracis': 'kökrakning eng uzun muşagi',
  'multifidus cervicis': 'böyinning köp bölimli muşagi', 'multifidus thoracis': 'kökrakning köp bölimli muşagi', 'multifidus lumborum': 'belning köp bölimli muşagi', 'rotatores': 'aylantiruvçi muşaklar',
  'semispinalis capitis': 'boşning yarim qirrali muşagi', 'semispinalis cervicis': 'böyinning yarim qirrali muşagi', 'semispinalis thoracis': 'kökrakning yarim qirrali muşagi', 'spinalis thoracis': 'kökrakning qirrali muşagi',
  'splenius capitis': 'boşning tasmasimon muşagi', 'splenius cervicis': 'böyinning tasmasimon muşagi', 'obliquus capitis superior': 'boşning yuqori qiya muşagi', 'obliquus capitis inferior': 'boşning pastki qiya muşagi',
  'rectus capitis posterior major': 'boşning katta orqa töğri muşagi', 'rectus capitis posterior minor': 'boşning kiçik orqa töğri muşagi', 'corrugator supercilii': 'qoşni çimiruvçi muşak', 'procerus': 'burun ildizi muşagi',
  'risorius': 'kulgi muşagi', 'mentalis': 'iyak muşagi', 'nasalis': 'burun muşagi', 'zygomaticus major': 'katta yonoq muşagi', 'zygomaticus minor': 'kiçik yonoq muşagi', 'levator labii superioris': 'yuqori labni kötaruvçi muşak',
  'levator palpebrae superioris': 'yuqori qovoqni kötaruvçi muşak', 'medial pterygoid': 'medial qanotsimon muşak', 'lateral pterygoid': 'lateral qanotsimon muşak', 'scalenus anterior': 'old narvonsimon muşak', 'scalenus medius': 'örta narvonsimon muşak', 'scalenus posterior': 'orqa narvonsimon muşak',
  'serratus anterior': 'old tişsimon muşak', 'serratus posterior superior': 'yuqori orqa tişsimon muşak', 'serratus posterior inferior': 'pastki orqa tişsimon muşak', 'subclavius': 'ömrov osti muşagi', 'supraspinatus': 'qirra usti muşagi', 'infraspinatus': 'qirra osti muşagi',
  'teres major': 'katta yumaloq muşak', 'teres minor': 'kiçik yumaloq muşak', 'omohyoid': 'kurak-til osti muşagi', 'sternohyoid': 'töş-til osti muşagi', 'sternothyroid': 'töş-qalqonsimon muşak', 'thyrohyoid': 'qalqon-til osti muşagi', 'stylohyoid': 'bigizsimon-til osti muşagi',
  'lumbricals': 'çuvalçangsimon muşaklar', 'lumbrical': 'çuvalçangsimon muşak', 'dorsal interossei': 'orqa suyaklararo muşaklar', 'palmar interossei': 'kaft suyaklararo muşaklar', 'external intercostal muscle': 'taşqi qovurğalararo muşak', 'internal intercostal muscle': 'içki qovurğalararo muşak',
  'flexor retinaculum of wrist': 'bilak bukuvçilar tutqiçi', 'extensor retinaculum of wrist': 'bilak yozuvçilar tutqiçi', 'posterior layer of thoracolumbar fascia': 'kökrak-bel fastsiyasining orqa varağı', 'iliotibial tract': 'yonboş-katta boldir tutami',
  'levator ani': 'orqa çiqaruv teşigini kötaruvçi muşak', 'sphincter ani externus': 'orqa çiqaruv teşigining taşqi sfinkteri',
}).filter(([k]) => !D[k])));
// single words for composed vessel / nerve / brain names: adjectives keep the English order, the noun takes the possessive
const W = { anterior: 'old', posterior: 'orqa', superior: 'yuqori', inferior: 'pastki', lateral: 'lateral', medial: 'medial', middle: 'örta', deep: 'çuqur', superficial: 'yuzaki', common: 'umumiy',
  internal: 'içki', external: 'taşqi', proper: 'xususiy', dorsal: 'orqa', palmar: 'kaft', plantar: 'oyoq tagi', digital: 'barmoq', descending: 'tuşuvçi', ascending: 'kötariluvçi', transverse: 'köndalang',
  recurrent: 'qaytuvçi', circumflex: 'aylanma', perforating: 'teşib ötuvçi', communicating: 'qöşuvçi', collateral: 'kollateral', accessory: 'qöşimça', great: 'katta', greater: 'katta', small: 'kiçik', lesser: 'kiçik',
  long: 'uzun', short: 'kalta', marginal: 'çekka', central: 'markaziy', interventricular: 'qorinçalararo', coronary: 'toj', cerebral: 'miya', cerebellar: 'miyaça', femoral: 'son', brachial: 'yelka', radial: 'bilak',
  ulnar: 'tirsak', tibial: 'katta boldir', fibular: 'kiçik boldir', peroneal: 'kiçik boldir', popliteal: 'taqim', axillary: 'qöltiq osti', subclavian: 'ömrov osti', carotid: 'uyqu', vertebral: 'umurtqa', basilar: 'asosiy',
  temporal: 'çakka', frontal: 'peşona', parietal: 'tepa', occipital: 'ensa', facial: 'yuz', lingual: 'til', labial: 'lab', nasal: 'burun', ophthalmic: 'köz', orbital: 'köz kosasi', maxillary: 'yuqori jağ', mandibular: 'pastki jağ',
  mental: 'iyak', buccal: 'lunj', auricular: 'quloq', thyroid: 'qalqonsimon bez', renal: 'buyrak', suprarenal: 'buyrak usti', hepatic: 'jigar', gastric: 'oşqozon', splenic: 'taloq', pancreatic: 'oşqozon osti bezi',
  mesenteric: 'tutqiç', colic: 'çambar içak', ileocolic: 'yonboş-çambar içak', iliac: 'yonboş', gluteal: 'dumba', obturator: 'yopqiç', pudendal: 'uyat', epigastric: 'qorin usti', intercostal: 'qovurğalararo',
  subcostal: 'qovurğa osti', lumbar: 'bel', sacral: 'dumğaza', phrenic: 'diafragma', pericardial: 'perikard', bronchial: 'bronx', esophageal: 'qizilöngaç', oesophageal: 'qizilöngaç', pulmonary: 'öpka', jugular: 'böyinturuq',
  saphenous: 'teri osti', azygos: 'toq', hemiazygos: 'yarim toq', portal: 'darvoza', cubital: 'tirsak', antebrachial: 'bilak', metacarpal: 'kaft', metatarsal: 'oyoq kafti', carpal: 'kaft usti', tarsal: 'oyoq kafti usti',
  genicular: 'tizza', spinal: 'orqa miya', cervical: 'böyin', thoracic: 'kökrak', abdominal: 'qorin', pectoral: 'kökrak', scapular: 'kurak', suprascapular: 'kurak usti', subscapular: 'kurak osti', thoracodorsal: 'kökrak-orqa',
  acromial: 'akromial', humeral: 'yelka', interosseous: 'suyaklararo', musculocutaneous: 'muşak-teri', cutaneous: 'teri', median: 'örta', optic: 'körish', oculomotor: 'köz harakatlantiruvçi', trochlear: 'ğaltak',
  trigeminal: 'uç şoxli', abducens: 'uzoqlaştiruvçi', vestibulocochlear: 'dahliz-çiğanoq', glossopharyngeal: 'til-halqum', vagus: 'adaşgan', hypoglossal: 'til osti', olfactory: 'hid biliş', lacrimal: 'köz yoşi',
  alveolar: 'alveolyar', meningeal: 'miya pardasi', choroidal: 'tomirli parda', ciliary: 'kiprikli', retinal: 'tör parda', tympanic: 'noğora', laryngeal: 'hiqildoq', pharyngeal: 'halqum', palatine: 'tanglay',
  sublingual: 'til osti', submental: 'iyak osti', thymic: 'ayrisimon bez', testicular: 'moyak', ureteric: 'siydik nayi', rectal: 'töğri içak', sigmoid: 'sigmasimon', cecal: 'körçak', gastroepiploic: 'oşqozon-çarvi',
  gastroduodenal: 'oşqozon-ön ikki barmoqli içak', celiac: 'qorin', segmental: 'segmentar', basal: 'bazal', apical: 'çöqqi', lingular: 'tilçasimon', apicoposterior: 'çöqqi-orqa', anterolateral: 'old-lateral',
  anteromedial: 'old-medial', posterolateral: 'orqa-lateral', posteromedial: 'orqa-medial', diagonal: 'diagonal', septal: 'töşiq', ventricular: 'qorinça', atrial: 'bölmaça', supratrochlear: 'ğaltak usti', infratrochlear: 'ğaltak osti',
  supraorbital: 'köz kosasi usti', infraorbital: 'köz kosasi osti', angular: 'burçak', precentral: 'markaz oldi', postcentral: 'markaz orqa', supramarginal: 'çekka usti', cingulate: 'belboğ', fusiform: 'duksimon',
  parahippocampal: 'gippokamp yoni', insular: 'orol', paracentral: 'markaz yoni', calcarine: 'pix', orbitofrontal: 'köz kosasi-peşona', straight: 'töğri', sagittal: 'sagittal', cavernous: 'ğorsimon', petrosal: 'toşsimon',
  sigmoidal: 'sigmasimon', emissary: 'çiqaruvçi', diploic: 'diploe', retromandibular: 'jağ orqa', brachiocephalic: 'yelka-boş', thyrocervical: 'qalqon-böyin', costocervical: 'qovurğa-böyin', vesical: 'qovuq',
  uterine: 'baçadon', ovarian: 'tuxumdon', penile: 'jinsiy olat', inguinal: 'çov', umbilical: 'kindik', splanchnic: 'içki a’zolar', sympathetic: 'simpatik', greater_: '',
  first: 'I', second: 'II', third: 'III', fourth: 'IV', fifth: 'V', sixth: 'VI', seventh: 'VII', eighth: 'VIII', ninth: 'IX', tenth: 'X', eleventh: 'XI', twelfth: 'XII' };
const NOUN = { artery: 'arteriyasi', arteries: 'arteriyalari', vein: 'venasi', veins: 'venalari', nerve: 'nervi', nerves: 'nervlari', trunk: 'stvoli', arch: 'ravoği', plexus: 'çigali', ganglion: 'tuguni',
  sinus: 'sinusi', gyrus: 'puştasi', sulcus: 'egati', nucleus: 'yadrosi', lobe: 'böligi', lobule: 'bölakçasi', network: 'töri', tributary: 'irmoği', branch: 'tarmoği', branches: 'tarmoqlari' };
const BARE = { body: 'tana', fasciculus: 'tutam', colliculus: 'tepaça', suture: 'çok', tract: 'yöl', nucleus: 'yadro', radiation: 'nurlaniş', fibres: 'tolalar', peduncle: 'oyoqça', gyrus: 'puşta', sulcus: 'egat', lobule: 'bölakça', lobe: 'bölak', vein: 'vena', artery: 'arteriya', nerve: 'nerv', sinus: 'sinus', pole: 'qutb' };
const words = (txt) => { const out = []; for (const w of txt.toLowerCase().split(/\s+/)) { if (!w) continue; const u = W[w]; if (u === undefined || u === '') return ''; out.push(u); } return out.join(' '); };
function compose(low) {
  let m;
  // "<adjectives> head|part|belly of <muscle>" → "<muscle>ning <adj> boşi|qismi|qorinçasi"
  if ((m = low.match(/^(.+?) (head|part|belly) of (.+)$/))) {
    const a = HP[m[1]] || words(m[1]); const inner = D[m[3]] || compose(m[3]);
    if (a && inner) return `${inner}ning ${a} ${{ head: 'boşi', part: 'qismi', belly: 'qorinçasi' }[m[2]]}`;
  }
  // "<adjectives> branch(es) of <vessel|nerve>"
  if ((m = low.match(/^(.+?) (branch|branches) of (.+)$/))) {
    const a = words(m[1]); const inner = D[m[3]] || compose(m[3]);
    if (a && inner) return `${inner}ning ${a} ${NOUN[m[2]]}`;
  }
  // "isthmus|brachia|horn of <x>", "<x> hypothalamus", cerebellar lobules "I II-v" / "VIIA crusI-l1", vertebrae and ribs by number
  if ((m = low.match(/^(isthmus|brachia|temporal horn|frontal horn|occipital horn) of (.+)$/))) { const inner = D[m[2]] || compose(m[2]); if (inner) return `${inner}ning ${{ isthmus: 'böğozi', brachia: 'dastasi', 'temporal horn': 'çakka şoxi', 'frontal horn': 'peşona şoxi', 'occipital horn': 'ensa şoxi' }[m[1]]}`; }
  if ((m = low.match(/^(.+) hypothalamus$/)) && words(m[1])) return `gipotalamusning ${words(m[1])} qismi`;
  if ((m = low.match(/^([ivx]+(?: [ivx]+)?[ab]?)(?: crus(i{1,2}))?-(v|m|l\d?)$/))) return `miyaça ${m[1].toUpperCase()}${m[2] ? ` crus ${m[2].toUpperCase()}` : ''} bölakçasi (${m[3] === 'v' ? 'qurtça' : m[3] === 'm' ? 'medial' : 'lateral'} qismi)`;
  if ((m = low.match(/^(cervical|thoracic|lumbar)(\d+)$/))) return `${ROM[+m[2] - 1]} ${{ cervical: 'böyin', thoracic: 'kökrak', lumbar: 'bel' }[m[1]]} umurtqasi`;
  if ((m = low.match(/^rib(\d+)$/))) return `${ROM[+m[1] - 1]} qovurğa`;
  if ((m = low.match(/^(.+) muscle$/)) && (D[m[1]] || compose(m[1]))) return D[m[1]] || compose(m[1]);
  // "trunk|tributary|branch of <vessel>" and "artery|vein|nerve of <place>"
  if ((m = low.match(/^(trunk|tributary|branch|branches) of (.+)$/))) { const inner = D[m[2]] || compose(m[2]); if (inner) return `${inner}ning ${NOUN[m[1]]}`; }
  if ((m = low.match(/^(artery|vein|nerve) of (.+)$/))) { const inner = D[m[2]] || compose(m[2]) || words(m[2]); if (inner) return `${inner} ${NOUN[m[1]]}`; }
  // "<muscle> of hand|foot|wrist"
  if ((m = low.match(/^(.+) of (hand|foot|wrist|forearm|leg)$/)) && (D[m[1]] || compose(m[1]))) return `${D[m[1]] || compose(m[1])} (${{ hand: 'qöl', foot: 'oyoq', wrist: 'bilak', forearm: 'bilak', leg: 'boldir' }[m[2]]})`;
  // "<adjectives> artery|vein|nerve|…"
  if ((m = low.match(/^(.+) (artery|arteries|vein|veins|nerve|nerves|trunk|arch|plexus|ganglion|sinus|gyrus|sulcus|nucleus|lobe|lobule|network|tributary|suture|pole|body|tract|fasciculus|radiation|fibres|peduncle|chiasm|bone|colliculus)$/))) {
    const a = words(m[1]);
    // after an adjective (…simon, …li, sagittal, medial…) Uzbek takes the bare noun: "yoysimon tutam", not "yoysimon tutami"
    if (a) return /(simon|li|sagittal|medial|lateral|ventral|dorsal|qizil|diagonal|segmentar|bazal|kollateral|umumiy|xususiy|markaziy|köndalang|uzun|kalta|katta|kiçik|qöşimça)$/.test(a) && BARE[m[2]] ? `${a} ${BARE[m[2]]}` : `${a} ${NOUN[m[2]]}`;
  }
  return '';
}
const HP = { long: 'uzun', short: 'kalta', lateral: 'lateral', medial: 'medial', humeral: 'yelka', ulnar: 'tirsak', radial: 'bilak', clavicular: 'ömrov', sternocostal: 'töş-qovurğa', abdominal: 'qorin',
  acromial: 'akromial', spinal: 'kurak qirrasi', descending: 'tuşuvçi', ascending: 'kötariluvçi', transverse: 'köndalang', oblique: 'qiya', deep: 'çuqur', superficial: 'yuza', superior: 'yuqori', inferior: 'pastki',
  'humeroulnar': 'yelka-tirsak', 'inferior head of lateral': '', sternal: 'töş', 'superior head of lateral': '' };



// head & brain specimens (SPL brain, skull, head & neck, temporal bone, spinal cord)
Object.assign(D, Object.fromEntries(Object.entries({
  'insula': 'orol', 'cuneus': 'pona', 'precuneus': 'pona oldi', 'visual cortex': 'körish pöstloği', 'limen insulae': 'orol bösağasi', 'ambiens gyrus': 'ambiens puştasi',
  'caudate nucleus': 'dumli yadro', 'putamen': 'qobiq (putamen)', 'globus pallidus pars externa': 'oqiş şarning taşqi qismi', 'globus pallidus pars interna': 'oqiş şarning içki qismi',
  'nucleus accumbens': 'accumbens yadrosi', 'claustrum': 'tösiq (klaustrum)', 'pulvinar': 'yostiqça (pulvinar)', 'amygdala': 'bodomsimon tana', 'hippocampus': 'gippokamp',
  'substantia nigra': 'qora modda', 'pineal body': 'epifiz', 'adenohypophysis': 'adenogipofiz', 'neurohypophysis': 'neyrogipofiz', 'infundibulum of neurohypophysis': 'gipofiz voronkasi',
  'white matter of cerebral hemisphere': 'katta miya yarim şarining oq moddasi', 'white matter of hemisphere of cerebellum': 'miyaça yarim şarining oq moddasi', 'corpus callosum': 'qadoqsimon tana',
  'fornix of forebrain': 'gumbaz (forniks)', 'anterior commissure': 'old bitişma', 'mammillothalamic tract': 'sörğiç-talamus yöli', 'pellucid septum': 'tiniq tösiq',
  'pons': 'köprik', 'medulla oblongata': 'uzunçoq miya', 'part of midbrain': 'örta miya', 'optic chiasm': 'körish nervlari kesişmasi', 'aqueduct': 'miya suv yöli (Silviy)',
  'third ventricle': 'III qorinça', 'fourth ventricle': 'IV qorinça', 'lateral ventricle': 'lateral qorinça', 'dentate-nucleus': 'tişli yadro', 'fage nuclei': 'fastigial, globoz va emboliform yadrolar',
  'eyeball': 'köz olmasi', 'uvula': 'tilça', 'medial rectus': 'köz olmasining medial töğri muşagi', 'lateral rectus': 'köz olmasining lateral töğri muşagi', 'superior rectus': 'köz olmasining yuqori töğri muşagi',
  'inferior rectus': 'köz olmasining pastki töğri muşagi', 'superior oblique': 'köz olmasining yuqori qiya muşagi', 'inferior oblique': 'köz olmasining pastki qiya muşagi',
  'tensor veli palatini': 'yumşoq tanglayni taranglovçi muşak', 'levator veli palatini': 'yumşoq tanglayni kötaruvçi muşak', 'palatoglossus': 'tanglay-til muşagi', 'palatopharyngeus': 'tanglay-halqum muşagi',
  'middle constrictor': 'halqumning örta siquvçi muşagi', 'stylopharyngeus': 'bigizsimon-halqum muşagi', 'hyoglossus': 'til osti-til muşagi', 'longus colli': 'böyinning uzun muşagi', 'longus capitis': 'boşning uzun muşagi',
  'anterior rectus capitis': 'boşning old töğri muşagi', 'superior oblique capitis': 'boşning yuqori qiya muşagi', 'inferior oblique capitis': 'boşning pastki qiya muşagi', 'lateral rectus capitis': 'boşning lateral töğri muşagi',
  'skull': 'bosh suyagi', 'hyoid': 'til osti suyagi', 'atlas': 'I böyin umurtqasi (atlant)', 'axis': 'II böyin umurtqasi (öq umurtqa)', 'thyroid cartilage': 'qalqonsimon toğay', 'cricoid cartilage': 'üzuksimon toğay',
  'common carotid': 'umumiy uyqu arteriyasi', 'internal carotid': 'içki uyqu arteriyasi', 'external carotid': 'taşqi uyqu arteriyasi', 'arch of aorta': 'aorta ravoği', 'superior vena cava': 'yuqori kovak vena',
  'scalenius muscle': 'narvonsimon muşaklar', 'sternocleidomastoideus muscle': 'töş-ömrov-sörğiçsimon muşak', 'zygomatic muscle': 'yonoq muşagi', 'parotid gland': 'quloq oldi sölak bezi', 'thyroid gland': 'qalqonsimon bez',
  'temporal bone and mastoid': 'çakka suyagi va sörğiçsimon ösimta', 'external auditory canal wall': 'taşqi eşitiş yöli devori', 'tympanic membrane': 'noğora parda', 'stapes': 'üzangi', 'incus': 'sandon', 'malleus': 'bolğaça',
  'round window membrane': 'yumaloq darça pardasi', 'scala tympani': 'noğora narvoni', 'scala vestibuli, vestibule and semicircular canals': 'dahliz narvoni, dahliz va yarim aylana kanallar',
  'cochleovestibular nerve': 'dahliz-çiğanoq nervi (VIII juft)', 'chorda tympani nerve': 'noğora torı', 'intratemporal facial nerve': 'yuz nervining çakka suyagi içidagi qismi (VII juft)',
  'petrous internal carotid artery': 'içki uyqu arteriyasining toşsimon qismi', 'sigmoid sinus and posterior/middle fossa dura': 'sigmasimon sinus va qattiq miya pardasi',
  'superior sagittal sinus and parasagittal bridging veins': 'yuqori sagittal sinus va köprik venalar', 'deep cerebral venous system — internal cerebral, rosenthal & galen': 'miyaning çuqur venalari (içki miya venalari, Rozental va Galen venalari)',
  'straight sinus and torcular herophili': 'töğri sinus va sinuslar quyilişi', 'transverse and sigmoid sinus': 'köndalang va sigmasimon sinus', 'superficial cortical and sylvian veins': 'yuzaki pöstloq va Silviy venalari',
  'spinal csf contour (thecal subarachnoid space)': 'orqa miya suyuqligi (subaraxnoidal böşliq)', 'cervical dorsal nerve rootlets (c3–c7)': 'böyin orqa nerv ildizçalari (C3–C7)',
  'fasciculus gracilis': 'nozik tutam (Goll)', 'fasciculus cuneatus': 'ponasimon tutam (Burdax)', 'lateral corticospinal tract': 'lateral pöstloq-orqa miya yöli', 'ventral corticospinal tract': 'old pöstloq-orqa miya yöli',
  'ventral spinocerebellar tract': 'old orqa miya-miyaça yöli', 'dorsal spinocerebellar tract': 'orqa orqa miya-miyaça yöli', 'rubrospinal tract': 'qizil yadro-orqa miya yöli', 'tectospinal tract': 'tom-orqa miya yöli',
  'spinal lemniscus — spinothalamic & spinoreticular tracts': 'orqa miya-talamus yöllari (spinotalamik)', 'lateral vestibulospinal tract': 'lateral dahliz-orqa miya yöli', 'spino-olivary tract': 'orqa miya-zaytun yöli',
  'medial longitudinal fasciculus — spinal mlf': 'medial böylama tutam', 'lateral reticulospinal tract': 'lateral töрsimon-orqa miya yöli', 'ventral reticulospinal tract': 'old törsimon-orqa miya yöli',
  'medial reticulospinal tract': 'medial törsimon-orqa miya yöli', 'ventrolateral reticulospinal tract': 'old-lateral törsimon-orqa miya yöli',
}).filter(([k]) => !D[k])));
D['lateral reticulospinal tract'] = 'lateral törsimon-orqa miya yöli';
Object.assign(W, { opercular: 'qopqoq', triangular: 'uçburçak', caudal: 'dum tomondagi', rostral: 'tumşuq tomondagi', thalamic: 'talamus', ventral: 'ventral', dorsomedial: 'dorsomedial', centromedian: 'markaziy-medial',
  geniculate: 'tizzasimon', mammillary: 'sörğiçsimon', subthalamic: 'talamus osti', red: 'qizil', coronal: 'toj', lambdoid: 'lambdasimon', squamous: 'tangaçasimon', sphenoparietal: 'pona-tepa', sphenofrontal: 'pona-peşona',
  sphenosquamosal: 'pona-tangaçasimon', occipitomastoid: 'ensa-sörğiçsimon', frontozygomatic: 'peşona-yonoq', frontonasal: 'peşona-burun', zygomatic: 'yonoq', lacrimal: 'köz yoşi', palatine: 'tanglay', ethmoid: 'ğalvirsimon', sphenoid: 'ponasimon',
  corticospinal: 'pöstloq-orqa miya', corticobulbar: 'pöstloq-yadro', corticopontine: 'pöstloq-köprik', corticostriatal: 'pöstloq-targ‘il tana', acoustic: 'eşitiş', arcuate: 'yoysimon', uncinate: 'ilmoqsimon', longitudinal: 'böylama',
  cerebellar: 'miyaça', lateral_: '', straight: 'töğri', orbital: 'köz kosasi' });
W.corticostriatal = 'pöstloq-targ‘il tana'.replace('‘', 'ğ').replace('targğil', 'tarğil');
Object.assign(NOUN, { suture: 'çoki', pole: 'qutbi', body: 'tanasi', tract: 'yöli', fasciculus: 'tutami', radiation: 'nurlanişi', fibres: 'tolalari', peduncle: 'oyoqçasi', chiasm: 'kesişmasi', bone: 'suyagi', colliculus: 'tepaçasi', thalamic: '' });

export function uzName(en) {
  if (!en) return '';
  let n = en.trim().replace(/\s*\(2\)$/, '');
  n = n.replace(/\s*\((\d+)\)$/, '').replace(/^(.*) (L|R)$/, (_, x, lr) => `${lr === 'L' ? 'Left' : 'Right'} ${x}`).replace(/^(.*) \((left|right)\)$/i, (_, x, lr) => `${lr} ${x}`)
    .replace(/^(left|right)-/i, '$1 ').replace(/^(left|right) (transverse and sigmoid sinus|superficial cortical and sylvian veins)/i, '$1 $2');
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
  if (!uz) uz = compose(low);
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
  // head & brain specimens (each shown on its own; their files sit in assets/atlas/nsa/)
  { id: 'b-cortex', spec: 'brain', label: 'Pöstloq', on: true, outer: true },
  { id: 'b-white', spec: 'brain', label: 'Oq modda' },
  { id: 'b-deep', spec: 'brain', label: 'Pöstloq osti yadrolari', on: true },
  { id: 'b-vent', spec: 'brain', label: 'Qorinçalar', on: true },
  { id: 'b-cereb', spec: 'brain', label: 'Miyaça', on: true },
  { id: 'b-stem', spec: 'brain', label: 'Miya stvoli', on: true },
  { id: 'b-nerve', spec: 'brain', label: 'Körish nervlari', on: true },
  { id: 'b-tracts', spec: 'brain', label: 'Ötkazuvçi yöllar' },
  { id: 'b-veins', spec: 'brain', label: 'Venoz sinuslar' },
  { id: 'b-head', spec: 'brain', label: 'Bosh muşaklari va köz', mat: 'muscle' },
  { id: 's-bone', spec: 'skull', label: 'Suyaklar', mat: 'bone', on: true },
  { id: 's-suture', spec: 'skull', label: 'Çoklar', on: true },
  { id: 'n-bone', spec: 'neck', label: 'Suyaklar', mat: 'bone', on: true },
  { id: 'n-vessel', spec: 'neck', label: 'Qon tomirlar', on: true },
  { id: 'n-muscle', spec: 'neck', label: 'Muşaklar', mat: 'muscle', on: true, outer: true },
  { id: 'n-gland', spec: 'neck', label: 'Bezlar', on: true },
  { id: 'e-bone', spec: 'ear', label: 'Çakka suyagi', mat: 'bone', on: true, outer: true },
  { id: 'e-inner', spec: 'ear', label: 'Örta va içki quloq', on: true },
  { id: 'e-nerve', spec: 'ear', label: 'Nervlar', on: true },
  { id: 'e-vessel', spec: 'ear', label: 'Qon tomirlar', on: true },
  { id: 'c-other', spec: 'cord', label: 'Likvor va ildizçalar', on: true, outer: true },
  { id: 'c-grey', spec: 'cord', label: 'Kulrang modda', on: true },
  { id: 'c-tract', spec: 'cord', label: 'Ötkazuvçi yöllar', on: true },
  // heart specimen (assets/atlas/organs/): full-resolution BodyParts3D heart with baked natural colours
  { id: 'h-wall', spec: 'heart', label: 'Yurak devori', mat: 'heart', on: true, outer: true, file: 'organs/h-wall' },
  { id: 'h-cora', spec: 'heart', label: 'Toj arteriyalar', on: true, file: 'organs/h-cora' },
  { id: 'h-corv', spec: 'heart', label: 'Yurak venalari', on: true, file: 'organs/h-corv' },
  { id: 'h-great', spec: 'heart', label: 'Yirik tomirlar', on: true, file: 'organs/h-great' },
  { id: 'h-valve', spec: 'heart', label: 'Qopqoqlar', file: 'organs/h-valve' },
  // organ specimens (assets/atlas/organs/, built by build-organs2.mjs)
  { id: 'o-lung', spec: 'lung', label: 'Öpka töqimasi', mat: 'lung', on: true, outer: true, file: 'organs/o-lung' },
  { id: 'o-bronch', spec: 'lung', label: 'Traxeya va bronxlar', on: true, file: 'organs/o-bronch' },
  { id: 'o-lart', spec: 'lung', label: 'Öpka arteriyalari', on: true, file: 'organs/o-lart' },
  { id: 'o-lvein', spec: 'lung', label: 'Öpka venalari', on: true, file: 'organs/o-lvein' },
  { id: 'o-liver', spec: 'liver', label: 'Jigar', on: true, outer: true, file: 'organs/o-liver' },
  { id: 'o-gall', spec: 'liver', label: 'Öt pufagi va öt yöllari', on: true, file: 'organs/o-gall' },
  { id: 'o-portal', spec: 'liver', label: 'Darvoza venasi', on: true, file: 'organs/o-portal' },
  { id: 'o-hvein', spec: 'liver', label: 'Jigar venalari', on: true, file: 'organs/o-hvein' },
  { id: 'o-hart', spec: 'liver', label: 'Jigar arteriyalari', on: true, file: 'organs/o-hart' },
  { id: 'o-stom', spec: 'stomach', label: 'Oşqozon va qizilöngaç', on: true, file: 'organs/o-stom' },
  { id: 'o-sart', spec: 'stomach', label: 'Arteriyalar', on: true, file: 'organs/o-sart' },
  { id: 'o-svein', spec: 'stomach', label: 'Venalar', on: true, file: 'organs/o-svein' },
  { id: 'o-small', spec: 'gut', label: 'Ingiçka içak', on: true, file: 'organs/o-small' },
  { id: 'o-colon', spec: 'gut', label: 'Yoğon içak', on: true, file: 'organs/o-colon' },
  { id: 'o-gart', spec: 'gut', label: 'Arteriyalar', on: true, file: 'organs/o-gart' },
  { id: 'o-gvein', spec: 'gut', label: 'Venalar', on: true, file: 'organs/o-gvein' },
  { id: 'o-panc', spec: 'panc', label: 'Me’da osti bezi', on: true, file: 'organs/o-panc' },
  { id: 'o-spleen', spec: 'panc', label: 'Taloq', on: true, file: 'organs/o-spleen' },
  { id: 'o-duod', spec: 'panc', label: 'Ün ikki barmoqli içak va öt pufagi', on: true, file: 'organs/o-duod' },
  { id: 'o-part', spec: 'panc', label: 'Arteriyalar', on: true, file: 'organs/o-part' },
  { id: 'o-pvein', spec: 'panc', label: 'Venalar', on: true, file: 'organs/o-pvein' },
  { id: 'o-kid', spec: 'kidney', label: 'Buyraklar va buyrak usti bezlari', on: true, file: 'organs/o-kid' },
  { id: 'o-uret', spec: 'kidney', label: 'Siydik yöllari', on: true, file: 'organs/o-uret' },
  { id: 'o-kart', spec: 'kidney', label: 'Arteriyalar', on: true, file: 'organs/o-kart' },
  { id: 'o-kvein', spec: 'kidney', label: 'Venalar', on: true, file: 'organs/o-kvein' },
  { id: 'o-globe', spec: 'eye', label: 'Sklera', on: true, outer: true, file: 'organs/o-globe' },
  { id: 'o-cornea', spec: 'eye', label: 'Şox parda', mat: 'glass', on: true, file: 'organs/o-cornea' },
  { id: 'o-inner', spec: 'eye', label: 'Köz içi', on: true, file: 'organs/o-inner' },
  { id: 'o-enerve', spec: 'eye', label: 'Körish nervi', on: true, file: 'organs/o-enerve' },
  { id: 'o-male', spec: 'male', label: 'Jinsiy a’zolar', on: true, file: 'organs/o-male' },
  { id: 'o-mur', spec: 'male', label: 'Siydik pufagi', on: true, file: 'organs/o-mur' },
  { id: 'o-mves', spec: 'male', label: 'Tomirlar', on: true, file: 'organs/o-mves' },
  // HuBMAP Human Reference Atlas specimens (CC BY 4.0): inner structure of the kidney and heart, female reproductive organs
  { id: 'k-cortex', spec: 'kidin', label: 'Pöstloq qavat', on: true, outer: true, file: 'organs/k-cortex' },
  { id: 'k-caps', spec: 'kidin', label: 'Fibroz kapsula', file: 'organs/k-caps' },
  { id: 'k-col', spec: 'kidin', label: 'Buyrak ustunlari', on: true, file: 'organs/k-col' },
  { id: 'k-pyr', spec: 'kidin', label: 'Buyrak piramidalari', on: true, file: 'organs/k-pyr' },
  { id: 'k-sinus', spec: 'kidin', label: 'Buyrak sinusi', on: true, file: 'organs/k-sinus' },
  { id: 'hi-wall', spec: 'heartin', label: 'Bölmaça va qorinçalar', on: true, outer: true, file: 'organs/hi-wall' },
  { id: 'hi-pap', spec: 'heartin', label: 'Sörğiçsimon muşaklar', on: true, file: 'organs/hi-pap' },
  { id: 'hi-valve', spec: 'heartin', label: 'Qopqoqlar', on: true, file: 'organs/hi-valve' },
  { id: 'f-uterus', spec: 'fem', label: 'Baçadon', on: true, outer: true, file: 'organs/f-uterus' },
  { id: 'f-tube', spec: 'fem', label: 'Baçadon naylari', on: true, file: 'organs/f-tube' },
  { id: 'f-ovary', spec: 'fem', label: 'Tuxumdonlar', on: true, file: 'organs/f-ovary' },
].map((s) => ({ spec: 'body', ...s, file: s.file || (s.spec ? `nsa/${s.id}` : undefined) }));
export const SPECS = [
  { id: 'body', label: 'Butun tana' }, { id: 'heart', label: 'Yurak' }, { id: 'lung', label: 'Öpka' }, { id: 'liver', label: 'Jigar' }, { id: 'stomach', label: 'Oşqozon' },
  { id: 'gut', label: 'Içaklar' }, { id: 'panc', label: 'Me’da osti bezi va taloq' }, { id: 'kidney', label: 'Buyrak' }, { id: 'kidin', label: 'Buyrak içi' }, { id: 'heartin', label: 'Yurak içi' }, { id: 'eye', label: 'Köz' }, { id: 'male', label: 'Erkak jinsiy a’zolari' }, { id: 'fem', label: 'Ayol jinsiy a’zolari' }, { id: 'brain', label: 'Miya' }, { id: 'skull', label: 'Bosh suyagi' },
  { id: 'neck', label: 'Bosh va böyin' }, { id: 'ear', label: 'Çakka suyagi' }, { id: 'cord', label: 'Orqa miya' },
];
