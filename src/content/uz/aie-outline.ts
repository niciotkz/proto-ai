// The outline of Proto AI Engineering in Uzbek (the Russian original is ../aie-outline.ts):
// modules, lesson titles and goals, the checklists of the product steps and the programme.
import type { AieOutline } from "../eng-lessons";

export const aieOutline: AieOutline = {
  modules: [
    {
      title: "Prototipdan tizimga",
      lead: "Prototipdan har kuni foydalanilganda nima oʻzgaradi: talablar, modelni ishonchli chaqirish, kod sifatidagi promptlar va kontekst.",
      gate: "Talablar raqamlarda yozilgan, modelning barcha chaqiruvlari ishonchli klient orqali oʻtadi, promptlar repozitoriyda versiyalari bilan saqlanadi.",
    },
    {
      title: "Sifatni baholash",
      lead: "Agent yaxshi ishlayotganini qanday bilish mumkin: xatolar tahlili, metrikalar, LLM-hakam va CI dagi baholashlar.",
      gate: "Sifat oʻlchanadi: nosozliklar taksonomiyasi, metrikali oltin toʻplam va har bir PR dagi baholashlar.",
    },
    {
      title: "Bilim va harakat",
      lead: "RAG, agentlar va vositalar, prompt, qidiruv va qoʻshimcha oʻqitish oʻrtasida tanlov.",
      gate: "Bilim va vositalar nazorat ostida: havolali indeks, agentning huquqlari va limitlari, moslashtirish boʻyicha qaror.",
    },
    {
      title: "Ishonch",
      lead: "OWASP boʻyicha xavfsizlik, bolalarning maʼlumotlari va Qozogʻiston huquqi, konturdagi inson.",
      gate: "Mahsulotga ishonish mumkin: tahdidlar modeli, maʼlumotlar xaritasi va anonimlashtirish, tizim kartasi va oʻqituvchi nazorati.",
    },
    {
      title: "Ishlab chiqarish",
      lead: "Joylashtirish, kuzatuv, pul va tezlik, ishga tushirish va kuzatib borish.",
      gate: "Mahsulot ekspluatatsiyaga tayyor: staging va orqaga qaytarish, trassalar va ogohlantirishlar, ishga tushirish rejasi va oʻtilgan PRR.",
    },
  ],
  lessons: {
    path: {
      title: "Ishlab chiqarishga yoʻl",
      goal: "Mahsulot prototipdan nimasi bilan farq qilishini tushunish va oʻz mahsulotingizga talablarni yozish: foydalanuvchilar, yuklama, SLO, byudjet va prototip bilan boʻshliq.",
      checklist: [
        "PRODUCTION.md: mahsulotdan kim foydalanadi, ular qancha va nima qilishadi",
        "Bir oylik yuklama va byudjet: soʻrovlar, model chaqiruvlari, narx",
        "SLO: sifat, p95 kechikish, xatolar ulushi, ish birligi narxi",
        "Prototip boʻshliqlari jadvali, har bir bandning egasi va ustuvorligi bilan",
      ],
    },
    models: {
      title: "Modellar va API: ishonchli chaqiruv",
      goal: "Tokenlar va narxni hisoblashni, modeldan sxema boʻyicha javob talab qilishni va uning nosozliklaridan maʼlumotlarni yoʻqotmasdan oʻtishni oʻrganish.",
      checklist: [
        "Modelning barcha chaqiruvlari bitta klient-modul orqali oʻtadi",
        "429, 5xx va taymautlar uchun taymaut va oʻsib boruvchi pauza bilan takrorlar",
        "Model javobi sxema boʻyicha tekshiriladi, format xatosi oʻqituvchiga yetib bormaydi",
        "Model nomi va narxlar konfigda, har bir chaqiruvning tokenlari yoziladi",
      ],
    },
    context: {
      title: "Kod sifatidagi promptlar va kontekst",
      goal: "Model kontekstini ongli ravishda yigʻish: versiyali shablonlar, token byudjeti va kesh hisobiga arzonroq boʻladigan tartib.",
      checklist: [
        "Promptlar repozitoriyda nomida versiyasi bor alohida fayllar sifatida saqlanadi",
        "Promptlarning oʻzgarishlar jurnali bor: nima va nima uchun oʻzgartirildi",
        "Test har bir promptni misolda render qiladi va yetishmagan oʻzgaruvchida yiqiladi",
        "Kontekstning doimiy qismi birinchi turadi, kontekst byudjeti yozilgan",
      ],
    },
    errors: {
      title: "Xatolar tahlili: maʼlumotlarga qaraymiz",
      goal: "Mahsulotingiz aslida qanday xato qilishini topish: trassalarni yigʻish, ularni belgilash va ustuvorliklari bor nosozliklar taksonomiyasini qurish.",
      checklist: [
        "Kamida 50 ta trassa yigʻildi: ishtirokchilarning roziligi bilan va shaxsiy maʼlumotlarsiz",
        "Har bir trassaning ochiq kodlash qaydi bor",
        "ERRORS.md: nosozlik toifalari va ularning chastotasi",
        "Uchta asosiy nosozlik boʻyicha qaror qabul qilindi: prompt, qidiruv, tekshiruv yoki «qabul qilamiz»",
      ],
    },
    metrics: {
      title: "Metrikalar va avtomatik tekshiruvlar",
      goal: "Nosozliklarni oʻlchanadigan tekshiruvlarga aylantirish: kod bilan, etalon boʻyicha va inson bilan solishtirilgan LLM-hakam bilan.",
      checklist: [
        "Oltin toʻplam: oʻqituvchi belgilagan kamida 50 ta ish",
        "Kod bilan tekshiruvlar: javob formati, qadam raqamlari, majburiy maydonlar",
        "Xato qidirishning precision va recall qiymatlari xatolik chegarasi bilan hisoblangan",
        "Bitta mezon boʻyicha LLM-hakam inson bilan solishtirilgan: TPR va TNR yozilgan",
      ],
    },
    evals: {
      title: "Baholash orqali ishlab chiqish",
      goal: "Prompt, model yoki koddagi hech bir oʻzgarish baholashlarni ishga tushirmasdan va misollar boʻyicha solishtirmasdan ishlab chiqarishga ketmasligiga erishish.",
      checklist: [
        "Baholash toʻplami bitta buyruq bilan ishga tushadi",
        "CI har bir PR da baholashlarni ishga tushiradi",
        "Metrika chegaralari konfigda, muhim misollardagi regressiya birlashtirishni bloklaydi",
        "Model yoki promptni almashtirish «oldin — keyin» hisoboti bilan birga boradi",
      ],
    },
    rag: {
      title: "RAG: manbalarga asoslangan javoblar",
      goal: "Agentga modelda yoʻq bilimlarni ulash va qidiruv kerakli narsani topayotganini oʻlchash.",
      checklist: [
        "Bilim manbalari roʻyxati egasi va yangilanish chastotasi bilan",
        "Indeks yigʻilgan, fragment hajmi va ustma-ustlik yozilgan",
        "Javob fragmentlarga havola qiladi, manba boʻlmasa esa agent halol rad etadi",
        "Toʻgʻri fragmentlari bor 20+ soʻrov: hit rate va MRR hisoblangan",
      ],
    },
    agents: {
      title: "Agentlar va vositalar",
      goal: "Agent qayerda kerakligini, qayerda esa workflow yetarli ekanini hal qilish va vositalarga sxemalar, huquqlar va limitlar berish.",
      checklist: [
        "Har bir vositaning nomi, tavsifi va parametrlar sxemasi bor",
        "Huquqlar jadvali: qaysi harakatlar oʻqituvchi tasdigʻini kutadi",
        "Qadamlar va byudjet limitlari, toʻxtash shartlari",
        "Agentning har bir ishga tushirilishi trassasi saqlanadi",
      ],
    },
    adapt: {
      title: "Modelni moslashtirish: prompt, RAG yoki qoʻshimcha oʻqitish",
      goal: "Modelni yaxshilash usulini raqamlar boʻyicha tanlash va baholash halol qolishi uchun maʼlumotlarni tayyorlash.",
      checklist: [
        "Qarorli yozma qayd: prompt, RAG, qoʻshimcha oʻqitish yoki kichikroq model — hisob-kitob bilan",
        "Maʼlumotlar reyestri: manba, rozilik, litsenziya",
        "Baholash toʻplami oʻqitish uchun maʼlumotlardan ajratilgan, boʻlish — oʻquvchilar boʻyicha",
        "Agar qoʻshimcha oʻqitsangiz — dataset kartasi va oʻsha baholashlarda bazaviy model bilan solishtirish",
      ],
    },
    security: {
      title: "LLM ilovalari xavfsizligi",
      goal: "LLM uchun OWASP Top 10 boʻyicha mahsulotingizga qanday hujum qilish mumkinligini topish va asosiy teshiklarni yopish.",
      checklist: [
        "Tahdidlar modeli: qadriyatlar, kirish nuqtalari va choralari bilan OWASP xavflari",
        "Baholash toʻplamida 10+ prompt injection testi, shu jumladan ish matni orqali",
        "Model javobi koʻrsatishdan va vositalarni chaqirishdan oldin ekranlanadi va tekshiriladi",
        "Foydalanuvchi va maktab uchun soʻrovlar, tokenlar va byudjet limitlari",
      ],
    },
    privacy: {
      title: "Bolalarning maʼlumotlari va Qozogʻiston huquqi",
      goal: "Oʻquvchilarning maʼlumotlari bilan qonuniy ishlash: maʼlumotlarning minimumi, rozilik, anonimlashtirish, Qozogʻistonda saqlash va SI ni belgilash.",
      checklist: [
        "Maʼlumotlar xaritasi: maydonlar, maqsad, saqlash joyi, kirish huquqi, muddat",
        "Qonuniy vakillarning roziligi va SI ishlayotgani haqida bildirishnoma",
        "Modelning har bir chaqiruvidan oldin anonimlashtirish, shaxsiy maʼlumotlarsiz loglar",
        "SI toʻgʻrisidagi qonun va shaxsga doir maʼlumotlar toʻgʻrisidagi qonun boʻyicha yuridik qayd yurist tomonidan tekshirilgan",
      ],
    },
    oversight: {
      title: "Konturdagi inson",
      goal: "Mahsulotni qaror oʻqituvchida qoladigan va sifat oʻquvchilarning barcha guruhlari uchun bir xil boʻladigan qilib loyihalash.",
      checklist: [
        "Oʻqituvchi har bir tavsiyani oʻquvchi koʻrishidan oldin tasdiqlaydi",
        "SI yaratgan hamma narsa oʻqituvchi, oʻquvchi va ota-onalar uchun belgilangan",
        "Guruhlar boʻyicha sifat (til, sinf) oʻlchangan, boʻshliq chegarasi va reja bor",
        "Tizim kartasi: maqsad, foydalanuvchilar, cheklovlar, metrikalar, nazorat",
      ],
    },
    deploy: {
      title: "Arxitektura va joylashtirish",
      goal: "Prototipni staging, koddan tashqaridagi sirlar, zaxira model va tekshirilgan orqaga qaytarish bilan servisga aylantirish.",
      checklist: [
        "Arxitektura sxemasi: komponentlar, maʼlumotlar oqimlari, shaxsiy maʼlumotlar qayerda turadi",
        "Staging va production, sirlar faqat muhit oʻzgaruvchilarida",
        "Zaxira model yoki tushunarli xabar, taymautlar va saqlagich",
        "Darvoza sifatida baholashlar bilan joylashtirish va tekshirilgan orqaga qaytarish",
      ],
    },
    observe: {
      title: "Kuzatuv, narx va tezlik",
      goal: "Ishlab chiqarishda nima boʻlayotganini koʻrish: trassalar, p95, xatolar byudjeti va har bir toʻplam narxi.",
      checklist: [
        "Modelning har bir chaqiruvi trassalanadi: model, tokenlar, vaqt, narx — shaxsiy maʼlumotlarsiz",
        "Panel: p50 va p95, xatolar ulushi, toʻplam narxi, sifat signallari",
        "Xatolar byudjeti bilan SLO va uchta ogohlantirish: kechikish, xatolar, xarajatlarning keskin oʻsishi",
        "Bitta optimallashtirish baholashlar bilan birga oldin va keyin oʻlchangan",
      ],
    },
    launch: {
      title: "Ishga tushirish va ekspluatatsiya",
      goal: "Mahsulotni bosqichma-bosqich chiqarish, intsidentlarga javob berish tartibini kelishib olish va Production Readiness Review dan oʻtish.",
      checklist: [
        "Ishga tushirish rejasi: kanareyka chiqarish qadamlari va orqaga qaytarish mezonlari",
        "Intsidentlar reglamenti: darajalar, kontaktlar, qoʻlda rejimga oʻtish",
        "Oʻqituvchilar uchun fikr-mulohaza kanali va onlayn metrikalarni haftalik tahlil qilish",
        "PRR dan oʻtildi: demo, xatolik chegarasi koʻrsatilgan metrikalar, xavflar va himoya",
      ],
    },
  },
  outcomes: [
    "Ishlab chiqarishdagi SI-mahsulotga talablarni tavsiflash: yuklama, SLO, byudjet va prototip bilan boʻshliq.",
    "Modellarni ishonchli chaqirish: javob sxemasi, takrorlar, model tanlash, kod sifatidagi promptlar va kontekst.",
    "Sifatni oʻlchash: xatolar tahlili, metrikalar, inson bilan solishtirilgan LLM-hakam va CI dagi baholashlar.",
    "RAG va vositali agentlarni qurish, prompt, qidiruv va qoʻshimcha oʻqitish orasidan tanlash.",
    "Mahsulot va maʼlumotlarni himoya qilish: LLM uchun OWASP Top 10, Qozogʻiston huquqi, konturdagi inson.",
    "Joylashtirish va kuzatib borish: staging va orqaga qaytarish, trassalar, p95 va narx, kanareyka ishga tushirish va PRR.",
  ],
  checkpoints: {
    rk1: "1–7-darslar: talablar va modelning ishonchli klienti, repozitoriydagi promptlar, oltin toʻplam, CI dagi baholashlar va RAG indeksi.",
    rk2: "8–15-darslar: agentlar va vositalar, xavfsizlik va maʼlumotlar, konturdagi inson, joylashtirish, kuzatuv va ishga tushirish.",
    exam: "Production Readiness Review himoyasi: real ssenariydagi mahsulot demosi, xatolik chegarasi koʻrsatilgan metrikalar, xavflar va komissiyaga javoblar.",
  },
};
