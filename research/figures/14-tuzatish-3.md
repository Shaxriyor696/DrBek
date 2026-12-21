# 14-mavzu rasmlari — 3-tuzatish (faqat haqiqatan tuzatilishi kerak bo'lganlar)

127 ta yangi rasmdan **63 tasi tayyor** va ilovaga qo'yildi: 18 tasi to'g'ridan-to'g'ri, 19 tasi kosmetik kamchilik bilan qabul qilindi, 1 tasi (r-ch79-02) Codex'da qayta chizilib qabul qilindi, 25 tasini Claude o'zi tuzatdi (ortiqcha matn o'chirildi, eski alifbo almashtirildi, steroid halqalari to'g'rilandi va h.k.). Ularni GPT'ga bermang.

| GPT'ga beriladi | Soni | Nima qilish kerak |
|---|---|---|
| A. Kichik, lekin haqiqiy xato | 17 | Rasmni shu band bilan GPT'ga bering — faqat ko'rsatilgan joylar tuzatilsin |
| B. Qayta chizish | 47 | Band + 14-TUZATISH dagi 1-tur bandi + spetsifikatsiya bo'yicha noldan |
| C. Hali yuborilmagan | 35 | 1-turdagi bandlar (o'zgarishsiz) |

## GPT'ga bir marta beriladigan umumiy qoidalar (2-tur)

Bu qoidalar 1-turdagi 7 ta qoidaga qo'shimcha. Yangi rasmlarda eng ko'p takrorlangan xatolar shular:

1. **Faqat yangi alifbo.** Rasm ichidagi har bir o'zbekcha so'z: ş ç ö ğ va ’ (a’zo, ta’sir, me’da). "sh", "ch", "o‘", "g‘", "o'", "g'" umuman bo'lmasin. Masalan: "Muşak" (Mushak emas), "köp", "ajraliş", "İçak" emas "Içak", "Soqol", "Yoğ". Ayniqsa ch79, ch80, ch81, ch86 rasmlarida eski alifbo ko'p.
2. **Sarlavha qo'ymang.** Rasm tepasiga "Beta hujayradan insulin ajralishi", "Tish tuzilishi" kabi sarlavha yozilmasin — sarlavha ilovada rasm ostida chiqadi. Faqat spetsifikatsiyadagi "Yozuvlar" ro'yxatidagi matnlar.
3. **O'zidan gap qo'shmang.** "darslik misolida", "... model sifatida ko'rsatilgan", "mutaxassis belgilaydi", tushuntirish gaplari, xulosa kartochkalari — yo'q. Spetsifikatsiyada bo'lmagan klinik mezon va raqamlar ham yo'q (masalan ADA mezonlari "≥126 mg/dl", "HbA1c ≥6,5 %", "<70 / <54", JSST spermogramma me'yorlari). Raqamlar faqat spetsifikatsiyadagidek.
4. **Har yozuv o'z tuzilmasiga tegsin.** Chiziq (yoki raqamli belgi) aynan o'sha tuzilmaga tegishi kerak: "Emal" — emalga, "Sement" — ildiz sirtiga, "Kekirdak" — kekirdakka. Havoda osilgan yozuv, hech narsaga ulanmagan "+" yoki "⊣" bo'lmasin. Chizilgan har bir element yozuvga ega bo'lsin.
5. **Matnli sxema emas — rasm.** Spetsifikatsiya 3D yoki yarim-3D a'zo/hujayra chizishni so'ragan joyda qutilar zanjiri, nuqtali ro'yxat yoki tayoqcha odam chizmang. 1-turda yaxshi chiqqan 3D rasmlarni (masalan r-ch80-04 son suyagi, r-ch80-18 tish) soddalashtirmang — o'sha 3D rasmni saqlab faqat yozuvlarni tuzating.
6. **Real odam yuzi yo'q.** Bemor yuzlari fotosuratga o'xshamasin — yumshoq, illyustratsiya uslubidagi, hech kimga o'xshamaydigan yuz (r-ch76-11, 77-12, 77-13, 77-15).
7. **Texnik qoldiqlar yo'q.** Rang kodlari ("#aa641b"), kesilgan so'zlar, boshqa rasm bo'laklari, ramka qoldiqlari bo'lmasin; egri chiziq yozuv ustidan o'tmasin.

## Qarorlar (spetsifikatsiyaga aniqlik)

- **r-ch79-09:** beta hujayradagi tashuvchi yozuvi — "GLUT (odamda asosan GLUT1, kemiruvçilarda GLUT2)".
- **r-ch78-05:** zanjir "Angiotenzinogen → Angiotenzin I → Angiotenzin II"; "Renin" birinchi strelka yonida ferment sifatida, "AÖF" ikkinchisi yonida.
- **r-ch79-14, 15, 16:** spetsifikatsiyadagi raqamlarga qaytarilsin (klinik mezonlar rasmga emas, matnga).

## A. Kichik, lekin haqiqiy xato (17 ta)

### r-ch75-01 — Asosiy endokrin bezlar va to'qimalar joylashuvi(holat: TUZATISH)
- Sabab: "3" (Epifiz) peshonadagi gipofizga o'xshash poyachali bezda turibdi — talaba epifiz joyini noto'g'ri o'rganadi; yuz fotorealistik.
- Tuzatish:
  1. Peshonadagi poyachali sariq bezni olib tashlang; epifizni miyaning orqa-o'rta qismiga kichik sariq "qarag'ay g'uddasi" qilib chizing va "3" ni shu yerga qo'ying (yoki "3" ni kattalashtirilgan doiradagi epifizga qo'ying).
  2. Yuzni yuz chiziqlarisiz, neytral, yarim shaffof siluet qiling, hech kimga o'xshamasin.
  3. "5" (qalqonsimon bez oldi bezi) qalqonsimon bez (4) yoniga, unga chiziq bilan ulangan bo'lsin (orqa ko'rinish, 4 ta sariq nuqta).
  4. Kattalashtirilgan doirani gipotalamus–gipofiz sohasiga ikki ingichka chiziq bilan ulang.

### r-ch75-04 — Peptid gormonning sintezi va sekretsiyasi(holat: TUZATISH)
- Sabab: "Golji apparati" chizig'i EPT ga, "Sekretor pufakça" chizig'i Golji ga tegadi — talaba organellalarni adashtiradi; chiziqlar rasm ustida, pikselda ko'chirib bo'lmaydi.
- Tuzatish:
  1. "Golji apparati" chizig'ini sariq qatlamli Golji ga, "Sekretor pufakça" chizig'ini Golji ostidagi pufakchalarga ulang; "Endoplazmatik tör" EPT da qolsin.
  2. "Translyatsiya" → "Preprogormon" → "Progormon" EPT yonida, EPT ga ulangan bo'lsin; Golji yonidagi "Preprogormon/Progormon"ni o'chiring.
  3. Pufakchalar ichiga ko'k doirachalar ("Faol gormon") va kulrang bo'lakchalar ("Nofaol bölaklar") chizing, ikkalasiga chiziq bilan ulang; bo'sh sitoplazmaga borgan izoh qutisini olib tashlang.
  4. Bitta pufakcha pastki membrana bilan qo'shilib ochilsin, "Ekzotsitoz" shu joyga ulansin; yashil "+" strelkalar ekzotsitoz joyiga borsin, eritrotsitlarga emas.

