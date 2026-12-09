# Boron 21 — Yurak elektrofiziologiyasi va EKG (ilova: ch10 yurak ritmik qo'zg'alishi, ch11 normal EKG, ch12 vektor tahlil, ch13 aritmiyalar)

Manba: b21.txt, [PDF 495–518]. Muallif: W. J. Lederer. Eslatmalar o'z so'zlarim bilan.

## 1. Qo'zg'alishning tarqalishi
- **Yo'l:** SA tugun (o'ng bo'lmacha yuqorisi) → bo'lmachalar → ~0,1 s dan keyin AV tugun → His tutami → o'ng va chap oyoqchalar → Purkinye tolalari → qorinchalar.
- Fibroz AV halqa bo'lmachadan qorinchaga to'g'ridan-to'g'ri o'tishga yo'l qo'ymaydi; normada **yagona yo'l — AV tugun**.
- 🔢 SA tugunning ichki chastotasi tinch holatda 60–100/min.
- **HP turlari:**
  - **sekin** — SA va AV tugunlar;
  - **tez** — bo'lmacha muskuli, Purkinye, qorincha muskuli.
- **Tirqishli birikmalar (gap junctions) orqali o'tish:** I_AB = (V_A − V_B)/R_AB.
  - Hujayra ichidagi tok qo'shni hujayra membranasi sig'imini zaryadsizlantiradi.
  - Hujayradan tashqaridagi tok unga teng va teskari yo'nalgan. **EKG mana shu hujayradan tashqari toklarning yig'indisi.**
  - O'tkazish tezligi ikki holatda oshadi: kiruvchi tok katta bo'lsa yoki bo'sag'a manfiyroq bo'lsa (Fig. 21-3).
- Bo'lmachalarda alohida o'tkazuvchi yo'llar bor-yo'qligi munozarali. Ular quyidagicha taklif qilingan:
  - **Baxman tutami** — bo'lmachalararo, chap bo'lmachaga boradi;
  - oldingi, o'rta va orqa internodal yo'llar.
  - ⚖️ Guyton internodal yo'llarni aniq tuzilma sifatida beradi. Taklif: "bo'lmachalarda tezroq o'tkazuvchi tolalar yo'nalishlari bor" (alohida izolyatsiyalangan tutam deyilmasin).

## 2. Asosiy ion toklari (Jadval 21-1)
- **I_Na** — Nav1.5 (*SCN5A*), qaytish potensiali +60 mV.
  - Yurakdagi eng katta tok: ~200 kanal/µm².
  - Bo'lmacha va qorincha muskulida, Purkinye tolalarida bor; **SA va AV tugunlarda yo'q**.
  - Faollashish 0,1–0,2 ms; inaktivatsiya yarim vaqti ~1 ms.
  - Plato davrida kichik "kechikkan" komponent (I_Na,late) qoladi.
  - PKA bilan fosforlanadi. TTX va mahalliy anestetiklar (lidokain) to'sadi.
- **I_Ca** — L-tip Cav1.2 (*CACNA1C*); kam miqdorda T-tip ham bor.
  - Faollashish ~1 ms; inaktivatsiya yarim vaqti 10–20 ms.
  - Tugunlarda 0-fazani hosil qiladi. Muskulda platoni uzaytiradi va SR dan Ca²⁺ chiqishini qo'zg'atadi (CICR).
  - Verapamil, diltiazem, nifedipin to'sadi.
- **I_K** (kechikkan to'g'rilovchi tok) ikki komponentdan iborat:
  - **I_Kr** — HERG + miRP1 (*KCNH2* + *KCNE2*), dofetilid to'sadi;
  - **I_Ks** — KvLQT1 + minK (*KCNQ1* + *KCNE1*).
  - Sekin (20–100 ms) faollashadi va inaktivatsiyalanmaydi. Shuning uchun yurak HP skelet muskulinikidan ~100 baravar uzun.
  - ⚠️ OCR jadvalida "KCNE7" deb chiqqan — to'g'risi *KCNE1*.
