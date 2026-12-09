# Boron 6 — Hujayra membranasi elektrofiziologiyasi (ilova: ch05 membrana potensiallari)

Manba: b06.txt, [PDF 153–180]. Muallif: E. Moczydlowski. Eslatmalar o'z so'zlarim bilan.

## 1. Asoslar
- **Galvani (1700-yillar oxiri):** baqa oyog'i bilan "hayvon elektri"ni kashf qilgan.
- **Membranada tok tashuvchilar:** ionlar (Ca²⁺, Na⁺, K⁺, Cl⁻, HCO₃⁻). Tok uch xil oqsil orqali o'tadi: kanallar, elektrogen tashuvchilar, elektrogen nasoslar.
- 🔢 **Nega ion lipiddan o'tolmaydi:**
  - Suvning dielektrik doimiysi ~80, lipidniki ~2 (40 barobar farq).
  - Na⁺ ni lipidga o'tkazish uchun ~36 kkal/mol kerak — issiqlik energiyasidan 60 barobar ko'p.
  - Shuning uchun suvli teshik (kanal) zarur.
- **O'lchash usullari:** mikroelektrod, kuchlanishga sezgir bo'yoqlar, GFP asosidagi sensorlar (2008-yil Nobel mukofoti).
- 🔢 **Tinch potensiallar:**
  - skelet muskuli ~−90 mV;
  - neyronlar va yurak −60…−90 mV;
  - silliq muskul ~−55 mV;
  - eritrotsit ~−9 mV;
  - ba'zi bakteriya va o'simliklar −200 mV gacha.
  - ✅ Netter'dagi tinchlik potensiali ⚠️ (Costanzo hal qilgan edi: neyron −70, muskul −90) — Boron bilan mos.
- 🔢 **Elektr maydoni:** 0,1 V / 4 nm ≈ **250 000 V/sm** — kuchlanish kichik, lekin maydon juda katta.

## 2. Potensial manbai
- **Nasos bevosita manba emas:**
  - Kalmar aksonida (−60 mV) Na-K nasosi to'silganda potensial atigi 1,4 mV o'zgaradi.
  - Asosiy energiya ion gradiyentlarida saqlanadi; nasos faqat gradiyentlarni yaratadi.
- 🔢 **Hodgkin–Horowicz tajribasi (baqa muskuli):**
  - Vm ≈ −94 mV.
  - [K⁺]ₒ >10 mM da Vm log[K⁺]ₒ ga chiziqli bog'liq: 10 barobar o'zgarishda 58 mV (20°C).
  - Past [K⁺]ₒ da egri chiziq Na⁺ o'tkazuvchanligi tufayli chiziqdan chetlashadi.
- **Tekis lipid bilayer tajribasi:** 4 mM va 155 mM KCl + K⁺ kanali → −92,4 mV. Bu "diffuziya potensiali" va Nernst potensialiga teng.
- 🔢 **Jadval 6-1 (37°C):**
  - skelet muskulida E_K ≈ −95, E_Na ≈ +67, E_Ca ≈ +123 mV;
  - E_Cl muskulda Vm dan ~9 mV manfiyroq; boshqa hujayralarda Vm dan biroz musbat.
  - Umumiy diapazon: K⁺ uchun −100 dan Ca²⁺ uchun +100 mV gacha.
- 🩺 Gipo- va giperkaliemiya qo'zg'aluvchan hujayralar potensialini o'zgartiradi → nevrologik va yurak buzilishlari.

## 3. GHK tenglamalari va ekvivalent sxema
- **GHK tok tenglamasi** (doimiy maydon, mustaqillik, bir jinsli membrana, doimiy P):
  - Bitta ion uchun tok-kuchlanish (I-V) bog'liqligini beradi. Teskari potensial (Vrev) = Eₓ.
  - Ishora qoidasi: ichkariga kation oqimi = manfiy (kiruvchi) tok. Cl⁻ ning ichkariga kirishi esa chiquvchi tok hisoblanadi.
