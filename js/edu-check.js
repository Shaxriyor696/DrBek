// Profile checks for students: university, course and direction.
// A value is accepted when it matches a known entry (name or short name), or, for names not
// in the lists, when it reads like a real name (real words, and for a university an
// institution word such as "universitet" / "institut"). Keyboard mash ("sbsb", "asdasd")
// and digits are refused.

// Known universities. Medical ones first: they are what most iMedu users will pick.
export const UNIVERSITIES = [
  ['Toshkent davlat tibbiyot universiteti', 'TDTU', 'ТГМУ'],
  ['Toshkent tibbiyot akademiyasi', 'TTA', 'ТМА', 'Ташкентская медицинская академия'],
  ['Toshkent pediatriya tibbiyot instituti', 'TPTI', 'TashPMI', 'ТашПМИ', 'Ташкентский педиатрический медицинский институт'],
  ['Toshkent davlat stomatologiya instituti', 'TDSI', 'ТГСИ'],
  ['Toshkent farmatsevtika instituti', 'ToshFarMI', 'TFI', 'ТашФарМИ'],
  ['Samarqand davlat tibbiyot universiteti', 'SamDTU', 'SamMI', 'СамГМУ', 'Самаркандский государственный медицинский университет'],
  ['Andijon davlat tibbiyot instituti', 'ADTI', 'АГМИ', 'Андижанский государственный медицинский институт'],
  ['Buxoro davlat tibbiyot instituti', 'BuxDTI', 'BDTI', 'БухГМИ', 'Бухарский государственный медицинский институт'],
  ['Farg‘ona jamoat salomatligi tibbiyot instituti', 'FJSTI', 'ФМИОЗ'],
  ['Toshkent tibbiyot akademiyasi Urganch filiali', 'TTA Urganch filiali', 'Urganch tibbiyot'],
  ['Toshkent tibbiyot akademiyasi Termiz filiali', 'TTA Termiz filiali', 'Termiz tibbiyot'],
  ['Toshkent pediatriya tibbiyot instituti Nukus filiali', 'TPTI Nukus filiali', 'Nukus tibbiyot'],
  ['Markaziy Osiyo tibbiyot universiteti', 'Central Asian Medical University', 'CAMU'],
  ['Osiyo xalqaro universiteti', 'Asia International University', 'AIU'],
  ['Zarmed universiteti', 'Zarmed University'],
  ['Kimyo xalqaro universiteti Toshkentda', 'Kimyo International University in Tashkent', 'KIUT'],
  ['Akfa universiteti', 'Akfa University'],
  ['Impuls tibbiyot instituti', 'Impuls'],
  ['Sharda universiteti O‘zbekiston', 'Sharda University Uzbekistan', 'Sharda'],
  ['Termiz iqtisodiyot va servis universiteti', 'TIESU'],
  ['Mamun universiteti', 'Mamun University'],
  ['Alfraganus universiteti', 'Alfraganus University'],
  ['Xalqaro Nordik universiteti', 'Nordic International University'],
  ['Profi universiteti', 'Profi University'],
  ['Perfect universiteti', 'Perfect University'],
  ['O‘zbekiston Milliy universiteti', 'O‘zMU', 'NUU', 'Национальный университет Узбекистана'],
  ['Samarqand davlat universiteti', 'SamDU'],
  ['Buxoro davlat universiteti', 'BuxDU'],
  ['Andijon davlat universiteti', 'AndDU'],
  ['Farg‘ona davlat universiteti', 'FarDU'],
  ['Namangan davlat universiteti', 'NamDU'],
  ['Qarshi davlat universiteti', 'QarDU'],
  ['Termiz davlat universiteti', 'TerDU'],
  ['Urganch davlat universiteti', 'UrDU'],
  ['Navoiy davlat universiteti', 'NavDU'],
  ['Guliston davlat universiteti', 'GulDU'],
  ['Qoraqalpoq davlat universiteti', 'QDU', 'Berdaq nomidagi Qoraqalpoq davlat universiteti'],
  ['Nizomiy nomidagi Toshkent davlat pedagogika universiteti', 'TDPU', 'Nizomiy'],
  ['Jizzax davlat pedagogika universiteti', 'JDPU'],
  ['Toshkent davlat texnika universiteti', 'TDTU texnika', 'ToshDTU'],
  ['Toshkent axborot texnologiyalari universiteti', 'TATU', 'TUIT'],
  ['Toshkent davlat iqtisodiyot universiteti', 'TDIU', 'TSUE'],
  ['Toshkent davlat yuridik universiteti', 'TDYU', 'TSUL'],
  ['Jahon iqtisodiyoti va diplomatiya universiteti', 'JIDU', 'UWED'],
  ['O‘zbekiston davlat jahon tillari universiteti', 'O‘zDJTU', 'UzSWLU'],
  ['Toshkent davlat sharqshunoslik universiteti', 'TDShU'],
  ['Toshkent kimyo-texnologiya instituti', 'TKTI'],
  ['Toshkent davlat agrar universiteti', 'TDAU'],
  ['Toshkentdagi Westminster xalqaro universiteti', 'WIUT', 'Westminster'],
  ['Toshkentdagi Inha universiteti', 'IUT', 'Inha'],
  ['Toshkentdagi Turin politexnika universiteti', 'TTPU', 'Turin'],
  ['Toshkentdagi Amity universiteti', 'Amity'],
  ['Toshkentdagi Webster universiteti', 'Webster'],
];