- **I_to** — Kv4.3 + KChIP2 (*KCND3*); A-tipga o'xshash tez inaktivatsiyalanuvchi tok, 1-faza.
- **I_K1** — Kir2.1/2.2, ichkariga to'g'rilovchi kanal; tinch potensialni ushlab turadi.
- **I_K,ACh** — GIRK (Kir3.1/3.4); ACh → M₂ → Gβγ orqali ochiladi. Tugunlarda kuchli.
- **K_ATP** — Kir6.x + SUR (oktamer); ATP kamayganda ochiladi. Glibenklamid to'sadi.
- **I_f ("g'alati" tok)** — HCN4.
  - Na⁺ va K⁺ o'tkazadi, qaytish potensiali ~−20 mV.
  - 3-faza oxirida **giperpolyarizatsiya bilan** sekin (~100 ms) faollashadi va inaktivatsiyalanmaydi.
  - SA va AV tugunlarda hamda Purkinye tolalarida bor.
- **Elektrogen tashuvchilar:** NCX1 (Na-Ca almashtirgich) va Na-K nasosi.

## 3. HP fazalari (Fig. 21-4)
- **0-faza — ko'tarilish:** faqat I_Ca bo'lsa sekin (tugunlar); I_Na + I_Ca bo'lsa tez.
- **1-faza — tez qisman repolyarizatsiya:** I_Na inaktivatsiyasi + I_to.
- **2-faza — plato:** I_Ca va I_Na,late kiruvchi toklari, NCX1; qorinchada uzun.
- **3-faza — repolyarizatsiya:** I_K.
- **4-faza — diastolik potensial:**
  - tugunlarda I_K, I_Ca va I_f o'zaro ta'siri pacemaker depolyarizatsiyasini beradi;
  - Purkinye tolalarida faqat I_f;
  - bo'lmacha va qorincha muskulida vaqtga bog'liq tok yo'q.
- V_m = Σ(G_i/G_m)·E_i. Qaysi o'tkazuvchanlik ustun bo'lsa, V_m o'sha ionning muvozanat potensialiga yaqinlashadi.

## 4. Pacemaker ierarxiyasi (Jadval 21-3, 21-4)
- **Eng tez pacemaker yurak ritmini belgilaydi.** Pacemaker o'zaro ta'siri ma'lum diastolik oraliqda bo'ladi: tugunlarda −70…−50 mV, Purkinye tolalarida −90…−65 mV.
- **SA tugun — birlamchi pacemaker:**
  - eng kichik soha; ichki chastotasi ~60/min va undan yuqori;
  - maksimal diastolik potensial −60…−70 mV;
  - pacemaker depolyarizatsiyasi: kamayayotgan I_K + oshayotgan I_Ca va I_f;
  - bo'sag'a ~−55 mV; I_Ca regenerativ bo'lib 0-fazani beradi.
  - ⚖️ Guyton SA tugunning ichki (denervatsiya qilingan) chastotasini 70–80/min deydi; ko'p manbalar ~100/min. Boron "~60 va undan yuqori" deydi. Taklif: "normal tinch ritm 60–100/min; vagus tonusi ichki chastotani pasaytirib turadi".
- **AV tugun — ikkilamchi pacemaker:** ~40/min; SA tugunga o'xshash xossalar va sekin o'tkazish.
- **Purkinye tolalari — uchlamchi pacemaker:**
  - ≤20/min; maksimal diastolik potensial ~−80 mV; faqat I_f, ishonchsiz;
  - lekin o'tkazishi eng tez.
  - ⚖️ Guyton: AV tugun 40–60, Purkinye 15–40/min. Taklif: AV 40–60, Purkinye 20–40.
- 🔢 **O'tkazish tezligi (Jadval 21-4):**

  | To'qima | Tezlik |
  |---|---|
  | SA tugun | 0,05 m/s |
  | Bo'lmacha yo'llari | 1 m/s |
  | AV tugun | 0,05 m/s |
  | His tutami | 1 m/s |
  | Purkinye tizimi | 4 m/s |
  | Qorincha muskuli | 1 m/s |

  - ⚖️ Guyton: bo'lmacha ~0,3 m/s; Purkinye 1,5–4 m/s; qorincha 0,3–0,5 m/s. Raqamlar farq qiladi. Taklif: "Purkinye tolalari eng tez (taxminan 2–4 m/s), tugunlar eng sekin (~0,05 m/s)".