- **GHK kuchlanish tenglamasi:** Vm = (RT/F) ln[(P_K[K]ₒ + P_Na[Na]ₒ + P_Cl[Cl]ᵢ)/(P_K[K]ᵢ + P_Na[Na]ᵢ + P_Cl[Cl]ₒ)].
  - Vm eng ko'p o'tuvchi ion konsentratsiyasiga yaqin bo'ladi.
  - α = P_Na/P_K: skelet muskulida ~0,01.
  - 🩺 Gipokaliemiyada (<3,5 mM) yurakdagi TWIK-1 (K2P) kanalining α si oshadi → depolyarizatsiya → aritmiya, to'satdan o'lim.
  - Skelet muskulida Cl⁻ o'tkazuvchanligi yuqori, shuning uchun E_Cl ≈ Vm.
- **Ekvivalent sxema:**
  - Har bir ion = batareya (Eₓ) + o'zgaruvchan qarshilik (Gₓ); hammasi parallel ulangan, ular bilan parallel kondensator.
  - Vm = Σ (Gₓ/Gm)·Eₓ — o'tkazuvchanlik ulushlari bilan tortilgan o'rtacha.
- 🔢 **Membrana sig'imi:**
  - ~1 µF/sm². Undan qalinlik (ε=5) ~4,4 nm hisoblanadi.
  - 10 µm hujayra −61,5 mV ga zaryadlanishi uchun K⁺ ning atigi **0,004%** ini yo'qotadi — potensial juda oz zaryad ajralishi bilan ushlanadi.
- **Ionli tok:** Iₓ = Gₓ(Vm − Eₓ) (Om qonuni; "harakatlantiruvchi kuch").
  - −80 mV da harakatlantiruvchi kuch Ca²⁺ uchun eng katta, keyin Na⁺; K⁺ uchun kichik va chiquvchi.
- **Sig'im toki:** faqat Vm o'zgarayotganda oqadi. Vaqt doimiysi τ = RC (37% gacha kamayish vaqti).