// Directions (ta'lim yönalişi) and common residency specialties.
export const DIRECTIONS = [
  ['Davolaş işi', 'Davolash ishi', 'Лечебное дело', 'General Medicine', 'Medicine'],
  ['Pediatriya işi', 'Pediatriya', 'Педиатрия', 'Pediatrics'],
  ['Tibbiy-profilaktika işi', 'Tibbiy profilaktika', 'Медико-профилактическое дело'],
  ['Stomatologiya', 'Стоматология', 'Dentistry'],
  ['Farmatsiya', 'Фармация', 'Pharmacy'],
  ['Sanoat farmatsiyasi'],
  ['Oliy hamşiralik işi', 'Hamşiralik işi', 'Сестринское дело', 'Nursing'],
  ['Xalq tabobati'],
  ['Tibbiy biologiya', 'Медицинская биология'],
  ['Tibbiy biokimyo', 'Медицинская биохимия'],
  ['Biotibbiyot muhandisligi', 'Биомедицинская инженерия'],
  ['Tibbiy pedagogika'],
  ['Jamoat salomatligi', 'Общественное здравоохранение', 'Public Health'],
  ['Kasbiy ta’lim (davolaş işi)', 'Kasbiy ta’lim'],
  ['Harbiy tibbiyot'],
  ['Fundamental tibbiyot'],
  ['Sog‘liqni saqlaş menejmenti', 'Menejment'],
  ['Klinik psixologiya', 'Psixologiya'],
  ['Biologiya'], ['Kimyo'],
  ['Kardiologiya'], ['Nevrologiya'], ['Terapiya'], ['Xirurgiya'], ['Akuşerlik va ginekologiya'],
  ['Anesteziologiya va reanimatologiya'], ['Endokrinologiya'], ['Oftalmologiya'], ['Otorinolaringologiya'],
  ['Dermatovenerologiya'], ['Urologiya'], ['Travmatologiya va ortopediya'], ['Onkologiya'], ['Psixiatriya'],
  ['Radiologiya'], ['Infeksion kasalliklar'], ['Gastroenterologiya'], ['Nefrologiya'], ['Pulmonologiya'],
  ['Neyroxirurgiya'], ['Umumiy amaliyot şifokori'], ['Laboratoriya işi'],
];

export const COURSE_HINTS = ['1-kurs', '2-kurs', '3-kurs', '4-kurs', '5-kurs', '6-kurs', '7-kurs', 'Magistratura', 'Klinik ordinatura', 'Doktorantura'];

// ---------- text helpers
const APOS = /[‘’ʻʼ`´']/g;
export const norm = (s) => String(s || '').toLowerCase().replace(APOS, '')
  .replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch')
  .replace(/[.,()«»"]/g, ' ').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
const VOWEL = /[aeiouyаеёиоуыэюяўәөүі]/i;
const MASH = ['qwer', 'wert', 'asdf', 'sdfg', 'zxcv', 'xcvb', 'йцук', 'фыва', 'ячсм', 'hjkl'];

// Does each word read like a real word? Refuses "sbsb", "asdasd", "aaaa", "xyzq".
function wordOk(w) {
  if (w.length < 3) return true;
  if (!VOWEL.test(w)) return false;
  if (/(.)\1\1/.test(w)) return false;
  if (/[^aeiouyаеёиоуыэюяўәөүі\s]{5,}/i.test(w)) return false;
  for (let u = 1; u <= 3; u++) { // whole word is one short chunk repeated: "sbsb", "abcabc"
    if (w.length >= u * 2 && w.length % u === 0 && w.slice(0, u).repeat(w.length / u) === w) return false;
  }
  if (MASH.some((m) => w.includes(m))) return false;
  const v = (w.match(new RegExp(VOWEL.source, 'gi')) || []).length / w.length;
  return v >= 0.2 && v <= 0.75;
}
export function readsReal(text, { minLetters = 4 } = {}) {
  const t = String(text || '').trim();
  if (!t || /\d/.test(t)) return false;
  if (/[^\p{L}\s'‘’ʻʼ`.,()«»"-]/u.test(t)) return false;
  const words = norm(t).split(' ').filter(Boolean);
  if (words.join('').length < minLetters) return false;
  return words.every(wordOk);
}