- AV tugundagi kechikish bo'lmachalarga qorinchani to'ldirishga vaqt beradi.

## 5. Bo'lmacha va qorincha muskuli
- Tinch potensial ~−80 mV; pacemaker faolligi yo'q.
- Bo'lmacha muskulida I_Na, I_K, I_Ca bor. Bo'lmachalar o'ngdan chapga va pastga depolyarizatsiyalanadi (1-qadam).
- 🔢 **Qorinchaning faollashuvi ~100 ms davom etadi (Fig. 21-5):**
  1. qorinchalararo to'siq **chapdan o'ngga**;
  2. oldingi to'siq sohasi uchga tomon;
  3. endokarddan epikardga; uch chap qorincha asosidan oldin;
  4. uchdan asosga; eng oxirgisi — **chap qorincha asosining orqa qismi**;
  5. qorinchalar to'liq depolyarizatsiyalanadi.
- Qorincha muskulida I_f yo'q. Plato uzun, chunki toklar barqaror.
- **Refrakter davrlar:**
  - **effektiv refrakter davr** (nerv va skelet muskulidagi absolyut davrga teng) — I_Na va I_Ca inaktivatsiyasi sababli;
  - **nisbiy refrakter davr** — kichikroq HP chiqishi mumkin.
  - Ahamiyati: ektopik qisqarishlardan himoya va **tetanusning oldini olish**.

## 6. ACh va katexolaminlar ta'siri
- **Ritmni sekinlatishning uch yo'li (Fig. 21-6):**
  - 4-faza qiyaligini kamaytirish;
  - maksimal diastolik potensialni manfiyroq qilish;
  - bo'sag'ani musbatroq qilish.
- **ACh (vagus) uchala yo'lni ham ishlatadi:**
  - I_f ↓;
  - GIRK ochiladi (giperpolyarizatsiya);
  - I_Ca ↓ (qiyalik kamayadi, bo'sag'a musbatlashadi).
  - AV tugunda asosiy ta'siri — **o'tkazishni sekinlashtirish** (I_Ca ↓).
- **Katexolaminlar (β₁):**
  - I_f ↑ va I_Ca ↑ → 4-faza qiyaligi oshadi, bo'sag'a manfiylashadi;
  - maksimal diastolik potensial o'zgarmaydi; HP qisqaradi.
- **Inotrop ta'sir (4 sabab):**
  1. I_Ca ↑ → ko'proq CICR;
  2. RyR ning Ca²⁺ ga sezgirligi oshadi;
  3. SERCA faollashadi;
  4. SR zaxiralari ko'payadi.
- 🩺 **Box 21-1 — vagus manevrlari:**
  - bo'lmacha taxikardiyasi, titrashi yoki fibrillyatsiyasida qorincha ritmini AV tugun orqali sekinlatadi;
  - Valsalva manevridan keyingi bo'shashish → aorta baroretseptorlari → vagus;
  - uyqu arteriyasi sinusi massaji;
  - digitalis vagus tonusini oshiradi va simpatik tonusni kamaytiradi.

## 7. EKG
- **12 ta tarmoq:** 4 ta qo'l-oyoq elektrodi (o'ng oyoq — yerga ulash) va 6 ta ko'krak elektrodi.
  - 3 ta standart bipolyar tarmoq;
  - 3 ta kuchaytirilgan unipolyar tarmoq (aVR, aVL, aVF);
  - 6 ta prekordial tarmoq.
