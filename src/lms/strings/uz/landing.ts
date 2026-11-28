import type { LandingStrings } from "../landing";

export const landing: LandingStrings = {
  eyebrow: "Proto AI · SI bilan loyihaviy taʼlim",
  heroStruck: "nazariyadan amaliyotga",
  heroTitle: ["Kasbiy muammodan innovatsion ", "prototipgacha", ""],
  notebook: {
    examples: "Yechimlar tahlili namunalari",
    work: "Sinf ishi",
    agent: "Oʻqituvchining SI-agenti",
    reading: "Mulohazani oʻqimoqda…",
    done: "Tahlil tayyor",
    error: "Xato",
    cause: "Sabab",
    next: "Keyingi qadam",
    draft: "Oʻqituvchi uchun qoralama: qarorni inson qabul qiladi.",
    caption:
      "Bu kursning uzluksiz oʻquv keysi, misol koʻrgazmalilik uchun koʻrsatilgan. Darslarda siz bunday agentni qadamma-qadam quriysiz, keyin esa oʻz kasbingiz uchun oʻzingiznikini.",
    cases: [
      {
        grade: "7-sinf",
        topic: "tenglama",
        task: "Tenglamani yeching:",
        error: "2-qadam: −7 ishorasi oʻzgartirilmasdan oʻngga oʻtkazilgan. 9 + 7 boʻlishi kerak.",
        cause:
          "Oʻquvchi 5x ni ishorasini oʻzgartirib oʻtkazgan, sonni esa yoʻq. Uning uchun hadni oʻtkazish — tenglamaning ikkala qismi ustidagi bitta amal emas, balki usul.",
        next: "2x − 5 = 7 ni ikkala qism ustidagi amalni yozib yechish: chapda ham, oʻngda ham +5. Keyin xuddi shu tenglamani hadni oʻtkazish bilan yechish.",
      },
      {
        grade: "8-sinf",
        topic: "ildizlar",
        task: "Tenglamani yeching:",
        error:
          "1-qadam: faqat musbat ildiz olingan. x − 1 = −3 va u bilan birga x = −2 yoʻqotilgan.",
        cause:
          "Oʻquvchi √9 = 3 ni «qaysi sonlarning kvadrati 9 ga teng» degan savol bilan adashtiradi. Shuning uchun ikkita javob bor joyda bittasini kutadi.",
        next: "x = −2 ni dastlabki tenglamaga qoʻyib, uning toʻgʻriligiga ishonch hosil qilish. Keyin (x + 2)² = 25 ni yechib, ikkala ildizni tekshirish.",
      },
      {
        grade: "9-sinf",
        topic: "progressiya",
        task: "Beshinchi hadni toping:",
        error: "2-qadam: 4 ta oʻrniga 5 ta qadam olingan. 2 + 4 · 3 = 14 boʻlishi kerak.",
        cause:
          "Hadning tartib raqami qadamlar soni deb olingan. Birinchi haddan beshinchigacha atigi 4 qadam bor: birinchisi allaqachon oʻz joyida.",
        next: "Dastlabki beshta hadni qatorga yozib, ular orasidagi qadamlarni sanash. Keyin oʻninchi hadni yozib chiqmasdan topib, formula bilan tekshirish.",
      },
    ],
  },
  proof: {
    given: "Berilgan:",
    givenText: "Kasbingizdagi jonli muammo",
    find: "Topish kerak:",
    findText: "Uni hal qiladigan va yangilikka ega oʻz prototipingiz",
    solution: "Yechim:",
    answer: "Javob:",
    answerText: "Prototip — mahsulot asosi",
    hours: (n) => `${n} soat`,
  },
  ctaHand: "Navbat sizda",
  skip: "Mazmunga oʻtish",
  motion: { pause: "Namoyishni toʻxtatish", play: "Namoyishni davom ettirish" },
  primary: "Oʻqishni boshlash",
  primaryAuthed: "Kabinetga oʻtish",
  secondary: "Dasturni koʻrish",
  demo: "Demoga kirish",
  stats: {
    modules: "modul",
    lessons: "dars",
    hours: "akademik soat",
    terms: "glossariydagi atama",
  },
  methodEyebrow: "Teskari usul",
  methodTitle: "Nazariyadan amaliyotga emas, jonli muammodan prototipga",
  methodText: "Har bir modul mahsulotingizning bir qismiga aylanadigan artefakt bilan yakunlanadi.",
  heroLead:
    "Proto AI oʻz kasbida jonli muammoni topishni va uni SI yordamida hal qilishni oʻrgatadi. Gumanitar yoʻnalishlar bir kurs davomida prototipgacha boradi, texnik yoʻnalishlar esa toʻrt yillik taʼlim davomida prototipni ishlab chiqarishga yetkazadi.",
  heroNext: "texnik yoʻnalishlar esa 4 yilda ishlab chiqarishgacha yetkazadi",
  methodTag: "Gumanitar yoʻnalishlar uchun dastur",
  programs: {
    nav: "Dasturlar",
    eyebrow: "Ikki dastur",
    title: "Bitta usul — ikki yoʻnalish",
    lead: "Hammaning boshlanishi bir xil: kasbdagi jonli muammo va uni hal qiladigan prototip. Keyingi yoʻl mutaxassislikka bogʻliq.",
    items: [
      {
        tag: "Gumanitar va pedagogik yoʻnalishlar",
        name: "Proto AI kursi",
        duration: "5 modul · 36 soat",
        title: "Kasbiy muammodan innovatsion prototipgacha",
        text: "Talaba oʻz kasbida muammo topadi, dasturlashni bilmasdan SI-agent bilan prototip yigʻadi, uni odamlarda sinab koʻradi va himoya, maqola yoki startapga tayyorlaydi.",
        points: [
          "Kodni agent yozadi, talaba vazifa qoʻyadi va natijani tekshiradi",
          "Real odamlarda aprobatsiya va yangilikni tekshirish",
          "Yakunda — himoya, maqola yoki startap",
        ],
        result: "Yangiligi isbotlangan prototip",
        cta: "Kurs dasturi",
      },
      {
        tag: "Texnik yoʻnalishlar",
        name: "Proto AI Engineering",
        duration: "4 yil · 1-kursdan diplomgacha",
        title: "Prototipdan ishlab chiqarishgacha",
        text: "Prototip birinchi kursda paydo boʻladi, har bir keyingi fan — algoritmlar, maʼlumotlar bazalari, arxitektura, xavfsizlik, DevOps — alohida laboratoriya ishini emas, aynan shu mahsulotni rivojlantiradi.",
        points: [
          "Tarqoq laboratoriya ishlari oʻrniga bitta mahsulot",
          "Har yili — reliz va foydalanuvchilarda sinov",
          "Diplom loyihasi — ishlab chiqarishdagi mahsulot",
        ],
        result: "Bitiruvga qadar ishlab chiqarishdagi mahsulot",
        cta: "4 yillik dastur",
      },
    ],
  },
  path: {
    nav: "4 yil",
    eyebrow: "Texnik yoʻnalishlar · Proto AI Engineering · 4 yil",
    title: "Butun oʻqish uchun bitta mahsulot",
    lead: "Birinchi kursda talaba prototip yaratadi. Keyingi uch yil davomida har bir fan — algoritmlar va maʼlumotlar bazalaridan marketing va huquqqacha — unga yangi qatlam qoʻshadi. Bitiruvga kelib bu odamlar foydalanadigan, ishlab chiqarishdagi mahsulotga aylanadi.",
    principles: [
      "Tarqoq laboratoriya ishlari oʻrniga bitta mahsulot",
      "Har bir fan mahsulotga oʻz qatlamini qoʻshadi",
      "Har yil reliz va foydalanuvchilarda sinov bilan yakunlanadi",
    ],
    stages: [
      {
        mark: "I bosqich",
        years: "1-kurs",
        title: "Kasbiy muammodan innovatsion prototipgacha",
        text: "Proto AI usuli muhandislik materialida: talaba muammo topadi, oʻz repozitoriysida SI dasturlash agenti bilan birga prototip yozadi va uni birinchi foydalanuvchilarda sinaydi.",
        result: "Repozitoriydagi ishlaydigan prototip",
        link: "Proto AI usuli",
      },
      {
        mark: "II bosqich",
        years: "2–4-kurslar",
        title: "Prototipdan ishlab chiqarishgacha",
        text: "Algoritmlar, maʼlumotlar bazalari, arxitektura, testlash, xavfsizlik va DevOps alohida laboratoriya ishlari sifatida emas, balki aynan shu mahsulotni rivojlantiradi: har bir fan unga oʻz qatlamini qoʻshadi.",
        result: "Ishlab chiqarishdagi mahsulot va diplom loyihasi himoyasi",
        link: "4 yillik dastur",
      },
    ],
    layers: "Qatlamlar",
    artifact: "Artefakt",
    gate: "Nazorat nuqtasi",
    years: [
      {
        year: "1-kurs",
        level: "Prototip",
        layers: [
          "Proto AI: muammodan prototipga",
          "Python va AKT: Git, Linux, SI-agent",
          "Matematika, tillar va sotsiologiya",
        ],
        artifact:
          "Muammo pasporti va birinchi foydalanuvchilarda sinalgan, repozitoriydagi prototip",
        gate: "Prototiplar demo-kuni",
      },
      {
        year: "2-kurs",
        level: "MVP",
        layers: [
          "Algoritmlar va maʼlumotlar bazalari",
          "Veb: interfeyslar va API",
          "UX-dizayn va dasturiy injiniring",
          "Huquq va iqtisodiyot asoslari",
        ],
        artifact:
          "Maʼlumotlar bazasi, API va avtotestlarga ega MVP, stagingdagi birinchi foydalanuvchilar",
        gate: "Kod-review va foydalanuvchilar bilan pilot",
      },
      {
        year: "3-kurs",
        level: "Beta",
        layers: [
          "Mashinali oʻqitish va LLM",
          "Arxitektura, DevOps va testlash",
          "Axborot xavfsizligi",
          "Mahsulot va marketing",
        ],
        artifact: "CI/CD, monitoring, xavfsizlik auditi va model sifati metrikalariga ega beta",
        gate: "Yuklama testi va xavfsizlik auditi",
      },
      {
        year: "4-kurs",
        level: "Ishlab chiqarish",
        layers: [
          "SRE va MLOps",
          "Huquq: shaxsiy maʼlumotlar va SI",
          "Moliya va tijoratlashtirish",
          "Diplomoldi amaliyot",
        ],
        artifact:
          "Ishlab chiqarishdagi mahsulot: SLA, monitoring, hujjatlar, real foydalanuvchilar",
        gate: "Diplom loyihasi himoyasi",
      },
    ],
    note: "Qozogʻiston davlat taʼlim standartlari (GOSO) diplom ishi oʻrniga amalga oshiriladigan loyihani himoya qilishga ruxsat beradi; aniq formatni oliy taʼlim muassasasi tasdiqlaydi. Foydalanuvchilarning real shaxsiy maʼlumotlari Qozogʻistondagi serverda saqlanadi.",
  },
  featuresEyebrow: "Platforma",
  featuresTitle: "Kursga kerak boʻlgan hamma narsa bir joyda",
  features: {
    tracks: [
      "Toʻrtta trek",
      "Ilmiy, startap, oʻqituvchilar treki va toʻliq kurs: har birining oʻz yoʻnalishi va oʻz sertifikati bor.",
    ],
    assignments: [
      "Tekshiriladigan topshiriqlar",
      "Ishlarni topshirish, dars nazorat roʻyxati, kurs jadvali boʻyicha ballar va tuzatishlar tarixi.",
    ],
    qr: [
      "QR orqali davomat",
      "Ekrandagi kod har 20 soniyada oʻzgaradi: faqat auditoriyadan turib belgilanish mumkin.",
    ],
    progress: [
      "Oʻsish va qiziqish",
      "Tajriba, darajalar, kunlar seriyalari, yutuqlar va guruh reytingi.",
    ],
    simulator: [
      "LLM simulyatori",
      "Chat va modelning ichki tuzilishi: tokenlar, oyna, ehtimolliklar va temperatura.",
    ],
    faculty: [
      "Oʻqituvchi kabineti",
      "Jadval, baholar jurnali, guruh tahlili va xavf zonasidagi talabalar.",
    ],
  },
  qrEyebrow: "Davomat",
  qrTitle: "3 soniyada belgilanish, qogʻoz jurnallarsiz",
  qrSteps: [
    [
      "Oʻqituvchi mashgʻulotni ochadi",
      "Proyektorda QR-kod paydo boʻladi, u har 20 soniyada yangilanadi.",
    ],
    ["Talaba telefon kamerasini qaratadi", "Havola oʻzi ochiladi, belgi bir teginishda qoʻyiladi."],
    [
      "Jurnal oʻzi toʻldiriladi",
      "Kechikishlar, qoldirishlar va birovning telefonidan belgilanishga urinishlar darhol koʻrinadi.",
    ],
  ],
  qrDemoChecked: "Belgilandi",
  tracksEyebrow: "Treklar",
  tracksTitle: "Oʻz yoʻnalishingizni tanlang",
  rolesEyebrow: "Kim uchun",
  rolesTitle: "Bitta platforma, uchta rol",
  roles: {
    student: [
      "Talabaga",
      "Darsdan darsga aniq yoʻl, topshiriqlar, fikr-mulohazalar, reyting va sertifikat.",
    ],
    faculty: [
      "Oʻqituvchiga",
      "Kursni tinglovchi sifatida oʻting va oʻz guruhlaringizni olib boring: mashgʻulotlar, tekshiruv, tahlil.",
    ],
    admin: [
      "Administratorga",
      "Foydalanuvchilar, rollar, roʻyxatdan oʻtish kodlari, statistika va harakatlar jurnali.",
    ],
  },
  ctaTitle: "Kasbingizdagi ogʻriqli muammodan boshlang",
  ctaText:
    "Birinchi dars ikki akademik soat davom etadi. Natija — keyingi qadamlar uchun asos boʻladigan muammo pasporti.",
  footer: "«SI-agent bilan loyiha» kursi · 5 modul · 36 soat · 5 tilda",
};
