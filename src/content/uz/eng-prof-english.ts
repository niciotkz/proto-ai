// "Kasbga yoʻnaltirilgan chet tili (ingliz tili)" darslari, oʻzbekcha matn (lotin yozuvi: oʻ va gʻ — U+02BB, tutuq belgisi — U+02BC).
// Manba: ../eng-prof-english.ts; material: ../eng-prof-english-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const profEnglishText: EngLessonTexts = {
  reading: {
    title: "Texnik hujjatlarni oʻqish: koʻz yugurtirish, qidirish, sinchiklab oʻqish",
    goal: "Ingliz tilidagi hujjatlardan javobni tez topish: oʻqishning qaysi usuli kerakligini, qaysi soʻzlar boʻyicha qidirishni va javobni oʻz soʻzlaringiz bilan qanday yozishni tushunish.",
    blocks: [
      {
        title: "Oʻqishning uch usuli",
        text: "Hujjatlar birinchi satrdan oxirgisigacha oʻqilmaydi. **Koʻz yugurtirish** (skimming) — sahifa nima haqida ekanini bilish uchun sarlavhalar, kod va ajratilgan matnga koʻz yugurtirish. **Qidirish** (scanning) — aniq soʻz yoki sonni topish, masalan Ctrl+F orqali. **Sinchiklab oʻqish** (close reading) — xatboshini izohlari va standart qiymatlari bilan toʻliq oʻqish.\n\nMisolda — agentimizning `checker` paketidagi `check_steps()` funksiyasi maʼlumotnomasi. Koʻz yugurtirish funksiya xatolar roʻyxatini qaytarishini koʻrsatadi, sinchiklab oʻqish esa `strict` yoqilmagan boʻlsa, `=` siz qadam oʻtkazib yuborilishini.",
      },
      {
        title: "Signal soʻzlar",
        text: "Hujjatlarda birinchi navbatda qaraladigan signal soʻzlar bor: **Note** — muhim tafsilot, **Warning** — xato yoki maʼlumot yoʻqotish xavfi, **Deprecated** — eskirgan va olib tashlanadi, **Changed in version** — xatti-harakat oʻzgargan, **Default** — parametr berilmaganidagi qiymat, **Returns** — funksiya nimani qaytaradi.\n\nShu soʻzlar boʻyicha qidirish qulay: misolda `check_all()` eskirgani va uning oʻrnini `check_set()` egallashi darhol koʻrinadi.",
      },
      {
        title: "Javob oʻz soʻzlaringiz bilan",
        text: "Topgan javobni qisqa yozing: savol, qayerdan topdingiz, oʻz soʻzlaringiz bilan javob va havola. Qayta hikoya qilish tushunishni koʻchirishdan yaxshiroq tekshiradi: agar soddaroq ayta olmasangiz, xatboshi hali tushunilmagan.\n\nQayta hikoya qilish uchun oddiy qurilmalar yetarli: **It returns…**, **If…, it…**, **By default…**. Notanish soʻzlarni hujjatdagi misoli bilan loyiha glossariysiga yozib boring — kurs oxirida u sizning lugʻatingizga aylanadi.",
      },
    ],
    parsons: "Hujjatlardan javob qidirish rejasini yigʻing: savoldan havolali javobgacha.",
    practice: [
      {
        task: "1 va 2-misollardagi maʼlumotnomadan javoblarni toping va `___` boʻsh joylarini toʻldiring.",
        hint: "`Returns`, `raises` va `Deprecated` soʻzlari boʻyicha qidiring.",
      },
      {
        task: "`check_steps()` qachon xato chiqarishini ingliz tilida oʻz soʻzlaringiz bilan tushuntiring. Hujjatdagi gapni koʻchirmang.",
        hint: "`only in strict mode` qurilmasidan foydalaning va xatoni `ValueError` deb nomlang.",
      },
    ],
    mistakes: [
      "Bitta parametr kerak boʻlganda butun sahifani oʻqish: avval uni qidiruv bilan toping.",
      "**Note** va **Warning** ni oʻtkazib yuborish: «nega ishlamayapti» degan savolga javob koʻpincha ularda boʻladi.",
      "Qayta hikoya qilish oʻrniga hujjatdagi gapni koʻchirish: maʼno tushunilgani koʻrinmaydi.",
    ],
    quiz: [
      {
        q: "`strict` parametrining standart qiymatini bilish kerak. Oʻqishning qaysi usuli mos keladi?",
        options: [
          "Butun sahifani tartib bilan oʻqish",
          "Default soʻzini qidiruv bilan topib, yonidagi satrni oʻqish",
          "Faqat sarlavhalarga qarash",
        ],
        why: "Standart qiymat — aniq fakt: uni signal soʻz boʻyicha qidirib topish tezroq.",
      },
      {
        q: "Hujjatlardagi **Deprecated** belgisi nimani bildiradi?",
        options: [
          "Funksiya eskirgan va olib tashlanadi — uning oʻrnini bosuvchisiga oʻtish kerak",
          "Funksiya avvalgisidan tezroq ishlaydi",
          "Funksiya hali tayyor emas",
        ],
        why: "Deprecated oldindan ogohlantiradi: kod hozircha ishlaydi, lekin keyingi versiyada buziladi.",
      },
      {
        q: "Topilgan javobni nima uchun oʻz soʻzlaringiz bilan qayta hikoya qilish kerak?",
        options: [
          "Shunday qisqaroq",
          "Buni GitHub talab qiladi",
          "Qayta hikoya maʼno tushunilganini koʻrsatadi",
        ],
        why: "Xatboshini soddaroq ayta olmasangiz, unda tushunilmagan soʻz yoki shart qolgan.",
      },
    ],
    layer:
      "Loyihaning `docs/glossary.md` glossariysini boshlang: mahsulot foydalanadigan kutubxonalar hujjatlaridan 10 ta inglizcha atama, har birida tarjima va manbaga havolali misol gap.",
  },

  "doc-types": {
    title: "Hujjat janrlari: tutorial, how-to, reference, explanation",
    goal: "Hujjatlarning toʻrt janrini maqsadi va tili boʻyicha farqlash, keraklisini ochish va har bir janrda uning oʻz soʻzlari bilan yozish.",
    blocks: [
      {
        title: "Toʻrt janr — toʻrt maqsad",
        text: "Yaxshi loyihalarning hujjatlari toʻrt janrga boʻlinadi (Diátaxis yondashuvi). **Tutorial** bitta uzluksiz misol orqali noldan oʻrgatadi. **How-to guide** bitta vazifani qadamma-qadam hal qiladi. **Reference** parametrlar, qiymatlar va xatolarni aniq tavsiflaydi. **Explanation** «nega shunday qurilgan» degan savolga javob beradi.\n\nMisolda — `checker` hujjatlarining toʻrtta sahifasi boshlanishi. Janr birinchi satrdan koʻrinadi: «In this tutorial…», «How to…», funksiya signaturasi, «Why…».",
      },
      {
        title: "Har bir janrning oʻz tili bor",
        text: "Tutorial oʻquvchi bilan gaplashadi: **we**, **let's**, **you will**. How-to buyruq gaplardan iborat: **Run…**, **Open…**, **Choose…**. Reference hozirgi zamonda va ortiqcha soʻzlarsiz yoziladi: **Returns…**, **Default:**. Explanation mulohaza yuritadi: **because**, **so**, **this means**.\n\nMisol `--out` parametri haqidagi bitta faktni toʻrt janrda koʻrsatadi.",
      },
      {
        title: "Qaysi sahifani ochish kerak",
        text: "Tanlov vazifaga bogʻliq. Vositani oʻrganyapsiz — tutorial. Hozir bitta amalni bajarish kerak — how-to. Parametr yoki standart qiymatni tekshirish — reference. Yechim nega shundayligini tushunish — explanation.\n\nOʻz mahsulotingiz hujjatlarida janrlarni aralashtirmang: uzun tushuntirishli koʻrsatma shoshayotgan odamga xalaqit beradi, misolsiz maʼlumotnoma esa oʻrganayotganga.",
      },
    ],
    parsons:
      "How-to guide ni yigʻing: sarlavha, tayyorgarlik, uchta qadam va hisobot boʻsh boʻlsa nima qilish kerakligi.",
    practice: [
      {
        task: "Beshta sahifaning har birining janrini aniqlang va uni `___` oʻrniga yozing.",
        hint: "Birinchi soʻzlarga qarang: `How to`, funksiya signaturasi, `In this tutorial`, `Why`.",
      },
      {
        task: "Maʼlumotnomadagi satrni how-to guide qadami sifatida qayta yozing: buyruqli buyruq gap.",
        hint: "Feʼldan boshlang, masalan `Use`, va `--out` ni saqlang.",
      },
    ],
    mistakes: [
      "How-to ni feʼlli qisqa qadamlar oʻrniga hikoya («avval biz oʻyladik…») sifatida yozish.",
      "Parametr qiymatini tutorial dan qidirish: aniq maʼlumotlar reference da boʻladi.",
      "Bitta sahifada oʻqitish, koʻrsatma va maʼlumotnomani aralashtirish.",
    ],
    quiz: [
      {
        q: "Sahifa `How to export a report to PDF` soʻzlari bilan boshlanadi. Bu qaysi janr?",
        options: ["Tutorial", "Reference", "How-to guide"],
        why: "How-to bitta aniq vazifani qadamma-qadam hal qiladi va sarlavha shu vazifani nomlaydi.",
      },
      {
        q: "`Returns…` va `Default:` iboralari qaysi janrga xos?",
        options: ["Reference", "Tutorial", "Explanation"],
        why: "Maʼlumotnoma funksiya nimani qabul qilib, nimani qaytarishini qisqa va aniq tavsiflaydi.",
      },
      {
        q: "Talaba vosita bilan birinchi marta tanishmoqda. U qaysi sahifadan boshlashi kerak?",
        options: ["Reference dan", "Tutorial dan", "Explanation dan"],
        why: "Tutorial bitta misol orqali noldan olib boradi va vositani oldindan bilishni talab qilmaydi.",
      },
    ],
    layer:
      "Mahsulotingizning boʻlajak hujjatlarini janrlar boʻyicha toʻrt boʻlimga ajrating va har biri uchun bir satrdan yozing: unda nima boʻladi va u kim uchun.",
  },

  "api-reference": {
    title: "API maʼlumotnomasi va kod misollarini oʻqish",
    goal: "API maʼlumotnomasini — soʻrov, parametrlar, javob va xatolarni — oʻqish va uni ingliz tilida uch gapda qayta hikoya qilish.",
    blocks: [
      {
        title: "Maʼlumotnoma nimadan iborat",
        text: "API maʼlumotnomasidagi yozuv odatda bir xil tuziladi: metod va yoʻl (`POST /check`), maqsadi haqida bitta satr, turi va **required** yoki **optional** belgisi bilan soʻrov parametrlari, javob va xato kodlari. Uni jadval kabi oʻqing: avval majburiy parametrlar, soʻng standart qiymatlar, soʻng xatolar.\n\nMisolda `POST /check` ning ikkita majburiy va bitta ixtiyoriy parametri bor, 404 va 422 xatolari esa «bunday ish yoʻq» va «qadamni oʻqib boʻlmadi» holatlarini farqlaydi.",
      },
      {
        title: "Misol — matndan oldin",
        text: "Soʻrov misoli koʻpincha tavsifdan tushunarliroq: unda maʼlumotlar aslida qanday koʻrinishi bilinadi. Misolni maʼlumotnoma bilan solishtiring: unda qaysi maydonlar bor, qaysilari tushib qolgan va javobda nima keldi.\n\nMisolda bitta qadam `2/4 + 1/4 = 3/8` yuborildi va agent maslahati bilan `fractions` turidagi bitta xatoni qaytardi. `strict` maydoni yuborilmagan — demak, standart qiymat amal qiladi.",
      },
      {
        title: "Uch gapda qayta hikoya",
        text: "Endpoint ning qisqa qayta hikoyasi quyidagi andoza boʻyicha quriladi: nimani qabul qiladi (**takes**), nimani qaytaradi (**returns**), xato boʻlganda nima boʻladi (**if…**). Hozirgi zamon va uchinchi shaxsdan foydalaning.\n\nBunday qayta hikoya README da, pull request tavsifida va loyiha himoyasida asqotadi: tinglovchi 15 soniyada endpoint nima qilishini tushunadi.",
      },
    ],
    parsons:
      "`POST /check` maʼlumotnoma yozuvini yigʻing: yoʻl, maqsad, soʻrov tanasi, javob, xatolar va misol.",
    practice: [
      {
        task: "1-misoldagi maʼlumotnoma boʻyicha `POST /check` qayta hikoyasidagi `___` boʻsh joylarini toʻldiring.",
        hint: "Majburiy parametrlar — `work_id` va `steps`; yoʻq ish uchun kodni `Errors` boʻlimidan qidiring.",
      },
      {
        task: "`GET /report/{set_id}` maʼlumotnomasini `Summary:` satridan keyin ikki-uch gapda qayta hikoya qiling.",
        hint: "Andoza: `takes`, `returns`, `If there is no`.",
      },
    ],
    mistakes: [
      "**required** belgisini sezmaslik: majburiy maydoni yoʻq soʻrov xato qaytaradi.",
      "Xatolar boʻlimini oʻtkazib yuborish: nima notoʻgʻri ketgani haqidagi savolga javob shunda.",
      "Maʼlumotnomani uch gap oʻrniga uzun qayta hikoya qilish: nimani qabul qiladi, nimani qaytaradi, xato boʻlganda nima boʻladi.",
    ],
    quiz: [
      {
        q: "Parametrdagi **optional** belgisi nimani bildiradi?",
        options: [
          "Uni yubormaslik mumkin — unda standart qiymat amal qiladi",
          "U faqat sarlavhada yuboriladi",
          "U eskirgan",
        ],
        why: "Ixtiyoriy parametrni tushirib qoldirish mumkin: unda server Default belgisidagi qiymatni oladi.",
      },
      {
        q: "`POST /check` 422 ni qaytardi. Darsdagi maʼlumotnoma boʻyicha bu nimani bildiradi?",
        options: [
          "Bunday work_id li ish yoʻq",
          "Server haddan tashqari yuklangan",
          "Qadamlardan birini oʻqib boʻlmadi",
        ],
        why: "Errors boʻlimida 422 kodi oʻqib boʻlmaydigan qadam, 404 esa yoʻq ish sifatida tavsiflangan.",
      },
      {
        q: "Endpoint qayta hikoyasining birinchi gapini qaysi feʼl ochadi?",
        options: ["Raises", "Takes", "Deprecated"],
        why: "Qayta hikoya endpoint nimani qabul qilishidan boshlanadi, soʻng u nimani qaytarishi aytiladi.",
      },
    ],
    layer:
      "`docs/api.md` da mahsulotingizning bitta endpoint ini dars andozasi boʻyicha tavsiflang: maqsadi, required va optional belgili parametrlar, javob, xatolar va soʻrov misoli.",
  },

  readme: {
    title: "README: maqsad, oʻrnatish, ishga tushirish misoli",
    goal: "Notanish odam 5 daqiqada loyiha nima qilishini tushunib, uni oʻrnatib, birinchi natijani koʻradigan README yozish.",
    blocks: [
      {
        title: "README javob beradigan toʻrt savol",
        text: "README toʻrt savolga tartib bilan javob beradi: bu nima (bir satr), nima uchun (qaysi muammoni hal qiladi), qanday oʻrnatish va qanday ishga tushirish. Undan keyin — litsenziya va loyihaga qanday yordam berish mumkinligi.\n\nTavsifning birinchi satri eng muhimi: u repozitoriylar roʻyxatida va qidiruvda koʻrinadi. Misolda u uchinchi shaxsdagi feʼl bilan boshlanadi — **Finds errors…** — va agent nima qilishini darhol aytadi. **Why** boʻlimi sonlarni keltiradi: toʻplamga 43 va 26 daqiqa.",
      },
      {
        title: "Hozirgi zamon va buyruq mayli",
        text: "README da ikki grammatika bor. Loyiha nima qiladi — uchinchi shaxsdagi **Present Simple**: **Checks**, **Shows**, **Finds**. Oʻquvchi nima qilishi kerak — buyruq mayli: **Install**, **Run**, **Open**. «Biz», «men» va kelasi zamon kerak emas: **We made a program which will check…** gapi **Checks…** ga aylanadi.\n\nMisol shunday ikkita tuzatishni koʻrsatadi: gaplar qisqarib, aniqroq boʻladi.",
      },
      {
        title: "Natijani koʻrsating",
        text: "**Usage** boʻlimi buyruq bilan tugamaydi: odam ishga tushirgandan keyin nimani koʻrishini yozing (**You should see:**). Shunda oʻquvchi hammasi ishlayotganini tushunadi va natija boshqacha boʻlsa, xatoni sezadi.\n\nBuyruqlarni gap ichida emas, alohida kod bloklarida yozing: ular butunligicha koʻchiriladi.",
      },
    ],
    parsons: "README boʻlimlarini odatiy tartibda joylashtiring: nomidan litsenziyagacha.",
    practice: [
      {
        task: "README uchun agentning bir satrlik tavsifini yozing: uchinchi shaxsdagi feʼldan boshlang, «I» va «we» ishlatmang.",
        hint: "`Finds` yoki `Checks` dan boshlang.",
      },
      {
        task: "`## Installation` va `## Usage` boʻlimlarini toʻldiring: buyruqlar va foydalanuvchi nimani koʻrishi.",
        hint: "`pip install`, `python -m checker` va `You should see` iborasi kerak.",
      },
    ],
    mistakes: [
      "README ni loyiha nima qilishi haqidagi bir satr oʻrniga uning yaratilish tarixidan boshlash.",
      "Buyruqlarni kutilgan natijasiz berish: oʻquvchi hammasi chiqqanini tushunmaydi.",
      "«we will», «our program will» deb yozish: README da hozirgi zamon kerak.",
    ],
    quiz: [
      {
        q: "README tavsifi uchun qaysi boshlanish yaxshiroq?",
        options: [
          "We made a program which will check works",
          "Checks students' math works step by step",
          "This is my project",
        ],
        why: "Uchinchi shaxsdagi feʼl loyiha nima qilishini darhol aytadi.",
      },
      {
        q: "Usage boʻlimida ishga tushirish buyrugʻidan keyin nimani qoʻshish kerak?",
        options: [
          "Loyiha tarixini",
          "Mualliflar roʻyxatini",
          "Ishga tushirgandan keyin foydalanuvchi nimani koʻrishini",
        ],
        why: "Kutilgan natija oʻrnatish toʻgʻri oʻtganini koʻrsatadi.",
      },
      {
        q: "Oʻrnatish qadamlarida feʼlning qaysi shakli kerak?",
        options: [
          "Buyruq mayli: Install, Run",
          "Kelasi zamon: will install",
          "Oʻtgan zamon: installed",
        ],
        why: "Qadamlar — oʻquvchiga koʻrsatmalar, shuning uchun buyruq mayli kerak.",
      },
    ],
    layer:
      "Mahsulot repozitoriysining inglizcha README sini yozing: bir satrlik tavsif, pilot sonlari bilan Why boʻlimi, oʻrnatish, kutilgan natijali ishga tushirish va litsenziya.",
  },

  issues: {
    title: "Issue: takrorlash qadamlari, kutilgan va haqiqiy natija",
    goal: "Begona dasturchi savolsiz takrorlay oladigan xato hisobotini yozish va yangi funksiyani xushmuomalalik bilan taklif qilish.",
    blocks: [
      {
        title: "Takrorlash mumkin boʻlgan hisobot",
        text: "Yaxshi bug report sarlavha, takrorlash qadamlari (**Steps to reproduce**), kutilgan xatti-harakat (**Expected behavior**), haqiqiy xatti-harakat (**Actual behavior**) va muhitdan iborat: dastur, til va tizim versiyalari.\n\nSarlavha nima va qachon sodir boʻlishini nomlaydi: «hisobotdagi xato» emas, **Correct step is marked as an error when the answer is not reduced**. Qadamlar buyruq maylidagi raqamlangan roʻyxat bilan yoziladi — shunda ularni birma-bir bajarish mumkin.",
      },
      {
        title: "«Ishlamayapti» oʻrniga aniq feʼllar",
        text: "**doesn't work** iborasi dasturchiga hech narsa demaydi. Aynan nima sodir boʻlishini tasvirlang: **stops with**, **returns**, **shows**, **is marked as** — va xato matnini toʻliq keltiring.\n\nKutilgani hozirgi zamonda yoziladi (**The step is marked as correct**), haqiqiysi ham — sonlar va iqtiboslar bilan: **The report shows 7 errors; the works contain 5**.",
      },
      {
        title: "Funksiya soʻrash va odob",
        text: "Yangi funksiya taklifi foydadan boshlanadi: **It would be helpful to…, so that…**, yechim esa savol bilan taklif qilinadi: **Would a --format csv option work?** Bitta issue — bitta muammo. Yozishdan oldin oʻxshashlarini qidiring: takror issue yopiladi.\n\n**I'm happy to open a pull request** iborasi faqat soʻrab qolmay, yordam berishga tayyor ekaningizni koʻrsatadi.",
      },
    ],
    parsons:
      "Xato haqidagi issue ni yigʻing: sarlavha, takrorlash qadami, kutilgan va haqiqiy xatti-harakat.",
    practice: [
      {
        task: "«It doesn't work!!!» issue sarlavhasini nima va qachon buzilishi tushunarli boʻladigan qilib qayta yozing.",
        hint: "Amal va shartni nomlang: `when`, `if` yoki `after`.",
      },
      {
        task: "Issue yozing: papkada 10 ta ish bor, lekin hisobot 11 ta ish tekshirilganini aytadi — `.DS_Store` yashirin fayli ish sifatida sanalgan.",
        hint: "Qadamlarni `1.` deb raqamlang, kutilgan va haqiqiy xatti-harakatda esa `Checked 10 works` va `Checked 11 works` ni iqtibos qiling.",
      },
    ],
    mistakes: [
      "Qadamlarsiz «doesn't work» deb yozish: dasturchi xatoni takrorlay olmaydi.",
      "Bitta issue ga bir nechta xatoni yigʻish: uni bitta tuzatish bilan yopib boʻlmaydi.",
      "Dastur va tizim versiyasini tushirib qoldirish: xato faqat ulardan birida boʻlishi mumkin.",
    ],
    quiz: [
      {
        q: "Qaysi boʻlim dasturchiga xatoni oʻzida takrorlash imkonini beradi?",
        options: ["Steps to reproduce", "Environment", "Title"],
        why: "Takrorlash qadamlari toza boshlanishdan xatogacha olib boradi.",
      },
      {
        q: "Qaysi issue sarlavhasi yaxshiroq?",
        options: ["Bug!!!", "Export to PDF stops with an error after step 2", "Please fix ASAP"],
        why: "U amalni, natijani va bu qachon sodir boʻlishini nomlaydi.",
      },
      {
        q: "Yangi funksiyani qanday xushmuomalalik bilan taklif qilish mumkin?",
        options: [
          "You must add CSV export.",
          "Add CSV now.",
          "It would be helpful to export the report as CSV.",
        ],
        why: "It would be helpful… qurilmasi foydani tushuntiradi va talab qilmaydi.",
      },
    ],
    layer:
      "Mahsulot repozitoriysida Steps to reproduce, Expected behavior, Actual behavior va Environment boʻlimlari bilan `.github/ISSUE_TEMPLATE/bug_report.md` andozasini yarating va u boʻyicha ikkita haqiqiy issue yozing.",
  },

  "pull-requests": {
    title: "Pull request va kod-review izohlari: xushmuomala va aniq",
    goal: "Pull request ni tekshirish oson boʻladigan qilib tavsiflash, boshqaning kodiga xushmuomala va asosli izoh yozish hamda oʻz kodingizga yozilgan izohlarga javob berish.",
    blocks: [
      {
        title: "Pull request tavsifi",
        text: "Pull request sarlavhasi — oʻzgarish nima qilishi haqidagi buyruq gap: **Count only .txt files as works**. Tavsifda uchta boʻlim bor: **What** (nima oʻzgardi), **Why** (nima uchun, issue ga havola bilan) va **How to test** (qadamma-qadam qanday tekshirish). **Closes #14** satri birlashtirishdan keyin issue ni avtomatik yopadi.\n\nReviewer oʻzgarishni butun kodni oʻqimasdan, tavsifdan tushunishi kerak.",
      },
      {
        title: "Izoh — odam haqida emas, kod haqida",
        text: "Kodga yozilgan izohda kod tasvirlanadi va yechim savol bilan taklif qilinadi: **Could we…?**, **What do you think about…?**, **Maybe…?** Sababini tushuntiring: **…would be faster**. Mayda, didga oid izohlar **nit:** deb belgilanadi — muallif ularni tuzatmasligi mumkin.\n\nMisolda qoʻpol gaplar maʼnosi saqlanib, bahslashish istagi yoʻqoladigan qilib qayta yozilgan.",
      },
      {
        title: "Javoblar va commit xabarlari",
        text: "Izohga qisqa javob beriladi: **Good catch, thanks!** va tuzatish kiritilgan commit, masalan `a3f9c21`. Rozi boʻlmasangiz, tushuntiring: **I kept the list because…** Ohang xotirjam, oqlanishlarsiz.\n\nCommit xabari buyruq maylida, nuqtasiz, 50 belgigacha yoziladi: u «If applied, this commit will…» gapini davom ettiradi.",
      },
    ],
    parsons:
      "Pull request tavsifini yigʻing: sarlavha, What, Why va How to test boʻlimlari hamda issue ni yopadigan satr.",
    practice: [
      {
        task: "Pull request yozing: hisobot endi har bir xato yonida maslahatni koʻrsatadi, issue #21.",
        hint: "`## What`, `## Why`, `## How to test` boʻlimlari va `Closes #21` satri kerak.",
      },
      {
        task: "Kodga yozilgan qoʻpol izohni maʼnosini saqlab, xushmuomala qilib qayta yozing: roʻyxat oʻrniga lugʻatdan foydalanish.",
        hint: "`Could we` bilan boshlang va sababini tushuntiring.",
      },
    ],
    mistakes: [
      "Pull request tavsifini bitta «fixes» soʻzi bilan yozish: reviewer taxmin qilishga majbur boʻladi.",
      "Kodni emas, odamni baholash («sen yana…»).",
      "Izohga indamay yangi commit bilan javob berish: nima va qayerda tuzatilganini yozing.",
    ],
    quiz: [
      {
        q: "Pull request ning qaysi sarlavhasi toʻgʻri yozilgan?",
        options: ["Fixed some stuff", "I have fixed the bug.", "Count only .txt files as works"],
        why: "Nuqtasiz buyruq gap birlashtirish nima qilishini aytadi.",
      },
      {
        q: "Izohdagi **nit:** belgisi nimani bildiradi?",
        options: [
          "Tuzatilmaguncha birlashtirib boʻlmaydigan xato",
          "Mayda, didga oid izoh, uni tuzatmaslik mumkin",
          "Faylni oʻchirish haqidagi iltimos",
        ],
        why: "Nit — nitpick soʻzidan: bu mayda narsa va qaror muallifda qoladi.",
      },
      {
        q: "Pull request tavsifidagi `Closes #14` satri nima qiladi?",
        options: [
          "Birlashtirishdan keyin #14 issue ni yopadi",
          "Pull request ning oʻzini yopadi",
          "#14 tarmogʻini oʻchiradi",
        ],
        why: "GitHub pull request ni issue bilan bogʻlaydi va birlashtirishda uni yopadi.",
      },
    ],
    layer:
      "Repozitoriyga What, Why va How to test boʻlimlari bilan `.github/pull_request_template.md` andozasini qoʻshing va u boʻyicha kursdoshingizning pull request ini ingliz tilida review qiling.",
  },

  precision: {
    title: "Dasturlash leksikasi: harakat feʼllari, modallik, aniqlik",
    goal: "Kod haqida aniq feʼllar bilan gapirish, talablarda majburiy va istalganni farqlash hamda mavhum soʻzlarni oʻlchanadigan soʻzlar bilan almashtirish.",
    blocks: [
      {
        title: "Dasturlash feʼllari",
        text: "Texnik matnlarda turgʻun birikmalar muhim: **raise an error** (make emas), **run the tests**, **open an issue**, **merge a branch**, **return a value**. Feʼldagi xato maʼnoni oʻzgartiradi: **fetch** — tarmoq orqali olish, **store** — saqlash, **render** — chizib koʻrsatish.\n\nAlohida soʻzlarni emas, birikmalarni butunligicha yozib oling: shunda ularni nutqda va matnda ishlatish osonroq.",
      },
      {
        title: "Must, should, may",
        text: "Talablarda modal feʼllar aniq maʼnoga ega (RFC 2119 standarti): **MUST** — majburiy, **MUST NOT** — taqiqlangan, **SHOULD** — istalgan, sababi boʻlsa chetga chiqish mumkin, **MAY** — ixtiyoriy. Spetsifikatsiyalarda ular oddiy nutq bilan adashtirmaslik uchun bosh harflar bilan yoziladi.\n\nMisolda oʻquvchilarning ismlarini modelga yuborish taqiqi — **MUST NOT**: bu istak emas, shaxsga doir maʼlumotlar haqidagi qonun talabi.",
      },
      {
        title: "Mavhum emas, oʻlchanadigan",
        text: "**fast**, **big**, **soon**, **user-friendly** soʻzlarini tekshirib boʻlmaydi. Ularni birligi va sharti bor son bilan almashtiring: **under 2 seconds for a set of 30 works**. Shunda talab testga aylanadi: uni bajarish yoki buzish mumkin.\n\nTekshiruv oddiy: bu gapga avtomatik test yozish mumkinmi? Mumkin boʻlmasa — aniqlashtiring.",
      },
    ],
    parsons: "Talabni qismlardan yigʻing: qachon, kim, nima qiladi va qancha vaqtda.",
    practice: [
      {
        task: "Qavs ichidagi koʻrsatma boʻyicha MUST, MUST NOT, SHOULD yoki MAY ni qoʻying.",
        hint: "`forbidden` — bu `MUST NOT`, `optional` — bu `MAY`.",
      },
      {
        task: "Tezlik va katta fayllar haqidagi mavhum talabni sonlar va birliklar bilan oʻlchanadigan qilib qayta yozing.",
        hint: "`fast` va `big` ni olib tashlang, `MB` da hajm va `seconds` da vaqt qoʻshing.",
      },
    ],
    mistakes: [
      "**raise an error** oʻrniga **make an error**, **make a commit** oʻrniga **do a commit** deb yozish.",
      "**must** va **should** ni adashtirish: majburiy talab istakka aylanadi.",
      "Talablarda **fast** va **easy** soʻzlarini qoldirish: ularni test bilan tekshirib boʻlmaydi.",
    ],
    quiz: [
      {
        q: "Koddagi istisno uchun qaysi birikma toʻgʻri?",
        options: ["make an error", "raise an error", "do an error"],
        why: "Koddagi istisno «koʻtariladi» — raise; make a mistake odam haqida aytiladi.",
      },
      {
        q: "Talabda taqiq qanday yoziladi?",
        options: ["MUST NOT", "SHOULD NOT maybe", "MAY NOT"],
        why: "MUST NOT — RFC 2119 boʻyicha mutlaq taqiq.",
      },
      {
        q: "Qaysi talabni tekshirish mumkin?",
        options: [
          "The app must be fast",
          "The app should be user-friendly",
          "The report must open in under 2 seconds",
        ],
        why: "Son va birlik talabni testga aylantiradi.",
      },
    ],
    layer:
      "Mahsulotga qoʻyiladigan talablarni `docs/requirements.md` da ingliz tilida qayta yozing: har biri MUST, SHOULD yoki MAY bilan va iloji boʻlsa son va birlik bilan.",
  },

  numbers: {
    title: "Texnik matnlarda sonlar, birliklar, taqqoslashlar va shartlar",
    goal: "Ingliz tilidagi texnik matnlarda qabul qilinganidek sonlarni toʻgʻri yozish va aytish, natijalarni taqqoslash va shartlarni tasvirlash.",
    blocks: [
      {
        title: "Sonlar qanday yoziladi va oʻqiladi",
        text: "Ingliz tilida xonalar vergul bilan, kasr qismi esa nuqta bilan ajratiladi: **1,250** — bir ming ikki yuz ellik, **0.6** — nol butun oʻndan olti. Foizlar **percent** deb oʻqiladi, birliklar odatda qisqartiriladi: **26 min**, **2.5 MB**. Tenge soʻz bilan yoki valyuta kodi bilan yoziladi: **25,000 tenge** yoki **KZT**.\n\nMisolni tinglang: sonlar raqamma-raqam emas, butunligicha aytiladi.",
      },
      {
        title: "Taqqoslashlar",
        text: "Natijalar **from … to …**, **… less than …**, **twice as fast**, **by … minutes** qurilmalari bilan taqqoslanadi. Foizlar bilan ehtiyot boʻling: vaqtning 43 dan 26 daqiqaga tushishi — bu **17 minutes less** yoki **about 40% less time**, «40% tezroq» emas.\n\nMisolda pilot tasvirlangan: avval mutlaq sonlar, soʻng farq, soʻng foiz.",
      },
      {
        title: "Shartlar",
        text: "Dasturning xatti-harakati hozirgi zamondagi shart gaplar bilan tasvirlanadi: **If a step has no equals sign, the checker skips it.** **if** dan tashqari **when** (har safar), **unless** (agar … boʻlmasa) va **as long as** (… ekan) kerak boʻladi.\n\nBunday gaplarda **if** dan keyin **will** qoʻyilmaydi: toʻgʻrisi **If the set is empty, the agent returns…**",
      },
    ],
    parsons: "Grafik tavsifini yigʻing: unda nima bor, avval, keyin, farq va xulosa.",
    practice: [
      {
        task: "Pilot maʼlumotlari boʻyicha boʻsh joylarni toʻldiring: qoʻlda 43 daqiqa, agent bilan 26 daqiqa.",
        hint: "`from 43 to 26`, `17 minutes less` va foizlar kerak.",
      },
      {
        task: "12 ta oʻqituvchi ishtirokidagi pilot natijalarini 3–4 gapda tasvirlang: avval, keyin va foizdagi farq.",
        hint: "`fell` dan foydalaning, `43` va `26` daqiqani hamda `12 teachers` ni nomlang.",
      },
    ],
    mistakes: [
      "Kasr qismini vergul bilan yozish: ingliz tilida **2,5 MB** «yigirma besh» deb oʻqiladi.",
      "**less time** va **faster** ni adashtirish: 40% kam vaqt 40% tezroq degani emas.",
      "Shartlarni tasvirlashda **if** dan keyin **will** qoʻyish.",
    ],
    quiz: [
      {
        q: "«Ikki butun oʻndan besh megabayt» ingliz tilida qanday yoziladi?",
        options: ["2.5 MB", "2,5 MB", "2:5 MB"],
        why: "Kasr qismi nuqta bilan ajratiladi, vergul esa minglarni ajratadi.",
      },
      {
        q: "Vaqt 43 dan 26 daqiqaga tushdi. Buni qanday aniq aytish mumkin?",
        options: ["The agent is 40% faster", "The time is 40% more", "The time is about 40% less"],
        why: "17 daqiqalik farq dastlabki 43 ning taxminan 40% i: bu tezlik emas, kamroq vaqt.",
      },
      {
        q: "Qaysi shart gap toʻgʻri?",
        options: [
          "If the set will be empty, the agent returns nothing",
          "If the set is empty, the agent returns nothing",
          "If the set empty, the agent will returns nothing",
        ],
        why: "Dastur xatti-harakatini tasvirlashda if dan keyin hozirgi zamon qoʻyiladi.",
      },
    ],
    layer:
      "Pilot hisoboti uchun mahsulotingizning asosiy grafigini ingliz tilida tasvirlang: nima koʻrsatilgan, avval, keyin va sonlar hamda foizlardagi farq.",
  },

  "false-friends": {
    title: "Tarjimonning soxta doʻstlari va tipik xatolar",
    goal: "Tarjimonning soxta doʻstlarini hamda rus va oʻzbek tilida soʻzlashuvchi dasturchilarning tipik grammatik xatolarini tanish va mashina tarjimasini tahrir qilish.",
    blocks: [
      {
        title: "Soxta doʻstlar",
        text: "Rus tilidagi (va oʻzbek tiliga kirgan) soʻzlarga oʻxshash soʻzlar koʻpincha boshqa maʼnoni bildiradi. **Realize** — «anglamoq», funksiyani «amalga oshirish» (realizatsiya qilish) esa — **implement**. **Actual** — «haqiqiy, amaldagi», «dolzarb versiya» esa — **current version**. **Control** — «boshqarmoq», «sifat nazorati» esa — **check** yoki **review**. **Exploitation** — odamlarni «ekspluatatsiya qilish», tizimni «foydalanish» esa — **operation** yoki **use**.\n\nMisolda — shunday beshta xato va ularning tuzatishlari.",
      },
      {
        title: "Tipik grammatik xatolar",
        text: "**Information**, **software**, **advice**, **feedback** — sanalmaydigan otlar: -s qoʻshimchasisiz va **a** artiklisiz. Predloglar rus tilidagiga mos kelmaydi: **depend on** (from emas), **on the internet** (in emas), about siz **discuss**, **explain to me** (explain me emas).\n\nBu xatolar matnni tushunishga xalaqit bermaydi, lekin mashina tarjimasi yoki shoshqaloqlikni darhol fosh qiladi.",
      },
      {
        title: "Mashina tarjimasini tahrir qilish",
        text: "Mashina tarjimasi vaqtni tejaydi, lekin uni tahrir qilish kerak: atamalarni loyiha glossariysi bilan solishtirish, soxta doʻstlar va feʼl shakllarini tuzatish, artikllarni qoʻyish va matnni ovoz chiqarib oʻqish. Uzun gaplarni boʻlgan maʼqul.\n\nMisolda bitta gapda toʻrtta xato bor edi: **can to**, **informations**, artiklsiz **errors** va **in the internet**.",
      },
    ],
    parsons:
      "Mashina tarjimasini tahrir qilish tartibini yigʻing: birinchi oʻqishdan ovoz chiqarib oʻqishgacha.",
    practice: [
      {
        task: "Uchta gapdagi soxta doʻstlarni tuzating.",
        hint: "`realized`, `actual` va `control` ni almashtiring.",
      },
      {
        task: "Mashina tarjimasini tahrir qiling: sanalmaydigan otni, feʼl shaklini va predloglarni tuzating.",
        hint: "-s siz `information`, `is saved`, `can see`, `online`.",
      },
    ],
    mistakes: [
      "**realize** soʻzini «amalga oshirish» maʼnosida yozish.",
      "**information**, **software** va **feedback** ga -s qoʻshish.",
      "Mashina tarjimasini glossariy boʻyicha tekshirmasdan eʼlon qilish.",
    ],
    quiz: [
      {
        q: "«Biz eksportni amalga oshirdik» qanday aytiladi?",
        options: [
          "We realized the export",
          "We actualized the export",
          "We implemented the export",
        ],
        why: "Realize — anglamoq; funksiyani amalga oshirish — implement.",
      },
      {
        q: "Qaysi gap grammatik jihatdan toʻgʻri?",
        options: [
          "The information is saved online",
          "The informations are saved in the internet",
          "An information is saved",
        ],
        why: "Information — sanalmaydigan ot, «internetda» esa — on the internet yoki online.",
      },
      {
        q: "**the current version** nimani bildiradi?",
        options: ["Haqiqiy versiya", "Joriy, oxirgi versiya", "Kelajakdagi versiya"],
        why: "Current — joriy; actual — haqiqiy, amaldagi.",
      },
    ],
    layer:
      "Loyiha glossariysida False friends boʻlimini yarating: mahsulot matnlarida siz yoki mashina tarjimasi yoʻl qoʻygan 10 ta xato va ularning tuzatishlari.",
  },

  demo: {
    title: "Texnik maʼruza va demo tuzilishi",
    goal: "Mahsulotning 3 daqiqalik demosini qurish — muammo, yechim, namoyish, natijalar va iltimos — tinglovchini yetaklaydigan bogʻlovchi iboralar bilan.",
    blocks: [
      {
        title: "Uch daqiqa, besh qism",
        text: "Qisqa demo quyidagi reja boʻyicha quriladi: muammo (taxminan 30 soniya), yechim (30 soniya), namoyish (90 soniya), natijalar (20 soniya) va tinglovchilarga iltimos (10 soniya). Muammo — son bilan: **Checking 10 works takes a teacher 43 minutes**. Iltimos — aniq: **We're looking for two schools for the next pilot**.\n\nMisolda reja vaqt boʻyicha yozilgan.",
      },
      {
        title: "Bogʻlovchi iboralar va namoyish tili",
        text: "Bogʻlovchi iboralar tinglovchini maʼruza boʻylab yetaklaydi: **Today I'd like to show you…**, **Let me start with the problem**, **Now let's see it in action**, **To sum up…**. Namoyish paytida nima qilayotganingizni Present Continuous da ayting (**I'm uploading a set of works**) va natijaga izoh bering: **As you can see…**.\n\nJonli namoyish muvaffaqiyatsiz boʻlsa, uzoq uzr soʻramang: **Let me show you a recording instead.**",
      },
      {
        title: "Surʼat va urgʻu",
        text: "Maʼruzaning xotirjam surʼati — daqiqasiga taxminan 130 soʻz, shuning uchun 3 daqiqaga taxminan 390 soʻzlik matn kerak. Texnik soʻzlarning urgʻusi koʻpincha rus tilidagidan boshqa boʻgʻinga tushadi: **deVELoper**, **aNALysis**, **ALgorithm**, **DAta**.\n\nMisol yonidagi «Tinglash» tugmasini bosing va soʻzlarni ovoz chiqarib takrorlang — odatni shunday tezroq oʻzgartirasiz.",
      },
    ],
    parsons:
      "Demo ssenariysini yigʻing: salomlashish, muammo, namoyish, natija, xulosa va savollarga oʻtish.",
    practice: [
      {
        task: "Demo boshlanishini yozing: pilotdagi son bilan muammo 2–3 gapda.",
        hint: "`43` daqiqa vaqtni va uni kim sarflashini — `teacher` ni nomlang.",
      },
      {
        task: "Demoning har bir qismi uchun `___` oʻrniga bogʻlovchi ibora tanlang.",
        hint: "`Today I'd like…`, `Let me start…`, `Now let's see…`, `To sum up…`.",
      },
    ],
    mistakes: [
      "Tinglovchining muammosi oʻrniga jamoa tarixidan boshlash.",
      "Mahsulotni jimgina koʻrsatish: har bir amalga izoh bering.",
      "Aniq iltimos oʻrniga «that's all» bilan tugatish.",
    ],
    quiz: [
      {
        q: "3 daqiqalik demoni nimadan boshlash kerak?",
        options: [
          "Jamoa tarixidan",
          "Muammo va uni koʻrsatadigan sondan",
          "Mahsulot qurilgan texnologiyalardan",
        ],
        why: "Sonli muammo nega davom etib tinglash kerakligini darhol tushuntiradi.",
      },
      {
        q: "Jonli namoyishga oʻtish uchun qaysi ibora mos keladi?",
        options: ["To sum up", "In conclusion", "Now let's see it in action"],
        why: "U namoyishni eʼlon qiladi, to sum up va in conclusion esa maʼruzani yakunlaydi.",
      },
      {
        q: "3 daqiqalik nutq uchun taxminan qancha soʻz matn kerak?",
        options: ["taxminan 390", "taxminan 900", "taxminan 100"],
        why: "Daqiqasiga taxminan 130 soʻz surʼatida 3 daqiqaga taxminan 390 soʻz kerak.",
      },
    ],
    layer:
      "Mahsulotning inglizcha 3 daqiqalik demosi ssenariysini (taxminan 390 soʻz) dars rejasi boʻyicha yozing va uni taymer bilan ovoz chiqarib oʻqing.",
  },

  slides: {
    title: "Slaydlar: daʼvo-sarlavha va bitta slaydga bitta fikr",
    goal: "Slayd sarlavhalarini toʻliq daʼvo-gaplar bilan yozish va haddan tashqari toʻlgan slaydlarni har birida bitta fikr boʻladigan qilib boʻlish.",
    blocks: [
      {
        title: "Daʼvo-sarlavha",
        text: "Mavzu-sarlavha (**Results**) tinglovchini xulosani oʻzi qidirishga majbur qiladi. Daʼvo-sarlavha xulosani darhol aytadi: **The agent cuts checking time from 43 to 26 minutes**. Slayd tanasi sarlavhani isbotlaydi: grafik, skrinshot yoki bitta son.\n\nBu yondashuv assertion–evidence deb ataladi: sarlavhada — daʼvo, slaydda — isbot.",
      },
      {
        title: "Sarlavha qoidalari",
        text: "Sarlavha — Present Simple va aniq nisbatda yozilgan, feʼli bor toʻliq gap, son boʻlsa — son bilan, ikki satrdan oshmaydi (taxminan 12 soʻz). **Overview**, **Some results**, **Misc** soʻzlari fikr hali shakllanmaganini koʻrsatadi.\n\nTekshiruv: faqat sarlavhalarni ketma-ket oʻqisangiz, maʼruzaning qayta hikoyasi chiqishi kerak.",
      },
      {
        title: "Bitta slaydga bitta fikr",
        text: "Turli mavzulardagi toʻrt banddan iborat roʻyxatli slaydni toʻrtta slaydga aylantirgan maʼqul. Slayddagi matn qisqa, qolganini ovoz bilan ayting: tinglovchi bir vaqtda xatboshini oʻqib, sizni tinglay olmaydi.\n\nMisolda haddan tashqari toʻlgan bitta slayd toʻrttaga aylandi va har birida oʻz daʼvo-sarlavhasi bor.",
      },
    ],
    parsons: "Slayd sarlavhalarini maʼruza hikoyasi chiqadigan qilib joylashtiring.",
    practice: [
      {
        task: "«Results» mavzu-sarlavhasini sonli daʼvo-sarlavha sifatida qayta yozing.",
        hint: "`cuts` kabi feʼl hamda `43` va `26` sonlari kerak.",
      },
      {
        task: "Haddan tashqari toʻlgan slaydni ikkiga boʻling, har birida daʼvo-sarlavha boʻlsin.",
        hint: "Satrlarni `Slide 1:` va `Slide 2:` bilan boshlang, `12 teachers` ni saqlang.",
      },
    ],
    mistakes: [
      "Slaydlarni bitta soʻz bilan nomlash: **Results**, **Problem**.",
      "Maʼruza matnini slaydga xatboshilar bilan koʻchirish.",
      "Bitta slaydga birdaniga bir nechta xulosa qoʻyish.",
    ],
    quiz: [
      {
        q: "Slaydning qaysi sarlavhasi — daʼvo?",
        options: [
          "The agent cuts checking time from 43 to 26 minutes",
          "Results of the pilot",
          "Some numbers",
        ],
        why: "Bu feʼli va xulosasi bor toʻliq gap.",
      },
      {
        q: "Faqat sarlavhalarni ketma-ket oʻqisangiz, nima chiqishi kerak?",
        options: ["Mavzular roʻyxati", "Maʼruzaning qayta hikoyasi", "Hujjatlar mundarijasi"],
        why: "Daʼvo-sarlavhalar birgalikda butun hikoyani aytib beradi.",
      },
      {
        q: "Turli mavzulardagi toʻrt bandli slayd bilan nima qilish kerak?",
        options: [
          "Shriftni kichraytirish",
          "Bitta fikrli bir nechta slaydga boʻlish",
          "Oʻz holicha qoldirish",
        ],
        why: "Bitta slaydga bitta fikr: tinglovchi oʻqimaydi, nutqni kuzatadi.",
      },
    ],
    layer:
      "Mahsulot demosi uchun 5–7 ta inglizcha slayd tayyorlang: faqat daʼvo-sarlavhalar va har bir slaydda bitta isbot.",
  },

  questions: {
    title: "Savol va javoblar: aniqlashtirish, javob berish, tushunganini tekshirish",
    goal: "Maʼruzadan keyingi savollarga qisqa va loʻnda javob berish, tushunarsiz savolni aniqlashtirish va javob boʻlmasa, halol aytish.",
    blocks: [
      {
        title: "Avval javob, soʻng bitta tafsilot",
        text: "Yaxshi javob javobning oʻzidan boshlanadi: **About 30 seconds for a set of 10 works.** Soʻng — bitta tafsilot yoki son, oxirida esa tekshiruv: **Does that answer your question?** Uzun kirish («bu juda qiziq savol, va…») faqat vaqtni oladi.\n\nMisolda javob uchta gapga sigʻadi.",
      },
      {
        title: "Savolni aniqlashtirish",
        text: "Savol tushunarsiz boʻlsa, taxmin qilmang — aniqlashtiring: **Do you mean…?**, **Could you repeat the last part, please?**, **If I understand correctly, you're asking…** Aniqlashtirish savol beruvchiga hurmat koʻrsatadi va sizga oʻylash uchun vaqt beradi.\n\nSavol ikki maʼnoli boʻlsa, variantlarni nomlang: **for one teacher or for the whole school?**",
      },
      {
        title: "Javob boʻlmasa",
        text: "Sonlarni toʻqib chiqarmang. Halol ayting va aniq harakatga vaʼda bering: **I don't have the exact numbers with me, but I'll check and email you today.** Mavzudan tashqari savolga xushmuomala javob bering va suhbatni keyinga qoldiring: **Can we talk about it after the session?**\n\nVaʼdani bajarish kerak: savol va kontaktni yozib oling.",
      },
    ],
    parsons:
      "Narx haqidagi savolga javobni yigʻing: minnatdorchilik, javob, tafsilot va tushunganini tekshirish.",
    practice: [
      {
        task: "Tinglovchi «What about privacy?» deb soʻradi. Aniqlashtiruvchi savol bering.",
        hint: "`Do you mean` bilan boshlang va ikkita variant taklif qiling.",
      },
      {
        task: "«How much does it cost?» savoliga dars andozasi boʻyicha javob bering: javob, tafsilot, tushunganini tekshirish.",
        hint: "Narx — `25,000 tenge a month`; `Does that answer your question?` iborasi bilan tugating.",
      },
    ],
    mistakes: [
      "Javobni javobning oʻzi oʻrniga uzun kirishdan boshlash.",
      "Aniqlashtirish oʻrniga berilmagan savolga javob berish.",
      "Qoʻlda yoʻq sonlarni toʻqib chiqarish.",
    ],
    quiz: [
      {
        q: "«How long does a check take?» savoliga javobni qanday boshlash kerak?",
        options: [
          "That's a very interesting and important question...",
          "Let me tell you about our team first.",
          "About 30 seconds for a set of 10 works.",
        ],
        why: "Avval mohiyati boʻyicha javob, tafsilotlar — keyin.",
      },
      {
        q: "Savol tushunarsiz. Nima deyish kerak?",
        options: [
          "Do you mean the price for one teacher or for the school?",
          "I don't understand you.",
          "Next question, please.",
        ],
        why: "Variantli aniqlashtirish savol beruvchiga ham, sizga ham yordam beradi.",
      },
      {
        q: "Sizda aniq maʼlumotlar yoʻq. Qanday yoʻl tutish kerak?",
        options: [
          "Taxminiy sonni tavakkal aytish",
          "Halol aytib, maʼlumotlarni yuborishga vaʼda berish",
          "Mavzuni oʻzgartirish",
        ],
        why: "Halol javob va bajarilgan vaʼda ishonchni saqlaydi.",
      },
    ],
    layer:
      "Hakamlar mahsulot haqida berishi mumkin boʻlgan 10 ta savol roʻyxatini va ularga dars andozasi boʻyicha qisqa inglizcha javoblarni tuzing; ularni juftlikda mashq qiling.",
  },

  email: {
    title: "Ishbilarmonlik yozishmasi: soʻrov, javob, eslatma",
    goal: "Ingliz tilida qisqa ishbilarmonlik xatlarini yozish: aniq mavzu, birinchi satrdagi maqsad, xushmuomala iltimos va imzo bilan.",
    blocks: [
      {
        title: "Xat tuzilishi",
        text: "Xat mavzusi aniq: «Hello» emas, **Pilot of a math homework checker at your school**. Salomlashish — **Dear Ms. Novak,** (familiya boʻyicha) yoki **Hi Anna,** (norasmiy muloqot qilsangiz). Birinchi gap maqsadni nomlaydi: **I'm writing to propose…** Undan keyin — sonli bir-ikki tafsilot, aniq iltimos va imzo: **Best regards,** va ism.\n\nMisolda hamkorga yozilgan xat bir nechta qisqa xatboshidan iborat.",
      },
      {
        title: "Xushmuomala iltimos",
        text: "**Send me the data** kabi toʻgʻridan-toʻgʻri buyruq qoʻpol eshitiladi. Xushmuomalalik bilvositalik bilan birga oshadi: **Could you send…?** → **Would it be possible to send…?** → **I was wondering if you could send…** Muddatni aniq ayting: **till** yoki **asap** emas, **by Friday**.\n\nAdresatning maqomi qanchalik yuqori va iltimos qanchalik katta boʻlsa, ifoda shunchalik yumshoq boʻladi.",
      },
      {
        title: "Javob, eslatma, follow-up",
        text: "Xatga minnatdorchilik bilan javob beriladi: **Thank you for your quick reply.** Eslatma qisqa va taʼnasiz yoziladi: **Just a quick reminder about…** Bir necha kun javob boʻlmasa, follow-up yoziladi: **I'm following up on my email about…**\n\nAdresat boshqa mamlakatda boʻlsa, vaqt mintaqasini koʻrsating: **15:00 CET**.",
      },
    ],
    parsons: "Qisqa xatni yigʻing: mavzu, salomlashish, minnatdorchilik, iltimos va imzo.",
    practice: [
      {
        task: "Qoʻpol iltimosni muddatini saqlab, xushmuomala qilib qayta yozing.",
        hint: "`Could you` bilan boshlang va `till` ni `by` ga almashtiring.",
      },
      {
        task: "Chet eldagi maktab direktoriga agentni pilot sinovdan oʻtkazishni taklif qiluvchi xat yozing.",
        hint: "`Subject:`, `Dear`, `pilot` soʻzi, `Could` bilan iltimos va `Best regards` imzosi kerak.",
      },
    ],
    mistakes: [
      "Mavzusiz yoki «Hello» mavzusi bilan yozish.",
      "Buyruq maylida iltimos qilish: **Send me…**",
      "Chet elga yozilgan xatda vaqtni vaqt mintaqasisiz koʻrsatish.",
    ],
    quiz: [
      {
        q: "Xatning qaysi mavzusi yaxshiroq?",
        options: ["Hello", "Pilot of a math homework checker at your school", "Important!!!"],
        why: "Aniq mavzu xatni topishga va uning maqsadini darhol tushunishga yordam beradi.",
      },
      {
        q: "Qaysi iltimos xushmuomalaroq?",
        options: [
          "Would it be possible to send the data by Friday?",
          "Send the data by Friday.",
          "You must send the data.",
        ],
        why: "would bilan bilvosita iltimos uni yumshatadi.",
      },
      {
        q: "Ishbilarmonlik xatini qanday tugatish kerak?",
        options: ["Bye!!!", "Waiting for your answer!", "Best regards va ismingiz"],
        why: "Best regards — ishbilarmonlik xatining neytral, xushmuomala imzosi.",
      },
    ],
    layer:
      "Jamoa nomidan oʻqituvchiga inglizcha xat yozing: mahsulotni pilot sinovdan oʻtkazish taklifi, natijaning bitta raqami va qoʻngʻiroq haqida iltimos.",
  },

  calls: {
    title: "Qoʻngʻiroqlar: stendap, kun tartibi, kelishuvlar",
    goal: "Stendapda oʻz ishingiz haqida qisqa gapirish, qoʻngʻiroqni kun tartibi boʻyicha olib borish va kelishuvlarni masʼul va muddat bilan qayd etish.",
    blocks: [
      {
        title: "Uch gapli stendap",
        text: "Stendap — kundalik qisqa qoʻngʻiroq. Har kim uchta narsani aytadi: kecha nima qildi (**Yesterday I finished…** — Past Simple), bugun nima qiladi (**Today I'm going to…**) va nima xalaqit beryapti (**Blockers:…**). Tafsilotlarsiz: muhokama — stendapdan keyin.\n\nMisolda hammasi 15 soniyaga sigʻadi.",
      },
      {
        title: "Qoʻngʻiroqni olib borish",
        text: "Boshlovchi qoʻngʻiroqni ochadi va vaqt hamda kun tartibini aytadi: **Let's get started. We have 15 minutes and three items.** Keyingisiga oʻtish — **Let's move on to the next item.** Mavzu kengayib ketsa, u alohida chiqariladi: **Let's take this offline** — alohida muhokama qilamiz.\n\nKun tartibi oldindan yuboriladi, qoʻngʻiroq boshida esa eslatiladi.",
      },
      {
        title: "Kelishuvlar",
        text: "Oxirida boshlovchi yakunlarni aytib chiqadi: **So, to confirm:** va bandlar — kim, nima va qaysi muddatga: **Daniyar will send the report template by Wednesday.** Masʼul va muddatsiz kelishuv odatda bajarilmaydi.\n\nYakunlar yozib olinadi va oʻsha kuni tarqatiladi.",
      },
    ],
    parsons: "Stendapdagi chiqishni yigʻing: salomlashish, kecha, bugun, toʻsiqlar va yakun.",
    practice: [
      {
        task: "Stendapdagi oʻz chiqishingizni yozing: kecha, bugun, toʻsiqlar.",
        hint: "`Yesterday I…`, `Today I'm going to…` va `Blockers:` yoki `No blockers`.",
      },
      {
        task: "Chalkash eslatmani kelishuv bandlariga aylantiring: kim, nima va qaysi muddatga.",
        hint: "`Daniyar will … by Wednesday`, `Aigerim will … by Friday`.",
      },
    ],
    mistakes: [
      "Stendapni vazifa muhokamasiga aylantirish.",
      "Kelishuvni masʼul va muddatsiz yozish.",
      "Zamonlarni adashtirish: kecha qilingani — Past Simple, rejalar — **going to**.",
    ],
    quiz: [
      {
        q: "Stendapda vazifani kecha tugatganingizni qanday aytasiz?",
        options: [
          "Yesterday I finished the export.",
          "Yesterday I finish the export.",
          "Yesterday I will finish the export.",
        ],
        why: "Kecha tugagan harakat — Past Simple.",
      },
      {
        q: "**Let's take this offline** nimani bildiradi?",
        options: [
          "Internetni oʻchirish",
          "Qoʻngʻiroqni tugatish",
          "Mavzuni alohida, qoʻngʻiroqdan keyin muhokama qilish",
        ],
        why: "Kengayib ketgan mavzu umumiy qoʻngʻiroqdan tashqariga shunday xushmuomalalik bilan chiqariladi.",
      },
      {
        q: "Kelishuvning qaysi yozuvi toʻliq?",
        options: [
          "Template — someday",
          "Daniyar will send the template by Wednesday",
          "We should do the template",
        ],
        why: "Unda masʼul, harakat va muddat bor.",
      },
    ],
    layer:
      "Jamoada bir hafta ingliz tilida stendap oʻtkazing va bitta qoʻngʻiroq yakunlarini kelishuvlari — kim, nima va qaysi muddatga — bilan `docs/meetings.md` da saqlang.",
  },

  teams: {
    title: "Taqsimlangan jamoada madaniyatlararo muloqot",
    goal: "Boshqa mamlakatlar va vaqt mintaqalaridagi hamkasblar bilan ishlash: idiomalarsiz aniq yozish, fikrni xushmuomala bildirish va qoʻngʻiroq yakunlarini xat bilan yuborish.",
    blocks: [
      {
        title: "Vaqt mintaqalari va asinxron ish",
        text: "Taqsimlangan jamoada vaqt doim vaqt mintaqasi bilan yoziladi: **10:00 Astana time (UTC+5)**, muddatlar esa — aniq: **by Thursday 18:00 UTC**. Xabar qoʻngʻiroqsiz tushunarli boʻlishi kerak: nima kerak, qaysi muddatga va maʼlumotlarni qayerdan olish mumkin.\n\n**pls** va **asap** kabi qisqartmalar shoshqaloqlik va hurmatsizlik sifatida oʻqiladi.",
      },
      {
        title: "Sodda ingliz tili va fikr bildirish",
        text: "Koʻp hamkasblar uchun ingliz tili ham ona tili emas. Idiomalardan qoching: **touch base** oʻrniga shunchaki **talk**, **ballpark figure** oʻrniga **rough estimate**. Fikrni ish haqida va taklif bilan bildiring: **I'd suggest splitting this function: it does three things.**\n\nBaʼzi madaniyatlarda toʻgʻridan-toʻgʻri gapirish qabul qilingan, boshqalarida — yumshoq; ikkilansangiz, odam xabarni qanday tushunganini soʻrang.",
      },
      {
        title: "Qoʻngʻiroq yakunlari xat bilan",
        text: "Qoʻngʻiroqdan keyin bir kun ichida yakunlar tarqatiladi: **Decisions** (nima hal qilindi), **Action items** (kim, nima va qaysi muddatga) va **Open questions** (nima qoldi). Bu «biz boshqacha kelishgan edik» degan gapdan himoya qiladi.\n\nMisolda pilot haqidagi qoʻngʻiroq yakunlari bitta qisqa xatga sigʻadi.",
      },
    ],
    parsons:
      "Qoʻngʻiroq yakunlari haqidagi xatni yigʻing: mavzu, qarorlar, vazifalar va ochiq savollar.",
    practice: [
      {
        task: "Xabarni idiomalar va qisqartmalarsiz hamda vaqt mintaqasi bilan qayta yozing.",
        hint: "`touch base`, `tmrw` va `ballpark` ni olib tashlang, `UTC+5` ni qoʻshing.",
      },
      {
        task: "Pilot haqidagi qoʻngʻiroq yakunlarini yozing: qarorlar va masʼullari hamda muddatlari bor vazifalar.",
        hint: "`Decisions` va `Action items` boʻlimlari, `by Friday` kabi muddatlar.",
      },
    ],
    mistakes: [
      "Vaqtni vaqt mintaqasisiz belgilash.",
      "Faqat ona tilida soʻzlashuvchilarga tushunarli idiomalar va qisqartmalar bilan yozish.",
      "Yakunlarni tarqatmaslik: bir haftadan keyin har kim kelishuvlarni oʻzicha eslaydi.",
    ],
    quiz: [
      {
        q: "Germaniyadagi hamkasb bilan qoʻngʻiroqni qanday belgilash mumkin?",
        options: [
          "Let's meet tomorrow at 10.",
          "Let's meet asap.",
          "Let's meet on Tuesday at 10:00 Astana time (UTC+5), 06:00 CET.",
        ],
        why: "Ikkalasining vaqt mintaqasidagi vaqt xatoga oʻrin qoldirmaydi.",
      },
      {
        q: "Xatdagi **ballpark figure** ni nima bilan almashtirish mumkin?",
        options: ["final number", "rough estimate", "ballpark"],
        why: "Rough estimate oʻsha fikrni idiomasiz yetkazadi.",
      },
      {
        q: "Qoʻngʻiroq yakunlari haqidagi xatda qaysi boʻlimlar kerak?",
        options: [
          "Decisions, Action items, Open questions",
          "Hello, Text, Bye",
          "Agenda, Jokes, Thanks",
        ],
        why: "Qarorlar, vazifalar va ochiq savollar — qoʻngʻiroqdan keyingi ish uchun kerakli hamma narsa.",
      },
    ],
    layer:
      "Mahsulotingizning chet ellik yoki xayoliy foydalanuvchisi bilan qoʻngʻiroq oʻtkazing va dars andozasi boʻyicha yakunlar xatini yuboring.",
  },

  project: {
    title: "Mahsulotning inglizcha versiyasi: README, API tavsifi va pitch",
    goal: "Mahsulotning inglizcha versiyasini yigʻish — README, API tavsifi, 3 daqiqalik pitch ssenariysi va demo yozuvi — SI dan muallif emas, muharrir sifatida foydalanib.",
    blocks: [
      {
        title: "Inglizcha versiyaga nimalar kiradi",
        text: "Inglizcha versiya — repozitoriydagi toʻrtta fayl: maqsadi, oʻrnatilishi va ishga tushirilishi yozilgan README, soʻrov misollari bilan `docs/api.md`, taxminan 390 soʻzlik pitch ssenariysi va inglizcha subtitrli demo yozuvi. Ular bilan mahsulotni xalqaro xakatonda koʻrsatish va reviewer topish mumkin.\n\nHar bir qism kurs darslariga tayanadi: README, API maʼlumotnomasi, demo, savol va javoblar.",
      },
      {
        title: "SI — muallif emas, muharrir",
        text: "Loyihadagi SI darajasi — 3: SI tahrir qilishga yordam beradi, lekin matnni siz yozasiz. Matnni qayta yozishni emas, muammolarni topib, ularni tushuntirishni soʻrang: shunda siz oʻrganasiz, matn esa sizniki boʻlib qoladi. Oʻz tipik xatolaringiz roʻyxatini yuriting va yangi matnlarni u boʻyicha tekshiring.\n\nMisolda — modelga matnni qayta yozishni taqiqlaydigan soʻrov.",
      },
      {
        title: "Eʼlon qilishdan oldin tekshirish",
        text: "Eʼlon qilishdan oldin kursdoshingizdan nazorat roʻyxati boʻyicha oʻtishni soʻrang: mahsulotni faqat README boʻyicha oʻrnatish, har bir endpoint misolini topish, pitchni 3 daqiqada ovoz chiqarib oʻqish va soxta doʻstlarni qidirish.\n\nIzohlarni issue sifatida rasmiylashtiring va ularni pull request orqali yoping.",
      },
    ],
    practice: [
      {
        task: "README uchun `## Quick start` boʻlimini yozing: oʻrnatish, misolni ishga tushirish va kutilgan natija.",
        hint: "`pip install`, `python -m checker` va `You should see` kerak.",
      },
      {
        task: "Pitchning boshlanishi va oxirini yozing: pilot sonlari bilan muammo va iltimos bilan minnatdorchilik.",
        hint: "`43` va `26` daqiqani, `pilot` soʻzini nomlang va `Thank you` bilan tugating.",
      },
    ],
    mistakes: [
      "SI dan matnni toʻliq yozishni soʻrab, uni tekshirmaslik.",
      "Toza kompyuterda oʻrnatishni tekshirmasdan README ni xotiradan yozish.",
      "Pitchni taymer bilan mashq qilmasdan qogʻozdan oʻqish.",
    ],
    quiz: [
      {
        q: "Bu loyihada 3-darajada SI nima qiladi?",
        options: [
          "Talaba oʻrniga README yozadi",
          "Xatolarni topib, tushuntiradi, matnni esa talaba yozadi",
          "Ishlatilmaydi",
        ],
        why: "SI muharrir sifatida ishlaydi: siz tuzatishlardan oʻrganasiz, matn esa sizniki boʻlib qoladi.",
      },
      {
        q: "README yetarli ekanini qanday tekshirish mumkin?",
        options: [
          "Mahsulotni u boʻyicha toza kompyuterga oʻrnatish",
          "Soʻzlarni sanash",
          "Muallifdan soʻrash",
        ],
        why: "Faqat toza oʻrnatish qadam tushib qolmaganini koʻrsatadi.",
      },
      {
        q: "3 daqiqalik pitch ssenariysida taxminan nechta soʻz boʻladi?",
        options: ["taxminan 100", "taxminan 1000", "taxminan 390"],
        why: "Daqiqasiga taxminan 130 soʻz surʼatida taxminan 390 soʻz chiqadi.",
      },
    ],
    layer:
      "Mahsulotning inglizcha versiyasini bitta pull request bilan eʼlon qiling: kursdoshingiz tekshirgan README, `docs/api.md`, pitch ssenariysi va subtitrli demo yozuvi.",
  },

  web: {
    title: "SaaS mahsulotining inglizcha hujjatlari va lendingi",
    goal: "Mijoz foydani darhol koʻradigan qilib lendingning birinchi ekranini va funksiyalar tavsifini ingliz tilida yozish.",
    blocks: [
      {
        title: "Lendingning birinchi ekrani",
        text: "Birinchi ekran «men nima olaman» degan savolga javob beradi: foyda va son bilan sarlavha (**…in 26 minutes, not 43**), bu qanday ishlashi haqida kichik sarlavha va feʼlli bitta asosiy tugma: **Start a free pilot**. Ikkinchi tugma — batafsil bilishni xohlaganlar uchun.\n\nDasturchi uchun emas, oʻqituvchi uchun yozing: texnologiyalar nomlarisiz.",
      },
      {
        title: "Funksiyadan foyda muhimroq",
        text: "Funksiya mahsulot nima qila olishini aytadi (**CSV export**), foyda — foydalanuvchi nima olishini (**Open the results in the spreadsheet you already use**). Lendingda — foyda, hujjatlarda — funksiya va undan qanday foydalanish.\n\nMisolda har bir funksiya foyda sifatida qayta yozilgan.",
      },
    ],
    practice: [
      {
        task: "Lendingning birinchi ekranini yozing: sonli sarlavha, kichik sarlavha va tugma matni.",
        hint: "`Headline:`, `Subheadline:` va `Button:` ni toʻldiring; sarlavhada — pilotdagi son.",
      },
    ],
    mistakes: [
      "Lendingda foyda oʻrniga texnologiyalar nomini yozish.",
      "Turli harakatli bir nechta asosiy tugma qilish.",
    ],
    quiz: [
      {
        q: "Birinchi ekran uchun tugmaning qaysi matni yaxshiroq?",
        options: ["Start a free pilot", "Submit", "Click here"],
        why: "Feʼl va foyda bosgandan keyin nima boʻlishini aytadi.",
      },
      {
        q: "Lendingda nimani yozish kerak: funksiyanimi yoki foydanimi?",
        options: [
          "Funksiyani: CSV export",
          "Foydani: natijalarni odatiy jadvalda oching",
          "Texnologiya nomini",
        ],
        why: "Mijoz funksiyani emas, natijani sotib oladi.",
      },
    ],
    layer:
      "Mahsulotning inglizcha lendingini yozing: birinchi ekran, uchta foyda, savollar boʻlimi va hujjatlarga havola.",
  },

  ai: {
    title: "Agentning foydalanuvchi qoʻllanmasi: imkoniyatlar va cheklovlar",
    goal: "Agent nima qila olishi va nima qila olmasligini hamda foydalanuvchi uning javoblarini qanday tekshirishi kerakligini ingliz tilida halol tasvirlash.",
    blocks: [
      {
        title: "Agent nima qila oladi",
        text: "**What the agent can do** boʻlimi imkoniyatlarni feʼlli qisqa bandlar bilan sanaydi: **Check every step…**, **Name the type of each error…**, **Suggest the next exercise…**. Faqat agent joriy versiyada haqiqatan qiladigan narsalar.\n\nOdamlar ortiqcha vaʼda bermaydigan mahsulotga ishonadi.",
      },
      {
        title: "Cheklovlar va masʼuliyat",
        text: "**What the agent cannot do** boʻlimi ham xuddi shunday muhim: **It does not read handwriting**, **It can be wrong: always check its hints**. Maʼlumotlar bilan nima boʻlishini ayting: **It never sees students' names**.\n\nCheklovlar foydalanuvchini ham, jamoani ham himoya qiladi: oʻqituvchi qayerda qayta tekshirish kerakligini biladi.",
      },
    ],
    practice: [
      {
        task: "`## Limitations` boʻlimini yozing: agent nima qila olmaydi va uning javoblarini nega tekshirish kerak.",
        hint: "`cannot`, `can be wrong` va `check` dan foydalaning.",
      },
    ],
    mistakes: [
      "Agent «hech qachon xato qilmaydi» deb vaʼda berish.",
      "Model qanday maʼlumotlarni olishini yashirish.",
    ],
    quiz: [
      {
        q: "Agentning xatolari haqida qanday halol aytish mumkin?",
        options: [
          "The agent is always right.",
          "It can be wrong: always check its hints.",
          "Errors are impossible.",
        ],
        why: "Foydalanuvchi javoblarni tekshirish kerakligini bilishi kerak.",
      },
      {
        q: "Qoʻllanmaga cheklovlar boʻlimi nima uchun kerak?",
        options: [
          "Foydalanuvchi qayerda qayta tekshirish kerakligini bilishi uchun",
          "Qoʻllanma uzunroq boʻlishi uchun",
          "Buni GitHub talab qiladi",
        ],
        why: "Cheklovlar agentga tekshiruvsiz ishonib boʻlmaydigan joyni koʻrsatadi.",
      },
    ],
    layer:
      "Agentning inglizcha foydalanuvchi qoʻllanmasini yozing: imkoniyatlar, cheklovlar, u qanday maʼlumotlarni oladi va uning javoblarini qanday tekshirish kerak.",
  },

  ml: {
    title: "Modelning inglizcha kartochkasi: maʼlumotlar, metrikalar, cheklovlar",
    goal: "Modelni inglizcha kartochka (model card) bilan tasvirlash: maqsad, maʼlumotlar, metrikalar va cheklovlar.",
    blocks: [
      {
        title: "Model kartochkasining boʻlimlari",
        text: "Model kartochkasi — model haqidagi qisqa hujjat: **Intended use** (nima uchun), **Training data** (nimada oʻqitilgan), **Metrics** (qanchalik yaxshi va bu qaysi maʼlumotlarda oʻlchangan). Sonlar shartlari bilan birga koʻrsatiladi: **accuracy 0.91 … on 600 test steps**.\n\nBunday kartochkalar modellar bilan birga Hugging Face da va ilmiy maqolalarda eʼlon qilinadi.",
      },
      {
        title: "Cheklovlar va halollik",
        text: "**Limitations** boʻlimi model qayerda yomonroq ekanini aytadi: **not tested on geometry**, **accuracy drops to 0.74 on long steps**. Modeldan qanday foydalanib boʻlmasligi alohida yoziladi: **Do not use the model to grade students without a teacher's review**.\n\nYaxshi kartochka boshqalarga modelni u xato qiladigan joyda qoʻllamaslikka yordam beradi.",
      },
    ],
    practice: [
      {
        task: "Model kartochkasining `Metrics:` va `Limitations:` boʻlimlarini toʻldiring.",
        hint: "Metrikani, masalan `accuracy` ni, va model qayerda tekshirilmaganini nomlang: `not tested`.",
      },
    ],
    mistakes: [
      "Metrikani u oʻlchangan maʼlumotlarsiz berish.",
      "Cheklovlarni yozmaslik: model u xato qiladigan joyda qoʻllanadi.",
    ],
    quiz: [
      {
        q: "Metrika yonida nimani koʻrsatish kerak?",
        options: [
          "U qaysi maʼlumotlarda va nechta misolda oʻlchanganini",
          "Muallif ismini",
          "Grafik rangini",
        ],
        why: "Oʻlchash shartlarisiz sonni solishtirib va tekshirib boʻlmaydi.",
      },
      {
        q: "Intended use boʻlimi nima uchun kerak?",
        options: [
          "Mualliflarni sanash uchun",
          "Model nima uchun moʻljallanganini aytish uchun",
          "Litsenziyani koʻrsatish uchun",
        ],
        why: "U modelning qoʻllanish sohasini cheklaydi.",
      },
    ],
    layer:
      "Mahsulotingizning inglizcha model kartochkasini yozing: maqsad, maʼlumotlar, shartlari bilan metrikalar va cheklovlar.",
  },

  mobile: {
    title: "Doʻkon uchun ilova tavsifi va inglizcha yordam",
    goal: "Ilovaning doʻkondagi sahifasini va versiyaning chiqarilish izohlarini ingliz tilida yozish.",
    blocks: [
      {
        title: "Doʻkondagi sahifa",
        text: "Doʻkondagi ilova sahifasida sizda bir necha satr bor: nomi (30 belgigacha), kichik sarlavha va tavsifning birinchi satri — u «yana» tugmasini bosmasdan koʻrinadi. Foydani qisqa yozing: **Find each error and its cause**.\n\nIlova qidiriladigan kalit soʻzlarni nomi va kichik sarlavhasiga qoʻying.",
      },
      {
        title: "Versiyadagi yangiliklar",
        text: "Chiqarilish izohlari (**What's new**) — qisqa roʻyxat: yangi funksiyalar feʼl bilan (**Export a report as CSV**), tuzatishlar **Fixed:** soʻzi bilan. Tafsilotlarsiz «bug fixes and improvements» deb yozmang: foydalanuvchi oʻzi uchun nima oʻzgarganini bilishni xohlaydi.",
      },
    ],
    practice: [
      {
        task: "1.4 versiyasining chiqarilish izohlarini yozing: bitta yangi funksiya va bitta tuzatish.",
        hint: "`What's new in 1.4` bilan boshlang va `Fixed:` li satr qoʻshing.",
      },
    ],
    mistakes: [
      "Aniq oʻzgarishlar oʻrniga «bug fixes and improvements» deb yozish.",
      "Doʻkon qisqartirib qoʻyadigan uzun nom berish.",
    ],
    quiz: [
      {
        q: "Qaysi chiqarilish izohi yaxshiroq?",
        options: [
          "Bug fixes and improvements.",
          "Fixed: hidden files are no longer counted as works.",
          "New version!",
        ],
        why: "U aynan nima tuzatilganini aytadi.",
      },
      {
        q: "Tavsifning qaysi qismi «yana» tugmasini bosmasdan koʻrinadi?",
        options: ["Birinchi satri", "Oxirgi xatboshi", "Oʻzgarishlar roʻyxati"],
        why: "Shuning uchun birinchi satrda asosiy foyda turadi.",
      },
    ],
    layer:
      "Ilovaning doʻkon uchun inglizcha sahifasini va joriy versiyaning chiqarilish izohlarini tayyorlang.",
  },

  iot: {
    title: "Qurilmaga inglizcha qoʻllanma: ulanish va xavfsizlik",
    goal: "Qurilmani ulash qadamlarini va xavfsizlik haqidagi ogohlantirishlarni qabul qilingan qoidalar boʻyicha ingliz tilida yozish.",
    blocks: [
      {
        title: "Ulanish qadamlari",
        text: "Qoʻllanma — buyruq maylidagi raqamlangan qadamlar, bitta qadamga bitta harakat: **Turn off the power.**, **Connect the sensor to port A1.** Muhim qadamdan keyin odam nimani koʻrishi kerakligini ayting: **The light blinks green.**\n\nMisolda — sinfdagi mikroiqlim datchigini ulash.",
      },
      {
        title: "Ogohlantirishlar",
        text: "Xavfsizlik xabarlari darajasi boʻyicha farqlanadi: **WARNING** — odam uchun xavf, **CAUTION** — qurilma yoki maʼlumotlarni buzish xavfi, **NOTE** — foydali maʼlumot. Avval xavf, soʻng undan qanday saqlanish nomlanadi: **Turn off the power before you open the case.**",
      },
    ],
    practice: [
      {
        task: "Datchikni Wi-Fi ga ulash qadamlarini va bitta ogohlantirishni yozing.",
        hint: "`1.`, `2.`, `3.` qadamlari va `CAUTION:` yoki `WARNING:` li satr.",
      },
    ],
    mistakes: [
      "Bitta qadamga bir nechta harakatni birlashtirish.",
      "WARNING va NOTE ni adashtirish: xavf maslahatga oʻxshab koʻrinadi.",
    ],
    quiz: [
      {
        q: "Odam uchun xavfni qaysi soʻz bildiradi?",
        options: ["WARNING", "NOTE", "TIP"],
        why: "WARNING — ogohlantirishning eng kuchli darajasi.",
      },
      {
        q: "Qoʻllanma qadamini qanday yozish kerak?",
        options: [
          "The power should be turned off by the user.",
          "Turn off the power.",
          "Turning off the power.",
        ],
        why: "Buyruq mayli va bitta qadamga bitta harakat.",
      },
    ],
    layer:
      "Mahsulot qurilmasiga inglizcha qoʻllanma yozing: qadamma-qadam ulanish, natijani tekshirish va ogohlantirishlar.",
  },

  fintech: {
    title: "Toʻlov API sining inglizcha hujjatlari",
    goal: "Toʻlov endpoint ini ingliz tilida tasvirlash: parametrlar, summalar, idempotentlik kaliti, xatolar va soʻrov misoli.",
    blocks: [
      {
        title: "Toʻlov parametrlari",
        text: "Toʻlov API maʼlumotnomasida birliklarni koʻrsatish muhim: summa — tiyinda, butun son bilan (**2500000 is 25,000 tenge**), valyuta — **KZT** kodi bilan. **Idempotency-Key** sarlavhasi ikki marta yechib olishdan himoya qiladi: oʻsha kalit bilan takrorlangan soʻrov yangi toʻlov yaratmaydi.\n\nMisolda — maktab obunasi uchun toʻlov yaratish.",
      },
      {
        title: "Xatolar va misol",
        text: "Har bir xatoga — kod va oddiy soʻzlar bilan sabab: **400 — amount is not a positive integer**, **409 — a payment with this key already exists**. Soʻrov misoli barcha majburiy maydonlarni koʻrsatadi: dasturchi uni koʻchiradi va qiymatlarni oʻzgartiradi.",
      },
    ],
    practice: [
      {
        task: "`POST /refunds` parametrlari tavsiflarini toʻldiring: bu nima va summa qaysi birlikda.",
        hint: "`payment_id` uchun — `ID of the payment`, `amount` uchun — `tiyn` birligi va `Default` qiymati.",
      },
    ],
    mistakes: ["Summaning birliklarini koʻrsatmaslik.", "Xatoni sababsiz kod bilan tasvirlash."],
    quiz: [
      {
        q: "Idempotency-Key sarlavhasi nima uchun kerak?",
        options: [
          "Toʻlovni tezlashtirish uchun",
          "Takrorlangan soʻrov ikkinchi toʻlovni yaratmasligi uchun",
          "Summani shifrlash uchun",
        ],
        why: "Server takrorni kalit boʻyicha taniydi va pulni ikki marta yechmaydi.",
      },
      {
        q: "Darsdagi API ga 25 000 tengeni qanday uzatish mumkin?",
        options: ["2500000 tiyinda", "25.000", "25 000 KZT satr sifatida"],
        why: "Summa tiyinda butun son sifatida uzatiladi: 25 000 tenge — bu 2 500 000 tiyin.",
      },
    ],
    layer:
      "Mahsulotingizning toʻlov API sini ingliz tilida tasvirlang: toʻlov yaratish, qaytarish, xatolar va idempotentlik kaliti bilan soʻrov misoli.",
  },
};
