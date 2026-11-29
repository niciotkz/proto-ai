// Proto AI Engineering 3-kurs fanlari (5–6-semestrlar), oʻzbekcha matn. Shakli: ../eng-course-build.ts.
import { course, type EngCoursesText } from "../eng-course-build";

export const year3: EngCoursesText = {
  ml: course(
    [
      [
        [
          "Mashinali oʻqitish: oʻqituvchili va oʻqituvchisiz oʻqitish",
          "Laboratoriya: loyiha vazifasi mashinali oʻqitish vazifasi sifatida",
        ],
        ["Klassifikatsiya, regressiya, klasterlash", "Laboratoriya: bitta datasetda uchta vazifa"],
        ["Bazaviy yechim va tajriba sikli", "Laboratoriya: oʻqitishsiz bazaviy yechim"],
        "Loyiha vazifasini qoʻyish: maqsad, maʼlumotlar, metrika, bazaviy yechim",
      ],
      [
        [
          "Maʼlumotlarni yigʻish va belgilash, belgilovchilar kelishuvi",
          "Laboratoriya: belgilash va ikki belgilovchining kelishuvi",
        ],
        [
          "Tozalash, tushib qolgan qiymatlar, kategoriyalarni kodlash, masshtablash",
          "Laboratoriya: scikit-learn da tayyorlash konveyeri",
        ],
        [
          "Maʼlumotlar sizib chiqishi va toʻgʻri boʻlish",
          "Laboratoriya: belgilardagi sizib chiqishni topish",
        ],
        "Tavsifi va tayyorlash konveyeri bilan loyiha dataseti",
      ],
      [
        ["Chiziqli va logistik regressiya, regulyarizatsiya", "Laboratoriya: logistik regressiya"],
        ["Qaror daraxtlari", "Laboratoriya: daraxt va belgilar ahamiyati"],
        [
          "Ansambllar: tasodifiy oʻrmon va gradient busting",
          "Laboratoriya: gradient busting va modellarni taqqoslash",
        ],
        "Loyiha maʼlumotlarida uchta modelni taqqoslash",
      ],
      [
        ["Siljish va tarqoqlik, ortiqcha moslashish", "Laboratoriya: oʻqitish egri chiziqlari"],
        ["Kross-validatsiya va kechiktirilgan tanlanma", "Laboratoriya: k-fold va stratifikatsiya"],
        ["Giperparametrlarni tanlash", "Laboratoriya: toʻr boʻyicha qidiruv va tasodifiy qidiruv"],
        "Validatsiya va giperparametrlarni tanlash bilan tajriba protokoli",
      ],
      [
        [
          "Klassifikatsiya metrikalari: aniqlik, toʻliqlik, F1, ROC-AUC",
          "Laboratoriya: xatolar narxi boʻyicha chegara",
        ],
        ["Regressiya metrikalari va kalibrlash", "Laboratoriya: MAE, RMSE va kalibrlash"],
        ["Xatolar tahlili va model adolatliligi", "Laboratoriya: kichik guruhlar boʻyicha xatolar"],
        "Model qatlami: oʻqitilgan model, sifat hisoboti va model kartasi",
      ],
    ],
    {
      web: "Foydalanish hodisalari boʻyicha SaaS mijozlari ketishi modeli",
      ai: "Agentga yoʻnaltirish uchun oʻquvchilar xatolari turlari klassifikatori",
      ml: "Xatolar hisoboti bilan fotosuratdagi obyektni tanib olish",
      mobile: "Qurilmadagi ixcham klassifikator va kechikishni oʻlchash",
      iot: "Datchik koʻrsatkichlari boʻyicha uskuna nosozligini bashorat qilish",
      fintech: "Chegara tanlash bilan firibgarlik tranzaksiyalarini skoring qilish",
    },
  ),

  arch: course(
    [
      [
        [
          "Dasturiy taʼminot arxitekturasi: oʻzgartirish qimmatga tushadigan qarorlar",
          "Amaliyot: tanish mahsulotning arxitektura qarorlari",
        ],
        ["Sifat atributlari va sifat ssenariylari", "Amaliyot: mahsulot sifati ssenariylari"],
        ["Murosalar va ATAM usuli", "Amaliyot: murosalar jadvali"],
        "Ssenariylar koʻrinishidagi mahsulot sifati talablari",
      ],
      [
        [
          "Modullilik: ichki bogʻliqlik va tashqi bogʻlanish",
          "Amaliyot: loyiha modullari bogʻliqliklari",
        ],
        ["Qatlamli va geksagonal arxitektura", "Amaliyot: loyihadagi portlar va adapterlar"],
        [
          "Predmetga yoʻnaltirilgan loyihalash: chegaralangan kontekstlar",
          "Amaliyot: mahsulot kontekstlari xaritasi",
        ],
        "Bogʻliqlik qoidalari bilan mahsulot modullari sxemasi",
      ],
      [
        ["Modulli monolit va mikroservislar", "Amaliyot: servislarni qachon ajratish kerak"],
        ["Hodisalarga asoslangan arxitektura", "Amaliyot: predmet sohasi hodisalari"],
        [
          "Servislar orasida maʼlumotlar muvofiqligi: sagalar va outbox",
          "Amaliyot: buyurtmani rasmiylashtirish sagasi",
        ],
        "Mahsulot uchun asoslangan «monolit yoki servislar» qarori",
      ],
      [
        ["Navbatlar va xabar brokerlari", "Amaliyot: vazifani asinxron qayta ishlash"],
        [
          "Keshlash: strategiyalar va invalidatsiya",
          "Amaliyot: tez-tez boʻladigan soʻrov uchun kesh",
        ],
        [
          "API-shlyuz, chastotani cheklash, qayta urinishlar",
          "Amaliyot: servislar oldidagi shlyuz",
        ],
        "Navbat va kesh bilan mahsulot integratsiyasi sxemasi",
      ],
      [
        [
          "C4 modeli: kontekst, konteynerlar, komponentlar",
          "Amaliyot: mahsulotning C4 diagrammalari",
        ],
        ["Arxitektura qarorlari yozuvlari (ADR)", "Amaliyot: loyihaning uchta ADR yozuvi"],
        [
          "Arxitektura review va tizim evolyutsiyasi",
          "Amaliyot: qoʻshni jamoa arxitekturasini review qilish",
        ],
        "Arxitektura qatlami: repozitoriyda C4, ADR va sifat ssenariylari",
      ],
    ],
    {
      web: "Koʻp ijarachili SaaS arxitekturasi: ajratish, masshtab, billing",
      ai: "Agent arxitekturasi: orkestrator, vositalar, xotira va jurnal",
      ml: "Oʻqitish va inferens arxitekturasi: paketli va onlayn rejim",
      mobile: "Offline-first arxitekturasi: lokal ombor va sinxronlash",
      iot: "Buferlash bilan «qurilma — shlyuz — bulut» arxitekturasi",
      fintech: "Toʻlov konturi arxitekturasi: jurnal, idempotentlik, solishtirish",
    },
  ),

  systems: course(
    [
      [
        [
          "Operatsion tizim: yadro va tizim chaqiruvlari",
          "Laboratoriya: strace orqali dasturning tizim chaqiruvlari",
        ],
        ["Jarayonlar va oqimlar, rejalashtirish", "Laboratoriya: Pythonda jarayonlar va oqimlar"],
        ["Virtual xotira va protsessor keshlari", "Laboratoriya: xotiraga murojaatni oʻlchash"],
        "Mahsulot jarayonlar, oqimlar va xotiradan qanday foydalanadi",
      ],
      [
        [
          "Fayl tizimlari: inode, kataloglar, jurnallash",
          "Laboratoriya: Linuxda fayllarning tuzilishi",
        ],
        ["Kirish huquqlari va foydalanuvchilar", "Laboratoriya: servis kataloglariga huquqlar"],
        ["Kiritish-chiqarish va buferlash", "Laboratoriya: bufer bilan va bufersiz yozish tezligi"],
        "Mahsulot serveridagi kirish huquqlari sxemasi",
      ],
      [
        [
          "OSI va TCP/IP modellari, IP-adreslash",
          "Laboratoriya: tarmoqdagi manzillar va marshrutlar",
        ],
        ["DNS va marshrutlash", "Laboratoriya: DNS soʻrovining yoʻli"],
        ["HTTP va TLS", "Laboratoriya: Wireshark da TLS qoʻl siqishuvi"],
        "Mahsulotga soʻrovning tarmoq yoʻli sxemasi",
      ],
      [
        ["TCP va UDP soketlari", "Laboratoriya: soketlardagi mijoz va server"],
        ["Kechikish va oʻtkazish qobiliyati", "Laboratoriya: kechikish va tezlikni oʻlchash"],
        ["Raqobatli server: oqimlar va asinxronlik", "Laboratoriya: asinxron server"],
        "Mahsulot tarmoq qismining unumdorligini oʻlchash",
      ],
      [
        ["Tizim va ilovalar jurnallari", "Laboratoriya: jurnallar boʻyicha nosozlik sababi"],
        [
          "Tarmoq utilitalari: ping, traceroute, ss, tcpdump",
          "Laboratoriya: ishlamayotgan servisni diagnostika qilish",
        ],
        ["Protsessor va xotirani profillash", "Laboratoriya: sekin funksiyani profillash"],
        "Jamoa uchun mahsulot diagnostikasi qoʻllanmasi",
      ],
    ],
    {
      web: "Veb-server yuklama profili: jarayonlar, ulanishlar, kechikish",
      ai: "Model chaqiruvlarining tarmoq kechikishlari va taym-autlar",
      ml: "Oʻqitishda maʼlumotlarni yuklash: kiritish-chiqarish va tor joylar",
      mobile: "Mobil tarmoq: beqaror aloqa, qayta urinishlar va trafikni tejash",
      iot: "Qurilma aloqasi: TCP ustidan MQTT va energiya isteʼmoli",
      fintech: "Bankkacha himoyalangan kanal: TLS, sertifikatlar, taym-autlar",
    },
  ),

  qa: course(
    [
      [
        [
          "Dasturiy taʼminot sifati va testlashning roli",
          "Amaliyot: mahsulotda nima buzilishi mumkin",
        ],
        ["Testlash turlari va darajalari", "Amaliyot: mahsulotni testlash matritsasi"],
        [
          "Testlar piramidasi va test-dizayn",
          "Amaliyot: ekvivalentlik sinflari va chegaraviy qiymatlar",
        ],
        "Mahsulotni testlash strategiyasi",
      ],
      [
        [
          "Modulli testlar: AAA sxemasi va izolyatsiya",
          "Laboratoriya: servisning modulli testlari",
        ],
        [
          "Test dublyorlari: zaglushkalar va moklar",
          "Laboratoriya: tashqi API almashtirilgan test",
        ],
        [
          "Maʼlumotlar bazasi bilan integratsion testlar",
          "Laboratoriya: test MB da repozitoriy testi",
        ],
        "Asosiy mantiqning modulli va integratsion testlari",
      ],
      [
        [
          "Playwright da uchdan-uchga testlar",
          "Laboratoriya: asosiy ssenariyning uchdan-uchga testi",
        ],
        [
          "Test maʼlumotlari va fiksturalar",
          "Laboratoriya: test maʼlumotlarini generatsiya qilish",
        ],
        ["Beqaror testlar va ularni davolash", "Laboratoriya: beqaror test sababi"],
        "Asosiy ssenariylarning uchdan-uchga testlari",
      ],
      [
        ["Regressiya testlash", "Laboratoriya: regressiya toʻplami"],
        ["CI dagi testlar", "Laboratoriya: har bir pull request uchun testlar"],
        ["Unumdorlik va xavfsizlikni testlash", "Laboratoriya: oddiy yuklama testi"],
        "Testlar va hisobot bilan CI konveyeri",
      ],
      [
        ["Sifat metrikalari: qamrov, defektlar, tuzatish vaqti", "Amaliyot: sifat dashbordi"],
        [
          "Defektning hayot sikli va xato haqida hisobot",
          "Amaliyot: shablon boʻyicha xato hisobotlari",
        ],
        ["Tadqiqot testlash", "Amaliyot: tadqiqot testlash sessiyasi"],
        "Sifat qatlami: testlar, CI va reliz sifati hisoboti",
      ],
    ],
    {
      web: "Foydalanuvchi rollari boʻyicha SaaS ning uchdan-uchga testlari",
      ai: "Agentni baholash toʻplami: namunaviy ishlar va javoblarni tekshirish",
      ml: "Maʼlumotlar va model testlari: sxema, taqsimotlar, sifat regressiyasi",
      mobile: "Turli qurilmalarda va tarmoqsiz testlar",
      iot: "Stenddagi proshivka testlari va datchik simulyatsiyasi",
      fintech: "Pul operatsiyalari testlari: tiyinlar, yaxlitlash, ikki marta yechib olish",
    },
  ),

  product: course(
    [
      [
        ["Prodakt-menejerning roli", "Amaliyot: foydalanuvchi va biznes nigohida mahsulot"],
        ["Jobs to be done: mahsulot «yollanadigan» ish", "Amaliyot: JTBD formatidagi intervyu"],
        ["Qiymat taklifi", "Amaliyot: qiymat taklifi kanvasi"],
        "Intervyu natijalari boʻyicha mahsulot foydalanuvchilarining ishlari",
      ],
      [
        ["Shimoliy yulduz metrikasi", "Amaliyot: mahsulotning shimoliy yulduzi"],
        ["Metrikalar daraxti", "Amaliyot: mahsulot metrikalari daraxti"],
        [
          "Shuhratparastlik metrikalari va kontrmetrikalar",
          "Amaliyot: shimoliy yulduzga kontrmetrikalar",
        ],
        "Formulalar bilan mahsulot metrikalari daraxti",
      ],
      [
        ["RICE boʻyicha ustuvorlashtirish", "Amaliyot: bekklogni RICE boʻyicha baholash"],
        ["MoSCoW va Kano modeli", "Amaliyot: funksiyalarni tasniflash"],
        ["Mahsulot gipotezalari va tajribalar", "Amaliyot: «agar — unda — chunki» gipotezalari"],
        "Ustuvorlashtirilgan gipotezalar bekklogi",
      ],
      [
        ["Hodisalar va treking rejasi", "Amaliyot: mahsulot hodisalari rejasi"],
        ["Voronkalar va konversiya", "Amaliyot: asosiy ssenariy voronkasi"],
        ["Kogortalar va ushlab qolish", "Amaliyot: kogorta tahlili"],
        "Dashbord bilan mahsulot analitikasi",
      ],
      [
        [
          "Funksiyalar emas, natijalar boʻyicha yoʻl xaritasi",
          "Amaliyot: chorak uchun yoʻl xaritasi",
        ],
        [
          "Steykxolderlar va kommunikatsiya",
          "Amaliyot: steykxolderlar uchun mahsulot yangiliklari",
        ],
        ["Maʼlumotlarga asoslangan qarorlar", "Amaliyot: pilot maʼlumotlari boʻyicha qaror"],
        "Mahsulot qatlami: metrikalar, analitika va yoʻl xaritasi",
      ],
    ],
    {
      web: "SaaS faollashtirish voronkasi va faol tashkilotlar ulushi",
      ai: "Agent qiymati: tejalgan vaqt va qabul qilingan maslahatlar",
      ml: "Modelning foydalanuvchi qarori uchun foydasi mahsulot metrikasi sifatida",
      mobile: "Ilovada 1, 7 va 30-kun ushlab qolish",
      iot: "Qurilma qiymati: obyektda oldi olingan hodisalar",
      fintech: "Toʻlov mahsuloti metrikalari: muvaffaqiyatli toʻlovlar va murojaatlar",
    },
  ),

  "track-1": course(
    [
      [
        [
          "Trek texnologiyalari manzarasi: sanoatda nimalardan foydalaniladi",
          "Amaliyot: trek texnologiyalari xaritasi",
        ],
        ["Stek tanlash mezonlari: vazifa, jamoa, narx", "Amaliyot: mezonlar matritsasi"],
        ["Texnologiya yetukligi va hamjamiyat", "Amaliyot: uchta vosita yetukligini baholash"],
        "Trek texnologiyalari sharhi va loyiha uchun stek tanlash",
      ],
      [
        [
          "Spetsifikatsiya va standartni qanday oʻqish kerak",
          "Amaliyot: trekning asosiy standarti konspekti",
        ],
        [
          "Hujjatlar, misollar va kutubxonalarning manba kodi",
          "Amaliyot: manba kodi boʻyicha savolga javob",
        ],
        ["Cheklovlar va litsenziyalar", "Amaliyot: loyiha bogʻliqliklari litsenziyalari"],
        "Jamoa uchun savollar bilan spetsifikatsiyalar konspekti",
      ],
      [
        ["Texnik spayk: savol, muddat, muvaffaqiyat mezoni", "Amaliyot: spayk rejasi"],
        ["Kichik misolda yechim", "Amaliyot: alohida tarmoqdagi spayk"],
        ["Oʻlchovlar va xulosalar", "Amaliyot: asosiy xususiyatni oʻlchash"],
        "Spayk hisoboti: savol, tajriba, xulosa",
      ],
      [
        ["Muqobillar va taqqoslash mezonlari", "Amaliyot: bitta vazifada ikkita muqobil"],
        ["Egalik qilish narxi va xavflar", "Amaliyot: xavflar jadvali"],
        ["Qaror va uni ADR da qayd etish", "Amaliyot: texnologiya tanlash haqida ADR"],
        "Tavsiya bilan qiyosiy tahlil",
      ],
      [
        ["Texnik hisobot tuzilishi", "Amaliyot: hisobot qoralamasi"],
        ["Jamoa va oʻqituvchi uchun demo", "Amaliyot: spayk demosi"],
        ["Elektiv blok himoyasi", "Amaliyot: himoya va savollarga javoblar"],
        "Elektiv blokning texnik hisoboti va demosi",
      ],
    ],
    {
      web: "SaaS uchun freymvork va renderlash usulini tanlash: spayk va ADR",
      ai: "Loyiha vazifasida agent freymvorklari va MCP protokolini taqqoslash",
      ml: "Oʻqitish kutubxonalari va model formatlarini taqqoslash",
      mobile: "Nativ yoki kross-platformali ishlab chiqish: bitta ekran spayki",
      iot: "Energiya isteʼmoli boʻyicha mikrokontroller va aloqa protokolini tanlash",
      fintech: "Test rejimida toʻlov shlyuzi bilan integratsiya: spayk va xavflar",
    },
  ),

  "studio-beta": course(
    [
      [
        ["Beta-versiya: kirish va chiqish mezonlari", "Topshirish: beta mezonlari"],
        ["Betadan oldin mahsulot auditi", "Topshirish: blokerlar roʻyxati"],
        ["Beta rejasi", "Topshirish: beta rejasi"],
        "Beta hujjati: mezonlar, ishtirokchilar, muddatlar",
      ],
      [
        ["Reliz jarayoni va muhitlar", "Topshirish: muhitlar sxemasi"],
        [
          "Funksiya bayroqlari va bosqichma-bosqich ishga tushirish",
          "Topshirish: bayroq ortidagi funksiya",
        ],
        ["Relizni orqaga qaytarish", "Topshirish: tekshirilgan orqaga qaytarish"],
        "Mahsulot relizlari reglamenti",
      ],
      [
        ["Jurnallar: tuzilma va darajalar", "Topshirish: tuzilmalangan jurnallar"],
        ["Metrikalar va dashbordlar", "Topshirish: mahsulot dashbordi"],
        ["Soʻrovlarni trassirovka qilish", "Topshirish: asosiy ssenariy trassirovkasi"],
        "Mahsulot kuzatuvchanligi: jurnallar, metrikalar, trassalar",
      ],
      [
        ["Texnik qarz: turlari va hisobi", "Topshirish: texnik qarz reyestri"],
        ["Testlar himoyasida refaktoring", "Topshirish: modul refaktoringi"],
        ["Har bir iteratsiyada qarz uchun vaqt", "Topshirish: qarzni uzish rejasi"],
        "Texnik qarz haqida hisobot",
      ],
      [
        [
          "Foydalanuvchilar uchun hujjatlar",
          "Topshirish: asosiy ssenariylar boʻyicha maʼlumotnoma",
        ],
        ["Mahsulot ichidagi onbording", "Topshirish: maslahatlar va boʻsh holatlar"],
        ["Beta himoyasi", "Topshirish: beta demosi va hisobot"],
        "Beta foydalanuvchilari uchun bilimlar bazasi",
      ],
    ],
    {
      web: "Funksiya bayroqlari bilan uchta tashkilot uchun SaaS betasi",
      ai: "Agent betasi: javoblar jurnali, sifatni baholash va oʻqituvchilar fikri",
      ml: "Model betasi: sifat monitoringi va qoʻlda tekshirish",
      mobile: "Doʻkonlarning test kanallari orqali ilova betasi",
      iot: "Qurilmalar tarmogʻi betasi va proshivkani masofadan yangilash",
      fintech: "Bankning test konturida toʻlov servisi betasi",
    },
  ),

  dl: course(
    [
      [
        ["Neyron, qatlam, faollashtirish funksiyasi", "Laboratoriya: NumPyda perseptron"],
        ["Xatoning teskari tarqalishi", "Laboratoriya: PyTorchda tarmoqni oʻqitish"],
        [
          "Optimizatorlar, regulyarizatsiya, normallashtirish",
          "Laboratoriya: Adam, dropout va taqqoslash",
        ],
        "Loyiha vazifasi uchun koʻp qatlamli tarmoq",
      ],
      [
        [
          "Konvolyutsion tarmoqlar",
          "Laboratoriya: tasvirlarni tasniflash uchun konvolyutsion tarmoq",
        ],
        ["Oʻqitishni koʻchirish", "Laboratoriya: oldindan oʻqitilgan tarmoqni qoʻshimcha oʻqitish"],
        ["Rekurrent tarmoqlar va ketma-ketliklar", "Laboratoriya: vaqt qatori uchun LSTM"],
        "Loyiha maʼlumotlarida oʻqitish koʻchirilgan model",
      ],
      [
        ["Diqqat mexanizmi", "Laboratoriya: kichik misolda diqqatni qoʻlda hisoblash"],
        ["Transformer arxitekturasi", "Laboratoriya: transformer bloki"],
        ["Tokenizatsiya va pozitsion kodlash", "Laboratoriya: tokenizator va kontekst uzunligi"],
        "«Attention Is All You Need» maqolasining sxema bilan tahlili",
      ],
      [
        ["Katta til modellarini oldindan oʻqitish", "Laboratoriya: generatsiya va harorat"],
        ["Qoʻshimcha oʻqitish va LoRA", "Laboratoriya: kichik modelda LoRA"],
        ["Promptlar va vositalarni chaqirish", "Laboratoriya: API orqali vositali agent"],
        "Prompt yoki qoʻshimcha oʻqitish: loyiha vazifasida taqqoslash",
      ],
      [
        ["Embeddinglar va vektorli qidiruv", "Laboratoriya: vektorli indeks"],
        ["RAG: qidiruv va generatsiya", "Laboratoriya: bilimlar bazasi boʻyicha RAG"],
        [
          "Generatsiyani baholash: namunalar, model-hakam, odamlar",
          "Laboratoriya: baholash toʻplami va metrikalar",
        ],
        "SI qatlami: baholash toʻplami bilan model yoki RAG",
      ],
    ],
    {
      web: "SaaSda RAG bilan tashkilot hujjatlari boʻyicha qidiruv",
      ai: "Oʻqituvchi agenti: metodik materiallar boʻyicha RAG va javoblarni baholash",
      ml: "Loyiha maʼlumotlarida konvolyutsion tarmoqni qoʻshimcha oʻqitish",
      mobile: "Qurilmadagi kvantlangan model",
      iot: "Datchik koʻrsatkichlari boʻyicha avtoenkoder bilan anomaliyalarni qidirish",
      fintech: "Antifrod uchun tranzaksiyalar ketma-ketligi modeli",
    },
  ),

  security: course(
    [
      [
        ["Maxfiylik, yaxlitlik, mavjudlik", "Amaliyot: mahsulot aktivlari"],
        ["STRIDE boʻyicha tahdidlarni modellashtirish", "Amaliyot: mahsulot tahdidlari modeli"],
        [
          "Eng kam imtiyozlar va eshelonlashgan himoya",
          "Amaliyot: loyiha arxitekturasidagi himoya tamoyillari",
        ],
        "Himoya choralari bilan mahsulot tahdidlari modeli",
      ],
      [
        ["Inyeksiyalar: SQL va OT buyruqlari", "Laboratoriya: SQL-inyeksiya va uni tuzatish"],
        ["XSS va CSRF", "Laboratoriya: XSS va kontent xavfsizligi siyosati"],
        [
          "Kirish nazoratining buzilishi",
          "Laboratoriya: identifikator orqali birovning maʼlumotlariga kirish va himoya",
        ],
        "Mahsulotni OWASP Top 10 boʻyicha audit qilish",
      ],
      [
        ["Parollarni xeshlash va saqlash", "Laboratoriya: bcrypt yoki Argon2"],
        [
          "Simmetrik va asimmetrik shifrlash",
          "Laboratoriya: saqlanayotgan maʼlumotlarni shifrlash",
        ],
        ["TLS va sertifikatlar", "Laboratoriya: HTTPS ni sozlash"],
        "Mahsulot kriptografiyasi sxemasi",
      ],
      [
        ["Sirlar: saqlash va rotatsiya", "Laboratoriya: sirlar kodda emas, omborda"],
        [
          "Autentifikatsiya: koʻp faktorli himoya va sessiyalar",
          "Laboratoriya: ikki faktorli autentifikatsiya",
        ],
        [
          "Audit jurnallari va javob choralari",
          "Laboratoriya: shaxsiy maʼlumotlarga kirish jurnali",
        ],
        "Kirish va sirlar reglamenti",
      ],
      [
        [
          "Prompt-inyeksiyalar: toʻgʻridan-toʻgʻri va bilvosita",
          "Laboratoriya: oʻquvchi ishi matni orqali hujum",
        ],
        [
          "Model va oʻqitish maʼlumotlari orqali sizib chiqishlar",
          "Laboratoriya: shaxsiy maʼlumotlar filtri",
        ],
        ["LLM uchun OWASP Top 10 boʻyicha xavflar", "Laboratoriya: vositali agentni himoyalash"],
        "Xavfsizlik qatlami: tahdidlar modeli, tuzatishlar va testlar",
      ],
    ],
    {
      web: "SaaS ijarachilari maʼlumotlarini ajratish va sizib chiqishga tekshirish",
      ai: "Agentni yuklanadigan ishlardagi prompt-inyeksiyalardan himoyalash",
      ml: "Modelga hujumlar: raqib misollar va maʼlumotlarni zaharlash",
      mobile: "Qurilmada tokenlar va maʼlumotlarni xavfsiz saqlash",
      iot: "Proshivkani xavfsiz yuklash va yangilash",
      fintech: "Toʻlovlarni himoyalash: soʻrovlar imzosi, 3-D Secure, antifrod",
    },
  ),

  devops: course(
    [
      [
        [
          "DevOps madaniyati: oqim, qayta aloqa, oʻrganish",
          "Amaliyot: qiymat yaratish oqimi xaritasi",
        ],
        ["DORA metrikalari", "Amaliyot: jamoaning yetkazib berish metrikalari"],
        ["Jamoada servisga egalik qilish", "Amaliyot: egalik haqida kelishuv"],
        "DORA metrikalari boʻyicha yetkazib berish jarayonini baholash",
      ],
      [
        ["Konteynerlar va izolyatsiya", "Laboratoriya: mahsulotning Dockerfile fayli"],
        ["Obrazlar: qatlamlar, hajm, xavfsizlik", "Laboratoriya: koʻp bosqichli yigʻish"],
        ["Docker Compose: bir nechta servis birgalikda", "Laboratoriya: Compose da ilova va baza"],
        "Mahsulotni konteynerlashtirish",
      ],
      [
        ["Uzluksiz integratsiya", "Laboratoriya: GitHub Actions konveyeri"],
        ["Uzluksiz yetkazib berish va joylashtirish", "Laboratoriya: teg boʻyicha joylashtirish"],
        ["Chiqarish strategiyalari: blue-green va kanareyka", "Laboratoriya: kanareyka chiqarish"],
        "Kommitdan prodakshengacha konveyer",
      ],
      [
        ["Kod sifatidagi infratuzilma: Terraform", "Laboratoriya: kod koʻrinishidagi infratuzilma"],
        [
          "Muhitlar: ishlab chiqish, staging, prodakshen",
          "Laboratoriya: muhitlar boʻyicha konfiguratsiya",
        ],
        [
          "Kubernetes: podlar, servislar, joylashtirishlar",
          "Laboratoriya: Kubernetesdagi mahsulot",
        ],
        "Kod sifatidagi mahsulot infratuzilmasi",
      ],
      [
        ["Bulut modellari: IaaS, PaaS, serverless", "Amaliyot: mahsulot uchun model tanlash"],
        ["Bulut narxi va FinOps", "Amaliyot: infratuzilma smetasi"],
        [
          "Maʼlumotlarni Qozogʻistonda joylashtirish",
          "Amaliyot: mahsulotning shaxsiy maʼlumotlarini qayerda saqlash kerak",
        ],
        "Infratuzilma qatlami: konteynerlar, konveyer, IaC va smeta",
      ],
    ],
    {
      web: "Kanareyka chiqarish bilan SaaS ni toʻxtovsiz joylashtirish",
      ai: "Agent infratuzilmasi: navbat, vorkerlar va model kalitlari sirlari",
      ml: "Konteynerda modelni oʻqitish va chiqarish konveyeri",
      mobile: "Mobil ilova CI/CD jarayoni: yigʻish, imzolash, nashr qilish",
      iot: "Qurilmalar proshivkasini havo orqali yangilash",
      fintech: "Toʻlovlarning izolyatsiyalangan konturi va infratuzilma auditi",
    },
  ),

  data: course(
    [
      [
        [
          "Maʼlumotlar manbalari: hodisalar, bazalar, fayllar, API",
          "Laboratoriya: mahsulot manbalarini inventarizatsiya qilish",
        ],
        [
          "Maʼlumotlar sifati: toʻliqlik, aniqlik, oʻz vaqtidalik",
          "Laboratoriya: sifat tekshiruvlari",
        ],
        ["Maʼlumotlar shartnomalari", "Laboratoriya: hodisa shartnomasi"],
        "Sifat metrikalari bilan manbalar katalogi",
      ],
      [
        ["ETL va ELT", "Laboratoriya: API dan omborga yuklash"],
        ["Orkestratsiya: Airflow va DAG", "Laboratoriya: kundalik yuklash uchun DAG"],
        [
          "Idempotentlik va takroriy yuklashlar",
          "Laboratoriya: dublikatlarsiz qayta ishga tushirish",
        ],
        "Mahsulot maʼlumotlarini yuklash konveyeri",
      ],
      [
        ["Ombor va vitrinalar: «yulduz» sxemasi", "Laboratoriya: «yulduz» sxemasi"],
        ["Ustunli bazalar va Parquet formati", "Laboratoriya: DuckDB da Parquet ga soʻrovlar"],
        ["dbt dagi transformatsiyalar", "Laboratoriya: testlar bilan dbt modellari"],
        "Mahsulot analitikasi uchun maʼlumotlar vitrinasi",
      ],
      [
        ["Paketli va oqimli qayta ishlash", "Laboratoriya: ikki yondashuvni taqqoslash"],
        ["Hodisalar navbatlari: Kafka", "Laboratoriya: hodisalar oqimi"],
        ["Oqimlardagi oynalar va kechikishlar", "Laboratoriya: oyna boʻyicha agregat"],
        "Agregatlar bilan mahsulot hodisalari oqimi",
      ],
      [
        ["Maʼlumotlar katalogi va metamaʼlumotlar", "Laboratoriya: datasetlar tavsifi"],
        ["Maʼlumotlarning kelib chiqishi (lineage)", "Laboratoriya: kelib chiqish grafi"],
        [
          "Maʼlumotlarga kirish va anonimlashtirish",
          "Laboratoriya: shaxsiy maʼlumotlarni niqoblash",
        ],
        "Maʼlumotlar qatlami: konveyerlar, vitrina va kirish qoidalari",
      ],
    ],
    {
      web: "SaaS tahliliy ombori: tashkilotlar boʻyicha foydalanish hodisalari",
      ai: "Sifatni baholash uchun agent dialoglarining anonimlashtirilgan dataseti",
      ml: "Versiyalar bilan oʻqitish maʼlumotlarini tayyorlash konveyeri",
      mobile: "Tarmoqsiz ishlashni hisobga olgan holda ilova hodisalarini yigʻish",
      iot: "Datchik koʻrsatkichlarini oqimli qayta ishlash va signallar",
      fintech: "Tranzaksiyalar ombori va kundalik solishtirish",
    },
  ),

  marketing: course(
    [
      [
        ["Marketing: mahsulotdan bozorga", "Amaliyot: mahsulotning marketing vazifasi"],
        ["Bozor segmentatsiyasi va maqsadli segmentlar", "Amaliyot: soha segmentlari"],
        ["Bozor hajmi: TAM, SAM, SOM", "Amaliyot: bozor hajmini pastdan yuqoriga hisoblash"],
        "TAM, SAM, SOM hisobi bilan bozor tahlili",
      ],
      [
        ["Qiymat taklifi", "Amaliyot: segment uchun qiymat taklifi"],
        ["Pozitsiyalash va raqobatchilar", "Amaliyot: pozitsiyalash xaritasi"],
        ["Brend va asosiy xabar", "Amaliyot: mahsulot xabarlari tizimi"],
        "Mahsulotni pozitsiyalash hujjati",
      ],
      [
        ["Jalb qilish kanallari", "Amaliyot: Bullseye modeli boʻyicha kanallarni tanlash"],
        ["AARRR voronkasi", "Amaliyot: mahsulot voronkasi"],
        ["B2B va B2G da savdo va marketing", "Amaliyot: tashkilotdagi xarid yoʻli"],
        "Chorak uchun marketing rejasi",
      ],
      [
        ["Kontent-marketing", "Amaliyot: kontent-reja"],
        ["Qidiruv optimallashtirish va qidiruv reklamasi", "Amaliyot: semantik yadro"],
        [
          "Hamjamiyatlar va ogʻizdan-ogʻizga tarqalish",
          "Amaliyot: foydalanuvchilar hamjamiyati rejasi",
        ],
        "Hisobot bilan bitta kanalni ishga tushirish",
      ],
      [
        ["Oʻsish tajribalari", "Amaliyot: tajribalar bekklogi"],
        ["CAC, LTV va oʻzini oqlash", "Amaliyot: CAC va LTV ni hisoblash"],
        [
          "Qozogʻiston Respublikasining «Reklama toʻgʻrisida»gi qonuni va marketing etikasi",
          "Amaliyot: reklamaning qonunga muvofiqligini tekshirish",
        ],
        "Marketing qatlami: pozitsiyalash, kanal va metrikalar",
      ],
    ],
    {
      edu: "Maktablarga chiqish: metodik birlashmalar, pedagogik kengashlar, taʼlim boʻlimlari",
      health: "Tibbiy servis marketingi: ishonch, shifokorlar, reklama cheklovlari",
      agro: "Agroservisni ilgari surish: kooperativlar, mavsumiylik, dalada namoyishlar",
      fin: "Fintex marketingi: ishonch, regulyator talablari, referallar",
      gov: "B2G ni ilgari surish: pilotlar, davlat xaridlari va akimatlar uchun keyslar",
      industry: "Korxonalar uchun marketing: oʻzini oqlash, pilot, bitim sikli",
    },
  ),

  "track-2": course(
    [
      [
        [
          "Trek texnologiyasini mahsulot arxitekturasiga integratsiya qilish",
          "Amaliyot: integratsiya nuqtalari",
        ],
        ["Shartnomalar va modul chegaralari", "Amaliyot: trek moduli interfeysi"],
        [
          "Funksiya bayrogʻi ortida bosqichma-bosqich joriy etish",
          "Amaliyot: bayroq ortida joriy etish",
        ],
        "Chegaralar va shartnoma bilan integratsiya rejasi",
      ],
      [
        ["Texnologiya cheklovlari: u nimani qila olmaydi", "Amaliyot: cheklovlar roʻyxati"],
        ["Murosalar: sifat, tezlik, narx", "Amaliyot: murosalar matritsasi"],
        [
          "Nosozlikda degradatsiya",
          "Amaliyot: texnologiya ishlamay qolganda mahsulotning xatti-harakati",
        ],
        "Cheklovlar va murosalar haqida hisobot",
      ],
      [
        ["Funksiyaning yuklama profili", "Amaliyot: yuklama testi"],
        ["Narx: hisoblashlar, saqlash, tashqi API lar", "Amaliyot: 1000 foydalanuvchi uchun smeta"],
        ["Narxni optimallashtirish", "Amaliyot: narxni 20% ga kamaytirish"],
        "Yuklama va narx modeli",
      ],
      [
        ["Qatlam jurnallari", "Amaliyot: trek moduli jurnallari"],
        ["Qatlam metrikalari va xizmat darajasi maqsadlari", "Amaliyot: modul metrikalari"],
        ["Ogohlantirishlar", "Amaliyot: ogohlantirish qoidasi"],
        "Trek moduli dashbordi va ogohlantirishlari",
      ],
      [
        ["Review ga tayyorgarlik", "Amaliyot: yechim tavsifi"],
        ["Hamkasblar review si", "Amaliyot: birovning yechimini review qilish"],
        ["Review boʻyicha tuzatishlar va himoya", "Amaliyot: blok himoyasi"],
        "Elektiv blokning yakuniy hisoboti",
      ],
    ],
    {
      web: "SaaS billingi va obunalari: integratsiya, toʻlov tizimi nosozligi, narx",
      ai: "MCP orqali agent vositalari: integratsiya, nosozliklar, tokenlar narxi",
      ml: "Mahsulotdagi model: kechikish, inferens narxi, degradatsiya",
      mobile: "OT cheklovlari doirasida push-bildirishnomalar va fon sinxronlash",
      iot: "Qurilmalar shlyuzi: buferlash, yuklama, aloqa narxi",
      fintech: "Bank bilan integratsiya: koʻchirmalar, solishtirish, kanal nosozligi",
    },
  ),

  "practice-3": course(
    [
      [
        ["Beta-testerlarni yigʻish", "Topshirish: ishtirokchilar roʻyxati va roziliklar"],
        ["Qayta aloqa kanallari", "Topshirish: fikr-mulohaza shakli va jurnal"],
        ["Fikr-mulohazalarni tahlil qilish", "Topshirish: fikr-mulohazalar xulosasi"],
        "Beta-test boʻyicha hisobot",
      ],
      [
        ["Yuklama testi rejasi", "Topshirish: yuklama profili"],
        ["Yuklama testini oʻtkazish", "Topshirish: test natijalari"],
        ["Tor joylarni bartaraf etish", "Topshirish: takroriy test"],
        "Yuklama testlash haqida hisobot",
      ],
      [
        ["Cheklist boʻyicha xavfsizlik auditi", "Topshirish: topilgan zaifliklar"],
        ["Zaifliklarni tuzatish", "Topshirish: testlar bilan tuzatishlar"],
        ["Takroriy tekshiruv", "Topshirish: takroriy audit hisoboti"],
        "Xavfsizlik auditi haqida hisobot",
      ],
      [
        ["Foydalanuvchilarni qoʻllab-quvvatlash", "Topshirish: murojaatlar jurnali"],
        ["Hodisalarga javob berish", "Topshirish: hodisa tahlili"],
        ["Qoʻllab-quvvatlash bilimlar bazasi", "Topshirish: bilimlar bazasi maqolalari"],
        "Qoʻllab-quvvatlash va hodisalar haqida hisobot",
      ],
      [
        ["Prodakshenga tayyorlik mezonlari", "Topshirish: tayyorlik cheklisti"],
        ["Komissiya qarori", "Topshirish: qaror va ishga tushirish rejasi"],
        ["Amaliyot himoyasi", "Topshirish: hisobot va tashkilotning fikri"],
        "Amaliyot kundaligi",
      ],
    ],
    {
      web: "SaaS betasi: pilotdagidan 10 baravar yuqori yuklama va maʼlumotlarni ajratish auditi",
      ai: "Agent betasi: 10 ta ishdan iborat toʻplamga 20 ta chaqiruv, sifat va narx",
      ml: "Model betasi: maʼlumotlar dreyfi va tanlanmani qoʻlda tekshirish",
      mobile: "Turli qurilmalar va tarmoqlarda ilova betasi",
      iot: "Qurilmalar betasi: bir oylik uzluksiz ishlash va nosozliklar hisobi",
      fintech: "Toʻlovlar betasi: solishtirish, qaytarishlar va xavfsizlik auditi",
    },
  ),
};
