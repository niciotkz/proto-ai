// "Maʼlumotlar bazalari va SQL" darslari, oʻzbekcha matn (lotin yozuvi: oʻ va gʻ — U+02BB, tutuq belgisi — U+02BC).
// Manba: ../eng-db.ts; kod: ../eng-db-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const dbText: EngLessonTexts = {
  relational: {
    title: "Relyatsion model: jadvallar, kalitlar, bogʻlanishlar",
    goal: "Mahsulot maʼlumotlarini jadvallar bilan tavsiflash, birlamchi va tashqi kalitlarni tanlash hamda jadvallarni hech qayerga olib bormaydigan havolalarga bazaning oʻzi yoʻl qoʻymaydigan qilib bogʻlash.",
    blocks: [
      {
        title: "Munosabat — qoidalarga boʻysunadigan jadval",
        text: "Relyatsion model maʼlumotlarni **munosabatlar** bilan tavsiflaydi — har bir satr bitta fakt, har bir ustun esa oʻz turiga ega bitta xossa boʻlgan jadvallar bilan. Excel varagʻidan farqli oʻlaroq, jadvalda «satrlar tartibi» yoʻq va ikkita bir xil satr boʻlmaydi: har bir satrni **kalit** orqali bir maʼnoli atash mumkin.\n\n`CREATE TABLE` tuzilmani belgilaydi: ustunlar nomlari, turlari (`INTEGER`, `TEXT`, `REAL`) va `NOT NULL` kabi cheklovlar. `INSERT` satrlarni qoʻshadi, `SELECT` ularni oʻqiydi. SQLite da `INTEGER PRIMARY KEY` ustuni raqamni avtomatik oladi — misolda oʻquvchilar bizning ishtirokimizsiz raqamlangan.",
      },
      {
        title: "Birlamchi va tashqi kalit",
        text: "**Birlamchi kalit** (`PRIMARY KEY`) satrni bir maʼnoli aniqlaydi. Tabiiy kalitni — maʼlumotlarda allaqachon bor narsani, masalan, IIN ni (shaxsiy identifikatsiya raqami) — yoki surrogat kalitni olish mumkin: `id` kabi maʼnosiz raqam. Oʻquvchilarning ismlari kalit boʻla olmaydi: bitta parallelda ikkita Aruzhan uchrab qolishi oson.\n\n**Tashqi kalit** (`REFERENCES classes(id)`) boshqa jadval satriga havola qiladi va shu tariqa «birga koʻp» bogʻlanishini beradi: sinfda oʻquvchilar koʻp, oʻquvchining sinfi bitta. Baza har bir yozuvda havolani tekshiradi: misolda oʻquvchini mavjud boʻlmagan sinfga qoʻshib boʻlmadi — `FOREIGN KEY constraint failed`. SQLite da tekshiruvni `PRAGMA foreign_keys = ON` yoqadi; bu platformada u allaqachon yoqilgan.",
      },
      {
        title: "Bogʻlanishlar va ER-diagramma",
        text: "Mohiyatlar orasidagi bogʻlanishlar **ER-diagrammada** (entity–relationship) chiziladi: toʻrtburchaklar — jadvallar, chiziqlar — tashqi kalitlar, chiziqlar uchlarida — «bitta» yoki «koʻp». «Koʻpga koʻp» bogʻlanishi bevosita saqlanmaydi: oʻqituvchi bir nechta sinfda dars beradi, sinfning esa bir nechta oʻqituvchisi bor. Uni ikkita tashqi kalitli **bogʻlovchi jadvalga** ajratishadi.\n\nMisolda `teaching` «oʻqituvchi — sinf» juftliklarini fan bilan birga saqlaydi, `(teacher_id, class_id, subject)` tarkibiy birlamchi kaliti esa bitta juftlikni ikki marta yozishga yoʻl qoʻymaydi. Ikkita `JOIN` bilan yozilgan soʻrov bogʻlovchi jadvaldan tushunarli roʻyxat yigʻadi; birlashmalarni 5-darsda batafsil koʻrib chiqamiz.",
      },
    ],
    predict: {
      question:
        "Soʻrov nimani chiqaradi? Undan oldin `id = 10` boʻlgan satr qoʻshilgan boʻlsa, Timur qaysi `id` ni olishiga eʼtibor bering.",
      explain:
        "Aruzhan va Daniyar 1 va 2 raqamlarini avtomatik oldi, Miras esa aniq koʻrsatilgan 10 ni. Yangi satr uchun SQLite eng katta `id` ga birni qoʻshadi, shuning uchun Timur 3 emas, 11 ni oldi.",
    },
    parsons:
      "Skriptni yigʻing: ikkita jadval, har birida bittadan satr va oʻquvchini sinfi bilan chiqaradigan soʻrov. Tartib muhim: tashqi kalit oʻquvchini uning sinfidan oldin qoʻshishga yoʻl qoʻymaydi.",
    practice: [
      {
        task: "`id`, `name` va `teachers(id)` ga havola qiluvchi `teacher_id` ustunlari bilan `classes` jadvalini yarating. `id = 1` boʻlgan oʻqituvchi Saule ni va uning `id = 1` boʻlgan 7A sinfini qoʻshing.",
        hint: "`teacher_id INTEGER NOT NULL REFERENCES teachers(id)`; oʻqituvchini sinfdan oldin qoʻshing.",
      },
      {
        task: "Oʻqituvchilar bir nechta sinfda fan oʻqitadi — bu «koʻpga koʻp» bogʻlanishi. Tashqi kalitlar va tarkibiy birlamchi kalitga ega `teaching (teacher_id, class_id, subject)` bogʻlovchi jadvalini yarating va yozing: Saule 7A va 8A da algebra, Marat 7A da geometry oʻqitadi.",
        hint: "Tarkibiy kalit: `PRIMARY KEY (teacher_id, class_id, subject)`. Raqamlar: Saule — 1, Marat — 2, 7A — 1, 8A — 2.",
      },
    ],
    mistakes: [
      "Roʻyxatni bitta katakda saqlash («7A,7B»): bunday havolani tashqi kalit tekshirmaydi va indeks topmaydi.",
      "Ism yoki familiyani kalit qilish: mos kelishlar muqarrar, familiya oʻzgarganda esa barcha havolalar buziladi.",
      "SQLite da tashqi kalitlar faqat `PRAGMA foreign_keys = ON` dan keyin tekshirilishini unutish.",
    ],
    quiz: [
      {
        q: "Jadval satrini nima bir maʼnoli aniqlaydi?",
        options: ["Birlamchi kalit", "Jadvaldagi satrlar tartibi", "Birinchi ustun"],
        why: "Jadvalda satrlar tartibi yoʻq, birinchi ustun qiymatlari esa takrorlanishi mumkin; satrni faqat kalit ataydi.",
      },
      {
        q: "Relyatsion modelda «koʻpga koʻp» bogʻlanishi qanday saqlanadi?",
        options: [
          "Bitta katakda vergul bilan ajratilgan id roʻyxati bilan",
          "Ikkita tashqi kalitli alohida bogʻlovchi jadval bilan",
          "Har bir jadvalda ikkita bir xil ustun bilan",
        ],
        why: "Har bir juftlik — bogʻlovchi jadvalning alohida satri; uni tashqi kalitlar tekshiradi va tarkibiy birlamchi kalit himoya qiladi.",
      },
      {
        q: "Qoʻshishda `id` koʻrsatilmasa, SQLite dagi `INTEGER PRIMARY KEY` nima qiladi?",
        options: ["Xato haqida xabar beradi", "NULL qoldiradi", "Keyingi raqamni avtomatik beradi"],
        why: "Ustun rowid ning taxallusiga aylanadi: SQLite eng katta raqamga birni qoʻshadi.",
      },
    ],
    layer:
      "Oʻqituvchi agenti maʼlumotlarining ER-diagrammasini chizing: oʻqituvchilar, sinflar, oʻquvchilar, ishlar va topilgan xatolar. Har bir bogʻlanishga «birga koʻp» yoki «koʻpga koʻp» deb yozing, kalitlarni tanlang va diagrammani repozitoriyning `docs/` papkasiga joylang.",
  },

  "normal-forms": {
    title: "Normallashtirish: funksional bogʻliqliklar va 1NF–3NF",
    goal: "Jadvaldagi yangilash, qoʻshish va oʻchirish anomaliyalarini topish va uni maʼlumotlarni yoʻqotmasdan uchinchi normal shakldagi jadvallarga ajratish.",
    blocks: [
      {
        title: "Bitta keng jadvalning anomaliyalari",
        text: "Bitta jadvalga koʻchirilgan jurnal dastlabki daqiqalarda qulay. Oʻqituvchining ismi sinfning har bir satrida takrorlanadi va bitta satr tuzatilgandan soʻng baza 7A ning ikki xil oʻqituvchisini «biladi» — bu **yangilash anomaliyasi**: misolda `DISTINCT` ham `Saule`, ham `Saule A.` ni koʻrsatadi.\n\nYana ikkita muammo bor. **Qoʻshish anomaliyasi**: sinfda birorta ham ish boʻlmaguncha yangi sinfni oʻqituvchisi bilan yozib boʻlmaydi. **Oʻchirish anomaliyasi**: sinfning oxirgi ishini oʻchirdik — uning oʻqituvchisi kimligini yoʻqotdik. Sabab bitta: satrda turli mohiyatlar haqidagi faktlar aralashib ketgan.",
      },
      {
        title: "Funksional bogʻliqliklar va birinchi normal shakl",
        text: "**Funksional bogʻliqlik** `A → B` quyidagini bildiradi: A qiymati B qiymatini aniqlaydi. Bu yerda `student → class` (oʻquvchining sinfi bitta) va `class → teacher`. Bogʻliqliklar maʼlumotlardagi tasodifiy mosliklardan emas, predmet sohasi qoidalaridan olinadi.\n\n**Birinchi normal shakl (1NF)**: har bir katakda bitta qiymat. `fractions,arithmetic` roʻyxatli `errors` ustuni uni buzadi: `LIKE` xatosi bor ishni topadi, lekin xatolar nechta va qanday ekanini aytmaydi. Har bir xato alohida satr boʻlsa, turlar boʻyicha sanashni oddiy `GROUP BY` bajaradi (u haqda — 6-darsda).",
      },
      {
        title: "Ikkinchi va uchinchi normal shakllar",
        text: "**2NF**: kalit tarkibiy boʻlsa, har bir kalit boʻlmagan ustun butun kalitga bogʻliq. Ishning kaliti — `(student, topic)`; baho juftlikka bogʻliq, sinf esa faqat oʻquvchiga bogʻliq, demak, sinf oʻquvchilar jadvaliga chiqariladi.\n\n**3NF**: kalit boʻlmagan ustunlar bir-biriga bogʻliq emas. `teacher` oʻquvchiga emas, `class` ga bogʻliq — bu tranzitiv bogʻliqlik, shuning uchun oʻqituvchi sinflar jadvaliga koʻchadi. Misolda `INSERT … SELECT DISTINCT` jurnalni uchta jadvalga ajratadi: endi 7A oʻqituvchisi bir marta yozilgan va bitta buyruq bilan oʻzgaradi. Denormalizatsiya ongli ravishda va keyinroq qilinadi — oʻlchovlar birlashmalar haqiqatan xalaqit berayotganini koʻrsatganda.",
      },
    ],
    predict: {
      question:
        "Oʻqituvchi faqat `equations` mavzusi boʻlgan satrda almashtirildi. Endi 7A sinfining nechta turli oʻqituvchisi bor?",
      explain:
        "Jurnalda 7A ning uchta satri bor va faqat bittasida ism `Saule A.` boʻldi. `count(DISTINCT teacher)` turli qiymatlarni sanaydi — ular ikkita. Bu yangilash anomaliyasi.",
    },
    parsons:
      "Jurnalni 3NF boʻyicha ajrating: sinflar va oʻquvchilar jadvallari, ularni jurnaldan toʻldirish va tekshiruv soʻrovi. Avval sinflar — ularga oʻquvchilar havola qiladi.",
    practice: [
      {
        task: "Xatolarni 1NF ga keltiring: `work_errors (student, topic, kind)` jadvalini yarating va `journal.errors` ustunidagi barcha 7 xatoni yozing — har bir xatoga bitta satr.",
        hint: "Daniyar ning ikkita ishida 4 ta xato, Zhansaya ning bittasida — 3 ta; bitta satr allaqachon qoʻshilgan.",
      },
      {
        task: "Jurnalni 3NF boʻyicha ajrating: `journal` dan `INSERT … SELECT DISTINCT` orqali toʻldirilgan, kalitlari bor `classes (name, teacher)` va `students (name, class)` jadvallari. Soʻng 7B oʻqituvchisini bitta buyruq bilan Marat ga almashtiring.",
        hint: "`INSERT INTO classes SELECT DISTINCT class, teacher FROM journal;` — oʻquvchilar uchun ham xuddi shunday; soʻng `UPDATE classes`.",
      },
    ],
    mistakes: [
      "Qiymatlar roʻyxatini katakda saqlash va uni `LIKE` orqali ajratish.",
      "Satrga boshqa mohiyatning xossalarini «qulaylik uchun» koʻchirish — har bir ishda oʻqituvchining ismi.",
      "Maʼlumotlarni `DISTINCT` siz koʻchirish: takrorlar birlamchi kalitga borib taqaladi.",
    ],
    quiz: [
      {
        q: "Jadval 1NF da boʻladi, agar…",
        options: [
          "har bir katakda bitta qiymat boʻlsa",
          "uning tashqi kaliti boʻlsa",
          "unda oʻntadan kam ustun boʻlsa",
        ],
        why: "1NF atomar qiymatlarni talab qiladi; katakdagi roʻyxat uni buzadi.",
      },
      {
        q: "`student → class` va `class → teacher`. Oʻqituvchi oʻquvchilar jadvalida saqlansa, qaysi normal shakl buziladi?",
        options: ["1NF", "3NF", "Hech qaysi"],
        why: "Oʻqituvchi oʻquvchiga emas, sinfga bogʻliq: bu tranzitiv bogʻliqlik, uni 3NF yoʻqotadi.",
      },
      {
        q: "Yangilash anomaliyasi nima?",
        options: [
          "Katta jadvaldagi sekin UPDATE",
          "Bitta fakt bir nechta satrda saqlanadi va tuzatishdan keyin bir-biriga mos kelmay qoladi",
          "UPDATE dagi sintaktik xato",
        ],
        why: "Fakt takrorlanar ekan, uni bitta satrda tuzatib, boshqalarida unutib qoldirish mumkin.",
      },
    ],
    layer:
      "Oʻtgan darsdagi sxemani tekshiring: har bir jadvalning funksional bogʻliqliklarini yozib chiqing va u 3NF da ekaniga ishonch hosil qiling. Biror joyda tezlik uchun denormalizatsiya qilsangiz, sababini README ga yozing.",
  },

  constraints: {
    title: "Yaxlitlik cheklovlari: kalitlar, NOT NULL, UNIQUE, CHECK",
    goal: "Maʼlumotlar qoidalarini xato yozuvni bazaning oʻzi rad etadigan qilib cheklovlar bilan tavsiflash va oʻchirishda tashqi kalitning xatti-harakatini tanlash.",
    blocks: [
      {
        title: "NOT NULL, UNIQUE va CHECK",
        text: "Cheklov — baza har bir yozuvda tekshiradigan qoida. `NOT NULL` boʻsh qiymatni taqiqlaydi, `UNIQUE` — takrorni (ikkinchi 7A sinfi), `CHECK` esa satr boʻyicha istalgan shartni talab qiladi: baho 2 dan 5 gacha, qadam raqami noldan katta. Misolda uchala qoʻshish ham rad etildi va ishlar avvalgidek 10 ta.\n\nCheklov bazaga kim yozishidan qatʼi nazar ishlaydi: sizning serveringiz, migratsiya skripti yoki konsoldagi hamkasbingiz. Koddagi tekshiruv foydalanuvchiga tushunarli xabarlar uchun kerak, lekin oxirgi himoya chizigʻi baza boʻlib qoladi.",
      },
      {
        title: "Tashqi kalitlar",
        text: "Tashqi kalit mavjud boʻlmagan satrga havola qilishga yoʻl qoʻymaydi: 99-ish uchun xatoni baza rad etdi. U oʻziga havola qilingan satrni oʻchirishga ham yoʻl qoʻymaydi: Aruzhan ning ishlari bor, shuning uchun uni oʻchirish ham rad etildi — aks holda ishlar oʻquvchisiz qolardi.\n\nOʻchirishdagi xatti-harakat aniq belgilanadi: `NO ACTION` (standart boʻyicha) va `RESTRICT` oʻchirishni taqiqlaydi, `CASCADE` bogʻliq satrlarni oʻchiradi, `SET NULL` havolani NULL ga aylantiradi. Maʼnosiga qarab tanlanadi: xatoning oʻzi boʻlmasa, unga izohlar kerak emas, oʻquvchini oʻchirishda esa baholar tarixini yoʻqotib boʻlmaydi.",
      },
      {
        title: "Kaskad va standart qiymatlar",
        text: "Misolda izohlar xatoga `ON DELETE CASCADE` bilan havola qiladi: xatoni oʻchirdik — ikkala izoh ham yoʻqoldi. `DEFAULT` qiymat berilmaganda uni oʻzi qoʻyadi: agent bazasida oʻqituvchi xatoni tasdiqlamaguncha `confirmed` 0 ga teng.\n\n`NULL` bilan ehtiyot boʻling: `CHECK (score BETWEEN 2 AND 5)` `NULL` ni oʻtkazib yuboradi, chunki nomaʼlum bilan solishtirish «yolgʻon» emas, «nomaʼlum» natija beradi. Qiymat majburiy boʻlsa, `NOT NULL` qoʻshing.",
      },
    ],
    predict: {
      question:
        "`INSERT OR IGNORE` cheklovni buzadigan satrni jimgina oʻtkazib yuboradi. Jadvalda 9-sinflardan qaysilari boʻladi?",
      explain:
        "Ikkinchi 9A nom boʻyicha `UNIQUE` ni buzadi va oʻtkazib yuboriladi, shuning uchun 9A da 1-oʻqituvchi qoladi. 9B sinfi 2-oʻqituvchi bilan qoʻshildi.",
    },
    parsons:
      "Cheklovlari bor baholar jadvalini yigʻing, bitta baho qoʻshing va sana standart boʻyicha qoʻyilganini tekshiring.",
    practice: [
      {
        task: "Agentning ishlarni tekshirishlarini saqlaydigan `checks` jadvalini yarating: baza mavjud boʻlmagan ishga havolani, noldan katta boʻlmagan `minutes` ni va `ok` hamda `errors` dan boshqa `verdict` ni rad etishi kerak. Boʻsh qiymatlar ham taqiqlangan.",
        hint: "`REFERENCES works(id)`, `CHECK (minutes > 0)`, `CHECK (verdict IN ('ok', 'errors'))` va har bir ustunda `NOT NULL`.",
      },
      {
        task: "5-xatoga yozilgan izohlar uni oʻchirishga yoʻl qoʻymaydi. `comments` jadvalini xatoni oʻchirish uning izohlarini ham oʻchiradigan qilib oʻzgartiring.",
        hint: "Tashqi kalitga `ON DELETE CASCADE` qoʻshing.",
      },
    ],
    mistakes: [
      "Faqat koddagi tekshiruvlarga tayanish: skript yoki qoʻlda yozilgan `UPDATE` ularni chetlab oʻtadi.",
      "`CASCADE` ni hamma joyga qoʻyish: oʻquvchini oʻchirish uning ishlarining butun tarixini jimgina oʻchirib yuboradi.",
      "`CHECK` `NULL` ni oʻtkazib yuborishini unutish: `NOT NULL` siz boʻsh qiymat oʻtib ketadi.",
    ],
    quiz: [
      {
        q: "`CHECK (score BETWEEN 2 AND 5)` boʻlsa, `score = NULL` ni qoʻshish mumkinmi?",
        options: [
          "Yoʻq, CHECK taqiqlaydi",
          "Ha: NULL CHECK ni buzmaydi, NOT NULL ham kerak",
          "Faqat DEFAULT boʻlsa",
        ],
        why: "NULL bilan solishtirish «nomaʼlum» natija beradi, CHECK esa faqat «yolgʻon» ni rad etadi.",
      },
      {
        q: "Xato oʻchirilganda `ON DELETE CASCADE` nima qiladi?",
        options: [
          "Bogʻliq izohlarni ham oʻchiradi",
          "Oʻchirishni taqiqlaydi",
          "Izohlardagi error_id ni NULL ga aylantiradi",
        ],
        why: "Kaskad oʻchirishni bogʻliq satrlarga tarqatadi; havolani `SET NULL` boʻshatadi.",
      },
      {
        q: "Nima uchun SQLite da tashqi kalit ishlamasligi mumkin?",
        options: [
          "SQLite tashqi kalitlarni qoʻllab-quvvatlamaydi",
          "Tekshiruvni PRAGMA foreign_keys = ON buyrugʻi yoqadi",
          "Tashqi kalit faqat sonlar uchun ishlaydi",
        ],
        why: "Moslik uchun SQLite tashqi kalitlarni faqat ular ulanishda yoqilgan boʻlsa tekshiradi.",
      },
    ],
    layer:
      "Agent sxemasiga cheklovlar qoʻshing: baholar 2 dan 5 gacha, qadam noldan katta, xato turi roʻyxatdan, ongli tanlangan `ON DELETE` bilan tashqi kalitlar. Har bir cheklov uchun baza rad etishi kerak boʻlgan test-qoʻshish yozing.",
  },

  select: {
    title: "SELECT: filtrlash, saralash va NULL",
    goal: "Kerakli satr va ustunlarni tanlash, natijani saralash va boʻsh qiymatlar bilan toʻgʻri ishlash.",
    blocks: [
      {
        title: "SELECT, FROM, WHERE",
        text: "Soʻrov shunday oʻqiladi: jadvaldan (`FROM`) shartga (`WHERE`) mos satrlarni olib, sanab oʻtilgan ustunlarni (`SELECT`) koʻrsatish. Shartlar `=`, `<>`, `<`, `>=` taqqoslashlari va `AND`, `OR`, `NOT` bogʻlovchilaridan tuziladi; roʻyxatlar uchun `IN (…)`, oraliqlar uchun — `BETWEEN`, andozalar uchun — `LIKE` (`%` — istalgan belgilar) bor.\n\nMisolda barcha ishlar ichidan bahosi 4 dan past boʻlmagan kasrlar boʻyicha ishlar qoldi. `SELECT *` oʻrniga ustunlarni aniq sanab oʻting: jadvalga ustun qoʻshilganda soʻrov buzilmaydi va ortiqcha maʼlumotni tortmaydi.",
      },
      {
        title: "ORDER BY va LIMIT",
        text: "`ORDER BY` boʻlmasa, satrlar tartibi kafolatlanmaydi: bugun u qoʻshish tartibiga mos keldi, ertaga — yoʻq. `ORDER BY class_id DESC, name` sinf boʻyicha kamayish tartibida, sinf ichida esa ism boʻyicha saralaydi. `LIMIT` birinchi satrlarni qoldiradi, `OFFSET` boshini oʻtkazib yuboradi — sahifalab chiqarish shunday quriladi.\n\nSaralash `WHERE` dan keyin, `LIMIT` esa eng oxirida bajariladi: avval baza satrlarni tanlab, tartiblaydi, soʻng keraklisini kesib oladi.",
      },
      {
        title: "NULL — nomaʼlum qiymat",
        text: "`NULL` — nol ham, boʻsh matn ham emas, balki «nomaʼlum»: Timur ning ishi hali baholanmagan. `NULL` bilan har qanday taqqoslash «nomaʼlum» natija beradi, shuning uchun `score = NULL` hech narsa topmaydi, hatto boʻsh bahoning oʻzini ham. `IS NULL` va `IS NOT NULL` orqali tekshiring.\n\n`COALESCE(score, 'not graded')` chiqarishda `NULL` oʻrniga qiymat qoʻyadi. Uch qiymatli mantiqni yodda tuting: `NOT (score < 3)` ham `NULL` li satrni tanlamaydi.",
      },
    ],
    predict: {
      question:
        "Har bir soʻrov nechta satr sanaydi? Jami 10 ta ish bor, ulardan biri hali baholanmagan.",
      explain:
        "3 dan past bahoni ikkita ish oldi. Inkor 8 ta emas, 7 ta satrni tanlaydi: `NULL` li ish uchun `score < 3` sharti nomaʼlum, nomaʼlumdan olingan `NOT` ham nomaʼlum.",
    },
    parsons:
      "Soʻrovni yigʻing: 1 va 2 sinflardagi, ismida «a» harfi bor oʻquvchilarning ismlari, alifbo tartibida.",
    practice: [
      {
        task: "`equations` mavzusi boʻyicha bahosi 2 yoki 3 boʻlgan ishlarning `id`, `student_id` va `score` qiymatlarini baho boʻyicha, teng boʻlsa — `id` boʻyicha saralab chiqaring.",
        hint: "`WHERE topic = 'equations' AND score IN (2, 3)` va `ORDER BY score, id`.",
      },
      {
        task: "1 va 5 oʻquvchilar ishlarining `id` si va bahosini `id` oʻsish tartibida chiqaring; boʻsh baho oʻrniga 0 koʻrsating.",
        hint: "`COALESCE(score, 0) AS score`.",
      },
    ],
    mistakes: [
      "`IS NULL` oʻrniga `= NULL` yozish — bunday soʻrov doim boʻsh.",
      "`ORDER BY` siz satrlar tartibiga tayanish.",
      "`AND` va `OR` ni qavslarsiz aralashtirish: `AND` kuchliroq bogʻlaydi va shart oʻylangandek oʻqilmaydi.",
    ],
    quiz: [
      {
        q: "`WHERE score = NULL` nima qaytaradi?",
        options: ["Bahosiz satrlarni", "Birorta ham satr qaytarmaydi", "Xatoni"],
        why: "NULL bilan taqqoslash «nomaʼlum» natija beradi va satr filtrdan oʻtmaydi.",
      },
      {
        q: "Bahosiz ishlarni qanday topish mumkin?",
        options: ["WHERE score IS NULL", "WHERE score = ''", "WHERE score == NULL"],
        why: "NULL uchun alohida IS NULL operatori bor.",
      },
      {
        q: "`ORDER BY class_id DESC, name` qanday saralaydi?",
        options: [
          "Faqat name boʻyicha",
          "class_id boʻyicha kamayish tartibida, sinf ichida — name boʻyicha",
          "Avval name, soʻng class_id boʻyicha",
        ],
        why: "Saralash kalitlari tartib bilan qoʻllanadi: ikkinchisi birinchisi teng boʻlgan satrlarni ajratadi.",
      },
    ],
    layer:
      "`db/queries.sql` fayliga oʻqituvchi uchun uchta soʻrov yozing: tekshirilmagan ishlar, bahosi 2 boʻlgan ishlar va sinfning oxirgi beshta ishi. Har biri — aniq ustunlar va `ORDER BY` bilan.",
  },

  joins: {
    title: "Birlashmalar: INNER, LEFT va oʻz-oʻzi bilan birlashma",
    goal: "Bir nechta jadvaldan maʼlumot yigʻish, ichki birlashma qaysi satrlarni yoʻqotishini tushunish va jufti yoʻq satrlarni topish.",
    blocks: [
      {
        title: "INNER JOIN",
        text: "`JOIN … ON` shart bajariladigan ikki jadval satrlarini yonma-yon qoʻyadi — odatda tashqi va birlamchi kalit tengligi: `c.id = s.class_id`. `AS s` va `AS c` taxalluslari soʻrovni qisqartiradi va noaniqlikni yoʻqotadi: ikkala jadvalda ham `name` ustuni bor.\n\nIchki birlashma faqat juftini topgan satrlarni qoldiradi. `ON` shartini unutsangiz, dekart koʻpaytmasi hosil boʻladi: har bir satr har bir satr bilan.",
      },
      {
        title: "LEFT JOIN va jufti yoʻq satrlar",
        text: "`LEFT JOIN` chap jadvalning barcha satrlarini saqlaydi; jufti yoʻq joyda oʻng ustunlar `NULL` bilan toʻldiriladi. Jufti yoʻq satrlar — birorta ham ishi yoʻq oʻquvchilar shunday topiladi. Bizning bazada bu Sofia.\n\nTuzoq: oʻng jadvalga qoʻyilgan shart `WHERE` da tursa, `NULL` li satrlarni tashlab yuboradi va `LEFT JOIN` ni ichki birlashmaga aylantiradi. Juft qidirishga tegishli shart `ON` ga yoziladi.",
      },
      {
        title: "Bir nechta birlashma va oʻz-oʻzi bilan birlashma",
        text: "Birlashmalar bir-biriga ulanadi: xato → ish → oʻquvchi → sinf. Har bir keyingi `JOIN` faqat oldinroq ulangan jadvallarga havola qila oladi.\n\nJadvalni ikki taxallus bilan oʻzi bilan birlashtirish mumkin. Misolda `f` — kasrlar boʻyicha ishlar, `q` — oʻsha oʻquvchining tenglamalar boʻyicha ishlari, va bitta satrda baho qanday oʻzgargani koʻrinadi. Daniyar da 3 edi, 2 boʻldi — eʼtibor berish uchun sabab.",
      },
    ],
    predict: {
      question:
        "Oʻquvchilar 8 ta, ishlar 10 ta, Sofia ning ishlari yoʻq. Har bir soʻrov nechta satr beradi?",
      explain:
        "Ichki birlashma har bir ishga bittadan satr beradi — 10. Chap birlashma `NULL` qiymatlari bilan Sofia ni qoʻshadi — 11.",
    },
    parsons:
      "Hisobotni yigʻing: kasrlar boʻyicha ishlardagi har bir xatoning oʻquvchisi, qadami va turi. Jadvallarni zanjir boʻylab, xatodan oʻquvchiga qarab ulang.",
    practice: [
      {
        task: "7A oʻqituvchisi uchun har bir topilgan xatoning oʻquvchi ismi, mavzusi, qadami va turini chiqaring; ism, mavzu va qadam boʻyicha saralang.",
        hint: "`JOIN classes AS c ON c.id = s.class_id` va `WHERE c.name = '7A'` qoʻshing.",
      },
      {
        task: "`equations` mavzusi boʻyicha ishi yoʻq oʻquvchilarni toping. Tayyorlamadagi soʻrov hech narsa topmaydi — uni tuzating.",
        hint: "`w.topic = 'equations'` ni `WHERE` dan `ON` ga koʻchiring.",
      },
    ],
    mistakes: [
      "`ON` ni unutish: 8 oʻquvchi va 10 ish 80 satrga aylanadi.",
      "`LEFT JOIN` dan keyin oʻng jadvalni `WHERE` da filtrlash va jufti yoʻq satrlarni yoʻqotish.",
      "Taxallus bermaslik: ikki jadvaldagi `name` noaniq boʻlib qoladi.",
    ],
    quiz: [
      {
        q: "Oʻquvchilar 8 ta, sinflar 3 ta boʻlsa, `ON` shartisiz `students JOIN classes` nechta satr beradi?",
        options: ["8", "11", "24"],
        why: "Shartsiz har bir satr har bir satr bilan birlashadi: 8 × 3 = 24.",
      },
      {
        q: "LEFT JOIN ning INNER JOIN dan farqi nimada?",
        options: [
          "Chap jadvalning jufti yoʻq satrlarini saqlab, oʻng qismini NULL bilan toʻldiradi",
          "Tezroq ishlaydi",
          "Natijani saralaydi",
        ],
        why: "Ichki birlashma jufti yoʻq satrlarni tashlaydi, chap birlashma esa saqlaydi.",
      },
      {
        q: "LEFT JOIN bunday ishlari yoʻq oʻquvchilarni yoʻqotmasligi uchun `w.topic = 'equations'` shartini qayerga qoʻyish kerak?",
        options: ["WHERE ga", "ON ga", "ORDER BY ga"],
        why: "ON da shart birlashmadan keyin satrlarni tashlamaydi, balki juft qidirishda qatnashadi.",
      },
    ],
    layer:
      "Oʻqituvchi ekrani uchun soʻrov yozing: uning sinfidagi barcha topilgan xatolar oʻquvchi ismi, mavzu va qadam bilan. Uni ishi yoʻq oʻquvchida tekshiring: u sinf roʻyxatidan yoʻqolmasligi kerak.",
  },

  aggregates: {
    title: "Agregatlar, GROUP BY, HAVING va oyna funksiyalari",
    goal: "Satrlar guruhlari boʻyicha umumiy koʻrsatkichlarni hisoblash, guruhlarni filtrlash va guruh ichidagi satrlarni yoʻqotmasdan reytingga qoʻyish.",
    blocks: [
      {
        title: "Agregat funksiyalar",
        text: "`count`, `sum`, `avg`, `min`, `max` koʻp satrni bitta qiymatga yigʻadi. `count(*)` satrlarni sanaydi, `count(score)` esa faqat boʻsh boʻlmagan qiymatlarni: ishlar 10 ta, baholangani 9 ta. Boshqa agregatlar ham `NULL` ni oʻtkazib yuboradi: oʻrtacha 3.44 toʻqqizta baho boʻyicha hisoblangan.\n\n`round(avg(score), 2)` ikki xonagacha yaxlitlaydi. Butun sonlarni boʻlishda ehtiyot boʻling: SQL da `1 / 3` 0 beradi; kasr olish uchun `1.0` ga koʻpaytiring.",
      },
      {
        title: "GROUP BY va HAVING",
        text: "`GROUP BY kind` satrlarni xato turi bir xil guruhlarga ajratadi va agregatlar har bir guruhda hisoblanadi. Guruhlashdan keyin `SELECT` da guruhlash ustunlari va agregatlar yoziladi: qolgan qiymatlar guruh ichida har xil, PostgreSQL ularga xato beradi.\n\n`WHERE` satrlarni guruhlashdan oldin, `HAVING` esa guruhlarni undan keyin filtrlaydi. Misolda soni 3 va undan koʻp boʻlgan turlar qoldi: arifmetika va kasrlar. `sum(confirmed)` ulardan nechtasini oʻqituvchi tasdiqlaganini ham koʻrsatadi.",
      },
      {
        title: "Oyna funksiyalari",
        text: "Oyna funksiyasi satrlar guruhi boʻyicha hisoblaydi, lekin ularni yigʻmaydi. `rank() OVER (PARTITION BY c.name ORDER BY count(e.id) DESC)` har bir sinf ichida oʻquvchilarni xatolar soni boʻyicha raqamlaydi: 7A da Daniyar birinchi oʻrinda, 8A da esa Aigerim va Sofia ikkinchi oʻrinni boʻlishadi.\n\nBoʻlinmasiz `OVER ()` butun natijaga qaraydi — satrning umumiy yakundagi ulushi shunday hisoblanadi. Boshqa koʻp ishlatiladigan oyna funksiyalari: `row_number`, `lag` (oldingi satr qiymati) va jamlanma yigʻindi `sum(...) OVER (ORDER BY ...)`.",
      },
    ],
    predict: {
      question:
        "Soʻrov har bir mavzu boʻyicha satrlar va baholarni sanaydi. U nimani chiqaradi? Baholanmagan ishni unutmang.",
      explain:
        "Har bir mavzu boʻyicha 5 ta ish. Tenglamalar boʻyicha 5 tasi ham baholangan, kasrlar boʻyicha — 4 tasi: `count(score)` Timur ishidagi `NULL` ni oʻtkazib yuboradi.",
    },
    parsons:
      "Soʻrovni yigʻing: mavzular boʻyicha topilgan xatolar soni, faqat xatolar 4 tadan koʻp boʻlgan mavzular.",
    practice: [
      {
        task: "Har bir sinfning oʻrtacha balini ikki xonagacha yaxlitlab hisoblang; sinf nomi va oʻrtacha qiymatni sinflarning alifbo tartibida chiqaring.",
        hint: "`GROUP BY c.name`, `round(avg(w.score), 2)` va `ORDER BY c.name`.",
      },
      {
        task: "Har bir turdagi xatolar soniga `percent` ustunini qoʻshing — barcha xatolardagi ulushi foizda, verguldan keyin bitta xona bilan.",
        hint: "`round(100.0 * count(*) / sum(count(*)) OVER (), 1)`.",
      },
    ],
    mistakes: [
      "`SELECT` ga `GROUP BY` da yoʻq ustunni yozish: SQLite guruhdagi satrlardan birining qiymatini oladi, PostgreSQL rad etadi.",
      "Agregat boʻyicha `HAVING` oʻrniga `WHERE` da filtrlash.",
      "Butun sonlarni boʻlib, ulush oʻrniga 0 olish.",
    ],
    quiz: [
      {
        q: "`count(*)` ning `count(score)` dan farqi nimada?",
        options: [
          "Hech qanday farqi yoʻq",
          "count(score) score NULL boʻlgan satrlarni sanamaydi",
          "count(*) NULL ni oʻtkazib yuboradi",
        ],
        why: "count(*) satrlarni butunligicha sanaydi, count(ustun) — boʻsh boʻlmagan qiymatlarni.",
      },
      {
        q: "Guruhlarni agregat qiymati boʻyicha qayerda filtrlash kerak?",
        options: ["WHERE", "HAVING", "ORDER BY"],
        why: "WHERE guruhlashdan oldin, agregatlar hali yoʻqligida ishlaydi.",
      },
      {
        q: "`OVER (PARTITION BY class)` nima qiladi?",
        options: [
          "GROUP BY kabi satrlarni yigʻadi",
          "Funksiyani satrlarni yigʻmasdan har bir sinf ichida hisoblaydi",
          "Takrorlarni oʻchiradi",
        ],
        why: "Oyna qaysi satrlar boʻyicha hisoblashni belgilaydi, natija satrlari esa joyida qoladi.",
      },
    ],
    layer:
      "Oʻqituvchi uchun umumiy hisobot tayyorlang: hafta davomidagi xatolar turlar boʻyicha, har bir turning ulushi va har bir sinfdagi xatolar soni boʻyicha top-3 oʻquvchi. Bu mahsulotdagi hisobot ekranining asosi.",
  },

  storage: {
    title: "Maʼlumotlar qanday saqlanadi: sahifalar va B-daraxtlar",
    goal: "Baza jadvalni sahifalarga qanday joylashtirishini, kalit boʻyicha qidiruv nega tez ekanini tushunish va soʻrovning birinchi rejasini oʻqish.",
    blocks: [
      {
        title: "Sahifalar",
        text: "Baza maʼlumotlarni satrlar bilan emas, **sahifalar** bilan saqlaydi — bir xil oʻlchamdagi bloklar bilan: SQLite da standart boʻyicha 4096 bayt, PostgreSQL da — 8 KB. Diskni butun bloklar bilan oʻqish va yozish foydali, shuning uchun bitta satrni oʻqish uning sahifasini oʻqish demakdir.\n\nMisolda 20000 satrli jadval taxminan 140 sahifani egalladi. `PRAGMA page_size` va `PRAGMA page_count` butun bazaning sahifa oʻlchami va sonini koʻrsatadi. Oʻqish kerak boʻlgan sahifalar qancha kam boʻlsa, soʻrov shuncha tez.",
      },
      {
        title: "B-daraxt",
        text: "SQLite dagi jadval — kalit (`rowid`) boʻyicha tartiblangan **B-daraxt**: yuqori sahifalar oraliqlar chegaralarini, pastkilari — satrlarning oʻzini saqlaydi. Kalit boʻyicha satrni topish uchun baza ildizdan bargga tushadi va barcha sahifalarni emas, faqat bir nechtasini oʻqiydi.\n\n`EXPLAIN QUERY PLAN` baza soʻrovni qanday bajarishini koʻrsatadi. `SEARCH works USING INTEGER PRIMARY KEY` — kalit daraxti boʻylab tushish, `SCAN works` — butun jadvalni ketma-ket oʻqish. 10 ta ish uchun farq sezilmaydi, million uchun — hal qiluvchi.",
      },
      {
        title: "Qidiruv qanchaga tushadi",
        text: "Indeksning bitta sahifasiga yuzlab kalit sigʻadi, shuning uchun daraxt past boʻladi: har bir daraja qamrovni yuzlab marta oshiradi. Misol sahifaga 200 ta kalit sigʻganda darajalarni sanaydi: million satr — sahifani 3 marta oʻqish, yuz million — 4.\n\nToʻliq koʻrib chiqish esa, aksincha, jadval bilan birga oʻsadi: satrlar 100 marta koʻp boʻlsa — sahifalar ham 100 marta koʻp. Keyingi darslarning asosiy gʻoyasi shundan: tez soʻrov — kam sahifa oʻqiydigan soʻrov.",
      },
    ],
    predict: {
      question:
        "Satrlar 30, 10, 20 tartibida qoʻshilgan, soʻrovda esa `ORDER BY` yoʻq. Ular qanday tartibda chiqadi?",
      explain:
        "Jadval — `rowid` boʻyicha B-daraxt va toʻliq koʻrib chiqish undan chapdan oʻngga oʻtadi: 10, 20, 30, yaʼni a, b, c. Bunga tayanib boʻlmaydi: reja oʻzgarishi mumkin, shuning uchun tartib aniq belgilanadi.",
    },
    parsons:
      "1 dan 5 gacha sonlarni va ularning kvadratlarini chiqaradigan rekursiv soʻrovni yigʻing. Oʻlchovlar uchun jadvallar shunday tez toʻldiriladi.",
    practice: [
      {
        task: "`big` jadvalini `WITH RECURSIVE` orqali 5000 ta satr bilan toʻldiring, bunda `student_id` `i % 8 + 1` ga teng. Tayyorlamadagi oxirgi soʻrov 3-oʻquvchining 625 ta satrini sanashi kerak.",
        hint: "Nazariyadagi misolni oling va 20000 ni 5000 ga almashtiring.",
      },
      {
        task: "`id + 0` sharti kalitni bazadan yashiradi va u butun jadvalni oʻqiydi. Ikkala soʻrovni ham reja `SEARCH` boʻladigan, natija esa oʻzgarmaydigan qilib qayta yozing.",
        hint: "Kalitning oʻzini solishtiring: `WHERE id BETWEEN 3 AND 5`.",
      },
    ],
    mistakes: [
      "Satrlar «baribir saralangan» deb oʻylab, `ORDER BY` yozmaslik.",
      "Tezlikni 10 ta satrda tekshirish: farq minglab va millionlab satrlarda koʻrinadi.",
      "Satrlarda katta fayllarni saqlash: sahifalar koʻpayadi va hamma narsa sekinlashadi.",
    ],
    quiz: [
      {
        q: "Baza faylidagi sahifa nima?",
        options: [
          "Baza maʼlumotlarni oʻqiydigan va yozadigan qatʼiy oʻlchamdagi blok",
          "Jadvalning bitta satri",
          "Har bir jadval uchun alohida fayl",
        ],
        why: "Diskni bloklar bilan oʻqish foydali, shuning uchun baza faylni bir xil oʻlchamdagi sahifalarga boʻladi.",
      },
      {
        q: "Soʻrov rejasidagi `SCAN works` nimani bildiradi?",
        options: ["Indeks boʻyicha qidiruv", "Butun jadvalni satrma-satr oʻqish", "Saralash"],
        why: "SCAN — toʻliq koʻrib chiqish; daraxt boʻyicha qidiruv SEARCH deb belgilanadi.",
      },
      {
        q: "Nega B-daraxtda birlamchi kalit boʻyicha qidiruv tez?",
        options: [
          "Jadval toʻliq xotirada saqlanadi",
          "Barcha sahifalarni emas, daraxtning bir nechta darajasini oʻtish kerak",
          "Kalitlar satrlardan qisqa",
        ],
        why: "Har bir daraja qidiruvni yuzlab marta toraytiradi, shuning uchun darajalar kam.",
      },
    ],
    layer:
      "Agentning test bazasida 100000 ta ish yarating va `id` hamda mavzu boʻyicha soʻrov vaqtini oʻlchang. Ikkala reja va vaqtni `docs/performance.md` ga yozing: indekslardan keyin ularga qaytasiz.",
  },

  indexes: {
    title: "Indekslar: yakka, tarkibiy, qoplovchi",
    goal: "Aniq soʻrovlar uchun indekslar yaratish, tarkibiy indeksda ustunlar tartibini toʻgʻri tanlash va har bir indeksning narxini tushunish.",
    blocks: [
      {
        title: "Indeks — alohida B-daraxt",
        text: "Indeks — tanlangan ustunlar boʻyicha tartiblangan yana bitta B-daraxt; uning har bir yozuvida satrning `rowid` i ham turadi. Indekssiz oʻquvchi ishlarini qidirish — `SCAN works`. `CREATE INDEX works_student ON works(student_id)` dan keyin reja `SEARCH … USING INDEX works_student (student_id=?)` boʻladi: baza indeksdan kerakli kalitlarni topadi va `rowid` boʻyicha satrlarni oladi.\n\nIndeks soʻrov natijasini oʻzgartirmaydi — faqat unga olib boradigan yoʻlni. Shuning uchun indekslar ilova kodini tuzatmasdan qoʻshiladi va olib tashlanadi.",
      },
      {
        title: "Tarkibiy indeks va chap prefiks",
        text: "`(student_id, submitted)` tarkibiy indeksi avval oʻquvchi boʻyicha, uning ichida — sana boʻyicha tartiblangan, xuddi telefon kitobi familiya va ism boʻyicha tartiblangani kabi. U «oʻquvchining ishlari sanalar boʻyicha» soʻroviga yordam beradi: ham topish, ham alohida saralashsiz tartiblash uchun.\n\nLekin faqat sana boʻyicha u yordam bermaydi va rejada yana `SCAN works`: kitobdan familiyasiz faqat ism boʻyicha ketma-ket qidirishga toʻgʻri keladi. Bu — **chap prefiks qoidasi**: indeks birinchi ustunlarga qoʻyilgan shartlar uchun ishlaydi. Birinchi oʻringa koʻpincha tenglik boʻyicha qidiriladigan ustunni qoʻying.",
      },
      {
        title: "Qoplovchi indeks va indekslar narxi",
        text: "Soʻrovga kerakli barcha ustunlar indeksda boʻlsa, jadvalga borish shart emas: reja `USING COVERING INDEX` deb yozadi. Misolda `kind` `(work_id, kind)` indeksida bor, `step` esa yoʻq, shuning uchun ikkinchi soʻrov jadvalni oʻqiydi.\n\nIndeks bepul emas: u joy egallaydi va har bir `INSERT`, `UPDATE` va `DELETE` da yangilanadi. Har bir ustunga qoʻyilgan indeks yozishni sekinlashtiradi va oʻqishni deyarli tezlashtirmaydi. Indekslarni haqiqiy, tez-tez bajariladigan soʻrovlar uchun yarating va rejani tekshiring.",
      },
    ],
    predict: {
      question:
        "Noyob indeks oʻquvchida bitta mavzu boʻyicha ikkita ish boʻlishini taqiqlaydi. 1-oʻquvchining `fractions` va `equations` boʻyicha ishlari bor boʻlsa, unda nechta ish boʻladi?",
      explain:
        "Birinchi qoʻshish juftlikning noyobligini buzardi va `OR IGNORE` uni oʻtkazib yubordi; ikkinchisi, `geometry` boʻyicha, oʻtdi. 2 ta edi, 3 ta boʻldi.",
    },
    parsons:
      "Skriptni yigʻing: xato turi boʻyicha indeks va `sign` turidagi xatolarni sanaydigan soʻrov rejasi. Indeks baza rejani tuzishidan oldin paydo boʻlishi kerak.",
    practice: [
      {
        task: "«Kasrlar boʻyicha ishlar baho oʻsishi tartibida» soʻrovi toʻliq koʻrib chiqishsiz va alohida saralashsiz (rejadagi `TEMP B-TREE`) bajariladigan indeks yarating.",
        hint: "`(topic, score)` tarkibiy indeksi: avval tenglik sharti, soʻng saralash ustuni.",
      },
      {
        task: "Oʻqituvchi «tasdiqlangan xatolar turlar boʻyicha» hisobotini tez-tez ochadi. Soʻrov jadvalni umuman oʻqimaydigan indeks yarating.",
        hint: "`(confirmed, kind)` qoplovchi indeksi.",
      },
    ],
    mistakes: [
      "Har bir ustunga «har ehtimolga qarshi» indeks yaratish.",
      "Tarkibiy indeks ustunlari tartibini adashtirish: `(submitted, student_id)` oʻquvchi boʻyicha qidiruvga yordam bermaydi.",
      "Indeks yaratilgandan keyin rejaga qaramaslik: optimallashtiruvchi uni tanlamagan boʻlishi mumkin.",
    ],
    quiz: [
      {
        q: "`(student_id, submitted)` indeksi bor. Qaysi soʻrov undan qidiruv uchun foydalana oladi?",
        options: ["WHERE submitted = ?", "WHERE student_id = ?", "Hech qaysi"],
        why: "Indeks avval student_id boʻyicha tartiblangan — bu uning chap prefiksi.",
      },
      {
        q: "Rejadagi `COVERING INDEX` nimani bildiradi?",
        options: [
          "Indeksda soʻrovga kerakli barcha ustunlar bor, jadvalga borish shart emas",
          "Indeks bazaning barcha jadvallarini qamraydi",
          "Indeks noyob",
        ],
        why: "Soʻrovga toʻliq indeks boʻyicha javob beriladi.",
      },
      {
        q: "Har bir indeks uchun nima bilan toʻlanadi?",
        options: [
          "Hech narsa bilan",
          "Joy va sekinroq yozish bilan: INSERT va UPDATE da indeks ham yangilanadi",
          "Indeks takrorlarni oʻchiradi",
        ],
        why: "Indeks — maʼlumotlar bir qismining nusxasi va uni dolzarb holatda saqlash kerak.",
      },
    ],
    layer:
      "`db/queries.sql` dan agentning eng koʻp bajariladigan uchta soʻrovini oling va ular uchun alohida migratsiyada indekslar yarating. `docs/performance.md` ga oldingi va keyingi rejalar hamda vaqtni qoʻshing.",
  },

  plans: {
    title: "Soʻrov rejasi va optimallashtiruvchi",
    goal: "Soʻrov rejasini oʻqish, baza nega indeksdan foydalanmayotganini koʻrish va soʻrovni kamroq maʼlumot oʻqiydigan qilib qayta yozish.",
    blocks: [
      {
        title: "Optimallashtiruvchi rejani oʻzi tanlaydi",
        text: "SQL **nimani** olish kerakligini aytadi, **qanday** qilib esa — optimallashtiruvchi hal qiladi: qaysi indeksni olish, jadvallarni qaysi tartibda birlashtirish. U variantlar narxini statistika boʻyicha solishtiradi: jadvalda nechta satr bor, qiymatlar qanchalik xilma-xil.\n\nMisolda `student_id` boʻyicha indeks bor, lekin optimallashtiruvchi boshqasini tanladi: 10 ta ishni koʻrib chiqish (`SCAN w`) va har biri uchun oʻquvchini birlamchi kalit boʻyicha topish (`SEARCH s`). Kichik jadval uchun bu arzonroq. Birlashma rejasi yuqoridan pastga oʻqiladi: yuqori satr — tashqi sikl, pastkisi — uning har bir satri uchun qidiriladigan narsa.",
      },
      {
        title: "Indeks nega ishlatilmaydi",
        text: "Indeks ustun qiymatlarini saqlaydi, undan olingan funksiya natijasini emas. `substr(submitted, 1, 7) = '2026-10'` funksiyani har bir satr uchun hisoblashga majbur qiladi — yana `SCAN`. Xuddi shu tanlov `submitted >= '2026-10-01' AND submitted < '2026-11-01'` oraligʻi bilan indeks boʻyicha boradi: `SEARCH … (submitted>? AND submitted<?)`.\n\nIndeksni `lower(topic)`, andoza boshida `%` turgan `LIKE`, ustun ustidagi arifmetika (`id + 0`) va matnni son bilan solishtirish ham xuddi shunday yoʻqotadi. Indeksdan foydalana oladigan shart **sargabel** deb ataladi: unda ustun oʻz holicha turadi.",
      },
      {
        title: "PostgreSQL dagi EXPLAIN ANALYZE",
        text: "PostgreSQL da `EXPLAIN` rejani baholar bilan koʻrsatadi, `EXPLAIN ANALYZE` esa soʻrovni bajaradi va haqiqiy sonlarni ham yozadi. Asosiy taqqoslash — baholashdagi `rows` va `actual … rows`: optimallashtiruvchi 1 satr kutgan boʻlsa-yu, 5000 ta kelsa, uning statistikasi eskirgan va reja, ehtimol, yomon.\n\n`Seq Scan` — toʻliq koʻrib chiqish, `Index Scan` — indeks boʻyicha qidiruv, `Index Only Scan` — qoplovchi indeks. Statistikani `ANALYZE` yangilaydi; PostgreSQL da buni odatda fon rejimidagi autovacuum bajaradi, ammo katta hajmdagi maʼlumot yuklangandan keyin uni qoʻlda ishga tushirishadi.",
      },
    ],
    predict: {
      question:
        "`ANALYZE` statistikani `sqlite_stat1` xizmat jadvaliga yigʻadi. Indekssiz jadvallar uchun unda bitta satr bor: jadval nomi va satrlar soni. Soʻrov nimani chiqaradi?",
      explain:
        "Bular oʻquv bazasining satrlar soni: 10 ta xato, 2 ta tekshiruv seansi, 8 ta oʻquvchi, 2 ta oʻqituvchi va 10 ta ish. `classes` da `UNIQUE` uchun indeks bor, shuning uchun uning satri tanlovda yoʻq. Optimallashtiruvchi rejalarni aynan shunday sonlar boʻyicha solishtiradi.",
    },
    parsons:
      "Skriptni yigʻing: sana boʻyicha indeks va baza indeksni ola olishi uchun oraliq bilan yozilgan 2026-yil 12-oktabrdagi ishlar soʻrovi.",
    practice: [
      {
        task: "Bazada `works_topic` indeksi bor, lekin soʻrov funksiya tufayli undan foydalanmaydi. Ikkala soʻrovni ham rejada `USING INDEX works_topic` paydo boʻladigan, natija esa oʻzgarmaydigan qilib qayta yozing.",
        hint: "Mavzular allaqachon kichik harflar bilan yozilgan: `topic = 'equations'` ni `lower()` siz solishtiring.",
      },
      {
        task: "«2-oʻquvchining xatolari» soʻrovi `SCAN` siz va baza har safar ishga tushirishda oʻzi quradigan vaqtinchalik `AUTOMATIC` indekssiz bajariladigan indekslar yarating.",
        hint: "Ikkita indeks kerak: `works(student_id)` va `errors(work_id)` boʻyicha.",
      },
    ],
    mistakes: [
      "`WHERE` da indekslangan ustunni funksiyaga oʻrash.",
      "Tezlik haqida boʻsh bazadagi reja boʻyicha xulosa chiqarish: statistika va optimallashtiruvchining qarorlari maʼlumotlarga bogʻliq.",
      "Katta yuklashdan keyin `ANALYZE` ni unutish: optimallashtiruvchi eski sonlar boʻyicha hisoblaydi.",
    ],
    quiz: [
      {
        q: "Nega `WHERE substr(submitted, 1, 7) = '2026-10'` `submitted` boʻyicha indeksdan foydalanmaydi?",
        options: [
          "Indeks funksiya natijasini emas, ustun qiymatlarini saqlaydi",
          "substr WHERE da taqiqlangan",
          "Indeks faqat sonlar bilan ishlaydi",
        ],
        why: "Funksiya natijasini solishtirish uchun uni har bir satr uchun hisoblash kerak.",
      },
      {
        q: "`ANALYZE` nima qiladi?",
        options: [
          "Barcha soʻrovlarni birdaniga tezlashtiradi",
          "Optimallashtiruvchi reja tanlaydigan statistikani yigʻadi",
          "Soʻrovlar sintaksisini tekshiradi",
        ],
        why: "Statistikasiz optimallashtiruvchi har bir qadam nechta satr qaytarishini taxmin qiladi.",
      },
      {
        q: "PostgreSQL da rejada `rows=1`, haqiqatda esa `actual rows=5000`. Bu nimani bildiradi?",
        options: [
          "Soʻrov xato bilan bajarildi",
          "Statistika eskirgan: baho haqiqatdan juda farq qiladi",
          "Indeks noyob",
        ],
        why: "Optimallashtiruvchi 1 satr uchun reja tanladi; 5000 ta satrda u juda sekin boʻlishi mumkin.",
      },
    ],
    layer:
      "100000 ta ishli test bazasida agentning eng sekin soʻrovini toping, uning rejasini tahlil qiling va soʻrovni qayta yozing yoki indeks qoʻshing. Oldingi va keyingi rejani `docs/performance.md` ga yozing.",
  },

  transactions: {
    title: "Tranzaksiyalar va ACID xossalari",
    goal: "Oʻzgarishlarni tranzaksiyaga birlashtirish, xato boʻlganda ularni bekor qilish va ACID harflari nimani kafolatlashini tushuntirish.",
    blocks: [
      {
        title: "Hammasi yoki hech narsa",
        text: "Bir oʻquvchidan boshqasiga 5 ball oʻtkazish — bu ikkita `UPDATE`. Ular orasida server ishdan chiqsa, ballar yoʻqolib qoladi. **Tranzaksiya** buyruqlarni bir butunga birlashtiradi: `BEGIN` uni ochadi, `COMMIT` barcha oʻzgarishlarni birdaniga qayd etadi.\n\n`COMMIT` dan oldin oʻzgarishlar faqat tranzaksiya ichida koʻrinadi, keyin esa — hammaga va butunlay. SQLite da `BEGIN` siz har bir buyruq — alohida tranzaksiya, shuning uchun bogʻliq oʻzgarishlar aniq oʻrab qoʻyiladi.",
      },
      {
        title: "ROLLBACK va xatolar",
        text: "`ROLLBACK` tranzaksiya boshidan beri qilingan hamma narsani bekor qiladi. Misolda ikkinchi yangilash `CHECK (balance >= 0)` ni buzadi: 2-oʻquvchida hammasi boʻlib 3 ball bor. Buyruq rad etildi, lekin birinchi yangilash allaqachon bajarilgan va `ROLLBACK` uni bekor qiladi: balanslar 10, 3 va 7 boʻlib qoldi.\n\nIlovada bu shunday koʻrinadi: tranzaksiyani boshlash, qadamlarni bajarish, har qanday xatoda — bekor qilish, aks holda — qayd etish. Tranzaksiyani xatodan keyin qayd etsangiz, oʻtkazmaning yarmi saqlanib qoladi.",
      },
      {
        title: "ACID va saqlash nuqtalari",
        text: "**A**tomicity — hammasi yoki hech narsa. **C**onsistency — tranzaksiyadan keyin barcha cheklovlar bajariladi. **I**solation — parallel tranzaksiyalar bir-biriga xalaqit bermaydi (batafsil — keyingi darsda). **D**urability — qayd etilgan maʼlumot nosozlikdan omon qoladi: baza avval jurnalni diskka yozadi va shundan keyingina «tayyor» deb javob beradi.\n\n`SAVEPOINT` tranzaksiya ichida belgi qoʻyadi, `ROLLBACK TO` esa avval qilinganlarni saqlab, unga qadar bekor qiladi. Misolda 100 balllik bonus bekor qilindi, birinchi oʻquvchiga berilgan +1 esa qoldi.",
      },
    ],
    predict: {
      question:
        "Tranzaksiya ichida barcha balanslar nolga tushirildi, yigʻindi hisoblandi va bekor qilindi. Yigʻindini hisoblovchi ikki soʻrov nimani chiqaradi?",
      explain:
        "Tranzaksiya ichida uning oʻzgarishlari allaqachon koʻrinadi — yigʻindi 0. `ROLLBACK` avvalgi 10 + 3 + 7 ni, yaʼni 20 ni qaytardi.",
    },
    parsons:
      "3-oʻquvchidan 1-oʻquvchiga 2 ball oʻtkazishni bitta tranzaksiyada va balanslarni tekshirishni yigʻing.",
    practice: [
      {
        task: "1-oʻquvchidan 3-oʻquvchiga 6 ballni bitta tranzaksiyada oʻtkazing.",
        hint: "Ikkala `UPDATE` ni ham `BEGIN;` va `COMMIT;` ichiga oling.",
      },
      {
        task: "2-oʻquvchidan 5 ball oʻtkazib boʻlmaydi: unda faqat 3 ball bor. Hozir skript baribir hisobga yozishni qayd etadi. Uni xato boʻlganda balanslar oʻzgarmaydigan qilib tuzating.",
        hint: "`COMMIT` ni `ROLLBACK` ga almashtiring: ilovada tranzaksiya ichidagi har qanday xatoda bekor qilinadi.",
      },
    ],
    mistakes: [
      "Hisobdan chiqarish va hisobga yozishni tranzaksiyasiz alohida buyruqlar bilan bajarish.",
      "Tranzaksiyani xatodan keyin qayd etish: amalning yarmi saqlanib qoladi.",
      "Foydalanuvchi oʻylayotganda tranzaksiyani ochiq ushlab turish: boshqa soʻrovlar kutib qoladi.",
    ],
    quiz: [
      {
        q: "Atomarlik — ACID dagi A harfi — nimani kafolatlaydi?",
        options: [
          "Tranzaksiya toʻliq bajariladi yoki umuman bajarilmaydi",
          "Tranzaksiya tez bajariladi",
          "Maʼlumotlar shifrlanadi",
        ],
        why: "Atomarlik — bu «hammasi yoki hech narsa».",
      },
      {
        q: "ROLLBACK nima qiladi?",
        options: [
          "Oʻzgarishlarni saqlaydi",
          "Tranzaksiya boshidan beri barcha oʻzgarishlarni bekor qiladi",
          "Tranzaksiyani takrorlaydi",
        ],
        why: "Bekor qilish maʼlumotlarni BEGIN dan oldingi holatga qaytaradi.",
      },
      {
        q: "SAVEPOINT nima uchun kerak?",
        options: [
          "Qolganini yoʻqotmasdan tranzaksiyaning bir qismini bekor qilish uchun",
          "Zaxira nusxa yaratish uchun",
          "COMMIT ni tezlashtirish uchun",
        ],
        why: "ROLLBACK TO faqat belgidan keyingi oʻzgarishlarni bekor qiladi.",
      },
    ],
    layer:
      "Agentning maʼlumotlar qatlamidan bir necha qadamdan iborat amallarni toping — xatolari bor toʻplamni tekshirishni saqlash, oʻquvchini boshqa sinfga oʻtkazish — va har birini tranzaksiyada bajaring. Ikkinchi qadam muvaffaqiyatsiz boʻladigan, maʼlumotlar esa avvalgidek qoladigan test qoʻshing.",
  },

  isolation: {
    title: "Parallel kirish anomaliyalari va izolyatsiya darajalari",
    goal: "Yoʻqolgan yangilanish va boshqa anomaliyalarni tanish, izolyatsiya darajalarini tushunish va himoyani tanlash: atomar yangilash yoki optimistik bloklash.",
    blocks: [
      {
        title: "Yoʻqolgan yangilanish",
        text: "Ikki oʻqituvchi bir vaqtda bitta oʻquvchiga bonus hisoblaydi. Har biri 3 balansini oʻqidi, oʻzinikini qoʻshdi va natijani yozdi: 3 + 5 va 3 + 2. Ikkinchi yozuv birinchisining ustidan yozib yuboradi va 10 oʻrniga 5 qoladi — bu **yoʻqolgan yangilanish**. Misol uni ikkita oʻqish va ikkita yozish orqali modellashtiradi.\n\nBoshqa anomaliyalar: **iflos oʻqish** — boshqalarning qayd etilmagan oʻzgarishlarini koʻrish; **takrorlanmaydigan oʻqish** — satrni ikki marta oʻqib, har xil natija olish; **fantom** — takroriy soʻrov yangi satrlarni topadi; **yozuv qiyshayishi** — ikki tranzaksiya bitta shartni tekshiradi va ikkalasi ham uni buzadi.",
      },
      {
        title: "Izolyatsiya darajalari",
        text: "SQL standarti **Read Uncommitted**, **Read Committed**, **Repeatable Read** va **Serializable** darajalarini belgilaydi — har bir keyingisi koʻproq anomaliyani taqiqlaydi. PostgreSQL da standart boʻyicha Read Committed: har bir buyruq oʻzi boshlangan paytgacha qayd etilgan maʼlumotlarni koʻradi. Repeatable Read darajasida tranzaksiya oʻzi boshlangan paytdagi suratni oʻqiydi, yozuv toʻqnashuvida esa xato oladi va urinishni takrorlashi kerak — buni ikki seans misoli koʻrsatadi.\n\nSQLite soddaroq: bir vaqtda faqat bitta tranzaksiya yoza oladi, shuning uchun uning tranzaksiyalari ketma-ketlashtiriladi (serializable). Lekin oʻqish va yozish turli tranzaksiyalar boʻlsa, birinchi misoldagidek, bu yoʻqolgan yangilanishdan qutqarmaydi.",
      },
      {
        title: "Atomar yangilash va optimistik bloklash",
        text: "Eng oddiy himoya — qiymatni ilovaga oʻqimasdan, uni bazada oʻzgartirish: `SET balance = balance + 5`. Baza yozish paytidagi dolzarb qiymatni oʻzi oladi.\n\nOʻzgarish murakkabroq boʻlsa, **optimistik bloklash** yordam beradi: satrda `version` ustuni bor, `UPDATE` esa versiya oʻqilgandan beri oʻzgarmagan boʻlsagina ishlaydi: `WHERE work_id = 7 AND version = 1`. A oʻqituvchi bahoni saqladi va versiyani 2 ga koʻtardi; eski versiyali B oʻqituvchi 0 ta satrni oʻzgartirdi (`changes()`) va ilova unga maʼlumotlarni yangilashni taklif qiladi.",
      },
    ],
    predict: {
      question:
        "Oʻsha ikki bonus, lekin atomar yangilash orqali. 2-oʻquvchining balansi qancha boʻladi?",
      explain: "Har bir `UPDATE` joriy qiymatga qoʻshadi: 3 + 5 + 2 = 10. Hech narsa yoʻqolmadi.",
    },
    parsons:
      "Optimistik yangilashni yigʻing: 4 bahosi 7-ishning versiyasi hali ham 1 boʻlsagina saqlanadi va versiya oshadi.",
    practice: [
      {
        task: "Tayyorlama misoldagi xatoni takrorlaydi va bonusni yoʻqotadi. Ikkala hisoblashni ham (2-oʻquvchiga 5 va 2 ball) yakun 10 boʻladigan qilib qayta yozing.",
        hint: "`UPDATE points SET balance = balance + 5 WHERE student_id = 2;` — 2 ball uchun ham xuddi shunday.",
      },
      {
        task: "Siz 7-ishni uning bahosi 2 va versiyasi 1 boʻlganda ochgansiz, lekin hamkasbingiz oʻz bahosini allaqachon saqlagan. 5 bahosini versiyani tekshirib saqlang va nechta satr oʻzgarganini chiqaring.",
        hint: "`WHERE work_id = 7 AND version = 1` va `version = version + 1`; soʻng `SELECT changes() AS saved`.",
      },
    ],
    mistakes: [
      "Qiymatni ilovaga oʻqib, oʻzgartirib, himoyasiz qayta yozish.",
      "Read Committed darajasidagi tranzaksiya yoʻqolgan yangilanishdan oʻzi himoya qiladi deb oʻylash.",
      "Ketma-ketlashtirish xatosidan keyin tranzaksiyani takrorlamaslik.",
    ],
    quiz: [
      {
        q: "Ikki seans balance = 3 ni oʻqib, 3 + 5 va 3 + 2 ni yozdi. Anomaliya qanday ataladi?",
        options: ["Iflos oʻqish", "Yoʻqolgan yangilanish", "Fantom"],
        why: "Ikkinchi yozuv birinchisining ustidan yozdi — bitta yangilanish yoʻqoldi.",
      },
      {
        q: "PostgreSQL da standart izolyatsiya darajasi qaysi?",
        options: ["Read Uncommitted", "Read Committed", "Serializable"],
        why: "Read Committed: har bir buyruq oʻzi boshlangan paytgacha qayd etilgan maʼlumotlarni koʻradi.",
      },
      {
        q: "Optimistik bloklashda version ustuni nima uchun kerak?",
        options: [
          "Satr oʻqilgandan keyin oʻzgartirilmagan boʻlsagina UPDATE ishlashi uchun",
          "Oʻzgarishlar tarixini saqlash uchun",
          "Satrlarni saralash uchun",
        ],
        why: "Mos kelmagan versiya maʼlumotlar eskirganini bildiradi va yozuv bajarilmaydi.",
      },
    ],
    layer:
      "Agentda qiymat oʻqilib, kodda oʻzgartirilib, qayta yoziladigan joylarni toping — masalan, oʻqituvchining xatoni tasdiqlashi. Ularni atomar qiling yoki `version` ustunini va bir vaqtda saqlash testini qoʻshing.",
  },

  locks: {
    title: "Bloklashlar, MVCC va oʻzaro bloklanishlar",
    goal: "Parallel yozishda kim kimni kutishini, MVCC kutmasdan oʻqishga qanday imkon berishini tushunish va amallarni oʻzaro bloklanishsiz qurish.",
    blocks: [
      {
        title: "Bloklashlar",
        text: "Ikki tranzaksiya bitta satrni buzmasligi uchun baza **bloklashlar** qoʻyadi. PostgreSQL da `UPDATE` oʻzgartirilgan satrlarni tranzaksiya oxirigacha bloklaydi: oʻsha satrni oʻzgartirmoqchi boʻlgan ikkinchi seans birinchisining `COMMIT` yoki `ROLLBACK` buyrugʻini kutadi va yangi qiymat bilan davom etadi. `SELECT … FOR UPDATE` satrlarni oldindan, oʻqish paytidayoq bloklaydi.\n\nSQLite yozish uchun butun bazani bloklaydi: yozuvchi bitta, qolganlar kutadi. `BEGIN IMMEDIATE` yozish huquqini darhol oladi, shunda tranzaksiya ish oʻrtasida boshqasiga qoqilmaydi.",
      },
      {
        title: "MVCC: oʻqish yozishni kutmaydi",
        text: "PostgreSQL bir nechta **satr versiyasini** saqlaydi (multi-version concurrency control): oʻzgarish yangi versiya yaratadi, eskisi esa uni kimdir koʻrib turguncha qoladi. Oʻqiydigan tranzaksiya **surat** — oʻzi boshlanguncha qayd etilgan versiyalarni oladi va yozuvchilarni kutmaydi. Misolda Repeatable Read darajasidagi A seansi 4 ta yangi ishni koʻradi, garchi B ulardan birini allaqachon belgilagan boʻlsa ham: surat tranzaksiya oxirigacha oʻzgarmaydi.\n\nEski versiyalarni vaqt oʻtishi bilan `VACUUM` tozalaydi. Uzoq tranzaksiyalar tozalashga xalaqit beradi: ular ochiq ekan, baza ularning suratlari uchun versiyalarni saqlaydi.",
      },
      {
        title: "Oʻzaro bloklanish va vazifalar navbati",
        text: "**Oʻzaro bloklanish**: A tranzaksiya 1-satrni bloklab, 3-satrni kutadi, B esa 3-satrni bloklab, 1-satrni kutadi. Hech kim yon bermaydi va PostgreSQL tranzaksiyalardan birini `deadlock detected` xatosi bilan toʻxtatadi. Eng yaxshi himoya — satrlarni doim bir xil tartibda bloklash, masalan `id` oʻsishi boʻyicha, va tranzaksiyalarni qisqa tutish.\n\nYana bir usul — bitta buyruq bilan egallash. Agent navbatdagi ishni bitta `UPDATE … WHERE id = (SELECT …) RETURNING id` orqali oladi: tekshirish va egallash boʻlinmas, ikki ishlovchi bitta ishni olmaydi. PostgreSQL da ishlovchilar bir-birini kutmasligi uchun ichki soʻrovga `FOR UPDATE SKIP LOCKED` qoʻshiladi.",
      },
    ],
    predict: {
      question: "1 va 2 ishlar allaqachon tekshirilgan. Agent bu buyruq bilan qaysi ishni oladi?",
      explain:
        "Ichki soʻrov `new` holatidagi birinchi ishni topadi — bu 3; `UPDATE` uning holatini oʻzgartiradi, `RETURNING` esa uning `id` sini qaytaradi.",
    },
    parsons:
      "`agent-1` navbatdan keyingi yangi ishni oladigan va uning raqamini qaytaradigan buyruqni yigʻing.",
    practice: [
      {
        task: "1 va 2 ishlarni `agent-1` allaqachon olgan. Tayyorlama keyingi ishni faqat topadi, lekin uni egallamaydi. `agent-2` keyingi yangi ishni oladigan va uning `id` sini qaytaradigan bitta buyruq yozing.",
        hint: "`UPDATE queue SET status = 'checking', worker = 'agent-2' WHERE id = (SELECT …) RETURNING id;`",
      },
      {
        task: "Ikki tranzaksiya 1 va 3 oʻquvchilar oʻrtasida ball oʻtkazadi va satrlarni turli tartibda yangilaydi — parallel ishda bu oʻzaro bloklanish. Ikkinchi tranzaksiyani ikkalasi ham satrlarni `student_id` oʻsishi boʻyicha yangilaydigan qilib qayta yozing. Trigger yangilanishlar tartibini `touched` jadvaliga yozadi.",
        hint: "Ikkinchi tranzaksiyada avval 1-oʻquvchini, soʻng 3-oʻquvchini yangilang; yigʻindilar oʻzgarmaydi.",
      },
    ],
    mistakes: [
      "Turli tranzaksiyalarda bir xil satrlarni turli tartibda yangilash.",
      "Foydalanuvchi yoki tashqi API javobini kutayotganda tranzaksiyani ochiq ushlab turish.",
      "«Boʻsh ishni topish» va «uni egallash» ni ikki buyruq bilan qilish: ikki agent bitta ishni olib qoʻyadi.",
    ],
    quiz: [
      {
        q: "Oʻzaro bloklanish nima?",
        options: [
          "Ikki tranzaksiya bir-birini kutadi va davom eta olmaydi",
          "Jadval butunlay bloklangan",
          "Indeksdagi xato",
        ],
        why: "Har biri boshqasiga kerakli narsani ushlab turibdi; baza ulardan birini toʻxtatadi.",
      },
      {
        q: "Nega PostgreSQL da oʻqish yozishni kutmaydi?",
        options: [
          "Oʻqish tranzaksiyalardan tashqarida boradi",
          "MVCC tufayli oʻqiydigan tranzaksiya satr versiyalarining oʻz suratini koʻradi",
          "PostgreSQL parallel yozishni taqiqlaydi",
        ],
        why: "Yozuvchi yangi versiya yaratadi, oʻqiydigan tranzaksiya esa eskisini koʻrishda davom etadi.",
      },
      {
        q: "Ball oʻtkazishda oʻzaro bloklanishlarning oldini qanday olish mumkin?",
        options: [
          "Satrlarni doim bir xil tartibda bloklash, masalan id boʻyicha",
          "Tranzaksiyalarni oʻchirib qoʻyish",
          "Indeks qoʻshish",
        ],
        why: "Umumiy tartibda hech bir tranzaksiya boshqasi kutayotgan satrni ushlab turmaydi.",
      },
    ],
    layer:
      "Agentning ishlarni tekshirish navbatini yarating: holatlari bor jadval va keyingi ishni bitta buyruq bilan egallash. Ikki ishlovchini ishga tushiring va birorta ham ish ikki marta tekshirilmaganiga ishonch hosil qiling.",
  },

  migrations: {
    title: "Sxema migratsiyalari va ularning versiyalari",
    goal: "Ishlayotgan baza sxemasini versiyalangan migratsiyalar bilan oʻzgartirish — ustunlar qoʻshish, jadvallarni qayta qurish — maʼlumotlarni yoʻqotmasdan va ilovani buzmasdan.",
    blocks: [
      {
        title: "Migratsiya — raqamli sxema oʻzgarishi",
        text: "Sxema mahsulot bilan birga oʻsadi: yangi ustun, jadval, indeks. **Migratsiya** — raqamli oʻzgarish skripti, va baza qaysilari qoʻllanganini eslab qoladi. Freymvorklar (Alembic, Django, Prisma) qoʻllangan migratsiyalar jadvalini yuritadi, SQLite da esa buning uchun `PRAGMA user_version` soni bor.\n\nQoidalar: migratsiya yarim-yorti qoʻllanib qolmasligi uchun tranzaksiyada bajariladi; qoʻllangan migratsiya tuzatilmaydi — yangisi yoziladi; migratsiyalarning bitta zanjiri loyihaning istalgan bazasini dolzarb sxemaga yetkazadi. Misolda `comment` ustuni va 2-versiya birga paydo boʻldi.",
      },
      {
        title: "Toʻxtashsiz oʻzgarishlar",
        text: "`ALTER TABLE … ADD COLUMN` ustunni bir zumda qoʻshadi. Maʼlumotlari bor jadvalga majburiy ustun `DEFAULT` bilan qoʻshiladi: mavjud satrlar standart qiymatni oladi. Misolda barcha ishlar `teacher` qiymatini oldi, soʻng 12-oktabrdan boshlab topshirilganlari `agent` ga qayta yozildi.\n\nKatta oʻzgarishlar ilovaning eski va yangi versiyalari bir vaqtda ishlay olishi uchun qadamlarga boʻlinadi: yangi ustun qoʻshish → toʻldirish → kodni almashtirish → eskisini oʻchirish. Ishlayotgan kod hali oʻqiyotgan ustunni oʻchirib boʻlmaydi.",
      },
      {
        title: "Jadvalni qayta qurish",
        text: "SQLite hamma narsani qila olmaydi: masalan, mavjud ustunga `CHECK` qoʻshib boʻlmaydi. Shunda jadval qayta quriladi: kerakli sxemali yangi jadval yaratiladi, maʼlumotlar `INSERT … SELECT` bilan koʻchiriladi, eskisi oʻchiriladi va yangisining nomi oʻzgartiriladi — hammasi bitta tranzaksiyada va koʻchirish vaqtida tashqi kalitlar tekshiruvi oʻchirilgan holda.\n\nMisolda qayta qurishdan keyin `errors` da avvalgidek 10 ta satr bor, `typo` xato turini esa baza endi oʻtkazmaydi.",
      },
    ],
    predict: {
      question:
        "Oʻquvchilarga `DEFAULT 7` bilan parallel ustuni qoʻshildi, 3-raqamli sinf oʻquvchilariga esa 8 qoʻyildi. Guruhlash nimani chiqaradi?",
      explain:
        "Barcha oʻquvchilar standart boʻyicha 7 ni oldi, 8A sinfi oʻquvchilarida esa qiymat oʻzgartirildi: 7 bilan beshta va 8 bilan uchta oʻquvchi qoldi.",
    },
    parsons:
      "3-raqamli migratsiyani yigʻing: yangi ustun, toʻldirish va versiya raqami bitta tranzaksiyada, soʻng tekshiruv.",
    practice: [
      {
        task: "2-migratsiyani yozing: `errors` ga `comment` ustunini qoʻshing, uni `sign` turidagi xatolar uchun `check the sign when moving terms` matni bilan toʻldiring va `user_version = 2` ni qoʻying. Hammasi — bitta tranzaksiyada.",
        hint: "`BEGIN;` … `ALTER TABLE` … `UPDATE` … `PRAGMA user_version = 2;` … `COMMIT;`",
      },
      {
        task: "`minutes` noldan katta boʻlishi uchun `sessions` jadvalini qayta quring: `CHECK` li yangi jadval, maʼlumotlarni koʻchirish, eskisini oʻchirish va nomini oʻzgartirish — bitta tranzaksiyada.",
        hint: "`INSERT INTO sessions_new SELECT … FROM sessions;`, soʻng `DROP TABLE sessions;` va `ALTER TABLE sessions_new RENAME TO sessions;`",
      },
    ],
    mistakes: [
      "Allaqachon qoʻllangan migratsiyani tuzatish: u oʻtgan bazalar bu haqda bilmaydi.",
      "Maʼlumotlari bor jadvalga majburiy ustunni `DEFAULT` siz qoʻshish.",
      "Migratsiyani tranzaksiyasiz qoʻllab, «yarim» sxema olish.",
    ],
    quiz: [
      {
        q: "Nega allaqachon qoʻllangan migratsiyani oʻzgartirib boʻlmaydi?",
        options: [
          "U oʻtgan bazalar oʻzgarish haqida bilmaydi — sxemalar farqlanib ketadi",
          "Migratsiyalar faqat oʻqish uchun",
          "Bu bazani sekinlashtiradi",
        ],
        why: "Migratsiya bir marta qoʻllanadi; tuzatish yangi migratsiya sifatida yoziladi.",
      },
      {
        q: "Maʼlumotlari bor jadvalga majburiy ustunni qanday xavfsiz qoʻshish mumkin?",
        options: [
          "DEFAULT siz ADD COLUMN … NOT NULL",
          "DEFAULT bilan qoʻshish yoki avval NULL ga ruxsat berib, toʻldirib, soʻng qatʼiylashtirish",
          "Jadvalni oʻchirib, qayta yaratish",
        ],
        why: "Mavjud satrlarga qiymat kerak, aks holda cheklov bajarilmaydi.",
      },
      {
        q: "SQLite ilova migratsiyalari uchun sxema versiyasi raqamini qayerda saqlaydi?",
        options: ["PRAGMA user_version", "Baza fayli nomida", "sqlite_sequence jadvalida"],
        why: "user_version — baza fayli sarlavhasidagi, ilova uchun boʻsh turgan son.",
      },
    ],
    layer:
      "Agent sxemasini migratsiyalarga oʻtkazing: `db/migrations/` fayllari, yangilarini `user_version` boʻyicha qoʻllaydigan migrator va migratsiyalar zanjiri bitta toʻliq skript beradigan sxemani berishini tekshiradigan test.",
  },

  backup: {
    title: "Zaxira nusxa olish va tiklash",
    goal: "Bazaning izchil nusxalarini olish, ulardan maʼlumotlarni tiklash va nusxa haqiqatan ishlayotganini tekshirish.",
    blocks: [
      {
        title: "Nusxalar nima uchun kerak: RPO va RTO",
        text: "Nusxa odamlar xatolaridan (keraksiz narsani oʻchirib yuborishdi), disklar nosozligidan va buzib kirishdan qutqaradi. Talablarni ikki son belgilaydi: **RPO** — qancha maʼlumotni yoʻqotish mumkin (sutkada bir marta nusxa — bir sutkagacha), **RTO** — qancha vaqtda tiklanish kerak. 3-2-1 qoidasi: uchta nusxa, ikki xil tashuvchida, bittasi — boshqa joyda.\n\nBazaga yozilayotganda uning faylini nusxalab boʻlmaydi: sahifalarning bir qismi yozishdan oldingi, bir qismi — keyingi holatda boʻladi. SQLite da izchil nusxani `backup()` oladi — sahifama-sahifa, hatto ilova ishlab turganda ham.",
      },
      {
        title: "Mantiqiy nusxa: SQL dampi",
        text: "Jismoniy nusxa faylni baytma-bayt takrorlaydi. **Mantiqiy** nusxa — jadvallar va satrlarni qaytadan yaratadigan SQL skripti: SQLite da `iterdump()`, PostgreSQL da `pg_dump`. Uni oʻqish, solishtirish va MBBT ning boshqa versiyasida tiklash mumkin.\n\nMisolda damp — bitta tranzaksiya ichidagi `CREATE TABLE` va `INSERT` buyruqlari, `executescript(dump)` esa ulardan oʻsha ikki satrli bazani tiklaydi.",
      },
      {
        title: "Tiklash — bu ham jarayon",
        text: "Hech qachon tiklanmagan nusxa — nusxa emas, umid. Tiklash muntazam, reja asosida tekshiriladi: nusxa alohida bazaga yoyiladi, yaxlitlik tekshiriladi (SQLite da `PRAGMA integrity_check`) va asosiy sonlar solishtiriladi — nechta ish, nechta xato.\n\nPostgreSQL da tungi `pg_dump` WAL jurnali arxivi bilan toʻldiriladi: shunda bazani istalgan daqiqaga, masalan xato `DELETE` dan oldingi paytga tiklash mumkin. Oʻquvchilarning shaxsiy maʼlumotlari bor nusxalar shifrlanadi va bazaning oʻzi kabi Qozogʻistonda saqlanadi.",
      },
    ],
    predict: {
      question:
        "Nusxa birinchi qoʻshishdan keyin olindi, ikkinchi satr esa asl bazaga qoʻshildi. Dastur nimani chiqaradi?",
      explain:
        "Nusxa — `backup()` paytidagi surat: unda bitta satr bor. Asl bazada ikkinchi qoʻshishdan keyin ikkita satr.",
    },
    parsons:
      "Dasturni yigʻing: bitta satrli baza, qayd etish, boshqa bazaga nusxa va nusxadan qiymatni oʻqish.",
    practice: [
      {
        task: "`backup(db, path)` ni yozing: bazani `path` fayliga nusxalang va nusxadagi ishlar sonini qaytaring.",
        hint: "`copy = sqlite3.connect(path)`, `db.backup(copy)`, soʻng nusxada `SELECT count(*) FROM works`.",
      },
      {
        task: "`restore(dump)` ni yozing: dampning butun mazmuni bilan xotiradagi yangi baza.",
        hint: '`sqlite3.connect(":memory:")` va `executescript(dump)`.',
      },
    ],
    mistakes: [
      "Nusxalarni baza bilan bitta serverda saqlash.",
      "Tiklashni bir marta ham tekshirmaslik.",
      "Yozish paytida baza faylini oddiy nusxalash bilan nusxalash.",
    ],
    quiz: [
      {
        q: "RPO = 1 soat nimani bildiradi?",
        options: [
          "Tiklash bir soat oladi",
          "Koʻpi bilan bir soatlik maʼlumotni yoʻqotish mumkin",
          "Nusxa bir soat saqlanadi",
        ],
        why: "RPO — maʼlumotlarning ruxsat etilgan yoʻqotilishi, tiklash vaqtini RTO belgilaydi.",
      },
      {
        q: "Nega bazaga yozilayotganda uning faylini shunchaki nusxalab boʻlmaydi?",
        options: [
          "Nusxa izchil boʻlmasligi mumkin: sahifalarning bir qismi yozishdan oldingi, bir qismi keyingi",
          "Fayl butunlay bloklanadi",
          "Nusxalash qonun bilan taqiqlangan",
        ],
        why: "Yozish bir nechta sahifani oʻzgartiradi va nusxa uni oʻrtasida ushlab qolishi mumkin.",
      },
      {
        q: "Zaxira nusxa ishlayotganiga qanday ishonch hosil qilish mumkin?",
        options: [
          "Fayl hajmiga qarash",
          "Undan muntazam tiklab, maʼlumotlarni tekshirish",
          "Ikkita nusxa saqlash",
        ],
        why: "Nusxadan maʼlumotlarni qaytarish mumkinligini faqat tiklash koʻrsatadi.",
      },
    ],
    layer:
      "Loyihaga `scripts/backup.py` qoʻshing: agent bazasining tungi nusxasi, `integrity_check` tekshiruvi va ishlar sonini solishtirish. README da nusxalar qayerda turishi, ular nechta ekani va tiklash qanchalik tez-tez tekshirilishini tavsiflang.",
  },

  app: {
    title: "Koddan bazaga kirish: parametrlar, tranzaksiyalar va ORM",
    goal: "Maʼlumotlarga kirish kodini SQL-inyeksiyalarsiz, tranzaksiyalar va tushunarli funksiyalar qatlami bilan yozish hamda ORM qachon kerakligini tushunish.",
    blocks: [
      {
        title: "Matnni yopishtirish oʻrniga parametrlar",
        text: "Foydalanuvchi kiritganini soʻrov matniga f-satr bilan qoʻysangiz, u SQL ning bir qismiga aylanadi. `x' OR '1'='1` matni tirnoq belgisini yopadi va doim rost boʻlgan shartni qoʻshadi: misoldagi soʻrov barcha oʻquvchilarni qaytardi. Bu — **SQL-inyeksiya**, vebdagi eng koʻp uchraydigan zaifliklardan biri.\n\n**Parametrlar** qiymatlarni soʻrov matnidan alohida uzatadi: sqlite3 da `?`, PostgreSQL drayverlarida `%s` yoki `$1`. Baza qiymatni hech qachon kod sifatida bajarmaydi va oʻsha kiritish shunchaki birorta ham oʻquvchini topmaydi. Jadval va ustun nomlari parametr bilan uzatilmaydi: ular oldindan belgilangan roʻyxatdan tanlanadi.",
      },
      {
        title: "Maʼlumotlarga kirish qatlami",
        text: 'Soʻrovlar tushunarli nomli funksiyalarga yigʻiladi — `add_errors`, `find_works` — va SQL butun kod boʻylab sochib tashlanmaydi. Shunda ularni test qilish, sxemani esa oʻzgartirish osonroq.\n\nsqlite3 dagi `with db:` muvaffaqiyatda tranzaksiyani qayd etadi, istisnoda esa bekor qiladi, `executemany` bitta buyruqni qiymatlar roʻyxati uchun bajaradi, `row_factory = sqlite3.Row` esa ustunlarga nom boʻyicha kirish imkonini beradi: `row["kind"]`.',
      },
      {
        title: "ORM",
        text: "**ORM** (SQLAlchemy, Django ORM, Prisma) kod klasslarini jadvallar bilan bogʻlaydi: `Student` obyekti — satr, `session.commit()` — qayd etish. Bu oddiy amallar va turlarni tekshirish uchun qulay, sxema migratsiyalarini esa ORM oʻzi yarata oladi.\n\nNarxi — siz koʻrmaydigan soʻrovlar. Klassik tuzoq — **N+1**: sinflar roʻyxati uchun bitta soʻrov va har bir sinf oʻquvchilari uchun yana bittadan soʻrov. SQL jurnalini yoqing, hisobotlar uchun esa `JOIN` va `GROUP BY` li soʻrovlarni oʻzingiz yozing.",
      },
    ],
    predict: {
      question: "Parametrli ikki soʻrov nimani chiqaradi?",
      explain:
        "`b' OR 'x'='x` matni ismlar bilan butunligicha solishtiriladi va birortasiga ham mos kelmaydi — 0. Ikkinchi soʻrovda ikkita parametr `IN` ichiga qoʻyilgan va `a` hamda `c` topildi — 2.",
    },
    parsons:
      "Dasturni yigʻing: jadval, `with db:` ichida parametrli qoʻshish va saqlangan bahoni oʻqish.",
    practice: [
      {
        task: "`find_works` funksiyasi ismni SQL bilan yopishtiradi. Uni `x' OR '1'='1` boʻyicha qidiruv hech narsa topmaydigan, apostrofli ism esa soʻrovni buzmaydigan qilib parametr bilan qayta yozing.",
        hint: "Soʻrovda `WHERE s.name = ?`, chaqiruv — `db.execute(query, (name,))`.",
      },
      {
        task: "`record_check(db, work_id, kinds)` ni yozing: u bitta tranzaksiyada har bir xato turiga bittadan satr qoʻshadi va ularning sonini qaytaradi. Agar birorta tur nomaʼlum boʻlsa, bu ishning birorta ham satri qolmasligi kerak.",
        hint: "`with db:` va uning ichida `db.executemany(...)`; `with` xato boʻlganda tranzaksiyani oʻzi bekor qiladi.",
      },
    ],
    mistakes: [
      "SQL ni kiritilgan maʼlumotdan f-satrlar yoki konkatenatsiya bilan yigʻish.",
      "Jadval yoki ustun nomini parametr bilan uzatishga urinish: bunday qilib boʻlmaydi, ruxsat etilgan nomlar roʻyxati kerak.",
      "Qulay ORM ortidagi N+1 soʻrovlarni sezmaslik.",
    ],
    quiz: [
      {
        q: "Nega `f\"... WHERE name = '{name}'\"` soʻrovi xavfli?",
        options: [
          "U sekin",
          "Foydalanuvchi kiritgani SQL kodining bir qismiga aylanadi: SQL-inyeksiya boʻlishi mumkin",
          "f-satrlar SQLite bilan ishlamaydi",
        ],
        why: "Kiritishdagi tirnoq soʻrovdagi matnni yopadi va undan keyin hujumchining kodi keladi.",
      },
      {
        q: "sqlite3 modulidagi `with db:` nima qiladi?",
        options: [
          "Yangi ulanish ochadi",
          "Muvaffaqiyatda tranzaksiyani qayd etadi, istisnoda esa bekor qiladi",
          "Bazani yopadi",
        ],
        why: "Ulanish tranzaksiyaning kontekst menejeri sifatida ishlaydi; uni alohida yopish kerak.",
      },
      {
        q: "ORM dagi N+1 muammosi nima?",
        options: [
          "Roʻyxat uchun bitta soʻrov va har bir element uchun yana bittadan soʻrov",
          "ORM N+1 ta jadval yaratadi",
          "id raqamlashdagi xato",
        ],
        why: "Bitta JOIN oʻrniga ilova yuzlab mayda soʻrovlar bajaradi.",
      },
    ],
    layer:
      "Agentning maʼlumotlar qatlamini `db/repo.py` moduliga yigʻing: toʻplamni tekshirishni saqlash, oʻquvchi ishlarini qidirish va oʻqituvchi hisoboti funksiyalari — faqat parametrlar va tranzaksiyalar bilan, inyeksiyaga qarshi testlar bilan.",
  },

  project: {
    title: "Oʻqituvchi agentining maʼlumotlar qatlami",
    goal: "Mahsulotning maʼlumotlar qatlamini yigʻish: cheklovli sxema, migratsiyalar, hisobotlar uchun indekslar, inyeksiyasiz soʻrovlar va tekshirilgan zaxira nusxa.",
    blocks: [
      {
        title: "Maʼlumotlar qatlamiga nimalar kiradi",
        text: "Maʼlumotlar qatlami — bitta sxema emas, balki repozitoriyda tushunarli joylari bor qismlar toʻplami: migratsiyalar `db/migrations/` da, migrator, soʻrov funksiyalari va nusxa skripti. U bilan agent oʻqituvchilarni, sinflarni, ishlar toʻplamlarini va topilgan xatolarni eslab qoladi hamda har bir oʻquvchining tarixini koʻrsatadi.\n\nHar bir qism kursning bir darsiga tayanadi: kalitlar va normallashtirish — sxemaga, indekslar — tez hisobotlarga, tranzaksiyalar — toʻplamni tekshirishni saqlashga, parametrlar — xavfsiz qidiruvga.",
      },
      {
        title: "Migrator",
        text: "Migrator `PRAGMA user_version` ni oʻqiydi, faqat yangi migratsiyalarni tartib bilan qoʻllaydi va har biridan keyin versiyani oshiradi — oʻsha tranzaksiyaning oʻzida. Qayta ishga tushirish hech narsani oʻzgartirmaydi: misolda ikkala chaqiruv ham 3 ni qaytardi, `works` jadvalida esa uchinchi migratsiyadagi ustun paydo boʻldi.\n\nAynan shu migrator ilova ishga tushganda va CI da boʻsh bazada ishga tushiriladi, shunda sxema doim qoʻlda kiritilgan tuzatishlardan emas, migratsiya fayllaridan yigʻiladi.",
      },
      {
        title: "Oʻqituvchining asosiy hisoboti",
        text: "«Sinflar va turlar boʻyicha tasdiqlangan xatolar» hisoboti toʻrtta jadvalni birlashtiradi va natijani guruhlaydi. 7A uchun eng koʻp arifmetikada xato qilinishi koʻrinadi — 2 ta tasdiqlangan xato, demak, sinfning keyingi darsini undan boshlash kerak.\n\nBu soʻrovga `errors(work_id)` va `works(student_id)` boʻyicha indekslar kerak, ilovada esa — matnni yopishtirish oʻrniga `class_name` parametri.",
      },
    ],
    predict: {
      question:
        "Migratsiyalar jami ikkita. 0, 1 va 2 versiyali bazalarga yana nechtasini qoʻllash kerak?",
      explain:
        "Migrator roʻyxatning joriy versiyadan boshlanadigan dumini oladi: 2, 1 va 0 ta migratsiya.",
    },
    practice: [
      {
        task: "`migrate(db)` ni yozing: hali qoʻllanmagan migratsiyalarni tartib bilan qoʻllang, har birini yangi `user_version` bilan birga tranzaksiyada, va versiyani qaytaring. Ikkinchi chaqiruv hech narsani oʻzgartirmasligi kerak.",
        hint: "`MIGRATIONS[version:]` kesmasi va `enumerate(..., start=version + 1)`; ichida — `BEGIN`, skript, `PRAGMA user_version` va `COMMIT` bilan `executescript`.",
      },
      {
        task: "`errors_report(db, class_name)` ni yozing: sinf uchun (xato turi, tasdiqlanganlar soni) juftliklari roʻyxati, koʻpidan kamiga qarab, — matnni yopishtirish oʻrniga parametr bilan.",
        hint: "`errors`, `works`, `students` va `classes` ni birlashtiring, `WHERE c.name = ? AND e.confirmed = 1` bilan filtrlang va `e.kind` boʻyicha guruhlang.",
      },
    ],
    mistakes: [
      "Ishchi baza sxemasini konsolda qoʻlda oʻzgartirish.",
      "Hisobotni indekslarsiz qurish va buni faqat haqiqiy maʼlumotlarda sezish.",
      "Nusxadan tiklashni tekshirmaslik.",
    ],
    quiz: [
      {
        q: "Migratorni ketma-ket ikki marta ishga tushirishdi. Ikkinchi marta nima boʻlishi kerak?",
        options: [
          "Barcha migratsiyalar qayta qoʻllanadi",
          "Hech narsa: versiya allaqachon oxirgisi",
          "Xato",
        ],
        why: "Migrator faqat raqami user_version dan katta boʻlgan migratsiyalarni qoʻllaydi.",
      },
      {
        q: "«Oʻquvchining ishlari sanalar boʻyicha» soʻroviga qaysi indeks kerak?",
        options: ["(submitted)", "(student_id, submitted)", "(score)"],
        why: "Avval oʻquvchi boʻyicha tenglik, soʻng sana boʻyicha tartib — chap prefiks.",
      },
      {
        q: "Zaxira nusxa rejasida nimani albatta tekshirish kerak?",
        options: [
          "Tiklash haqiqatan ishlashini",
          "Nusxa 1 MB dan kam ekanini",
          "Nusxa qoʻlda olinishini",
        ],
        why: "Nusxaning qiymati — faqat tiklanish imkoniyatida.",
      },
    ],
    layer:
      "Repozitoriyda maʼlumotlar qatlamini yigʻing: migratsiyalar, migrator, indekslar, testlari bor soʻrov funksiyalari va tiklashni tekshiradigan zaxira nusxa skripti. Pull request oching va unda sxema, indekslar va nusxalar rejasini tavsiflang.",
  },

  web: {
    title: "Koʻp ijarachilik: tashkilotlar maʼlumotlari bitta bazada",
    goal: "Turli maktablarning maʼlumotlarini bitta bazada birorta ham soʻrov begona satrlarni koʻrmaydigan qilib saqlash.",
    blocks: [
      {
        title: "Har bir jadvalda tashkilot ustuni",
        text: "SaaS bitta bazada koʻplab tashkilotlarga xizmat koʻrsatadi. Eng koʻp tarqalgan usul — **umumiy sxema**: har bir jadvalda `org_id` ustuni bor va har bir soʻrov tizimga kirgan foydalanuvchining tashkiloti boʻyicha filtrlaydi. Bitta maktab soʻrovlari qolganlarning maʼlumotlarini oʻqimasligi uchun indeks `org_id` dan boshlanadi: rejada `SEARCH … (org_id=?)`.\n\n`org_id` shartini unutish — bir maktab maʼlumotlarining boshqasiga sizib chiqishi. Shuning uchun filtr har bir soʻrovga qoʻlda emas, bitta joyda — maʼlumotlarga kirish qatlamida qoʻyiladi.",
      },
      {
        title: "Baza darajasidagi himoya",
        text: "PostgreSQL ijarachini oʻzi tekshira oladi: **Row Level Security**. `USING (org_id = current_setting('app.org_id')::int)` siyosati begona satrlarni har qanday soʻrovdan yashiradi, ilova esa har bir soʻrovda joriy tashkilotni bir marta belgilaydi.\n\nBoshqa modellar ham bor: har bir tashkilot uchun alohida sxema yoki alohida baza. Ular maʼlumotlarni kuchliroq ajratadi, lekin migratsiyalar va barcha mijozlar boʻyicha hisobotlarni murakkablashtiradi.",
      },
    ],
    practice: [
      {
        task: "Faqat 2-tashkilotning mavzulari va ishlar sonini mavzu boʻyicha saralab chiqaring.",
        hint: "`GROUP BY` oldidan `WHERE org_id = 2` qoʻshing.",
      },
    ],
    mistakes: [
      "Bitta soʻrovda `org_id` ni unutish — va maktabga begona ishlarni koʻrsatish.",
      "Indekslarni boshida `org_id` siz qurish: bitta maktabning soʻrovi hammaning maʼlumotlarini oʻqiydi.",
    ],
    quiz: [
      {
        q: "Koʻp ijarachili bazada `org_id` sharti yoʻq soʻrov nimasi bilan xavfli?",
        options: [
          "U boshqa tashkilotlarning maʼlumotlarini koʻrsatadi",
          "U sekinroq ishlaydi",
          "U xato qaytaradi",
        ],
        why: "Umumiy sxemada begona satrlarni faqat shu filtr ajratadi.",
      },
      {
        q: "PostgreSQL dagi Row Level Security nima qiladi?",
        options: [
          "Satrlarni shifrlaydi",
          "Har bir soʻrovda satrlarga kirish siyosatini qoʻllaydi",
          "Har bir tashkilot uchun jadval nusxasini yaratadi",
        ],
        why: "Siyosat jadvalga qilinadigan barcha soʻrovlarga shart qoʻshadi.",
      },
    ],
    layer:
      "Agentning barcha jadvallariga `org_id` ni va foydalanuvchi tashkilotini qoʻyadigan maʼlumotlar qatlami funksiyasini qoʻshing. Test yozing: bir maktab oʻqituvchisi boshqa maktab ishlarini koʻrmaydi.",
  },

  ai: {
    title: "Model chaqiruvlari jurnali va vektorli qidiruv",
    goal: "Narx va sifatni hisoblash uchun model chaqiruvlari jurnalini saqlash va pgvector da maʼno boʻyicha qidiruv qanday ishlashini tushunish.",
    blocks: [
      {
        title: "Chaqiruvlar jurnali",
        text: "Modelning har bir chaqiruvi yoziladi: toʻplam, ish, chaqiruv roli va tokenlar soni. Jurnaldan mahsulot uchun eng muhimi hisoblanadi: 10 ta ishdan iborat toʻplamga 20 ta chaqiruv ketadi — har bir ishga ikkitadan, tekshirish va tushuntirish, — va 12000 token. Shu sonlar boʻyicha obunaning tannarxi hisoblanadi va yangi prompt qimmatlashgani seziladi.\n\nJurnal keyin tuzatilmaydi va ortiqcha shaxsiy maʼlumotlarsiz saqlanadi: oʻquvchining ismi modelga kerak emas.",
      },
      {
        title: "Vektorli qidiruv",
        text: "Agent oʻqituvchiga metodik qaydlarni maʼnosi boʻyicha taklif qilishi uchun matnlar **embeddinglarga** — sonlar vektorlariga — aylantiriladi va eng yaqinlari qidiriladi. **pgvector** kengaytmasi PostgreSQL ga `vector` turini, masofa operatorlarini (`<=>` — kosinusli) va tez taxminiy qidiruv uchun HNSW indeksini qoʻshadi.\n\nVektor va matn bitta satrda saqlanadi, shuning uchun maʼno boʻyicha qidiruvni oddiy shartlar bilan birlashtirish mumkin: faqat «kasrlar» mavzusidagi yoki faqat oʻz maktabining qaydlari.",
      },
    ],
    practice: [
      {
        task: "1-toʻplam uchun bitta ishga oʻrtacha nechta chaqiruv va token toʻgʻri kelishini hisoblang; ustunlarni `calls_per_work` va `tokens_per_work` deb nomlang.",
        hint: "`count(DISTINCT work_id)` ga boʻling; kasr natija uchun `count(*)` ni `1.0` ga koʻpaytiring.",
      },
    ],
    mistakes: [
      "Har bir chaqiruvning tokenlarini yozmaslik va toʻplamni tekshirish qanchaga tushishini bilmaslik.",
      "Jurnalda oʻquvchilarning ismlari va matnlarini keraksiz saqlash.",
    ],
    quiz: [
      {
        q: "10 ta ishdan iborat toʻplamga 20 ta chaqiruv toʻgʻri kelsa, bitta ishga oʻrtacha nechta model chaqiruvi toʻgʻri keladi?",
        options: ["10", "2", "20"],
        why: "10 ta ishga 20 ta chaqiruv — har bir ishga ikkitadan.",
      },
      {
        q: "pgvector PostgreSQL ga nimani qoʻshadi?",
        options: [
          "vector turini, masofa operatorlarini va eng yaqin vektorlarni qidirish uchun indekslarni",
          "Toʻliq matnli qidiruvni",
          "Ustunlarni shifrlashni",
        ],
        why: "Eng yaqin vektorlarni qidirish — maʼno boʻyicha qidiruvning asosi.",
      },
    ],
    layer:
      "Agentga model chaqiruvlari jadvalini va «hafta davomida toʻplamga chaqiruvlar va tokenlar» hisobotini qoʻshing. Uni 10 ta ishdan iborat toʻplamga 20 ta chaqiruvlik maqsad bilan solishtiring.",
  },

  ml: {
    title: "Datasetlar va modellar versiyalari",
    goal: "Dataset versiyalarini oʻzgarmas holda saqlash va har bir model qaysi maʼlumotlarda oʻqitilganini bilish.",
    blocks: [
      {
        title: "Model oʻz maʼlumotlarini eslab qoladi",
        text: "Datasetga havolasi yoʻq modelni qayta tiklab boʻlmaydi: oʻqitishni takrorlab, sifat nega oʻzgarganini tushunib boʻlmaydi. Shuning uchun har bir modelda dataset versiyasiga tashqi kalit bor, modellarni solishtirish esa — oddiy `JOIN`: eng yaxshi aniqlikni, 0.9 ni, `steps-text` ning 1-versiyasidagi model berdi.\n\nModellar jadvaliga oʻqitish parametrlari ham, metrikalar ham yoziladi — shunda «qaysi model qaysi maʼlumotlarda yaxshiroq» hisoboti bitta soʻrov bilan quriladi.",
      },
      {
        title: "Versiyalar qayta yozilmaydi",
        text: "Yangi belgilash — eskisini tuzatish emas, yangi versiya: `(name, version)` juftligi noyob va ikkinchi 2-versiyani yozishga urinish rad etildi. Modellar havola qilib turgan ekan, eski versiyalar saqlanadi.\n\nFayllarning oʻzi obyektli omborda yoki DVC da saqlanadi, bazada esa — metamaʼlumotlar: nomi, versiyasi, satrlar soni va nazorat yigʻindisi.",
      },
    ],
    practice: [
      {
        task: "Har bir dataset uchun uning oxirgi versiyasini va undagi satrlar sonini nomlar boʻyicha alifbo tartibida chiqaring.",
        hint: "Versiyani `(SELECT max(version) FROM datasets WHERE name = d.name)` bilan solishtiring.",
      },
    ],
    mistakes: [
      "Datasetni qayta yozib, ishlayotgan model oʻqitilgan maʼlumotlarni yoʻqotish.",
      "Modellarni maʼlumotlar versiyasiga havolasiz saqlash.",
    ],
    quiz: [
      {
        q: "Modelga dataset versiyasiga tashqi kalit nima uchun kerak?",
        options: [
          "Oʻqitishni tezlashtirish uchun",
          "Oʻqitishni qayta tiklash va modellarni maʼlumotlar boʻyicha solishtirish uchun",
          "Datasetni siqish uchun",
        ],
        why: "Havola boʻlmasa, metrika qaysi maʼlumotlarda olingani nomaʼlum.",
      },
      {
        q: "Dataset belgilashi tuzatilsa, nima qilish kerak?",
        options: [
          "Yangi versiya yaratish",
          "Eski versiya satrlarini oʻzgartirish",
          "Eski modellarni oʻchirish",
        ],
        why: "Eski versiya unda oʻqitilgan modellarga kerak.",
      },
    ],
    layer:
      "Agentga datasetlar va modellar versiyalari jadvallarini va «model — maʼlumotlar versiyasi — metrika» hisobotini qoʻshing. Model havola qiladigan versiyani tuzatishni taqiqlang.",
  },

  mobile: {
    title: "Lokal SQLite va sinxronlash",
    goal: "Ilova maʼlumotlarini telefonda SQLite da saqlash va oʻzgarishlarni server bilan versiya raqamlari boʻyicha sinxronlash.",
    blocks: [
      {
        title: "Oxirgi sinxronlashdan beri oʻzgarishlar",
        text: "Dalada yurgan oʻqituvchi tarmoqsiz ishlaydi va ilova maʼlumotlarni lokal SQLite da saqlaydi. Hammasini qaytadan yuklamaslik uchun har bir satrning **versiya** raqami bor, u serverdagi har bir oʻzgarishda oshadi. Telefon olingan oxirgi versiyani eslab qoladi va faqat `WHERE version > ?` ni soʻraydi.\n\nOʻchirilgan satrlar oʻchirib tashlanmaydi, balki `deleted = 1` deb belgilanadi — aks holda telefon qaydni olib tashlash kerakligini bilmaydi.",
      },
      {
        title: "Yoʻqotishsiz birlashtirish",
        text: "Kelgan oʻzgarish bitta **UPSERT** buyrugʻi bilan qoʻllanadi: `INSERT … ON CONFLICT(id) DO UPDATE … WHERE excluded.version > notes.version`. Yangi qayd qoʻshiladi, mavjudining matni esa kelgan versiya yangiroq boʻlsagina oʻzgaradi. Misolda 1-qaydning tuzatishi qabul qilindi, eski telefondan kelgan 2-qaydning eskirgan tuzatishi esa rad etildi.\n\nBu — «oxirgi versiya yutadi» strategiyasi. Hech kimning oʻzgarishini yoʻqotib boʻlmaydigan joyda tuzatishlar tarixi saqlanadi va toʻqnashuv foydalanuvchi bilan birga hal qilinadi.",
      },
    ],
    practice: [
      {
        task: "Telefondan 6-versiya oʻzgarishlari keldi: 3-qayd yangi matn bilan tiklandi, 4-qayd esa — yangi. Ularni 3-qayd oʻchirilgan boʻlib qolmaydigan, yangisi esa qoʻshiladigan qilib qoʻllang.",
        hint: "`ON CONFLICT(id) DO UPDATE SET text = excluded.text, version = excluded.version, deleted = 0`.",
      },
    ],
    mistakes: [
      "Serverda satrlarni belgisiz oʻchirish: telefonlar ularni hech qachon olib tashlamaydi.",
      "Maʼlumotlarni raqamini tekshirmasdan eskirgan versiya bilan qayta yozish.",
    ],
    quiz: [
      {
        q: "Telefon faqat yangi oʻzgarishlarni qanday oladi?",
        options: [
          "Versiyasi olingan oxirgisidan katta boʻlgan satrlarni soʻraydi",
          "Butun bazani qaytadan yuklaydi",
          "Qaydlar matnlarini solishtiradi",
        ],
        why: "Versiya raqami serverdagi har bir oʻzgarishda oshadi.",
      },
      {
        q: "UPSERT da `WHERE excluded.version > notes.version` sharti nima uchun kerak?",
        options: [
          "Qoʻshishni tezlashtirish uchun",
          "Eskirgan oʻzgarish yangirogʻining ustidan yozmasligi uchun",
          "Eski satrlarni oʻchirish uchun",
        ],
        why: "Tekshiruvsiz eng yangi oʻzgarish emas, eng oxirida kelgani yutadi.",
      },
    ],
    layer:
      "Mobil prototipda versiyali lokal ishlar jadvalini va «N versiyadan beri oʻzgarishlar» sinxronlashini yarating. Tarmoqsiz ikki telefon bitta yozuvni tuzatadigan ssenariyni tekshiring.",
  },

  iot: {
    title: "Koʻrsatkichlarning vaqt qatorlari",
    goal: "Datchiklar koʻrsatkichlarini saqlash, ularni soatlar boʻyicha yigʻish va shovqinni oyna funksiyalari bilan tekislash.",
    blocks: [
      {
        title: "Koʻrsatkichlar jadvali va vaqt boʻyicha agregatlar",
        text: "Sinfdagi datchik har yarim soatda haroratni yuboradi. Jadval kaliti — `(device, ts)`, qurilma va vaqt, shuning uchun bitta datchikning koʻrsatkichlari yonma-yon turadi va oraliq bilan tez tanlanadi. Oʻqituvchiga xom nuqtalar emas, umumlashma kerak: `strftime('%H:00', ts)` daqiqalarni tashlab yuboradi, `GROUP BY` esa soatlik oʻrtachani hisoblaydi.\n\nXom koʻrsatkichlar vaqt oʻtishi bilan soatlik umumlashmalarga yigʻiladi va oʻchiriladi — aks holda jadval cheksiz oʻsadi.",
      },
      {
        title: "Oyna bilan tekislash",
        text: "Alohida koʻrsatkichlar shovqinli boʻladi. **Sirgʻaluvchi oʻrtacha** — bir nechta qoʻshni nuqtalar boʻyicha oʻrtacha: `avg(value) OVER (ORDER BY ts ROWS BETWEEN 1 PRECEDING AND CURRENT ROW)` joriy va oldingi koʻrsatkichni oʻrtachalaydi. Misolda 23 dan 25.5 darajaga sakrash tekislashdan keyin silliqroq koʻrinadi.\n\nKatta hajmlar uchun maxsus yechimlar bor — PostgreSQL ustidagi TimescaleDB, ClickHouse, — lekin ulardagi soʻrovlar xuddi shunday: vaqt boʻyicha oynalar va agregatlar.",
      },
    ],
    practice: [
      {
        task: "Sinfdagi harorat 25 darajadan yuqori koʻtarilgan soatlarni toping: qurilma, soat va maksimum.",
        hint: "`GROUP BY` dan keyin `HAVING max(value) > 25` qoʻshing.",
      },
    ],
    mistakes: [
      "Vaqtni turli formatdagi matn sifatida saqlash: oraliqlar va saralash ishlamay qoladi.",
      "Hisobotlarni soatlik umumlashmalar oʻrniga xom nuqtalar boʻyicha qurish.",
    ],
    quiz: [
      {
        q: "Nega koʻrsatkichlar jadvalining kaliti — `(device, ts)`?",
        options: [
          "Shunday qisqaroq",
          "Bitta qurilmaning koʻrsatkichlari yonma-yon turadi va vaqt boʻyicha tez tanlanadi",
          "Vaqtning oʻzi noyob",
        ],
        why: "Tarkibiy kalit satrlarni avval qurilma, soʻng vaqt boʻyicha tartiblaydi.",
      },
      {
        q: "`avg(value) OVER (ORDER BY ts ROWS BETWEEN 1 PRECEDING AND CURRENT ROW)` nimani hisoblaydi?",
        options: [
          "Joriy va oldingi nuqta boʻyicha sirgʻaluvchi oʻrtachani",
          "Butun jadval boʻyicha oʻrtachani",
          "Soatlik maksimumni",
        ],
        why: "Ikki qoʻshni satrdan iborat oyna sakrashlarni tekislaydi.",
      },
    ],
    layer:
      "Mahsulotga datchik koʻrsatkichlari jadvalini va «sinfdagi iqlim soatlar boʻyicha» ekranini qoʻshing. Bir haftadan eski koʻrsatkichlarni soatlik umumlashmalarga yigʻing.",
  },

  fintech: {
    title: "Provodkalar jurnali: ikki tomonlama yozuv",
    goal: "Pulni ikki tomonlama yozuv boʻyicha oʻzgarmas provodkalar jurnali bilan saqlash va har bir amal muvozanatlanganini tekshirish.",
    blocks: [
      {
        title: "Ikki tomonlama yozuv",
        text: "Balans `UPDATE` oʻzgartiradigan bitta son bilan saqlanmaydi — u **provodkalar jurnalidan** hisoblanadi. Har bir amal — kamida ikkita satr, bir hisobning debeti va boshqasining krediti, va ularning yigʻindisi nolga teng. Maktabning 25 000 ₸ lik obunasi — bu maktab hisobida +25 000 va tushum hisobida −25 000.\n\nSummalar kasr tengelarda emas, butun tiyinlarda saqlanadi: boʻlish va yaxlitlash tiyinlarni yoʻqotmasligi kerak. Hisob balansi — `sum(amount)`; misolda 3 000 ₸ qaytarilgandan keyin maktab hisobida 22 000 ₸.",
      },
      {
        title: "Tarix oʻzgarmaydi",
        text: "Provodkani tuzatib yoki oʻchirib boʻlmaydi: `BEFORE UPDATE` triggeri har qanday tuzatishni rad etadi. Xato qarama-qarshi summali yangi **storno** amali bilan tuzatiladi — shunda jurnalda xato ham, tuzatish ham koʻrinadi.\n\nMisolda 4-amal obunani bekor qildi va 1, 2 va 4-amallarning barcha satrlari yigʻindisi nolga teng. 3-amal tanlovga tushmadi: unda xato bor, unga topshiriqda qaytasiz.",
      },
    ],
    practice: [
      {
        task: "Muvozanatlanmagan amallarni toping: amal raqami va uning provodkalari yigʻindisi, agar u nolga teng boʻlmasa.",
        hint: "`GROUP BY txn` va `HAVING sum(amount) <> 0`.",
      },
    ],
    mistakes: [
      "Balansni bitta maydonda saqlab, uni jurnalsiz `UPDATE` bilan oʻzgartirish.",
      "Pulni `REAL` da saqlash: 0.1 + 0.2 yigʻindisi 0.3 ga teng emas.",
    ],
    quiz: [
      {
        q: "Bitta muvozanatlangan amal provodkalarining yigʻindisi nimaga teng?",
        options: ["Nolga", "Toʻlov summasiga", "Hisob balansiga"],
        why: "Debet va kredit moduli boʻyicha teng va ishorasi boʻyicha qarama-qarshi.",
      },
      {
        q: "Xato provodkani qanday tuzatish mumkin?",
        options: [
          "Summani UPDATE orqali oʻzgartirish",
          "Qarama-qarshi summali storno amalini qoʻshish",
          "Satrni oʻchirish",
        ],
        why: "Jurnal oʻzgarmas: tuzatish — yangi yozuv, tarix saqlanadi.",
      },
    ],
    layer:
      "Agar mahsulot toʻlov qabul qilsa, pulni provodkalar jurnali bilan yuriting: maktab obunasi, qaytarishlar, komissiyalar. Barcha amallar muvozanatlanganini har kuni tekshirishni qoʻshing.",
  },
};
