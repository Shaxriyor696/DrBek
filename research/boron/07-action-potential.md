# Boron 7 — Qo'zg'aluvchanlik va harakat potensiali (ilova: ch05 harakat potensiali, ch46 nerv tolalari)

Manba: b07.txt, [PDF 185–216]. Muallif: E. Moczydlowski. Eslatmalar o'z so'zlarim bilan.

## 1. Harakat potensialining (HP) xossalari
- **Ta'rif:** bo'sag'adan oshgan depolyarizatsiya "hammasi yoki hech narsa" tamoyili bo'yicha HP ni qo'zg'atadi.
  - 🔢 Cho'qqi tinch potensialdan ~100 mV yuqori, +10…+40 mV atrofida.
  - Bosqichlari: depolyarizatsiya → overshoot (0 dan yuqori qism) → repolyarizatsiya → ko'p hujayralarda keyingi giperpolyarizatsiya.
  - Optogenetika: kanalrodopsinlar bilan HP ni yorug'lik orqali qo'zg'atish mumkin.
- **Shakli to'qimaga qarab farq qiladi:** kalmar aksoni, quyon Ranvye bo'g'ini, skelet muskuli, yurak bo'lmasi. Endotelin yurak bo'lmasi HP ini qisqartiradi.
- **Graduallashgan (elektrotonik) javob va HP farqi:**
  - Elektrotonik javob kuchga proporsional va masofa bilan eksponensial so'nadi (elektrotonik o'tkazuvchanlik).
  - HP o'zgarmas amplituda bilan o'zgarmas tezlikda tarqaladi.
  - 🔢 Tezlik **~130 m/s gacha**. ⚖️ Guyton ~120 m/s deydi — ikkalasi ham "~100–130 m/s" doirasida.
  - Giperpolyarizatsiya hech qachon HP qo'zg'atmaydi.
- **Kuch–davomiylik egri chizig'i:** kerakli zaryad = kuch × vaqt. Minimal kuch (reobaza) va minimal vaqt asimptotalari bor.
- **HP lar summatsiyalanmaydi.**
- **Refrakter davrlar:**
  - **Absolyut** — Na⁺ kanallari inaktivatsiyasi (h) tufayli; har qanday kuchli stimul ham yangi HP bermaydi.
  - **Nisbiy** — kechikkan K⁺ o'tkazuvchanligi (n) tufayli kuchliroq stimul kerak.
  - Refrakter davrlar maksimal razryad chastotasini belgilaydi.

## 2. Hodgkin–Huxley tahlili
- Hodgkin va Huxley 1963-yil Nobel mukofotini olgan. Kalmar gigant aksoni diametri 500–1000 µm.
- 🔢 Tinch holatda P_K : P_Na ≈ 14:1 (−60 mV). Cho'qqida nisbat vaqtincha teskari bo'ladi.
- **Farmakologik ajratish:**
  - TEA (mM) K⁺ tokini to'sadi → Na⁺ toki qoladi.
  - TTX yoki STX (nM) Na⁺ tokini to'sadi → K⁺ toki qoladi.
  - Ikkalasi ham kanalning tashqi og'zini berkitadi.
- **Toklarning xususiyatlari:**
  - **Na⁺ toki:** tez faollashadi, keyin inaktivatsiyalanadi. Peak I-V egri chizig'ida "manfiy qarshilik" sohasi bor.
  - **K⁺ toki:** sigmasimon kechikish bilan faollashadi va saqlanib turadi — "kechikkan to'g'rilovchi".
- **Mikroskopik asos:**
  - Ochiq kanal I-V bog'liqligi chiziqli: i = g(Vm − E).
  - Ochilish ehtimoli Boltzmann sigmasimon egri chizig'i bo'yicha o'zgaradi.
  - Makroskopik tok I = N·Pₒ·i.