## 4. Kuchlanish qisqichi va patch-clamp
- **Kuchlanish qisqichi (voltage clamp):**
  - Kuchlanish o'zgarmas ushlanadi va o'lchangan tok Gₓ ni bevosita ko'rsatadi. Ikki elektrodli usul Xenopus oositida qo'llanadi.
  - Giperpolyarizatsiyada faqat sig'im toki oqadi.
  - Depolyarizatsiyada vaqtga bog'liq kiruvchi Na⁺ toki paydo bo'ladi (sig'im tokini ayirib ajratiladi).
- **Patch-clamp (Neher va Sakmann, 1991-yil Nobel mukofoti):**
  - Mikropipetka diametri ~1 µm, yuqori qarshilikli zich kontakt.
  - 4 konfiguratsiya: hujayraga yopishgan, butun hujayra, ichi tashqarida, tashqisi tashqarida.
- 🔢 **Yagona kanal:**
  - To'g'ri burchakli tok sakrashlari; tetrodotoksin (TTX) Na⁺ kanallarini to'sadi.
  - O'tkazuvchanlik g = 1–500 pS.
  - 100 mV da 10⁶–10⁸ ion/s. Solishtirish uchun: nasoslar ~500/s, eng tez tashuvchilar ~50 000/s.
  - **Ochilish ehtimoli tasodifiy (probabilistik):** Iₘ = N·i·Pₒ. Kanal zichligi 1–1000 / µm².

## 5. Kanallar molekulyar fiziologiyasi
- **Tasniflash mezonlari:**
  - elektrofiziologiya (selektivlik, kuchlanishga bog'liqlik, kinetika);
  - farmakologiya: μ-konotoksin (muskulning Na⁺ kanali); ω-konotoksin (Ca²⁺) → **zikonotid** (neyropatik og'riq);
  - fiziologik ligandlar: nikotinik AChR — "Cys-halqali" pentamer oilasi;
  - hujayra ichi messenjerlari: Ca²⁺ faollashtiradigan K⁺ va Cl⁻ kanallari, cGMP.
  - 🔢 Ketma-ketlik bo'yicha: ≥20 oila, ≥263 inson geni.
- **Tuzilishi:** markaziy teshik atrofida 3–6 subbirlik "rozetka" bo'lib joylashadi.
  - Na⁺ va Ca²⁺ kanallarida esa bitta polipeptidning 4 domeni bor (psevdo-oligomer).
- 🔢 **Tirqishli birikmalar:**
  - Teshikning eng tor joyi ~1,4 nm; ≤1 kDa moddalar o'tadi (Ca²⁺, glyukoza, cAMP, IP₃, ATP).
  - Kattalardagi skelet muskuli va eritrotsitlarda yo'q.
  - Konnekson = 6 konneksin (har biri 4 TM, 26–62 kDa). Ikki konnekson tirqishni (~4 nm) bog'laydi; kanal uzunligi 15,5 nm.
  - Ca²⁺ ↑, pH ↓, fosforillanish va transjunksional kuchlanish ularni yopadi.
  - 🩺 **Box 6-1:**
    - Cx26 mutatsiyasi tug'ma karlikning yarmidan ko'pini beradi;
    - Cx32 (GJB1, X-xromosoma) — Charcot–Marie–Tooth (Shvann hujayra miyelini);
    - Cx43 — kraniofasial va suyak nuqsonlari;
    - Cx46 va Cx50 — tug'ma katarakta.
    - Inson genomida 21 konneksin geni bor.
- **K⁺ kanallari** (eng katta oila; teshik P-halqa bilan hosil bo'ladi):
  - Kv — 6 TM (S1–S6);
  - SK/IK — Ca²⁺ faollashtiradi;
  - BK — qo'shimcha S0 segmenti bor;
  - Kir — 2 TM (ichkariga to'g'rilovchi);
  - K2P — tandem tuzilish, psevdotetramer.
- **HCN** (yurak va neyronlarda pacemaker), **CNG** (ko'rish, hid bilish), **TRP** (TRPV1 — kapsaitsin va og'riq; TRPM8 — mentol va sovuq), **TPCN** (NAADP).
- **Navlar:** 10 gen, 4 domen × S1–S6 + β subbirliklar.
- **Boshqa oilalar** (Fig. 6-20): Cav, CatSper, Hv1, ligand bilan ochiladigan kanallar (Cys-halqa), glutamat, P2X, ENaC, CFTR, ClC, CaCC, IP₃R, RyR, Orai (STIM1 bilan zahira boshqaradigan Ca²⁺ kirishi).

## Netter/Costanzo bilan solishtiruv
- ✅ Tinchlik potensiallari va Nernst koeffitsienti (61,5 mV, 37°C) mos.
- Boron qo'shimchalari: patch-clamp, kanallar oilalari va kanalopatiyalar (konneksinlar) — ch05 da qisqa "kanalopatiya" qutichasi uchun yaxshi.
- ⚖️ Ba'zi darsliklar (Guyton) neyron tinchlik potensialini −90 mV deb beradi; Boron −60…−90 diapazonini beradi. Taklif: neyron −70, skelet muskuli −90 (Costanzo bilan bir xil).

## Rasm g'oyalari
1. Tinchlik potensiali va [K⁺]ₒ grafigi (Nernst to'g'ri chizig'i va real egri chiziq; α = 0,01).
2. Membrananing ekvivalent elektr sxemasi (batareyalar + qarshiliklar + kondensator).
3. Ionlar uchun harakatlantiruvchi kuchlar diagrammasi (Eₓ chiziqlari va Vm = −80 mV, strelkalar bilan).
4. Patch-clamp konfiguratsiyalari (4 ta, soddalashtirilgan).
5. Yagona kanal yozuvi: to'g'ri burchakli tok sakrashlari va ularning o'rtachasi (makroskopik tok).
6. Tirqishli birikma: konnekson va konneksin tuzilishi.