### r-ch75-11 — Steroid va tireoid gormonlar: hujayra ichidagi retseptor(holat: TUZATISH)
- Sabab: rasm nomi "hujayra ichidagi retseptor", lekin retseptor umuman chizilmagan (so'z havoda); yozuvlar rasm ustida, "Yadro" DNK ustida — pikselda tuzatib bo'lmaydi.
- Tuzatish:
  1. Sitoplazmada sariq gormon birikadigan retseptor oqsilini chizing, "Retseptor"ni unga ulang; undan yadroga "gormon + retseptor" kompleksi strelkasi.
  2. Yadroda DNK yonida tireoid gormon retseptorini chizing, firuza strelka shunga tegsin.
  3. DNK ning bir segmentini ajrating va "Gormonga javob elementi"ni shu segmentga ulang; "Yadro" yozuvini yadro tashqarisiga chiqaring.
  4. "Yangi oqsillar" hujayra ichida tursin, membranaga chiqmasin; "Transkripsiya" qutisi yadro chegarasini yopmasin.

### r-ch75-12 — Radioimmunoanaliz va standart egri chiziq(holat: TUZATISH)
- Sabab: A panelda raqobat ko'rinmaydi — hech bir gormon antitelaga bog'lanmagan, yulduzchalar suyuqlikdan tashqarida; panelning asosiy g'oyasi yo'q.
- Tuzatish:
  1. Chap probirka: 2 ta Y antitelo qo'llarida yulduzcha (radioaktiv gormon); suyuqlikda 1–2 ta to'q sariq doira erkin.
  2. O'ng probirka: Y qo'llarida to'q sariq doiralar; yulduzchalar suyuqlikda erkin.
  3. Yulduzchalar suyuqlik ichida bo'lsin.
  4. "Antitelo", "Radioaktiv gormon", "Namunadagi gormon"ni chap probirkadagi belgilarga chiziq bilan ulang.

### r-ch75-13 — ELISA usuli(holat: TUZATISH)
- Sabab: AB2 gormonni oyog'i (dumi) bilan ushlaydi, AB3 AB2 ga tegmaydi — sendvich ELISA noto'g'ri o'rgatiladi.
- Tuzatish:
  1. AB1: oyog'i chuqurcha tubiga yopishgan, shoxlari yuqoriga, shoxlar orasida "Gormon (H)".
  2. AB2: teskari Y, shoxlari pastga qarab gormonni ushlasin.
  3. AB3: teskari Y, shoxlari AB2 oyog'ini ushlasin; AB3 oyog'ida "Ferment (E)".
  4. Ferment ustida "Substrat (S)" → strelka → "Rangli mahsulot (P)".

### r-ch76-04 — Oldingi gipofiz hujayralari(holat: TUZATISH)
- Sabab: "5" (Laktotrop) binafsha hujayrada — izohda sariq; "3" (Tireotrop) pushti somatotrop hujayrada, ko'k-kulrang hujayra yo'q. Talaba hujayra turlarini noto'g'ri rang bilan o'rganadi; badge'lar rasm ustida.
- Tuzatish:
  1. "5" ni sariq-to'q sariq donachali hujayra ustiga ko'chiring; "2" binafsha hujayrada qolsin.
  2. Bitta hujayrani ko'k-kulrang donachali qilib chizing, "3" ni shu hujayraga qo'ying.
  3. "Sinusoid"ni eritrotsitli tomirga, "Atsidofil hujayra"ni "1" li pushti hujayraga chiziq bilan ulang.

### r-ch76-08 — O'sish gormonining suyakka ta'siri(holat: TUZATISH)
- Sabab: "2" (o'sish plastinkasi) ko'k plastinkada emas, metafizda; "6" (osteoblastlar) sariq ilikda; "5" ilik kanalida — asosiy tuzilmalar noto'g'ri belgilangan.
- Tuzatish:
  1. "2" ni yuqori ko'k plastinka ustiga, "4" ni pastki ko'k plastinka ustiga qo'ying.
  2. Kattalar suyagida plastinka o'rnida ingichka ko'ndalang qo'shilish chizig'ini chizing, "5" shu chiziqda.
  3. Ko'ndalang kesimning tashqi yuzasida osteoblastlar qatori va yangi suyak qatlamlari; "6" shu yerda.
  4. "Uzayiş" vertikal strelkasi va yashil "+ ÖG, IGF-1" rasmning o'zida; pastdagi matn qatorini o'chiring.

### r-ch76-11 — Akromegaliya(holat: TUZATISH)
- Sabab: yuz fotorealistik portret; "1" yonoqda (qosh usti emas), "2" lab ustida, "4" iyakda (tilda emas), kifoz chizilmagan.
- Tuzatish:
  1. "1" ni qosh usti bo'rtig'iga, "2" ni burun ustiga, "4" ni chiqib turgan tilga qo'ying.
  2. Profilga yaqin ko'rinish, yuqori orqada aniq bukrilik; "7" shu yerda.
  3. Pastki jag' aniq oldinga chiqqan (pastki tishlar oldinda); "3" jag'-iyak chizig'ida.
  4. Yuz darslik illustratsiyasi uslubida, hech kimga o'xshamasin.

### r-ch77-01 — Qalqonsimon bez anatomiyasi va follikula(holat: TUZATISH)
- Sabab: "Kubsimon epiteliy" chizig'i follikula kolloidining o'rtasida tugaydi — talaba kolloidni epiteliy deb o'rganadi; chiziq rasm ustida, pikselda ko'chirib bo'lmaydi.
- Tuzatish:
  1. "Kubsimon epiteliy" chizig'ini follikula devoridagi kubsimon hujayraga tekkizing.
  2. "C-hujayra (kalsitonin)" chizig'ini follikulalar orasidagi krem rang hujayraning o'ziga tekkizing.
  3. Kolloiddagi strelkalar hujayradan kolloid markaziga qarasin; "Tireoglobulin sekretsiyasi"ni shu strelkalardan biriga ulang.

### r-ch77-02 — Tireotsitda gormon hosil bo'lishi va chiqarilishi(holat: TUZATISH)
- Sabab: "8" (Deyodinaza) EPT ustida, "6" (Pinotsitoz) Golji ustida — noto'g'ri tuzilmalar; yashil yoy hujayradan rasm chetiga chiqib ketadi; NIS/Na⁺/K⁺-ATFaza chizilmagan.
- Tuzatish:
  1. Bazal membranada "NIS" va "Na⁺/K⁺-ATFaza" kanallarini chizing, "1" NIS ustida; havodagi "I⁻ + 2 Na⁺"ni o'chiring.
  2. Apikal membranada kolloid tomchisini o'rayotgan pufakcha; "6" shu yerda.
  3. "8" lizosoma yonidagi sitoplazmada (MIT, DIT → I⁻); qaytish strelkasi hujayra ichida NIS ga; chetdan chiqqan yashil yoyni o'chiring.
  4. Qonga tushgan qizil strelkaga "Sekretsiya" yozing; pastki o'rtadagi begona dumaloq bo'lakni o'chiring.

### r-ch77-08 — Tireoid gormonning a'zolarga ta'siri: umumiy xarita(holat: TUZATISH)
- Sabab: ko'p leader chiziqlar noto'g'ri a'zoga boradi (masalan "Asosiy almaşinuv" → ichak, "Miya" → yuz, "Yurak" → oshqozon) — talaba noto'g'ri a'zoni o'rganadi.
- Tuzatish:
  1. Har bir kartochkadan bitta chiziq, faqat o'z a'zosiga: "Asosiy almaşinuv" (ikkala) → qalqonsimon bez; "Miya" (ikkala) → miya; "Nafas" → o'pka; "Yurak" (ikkala) → yurak; "Uglevod" → jigar; "Içak" (ikkala) → ingichka ichak; "Yoğ" (ikkala) → qorin teri osti yog'i; "Muşak" (ikkala) → son muskuli; "Suyak" (ikkala) → son suyagining pastki epifizi; "Vazn" (ikkala) → qorin/bel; "Jinsiy funksiya buziladi" → chanoq sohasi.
  2. Chiziqlar kesishmasin: kartochka tartibini a'zolar balandligiga moslang.
  3. Chap "Yurak" kartochkasini balandroq qiling, "Diastolik ↓" ichida qolsin.

### r-ch78-03 — Aldosteronning buyrak bosh hujayrasiga ta'siri(holat: TUZATISH)
- Sabab: mexanizmning asosiy tuzilmalari yo'q — MR sitoplazmada chizilmagan ("MR", "Spironolakton ⊣", "mRNK" havoda), Na⁺/K⁺-ATFaza, ENaC, ROMK membranada yo'q; "Yangi oqsillar" strelkalari hujayradan tashqaridagi kartochkalarga boradi.
- Tuzatish:
  1. Sitoplazmada kichik retseptor shakli "MR"; "Aldosteron" strelkasi MR ga; "Spironolakton" dan MR ga qizil ⊣; MR → yadro → "mRNK" → "Yangi oqsillar".
  2. Bazolateral membranada nasos "Na⁺/K⁺-ATFaza": Na⁺ qonga, K⁺ hujayraga.
  3. Apikal membranada "ENaC" (Na⁺ naychadan hujayraga, qizil ⊣ "Amilorid") va "ROMK" (K⁺ hujayradan naychaga).
  4. "Yangi oqsillar" dan strelkalar membranadagi nasos/kanallar va mitoxondriyaga borsin; yon kartochkalar faqat 1–4 izoh bo'lib qolsin.

### r-ch78-05 — Aldosteron sekretsiyasini boshqarish(holat: TUZATISH)
- Sabab: noto'g'ri fakt — RAAS qatori "Renin → Angiotenzinogen" (renin angiotenzinogenga aylanmaydi, uni parchalaydi); Angiotenzin II koptokchali zonaga ulanmagan.
- Tuzatish:
  1. Buyrak ikonkasi ("Buyrakka qon kamaysa, Na⁺ yöqotilsa") → "Renin"; "Angiotenzinogen" → "Angiotenzin I" → "Angiotenzin II", "Renin" birinchi strelka yonida (ferment), "AÖF" ikkinchi strelka yonida.
  2. "Angiotenzin II" kartochkasidan koptokchali zonaga yashil "+" strelka (chapdagi "+ Angiotenzin II ↑" shu bo'lsin).
  3. "Oz özgariş → bir neça marta köp aldosteron" ni "K⁺ ↑" yoniga, "Na⁺ 10–20 % kamaysa → aldosteron ≈50 % ↑" ni "Na⁺ ↑" yoniga ko'chiring.

### r-ch78-15 — Kushing sindromi(holat: TUZATISH)
- Sabab: badge 3 ("Buyvol böyni") yelkaning old tomonida (deltasimon muskulda), orqadagi yog' do'ngida emas; badge 2 yuzdan tashqarida bo'sh joyda; yuz juda realistik (foto kabi). Ramka o'ngda kesilgan, ostida ikkinchi ramka qoldig'i bor.
- Tuzatish:
  1. Badge 3 ni bo'yin orqasidagi yog' do'ngiga, badge 2 ni yonoq/iyak terisiga (akne/tuk ko'rinadigan joyga) qo'ying.
  2. Figura stilizatsiyalangan illyustratsiya bo'lsin (foto-realistik yuz emas); qo'l-oyoqlar ingichka, markaziy semizlik saqlansin.
  3. Ramkani olib tashlang yoki izoh ro'yxatini ramkadan tashqariga chiqaring; pastdagi ikkinchi ramka qoldig'ini o'chiring.
  4. "Çönqayib ötirgandan turolmaydi" ni "Ingiçka qöl-oyoq" qatori ostiga ko'chiring.

### r-ch78-16 — Addison kasalligi(holat: TUZATISH)
- Sabab: asosiy belgi (giperpigmentatsiya) ko'rinmaydi, badge 1 jimjiloq uchida; badge 4 rasmda yo'q, "tonometr" ma'nosiz shakl; B qismida "AKTG ↑↑" to'g'ridan-to'g'ri po'stloq shikastidan chiqqandek (gipofiz/teskari aloqa yo'q); yuz foto kabi realistik; ramka kesilgan.
- Tuzatish:
  1. Kaft burmalari va lablarni aniq to'q jigarrang qiling, badge 1 ni kaft burmasiga qo'ying.
  2. Haqiqiy tonometr ikonkasi va unga badge 4.
  3. Ramkani olib tashlang; pastdagi ramka qoldig'ini o'chiring.
  4. B: "Buyrak usti bezi pöstloği şikastlangan" ("≈80 % autoimmun", "Sil, ösma") → "Kortizol ↓", "Aldosteron ↓"; "Kortizol ↓" dan gipofizga kulrang uzuq chiziq katta "×" bilan → gipofizdan "AKTG ↑↑", "MSH ↑" → melanotsit → "Melanin ↑".
  5. Qizil kartochka: "Addison krizi: stressda 10 marta va köproq glyukokortikoid kerak"; ostida "Davolanmasa — 4 kundan 2 haftagaça", "Kunlik gormon bilan — yillab yaşaydi".

### r-ch78-17 — Adrenogenital sindrom(holat: TUZATISH)
- Sabab: leader chiziqlar noto'g'ri tuzilmaga boradi: "Kallik" → yuz/burun (soch qalin), "Past ovoz" → to'sh, "Soqol" → bo'yin pasti; baland bolaga ko'rsatkich yo'q.
- Tuzatish:
  1. "Soqol, erkakça tuk" chizig'ini iyakdagi soqolga tegizing.
  2. "Past ovoz" uchun tomoq yonida kichik tovush to'lqini ikonkasi va chiziq shu yerga.
  3. "Kallik" uchun peshana-tepada siyrak soch ko'rsating, chiziq shu yerga.
  4. Yozuvlarni tuzilmalar balandligi tartibida joylang, chiziqlar kesishmasin.
  5. "4 yoşli bola" / "Yoşiga nisbatan baland va muşakli" dan chap (baland) bolaga ko'rsatkich chiziq.

### r-ch80-12 — PTG suyakda: tez faza (osteotsitlar) va sekin faza (osteoklastlar)(holat: TUZATISH)
- Sabab: Ikkala panelda birorta ham hujayra/qatlam nomlanmagan (osteoblast, osteotsit, suyak suyuqligi, osteoklast) — rasmning asosiy g'oyasi (osteotsitar membrana, RANKL) ko'rinmaydi; leaderli bir nechta yozuv qo'shish — pikselda emas.
- Tuzatish:
  1. Sarlavha va barcha gaplarni o'chiring. Panel nomlari: "Tez faza: daqiqalar–soatlar", "Sekin faza: kunlar–haftalar".
  2. A: osteotsitlar o'simtalarini yuqoriga, osteoblastlar qatoriga ulang. Strelkalar: yuqori qatordagi hujayra "Osteoblast", suyak ichidagi hujayra "Osteotsit", osteoblastlar + o'simtalar hosil qilgan qatlam "Osteotsitar membrana", havorang qatlam "Suyak suyuqligi".
  3. A: tepadan "PTG" molekulasi bitta osteoblast retseptoriga; membranada "Kalsiy nasosi", undan yuqoriga "Ca²⁺" strelkasi (hozirgi strelka).
  4. B: osteoklastlarga yozuv "Osteoklastlar köpayadi"; osteoblast/osteotsitdan osteoklastlarga yashil strelka "RANKL"; chuqurchalar "Suyak rezorbsiyasi".

## B. Qayta chizish (47 ta)

### r-ch75-10 — Fosfolipaza C (IP₃, DAG) va kalsiy–kalmodulin tizimi (holat: QAYTA CHIZISH)
- **Hozir:** Flat: membrana, retseptor, yozuvlar va strelkalar tartibsiz joylashgan, B panelda kanal va 4 ta Ca²⁺ doirasi. 1-raunddagi takroriy surat va spec matni yo'q, lekin yangi jiddiy xatolar paydo bo'lgan.
- **Xatolar:**
  1. Rasmga rang kodi bosilgan: "#aa641b" 4 marta (DAG → Protein kinaza C, DAG → Araxidon kislota, Araxidon kislota → Prostaglandinlar strelkalari yonida va B paneldagi kanalda). Bittasi o'ng chetda kesilgan: "#aa641".
  2. "Fosfolipaza C" membranadagi ferment sifatida chizilmagan, faqat matn. Strelka uning ustidan kesib o'tadi.
  3. "PIP₂" molekula sifatida chizilmagan. Uning IP₃ va DAG ga bo'linishi ko'rinmaydi: strelkalar bir-birini kesib o'tadi, IP₃ strelkasi membranadan emas, matndan chiqadi.
  4. "Endoplazmatik tör" oddiy matn qutisi, organella chizilmagan. Ca²⁺ undan chiqayotgani ko'rinmaydi.
  5. B panelda "Kalmodulin" oqsil sifatida chizilmagan: faqat 4 ta to'q sariq Ca²⁺ doira. Kalmodulinning 4 bog'lanish joyi ko'rinmaydi.
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch75-10 bandi bo'yicha noldan, quyidagilarga e'tibor berib:
  1. Hech qanday rang kodi yoki texnik matn ("#aa641b") yozilmasin.
  2. A panel: membranada retseptor → yonida membranaga yopishgan ferment "Fosfolipaza C" (rangli shakl) → membrana ichidagi "PIP₂" molekulasi. PIP₂ dan Y shaklida ikki strelka: biri pastga, sitoplazmaga "IP₃", ikkinchisi membrana ichida qoladigan "DAG". Strelkalar bir-birini kesmasin.
  3. IP₃ → to'r shaklidagi organella "Endoplazmatik tör" → undan chiqayotgan to'q sariq nuqtalar "Ca²⁺" → "Silliq muşak qisqarişi" va "Sekretsiya".
  4. DAG → "Protein kinaza C"; DAG → "Araxidon kislota" → "Prostaglandinlar". O'ng ustun tartibli, yuqoridan pastga.
  5. B panel: membranadagi kanal orqali kirayotgan "Ca²⁺" → 4 ta cho'ntakli oqsil "Kalmodulin", cho'ntaklarda to'q sariq Ca²⁺, yozuv "4 ta Ca²⁺ joyi" → "Miozin yengil zanjiri kinazasi" → "Silliq muşak qisqarişi".
  6. Pastda: "Tinç holatda Ca²⁺: 10⁻⁸–10⁻⁷ mol/l", "Faollaşiş uçun: 10⁻⁶–10⁻⁵ mol/l"; A panel ostida "ADG (V₁), angiotenzin II, TRG, GnRG, oksitotsin, α₁-adrenergik".

### r-ch76-07 — O'sish gormoni va IGF-1: ta'siri va boshqaruvi (holat: QAYTA CHIZISH)
- **Hozir:** Matn bloklari olib tashlangan, yozuvlar deyarli to'liq va alifbo to'g'ri, lekin rasm faqat flat kartochka-strelka sxemasi: hech bir 3D a'zo (gipotalamus, gipofiz, jigar, yog', muskul, suyak) chizilmagan — round-1 dagi asosiy xato (1-band) qolgan.
- **Xatolar:**
  1. Spec "3D a'zolar + flat sxema" — rasm faqat matnli kartochkalardan iborat.
  2. Tashqi qizil uzuq-uzuq "−" chiziq chap chetda hech narsadan boshlanmaydi (bo'sh joydan "ÖGRG neyronlari"ga boradi) — ÖG yoki IGF-1 dan chiqishi kerak.
  3. Ichki "−" chiziq "IGF-1 → qon" yozuvining ustidan o'tib, "IGF-1" matnini bosib qolgan.
  4. "Jigar" kartochkasining chap-tepasida yolg'iz qizil "−" belgisi suzib turibdi.
  5. O'ng pastdagi ikki ustun sarlavhalari "ÖG ↑" va "ÖG ↓" — spec: "ÖG ↑:" va "ÖG ↓:"; bu ro'yxat (ayniqsa "ÖG ↓" qismi) telefon uchun juda mayda.
- **Tuzatish (GPT uchun):**
  1. Joylashuvni saqlab, kartochkalar o'rniga 3D a'zolar chizing: tepada "Gipotalamus" ichida ikki neyron guruhi "ÖGRG neyronlari" (yashil "+") va "Somatostatin neyronlari" (qizil "−") → pushti 3D "Gipofiz oldingi bölagi" → "ÖG".
  2. O'rta qator: 3D "Jigar" (→ "IGF-1" → qon), "Yoğ töqimasi" ("Glyukoza qabuli ↓", "Lipoliz ↑"), "Muşak" ("Glyukoza qabuli ↓", "Aminokislota qabuli ↑", "Oqsil sintezi ↑").
  3. Pastda 3D "Suyak va toğay" (o'sish plastinkasi bilan), unga ÖG va IGF-1 dan strelka; ostida 5 ta ta'sir (hozirgi matn to'g'ri).
  4. Qizil uzuq-uzuq "−" chiziqlar: biri "ÖG" doirasidan, biri "IGF-1" dan boshlanib, chap chetdan gipofiz va gipotalamusga boradi; hech bir chiziq matn ustidan o'tmasin. Yolg'iz "−" belgisini o'chiring.
  5. O'ng pastdagi ro'yxat sarlavhalari "ÖG ↑:" va "ÖG ↓:" bo'lsin, shrift chap ustundagi ("Aminokislota qabuli ↑" ...) bilan bir xil kattalikda.
  6. Qolgan hammasi — 14-TUZATISH dagi r-ch76-07 bandi bo'yicha.

### r-ch76-13 — Orqa gipofiz va gipotalamus yadrolari (holat: QAYTA CHIZISH)
- **Hozir:** Takrorlangan miya surati o'rniga yangi, lekin juda sodda flat sxema: pushti oval (gipotalamus), ichidan o'tgan to'rtburchak (oyoqcha), 2 ta jigarrang doira (neyronlar), kulrang oval (oldingi bo'lak), och oval (orqa bo'lak), ko'k nuqtalar, yulduzchalar. Yozuvlar to'liq va alifbo to'g'ri.
- **Xatolar:**
  1. Spec "3D yarim realistik" — rasm oddiy geometrik shakllardan iborat flat sxema.
  2. Ko'p yozuv hech narsaga bog'lanmay suzib turibdi: "Gipofiz oyoqçasi" (o'ngda, oyoqchadan uzoqda), "Köruv nervlari kesişmasi" (chapda; kesishma ko'k chiziq bilan gipotalamus ichida, yozuvga ulanmagan), "Gormon + neyrofizin", "Bir neça kunda yetib keladi", "Pituitsitlar" (yulduzchalardan uzoqda), "Kapillyar", "Gipofiz orqa bölagi" (rasmning eng pastida, hech narsa yonida emas), "Gipofiz oldingi bölagi".
  3. Oyoqcha to'rtburchagi gipotalamus ovali ichidan boshlanadi; "yadro" sifatida faqat bittadan neyron; ko'ruv nervlari kesishmasi supraoptik yadro ostida emas, gipotalamus ichidagi ko'k chiziq.
- **Tuzatish (GPT uchun):**
  1. 14-TUZATISH dagi r-ch76-13 bandi bo'yicha 3D yarim realistik kesim sifatida qayta chizing: gipotalamus tubi, "Paraventrikulyar yadro" (yuqoriroq) va "Supraoptik yadro" (pastroq) — har biri bir guruh yirik neyron; supraoptik yadro ostida "Köruv nervlari kesişmasi" (ko'ndalang kesilgan nerv bog'lami).
  2. Aksonlar gipotalamus tubidan boshlanuvchi "Gipofiz oyoqçasi" ichidan tushib, "Gipofiz orqa bölagi"da "Kapillyar" ustida bo'rtiq uchlar bilan tugasin; akson ichida pastga harakatlanuvchi pufakchalar.
  3. Har bir yozuv o'z tuzilmasiga qisqa chiziq bilan ulansin (yoki raqamli badge + pastda izoh): "Gormon + neyrofizin" va "Bir neça kunda yetib keladi" — akson ichidagi pufakchalarga; "Pituitsitlar" — orqa bo'lakdagi yulduzsimon hujayralarga; "ADG" va "Oksitotsin" — nerv uchidan kapillyarga chiqayotgan zarrachalarga.
  4. "Gipofiz oldingi bölagi" — faqat kulrang kontur, oldinda.

### r-ch76-15 — Oksitotsin: sut chiqarish refleksi va tug'ruq (holat: QAYTA CHIZISH)
- **Hozir:** A — realistik emizayotgan ona va chaqaloq + alveola kesimi doirasi; B — realistik homilador ayolning to'liq sagittal anatomik kesimi (homila, umurtqa, siydik pufagi). Ikkala reflex yo'li faqat matn qatori: "Emiziş → Sezuvçi nervlar → Gipotalamus → Gipofiz orqa bölagi → Oksitotsin", "Baçadon böyni çöziladi → nerv signali → Gipotalamus → Oksitotsin ↑ → Baçadon qisqaradi". Alifbo to'g'ri (round-1 dagi "Bachadon" tuzatilgan).
- **Xatolar:**
  1. Refleks yo'li chizilmagan: sariq sezuvchi nerv strelkasi, gipotalamus va orqa gipofiz surati, qonga chiqayotgan oksitotsin yo'q — hammasi matn zanjiri (umumiy qoida 2).
  2. Alveola doirasida birorta yozuv/badge yo'q: "Sut bezi alveolasi", "Mioepitelial hujayralar qisqaradi", "Sut çiqişi" doiraga bog'lanmagan, pastda matn sifatida.
  3. "Emiziş → Sezuvçi nervlar → Gipotalamus" qatori ona suratining pastki qismi (kofta) ustiga tushib qolgan.
  4. B: spec "sxematik homilador bachadon kesimi" — to'liq tana anatomik kesimi chizilgan; bachadon bo'yni cho'zilishi ko'rsatilmagan, suratda yozuv yo'q. "nerv signali" — spec "Yozuvlar"da yo'q.
  5. Yashil "+" halqa matn ostidagi uzun yoy, uchi "Oksitotsin" so'zining "O" harfini bosib turibdi; yopiq halqa emas.
- **Tuzatish (GPT uchun):**
  1. 14-TUZATISH dagi r-ch76-15 bandi bo'yicha qayta chizing. A: chapda yopiq kiyimdagi ona-chaqaloq (kichik, sxematik uslubda) "Emiziş" → sariq strelka "Sezuvçi nervlar" → kichik 3D "Gipotalamus" → "Gipofiz orqa bölagi" → qon tomirida "Oksitotsin" zarrachalari → o'ngdagi kattalashtirilgan doira.
  2. Doirada: "Sut bezi alveolasi" (badge yoki chiziq bilan), uning atrofidagi yulduzsimon hujayralarga "Mioepitelial hujayralar qisqaradi", yo'lga "Sut çiqişi" strelkasi; yonida "< 1 daqiqa".
  3. B "Tuğruq": faqat sxematik homilador bachadon kesimi (butun tana emas); bachadon bo'ynida cho'zilish strelkalari "Baçadon böyni çöziladi" → strelka gipotalamus/orqa gipofizga → "Oksitotsin" ↑ → bachadon devorida qisqarish strelkalari "Baçadon qisqaradi"; shu to'rt qadam yopiq aylana bo'lib, o'rtasida yashil "+".
  4. Matn zanjiri qatorlarini va "nerv signali" yozuvini o'chiring; hech bir yozuv surat ustiga tushmasin.

### r-ch77-06 — Tireoid gormonning nishon hujayraga ta'siri (holat: QAYTA CHIZISH)
- **Hozir:** Yarim realistik hujayra (yadro, DNK spirali, 2 mitoxondriya) va pastda 4 ta natija kartochkasi (to'g'ri). Lekin mexanizmning asosiy qismi — retseptor+RXR, mRNK, ribosoma — chizilmagan, ikki qator matn bo'lib bosilgan.
- **Xatolar:**
  1. "T₄, T₃" strelkasi va "Taşuvçi (ATP)" chizig'i membranaga emas, hujayra ichidagi mitoxondriyaga tegadi; membranada tashuvchi chizilmagan.
  2. "Deyodlaniş T₄ → T₃ (−I)" chizig'i yadro qobig'iga tegadi; sitoplazmada T₄ → T₃ strelkasi yo'q.
  3. "Tireoid gormon retseptori + RXR ← T₃" va "Transkripsiya ↑ → mRNK → Ribosoma → Yangi oqsillar" faqat matn qatori; DNK ustida retseptor kompleksi, yadrodan chiqayotgan mRNK, ribosoma chizilmagan.
  4. "DNK" va "Tireoid gormonga javob elementi" bitta chiziqda — ikkalasi bir joyni ko'rsatadi.
  5. "Tez ta’sir: membrana, mitoxondriya, ion kanallari" — uzuq chiziqli strelka yo'q, oddiy matn.
- **Tuzatish (GPT uchun):** (qolgani 14-TUZATISH dagi r-ch77-06 bandi)
  1. Hujayra va 4 kartochkani saqlang; ikki matn qatorini ("Tireoid gormon retseptori + RXR ← T₃" va "Transkripsiya ↑ → …") O'CHIRING.
  2. Hujayra membranasida kichik kanal chizing — "Taşuvçi (ATP)"; "T₄" va "T₃" tashqaridan shu kanal orqali kirsin.
  3. Sitoplazmada "T₄" → "T₃" strelkasi, ustida "Deyodlaniş", ostida "−I".
  4. DNK ustida ikki bo'lakli oqsil kompleksi: "Tireoid gormon retseptori" + "RXR", ikkalasiga alohida chiziq; ularga T₃ bog'langan. DNK dagi shu qism — alohida chiziq bilan "Tireoid gormonga javob elementi", DNK spiralining boshqa qismi — "DNK".
  5. Yadrodan chiqayotgan ip — "Transkripsiya ↑" strelkasi va "mRNK"; sitoplazmada "Ribosoma" (chizilgan) → kichik oqsil zanjirlari "Yangi oqsillar".
  6. Membranadan mitoxondriyaga uzuq chiziqli kichik strelka — "Tez ta’sir: membrana, mitoxondriya, ion kanallari".

### r-ch77-12 — Gipertireoz (Greyvs kasalligi) va ekzoftalm (holat: QAYTA CHIZISH)
- **Hozir:** A — ayolning fotosuratga juda o'xshash portreti, 1–5 badge'lar va o'ngda izoh; B — ko'z orqasi anatomik kesimi va matnli mexanizm qatori. Yozuvlar to'g'ri alifboda, raqamlar to'g'ri.
- **Xatolar:**
  1. A — fotorealistik "bemor surati", real odamga o'xshaydi (umumiy qoida 4 va round-1 talabi buzilgan); ekzoftalm deyarli ko'rinmaydi, bo'yinda buqoq ko'rinmaydi.
  2. Badge "1" faqat bitta ko'z ustida; badge "3" peshonada — mayli; badge "5" yelka tasmasida.
  3. B mexanizm qatorida strelka uchlari yozuvlarni bosib qolgan: "TTG retseptori", "cAMP", "T₄/T₃ ↑↑" ning birinchi harflari strelka ostida qolgan, o'qilmaydi.
  4. Y-shaklli "TSI" hech qanday retseptorga bog'lanmagan; hujayra membranasi va gipofizga qizil "−" chizilmagan.
  5. Ko'z orqasi kesimida shish ko'rsatilmagan; "Köz orqasi töqimasi şişi" — rasm ostidagi oddiy yozuv, chiziq yo'q.
- **Tuzatish (GPT uchun):** (qolgani 14-TUZATISH dagi r-ch77-12 bandi)
  1. A ni darslik uslubidagi yarim realistik CHIZMA bilan almashtiring (fotosurat emas, taniqli yoki real odamga o'xshamasin): ikkala ko'zi aniq bo'rtgan, ko'z oqi irisning tepasida ko'rinadi; bo'yin oldida aniq ko'rinadigan kattalashgan bez. Badge'lar: 1 ko'zlar, 2 bo'yindagi bez, 3 ter tomchilari, 4 qo'llar (titrash chiziqlari bilan), 5 ozg'in yelka/o'mrov. "Gipertireoz (Greyvs)" yorlig'i qolsin.
  2. B: hujayra membranasi bo'lagini chizing, unda "TTG retseptori"; Y-shaklli "TSI" retseptorga bog'langan → "cAMP" → "T₄/T₃ ↑↑" → kichik "Gipofiz" ikonkasi qizil "−" bilan → "TTG ≈0". Strelkalar yozuvlarga tegmasin, har yozuvdan keyin bo'sh joy.
  3. Ko'z orqasi kesimida retroorbital to'qimani shishgan, ko'zni oldinga itarayotgan qilib chizing va "Köz orqasi töqimasi şişi" ni chiziq bilan shu to'qimaga ulang.

### r-ch77-13 — Gipotireoz va miksedema (holat: QAYTA CHIZISH)
- **Hozir:** A — keksa ayolning fotosuratga juda o'xshash portreti, 1–4 badge; B — teri kesimi (ko'k-kulrang to'r, barmoq bosgan joy) va yon tomonda belgilar ro'yxati; pastda "Asosiy almaşinuv −30–50 %" va sabablar. Yozuvlar to'g'ri alifboda, eski "sekinlashadi" yo'q.
- **Xatolar:**
  1. A — fotorealistik real odam surati (umumiy qoida 4 va round-1 talabi buzilgan).
  2. Badge "1" ("Köz osti şişi") burun ustida turibdi, ko'z ostida emas.
  3. "Yuz şişi · Miksedema" bitta qatorga birlashtirilgan — kosmetik, mayli.
  4. B yonidagi 6 belgi ("Çarçoq" … "Xolesterin ↑ → ateroskleroz") ikonkasiz oddiy ro'yxat (spetsifikatsiyada ikonkali qator).
- **Tuzatish (GPT uchun):** (qolgani 14-TUZATISH dagi r-ch77-13 bandi)
  1. A ni yarim realistik CHIZMA bilan almashtiring (fotosurat emas, real odamga o'xshamasin): shishgan yuz, ko'z osti xaltachalari, siyrak quruq soch, quruq teri.
  2. Badge "1" ni ko'z ostidagi shishga qo'ying; "2" yonoqda, "3" soch/peshonada, "4" tomoq oldida (kichik tovush to'lqini ikonkasi bilan).
  3. B ni saqlang. Belgilar ro'yxatini har biri kichik ikonka bilan gorizontal qatorga aylantiring: "Çarçoq" (batareya), "Uyquçanlik 12–14 soat" (oy), "Yurak urişi ↓" (yurak), "Qabziyat" (ichak), "Vazn ↑" (tarozi), "Xolesterin ↑ → ateroskleroz" (tomir).

### r-ch77-15 — Kretinizm (holat: QAYTA CHIZISH)
- **Hozir:** A — ikki bolaning fotosuratga juda o'xshash tasviri ("Kretinizm" bilan past bo'yli to'la bola va "Sağlom bola"); B — 4 nuqtali vaqt chizig'i, ikki rangli kartochka, izoh va 3 sabab kartochkasi. Rasm endi bor — katta yaxshilanish.
- **Xatolar:**
  1. A — fotorealistik real bolalar surati (umumiy qoida 4: real odamga o'xshamasin, chizma bo'lsin).
  2. "Sağlom bola" — kontur chizig'i emas, to'liq rangli kattaroq qiz bola; spetsifikatsiya: bir yoshdagi sog'lom bolaning KONTUR chizig'i.
  3. Kartochka matnlari spetsifikatsiyadan farq qiladi: "Birinçi haftalarda davolaş aqliy rivojlanişni himoya qiladi" (kerak: "Bir neça hafta içida davolansa — aql normal"); "Keç davolaşda böy yaxşilanişi mumkin, aqliy zararlaniş saqlanişi mumkin" (kerak: "Keyin davolansa: böy tiklanadi, aql tiklanmaydi").
  4. Kartochkalar vaqt chizig'idagi nuqtalar ostida emas: yashil kartochka "Birinçi haftalar" ostida, qizil kartochka "Yillar" ostida bo'lishi kerak; nuqtalarga 1–4 raqam qo'yilgan (keraksiz).
- **Tuzatish (GPT uchun):** (qolgani 14-TUZATISH dagi r-ch77-15 bandi)
  1. A ni yarim realistik CHIZMA bilan almashtiring (fotosurat emas, real bolaga o'xshamasin): past bo'yli, to'la, keng gavdali, tili chiqib turgan, sust ko'rinishli bola — "Past böy, töla gavda", "Katta til" chiziqlar bilan.
  2. Uning yonida faqat KONTUR chiziqli (ichi bo'sh) bir yoshli sog'lom bola — "Sağlom bola".
  3. Yashil kartochka matni: "Bir neça hafta içida davolansa — aql normal" — "Birinçi haftalar" nuqtasi ostida, nuqtaga ingichka chiziq bilan. Qizil kartochka: "Keyin davolansa: böy tiklanadi, aql tiklanmaydi" — "Yillar" ostida.
  4. Vaqt chizig'idagi 1–4 raqamlarini oddiy nuqtalar bilan almashtiring.

### r-ch78-07 — Aldosteron ortiqchaligi va yetishmovchiligi (holat: QAYTA CHIZISH)
- **Hozir:** Ikki ramkali panel (qizil — ortiqcha, ko'k — yetishmovchilik), har birida bir xil oddiy buyrak ikonkasi va 5 ta rangli nuqtali matn qatori. Quti zanjiri olib tashlangan, lekin natija ikonkalari yo'q — amalda yana nuqtali ro'yxat.
- **Xatolar:**
  1. Natija ikonkalari yo'q (tonometr, muskul, EKG va h.k.) — faqat rangli nuqtali ro'yxat (umumiy qoida 3 ga zid).
  2. Raqamlar tushib qolgan: "Na⁺ ozgina ↑" ("(< 4–6 mEq/l)" yo'q), "Gipokaliemiya" ("K⁺ 4,5 → 2 mEq/l" yo'q), "Siydik bilan Na⁺ yöqotiladi" ("Siydikda Na⁺ 10–20 g/kun" o'rniga), "Giperkaliemiya" ("K⁺ +60–100 %" yo'q), "3–14 kunda ölim" yo'q.
  3. Spetsifikatsiyada yo'q, o'ylab topilgan matn: "Davolaş: sababga qarab operatsiya yoki mineralokortikoid retseptori antagonisti" (kerak "Ösmani olib taşlaş yoki spironolakton"), "Oğir holat şoşilinç yordam talab qiladi", "Metabolik atsidoz" (kerak "Atsidoz").
  4. Ikki panelda bir xil buyrak ikonkasi (kosmetik).
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch78-07 bandi bo'yicha qayta chizing; ayniqsa:
  1. Nuqtali ro'yxatni o'chiring; har natija o'z kichik ikonkasi bilan (A: tonometr — "Gipertenziya", muskul — "Muşak kuçsizligi, falaj"; B: EKG — "Yurak aritmiyasi", tushayotgan bosim/shok ikonkasi — "Qon hajmi ↓ → şok"), ikonkalar orasida strelkalar.
  2. A yozuvlari aynan: "Na⁺ ozgina ↑ (< 4–6 mEq/l)", "Qon hajmi biroz ↑", "Gipertenziya", "Gipokaliemiya: K⁺ 4,5 → 2 mEq/l" → "Muşak kuçsizligi, falaj", "Metabolik alkaloz", "Renin ↓"; pastda "Ösmani olib taşlaş yoki spironolakton".
  3. B yozuvlari aynan: "Siydikda Na⁺ 10–20 g/kun", "Giponatriemiya", "Giperkaliemiya: K⁺ +60–100 %" → "Yurak aritmiyasi", "Atsidoz", "Qon hajmi ↓ → şok" → "3–14 kunda ölim".
  4. "Davolaş: sababga qarab…", "Oğir holat şoşilinç yordam talab qiladi", "Metabolik atsidoz" yozuvlarini o'chiring. Eng pastda "Mineralokortikoidlar — hayotni saqlovçi" qolsin.

### r-ch78-09 — Kortizolning yallig'lanishga qarshi va immun ta'sirlari (holat: QAYTA CHIZISH)
- **Hozir:** Yana quti zanjiri: 5 ta pushti quti (1–5 bosqich), ostida "Kortizol" qutisi va undan chalkash kesishgan qizil chiziqlar; pastda 5 ta ta'sir raqamli ro'yxat sifatida, so'ng kartochkalar. Yozuvlar to'g'ri, lekin rasm yo'q.
- **Xatolar:**
  1. Yarim-3D to'qima tasmasi chizilmagan — faqat matnli qutilar (umumiy qoida 2).
  2. Kortizoldan chiqqan qizil ⊣ chiziqlari bosqichlarga tegmaydi: ⊣ uchlari bo'sh joyda (qutilar orasida va "Kortizol" yonida) tugaydi, chiziqlar "Leykotsitlar kiradi" va "Fibroz" matnini kesib o'tadi; chiziqlar kesishib "X" hosil qiladi.
  3. 5 ta ta'sir ("Lizosoma membranasi mustahkamlanadi" … "Isitma ↓: interleykin-1 ↓") ⊣ chiziqlariga yozilmagan — alohida ro'yxatda, chap ustundagi "1", "3", "4", "4/5" raqamlari bilan; qulfli lizosoma ikonkasi yo'q.
  4. Bosqich 3 → 4 strelkasi teskari va qiyshiq (3-qutidan 4-qutiga o'ngdan chapga uzun chiziq).
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch78-09 bandi bo'yicha qayta chizing; ayniqsa:
  1. Tepada bitta uzun yarim-3D to'qima tasmasi (kapillyar, to'qima, hujayralar) "Yalliğlaniş", ustida 5 bosqich chapdan o'ngga: 1 "Gistamin, bradikinin, fermentlar, prostaglandinlar, leykotrienlar" (hujayradan chiqayotgan donachalar), 2 "Qizariş" (kengaygan kapillyar), 3 "Plazma sizişi → şiş", 4 "Leykotsitlar kiradi" (kapillyardan chiqayotgan oq hujayralar), 5 "Fibroz".
  2. Pastda katta sariq badge "Kortizol", undan 5 ta alohida, kesishmaydigan qizil ⊣ — har birining uchi tegishli bosqichga tegsin va chiziq ustida yozuv: "Lizosoma membranasi mustahkamlanadi" (qulfli lizosoma ikonkasi) → 1; "Kapillyar ötkazuvçanligi ↓" → 3; "Leykotsitlar migratsiyasi ↓" → 4; "Immunitet ↓: T-limfotsitlar ↓" → 4/5; "Isitma ↓: interleykin-1 ↓" (termometr ikonkasi).
  3. Alohida raqamli ro'yxatni o'chiring. Pastki kartochkalar ("Eozinofillar ↓, limfotsitlar ↓", yashil "Revmatoid artrit, glomerulonefrit, anafilaksiya, transplantatsiya", qizil "Xavf: infeksiyalar", "24 soatda kamaya boşlaydi") shu holicha qolsin.

### r-ch78-12 — KRG — AKTG — kortizol boshqaruvi (holat: QAYTA CHIZISH)
- **Hozir:** Tikka quti zanjiri: "Gipotalamus (paraventrikulyar yadro)" ovali → "KRG (41 aminokislota)" → "Gipofiz oldingi bölagi" → "AKTG (39 aminokislota)" → "Buyrak usti bezi pöstloği" → "Kortizol" → to'qima ta'sirlari; chap chetda ikki qizil uzuq teskari aloqa chizig'i "−" bilan; tepada stress manbalari. Matn bloklari olib tashlangan, yozuvlar to'g'ri, lekin 3D a'zolar yo'q.
- **Xatolar:**
  1. 3D a'zolar (gipotalamus, gipofiz, buyrak usti bezi) chizilmagan — faqat qutilar; tepadagi "uch doira" ikonkasi hech narsani anglatmaydi; buyrak ikonkasi qutidan alohida turibdi.
  2. Stressdan gipotalamusga keladigan yashil chiziq uchi "⊥" (tormozlovchi belgi kabi) — "+" strelka emas, qalin ham emas.
  3. "Oğriq, jarohat" va "Infeksiya, issiq yoki sovuq, jarrohlik" stress strelkasiga ulanmagan; "Ruhiy stress · Limbik tizim" bitta qatorda, limbik tizim ikonkasi yo'q.
  4. "Örta dönglik" strelka yonida havoda; "cAMP → Protein kinaza A / Xolesterin → pregnenolon" o'ng chetda havoda — po'stloq qutisiga ulanmagan.
  5. Gipotalamus → KRG strelkasida yashil "+" yo'q (faqat KRG → gipofiz va AKTG → po'stloqda bor).
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch78-12 bandi bo'yicha qayta chizing; ayniqsa:
  1. Qutilar o'rniga 3D yarim realistik ikonkalar: miya kesimida gipotalamus — "Gipotalamus (paraventrikulyar yadro)"; voronka — "Örta dönglik"; gipofiz — "Gipofiz oldingi bölagi"; buyrak ustidagi bez — "Buyrak usti bezi pöstloği". Gormonlar ("KRG (41 aminokislota)", "AKTG (39 aminokislota)", "Kortizol") strelka yonida kichik kartochka.
  2. Tepada uch stress manbai ("Oğriq, jarohat", "Ruhiy stress" + miya limbik tizimi ikonkasi "Limbik tizim", kichik "Infeksiya, issiq yoki sovuq, jarrohlik") bitta qalin yashil "+" strelkaga birlashib gipotalamusga borsin; ustida "Stress teskari aloqadan kuçli". "⊥" uchini o'chiring.
  3. Po'stloq ikonkasi yonida kichik ichki zanjir: "cAMP" → "Protein kinaza A" → "Xolesterin → pregnenolon", po'stloqqa chiziq bilan ulangan.
  4. Barcha pastga strelkalarda yashil "+"; kortizoldan chap chetdan qizil "−" chiziqlar gipofizga va gipotalamusga (hozirgidek).

### r-ch79-04 — Insulin muskulga glyukoza kiritadi: GLUT4 va ×15 (holat: QAYTA CHIZISH)
- **Hozir:** Tepada 3 qator abstrakt sxema (to'q sariq nuqta — glyukoza, ko'k doira — GLUT4, pushti chiziq — membrana), pastda grafik (binafsha "Insulin bilan" 0→400, kulrang "Nazorat" ≈0). Grafik o'qlari va ranglari endi to'g'ri; muskul surati va matn bloklari yo'q.
- **Xatolar:**
  1. Eski alifbo deyarli hamma yozuvda: "Mushakda glyukoza va GLUT4", "Dam olish — insulin kam", "Ovqatdan keyin — insulin ko‘p", "Yog‘ kislotalari — energiya", "Glikogen (2–3 % gacha)", "Jismoniy ish", "Qisqarish GLUT4 ni membranaga chiqaradi", "Insulin kamaygach GLUT4 ichkariga qaytadi", o'q nomlari "Hujayra ichidagi glyukoza (mg/dl)", "Hujayradan tashqari glyukoza (mg/dl)".
  2. Matn spetsifikatsiyadan farq qiladi: "Qisqarish GLUT4 ni membranaga chiqaradi" (kerak "Qisqariş GLUT4 ni çiqaradi"), "Insulin kamaygach GLUT4 ichkariga qaytadi" — "3–5 daqiqada" raqami yo'qolgan (kerak "Insulin yöqolsa — 3–5 daqiqada qaytadi"). Sarlavha spetsifikatsiyada yo'q.
  3. A panel 3D muskul tolasi emas — nuqtalar va chiziqlar; glikogen donachalari, qisqargan tola chizilmagan. "Yog‘ kislotalari — energiya", "Glikogen (2–3 % gacha)" chapda bo'sh turibdi.
  4. Legenda "● Glyukoza ● GLUT4" — ikkala nuqta bir xil qora, rasmdagi to'q sariq/ko'k ranglarga mos emas.
  5. Grafikda "Kamida ×15" chiziqlardan uzoqda, hech narsaga bog'lanmagan.
- **Tuzatish (GPT uchun):**
  1. A panelni 14-TUZATISH dagi r-ch79-04 bandi (2-band) bo'yicha qayta chizing: 3D muskul tolasi bo'lagi, 3 qator ustma-ust; GLUT4 pufakchalari, glyukoza strelkalari, glikogen donachalari, qisqargan tola ko'rinsin.
  2. Yozuvlar aynan: "Dam oliş — insulin kam", "Ovqatdan keyin — insulin köp", "Jismoniy iş", "GLUT4 pufakçasi", "Glyukoza", "Yoğ kislotalari — energiya", "Glikogen (2–3 % gaça)", "Qisqariş GLUT4 ni çiqaradi", "Insulin yöqolsa — 3–5 daqiqada qaytadi" — har biri chiziq bilan o'z tuzilmasiga.
  3. Sarlavha va rangsiz legendani o'chiring.
  4. Grafik shu shaklda qolsin, faqat o'q nomlari: "Hujayra içidagi glyukoza (mg/dl)", "Hujayradan taşqari glyukoza (mg/dl)"; "Kamida ×15" ni ikki chiziq orasiga, ularni ulovchi tik qavs bilan qo'ying.

### r-ch79-09 — Beta hujayrada insulin sekretsiyasi mexanizmi (holat: QAYTA CHIZISH)
- **Hozir:** Chapda yarim realistik hujayra surati (yadro, mitoxondriya, granulalar, kapillyar), o'ngda 1–7 raqamli matn ro'yxati, pastda "+"/"−" qatorlari va qo'shimcha gap. Badge'lar suratdagi tuzilmalarga qo'yilmagan, kanallar chizilmagan — round-1 dagi asosiy xato qolgan.
- **Xatolar:**
  1. Eski alifbo: "Beta hujayradan insulin ajralishi", "Glyukoza-6-fosfat hosil bo‘ladi", "Mitoxondriyada oksidlanish", "Sulfonilmochevinalar shu kanalga ta’sir qiladi", "Ca²⁺ kanali ochiladi", "Insulin granulalari membrana bilan qo‘shiladi".
  2. Fakt spetsifikatsiyaga zid: "Odamda asosan GLUT1 va GLUT3" (spetsifikatsiyada "GLUT2"); pastdagi "GLUT2 kemiruvchilarning beta hujayralarida ustun." — spetsifikatsiyada yo'q gap. "GLUT2" yozuvi tuzilmada yo'q.
  3. Matnli bosqichlar spetsifikatsiya yozuvlariga mos emas: "ATPga sezgir K⁺ kanali yopiladi" (kerak "ATP ga sezgir K⁺ kanali — yopiq"), "Membrana depolyarizatsiyalanadi" (kerak "Depolyarizatsiya"), "Ca²⁺ kanali ochiladi" (kerak "Ca²⁺ kanali — oçiq"), "ATP/ADP nisbati ortadi" (kerak "ATP ↑"), "Insulin ekzotsitoz orqali ajraladi" (kerak "Ekzotsitoz", "Insulin").
  4. Raqamli badge'lar suratga emas, matn ustuniga qo'yilgan; suratda GLUT2, glyukokinaza, K⁺ kanali, Ca²⁺ kanali, "+" zaryadlar, ekzotsitoz belgilanmagan. Surat (granulali hujayra + kapillyar) to'plamdagi boshqa me'da osti bezi suratlari bilan bir uslubda, kanallarsiz umumiy surat.
  5. Pastki qator "+ Aminokislotalar, GLP-1, GIP, glyukagon, atsetilxolin" va "− Somatostatin, noradrenalin" — kichik harf bilan bir qatorga birlashtirilgan (kosmetik).
- **Tuzatish (GPT uchun):**
  1. Sarlavhani, o'ngdagi matn ro'yxatini va pastki "GLUT2 kemiruvchilarning…" gapini O'CHIRING.
  2. 14-TUZATISH dagi r-ch79-09 bandi (2-band) bo'yicha yarim kesilgan 3D beta hujayra chizing, membranada kanallar ko'rinsin; 1–7 badge'lar tuzilmaning o'zida, yozuvlar aynan: 1 "GLUT (odamda asosan GLUT1, kemiruvÃ§ilarda GLUT2)", "Glyukoza" (glyukoza taÅuvÃ§isi membranada Ã§izilsin); 2 "Glyukokinaza" → "Glyukoza-6-fosfat"; 3 "Oksidlaniş" → "ATP ↑" (mitoxondriyada); 4 "ATP ga sezgir K⁺ kanali — yopiq" + dori belgisi "Sulfonilmoçevinalar"; 5 "Depolyarizatsiya" (membranada "+" belgilar); 6 "Ca²⁺ kanali — oçiq", "Ca²⁺"; 7 "Ekzotsitoz", "Insulin".
  3. Pastki qator: yashil "+": "Aminokislotalar", "GLP-1, GIP", "Glyukagon", "Atsetilxolin"; qizil uzuq "−": "Somatostatin", "Noradrenalin" — har biri alohida.

### r-ch79-12 — Qon glyukozasini boshqarish: umumiy xarita (holat: QAYTA CHIZISH)
- **Hozir:** Markazda termometr, chapda 3 ta quti (beta hujayra → insulin → jigar/muskul/yog'), o'ngda 3 ta quti (alfa → glyukagon → simpatik/kortizol), strelkalar termometrga; pastda 3 ta gap. Termometr va halqalar g'oyasi paydo bo'lgan, lekin matnli qutilar, eski alifbo va ko'p qism yo'q.
- **Xatolar:**
  1. Eski alifbo: "Qon glyukozasining boshqarilishi", "Mushakda glyukoza kirishi ↑", "Yog‘ to‘qimasida zaxiralash ↑", "Och qoringa odatiy misol", "Jigardan glyukoza chiqishi ↑", "Simpatik faollik → adrenalin", "Kortizol va o‘sish gormoni", pastdagi "Insulin ko‘payganda…", "yog‘ kislotalaridan foydalanish…".
  2. Spetsifikatsiyada yo'q prosa: "Insulin ko‘payganda glyukoza sarfi va zaxiralanishi ortadi.", "Insulin kamayganda yog‘ kislotalaridan foydalanish ortadi.", "Gipoglikemiya miya faoliyatini buzishi mumkin."; "Ovqatdan keyingi misol", "Och qoringa odatiy misol" so'zlari.
  3. Termometr belgilari qutilari termometr ustiga tushgan — trubka matnni kesib o'tadi; mmol/l qiymatlari ("4,4–5,0", "6,7–7,8") va "≈2 soatda qaytadi" yo'q.
  4. Yashil "+" va qizil uzuq "−" teskari aloqa strelkalari yo'q (insulin halqasidagi strelka "−" ekani ko'rsatilmagan); "Daqiqalar", "Soatlar–kunlar" yo'q; organ ikonkalari yo'q — faqat matnli qutilar.
  5. Almashtirgich ("Insulin köp — uglevod yoqiladi" / "Insulin kam — yoğ yoqiladi") va 2 ta qizil ramkali quti ("Miya, tör parda, jinsiy bezlar — faqat glyukoza"; "Hujayra suvsizlanişi, glyukozuriya, osmotik diurez, tomirlar şikastlanişi") yo'q.
- **Tuzatish (GPT uchun):**
  1. Sarlavha va pastdagi 3 ta gapni O'CHIRING.
  2. 14-TUZATISH dagi r-ch79-12 bandi (2–6-bandlar) bo'yicha qayta chizing; termometr belgilari trubka YONIDA bo'lsin, ustiga tushmasin: "Oç qoringa 80–90 mg/dl (4,4–5,0 mmol/l)", "Ovqatdan keyin 120–140 mg/dl (6,7–7,8 mmol/l)", "≈2 soatda qaytadi".
  3. Matnli qutilar o'rniga kichik ikonkalar: orolcha "Beta hujayra"/"Alfa hujayra", jigar "Jigar: glikogen", muskul "Muşak: glyukoza kiradi", yog' "Yoğ: saqlaş"; qatorlar "Gipotalamus → simpatik" → "Adrenalin"; "ÖG, kortizol" + "Soatlar–kunlar"; glyukagon qatoriga "Daqiqalar", "Glikogenoliz, glyukoneogenez".
  4. Insulin halqasidan shkalaga qizil uzuq "−", pastki halqalardan yashil "+".
  5. Almashtirgich belgisi va 2 ta qizil ramkali quti — yuqoridagi matnlar bilan, alifbo aynan shunday.

### r-ch79-13 — 1-tip va 2-tip qandli diabet mexanizmi (holat: QAYTA CHIZISH)
- **Hozir:** Tepada r-ch79-01 dagi orolcha surati takrorlangan, yonida 5 ta gap; pastda 2-tip uchun 1–3 raqamli 3 ta gap, eng pastda "Metabolik sindrom" ramkasi. Quti zanjirlari yo'qolgan, lekin rasm hali ham deyarli faqat matn.
- **Xatolar:**
  1. Surat takrorlangan: r-ch79-01 dagi aynan o'sha orolcha (sog' orolcha) — yemirilgan beta hujayralar, limfotsitlar, virus, DNK chizilmagan.
  2. Eski alifbo: "Insulin ishlab chiqarilishi keskin kamayadi.", "Mushak va yog‘da glyukoza o‘zlashtirilishi susayadi.", "Mushak, jigar va yog‘da…", "ko‘proq", "yetishmasa", "xos belgilar".
  3. Spetsifikatsiyada yo'q gaplar: "Autoimmun jarayon beta hujayralarni zararlaydi.", "Irsiy moyillik xavfga ta’sir qiladi.", "C-peptid darajasi pasayishi mumkin.", "Beta hujayralar dastlab ko‘proq insulin ajratishi mumkin.", "Kompensatsiya yetishmasa giperglikemiya rivojlanadi.", "Metabolik sindromga xos belgilar", "Qon bosimi ↑", "Glyukoza ↑".
  4. Kerakli yozuvlar yo'q: "Beta hujayralar yemirilgan", "Virus", "Insulin ↓↓", "C peptid ↓", "Glyukoza qonda qoladi", "Diabetning 5–10 % i", "≈14 yoş", "2-tip: 90–95 %", "30 yoşdan keyin (50–60)", "Semizlik", "Insulin rezistentligi", "Signal ötmaydi", "Giperinsulinemiya", "Beta hujayralar çarçaydi", "Gipertenziya", "Insulin rezistentligi" (ramkada).
  5. Nishon hujayra (bo'sh retseptor, GLUT4 ichkarida), semiz siluet, kattalashgan/charchagan beta hujayralar chizilmagan.
  6. Ikkinchi gap ro'yxati 1-tip qismidagi chiziq bilan ustma-ust (oxirgi gap ajratuvchi chiziqqa tegib turibdi).
- **Tuzatish (GPT uchun):**
  1. Takrorlangan orolcha suratini, sarlavhani va barcha gaplarni O'CHIRING.
  2. 14-TUZATISH dagi r-ch79-13 bandi (2–4-bandlar) bo'yicha qayta chizing: A "1-tip diabet" — yemirilgan (kulrang, siniq) beta hujayrali YANGI orolcha, limfotsitlar, virus, DNK, nishon hujayra; B "2-tip diabet" — 3 qadamli tik vaqt chizig'i rasmlar bilan; pastda "Metabolik sindrom" ramkasi: "Qorin semizligi", "Insulin rezistentligi", "Triglitserid ↑, HDL ↓", "Gipertenziya".
  3. Faqat spetsifikatsiya "Yozuvlar"i, yangi alifboda ("Beta hujayralar çarçaydi", "≈14 yoş", "30 yoşdan keyin (50–60)", "Signal ötmaydi").

### r-ch79-14 — Qandli diabet oqibatlari va diabetik koma (holat: QAYTA CHIZISH)
- **Hozir:** Tepada 3 ustunli matn sxemasi (Glyukoza ↑ / Lipoliz ↑ / Oqsil parchalanishi ↑ → rangli qutilarda belgilar), o'rtada laboratoriya qiymatlari ikki ustunli gorizontal ustunlarda (raqamlar to'g'ri), pastda DKA mezonlari. Odam silueti yo'q; B panel qo'shilgan.
- **Xatolar:**
  1. Eski alifbo: "Oqsil parchalanishi ↑", "Suvsizlanish", "Aseton hidi bo‘lishi mumkin", "Mushak massasi kamayishi", "Ozish va holsizlik", "Og‘ir ketoatsidoz misoli", "tashxisi", "uchala".
  2. Spetsifikatsiyada yo'q matn: sarlavha "Diabetik ketoatsidoz", "Insulin ta’siri yetishmaganda", "Ketogenez", "Kussmaul nafasi", "Mushak massasi kamayishi", "Darslikdagi laboratoriya misoli" va pastdagi butun blok: "Kattalarda DKA tashxisi uchun uchala mezon birga baholanadi", "Diabet tarixi yoki glyukoza ≥200 mg/dl", "β-gidroksibutirat ≥3,0 mmol/l yoki siydik ketonlari ≥2+", "pH <7,3 va/yoki HCO₃⁻ <18 mmol/l" — spetsifikatsiyadan tashqari raqamlar.
  3. A: odam silueti va a'zolarga strelkalar yo'q; "Tomirlar şikastlanişi" tarmog'i ("Infarkt, insult", "Buyrak yetişmovçiligi", "Retinopatiya, körlik", "Gangrena", "Neyropatiya"), "Glyukoza ↑ 300–1200 mg/dl", "> 200 mg/dl (11,1 mmol/l) — glyukozuriya", "Çanqoq (polidipsiya)", "Çuqur tez nafas", "pH < 7,0 — diabetik koma", "Xolesterin ↑ — ateroskleroz", "Polifagiya", "≥100 g/kun glyukoza siydikda" yo'q. "Insulin yöq yoki ta’sir qilmaydi" o'rniga "Insulin ta’siri yetishmaganda".
  4. B: legenda "Me’yor" (kerak "Normal"), "Og‘ir ketoatsidoz misoli" (kerak "Diabetik koma"); juftliklar ikki alohida ustunga ajratilgan (har ko'rsatkich bir qatorda yonma-yon emas); ustun uzunliklari har qatorda o'z shkalasida (masalan "30" keto kislota ustuni "400+" glyukoza ustuniga teng) — solishtirish chalg'itadi; ustun yozuvlarida birlik yo'q ("100" o'rniga "100 mg/dl" kerak). B shrifti mayda.
- **Tuzatish (GPT uchun):**
  1. Sarlavha, "Darslikdagi laboratoriya misoli" va pastdagi DKA mezonlari blokini O'CHIRING.
  2. A ni 14-TUZATISH dagi r-ch79-14 bandi (2-band) bo'yicha qayta chizing: markazda odam silueti, ustida "Insulin yöq yoki ta’sir qilmaydi", 3 tarmoq a'zolarga strelka bilan, yozuvlar aynan spetsifikatsiyadagidek (yangi alifbo: "Suvsizlaniş", "Oqsil işlatilişi ↑", "Oziş, holsizlik", "Yoğ işlatilişi ↑").
  3. B: har ko'rsatkich uchun bitta qatorda ikki ustun yonma-yon — ko'k "Normal", qizil "Diabetik koma"; har qatorda ikki ustun bir shkalada; uchida raqam birlik bilan: "100 mg/dl"/"400+ mg/dl", "1 mEq/l"/"30 mEq/l", "155 mEq/l"/"130 mEq/l", "27 mEq/l"/"5 mEq/l", "103 mEq/l"/"90 mEq/l", "7,4"/"6,9", "180 mg/dl"/"360 mg/dl". Qator nomlari: "Glyukoza", "Keto kislotalar", "Kationlar jami", "HCO₃⁻", "Cl⁻", "pH", "Xolesterin". Shriftni kattalashtiring.

### r-ch79-16 — Gipoglikemiya bosqichlari (insulin shoki) va diabetik komadan farqi (holat: QAYTA CHIZISH)
- **Hozir:** Faqat matn: 3 ta rangli quti (1/2/3-daraja), bitta gap, pastda 2 ustunli jadval. Shkala, bosh ikonkalari, sabab/davo qutilari yo'q — round-1 dagi holatdan farqi yo'q, faqat matn boshqacha.
- **Xatolar:**
  1. Spetsifikatsiyaga zid raqamlar va matn: "1-daraja • ≥54 va <70 mg/dl", "2-daraja • <54 mg/dl", "3-daraja • og‘ir holat", "Titrash, terlash, yurak urishi", "Chalkashlik va boshqa asab tizimi belgilari kuzatilishi mumkin", "Tiklanish uchun boshqa odam yordami kerak", "Og‘ir holat glyukozaning har qanday o‘lchangan qiymatida qayd etilishi mumkin." (spetsifikatsiyada 80–90 / 50–70 / 20–50 / < 20 bosqichlari).
  2. Eski alifbo: "Titrash, terlash", "Chalkashlik", "boshqa", "og‘ir", "o‘lchangan", "ko‘pincha", "bo‘lishi", "Chuqur".
  3. Jadval spetsifikatsiyaga mos emas: ustun "Diabetik ketoatsidoz" (kerak "Diabetik koma"); qatorlar "Glyukoza odatda past"/"Glyukoza ko‘pincha yuqori", "Keton hidi xos emas"/"Aseton hidi bo‘lishi mumkin", "Kussmaul nafasi xos emas"/"Chuqur va tez nafas bo‘lishi mumkin" (kerak qisqa "Yöq"/"Bor", "Juda past"/"Juda yuqori").
  4. Tik shkala, 4 ta bosh ikonkasi, "Gallyutsinatsiya", sabab qutisi, yashil davo qutisi, qizil ogohlantirish yo'q.
- **Tuzatish (GPT uchun):**
  1. Sarlavha, 3 quti, gap va jadvalni O'CHIRING.
  2. 14-TUZATISH dagi r-ch79-16 bandi (2–4-bandlar) bo'yicha qayta chizing: tik shkala ko'kdan qizilga 4 pog'ona, har biri yonida bosh ikonkasi: "80–90 mg/dl (4,4–5,0 mmol/l) — normal"; "50–70 (2,8–3,9): asabiylik, titraş, ter" + "Gallyutsinatsiya"; "20–50 (1,1–2,8): tutqanoq, huşdan ketiş"; "< 20: koma".
  3. Qutilar: "Köp insulin yoki insulinoma (10–15 % i xavfli)"; yashil "Vena içiga glyukoza", "Glyukagon"; qizil "Keçiksa — neyronlar doimiy şikastlanadi".
  4. Jadval: ustunlar "Gipoglikemik koma" | "Diabetik koma"; qatorlar "Aseton hidi" — "Yöq" | "Bor"; "Çuqur tez nafas" — "Yöq" | "Bor"; "Qon glyukozasi" — "Juda past" | "Juda yuqori". "<70", "<54", "Kussmaul" yozilmasin.

### r-ch79-17 — 2-tip diabet dorilari qayerda ta'sir qiladi (holat: QAYTA CHIZISH)
- **Hozir:** Chapda tekis odam silueti, ichida 1–5 raqamli doirachalar; o'ngda 5 ta sarlavha + gap; pastda 2 ta gap. Siluet va badge'lar paydo bo'lgan, lekin a'zolar chizilmagan, matn spetsifikatsiyadan butunlay farq qiladi.
- **Xatolar:**
  1. Eski alifbo: "Sulfonilmochevinalar insulin ajralishini oshiradi.", "signalni kuchaytiradi", "parchalanishini sekinlatadi", "glyukoza hosil bo‘lishini", "Mushak va yog‘ to‘qimasi", "qayta so‘rilishini", "Ovqatlanish, jismoniy faollik…", "davolashning", "ko‘rib chiqiladi"; sarlavha "2-tip diabet dorilarining ta’sir joylari" (spetsifikatsiyada yo'q).
  2. Matn spetsifikatsiya "Yozuvlar"iga mos emas: "Inkretin tizimi" (kerak "Içak"), "GLP-1 retseptor agonistlari…" (kerak "GLP-1 ga öxşaş dorilar"), "Mushak va yog‘ to‘qimasi" (kerak "Muşak va yoğ"); butun gaplar o'rniga qisqa yozuvlar kerak. "≈90 % glyukoza qaytariladi → siydikka" yo'q.
  3. Pastdagi 2 gap ("Ovqatlanish, jismoniy faollik va vazn boshqaruvi davolashning bir qismi.", "Insulin va metabolik jarrohlik individual klinik holat asosida ko‘rib chiqiladi.") — spetsifikatsiyada yo'q; kerakli 3 ikonkali qator yo'q.
  4. Siluet ichida a'zolar chizilmagan — faqat rangli doirachalar; "4" badge qo'l chetida yarmi siluetdan tashqarida kesilgan; "3" (jigar) ko'krak qafasi yuqorisida, "5" (buyrak) qorin oldida — joylashuv noaniq.
- **Tuzatish (GPT uchun):**
  1. Sarlavhani, o'ngdagi barcha gaplarni va pastdagi 2 gapni O'CHIRING.
  2. Siluet ichida 5 ta kichik 3D a'zo chizing, badge a'zoning ustida: 1 me'da osti bezi (qorin yuqorisi markazda), 2 ichak (qorin pastida), 3 jigar (o'ng qovurg'a ostida), 4 muskul va yog' (son/qorin devorida, siluet ichida, kesilmasin), 5 buyrak (bel sohasida).
  3. Har badge yonida faqat shu yozuvlar: 1 "Me’da osti bezi": "Sulfonilmoçevinalar — insulin ↑"; 2 "Içak": "GLP-1 ga öxşaş dorilar", "DPP-4 ingibitorlari"; 3 "Jigar": "Metformin — glyukoza çiqişi ↓"; 4 "Muşak va yoğ": "Tiazolidindionlar — sezgirlik ↑"; 5 "Buyrak": "SGLT2 ingibitorlari", "≈90 % glyukoza qaytariladi → siydikka".
  4. Pastda 3 kichik ikonka bilan qator: "Turmuş tarzi: harakat, kaloriya ↓, oziş", "Keç bosqiçda — insulin", "Bariatrik jarrohlik".

### r-ch80-02 — Kalsiy shkalasi: tetaniyadan kalsinozgacha (karpopedal spazm) (holat: QAYTA CHIZISH)
- **Hozir:** Tik termometr (pastki yarmi ko'k, yuqorisi qizil) va 4 ta belgi. Spec matni yo'qolgan. Lekin round-1 dagi yaxshi chizilgan qo'l (karpopedal spazm) butunlay olib tashlangan, shkala belgilari spec'ga mos emas.
- **Xatolar:**
  1. B panel (karpopedal spazmli qo'l) yo'q — round-1 da bor edi, endi yo'qolgan.
  2. Shkala belgilari noto'g'ri: "≥14 mg/dl", "12–14 mg/dl", "≈6–7 mg/dl" — spec'da yo'q. Kerakli 7 ta belgidan faqat 9,4 bor; "4 (≈1,0) — ölim", "6 (≈1,5) — tetaniya", "−35 %", "12 (≈3,0) — MNT susayadi", "15 (≈3,7) — aniq belgilar", "17 (≈4,2) — kalsiy fosfat çökadi" yo'q.
  3. "≈9,4 mg/dl — Darslikdagi umumiy kalsiy misoli" — kerak "9,4 (2,4 mmol/l) — normal", yashil zona yo'q.
  4. "Og‘ir gipokalsiyemiya misoli", "Og‘ir giperkalsiyemiya", "Holat va ko‘tarilish tezligiga qarab belgilar", "Belgilarga ionlashgan kalsiy va o‘zgarish tezligi ham ta’sir qiladi." — spec'da yo'q gaplar, eski alifbo.
  5. "QT uzayishi" — spec'da yo'q. "Holsizlik, qabziyat, QT qisqarishi mumkin." va "Tetaniya, karpopedal va hiqildoq spazmi, tutqanoq…" — gap shaklida; kerakli alohida yozuvlar ("Nervlar qözğaluvçan (Na⁺ ↑)", "Reflekslar sust", "Iştaha yöq, qabziyat") yo'q.
  6. Shkala yonida "Gipokalsiyemiya" / "Giperkalsiyemiya" yozuvlari va o'q nomi "Plazma kalsiysi (mg/dl)" yo'q.
  7. Rasm pastki 1/3 qismi bo'sh, tepada sarlavha.
- **Tuzatish (GPT uchun):**
  1. Sarlavha va barcha gaplarni o'chiring. Shakl tikka 1100×2000: tepada A (shkala), pastda B (qo'l).
  2. A: termometr o'qi "Plazma kalsiysi (mg/dl)". Pastdan tepaga teng masshtabda belgilar: "4 (≈1,0) — ölim" (to'q qizil), "6 (≈1,5) — tetaniya" (yonida "−35 %"), kichik belgi "6–7 — bezlar olib taşlansa 2–3 kunda", yashil zona "9,4 (2,4 mmol/l) — normal", "12 (≈3,0) — MNT susayadi", "15 (≈3,7) — aniq belgilar", "17 (≈4,2) — kalsiy fosfat çökadi".
  3. Pastki ko'k yarmi yonida sarlavha "Gipokalsiyemiya" va ostida: "Nervlar qözğaluvçan (Na⁺ ↑)", "Tetaniya, tutqanoq", "Hiqildoq spazmi". Yuqori qizil yarmi yonida "Giperkalsiyemiya": "Reflekslar sust", "QT qisqaradi", "Iştaha yöq, qabziyat".
  4. B: round-1 dagi qo'l chizmasini qaytaring (14-TUZATISH dagi r-ch80-02 band, 4-punkt): bilak va kaft bukilgan, barmoqlar to'g'ri va birga, bosh barmoq kaftga aniq qisilgan; ostida "Karpopedal spazm".

### r-ch80-03 — Kunlik kalsiy balansi (holat: QAYTA CHIZISH)
- **Hozir:** Spec matni o'rniga endi sxema bor: 7 ta quti va strelkalar, barcha raqamlar to'g'ri, buyrak strelkalari qalin. Lekin faqat matnli qutilar (3D ikonkalar yo'q) va strelka yozuvlari noto'g'ri strelkalar yonida turibdi.
- **Xatolar:**
  1. Strelka yozuvlari joyi noto'g'ri: "So‘rilish 350 mg/kun" Ovqat→Ichak strelkasi bilan Hujayralar strelkasi orasida osilib turibdi (kerak Ichak→markaz yashil strelkasi ustida); "Sekretsiya 250 mg/kun" Ichak→Najas strelkasi yonida (kerak markaz→Ichak qizil strelkasi yonida); "Filtratsiya 9980 mg/kun" Hujayralar↔markaz strelkalari yonida (kerak markaz→Buyrak qalin strelkasi ustida); "Reabsorbsiya 9880 mg/kun" Buyrak→Siydik strelkasi yonida (kerak Buyrak→markaz qaytuvchi strelka ostida).
  2. "Cho‘kish 500" va "Rezorbsiya 500" strelkalardan uzoqda, qaysi strelka qaysi ekanligi bilinmaydi.
  3. 3D ikonkalar yo'q: sut stakani, ichak, son suyagi, buyrak — faqat qutilar (umumiy qoida 2).
  4. Eski alifbo: "So‘rilish", "Ichak", "Hujayradan tashqari suyuqlik", "Cho‘kish".
  5. Pastki yig'indi "1000 mg/kun = 900 mg/kun + 100 mg/kun" — kerak "Kirdi 1000 = çiqdi 900 + 100".
  6. Strelka yozuvlari juda mayda (telefonda o'qilmaydi); tepada sarlavha.
- **Tuzatish (GPT uchun):**
  1. Joylashuvni saqlang, lekin qutilarni 3D ikonkalarga almashtiring: chap tepada sut stakani "Ovqat 1000 mg/kun"; chapda tik 3D ichak "Içak"; pastda gorizontal son suyagi "Suyak 1 000 000 mg"; o'ngda 3D buyrak "Buyrak"; markazda katta quti "Hujayradan taşqari suyuqlik 1300 mg", ustida kichik quti "Hujayralar 13 000 mg" (⇄).
  2. Har yozuvni o'z strelkasining USTIGA qo'ying: Içak→markaz "Söriliş 350 mg/kun"; markaz→Içak "Sekretsiya 250 mg/kun"; Içak→pastga "Najas 900 mg/kun"; markaz→Buyrak (eng qalin) "Filtratsiya 9980 mg/kun"; Buyrak→markaz (qalin) "Reabsorbsiya 9880 mg/kun"; Buyrak→pastga (ingichka) "Siydik 100 mg/kun"; markaz→Suyak "Çökiş 500 mg/kun"; Suyak→markaz "Rezorbsiya 500 mg/kun".
  3. Eng pastda: "Kirdi 1000 = çiqdi 900 + 100". Sarlavhani o'chiring, yozuvlarni kattalashtiring.

### r-ch80-04 — Kortikal va trabekulyar suyak (holat: QAYTA CHIZISH)
- **Hozir:** Round-1 dagi yaxshi 3D son suyagi kesimi o'rniga oddiy flat "kapsula" (uzun yumaloq to'rtburchak) chizilgan; 7 ta strelkali yozuv bor. Matn bloklari yo'qolgan, lekin rasm sifati keskin pasaygan — bu son suyagiga o'xshamaydi.
- **Xatolar:**
  1. Shakl son suyagi yuqori uchi emas (bosh, bo'yin, epifiz kengayishi yo'q) — oddiy kapsula.
  2. "Tog‘ay" suyak ICHIDA, kortikal qatlam ostidagi ko'k chiziq sifatida chizilgan; tog'ay bo'g'im yuzasini TASHQARIDAN qoplashi kerak.
  3. Qizil ilik butun ichki qismni (diafiz bo'ylab ham) to'ldirgan; diafizda "Ilik böşliği" strelkasi qizil zonaga tegadi — sariq ilik bilan bo'shliq farqi yo'q.
  4. Trabekulyar to'r — bir necha tasodifiy chiziqcha; pastda kattalashtirilgan trabekula doirasi va "Trabekulalar" yozuvi yo'q.
  5. Yon raqamlar yo'q: "Kortikal ≈80 %", "Trabekulyar ≈20 % — almaşinuv tez", "Qizil ilik — qon hujayralari".
  6. Eski alifbo: "Tog‘ay", "Epifiz chizig‘i", "Ilik bo‘shlig‘i"; "Kortikal suyak" (kerak "Kortikal (kompakt) suyak"), "Trabekulyar suyak" (kerak "Trabekulyar (ğovak) suyak"). Pastdagi gap "Kortikal qatlam zich, trabekulalar esa ichkarida to‘r hosil qiladi." — ortiqcha.
- **Tuzatish (GPT uchun):**
  1. Round-1 dagi 3D son suyagi kesimini qaytaring (o'sha render yaxshi edi) va 14-TUZATISH dagi r-ch80-04 bandini to'liq bajaring: kesimni diafizgacha davom ettiring, ichida "Ilik böşliği" + sariq "Sariq ilik"; bosh ostida oq ingichka "Epifiz çiziği"; bo'g'im yuzasida havorang "Tögay".
  2. Strelkalar: "Tögay" (bosh ustidagi havorang qatlam), "Kortikal (kompakt) suyak" (diafiz devori), "Epifiz çiziği", "Trabekulyar (ğovak) suyak" (boshdagi to'r), "Qizil ilik" (to'r orasidagi qizil), "Ilik böşliği", "Sariq ilik" (diafiz ichidagi sariq).
  3. Suyak OSTIDA doira: kattalashtirilgan krem trabekulalar va orasida qizil ilik, yozuv "Trabekulalar".
  4. Yon yozuvlar: "Kortikal ≈80 %", "Trabekulyar ≈20 % — almaşinuv tez", "Qizil ilik — qon hujayralari". Pastki gap va sarlavhani o'chiring.

### r-ch80-07 — Osteoklast hosil bo'lishi va suyak rezorbsiyasi: RANKL va OPG (holat: QAYTA CHIZISH)
- **Hozir:** Uchta oval "quti" (Osteoblast, Preosteoklast, Osteoklast) strelkalar bilan, pastda suyak bo'lagi, chuqurcha va osteotsitlar. Takroriy render yo'qolgan, lekin hujayralar chizilmagan — bu yana quti zanjiri.
- **Xatolar:**
  1. Hujayralar oddiy ovallar ichida so'z: osteoklast ko'p yadroli emas, "Burmali çegara" yo'q, preosteoklast membranasida "RANK" retseptori yo'q, RANKL molekulasi chizilmagan ("RANKL → RANK" strelka ustida yozuv).
  2. "M-CSF" OPG ning to'xtatish chizig'i ustiga tushgan — matn va chiziq ustma-ust; M-CSF osteoblastdan chiqmaydi.
  3. OPG chizig'i osteoblast→preosteoklast strelkasiga tegadi, RANKL molekulasini ushlab turgani ko'rinmaydi; yozuv "OPG RANKLni tutadi" (kerak "OPG (aldovçi)").
  4. "Kislota va fermentlar" osteoklast strelkalaridan chapda, hech narsaga ulanmagan; kerak alohida "Kislotalar" va "Lizosoma fermentlari".
  5. "Rezorbsiya chuqurchasi" — kerak "Rezorbsiya joyi". Osteotsitlar o'simtalar bilan bir-biriga bog'lanmagan.
  6. Yo'q yozuvlar: "PTG" va "D vitamini" alohida (hozir "PTG va faol D vitamini"), "Osteoklastda PTG retseptori yöq", "Estrogen → OPG ↑", "Glyukokortikoidlar → RANKL ↑, OPG ↓" (hozir noaniq gap "Glyukokortikoidlar RANKL/OPG muvozanatini o‘zgartiradi.").
  7. RANKL ↑ yashil "+" va OPG ↓ qizil uzuq "−" belgilari yo'q.
  8. Eski alifbo: "Qo‘shilish", "chuqurchasi", "ko‘paytirishi", "o‘zgartiradi".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-07 bandini (2–5-punktlar) to'liq bajaring, ovallar o'rniga 3D hujayralar bilan:
  1. Feruza "Osteoblast" (bir yadroli, suyak yuzasida); unga tepadan alohida "PTG" va "D vitamini" strelkalari retseptorga.
  2. Osteoblast membranasidan chiqqan "RANKL" molekulalari (yashil "+", "↑"), alohida "M-CSF"; erkin "OPG (aldovçi)" molekulasi bitta RANKL ni ushlab turibdi (qizil uzuq "−", strelka RANKL ga).
  3. "Preosteoklast" membranasida "RANK" retseptori, unga RANKL bog'langan; bir necha preosteoklast qo'shilib → katta ko'p yadroli to'q pushti "Osteoklast"; suyakka qaragan "Burmali çegara"; undan ikki xil strelka "Kislotalar" va "Lizosoma fermentlari"; ostidagi chuqurcha "Rezorbsiya joyi".
  4. Suyak ichida o'simtalari bilan bir-biriga ulangan "Osteotsitlar".
  5. O'ng chekkada: "Estrogen → OPG ↑", "Glyukokortikoidlar → RANKL ↑, OPG ↓", kichik eslatma "Osteoklastda PTG retseptori yöq". Sarlavha va gaplarni o'chiring.

### r-ch80-08 — D vitaminining faollashuvi va ta'siri (holat: QAYTA CHIZISH)
- **Hozir:** Faqat matn: 5 ta raqamli doira va yonida gaplar (Teri, Jigar, Buyrak, Ichak epiteliysi, Qon). Quti zanjiri o'rniga raqamli ro'yxat — rasm yo'q.
- **Xatolar:**
  1. Birorta ham a'zo chizilmagan (teri, jigar, buyrak, ichak epiteliysi hujayrasi) — umumiy qoida 2.
  2. Teskari aloqalar yo'q: 25(OH)D₃ → jigarga qizil uzuq "−"; PTG → buyrakka yashil "+"; "Plazma Ca²⁺ ↑" → PTG ga qizil uzuq "−" (hozir faqat matnda "Ca²⁺ ↑ → PTG ↓").
  3. Yo'q yozuvlar: "Ultrabinafşa nur" (hozir "UVB"), "Xolekalsiferol (D₃)", "Ovqatdan", "D₃ — oylab saqlanadi", "24,25(OH)₂D₃ — deyarli faol emas", "< 1/1000", "Işqoriy fosfataza", "Fosfat sörilişi ↑", "Buyrak: reabsorbsiya ↑ (kuçsiz)", "Suyak: oz dozada mineralizatsiya ↑", "Katta dozada rezorbsiya ↑".
  4. Spec'da yo'q so'zlar: "(kalsidiol)", "(kalsitriol)", "Qon".
  5. Eski alifbo: "Ichak epiteliysi", "ishtirokida", "so‘rilishi", "kuchaytiradi", "faollashuvni".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-08 bandini (2–3-punktlar) bajaring. Qisqacha:
  1. Gaplarni o'chiring. Tepadan pastga 3D ikonkalar, 1–5 raqam bilan: 1 teri bo'lagi + quyosh "Teri", "Ultrabinafşa nur" → "7-degidroxolesterin" → "Xolekalsiferol (D₃)"; yonida ovqat ikonkasi "Ovqatdan". 2 3D jigar "Jigar" → "25(OH)D₃"; 25(OH)D₃ dan jigar qadamiga qizil uzuq "−"; "D₃ — oylab saqlanadi". 3 3D buyrak "Buyrak" → "1,25(OH)₂D₃ — faol şakl"; "PTG" yashil "+" shu strelkaga; yon tarmoq "24,25(OH)₂D₃ — deyarli faol emas"; kichik "< 1/1000".
  2. 4 ichak epiteliy hujayrasi rasmi "Içak epiteliysi": apikal tomonda "Kalbindin", membranada "Ca²⁺-ATPaza", "Işqoriy fosfataza" → "Ca²⁺ sörilişi ↑", "Fosfat sörilişi ↑".
  3. 5 "Plazma Ca²⁺ ↑" → qizil uzuq "−" PTG ga qaytadi.
  4. Yon tomonda kichik ikonkalar: "Buyrak: reabsorbsiya ↑ (kuçsiz)", "Suyak: oz dozada mineralizatsiya ↑", "Katta dozada rezorbsiya ↑".

### r-ch80-14 — PTG ta'sirlari: suyak, buyrak, ichak (teskari aloqa) (holat: QAYTA CHIZISH)
- **Hozir:** 5 ta matnli quti ketma-ket tepadan pastga (bez → suyak → buyrak → ichak → plazma), o'ngda qizil uzuq qaytish chizig'i. Takroriy renderlar yo'qolgan, lekin hech qanday a'zo chizilmagan.
- **Xatolar:**
  1. Faqat matnli qutilar — 3D a'zo ikonkalari (bez, suyak, buyrak, ichak) yo'q (umumiy qoida 2).
  2. Mantiq noto'g'ri: strelkalar suyak → buyrak → ichak ketma-ket (go'yo suyak buyrakni, buyrak ichakni boshqaradi). Kerak: PTG dan suyak va buyrakka ALOHIDA strelka; faqat ichak buyrak orqali (1,25(OH)₂D₃).
  3. Spec'da yo'q / noto'g'ri yozuvlar: "CaSR signali susayadi", "Ca²⁺ qayta so‘rilishi ↑ • fosfat chiqishi ↑ • kalsitriol ↑", "Kalsitriol orqali Ca²⁺ va fosfat so‘rilishi ↑", "Fosfat odatda ↓".
  4. Yo'q yozuvlar: "Ca²⁺ reabsorbsiyasi ↑ (Henle qovuzloği, distal kanalça)", "Fosfat reabsorbsiyasi ↓ (proksimal kanalça)", "Mg²⁺ reabsorbsiyasi ↑", "1,25(OH)₂D₃ ↑", "Plazma fosfati ↓"; "Plazma Ca²⁺ ↓" alohida boshlang'ich belgi sifatida yo'q.
  5. Eski alifbo: "Ichak", "chiqadi", "so‘rilishi", "chiqishi".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-14 bandini (2–5-punktlar) bajaring:
  1. Tepada: "Plazma Ca²⁺ ↓" → "CaSR" → 3D bez ikonkasi "Qalqonsimon bez oldi bezlari" → "PTG ↑".
  2. PTG dan ikki alohida yashil strelka: (a) 3D suyak bo'lagi "Suyak": "Rezorbsiya ↑", "Ca²⁺, fosfat qonga"; (b) 3D buyrak (buyrak usti bezisiz) "Buyrak": "Ca²⁺ reabsorbsiyasi ↑ (Henle qovuzloği, distal kanalça)", "Fosfat reabsorbsiyasi ↓ (proksimal kanalça)", "Mg²⁺ reabsorbsiyasi ↑", "1,25(OH)₂D₃ ↑".
  3. Buyrakdan (1,25(OH)₂D₃ dan) 3D ichakka strelka: "Içak" — "Ca²⁺, fosfat sörilişi ↑". PTG dan ichakka to'g'ridan-to'g'ri strelka BO'LMASIN.
  4. Uchala nishondan pastga yig'iluvchi strelkalar → "Plazma Ca²⁺ ↑" → qizil uzuq "−" chiziq bezga qaytadi. Chetda: "Plazma fosfati ↓".

### r-ch80-15 — Plazma kalsiyini himoya qilish chiziqlari (holat: QAYTA CHIZISH)
- **Hozir:** Tepada 2 ta matnli quti (↔), pastda 4 ta raqamli doira va gaplar. Spec matn bloki yo'qolgan, lekin rasm yo'q — matnli ro'yxat.
- **Xatolar:**
  1. Ikonkalar yo'q: xavf paneli (tarozi/idish, ichak), har qatorda soat ikonkasi, suyak ikonkasi.
  2. Fakt: "Kalsiy pasayishiga bir necha daqiqada javob beradi." — spec: "2. PTG — 3–5 daqiqada" (Ca oshgandan 3–5 daqiqada sekretsiya kamayadi). "3–5" raqami yo'q.
  3. Yo'q yozuvlar: "Mitoxondriyalar ≈10 g", "4. Uzoq muddat: PTG + D vitamini", "Içakdan söriliş", "Siydik bilan çiqariş" (alohida), "PTG suyakdan 1 yil va undan köp", "Bufer" (yorliq sifatida).
  4. Matn spec'dan farq qiladi: "Hujayradan tashqari suyuqlik ≈1 g kalsiy" (kerak "Hujayradan taşqari suyuqlikda ≈1 g Ca"), "Ichakdan oqim soatiga 0,3 g gacha" (kerak "Soatiga 0,3 g gaça"), "Almashinadigan suyak tuzlari (5–10 g)" (kerak "1. Almaşinadigan tuzlar (5–10 g)"), "Paratireoid gormon (PTG)", "PTG va D vitamini". Ortiqcha "Darslik misolida".
  5. Eski alifbo hamma joyda: "tashqari", "Ichakdan", "gacha", "Almashinadigan", "almashinadi", "necha", "ko‘tarilganda", "so‘rilish", "chiqish", "boshqaradi".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-15 bandini (2–3-punktlar) bajaring:
  1. Barcha gaplarni o'chiring. Tepada: idish/tarozi ikonkasi "Hujayradan taşqari suyuqlikda ≈1 g Ca" ⇄ ichak ikonkasi "Soatiga 0,3 g gaça".
  2. 4 qator ustma-ust, har birining chapida soat ikonkasi (pastga qarab soat strelkasi uzunroq vaqtni ko'rsatsin):
     - suyak ikonkasi + yorliq "Bufer": "1. Almaşinadigan tuzlar (5–10 g)", "Yarmi ≈70 daqiqada", kichik mitoxondriya ikonkasi "Mitoxondriyalar ≈10 g";
     - bez ikonkasi: "2. PTG — 3–5 daqiqada";
     - "3. Kalsitonin";
     - "4. Uzoq muddat: PTG + D vitamini" → ichak ikonkasi "Içakdan söriliş", buyrak ikonkasi "Siydik bilan çiqariş"; izoh "PTG suyakdan 1 yil va undan köp".

### r-ch80-16 — Giperparatireoz va gipoparatireoz (holat: QAYTA CHIZISH)
- **Hozir:** Faqat matn: 3 ta rangli sarlavha va har birida 3 tadan gap. Spec matni o'rniga GPT o'zi yozgan umumiy gaplar; ikonkalar yo'q.
- **Xatolar:**
  1. Ikonkalar yo'q (kistali suyak, toshli buyrak, hiqildoq); qizil/ko'k ramkalar yo'q (umumiy qoida 2, 6-tekshiruv).
  2. Raqamlar yo'q: "Ca ↑ 12–15 mg/dl (≈3,0–3,7 mmol/l)", "Ca > 17 mg/dl — kalsiy çökadi", "Ca 9,4 → 6–7 mg/dl (2–3 kun)", "Fosfat 2 baravargaça ↑", "D vitamini + 1–2 g kalsiy".
  3. Yo'q yozuvlar: "Bez ösmasi" (hozir "paratireoid adenoma"), "Ayollarda köproq", "Fibroz-kistoz osteit", "Işqoriy fosfataza ↑", "MNT susayadi, qabziyat, peptik yara", "Ca past → PTG ↑", "Osteomalyatsiya".
  4. Noaniq/spec'da yo'q gaplar: "Kalsiy va fosfat darajalari asosiy sababga bog‘liq.", "Davolash tanlovi klinik holat va tahlillarga asoslanadi.", "fosfat pasayishi mumkin".
  5. Ikkilamchi blok to'q sariq rangda — spec: birlamchi qizil, ikkilamchi va gipoparatireoz ko'k.
  6. Eski alifbo: "Birlamchi", "Ikkilamchi", "Ko‘pincha", "toshlari", "sinishlar", "yetishmasligi", "yetishmovchiligi", "og‘ir".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-16 bandini (2–4-punktlar) to'liq bajaring: 3 ta ramkali blok (1 — qizil, 2 va 3 — ko'k), har birida kichik 3D ikonkalar (kistali suyak, toshli buyrak, hiqildoq) va faqat spec "Yozuvlar" dagi so'zlar, harfma-harf. Hozirgi barcha gaplarni o'chiring.

### r-ch80-17 — Raxit, osteomalyatsiya va osteoporoz (holat: QAYTA CHIZISH)
- **Hozir:** Faqat matn: 3 ta rangli sarlavha va gaplar. Takroriy son suyagi renderi yo'qolgan, lekin hech qanday rasm yo'q.
- **Xatolar:**
  1. Talab qilingan chizmalar yo'q: O shaklli oyoqli bola, osteoporozli umurtqa, raxit va osteoporoz suyak kesimi doiralari (umumiy qoida 2; 6-tekshiruv).
  2. Yo'q yozuvlar: "Ca biroz ↓", "Fosfat ança ↓", "PTG ↑", "Kalsiylanmagan osteoid", "Ca < 7 mg/dl — tetaniya", "Steatoreya", "Buyrak raxiti", "D vitaminiga çidamli raxit", "Matriks kam", "Oqsil yetişmasligi", "C vitamini yetişmasligi", "Kuşing sindromi", pastki farq qatori "Tuz kam, osteoid köp" | "Matriksning özi kam".
  3. Spec'da yo'q gaplar: "O‘sish plastinkasi … kengayishi mumkin", "malabsorbsiya", "glyukokortikoidlar", "Umurtqa, son suyagi va bilak sinish xavfi ortadi", "mikroarxitekturasi".
  4. Eski alifbo: "o‘sayotgan", "O‘sish", "almashinuvi", "bo‘lishi", "qiyshayishi", "yo‘qotilishi", "yomonlashadi", "oshiradi".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-17 bandini (2–5-punktlar) to'liq bajaring: 3 blok ustma-ust; 1 — yarim realistik O shaklli oyoqli bola (yuz realistik emas) + doira (qalin och mineralsiz qatlam "Kalsiylanmagan osteoid"); 2 — "Osteomalyatsiya (kattalar)" sabablari ikonkalar bilan; 3 — umurtqa (siyrak ingichka trabekulalar) + doira (siyrak, lekin to'q mineralli suyak "Matriks kam") va sabablar ro'yxati; pastda farq qatori. Faqat spec "Yozuvlar" dagi so'zlar.

### r-ch80-18 — Tish tuzilishi (holat: QAYTA CHIZISH)
- **Hozir:** Round-1 dagi yaxshi 3D oziq tish kesimi o'rniga oddiy flat sxema; o'ngda 7 ta strelkali yozuv, chapda Toj/Bo‘yin/Ildiz. Spec matni yo'qolgan, lekin qatlamlar noto'g'ri chizilgan va strelkalar noto'g'ri joyga ko'rsatadi.
- **Xatolar:**
  1. Qatlamlar noto'g'ri: tashqi kulrang va krem qatlamlar tojdan ildiz uchigacha bir xil davom etadi — emal ildizni ham qoplagandek, sement tojni ham qoplagandek (spec DIQQAT: emal faqat tojda, sement faqat ildizda).
  2. "Emal" strelkasi to'q sariq qatlamga (dentinga) tegadi, emalga emas.
  3. "Sement" strelkasi ildizdagi to'q sariq qatlamga (dentinga) tegadi.
  4. "Periodontal boylam" strelkasi ildizning tashqi kulrang qatlamiga tegadi (bu qatlam tojda ham bor — demak tish qatlami); tish bilan suyak orasidagi alohida tolali qatlam chizilmagan. Yozuv spec'da "Periodontal membrana".
  5. Yo'q: "Dentin kanalçalari", "Odontoblastlar" (faqat gapda), "Jağ suyagi" (hozir "Alveolyar suyak"), chapdagi qavslar (faqat so'zlar), yon izohlar "Emal — tiş çiqqandan keyin hosil bölmaydi", "Dentinda tomir yöq", "Sement — yoş bilan qalinlaşadi", "Old tişlar ≈23–45 kg", "Oziq tişlar ≈68–91 kg".
  6. Ortiqcha gaplar: "Emal tojni qoplaydi. Sement ildiz yuzasini qoplaydi.", "Odontoblastlar pulpa chetida joylashadi va dentin hosil qiladi."
  7. Eski alifbo: "Bo‘yin", "Tish tuzilishi" sarlavhasi.
- **Tuzatish (GPT uchun):**
  1. Round-1 dagi 3D tish renderini qaytaring (u yaxshi edi) va 14-TUZATISH dagi r-ch80-18 bandini bajaring: ildizni uchigacha ko'rsating.
  2. Qatlamlar: oq "Emal" — FAQAT tojda, bo'yinda tugaydi; ostida "Dentin" (ingichka chiziqlar "Dentin kanalçalari"); markazda pushti "Pulpa", chetida bir qator hujayra "Odontoblastlar"; ildiz tashqarisida ingichka qatlam "Sement" — FAQAT ildizda; sement bilan suyak orasida tolali qatlam "Periodontal membrana"; atrofda "Jağ suyagi", bo'yin atrofida "Milk".
  3. Har strelka aynan o'z qatlamiga tegsin: "Emal" — tojdagi oq qatlamga; "Sement" — ildiz tashqi qatlamiga; "Periodontal membrana" — tish bilan suyak orasidagi tirqishga.
  4. Chapda uchta qavs: "Toj", "Böyin", "Ildiz". Yon izohlar: "Emal — tiş çiqqandan keyin hosil bölmaydi", "Dentinda tomir yöq", "Sement — yoş bilan qalinlaşadi"; pastda "Old tişlar ≈23–45 kg", "Oziq tişlar ≈68–91 kg". Sarlavha va 2 ta gapni o'chiring.

### r-ch80-19 — Tishning rivojlanishi va chiqishi (holat: QAYTA CHIZISH)
- **Hozir:** 3 ta flat bosqich (kurtak, "toj shakllanishi", chiqish) va yonida gaplar; pastda "Sut tishlari 20 ta • Doimiy tishlar odatda 28–32 ta". Spec matni yo'qolgan, lekin rasmlarda birorta strelkali yozuv yo'q va 2-bosqich noto'g'ri.
- **Xatolar:**
  1. 2-bosqich ("Toj shakllanishi") — to'liq shakllangan, ildizli tish (18-rasmdagi sxemaning nusxasi); ameloblastlar va odontoblastlar qatorlari ko'rinmaydi, alveolyar suyak ko'rsatilmagan.
  2. 3-bosqichda doimiy tish kurtagi (binafsha doira) sut tishi ildizini yemirmaydi — ildiz butun; doira nomsiz.
  3. Hech bir tuzilma strelka bilan belgilanmagan: "Oğiz epiteliysi", "Tiş plastinkasi", "Sut tişi emal organi", "Pulpa kurtagi", "Doimiy tiş kurtagi", "Ameloblastlar → emal", "Odontoblastlar → dentin", "Alveolyar suyak", "Çiqayotgan tiş" — faqat gaplarda.
  4. Raqamlar to'liq emas: "Sut tişlari — 20 ta (7 oy – 2 yoş)" dagi "(7 oy – 2 yoş)" yo'q; "Tiroid gormoni, ÖG — tezlaştiradi" yo'q.
  5. Spec'da yo'q: "tish so‘rg‘ichi", "Toj shakllanishi", "Chiqish va almashinish", "odatda". Eski alifbo hamma joyda: "Tish", "Og‘iz", "bo‘ladi", "chiqadi", "tishlari".
  6. Yon gaplar mayda (telefonda o'qilmaydi).
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch80-19 bandini (2–3-punktlar) bajaring. Qo'shimcha:
  1. Barcha gaplarni o'chiring, o'rniga strelkali yozuvlar.
  2. A: yuqori chiziqdan pastga tushgan tasma "Tiş plastinkasi", yuqori qatlam "Oğiz epiteliysi", qo'ng'iroq shakli "Sut tişi emal organi", ichidagi och sariq "Pulpa kurtagi", yonidagi kichik doira "Doimiy tiş kurtagi".
  3. B: ildizsiz, hali shakllanayotgan toj; tashqi qator hujayralar "Ameloblastlar → emal", ichki qator "Odontoblastlar → dentin"; atrofidagi suyak "Alveolyar suyak". To'liq ildizli tishni chizmang.
  4. C: "Çiqayotgan tiş" (yuqoriga strelka); ostidagi "Doimiy tiş kurtagi" sut tishi ildizini yemirgan (ildiz qisqargan, yemirilgan joy ko'rinadi).
  5. Yon raqamlar: "Sut tişlari — 20 ta (7 oy – 2 yoş)", "Doimiy tişlar — 28–32 ta", "Tiroid gormoni, ÖG — tezlaştiradi".

### r-ch81-01 — Erkak jinsiy a'zolari va moyak tuzilishi (holat: QAYTA CHIZISH)
- **Hozir:** Tepada sarlavha "Moyak va urug‘ning o‘tish yo‘li", ostida bir nechta rangli oval (siydik pufagi, prostata, urug' pufakchasi, moyak, ortiq) va ularni aylanib o'tadigan siniq sariq chiziq; pastda 6 ta quti zanjiri. Anatomik kesim umuman yo'q.
- **Xatolar:**
  1. Eski alifbo: sarlavha "Moyak va urug‘ning o‘tish yo‘li", "Urug‘ yo‘li", "Urug‘ pufakchasi", "Otuvchi yo‘l", "Moyak ortig‘i", "Moyak to‘ri", "Chiqaruvchi kanalchalar", "Urug‘ kanalchalari", "Moyak ortig‘i boshi"; "Siydik pufagi" (kerak "Siydik pufaği").
  2. Sarlavha va "Moyakdagi kanalchalar ketma-ketligi" spetsifikatsiyada yo'q.
  3. A — sagittal chanoq kesimi emas, ovallar; olat, uretra, bulbouretral bez, to'g'ri ichak, yorg'oq, ampula chizilmagan; sariq yo'l moyakdan chiqib siydik pufagining OLDIDAN va tepasidan aylanadi, urug' pufakchasiga ulanmaydi, uretra/tashqariga chiqmaydi.
  4. "Uretra", "Otuvchi yo‘l", "Moyak" yozuvlari havoda, hech narsaga ulanmagan; "Moyak" pastki chapda bo'sh joyda.
  5. B — moyak kesimi o'rniga quti zanjiri; "Tanasi va dumi" bitta quti (kerak alohida "Moyak ortiği tanasi", "Moyak ortiği dumi"); "Moyak arteriyasi", "900 tagaça kanalça, har biri > 0,5 m", "Moyak ortiği ≈6 m", "Ğovak töqima", "Olat başçasi", "Preputsiy", "Yorğoq", "Töğri içak", "Bulbouretral bez", "Uruğ yöli ampulasi" umuman yo'q.
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-01 bandini to'liq bajaring, qo'shimcha:
  1. Sarlavhalarni yozmang. Hamma yozuv yangi alifboda, aynan spetsifikatsiyadagidek: "Siydik pufaği", "Prostata bezi", "Uruğ pufakçasi", "Uruğ yöli ampulasi", "Otuvçi yöl", "Bulbouretral bez", "Siydik çiqariş kanali (uretra)", "Ğovak töqima", "Olat başçasi", "Preputsiy", "Moyak", "Moyak ortiği", "Yorğoq", "Uruğ yöli", "Töğri içak", "Uruğ kanalçalari", "Moyak töri", "Çiqaruvçi kanalçalar", "Moyak ortiği başi", "Moyak ortiği tanasi", "Moyak ortiği dumi", "Moyak arteriyasi".
  2. A — haqiqiy yarim-3D o'rta sagittal kesim (ovallar emas); sariq yo'l siydik pufagining ORQASIDAN o'tsin va prostata ichidan uretraga, olat orqali tashqariga chiqsin.
  3. B — quti zanjiri emas, moyak va ortiqning kattalashtirilgan kesim CHIZMASI; yonida "900 tagaça kanalça, har biri > 0,5 m" va "Moyak ortiği ≈6 m" kartochkalari.

### r-ch81-02 — Urug' kanalchasi: spermatogenez qavatlari, Sertoli va Leydig hujayralari (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Urug‘ kanalchasi devori"; A — rangli doirachalardan iborat sodda halqa ("Lyumen") va yonida alohida 4 ta jigarrang doiracha "Leydig hujayralari"; B — trapetsiya ichida vertikal 6 doiracha va yonida ro'yxat, pastda gap. 3D gistologik sxema emas.
- **Xatolar:**
  1. Eski alifbo: "Urug‘ kanalchasi devori", "Ikkilamchi spermatotsit", "Birlamchi spermatotsit", pastki gapda "qon–moyak to‘sig‘ini".
  2. Spetsifikatsiyada yo'q matn: sarlavha, "Testosteron → qon", "Sertoli hujayralari orasidagi zich kontaktlar qon–moyak to‘sig‘ini hosil qiladi."
  3. "Bazal membrana" yozuvi qora doirachaga ishora qiladi — bazal membrana hujayra emas, chiziq/qatlam.
  4. Sertoli hujayrasi (ko'kish oval) yozuvsiz va jinsiy hujayralarni quchoqlamaydi; "Qon–moyak töşiği" qizil uzuq chizig'i yozuvsiz va butun trapetsiyani kesib o'tadi.
  5. Leydig hujayralari kanalchalar orasida emas, rasmdan tashqarida alohida; "Qon kapillyari", "Fibroblast", "Leydig: moyak massasining ≈20 %", "Yetiliş yönalişi", "Uruğ kanalçasi", "Sertoli hujayrasi", "Spermatozoid" dumining lyumenga qarashi yo'q.
  6. Flat sodda doirachalar — spetsifikatsiya "3D gistologik sxema".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-02 bandini to'liq bajaring (3D gistologik sxema, 1–13 raqamli belgilar), qo'shimcha: sarlavha va pastki gapni yozmang; hamma yozuv yangi alifboda: "Birlamçi spermatotsit", "Ikkilamçi spermatotsit", "Qon–moyak töşiği", "Uruğ kanalçasi", "Yetiliş yönalişi"; "Bazal membrana" chizig'i kanalcha devorining tashqi chetidagi yupqa qatlamga tegsin.

### r-ch81-03 — Spermatogenez: bosqichlar va muddatlar (74 kun) (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Spermatogenez bosqichlari"; flat daraxt: 1 spermatogoniy → 1 birlamchi spermatotsit → 2 → 4 → 4 spermatozoid (X, X, Y, Y); chapda bosqich nomlari, o'ngda hujayra nomlari, pastda "Jami ≈74 kun". Daraxt bor — round-1 dan yaxshiroq, lekin ko'p narsa yo'q.
- **Xatolar:**
  1. Eski alifbo: "Birlamchi spermatotsit (46)", "Ikkilamchi spermatotsitlar (23)".
  2. Yozuvlar spetsifikatsiyadan farq qiladi: "Ikkilamçi spermatotsit (23)", "Spermatida (23)", "Spermatozoid" (ko'plik shakli "-lar" va "Spermatozoidlar (23)" emas); sarlavha spetsifikatsiyada yo'q.
  3. "Mitoz" bosqichida 1 → 1 hujayra (kerak: 2 hujayra va bittasidan "Özini yangilaydi" aylanma strelkasi).
  4. Yo'q: "Birlamçi jinsiy hujayra", "Moyakka kiradi", "Özini yangilaydi", hujayralar ichidagi xromosomalar (ko'k+qizil juft), "X — qiz", "Y — oğil", chap vaqt chizig'i "Tuğiliş" / "Baloğat (≈13 yoş)", o'ngdagi 4 rangli qavs "≈25 kun", "≈9 kun", "≈19 kun", "≈21 kun".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-03 bandini to'liq bajaring, qo'shimcha: sarlavhani o'chiring; yozuvlarni yangi alifboda va birlikda yozing: "Birlamçi spermatotsit (46)", "Ikkilamçi spermatotsit (23)", "Spermatida (23)", "Spermatozoid"; bosqich nomlari ("Mitoz", "Meyoz I", "Meyoz II", "Spermiogenez") chap chetda emas, tegishli strelkalar yonida tursin (chap chet vaqt chizig'iga bo'shatilsin).

### r-ch81-04 — Spermatozoid tuzilishi (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Spermatozoid tuzilishi"; flat vertikal spermatozoid (akrosoma, yadro, membrana, bo'yin, o'rta qismda qiya chiziqchalar, dum) va o'ngda ko'ndalang kesim doirasi (9 juft + 2). Vertikal joylashuv va kesim tuzatilgan.
- **Xatolar:**
  1. Eski alifbo: "Bo‘yin", "O‘rta qism: mitoxondriyalar", "Dum (xivchin)", "Aksonema: 9 juft + 2 markaziy mikronaycha"; sarlavhada "tuzilishi".
  2. Yozuvlar spetsifikatsiyadan farq qiladi: "Örta qism" va "Mitoxondriyalar" alohida bo'lishi kerak; aksonema yozuvi "Aksonema (11 ta mikronayça)"; "Boş" yozuvi yo'q.
  3. Yon kartochkalar yo'q: "Gialuronidaza, proteolitik fermentlar", "1–4 mm/daq", "Ayol yöllarida 24–48 soat", "Moyak ortiğida 18–24 soatda harakatlanadi".
  4. Flat sodda shakl — spetsifikatsiya "3D yarim-realistik"; mitoxondriyalar spiral emas, qiya chiziqchalar.
  5. Ko'ndalang kesim doirasi dumga ulanmagan (lupa chizig'i yo'q).
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-04 bandini bajaring, qo'shimcha: sarlavhani o'chiring; yozuvlar aynan: "Boş", "Akrosoma", "Yadro", "Hujayra membranasi", "Böyin", "Örta qism", "Mitoxondriyalar", "Dum (xivçin)", "Aksonema (11 ta mikronayça)"; kesim doirasini dumdagi kichik halqaga ingichka chiziqlar bilan ulang (lupa).

### r-ch81-05 — Sperma tarkibi, spermatozoidlar soni va bepushtlik (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Urug‘ suyuqligi va spermogramma"; halqa diagramma (≈60 / ≈30 / ≈10 %, markazda "pH ≈7,5"); "JSST ma’lumotlaridagi quyi ma’lumot qiymatlari" va 3 kartochka; 4 ta bir xil spermatozoid; pastda gap.
- **Xatolar:**
  1. Noto'g'ri, spetsifikatsiyada yo'q raqamlar: "Hajm 1,4 ml", "Konsentratsiya 16 mln/ml", "Jami 39 mln" — kerak "≈3,5 ml", "≈120 mln / ml" (ostida "35–200 mln / ml"), "Jami ≈400 mln"; qizil "< 20 mln/ml — bepuştlik ehtimoli" kartochkasi yo'q.
  2. Eski alifbo: "Urug‘ pufakchalari ≈60 %", "Urug‘ yo‘li orqali ≈10 %", sarlavhada "Urug‘".
  3. Spetsifikatsiyada yo'q matn: sarlavha, "JSST ma’lumotlaridagi quyi ma’lumot qiymatlari", "Natija harakat, morfologiya va klinik ma’lumotlar bilan birga baholanadi."
  4. Diagrammada "Bulbouretral bezlar" ingichka bo'lagi va tarkib izohlari ("Fruktoza, prostaglandinlar, fibrinogen", "Kalsiy, sitrat, ivituvçi ferment") yo'q.
  5. C panel: 4 ta bir xil normal spermatozoid; "Normal" yashil ramka va 6 ta g'ayritabiiy shakl ("Ikki başli", "Ikki dumli", "Kiçik baş", "Katta baş", "Öralgan dum", "Kalta dum"), "Bepuştlarda yarmigaça ğayritabiiy", "Moyak ≈2 °C sovuqroq" yo'q.
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-05 bandini to'liq bajaring; sarlavha, "JSST …" qatori va pastki gapni yozmang; faqat spetsifikatsiyadagi raqamlar ("≈3,5 ml", "≈120 mln / ml", "35–200 mln / ml", "Jami ≈400 mln", "< 20 mln/ml — bepuştlik ehtimoli"); yozuvlar yangi alifboda: "Uruğ pufakçalari ≈60 %", "Uruğ yöli ≈10 %".

### r-ch81-06 — Ereksiya, emissiya va eyakulyatsiya (holat: QAYTA CHIZISH)
- **Hozir:** Faqat sarlavha va 4 ta matnli quti, strelka bilan ulangan. Hech qanday rasm yo'q.
- **Xatolar:**
  1. Matnli quti-strelka zanjiri; olat ko'ndalang kesimi (A), ereksiya mexanizmi sxemasi (B), orqa miya darajalari (C) chizilmagan.
  2. Eski alifbo: "yo‘l", "mushak bo‘shashadi", "to‘ladi", "boshqarilishi", "Urug‘ yo‘li", "o‘tadi", "Chanoq", "mushaklarining", "qisqarishi", "chiqaradi".
  3. Spetsifikatsiyada yo'q gaplar ("Suyuqlik orqa uretraga o‘tadi.", "PDE5 ingibitorlari uning parchalanishini sekinlatadi." va h.k.); "PDE5" — kerak "PDE-5", "PDE-5 ingibitorlari (sildenafil)".
  4. "Ğovak tana", "Markaziy arteriya", "Ğovak-şimgiçsimon tana", "Uretra", "Oqsil qobiq", "Dorsal vena", "Asetilxolin, NO, VIP", "Guanilattsiklaza", "Orgazm", "Rezolyutsiya: 1–2 daqiqa" yo'q.
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-06 bandini to'liq bajaring (A — kesim chizmasi, B — yashil mexanizm, C — orqa miya). Sarlavha va izoh gaplarini yozmang; faqat spetsifikatsiya "Yozuvlar" i, yangi alifboda.

### r-ch81-07 — Testosteron: hosil bo'lishi, tashilishi va hujayrada ta'siri (holat: QAYTA CHIZISH)
- **Hozir:** Faqat sarlavha "Testosteronning sintezi va ta’siri" va 4 ta matnli quti. Rasm yo'q.
- **Xatolar:**
  1. Matnli quti zanjiri; Leydig hujayrasi, steroid halqa skeletlari (testosteron, DGT), qon tomiri tasmasi, nishon hujayra chizilmagan.
  2. Eski alifbo: "Lyuteinlovchi", "tashilishi", "bog‘lanadi", "to‘qimalar"; "Nishon" (kerak "Nişon").
  3. Spetsifikatsiyada yo'q gaplar ("Asosiy qismi SHBG va albuminga bog‘lanadi.", "Testosteron yoki DGT → retseptor → yadro → gen ekspressiyasi." va h.k.).
  4. Yo'q yozuvlar: "Xolesterin", "DGT (digidrotestosteron)", "Qonda ≈97 % boğlangan", "Erkin testosteron", "Jigar: estrogen ≈80 %", "Retseptor oqsil", "DNK → RNK → oqsil", "30 daqiqada RNK ↑".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-07 bandini to'liq bajaring (A — Leydig hujayrasi + halqa skeletlari, B — qon tomiri, C — nishon hujayra). Sarlavha va gaplarni yozmang; yozuvlar yangi alifboda, spetsifikatsiyadagidek.

### r-ch81-09 — Testosteronning tanaga ta'sirlari (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Testosteronning tanaga ta’siri"; doira-bosh, to'rtburchak gavda va chiziq-oyoqdan iborat "tayoqcha odam", 5 ta yozuv chiziq bilan; pastda gap.
- **Xatolar:**
  1. Tayoqcha figura — spetsifikatsiya: yarim-3D yigit siluet, mayka va shortikda.
  2. Eski alifbo: "Ovozning yo‘g‘onlashishi", "Mushak massasi"; pastki gapda "a’zolarining rivojlanishida qatnashadi".
  3. Yozuvlar spetsifikatsiyaga mos emas: "Yuz tuklari", "Ovozning yo‘g‘onlashishi", "Mushak massasi", "Suyak massasi", "Eritropoez" — kerak "Yuz, kökrak, qov tuklari", "Past ovoz", "≈50 % köp muşak", "Suyak matriksi ↑, epifizlar erta yopiladi", "Eritrotsitlar 15–20 % ↑".
  4. Chiziqlar noto'g'ri joyga: "Eritropoez" gavda o'rtasiga, "Suyak massasi" oyoqqa (chiziqlar kesishadi), "Ovoz…" bo'yin emas, yelka chizig'iga.
  5. Yo'q: "Testosteron", "Kallik: genetika + androgen", "Teri qalinlaşadi, akne", "Tor, uzun tos", "Bazal metabolizm 5–10 % ↑", "Suyuqlik hajmi 5–10 % ↑", "Jinsiy a’zolar ≈8 marta kattalaşadi", "Homilada: erkak a’zolari, moyaklar tuşişi"; 1–9 raqamlar yo'q.
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-09 bandini to'liq bajaring (yarim-3D siluet, 1–9 raqam, pastda izoh). Sarlavha va pastki gapni yozmang; yozuvlar yangi alifboda, aynan spetsifikatsiyadagidek.

### r-ch81-10 — Gipotalamus–gipofiz–moyak o'qi (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha va flat qutilar: "Gipotalamus" → "Gipofiz oldingi bo‘lagi" → LG/FSG → "Leydig hujayrasi"/"Sertoli hujayrasi" → "Testosteron"/"Ingibin B" → "Androgen ta’sirlari"/"Spermatogenez"; qizil uzuq teskari aloqa chiziqlari; pastda gap. Teskari aloqa paydo bo'lgan, lekin hali quti sxemasi.
- **Xatolar:**
  1. Eski alifbo: "Gipofiz oldingi bo‘lagi", sarlavhada "o‘qi".
  2. "Ingibin B" — spetsifikatsiyada "Ingibin"; "Androgen ta’sirlari" — kerak "Androgen ta’sirlar"; "GnRG pulslari" — kerak "GnRG" va "Har 1–3 soatda puls" (kichik tishli puls belgisi bilan).
  3. Testosterondan faqat gipotalamusga teskari aloqa bor; gipofizga "−" yo'q. Ingibin chizig'i to'g'ri (faqat gipofizga).
  4. Hech qayerda "+" va "−" belgilari yo'q (faqat inhibitsiya qavsi).
  5. "Moyak" ovali yo'q (Leydig va Sertoli moyak ichida bo'lishi kerak); 3D a'zo ikonkalari yo'q (round-1 talabi).
  6. Spetsifikatsiyada yo'q matn: sarlavha, "Ingibin B asosan FSG sekretsiyasini tormozlaydi."
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-10 bandini bajaring, qo'shimcha:
  1. Sarlavha va pastki gapni O'CHIRING.
  2. Yozuvlar aynan: "Gipofiz oldingi bölagi", "Ingibin", "Androgen ta’sirlar", "GnRG", "Har 1–3 soatda puls".
  3. Leydig va Sertoli hujayralarini katta "Moyak" ovali ichiga joylang.
  4. Testosterondan chap chet bo'ylab ikkinchi qizil uzuq "−" chiziqni "Gipofiz oldingi bölagi" ga ham olib boring.
  5. Har stimulyatsiya strelkasi yonida yashil "+" (GnRG, LG, FSG, testosteron → Sertoli), har teskari aloqa uchida qizil "−".

### r-ch81-11 — Erkak gipogonadizmi: evnuxoidizm va adipozogenital sindrom (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Erkak gipogonadizmi" va 3 ta matnli quti (birlamchi/ikkilamchi gipogonadizm, boshlanish yoshi). Siluetlar yo'q.
- **Xatolar:**
  1. Uchta siluet (normal erkak, evnuxoidizm, adipozogenital sindrom) umuman chizilmagan — faqat matn.
  2. Mazmun spetsifikatsiyadan butunlay boshqa (birlamchi/ikkilamchi gipogonadizm, LG/FSG darajalari) — spetsifikatsiyada yo'q.
  3. Eski alifbo: "Birlamchi", "Ikkilamchi", "seminifer naycha", "buzilishi", "Boshlanish", "ko‘rinishni o‘zgartiradi", "Balog‘at", "yetilish", "mushak", "o‘zgarishi".
  4. Spetsifikatsiya yozuvlarining hech biri yo'q: "Normal erkak", "Evnuxoidizm (baloğatdan oldin)", "Böy biroz baland", "Ingiçka suyaklar, kuçsiz muşaklar", "Soqol yöq", "Adipozogenital sindrom", "Gipotalamus GnRG ajratmaydi", "Semizlik", "Jinsiy rivojlanmaslik", "Baloğatdan keyin: qisman saqlanadi".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-11 bandini to'liq bajaring (3 qator, har qatorda yarim-realistik siluet va yozuvlar). Sarlavha va hozirgi barcha matnni o'chiring.

### r-ch81-12 — Epifiz bezi: yorug'lik, melatonin va jinsiy funksiya (holat: QAYTA CHIZISH)
- **Hozir:** Sarlavha "Epifiz, yorug‘lik va melatonin" va 4 ta matnli quti. Miya kesimi va mavsumiy panel yo'q.
- **Xatolar:**
  1. Miyaning sagittal kesimi, ko'z, epifiz, III qorincha, gipofiz chizilmagan — faqat matn.
  2. Eski alifbo: "Ko‘z to‘r pardasi", "Yorug‘lik", "yo‘l", "boshqaradi", "Qorong‘ilikda", "ko‘payish".
  3. Spetsifikatsiyada yo'q gaplar ("Biologik soat. Simpatik yo‘l orqali epifizni boshqaradi." va h.k.).
  4. Asosiy fakt yo'q: melatonin → "Gipofiz oldingi bölagi" → qizil "−" → "FSG, LG ↓" → "Jinsiy bezlar tormozlanadi".
  5. Yo'q: "Köz", "III qorinça", "Melatonin", "Qiş: > 13 soat qoronğilik", "≈4 oydan keyin tiklanadi", "Bahor", "Odamda roli aniq emas".
- **Tuzatish (GPT uchun):** 14-TUZATISH dagi r-ch81-12 bandini to'liq bajaring (yarim-3D miya kesimi, strelkalar, mavsumiy panel). Sarlavha va hozirgi gaplarni o'chiring; yozuvlar yangi alifboda: "Köz", "Yoruğlik", "Qoronğilik", "Supraxiazmatik yadro", "Epifiz bezi", "Melatonin", "III qorinça", "Gipofiz oldingi bölagi", "FSG, LG ↓", "Jinsiy bezlar tormozlanadi", "Qiş: > 13 soat qoronğilik", "≈4 oydan keyin tiklanadi", "Bahor", "Odamda roli aniq emas".

### r-ch86-01 — Qarishda tizimlardagi o'zgarishlar: umumiy xarita (holat: QAYTA CHIZISH)
- **Hozir:** Realistik foto olib tashlangan, lekin o'rniga juda sodda, yuzsiz flat "chizmacha odam" (doira bosh, to'rtburchak tana, tayoq oyoq-qo'l); chapda 10 ta raqamli matn ro'yxati — raqamlar siluetga bog'lanmagan. Matn spetsifikatsiyadan emas, eski alifboda.
- **Xatolar:**
  1. Siluet yarim-3D, kiyimli, biroz egilgan keksa odam emas — primitiv geometrik shakl; siluet ustida raqamli badge va kartochkaga chiziq yo'q (ro'yxat "osilib" turibdi).
  2. Sarlavha spetsifikatsiyada yo'q, eski alifboda: "Qarishda tizimlardagi o‘zgarishlar".
  3. Hamma izoh matni o'zboshimcha va eski alifboda, masalan: "Yaqinni ko‘rish va yuqori tovushlarni eshitish pasayadi.", "Reaksiya va muvozanat o‘zgarishi mumkin.", "Suyak va bo‘g‘im", "Mushak", "Visseral yog‘ ulushi ortishi mumkin.", "O‘sish gormoni, IGF-1 va DHEA pasayadi.", "Insulinga sezgirlik pasayishi mumkin."
  4. Guruhlar spetsifikatsiyaga mos emas: "Teri" guruhi yo'q; spetsifikatsiyada yo'q "Glyukoza almashinuvi" qo'shilgan; raqamlar tartibi boshqa (Buyrak 5, Muskul 6 …).
  5. Spec yozuvlarining birortasi aynan yo'q ("Eşitiş: yuqori çastotalar ↓", "Presbiopiya", "Hid ↓", "Reaksiya vaqti ↑" … "Kortizol saqlanadi"); pastki izoh "Kasalliksiz qariş (birlamçi) kutilgandan yengil keçadi" yo'q.
- **Tuzatish (GPT uchun):**
  1. Sarlavhani, chizmacha odamni va chapdagi butun ro'yxatni o'chiring.
  2. Markazda yarim-3D darslik uslubidagi keksa odam (kiyimli, biroz egilgan, neytral yuz, taniqli odamga o'xshamasin). Uning tanasida tegishli joyda raqamli badge 1–10, har biridan ingichka chiziq yon kartochkaga (kichik ikonka + yozuvlar) — aynan 14-TUZATISH dagi r-ch86-01 "Qanday bo'lishi kerak" 2-band ro'yxatidagidek: 1 Sezgilar (quloq/ko'z/burun), 2 Miya, 3 Teri, 4 Yurak-qon tomir, 5 O'pka, 6 Buyrak, 7 Muskul, 8 Suyak va bo'g'im, 9 Tana tarkibi (qorin), 10 Endokrin.
  3. Kartochkalarda faqat spec yozuvlari, harfma-harf: "Eşitiş: yuqori çastotalar ↓", "Presbiopiya", "Hid ↓"; "Reaksiya vaqti ↑", "Muvozanat ↓, yiqiliş"; "Dermis ≈20 % yupqa", "Soçlar oqaradi"; "Arteriyalar qotadi", "Sistolik bosim ↑", "Baroreflek ↓"; "FEV₁ ↓", "VO₂max ↓"; "KFT ↓ (hammada emas)", "Nokturiya"; "Sarkopeniya (> 50 yoş)"; "Suyak yöqotilişi (≈30 yoşdan)", "Osteoartrit", "Böy 2,5–5 % past (70 yoş)"; "Visseral yoğ ↑"; "ÖG, IGF-1 ↓", "DHEA ↓", "Insulin rezistentliği", "Kortizol saqlanadi".
  4. Pastda kichik izoh: "Kasalliksiz qariş (birlamçi) kutilgandan yengil keçadi".

### r-ch86-02 — Qarishning hujayra va molekula sabablari (holat: QAYTA CHIZISH)
- **Hozir:** EM surati olib tashlangan; o'rniga sodda flat oval hujayra (binafsha "Yadro", jigarrang ovallar, ko'k doirachalar — nomsiz) va ostida 6 ta raqamli matn ro'yxati. Tarozi, telomera grafigi, kartochkalardan hujayraga chiziqlar yo'q. Hamma matn o'zboshimcha, eski alifboda.
- **Xatolar:**
  1. Tepadagi tarozi ("Şikastlaniş" | "Ta’mirlaş", "Uzoq muddatli nomutanosiblik") yo'q.
  2. Hujayra ichidagi jigarrang ovallar va ko'k doirachalar nomlanmagan (mitoxondriya/lizosoma ekani noma'lum); raqamlar hujayraga bog'lanmagan.
  3. Sarlavha spetsifikatsiyada yo'q: "Qarishning hujayraviy mexanizmlari".
  4. Ro'yxat guruhlari va matni spetsifikatsiyadan emas, eski alifboda: "Genom shikastlanishi", "Telomera qisqarishi", "Proteostaz va autofagiya", "Hujayra senessensiyasi", "Bo‘linish to‘xtaydi va ayrim hujayralarda yallig‘lanish signallari ortadi.", "Ba’zi bo‘linuvchi hujayralarda replikativ senessensiyaga hissa qo‘shadi." va h.k. Spec'dagi "ROS", "Glikatsiya → AGE" guruhlari yo'q.
  5. Telomera ichki grafigi ("Böliniş soni", "Telomera uzunliği", "Böliniş töxtaydi"), "Telomeraza", "Hayflick çegarasi", pastki "T-limfotsitlar: immunitet ↓" yo'q.
- **Tuzatish (GPT uchun):**
  1. Sarlavhani, oval hujayrani va butun ro'yxatni o'chiring.
  2. 14-TUZATISH dagi r-ch86-02 "Qanday bo'lishi kerak" 2–4-bandlari bo'yicha qayta chizing: tepada tarozi ("Şikastlaniş" og'ir pallada, "Ta’mirlaş" yengil pallada, ostida "Uzoq muddatli nomutanosiblik"); o'rtada katta yarim-3D hujayra (yadro, ichki kristali ko'rinadigan mitoxondriyalar, lizosomalar, oqsil/kollagen tolalari); atrofida 6 ta raqamli kartochka, har biridan hujayradagi tuzilmaga chiziq.
  3. Kartochka yozuvlari faqat shular: 1 "ROS", "Mitoxondriya"; 2 "Glikatsiya → AGE", "Köz gavhari xiralaşadi", "Kollagen qotadi"; 3 "Mitoxondrial DNK şikasti", "ATP ↓"; 4 "DNK ta’miri ↓", "Somatik mutatsiyalar"; 5 "Şaperonlar ↓", "Proteasoma ↓", "Autofagiya ↓", "Lipofussin"; 6 "Telomeralar qisqaradi", "Hayflick çegarasi" + ichki zinapoya grafik (x "Böliniş soni", y "Telomera uzunliği", oxirida "Böliniş töxtaydi"), yonida "Telomeraza".
  4. Pastda: "T-limfotsitlar: immunitet ↓".

### r-ch86-03 — Faol kislorod turlari: hosil bo'lishi va himoya (holat: QAYTA CHIZISH)
- **Hozir:** Takrorlangan EM surati olib tashlangan; endi faqat quti-strelka zanjiri: Mitoxondriya → Superoksid → SOD → H₂O₂ → uch tarmoq (Katalaza → H₂O + O₂; Glutation peroksidaza → H₂O; qizil Fe²⁺/Fenton → •OH). Yo'l mantig'i endi to'g'ri, lekin mitoxondriya chizilmagan va yarim yozuvlar yo'q.
- **Xatolar:**
  1. Yarim-3D mitoxondriya ichki membranasi (elektron tashish zanjiri, I va III kompleks) chizilmagan — faqat matnli quti "Mitoxondriya • I va III komplekslar" (spec: alohida "Mitoxondriya", "I kompleks", "III kompleks").
  2. Sarlavha spetsifikatsiyada yo'q: "Faol kislorod turlari va himoya".
  3. Eski alifbo va spec'dan farq: "•OH • kuchli oksidlovchi" — kerak "•OH — eng faol" (qizil portlash shaklida); "Fe²⁺ • Fenton reaksiyasi" — kerak "Fe²⁺ (Fenton reaksiyasi)"; "Superoksid  O₂•⁻" — kerak "Superoksid (O₂•⁻)"; "Vodorod peroksid  H₂O₂" — kerak "H₂O₂".
  4. Pastki gap spetsifikatsiyada yo'q, eski alifboda: "Ortiqcha oksidlovchi yuk lipidlar, oqsillar va DNKni shikastlashi mumkin." — kerak •OH dan keyin "Lipid, oqsil, DNK şikasti" qutisi.
  5. Yo'q yozuvlar: "O₂", "< 1 % O₂ → ROS"; yashil kartochka "Fagotsitlar: mikrob öldiriş", "Yod oksidlanişi"; "Vitamin C, E — kiçik rol"; kulrang "Tajribalar töliq tasdiqlamagan".
  6. "SOD" yashil ferment belgisi emas, strelka yonidagi oddiy so'z.
- **Tuzatish (GPT uchun):**
  1. Sarlavhani va pastki gapni o'chiring. Hozirgi tarmoqlanish tartibini (SOD → H₂O₂ → katalaza / glutation peroksidaza / qizil Fenton yo'li) saqlang.
  2. Tepadagi qutini yarim-3D "Mitoxondriya" ichki membranasi bo'lagi bilan almashtiring: membranadagi oqsil komplekslari, ikkitasi belgilangan "I kompleks", "III kompleks"; ulardan "O₂" → "Superoksid (O₂•⁻)"; yonida izoh "< 1 % O₂ → ROS".
  3. "SOD" ni strelka ustidagi yashil ferment belgisi (yashil oval/badge) qiling; qutini "H₂O₂" deb yozing.
  4. Qizil tarmoq: "Fe²⁺ (Fenton reaksiyasi)" → qizil portlash "•OH — eng faol" → yangi quti "Lipid, oqsil, DNK şikasti".
  5. O'ngda kichik yashil kartochka: "Fagotsitlar: mikrob öldiriş", "Yod oksidlanişi". Pastda: "Vitamin C, E — kiçik rol"; kichik kulrang: "Tajribalar töliq tasdiqlamagan".

### r-ch86-04 — Muskul, suyak va tana tarkibi yosh bilan (holat: QAYTA CHIZISH)
- **Hozir:** Anatomik foto olib tashlangan; endi ikki grafik (muskul massasi; suyak zichligi — ayollar/erkaklar) va ostida 2 ta raqamli matn bandi. Egri chiziqlar shakli asosan to'g'ri, lekin motoneyron sxemasi, C paneldagi siluetlar va ko'p yozuvlar yo'q; matn eski alifboda.
- **Xatolar:**
  1. Eski alifbo / spec'dan farq: sarlavha "Mushak, suyak va tana tarkibi" (spec'da yo'q); "Mushak massasi" — kerak "Muşak massasi"; "Suyak mineral zichligi" — kerak "Suyak ziçliği"; ikki marta "Yosh (yil)" — kerak "Yoş (yil)"; "50 yoshdan keyin tezlashishi mumkin" — kerak "50 yoşdan tezlaşadi".
  2. "50 yoşdan tezlaşadi" yozuvi egri chiziq bilan ustma-ust ("mumkin" so'zi ustidan chiziq o'tadi); "Erkaklar" yozuvini ham ko'k chiziq kesib o'tadi. Muskul egri chizig'ida 50 yoshdagi burilish kuchsiz — pasayish 45 dan bir tekis.
  3. A: 3 qadamli motoneyron sxemasi ("II tip motoneyron yöqoladi" → "Qayta innervatsiya" → "Harakat birligi kattalaşadi") va yashil kartochka "Kuç maşqi foydali" yo'q.
  4. B: "≈30 yoşdan" belgisi, "Menopauza: 5–10 yil tez yöqotiş", gorizontal uzuq "Osteoporoz: ≤ −2,5 SD", izoh "ROS, IGF-1 ↓, PTG ↑, estrogen ↓" yo'q.
  5. C panel (yosh va keksa siluet ustma-ust) umuman chizilmagan; o'rniga o'zboshimcha matn: "Yog‘siz massa ↓" + "Mushak yo‘qotilishi bilan birga visseral yog‘ ulushi ortishi mumkin.", "Mushak kuchi" + "Qarshilik mashqlari mushak faoliyatini saqlashga yordam beradi." "Visseral yoğ ↑", "Böy: ayol ≈20, erkak ≈25 yoşdan qisqaradi", "70 yoşda 2,5–5 % past" yo'q.
- **Tuzatish (GPT uchun):**
  1. Sarlavhani va ikki raqamli matn bandini o'chiring. Ikki grafikning egri chiziq shaklini saqlash mumkin.
  2. A: y "Muşak massasi"; egri ≈50 yoshda aniq tezlashsin, u yerda "50 yoşdan tezlaşadi" (chiziqqa tegmasin). Yonida kichik 3 qadamli sxema: "II tip motoneyron yöqoladi" → "Qayta innervatsiya" (qo'shni akson yetim tolalarga shoxlaydi) → "Harakat birligi kattalaşadi". Yashil kartochka "Kuç maşqi foydali".
  3. B: y "Suyak ziçliği"; ≈30 yoshda belgi "≈30 yoşdan"; ayollar tushishi boshlanadigan ≈50 yoshda "Menopauza: 5–10 yil tez yöqotiş"; gorizontal uzuq chiziq "Osteoporoz: ≤ −2,5 SD"; izoh "ROS, IGF-1 ↓, PTG ↑, estrogen ↓". "Ayollar"/"Erkaklar" chiziqqa tegmaydigan joyda.
  4. C: ikki kichik yarim-3D siluet ustma-ust (yosh, keksa); keksada muskul kam, yog' qorin ichida; yozuvlar "Yoğsiz massa ↓", "Visseral yoğ ↑", bo'y belgisi "Böy: ayol ≈20, erkak ≈25 yoşdan qisqaradi", "70 yoşda 2,5–5 % past".
  5. Hamma x o'qlari "Yoş (yil)". Batafsil — 14-TUZATISH dagi r-ch86-04 bandi.

### r-ch86-05 — Yurak, o'pka va buyrak qarishi (holat: QAYTA CHIZISH)
- **Hozir:** A'zolar surati olib tashlangan; endi bitta matn qutisi (yurak), VO₂max grafigi (ikki pasayuvchi chiziq) va KFT grafigi (uch chiziq). B va C shakli to'g'ri yo'nalishda, lekin A oqim sxemasi yo'q, yozuvlar spec'dan emas va eski alifboda.
- **Xatolar:**
  1. A oqim sxemasi chizilmagan — faqat bitta quti "Arterial elastiklik ↓ → sistolik va puls bosimi ↑" (spec'da yo'q matn). Spec'dagi 11 ta A yozuvi ("Arteriyalar qotadi" … "Zarb hajmi köproq ↑") yo'q.
  2. Sarlavha spetsifikatsiyada yo'q, eski alifboda: "Yurak, o‘pka va buyrak qarishi".
  3. Eski alifbo: ikki marta "Yosh (yil)" — kerak "Yoş (yil)".
  4. B: "Faol" / "Kam faol" — kerak "Maşq qiladiganlar" / "Maşq qilmaydiganlar"; "Faol" yozuvini chiziq kesib o'tadi. Izohlar "Nafas muşaklari kuçsizlanadi", "FEV₁ ↓", "Kiçik yöllar yopiladi" → "V/Q nomuvofiqliği" → "PaO₂ ↓", "90 yoşdan keyin ham maşq foydali" yo'q.
  5. C: kulrang uzuq "Kesma tadqiqot: 30 yoşdan tuşadi" chizig'i yo'q; yozuvlar spec'dan emas va eski alifboda: "Barqaror", "Sekin pasayish", "Tezroq pasayish" — kerak "⅓ — tuşmaydi", "⅓ — kutilgançha", "⅓ — tezroq". "Sekin pasayish" yozuvini chiziq kesib o'tadi. "Pasayiş muqarrar emas", "Na⁺ ga moslaşiş, konsentrlaş va suyultiriş ↓" yo'q.
  6. Pastki gap spetsifikatsiyada yo'q, eski alifboda: "KFT — koptokcha filtratsiya tezligi. Yo‘nalish shaxsga qarab farq qiladi."
- **Tuzatish (GPT uchun):**
  1. Sarlavhani, yurak qutisini va pastki gapni o'chiring.
  2. A: flat oqim sxemasi tepadan pastga: "Arteriyalar qotadi" → uch quti "Sistolik bosim ↑", "Diastolik bosim biroz ↓", "Puls bosimi kengayadi" → "Çap qorinça gipertrofiyasi". Uch yon tarmoq: "Erta diastolik töliş ↓" → "Bölma qisqarişi tölduradi"; "Baroretseptor refleksi ↓" → "Ortostatik gipotenziya"; "Yurak urişi kamroq ↑", "Zarb hajmi köproq ↑".
  3. B: grafikni saqlang; chiziq nomlarini "Maşq qiladiganlar" (yuqori), "Maşq qilmaydiganlar" (pastki) qiling, chiziqqa tegmasin. Yoniga: "Nafas muşaklari kuçsizlanadi", "FEV₁ ↓"; "Kiçik yöllar yopiladi" → "V/Q nomuvofiqliği" → "PaO₂ ↓"; "90 yoşdan keyin ham maşq foydali".
  4. C: kulrang uzuq to'g'ri pasayuvchi chiziq "Kesma tadqiqot: 30 yoşdan tuşadi" qo'shing; uch rangli chiziq: "⅓ — kutilgançha" (kulrangga parallel), "⅓ — tezroq" (tikroq), "⅓ — tuşmaydi" (gorizontal). Izohlar: "Pasayiş muqarrar emas", "Na⁺ ga moslaşiş, konsentrlaş va suyultiriş ↓".
  5. Barcha x o'qlari "Yoş (yil)".

### r-ch86-06 — Gormonlar va qarish: menopauza va andropauza (holat: QAYTA CHIZISH)
- **Hozir:** Takrorlangan foto olib tashlangan; endi bitta grafik (estradiol 50 yoshda keskin tushadi, testosteron asta) va ostida 3 ta raqamli matn bandi. Grafik spec'dagi B solishtirish g'oyasiga mos, lekin A o'q sxemasi va C kartochkalari yo'q.
- **Xatolar:**
  1. A: "Gipotalamus" → "Gipofiz" → "Tuxumdon" o'q sxemasi (xira qizil "−" teskari aloqa bilan) chizilmagan; "Menopauza (≈50 yoş)", "Estrogen ↓", "FSG ↑, LG ↑", "Suyak: 5–10 yil tez yöqotiş" yo'q.
  2. Sarlavha spetsifikatsiyada yo'q, eski alifboda: "Gormonlar va qarish"; "Nisbiy daraja" ortiqcha; "Yosh (yil)" — kerak "Yoş (yil)".
  3. Grafik chiziq nomlari spec'dan farq qiladi: "Estradiol" / "Testosteron" — kerak "Ayol: keskin" / "Erkak: asta"; "Andropauza", "Testosteron asta ↓" yo'q.
  4. Uch raqamli band — spec'da yo'q matn, eski alifboda: "Tuxumdon follikulalari kamayadi. Estradiol ↓, FSG va LG ↑.", "Testosteron ko‘pchilikda asta kamayadi. Individual farq katta.", "Boshqa o‘zgarishlar", "DHEA hamda o‘sish gormoni–IGF-1 faolligi pasayishi mumkin." Raqamlar hech narsaga ishora qilmaydi.
  5. C rangli kartochkalar yo'q: "ÖG, IGF-1 ↓↓", "DHEA keskin ↓", "Kortizol, aldosteron — saqlanadi", "Qalqonsimon bez — 90 yoşgaça normal", "100 yoşda TTG, erkin T₃ ↓", "PTG ↑", "Insulin rezistentliği" → "Glyukoza tolerantliği ↓", "Bazal metabolizm ↓ (yoğsiz massa ↓)"; pastki kulrang "Qarişni sekinlatişi isbotlanmagan" yo'q.
- **Tuzatish (GPT uchun):**
  1. Sarlavhani va uch raqamli bandni o'chiring.
  2. A "Menopauza (≈50 yoş)": tik sxema "Gipotalamus" → "Gipofiz" → "Tuxumdon" (kulrang, follikulasiz) → "Estrogen ↓"; tuxumdondan gipofizga qaytuvchi qizil uzuq "−" chiziq xira/o'chirilgan; gipofiz yonida "FSG ↑, LG ↑"; natija "Suyak: 5–10 yil tez yöqotiş".
  3. B "Andropauza": hozirgi grafikni kichraytirib qoldiring; y o'qi nomini olib tashlang (raqamsiz), x "Yoş (yil)"; chiziq nomlari "Ayol: keskin" (qizil) va "Erkak: asta" (ko'k); yonida "Testosteron asta ↓".
  4. C: rangli kartochkalar (yashil — o'zgarmaydi, qizil — ↓, to'q sariq — ↑) — 14-TUZATISH dagi r-ch86-06 4-bandidagidek, yozuvlar aynan: "ÖG, IGF-1 ↓↓", "DHEA keskin ↓", "Kortizol, aldosteron — saqlanadi", "Qalqonsimon bez — 90 yoşgaça normal" (ostida "100 yoşda TTG, erkin T₃ ↓"), "PTG ↑", "Insulin rezistentliği" → "Glyukoza tolerantliği ↓", "Bazal metabolizm ↓ (yoğsiz massa ↓)".
  5. Pastda kulrang: "Qarişni sekinlatişi isbotlanmagan".

### r-ch86-07 — Gompertz egri chizig'i va zaiflik (holat: QAYTA CHIZISH)
- **Hozir:** A grafik endi to'g'ri: raqamsiz o'qlar, log shkalada yetuklikdan keyin to'g'ri chiziq, qiyalik uchburchagi. B esa ikonkasiz raqamli matn ro'yxati va pastki kartochka; ustunli diagramma va McCay kartochkasi yo'q. Yozuvlar eski alifboda.
- **Xatolar:**
  1. Sarlavha spetsifikatsiyada yo'q: "Gompertz qonuni va zaiflik"; grafik belgisi "Gompertz qonuni (1825)" yo'q.
  2. Eski alifbo: "O‘lim darajasi (log)" — kerak "Ölim darajasi (log)"; "Yosh" — kerak "Yoş".
  3. "Yetuklikdan keyin taxminan to‘g‘ri chiziq" — spec'da yo'q, eski alifboda; qiyalik uchburchagi yonida "Qiyalik — qariş tezligi" yo'q.
  4. B: 5 ta ikonka chizilmagan — faqat raqamli matn; sarlavha "Fried zaiflik mezonlari" — kerak "Zaiflik (Fried mezonlari)". Yozuvlar farqli/eski alifboda: "Beixtiyor vazn yo‘qotish" — kerak "Vazn yöqotiş (yiliga 4 kg)"; "Qo‘l kuchi pasayishi" — kerak "Qöl kuçi ↓"; "Sekin yurish" — kerak "Sekin yuriş"; "Past jismoniy faollik" — kerak "Kam faollik".
  5. Pastki kartochka "Beshta mezondan kamida uchtasi — zaiflik fenotipi" (eski alifbo "uchtasi") — kerak "≥ 3 ta — zaiflik".
  6. Ikki ustunli diagramma ("> 65 yoş: 7 %", "> 80 yoş: 20 %"), "Nogironlik bilan bir xil emas", yon kartochka "Kaloriyani çeklaş (McCay, 1935)" yo'q.
- **Tuzatish (GPT uchun):**
  1. A grafik chizig'ini va qiyalik uchburchagini saqlang. Sarlavhani o'chirib, grafik ustiga "Gompertz qonuni (1825)" yozing; o'qlar "Yoş" va "Ölim darajasi (log)"; "Yetuklikdan keyin…" gapini o'chirib, uchburchak yoniga "Qiyalik — qariş tezligi" yozing.
  2. B "Zaiflik (Fried mezonlari)": raqamli ro'yxat o'rniga 5 ta flat ikonka qatori (tarozi, charchagan odam, qo'l/dinamometr, sekin yuruvchi odam, o'tirgan odam), ostida yozuvlar: "Vazn yöqotiş (yiliga 4 kg)", "Holsizlik", "Qöl kuçi ↓", "Sekin yuriş", "Kam faollik". Ostida "≥ 3 ta — zaiflik" (hozirgi kartochka matni o'rniga).
  3. Ikki ustunli kichik diagramma: "> 65 yoş: 7 %", "> 80 yoş: 20 %" (ikkinchisi ≈3 baravar baland); izoh "Nogironlik bilan bir xil emas".
  4. Kichik yon kartochka: "Kaloriyani çeklaş (McCay, 1935)".

## C. Hali yuborilmagan (35 ta) — 1-turdagi bandlar

### r-ch82-01 — Ayol jinsiy a'zolari: sagittal kesim (⭐, holat: TUZATISH)
- **Hozir:** Yaxshi sxematik sagittal chanoq kesimi (qov, pufak, bachadon, qin, to'g'ri ichak, umurtqa), lekin yozuvsiz; ostida ikki spec matn bloki va nuqtali ro'yxat.
- **Xatolar:**
  1. Rasmda hech bir yozuv/raqam yo'q; ro'yxat nuqtalari hech narsaga bog'lanmagan.
  2. Matn bloki gap o'rtasidan boshlanadi: "tos va umurtqa yengil kulrang fon). Oldidan orqaga tartib aniq körinsin: ..." va ikkinchisi "Körinadigan tuzilmalar: tuxumdon, baçadon nayi ...".
  3. Ro'yxatda "Qov suyagi" yo'q.
  4. Tuxumdon va bachadon nayi (fimbriyalar) aniq ajralib ko'rinmaydi.
- **Qanday bo'lishi kerak:**
  1. Ikkala matn blokini va nuqtali ro'yxatni O'CHIRING.
  2. Rasmni kattalashtiring (to'liq kenglik), bachadon ustida tuxumdon va fimbriyali nay aniq ko'rinsin.
  3. Raqamlar har biri o'z tuzilmasida: 1 "Tuxumdon", 2 "Baçadon nayi", 3 "Baçadon", 4 "Baçadon böyni", 5 "Qin", 6 "Siydik pufaği", 7 "Siydik çiqariş kanali (uretra)", 8 "Klitor", 9 "Katta jinsiy lab", 10 "Kiçik jinsiy lab", 11 "Töğri içak", 12 "Orqa çiqaruv teşigi", 13 "Qov suyagi". Pastda izoh 1–13.

### r-ch82-02 — Bachadon, bachadon nayi va tuxumdon: frontal kesim (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Bachadon, ikkala nay va ikkala tuxumdonning umumiy frontal ko'rinishi (yozuvsiz), tagida boshqa rasm (bosh) bo'lagi; ikki spec matn bloki va ro'yxat.
- **Xatolar:**
  1. Spec "faqat o'ng yarmi, kattaroq" — butun bachadon kichik chizilgan.
  2. Tuxumdon uzum boshiga o'xshaydi: follikulalar, sariq tana, tuxumdon boylami, keng boylam, tomirlar yo'q; devor qavatlari (endometriy/miometriy/perimetriy) aniq emas.
  3. Rasm tagida boshqa rasmdan qirqilgan bo'lak (bosh qismi).
  4. Matn bloklari: "Baçadon kesilgan: içida baçadon böşliği, devor qavatlari ichkaridan taşqariga — ..." (eski "ichkaridan") va "Baçadon nayi: baçadonga yaqin tor qismi (istmus), ...".
  5. Ro'yxatda yo'q: "Sariq tana", "Tuxumdon boylami", "Baçadon keng boylami", "Tuxumdon tomirlari", "Ampula — uruğlaniş joyi".
- **Qanday bo'lishi kerak:**
  1. Matn bloklari, ro'yxat va pastki bo'lakni O'CHIRING.
  2. Faqat O'NG yarmi, kvadratni to'ldiradigan kattalikda: kesilgan bachadon — 1 "Baçadon böşliği", 2 "Endometriy" (pushti), 3 "Miometriy" (qalin), 4 "Perimetriy" (yupqa); pastda 5 "Baçadon böyni", 6 "Böyin kanali", 7 "Qin" (burmali).
  3. Nay: 8 "Baçadon nayi: istmus", 9 "Ampula" (ichida shilliq burmalar), 10 "Fimbriyalar".
  4. Tuxumdon kesimi: 11 "Tuxumdon", ichida 12 "Follikulalar" (turli kattalikda), 13 "Sariq tana"; 14 "Tuxumdon boylami", 15 "Tuxumdon tomirlari", hammasi 16 "Baçadon keng boylami" ustida.
  5. Ampula yonida kartochka: "Ampula — uruğlaniş joyi". Pastda izoh 1–16.

### r-ch82-03 — Oogenez va follikula rivojlanishi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** H&E antral follikula mikrofotosi (r-ch82-04, -07, -09 da ham takrorlangan); 6 ta qutichali zanjir; matn bloklari; ro'yxat.
- **Xatolar:**
  1. Takrorlangan gistologik foto; ikki ustunli (ootsit || follikula) vaqt qatorli sxema yo'q.
  2. Matn bloklari: "Qatorlar (tepadan pastga):" (ikki nuqta bilan tugab qolgan, davomi yo'q) va "1. \"Tuğilişdan oldin\": birlamçi jinsiy hujayra (köp marta bölinadi) → ...".
  3. Ro'yxatda yo'q: "Yetuk follikula", "Ovulyatsiya", "Spermatozoid", "Meyoz II — faqat uruğlansa", "2-qutb tanaçasi", "Zigota", "Sariq tana", "Atreziya", "Faqat 400–500 tasi ovulyatsiya qiladi".
  4. "Meyoz II yakunlanadi", "Uruğlaniş", "Birlamçi ootsit (profaza I)" — spec yozuvlari bilan farq qiladi.
- **Qanday bo'lishi kerak:**
  1. Foto, qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. Ikki ustun: chap — tuxum hujayra (flat), o'ng — follikula; chap chetda vaqt yorliqlari. Qatorlar:
     1) "Tuğilişdan oldin": "Birlamçi jinsiy hujayra" → "Oogoniy" || "Primordial follikula" (bir qavat "Granulyoza hujayralari").
     2) "Tuğilişda: 1–2 million": "Birlamçi ootsit (profaza I da töxtagan)" || "Birlamçi follikula".
     3) "Baloğatda ≈300 000".
     4) "Meyoz I" → "Ikkilamçi ootsit (metafaza II da töxtagan)" + kichik "1-qutb tanaçasi" (yo'qoladi) || "Yetuk follikula".
     5) "Ovulyatsiya": follikula yoriladi, ootsit chiqadi (o'ngdan chapga strelka).
     6) "Spermatozoid" kiradi → "Meyoz II — faqat uruğlansa" → "Zigota" + kichik "2-qutb tanaçasi" || "Sariq tana".
  3. Pastda kartochka: "Faqat 400–500 tasi ovulyatsiya qiladi", qolganlariga "Atreziya".

### r-ch82-04 — Tuxumdonda follikula o'sishi, ovulyatsiya va sariq tana (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Uchta alohida rasm: takrorlangan H&E follikula mikrofotosi, fotorealistik yorilgan tuxumdon, fotorealistik sariq tana bo'lagi; ostida 8 ta qutichali zanjir, ikki spec matn bloki, ro'yxat.
- **Xatolar:**
  1. Aylana bo'ylab joylashgan follikulalar bilan bitta tuxumdon kesimi yo'q; o'rniga uchta foto (biri r-ch82-03 dan, tuxumdon fotosi r-ch82-05 da, sariq tana r-ch82-07 da takrorlangan).
  2. Zanjirda "Ikkilamçi" — spec "Preantral follikula".
  3. Matn bloklari: "Taşqarida, ovulyatsiya joyi yonida — çiqqan ootsitning kattalaştirilgan körinişi: ..." va "\"Har oy 6–12 follikula ösa boşlaydi, 1 tasi yetiladi, ...\"".
  4. Ro'yxatda yo'q: "Sariq tana (≈1,5 sm)", "Oq tana", "6–12 tasi ösadi, 1 tasi yetiladi", "7–8 kun: eng katta", "≈12 kun: oq tana".
- **Qanday bo'lishi kerak:**
  1. Uchta foto, qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. Bitta katta oval 3D tuxumdon kesimi; follikulalar soat mili bo'yicha, tepadan: "Primordial follikula" → "Birlamçi follikula" → "Preantral follikula" ("Tiniq qobiq", "Teka" boshlanadi) → "Antral follikula" ("Antrum", "Teka") → "Yetuk follikula (1–1,5 sm)" ("Ootsit", "Granulyoza hujayralari") → "Ovulyatsiya" (yuzada yorilib, "Nurli toj" bilan ootsit chiqadi) → "Sariq tana (≈1,5 sm)" → qisqargan sariq tana → "Oq tana".
  3. Ovulyatsiya joyi yonida tashqarida kattalashtirilgan ootsit: "Ootsit", "Tiniq qobiq", "Nurli toj".
  4. Kichik kartochkalar: "6–12 tasi ösadi, 1 tasi yetiladi"; "7–8 kun: eng katta"; "≈12 kun: oq tana".

### r-ch82-05 — Ovulyatsiya mexanizmi (○, holat: QAYTA CHIZISH)
- **Hozir:** Fotorealistik yorilgan tuxumdon (r-ch82-04 dagi bilan bir xil); 2 qutichali zanjir; ikki spec matn bloki; ro'yxat (12 yozuv to'liq).
- **Xatolar:**
  1. Takrorlangan fotorealistik tuxumdon; spec pastki kichik 3D panelni (stigma orqali yorilish) so'ragan.
  2. Zanjir "Estradiol uzoq vaqt yuqori → LG çöqqisi; Follikula devori parchalanadi → Ootsit çiqadi" — ikki parallel tarmoq yo'q; "Estradiol uzoq vaqt yuqori", "Follikula devori parchalanadi" spec yozuvi emas.
  3. Matn bloklari: "LG çöqqisi (ovulyatsiyadan ≈16 soat oldin eng yuqori) → follikulada steroid gormonlar (progesteron) ↑ → ikki tarmoq:" (ikki nuqta bilan tugaydi, chap tarmoq yo'q) va "öng: follikulada giperemiya va prostaglandinlar → ...".
- **Qanday bo'lishi kerak:**
  1. Foto, qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. Oqim sxemasi tepadan: "LG çöqqisi" → "Progesteron" ↑ → ikki tarmoq:
     - chap: "Proteolitik fermentlar (kollagenaza)" → "Follikula devori zaiflaşadi" → "Stigma";
     - o'ng: "Giperemiya" + "Prostaglandinlar" → "Plazma sizadi" → "Follikula şişadi";
     - chap tarmoqdan o'ngga qiya strelka (zaif devor → shish).
  3. Ikkalasi birlashadi → "Follikula yoriladi" → "Ootsit çiqadi".
  4. Pastda kichik 3D panel: follikula devori yupqalashgan "Stigma" joyidan suyuqlik sizadi, keyin keng yoriladi; vaqt belgisi "≈2 daqiqa".

### r-ch82-07 — Tuxumdon va endometriy sikli (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Uchta alohida rasm ustma-ust: H&E follikula mikrofotosi (r-ch82-03 dagi), fotorealistik sariq tana (r-ch82-04 dagi), endometriy mikrofotosi; ostida ikki matn bloki va ro'yxat.
- **Xatolar:**
  1. Umumiy 0–28 kun o'qi bilan 3 qavat (follikula ikonkalar qatori, gormon egri chiziqlari, endometriy lentasi) yo'q; takrorlangan fotolar.
  2. Endometriy qalinligining o'zgarishi (hayzda yupqa → proliferativ 3–5 mm → sekretor 5–6 mm) ko'rsatilmagan.
  3. Matn bloklari: "Follikulyar faza · Follikula ösişi va endometriy proliferatsiyasi." va "Ovulyatsiyadan söng · Sariq tana va sekretor endometriy. ..." — spec'da yo'q.
  4. Ro'yxatda yo'q: "5–6 mm", "≈40 ml qon + 35 ml seroz suyuqlik", "4–7 kunda tiklanadi", "Kunlar".
- **Qanday bo'lishi kerak:**
  1. Uchta foto, matn bloklari, ro'yxatni O'CHIRING.
  2. Umumiy x o'qi "Kunlar": 0, 4, 8, 12, 14, 16, 20, 24, 28 (barcha qavatlarga vertikal uzuq chiziq 14-kunda "Ovulyatsiya").
  3. 1-qavat: flat follikula ikonkalari — kichik → antral → yetuk → yorilgan (ootsit chiqmoqda) → katta sariq tana → qisqargan sariq tana; ustida "Follikulyar faza" (0–14) | "Lyuteal faza" (14–28).
  4. 2-qavat: "Estradiol" (pushti) va "Progesteron" (binafsha) egri chiziqlari, r-ch82-06 shaklida, raqamsiz.
  5. 3-qavat: uzun 3D "Endometriy" lentasi: 0–5 "Hayz fazasi" (eng yupqa, ko'chayotgan qavat, qon); 5–14 "Proliferativ faza" — qalinlashadi, to'g'ri "Bezlar", "Spiral arteriyalar", 14-kunda "3–5 mm"; 14–28 "Sekretor faza" — buralgan bezlar, shishgan stroma, kuchli buralgan arteriyalar, "5–6 mm" (eng qalin).
  6. Kichik izohlar: "≈40 ml qon + 35 ml seroz suyuqlik" (hayz qismiga), "4–7 kunda tiklanadi".

### r-ch82-08 — Ayol jinsiy gormonlari sintezi (○, holat: QAYTA CHIZISH)
- **Hozir:** Ikki qutichali zanjir (Xolesterin → Pregnenolon → Progesteron; Androgenlar → Aromataza → Estrogenlar), ikki spec matn bloki, ro'yxat.
- **Xatolar:**
  1. Ikki ustunli yo'l (progesteron → 17α-gidroksiprogesteron → androstendion; 17α-gidroksipregnenolon → DHEA → androstendion), testosteron, E1/E2/E3, aromataza to'sig'i, steroid ikonkalari va kuch diagrammasi chizilmagan.
  2. "Androgenlar", "Estrogenlar" — spec yozuvlari emas (aniq moddalar kerak).
  3. Matn bloklari: "öng ustun: 17α-gidroksipregnenolon → DHEA → androstendion." va "Androstendion → testosteron. Gorizontal yaşil tösiq: \"Aromataza\". ..." ("tösiq" ham xato).
  4. Ro'yxatda yo'q: "Jigar", "E2: E1 dan ×12, E3 dan ×80 kuçli".
- **Qanday bo'lishi kerak:**
  1. Qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. Tepadan: "Xolesterin" → "Pregnenolon" → ikki ustun: chap "Progesteron" → "17α-Gidroksiprogesteron" → "Androstendion"; o'ng "17α-Gidroksipregnenolon" → "DHEA" → (o'sha) "Androstendion". Androstendion → "Testosteron".
  3. Gorizontal yashil to'siq "Aromataza"; ostida: androstendion → "Estron (E1)"; testosteron → "β-Estradiol (E2)"; E1 ⇄ E2.
  4. Eng pastda: E1 va E2 → "Jigar" → "Estriol (E3)".
  5. Har estrogen yonida kichik 4 halqali belgi (birinchi halqa ichida doira), atomlarsiz.
  6. Yon kartochka: 3 ustunli kichik diagramma (E2 > E1 > E3) va "E2: E1 dan ×12, E3 dan ×80 kuçli".

### r-ch82-09 — Teka va granulyoza hujayralari: "ikki hujayra — ikki gonadotropin" (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Takrorlangan H&E follikula mikrofotosi; 3 qutichali zanjir (LG → Teka → Androgen; FSG → Granulyoza → Aromataza; Androgen → Estradiol); ikki spec matn bloki; ro'yxat.
- **Xatolar:**
  1. Takrorlangan foto (r-ch82-03); ikki hujayra sxemasi (teka tepada, granulyoza pastda, orasida kapillyar tasmasi) yo'q.
  2. Retseptorlar (LG, LDL, FSG), cAMP, hujayra ichidagi yo'llar, progesteronning tekaga qaytishi chizilmagan.
  3. "Androgen", "Estradiol" — spec "Androgenlar", "Estrogenlar".
  4. Matn bloklari: "Teka hujayrasi (och jigarrang): yuzada LG retseptori (töq sariq) → ..." (eski "och") va "Androgenlar pastga strelka bilan granulyoza hujayrasiga ötadi.".
  5. Ro'yxatda yo'q: "Estrogenlar", "Kapillyar / hujayradan taşqari suyuqlik", "Lyuteal faza: progesteron qonga".
- **Qanday bo'lishi kerak:**
  1. Foto, qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. Tepada yarim-3D "Teka hujayrasi" (och jigarrang): yuzada to'q sariq "LG" retseptori → "Adenilattsiklaza" → "cAMP" ↑; "LDL" retseptori orqali "Xolesterin" kiradi; ichida "Xolesterin" → "Pregnenolon" → "Progesteron" → "Androgenlar".
  3. O'rtada gorizontal tasma: "Kapillyar / hujayradan taşqari suyuqlik"; androgenlar pastga strelka bilan o'tadi.
  4. Pastda "Granulyoza hujayrasi" (och yashil-kulrang): havorang "FSG" retseptori → "cAMP" → "Aromataza" "+"; androgenlar → aromataza → "Estrogenlar" → qonga. Ichida ham xolesterin → pregnenolon → progesteron; progesteronning bir qismi ingichka strelka bilan tekaga yuqoriga.
  5. Kichik izoh: "Lyuteal faza: progesteron qonga".

### r-ch82-10 — Estrogen va progesteron ta'sirlari (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Fotorealistik ayol (sviter, shim) — raqamsiz; ikki spec matn bloki ("A — Estrogen (puşti ramka):" va 1-band); ro'yxat faqat estrogen yozuvlari.
- **Xatolar:**
  1. Real odam suratiga o'xshash; raqamli belgilar yo'q; faqat bitta siluet — B (progesteron) panel umuman yo'q.
  2. Matn bloklari: "A — Estrogen (puşti ramka):" (ikki nuqta bilan tugab qolgan) va "1. Baloğatda 20 martadan köp oşadi; jinsiy a'zolar kattalaşadi, baçadon 2–3 marta." (eski "a'zolar").
  3. Ro'yxatda yo'q: "Sekretor endometriy", "Baçadon qisqarişi ↓", "Nay sekretsiyasi ↑", "Bölakçalar va alveolalar", "Harorat ↑", "Menopauza: osteoporoz xavfi".
- **Qanday bo'lishi kerak:**
  1. Matn bloklari va ro'yxatni O'CHIRING.
  2. Ikki panel ustma-ust, har birida yarim-3D (fotosurat emas) kiyimli neytral ayol siluet, ta'sir joylarida kichik ikonkalar va raqamlar.
  3. A — pushti ramka, tepada "Estrogen": 1 "Baloğatda ×20 dan köp", "Baçadon ×2–3"; 2 "Endometriy proliferatsiyasi", "Böyin şilliği suyuq"; 3 "Nay epiteliysi"; 4 "Sut bezi: stroma, yöllar, yoğ"; 5 "Osteoklastlar tormozlanadi", "Epifizlar erta yopiladi"; 6 "Teri osti yoği"; 7 "Na⁺ va suv biroz ↑".
  4. B — binafsha ramka, tepada "Progesteron": 1 "Sekretor endometriy"; 2 "Baçadon qisqarişi ↓"; 3 "Nay sekretsiyasi ↑"; 4 "Bölakçalar va alveolalar"; 5 "Harorat ↑" (termometr).
  5. Eng pastda umumiy kartochka: "Menopauza: osteoporoz xavfi".

### r-ch82-12 — Gipotalamus–gipofiz–tuxumdon o'qi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Faqat qutichalar: Gipotalamus → GnRG → Gipofiz → FSG va LG → Tuxumdon; "Estradiol, progesteron va ingibin → Teskari aloqa"; ikki spec matn bloki; ro'yxat.
- **Xatolar:**
  1. 3D a'zolar, tuxumdon ovali ichida teka/granulyoza hujayralari, "+"/"−" belgilar, teskari aloqa chiziqlari yo'q; aktivin yo'q.
  2. "Gipofiz", "FSG va LG", "Estradiol, progesteron va ingibin", "Teskari aloqa" — spec yozuvlari emas.
  3. Matn bloklari: "Tepada gipotalamus → GnRG \"+\" → gipofiz oldingi bölagi → LG va FSG." va "Örtada katta oval tuxumdon: çapda teka hujayrasi ← LG \"+\"; ...".
  4. Ro'yxatda yo'q: "Aktivin", "Nişon töqimalar", "− / +", "+", "−", "Progesteron estrogen tormozini kuçaytiradi".
- **Qanday bo'lishi kerak:**
  1. Qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. Tepada 3D "Gipotalamus" → "GnRG" yashil "+" → 3D "Gipofiz oldingi bölagi" → "LG" (to'q sariq) va "FSG" (havorang).
  3. O'rtada katta oval "Tuxumdon": chapda "Teka hujayrasi" ← LG "+"; o'ngda "Granulyoza hujayrasi" ← FSG "+" (va LG); teka → "Androgenlar" → granulyoza; granulyoza → "Estrogenlar"; teka va granulyoza → "Progestinlar"; granulyoza → "Ingibin" va "Aktivin".
  4. Pastda "Nişon töqimalar" (bachadon, sut bezi ikonkalari).
  5. Teskari aloqa chiziqlari chap va o'ng chetlardan aylanib: estrogenlar → gipotalamus va gipofiz "− / +" (qizil uzuq + yashil yaxlit yonma-yon); progestinlar → "− / +"; "Ingibin" → gipofiz "−" (qizil uzuq); "Aktivin" → gipofiz "+" (yashil).
  6. Yon izoh: "Progesteron estrogen tormozini kuçaytiradi".

### r-ch82-13 — Sikl davomida teskari aloqa almashinuvi: LG cho'qqisi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Ikki qutichali zanjir (Yetuk follikula → Estradiol barqaror yuqori → Musbat aloqa; LG çöqqisi → Ovulyatsiya → Sariq tana); 1 va 2-panel spec matni bloklari; ro'yxat.
- **Xatolar:**
  1. Uchta bir xil "gipotalamus → gipofiz → tuxumdon" panel yo'q; 3-panel (lyuteal faza, progesteron + estrogen + ingibin "−", yangi siklga qaytish) umuman yo'q.
  2. "Estradiol barqaror yuqori", "Musbat aloqa", "Yetuk follikula" — spec yozuvlari emas.
  3. Matn bloklari: "1-panel — \"Follikulyar faza (1–12-kun)\": tuxumdon → estrogen (örtaça) → gipofizga qizil uzuq \"−\" → ..." va "2-panel — \"Ovulyatsiyadan oldin (≈12–14-kun)\": estrogen YUQORI ...".
  4. Ro'yxatda yo'q: "Manfiy teskari aloqa", "Musbat teskari aloqa — LG çöqqisi", "LG ×6–8, FSG ×2", "24–48 soat oldin", "Ovulyatsiya", "≈12 kundan keyin sariq tana sönadi", "Yangi sikl".
- **Qanday bo'lishi kerak:**
  1. Qutichalar, matn bloklari, ro'yxatni O'CHIRING.
  2. 3 panel ustma-ust, har birida bir xil kompozitsiya: "Gipotalamus" → "Gipofiz" → "Tuxumdon" (kichik ikonkalar), faqat strelkalar o'zgaradi.
  3. 1-panel "Follikulyar faza": "Estrogen" (o'rtacha) → gipofizga qizil uzuq "−" → "FSG", "LG" biroz past. Izoh: "Manfiy teskari aloqa".
  4. 2-panel "Ovulyatsiyadan oldin": estrogen yuqori → gipofizga qalin yashil halqa "+" → katta to'q sariq strelka "LG ×6–8, FSG ×2" → "Ovulyatsiya". Izohlar: "Musbat teskari aloqa — LG çöqqisi", "24–48 soat oldin".
  5. 3-panel "Lyuteal faza": "Sariq tana" → "Progesteron" + "Estrogen" + "Ingibin" → gipofiz va gipotalamusga qizil "−" → FSG, LG eng past; izoh "≈12 kundan keyin sariq tana sönadi"; pastdan 1-panelga qaytuvchi strelka "Yangi sikl".

### r-ch82-16 — Ayol bepushtligi sabablari (○, holat: QAYTA CHIZISH)
- **Hozir:** Rasm yo'q — faqat oltita spec matn bloki va nuqtali ro'yxat.
- **Xatolar:**
  1. Butun spec bosilgan: "Markazda baçadon, ikkala nay va tuxumdon (sxematik frontal köriniş). Raqamlar:", "1. Tuxumdon — anovulyatsiya (gonadotropin yetişmasligi): ...", "2. Endometrioz — ...", "3. Salpingit — ...", "4. Baçadon böyni şilliği buzilgan — ...", "Pastda kartochka: \"Ayollarning 5–10 % i bepuşt\"." (eski "kartochka").
  2. Anatomik xarita (bachadon, ikkala nay va tuxumdon) va raqamli belgilar chizilmagan.
- **Qanday bo'lishi kerak:**
  1. Barcha matn bloklari va nuqtali ro'yxatni O'CHIRING.
  2. Markazda yarim-3D frontal kesim: "Baçadon", ikkala "Baçadon nayi", ikkala "Tuxumdon" (r-ch82-02 uslubida, ikkala tomon).
  3. Raqamlar: 1 tuxumdon ustida — "Anovulyatsiya" (izohda: "Harorat kötarilmaydi", "hXG bilan davolaş"); 2 nay/tuxumdon/bachadon atrofidagi qizil dog'lar — "Endometrioz"; 3 bekilgan, fibrozli nay — "Salpingit — nay bekiladi"; 4 bachadon bo'yni kanali — "Böyin şilliği buzilgan".
  4. Pastda kartochka: "5–10 % ayol bepuşt". Izoh 1–4.

### r-ch83-01 — Urug'lanish: kapasitatsiyadan zigotagacha (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada bitta realistik tuxum hujayra + bitta spermatozoid surati; ostida 7 ta matn quti zanjiri ("Kapasitatsiya → Akrosoma reaksiyasi → Zona pellutsidadan ötiş …"); 2 ta spec matni bloki; rangli nuqtali ro'yxat.
- **Xatolar:**
  1. 5 ta panel chizilmagan — faqat bitta umumiy surat; kapasitatsiya, akrosoma reaksiyasi, kortikal donachalar, pronukleuslar rasmda yo'q, o'rniga matn qutilar zanjiri.
  2. Spec matni rasmga bosilgan: "1 — Kapasitatsiya (ayol yöllarida, 1–10 soat): spermatozoid membranasidan xolesterin çiqadi, Ca²⁺ kiradi → dum kuchli qamçi harakati…" va "2 — Tuxum hujayra nurli toj (granulyoza hujayralari) va tiniq qobiq bilan öralgan; …". Ichida eski alifbo: "kuchli".
  3. Spec'da yo'q yozuvlar: "Zona pellutsidadan ötiş", "Membranalar qöşilişi", "Kortikal reaksiya", "Pronukleuslar".
  4. Nuqtali ro'yxat hech narsaga bog'lanmagan (rasm ustida raqam yo'q); ro'yxat kesilgan — "Zigota (46)", "Sentrosoma", "Uruğlaniş — nay ampulasida" yo'q.
- **Qanday bo'lishi kerak:**
  1. Barcha matn qutilar zanjirini, ikkala spec matni blokini va nuqtali ro'yxatni O'CHIRING. Tepadagi suratni ham olib tashlang.
  2. 1100×2000, 5 ta tor gorizontal lenta ustma-ust (3D yarim-realistik hujayralar); har lenta chap burchagida katta raqam 1–5:
     - 1: spermatozoid boshi yaqindan; membranadan chiqayotgan sariq xolesterin zarrachalari ("Xolesterin çiqadi"), ichkariga kirayotgan Ca²⁺ ("Ca²⁺ kiradi"); sarlavha yozuvi "Kapasitatsiya: 1–10 soat"; burchakda kichik "Uruğlaniş — nay ampulasida".
     - 2: tuxum hujayra, tashqarida granulyoza hujayralari halqasi ("Nurli toj"), ostida shaffof qalin qavat ("Tiniq qobiq"); atrofida 3–4 spermatozoid; hujayralar orasini ochayotgan fermentga strelka "Gialuronidaza".
     - 3: bitta spermatozoid tiniq qobiqqa yopishgan, akrosomadan fermentlar chiqmoqda, qobiqdan o'tib membranasi qo'shilmoqda — "Akrosoma reaksiyasi".
     - 4: ootsit chetida donachalar ochilib chiqmoqda — "Kortikal donaçalar"; qobiq tashqarisida qolgan 2–3 spermatozoid ustida kichik qizil "×" — "Boşqa spermatozoid kirmaydi". Faqat BITTA spermatozoid ichkarida.
     - 5: ootsit ichida ikki pronukleus — "Ayol pronukleusi (23)", "Erkak pronukleusi (23)"; chetda kichik hujayra "2-qutb tanaçasi"; strelka → zigota, bo'linish dukchasi, ikki qutbda "Sentrosoma"; yozuv "Zigota (46)".
  3. Yozuvlar faqat: "Kapasitatsiya: 1–10 soat", "Xolesterin çiqadi", "Ca²⁺ kiradi", "Nurli toj", "Tiniq qobiq", "Gialuronidaza", "Akrosoma reaksiyasi", "Kortikal donaçalar", "Boşqa spermatozoid kirmaydi", "2-qutb tanaçasi", "Ayol pronukleusi (23)", "Erkak pronukleusi (23)", "Zigota (46)", "Sentrosoma", "Uruğlaniş — nay ampulasida".

### r-ch83-02 — Ovulyatsiyadan implantatsiyagacha (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada implantatsiyaning gistologik "mikrofotosurat"ga o'xshash rasmi (Guyton 83-03 ga o'xshash); ostida 7 ta matn quti zanjiri; 2 ta spec matni bloki; nuqtali ro'yxat.
- **Xatolar:**
  1. A panel (yo'l xaritasi: tuxumdon → nay → bachadon) umuman chizilmagan; o'rniga "Ovulyatsiya → Uruğlaniş → Maydalaniş → Morula → Blastotsista …" matn zanjiri. "Maydalaniş", "Endometriyga implantatsiya" — spec'da yo'q; "Blastotsista" ikki marta.
  2. B panel — gistologik fotosurat uslubi (spec: mikrofotosurat o'rniga sxema); yozuvlar rasm ustida yo'q.
  3. Spec matni bosilgan: "A — yöl xaritasi (baçadonning yarim frontal kesimi + nay + tuxumdon · nay yuqoridan pastga S şaklida tuşadi — telefonda tikka bölişi uçun)." va "Nay istmusida kiçik izoh: "Istmus ≈3 kun qisqargan — keyin progesteron böşaştiradi"."
  4. Nuqtali ro'yxat bog'lanmagan va kesilgan: "Amnion böşliği", "Detsidual hujayralar", "Endometriy" yo'q.
- **Qanday bo'lishi kerak:**
  1. Zanjirni, spec bloklarini, nuqtali ro'yxatni va gistologik suratni O'CHIRING.
  2. A (yuqori ~60 %): yarim-3D sxema — tepada tuxumdon, undan nay yuqoridan pastga S shaklida tushib bachadon bo'shlig'iga ochiladi. Yo'l bo'ylab kichik rasmlar raqamlari bilan: 1 tuxumdondan chiqayotgan ootsit ("Tuxumdon", "Ovulyatsiya"), 2 "Fimbriyalar", 3 ampulada spermatozoid + ootsit ("Ampula: uruğlaniş (1-kun)"), 4 "Zigota", 5 2 hujayra, 6 4 hujayra, 7 "Morula", 8 "Blastotsista (≈100 hujayra)", 9 bo'shliqda suzayotgan blastotsista ("Baçadon böşliği (3–5 kun)"), 10 endometriyga botgan blastotsista ("Implantatsiya (5–7-kun)"). Nayning tor qismi yonida "Istmus ≈3 kun qisqargan".
  3. B (pastki ~40 %): 10-nuqtadan lupa strelkasi bilan kattalashtirilgan SXEMA (fotosurat emas): endometriyga botayotgan blastotsista; tashqi hujayralar qavati "Trofoblast"; ichida hujayralar to'dasi "Embrion tugunçasi" va kichik bo'shliq "Amnion böşliği"; atrofdagi yirik och hujayralar "Detsidual hujayralar"; umumiy to'qima "Endometriy"; yonida bez va kapillyar.
  4. Yozuvlar faqat spec "Yozuvlar" qatoridagidek (15 ta), har biri tegishli tuzilma yonida.

### r-ch83-03 — Embrion oziqlanishi: trofoblastdan platsentaga (○, holat: TUZATISH)
- **Hozir:** Tepada 83-02 dagi bir xil implantatsiya gistologik surati; ostida bitta ko'k egri chiziqli grafik; 2 ta spec bloki; nuqtali ro'yxat.
- **Xatolar:**
  1. Tepadagi surat 83-02 dan takror va grafikka aloqasi yo'q.
  2. Faqat bitta egri chiziq — "Trofoblast oziqlanişi" tepaligi (3–12 hafta, to'q sariq maydon) yo'q.
  3. 2-haftada "Ovulyatsiya" va 40-haftada "Tuğruq" vertikal chiziqlari yo'q; "Uruğlanişdan ≈16 kun keyin" izohi grafikda yo'q.
  4. Sarlavha "Platsenta ötkazuvçanligi (%)" — "ğ" o'rniga "g"; spec: "Platsenta ötkazuvçanliği (%)". x o'qi "Homiladorlik haftasi" — spec "Homiladorlik haftalari". Ortiqcha: "Sxematik egri çiziq", "Ötkazuvçanlik".
  5. Spec matni bosilgan: "x öqi — homiladorlik haftalari (oxirgi hayzdan) 0–40; y öqi — …" va "Trofoblast oziqlanişi — 3–12 hafta oraliğida past, kiçik "tepalik" (yengil töq sariq böyalgan maydon); izoh: "Birinçi 8 hafta"."
  6. Nuqtali ro'yxat bog'lanmagan (o'q nomlari ham ro'yxatga tushgan).
- **Qanday bo'lishi kerak:**
  1. Suratni, spec bloklarini, ro'yxatni, "Sxematik egri çiziq" va "Ötkazuvçanlik" yozuvlarini O'CHIRING. Kvadrat 1200×1200.
  2. x o'qi 0–40 (belgilar 0, 8, 16, 24, 32, 40), nomi "Homiladorlik haftalari"; y o'qi 0–100 (0, 25, 50, 75, 100), nomi "Platsenta ötkazuvçanliği (%)".
  3. To'q sariq yengil bo'yalgan past tepalik 3–12 hafta (cho'qqisi ~7-haftada, balandligi kichik) — yonida yozuv "Trofoblast oziqlanişi".
  4. Ko'k egri "Platsenta diffuziyasi": ~10–12-haftadan ko'tariladi, 24–28-haftada tez, ~35–36-haftada 100 %, 40-haftada biroz past (~95 %) — joriy shakl saqlansin, nom egri yonida yozilsin.
  5. 2-haftada uzuq vertikal "Ovulyatsiya", 40-haftada "Tuğruq". ~4-hafta yonida kichik izoh "Uruğlanişdan ≈16 kun keyin" (strelka ko'k egri boshiga).

### r-ch83-04 — Platsenta tuzilishi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada butun platsentaning realistik 3D kesimi (kindik bilan) va vorsinkalarning gistologik bo'lagi; ostida 6 ta matn quti zanjiri; 2 ta izoh bloki; nuqtali ro'yxat.
- **Xatolar:**
  1. Rasmlarda birorta yozuv/raqam yo'q; spiral arteriya, vorsinkalararo bo'shliq, platsenta to'sig'i, xorion, amnion ko'rsatilmagan.
  2. B panel — vorsinkaning ko'ndalang kesimi emas, gistologik bo'ylama lenta.
  3. Matn zanjiri ("Ona spiral arteriyasi → Vorsinkalararo böşliq → Ona venasi", "Homila kindik arteriyalari → Vorsinka kapillyarlari → Kindik venasi") va 2 ta tushuntirish bloki — chizish o'rniga matn.
  4. Ro'yxat kesilgan: "Kindik venasi (O₂ ga boy)", "Xorion epiteliysi", "Ona va homila qoni aralaşmaydi" yo'q.
- **Qanday bo'lishi kerak:**
  1. Zanjir, bloklar, ro'yxat, ikkala suratni O'CHIRING. 1200×1500, 2 panel ustma-ust.
  2. A: platsentaning bir bo'lagi gorizontal kesim (3D yarim-realistik). Tepa — bachadon devori, yozuv "Ona tomoni"; past — "Homila tomoni". Badge'lar: 1 qizil spiral arteriya bo'shliqqa qon quymoqda ("Spiral arteriya"), 2 ko'k "Ona venasi", 3 qonga to'la bo'shliq "Vorsinkalararo böşliq", 4 pastdan o'sgan daraxtsimon "Xorion vorsinkasi", 5 ichidagi "Homila kapillyarlari", 6 bo'shliqlar orasidagi devor "Platsenta töşiği", 7 "Xorion", 8 "Amnion", 9 pastdan chiqqan "Kindik tizimçasi" — ichida 2 ko'k "Kindik arteriyalari (O₂ kam)" va 1 qizil "Kindik venasi (O₂ ga boy)".
  3. B: lupa strelkasi bilan bitta vorsinkaning dumaloq ko'ndalang kesimi: chetida bir qavat hujayra "Xorion epiteliysi", ichida biriktiruvchi to'qima va "Homila kapillyarlari"; tashqarisida ona qoni (vorsinkalararo bo'shliq).
  4. Pastda kartochka: "Ona va homila qoni aralaşmaydi".

### r-ch83-05 — Platsentada gaz va oziq moddalar almashinuvi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada 83-04 dagi bir xil vorsinka gistologik surati; dissotsiatsiya grafigi (HbF ko'k, ona sariq); 2 ta matn zanjiri; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. Gistologik surat 83-04 dan takror — o'chirilsin.
  2. Grafik ranglari teskari: spec — HbF qizil, ona ko'k. 20–40 mm sim. ust. fon bo'lagi va "Homila Hb 20–50 % köp O₂" yozuvi grafikda yo'q. Pastdagi "HbF", "Ona Hb" yozuvlari egri yonida emas; spec: "Homila (HbF)", "Ona". "Sxematik egri çiziq" ortiqcha.
  3. B panel (membrana sxemasi) va C panel (oziq moddalar) chizilmagan; o'rniga "O₂ va oziq moddalar → Ona qonidan homilaga", "CO₂ va çiqindilar → Homiladan ona qoniga" zanjiri.
  4. Spec matni bosilgan: "A — O₂ dissotsiatsiya egri çiziqlari: x öqi PO₂ 0–100 …" va "B — platsenta membranasi orqali gazlar (sxema: çapda ona qoni, örtada membrana, öngda homila qoni): …".
  5. Ro'yxat kesilgan: "Glyukoza: yengillaştirilgan diffuziya", "Homilada glyukoza 20–30 % past", "Yoğ kislotalari", "K⁺, Na⁺, Cl⁻", "Moçevina", "Kreatinin", "≈1,2 ml/daq/mm sim. ust.", "Ona qoni", "Homila qoni", "Platsenta membranasi" yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, zanjirlar, spec bloklari, ro'yxatni O'CHIRING. 1100×2000, 3 panel ustma-ust.
  2. A grafik: x "PO₂ (mm sim. ust.)" 0–100 (0, 20, 40, 60, 80, 100); y "Oksigemoglobin (%)" 0–100 (0, 25, 50, 75, 100). Qizil chap egri — yonida "Homila (HbF)"; ko'k o'ng egri — yonida "Ona". 20–40 oralig'i och fon, ichida "Homila Hb 20–50 % köp O₂". Egri shakllari hozirgidek (homila chapda) qolishi mumkin.
  3. B sxema: chapda qizil-ko'k "Ona qoni", o'rtada vertikal "Platsenta membranasi", o'ngda "Homila qoni". O₂ strelkasi chapdan o'ngga: "Ona PO₂ ≈50" → "Homila PO₂ ≈30", ustida "Gradient ≈20 mm sim. ust."; CO₂ strelkasi o'ngdan chapga: "CO₂: ≈20 marta tez". Ostida 3 kartochka: "HbF — egri çapga", "Hb ≈50 % köp", "Ikki tomonlama Bor effekti".
  4. C sxema (xuddi shu membrana): ona → homila strelkalari: "Glyukoza: yengillaştirilgan diffuziya" (+ "Homilada glyukoza 20–30 % past"), "Yoğ kislotalari", "K⁺, Na⁺, Cl⁻"; homila → ona: "Moçevina", "Kreatinin". Pastda: "≈1,2 ml/daq/mm sim. ust.".

### r-ch83-07 — hXG sariq tanani saqlaydi: sariq tanadan platsentaga (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada realistik sariq tana surati va 83-04 dagi platsenta surati; ostida 6 ta matn quti; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. Ikki qator sxema (homiladorlik yo'q / bor) va pastdagi vaqt tasmasi chizilmagan; o'rniga "Trofoblast → hXG → Sariq tana saqlanadi", "Progesteron → Endometriy saqlanadi → Platsenta gormon sintezini qabul qiladi" zanjiri ("Endometriy saqlanadi", "Platsenta gormon sintezini qabul qiladi" — spec'da yo'q).
  2. Platsenta surati 83-04/83-08/83-11 bilan bir xil.
  3. Spec matni bosilgan: "1-qator — homiladorlik bölmasa: sariq tana → ≈12 kun → sönadi → …" va "2-qator — homiladorlikda: implantatsiyalangan blastotsistaning sinsitiotrofoblasti → hXG …".
  4. Ro'yxat bog'lanmagan va kesilgan: "13–17-hafta: platsenta ölib oladi", "Homila moyagi → testosteron" yo'q.
- **Qanday bo'lishi kerak:**
  1. Ikkala surat, zanjir, bloklar, ro'yxat O'CHIRILSIN. 1200×1500, 2 qator ustma-ust + pastda tasma.
  2. 1-qator sarlavha "Homiladorlik yöq": kichik 3D tuxumdon ichida "Sariq tana" → strelka "≈12 kun" → kichraygan oq-kulrang tana "Sönadi" → progesteron/estrogen ↓ → ko'chayotgan endometriy "Hayz".
  3. 2-qator sarlavha "Homiladorlik": endometriyga botgan blastotsista, tashqi qavati "Sinsitiotrofoblast" → qizil strelka "hXG" (qon tomiri bo'ylab) → tuxumdondagi kattalashgan sariq tana "Sariq tana saqlanadi" → "Progesteron, estrogen ↑" → qalin endometriy "Hayz yöq". Yon kichik tarmoq: hXG → "Homila moyagi → testosteron".
  4. Pastda gorizontal ikki rangli tasma (sariq → pushti o'tish): sariq qismda "0–7 hafta: sariq tana zarur", o'tish joyida "13–17-hafta: platsenta ölib oladi".

### r-ch83-08 — Platsenta gormonlari va ona–platsenta–homila birligi (○, holat: QAYTA CHIZISH)
- **Hozir:** Faqat katta realistik platsenta surati (boshqa rasmlarda ham takrorlangan); 2 ta spec bloki; nuqtali ro'yxat.
- **Xatolar:**
  1. Uch blok (Ona / Platsenta / Homila) sxemasi, buyrak usti bezlari, DHEA yo'li, gormon kartochkalari yo'q.
  2. Spec matni bosilgan: "Ona va homila buyrak usti bezlari → DHEA va 16-gidroksi-DHEA (…) → platsentaga → estrogenlar → onaga." va kesilgan blok "Platsentadan çiquvçi gormonlar (rangli kartochkalar, har biri yonida asosiy ta'siri):" — ikki nuqta bilan tugaydi, eski alifbo "kartochkalar", "ta'siri".
  3. Ro'yxat kesilgan: barcha ta'sir yozuvlari ("Sariq tana saqlanadi", "Baçadon va sut bezi ösadi", "Baçadon qisqarişi ↓", "Glyukoza homilaga", "Böyin yumşaydi") va ona yozuvlari ("Gipofiz ≥50 % kattalaşadi", "AKTG, TTG, prolaktin ↑", "FSG, LG deyarli yöq", "Aldosteron ×2", "Qalqonsimon bez 50 % gaça kattalaşadi") yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, bloklar, ro'yxat O'CHIRILSIN. Flat sxema 1100×2000, 3 blok ustma-ust: tepada "Ona", o'rtada "Platsenta", pastda "Homila".
  2. "Homila" blokida kichik "Buyrak usti bezi", ichida katta qatlam "Homila zonasi (≈80 %)"; "Ona" blokida ham "Buyrak usti bezi". Ikkalasidan platsentaga strelkalar: "DHEA", "16-gidroksi-DHEA"; platsentadan onaga strelka "Estrogenlar".
  3. "Platsenta" blokidan 5 rangli kartochka (har birida gormon + ta'sir): "hXG" (qizil) — "Sariq tana saqlanadi"; "Estrogenlar" (pushti-qizil) — "Baçadon va sut bezi ösadi"; "Progesteron" (binafsha) — "Baçadon qisqarişi ↓"; "hXS" — "Glyukoza homilaga"; "Relaksin" — "Böyin yumşaydi".
  4. "Ona" blokida 3 kartochka: "Gipofiz ≥50 % kattalaşadi" (ostida "AKTG, TTG, prolaktin ↑" va "FSG, LG deyarli yöq"), "Aldosteron ×2", "Qalqonsimon bez 50 % gaça kattalaşadi".

### r-ch83-09 — Homiladorlikda ona organizmidagi o'zgarishlar (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada bachadon ichidagi homilaning realistik kesim surati (83-12, 83-13 da ham takror); 2 ta spec bloki; kesilgan ro'yxat. Grafik yo'q.
- **Xatolar:**
  1. A panel — qon hajmi grafigi umuman yo'q.
  2. B panel — kiyimli homilador ayol siluetida raqamli izohlar o'rniga bachadon/homila surati (spec mavzusi emas, boshqa rasmlarda takror).
  3. Spec matni bosilgan: "A — qon hajmi grafigi: x öqi 0–44 hafta, y öqi 4–6 litr. …" va kesilgan "B — homilador ayol siluetida (yarim-3D, kiyimli, yon köriniş) raqamli izohlar:".
  4. Ro'yxat kesilgan: "Sut bezlari ×2", "Temir: 375 mg + 600 mg" yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, bloklar, ro'yxat O'CHIRILSIN. 1100×2000, 2 panel.
  2. A grafik: x "Homiladorlik haftalari" 0–44 (0, 8, 16, 24, 32, 40, 44); y "Qon hajmi (l)" 4–6 (4, 4,5, 5, 5,5, 6). Chiziq 0–20 hafta ≈4,4 da tekis → ko'tarilib 38–40-haftada ≈5,8 → 40-haftadan keyin tez tushadi. 40-haftada uzuq "Tuğruq". Cho'qqi yonida "≈30 % köp" va "1–2 l qöşimça qon".
  3. B: yarim-3D, kiyimli homilador ayol yon ko'rinishda (yuzi neytral, real shaxsga o'xshamasin). Badge'lar: 1 yurak — "Yurak haydaşi 30–40 % ↑ (27-hafta)"; 2 qorin/platsenta — "Platsentaga ≈625 ml/daq"; 3 ko'krak qafasi — "Ventilyatsiya ≈50 % ↑" va "O₂ sarfi ≈20 % ↑"; 4 bel/buyrak — "KFT 50 % gaça ↑"; 5 umumiy — "Bazal metabolizm ≈15 % ↑"; 6 bachadon — "Baçadon 50 g → 1100 g"; 7 ko'krak — "Sut bezlari ×2"; 8 qon — "Temir: 375 mg + 600 mg".

### r-ch83-11 — Preeklampsiya: spiral arteriyalar qayta qurilmaydi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada 83-04/83-07/83-08 dagi bir xil platsenta surati; 4 ta matn quti; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. "Normal" va "Preeklampsiya" kesim panellari (miometriy → detsidua → platsenta, spiral arteriya) chizilmagan; platsenta surati takror va mavzuni ko'rsatmaydi.
  2. Matn zanjiri spec'da yo'q iboralar bilan: "Spiral arteriyalar yetarli qayta qurilmaydi", "Platsenta perfuziyasi pasayadi", "Platsentadan antiangiogen omillar", "Ona endoteliy disfunksiyasi".
  3. Spec matni bosilgan: "Normal: trofoblastlar spiral arteriya devoriga kirib …" va "Preeklampsiya: trofoblastlar kam kiradi → … (ingichka strelka) …" (eski alifbo "ingichka").
  4. Ro'yxat kesilgan: "Tor, buralgan", "sFlt-1, eruvçan endoglin", "TNF-α, IL-6", "Endoteliy şikastlanadi", "Gipertenziya, proteinuriya, şiş", "≈5 % homiladorlikda", "Eklampsiya: tutqanoq, koma" yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, zanjir, bloklar, ro'yxat O'CHIRILSIN. 1100×2000, 2 panel ustma-ust.
  2. Har panelda chapdan o'ngga uch qatlam: "Miometriy" → "Detsidua" → "Platsenta" (o'ngda vorsinkalar, "Homila tomirlari"). Qatlamlar orqali "Spiral arteriya" va yonida ko'k "Vena".
  3. Yuqori "Normal": arteriya devorida "Trofoblastlar" (endoteliy o'rnida), arteriya keng va to'g'ri, ostida "Keng, past qarşilik"; keng pushti strelka "Qon oqimi".
  4. Pastki "Preeklampsiya": trofoblastlar kam, devorda "Endoteliy hujayralari" qolgan, arteriya ingichka va buralgan — "Tor, buralgan"; ingichka strelka.
  5. Pastki panel ostida oqim: "sFlt-1, eruvçan endoglin" + "TNF-α, IL-6" → "Endoteliy şikastlanadi" → "Gipertenziya, proteinuriya, şiş". Ikki kichik kartochka: "≈5 % homiladorlikda", "Eklampsiya: tutqanoq, koma".

### r-ch83-12 — Tug'ruqning boshlanishi: musbat teskari aloqa (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada realistik bachadon-homila surati (83-09, 83-13 da takror); 5 ta matn quti; 2 ta spec bloki; ro'yxat.
- **Xatolar:**
  1. Yashil yopiq musbat halqa (1–4) va gipotalamus → gipofiz orqa bo'lagi → oksitotsin tarmog'i chizilmagan; B panel kartochkalari yo'q.
  2. Homila fotorealistik; spec: darslik sxemasi, sodda.
  3. Matn qutilar: "Bachadon böyni çözilişi" (eski "ch" — "Baçadon"), "Qisqariş kuçayadi", "Çöziliş ortadi" — spec'da yo'q.
  4. Spec matni bosilgan: "A — baçadonning sagittal sxematik kesimida boş tomoni bilan pastga yotgan homila … 4 raqam bilan:" (kesilgan; "boş" xato — "baş") va "1. Homila boşi baçadon böynini çözadi;".
  5. Ro'yxat kesilgan: "Egizaklar ≈19 kun erta", "Har 30 daq → har 1–3 daq", "≈11 kg kuç" yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, qutilar, bloklar, ro'yxat O'CHIRILSIN. 1100×2000, 2 panel.
  2. A: pastel sagittal sxematik bachadon, ichida boshi pastga qaragan sodda homila. Atrofida qalin YASHIL yopiq halqa, 4 badge: "1. Baş baçadon böynini çözadi" (bo'yin yonida), "2. Böyin çözilişi tubni qisqartiradi" (bachadon tubi yonida), "3. Homila pastga itariladi", "4. Sikl takrorlanadi".
  3. Bo'yindan yuqoriga yon tarmoq: nerv strelkasi → "Gipotalamus" → "Gipofiz orqa bölagi" → firuza strelka "Oksitotsin" → bachadonga yashil "+".
  4. B: 2 ustunli kartochkalar: gormonal — "Estrogen/progesteron nisbati ↑", "Oksitotsin retseptorlari ↑", "Homila oksitotsini, kortizol", "Prostaglandinlar"; mexanik — "Egizaklar ≈19 kun erta", "Böyin çözilişi".
  5. Eng pastda: "Har 30 daq → har 1–3 daq" va "≈11 kg kuç".

### r-ch83-13 — Tug'ruq bosqichlari va bachadon involyutsiyasi (○, holat: QAYTA CHIZISH)
- **Hozir:** 83-09/83-12 dagi bir xil realistik homila surati; 3 ta matn quti; 2 ta spec bloki; ro'yxat (11 yozuv bor).
- **Xatolar:**
  1. Vertikal vaqt chizig'i (3 bosqich + involyutsiya) chizilmagan; surat takror.
  2. Qutilarda "Bachadon böyni oçilişi" (eski "ch"), "Bola tuğilişi", "Platsenta ajralişi" — spec'da yo'q.
  3. Spec matni bosilgan: "1-bosqich — böyin oçilişi: … boşi böyinni homila boşi kengligigaça oçadi." ("bosqich" eski "ch"; "boşi" xato — "başi") va "2-bosqich — homila çiqişi: …".
  4. Ro'yxat bog'lanmagan.
- **Qanday bo'lishi kerak:**
  1. Surat, qutilar, bloklar, ro'yxat O'CHIRILSIN. Flat vaqt chizig'i 1200×1500.
  2. Chapda vertikal chiziq, unda 3 bosqich ustma-ust, har biri kichik sodda ikonka bilan: "1-bosqiç: böyin oçilişi" + "8–24 soat (birinçi tuğruq)"; "2-bosqiç: homila çiqişi" + "1–30 daqiqa" + "> 95 % — baş birinçi"; "3-bosqiç: yöldoş ajralişi" + "10–45 daqiqa" + "Qon ketişi ≈350 ml" + "Tolalar tomirlarni siqadi" (tomirni "8" shaklida o'rab siqqan muskul tolasi ikonkasi).
  3. Pastda alohida blok: kichrayib borayotgan bachadon ikonkalari, "Involyutsiya: 4–5 hafta", "Loxiya ≈10 kun".

### r-ch83-14 — Sut bezi tuzilishi (⭐, holat: TUZATISH)
- **Hozir:** Ko'krak bezining sagittal kesimi (yarim-realistik, yaxshi); ostida 2 ta spec bloki; nuqtali ro'yxat.
- **Xatolar:**
  1. Kesimda birorta yozuv/raqam yo'q.
  2. B (bitta bo'lakcha) va C (alveola kesimi, mioepitelial hujayralar) panellari chizilmagan.
  3. Spec matni bosilgan: "A — sut bezining sagittal sxematik kesimi: … sörğichka oçiladi; …" (eski "ch") va "B — bitta bölakça: uzum şingilidek alveolalar va kiçik yölça.".
  4. Ro'yxat kesilgan: "Yölça", "Kapillyar" yo'q; bog'lanmagan.
- **Qanday bo'lishi kerak:**
  1. Spec bloklari va ro'yxatni O'CHIRING. Joriy kesim A panel sifatida qolsin (ranglarni biroz pastelroq qilish mumkin).
  2. A ustiga badge'lar/yozuvlar: "Katta kökrak muşagi" (orqadagi muskul), "Yoğ töqimasi", "Bölakçalar va alveolalar", "Sut yöli", "Sut sinusi" (so'rg'ich oldidagi kengaygan joy), "Sörğiç", "Areola".
  3. B: lupa strelkasi bilan bitta "Bölakça" — uzum shingili kabi "Alveolalar" va kichik yo'lcha.
  4. C: lupa bilan bitta alveola kesimi: ichki bir qavat "Sut ajratuvçi epiteliy", bo'shliqda "Sut" tomchilari, tashqarida yassi shoxlangan "Mioepitelial hujayralar", atrofda "Kapillyar", chiqib ketayotgan "Yölça".

### r-ch83-15 — Tug'ruqdan oldin va keyin gormonlar: prolaktin (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Bitta grafik: ko'k "Estrogen va progesteron" chizig'i va keng sariq arra-tishli prolaktin; 2 ta spec bloki; ro'yxat.
- **Xatolar:**
  1. Bitta grafik — spec: 2 grafik ustma-ust (yuqorida estrogen + progesteron, pastda prolaktin).
  2. Estrogen va progesteron bitta ko'k chiziq — kerak: alohida pushti "Estrogenlar" va binafsha "Progesteron".
  3. x o'qi avtomatik belgilar: "−8, 0,8, 9,6, 18,4, 27,2, 36"; 0-haftada "Tuğruq" vertikal chizig'i yo'q; o'q nomi "Tuğruqqa nisbatan hafta" — spec "Tuğruqdan oldingi haftalar" / "Tuğruqdan keyingi haftalar".
  4. Prolaktin: tug'ruqdan oldin yuqori ko'tarilish va tug'ruqdan keyin bazal darajaning normaga tushishi ko'rinmaydi; cho'qqilar haftalab keng uchburchaklar — spec: har emizishda ingichka (≈1 soatlik) tik cho'qqilar.
  5. Izohlar ("Normadan 10–20 marta", "Har emiziş: ×10–20, ≈1 soat", "1–7 kunda sut keladi", "Emizilmasa ≈1 haftada töxtaydi") grafikda yo'q, faqat ro'yxatda. "Nisbiy gormon darajasi", "Sxematik egri çiziq" ortiqcha.
  6. Spec matni bosilgan: "Yuqori grafik — estrogenlar (puşti) va progesteron (binafşa): …" va "Pastki grafik — prolaktin (oltin-sariq): … ingichka çöqqilar …" (eski "ingichka").
- **Qanday bo'lishi kerak:**
  1. Grafik, bloklar, ro'yxat, ortiqcha sarlavhalarni O'CHIRIB qayta chizing. 1200×1500, 2 grafik, umumiy x o'qi −8 dan 36 gacha, belgilar: −8, −4, 0, 4, 8, 12, 16, 20, 24, 28, 32, 36. 0 dan chapda "Tuğruqdan oldingi haftalar", o'ngda "Tuğruqdan keyingi haftalar"; 0 da ikkala grafik bo'ylab qalin uzuq vertikal "Tuğruq". y o'qlari raqamsiz.
  2. Yuqori: pushti "Estrogenlar" va binafsha "Progesteron" — −8 dan 0 gacha baland, 0 da tik tushib deyarli nol, keyin nol atrofida.
  3. Pastki: oltin-sariq "Prolaktin" — tug'ruqdan oldin baland (izoh "Normadan 10–20 marta"); tug'ruqdan keyin bazal chiziq bir necha haftada past normaga tushadi; bazal chiziq ustida 36-haftagacha ko'p ingichka tik cho'qqilar (izoh "Har emiziş: ×10–20, ≈1 soat").
  4. 0–1-hafta yonida "1–7 kunda sut keladi"; chetda kichik kartochka "Emizilmasa ≈1 haftada töxtaydi".

### r-ch83-16 — Emizish refleksi: prolaktin va oksitotsin (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada 83-14 dagi bir xil ko'krak kesimi; 7 ta matn quti; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. Reflektor yo'l sxemasi (chaqaloq → nerv → gipotalamus → 3 chiqish) chizilmagan; ko'krak surati 83-14 dan takror.
  2. Qutilar spec'da yo'q: "Emiş", "Sezuvçi signal", "Sut sintezi", "Sut çiqişi". GnRG tarmog'i umuman yo'q.
  3. Spec matni bosilgan: "Pastda çaqaloq sörğichni söradi (sodda, darslik sxemasi) → sörğichdan …" (eski "ch") va kesilgan "Gipotalamusdan uch çiqiş:" (eski "uch", ikki nuqta bilan tugaydi).
  4. Ro'yxat kesilgan: "30 soniya – 1 daqiqada", "GnRG ↓", "FSG, LG ↓", "Ovulyatsiya yöq", "Qörquv oksitotsinni tormozlaydi", "1,5 l / kun", "650–750 kkal / l" yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, qutilar, bloklar, ro'yxat O'CHIRILSIN. 1100×2000 flat sxema + kichik 3D a'zolar.
  2. Pastda sodda chaqaloq ko'krakni so'rmoqda — "Sörğiçni söriş"; yuqoriga orqa miya bo'ylab strelka "Sezuvçi nerv signallari" → tepada "Gipotalamus".
  3. Gipotalamusdan 3 parallel tarmoq (chap → o'ng):
     - 1 (oltin-sariq): "Dofamin ↓" → "Gipofiz oldingi bölagi" → "Prolaktin ×10–20" → alveolalar "Sut hosil böladi".
     - 2 (firuza): "Paraventrikulyar va supraoptik yadrolar" → "Gipofiz orqa bölagi" → "Oksitotsin" → kichik alveola "Mioepitelial hujayralar qisqaradi" → "+10–20 mm sim. ust." → "30 soniya – 1 daqiqada".
     - 3 (kulrang-binafsha, qizil uzuq "−"): "GnRG ↓" → "FSG, LG ↓" → "Ovulyatsiya yöq".
  4. Oksitotsin tarmog'iga qizil uzuq "−" bilan kartochka "Qörquv oksitotsinni tormozlaydi". Pastda kichik kartochkalar: "1,5 l / kun", "650–750 kkal / l".

### r-ch84-03 — Homila a'zolari rivojlanishining vaqt chizig'i (○, holat: QAYTA CHIZISH)
- **Hozir:** Tepada amnion pufagidagi homilaning realistik surati; 2 ta spec bloki; ro'yxat (11 yozuv).
- **Xatolar:**
  1. Vertikal vaqt chizig'i va a'zo ikonkalari yo'q; o'rniga realistik homila surati.
  2. Spec matni bosilgan: "Belgilar (tepadan pastga):" (ikki nuqta bilan kesilgan) va "1 oy — barça a'zolarning umumiy şakli boşlanadi;" (eski apostrof "a'zolarning").
  3. Ro'yxat bog'lanmagan.
- **Qanday bo'lishi kerak:**
  1. Surat, bloklar, ro'yxat O'CHIRILSIN. Flat 1100×2000.
  2. Chapda vertikal shkala (tepadan pastga vaqt), o'ngda har nuqtada kichik flat ikonka + yozuv, tartibda: "1 oy: a’zolar şakllana boşlaydi" (embrion), "4-hafta: yurak ≈65 /daq" (yurak) + kichik "Tuğilişdan oldin ≈140 /daq", "4–5 hafta: eritrotsitlar" (eritrotsit), "6 hafta: jigar" (jigar), "3-oy: taloq, limfa töqimasi" (taloq), "4-oy: a’zolar şakli tayyor", "2-trimestr: siydik (amnion suyuqliğining 70–80 %)" (buyrak), "Oxirgi 1–3 oy: surfaktant" (o'pka), "Oxirgi 2–3 oy: hazm tizimi" (ichak), "≈1 yoş: miyelinlaniş tugaydi" (miya). Shkalada "Tuğiliş" chizig'i oxirgi bandan oldin.

### r-ch84-04 — Birinchi nafas: o'pkaning ochilishi (⭐, holat: TUZATISH)
- **Hozir:** Tepada katta odam o'pkasining realistik surati; bitta grafikda "Birinçi nafas" (ko'k halqa) va "40 daqiqadan keyin" (sariq); 2 ta spec bloki; ro'yxat.
- **Xatolar:**
  1. O'pka surati ortiqcha (katta odam o'pkasi, grafikka aloqasi yo'q).
  2. Spec: 3 ta alohida grafik ustma-ust — bitta grafik; "Ikkinçi nafas" halqasi umuman chizilmagan.
  3. x o'qida "40" — "+40" bo'lishi kerak; o'q nomi "Plevra bosimi (sm suv ust.)" — spec "Bosim (sm suv ust.)". "Sxematik egri çiziq" ortiqcha.
  4. "−40", "−60", "+40", "≈40 ml" belgilari halqada yo'q; pastki izoh kartochkalari yo'q (faqat ro'yxatda).
  5. Spec matni bosilgan: "1 — "Birinçi nafas": bosim −40 sm suv ust. ga yetgunça …" va "2 — "Ikkinçi nafas": halqa ança kiçik, bosimlar kamroq.".
- **Qanday bo'lishi kerak:**
  1. O'pka surati, spec bloklari, ro'yxat O'CHIRILSIN. 1100×2000.
  2. 3 grafik ustma-ust, bir xil o'qlar: x "Bosim (sm suv ust.)" +40 → −60 (belgilar +40, +20, 0, −20, −40, −60); y "Hajm (ml)" 0–60 (0, 15, 30, 45, 60).
  3. 1 "Birinçi nafas": hozirgi ko'k halqa shakli (−40 gacha hajm ≈0, −60 da ≈40 ml, chiqarishda +40 gacha); "−40", "−60", "+40", "≈40 ml" belgilari halqa nuqtalarida.
  4. 2 "Ikkinçi nafas": ancha kichikroq halqa (bosimlar kamroq).
  5. 3 "40 daqiqadan keyin": 0 dan −15 atrofida tor halqa.
  6. Pastda kartochka: "> 25 mm sim. ust. kerak", "60 mm sim. ust. gaça", "Surfaktant yetişmasa — distress sindromi".

### r-ch84-05 — Homila qon aylanishi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada katta odamning realistik yurak surati; ostida 14 ta matn quti zanjiri; 2 ta izoh bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. Homila qon aylanishi chizilmagan — katta odam yuragi surati (o'pka, jigar, platsenta, kindik tomirlari, shuntlar yo'q).
  2. Zanjirdagi yozuvlar spec'dan farq qiladi: "Venoz kanal" (→ "Venoz yöl"), "Arterial kanal" (→ "Arterial yöl"), "Pastki kavak vena" (xato → "Pastki kovak vena"), "Öng bölmaça"/"Çap bölmaça" (→ "Öng bölma"/"Çap bölma"), "Tuşuvçi aorta" (→ "Aorta").
  3. Izoh bloklari: "Oval teşik, arterial kanal va venoz kanal homila qon aylanişining uçta şuntidir." va "Kindik venasi platsentadan O₂ ga boyroq qonni …".
  4. Ro'yxat kesilgan: "Çap qorinça", "Öpka arteriyasi", "Arterial yöl", "Aorta", "Öpka", "Öpka venasi" yo'q.
- **Qanday bo'lishi kerak:**
  1. Yurak surati, zanjir, bloklar, ro'yxat O'CHIRILSIN. 1100×2000, 3D yarim-realistik old ko'rinish sxema.
  2. Tepadan pastga: bosh/qo'llarga ketayotgan "Aorta" ravog'i; ikki yonda kichik puch "Öpka" (va "Öpka venasi"); markazda kesilgan yurak — "Öng bölma", "Çap bölma", "Öng qorinça", "Çap qorinça"; "Yuqori kovak vena" (ko'k), "Pastki kovak vena", "Öpka arteriyasi"; pastda "Jigar", "Içak"; eng pastda "Platsenta", undan qizil "Kindik venasi" va ikkita ko'k "Kindik arteriyalari".
  3. Rang: qizil — O₂ ga boy, binafsha — aralash, ko'k — O₂ kam. Kindik venasi → jigar yonidan "Venoz yöl" → pastki kovak vena → o'ng bo'lma → "Oval teşik" → chap bo'lma → chap qorincha → aorta → bosh. Yuqori kovak vena → o'ng qorincha → o'pka arteriyasi → "Arterial yöl" → pastga tushuvchi aorta → kindik arteriyalari.
  4. 3 shunt ustida sariq doiracha badge: 1 "Venoz yöl", 2 "Oval teşik", 3 "Arterial yöl".

### r-ch84-06 — Homila qon oqimining taqsimlanishi (%) (○, holat: QAYTA CHIZISH)
- **Hozir:** Faqat 6 ta matn kartochkasi (foizlar bilan) va pastda bir jumla; blok-sxema yo'q.
- **Xatolar:**
  1. Blok-sxema (yurak markazda, strelkalarda %) chizilmagan — butunlay matn.
  2. "Öng bölmadagi taqsimot: … Öng qorinça → öpka arteriyasi 42 %" — noaniq: 42 = o'ng qorinchaga (15 + 27); o'pkaga faqat 12. "27" raqami yo'q. "88 %" spec'da yo'q.
  3. Eski alifbo: "qo‘şilganda".
  4. Yakuniy "Platsentaga ≈55 %, öpkaga ≈12 %" yo'q; "Foizlar ikki qorinça haydaydigan umumiy oqimga nisbatan." jumlasi ortiqcha.
- **Qanday bo'lishi kerak:**
  1. Barcha kartochkalarni O'CHIRING. Flat blok-sxema 1200×1200.
  2. Markazda 4 blok: "Öng bölma", "Çap bölma", "Öng qorinça", "Çap qorinça"; tepada "Tananing yuqori qismi"; o'ngda "Öpka"; pastda "Tananing pastki qismi" va "Platsenta".
  3. Strelkalar va raqamlar: Tananing yuqori qismi → Öng bölma **15**; Platsenta → pastki kovak vena **55**, Tananing pastki qismi → **18**, birgalikda Öng bölma **73**; Öng bölma → "Oval teşik" → Çap bölma **46**; Öng bölma → Öng qorinça **42** (15 + **27**); Öng qorinça → Öpka **12**; Öng qorinça → "Arterial yöl" **30**; Öpka → Çap bölma **12**; Çap qorinça **58** → Tananing yuqori qismi **15**, aorta pastga **43**; pastga tushuvchi aorta **73** → Tananing pastki qismi **18**, Platsenta **55**.
  4. Pastda katta yozuv: "Platsentaga ≈55 %, öpkaga ≈12 %".

### r-ch84-07 — Tug'ilishda qon aylanishining qayta qurilishi (⭐, holat: QAYTA CHIZISH)
- **Hozir:** 84-05 dagi bir xil katta odam yuragi surati; 8 ta matn quti; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. "Tuğilişdan oldin" / "Tuğilgandan keyin" ikki panelli yurak-tomir sxemasi yo'q; surat 84-05 dan takror.
  2. Qutilarda spec'da yo'q yozuvlar: "Çap bölmaça bosimi ↑", "Oval teşik funksional yopiladi", "Kindik oqimi töxtaydi", "Platsenta aylanişi uziladi", "O₂ ↑ va prostaglandin signali ↓", "Arterial kanal qisqaradi"; "Öpka qarşiligi ↓" ("ğ" yo'q).
  3. Spec matni bosilgan: "Yuqori panel — uçala şunt oçiq (yaşil): …" va kesilgan "Pastki panel — özgarişlar raqamli:".
  4. Ro'yxat kesilgan: "PGE₂ ↓", "1–8 kunda funksional, 1–4 oyda anatomik", "1–3 soatda yopiladi", "Darvoza vena 0 → 6–10 mm sim. ust.", "Arterial yöl oçiq qolişi — kam uçraydi" yo'q.
- **Qanday bo'lishi kerak:**
  1. Surat, qutilar, bloklar, ro'yxat O'CHIRILSIN. 1100×2000, 2 panel, ikkalasida bir xil soddalashtirilgan flat yurak-tomir sxemasi.
  2. Yuqori "Tuğilişdan oldin": "Venoz yöl", "Oval teşik", "Arterial yöl" — yashil, ochiq; "Platsenta" ulangan; "Öpka" yig'ilgan.
  3. Pastki "Tuğilgandan keyin", badge'lar: 1 uzilgan platsenta yonida "Tizim qarşiliği ×2 ↑"; 2 kengaygan o'pka yonida "Öpka qarşiliği ×5 ↓"; 3 oval teshikda qizil "×" — "Çap bölma bosimi > öng", "Qopqoqça yopiladi"; 4 arterial yo'lda qizil "×" — "PO₂ 15–20 → ≈100 mm sim. ust.", "PGE₂ ↓", "1–8 kunda funksional, 1–4 oyda anatomik"; 5 venoz yo'lda qizil "×" — "1–3 soatda yopiladi", "Darvoza vena 0 → 6–10 mm sim. ust.".
  4. Kichik qizil kartochka: "Arterial yöl oçiq qolişi — kam uçraydi".

### r-ch84-08 — Yangi tug'ilgan chaqaloq: asosiy ko'rsatkichlar (⭐, holat: QAYTA CHIZISH)
- **Hozir:** Tepada yo'rgakdagi chaqaloqning haqiqiy fotosurati; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. Haqiqiy chaqaloq fotosurati — spec: yarim-3D chizma.
  2. Atrofdagi 10 ta raqamli kartochka (ikonka bilan) yo'q.
  3. Spec matni bosilgan: "1 — Nafas: "≈40 marta/daq, nafas hajmi ≈16 ml → ≈640 ml/daq" (…)" va "2 — Qon hajmi: "≈300 ml (kindikdan qon siqilsa +75 ml)".".
  4. Ro'yxat kesilgan: "Ona antitelolari ≈6 oy", "Gamma-globulin 12–20 oyda normaga" yo'q; "Leykotsitlar ≈45 000/mm³" qatorda bo'linib ketgan.
- **Qanday bo'lishi kerak:**
  1. Fotosurat, bloklar, ro'yxat O'CHIRILSIN. 1100×2000 infografika.
  2. Markazda yarim-3D chizilgan chaqaloq yo'rgakda (fotosurat emas).
  3. Atrofida 10 kartochka, har biri raqam + kichik ikonka: 1 o'pka — "Nafas ≈40 /daq", "Nafas hajmi ≈16 ml", "≈640 ml/daq"; 2 tomchi — "Qon hajmi ≈300 ml (+75 ml)"; 3 yurak — "Yurak haydaşi ≈500 ml/daq"; 4 manometr — "≈70/50 → ≈90/60 → 115/70"; 5 hujayralar — "Eritrotsitlar ≈4 mln/mm³", "Leykotsitlar ≈45 000/mm³" (bitta qatorda); 6 — "Glyukoza 30–40 mg/dl"; 7 tarozi — "Vazn 5–10 % ↓"; 8 buyrak — "Siydik ×1,5 konsentrlanadi"; 9 jigar — "Plazma oqsillari 15–20 % past"; 10 qalqon — "Ona antitelolari ≈6 oy", "Gamma-globulin 12–20 oyda normaga".

### r-ch84-11 — Chala tug'ilgan chaqaloq muammolari (○, holat: TUZATISH)
- **Hozir:** Inkubatordagi chaqaloq chizmasi (yarim-realistik, yaxshi); 2 ta spec bloki; ro'yxat (barcha 11 yozuv bor).
- **Xatolar:**
  1. Atrofdagi 7 ta raqamli kartochka yo'q — yozuvlar faqat nuqtali ro'yxatda, rasmga bog'lanmagan.
  2. Spec matni bosilgan: "1 — Öpka: surfaktant kam → respirator distress sindromi." va "2 — Ovqat hazm: 2 oydan köp erta bölsa — hazm va söriliş yetarsiz.".
  3. "Inkubator" yozuvi rasmda yo'q; pastki tasma yo'q.
- **Qanday bo'lishi kerak:**
  1. Bloklar va ro'yxatni O'CHIRING; inkubator chizmasi qolsin, yoniga "Inkubator".
  2. Atrofida 7 kartochka, raqam + ikonka: 1 o'pka — "Surfaktant kam — distress sindromi"; 2 ichak — "Hazm yetarsiz"; 3 jigar — "Jigar: iviş omillari kam"; 4 buyrak — "Buyrak zaif"; 5 tomchi — "Glyukoza 20 – > 100 mg/dl"; 6 termometr — "< 35,5 °C — xavfli"; 7 kislorod/ko'z — "O₂ ≈40 % gaça", "Retrolental fibroplaziya".
  3. Pastda tasma: "< 28 hafta: omon qoliş 80–90 %" | "≤ 22 hafta — kamdan-kam".

### r-ch84-12 — O'g'il va qiz bolalar bo'yining o'sishi (○, holat: TUZATISH)
- **Hozir:** Bitta grafik 0–20 yosh, ikki chiziq (ko'k, sariq); 2 ta spec bloki; ro'yxat.
- **Xatolar:**
  1. y o'qi avtomatik belgilar: "82,5, 115, 147,5".
  2. x o'qi ikki qismli emas — "Oylar" 0–24 qismi yo'q.
  3. Qizlar chizig'i oltin-sariq — spec pushti.
  4. Qizlarning 11–13 yoshdagi tez o'sishi deyarli ko'rinmaydi.
  5. Chiziq nomlari "Öğil" (xato harf, ortiqcha "ö"), "Qiz" — spec "Oğil bolalar", "Qizlar". "≈165 sm", "≈178 sm", "Qizlar: 11–13 yoşda tez ösiş", "14–16 yoşda töxtaydi", "Oğillar: 13–17 yoşda tez ösiş" grafikda yo'q. "Sxematik egri çiziq" ortiqcha.
  6. Spec matni bosilgan: "Öğil bolalar (kök) va qizlar (puşti): tuğilişda ≈51–56 sm, …" va ""Dyuymdan sm ga ögirildi (≈)"; "Estrogen epifizlarni erta yopadi".".
- **Qanday bo'lishi kerak:**
  1. Bloklar, ro'yxat, "Sxematik egri çiziq" O'CHIRILSIN.
  2. y "Böy (sm)" 50–180, belgilar: 50, 70, 90, 110, 130, 150, 170, 180.
  3. x ikki qism: chapda "Oylar" 0–24 (0, 6, 12, 18, 24), uzuq ajratgich, o'ngda "Yoş (yil)" 4–20 (4, 8, 12, 16, 20).
  4. Ko'k "Oğil bolalar", pushti "Qizlar": tug'ilishda ≈51–56, 2 yoshda ≈86, ~7 yoshgacha bir xil; qizlar 11–13 da tik ko'tariladi (izoh "Qizlar: 11–13 yoşda tez ösiş"), 14–16 da tekislanadi ("14–16 yoşda töxtaydi", "≈165 sm"); o'g'illar 13–17 da tik ko'tarilib qizlardan o'tadi ("Oğillar: 13–17 yoşda tez ösiş"), uchida "≈178 sm".

### r-ch84-13 — Birinchi yildagi rivojlanish bosqichlari (○, holat: QAYTA CHIZISH)
- **Hozir:** 84-08 dagi bir xil chaqaloq fotosurati; 2 ta spec bloki; kesilgan ro'yxat.
- **Xatolar:**
  1. 0–12 oy vertikal shkala va bosqich ikonkalari yo'q; surat 84-08 dan takror va haqiqiy fotosurat.
  2. Spec matni bosilgan: "Bosqichlar (taxminiy oy): emadi (0), jilmayadi (≈1), … boşini tutadi …" ("boşini" xato — "başini"; "Bosqichlar" eski "ch") va ""Miya massasi: tuğilişda kattaning 26 % i, 1 yoşda 55 %, …"".
  3. Ro'yxat kesilgan: "Mustaqil turadi", "Mustaqil yuradi", "Miya: 26 % → 55 % → ≈100 %" yo'q.
- **Qanday bo'lishi kerak:**
  1. Fotosurat, bloklar, ro'yxat O'CHIRILSIN. Flat 1100×2000.
  2. Chapda vertikal shkala "Yoş (oy)" 0–12, PASTDAN YUQORIGA (0 pastda, 12 tepada), har oy belgisi.
  3. O'ngda har bosqichga kichik flat chaqaloq ikonka + yozuv: 0 "Emadi", ≈1 "Jilmayadi", ≈2 "Tovuş çiqaradi", ≈3 "Başini tutadi", ≈3,5 "Qölini boşqaradi", ≈5 "Ağdariladi", ≈6 "Qisqa ötiradi", ≈7 "Emaklaydi", ≈8 "Uşlaydi", ≈9 "Tayanib turadi", ≈10 "Tayanib yuradi", ≈11 "Mustaqil turadi", ≈12 "Mustaqil yuradi".
  4. Pastda kichik kartochka: "Miya: 26 % → 55 % → ≈100 %".

