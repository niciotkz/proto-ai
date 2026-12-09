import type { RoadmapContent } from "@/lib/roadmap-plan";

export const roadmap: RoadmapContent = {
  example: {
    name: "Oʻqituvchining SI-agenti",
    description:
      "Matematika oʻqituvchisi uchun agent: oʻquvchining mulohazasidagi xatoni topadi, uning sababini tushuntiradi va keyingi oʻquv qadamini taklif qiladi. Oʻqituvchi tavsiyani tekshiradi va qaror qabul qiladi. Proto AI dan keyin ishlaydigan prototip bor va 12 ishtirokchi bilan aprobatsiya oʻtkazilgan.",
    audience: "Matematika oʻqituvchilari va 7–9-sinf oʻquvchilari",
    sector: "education",
    disciplines: "",
  },
  semesters: [
    {
      title: "Poydevor",
      outcome: "Prototip oʻlchanadigan foydaga ega tushunarli Python-loyihaga aylandi",
      disciplines: [
        {
          category: "engineering",
          discipline: "Python va algoritmlar",
          topic: "Oʻzgaruvchilar, funksiyalar, kolleksiyalar, istisnolar, testlar, Git",
          application:
            "Prototipning asosiy ssenariysini Pythonga koʻchiring. Kiritish, qayta ishlash va natijani ajrating, xatolarni qayta ishlashni qoʻshing.",
          artifact: "Python-paketi va testlari bor repozitoriy",
          checks: [
            "Yangi ishtirokchi loyihani README boʻyicha ishga tushiradi",
            "Testlar oddiy, boʻsh va xato kiritishni tekshiradi",
            "Gitda maxfiy kalitlar va shaxsiy maʼlumotlar yoʻq",
          ],
        },
        {
          category: "engineering",
          discipline: "Matematika va statistika",
          topic: "Vektorlar, ehtimollik, tanlanma, ishonch oraliqlari",
          application:
            "Prototip foydasini oʻlchanadigan gipotezaga aylantiring. Bir xil vazifalarda mahsulot bilan va mahsulotsiz ishni solishtiring.",
          artifact: "Bazaviy metrika va oʻlchash protokoli",
          checks: [
            "Metrikaning taʼrifi va oʻlchov birligi bor",
            "Tanlanma hajmi va noaniqlik koʻrsatilgan",
            "Korrelyatsiya sababiyat deb eʼlon qilinmagan",
          ],
        },
        {
          category: "product",
          discipline: "Dizayn va foydalanuvchini tadqiq qilish",
          topic: "CustDev, foydalanuvchi yoʻli, foydalanish imkoniyati, UX",
          application:
            "Auditoriya vakillari bilan intervyu oʻtkazing. Muammodan mahsulotning tekshirilgan natijasigacha boʻlgan yoʻlni kuzatib boring.",
          artifact: "Ssenariy xaritasi va interaktiv maket",
          checks: [
            "Intervyular muammoni taklif qilingan yechimdan ajratadi",
            "Asosiy ssenariy klaviatura orqali ishlaydi",
            "Foydalanuvchi agent natijasini tuzata oladi",
          ],
        },
        {
          category: "responsibility",
          discipline: "Etika va tanqidiy fikrlash",
          topic: "Avtomatlashtirish chegaralari, rozilik, tarafkashlik",
          application:
            "Mahsulot mustaqil hal qilmasligi kerak boʻlgan narsalarni tavsiflang. Inson nazoratini va SIdan voz kechish imkoniyatini saqlang.",
          artifact: "Xavflar xaritasi va ishtirok qoidalari",
          checks: [
            "Ishtirokchi SI ishlatilayotganini tushunadi",
            "Xatoga eʼtiroz bildirish va uni tuzatish mumkin",
            "Avtomatik tavsiyasiz ssenariy bor",
          ],
        },
      ],
    },
    {
      title: "Ishlaydigan MVP",
      outcome: "Mahsulot maʼlumotlarni saqlaydi, APIga ega va tadqiqotga tayyor",
      disciplines: [
        {
          category: "engineering",
          discipline: "Maʼlumotlar bazalari va SQL",
          topic: "Maʼlumotlar sxemasi, SQL, migratsiyalar, kirish huquqlari",
          application:
            "Mahsulotda kirish maʼlumotlari, natijalar va tuzatishlarni saqlashni loyihalang. Foydalanuvchi shaxsini tahlil uchun materialdan ajrating.",
          artifact: "Migratsiyalar va maydonlar lugʻati bor maʼlumotlar bazasi",
          checks: [
            "Foydalanuvchi huquqlari uning oʻz maʼlumotlari bilan cheklangan",
            "Maʼlumotlarni oʻchirish tekshirilgan",
            "Zaxira nusxa va tiklashni tekshirish bor",
          ],
        },
        {
          category: "engineering",
          discipline: "Veb-ishlab chiqish va API",
          topic: "HTTP, FastAPI, validatsiya, interfeys, avtorizatsiya",
          application:
            "Python mantiqini prototip interfeysi bilan API orqali bogʻlang. Kutish, rad etish va natijani tuzatish holatlarini koʻrsating.",
          artifact: "Interfeysi va hujjatlashtirilgan APIga ega MVP",
          checks: [
            "Notoʻgʻri kiritish qayta ishlashga oʻtmaydi",
            "Boshqalarning natijalari ochiq emas",
            "Xizmat xatosi foydalanuvchi ishini yoʻqotmaydi",
          ],
        },
        {
          category: "research",
          discipline: "Tadqiqot metodologiyasi",
          topic: "Gipotezalar, adabiyotlar sharhi, eksperiment dizayni",
          application:
            "Mahsulot analoglari va ilmiy ishlarni toping. Aprobatsiyada aynan nima tekshirilishini va yechim nimasi bilan farq qilishini qayd eting.",
          artifact: "Analoglar sharhi va tadqiqot rejasi",
          checks: [
            "Har bir manbaning tekshiriladigan havolasi bor",
            "Muvaffaqiyat mezonlari eksperimentdan oldin yozilgan",
            "Cheklovlar va muqobil tushuntirish bor",
          ],
        },
        {
          category: "responsibility",
          discipline: "Huquq va maʼlumotlarni himoya qilish",
          topic: "Rozilik, maʼlumotlarni minimallashtirish, litsenziyalar, saqlash",
          application:
            "Materiallar va bogʻliqliklarga boʻlgan huquqlarni tekshiring. Shaxsiy maʼlumotlarni qayta ishlashning qonuniy asosini va saqlanadigan joyini belgilang.",
          artifact: "Maʼlumotlar reyestri va litsenziya auditi",
          checks: [
            "Maʼlumotlar faqat tavsiflangan maqsad uchun yigʻiladi",
            "Saqlash muddati va oʻchirish tartibi belgilangan",
            "Qozogʻiston uchun shaxsiy maʼlumotlarni saqlash talablari hisobga olingan",
          ],
        },
      ],
    },
    {
      title: "Intellekt",
      outcome: "Model maʼlumotlarda tekshirildi, auditoriya va qiymat topildi",
      disciplines: [
        {
          category: "engineering",
          discipline: "Mashinali oʻqitish",
          topic: "Maʼlumotlarni boʻlish, baseline, tasniflash, baholash",
          application:
            "Mahsulotning bitta vazifasi uchun oddiy model quring. Uni qoidalar va joriy agent bilan alohida qoldirilgan tanlanmada solishtiring.",
          artifact: "ML-model va takrorlanadigan hisobot",
          checks: [
            "Oʻqitish va baholash oʻrtasida maʼlumotlar sizib chiqmaydi",
            "Baseline, metrikalar va xatolar tahlili bor",
            "Maʼlumotlar va model versiyasi qayd etilgan",
          ],
        },
        {
          category: "engineering",
          discipline: "Neyron tarmoqlar va LLM",
          topic: "Attention, tokenizatsiya, promptlar, structured output",
          application:
            "Prototipning SI qismiga bir nechta yondashuvni solishtiring. Modelning mashhurligiga emas, sifati, kechikishi va narxiga qarab tanlang.",
          artifact: "Modellarni solishtirish va javob kontrakti",
          checks: [
            "Javob tuzilma tekshiruvidan oʻtadi",
            "Bitta ssenariyning narxi va vaqti koʻrsatilgan",
            "Noaniqlik ishonchli matn bilan niqoblanmaydi",
          ],
        },
        {
          category: "product",
          discipline: "Marketing va pozitsiyalash",
          topic: "Segmentlar, qiymat taklifi, kanallar, CustDev",
          application:
            "Auditoriyaning birinchi tor segmentini tanlang. Odamlar qanday natija uchun mahsulotdan foydalanishga va pul toʻlashga tayyor ekanini tekshiring.",
          artifact: "Pozitsiyalash va jalb qilish eksperimenti",
          checks: [
            "Aniq segment, muammo va muqobil bor",
            "Vaʼdalar oʻlchovlar bilan tasdiqlangan",
            "Jalb qilish narxi va konversiya yozib olingan",
          ],
        },
        {
          category: "research",
          discipline: "Amaliy fan sohasi",
          topic: "Ekspert mezonlari, validlik, kasbiy kontekst",
          application:
            "Fan sohasidagi ekspertdan mahsulot tavsiyalarini tekshirishni soʻrang. Uning mezonlarini baholash rubrikasiga aylantiring.",
          artifact: "Ekspert rubrikasi va etalonlar toʻplami",
          checks: [
            "Rubrika bir nechta misolda tekshirilgan",
            "Bahsli holatlar va ekspertlar kelishmovchiligi bor",
            "Fan boʻyicha toʻgʻrilik javob uslubidan ajratilgan",
          ],
          domain: true,
        },
      ],
    },
    {
      title: "Isbotlangan sifat",
      outcome: "Ishonchli agent, takrorlanadigan aprobatsiya va tahdidlardan himoya",
      disciplines: [
        {
          category: "engineering",
          discipline: "RAG va intellektual agentlar",
          topic: "Qidiruv, embeddings, iqtibos keltirish, vositalar",
          application:
            "Mahsulotga tekshirilgan bilimlar bazasini ulang. Agent faqat ruxsat etilgan vositalardan foydalanadi va manbalarni koʻrsatadi.",
          artifact: "RAG-pipeline va boshqariladigan agent",
          checks: [
            "Manbalarni ochib tekshirish mumkin",
            "Dalil boʻlmasa, agent javob berishdan bosh tortadi",
            "Hujjatlardagi inyeksiyalar kirish qoidalarini oʻzgartirmaydi",
          ],
        },
        {
          category: "engineering",
          discipline: "Sifat muhandisligi",
          topic: "Oltin toʻplam (golden set), regressiyalar, yuklama, kuzatuvchanlik",
          application:
            "Real va murakkab holatlar toʻplamini yigʻing. Prototipdagi har qanday oʻzgarish avval avtomatik tekshiruvlardan oʻtadi.",
          artifact: "Baholash toʻplami va CI-tekshiruvlar",
          checks: [
            "Oltin toʻplam modelni sozlash uchun ishlatilmaydi",
            "Regressiya chiqarishni toʻxtatadi",
            "Sifat, kechikish va narx birga kuzatiladi",
          ],
        },
        {
          category: "research",
          discipline: "Ilmiy kommunikatsiya",
          topic: "Aprobatsiya, takrorlanuvchanlik, maqola, vizualizatsiya",
          application:
            "Mahsulot aprobatsiyasini oldindan yozilgan protokol boʻyicha oʻtkazing. Boshqa tadqiqotchi takrorlay oladigan hisobot tayyorlang.",
          artifact: "Aprobatsiya hisoboti va maqola qoralamasi",
          checks: [
            "Maʼlumotlar anonimlashtirilgan, rozilik olingan",
            "Salbiy natijalar va cheklovlar koʻrsatilgan",
            "Xulosalar toʻplangan dalillardan kengroq emas",
          ],
        },
        {
          category: "responsibility",
          discipline: "SI xavfsizligi",
          topic: "Threat model, prompt injection, abuse cases, audit",
          application:
            "Zararli kiritish va model nosozligida mahsulot oʻzini qanday tutishini tekshiring. Vositalar huquqlari va agent harakatlarini cheklang.",
          artifact: "Tahdidlar modeli va red-team protokoli",
          checks: [
            "Avtomatik xavfli harakatlar yoʻq",
            "Maxfiy maʼlumotlar loglarga tushmaydi",
            "Har bir jiddiy xavfning himoyasi va masʼuli bor",
          ],
        },
      ],
    },
    {
      title: "Haqiqiy joriy etish",
      outcome: "Mahsulot hamkorda ishlaydi, iqtisodiyot va chiqarish tekshirilgan",
      disciplines: [
        {
          category: "engineering",
          discipline: "DevOps va bulutli infratuzilma",
          topic: "Konteynerlar, CI/CD, staging, monitoring, rollback",
          application:
            "Mahsulotni test muhitida joylashtiring va chiqarishni avtomatlashtiring. Muvaffaqiyatsiz yangilanishdan keyin tiklanishni tekshiring.",
          artifact: "Staging, pipeline va orqaga qaytarish yoʻriqnomasi",
          checks: [
            "Test va ishchi muhitlar alohida",
            "Orqaga qaytarish amalda tekshirilgan",
            "Loglarning saqlash muddati va kirish cheklovlari bor",
          ],
        },
        {
          category: "product",
          discipline: "Iqtisodiyot va tadbirkorlik",
          topic: "Unit-iqtisodiyot, tariflar, byudjet, shartnomalar",
          application:
            "SI, infratuzilma va qoʻllab-quvvatlashni qoʻshgan holda mahsulotning toʻliq ssenariysi narxini hisoblang. Narxni auditoriya uchun foyda bilan solishtiring.",
          artifact: "Moliyaviy model va pilot savdolar rejasi",
          checks: [
            "Hisobda oʻzgaruvchan va doimiy xarajatlar bor",
            "Yuklama oʻsishiga sezgirlik koʻrsatilgan",
            "Narx taxminga emas, talabni tekshirishga asoslangan",
          ],
        },
        {
          category: "product",
          discipline: "Mahsulot menejmenti",
          topic: "Ustuvorliklar, roadmap, analitika, jamoa",
          application:
            "Foydalanuvchiga eng koʻp foyda beradigan bitta yaxshilanishni tanlang. Fikr-mulohaza, qoʻllab-quvvatlash va jamoa ishini tashkil qiling.",
          artifact: "Relizlar rejasi va mahsulot analitikasi",
          checks: [
            "Har bir funksiyaning tekshiriladigan gipotezasi bor",
            "Metrikalar foydalanuvchiga zarar yetkazishni ragʻbatlantirmaydi",
            "Qoʻllab-quvvatlash va xatolar uchun masʼul bor",
          ],
        },
        {
          category: "responsibility",
          discipline: "Kasbiy amaliyot",
          topic: "Pilot joriy etish, oʻqitish, jarayonlarni oʻzgartirish",
          application:
            "Mahsulotni auditoriyaning real ishiga joriy eting. Foydalanish qoidalari, qoʻllab-quvvatlash va pilotni toʻxtatish mezonlarini kelishib oling.",
          artifact: "Hamkordagi pilot va fikr-mulohazalar jurnali",
          checks: [
            "Hamkor mahsulot cheklovlarini biladi",
            "Ishtirokchilar yoʻriqnoma va yordam oldi",
            "Toʻxtatish shartlari oldindan kelishilgan",
          ],
        },
      ],
    },
    {
      title: "Ishlab chiqarish",
      outcome: "PRR himoyasi, diplom va mahsulotni nazorat ostida ishga tushirish",
      disciplines: [
        {
          category: "engineering",
          discipline: "Production-muhandislik",
          topic: "SLO, yuklama, insidentlar, backup, ekspluatatsiya",
          application:
            "Mahsulotni yuklama va avariya tekshiruvlaridan oʻtkazing. Mavjudlik va kechikish boʻyicha maqsadlar, byudjet va javob choralari tartibini qayd eting.",
          artifact: "Production Readiness Review",
          checks: [
            "Yuklama real foydalanuvchilar rejasiga mos keladi",
            "Tiklash va avariyaviy orqaga qaytarish tekshirilgan",
            "Har bir nosozlik signalining masʼuli va yoʻriqnomasi bor",
          ],
        },
        {
          category: "product",
          discipline: "Mahsulotni bozorga chiqarish",
          topic: "Ishga tushirish, sotuv, onboarding, ushlab qolish, qoʻllab-quvvatlash",
          application:
            "Tanlangan auditoriya uchun nazorat ostida ishga tushirishni oʻtkazing. Foydalilik, qayta foydalanish va yordam soʻrovlarini kuzating.",
          artifact: "Ishga tushirish rejasi va birinchi reliz hisoboti",
          checks: [
            "Qoʻllab-quvvatlash va fikr-mulohaza kanali bor",
            "Narx va shartlar foydalanuvchiga tushunarli",
            "Oʻsish sifat va xavfsizlikni yomonlashtirmaydi",
          ],
        },
        {
          category: "research",
          discipline: "Diplom va mahsulot himoyasi",
          topic: "Ilmiy yangilik, dalillar, namoyish",
          application:
            "Muhandislik va tadqiqot natijalarini bitta mahsulot atrofida birlashtiring. Prototipdan ishlaydigan tizimgacha boʻlgan yoʻlni koʻrsating.",
          artifact: "Diplom, demo va portfolio",
          checks: [
            "Har bir daʼvo artefakt bilan tasdiqlangan",
            "Demo faqat muvaffaqiyatni emas, nosozlik va tiklanishni ham oʻz ichiga oladi",
            "Shaxsiy hissa va SIdan foydalanish ochib berilgan",
          ],
        },
        {
          category: "responsibility",
          discipline: "Masʼuliyatli masshtablash",
          topic: "Audit, foydalanish imkoniyati, xavflar, barqaror rivojlanish",
          application:
            "Yangi auditoriyada mahsulot xavflarini qayta baholang. Foydalanish imkoniyati, shikoyatlar, narx va avtomatlashtirish oqibatlarini tekshiring.",
          artifact: "Mahsulot auditi va keyingi yil rejasi",
          checks: [
            "Zaif guruhlar tekshiruvga kiritilgan",
            "SIdan voz kechish va oʻz maʼlumotlaringizni oʻchirish mumkin",
            "Maʼlum xavflar va qoʻllash chegaralari eʼlon qilingan",
          ],
        },
      ],
    },
  ],
  sectors: {
    education: {
      object: "oʻquv ishlari va tavsiyalar",
      example:
        "xatoni tahlil qilish → sabab → keyingi oʻquv qadami; yakuniy qarorni oʻqituvchi qabul qiladi",
      subject: "Pedagogika va taʼlim psixologiyasi",
    },
    business: {
      object: "mijozlar soʻrovlari va ish operatsiyalari",
      example:
        "soʻrov → tekshirilgan taklif → xodim tasdigʻi; qayta ishlash vaqti va sifatini solishtiring",
      subject: "Menejment va biznes-jarayonlar",
    },
    health: {
      object: "anonimlashtirilgan murojaatlar va maʼlumotnoma materiallari",
      example:
        "soʻrov → tekshirilgan manba → mutaxassisga yoʻnaltirish; mahsulot tashxis qoʻymaydi va davolash tayinlamaydi",
      subject: "Dalillarga asoslangan yondashuvlar va kasbiy etika",
    },
    general: {
      object: "ssenariyingizning kirish materiallari va natijalari",
      example:
        "kiritish → tekshiriladigan natija → mutaxassis qarori; vaqt, sifat va xatolar chastotasini oʻlchang",
      subject: "Mutaxassisligingizning fan sohasi",
    },
  },
  invalid: "Prototipning nomi, auditoriyasi va tavsifini toʻldiring (kamida 30 belgi).",
  forProduct: (name, text) => `«${name}» uchun: ${text}`,
  objects: (objects) => `Ish obyektlari: ${objects}.`,
  checkExample: (example) => `Tekshirish misoli: ${example}.`,
  audience: (audience) => `Auditoriya: ${audience}.`,
  briefCheck: (description) => `Asosiy ssenariy tavsifga mos keladi: ${description}`,
  extra: {
    topic: "Fanni oʻz mahsulotingizga qoʻllash",
    application: (discipline, name, audience) =>
      `«${discipline}» fanidan usul tanlang va uni «${name}» vazifasiga qoʻllang. Auditoriya uchun nima oʻzgarganini tekshiring: ${audience}. Natijani oʻqituvchi bilan kelishib oling.`,
    artifact: (discipline, name) => `Amaliy hisobot: ${discipline} × ${name}`,
    checks: [
      "Usul nomlangan va asoslangan",
      "Qoʻllashdan oldingi va keyingi natija bor",
      "Cheklovlar oʻqituvchi bilan muhokama qilingan",
    ],
  },
  markdown: {
    title: (name) => `${name} — 3 yillik Roadmap`,
    audience: (audience) => `Auditoriya: ${audience}`,
    note: "Universal fanlardan tuzilgan reja; uni OTMning oʻquv rejasi bilan kelishing.",
    semester: (year, id, title) => `${year}-yil · ${id}-semestr: ${title}`,
    learn: (topic) => `Oʻrganish: ${topic}`,
    artifact: (artifact) => `Artefakt: ${artifact}`,
    marked: "Belgilangan natijalar",
  },
};