- **H-H parametrlari:**
  - n⁴ — K⁺ kanalida 4 "zarracha" (4 subbirlik darvozasi);
  - m³h — Na⁺ kanali: 3 ta faollashuv + 1 ta inaktivatsiya zarrachasi.
  - Model HP shakli, bo'sag'a va refrakterlikni bashorat qiladi.
  - **Bo'sag'a** — Na⁺ toki o'z-o'zini kuchaytira boshlaydigan nuqta; unga qarshi K⁺ va Cl⁻ toklari hamda kabel bo'ylab tok yo'qotilishi ta'sir qiladi.
  - **Darvoza toki** (Armstrong va Bezanilla, 1973) zaryadli sensor harakatini tasdiqlagan.

## 3. Kuchlanishga bog'liq kanallar
- **VGL superoilasi:** 143 inson kanali.
- **Kanallarni topish tarixi:**
  - Na⁺ kanali elektr ilonidan ajratilgan (Agnew, 1978; α ~200 kDa); Numa 1984-yilda klonlagan.
  - K⁺ kanali Drosophila "Shaker" mutantlaridan klonlangan (1987).
- **Tuzilishi:**
  - S1–S4 — kuchlanish sensori. S4 da har 3-qoldiq Arg yoki Lys; depolyarizatsiyada tashqariga suriladi → S6 egilib teshik ochiladi.
  - S5-P-S6 — teshik; P-halqada selektivlik filtri va toksin bog'lanish joylari bor.
  - KcsA kristall tuzilishi (MacKinnon, 2003-yil Nobel mukofoti); Kv1.2 (2005).
  - Na⁺ va Ca²⁺ kanallari — 4 domenli psevdotetramer; K⁺ kanallari — haqiqiy tetramer.
