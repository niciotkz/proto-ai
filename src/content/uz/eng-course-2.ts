// Proto AI Engineering 2-kurs fanlari (3–4-semestrlar), oʻzbekcha matn. Shakli: ../eng-course-build.ts.
import { course, type EngCoursesText } from "../eng-course-build";

export const year2: EngCoursesText = {
  philosophy: course(
    [
      [
        [
          "Falsafa nima: savollar, dalillar, dunyoqarash",
          "Seminar: muhandis kasbidagi falsafiy savol",
        ],
        [
          "Antik falsafa: Suqrot, Aflotun, Arastu",
          "Seminar: «bilim nima» mavzusida Suqrotona dialog",
        ],
        [
          "Sharq va Buyuk dasht falsafasi: al-Forobiy, Yassaviy, Abay",
          "Seminar: Abayning «Qora soʻzlar»i va bugungi kun",
        ],
        "Esse: kasbingiz ortida qanday falsafiy savol turadi",
      ],
      [
        ["Ontologiya: materiya va ong", "Seminar: dastur fikrlay oladimi — Tyuring va Syorl"],
        [
          "Bilish nazariyasi: empirizm va ratsionalizm",
          "Seminar: mahsulot ishlayotganini qayerdan bilamiz",
        ],
        [
          "Ilmiy usul va Popperning falsifikatsiya mezoni",
          "Seminar: loyihaning falsifikatsiya qilinadigan gipotezasi",
        ],
        "Konspekt: Syorlning «xitoy xonasi» va unga berilgan javoblar",
      ],
      [
        [
          "Dalil: asoslar, xulosa, asoslanganlik",
          "Amaliyot: yangilik maqolasidagi dalillarni tahlil qilish",
        ],
        [
          "Mantiqiy xatolar: tezisni almashtirish, soxta dilemma, obroʻga murojaat",
          "Amaliyot: reklama va munozaralardagi xatolarni topish",
        ],
        [
          "Tanqidiy fikrlash va manbalarni tekshirish",
          "Amaliyot: ijtimoiy tarmoqlardagi daʼvoni tekshirish",
        ],
        "Loyiha sohasidagi bahsli masala boʻyicha dalillar xaritasi",
      ],
      [
        [
          "Fazilat etikasi, Kant deontologiyasi, utilitarizm",
          "Seminar: vagonetka muammosi va uchuvchisiz avtomobillar",
        ],
        [
          "Muhandisning kasbiy etikasi: ACM va IEEE kodekslari",
          "Seminar: jamoa mahsulotdagi xatodan xabardor — nima qilish kerak",
        ],
        [
          "SI etikasi: adolat, shaffoflik, javobgarlik",
          "Seminar: YUNESKOning SI etikasi boʻyicha Tavsiyasi",
        ],
        "Mahsulotning etik tahlili: kim zarar koʻrishi mumkin va bunga qanday yoʻl qoʻymaslik kerak",
      ],
      [
        [
          "Texnika falsafasi: vosita insonni oʻzgartiradimi",
          "Seminar: texnika dunyoni koʻrish usuli sifatida",
        ],
        ["Erkinlik, maxfiylik va raqamli jamiyat", "Seminar: maxfiylik qadriyat sifatida"],
        [
          "Mehnat kelajagi: SI yonidagi inson",
          "Seminar: oʻqituvchining qaysi vazifalarini mashinaga topshirib boʻlmaydi",
        ],
        "Esse: SI li mahsulotda insonning oʻrni",
      ],
    ],
    {
      edu: "Maktabda SI etikasi: agent yordamida qoʻyilgan baho uchun kim javob beradi",
      health: "Bemor avtonomiyasi va diagnostikada SI qarorlari",
      agro: "Texnologiyalarning yer oldidagi masʼuliyati va barqaror rivojlanish",
      fin: "Kredit skoringining adolatliligi: qarorni algoritmga ishonib topshirish mumkinmi",
      gov: "Davlatdagi algoritmlar: shaffoflik va tushuntirish olish huquqi",
      industry: "Mehnatni avtomatlashtirish va inson xavfsizligi uchun javobgarlik",
    },
  ),

  algo: course(
    [
      [
        [
          "Algoritm va uning toʻgʻriligi; hisoblash modeli",
          "Laboratoriya: turli n da funksiyaning ishlash vaqti",
        ],
        ["Asimptotik baholar: O, Ω, Θ", "Laboratoriya: kod fragmentlarining murakkabligi"],
        [
          "Rekursiya, rekurrent munosabatlar, amortizatsiyalangan tahlil",
          "Laboratoriya: rekurrentliklar va asosiy teorema",
        ],
        "Loyihaning asosiy funksiyalari murakkabligini oʻlchovlar bilan baholash",
      ],
      [
        ["Massivlar va dinamik massivlar", "Laboratoriya: oʻz dinamik massivingiz"],
        [
          "Bogʻlangan roʻyxatlar, steklar va navbatlar",
          "Laboratoriya: qavslarni stek bilan tekshirish va vazifalar navbati",
        ],
        [
          "Xesh-jadvallar: xesh-funksiyalar va kolliziyalar",
          "Laboratoriya: ochiq adreslashli xesh-jadval",
        ],
        "Loyiha uchun maʼlumotlar tuzilmalarini asoslab tanlash",
      ],
      [
        [
          "Qoʻyish, birlashtirish va tezkor saralash",
          "Laboratoriya: katta maʼlumotlarda saralashlarni taqqoslash",
        ],
        [
          "Taqqoslash orqali saralashning quyi bahosi, sanash orqali saralash",
          "Laboratoriya: baholarni sanash orqali saralash",
        ],
        ["Ikkilik qidiruv va uning variantlari", "Laboratoriya: javob boʻyicha ikkilik qidiruv"],
        "Masalalar platformasida saralash va qidiruvga oid 10 ta masala",
      ],
      [
        ["Ikkilik qidiruv daraxtlari va muvozanatlash", "Laboratoriya: ikkilik qidiruv daraxti"],
        [
          "Graflarni kenglik va chuqurlik boʻyicha aylanib chiqish, topologik saralash",
          "Laboratoriya: prerekvizitlar boʻyicha mavzularni oʻrganish tartibi",
        ],
        [
          "Eng qisqa yoʻllar: Deykstra, Bellman — Ford",
          "Laboratoriya: shaharlar xaritasi boʻyicha marshrut",
        ],
        "Dastur prerekvizitlari grafi: topologik tartib va kritik yoʻl",
      ],
      [
        [
          "Ochkoʻz algoritmlar va ularning toʻgʻriligini isbotlash",
          "Laboratoriya: ochkoʻz usul bilan vazifalar jadvali",
        ],
        [
          "Dinamik dasturlash: kichik masalalar va memoizatsiya",
          "Laboratoriya: ryukzak masalasi va tahrir masofasi",
        ],
        ["Uyum va ustuvorlikli navbat", "Laboratoriya: uyum orqali top-k xatolar"],
        "Testlar va oʻlchovlar bilan mahsulotning algoritmik qatlami",
      ],
    ],
    {
      web: "SaaS katalogi boʻyicha takliflar bilan qidiruv: prefiks daraxti va tartiblash",
      ai: "Oʻquvchi javobini namuna bilan solishtirish uchun tahrir masofasi",
      ml: "Eng yaqin qoʻshnilarni qidirish: aniq va taqribiy",
      mobile: "Qurilmada LRU siqib chiqarishli kesh",
      iot: "Koʻrsatkichlar oqimi uchun sirpanuvchi oyna va ustuvorlikli navbat",
      fintech: "Pul yuvish sxemalarini aniqlash uchun oʻtkazmalar grafidagi sikllar",
    },
  ),

  db: course(
    [
      [
        [
          "Maʼlumotlar modellari; relyatsion model: munosabatlar va kalitlar",
          "Laboratoriya: loyiha predmet sohasining ER-diagrammasi",
        ],
        [
          "Funksional bogʻliqliklar va 1NF–3NF normal shakllari",
          "Laboratoriya: baholar jadvalini normallashtirish",
        ],
        [
          "Yaxlitlik cheklovlari: birlamchi va tashqi kalitlar, CHECK",
          "Laboratoriya: cheklovlar bilan loyiha MB sxemasi",
        ],
        "Asoslangan, 3NF dagi loyiha MB sxemasi",
      ],
      [
        ["SELECT: filtrlash, saralash, NULL", "Laboratoriya: oʻquv bazasiga soʻrovlar"],
        [
          "Birlashmalar: INNER, LEFT, oʻz-oʻzi bilan birlashma",
          "Laboratoriya: JOIN orqali oʻquvchilar va xatolar boʻyicha hisobot",
        ],
        [
          "Agregatlar, GROUP BY, HAVING, oyna funksiyalari",
          "Laboratoriya: oyna funksiyasi bilan sinflar boʻyicha xatolar reytingi",
        ],
        "Loyiha maʼlumotlariga 10 ta tahliliy soʻrov",
      ],
      [
        [
          "Maʼlumotlar qanday saqlanadi: sahifalar va B-daraxtlar",
          "Laboratoriya: oddiy soʻrovning EXPLAIN natijasi",
        ],
        [
          "Indekslar: yakka, tarkibiy, qoplovchi",
          "Laboratoriya: sekin soʻrovni indeks bilan tezlashtirish",
        ],
        [
          "Soʻrov rejasi va optimallashtiruvchi",
          "Laboratoriya: EXPLAIN ANALYZE ni oʻqish va soʻrovni tuzatish",
        ],
        "Loyihaning uchta soʻrovini oʻlchovlar bilan optimallashtirish",
      ],
      [
        [
          "Tranzaksiyalar va ACID xossalari",
          "Laboratoriya: tranzaksiyada oʻquvchilar oʻrtasida ball oʻtkazish",
        ],
        [
          "Parallel kirish anomaliyalari va izolyatsiya darajalari",
          "Laboratoriya: yoʻqolgan yangilanish va uni tuzatish",
        ],
        [
          "Bloklashlar va koʻp versiyalilik (MVCC)",
          "Laboratoriya: oʻzaro bloklanish va uning tahlili",
        ],
        "Raqobatli kirish testi bilan loyihaning tranzaksion amali",
      ],
      [
        [
          "Sxema migratsiyalari va ularning versiyalari",
          "Laboratoriya: maʼlumotlarni yoʻqotmasdan yangi maydon",
        ],
        ["Zaxira nusxa olish va tiklash", "Laboratoriya: nusxa olish, bazani oʻchirish va tiklash"],
        [
          "Koddan MB ga kirish: ORM va parametrlangan soʻrovlar",
          "Laboratoriya: SQL-inyeksiyadan himoya",
        ],
        "Mahsulotning maʼlumotlar qatlami: migratsiyalar, indekslar, zaxira nusxa",
      ],
    ],
    {
      web: "Koʻp ijarachili SaaS sxemasi: tashkilotlar maʼlumotlarini ajratish va migratsiyalar",
      ai: "Agent dialoglari ombori va PostgreSQL da vektorli qidiruv (pgvector)",
      ml: "Oʻzgarishlar tarixi bilan datasetlar va belgilar versiyalari ombori",
      mobile: "Qurilmadagi lokal SQLite va server bilan sinxronlash",
      iot: "Koʻrsatkichlarning vaqt qatorlari va soatlik agregatlar",
      fintech: "Oʻzgarmas yozuvli ikki tomonlama yozuv provodkalari jurnali",
    },
  ),

  "web-1": course(
    [
      [
        [
          "Brauzer sahifani qanday koʻrsatadi: HTML, DOM, CSS",
          "Laboratoriya: loyiha sahifasining semantik belgilanishi",
        ],
        ["CSS: kaskad, blok modeli, flexbox va grid", "Laboratoriya: grid asosidagi sahifa maketi"],
        [
          "Moslashuvchan sahifalash va media-soʻrovlar",
          "Laboratoriya: telefon va kompyuter uchun sahifa",
        ],
        "Mahsulotning moslashuvchan statik sahifasi",
      ],
      [
        [
          "JavaScript va TypeScript: turlar, funksiyalar, modullar",
          "Laboratoriya: skriptni JS dan TS ga oʻtkazish",
        ],
        [
          "Interfeyslar, birlashmalar va turlarni toraytirish",
          "Laboratoriya: loyiha API maʼlumotlari turlari",
        ],
        [
          "Umumlashmalar va kompilyatorning qatʼiy rejimi",
          "Laboratoriya: umumlashgan funksiya va strict xatolarini tuzatish",
        ],
        "Loyiha predmet sohasi turlari moduli",
      ],
      [
        ["React: komponentlar, props, JSX", "Laboratoriya: kartochka va roʻyxat komponentlari"],
        ["Holat va hodisalar", "Laboratoriya: kiritish boʻyicha roʻyxat filtri"],
        [
          "Effektlar va maʼlumotlarni yuklash",
          "Laboratoriya: API dan maʼlumotlar va yuklanish holati",
        ],
        "Mahsulotning React dagi bosh ekrani",
      ],
      [
        [
          "Shakllar: boshqariladigan maydonlar va yuborish",
          "Laboratoriya: roʻyxatdan oʻtish shakli",
        ],
        [
          "Mijoz va serverda kiritishni tekshirish",
          "Laboratoriya: sxema boʻyicha tekshirish va maydon yonidagi xabarlar",
        ],
        ["Xato holatlari va qayta urinish", "Laboratoriya: tarmoq xatosini qayta ishlash"],
        "Tekshiruvli va tushunarli xatoli mahsulot shakli",
      ],
      [
        [
          "Foydalanish imkoniyati: WCAG, rollar, klaviatura, kontrast",
          "Laboratoriya: foydalanish imkoniyati auditi va tuzatishlar",
        ],
        [
          "Unumdorlik: Core Web Vitals",
          "Laboratoriya: optimallashtirishdan oldin va keyin Lighthouse",
        ],
        ["Frontendni yigʻish va eʼlon qilish", "Laboratoriya: prodakshen yigʻma va joylashtirish"],
        "Interfeys qatlami: mahsulotning hamma uchun qulay va tez frontendi",
      ],
    ],
    {
      web: "SaaS shaxsiy kabineti: maʼlumotlar jadvali, filtrlar va rollar",
      ai: "Agentning chat interfeysi: oqimli javob, xatolar, dialoglar tarixi",
      ml: "Maʼlumotlarni belgilash va model bashoratlarini koʻrish interfeysi",
      mobile: "Tarmoqsiz ishlaydigan progressiv veb-ilova (PWA)",
      iot: "Real vaqtdagi grafiklar bilan datchiklar monitoringi paneli",
      fintech: "Summa tekshiruvi, tasdiqlash va kvitansiyali toʻlov shakli",
    },
  ),

  se: course(
    [
      [
        [
          "Dasturiy injiniring: jarayon nima uchun kerak",
          "Seminar: muvaffaqiyatsiz loyihani tahlil qilish",
        ],
        [
          "Hayot sikli modellari: kaskadli, iterativ, moslashuvchan",
          "Amaliyot: uchta loyiha uchun model tanlash",
        ],
        ["Agile manifesti va tejamkor ishlab chiqish", "Amaliyot: jamoa ishida Agile qadriyatlari"],
        "Loyiha jamoasi jarayonining tavsifi",
      ],
      [
        ["Talablar: funksional va nofunksional", "Amaliyot: mahsulotga talablar"],
        ["Foydalanuvchi hikoyalari va INVEST mezonlari", "Amaliyot: mahsulotning 15 ta hikoyasi"],
        ["«Berilgan — Qachon — Unda» qabul mezonlari", "Amaliyot: qabul mezonlari va misollar"],
        "Hikoyalar va qabul mezonlari bilan mahsulot bekklogi",
      ],
      [
        ["Scrum: rollar, hodisalar, artefaktlar", "Amaliyot: sprintni rejalashtirish"],
        ["Kanban: oqim va tugallanmagan ish limitlari", "Amaliyot: jamoaning Kanban-doskasi"],
        [
          "Retrospektiva va uzluksiz takomillashtirish",
          "Amaliyot: «boshlash — toʻxtatish — davom ettirish» retrospektivasi",
        ],
        "Vazifalar doskasi va ikki iteratsiya boʻyicha hisobot",
      ],
      [
        [
          "Vazifalarni baholash: stori-poyntlar va rejalashtirish pokeri",
          "Amaliyot: bekklogni baholash",
        ],
        ["Jamoa tezligi va reliz prognozi", "Amaliyot: tezlik boʻyicha reliz prognozi"],
        ["Loyiha xavflari va ularni boshqarish", "Amaliyot: xavflar reyestri"],
        "Prognoz va xavflar bilan reliz rejasi",
      ],
      [
        [
          "Tarmoqlash modellari: vazifa tarmoqlari va trunk-based",
          "Amaliyot: jamoaning tarmoqlash qoidalari",
        ],
        [
          "Pull request va kod-review",
          "Amaliyot: cheklist boʻyicha birovning kodini review qilish",
        ],
        [
          "Uzluksiz integratsiya: birlashtirishdan oldingi tekshiruvlar",
          "Amaliyot: repozitoriyning avtomatik tekshiruvlari",
        ],
        "Jarayon qatlami: repozitoriyda bekklog, doska, review qoidalari va CI",
      ],
    ],
    {
      web: "SaaS bekklogi: foydalanuvchi rollari, hikoyalar, qabul mezonlari",
      ai: "Agentga talablar: maqbul javoblar, rad etishlar, sifatni baholash",
      ml: "Modelga talablar: metrika, sifat chegarasi va maʼlumotlar",
      mobile: "Tarmoqsiz ishlash va sinxronlash uchun hikoyalar",
      iot: "Qurilmaga talablar: energiya isteʼmoli, aloqa, nosozliklar",
      fintech: "Toʻlovga talablar: idempotentlik, audit, limitlar",
    },
  ),

  "prof-english": course(
    [
      [
        [
          "Oʻqish strategiyalari: koʻz yugurtirish, qidirish, batafsil oʻqish",
          "Amaliyot: Pythonning rasmiy hujjatlaridan javob topish",
        ],
        [
          "Hujjat janrlari: tutorial, how-to, reference, explanation",
          "Amaliyot: besh hujjat sahifasining janrini aniqlash",
        ],
        [
          "API maʼlumotnomasi va kod misollarini oʻqish",
          "Amaliyot: hujjat boʻlimini ingliz tilida qayta hikoya qilish",
        ],
        "Loyiha foydalanadigan kutubxona hujjatlari boʻyicha konspekt-glossariy",
      ],
      [
        [
          "README: maqsadi, oʻrnatish, ishga tushirish misoli",
          "Amaliyot: loyiha repozitoriyi uchun inglizcha README",
        ],
        [
          "Issue: takrorlash qadamlari, kutilgan va haqiqiy natija",
          "Amaliyot: topilgan xatolar boʻyicha uchta issue",
        ],
        [
          "Pull request va kod-review izohlari: xushmuomala va aniq",
          "Amaliyot: pull request tavsifi va izohlarga javoblar",
        ],
        "Loyiha repozitoriyi uchun ingliz tilidagi README va CONTRIBUTING",
      ],
      [
        [
          "Dasturlash leksikasi: harakat feʼllari, modallik, aniqlik",
          "Amaliyot: noaniq talablarni aniq qilib qayta yozish",
        ],
        [
          "Texnik matnlarda sonlar, birliklar, taqqoslashlar va shartlar",
          "Amaliyot: loyiha metrikalari grafigini tasvirlash",
        ],
        [
          "Tarjimonning soxta doʻstlari va tipik xatolar",
          "Amaliyot: texnik matnning mashina tarjimasini tahrirlash",
        ],
        "Loyihaning ikki tilli lugʻati: hujjatlardan misollar bilan 50 ta termin",
      ],
      [
        ["Texnik maʼruza va demo tuzilishi", "Amaliyot: 3 daqiqalik mahsulot demosi"],
        [
          "Slaydlar: sarlavha-tasdiq va har slaydda bitta fikr",
          "Amaliyot: inglizcha demo uchun slaydlar",
        ],
        [
          "Savol-javob: aniqlashtirish, javob berish, tushunishni tekshirish",
          "Amaliyot: juftlikda savol-javob sessiyasi",
        ],
        "Mahsulotning subtitrli inglizcha demosi yozuvi",
      ],
      [
        [
          "Ishbilarmonlik yozishmasi: soʻrov, javob, eslatma",
          "Amaliyot: xorijiy hamkorga pilot taklifi bilan xat",
        ],
        [
          "Qoʻngʻiroqlar: stendap, kun tartibi, kelishuvlar",
          "Amaliyot: jamoaning ingliz tilidagi stendapi",
        ],
        [
          "Taqsimlangan jamoada madaniyatlararo kommunikatsiya",
          "Amaliyot: qoʻngʻiroq bayonnomasi va natijalar haqida xat",
        ],
        "Xorijiy foydalanuvchi bilan yozishma: xat, qoʻngʻiroq, yakuniy xulosa",
      ],
    ],
    {
      web: "SaaS mahsulotining inglizcha hujjatlari va lendingi",
      ai: "Agentning ingliz tilidagi foydalanuvchi qoʻllanmasi: imkoniyatlar va cheklovlar",
      ml: "Ingliz tilidagi model kartasi (model card): maʼlumotlar, metrikalar, cheklovlar",
      mobile: "Doʻkonlar uchun ilova tavsifi va ingliz tilidagi yordam sahifalari",
      iot: "Qurilmaning ingliz tilidagi yoʻriqnomasi: ulash va xavfsizlik",
      fintech: "Soʻrov misollari bilan toʻlov API ning inglizcha hujjatlari",
    },
  ),
  "studio-mvp": course(
    [
      [
        [
          "Qiymat gipotezasi va mahsulotning minimal hajmi",
          "Topshirish: «kiradi / kirmaydi» funksiyalar xaritasi",
        ],
        [
          "Foydalanuvchi hikoyalari xaritasi va MVP kesimi",
          "Topshirish: hikoyalar xaritasidagi MVP kesimi",
        ],
        ["MVP tayyorlik mezonlari", "Topshirish: tayyorlik taʼrifi (Definition of Done)"],
        "MVP hujjati: gipoteza, hajm, mezonlar",
      ],
      [
        ["Sprint: maqsad va rejalashtirish", "Topshirish: sprint maqsadi va vazifalari"],
        ["Demo va qayta aloqa", "Topshirish: sprint demosi"],
        ["Retrospektiva", "Topshirish: retrospektiva natijalari boʻyicha harakatlar"],
        "Jamoaning sprintlar jurnali",
      ],
      [
        ["Versiyalar va semantik versiyalash", "Topshirish: CHANGELOG"],
        ["Relizga tayyorgarlik: tarmoq, teg, yigʻma", "Topshirish: 0.1.0 relizi"],
        ["Orqaga qaytarish va tuzatishlar", "Topshirish: 0.1.1 tuzatuvchi relizi"],
        "Foydalanuvchilar uchun reliz qaydlari",
      ],
      [
        [
          "Frontend va backend oʻrtasidagi API shartnomasi",
          "Topshirish: OpenAPI spetsifikatsiyasi",
        ],
        [
          "Maʼlumotlar bazasi bilan integratsiya",
          "Topshirish: interfeysdan MB gacha boʻlgan uchdan-uchga ssenariy",
        ],
        ["Integratsion testlar", "Topshirish: uchdan-uchga ssenariy testi"],
        "Mahsulot integratsiyasi sxemasi",
      ],
      [
        ["Jamoadagi rollar va masʼuliyat", "Topshirish: masʼuliyat matritsasi"],
        ["Kelishuvlar: kod uslubi, review, uchrashuvlar", "Topshirish: jamoa kelishuvi"],
        ["MVP ni komissiya oldida himoya qilish", "Topshirish: MVP demosi va hisobot"],
        "Har bir ishtirokchining oʻz hissasini baholashi",
      ],
    ],
    {
      web: "SaaS MVP: roʻyxatdan oʻtish, tashkilotning ish maydoni va asosiy ssenariy",
      ai: "Agent MVP si: ishlarni yuklashdan hisobotgacha oʻqituvchi ssenariysi",
      ml: "Model MVP si: fotosurat yuklash, bashorat va inson tekshiruvi",
      mobile: "Ilova MVP si: tarmoqsiz asosiy ssenariy va sinxronlash",
      iot: "Qurilma MVP si: datchik, maʼlumot uzatish va panel",
      fintech: "Toʻlovlar hisobi MVP si: hisob-faktura, toʻlov va koʻchirma",
    },
  ),

  politics: course(
    [
      [
        [
          "Siyosat va hokimiyat: manbalari va legitimligi",
          "Seminar: kundalik hayotdagi hokimiyat turlari",
        ],
        [
          "Davlat va institutlar: Qozogʻistonda hokimiyatlar boʻlinishi",
          "Seminar: Qozogʻiston Respublikasining 2026-yilgi Konstitutsiyasi boʻyicha hokimiyat tarmoqlari",
        ],
        [
          "Davlat siyosati: muammodan baholashgacha boʻlgan sikl",
          "Amaliyot: loyiha sohasidagi davlat siyosati",
        ],
        "Loyiha sohasiga taʼsir qiluvchi institutlar sxemasi",
      ],
      [
        [
          "Fuqarolik jamiyati: NNT, media, hamjamiyatlar",
          "Seminar: loyiha sohasida NNT larning roli",
        ],
        [
          "Fuqarolar ishtiroki: saylovlar, petitsiyalar, ommaviy muhokamalar",
          "Amaliyot: «Ochiq NHH» portalidagi normativ hujjat loyihasi",
        ],
        [
          "Raqamli demokratiya va ochiq maʼlumotlar",
          "Amaliyot: ochiq maʼlumotlar portalidan maʼlumot qidirish",
        ],
        "Soha bilan bogʻliq normativ hujjat loyihasiga fikr",
      ],
      [
        ["Manfaatdor guruhlar va lobbichilik", "Seminar: qarordan kim yutadi va kim yutqazadi"],
        [
          "Steykxolderlar tahlili: taʼsir va qiziqish",
          "Amaliyot: loyiha steykxolderlari matritsasi",
        ],
        ["Muzokaralar va koalitsiyalar", "Amaliyot: «pilot boʻyicha muzokaralar» rolli oʻyini"],
        "Har biri bilan ishlash strategiyasi koʻrsatilgan mahsulot steykxolderlari xaritasi",
      ],
      [
        [
          "Madaniyat: madaniyatshunoslik tushunchalari va nazariyalari",
          "Seminar: Qozogʻiston madaniyati madaniyatlar muloqoti sifatida",
        ],
        [
          "Qadriyatlar va normalar; Xofstedening madaniyat oʻlchovlari",
          "Amaliyot: madaniy profillarni taqqoslash",
        ],
        ["Kommunikatsiya va media", "Amaliyot: media xabarini tahlil qilish"],
        "Esse: foydalanuvchilar qadriyatlari va mahsulot ularni qanday hisobga oladi",
      ],
      [
        [
          "Madaniyatlararo kommunikatsiya: yuqori va past kontekstli madaniyatlar",
          "Seminar: muloqotdagi tushunmovchiliklar",
        ],
        [
          "Maʼnolarni lokalizatsiya qilish: ramzlar, ranglar, imo-ishoralar",
          "Amaliyot: interfeysning madaniy auditi",
        ],
        [
          "Koʻptillilik va Qozogʻistonning til siyosati",
          "Seminar: interfeys tillari va foydalanuvchilar kutganlari",
        ],
        "Mahsulotni madaniy moslashtirish boʻyicha tavsiyalar",
      ],
    ],
    {
      edu: "Taʼlim siyosati: maktabdagi raqamli vositalar haqida kim qaror qiladi",
      health: "Raqamli sogʻliqni saqlash siyosati: steykxolderlar va qoidalar",
      agro: "Agrosektorni davlat tomonidan qoʻllab-quvvatlash va raqamli subsidiyalar",
      fin: "Fintexni tartibga solish: qarorlarni kim va qanday qabul qiladi",
      gov: "Raqamli hukumat: fuqarolar ishtiroki va qayta aloqa",
      industry: "Sanoat siyosati va raqamlashtirishdan manfaatdor tomonlar",
    },
  ),

  "web-2": course(
    [
      [
        [
          "HTTP: metodlar, javob kodlari, sarlavhalar",
          "Laboratoriya: ochiq API ga curl soʻrovlari",
        ],
        [
          "REST: resurslar, identifikatorlar, taqdimotlar",
          "Laboratoriya: mahsulot API sini loyihalash",
        ],
        [
          "OpenAPI spetsifikatsiyasi va API versiyalari",
          "Laboratoriya: uchta resurs uchun OpenAPI",
        ],
        "Mahsulot API spetsifikatsiyasi",
      ],
      [
        ["Sessiyalar va cookie", "Laboratoriya: sessiya orqali kirish"],
        ["Tokenlar, OAuth 2.0 va OpenID Connect", "Laboratoriya: tashqi provayder orqali kirish"],
        ["Avtorizatsiya: rollar va huquqlar", "Laboratoriya: resursga huquqlarni tekshirish"],
        "Testlar bilan mahsulotning rollar va huquqlar modeli",
      ],
      [
        [
          "Qatlamlar: ishlov beruvchi, servis, repozitoriy",
          "Laboratoriya: mantiqni ishlov beruvchidan servisga koʻchirish",
        ],
        ["Maʼlumotlarga kirish va tranzaksiyalar", "Laboratoriya: tranzaksiyali repozitoriy"],
        ["Sahifalash, filtrlar va saralash", "Laboratoriya: kursorli sahifalash bilan roʻyxat"],
        "Mahsulotning biznes-mantiq qatlami",
      ],
      [
        [
          "Kiruvchi maʼlumotlarni sxema boʻyicha tekshirish",
          "Laboratoriya: soʻrovlarni validatsiya qilish",
        ],
        ["API xatolari: kodlar va xato tanasi formati", "Laboratoriya: yagona xato formati"],
        [
          "Idempotentlik va takroriy soʻrovlar",
          "Laboratoriya: resurs yaratishda idempotentlik kaliti",
        ],
        "Notoʻgʻri kiruvchi maʼlumotlarga API testlari",
      ],
      [
        ["Fon vazifalari va navbatlar", "Laboratoriya: xatlarni fonda yuborish"],
        [
          "Vebxuklar va tashqi servislar bilan integratsiyalar",
          "Laboratoriya: imzosi tekshiriladigan vebxukni qabul qilish",
        ],
        [
          "Soʻrovlar limitlari va kechikish bilan qayta urinishlar",
          "Laboratoriya: soʻrovlar chastotasini cheklash",
        ],
        "Hujjatlar va testlar bilan mahsulotning API qatlami",
      ],
    ],
    {
      web: "SaaS REST API: tashkilotlar, foydalanuvchilar, rollar va sahifalash",
      ai: "Agent API si: vazifalar navbati, oqimli javob va model chaqiruvlari jurnali",
      ml: "Bashorat servisi: fayl yuklash, navbat, natija",
      mobile: "Ilovani sinxronlash API si: versiyadan beri oʻzgarishlar va konfliktlar",
      iot: "Koʻrsatkichlarni qabul qilish: qurilma autentifikatsiyasi va paketli yuklash",
      fintech: "Toʻlov API si: idempotentlik, bank vebxuklari va holatlar",
    },
  ),

  stats: course(
    [
      [
        [
          "Ehtimollik: hodisalar, aksiomalar, shartli ehtimollik",
          "Amaliyot: shartli ehtimollik va Bayes formulasi",
        ],
        [
          "Tasodifiy miqdorlar, matematik kutilma, dispersiya",
          "Amaliyot: Pythonda tasodifiy miqdorlarni simulyatsiya qilish",
        ],
        ["Taqsimotlar: binomial, Puasson, normal", "Amaliyot: loyiha maʼlumotlaridagi taqsimotlar"],
        "Simulyatsiya bilan tekshiriladigan ehtimollik masalalari",
      ],
      [
        [
          "Tavsifiy statistika: oʻrtacha, mediana, tarqoqlik",
          "Amaliyot: pilot maʼlumotlari boʻyicha xulosa",
        ],
        [
          "Vizuallashtirish: gistogramma, quti diagrammasi, sochilish diagrammasi",
          "Amaliyot: pilot maʼlumotlari grafiklari",
        ],
        ["Chetga chiqishlar va tushib qolgan qiymatlar", "Amaliyot: maʼlumotlarni tozalash"],
        "Loyiha maʼlumotlari boʻyicha tavsifiy hisobot",
      ],
      [
        ["Tanlanma va tanlanma taqsimoti", "Amaliyot: tanlanma oʻrtachasini simulyatsiya qilish"],
        ["Markaziy limit teoremasi", "Amaliyot: normal boʻlmagan maʼlumotlarda MLT"],
        ["Ishonch oraliqlari va butstrep", "Amaliyot: 43 → 26 daqiqa vaqt tejalishi uchun oraliq"],
        "Pilot metrikalari uchun ishonch oraliqlari",
      ],
      [
        ["Gipotezalar, I va II tur xatolari, p-qiymat", "Amaliyot: loyiha gipotezalari"],
        ["t-test va xi-kvadrat mezoni", "Amaliyot: oldin va keyingi farq"],
        [
          "Quvvat, tanlanma hajmi va koʻp martalik tekshiruvlar",
          "Amaliyot: pilotga nechta ishtirokchi kerak",
        ],
        "Quvvatni hisoblash bilan loyiha gipotezasini tekshirish",
      ],
      [
        ["Korrelyatsiya va sababiylik", "Amaliyot: pilot maʼlumotlaridagi korrelyatsiyalar"],
        [
          "Chiziqli regressiya va koeffitsiyentlar maʼnosi",
          "Amaliyot: tekshirish vaqti regressiyasi",
        ],
        ["A/B-test: dizayn, tahlil, yashirin xavflar", "Amaliyot: funksiyaning A/B-test rejasi"],
        "Mahsulot piloti boʻyicha statistik hisobot",
      ],
    ],
    {
      web: "SaaS onbordingining A/B-testi: konversiya va ishonch oraligʻi",
      ai: "Agentni baholash: ishonch oraligʻi bilan toʻgʻri javoblar ulushi",
      ml: "Ikki modelni statistik test bilan taqqoslash",
      mobile: "Ilova foydalanuvchilarini kogortalar boʻyicha ushlab qolish",
      iot: "Nazorat chegaralari va koʻrsatkichlardagi anomaliyalarni aniqlash",
      fintech: "Toʻlov summalarining taqsimoti va shubhali operatsiyalar chegaralari",
    },
  ),

  ux: course(
    [
      [
        [
          "UX va UI: tajriba dizayni nimani oʻrganadi",
          "Amaliyot: yaxshi va yomon servisni tahlil qilish",
        ],
        [
          "Yoʻnaltirmasdan intervyu va kuzatish",
          "Amaliyot: foydalanuvchilar bilan ikkita intervyu",
        ],
        [
          "Foydalanuvchi yoʻli xaritasi (CJM) va personalar",
          "Amaliyot: mahsulot foydalanuvchisi yoʻli xaritasi",
        ],
        "Yoʻl xaritasi va insaytlar bilan tadqiqot hisoboti",
      ],
      [
        ["Axborot arxitekturasi: tuzilma va navigatsiya", "Amaliyot: kartochkalarni saralash"],
        ["Foydalanuvchi ssenariylari va oqimlari", "Amaliyot: asosiy ssenariy oqimi"],
        ["Ekranlar xaritasi va ularning holatlari", "Amaliyot: boʻsh va xato holatdagi ekranlar"],
        "Mahsulotning axborot arxitekturasi",
      ],
      [
        ["Eskizlar va vayrfreymlar", "Amaliyot: asosiy ssenariy vayrfreymlari"],
        ["Figmada interaktiv prototiplar", "Amaliyot: bosiladigan prototip"],
        ["Dizayn-tanqid", "Amaliyot: guruhda prototiplarni tanqid qilish"],
        "Asosiy ssenariyning bosiladigan prototipi",
      ],
      [
        ["Toʻr, chekinishlar, vizual ierarxiya", "Amaliyot: modulli toʻrdagi maket"],
        ["Tipografika, rang va kontrast", "Amaliyot: palitra va shriftlar shkalasi"],
        ["Dizayn-tizim: komponentlar va tokenlar", "Amaliyot: mahsulot komponentlari kutubxonasi"],
        "Dizayn-tizimdagi asosiy ekranlar maketlari",
      ],
      [
        ["Yuzabiliti-testlash: reja va topshiriqlar", "Amaliyot: test rejasi"],
        [
          "Testni oʻtkazish va metrikalar: muvaffaqiyat, vaqt, SUS",
          "Amaliyot: 5 foydalanuvchida test",
        ],
        [
          "Foydalanish imkoniyati: WCAG va inklyuziv dizayn",
          "Amaliyot: maketlarning foydalanish imkoniyati auditi",
        ],
        "Yuzabiliti-test hisoboti va tuzatilgan prototip",
      ],
    ],
    {
      web: "SaaS onbordingi: foydalanuvchining 5 daqiqadagi birinchi muvaffaqiyati",
      ai: "Agent javobi: ishonch, manba va xatoni qanday koʻrsatish kerak",
      ml: "Bashoratlarni inson tomonidan tekshirish interfeysi",
      mobile: "Bir qoʻl bilan va tarmoqsiz ishlatiladigan mobil ssenariy",
      iot: "Tushunarli signal paneli: nima boʻldi va nima qilish kerak",
      fintech: "Toʻlovni tasdiqlash: ishonch, xatolar va bekor qilish",
    },
  ),

  basics: course(
    [
      [
        [
          "Huquq va Qozogʻiston Respublikasining huquq tizimi; Konstitutsiya",
          "Seminar: normativ-huquqiy hujjatlar ierarxiyasi",
        ],
        [
          "Fuqarolik-huquqiy shartnoma: tomonlar, predmet, javobgarlik",
          "Amaliyot: dasturiy taʼminot ishlab chiqish shartnomasini tahlil qilish",
        ],
        [
          "Korrupsiyaga qarshi madaniyat va manfaatlar toʻqnashuvi",
          "Keys: sovgʻalar va manfaatlar toʻqnashuvi",
        ],
        "Mahsulot piloti uchun xizmat koʻrsatish boʻyicha oʻquv shartnomasi",
      ],
      [
        ["Biznes shakllari: ИП va ТОО", "Amaliyot: loyiha uchun shakl tanlash"],
        ["Kichik biznes uchun soliq rejimlari", "Amaliyot: oʻquv misolida soliqlarni hisoblash"],
        [
          "eGov orqali roʻyxatdan oʻtish va hisob yuritish",
          "Amaliyot: ИП ni roʻyxatdan oʻtkazish qadamlari",
        ],
        "Oʻz loyihangiz uchun ИП va ТОО ni taqqoslash",
      ],
      [
        ["Talab, taklif va muvozanat", "Amaliyot: talab va taklif egri chiziqlari"],
        ["Elastiklik va narx belgilash", "Amaliyot: obuna narxining elastikligi"],
        ["Bozor tuzilmalari: raqobat va monopoliya", "Seminar: loyiha sohasi bozori"],
        "Loyiha sohasi bozorining tahlili",
      ],
      [
        ["Xarajatlar: doimiy va oʻzgaruvchan", "Amaliyot: mahsulot xarajatlari"],
        ["Tushum, foyda va marja", "Amaliyot: tushum modeli"],
        ["Zararsizlik nuqtasi", "Amaliyot: loyihaning zararsizlik nuqtasi"],
        "Loyiha hisob-kitobi: xarajatlar, tushum, zararsizlik",
      ],
      [
        [
          "Barqaror rivojlanish va BMT maqsadlari",
          "Seminar: barqaror rivojlanish maqsadlari va mahsulot",
        ],
        [
          "Raqamli iz: maʼlumotlar markazlari va SI hisoblashlari energiyasi",
          "Amaliyot: mahsulot hisoblashlarini baholash",
        ],
        [
          "Qozogʻiston Respublikasining Ekologiya kodeksi",
          "Amaliyot: raqamli izni kamaytirish choralari",
        ],
        "Mahsulotning raqamli izi va uni kamaytirish choralari haqida hisobot",
      ],
    ],
    {
      edu: "Taʼlim startapining huquqiy shakli va iqtisodiyoti: maktablar obunasi",
      health: "Klinika bilan shartnoma va tibbiy servis iqtisodiyoti",
      agro: "Agroservis: mavsumiy tushum va zararsizlik nuqtasi",
      fin: "Fintex-startap: biznes shakli va kapitalga talablar",
      gov: "Davlatga sotish: davlat xaridlari va B2G iqtisodiyoti",
      industry: "Korxona uchun servis: shartnoma, javobgarlik, oʻzini oqlash",
    },
  ),

  "practice-2": course(
    [
      [
        ["Tashkilotga chiqish va pilot haqida kelishuv", "Topshirish: tashkilotning rozilik xati"],
        ["Pilot haqida shartnoma yoki memorandum", "Topshirish: imzolangan memorandum"],
        [
          "Foydalanuvchilar roziligi va shaxsiy maʼlumotlarga ishlov berish",
          "Topshirish: rozilik shakllari",
        ],
        "Pilot hujjatlari paketi",
      ],
      [
        ["Pilot maqsadlari va muvaffaqiyat metrikalari", "Topshirish: pilot metrikalari daraxti"],
        ["Muddatlar, ishtirokchilar va reja", "Topshirish: reja-jadval"],
        ["Pilot xavflari va javob choralari rejasi", "Topshirish: xavflar reyestri"],
        "Pilot rejasi",
      ],
      [
        [
          "Foydalanuvchilarni onbording qilish",
          "Topshirish: yoʻriqnoma va foydalanuvchilarni oʻqitish",
        ],
        ["Qoʻllab-quvvatlash kanali va murojaatlar", "Topshirish: murojaatlar jurnali"],
        ["Tezkor tuzatishlar", "Topshirish: relizlardagi tuzatishlar"],
        "Foydalanuvchilarni qoʻllab-quvvatlash haqida hisobot",
      ],
      [
        ["Miqdoriy maʼlumotlarni yigʻish", "Topshirish: metrikalar eksporti"],
        ["Fikr-mulohazalarni yigʻish", "Topshirish: intervyu va soʻrovnoma"],
        ["Tahlil: samara va cheklovlar", "Topshirish: maʼlumotlar tahlili"],
        "Pilot boʻyicha tahliliy xat",
      ],
      [
        ["Amaliyot boʻyicha hisobot", "Topshirish: hisobot"],
        [
          "Qaror: davom ettirish, oʻzgartirish yoki toʻxtatish",
          "Topshirish: qaror va beta-versiya rejasi",
        ],
        ["Amaliyot himoyasi", "Topshirish: himoya va tashkilotning fikri"],
        "Amaliyot kundaligi",
      ],
    ],
    {
      web: "Bitta tashkilotda SaaS piloti: 20 foydalanuvchi, 4 hafta",
      ai: "Maktabda agent piloti: tekshirish vaqti va izohlar sifati",
      ml: "Inson tekshiruvi bilan real maʼlumotlar oqimida model piloti",
      mobile: "Dala xodimlarida ilova piloti",
      iot: "Obyektda datchiklar tarmogʻi piloti",
      fintech: "Tadbirkorlarda test rejimida toʻlov servisi piloti",
    },
  ),
};