- **To'lqinlar:**
  - **P** — ikkala bo'lmacha depolyarizatsiyasi;
  - **QRS** — qorinchalar depolyarizatsiyasi;
  - **T** — qorinchalar repolyarizatsiyasi;
  - **U** (kam ko'rinadi) — ehtimol so'rg'ichsimon muskullar repolyarizatsiyasi.
  - Einthoven — 1924-yil Nobel mukofoti.
  - EKG SA tugun, AV tugun, His tutami, oyoqchalar va Purkinye tolalarini **to'g'ridan-to'g'ri ko'rsatmaydi** (Fig. 21-7).
- **Einthoven uchburchagi:** elektrodlar elkalar va chov sohasida turgandek ishlaydi (tana hajmiy o'tkazgich).
  - I: chap qo'l (+), o'ng qo'l (−) — 0°;
  - II: chap oyoq (+), o'ng qo'l (−) — +60°;
  - III: chap oyoq (+), chap qo'l (−) — +120°;
  - aVR −150°; aVL −30°; aVF +90°.
  - Natijada frontal tekislikda har 30° da bitta o'q.
- **Prekordial tarmoqlar (ko'ndalang tekislik):**
  - V1 — to'sh suyagidan o'ngda, IV qovurg'alararo;
  - V2 — to'shdan chapda, IV qovurg'alararo;
  - V4 — V o'mrov o'rta chizig'ida;
  - V3 — V2 va V4 o'rtasida;
  - V6 — V qovurg'alararo, qo'ltiq o'rta chizig'ida;
  - V5 — V4 va V6 o'rtasida.
  - ⚠️ OCR'da tarmoq raqamlari aralashgan ("V3: V o'mrov o'rta chizig'i" deb chiqqan). Standart joylashuv yuqoridagidek.
- Nazariy jihatdan vektorni aniqlash uchun 3 ta tarmoq yetadi, lekin 12 tarmoq klinikada qulay. Masalan, pastki infarkt II, III, aVF da ko'rinadi.
- **Ikki hujayrali model (Fig. 21-10):**
  - depolyarizatsiya **musbat elektrod tomon** yursa — musbat og'ish; uzoqlashsa — manfiy; perpendikulyar bo'lsa — izoelektrik;
  - T to'lqini musbat bo'lishi: **oxirida depolyarizatsiyalangan hujayralar birinchi repolyarizatsiyalanadi** (epikard HP qisqaroq).
- **Box 21-2 — EKG o'qish:**
  - 🔢 qog'oz: 1 mm = 0,1 mV va 0,04 s; katta katak 5 mm = 0,2 s; 5 katta katak = 1 s;
  - chastota = 60/RR (s) yoki 300/katta kataklar soni (300, 150, 100, 75, 60, 50);
  - PR — AV o'tkazish; QRS — qorinchalarda tarqalish; QT — qorincha HP davomiyligi (chastota oshganda qisqaradi);
  - 🔢 QRS ning normal o'qi **−30° dan +90° gacha**;
  - o'qni aniqlash: geometrik usul yoki ko'zdan kechirish usuli (izoelektrik tarmoqqa perpendikulyar va musbat tarmoq yo'nalishida).
  - Jadval 21-5 — 8 qadam: P to'lqinlari → P va QRS munosabati → pacemaker → chastota → QRS shakli → ST → o'q → ritm (II tarmoqda 20–30 s).
  - ⚖️ Guyton normal o'qni 59° (o'rtacha), normal oraliqni ~−30…+110° deb beradi (hozirgi qo'llanmalar: −30…+90°). Boron hozirgi klinik standartga mos.

## 8. 🩺 Box 21-3 — miokard infarkti
- **Ketma-ket o'zgarishlar:**
  1. T to'lqini cho'qqilashadi, so'ng inversiyalanadi — qaytar, infarktga xos emas;
  2. **ST elevatsiyasi** — shikastlangan epikard hujayralari tinch holatda depolyarizatsiyalangan, lekin bog'langan.
     - Ikki hujayrali model: shikastlangan hujayraning tinch potensiali musbatroq, platosi bir xil. Aslida TP va PR qismlari pasayadi, ST esa nisbatan "ko'tarilgan" ko'rinadi (Fig. 21-13).
     - Koronar spazmda ham bo'ladi;
  3. stenokardiyada — ST depressiyasi va T inversiyasi;
  4. hujayra o'limida **chuqur Q tishlari** — "elektr jim" soha, vektor undan uzoqqa qaraydi.
- **Joylashuvi:**
  - pastki infarkt — II, III, aVF;
  - oldingi infarkt — V1–V6.
- Q tishsiz infarktlar (faqat T inversiyasi va ST depressiyasi) "to'liqsiz" hisoblanadi: qayta hodisa xavfi yuqori, faol davolanadi.

## 9. Aritmiyalar
- **Normal aritmiyalar:**
  - **sinus taxikardiyasi** — qo'rquv, mashq; kamdan-kam gipertireoz;
  - **sinus (nafas) aritmiyasi** — nafas olishda tezlashadi, chiqarishda sekinlashadi. 🩺 Uning yo'qolishi avtonom disfunksiya (diabet) belgisi.
- Ikki asosiy mexanizm: **o'tkazish buzilishi** va **avtomatizm buzilishi**.
- **O'tkazish bloklari:**
  - **I daraja AV blok** — PR uzaygan, hamma impuls o'tadi;
  - **II daraja, Mobits I (Venkebax)** — PR asta uzayib, bitta QRS tushib qoladi (ko'pincha har 3–4-zarbda);
  - **II daraja, Mobits II** — PR doimiy, ba'zi QRS tushib qoladi (masalan 2:1);
  - **chastotaga bog'liq blok va tutam oyoqchasi bloki** — QRS keng.
    - O'ng oyoqcha bloki V1–V2 da, chap oyoqcha bloki V5–V6 da yaxshi ko'rinadi;
  - **III daraja (to'liq) blok** — AV dissotsiatsiya: P lar muntazam, QRS siyrak va P ga bog'liq emas.
    - 🩺 Shoshilinch holat; sun'iy pacemaker qo'yiladi.
    - ⚠️ Boron QRS ni "notekis oraliqda" deydi. Odatda qochish ritmi **muntazam, lekin sekin** bo'ladi. Taklif: "QRS siyrak, muntazam va P bilan bog'lanmagan".
- **Qayta kirish (re-entry) uchun 3 shart:**
  1. yopiq o'tkazish halqasi;
  2. bir tomonlama blok;
  3. halqa bo'ylab yetarlicha sekin o'tkazish.
  - Bir tomonlama blok mexanizmi: "ko'p sog' hujayra → oz hujayra" yo'nalishida tok yetadi, teskari yo'nalishda yetmaydi (Fig. 21-15).
  - Bo'lmacha va qorincha taxikardiyasi hamda fibrillyatsiyasining asosiy sababi.
- **WPW sindromi:**
  - **Kent tutami** — muskul hujayralaridan iborat qo'shimcha yo'l;
  - PR qisqa, **delta to'lqini**, QRS keng;
  - ≥50% bemorda kamida bir marta supraventrikulyar taxikardiya: PSVT (>150/min) yoki bo'lmacha fibrillyatsiyasi;
  - antidrom yo'nalishda QRS keng va g'alati shaklda bo'ladi.
  - ⚖️ Boron qo'shimcha yo'lni "qorinchalararo to'siqqa" boradi deydi. Aslida u AV halqaning istalgan joyida bo'lishi mumkin. Taklif: "bo'lmacha va qorinchani AV tugunni chetlab bog'laydi".
- **Fibrillyatsiya:**
  - **bo'lmacha fibrillyatsiyasi** — keksalarda ko'p; minutiga ≤500 impuls; P to'lqinlari yo'q, QRS notekis. Ritm konversiya qilinadi yoki AV o'tkazish sekinlatiladi (digitalis, β-blokator, Ca²⁺ blokator). Bo'lmacha faqat "yordamchi nasos" bo'lgani uchun ko'p bemor sezmaydi;
  - **qorincha fibrillyatsiyasi** — hayot uchun xavfli, yurak chiqishi bo'lmaydi.
- **Avtomatizm buzilishi:**
  - **Erta keyingi depolyarizatsiya (EAD):**
    - HP uzayganda I_Na inaktiv qoladi, I_Ca esa tiklanib sekin depolyarizatsiya beradi → ekstrasistola;
    - 🩺 xinidin va boshqa antiaritmiklar EAD chaqirishi mumkin.
  - 🔢 **Qorincha taxikardiyasi:** ketma-ket ≥3 qorincha ekstrasistolasi; chastota 120–150/min va undan yuqori; fibrillyatsiyaga o'tishi mumkin.
  - **Uzun QT sindromi:**
    - "torsades de pointes" (QRS lar izoliniya atrofida "buraladi");
    - tug'ma — Na⁺ yoki K⁺ kanal mutatsiyalari;
    - orttirilgan (ko'proq uchraydi) — gipokaliyemiya, gipokalsiyemiya, antiaritmiklar, trisiklik antidepressantlar, ba'zi antigistaminlar + eritromitsin.
  - **Ca²⁺ ortiqchaligi** (digitalis zaharlanishi, shikast):
    - SR o'z-o'zidan Ca²⁺ chiqaradi → Ca²⁺ bilan faollashuvchi kation kanali + NCX → **I_ti** → kechikkan keyingi depolyarizatsiya (DAD).
  - **Ishemiya:** ATP ↓ → K_ATP ochiladi → qo'zg'aluvchanlik va o'tkazish pasayadi.
  - **Elektromexanik dissotsiatsiya:** EKG bor, lekin nasos ishlamaydi (masalan perikard tamponadasi). Hozir "pulssiz elektr faollik" (PEA) deyiladi.

## Netter/Costanzo bilan solishtiruv
- ✅ Ion toklari va fazalar, I_f mexanizmi, ACh/NA ta'siri, Einthoven uchburchagi va tarmoq burchaklari — mos.
- ⚖️ Pacemaker chastotalari (SA ~60+ yoki 70–80; Purkinye ≤20 yoki 15–40).
- ⚖️ O'tkazish tezliklari jadvali boshqa kitoblardan farq qiladi.
- ⚖️ Internodal yo'llar munozarali.
- ⚖️ WPW qo'shimcha yo'lining joylashuvi.
- ⚖️ Normal QRS o'qi.
- ⚠️ To'liq blokda QRS "notekis" emas, odatda muntazam.
- ⚠️ OCR xatolari: *KCNE1*; prekordial tarmoq tartibi.
- Boron qo'shimchalari: toklarning molekulyar asosi (genlar jadvali), ikki hujayrali EKG modeli, ST elevatsiyasi mexanizmi, bir tomonlama blok mexanizmi.

## Rasm g'oyalari
1. Yurak o'tkazuvchi tizimi (SA, Baxman tutami, internodal yo'llar, AV, His, oyoqchalar, fassikulalar, Purkinye).
2. Turli sohalardagi HP shakllari vaqt shkalasi bilan (SA, bo'lmacha, AV, Purkinye, qorincha).
3. Tirqishli birikmalar orqali elektrotonik tarqalish va bo'sag'a (Fig. 21-3 g'oyasi).
4. SA tugun va qorincha HP fazalari ostida asosiy toklar (I_Na, I_Ca, I_K, I_f) — 2 panel.
5. Ion kanallari jadval-infografikasi (tok → kanal → gen → bloklovchi dori).
6. Pacemaker ierarxiyasi va o'tkazish tezliklari (rangli shkala bilan).
7. Qorinchalar depolyarizatsiyasi ketma-ketligi (6 kichik sxema).
8. Ritmni sekinlatishning uch yo'li (qiyalik, maksimal diastolik potensial, bo'sag'a).
9. EKG tishlari, intervallar va segmentlar (P, PR, QRS, ST, T, QT, U).
10. Einthoven uchburchagi va 30° li o'qlar doirasi (I, II, III, aVR, aVL, aVF).
11. Prekordial elektrodlar joylashuvi (V1–V6) va ko'ndalang tekislik.
12. Ikki hujayrali model: vektor yo'nalishi va og'ish belgisi (3 holat).
13. EKG o'qini aniqlash (geometrik va izoelektrik usul).
14. Infarkt EKG evolyutsiyasi (T cho'qqisi → ST elevatsiyasi → Q tishi) + ST elevatsiyasi mexanizmi.
15. AV bloklar (I, Mobits I, Mobits II, III) va WPW delta to'lqini — EKG chiziqlari.
16. Qayta kirish halqasi (bir tomonlama blok bilan, 5 qadam).
17. EAD va DAD mexanizmlari (HP egri chizig'ida).
