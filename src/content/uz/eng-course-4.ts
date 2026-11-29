// Proto AI Engineering 4-kurs fanlari (7–8-semestrlar), oʻzbekcha matn. Shakli: ../eng-course-build.ts.
import { course, type EngCoursesText } from "../eng-course-build";

export const year4: EngCoursesText = {
  sre: course(
    [
      [
        [
          "Ishonchlilik mahsulot xossasi sifatida; SRE tamoyillari",
          "Amaliyot: foydalanuvchi uchun «mahsulot ishlaydi» nimani anglatadi",
        ],
        ["SLI, SLO va SLA", "Amaliyot: asosiy ssenariyning SLI va SLO koʻrsatkichlari"],
        ["Xatolar byudjeti va relizlar haqidagi qarorlar", "Amaliyot: xatolar byudjeti siyosati"],
        "Mahsulotning SLO hujjati",
      ],
      [
        ["Monitoring: toʻrtta oltin signal", "Laboratoriya: toʻrtta signal boʻyicha dashbord"],
        [
          "Sabablar emas, alomatlar boʻyicha ogohlantirishlar",
          "Laboratoriya: xatolar byudjeti sarfi haqida ogohlantirishlar",
        ],
        ["Navbatchilik va runbook", "Laboratoriya: tez-tez uchraydigan nosozlik uchun runbook"],
        "Mahsulot monitoringi va ogohlantirishlari",
      ],
      [
        ["Gorizontal va vertikal masshtablash", "Laboratoriya: balanslovchi ortidagi replikalar"],
        ["Keshlar va CDN", "Laboratoriya: kesh va bazaga yuklamani oʻlchash"],
        ["Navbatlar va choʻqqilarni tekislash", "Laboratoriya: ogʻir amal uchun navbat"],
        "Foydalanuvchilar 10 baravar koʻpayishiga masshtablash rejasi",
      ],
      [
        [
          "Taym-autlar, qayta urinishlar va avtomatik oʻchirgich",
          "Laboratoriya: tashqi API uchun circuit breaker",
        ],
        [
          "Replikatsiya va avariyadan tiklash: RPO va RTO",
          "Laboratoriya: bazani vaqt nuqtasiga tiklash",
        ],
        ["Xaos-injiniring", "Laboratoriya: bogʻliqlikni oʻchirib oʻtkaziladigan mashq"],
        "Tekshirilgan avariyadan tiklash rejasi",
      ],
      [
        ["Hodisa: rollar va kommunikatsiya", "Amaliyot: oʻquv hodisasi"],
        ["Aybdor qidirmasdan hodisani tahlil qilish", "Amaliyot: oʻquv hodisasining postmortemi"],
        ["Tahlillar natijasi boʻyicha ish", "Amaliyot: postmortem harakatlari trekeri"],
        "Ishonchlilik qatlami: SLO, monitoring, tiklash rejasi va postmortem",
      ],
    ],
    {
      web: "Tashkilotlar boʻyicha SaaS SLO koʻrsatkichlari va choʻqqi soatlarida masshtablash",
      ai: "Agent ishonchliligi: model taym-autlari, zaxira model va navbat",
      ml: "Inferens ishonchliligi: nosozlikda oddiy modelga oʻtish",
      mobile: "Sinxronlash ishonchliligi: qayta urinishlar, konfliktlar, mijozlar monitoringi",
      iot: "Qurilmalar tarmogʻi ishonchliligi: aloqa uzilishi va qurilmadagi bufer",
      fintech: "Toʻlovlar ishonchliligi: solishtirish, qayta ishlash, maʼlumotlarni nol yoʻqotish",
    },
  ),

  mlops: course(
    [
      [
        [
          "Model hayot sikli: tajribadan ekspluatatsiyagacha",
          "Laboratoriya: loyiha modelining yoʻli",
        ],
        ["MLflow da tajribalarni kuzatish", "Laboratoriya: MLflow dagi tajribalar"],
        [
          "Modellar reyestri va bosqichlar",
          "Laboratoriya: modelni roʻyxatga olish va keyingi bosqichga oʻtkazish",
        ],
        "Loyiha modeli hayot sikli sxemasi",
      ],
      [
        ["Maʼlumotlar versiyalari va DVC", "Laboratoriya: dataset versiyalari"],
        [
          "Model versiyalari va takrorlanuvchanlik",
          "Laboratoriya: oʻqitishni versiya boʻyicha takrorlash",
        ],
        [
          "Prompt versiyalari va ularni testlash",
          "Laboratoriya: baholash toʻplami bilan versiyalar tizimidagi prompt",
        ],
        "Takrorlanuvchi oʻqitish yoki prompt konveyeri",
      ],
      [
        ["Ekspluatatsiyada sifat monitoringi", "Laboratoriya: model sifati dashbordi"],
        ["Maʼlumotlar dreyfi va konsepsiya dreyfi", "Laboratoriya: dreyfni aniqlash"],
        [
          "Foydalanuvchilar baholari belgi sifatida",
          "Laboratoriya: foydalanuvchilar baholarini yigʻish",
        ],
        "Ogohlantirishlar bilan model yoki agent monitoringi",
      ],
      [
        [
          "Onlayn baholash va soya rejimi",
          "Laboratoriya: yangi modelni soya rejimida ishga tushirish",
        ],
        ["Modellarning A/B-testi", "Laboratoriya: ikki promptning A/B-testi"],
        [
          "LLM ilovalarini baholash: toʻplamlar va model-hakam",
          "Laboratoriya: agentning regression bahosi",
        ],
        "Model yoki prompt versiyalarini taqqoslash protokoli",
      ],
      [
        [
          "Inferens narxi: tokenlar, GPU, kesh",
          "Laboratoriya: bitta ishlar toʻplamini tekshirish narxi",
        ],
        [
          "Kechikish va oʻtkazish qobiliyati: batching, kvantlash",
          "Laboratoriya: kvantlash va oʻlchash",
        ],
        [
          "Soʻrovlarni modellar oʻrtasida yoʻnaltirish",
          "Laboratoriya: oddiy vazifalar uchun arzon model",
        ],
        "MLOps qatlami: reyestr, monitoring, baholash va inferens smetasi",
      ],
    ],
    {
      web: "SaaSdagi modellar: har bir tashkilot uchun versiyalar va orqaga qaytarish",
      ai: "Agent LLMOps jarayoni: prompt versiyalari, toʻplamga 20 ta chaqiruvni baholash, narx",
      ml: "Modelning toʻliq sikli: reyestr, dreyf monitoringi, qayta oʻqitish",
      mobile: "Qurilmalardagi modelni yangilash va versiyalar nazorati",
      iot: "Chekka qurilmalardagi model: yangilash va monitoring",
      fintech: "Antifrod modeli: qarorlar auditi, tushuntiriluvchanlik, monitoring",
    },
  ),

  law: course(
    [
      [
        [
          "Qozogʻiston Respublikasining «Shaxsga doir maʼlumotlar va ularni himoya qilish toʻgʻrisida»gi qonuni: asosiy tushunchalar",
          "Amaliyot: mahsulot qanday shaxsiy maʼlumotlarni yigʻadi",
        ],
        [
          "Yigʻish va ishlov berishga rozilik, maqsadlar va saqlash muddatlari",
          "Amaliyot: mahsulotning rozilik shakli",
        ],
        [
          "Maʼlumotlarni Qozogʻistonda saqlash va transchegaraviy uzatish",
          "Amaliyot: mahsulot maʼlumotlarini saqlash sxemasi",
        ],
        "Mahsulotning maxfiylik siyosati",
      ],
      [
        [
          "SI ni tartibga solish: Yevropa Ittifoqi va Qozogʻiston yondashuvlari",
          "Seminar: SI tizimlarining xavf darajalari",
        ],
        [
          "Shaffoflik: foydalanuvchi SI ishlayotganini biladi",
          "Amaliyot: mahsulotda SI haqida bildirishnoma",
        ],
        [
          "SI qarorlari uchun javobgarlik va inson nazorati",
          "Amaliyot: mahsulotda qayerda inson qaror qiladi",
        ],
        "Mahsulotni SI tizimlariga qoʻyiladigan talablar boʻyicha baholash",
      ],
      [
        [
          "Dasturlar va maʼlumotlar bazalariga mualliflik huquqi",
          "Amaliyot: talaba va jamoa kodi kimga tegishli",
        ],
        [
          "Ochiq dasturiy taʼminot litsenziyalari: MIT, Apache, GPL",
          "Amaliyot: bogʻliqliklar litsenziyalari auditi",
        ],
        [
          "Oʻqitish uchun maʼlumotlar va generatsiya natijalari",
          "Seminar: SI yaratgan maʼlumotlar va matnlarga huquqlar",
        ],
        "Mahsulotning intellektual mulki haqida hisobot",
      ],
      [
        ["Foydalanuvchi kelishuvi", "Amaliyot: mahsulotning foydalanuvchi kelishuvi"],
        ["SLA va tashkilot bilan shartnoma", "Amaliyot: pilot mijoz uchun SLA"],
        ["NDA va jamoa ichidagi shartnoma", "Amaliyot: jamoa aʼzolari kelishuvi"],
        "Mahsulot shartnomalari paketi",
      ],
      [
        [
          "Qozogʻiston Respublikasining «Isteʼmolchilar huquqlarini himoya qilish toʻgʻrisida»gi qonuni va raqamli xizmatlar",
          "Amaliyot: mahsulot foydalanuvchisining huquqlari",
        ],
        ["Xatolar va nosozliklar uchun javobgarlik", "Keys: SI xatosi zararga olib keldi"],
        ["Nizolarni hal qilish", "Amaliyot: mahsulotda shikoyatlar tartibi"],
        "Huquqiy qatlam: siyosat, kelishuvlar va huquqiy xavflar reyestri",
      ],
    ],
    {
      edu: "Voyaga yetmaganlar maʼlumotlari: ota-onalar roziligi va maktabning kirishi",
      health: "Shifokorlik siri va sogʻliq haqidagi maʼlumotlarga ishlov berish",
      agro: "Dalalardan olingan maʼlumotlarga huquqlar: fermer, kooperativ, servis",
      fin: "Fintex: regulyator talablari, pul yuvishga qarshi kurash, bank siri",
      gov: "Davlat axborot tizimlari va fuqarolar maʼlumotlariga talablar",
      industry: "Sanoat maʼlumotlari, tijorat siri va mehnat xavfsizligi",
    },
  ),

  finance: course(
    [
      [
        ["Yunit-iqtisodiyot: birlik va marja", "Amaliyot: mahsulot yunit-iqtisodiyoti"],
        ["CAC va LTV", "Amaliyot: pilot maʼlumotlari boʻyicha CAC va LTV"],
        ["Mijozning oʻzini oqlashi va model sezgirligi", "Amaliyot: sezgirlik tahlili"],
        "Farazlar bilan mahsulot yunit-iqtisodiyoti",
      ],
      [
        [
          "Monetizatsiya modellari: obuna, tranzaksiyalar, litsenziyalar",
          "Amaliyot: monetizatsiya modelini tanlash",
        ],
        ["Narx belgilash: qiymat, xarajatlar, raqobatchilar", "Amaliyot: tariflar toʻri"],
        ["Narx testlari", "Amaliyot: narx testi rejasi"],
        "Monetizatsiya modeli va tariflar",
      ],
      [
        ["Moliyaviy model: tushum, xarajatlar, yollash", "Amaliyot: 3 yillik moliyaviy model"],
        ["Pul oqimi va pul zaxirasi", "Amaliyot: pul oqimi prognozi"],
        ["Ssenariylar va xavflar", "Amaliyot: bazaviy, pessimistik va optimistik ssenariylar"],
        "Mahsulotning moliyaviy modeli",
      ],
      [
        ["Grantlar va davlat koʻmagi", "Amaliyot: mos grantlar"],
        ["Akseleratorlar va biznes-farishtalar", "Amaliyot: akseleratorga ariza"],
        ["Venchur investitsiyalar: raundlar, ulushlar, baholash", "Amaliyot: ulushlar jadvali"],
        "Moliyalashtirishni jalb qilish rejasi",
      ],
      [
        ["Investor uchun pitch", "Amaliyot: pitch-dek"],
        ["Term sheet va bitim shartlari", "Amaliyot: term sheet tahlili"],
        ["Muzokaralar", "Amaliyot: oʻquv muzokaralari"],
        "Moliyaviy qatlam: model, tariflar va pitch",
      ],
    ],
    {
      edu: "Maktablarga sotish: oʻqituvchi yoki maktab uchun obuna",
      health: "Tibbiy servis: klinika yoki sugʻurta kompaniyasi toʻlaydi",
      agro: "Agroservis: mavsumiylik va hosildan keyin toʻlov",
      fin: "Fintex: komissiya, xavflar va kapitalga talablar",
      gov: "B2G: davlat xaridlari, byudjet sikli va kuzatib borish",
      industry: "Zavod uchun yechim: kamroq toʻxtab qolishlar hisobiga oʻzini oqlash",
    },
  ),

  writing: course(
    [
      [
        ["Diátaxis tizimi boʻyicha hujjatlar janrlari", "Amaliyot: mahsulot hujjatlari janrlari"],
        ["Foydalanuvchi qoʻllanmasi va yoʻriqnomalar", "Amaliyot: qadamma-qadam yoʻriqnoma"],
        ["Tushuntirish va maʼlumotnoma", "Amaliyot: arxitekturani tushuntiruvchi sahifa"],
        "Mahsulot hujjatlari rejasi",
      ],
      [
        ["API hujjatlari: maʼlumotnoma va misollar", "Amaliyot: uchta API metodining hujjatlari"],
        ["Kod misollari va tez start", "Amaliyot: 5 daqiqada tez start"],
        ["Kod sifatidagi hujjatlar", "Amaliyot: repozitoriydan hujjatlar sayti"],
        "Mahsulot API hujjatlari",
      ],
      [
        ["Ilmiy maqola: IMRaD tuzilishi", "Amaliyot: maqolani IMRaD boʻyicha tahlil qilish"],
        ["Annotatsiya, kirish va usullar", "Amaliyot: pilot natijalari boʻyicha annotatsiya"],
        ["Natijalar va muhokama", "Amaliyot: natijalar jadvallari va grafiklari"],
        "Pilot natijalari boʻyicha maqola qoralamasi",
      ],
      [
        ["Adabiyotlar sharhi", "Amaliyot: ilmiy bazalarda manbalar qidirish"],
        [
          "Iqtibos keltirish va rasmiylashtirish uslublari",
          "Amaliyot: bitta uslubdagi adabiyotlar roʻyxati",
        ],
        ["Akademik halollik va SI", "Amaliyot: maqolada SI dan foydalanish haqida bayonot"],
        "Loyiha mavzusi boʻyicha adabiyotlar sharhi",
      ],
      [
        ["Aniqlik: bitta gap — bitta fikr", "Amaliyot: xatboshini tahrirlash"],
        ["Puxtalik va terminologiya", "Amaliyot: terminlarni tekshirish"],
        ["Qisqalik va taqriz", "Amaliyot: oʻzaro taqriz"],
        "Hujjatlar qatlami: qoʻllanma, API va maqola",
      ],
    ],
    {
      web: "SaaS hujjatlari: tez start, maʼlumotnoma, API",
      ai: "Oʻqituvchi agenti piloti haqida maqola: 43 → 26 daqiqa va cheklovlar",
      ml: "Model kartasi bilan ilmiy maqola shaklidagi model hisoboti",
      mobile: "Ilova maʼlumotnomasi va reliz qaydlari",
      iot: "Qurilmaning texnik tavsifi va oʻrnatish qoʻllanmasi",
      fintech: "Toʻlov API hujjatlari va xavfsizlik siyosati",
    },
  ),

  "track-3": course(
    [
      [
        ["Oʻsishda trek texnologiyasining tor joylari", "Amaliyot: yuklama oʻsishi profili"],
        ["Masshtablash strategiyalari", "Amaliyot: trek modulini masshtablash rejasi"],
        ["Masshtablashni tekshirish", "Amaliyot: oʻzgarishlardan keyingi yuklama testi"],
        "Yechimni masshtablash haqida hisobot",
      ],
      [
        [
          "Trek texnologiyasi nosozliklari va ularning oqibatlari",
          "Amaliyot: nosozlik turlari tahlili (FMEA)",
        ],
        ["Zaxiralash va degradatsiya", "Amaliyot: zaxira yoʻl"],
        ["Nosozlik mashqlari", "Amaliyot: nosozlik bilan mashq"],
        "Modulning nosozlikka chidamlilik rejasi",
      ],
      [
        ["Trek texnologiyasiga tahdidlar", "Amaliyot: modul tahdidlari modeli"],
        ["Himoya choralari", "Amaliyot: tahdidlar modeli boʻyicha tuzatishlar"],
        ["Himoyani tekshirish", "Amaliyot: modul xavfsizlik testlari"],
        "Trek moduli xavfsizligi haqida hisobot",
      ],
      [
        ["Qoʻllab-quvvatlash uchun hujjatlar: runbook", "Amaliyot: modul runbooki"],
        ["Koʻp uchraydigan muammolar va yechimlar", "Amaliyot: maʼlum muammolar bazasi"],
        [
          "Modulni qoʻllab-quvvatlashga topshirish",
          "Amaliyot: modulni qoʻllab-quvvatlash jamoasi qabul qiladi",
        ],
        "Qoʻllab-quvvatlash uchun hujjatlar paketi",
      ],
      [
        ["Kichik kurslar uchun maʼruza: tuzilishi", "Amaliyot: maʼruza rejasi"],
        ["Master-klass va materiallar", "Amaliyot: master-klass materiallari"],
        ["Maʼruza va qayta aloqa", "Amaliyot: maʼruza va tinglovchilar fikri"],
        "Elektiv blokning yakuniy hisoboti va maʼruza yozuvi",
      ],
    ],
    {
      web: "Minglab tashkilotlar uchun SaaS: shardlash va kesh",
      ai: "Yuklama ostidagi agent: model limitlari, navbat, zaxira model",
      ml: "Inferensni masshtablash va modelni himoyalash",
      mobile: "Minglab foydalanuvchilar uchun ilova: sinxronlash va xavfsizlik",
      iot: "Yuzlab qurilmalar parki: yangilanishlar, monitoring, himoya",
      fintech: "Yuklama ostidagi toʻlov konturi: nosozlikka chidamlilik va himoya",
    },
  ),

  "studio-prod": course(
    [
      [
        ["Ishga tushirishga tayyorlik cheklisti", "Topshirish: toʻldirilgan cheklist"],
        [
          "Tayyorlik reviewi: xavfsizlik, ishonchlilik, huquq",
          "Topshirish: blokerlar boʻyicha qarorlar",
        ],
        ["Ishga tushirish rejasi", "Topshirish: masʼullar koʻrsatilgan ishga tushirish rejasi"],
        "Prodakshenga tayyorlik hujjati",
      ],
      [
        ["Betadan maʼlumotlarni koʻchirish rejasi", "Topshirish: migratsiya rejasi"],
        ["Sinov migratsiyasi", "Topshirish: sinov migratsiyasi haqida hisobot"],
        ["Foydalanuvchilarni oʻtkazish", "Topshirish: prodakshenga oʻtish"],
        "Migratsiya haqida hisobot",
      ],
      [
        [
          "Qoʻllab-quvvatlash: kanallar va javob muddatlari",
          "Topshirish: qoʻllab-quvvatlash reglamenti",
        ],
        ["Bilimlar bazasi", "Topshirish: bilimlar bazasining 10 ta maqolasi"],
        ["Foydalanuvchilarni oʻqitish", "Topshirish: vebinar yoki video yoʻriqnoma"],
        "Mahsulotni qoʻllab-quvvatlash tizimi",
      ],
      [
        [
          "Oʻzgarishlarni boshqarish: soʻrovlar va ustuvorliklar",
          "Topshirish: oʻzgartirish soʻrovlari jarayoni",
        ],
        [
          "Ishga tushirishdan keyingi relizlar",
          "Topshirish: reliz qaydlari bilan birinchi relizlar",
        ],
        [
          "Foydalanuvchilarga oʻzgarishlar haqida xabar berish",
          "Topshirish: oʻzgarishlar haqida xabarnoma",
        ],
        "Ishga tushirishdan keyingi oʻzgarishlar jurnali",
      ],
      [
        ["Ishga tushirish metrikalari", "Topshirish: ishga tushirish dashbordi"],
        ["Maʼlumotlar boʻyicha birinchi qarorlar", "Topshirish: qarorlar va chorak rejasi"],
        ["Prodakshen-reliz himoyasi", "Topshirish: demo va hisobot"],
        "Mahsulotni ishga tushirish haqida hisobot",
      ],
    ],
    {
      web: "SaaS ni prodakshenda ishga tushirish: tariflar, qoʻllab-quvvatlash, monitoring",
      ai: "Oʻqituvchilar uchun agentni ishga tushirish: maktab obunasi oyiga 25 000 ₸ va qoʻllab-quvvatlash",
      ml: "Prodakshendagi model: monitoring, qayta oʻqitish, qoʻllab-quvvatlash",
      mobile: "Ilovani doʻkonlarda nashr qilish va foydalanuvchilarni qoʻllab-quvvatlash",
      iot: "Qurilmalarni seriyali oʻrnatish va servis xizmati",
      fintech: "Toʻlov servisini ishga tushirish: bank bilan shartnoma va qoʻllab-quvvatlash",
    },
  ),

  "practice-4": course(
    [
      [
        ["Ekspluatatsiya va navbatchilik reglamenti", "Topshirish: navbatchilik jadvali"],
        ["Mahsulot holatini har kuni tekshirish", "Topshirish: tekshiruvlar jurnali"],
        ["Amaliyot davridagi hodisalar", "Topshirish: hodisalar tahlili"],
        "Bir oylik ekspluatatsiya haqida hisobot",
      ],
      [
        ["Murojaatlarni qabul qilish va tasniflash", "Topshirish: murojaatlar jurnali"],
        ["Javob va hal qilish vaqti", "Topshirish: qoʻllab-quvvatlash metrikalari"],
        [
          "Murojaatlar takomillashtirish manbai sifatida",
          "Topshirish: murojaatlar boʻyicha takomillashtirishlar",
        ],
        "Foydalanuvchilar bilan ishlash haqida hisobot",
      ],
      [
        [
          "Ekspluatatsiyadagi mahsulot metrikalari",
          "Topshirish: metrikalar boʻyicha haftalik hisobot",
        ],
        ["Takomillashtirish sikli", "Topshirish: samarasi oʻlchangan takomillashtirishlar"],
        ["Xarajatlarni kamaytirish", "Topshirish: xarajatlarni kamaytirish rejasi va natijasi"],
        "Uzluksiz takomillashtirish haqida hisobot",
      ],
      [
        ["Diplom uchun qanday dalillar kerak", "Topshirish: dalillar rejasi"],
        [
          "Metrikalar, fikrlar va joriy etish dalolatnomalarini yigʻish",
          "Topshirish: joriy etish dalolatnomasi yoki fikr",
        ],
        ["Dalillarni rasmiylashtirish", "Topshirish: diplomga ilovalar"],
        "Dalillar portfoliosi",
      ],
      [
        ["Toʻrt yil retrospektivasi", "Topshirish: mahsulot qatlamlari xaritasi"],
        [
          "Kompetensiyalarni oʻz-oʻzini tahlil qilish",
          "Topshirish: oʻqish natijalari boʻyicha oʻz-oʻzini baholash",
        ],
        ["Amaliyot himoyasi", "Topshirish: hisobot va tashkilotning fikri"],
        "Amaliyot kundaligi va refleksiya",
      ],
    ],
    {
      web: "SaaS ekspluatatsiyasi: SLO, tashkilotlarni qoʻllab-quvvatlash, oʻsish",
      ai: "Maktablarda agent ekspluatatsiyasi: sifat, narx, murojaatlar",
      ml: "Model ekspluatatsiyasi: dreyf, qayta oʻqitish, qayta aloqa",
      mobile: "Ilova ekspluatatsiyasi: relizlar, nosozliklar, doʻkonlardagi sharhlar",
      iot: "Qurilmalar parki ekspluatatsiyasi: nosozliklar va joyiga chiqishlar",
      fintech: "Toʻlov servisi ekspluatatsiyasi: solishtirish va nizolar",
    },
  ),

  leadership: course(
    [
      [
        ["Liderlik va menejment: farqi nimada", "Seminar: lavozimsiz jamoadagi lider"],
        ["Liderlik uslublari va vaziyatli liderlik", "Amaliyot: vaziyatga mos uslub"],
        ["Muhandislik madaniyati: sifat, oʻrganish, ishonch", "Amaliyot: jamoa qadriyatlari"],
        "Esse: men qanday liderman — kuchli tomonlar va oʻsish zonalari",
      ],
      [
        ["Delegatsiya: nimani va kimga", "Amaliyot: delegatsiya matritsasi"],
        ["SBI modeli boʻyicha qayta aloqa", "Amaliyot: juftlikda qayta aloqa"],
        ["Yakkama-yakka uchrashuvlar", "Amaliyot: oʻquv yakkama-yakka uchrashuv"],
        "Bir oylik qayta aloqa jurnali",
      ],
      [
        [
          "Murabbiylik: rollar va kelishuvlar",
          "Amaliyot: kichik kurs talabasiga murabbiylik rejasi",
        ],
        ["Kod-review oʻqitish sifatida", "Amaliyot: tushuntirishli review"],
        ["Yangi kelgan xodimni onbording qilish", "Amaliyot: onbording rejasi"],
        "Kichik kurs talabasiga murabbiylik: reja va natijalar",
      ],
      [
        ["Jamoadagi konfliktlar", "Amaliyot: konfliktni tahlil qilish"],
        [
          "Qaror qabul qilish: konsensus, maslahatlashuv, ovoz berish",
          "Amaliyot: DACI modeli boʻyicha qarordagi rollarni taqsimlash",
        ],
        ["Psixologik xavfsizlik", "Amaliyot: ishonch haqidagi retrospektiva"],
        "Jamoadagi murakkab vaziyatni hal qilish haqida hisobot",
      ],
      [
        ["Loyihani topshirish: bilimlar va kirish huquqlari", "Amaliyot: topshirish rejasi"],
        ["Jamoa barqarorligi va «avtobus omili»", "Amaliyot: jamoa bilimlari xaritasi"],
        ["Bitiruvdan keyingi jamoa", "Amaliyot: mahsulotni davom ettirish rejasi"],
        "Liderlik qatlami: topshirish va jamoa barqarorligi rejasi",
      ],
    ],
    {
      edu: "Maktab bilan pilot: oʻqituvchilar mahsulotning hammualliflari sifatida",
      health: "Shifokorlar va hamshiralar bilan ishlash: ishonch va masʼuliyat",
      agro: "Jamoa va fermerlar: oʻqitish va mavsumiy yuklamalar",
      fin: "Fintex jamoasida nazorat madaniyati va pul uchun masʼuliyat",
      gov: "Davlat organlari bilan ishlash: rollar, kelishuvlar, muddatlar",
      industry: "Ishlab chiqarishda liderlik: xavfsizlik tezlikdan muhimroq",
    },
  ),

  commerce: course(
    [
      [
        [
          "Tijoratlashtirish yoʻllari: startap, litsenziya, buyurtmachiga topshirish",
          "Amaliyot: mahsulot uchun yoʻl tanlash",
        ],
        ["Biznes-model kanvasi", "Amaliyot: mahsulotning biznes-model kanvasi"],
        [
          "Bozorga tayyorlik va texnologiya tayyorlik darajasi (TRL)",
          "Amaliyot: mahsulot tayyorligini baholash",
        ],
        "Mahsulotni tijoratlashtirish strategiyasi",
      ],
      [
        ["B2B savdo: bitim sikli", "Amaliyot: savdo voronkasi"],
        ["B2G: davlat xaridlari va pilotlar", "Amaliyot: davlat xaridlariga yoʻl"],
        ["Tijoriy taklif va muzokaralar", "Amaliyot: tijoriy taklif"],
        "Yarim yillik savdo rejasi",
      ],
      [
        [
          "Mualliflik huquqi va dasturga huquqlarni roʻyxatdan oʻtkazish",
          "Amaliyot: dasturni huquqlar davlat reyestriga kiritish haqida ariza",
        ],
        ["Patentlar va foydali modellar", "Amaliyot: patent qidiruvi"],
        ["Nou-xau va tijorat siri", "Amaliyot: tijorat siri rejimi"],
        "Intellektual mulkni muhofaza qilish rejasi",
      ],
      [
        ["Qozogʻistonning startaplar uchun grantlari", "Amaliyot: grant tanlash"],
        ["Akseleratorlar va texnoparklar", "Amaliyot: akseleratorga ariza"],
        ["Arizani tayyorlash", "Amaliyot: byudjet bilan ariza"],
        "Grant yoki akselerator uchun tayyor ariza",
      ],
      [
        ["Markaziy Osiyo bozorlariga chiqish", "Amaliyot: qoʻshni davlat bozori"],
        ["Mahsulot va biznesni lokalizatsiya qilish", "Amaliyot: lokalizatsiya rejasi"],
        ["Hamkorliklar va kanallar", "Amaliyot: hamkorlik dasturi"],
        "Tijoratlashtirish qatlami: strategiya, savdo, IM va ariza",
      ],
    ],
    {
      edu: "Maktablar va taʼlim boʻlimlariga sotish: pilotdan xaridgacha",
      health: "Tibbiy servisni tijoratlashtirish: klinikalar va sugʻurta kompaniyalari",
      agro: "Kooperativlar va distributorlar orqali fermerlarga chiqish",
      fin: "Bank yoki fintex-platforma bilan hamkorlik",
      gov: "Davlat buyurtmasi va akimatlar orqali tijoratlashtirish",
      industry: "Korxonalarga sotish: zavodda pilot va masshtablash",
    },
  ),

  diploma: course(
    [
      [
        [
          "Davlat taʼlim standarti va OTM ning diplom loyihasiga talablari",
          "Topshirish: diplom loyihasi topshirigʻi",
        ],
        ["Mavzu, maqsad va vazifalar", "Topshirish: tasdiqlangan mavzu"],
        ["Ish rejasi va maslahatlar", "Topshirish: kalendar reja"],
        "Diplom loyihasining topshirigʻi va rejasi",
      ],
      [
        ["Muammo va yechimlar sharhi", "Topshirish: 1-bob"],
        ["Arxitektura va amalga oshirish", "Topshirish: 2-bob"],
        ["Ekspluatatsiya va natijalar", "Topshirish: 3-bob"],
        "Tushuntirish xatining qoralamasi",
      ],
      [
        ["Metrikalar va ularni yigʻish", "Topshirish: metrikalar jadvali"],
        ["Pilotlar va joriy etish dalolatnomalari", "Topshirish: dalolatnomalar va fikrlar"],
        ["Cheklovlar va ishonchlilikka tahdidlar", "Topshirish: cheklovlar boʻlimi"],
        "Dalillar bilan ilovalar",
      ],
      [
        ["Himoya tuzilishi: muammo, yechim, isbot", "Topshirish: taqdimot"],
        ["Jonli demo va zaxira reja", "Topshirish: demo va video"],
        ["Dastlabki himoya", "Topshirish: dastlabki himoya boʻyicha tuzatishlar"],
        "Yakuniy taqdimot va demo",
      ],
      [
        ["Komissiya savollari va javob strategiyasi", "Topshirish: savollar banki"],
        ["Taqriz va rahbar fikri", "Topshirish: izohlarga javoblar"],
        ["Himoya", "Topshirish: attestatsiya komissiyasi oldida himoya"],
        "Himoyaga tayyorgarlik",
      ],
    ],
    {
      web: "Tashkilotlar metrikalari bilan ekspluatatsiyadagi SaaS",
      ai: "Maktablarda oʻqituvchi agenti: toʻplamga 43 → 26 daqiqa va izohlar sifati",
      ml: "Sifat hisoboti bilan prodakshendagi model",
      mobile: "Ushlab qolish metrikalari bilan doʻkonlardagi ilova",
      iot: "Ekspluatatsiya maʼlumotlari bilan obyektdagi qurilmalar tarmogʻi",
      fintech: "Pilot va xavfsizlik auditi bilan toʻlov servisi",
    },
  ),
};