- **Na⁺ kanallari:**
  - 🔢 P_Na/P_K = 11–20; Ca²⁺ ni deyarli o'tkazmaydi.
  - 🩺 **Tashqi Ca²⁺ ta'siri (Fig. 7-13):**
    - [Ca²⁺]ₒ ↑ → aktivatsiya musbatroq kuchlanishga suriladi → qo'zg'aluvchanlik ↓ → muskul zaifligi (giperparatireoz).
    - [Ca²⁺]ₒ ↓ → bo'sag'a pasayadi → giperqo'zg'aluvchanlik va muskul uchishi, tetaniya (gipoparatireoz).
  - 🔢 **10 ta gen (Jadval 7-1):**
    - Nav1.1, 1.2, 1.3, 1.6 — MNS;
    - Nav1.4 — skelet muskuli;
    - Nav1.5 — yurak (TTX ga chidamli);
    - Nav1.7, 1.8, 1.9 — nosiseptorlar (1.8 va 1.9 TTX ga chidamli);
    - Nax — aylanma qorinchalar atrofi a'zolarida Na⁺ sensori.
  - **Toksinlar:**
    - TTX — baliq (fugu), bakteriyalar; STX — "qizil to'lqin" dinoflagellyatlari, chig'anoqlardan falajlovchi zaharlanish. O'lim nafas falajidan bo'ladi; sun'iy nafas qutqaradi.
    - μ-konotoksin.
    - Faollashtiruvchilar: batraxotoksin, veratridin, akonitin, piretrinlar, brevetoksin, chayon toksinlari.
  - **Mahalliy anesteziklar:**
    - Kokain (Koller va Freud), prokain, lidokain, tetrakain.
    - **Foydalanishga bog'liq (use-dependent) blokada:** kanal qancha ko'p ochilsa, shuncha kuchli to'siladi.
  - 🩺 **Box 7-1 — Na⁺ kanalopatiyalari:**
    - Nav1.4: giperkaliemik davriy falaj; paramiotoniya (sovuqda kuchayadi);
    - Nav1.5: LQT3 (ΔKPQ deletsiyasi);
    - Nav1.1: GEFS+;
    - Nav1.2: chaqaloqlar epileptik ensefalopatiyasi;
    - Nav1.7: eritromelalgiya, PEPD (kuchli og'riq) yoki **og'riqni umuman sezmaslik** (nonsens mutatsiya) → yangi og'riq dorilari uchun nishon.
- **Ca²⁺ kanallari:**
  - 🔢 [Ca²⁺]ₒ ~1,2 mM, [Ca²⁺]ᵢ ~10⁻⁷ M. Ca²⁺ ni Na⁺ dan ~1000 barobar ko'p o'tkazadi. Ko'p ionli o'tkazuvchanlik: teshikda bir vaqtda 2 ta Ca²⁺ bo'lishi kerak.
  - Sekin ochiladi → yurak, silliq muskul va bez hujayralarida uzun HP.
  - Qo'zg'alish–qisqarish (skelet: DHPR–RyR mexanik bog'lanish; yurak: CICR) va qo'zg'alish–sekretsiya bog'lanishi.
  - 🔢 **10 gen (Jadval 7-2):**
    - **L-tip** (Cav1.1–1.4): uzoq ochiq, yuqori bo'sag'a (>−30 mV), DHP ga sezgir; 18–25 pS.
    - **T-tip** (Cav3.1–3.3): o'tkinchi, past bo'sag'a (<−30 mV), sinus tuguni va takroriy razryadlar; 8 pS.
    - **N-tip** (Cav2.2): ω-konotoksin GVIA to'sadi; neyromediator chiqarilishi.
    - **P/Q-tip** (Cav2.1): ω-agatoksin IVA to'sadi; Purkinje hujayralari.
    - **R-tip** (Cav2.3).
  - 🩺 **Ca²⁺ kanal blokatorlari:** DHP lar (nitrendipin; Bay K8644 esa agonist), verapamil, diltiazem — stenokardiya, gipertoniya, aritmiyalarda.
  - 🩺 **Box 7-2:**
    - Cav1.2: Timothy sindromi (LQT8 — sindaktiliya, autizm), Brugada sindromining bir turi;
    - Cav1.4: X-ga bog'liq tug'ma tungi ko'rlik;
    - Cav3.2: epilepsiyalar;
    - Cav2.1: epizodik ataksiya 2-tip, spinoserebellyar ataksiya 6-tip, oilaviy gemiplegik migren.
- **K⁺ kanallari:**
  - Eng xilma-xil oila. Vazifalari: tinch potensial, HP chastotasi va HP ni tugatish.
  - Kv tez ochilsa HP qisqa bo'ladi (nerv, muskul); sekin ochilsa uzun bo'ladi (yurak).
  - Inaktivatsiya: Kv1.1 deyarli inaktivatsiyalanmaydi; Kv1.4 <1 s da to'liq inaktivatsiyalanadi.
  - **N-tip inaktivatsiya** — "shar va zanjir" mexanizmi (~20 aminokislotali N-uch teshikni yopadi).
  - A-tip tok past chastotali razryadni ta'minlaydi.
  - Boshqa turlar: Kir (ichkariga to'g'rilovchi), K_ATP, BK, SK, K2P.
  - 🩺 **Box 7-3 — uzun QT sindromlari:**
    - LQT1: KCNQ1/KvLQT1 (I_Ks);
    - LQT2: KCNH2/HERG (I_Kr);
    - LQT5: minK;
    - LQT6: MiRP1;
    - LQT7: Kir2.1 (Andersen sindromi);
    - LQT13: GIRK4.
    - **Orttirilgan uzun QT:** HERG ni ko'p dorilar to'sadi (terfenadin, sertindol, sizaprid). Shuning uchun barcha yangi dorilar HERG ga tekshiriladi.

## 4. Kabel xossalari va miyelin
- 🔢 **Uzunlik doimiysi** λ = √(rm/ri) ∝ √(radius). Masofa λ da potensial 37% gacha so'nadi.
  - Kalmar aksoni (~1 mm): λ ≈ 13 mm. Sutemizuvchi tolasi (~1 µm): λ ≈ 0,2 mm.
- **Vaqt doimiysi** τ = Rm·Cm. τ qancha qisqa bo'lsa, qo'shni soha shuncha tez bo'sag'aga yetadi.
  - Tezlik λ ga to'g'ri, τ ga teskari proporsional.
- 🔢 **Miyelin:**
  - Qalinligi tola diametrining 20–40%i, 300 gacha membrana qavati. Hosil qiluvchi hujayralar: Shvann hujayralari (periferiya) va oligodendrotsitlar (MNS).
  - Qarshilik 300 barobar oshadi, sig'im 1/300 ga kamayadi → **λ oshadi**, sig'im zaryadlanishi tezlashadi.
  - ✅ Netter'dagi "miyelin vaqt va uzunlik doimiylariga ta'siri" ⚠️ — Costanzo va Boron mos: miyelin rm ni oshirib λ ni uzaytiradi, cm ni kamaytirib zaryadlanishni tezlashtiradi.
  - Ranvye bo'g'inlari ~1 µm uzunlikda; ular orasidagi masofa 0,2–2 mm. Bo'g'inlarda Na⁺ kanallari zich, K⁺ kanallari bo'g'in yonidagi sohada.
  - **Sakrab o'tkazish** (saltatory) — 130 m/s gacha; ionlar faqat bo'g'inlarda oqadi → Na-K nasosi uchun energiya tejaladi.
  - 🔢 **Tezlik va diametr:**
    - Miyelinsiz tolada tezlik √diametr ga proporsional.
    - Miyelinli tolada chiziqli: **har 1 µm uchun ~6 m/s**. 4 µm miyelinli tola tezligi 500 µm kalmar aksoni tezligiga teng.
    - <1 µm tolalarda miyelin foyda bermaydi (shuning uchun C tolalar miyelinsiz).
  - 🩺 Tarqoq skleroz — MNS da autoimmun demiyelinizatsiya.

## Netter/Costanzo bilan solishtiruv
- ✅ Miyelin va kabel doimiylari masalasi hal (yuqorida).
- ⚖️ HP tezligi 120 yoki 130 m/s; diametr bo'yicha "6 m/s/µm" (Guyton'da 4,5–6) — taklif "~6 m/s har 1 µm".
- 🩺 Kanalopatiyalar jadvali (Na⁺, Ca²⁺, K⁺) ch05 da klinik quticha sifatida — Boron'dan.
- ⚖️ Gipokalsiemiya → giperqo'zg'aluvchanlik mexanizmi: Boron "Na⁺ kanali aktivatsiyasining surilishi" (sirt zaryadi) deydi; Guyton "membrananing Na⁺ ga o'tkazuvchanligi ortadi" deydi. Ikkalasi mos, Boron aniqroq.

## Rasm g'oyalari
1. Tipik HP: bosqichlar, bo'sag'a, overshoot, keyingi giperpolyarizatsiya + absolyut va nisbiy refrakter davrlar.
2. HP vaqtida g_Na va g_K o'zgarishi (H-H grafigi, o'zimiz chizamiz).
3. Kuch–davomiylik egri chizig'i (reobaza, xronaksiya).
4. Kuchlanishga bog'liq Na⁺ kanali holatlari: yopiq → ochiq → inaktivatsiya (darvozalar sxemasi).
5. Kv kanali tuzilishi: S1–S6, S4 sensori, P-halqa; Na⁺/Ca²⁺ kanallarining 4 domeni.
6. Elektrotonik so'nish va HP tarqalishi (masofa bo'yicha grafik).
7. Miyelinsiz va miyelinli akson: mahalliy tok halqalari va sakrab o'tkazish.
8. Kanalopatiyalar infografikasi (Na⁺, Ca²⁺, K⁺ kanallari va kasalliklar).
