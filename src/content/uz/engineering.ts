// Proto AI Engineering, Uzbek text (Latin script: oʻ and gʻ with U+02BB, the apostrophe with
// U+02BC). Structure: ../engineering-plan.ts; source: ../engineering.ts.
import type { EngineeringText } from "../engineering";

export const engineering: EngineeringText = {
  name: "Proto AI Engineering",
  title: "Innovatsion prototipdan ishlab chiqarishgacha",
  lead: "Toʻrt yil — bitta mahsulot. Birinchi kurs prototipi ishlab chiqarishdagi mahsulotga aylanadi, universitetning har bir fani esa — Python va matematikadan marketing, huquq va falsafagacha — unga oʻz qatlamini qoʻshadi. Nazariya yadrosi hammaga umumiy, loyiha nazariyasi esa har kimda oʻziga xos: u mahsulot turi va sohaga bogʻliq.",
  degree: "Bakalavriat · 4 yil · 240 kredit · 6B06 «Axborot-kommunikatsiya texnologiyalari»",

  principles: [
    {
      title: "Toʻrt yilga bitta mahsulot",
      text: "Birinchi kurs prototipi butun taʼlim boʻylab davom etadigan loyihaga aylanadi. Fanlar alohida laboratoriya ishlarini tarqatmaydi, aynan shu loyihani takomillashtiradi.",
    },
    {
      title: "Har bir fan — bitta qatlam",
      text: "Har bir fanning mahsulotdagi qatlami va repozitoriyga qoʻshiladigan artefakti bor. Qatlam boʻlmasa, kurs loyihadan uziladi — loyihaviy taʼlimning asosiy xavfi shu.",
    },
    {
      title: "Yadro umumiy, loyiha nazariyasi — oʻzingniki",
      text: "Yadro hamma uchun bir xil va imtihon bilan tekshiriladi. Loyiha nazariyasi mahsulot turi va sohaga bogʻliq va mahsulotning oʻzida tekshiriladi.",
    },
    {
      title: "Spiral",
      text: "Mavzular chuqurroq qaytadi: maʼlumotlar — 2-kursda SQL, 3-kursda konveyerlar, 4-kursda maʼlumotlar haqidagi qonunlar; SI — 1-kursda agent, 3-kursda modellar, 4-kursda ekspluatatsiya.",
    },
    {
      title: "Yetuklik darvozalari",
      text: "Har bir yil texnologiyaning tayyorlik darajasi boʻyicha nazorat nuqtasi bilan yopiladi: prototip, MVP, beta, ishlab chiqarish.",
    },
    {
      title: "SI — muallif emas, vosita",
      text: "Har bir fanda SI darajasi belgilangan: asoslar SIsiz yoki minimal SI bilan topshiriladi, mahsulot qatlami esa ishlab chiqish agenti va SI dan foydalanish haqidagi bayonot bilan qilinadi.",
    },
  ],

  method: {
    core: "Har bir fanning hamma uchun bir xil beshta mavzusi. Ularni imtihon yoki test tekshiradi, odatda SIsiz yoki minimal SI bilan: muhandis asoslarni oʻzi bilishi kerak.",
    project:
      "Loyihaga bogʻliq. Mahsulot turi 17 ta texnik fanda bittadan mavzu va uchta elektiv blok beradi, soha — oltita qirra: foydalanuvchilar, qoidalar, maʼlumotlar, bozor, metrika, pilot. Mahsulotda tekshiriladi.",
    layer:
      "Fanning mahsulotga qoʻshadigani: repozitoriydagi tayyorlik mezonlari bor artefakt. Qatlamni oʻqituvchi va kursdoshlar review qiladi.",
    gate: "Yil nazorat nuqtasi bilan tugaydi: mahsulot texnologiyaning tayyorlik darajasini (TRL) koʻrsatadi, komissiya esa u keyingi yilga tayyormi yoki yoʻqmi, hal qiladi.",
    ai: "SI darajasi ikki marta belgilanadi: yadroni tekshirish uchun va qatlam uchun. Qatlam butun platformadagidek ishlab chiqish agenti va SI dan foydalanish haqidagi bayonot bilan qilinadi.",
  },

  goso: "Reja Qozogʻiston oliy taʼlim davlat standarti boʻyicha tuzilgan (Fan va oliy taʼlim vazirligining 20.07.2022 yildagi 2-son buyrugʻi): 240 kredit, shundan umumtaʼlim fanlari 56, bazaviy va profil fanlar amaliyotlar bilan birga 176, yakuniy attestatsiya 8; 1 kredit — 30 akademik soat. «Qozogʻiston tarixi» va «Falsafa»ning mazmunini namunaviy dastur belgilaydi, shuning uchun ularning mahsulot qatlami faqat mustaqil ishda. Aniq oʻquv rejasini universitetning akademik qoʻmitasi tasdiqlaydi.",

  research: [
    {
      source: "CDIO Standards 3.0",
      url: "https://www.cdio.org/content/cdio-standards-30",
      idea: "Bir-birini qoʻllab-quvvatlaydigan fanlardan iborat integratsiyalashgan oʻquv rejasi va kamida ikkita «loyihala va amalga oshir» tajribasi.",
      use: "Bitta mahsulotning sakkizta relizi; har bir fanning oʻz qatlami bor.",
    },
    {
      source: "Olborg universitetining PBL modeli",
      url: "https://www.en.aau.dk/about-aau/profile/pbl",
      idea: "Semestr — loyiha va uni qoʻllab-quvvatlaydigan kurslar. Modelni baholash xavfni koʻrsatdi: kurslar loyihadan uziladi.",
      use: "Har bir fanning qatlami mahsulotda tekshiriladi, shuning uchun kurs loyihadan uzila olmaydi.",
    },
    {
      source: "QR davlat standarti, 20.07.2022 yildagi 2-son buyruq",
      url: "https://adilet.zan.kz/rus/docs/V2200028916",
      idea: "240 kredit: umumtaʼlim fanlari 56, bazaviy va profil fanlar amaliyotlar bilan 176, yakuniy attestatsiya 8; diplom loyihasi — amaliy masalaning mustaqil yechimi.",
      use: "Semestrga 30 tadan, jami aynan 240 kredit; diplom — mahsulot himoyasi.",
    },
    {
      source: "Spiral oʻquv rejasi, J. Bruner",
      url: "",
      idea: "Mavzu yangi murakkablik darajasida qaytadi.",
      use: "Maʼlumotlar, SI, interfeys va xavfsizlik bir necha yil davomida oʻtadi.",
    },
    {
      source: "Texnologiya tayyorlik darajalari (TRL)",
      url: "https://ec.europa.eu/research/participants/data/ref/h2020/wp/2014_2015/annexes/h2020-wp1415-annex-g-trl_en.pdf",
      idea: "Gʻoyadan ekspluatatsiyada isbotlangan tizimgacha toʻqqizta daraja.",
      use: "Yil darvozalari: prototip TRL 3–4, MVP 5–6, beta 7, ishlab chiqarish 8–9.",
    },
    {
      source: "Konstruktiv moslashtirish, J. Biggs",
      url: "",
      idea: "Taʼlim natijasi, topshiriq va tekshiruv bir narsa haqida gapirishi kerak.",
      use: "Fanda natija, qatlam va artefakt yozilgan; yadroni imtihon, qatlamni review tekshiradi.",
    },
    {
      source: "AI Assessment Scale",
      url: "https://aiassessmentscale.com/",
      idea: "Topshiriqda SI dan ruxsat etilgan foydalanishning beshta darajasi.",
      use: "Har bir fanda ikkita daraja: yadro uchun va qatlam uchun.",
    },
    {
      source: "CS2023, ACM/IEEE-CS/AAAI",
      url: "https://csed.acm.org/",
      idea: "Informatika yadrosining bilim sohalari.",
      use: "Texnik fanlar yadrosi: algoritmlar, maʼlumotlar, tizimlar, xavfsizlik, SI, dasturiy injiniring.",
    },
    {
      source: "QRning «Sunʼiy intellekt toʻgʻrisida»gi qonuni",
      url: "https://www.gov.kz/org/maidd/press/news/details/1143060?lang=ru",
      idea: "2026 yil 18 yanvardan kuchda: SI tizimlari xavf darajasi boʻyicha boʻlinadi, shaffoflik talablari bor.",
      use: "«ITdagi huquq» fanidagi yadro mavzusi va «SI-agent» trekining loyiha mavzusi.",
    },
  ],

  years: [
    {
      level: "Prototip",
      title: "Muammodan ishlaydigan prototipgacha",
      text: "Talaba kasbidagi muammoni topadi va SI ishlab chiqish agenti bilan birga prototip yigʻadi. Python, matematika va tillar birinchi qatlamlarni, oʻquv amaliyoti birinchi foydalanuvchilarni beradi.",
      artifact: "Muammo pasporti va birinchi foydalanuvchilarda sinalgan repozitoriydagi prototip",
      gate: "Prototiplar demo-kuni",
      criteria: [
        "Haqiqiy odamlarda «oldin» oʻlchovi bor muammo pasporti",
        "Prototip README boʻyicha 10 daqiqada ishga tushadi",
        "Birinchi foydalanuvchilarda aprobatsiya, natijalar yozib olingan",
        "Yangilik haqidagi bayonot: yechim analoglardan nimasi bilan farq qiladi",
        "5 daqiqalik demo va ikkinchi yil rejasi",
      ],
    },
    {
      level: "MVP",
      title: "Prototipdan MVPgacha",
      text: "Prototip maʼlumotlar bazasi, server, interfeys va ishlab chiqish jarayonini oladi. 3–5 kishilik jamoalar, rollar har semestrda almashadi. Bahorda — haqiqiy tashkilotda pilot.",
      artifact:
        "Stagingdagi maʼlumotlar bazasi, API va avtotestlari bor MVP hamda birinchi pilot foydalanuvchilari",
      gate: "Kod-review va foydalanuvchilar bilan pilot",
      criteria: [
        "Sxema va migratsiyalari bor maʼlumotlar bazasi, maʼlumotlar qayta ishga tushirishda saqlanadi",
        "API tavsiflangan, asosiy ssenariylar avtotestlar bilan qamrab olingan",
        "Mahsulot faqat muallifda emas, stagingdagi havola orqali ochiladi",
        "Foydalanuvchilar roziligi bilan tashkilotda pilot",
        "Oʻqituvchi va kursdoshlarning kod-reviewidan oʻtildi",
      ],
    },
    {
      level: "Beta",
      title: "MVPdan betagacha",
      text: "Mahsulot arxitektura, mashinali oʻqitish modeli, yetkazib berish konveyeri va himoyani oladi. Trek boʻyicha loyiha nazariyasi boshlanadi: mahsulot turiga mos uchta elektiv blok.",
      artifact: "CI/CD, monitoring, xavfsizlik auditi va model sifati metrikalari bor beta",
      gate: "Yuklama testi va xavfsizlik auditi",
      criteria: [
        "CI/CD: har bir birlashtirish testlardan oʻtadi va avtomatik chiqariladi",
        "Yuklama testi: maqsadli yuklama koʻtarildi, tor joylar topildi",
        "OWASP Top 10 boʻyicha audit, jiddiy zaifliklar yopildi",
        "Model yoki asosiy algoritm sifati ajratib qoʻyilgan maʼlumotlarda oʻlchandi",
        "Haqiqiy foydalanuvchilar bilan beta-test va tuzatishlar rejasi",
      ],
    },
    {
      level: "Ishlab chiqarish",
      title: "Betadan ishlab chiqarishgacha",
      text: "Mahsulot haqiqiy foydalanuvchilarda ishlaydi: ishonchlilik, maʼlumotlar haqidagi qonunlar, iqtisodiyot va bozorga chiqish. Bitiruvchilar ikkinchi kurs jamoalariga murabbiylik qiladi.",
      artifact:
        "Ishlab chiqarishdagi mahsulot: SLO, monitoring, hujjatlar, haqiqiy foydalanuvchilar va iqtisodiyot",
      gate: "Diplom loyihasini himoya qilish",
      criteria: [
        "Mahsulot ishlab chiqarishda: SLO, monitoring, insidentlar tahlili",
        "Shaxsiy maʼlumotlar QR qonuni boʻyicha: server Qozogʻistonda, roziliklar",
        "Hujjatlar: foydalanuvchi, API, ekspluatatsiya, arxitektura qarorlari",
        "Iqtisodiyot: yunit-iqtisodiyot, narx va bozorga chiqish rejasi",
        "Mahsulot va shaxsiy hissani komissiya oldida himoya qilish",
      ],
    },
  ],

  strands: {
    spine: {
      name: "Loyiha",
      text: "Butun taʼlim boʻylab oʻtadigan mahsulot: Proto AI kursi, studiyalar, amaliyotlar va himoya.",
    },
    track: {
      name: "Loyiha nazariyasi",
      text: "Mahsulot turi boʻyicha elektiv bloklar: har bir trekning oʻziniki.",
    },
    code: { name: "Kod", text: "Dasturlash, algoritmlar va muhandis vositalari." },
    math: { name: "Matematika", text: "Algoritmlar, maʼlumotlar va modellar uchun poydevor." },
    data: { name: "Maʼlumotlar", text: "Maʼlumotlar bazalari, konveyerlar va tahlil." },
    interface: { name: "Interfeys", text: "Foydalanuvchi koʻradigan va tegadigan qism." },
    platform: { name: "Platforma", text: "Server, arxitektura, infratuzilma va ishonchlilik." },
    ai: {
      name: "Intellekt",
      text: "Mashinali oʻqitish, neyron tarmoqlar va modellar ekspluatatsiyasi.",
    },
    quality: { name: "Sifat", text: "Ishlab chiqish jarayoni va testlash." },
    trust: { name: "Ishonch", text: "Xavfsizlik va huquq." },
    market: { name: "Bozor", text: "Iqtisodiyot, mahsulot, marketing va bozorga chiqish." },
    human: {
      name: "Inson va jamiyat",
      text: "Umumtaʼlim fanlari, tillar, kommunikatsiya va yetakchilik.",
    },
  },

  tracks: {
    web: {
      name: "Veb-platforma (SaaS)",
      text: "Koʻp foydalanuvchili veb-servis: kabinetlar, rollar, obuna va integratsiyalar.",
      examples: "Kurslar platformasi, kollej uchun CRM, shifokorga yozilish servisi",
      electives: [
        {
          title: "Ilgʻor frontend: unumdorlik va qulaylik",
          topics: [
            "Serverda render qilish va gidratatsiya",
            "Core Web Vitals va unumdorlik byudjeti",
            "WCAG 2.2 boʻyicha qulaylik",
            "Dizayn-tizim va komponentlar kutubxonasi",
            "PWA va tarmoqsiz ishlash",
          ],
        },
        {
          title: "SaaS arxitekturasi",
          topics: [
            "Ijarachilar va maʼlumotlarni ajratish",
            "Obunalar, tariflar va billing",
            "Rollar va huquqlar (RBAC)",
            "Vebxuklar va integratsiyalar uchun ochiq API",
            "Yagona kirish: OAuth 2.0 va OpenID Connect",
          ],
        },
        {
          title: "Veb-platformani masshtablash",
          topics: [
            "Keshlash va CDN",
            "Navbatlar va fon vazifalari",
            "Toʻliq matnli qidiruv",
            "Real vaqt: WebSocket va SSE",
            "Toʻxtovsiz sxema migratsiyalari",
          ],
        },
      ],
    },
    ai: {
      name: "SI-agent va LLM-mahsulot",
      text: "Til modeli atrofidagi mahsulot: vositalari, bilimlar boʻyicha qidiruvi va sifatni baholashi bor agent.",
      examples: "Matematika oʻqituvchisining agenti, yuridik yordamchi, qoʻllab-quvvatlash boti",
      electives: [
        {
          title: "Prompt-injiniring va RAG",
          topics: [
            "Tizim koʻrsatmalari va prompt tuzilishi",
            "Embeddinglar va vektorli qidiruv",
            "RAG: boʻlaklash, qidirish va qayta saralash",
            "Tuzilmali chiqish va sxemalar",
            "Narx va kechikish: tokenlar, kesh, model tanlash",
          ],
        },
        {
          title: "Agentli tizimlar",
          topics: [
            "Vositalar va funksiyalarni chaqirish",
            "Rejalashtirish va koʻp bosqichli agentlar",
            "Xotira va kontekstni boshqarish",
            "MCP va tashqi tizimlarni ulash",
            "Konturdagi inson: harakatlarni tasdiqlash",
          ],
        },
        {
          title: "LLMni baholash va xavfsizligi",
          topics: [
            "Etalon toʻplamlar va avtomatik baholash",
            "LLM hakam sifatida: imkoniyatlari va xatolari",
            "Gallyutsinatsiyalar va faktlarni tekshirish",
            "Prompt-inyeksiyalar va vositalarni himoyalash",
            "Ishlab chiqarishda sifat monitoringi",
          ],
        },
      ],
    },
    ml: {
      name: "ML-model va kompyuter koʻrishi",
      text: "Yadrosi maʼlumotlarda oʻqitilgan oʻz modeli boʻlgan mahsulot: koʻrish, prognoz, tasniflash.",
      examples: "Rasm boʻyicha oʻsimlik kasalliklari, talab prognozi, konveyerdagi sifat nazorati",
      electives: [
        {
          title: "Kompyuter koʻrishi",
          topics: [
            "Konvolyutsion tarmoqlar va arxitekturalar",
            "Deteksiya va segmentatsiya",
            "Augmentatsiyalar va sintetik maʼlumotlar",
            "Oʻqitishni koʻchirish",
            "Tasvirlarni belgilash va uning sifati",
          ],
        },
        {
          title: "Oʻqitish uchun maʼlumotlar",
          topics: [
            "Datasetni yigʻish va belgilash",
            "Sinflar nomutanosibligi",
            "Kross-validatsiya va halol boʻlish",
            "Tushuntiriluvchanlik: SHAP va eʼtibor xaritalari",
            "Modelning siljishi va adolatliligi",
          ],
        },
        {
          title: "Inferens: bulutdagi va qurilmalardagi modellar",
          topics: [
            "Kvantlash va distillyatsiya",
            "ONNX va tezlatgichlar",
            "Paketli va oqimli qayta ishlash",
            "Tarmoq chetidagi inferens",
            "Modellarning A/B-testi",
          ],
        },
      ],
    },
    mobile: {
      name: "Mobil ilova",
      text: "Tarmoqsiz ham ishlaydigan iOS va Android ilovasi: bildirishnomalar, kamera, geolokatsiya.",
      examples: "Kayfiyat kundaligi, fermer uchun ilova, kuryerlar uchun hisob",
      electives: [
        {
          title: "Krossplatforma ishlab chiqish",
          topics: [
            "React Native yoki Flutter: tanlov",
            "Navigatsiya va ilova holati",
            "Nativ modullar: kamera, geolokatsiya, fayllar",
            "iOS va Android gaydlaynlari",
            "Mobil qulaylik",
          ],
        },
        {
          title: "Tarmoqsiz rejim va sinxronlash",
          topics: [
            "Mahalliy maʼlumotlar bazasi",
            "Sinxronlash navbati",
            "Maʼlumotlar ziddiyatlari: birlashtirish strategiyalari",
            "Push-bildirishnomalar",
            "Fon vazifalari va batareya sarfi",
          ],
        },
        {
          title: "Ilova doʻkonlarida chop etish va oʻsish",
          topics: [
            "App Store va Google Play review qoidalari",
            "Imzolash va chiqarish kanallari",
            "Nosozliklar analitikasi",
            "Doʻkonda optimallashtirish (ASO)",
            "Havo orqali yangilash",
          ],
        },
      ],
    },
    iot: {
      name: "IoT va oʻrnatilgan tizimlar",
      text: "Bulut va ilova bilan bogʻlangan, sensorlari va proshivkasi bor qurilma.",
      examples: "Tuproq namligi sensorlari, aqlli hisoblagich, uskunalar monitoringi",
      electives: [
        {
          title: "Mikrokontrollerlar va sensorlar",
          topics: [
            "Mikrokontroller arxitekturasi (ESP32)",
            "GPIO, analog-raqamli oʻzgartkich, I2C va SPI shinalari",
            "Uzilishlar va taymerlar",
            "Energiya isteʼmoli va uyqu rejimi",
            "C va MicroPythondagi proshivka",
          ],
        },
        {
          title: "IoT aloqasi va bulut",
          topics: [
            "MQTT va xabar brokerlari",
            "Wi-Fi, BLE, LoRaWAN, NB-IoT: aloqa tanlash",
            "Qurilmaning raqamli egizagi",
            "Vaqt qatorlarini saqlash",
            "Proshivkani havo orqali yangilash",
          ],
        },
        {
          title: "Daladagi qurilmalar",
          topics: [
            "Qoʻriqchi taymer va tiklash",
            "Proshivka va kalitlarni himoyalash",
            "Sertifikatlash va elektromagnit moslik",
            "Partiyani yigʻish va chiqish nazorati",
            "Dalada xizmat koʻrsatish va taʼmirlash",
          ],
        },
      ],
    },
    fintech: {
      name: "Fintex va marketpleys",
      text: "Pul oʻtadigan mahsulot: toʻlovlar, hisob, komissiyalar va tomonlarning ishonchi.",
      examples: "Repetitorlar marketpleysi, kichik biznes uchun hisob, boʻlib toʻlash servisi",
      electives: [
        {
          title: "Toʻlovlar va koddagi pul",
          topics: [
            "Butun tiyinlardagi pul va yaxlitlash",
            "Ikki yoqlama yozuv va provodkalar jurnali",
            "Toʻlovlarning idempotentligi",
            "Ekvayring va toʻlov shlyuzlari",
            "Bank bilan solishtirish",
          ],
        },
        {
          title: "Xavflar va komplayens",
          topics: [
            "Mijozni identifikatsiyalash va PYOQ/TMQ",
            "Antifrod: qoidalar va skoring",
            "Auditorlik jurnali",
            "Limitlar va operatsiyalar monitoringi",
            "Regulyator qum maydonchasi",
          ],
        },
        {
          title: "Marketpleys va ikki tomonlama bozor",
          topics: [
            "Tovuq va tuxum muammosi",
            "Komissiyalar va sotuvchilarga toʻlovlar",
            "Reytinglar va ishonch",
            "Nizolar va qaytarishlar",
            "Tarmoq effektlari",
          ],
        },
      ],
    },
  },

  domains: {
    edu: {
      name: "Taʼlim",
      text: "Maktablar, kollejlar, universitetlar va kurslar: mahsulot oʻqitish va oʻqishga yordam beradi.",
      facets: {
        users:
          "Oʻqituvchi yoki oʻquvchi foydalanadi, maktab yoki taʼlim boshqarmasi sotib oladi, rozilikni ota-onalar beradi.",
        rules:
          "Voyaga yetmaganlar maʼlumotlari — faqat qonuniy vakil roziligi bilan; Qozogʻiston taʼlim vazirliklarining oʻquv jarayoniga talablari.",
        data: "Oʻquvchilarning baholari va ishlari — bolalarning shaxsiy maʼlumotlari: minimal maʼlumot, tahlilda anonimlashtirish.",
        market: "Uzoq sikl: maktabda pilot, metodik birlashma, taʼlim tashkiloti orqali xarid.",
        metric: "Kirishlar soni emas, oʻquv natijasi va oʻqituvchining vaqti.",
        pilot: "Nazorat sinfi va maʼmuriyat roziligi bilan bir choraklik pilot.",
      },
    },
    health: {
      name: "Sogʻliqni saqlash",
      text: "Klinikalar, shifokorlar va bemorlar: mahsulot davolash, kuzatish va sogʻliqni asrashga yordam beradi.",
      facets: {
        users: "Shifokor, hamshira yoki bemor foydalanadi; klinika yoki sugʻurtachi sotib oladi.",
        rules:
          "QRning «Xalq salomatligi va sogʻliqni saqlash tizimi toʻgʻrisida»gi kodeksi, shifokorlik siri; diagnostika dasturi tibbiy buyum hisoblanib, roʻyxatdan oʻtkazishni talab qilishi mumkin.",
        data: "Tibbiy maʼlumotlar oʻta nozik: qatʼiy kirish, murojaatlar jurnali, shifrlash.",
        market: "Klinikalar va tenderlar orqali sotish; shifokorlar ishonchi reklamadan muhimroq.",
        metric: "Klinik natija va bemor xavfsizligi, keyin shifokorning vaqti.",
        pilot:
          "Etik maʼqullash bilan va shifokor nazoratida pilot; model tashxisni oʻzi qoʻymaydi.",
      },
    },
    agro: {
      name: "Agro va ekologiya",
      text: "Fermalar, dalalar va tabiat: mahsulot yetishtirish, hisoblash va resurslarni tejashga yordam beradi.",
      facets: {
        users: "Fermer, agronom, veterinar foydalanadi; xoʻjalik yoki kooperativ sotib oladi.",
        rules:
          "Subsidiyalash qoidalari, veterinariya va fitosanitariya talablari, ekologik meʼyorlar.",
        data: "Dala va hosil maʼlumotlari — xoʻjalikning tijorat siri; geomaʼlumotlar va sunʼiy yoʻldosh suratlari.",
        market:
          "Mavsumiylik: mavsumdan oldin sotiladi; qoʻshnilar tavsiyasi va namunaviy dalalar kuchli.",
        metric: "Hosildorlik, gektariga suv va oʻgʻit sarfi.",
        pilot:
          "Bir mavsum davomida bitta daladagi pilot qoʻshni nazorat dalasi bilan solishtiriladi.",
      },
    },
    fin: {
      name: "Moliya",
      text: "Banklar, toʻlovlar, sugʻurta va hisob: mahsulot odamlar va kompaniyalar puli bilan ishlaydi.",
      facets: {
        users:
          "Mijozlar, buxgalterlar va bank xodimlari foydalanadi; moliya tashkiloti yoki kichik biznes sotib oladi.",
        rules:
          "Moliya bozorini tartibga solish va rivojlantirish agentligi, Milliy bank, PYOQ/TMQ toʻgʻrisidagi hamda toʻlovlar va toʻlov tizimlari toʻgʻrisidagi qonunlar.",
        data: "Bank siri va toʻlov maʼlumotlari: PCI DSS, shifrlash, kirishni ajratish.",
        market:
          "Ishonch va litsenziya hal qiladi; bank bilan hamkorlik oʻz litsenziyasidan tezroq.",
        metric: "Operatsiyalar hajmi, firibgarlik ulushi, mijozga xizmat koʻrsatish narxi.",
        pilot: "Regulyator qum maydonchasida yoki cheklangan summalarda pilot.",
      },
    },
    gov: {
      name: "Davlat sektori va shahar",
      text: "Davlat organlari, akimatlar va shahar xizmatlari: mahsulot aholiga xizmatlarni soddalashtiradi.",
      facets: {
        users:
          "Aholi va davlat xizmatchilari foydalanadi; buyurtmachi — davlat organi yoki akimat.",
        rules:
          "Davlat xaridlari toʻgʻrisidagi qonun, davlat organlari axborot tizimlariga talablar, eGov bilan integratsiya.",
        data: "Fuqarolar maʼlumotlari va JShShIR: integratsiya faqat rasmiy shlyuzlar orqali, kirish auditi.",
        market: "Tanlov yoki davlat-xususiy sheriklik orqali xarid; kelishuvlarning uzoq sikli.",
        metric: "Xizmatni olish vaqti, onlayn murojaatlar ulushi, aholining qoniqishi.",
        pilot: "Natijalari ochiq eʼlon qilinadigan bitta tumandagi pilot.",
      },
    },
    industry: {
      name: "Sanoat va logistika",
      text: "Zavodlar, konlar, omborlar va transport: mahsulot ishonchlilikni oshiradi va yoʻqotishlarni kamaytiradi.",
      facets: {
        users: "Muhandislar, operatorlar va dispetcherlar foydalanadi; korxona sotib oladi.",
        rules: "Sanoat xavfsizligi, uskunalar standartlari, muhim infratuzilmaga talablar.",
        data: "Texnologik maʼlumotlar — tijorat siri; ishlab chiqarish tarmogʻi internetdan ajratilgan.",
        market: "Bitta obyektdagi pilot va qoplanish hisobi orqali B2B sotish.",
        metric: "Toʻxtab qolishlar, avariyalar, yoʻqotishlar va joriy etishning qoplanishi.",
        pilot:
          "Bitta liniya yoki uchastkada toʻxtab qolishlarni oldin va keyin oʻlchaydigan pilot.",
      },
    },
  },

  disciplines: {
    hist: {
      title: "Qozogʻiston tarixi",
      short: "Qozogʻiston tarixi",
      layer: "Muammo konteksti: soha va uni raqamlashtirish Qozogʻistonda qanday shakllangan",
      artifact:
        "Muammo pasportidagi «Kontekst» boʻlimi: Qozogʻistonda uni kim va qanday hal qilgan (mustaqil ish)",
      outcome:
        "Qozogʻiston tarixining asosiy davrlarini tushuntiradi va ularni bugungi islohotlar bilan bogʻlaydi.",
      core: [
        "Qadimgi sivilizatsiyalar va Buyuk dashtning koʻchmanchi madaniyati",
        "Qozoq xonligi va davlatchilikning shakllanishi",
        "Rossiya imperiyasi va SSSR tarkibidagi Qozogʻiston",
        "Mustaqillik va Qozogʻiston Respublikasining shakllanishi",
        "Mamlakatning modernizatsiyasi va raqamli transformatsiyasi",
      ],
      example:
        "Talaba Qozogʻiston maktabida ishlarni tekshirish va baholash qogʻoz jurnaldan elektron tizimlargacha qanday oʻzgarganini tasvirlaydi.",
    },
    lang: {
      title: "Qozoq (rus) tili",
      short: "Qozoq / rus tili",
      layer: "Mahsulotning ikkinchi tili: qozoq yoki rus tilidagi interfeys va matnlar",
      artifact: "Ikki tildagi mahsulot interfeysi va maʼlumotnomasi hamda loyiha atamalari lugʻati",
      outcome: "Oʻz mahsuloti haqida qozoq yoki rus tilida rasmiy uslubda yozadi va gapiradi.",
      core: [
        "Rasmiy uslub: xat, ariza, xizmat xati",
        "IT sohasining kasbiy leksikasi va terminologiyasi",
        "Interfeys matnlari: tugmalar, xatolar, maslahatlar",
        "Tarjima va lokalizatsiya: soʻzma-soʻz tarjima qilinmaydigan narsalar",
        "Ommaviy nutq va loyihani taqdim etish",
      ],
      example:
        "Agent oʻquvchining xatosini qozoq va rus tilida tushuntiradi, atamalar esa yagona lugʻatdan olinadi.",
    },
    english: {
      title: "Chet tili (ingliz tili)",
      short: "Ingliz tili",
      layer:
        "Hayot va oʻqish uchun ingliz tili: namunaviy dastur boʻyicha A2 darajasidan B1 darajasigacha",
      artifact: "Til portfoliosi: anketa, xatlar, esse, rezyume va nutq yozuvi",
      outcome:
        "Maishiy, ijtimoiy-madaniy va oʻquv mavzularida B1 darajasida muloqot qiladi: matn va nutqni tushunadi, xat, esse va rezyume yozadi.",
      core: [
        "Men va hayotim: oila, uy, salomatlik (A2)",
        "Atrofimizdagi dunyo: mamlakatlar, shaharlar, anʼanalar (A2)",
        "Oʻqish va kasb: universitet, kelajakdagi ish, chet elda oʻqish (A2–B1)",
        "Jamiyat va madaniyat: oila, sayohat, Qozogʻiston (B1)",
        "Zamonaviy dunyo: fan, media, mehnat bozori (B1–B2)",
      ],
      example:
        "Portfolioning birinchi yozuvi — chet ellik matematika oʻqituvchisiga xat: kimsiz, qayerda oʻqiysiz va agentni nima uchun yaratyapsiz.",
    },
    ict: {
      title: "AKT: Git, Linux, bulut va SI-agent",
      short: "AKT",
      layer: "Muhandisning ish joyi: repozitoriy, buyruqlar qatori, bulut va ishlab chiqish agenti",
      artifact: "Kommitlar tarixi bor loyihaning ochiq repozitoriysi va bulutdagi sayt-vizitka",
      outcome:
        "Loyihani Gitda yuritadi, buyruqlar qatorida ishlaydi va ishlab chiqish agentiga vazifa beradi.",
      core: [
        "Kompyuter qanday tuzilgan: protsessor, xotira, fayllar",
        "Linux buyruqlar qatori va ssenariylar",
        "Git: kommitlar, tarmoqlar, birlashtirish, GitHub",
        "Bulut va joylashtirish: fayldan internetdagi manzilgacha",
        "Ishlab chiqish agenti: vazifa, natijani tekshirish, kibergigiyena",
      ],
      example:
        "Oʻqituvchi agentining repozitoriysi birinchi haftada paydo boʻladi va mahsulotning toʻrt yillik butun tarixi shu yerda saqlanadi.",
    },
    pe: {
      title: "Jismoniy tarbiya",
      short: "Jismoniy tarbiya",
      layer: "Jamoaning barqaror surʼati: ergonomika, rejim va sprintlardagi chidamlilik",
      artifact: "Reliz haftasi uchun shaxsiy yuklama va tiklanish rejasi",
      outcome: "Oʻtirib ishlash va jadal sprintlar paytida ish qobiliyatini saqlaydi.",
      core: [
        "Umumiy jismoniy tayyorgarlik va meʼyorlar",
        "Oʻtirib ishlash yuklamasining oldini olish: bel, koʻz, qoʻl",
        "Jamoaviy sport turlari va hamkorlik",
        "Uyqu, rejim va diqqat",
        "Yuklama va tiklanishni oʻzini oʻzi nazorat qilish",
      ],
      example:
        "Demo-kundan oldin agent jamoasi himoyagacha charchab qolmaydigan rejimni rejalashtiradi.",
    },
    python: {
      title: "Python tilida dasturlash",
      short: "Python",
      layer: "Mahsulotning birinchi kodi: prototipning Python tilidagi mantigʻi",
      artifact:
        "Prototipning asosiy mantigʻi bor modul, pytest testlari va tushunarli paket tuzilmasi",
      outcome:
        "Python tilida dasturlarni yozadi, oʻqiydi va testlaydi, agent yozgan kodni tekshiradi.",
      core: [
        "Maʼlumot turlari, shartlar, sikllar, funksiyalar",
        "Toʻplamlar, matn va maʼlumot klasslari",
        "Modullar, paketlar va virtual muhit",
        "Fayllar, JSON va HTTP soʻrovlari",
        "Istisnolar va pytest testlari",
      ],
      example:
        "Oʻquvchi yechimini qadamlarga ajratib, birinchi xato qadamni topadigan funksiya — agentning birinchi kodi.",
      tracks: {
        web: "FastAPI: birinchi HTTP ishlovchi",
        ai: "LLMni API orqali chaqirish, prompt kod sifatida, JSON javobini tahlil qilish",
        ml: "NumPy va pandas: roʻyxatlar oʻrniga maʼlumotlar jadvallari",
        mobile: "Ilova backendi va yigʻish ssenariylari uchun Python",
        iot: "Platadagi MicroPython: sensorni oʻqish",
        fintech: "Decimal va butun tiyinlar: nega float emas",
      },
    },
    "proto-ai": {
      title: "Proto AI: muammodan prototipgacha",
      short: "Proto AI",
      layer: "Prototipning oʻzi: muammo, yechim va birinchi ishlaydigan agent",
      artifact: "Muammo pasporti, yangilik haqidagi bayonot va repozitoriydagi prototip",
      outcome:
        "Kasbidagi muammoni topadi, uni oʻlchov bilan tasdiqlaydi va SI-agent bilan birga prototip yigʻadi.",
      core: [
        "Kasbiy muammo va uni oʻlchash",
        "Til modeli va agent qanday ishlaydi",
        "Ishlab chiqish agenti bilan prototip",
        "Odamlarda aprobatsiya va etika",
        "Yangilik, himoya va startapga yoʻl",
      ],
      example:
        "Kurs shu keysga qurilgan: oʻlchov — 10 ta ishdan iborat toʻplamga 43 daqiqa, gipoteza — agent bilan 26 daqiqa.",
    },
    socio: {
      title: "Sotsiologiya va psixologiya (ijtimoiy-siyosiy bilimlar moduli)",
      short: "Sotsiologiya va psixologiya",
      layer: "Foydalanuvchilar haqida bilim: intervyu, soʻrovnoma va odamlarning motivlari",
      artifact: "Foydalanuvchilarni tadqiq qilish hisoboti: intervyular, soʻrovnoma va portretlar",
      outcome:
        "Yoʻnaltiruvchi savollarsiz intervyu va soʻrovnoma oʻtkazadi hamda foydalanuvchilar xulq-atvorini tushuntiradi.",
      core: [
        "Sotsiologik tadqiqot: tanlanma va usullar",
        "Yoʻnaltiruvchi savollarsiz intervyu va anketa",
        "Motivatsiya, odatlar va qaror qabul qilish",
        "Foydalanuvchilar va dasturchilarning kognitiv buzilishlari",
        "Jamoadagi guruhlar, rollar va nizolar",
      ],
      example:
        "Intervyular koʻrsatadi: oʻqituvchi uchun tekshirish tezligidan koʻra xatoni oʻquvchiga tushunarli tushuntirish muhimroq.",
    },
    discrete: {
      title: "Diskret matematika va mantiq",
      short: "Diskret matematika",
      layer: "Formal model: mahsulotning holatlari, qoidalari va graflari",
      artifact: "Repozitoriydagi mahsulot holatlari va qoidalari sxemasi (avtomat yoki graf)",
      outcome:
        "Mantiqiy, kombinatorik va graf modellarini quradi va ularning xossalarini isbotlaydi.",
      core: [
        "Mulohazalar va predikatlar mantigʻi",
        "Toʻplamlar, munosabatlar va funksiyalar",
        "Kombinatorika va variantlarni sanash",
        "Graflar va daraxtlar",
        "Chekli avtomatlar va isbotlar",
      ],
      example:
        "Oʻquvchi yechimi — qadamlar grafidagi yoʻl, xato esa qoidani buzadigan birinchi oʻtish.",
    },
    linalg: {
      title: "SI uchun chiziqli algebra va analiz",
      short: "Chiziqli algebra va analiz",
      layer: "Model matematikasi: vektorlar, matritsalar va gradiyentlar",
      artifact: "Notebook: vektorlar orqali matnlar oʻxshashligi va oddiy gradiyent tushish",
      outcome:
        "Mashinali oʻqitish modellari talab qilganidek vektorlar, matritsalar va hosilalar bilan ishlaydi.",
      core: [
        "Vektorlar, matritsalar va ular ustida amallar",
        "Chiziqli almashtirishlar va xos vektorlar",
        "Hosila, gradiyent va zanjir qoidasi",
        "Optimallashtirish va gradiyent tushish",
        "Vektorlar oʻxshashligi va embeddinglar",
      ],
      example:
        "Oʻquvchilarning oʻxshash xatolari tushuntirishlari vektorlarining yaqinligi boʻyicha topiladi.",
    },
    "practice-1": {
      title: "Oʻquv amaliyoti: prototip aprobatsiyasi va demo-kun",
      short: "Oʻquv amaliyoti",
      layer: "Birinchi foydalanuvchilar: prototip odamlarda sinaldi",
      artifact: "Aprobatsiya hisoboti va prototipning 5 daqiqalik demosi",
      outcome: "Aprobatsiyani tashkil qiladi, maʼlumot yigʻadi va natijani halol koʻrsatadi.",
      core: [
        "Aprobatsiya rejasi va ishtirokchilar roziligi",
        "Maʼlumot yigʻish: oldin va keyin oʻlchash",
        "Kuzatuv va qayta aloqa",
        "Natijalarni tahlil qilish va cheklovlar",
        "Demo: muammo, yechim, dalil",
      ],
      example:
        "Agentni 12 ishtirokchida aprobatsiya qilish: tahlil vaqti 30% ga qisqardi, natija 12 kishidan 11 tasida yaxshilandi.",
    },
    philosophy: {
      title: "Falsafa",
      short: "Falsafa",
      layer: "Mahsulot etikasi: u kimga zarar yetkazishi mumkin va masʼuliyat chegarasi qayerda",
      artifact:
        "Mahsulotning etik tahlili: manfaatdor tomonlar, zarar xavflari, tamoyillar (mustaqil ish)",
      outcome:
        "Pozitsiyasini asoslaydi, bilimni fikrdan ajratadi va texnologiyalarning etik oqibatlarini baholaydi.",
      core: [
        "Falsafa fikrlash usuli sifatida: savollar va dalillar",
        "Borliq va bilish: «bilish» nimani anglatadi",
        "Mantiq va tanqidiy fikrlash",
        "Etika: ezgulik, burch, oqibatlar",
        "Inson, jamiyat va texnika",
      ],
      example:
        "Agent bolaga baho qoʻya oladimi? Talaba asoslaydi: agent faqat maslahat beradi, qarorni oʻqituvchi qabul qiladi.",
    },
    algo: {
      title: "Algoritmlar va maʼlumotlar tuzilmalari",
      short: "Algoritmlar",
      layer: "Samaradorlik: mahsulot katta maʼlumotlarda ham tez javob beradi",
      artifact:
        "Mahsulotning tor joyi toʻgʻri maʼlumotlar tuzilmasi bilan almashtirildi, «oldin» va «keyin» oʻlchovi",
      outcome:
        "Algoritm va maʼlumotlar tuzilmasini murakkablikni baholab tanlaydi va tanlovini oʻlchov bilan tasdiqlaydi.",
      core: [
        "Murakkablikni baholash: O-notatsiya",
        "Massivlar, roʻyxatlar, steklar, navbatlar, xesh-jadvallar",
        "Saralash va qidirish",
        "Daraxtlar va graflar: aylanib chiqish va eng qisqa yoʻllar",
        "Dinamik dasturlash va ochkoʻz algoritmlar",
      ],
      example:
        "10 000 ta tahlil ichidan oʻxshash xatolarni qidirish: toʻliq saralash oʻrniga xesh-jadval javobni yuzlab marta tez beradi.",
      tracks: {
        web: "Katta roʻyxatlar uchun serverda sahifalash, saralash va qidirish",
        ai: "Eng yaqin vektorlarni qidirish: aniq va taxminiy (ANN)",
        ml: "Oʻqitish va inferens murakkabligi, maʼlumotlar paketlari",
        mobile: "Kuchsiz qurilma uchun algoritmlar: xotira va batareya",
        iot: "Mikrokontrollerdagi halqali buferlar va signalni filtrlash",
        fintech: "Tranzaksiyalarni solishtirish: ikki katta roʻyxatni moslashtirish",
      },
    },
    db: {
      title: "Maʼlumotlar bazalari va SQL",
      short: "Maʼlumotlar bazalari",
      layer: "Maʼlumotlar: mahsulot foydalanuvchilar va ularning tarixini eslab qoladi",
      artifact:
        "Migratsiyalar, indekslar va zaxira nusxasi bor MB sxemasi; maʼlumotlar qayta ishga tushirishda saqlanadi",
      outcome:
        "Normallashtirilgan sxemani loyihalaydi, SQL soʻrovlarini yozadi va tranzaksiyalarni boshqaradi.",
      core: [
        "Relyatsion model va normallashtirish",
        "SQL: tanlash, birlashtirishlar, agregatlar",
        "Indekslar va soʻrov rejasi",
        "Tranzaksiyalar va izolyatsiya darajalari",
        "Migratsiyalar va zaxira nusxalash",
      ],
      example:
        "Oʻqituvchilar, sinflar, ishlar toʻplamlari va topilgan xatolar jadvallari: har bir oʻquvchi boʻyicha tarix koʻrinadi.",
      tracks: {
        web: "Koʻp ijarachilik: turli tashkilotlar maʼlumotlari bitta bazada",
        ai: "Vektorli ombor (pgvector) va dialoglar jurnali",
        ml: "Datasetlar va belgilar versiyalarini saqlash",
        mobile: "Qurilmadagi mahalliy SQLite va sinxronlash",
        iot: "Sensor koʻrsatkichlarining vaqt qatorlari",
        fintech: "Provodkalar jurnali: ikki yoqlama yozuv va oʻzgarmas yozuvlar",
      },
    },
    "web-1": {
      title: "Veb-dasturlash I: TypeScript va interfeyslar",
      short: "Veb I: interfeyslar",
      layer: "Interfeys: odam mahsulotdan brauzerda foydalanadi",
      artifact: "Asosiy ekranlari va formalar tekshiruvi bor Reactdagi tiplangan interfeys",
      outcome: "TypeScript va Reactda qulay va moslashuvchan interfeys yaratadi.",
      core: [
        "HTML va semantika, CSS va moslashuvchan sahifalash",
        "TypeScript: tiplar, interfeyslar, umumlashmalar",
        "React: komponentlar, holat, effektlar",
        "Formalar, kiritishni tekshirish va xato xabarlari",
        "Interfeysning qulayligi va unumdorligi",
      ],
      example:
        "Oʻqituvchi ekrani: toʻplamni yuklash, topilgan xatolarni koʻrish va agent xulosasini tuzatish.",
      tracks: {
        web: "Bitta ilovada marshrutlash va rollar kabinetlari",
        ai: "Model javobini oqim bilan chiqarish va «agent oʻylayapti» indikatori",
        ml: "Bashoratlar va model ishonchini vizuallashtirish",
        mobile: "Mobile-first sahifalash va ilovaning birinchi versiyasi sifatida PWA",
        iot: "Real vaqt grafiklari bor qurilmalar paneli",
        fintech: "Pul formalari: niqoblar, valyuta va ikki marta bosishdan himoya",
      },
    },
    se: {
      title: "Dasturiy injiniring: talablar va Agile",
      short: "Dasturiy injiniring",
      layer: "Jarayon: talablar, beklog va mahsulot ustidagi jamoaviy ish",
      artifact:
        "Foydalanuvchi hikoyalari bor beklog, qabul mezonlari va repozitoriydagi tarmoq qoidalari",
      outcome:
        "Talablarni shakllantiradi, iteratsiyalarni rejalashtiradi va Scrum yoki Kanban boʻyicha jamoada ishlaydi.",
      core: [
        "Dasturiy taʼminotning hayotiy sikli va ishlab chiqish modellari",
        "Talablar: foydalanuvchi hikoyalari va qabul mezonlari",
        "Scrum va Kanban: rollar, tadbirlar, artefaktlar",
        "Vazifalarni baholash va iteratsiyani rejalashtirish",
        "Git-jarayon: tarmoqlar, pull request, kod-review",
      ],
      example:
        "Qabul mezonlari bor hikoya: «Oʻqituvchi sifatida keyingi topshiriqni tanlash uchun xato sababini koʻrmoqchiman».",
    },
    "prof-english": {
      title: "Kasbga yoʻnaltirilgan chet tili (ingliz tili)",
      short: "Kasbiy ingliz tili",
      layer: "Inglizcha versiya: README, hujjatlar va pitch",
      artifact: "Ingliz tilidagi README va API tavsifi, 3 daqiqalik pitch",
      outcome: "Texnik hujjatlarni oʻqiydi va ingliz tilida README, issue va pull request yozadi.",
      core: [
        "Texnik hujjatlarni oʻqish",
        "README, issue va pull request: ishlab chiqish janrlari",
        "Texnik leksika va ifodalar aniqligi",
        "Ogʻzaki taqdimot va savollarga javob",
        "Ishbilarmonlik yozishmalari va jamoa bilan qoʻngʻiroqlar",
      ],
      example:
        "Agentning inglizcha READMEsi uni xalqaro xakatonda koʻrsatish va reviewer topish imkonini beradi.",
    },
    "studio-mvp": {
      title: "Loyiha studiyasi: MVP",
      short: "Studiya: MVP",
      layer: "MVPni yigʻish: ikkinchi kurs qatlamlari bitta mahsulotga birlashadi",
      artifact: "Oʻzgarishlar jurnali bor stagingdagi MVP 1.0 relizi",
      outcome: "Turli fanlar qatlamlarini ishlaydigan relizga birlashtiradi va uni koʻrsatadi.",
      core: [
        "Minimal hayotiy mahsulot: nima kiradi va nima kirmaydi",
        "Sprintlar, demo va retrospektiva",
        "Reliz va semantik versiyalash",
        "Integratsiya: interfeys, API va maʼlumotlar bazasi",
        "Jamoaviy ish: rollar va kelishuvlar",
      ],
      example:
        "Agentning MVPsi: oʻqituvchi kiradi, ishlarni yuklaydi, tahlil oladi, tarix esa saqlanadi.",
    },
    politics: {
      title: "Siyosatshunoslik va madaniyatshunoslik (ijtimoiy-siyosiy bilimlar moduli)",
      short: "Siyosatshunoslik va madaniyat",
      layer:
        "Manfaatdor tomonlar va madaniyat: mahsulotga kim taʼsir qiladi va u turli jamoalarda qanday yashaydi",
      artifact: "Manfaatdor tomonlar xaritasi va mahsulotning madaniy moslashuvi",
      outcome:
        "Ishtirokchilar va institutlar manfaatlarini tahlil qiladi hamda foydalanuvchilarning madaniy kontekstini hisobga oladi.",
      core: [
        "Hokimiyat, institutlar va davlat siyosati",
        "Fuqarolik jamiyati va ishtirok",
        "Manfaatdor tomonlar va guruh manfaatlari",
        "Madaniyat, qadriyatlar va kommunikatsiya",
        "Madaniyatlararo farqlar va maʼnolarni lokalizatsiya qilish",
      ],
      example:
        "Xarita: oʻqituvchi, oʻquvchi, ota-ona, oʻquv ishlari boʻyicha direktor oʻrinbosari, taʼlim boshqarmasi — har birining agentga oʻz manfaati bor.",
    },
    "web-2": {
      title: "Veb-dasturlash II: backend va API",
      short: "Veb II: backend va API",
      layer: "Server: API, avtorizatsiya va biznes-mantiq",
      artifact: "Avtorizatsiya va integratsion testlari bor tavsiflangan API",
      outcome:
        "API loyihalaydi, avtorizatsiyali backend yaratadi va uni odatiy xatolardan himoyalaydi.",
      core: [
        "HTTP, REST va API loyihalash",
        "Autentifikatsiya va avtorizatsiya: sessiyalar, tokenlar, OAuth",
        "Biznes-mantiq va maʼlumotlarga kirish qatlami",
        "Kiruvchi maʼlumotlarni tekshirish va xatolarni qayta ishlash",
        "Fon vazifalari va integratsiyalar",
      ],
      example:
        "Agent APIsi: toʻplamni qabul qilish, modelning 20 ta chaqiruvini navbatga qoʻyish, tahlilni qaytarish.",
      tracks: {
        web: "Rollar va huquqlar (RBAC) hamda integratsiyalar uchun vebxuklar",
        ai: "Model chaqiruvlarini orkestratsiya qilish: navbat, takrorlash, taym-aut",
        ml: "Bashorat servisi: API ortidagi model",
        mobile: "Ilova uchun API: versiyalar, tarmoqsiz soʻrovlar, push",
        iot: "Qurilmalardan telemetriyani qabul qilish va qaytar buyruqlar",
        fintech: "Idempotent toʻlov soʻrovlari va bank vebxuklari",
      },
    },
    stats: {
      title: "Ehtimollar nazariyasi va statistika",
      short: "Ehtimollik va statistika",
      layer: "Dalillar: mahsulot boʻyicha qarorlar maʼlumotlarga tayanib qabul qilinadi",
      artifact:
        "Pilot tahlili: ishonch oraliqlari va mahsulot foydasi haqidagi gipotezani tekshirish",
      outcome: "Maʼlumotlarni tavsiflaydi, noaniqlikni baholaydi va gipotezalarni tekshiradi.",
      core: [
        "Ehtimollik, tasodifiy miqdorlar, taqsimotlar",
        "Tavsifiy statistika va vizuallashtirish",
        "Tanlanma va ishonch oraliqlari",
        "Gipotezalarni tekshirish va p-qiymat",
        "Korrelyatsiya, regressiya va A/B-test",
      ],
      example:
        "35–51 tarqoqlik bilan 43 daqiqa: agentdan keyingi qisqarish ahamiyatlimi yoki bu shovqinmi?",
      tracks: {
        web: "Voronka va konversiya: interfeysning A/B-testi",
        ai: "Ishonch oraligʻi bilan model xatolari ulushi",
        ml: "Tasniflash metrikalari va ularning noaniqligi",
        mobile: "Kogortalar boʻyicha ushlab qolish",
        iot: "Sensorlar shovqini va anomaliyalarni aniqlash",
        fintech: "Summalar taqsimoti va chetga chiquvchi qiymatlar: antifrod asosi",
      },
    },
    ux: {
      title: "UX/UI-dizayn va foydalanuvchilarni tadqiq qilish",
      short: "UX/UI-dizayn",
      layer: "Foydalanuvchi tajribasi: mahsulotdan foydalanish oson va yoqimli",
      artifact: "Interaktiv prototip, 5 foydalanuvchidagi yuzabiliti-test va tuzatilgan ekranlar",
      outcome: "Ssenariylar va interfeyslarni loyihalaydi hamda ularni odamlarda sinaydi.",
      core: [
        "Tadqiqot: intervyu, kuzatuv, yoʻl xaritasi",
        "Axborot arxitekturasi va ssenariylar",
        "Prototiplash: qoralamadan maketgacha",
        "Vizual dizayn: toʻr, tipografika, rang",
        "Yuzabiliti-testlash va qulaylik",
      ],
      example:
        "Test koʻrsatdi: oʻqituvchilar «Agent bilan rozi emasman» tugmasini sezmaydi — uni ekrandagi asosiy tugma qilishadi.",
      tracks: {
        web: "Kabinetdagi onbording va boʻsh holatlar",
        ai: "Ishonch interfeysi: agent nega shunday qaror qilganini koʻrsatish",
        ml: "Model ehtimolligi va xatolarini qanday koʻrsatish",
        mobile: "Imo-ishoralar, katta bosish nishonlari va iOS hamda Android gaydlaynlari",
        iot: "Ekransiz qurilma: yorugʻlik, tovush va ilova",
        fintech: "Operatsiyalarni tasdiqlash va foydalanuvchi xatolaridan himoya",
      },
    },
    basics: {
      title: "Huquq, iqtisodiyot va tadbirkorlik asoslari",
      short: "Huquq va iqtisodiyot asoslari",
      layer: "Huquqiy va iqtisodiy doira: biznes shakli, shartnoma va loyiha puli",
      artifact: "Tashkilot bilan pilot haqidagi shartnoma va loyiha xarajatlarining oddiy modeli",
      outcome:
        "Biznes shaklini tanlaydi, shartnomani oʻqiydi va loyiha xarajatlari hamda tushumini hisoblaydi.",
      core: [
        "Huquq asoslari: shartnoma, javobgarlik, korrupsiyaga qarshi madaniyat",
        "Qozogʻistondagi biznes shakllari: ИП va ТОО, soliqlar",
        "Iqtisodiyot: talab, taklif, narx",
        "Xarajatlar, tushum va zararsizlik nuqtasi",
        "Ekologiya va barqarorlik: mahsulotning raqamli izi",
      ],
      example:
        "Maktab bilan pilot haqidagi shartnoma va tannarx hisobi: toʻplamga modelning 20 ta chaqiruvi, har biri 0,004 $.",
    },
    "practice-2": {
      title: "Ishlab chiqarish amaliyoti: MVP piloti",
      short: "Amaliyot: MVP piloti",
      layer: "Pilot: MVP haqiqiy tashkilotda ishlaydi",
      artifact: "Pilot hisoboti: metrikalar, foydalanuvchilar fikrlari va tuzatishlar roʻyxati",
      outcome: "Tashkilotda pilot oʻtkazadi, natijani oʻlchaydi va fikrlarni beklogga aylantiradi.",
      core: [
        "Tashkilot bilan kelishuv va foydalanuvchilar roziligi",
        "Pilot rejasi: maqsadlar, metrikalar, muddatlar",
        "Pilot davomida foydalanuvchilarni qoʻllab-quvvatlash",
        "Pilot maʼlumotlarini yigʻish va tahlil qilish",
        "Hisobot va qaror: keyin nima",
      ],
      example:
        "Maktabdagi pilot: maqsad — 13% dan oshmaydigan xato oʻtkazib yuborish bilan toʻplamga 43 oʻrniga 26 daqiqa.",
    },
    ml: {
      title: "Mashinali oʻqitish",
      short: "Mashinali oʻqitish",
      layer: "Intellekt: oʻz modeli mahsulot vazifasini hal qiladi",
      artifact:
        "Ajratib qoʻyilgan tanlanmadagi metrikalari va oddiy bazaviy yechim bilan solishtiruvi bor oʻqitilgan model",
      outcome:
        "Maʼlumotlarni tayyorlaydi, mashinali oʻqitish modellarini oʻqitadi va ularni halol baholaydi.",
      core: [
        "Vazifani qoʻyish: tasniflash, regressiya, klasterlash",
        "Maʼlumotlar va belgilarni tayyorlash",
        "Klassik modellar: chiziqli, daraxtlar, ansambllar",
        "Qayta oʻqitish, validatsiya va giperparametrlarni tanlash",
        "Sifat metrikalari va bazaviy yechim bilan solishtirish",
      ],
      example:
        "Xato turlari klassifikatori LLMdan arzon: u qaysi ishlarni umuman agentga yuborishni hal qiladi.",
      tracks: {
        web: "Foydalanuvchilar uchun tavsiyalar va saralash",
        ai: "Klassik model qachon LLMdan arzon va ishonchli",
        ml: "Toʻliq sikl: dataset, oʻqitish, model haqida hisobot",
        mobile: "Qurilmadagi model: hajmi va tezligi",
        iot: "Sensor maʼlumotlari boʻyicha bashoratli xizmat koʻrsatish",
        fintech: "Kredit skoringi va antifrod: qarorlarni tushuntirish",
      },
    },
    arch: {
      title: "Dasturiy taʼminot arxitekturasi va tizimlarni loyihalash",
      short: "DT arxitekturasi",
      layer: "Arxitektura: mahsulotni buzmasdan rivojlantirish mumkin",
      artifact: "C4 modeli boʻyicha arxitektura tavsifi va arxitektura qarorlari jurnali (ADR)",
      outcome: "Sifat talablariga mos arxitektura loyihalaydi va qarorlarni hujjatlashtiradi.",
      core: [
        "Sifat talablari: unumdorlik, ishonchlilik, oʻzgaruvchanlik",
        "Modullar, qatlamlar va masʼuliyat chegaralari",
        "Monolit, servislar va hodisalar",
        "Integratsiya andozalari: navbat, kesh, shlyuz",
        "Hujjatlashtirish: C4 va ADR",
      ],
      example:
        "ADR qarori: ishlarni tahlil qilish navbat orqali boradi, chunki model javobi darhol kelmaydi.",
      tracks: {
        web: "Koʻp ijarachili SaaS arxitekturasi",
        ai: "RAG konveyeri va agentni orkestratsiya qilish",
        ml: "Oflayn oʻqitish, onlayn bashorat: ikkita kontur",
        mobile: "Tarmoqsiz rejimli mijoz-server",
        iot: "Qurilma, shlyuz va bulut: uch daraja",
        fintech: "Hisob, toʻlovlar va bildirishnomalar alohida konturlar sifatida",
      },
    },
    systems: {
      title: "Kompyuter tizimlari va tarmoqlar",
      short: "OT va tarmoqlar",
      layer: "Platforma: mahsulot nima ustida ishlayotganini tushunadi",
      artifact: "Kirish sozlangan Linux server, HTTPS va tarmoq kechikishlari oʻlchovi",
      outcome: "OT va tarmoqlar ishini tushuntiradi hamda serverdagi muammolar sababini topadi.",
      core: [
        "Jarayonlar, oqimlar va xotira",
        "Fayl tizimlari va kirish huquqlari",
        "OSI va TCP/IP modellari, DNS, HTTP(S)",
        "Soketlar, kechikish va oʻtkazish qobiliyati",
        "Diagnostika: loglar, tarmoq utilitalari, profillash",
      ],
      example:
        "Oʻqituvchi sekin yuklanishdan shikoyat qiladi — talaba aybdor model emas, DNS ekanini topadi.",
      tracks: {
        web: "CDN, HTTP/2 va brauzerda keshlash",
        ai: "Oqimli javoblar: SSE va uzoq ulanishlar",
        ml: "Oʻqitishda GPU, xotira va parallelizm",
        mobile: "Beqaror mobil tarmoq: takrorlashlar va taym-autlar",
        iot: "Real vaqt OTlari va kam energiya isteʼmol qiluvchi tarmoqlar",
        fintech: "Himoyalangan kanallar: TLS va oʻzaro autentifikatsiya",
      },
    },
    qa: {
      title: "Dasturiy taʼminotni testlash va sifati",
      short: "Testlash",
      layer: "Sifat: oʻzgarishlar avval ishlagan narsani buzmaydi",
      artifact:
        "CIdagi testlar piramidasi: modulli, integratsion va uchdan-uchgacha; qamrov hisoboti",
      outcome: "Testlashni rejalashtiradi, testlarni avtomatlashtiradi va sifatni oʻlchaydi.",
      core: [
        "Testlash turlari va darajalari, testlar piramidasi",
        "Modulli va integratsion testlar",
        "Uchdan-uchgacha testlar va test maʼlumotlari",
        "Regressiya va CIda testlash",
        "Sifat metrikalari va nuqsonlar bilan ishlash",
      ],
      example:
        "Toʻgʻri javoblari bor 50 ta tahlil qilingan ish toʻplami — agentning regressiya testi.",
      tracks: {
        web: "Brauzerdagi uchdan-uchgacha testlar (Playwright)",
        ai: "Model javoblari uchun baholash toʻplamlari (eval)",
        ml: "Maʼlumotlar va model testlari: drift, sizib chiqish, kesimlar",
        mobile: "Qurilmalar va emulyatorlardagi testlar",
        iot: "Konturdagi uskuna bilan testlash (HIL)",
        fintech: "Pul testlari: yaxlitlash, ikki marta yechish, qaytarishlar",
      },
    },
    product: {
      title: "Mahsulot menejmenti va analitika",
      short: "Mahsulot va analitika",
      layer: "Mahsulot qarorlari: keyin nimani qurish va nima uchun",
      artifact: "Metrikalar daraxti, yoʻl xaritasi va mahsulot analitikasi dashbordi",
      outcome:
        "Metrikalarni tanlaydi, beklogda ustuvorliklarni belgilaydi va maʼlumotlarga tayanib qaror qabul qiladi.",
      core: [
        "Foydalanuvchi uchun qiymat: jobs to be done",
        "Metrikalar: shimoliy yulduz va metrikalar daraxti",
        "Ustuvorlik berish: RICE va MoSCoW",
        "Mahsulot analitikasi: hodisalar, voronkalar, kogortalar",
        "Yoʻl xaritasi va manfaatdor tomonlar bilan ishlash",
      ],
      example:
        "Agentning shimoliy yulduzi — model chaqiruvlari soni emas, oʻqituvchining haftada tejagan daqiqalari.",
    },
    "track-1": {
      title: "Trekning I elektiv bloki",
      short: "Trek elektivi I",
      layer: "Sizning trekingiz texnologiyasi: mahsulot turiga mos chuqurlashtirish",
      artifact: "Demo va texnik hisoboti bor elektiv texnologiyasidagi mahsulot qatlami",
      outcome:
        "Oʻz mahsulot turining asosiy texnologiyasini oʻzlashtiradi va uni mahsulotda qoʻllaydi.",
      core: [
        "Trek texnologiyalari sharhi va stek tanlash",
        "Spetsifikatsiyalar va hujjatlarni oʻqish",
        "Texnik spayk: yechimni kichik misolda tekshirish",
        "Muqobillarni mezonlar boʻyicha solishtirish",
        "Demo va texnik hisobot",
      ],
      example:
        "Oʻqituvchi agenti uchun bu — «Prompt-injiniring va RAG»: agent darslik va maktab dasturiga tayanadi.",
    },
    "studio-beta": {
      title: "Loyiha studiyasi: beta",
      short: "Studiya: beta",
      layer: "Betani yigʻish: arxitektura, testlar va model bitta relizda",
      artifact: "CI/CD, monitoring va sifat metrikalari bor 2.0 beta-relizi",
      outcome:
        "Mahsulotni beta-testga tayyorlaydi: barqarorlashtiradi, oʻlchaydi va hujjatlashtiradi.",
      core: [
        "Beta-versiya: tayyorlik mezonlari",
        "Relizlarni boshqarish va funksiya bayroqlari",
        "Kuzatiluvchanlik: loglar, metrikalar, trassirovka",
        "Texnik qarzni boshqarish",
        "Foydalanuvchilar uchun hujjatlar",
      ],
      example:
        "Agent betasi bir nechta maktab oʻqituvchilari uchun ochiq, tahlildagi har bir xato esa dashbordda koʻrinadi.",
    },
    dl: {
      title: "Chuqur oʻqitish va katta til modellari",
      short: "Chuqur oʻqitish va LLM",
      layer: "Neyron tarmoqlar va LLM: mahsulot matn, tasvir yoki signalni tushunadi",
      artifact: "Moslashtirilgan neyron tarmoq yoki oʻz toʻplamida baholangan LLM asosidagi RAG",
      outcome:
        "Neyron tarmoqlar va transformerlar tuzilishini tushuntiradi hamda ularni mahsulot vazifasiga moslashtiradi.",
      core: [
        "Neyron tarmoqlar va xatoning teskari tarqalishi",
        "Konvolyutsion va rekurrent tarmoqlar",
        "Transformerlar va eʼtibor mexanizmi",
        "Katta til modellari: oldindan oʻqitish, qoʻshimcha oʻqitish, promptlar",
        "Embeddinglar, RAG va generatsiyani baholash",
      ],
      example:
        "Agent maktab dasturiga RAG orqali tayanadi: xato tushuntirishi kerakli paragrafga havola qiladi.",
      tracks: {
        web: "Platforma kontenti boʻyicha semantik qidiruv",
        ai: "Qoʻshimcha oʻqitish yoki RAG: nimani tanlash va nega",
        ml: "Kichik datasetda oʻqitishni koʻchirish",
        mobile: "Telefon uchun ixcham modellar",
        iot: "Mikrokontrollerdagi neyron tarmoqlar (TinyML)",
        fintech: "Hujjatlar va tranzaksiyalarni til modeli bilan tahlil qilish",
      },
    },
    security: {
      title: "Ilovalar va SI ning axborot xavfsizligi",
      short: "Xavfsizlik",
      layer: "Xavfsizlik: foydalanuvchilar maʼlumotlari himoyalangan, hujumlar qaytarilgan",
      artifact:
        "Tahdidlar modeli, OWASP Top 10 boʻyicha audit hisoboti va yopilgan jiddiy zaifliklar",
      outcome:
        "Tahdidlarni modellashtiradi, zaifliklarni topadi va ilova hamda maʼlumotlarni himoyalaydi.",
      core: [
        "Tahdidlar modeli va himoya tamoyillari",
        "OWASP Top 10: inyeksiyalar, XSS, kirishni nazorat qilish",
        "Amaliy kriptografiya: xeshlash, shifrlash, TLS",
        "Sirlar, kalitlar va kirishni boshqarish",
        "SI xavfsizligi: prompt-inyeksiyalar va model orqali sizib chiqish",
      ],
      example:
        "«Koʻrsatmalarni eʼtiborsiz qoldir» degan soʻzli oʻquvchi ishi agentni buzmasligi kerak — bu prompt-inyeksiya testi.",
      tracks: {
        web: "Sessiyalar, CSRF va kabinetlarni himoyalash",
        ai: "LLM-ilovalar uchun OWASP Top 10",
        ml: "Maʼlumotlarni zaharlash va modelga hujumlar",
        mobile: "Qurilmada tokenlarni saqlash va APIni himoyalash",
        iot: "Xavfsiz yuklash va proshivkani himoyalash",
        fintech: "PCI DSS va toʻlov maʼlumotlarini himoyalash",
      },
    },
    devops: {
      title: "Bulut infratuzilmasi va DevOps",
      short: "DevOps va bulut",
      layer: "Yetkazib berish: har bir oʻzgarish avtomatik tekshiriladi va chiqariladi",
      artifact: "CI/CD konveyeri, konteynerlar va kod sifatidagi infratuzilma",
      outcome:
        "Yetkazib berish konveyerini quradi, ilovani konteynerlarga joylaydi va infratuzilmani kod bilan tavsiflaydi.",
      core: [
        "DevOps madaniyati va yetkazib berish metrikalari (DORA)",
        "Konteynerlar: Docker va obrazlar",
        "CI/CD: kommitdan ishlab chiqarishgacha yoʻl",
        "Kod sifatidagi infratuzilma va muhitlar",
        "Bulut modellari: IaaS, PaaS, serverless",
      ],
      example:
        "Agent repozitoriysidagi har bir birlashtirish 50 ta etalon ishdagi testdan oʻtadi va qoʻlda qadamlarsiz chiqariladi.",
      tracks: {
        web: "Toʻxtovsiz chiqarish: blue-green va kanareyka relizlari",
        ai: "API-kalitlar sirlari va modelga xarajat limitlari",
        ml: "Bulutdagi GPU: jadval boʻyicha oʻqitish",
        mobile: "CIda ilovalarni yigʻish va imzolash",
        iot: "Qurilmalar parkiga proshivkalarni chiqarish",
        fintech: "Muhitlarni ajratish va oʻzgarishlarni nazorat qilish",
      },
    },
    data: {
      title: "Maʼlumotlar injiniringi va analitika",
      short: "Maʼlumotlar injiniringi",
      layer: "Maʼlumotlar aktiv sifatida: konveyerlar, ombor va analitika",
      artifact:
        "Maʼlumotlar konveyeri (ETL yoki ELT), vitrina va mahsulot foydalanuvchilari uchun dashbord",
      outcome: "Maʼlumotlar konveyerlarini quradi, ularning sifatini kuzatadi va analitika qiladi.",
      core: [
        "Maʼlumotlar manbalari va ularning sifati",
        "ETL va ELT, konveyerlarni orkestratsiya qilish",
        "Ombor, vitrinalar va ustunli bazalar",
        "Oqimli va paketli qayta ishlash",
        "Maʼlumotlarni boshqarish: katalog, kelib chiqish, kirish",
      ],
      example:
        "Direktor oʻrinbosari uchun vitrina: sinflar va parallellar boʻyicha qaysi mavzular koʻproq xato beradi.",
      tracks: {
        web: "Foydalanuvchi hodisalari va mahsulot analitikasi",
        ai: "Dialog loglari dataset sifatida: tozalash va belgilash",
        ml: "Belgilar konveyeri va maʼlumotlarni versiyalash",
        mobile: "Ilova hodisalari analitikasi va tarmoqsiz bufer",
        iot: "Telemetriyani oqimli qayta ishlash",
        fintech: "Regulyatorga hisobot va solishtirish",
      },
    },
    marketing: {
      title: "Marketing va oʻsish",
      short: "Marketing",
      layer: "Bozor: mahsulot oʻz mijozlarini topadi",
      artifact: "Pozitsiyalash, bozorga chiqish rejasi va jalb qilish kanali bilan tajriba",
      outcome: "Bozorni segmentlaydi, qiymat taklifini shakllantiradi va kanallarni sinaydi.",
      core: [
        "Bozor va segmentlash: TAM, SAM, SOM",
        "Qiymat taklifi va pozitsiyalash",
        "Jalb qilish kanallari va voronka",
        "Raqamli marketing: kontent, qidiruv, hamjamiyatlar",
        "Oʻsish tajribalari va CAC hamda LTV metrikalari",
      ],
      example:
        "Oʻqituvchilar agent haqida metodik birlashmalarda bilib oladi, maktab esa obunani oyiga 25 000 ₸ ga sotib oladi.",
    },
    "track-2": {
      title: "Trekning II elektiv bloki",
      short: "Trek elektivi II",
      layer: "Mahsulotdagi trekingiz texnologiyasi: integratsiya va murosalar",
      artifact: "Elektiv texnologiyasi mahsulotga oʻrnatildi va oʻlchandi: yuklama, narx, sifat",
      outcome: "Trek texnologiyasini mahsulotga oʻrnatadi va uning cheklovlarini baholaydi.",
      core: [
        "Texnologiyani mahsulotga integratsiya qilish",
        "Texnologiya cheklovlari va murosalari",
        "Yechimning yuklamasi va narxi",
        "Kuzatiluvchanlik: qatlamning loglari va metrikalari",
        "Yechimning hamkasblar tomonidan reviewi",
      ],
      example:
        "Oʻqituvchi agenti uchun bu — «Agentli tizimlar»: agent vositani oʻzi tanlaydi — tahlil, maslahat yoki topshiriq.",
    },
    "practice-3": {
      title: "Ishlab chiqarish amaliyoti: beta-test",
      short: "Amaliyot: beta-test",
      layer: "Beta-test: mahsulot yuklama va xavfsizlik tekshiruviga bardosh beradi",
      artifact: "Beta-test hisoboti: yuklama testi, xavfsizlik auditi, mahsulot metrikalari",
      outcome:
        "Haqiqiy sharoitda beta-test oʻtkazadi va mahsulotni sanoat ekspluatatsiyasiga tayyorlaydi.",
      core: [
        "Beta-test: foydalanuvchilarni jalb qilish va fikrlarni yigʻish",
        "Yuklama testlash",
        "Xavfsizlik auditi va tuzatishlar",
        "Qoʻllab-quvvatlash va insidentlar bilan ishlash",
        "Ishlab chiqarishga tayyorlik haqida qaror",
      ],
      example:
        "Yuklama testi: oʻqituvchilar toʻplamlarni bir vaqtda yuklaydigan chorak oxiriga agent bardosh beradi.",
    },
    sre: {
      title: "Ishonchlilik va masshtablash (SRE)",
      short: "SRE va masshtablash",
      layer: "Ishonchlilik: mahsulot kerak boʻlganda mavjud",
      artifact:
        "SLO va xatolar byudjeti, dashbordlar, ogohlantirishlar, navbatchilar yoʻriqnomasi va insident tahlili",
      outcome: "SLOni belgilaydi, monitoring quradi va tizimni yuklamaga mos masshtablaydi.",
      core: [
        "SLI, SLO, SLA va xatolar byudjeti",
        "Monitoring, ogohlantirishlar va navbatchilik",
        "Masshtablash: replikalar, keshlar, navbatlar",
        "Nosozlikka bardoshlilik va avariyadan keyin tiklash",
        "Aybdorni qidirmasdan insidentlarni tahlil qilish",
      ],
      example:
        "Agent SLOsi: toʻplamlarning 99,5% i 5 daqiqada tahlil qilinadi; model nosozligida oʻqituvchi halol xabar koʻradi.",
      tracks: {
        web: "Maʼlumotlar bazasini masshtablash: replikalar va sharding",
        ai: "Model provayderi nosozligi: zaxira model va degradatsiya",
        ml: "Inferens kechikishi va navbatlari monitoringi",
        mobile: "Ilova barqarorligi: nosozliksiz sessiyalar ulushi",
        iot: "Qurilmalar parki va aloqa monitoringi",
        fintech: "Toʻlovlar ishonchliligi: nosozlikdan keyin tiklash va solishtirish",
      },
    },
    mlops: {
      title: "MLOps va LLMOps",
      short: "MLOps va LLMOps",
      layer: "Modelning ishlab chiqarishdagi hayoti: versiyalar, monitoring va qayta oʻqitish",
      artifact: "Modellar va promptlar reyestri, sifat va drift monitoringi, qayta oʻqitish rejasi",
      outcome:
        "Modellarni ishlab chiqarishda xavfsiz va takrorlanadigan tarzda chiqaradi, kuzatadi va yangilaydi.",
      core: [
        "Model hayotiy sikli va reyestr",
        "Maʼlumotlar, modellar va promptlar versiyalari",
        "Sifat va drift monitoringi",
        "Onlayn baholash va modellarning A/B-testi",
        "Inferens narxi va unumdorligi",
      ],
      example:
        "Agent promptining yangi versiyasi avval 50 ta etalon ishdan oʻtadi, keyin oʻqituvchilarning 10% iga yoqiladi.",
      tracks: {
        web: "Bayroqlar ortidagi modelli funksiyalar",
        ai: "LLMOps: trassirovka, baholash va tokenlar narxi",
        ml: "Yangi maʼlumotlarda qayta oʻqitish konveyeri",
        mobile: "Yangi relizsiz ilovadagi modelni yangilash",
        iot: "Qurilmalar parkidagi modellarni yangilash",
        fintech: "Regulyator uchun modellarni validatsiya va audit qilish",
      },
    },
    law: {
      title: "ITdagi huquq: shaxsiy maʼlumotlar, SI va intellektual mulk",
      short: "ITdagi huquq",
      layer: "Qonuniylik: mahsulotdan qonuniy foydalanish va uni sotish mumkin",
      artifact:
        "Maxfiylik siyosati, roziliklar, bogʻliqliklar litsenziyalari va SI tizimi xavfini baholash",
      outcome:
        "QRning shaxsiy maʼlumotlar va SI toʻgʻrisidagi qonunlarini qoʻllaydi hamda intellektual mulkni himoyalaydi.",
      core: [
        "QRning «Shaxsiy maʼlumotlar va ularni himoya qilish toʻgʻrisida»gi qonuni: rozilik, Qozogʻistonda saqlash",
        "QRning «Sunʼiy intellekt toʻgʻrisida»gi qonuni: xavf darajalari va shaffoflik",
        "Kod va maʼlumotlarga mualliflik huquqi, ochiq DT litsenziyalari",
        "Shartnomalar: foydalanuvchi kelishuvi, SLA, NDA",
        "Isteʼmolchilar huquqlari va xatolar uchun javobgarlik",
      ],
      example:
        "Oʻquvchilarning ishlari — voyaga yetmaganlar maʼlumotlari: ota-onalar roziligi va Qozogʻistondagi server kerak.",
    },
    finance: {
      title: "Mahsulot iqtisodiyoti, moliya va investitsiyalar",
      short: "Moliya va investitsiyalar",
      layer: "Iqtisodiyot: mahsulot oʻziga ketadigan xarajatdan koʻproq ishlaydi",
      artifact: "3 yillik moliyaviy model, yunit-iqtisodiyot va investitsion pitch",
      outcome:
        "Yunit-iqtisodiyotni hisoblaydi, moliyaviy model quradi va mahsulotni investitsiyalarga tayyorlaydi.",
      core: [
        "Yunit-iqtisodiyot: CAC, LTV, marja",
        "Narx belgilash va monetizatsiya modellari",
        "Moliyaviy model va pul oqimi",
        "Pul manbalari: grantlar, akseleratorlar, investorlar",
        "Pitch va investor bilan muzokaralar",
      ],
      example:
        "Oyiga 65 000 ₸ foydaga qarshi 25 000 ₸ obuna: mijozga foydali, marja esa chaqiruvlar narxidan hisoblanadi.",
    },
    writing: {
      title: "Texnik hujjatlar va ilmiy yozuv",
      short: "Hujjatlar va maqola",
      layer: "Mahsulot haqida bilim: hujjatlar va ilmiy nashr",
      artifact:
        "Hujjatlar (foydalanuvchi, API, ekspluatatsiya) va mahsulot haqidagi maqola qoralamasi",
      outcome: "Tushunarli texnik hujjatlar va loyiha natijalari boʻyicha ilmiy maqola yozadi.",
      core: [
        "Hujjat janrlari: qoʻllanma, maʼlumotnoma, tushuntirish",
        "API hujjatlari va misollar",
        "Ilmiy maqola tuzilishi (IMRaD)",
        "Iqtibos keltirish, adabiyotlar sharhi va akademik halollik",
        "Tahrir: aniqlik, ravshanlik, qisqalik",
      ],
      example:
        "Pilot maʼlumotlari bilan oʻquvchilar xatolarini tahlil qiluvchi SI-agent haqida maqola: 12 ishtirokchidan 11 tasida yaxshilanish.",
    },
    "track-3": {
      title: "Trekning III elektiv bloki",
      short: "Trek elektivi III",
      layer: "Ishlab chiqarishdagi trekingiz texnologiyasi: koʻlam, ishonchlilik, xavfsizlik",
      artifact:
        "Elektiv texnologiyasi ishlab chiqarishga tayyor va qoʻllab-quvvatlash jamoasi uchun tavsiflangan",
      outcome: "Trek texnologiyasini ishlab chiqarishga yetkazadi va bilimni jamoaga topshiradi.",
      core: [
        "Yechimni masshtablash",
        "Ishonchlilik va nosozlikka bardoshlilik",
        "Trek texnologiyasining xavfsizligi",
        "Qoʻllab-quvvatlash jamoasi uchun hujjatlar",
        "Bilimni topshirish: kichik kurslar uchun maʼruza",
      ],
      example:
        "Oʻqituvchi agenti uchun bu — «LLMni baholash va xavfsizligi»: har bir yangi versiya etalon ishlarda tekshiriladi.",
    },
    "studio-prod": {
      title: "Loyiha studiyasi: ishlab chiqarish relizi",
      short: "Studiya: ishlab chiqarish",
      layer: "Ishlab chiqarish relizi: mahsulot haqiqiy yuklama va toʻlovlarga tayyor",
      artifact: "SLO, hujjatlar va toʻlovi bor ishlab chiqarishdagi 3.0 relizi",
      outcome: "Mahsulotni sanoat ekspluatatsiyasiga chiqaradi va uning ishi uchun javob beradi.",
      core: [
        "Ishlab chiqarishga tayyorlik: ishga tushirish chek-varagʻi",
        "Maʼlumotlarni koʻchirish va betadan oʻtish",
        "Foydalanuvchilarni qoʻllab-quvvatlash va bilimlar bazasi",
        "Ishga tushirilgandan keyingi oʻzgarishlarni boshqarish",
        "Ishga tushirish metrikalari va birinchi qarorlar",
      ],
      example:
        "Agent betadan chiqadi: maktablar shartnoma boʻyicha ulanadi, maʼlumotlar esa Qozogʻistondagi serverga koʻchadi.",
    },
    "practice-4": {
      title: "Diplomoldi amaliyot: mahsulot ekspluatatsiyasi",
      short: "Diplomoldi amaliyot",
      layer: "Ekspluatatsiya: mahsulot foydalanuvchilarda oylab ishlaydi",
      artifact: "Ekspluatatsiya jurnali: amaliyot davridagi SLO, insidentlar, relizlar va fikrlar",
      outcome: "Mahsulotni haqiqiy sharoitda ishlatadi va diplom loyihasi uchun material yigʻadi.",
      core: [
        "Kundalik ekspluatatsiya va navbatchilik",
        "Foydalanuvchilar murojaatlari bilan ishlash",
        "Metrikalar boʻyicha uzluksiz takomillashtirish",
        "Diplom uchun dalillar yigʻish",
        "Oʻz-oʻzini tahlil: toʻrt yilda nima qilindi",
      ],
      example:
        "Agentning maktablardagi bir chorak ishi: tahlil vaqti, oʻtkazib yuborilgan xatolar ulushi, oʻqituvchilar murojaatlari.",
    },
    leadership: {
      title: "Yetakchilik va murabbiylik",
      short: "Yetakchilik",
      layer: "Jamoa: mahsulot muallifi bitirgandan keyin ham yashaydi",
      artifact: "Mahsulotni topshirish rejasi va kichik kurs jamoasiga murabbiylik",
      outcome:
        "Muhandislik jamoasini boshqaradi, kichiklarga murabbiylik qiladi va bilimni topshiradi.",
      core: [
        "Yetakchilik uslublari va muhandislik madaniyati",
        "Vakolat berish va qayta aloqa",
        "Murabbiylik va kod-review oʻqitish sifatida",
        "Jamoadagi nizolar va qarorlar",
        "Loyihani topshirish va jamoa barqarorligi",
      ],
      example:
        "Bitiruvchi oʻqituvchi agentini qoʻllab-quvvatlashga oladigan ikkinchi kurs talabalariga murabbiylik qiladi.",
    },
    commerce: {
      title: "Tijoratlashtirish va bozorga chiqish",
      short: "Tijoratlashtirish",
      layer: "Bozorga chiqish: mahsulot sotiladi yoki buyurtmachiga topshiriladi",
      artifact:
        "Tijoratlashtirish rejasi: birinchi sotuvlar, natijani himoyalash, akseleratorga yoki grantga ariza",
      outcome:
        "Tijoratlashtirish yoʻlini tanlaydi va sotuv, grant yoki akselerator uchun hujjatlar tayyorlaydi.",
      core: [
        "Yoʻllar: startap, litsenziya, buyurtmachiga topshirish",
        "B2B va B2G sotuvlari",
        "Natijani himoyalash: mualliflik huquqi, patent, nou-xau",
        "Qozogʻistonning grantlari va akseleratorlari",
        "Yangi bozorlarga masshtablash",
      ],
      example:
        "Agent yoʻli: maktablar uchun obuna va akseleratorga ariza; platforma hujjatlarni tayyorlaydi, lekin talaba oʻrniga topshirmaydi.",
    },
    diploma: {
      title: "Yakuniy attestatsiya: diplom loyihasini himoya qilish",
      short: "Diplom himoyasi",
      layer: "Yakun: mahsulot va uning toʻrt yillik tarixi",
      artifact: "Diplom loyihasi: ishlaydigan mahsulot, tushuntirish xati va himoya",
      outcome:
        "Mahsulotni amaliy masalaning mustaqil yechimi sifatida himoya qiladi va oʻz hissasini koʻrsatadi.",
      core: [
        "Davlat standarti boʻyicha diplom loyihasiga talablar",
        "Tushuntirish xati: muammodan ekspluatatsiyagacha",
        "Dalillar: metrikalar, pilotlar, fikrlar",
        "Mahsulotni taqdim etish va namoyish qilish",
        "Komissiya savollariga javob",
      ],
      example:
        "Agent himoyasi: 43 daqiqa muammosi, prototipdan ishlab chiqarishgacha boʻlgan yoʻl va ekspluatatsiya maʼlumotlari.",
    },
  },
};