function findIn(list, text) {
  const n = norm(text);
  if (!n) return null;
  for (const names of list) if (names.some((x) => norm(x) === n)) return names[0];
  return null;
}
export function suggest(list, text, max = 6) {
  const n = norm(text);
  const all = list.map((names) => names[0]);
  if (!n) return all.slice(0, max);
  const hit = list.filter((names) => names.some((x) => norm(x).includes(n))).map((names) => names[0]);
  return hit.slice(0, max);
}

// ---------- the three checks: { ok, value, error }
const UNI_WORD = /(universitet|institut|akademiya|akademiyasi|filial|kollej|kolleji|texnikum|university|institute|academy|college|университет|институт|академия|филиал|колледж)/i;
export function checkUniversity(text) {
  const t = String(text || '').trim();
  if (!t) return { ok: false, error: 'Universitetingizni kiriting.' };
  const known = findIn(UNIVERSITIES, t);
  if (known) return { ok: true, value: known };
  if (readsReal(t, { minLetters: 8 }) && UNI_WORD.test(norm(t)) && norm(t).split(' ').length >= 2) return { ok: true, value: t.replace(/\s+/g, ' ') };
  return { ok: false, error: 'Bunday universitet topilmadi. Röyxatdan tanlang yoki töliq nomini yozing (masalan: Toshkent tibbiyot akademiyasi).' };
}

const ORD = { birinchi: 1, ikkinchi: 2, uchinchi: 3, tortinchi: 4, beshinchi: 5, oltinchi: 6, yettinchi: 7, первый: 1, второй: 2, третий: 3, четвертый: 4, четвёртый: 4, пятый: 5, шестой: 6, седьмой: 7, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7 };
export function checkCourse(text) {
  const n = norm(text);
  if (!n) return { ok: false, error: 'Kursingizni kiriting.' };
  let m = n.match(/^([1-7])\s*(kurs|курс|course|year)?$/) || n.match(/^(kurs|курс)\s*([1-7])$/);
  if (m) return { ok: true, value: `${m[1].match(/\d/) ? m[1] : m[2]}-kurs` };
  m = n.match(/^(\S+)\s*(kurs|курс|course|year)?$/);
  if (m && ORD[m[1]]) return { ok: true, value: `${ORD[m[1]]}-kurs` };
  if (/^(magistratura|магистратура|master)/.test(n)) return { ok: true, value: 'Magistratura' };
  if (/(ordinatura|ординатура|rezidentura|residency)/.test(n)) return { ok: true, value: 'Klinik ordinatura' };
  if (/^(doktorantura|докторантура|phd)/.test(n)) return { ok: true, value: 'Doktorantura' };
  return { ok: false, error: 'Kursni töğri kiriting: 1 dan 7 gaça raqam (masalan: 2 yoki 2-kurs), yoki Magistratura / Klinik ordinatura.' };
}

// a direction not in the list must still look like a field of study ("...logiya", "... ishi", "...ika")
const FIELD = /(logiya|iya|ika|ishi|ish\b|tibbiyot|muhandislig|talim|pedagogika|huquq|iqtisodiyot|menejment|marketing|dizayn|arxitektura|tarix|matematika|fizika|kimyo|informatika|dasturlash|filologiya|tillar|fanlar|munosabat|ology|ics|medicine|science|engineering|ия|ика|дело|наук)/i;
export function checkDirection(text) {
  const t = String(text || '').trim();
  if (!t) return { ok: false, error: 'Yönalişingizni kiriting.' };
  const known = findIn(DIRECTIONS, t);
  if (known) return { ok: true, value: known };
  if (readsReal(t, { minLetters: 5 }) && FIELD.test(norm(t))) return { ok: true, value: t.replace(/\s+/g, ' ') };
  return { ok: false, error: 'Bunday yönaliş topilmadi. Röyxatdan tanlang yoki töğri yozing (masalan: Davolaş işi).' };
}
