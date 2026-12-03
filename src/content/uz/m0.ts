import type { Module } from "../types";

// Module 0 in Uzbek: the whole course in one two-hour lesson on the running case.
export const m0: Module = {
  id: "m0",
  code: "M0",
  title: "Quick Start",
  subtitle: "Butun kurs 2 soatda: bitta keysdagi beshta modul",
  hours: 2,
  result: "Bir sahifalik loyiha rejasi: muammodan birinchi xaridorgacha",
  direct: true,
  lessons: [
    {
      id: "m0-l1",
      num: 0,
      title: "Butun kurs 2 soatda",
      hours: 2,
      goal: "Bitta keys orqali kursning butun yoʻlini bosib oʻtish — muammodan prototip, aprobatsiya, maqola va startapgacha — va oʻz loyihangiz uchun xuddi shunday yoʻlning qoralamasini tuzish.",
      outcome:
        "Bir sahifalik loyiha rejasi: raqamlari bor muammo, rad etish chegarasi bor gipoteza, agent sxemasi, aprobatsiya rejasi, ilmiy hissa va birinchi xaridor.",
      theory: [
        {
          h: "Bu dars nima uchun: birinchi qadamdan oldin butun yoʻlni koʻrish",
          figure: {
            kind: "stats",
            title: "Kurs himoya qiladigan uchta muvaffaqiyatsizlik",
            caption:
              "Har bir modul oʻz tuzogʻini yopadi: M1 — hech kimga kerak boʻlmagan mahsulot, M2 — SIga koʻr-koʻrona ishonch, M3 — chiroyli, lekin tekshirilmagan natija.",
            items: [
              {
                value: "42%",
                label: "yopilgan startaplar sabab sifatida bozorda talab yoʻqligini koʻrsatgan",
                source: "CB Insights, 101 ta tahlil",
              },
              {
                value: "5 000 $",
                label: "ChatGPT oʻylab topgan ishlarga havola bergan advokatlarga jarima",
                source: "Mata v. Avianca, 2023",
              },
              {
                value: "36%",
                label: "takrorlargina asl ishlarning ahamiyatli natijasini tasdiqladi",
                source: "Science, 2015",
              },
            ],
          },
          p: [
            "Kurs 16 hafta davom etadi va beshta moduldan iborat. Har bir modul oʻz savoliga javob beradi va keyingisiga tayyor natijani topshiradi. Avval butun yoʻlni koʻrsangiz, nega birinchi haftalarda raqamlarni yozib qoʻyish kerakligi va nega kurs tayyor prototip bilan tugamasligi tushunarli boʻladi.",
            "Bu dars — bitta keysdagi butun kursning qisqacha koʻrinishi. Batafsil tushuntirishlar, shablonlar va ballar 1–18-darslarda boʻladi, hozir esa siz butun loyihangiz rejasining qoralamasini tuzasiz.",
          ],
          table: {
            head: ["Modul", "Asosiy savol", "Nima hosil boʻladi"],
            rows: [
              [
                "M1. Muammo",
                "Haqiqiy muammo bormi va siz nimasi bilan farq qilasiz?",
                "Gipotezali Muammo pasporti",
              ],
              [
                "M2. SI bilan prototip",
                "Yechim ishlaydimi va unga ishonsa boʻladimi?",
                "Havola orqali ochiladigan tekshirilgan prototip",
              ],
              ["M3. Aprobatsiya", "U real odamlarga yordam beradimi?", "Aprobatsiya hisoboti"],
              ["M4. Maqola", "Qanday yangi bilim oldingiz?", "Ilmiy maqola skeleti"],
              [
                "M5. Startap",
                "Buning uchun kim pul toʻlaydi?",
                "Model, iqtisodiyot, pitch va 90 kunlik reja",
              ],
            ],
          },
          rule: "Har bir modul keyingisiga taassurotni emas, oldindan yozib qoʻyilgan raqamni topshiradi.",
          example:
            "Keysda matematika oʻqituvchisi 10 ta ishdan iborat toʻplamni tahlil qilishga taxminan 40 daqiqa sarflaydi. Kurs davomida bu shikoyat butun yoʻlni bosib oʻtadi: oʻlchov — 43 daqiqa, gipoteza — 26, 20 ta yechimda tekshirilgan prototip, 12 oʻqituvchi bilan aprobatsiya — 28 daqiqa, soʻng pilot tadqiqot haqida maqola va xususiy maktab buning uchun qancha toʻlashining hisobi.",
        },
        {
          h: "Muammo, gipoteza, MVP, aprobatsiya va ilmiy hissa nima",
          figure: {
            kind: "formula",
            title: "Kursning beshta natijasi",
            parts: [
              { label: "M1", value: "Muammo pasporti" },
              { label: "M2", value: "Prototip" },
              { label: "M3", value: "Aprobatsiya hisoboti" },
              { label: "M4", value: "Maqola" },
              { label: "M5", value: "Pitch va reja" },
            ],
          },
          p: [
            "Butun kurs bir nechta tushunchaga tayanadi. Ularni hozir tushunib olsangiz, har bir keyingi dars yangi narsani noldan kiritmaydi, balki tanish narsani aniqlashtiradi.",
          ],
          table: {
            head: ["Tushuncha", "Oddiy soʻz bilan", "Kursning qayerida"],
            rows: [
              [
                "Muammo",
                "Aniq bir odamning raqamlarda ifodalangan yoʻqotishi: kim, qachon, qancha",
                "1–2-darslar",
              ],
              [
                "Gipoteza",
                "Nima va qanchaga oʻzgaradi, qachon xato qilganingizni tan olasiz",
                "3-dars",
              ],
              [
                "LLM",
                "Faktlarni bilmaydigan, matnni ehtimolliklar boʻyicha davom ettiradigan model",
                "4-dars",
              ],
              [
                "Ishlab chiqish agenti",
                "Topshiriqlaringiz boʻyicha kod yozadigan dastur; javobgar — siz",
                "7–8-darslar",
              ],
              [
                "MVP",
                "Gipotezani tekshirish uchun yetarli boʻlgan boshidan oxirigacha bitta ssenariy",
                "9-dars",
              ],
              [
                "Oltin toʻplam",
                "Halol tekshiruv uchun javoblari oldindan maʼlum misollar",
                "10-dars",
              ],
              [
                "Aprobatsiya",
                "Foydani real odamlarda protokol boʻyicha tekshirish",
                "13–14-darslar",
              ],
              ["Ilmiy hissa", "Mahsulot tavsifi emas, yangi tekshiriladigan bilim", "15-dars"],
              ["Yunit-iqtisodiyot", "Bitta mijoz qancha keltiradi va qanchaga tushadi", "17-dars"],
            ],
          },
        },
        {
          h: "Nimadan boshlash kerak: bu darsning 5 qadami",
          figure: {
            kind: "route",
            title: "Dars yoʻnalishi: 50 daqiqa amaliyot",
            items: [
              { title: "Muammo va gipoteza", result: "Raqamli 2 qator", tag: "12 daq" },
              { title: "Agent", result: "Sxema: kirish, qadamlar, inson", tag: "12 daq" },
              { title: "Aprobatsiya", result: "Kim, qancha, nimani oʻlchaymiz", tag: "10 daq" },
              { title: "Ilmiy hissa", result: "Bitta jumla", tag: "6 daq" },
              {
                title: "Xaridor",
                result: "Kim toʻlaydi va talabni nima isbotlaydi",
                tag: "10 daq",
              },
            ],
          },
          p: [
            "Darsning har bir qadami — kursning bitta moduli. Avval oʻquv keysi shu moduldan qanday oʻtganini oʻqiysiz, soʻng xuddi shuni oʻz loyihangiz uchun yozasiz. Natijada bir sahifalik qoralama hosil boʻladi, uni butun kurs davomida aniqlashtirib borasiz.",
          ],
          table: {
            head: ["Qadam", "Modul", "Nima qilasiz", "Vaqt"],
            rows: [
              ["1", "M1", "Muammo va gipotezani raqamlar bilan yozasiz", "12 daqiqa"],
              [
                "2",
                "M2",
                "Agentni chizasiz va u nimani mustaqil qilishini hal qilasiz",
                "12 daqiqa",
              ],
              ["3", "M3", "Odamlarda tekshirishni rejalashtirasiz", "10 daqiqa"],
              ["4", "M4", "Loyiha beradigan yangi bilimni ifodalaysiz", "6 daqiqa"],
              ["5", "M5", "Xaridorni va talab dalilini aytasiz", "10 daqiqa"],
            ],
          },
          rule: "Rejadagi boʻsh katak — xato emas, balki tegishli dars javob beradigan savol.",
        },
        {
          h: "1-qadam. M1: gʻoya oʻrniga haqiqiy muammo",
          figure: {
            kind: "formula",
            title: "Muammoni oʻlchash mumkin boʻladigan qilib yozishadi",
            parts: [
              { label: "Kim", value: "Matematika oʻqituvchisi" },
              { label: "Qachon", value: "Yozma yechimlarni tahlil qiladi" },
              { label: "Nimani yoʻqotadi", value: "Xatoni qidirishga ketadigan vaqt" },
              { label: "Qancha", value: "10 ta ishga 40 daqiqa" },
              { label: "Qanchalik tez-tez", value: "Haftasiga 12 ta toʻplam" },
            ],
          },
          p: [
            "Nima uchun: loyiha texnologiyadan emas, aniq bir odamning yoʻqotishidan boshlanadi. «Oʻqituvchilar uchun agent» gʻoyasi u kimning yoʻqotishini va qanchaga qisqartirishi nomaʼlum ekan, hech narsa vaʼda qilmaydi.",
            "M1 da siz oʻz kasbingizdan muammo topasiz va uni intervyu bilan tekshirasiz: kelajak haqida emas, oxirgi holat haqida soʻraysiz. Soʻng odamlar hozir muammoni hal qilayotgan barcha usullarni — tayyor servislardan tortib Excel, hamkasb va harakatsizlikkacha — qidirib, «oq dogʻ»ni topasiz: odamlar uchun muhim, lekin analoglar qilmaydigan narsani.",
          ],
          list: [
            "Muammoni raqamlar bilan yozishadi: kim, qachon, nimani yoʻqotadi, qancha va qanchalik tez-tez.",
            "Intervyu — oʻtgan tajriba haqida: bu ishni oʻzi bajaradigan odamlar bilan kamida 3 ta suhbat.",
            "Analog — hozir muammoni hal qilishning har qanday usuli; qidiruv protokolisiz «analoglar yoʻq» degan gap qabul qilinmaydi.",
            "Oq dogʻ barcha analoglarda zaif, odamlar uchun muhim va sizning kuchingiz yetadi.",
          ],
          rule: "Intervyudan keyin muammodan voz kechish — yaxshi natija: kursni hech kimga kerak boʻlmagan mahsulotga sarflamaysiz.",
          example:
            "Keysda 3 ta intervyu shuni koʻrsatdi: toʻplamni tahlil qilish taxminan 40 daqiqa oladi, muammoning ildizi esa hech qayerda yozilmagan tipik xatolar xaritasi. 6 ta analog orasida xato sababini koʻradigan va oʻquvchilar ismlarini tashqariga uzatmaydigan tez usul yoʻq. Bu — oq dogʻ.",
        },
        {
          h: "1-qadam. M1: raqamlari oldindan yozilgan gipoteza",
          figure: {
            kind: "outcomes",
            title: "Tekshiruvdan oldin yozilgan hukm qoidasi",
            items: [
              {
                title: "Tasdiqlandi",
                text: "≤ 26 daqiqa va oʻtkazib yuborishlar ≤ 13%",
                tone: "go",
              },
              {
                title: "Qisman samara",
                text: "27–34 daqiqa: maqsadga erishilmadi",
                tone: "change",
              },
              {
                title: "Rad etildi",
                text: "> 34 daqiqa yoki oʻtkazib yuborishlar > 13%",
                tone: "stop",
              },
            ],
          },
          p: [
            "Nima uchun: agar raqamlar eksperimentdan keyin paydo boʻlsa, har qanday natijani muvaffaqiyat deb atash mumkin.",
            "3-dars oq dogʻni yangilik haqidagi bayonotga va besh qismli gipotezaga aylantiradi: yechim va adresat, metrika, baza va maqsad, mexanizm, rad etish mezoni. Bazani (baseline) intervyudan olishmaydi — uni oʻlchashadi.",
          ],
          rule: "Eksperimentdan oldin yozilgan raqam undan keyin tushuntirilgan raqamdan halolroq.",
          example:
            "2 nafar oʻqituvchini 6 ta toʻplamda oʻlchash oʻrtacha 43 daqiqa (tarqoqlik 35–51) va xato sabablarining 13% i oʻtkazib yuborilganini koʻrsatdi. Gipoteza: yordamchi oʻtkazib yuborishlarni koʻpaytirmasdan tahlilni 43 daqiqadan 26 daqiqaga qisqartiradi; agar 34 daqiqadan koʻp qolsa, u notoʻgʻri. Bularning barchasi — Muammo pasporti, 10 ball.",
        },
        {
          h: "2-qadam. M2: model nimaga qodir va agent qanday boʻlishi kerak",
          figure: {
            kind: "cards",
            title: "Model va agent haqida toʻrtta qaror (4–6-darslar)",
            items: [
              {
                title: "Model",
                text: "Tekshirilgan faktni emas, ehtimolli soʻzni tanlaydi",
                note: "Har bir havolani oʻzingiz oching",
              },
              {
                title: "Workflow yoki agent",
                text: "Qadamlar oldindan maʼlum boʻlsa, agent kerak emas",
                note: "Keysning MVP si — qadamlar zanjiri",
              },
              {
                title: "Vositalar",
                text: "Model soʻraydi, ilova bajaradi",
                note: "Topshiriq yuborish — faqat oʻqituvchi tugmasi bilan",
              },
              {
                title: "Xavflar",
                text: "Maʼlumotlardagi matn — buyruq emas, maʼlumot",
                note: "Yechim matni orqali hujum qaytarildi",
              },
            ],
          },
          p: [
            "Nima uchun: prototip asosida LLM turadi. Uning cheklovlarini bilmasangiz, loyihani ishonch bilan oʻylab topilgan narsaga qurib qoʻyish oson.",
            "LLM matnni ehtimolliklar boʻyicha davom ettiradi: u havolani ishonch bilan oʻylab topishi, xatoingizga qoʻshilishi va bitta soʻrovga turlicha javob berishi mumkin. Shuning uchun eng oddiy tuzilmadan boshlashadi: agar qadamlar har bir holatda bir xil boʻlsa, avtonom agent emas, model qadamlardan biri boʻlgan qadamlar zanjiri (workflow) kerak.",
          ],
          rule: "Muammoni hal qiladigan eng oddiy narsani qiling. SI natijasini oʻzingiz tekshirmaguningizcha, u tekshirilmagan.",
          example:
            "Keysda qadamlar har bir yechim uchun bir xil, shuning uchun MVP — zanjir: xatoli qadamni topish, 20 ta tipik xatodan iborat xarita boʻyicha sababini aytish, keyingi topshiriqni taklif qilish. Xarita soʻrovga toʻliq sigʻadi, shuning uchun RAG kerak emas. Oʻquvchiga topshiriq yuborish — qaytarib boʻlmaydigan harakat va uni faqat oʻqituvchining tugmasi bajaradi.",
        },
        {
          h: "2-qadam. M2: ishlab chiqish agenti bilan qurasiz, javobgar — siz",
          figure: {
            kind: "chain",
            title: "Bitta oʻzgarish yoʻli (7–8-darslar)",
            start: "Agentga topshiriq",
            end: "Prototipga havola",
            items: ["Tarmoq", "Pull request va diff", "Qoʻlda tekshirish", "Merge yoki revert"],
          },
          p: [
            "Nima uchun: kursda dasturlash shart emas. Kodni ishlab chiqish agenti yozadi, siz esa topshiriq qoʻyasiz, oʻzgarishlarni oʻqiysiz va natija uchun javob berasiz.",
            "Sugʻurta — Git: agent alohida tarmoqda ishlaydi, siz merge oldidan diff ni koʻrib chiqasiz va xato boʻlsa, oʻzgarishni orqaga qaytarasiz. Loyiha qoidalari AGENTS.md da, topshiriqlar MoSCoW boʻyicha beklogda yoziladi, har bir topshiriq esa delegatsiya jurnalidagi bitta qator.",
          ],
          list: [
            "Bitta topshiriq — 10 daqiqada tekshiriladigan bitta oʻzgarish.",
            "Agentning «tayyor» degani tekshiruv emas: natijani oching va ssenariydan oʻting.",
            "Kalitlar va parollar faqat serverdagi muhit oʻzgaruvchilarida saqlanadi, hech qachon kodda yoki chatda emas.",
          ],
          rule: "Agentga masʼuliyat emas, topshiriq yuklanadi.",
        },
        {
          h: "2-qadam. M2: MVP, tekshiruv, nashr va himoya",
          figure: {
            kind: "equation",
            title: "Bitta toʻplamni tahlil qilish narxi",
            caption:
              "Narxlar shartli: modelning har bir narxi uchun manba va sanani yozib qoʻyishadi.",
            ops: ["×", "×", "="],
            items: [
              { value: "0,004 $", label: "modelni bitta chaqirish" },
              { value: "2", label: "bitta yechimga chaqiruv" },
              { value: "10", label: "toʻplamdagi yechim" },
              { value: "0,08 $", label: "bitta toʻplamga" },
            ],
          },
          p: [
            "Nima uchun: muvaffaqiyatli namoyish hech narsani isbotlamaydi. Misollar toʻplamidagi raqamlar va ishga tushirishdan oldin yozilgan chegaralar kerak.",
            "MVP — rejalashtirilgan hamma narsaning qisqartirilgan versiyasi emas, boshidan oxirigacha bitta ssenariy. Uni javoblari maʼlum oltin toʻplamda tekshirishadi: Precision topilganning qancha qismi toʻgʻriligini, Recall hammasining qancha qismi topilganini koʻrsatadi. Soʻng prototipga hujum qilishadi, kalit faqat serverda turadigan qilib havola orqali nashr etishadi va 7–10 daqiqalik himoyaga tayyorlanishadi.",
          ],
          table: {
            head: ["Dars", "Nimani topshirasiz", "Ball"],
            rows: [
              ["8", "Beklog, AGENTS.md va delegatsiya jurnali", "10"],
              ["9", "MVP va oraliq himoya", "15"],
              ["10", "Tekshirish va testlash hisoboti", "15"],
              ["11", "Havola orqali ochiladigan yakuniy prototip", "25"],
              ["12", "Himoya va arxitekturani tushunish", "10"],
            ],
          },
          example:
            "Keysda 30 ta xato joylashtirilgan 20 ta sintetik yechimdan iborat oltin toʻplamda yordamchi 27 tasini toʻgʻri topdi: Recall 90%, Precision 84%. Xatolar xaritasi tuzatilgandan keyin soxta signallar kamaydi, «qizil jamoa»ning barcha 7 ta hujumi esa qaytarildi.",
        },
        {
          h: "3-qadam. M3: real odamlar uchun foyda",
          figure: {
            kind: "equation",
            title: "Keys aprobatsiyasi: 12 oʻqituvchining bitta toʻplamga sarflagan daqiqalari",
            caption: "12 ishtirokchidan 11 tasi yordamchi bilan tezroq ishladi.",
            ops: ["−", "="],
            items: [
              { value: "43 daq", label: "yordamchisiz" },
              { value: "28 daq", label: "yordamchi bilan" },
              { value: "15 daq", label: "tejaldi, yaʼni 35%" },
            ],
          },
          p: [
            "Nima uchun: yaxshi testlar tizim ishlashini isbotlaydi, lekin u odamlarga yordam berishini emas. Buni faqat odamlarda — birinchi ishtirokchidan oldin yozilgan protokol boʻyicha tekshirishadi.",
            "13-dars — aprobatsiya dizayni: M1 dagi gipoteza oʻzgarishsiz, tartibni almashlab turuvchi «oldin / keyin» sxemasi, maqsadli guruhdan 10–20 ishtirokchi, xabardor qilingan rozilik va bitta odamda pilot. 14-dars — halol tahlil: barcha ishtirokchilar jadvalda, tarqoqligi bilan oʻrtacha qiymat, M1 dagi qoida boʻyicha hukm va maʼlumotlardan kengroq boʻlmagan xulosa.",
          ],
          rule: "Hukmni maʼlumotlardan keyingi kayfiyat emas, maʼlumotlardan oldin yozilgan qoida chiqaradi.",
          example:
            "Keysda 12 oʻqituvchi bitta toʻplamni yordamchi bilan, boshqasini esa usiz tahlil qildi: 43 daqiqaga qarshi 28 daqiqa. 26 daqiqalik maqsadga erishilmadi, 34 daqiqalik chegaradan oshilmadi — hukm: «qisman samara». Intervyular farqni tushuntirdi: oʻqituvchilar tahlilga hali ishonmagani uchun yechimlarni baribir qayta oʻqishdi.",
        },
        {
          h: "4-qadam. M4: natija ilmiy hissa sifatida",
          figure: {
            kind: "formula",
            title: "Allaqachon qilingan ishdan maqola (IMRaD)",
            parts: [
              { label: "Introduction", value: "Muammo pasporti va analoglar" },
              { label: "Methods", value: "Aprobatsiya protokoli" },
              { label: "Results", value: "Aprobatsiya hisoboti" },
              { label: "Discussion", value: "Cheklovlar va keyingi qadam" },
            ],
          },
          p: [
            "Nima uchun: ishlaydigan prototip hali fan emas. Ilmiy hissa — mahsulot nomini olib tashlasangiz ham toʻgʻri boʻlib qoladigan yangi tekshiriladigan bilim.",
            "15-dars — ilmiy yoʻnalish: tadqiqot savoli (RQ), protokol boʻyicha adabiyot qidirish, qayta hikoya qilish oʻrniga sintez, ablyatsiya — komponentlarni bittadan oʻchirish — va IMRaD boʻyicha maqola skeleti. Noldan yozish shart emas: boʻlimlar kursdagi natijalaringizda tayyor turibdi.",
          ],
          rule: "12 ishtirokchi — samaradorlik isboti emas, pilot tadqiqot. Ishni oʻz nomi bilan ataing.",
          example:
            "Keys savoli: tipik xatolarning aniq xaritasi tahlil vaqti va oʻtkazib yuborishlar soniga qanday taʼsir qiladi? Ablyatsiya raqam bilan javob berdi: xatolar xaritasisiz oltin toʻplamdagi Recall 90% dan 67% ga tushadi.",
        },
        {
          h: "5-qadam. M5: kim toʻlaydi va keyin nima qilish kerak",
          figure: {
            kind: "equation",
            title: "Yordamchining xususiy maktabga oyiga beradigan foydasi",
            ops: ["×", "=", "×", "="],
            items: [
              { value: "15 daq", label: "bitta toʻplamda tejaladi" },
              { value: "52", label: "oyiga toʻplam" },
              { value: "13 soat", label: "oyiga" },
              { value: "5 000 ₸", label: "bir soat narxi" },
              { value: "65 000 ₸", label: "oyiga foyda" },
            ],
          },
          p: [
            "Nima uchun: yaxshi mahsulot oʻz-oʻzidan sotilmaydi. Yopilgan 111 ta startapning 35% i mahsuloti bozorga kerak emasligini juda kech bilgan.",
            "M5 — startap yoʻnalishi: foydalanuvchini xaridordan ajratish, foydani pulda ifodalash, bozorni pastdan yuqoriga hisoblash va yunit-iqtisodiyotni hisoblash (LTV / CAC kamida 3), talab dalillari zinapoyasidan koʻtarilish, 3 daqiqalik pitch va toʻxtash mezonlari bor 90 kunlik reja tuzish.",
          ],
          rule: "Odamlar nima deganini emas, nima qilganini hisobga olishadi: niyat xati maqtovdan salmoqliroq.",
          example:
            "Keysda foydalanuvchi — oʻqituvchi, toʻlovchi esa xususiy maktab: taxminan 65 000 ₸ foyda evaziga oyiga 25 000 ₸ obuna. LTV / CAC = 4,4, lekin bozor — yiliga 22,5 mln ₸: bu venchur kompaniya emas, kichik biznes va bunday halol xulosa ham natija.",
        },
        {
          h: "Butun kurs davomida amal qiladigan qoidalar",
          figure: {
            kind: "contrast",
            title: "Kurs SI bilan qanday ishlashni soʻraydi",
            bad: "Mumkin emas",
            good: "Kerak",
            rows: [
              [
                "Oʻquvchilarning real maʼlumotlarini chatga joylash",
                "Faqat sintetik yoki anonimlashtirilgan maʼlumotlar",
              ],
              [
                "API kalitini kodda yoki chatda saqlash",
                "Kalit — serverdagi muhit oʻzgaruvchisida",
              ],
              [
                "Model javobini fakt sifatida qabul qilish",
                "Manba boʻyicha yoki misollar toʻplamida tekshirish",
              ],
              [
                "Agentga qaytarib boʻlmaydigan harakat berish",
                "Qaytarib boʻlmaydigan harakat — faqat inson tugmasi bilan",
              ],
            ],
          },
          p: [
            "Bu qoidalar barcha darslar va barcha loyihalar uchun bir xil. Ular maʼlumotlari prototip orqali oʻtadigan odamlarni, sizning pulingiz va obroʻingizni himoya qiladi.",
          ],
          list: [
            "Agentga faqat kerakli repozitoriyga kirish huquqi beriladi: minimal huquqlar.",
            "Agent bilan ishlash jurnalini yuriting va SIdan foydalanganingizni halol oshkor qiling.",
          ],
          rule: "Qaror qiluvchi va javob beruvchi — inson. SI qoralama tayyorlaydi, siz uni tekshirib, qabul qilasiz.",
        },
      ],
      terms: [
        [
          "Muammo",
          "Aniq bir odamning raqamlarda ifodalangan yoʻqotishi: kim, qachon, nimani yoʻqotadi, qancha, qanchalik tez-tez",
        ],
        ["Oq dogʻ", "Odamlar uchun muhim, lekin analoglar qilmaydigan narsa; yangilikning asosi"],
        ["Gipoteza", "Nima va qanchaga oʻzgaradi: baza, maqsad va rad etish mezoni bilan"],
        ["Baseline", "Yechimdan oldingi metrika qiymati, oʻlchov orqali olingan"],
        ["Workflow", "Model qadamlardan biri boʻlgan maʼlum qadamlar zanjiri"],
        [
          "Ishlab chiqish agenti",
          "Topshiriqlaringiz boʻyicha kod yozadigan dastur; javobgar — siz",
        ],
        ["MVP", "Gipotezani tekshirish uchun boshidan oxirigacha bitta ssenariy"],
        [
          "Precision / Recall",
          "Topilganlar ichida toʻgʻrilarining ulushi / hammasi ichida topilganlarning ulushi",
        ],
        ["Aprobatsiya", "Foydani real odamlarda oldindan yozilgan protokol boʻyicha tekshirish"],
        ["Ilmiy hissa", "Mahsulot tavsifi emas, yangi tekshiriladigan bilim"],
        ["LTV / CAC", "Mijozning butun davr davomidagi qiymati / uni jalb qilish narxi"],
      ],
      templates: [
        {
          name: "Bir sahifalik loyiha rejasi",
          body: "Muammo: [kim] [vaziyat]da [qanchalik tez-tez] [qancha] yoʻqotadi\nGipoteza: [metrika] [baza]dan [maqsad]gacha; [rad etish chegarasi] boʻlsa, notoʻgʻri\nAgent: kirish → [qadamlar] → natija; inson [nimani] hal qiladi\nModelga beriladigan maʼlumotlar: [nima uzatiladi va nega uni uzatish mumkin]\nAprobatsiya: [kim, nechta ishtirokchi, nimani oʻlchaymiz]\nIlmiy hissa: [mahsulot nomisiz yangi bilim]\nXaridor: [kim toʻlaydi, qancha, qaysi harakat talabni isbotlaydi]",
        },
        {
          name: "Besh qismli gipoteza",
          body: "Biz ishonamizki, [kim] uchun [yechim] [metrika]ni [baza]dan [maqsad]gacha oʻzgartiradi, chunki [mexanizm]. Agar [rad etish chegarasi] boʻlsa, gipoteza notoʻgʻri.",
        },
        {
          name: "Prompt: rejaning zaif joylarini top",
          body: "Mana mening loyiham rejasi: [reja]. Uning eng zaif 3 ta joyini top: raqam yoʻq joyni, yechim oldindan tanlangan joyni, xulosa maʼlumotlardan kengroq joyni. Yangi funksiyalar taklif qilma va rejani maqtama.",
        },
      ],
      practice: {
        title: "Bir sahifalik loyiha rejasi",
        minutes: 50,
        steps: [
          "1-qadam. Muammoni formula boʻyicha va gipotezani yozing: baza, maqsad va rad etish chegarasi. Oʻlchov boʻlmasa, raqamni taxmin deb belgilang. (12 daq)",
          "2-qadam. Agentni chizing: kirish, 2–4 qadam, natija. Inson nimani hal qilishini va modelga qanday maʼlumotlar berilishini belgilang. (12 daq)",
          "3-qadam. Aprobatsiyani rejalashtiring: ishtirokchilar kim, ular nechta va nimani oʻlchaysiz. (10 daq)",
          "4-qadam. Ilmiy hissani mahsulot nomisiz bitta jumlada ifodalang. (6 daq)",
          "5-qadam. Xaridorni, narxni va talabni isbotlaydigan bitta harakatni ayting. (10 daq)",
        ],
        deliverable:
          "Bir sahifalik loyiha rejasi: muammo, gipoteza, agent sxemasi, aprobatsiya rejasi, ilmiy hissa va xaridor.",
      },
      homework: [
        "1-qadam. Kasbingizdagi bitta odam bilan muammo oxirgi marta uning vaqtini olgan holat haqida gaplashing va uning raqamlarini yozib oling.",
        "5-qadam. Rejadagi har bir boʻsh katakni kursning qaysi darsi toʻldirishini belgilang.",
      ],
      checklist: [
        "Muammo raqamlar bilan yozilgan: kim, qachon, qancha, qanchalik tez-tez.",
        "Gipotezada baza, maqsad va rad etish chegarasi bor.",
        "Agent sxemasida model nima qilishi va inson nimani hal qilishi koʻrinadi.",
        "Modelga faqat anonimlashtirilgan yoki sintetik maʼlumotlar beriladi.",
        "Aprobatsiya rejasida ishtirokchilar, ularning soni va oʻlchash usuli koʻrsatilgan.",
        "Xaridor va talabni isbotlaydigan harakat koʻrsatilgan.",
      ],
      mistakes: [
        "Texnologiyadan boshlash: agent kimning yoʻqotishini qisqartirishini bilmay, «agent yarataman» deyish.",
        "Bazani oʻlchovdan emas, intervyudan olish.",
        "Qadamlar zanjiri yetarli boʻlgan joyda avtonom agent qurish.",
        "Muvaffaqiyatli namoyishni foyda isboti deb hisoblash.",
        "Foydalanuvchini xaridor bilan adashtirish va «qancha toʻlagan boʻlardingiz?» deb soʻrash.",
      ],
      quiz: [
        {
          q: "Intervyudagi qaysi savol xushmuomala javobni emas, faktni beradi?",
          options: [
            "Ishlarni tahlil qilish uchun SI-yordamchidan foydalangan boʻlarmidingiz?",
            "Ishlar toʻplamini oxirgi marta tahlil qilish necha daqiqa davom etdi?",
            "Ishlarni tahlil qilish koʻp vaqt olishiga qoʻshilasizmi?",
          ],
          correct: 1,
          why: "Yaqin oʻtmish haqidagi savol raqam beradi. Kelajak va rozilik haqidagi savollar xushmuomalalik yigʻadi.",
        },
        {
          q: "Rad etish mezonini nega eksperimentdan oldin yozishadi?",
          options: [
            "Keyin natijani tushuntirish osonroq boʻlishi uchun",
            "Har qanday natijani keyinchalik muvaffaqiyat deb atab boʻlmasligi uchun",
            "Buni taqdimot shabloni talab qiladi",
          ],
          correct: 1,
          why: "Maʼlumotlardan keyin oʻylab topilgan chegarani maʼlumotlarga moslashtirishadi.",
        },
        {
          q: "Tahlil qadamlari har bir yechim uchun bir xil. MVP da nimani qurish kerak?",
          options: [
            "Qadamlarni oʻzi tanlaydigan avtonom agentni",
            "Model qadamlardan biri boʻlgan qadamlar zanjirini (workflow)",
            "Bir-biri bilan bahslashadigan bir nechta agentni",
          ],
          correct: 1,
          why: "Agar yoʻl oldindan maʼlum boʻlsa, workflow oddiyroq, arzonroq va ishonchliroq. Agent keyingi qadam oraliq natijaga bogʻliq boʻlganda kerak.",
        },
        {
          q: "Ishlab chiqish agenti: «Tayyor, hammasi ishlayapti» deb xabar berdi. Keyin nima qilasiz?",
          options: [
            "Darhol merge qilish: agent oʻzi tekshirdi",
            "Diff ni koʻrib chiqish va ssenariydan qoʻlda oʻtish",
            "Agentdan yana bir marta tasdiqlashni soʻrash",
          ],
          correct: 1,
          why: "Agentning soʻzi tekshiruv emas. Natija uchun siz javobgarsiz.",
        },
        {
          q: "Toʻplamga 30 ta xato joylashtirilgan. Yordamchi 32 ta joyni koʻrsatdi, ulardan 27 tasi toʻgʻri. Recall nechaga teng?",
          options: ["84%", "90%", "27%"],
          correct: 1,
          why: "Recall — hammasi ichida topilgani: 27 / 30 = 90%. Precision — topilganlar ichida toʻgʻrisi: 27 / 32 = 84%.",
        },
        {
          q: "Maqsad — 26 daqiqa, rad etish chegarasi — 34. Aprobatsiya 28 daqiqani koʻrsatdi, oʻtkazib yuborishlar 13% dan oshmadi. Hukm qanday?",
          options: ["Gipoteza tasdiqlandi", "Qisman samara", "Gipoteza rad etildi"],
          correct: 1,
          why: "Maqsadga erishilmadi, lekin chegaradan oshilmadi: M1 da yozilgan qoida shunday hal qiladi.",
        },
        {
          q: "Quyidagilardan qaysi biri mahsulot tavsifi emas, ilmiy hissa?",
          options: [
            "Biz oʻqituvchilar uchun qulay SI-yordamchi yaratdik",
            "Tipik xatolarning aniq xaritasi oʻtkazib yuborishlarni koʻpaytirmasdan tahlil vaqtini qisqartiradi",
            "Bizning yordamchimiz rus va qozoq tillarida ishlaydi",
          ],
          correct: 1,
          why: "Ilmiy hissa mahsulot nomisiz ham toʻgʻri boʻlib qoladi: bu tekshirish mumkin boʻlgan bilim.",
        },
        {
          q: "Talabni eng kuchli nima isbotlaydi?",
          options: [
            "Taqdimotdagi maqtov",
            "«Albatta sotib olamiz» degan vaʼda",
            "Imzolangan niyat xati yoki pullik pilot",
          ],
          correct: 2,
          why: "Odamlar nima deganini emas, nima qilganini hisobga olishadi.",
        },
      ],
    },
  ],
};
