// A lesson's own presentation in Uzbek: the same slides, kinds and numbers as the Russian file
// src/content/proto-slides.ts (checked by src/test/proto-slides.test.ts).
import type { ProtoSlides } from "../proto-slides";

export const protoSlides: ProtoSlides = {
  "m1-l1": [
    {
      kind: "lesson-title",
      nav: "Boshlash",
      eyebrow: "1-dars · M1 Problem Discovery & Innovation",
      title: "Kasbiy muammo va CustDev",
      lead: "Oʻz kasbingizda haqiqiy muammoni qanday topish va mahsulot qurishdan oldin uni odamlarda qanday tekshirish.",
      meta: ["2 akademik soat", "Amaliyot — 60 daqiqa", "Uyda — 3 ta intervyu"],
      robot: "wave",
    },
    {
      kind: "stat",
      nav: "Nima uchun",
      eyebrow: "Bu dars nima uchun",
      title: "Nega loyihalar besamar ketadi",
      value: "42%",
      text: "yopilgan startaplar sabab sifatida talab yoʻqligini koʻrsatgan: mahsulot qurilgan, lekin odamlarga u kerak boʻlmay chiqqan",
      source: "CB Insights, yopilgan startaplarning 101 ta tahlili",
      facts: [
        { value: "≈ 20%", label: "yangi tashkilotlar birinchi yilda yopiladi (BLS, AQSh)" },
        { value: "≈ 50%", label: "5 yil ichida yopiladi (BLS, AQSh)" },
      ],
      note: "Quibi 1,75 mlrd $ jalb qildi, 2020-yil aprelida ishga tushdi va oʻsha yilning oktyabrida yopildi.",
      robot: "search",
    },
    {
      kind: "route",
      nav: "Nima uchun",
      eyebrow: "Yondashuv",
      title: "CustDev — muammoni ishlab chiqishdan oldin tekshirish",
      lead: "Stiv Blank 4 bosqichni ajratgan. Bu darsda siz birinchisida ishlaysiz.",
      items: [
        { title: "Mijozni izlash", text: "Odamlarda bu muammo bormi?", tag: "Hozir" },
        {
          title: "Mijozni tekshirish",
          text: "Ular yechimdan foydalanishga yoki pul toʻlashga tayyormi?",
          tag: "Keyin",
        },
        {
          title: "Mijozlarni jalb qilish",
          text: "Keng bozorga qanday chiqish mumkin?",
          tag: "Keyin",
        },
        {
          title: "Kompaniya qurish",
          text: "Loyihadan tashkilotga qanday oʻsib chiqish mumkin?",
          tag: "Keyin",
        },
      ],
      current: 0,
      rule: "CustDev mahsulot muvaffaqiyat qozonishini isbotlamaydi. U hech kimga kerak boʻlmagan narsani arzon yoʻl bilan koʻrsatadi.",
      robot: "tablet",
    },
    {
      kind: "compare",
      nav: "Nima uchun",
      eyebrow: "Yondashuv",
      title: "Odatiy yoʻl va CustDev",
      labels: ["Odatiy yoʻl", "CustDev"],
      rows: [
        {
          topic: "Nimadan boshlaymiz",
          bad: "Gʻoya va funksiyalardan",
          good: "Odamlar va ularning muammosidan",
        },
        {
          topic: "Haqiqatni qachon bilamiz",
          bad: "Ishga tushirgandan keyin, pul sarflanganda",
          good: "Ishlab chiqishdan oldin, oʻzgartirish arzon paytda",
        },
        {
          topic: "Nimani tasdiq deb hisoblaymiz",
          bad: "Maqtov va bashoratlarni",
          good: "Yaqinda boʻlgan holatlar, raqamlar va muammoni hal qilishga urinishlarni",
        },
        { topic: "Xato narxi", bad: "Oylab ish", good: "Bir nechta suhbat" },
      ],
      robot: "search",
    },
    {
      kind: "route",
      nav: "Nima uchun",
      eyebrow: "Dars marshruti",
      title: "Muammodan qarorgacha 5 qadam",
      lead: "Bugun siz hech narsa qurmaysiz. Siz muammo haqidagi haqiqatni bilib olasiz.",
      items: [
        { title: "3 ta muammo topish", text: "Har birini raqamlar bilan yozish", tag: "Darsda" },
        {
          title: "Baholash va tanlash",
          text: "Skrining jadvali va yetakchi muammo",
          tag: "Darsda",
        },
        { title: "Intervyuga tayyorlanish", text: "Ssenariy va taklifnomalar", tag: "Darsda" },
        { title: "3 ta intervyu oʻtkazish", text: "20 daqiqadan, konspektlar bilan", tag: "Uyda" },
        { title: "Sababni topish", text: "5 ta «nima uchun», JTBD va qaror", tag: "Uyda" },
      ],
      rule: "Agent haqida oʻylashdan oldin barcha qadamlardan oʻting.",
      robot: "wave",
    },
    {
      kind: "formula",
      nav: "1-qadam",
      eyebrow: "1-qadam · Gʻoya emas, muammo",
      title: "Muammo uni oʻlchash mumkin boʻladigan qilib yoziladi",
      idea: "«Oʻqituvchilar uchun agent»",
      parts: [
        { label: "Kim", value: "Matematika oʻqituvchisi" },
        { label: "Qanday vaziyatda", value: "Yozma yechimlarni qoʻlda tahlil qiladi" },
        { label: "Nimani yoʻqotadi", value: "Xatolarni qidirishga ketadigan vaqt" },
        { label: "Qancha", value: "10 ta ishdan iborat toʻplamga 40 daqiqa" },
        { label: "Qanchalik tez-tez", value: "Haftasiga 12 ta toʻplam" },
      ],
      rule: "Kim → qanday vaziyatda → nimani yoʻqotadi → qancha → qanchalik tez-tez.",
      robot: "search",
    },
    {
      kind: "points",
      nav: "1-qadam",
      eyebrow: "1-qadam · Qayerdan izlash kerak",
      title: "Solishtirish uchun 3 ta muammo kerak",
      items: [
        {
          term: "Oʻz ishingiz",
          text: "Oʻtgan hafta nimani qoʻlda qildingiz, nusxa koʻchirdingiz yoki boshqalardan keyin qayta tekshirdingiz?",
        },
        {
          term: "Tanish mutaxassis",
          text: "«Oʻtgan hafta eng koʻp vaqtni nima oldi? Bu qanday koʻrinishini koʻrsating».",
        },
        {
          term: "Kuzatish",
          text: "Bir soat yonida oʻtiring: odamlar yoʻqotishlarga koʻnikib, ular haqida gapirmay qoʻyishadi.",
        },
        {
          term: "Kasbiy chatlar",
          text: "«Qoʻlda», «yana», «qanday qilasizlar» soʻzlarini qidiring.",
        },
      ],
      rule: "Aylanma yechim bormi — oʻz Excel jadvali, makros, vazifaga qoʻyilgan stajyor? Demak, yoʻqotish haqiqiy.",
      robot: "search",
    },
    {
      kind: "scores",
      nav: "2-qadam",
      eyebrow: "2-qadam · Skrining",
      title: "Gʻoyaga xayrixohlik boʻyicha emas, belgilar boʻyicha tanlaymiz",
      criteria: [
        "Takrorlanish",
        "Narx",
        "Tuzilma",
        "Maʼlumotlar",
        "Tekshiriluvchanlik",
        "Xavfsizlik",
      ],
      total: "Jami",
      items: [
        {
          name: "Yozma yechimlarni tahlil qilish",
          scores: [2, 2, 2, 1, 2, 1],
          verdict: "10 — olamiz",
          pass: true,
        },
        { name: "Chorak hisoboti", scores: [0, 1, 2, 1, 1, 2], verdict: "7 — kam", pass: false },
        {
          name: "Yakuniy bahoni bashorat qilish",
          scores: [1, 2, 0, 0, 0, 0],
          verdict: "3 — rad",
          pass: false,
        },
      ],
      rule: "12 dan 9 balldan boshlab va «Maʼlumotlar» hamda «Xavfsizlik» boʻyicha nolsiz oʻtadi.",
      robot: "tablet",
    },
    {
      kind: "compare",
      nav: "3-qadam",
      eyebrow: "3-qadam · The Mom Test",
      title: "Gʻoya haqida emas, oʻtmish haqida soʻrang",
      labels: ["Yomon", "Yaxshi"],
      rows: [
        {
          bad: "«Yechimlarni tahlil qilish uchun SI-agentdan foydalanarmidingiz?»",
          good: "«Ishlarni oxirgi marta qanday tahlil qilganingizni aytib bering»",
        },
        {
          bad: "«Ishlarni tahlil qilish odatda koʻp vaqt oladimi?»",
          good: "«Oxirgi tahlil qancha vaqt oldi?»",
        },
        {
          bad: "«Buning uchun qancha toʻlagan boʻlardingiz?»",
          good: "«Nimani sinab koʻrdingiz? Bu qanchaga tushdi?»",
        },
      ],
      rule: "Savol oʻtmish haqida: unda «boʻlardi» kabi faraz yoʻq va gʻoyangiz tilga olinmaydi.",
      robot: "search",
    },
    {
      kind: "timeline",
      nav: "3-qadam",
      eyebrow: "3-qadam · Ssenariy",
      title: "20 daqiqalik intervyu",
      items: [
        {
          time: "0–2 daq",
          title: "Tanishuv",
          text: "«Bu ishni qanday bajarishingizni oʻrganyapman. Hech narsa sotmayman»",
        },
        {
          time: "2–10 daq",
          title: "Oxirgi holat",
          text: "«Oxirgi marta haqida aytib bering: nimadan boshlandi, qayerda toʻxtab qoldingiz?»",
        },
        {
          time: "10–15 daq",
          title: "Narx",
          text: "«Bu qancha vaqt oldi? Qanchalik tez-tez? Xato qilsangiz nima boʻladi?»",
        },
        {
          time: "15–18 daq",
          title: "Hal qilishga urinishlar",
          text: "«Nimani sinab koʻrdingiz? Nega toʻgʻri kelmadi?»",
        },
        { time: "18–20 daq", title: "Yakunlash", text: "«Yana kim bilan gaplashish kerak?»" },
      ],
      rule: "Bu ishni oʻzi bajaradiganlar bilan 3 ta intervyu kerak.",
      robot: "tablet",
    },
    {
      kind: "points",
      nav: "4-qadam",
      eyebrow: "4-qadam · Konspekt",
      title: "Faktlar taxminlardan alohida",
      items: [
        { term: "Iqtiboslar soʻzma-soʻz", text: "Qoʻshtirnoqda, xulosalar esa — alohida qatorda." },
        {
          term: "Belgili raqamlar",
          text: "«Soʻzidan» yoki «oʻlchangan»: odamlar oʻz vaqtini baholashda adashadi.",
        },
        { term: "Suhbatdan keyin darhol", text: "Tafsilotlar esingizda turganda." },
        {
          term: "Shaxsiy maʼlumotlarsiz",
          text: "Hech qanday ism va hujjat yoʻq. Misol kerak boʻlsa — anonimlashtirilganini soʻrang.",
        },
      ],
      rule: "«Ajoyib gʻoya!» → «Rahmat. Buni oxirgi marta qanday hal qilgandingiz?»",
      robot: "search",
    },
    {
      kind: "chain",
      nav: "5-qadam",
      eyebrow: "5-qadam · 5 ta «nima uchun»",
      title: "Shikoyat — bu alomat. Sababni izlaymiz",
      items: [
        { q: "Nega tahlil 40 daqiqa oladi?", a: "Har bir yechim qadamma-qadam qoʻlda oʻqiladi" },
        {
          q: "Nega qoʻlda?",
          a: "Avtotekshiruv faqat notoʻgʻri javobni koʻradi, mulohaza qayerda buzilganini emas",
        },
        {
          q: "Nega faqat javobni belgilash yetmaydi?",
          a: "Xatoning sababi muhim, kalit boʻyicha tekshiruv esa uni koʻrmaydi",
        },
        {
          q: "Nega sabab har safar qaytadan izlanadi?",
          a: "Tipik xatolar xaritasi hech qayerda yozilmagan",
        },
      ],
      end: "Ikki sabab: xatolar xaritasi yozilmagan, mulohazani tahlil qiladigan vosita esa yoʻq. Birinchisi SIsiz hal boʻladi.",
      robot: "search",
    },
    {
      kind: "quote",
      nav: "5-qadam",
      eyebrow: "5-qadam · JTBD",
      title: "Inson qanday ishni bajarmoqchi",
      template: "Qachonki [vaziyat], men [harakat]ni xohlayman, toki [natija]",
      quote:
        "«Qachonki yozma yechimlarni olsam, har bir oʻquvchining mulohazasi qayerda va nega buzilganini darhol koʻrishni xohlayman, toki oʻsha kuniyoq unga keyingi qadamni bera olay»",
      note: "JTBDda sizning yechimingiz yoʻq — faqat insonning maqsadi.",
      robot: "wave",
    },
    {
      kind: "outcomes",
      nav: "5-qadam",
      eyebrow: "5-qadam · Qaror",
      title: "Intervyudan keyin — uchta qarordan biri",
      items: [
        {
          title: "Davom etamiz",
          text: "3 kishidan kamida 2 tasi muammoni oʻzi tasvirladi, yaqinda boʻlgan holatni esladi va raqamlarni aytdi",
          tone: "go",
        },
        {
          title: "Ifodani oʻzgartiramiz",
          text: "Yoʻqotish haqiqiy, lekin boshqa qadam, boshqa rol yoki boshqa sabab ogʻriydi",
          tone: "change",
        },
        {
          title: "Voz kechamiz",
          text: "Yaqinda boʻlgan holat ham, raqamlar ham yoʻq: «noqulay, lekin chidasa boʻladi»",
          tone: "stop",
        },
      ],
      rule: "Voz kechish — yaxshi natija: kursni hech kimga kerak boʻlmagan mahsulotga sarflamaysiz.",
      robot: "trophy",
    },
    {
      kind: "tasks",
      nav: "Yakun",
      eyebrow: "Amaliyot",
      title: "Nima qilish kerak",
      groups: [
        {
          title: "Darsda · 60 daqiqa",
          items: [
            "Formula boʻyicha 3 ta muammoni yozib chiqish",
            "Ularni 6 ta mezon boʻyicha baholab, bittasini tanlash",
            "7 ta savoldan iborat ssenariy tuzib, 8 daqiqalik sinov intervyusini oʻtkazish",
            "Kamida 5 kishiga taklifnoma yuborish",
          ],
        },
        {
          title: "Uyda, 2-darsgacha",
          items: [
            "20 daqiqadan 3 ta intervyu oʻtkazib, konspektlarni toʻldirish",
            "5 ta «nima uchun» zanjirini tuzish",
            "JTBDni yozib, qaror qabul qilish",
          ],
        },
      ],
      result: "skrining jadvali, ssenariy, 3 ta konspekt, «nima uchun» zanjiri, JTBD va qaror",
      robot: "tablet",
    },
    {
      kind: "summary",
      nav: "Yakun",
      eyebrow: "Dars yakuni",
      title: "Eng muhimi",
      points: [
        "Loyiha texnologiyadan emas, aniq bir insonning yoʻqotishidan boshlanadi",
        "Muammo raqamlar bilan yoziladi — aks holda natijani tekshirib boʻlmaydi",
        "Oʻtmish haqida soʻrang, oʻz gʻoyangiz haqida esa jim turing",
        "Shikoyat — alomat: sababni izlang, baʼzan SI kerak emas",
        "Muammodan voz kechish ham natija",
      ],
      next: "2-dars — muammoni ifodalash va analoglarni tahlil qilish.",
      robot: "trophy",
    },
  ],
};
