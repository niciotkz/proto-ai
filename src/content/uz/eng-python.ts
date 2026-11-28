// "Python tilida dasturlash" darslari, oʻzbekcha matn (lotin yozuvi: oʻ va gʻ — U+02BB, tutuq belgisi — U+02BC).
// Manba: ../eng-python.ts; kod: ../eng-python-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const pythonText: EngLessonTexts = {
  values: {
    title: "Qiymatlar, oʻzgaruvchilar va turlar",
    goal: "Qiymatlarni oʻzgaruvchilarda saqlash, int, float, str va bool turlarini farqlash hamda oʻquvchi yechimining bitta qadamini tekshirish.",
    blocks: [
      {
        title: "Qiymatlar va oʻzgaruvchilar",
        text: "Dastur **qiymatlar** bilan ishlaydi: sonlar, matn, rost va yolgʻon. Oʻzgaruvchi — qiymatning nomi: `total = a + b` oʻng tomonni hisoblaydi va `total` nomini natijaga bogʻlaydi. `=` belgisi matematikadagi tenglik emas, balki qiymat berishdir.\n\nHar bir qiymatning **turi** bor: `int` — butun son, `float` — kasr son, `str` — matn, `bool` — `True` yoki `False`. Turni `type()` funksiyasi koʻrsatadi. `/` boʻlish har doim `float` beradi, `//` — butun qismini, `%` — qoldiqni, `**` — darajani.",
      },
      {
        title: "Matn va f-satrlar",
        text: 'Satr (string) — qoʻshtirnoq ichidagi matn. Daftardagi `"12 + 7 = 19"` satri dastur uchun shunchaki matn: uning qismlari songa aylanmaguncha uni hisoblab boʻlmaydi. `int("19")` matnni butun songa aylantiradi, `str(19)` esa aksincha.\n\nf-satr qiymatlarni toʻgʻridan-toʻgʻri matnga qoʻyadi: `f"Javob: {written}"`, figurali qavslar ichida ifodalar ham boʻlishi mumkin. Eʼtibor bering: `"19" + "1"` satrlarni ulaydi, `int("19") + 1` esa sonlarni qoʻshadi.',
      },
      {
        title: "Taqqoslash va mantiq",
        text: "`==` taqqoslaydi, `=` qiymat beradi — ularni adashtirmang. Taqqoslash `bool` beradi: `expected == written` — `True` yoki `False`. Shartlar `and`, `or`, `not` bilan birlashtiriladi, Python esa `0 < written <= 100` kabi zanjirlarga ruxsat beradi.\n\nKasr sonlar ikkilik tizimda faqat taxminan saqlanadi, shuning uchun `0.1 + 0.2 == 0.3` — `False`. Baholar va pul uchun bu muhim: `round()` dan keyin taqqoslang yoki butun sonlarni saqlang (ballar, tiyinlar).",
      },
    ],
    predict: {
      question: "Dastur nimani chiqaradi? `x` oʻzgarganda `y` oʻzgaradimi, oʻylab koʻring.",
      explain:
        "`y = x * 2` bir marta, qiymat berilgan paytda hisoblanadi: `y` 10 ga teng boʻladi. `x` ning yangi qiymati `y` ga taʼsir qilmaydi — bu jadvaldagi formula emas, saqlangan qiymat.",
    },
    practice: [
      {
        task: "«38 − 5 = 32» qadamini tekshiring: `expected` ni hisoblang va `is_right` ga uni `written` bilan taqqoslash natijasini yozing.",
        hint: "`expected = a - b`, soʻng `==` bilan taqqoslang.",
      },
      {
        task: "Agent bitta toʻplamda necha daqiqa tejashini hisoblang (43 → 26) va aynan `Saved 17 min (40%)` koʻrinishidagi satrni chiqaring.",
        hint: "Foiz — `round(saved / before * 100)`; satrni f-satr bilan tuzing.",
      },
    ],
    mistakes: [
      "Taqqoslashda `==` oʻrniga `=`: `if written = 19` — sintaksis xatosi.",
      'Matnni songa qoʻshish: `"19" + 1` `TypeError` beradi — avval `int("19")` ni chaqiring.',
      "Kasr sonlarni toʻgʻridan-toʻgʻri taqqoslash: `0.1 + 0.2 == 0.3` yolgʻon.",
    ],
    quiz: [
      {
        q: "`7 // 2` nima beradi?",
        options: ["3", "3.5", "4"],
        why: "`//` kasr qismini tashlab yuboradi: 7 // 2 = 3, qoldiq esa 7 % 2 = 1.",
      },
      {
        q: '`print("19" + "1")` nimani chiqaradi?',
        options: ["20", "191", "TypeError xatosi"],
        why: "Ikkala qism ham satr, `+` esa ularni ulaydi.",
      },
      {
        q: "`19.0` qiymatining turi qanday?",
        options: ["int", "str", "float"],
        why: "Nuqta sonni kasr qiladi: bu `float`.",
      },
    ],
    layer:
      "Agentning README faylida «a op b = c» qadam formatini uchta misol va ularning toʻgʻri javoblari bilan tasvirlang — kod aynan shu spetsifikatsiya boʻyicha yoziladi.",
  },

  flow: {
    title: "Shartlar va sikllar",
    goal: "`if/elif/else` yordamida qaror qabul qilish hamda yechim qadamlarini `for` va `while` sikllari bilan aylanib chiqish.",
    blocks: [
      {
        title: "Shartlar",
        text: "`if` blokni faqat shart rost boʻlganda bajaradi. `elif` yuqoridagi shartlar yolgʻon boʻlganda tekshiriladi, `else` esa qolgan hamma holatni ushlaydi. Blok 4 ta boʻsh joydan iborat **chekinish** bilan belgilanadi — bu bezak emas, sintaksis.\n\nMisolda agent uchta holatni farqlaydi: toʻgʻri javob, birga xato (koʻp uchraydigan arifmetik adashish) va boshqa xatolar. Tartib muhim: Python shartlarni yuqoridan pastga tekshiradi va birinchi rost shartni bajaradi.",
      },
      {
        title: "for sikli",
        text: "`for` ketma-ketlikni aylanib chiqadi: roʻyxatni, satrni, `range()` ni. `range(len(answers))` 0, 1, 2… sonlarini beradi — ikki roʻyxatni taqqoslash uchun qulay. Python noldan sanaydi, shuning uchun oʻquvchi `i + 1` ni koʻradi.\n\nSikl «har bir qadam bilan nima qilish kerak» degan savolga javob beradi. Ikki darsdan keyin `range(len(...))` oʻrniga qulayroq `enumerate` va `zip` keladi.",
      },
      {
        title: "while, break va continue",
        text: "`while` shart rost boʻlguncha blokni takrorlaydi — qancha qadam kerakligi oldindan nomaʼlum boʻlganda foydali. `break` sikldan darhol chiqaradi: birinchi xato topilgach, qidirishni davom ettirish shart emas. `continue` joriy qadamning qolgan qismini oʻtkazib yuborib, keyingisiga oʻtadi.\n\n`while` sharti qachondir yolgʻon boʻlishiga ishonch hosil qiling: `step += 1` unutilsa, sikl hech qachon tugamaydi.",
      },
    ],
    predict: {
      question:
        "Dastur nimani chiqaradi? Siklni qogʻozda bosib chiqing: `n` ning qaysi qiymatlari yigʻindiga kiradi?",
      explain:
        "`range(1, 5)` 1, 2, 3, 4 ni beradi. Juft sonlar uchun `continue` qoʻshishni oʻtkazib yuboradi, shuning uchun faqat 1 va 3 qoʻshiladi: natija 4.",
    },
    parsons: "Xato qadamlarni sanab, ularning sonini chiqaradigan dasturni yigʻing.",
    practice: [
      {
        task: "`correct` da nechta qadam toʻgʻri yechilganini sanang.",
        hint: "`range(len(answers))` boʻyicha yuring va javoblar mos kelganda `correct += 1` qiling.",
      },
      {
        task: "`first_wrong` ga birinchi xato qadamning raqamini (1 dan boshlab) yozing va siklni `break` bilan toʻxtating.",
        hint: "Qadam raqami — `i + 1`; qiymat berilgandan soʻng darhol `break`.",
      },
    ],
    mistakes: [
      "`if` yoki `for` dan keyin chekinish yoʻq — `IndentationError`.",
      "Cheksiz `while`: shart hech qachon yolgʻon boʻlmaydi.",
      "Raqamlashni adashtirish: `range(3)` — bu 0, 1, 2, 1, 2, 3 emas.",
    ],
    quiz: [
      {
        q: "`for i in range(3)` siklining tanasi necha marta bajariladi?",
        options: ["2", "3", "4"],
        why: "`range(3)` 0, 1, 2 ni beradi — uchta qiymat.",
      },
      {
        q: "`break` nima qiladi?",
        options: [
          "Sikldan darhol chiqadi",
          "Siklning keyingi qadamiga oʻtadi",
          "Siklni qaytadan boshlaydi",
        ],
        why: "Keyingi qadamga `continue` oʻtkazadi, `break` esa siklni tugatadi.",
      },
      {
        q: "`elif` bloki qachon bajariladi?",
        options: [
          "Har doim `if` dan keyin",
          "Barcha shartlar rost boʻlganda",
          "Yuqoridagi shartlar yolgʻon, oʻz sharti esa rost boʻlganda",
        ],
        why: "Python shartlarni yuqoridan pastga tekshiradi va birinchi mos blokni bajaradi.",
      },
    ],
    layer:
      "Repozitoriydagi `check_steps.py` skripti: bitta ishning qadamlarini aylanib chiqib, har biri boʻyicha xulosa chiqaradi.",
  },

  functions: {
    title: "Funksiyalar",
    goal: "Qadamni tekshirishni parametrlari va `return` i bor funksiyaga chiqarish, koʻrinish sohasini tushunish va funksiyani docstring hamda tur izohlari bilan tavsiflash.",
    blocks: [
      {
        title: "def va return",
        text: "Funksiya — **parametrlar** qabul qilib, `return` orqali natija **qaytaradigan** dasturning nomlangan qismi. `check_step(a, op, b, written)` istalgan qadam uchun chaqiriladi — tekshiruv bir marta yoziladi.\n\n`return` funksiyani tugatadi va qiymatni chaqirgan joyga qaytaradi; `return` siz funksiya `None` qaytaradi. Shuning uchun tekshiruv chop etmasligi, balki `True` yoki `False` qaytarishi kerak: qaytarilgan qiymatni saqlash, taqqoslash va test qilish mumkin.",
      },
      {
        title: "Standart parametrlar, hujjatlar va turlar",
        text: "Parametrning standart qiymati boʻlishi mumkin: `digits: int = 0`. Argumentlar oʻrni yoki nomi boʻyicha beriladi — `percent_saved(43, 28, digits=1)` tushunarliroq oʻqiladi.\n\n`def` dan keyin darhol keladigan satr — **docstring**: uni `help()` va muharrir koʻrsatadi. `before: float` va `-> float` tur izohlarini Python bajarish paytida tekshirmaydi, lekin ular niyatni hujjatlashtiradi va muharrir hamda ishlab chiqish agentiga xatolarni topishda yordam beradi.",
      },
      {
        title: "Koʻrinish sohasi",
        text: "Funksiya ichida yaratilgan oʻzgaruvchilar **lokal**: ular faqat funksiya bajarilayotganda yashaydi. Misolda `result` `double` ichida mavjud, tashqarida esa uni ishlatish `NameError` beradi. Xatoning oxirgi satrini oʻqing: Python xato turini ham, nomni ham aytadi.\n\nYaxshi funksiya faqat oʻz parametrlariga bogʻliq boʻladi va natija qaytaradi — bunday funksiyani test qilish va qayta ishlatish oson.",
      },
    ],
    predict: {
      question:
        "`f` ning uchta chaqiruvi nimani chiqaradi? Standart qiymat va nomlangan argumentlarga eʼtibor bering.",
      explain:
        "`f(3)` → 3² = 9; `f(2, 3)` → 2³ = 8; `f(y=1, x=5)` → 5¹ = 5. Nomlangan argumentlarni istalgan tartibda berish mumkin.",
    },
    parsons: "Qadamning kutilgan natijasini hisoblaydigan funksiyani yigʻing.",
    practice: [
      {
        task: "`+`, `-`, `*` va `/` amallari uchun `check_step(a, op, b, written)` funksiyasini yozing.",
        hint: "`expected` ni `if/elif/else` tarmoqlarida hisoblang va `expected == written` ni qaytaring.",
      },
      {
        task: "`percent_saved(before, after)` funksiyasini yozing: tejalgan vaqt ulushi foizda, butun songacha yaxlitlangan.",
        hint: "`round((before - after) / before * 100)`.",
      },
    ],
    mistakes: [
      "`return` oʻrniga `print`: funksiya chop etadi, lekin `None` qaytaradi.",
      "Lokal oʻzgaruvchini funksiyadan tashqarida ishlatish — `NameError`.",
      "Funksiyani faylda eʼlon qilinishidan oldin chaqirish.",
    ],
    quiz: [
      {
        q: "`return` siz funksiya nima qaytaradi?",
        options: ["0", "Boʻsh satr", "None"],
        why: "`return` boʻlmasa, funksiya `None` qaytaradi.",
      },
      {
        q: "`def f(x, y=2): return x ** y` uchun `f(3)` nimaga teng?",
        options: ["5", "9", "6"],
        why: "`y` standart boʻyicha 2: 3 ** 2 = 9.",
      },
      {
        q: "Nega `check_step` natijani chop etmasdan qaytarishi kerak?",
        options: [
          "Natijani keyin ishlatish va test qilish mumkin",
          "print sekinroq ishlaydi",
          "return ham chop etadi",
        ],
        why: "Qaytarilgan qiymat — maʼlumot, chop etilgan matnni esa dastur ishlata olmaydi.",
      },
    ],
    layer: "`checker/check.py` dagi docstring va tur izohlari bor `check_step` funksiyasi.",
  },

  lists: {
    title: "Roʻyxatlar va kortejlar",
    goal: "Yechim qadamlarini roʻyxatda saqlash, ikki roʻyxatni `enumerate` va `zip` bilan birga aylanib chiqish hamda yangi roʻyxatlarni bir qatorda tuzish.",
    blocks: [
      {
        title: "Roʻyxatlar",
        text: "Roʻyxat qiymatlarni tartib bilan saqlaydi: `steps = [...]`. `len(steps)` — uzunlik, `steps[0]` — birinchi element, `steps[-1]` — oxirgisi, `steps[1:3]` — 1-dan 2-gacha elementlar **kesimi** (oʻng chegara kirmaydi). `append` oxiriga element qoʻshadi.\n\nRoʻyxat **oʻzgaruvchan**: uning metodlari uni joyida oʻzgartiradi. 10 ta ishdan iborat toʻplam — roʻyxat, har bir ish esa qadamlar roʻyxati.",
      },
      {
        title: "enumerate va zip",
        text: '`enumerate(seq, start=1)` «raqam, element» juftlarini beradi — endi `range(len(...))` kerak emas. `zip(a, b)` ikki roʻyxatni parallel aylanib chiqadi va mos elementlar juftlarini beradi.\n\nBirgalikda ular gap kabi oʻqiladi: «har bir raqam va (olingan, kutilgan) juft uchun». `"ok" if got == want else "error"` — shartli ifoda, satr ichidagi qisqa `if`. `in` operatori qiymat roʻyxatda bor-yoʻqligini tekshiradi.',
      },
      {
        title: "Roʻyxat generatorlari va kortejlar",
        text: "`[t for t in times if t < 45]` roʻyxat generatori mos elementlardan yangi roʻyxat tuzadi — bir qatorda va `append` siz. `sorted()` tartiblangan nusxani qaytaradi, `max()` va `min()` — chekka qiymatlarni.\n\n**Kortej** `(26, 28)` roʻyxatga oʻxshaydi, lekin uni oʻzgartirib boʻlmaydi. Kortejlar oʻzgarmasligi kerak boʻlgan maʼlumotlarga mos keladi, masalan, agent bilan vaqtni ikki marta oʻlchash juftiga.",
      },
    ],
    predict: {
      question:
        "Avval oʻylab koʻring: `b = a` roʻyxatdan nusxa oladimi yoki yoʻqmi? Dastur nimani chiqaradi?",
      explain:
        "`b = a` roʻyxatdan nusxa olmaydi, unga ikkinchi nom beradi. `b` orqali `append` aynan oʻsha roʻyxatni oʻzgartiradi, shuning uchun `a` ham endi `[1, 2, 3, 4]`. Nusxa — `a.copy()` yoki `a[:]`.",
    },
    parsons: "Birinchi xato qadamning raqamini qaytaradigan funksiyani yigʻing.",
    practice: [
      {
        task: "`first_wrong(answers, expected)` funksiyasini yozing: javoblar ilk bor farq qilgan qadamning raqami (1 dan boshlab) yoki `None`.",
        hint: "`for i, (got, want) in enumerate(zip(answers, expected), start=1)` va farq boʻlsa `return i`; sikldan keyin `return None`.",
      },
      {
        task: "`wrong_steps(answers, expected)` funksiyasini yozing: barcha xato qadamlarning raqamlari. Roʻyxat generatoridan foydalaning.",
        hint: "`[i for i, (got, want) in enumerate(...) if got != want]`.",
      },
    ],
    mistakes: [
      "`b = a` ni nusxa deb oʻylash: ikkala nom bitta roʻyxatni koʻrsatadi.",
      "Chegaradan chiqish: uch elementli roʻyxatda `steps[10]` — `IndexError`.",
      "`steps[1:3]` kesimi 3-indeksdagi elementni oʻz ichiga olmaydi.",
    ],
    quiz: [
      {
        q: "`steps[-1]` nima qaytaradi?",
        options: ["Birinchi elementni", "Oxirgi elementni", "Xato"],
        why: "Manfiy indekslar oxiridan sanaladi: -1 — oxirgisi.",
      },
      {
        q: "`b = a`, soʻng `b.append(4)`. `a` bilan nima boʻldi?",
        options: [
          "Hech narsa oʻzgarmadi",
          "Xato: roʻyxatni oʻzgartirib boʻlmaydi",
          "U ham oʻzgardi",
        ],
        why: "`a` va `b` — bitta roʻyxatning ikki nomi.",
      },
      {
        q: "`[t for t in [43, 35, 51] if t < 45]` nimaga teng?",
        options: ["[43, 35]", "[51]", "[43, 35, 51]"],
        why: "Yangi roʻyxatga faqat 45 dan kichik qiymatlar kiradi.",
      },
    ],
    layer: "`checker/check.py` dagi `first_wrong` funksiyasi: ishning birinchi xato qadami raqami.",
  },

  dicts: {
    title: "Lugʻatlar va toʻplamlar",
    goal: "Ish maʼlumotlarini lugʻatda saqlash, xatolarni turlari boʻyicha sanash va ikki sinfga umumiy mavzularni toʻplamlar yordamida topish.",
    blocks: [
      {
        title: "Lugʻatlar",
        text: 'Lugʻat **kalit → qiymat** juftlarini saqlaydi: `work["student"]` ismni qaytaradi. Kalit boʻlmasa, kvadrat qavslar `KeyError` beradi, `work.get("score", 0)` esa standart qiymatni qaytaradi. Kalitga qiymat berish yozuvni qoʻshadi yoki oʻzgartiradi.\n\n`items()` sikl uchun kalit va qiymat juftlarini beradi. Lugʻat — bitta ishning tabiiy formati (oʻquvchi, sinf, daqiqalar, javoblar), u JSON ga deyarli oʻzgarishsiz aylanadi.',
      },
      {
        title: "Sanash",
        text: "Agentning odatiy vazifasi — xatolarni turlari boʻyicha sanash. Andoza: `counts[kind] = counts.get(kind, 0) + 1` — joriy sonni (yoki 0 ni) olib, birni qoʻshamiz.\n\nStandart kutubxonada tayyor `Counter` bor: `Counter(errors).most_common(1)` eng koʻp uchraydigan turni darhol beradi. Ikkalasini ham bilish foydali: oʻz siklingiz tushunarli va moslashuvchan, `Counter` esa qisqaroq.",
      },
      {
        title: "Toʻplamlar va ichma-ich tuzilmalar",
        text: '**Toʻplam** `{...}` faqat takrorlanmas qiymatlarni tartibsiz saqlaydi. `&` — kesishma (ikki sinfga umumiy mavzular), `|` — birlashma. Toʻplamda `x in s` tekshiruvi million elementda ham bir zumda bajariladi.\n\nTuzilmalar ichma-ich joylashadi: sinflar lugʻatida har bir sinfning ishlar va xatolar soni bor oʻz lugʻati boʻladi. Maʼlumotga kalitlar zanjiri orqali yetamiz: `report["7A"]["errors"]`.',
      },
    ],
    predict: {
      question: "Dastur nimani chiqaradi? Yoʻq kalit uchun `get` nima qaytaradi?",
      explain:
        '`d.get("b", 0)` 0 beradi, unga 5 qoʻshiladi — `"b": 5` paydo boʻladi. Soʻng `"a"` 2 gacha oshadi. Lugʻat `{\'a\': 2, \'b\': 5}` koʻrinishida chiqadi.',
    },
    parsons: "Har bir turdagi xatolarni sanaydigan funksiyani yigʻing.",
    practice: [
      {
        task: "`count_kinds(kinds)` funksiyasini yozing: «xato turi → necha marta uchraydi» lugʻati.",
        hint: "Boʻsh lugʻatdan boshlang va `counts.get(kind, 0) + 1` dan foydalaning.",
      },
      {
        task: "`top_kind(kinds)` funksiyasini yozing: eng koʻp uchraydigan xato turi.",
        hint: "Avval sanang, soʻng `max(counts, key=counts.get)` — qiymati eng katta kalit.",
      },
    ],
    mistakes: [
      'Yoʻq kalitga `work["score"]` orqali murojaat — `KeyError`; `get` dan foydalaning.',
      "Lugʻatni aylanib chiqish paytida uni oʻzgartirish — `RuntimeError`.",
      "Toʻplamdan tartib kutish: unda tartib yoʻq.",
    ],
    quiz: [
      {
        q: '`"score"` kaliti boʻlmasa, `work.get("score", 0)` nima qaytaradi?',
        options: ["KeyError", "0", "None"],
        why: "Kalit boʻlmasa, `get` ikkinchi argumentini qaytaradi.",
      },
      {
        q: "Toʻplam nimani saqlaydi?",
        options: [
          "Qiymatlarni tartib bilan, takrorlar bilan",
          "Kalit va qiymat juftlarini",
          "Faqat takrorlanmas qiymatlarni, tartibsiz",
        ],
        why: "Toʻplamda takrorlar yoʻqoladi, tartib esa kafolatlanmaydi.",
      },
      {
        q: "`d` lugʻatining kaliti va qiymatini siklda qanday olish mumkin?",
        options: ["`for k in d.values()`", "`for k, v in d.items()`", "`for k, v in d`"],
        why: "`items()` (kalit, qiymat) juftlarini beradi.",
      },
    ],
    layer: "`count_kinds` funksiyasi va ishlar toʻplami boʻyicha «xato turlari» hisoboti.",
  },

  strings: {
    title: "Satrlar va matnni tahlil qilish",
    goal: "«12 + 7 = 19» qadam satrini sonlar va amalga ajratish, boʻsh joylar va tipografik belgilarni hisobga olish.",
    blocks: [
      {
        title: "Satr metodlari",
        text: "Satrlar oʻzgarmas: ularning metodlari **yangi** satr qaytaradi. `strip()` chetlardagi boʻsh joylarni olib tashlaydi, `split(\"=\")` satrni ajratgich boʻyicha kesib, qismlar roʻyxatini beradi, `join` roʻyxatni ajratgich bilan ulaydi.\n\n`repr()` satrni qoʻshtirnoq va boʻsh joylari bilan koʻrsatadi — `'12 + 7 '` satrining oʻng tomonida ortiqcha boʻsh joy borligi koʻrinadi. Bu kiritishni tahlil qilishdagi koʻp uchraydigan xato manbai.",
      },
      {
        title: "Qadamni tahlil qilish",
        text: "`parse_step` funksiyasi oʻquvchi satrini maʼlumotga aylantiradi. Avval `=` boʻyicha kesib, ifoda va javobni olamiz. Soʻng argumentsiz `split()` ifodani istalgan boʻsh joylar boʻyicha kesadi — ular qancha boʻlmasin. `a, op, b = ...` koʻrinishidagi ochib berish uchta qismga birdaniga qiymat beradi.\n\nOxirida `int()` matnni sonlarga aylantiradi. Funksiya toʻrtta qiymatdan iborat **kortej** qaytaradi — uni `check_step` ga uzatish qulay.",
      },
      {
        title: "Belgilar va formatlash",
        text: "Oʻqituvchi matnni Word dan qoʻyadi, u yerda `-` oʻrnida tipografik minus `−`, `*` oʻrnida esa `×` belgisi turadi. Python uchun bular turli belgilar, shuning uchun tahlildan oldin matn `replace` bilan **normallashtiriladi**.\n\nf-satrlar tekislay oladi: `{name:<8}` — 8 belgida chapga, `{n:>3}` — 3 belgida oʻngga. Hisobotlarning tekis jadvallari shunday tuziladi.",
      },
    ],
    predict: {
      question: '`split(",")` nechta qism beradi va uchinchi qism qanday?',
      explain:
        "Yonma-yon turgan ikki vergul orasida boʻsh satr bor, shuning uchun qismlar toʻrtta: `['a', 'b', '', 'c']`, va `parts[2] == \"\"` — `True`.",
    },
    parsons: "Tipografik minusni ham qabul qiladigan qadamni tahlil qilish funksiyasini yigʻing.",
    practice: [
      {
        task: '`parse_step(text)` funksiyasini yozing: `"12 + 7 = 19"` → `(12, "+", 7, 19)`. Ortiqcha boʻsh joylar va `−`, `×` belgilarini hisobga oling.',
        hint: 'Avval `−` va `×` uchun `replace`, soʻng `split("=")`, ifodaga `split()` va `int()`.',
      },
      {
        task: "`format_row(student, errors)` funksiyasini yozing: ism 8 belgida chapga, son 3 belgida oʻngga tekislanadi.",
        hint: '`f"{student:<8}{errors:>3}"`.',
      },
    ],
    mistakes: [
      "`strip()` satrni joyida oʻzgartiradi deb kutish: natijani oʻzgaruvchiga berish kerak.",
      '`split()` oʻrniga `split(" ")`: qoʻsh boʻsh joylar boʻsh qismlar beradi.',
      '`−` va `×` ni normallashtirmaslik: `int("−5")` xato beradi.',
    ],
    quiz: [
      {
        q: '`" 19 ".strip()` nima qaytaradi?',
        options: ["' 19 '", "'19'", "19 sonini"],
        why: "`strip` chetlardagi boʻsh joylarni olib tashlaydi va satr qaytaradi.",
      },
      {
        q: '`"12 + 7".split()` nima qaytaradi?',
        options: ["['12', '+', '7']", "['12 + 7']", "['12', '7']"],
        why: "Argumentsiz `split()` boʻsh joylar boʻyicha kesadi.",
      },
      {
        q: 'Nega `"−" == "-"` — `False`?',
        options: [
          "Python dagi xato",
          "Boʻsh joylar xalaqit beradi",
          "Bular turli Unicode belgilari",
        ],
        why: "Tipografik minus U+2212 va defis-minus U+002D — turli belgilar.",
      },
    ],
    layer:
      "`checker/parse.py` dagi `parse_step` funksiyasi: belgilarni normallashtirib, qadamni tahlil qilish.",
  },

  classes: {
    title: "Klasslar va dataclass",
    goal: "Qadam va ishni maʼlumotlari va metodlari bor obyektlar sifatida tavsiflash hamda `@dataclass` yordamida shablon koddan qutulish.",
    blocks: [
      {
        title: "Klass va obyekt",
        text: "Klass obyektda qanday maʼlumotlar borligini va u nima qila olishini tavsiflaydi. `__init__` obyekt yaratilganda chaqiriladi va maʼlumotlarni `self` orqali **atributlarga** saqlaydi. `self` — metod chaqirilgan obyektning oʻzi.\n\n`expected()` va `is_right()` metodlari qadam atributlari bilan ishlaydi. Toʻrtta alohida oʻzgaruvchi oʻrniga endi oʻzini oʻzi tekshira oladigan bitta `Step` obyekti bor.",
      },
      {
        title: "dataclass",
        text: "«Maʼlumot konteyneri» boʻlgan klasslar uchun `@dataclass` bor: maydonlarni turlari bilan sanab oʻtasiz, `__init__`, tushunarli `__repr__` va `__eq__` taqqoslashini esa Python oʻzi yozadi.\n\nRoʻyxat koʻrinishidagi standart qiymat uchun `field(default_factory=list)` kerak: `= []` boʻlsa, barcha obyektlar **bitta** roʻyxatni boʻlishardi. Dataclass larda `==` maydonlarni taqqoslaydi — maʼlumotlari bir xil ikki ish teng.",
      },
      {
        title: "Xususiyatlar va tuzilmani tanlash",
        text: "`@property` metodni atributga oʻxshatadi: `r.share` har murojaatda qavslarsiz hisoblanadi. Shuning uchun hisobot har doim xatolarning joriy ulushini koʻrsatadi.\n\nQachon klass, qachon lugʻat? Lugʻat — JSON dan kelgan «boricha» maʼlumotlar uchun. Klass — maʼlumotlarning xatti-harakati boʻlganda (qadamni tekshirish, birinchi xatoni topish) va muharrir hamda testlar uning tuzilmasini bilishi kerak boʻlganda.",
      },
    ],
    predict: {
      question: "Dastur nimani chiqaradi? Dataclass obyektlarni qanday taqqoslaydi va chop etadi?",
      explain:
        "`P` da standart qiymati 0 boʻlgan `y` maydoni bor, shuning uchun `P(1)` va `P(1, 0)` teng. Chop etishda klass nomi va maydonlar koʻrinadi: `P(x=2, y=3)`.",
    },
    parsons: "`total()` metodi bor `Step` dataclass ini yigʻing.",
    practice: [
      {
        task: "`+`, `-` va `*` uchun `is_right()` metodi bor `Step(a, op, b, written)` dataclass ini tavsiflang.",
        hint: "`@dataclass` ostida turlari bilan maydonlar; metod kutilgan qiymatni `written` bilan taqqoslash natijasini qaytaradi.",
      },
      {
        task: "`first_wrong()` metodi bor `Work(student, steps)` dataclass ini tavsiflang: birinchi xato qadam raqami yoki `None`.",
        hint: "`enumerate(self.steps, start=1)` boʻyicha yuring va `step.is_right()` ni chaqiring.",
      },
    ],
    mistakes: [
      "Metod parametrlarida yoki atributga murojaatda `self` yoʻq.",
      "Dataclass da standart qiymat sifatida `= []`: `field(default_factory=list)` dan foydalaning.",
      "Xususiyatni qavslar bilan chaqirish: `r.share` oʻrniga `r.share()`.",
    ],
    quiz: [
      {
        q: "Metoddagi `self` nima?",
        options: ["Klassning oʻzi", "Metod chaqirilgan obyekt", "Global oʻzgaruvchi"],
        why: "`self` — aniq obyekt: `step.is_right()` `step` ni `self` sifatida uzatadi.",
      },
      {
        q: "`@dataclass` nimani yaratadi?",
        options: [
          "`__init__`, `__repr__` va `__eq__`",
          "Maʼlumotlar bazasi jadvalini",
          "API serverini",
        ],
        why: "Dataclass konstruktor, chop etish va taqqoslashning shablon kodidan qutqaradi.",
      },
      {
        q: "`field(default_factory=list)` nima uchun kerak?",
        options: [
          "Roʻyxat tartiblanishi uchun",
          "Tezroq ishlashi uchun",
          "Har bir obyektga oʻz roʻyxati boʻlishi uchun",
        ],
        why: "Aks holda barcha obyektlar bitta standart roʻyxatni boʻlishadi.",
      },
    ],
    layer: "Tekshirish kodida kortejlar va lugʻatlar oʻrniga `Step` va `Work` dataclass lari.",
  },

  modules: {
    title: "Modullar, paketlar va muhit",
    goal: "Standart kutubxonadan foydalanish, agent kodini modullar paketiga ajratish va uning bogʻliqliklarini virtual muhitda saqlash.",
    blocks: [
      {
        title: "import va standart kutubxona",
        text: "Modul — `import` orqali ulanadigan kod fayli. Python da katta **standart kutubxona** bor: `statistics` oʻrtacha va medianani hisoblaydi, `math` — matematik funksiyalar, `datetime` — sanalar bilan ishlash.\n\nImportning uch shakli: `import math` (`math.ceil` koʻrinishida ishlatiladi), `from datetime import date` (nom toʻgʻridan-toʻgʻri) va `import math as m` (qisqa taxallus). Oʻzingiz yozishdan oldin standart kutubxonada tayyor yechim bor-yoʻqligini tekshiring.",
      },
      {
        title: "Agent paketi",
        text: 'Kod oʻsganda u modullarga, modullar esa **paketga** ajratiladi: `__init__.py` bor papka. `parse.py` qadamlarni tahlil qiladi, `check.py` ularni tekshiradi va tahlilni import qiladi: `from checker.parse import parse_step`. Testlar alohida, `tests/` ichida turadi.\n\nModulga faqat toʻgʻridan-toʻgʻri ishga tushirilganda kerak boʻlgan kod `if __name__ == "__main__":` ostiga yoziladi — import paytida u bajarilmaydi. Paketning `__main__.py` fayli `python -m checker` bilan ishga tushadi.',
      },
      {
        title: "Virtual muhit va bogʻliqliklar",
        text: "Har bir loyihaning oʻz kutubxona versiyalari bor. **Virtual muhit** `.venv` — Python va loyiha paketlari joylashgan alohida papka, shuning uchun loyihalar bir-biriga xalaqit bermaydi. `pip install` paketni faol muhitga oʻrnatadi.\n\n`pip freeze > requirements.txt` aniq versiyalarni yozib qoʻyadi: shunda kursdoshingiz, CI va server `pip install -r requirements.txt` bilan aynan shuni oʻrnatadi. `.venv` papkasi Git ga qoʻshilmaydi.",
      },
    ],
    predict: {
      question: "Dastur nimani chiqaradi? `floor` va `round` ning farqi nimada?",
      explain: "`floor(2.9)` pastga yaxlitlaydi — 2. `mean([1, 2, 3, 4])` = 10 / 4 = 2.5.",
    },
    practice: [
      {
        task: "`summary(times)` funksiyasini yozing: oʻrtacha qiymat (bir xonagacha yaxlitlangan), mediana va eng katta qiymat bor lugʻat.",
        hint: "`statistics.mean`, `statistics.median`, `max`; oʻrtachani `round(..., 1)` ichiga oling.",
      },
      {
        task: "`days_until(start, end)` funksiyasini yozing: bir sanadan ikkinchisigacha necha kun bor.",
        hint: "Ikki `date` ayirmasi — `timedelta`, uning `.days` atributi bor.",
      },
    ],
    mistakes: [
      "Oʻz faylingizni `statistics.py` yoki `json.py` deb nomlash: u standart kutubxona modulini yashiradi.",
      "Paketlarni faol muhitsiz oʻrnatish — ular umumiy Python ga tushadi.",
      "`.venv` ni Git ga qoʻshish.",
    ],
    quiz: [
      {
        q: "Virtual muhit nima uchun kerak?",
        options: [
          "Har bir loyihaga oʻz paket versiyalari uchun",
          "Python ni tezlashtirish uchun",
          "Bu bulutli server",
        ],
        why: "Muhit loyihalarning bogʻliqliklarini bir-biridan ajratadi.",
      },
      {
        q: '`if __name__ == "__main__":` ostidagi kod qachon bajariladi?',
        options: [
          "Har doim, import paytida ham",
          "Faqat fayl toʻgʻridan-toʻgʻri ishga tushirilganda",
          "Hech qachon",
        ],
        why: 'Import paytida `__name__` — `"__main__"` emas, modul nomi.',
      },
      {
        q: "Loyihaning bogʻliqliklari qayerda yoziladi?",
        options: [
          "Koddagi izohlarda",
          "Faqat README da",
          "`requirements.txt` yoki `pyproject.toml` da",
        ],
        why: "Shunda istalgan kishi muhitni bitta buyruq bilan qayta yarata oladi.",
      },
    ],
    layer:
      "Repozitoriydagi `parse.py` va `check.py` bor `checker/` paketi, virtual muhit va `requirements.txt`.",
  },

  files: {
    title: "Fayllar va JSON",
    goal: "Fayllarni oʻqish va yozish, ishlar toʻplami va hisobotni JSON va CSV formatida saqlash.",
    blocks: [
      {
        title: "Fayllarni oʻqish va yozish",
        text: '`open(path, "w")` faylni yozish uchun, `"r"` (standart) — oʻqish uchun, `"a"` — oxiriga qoʻshish uchun ochadi. `with` konstruksiyasi ichida xato boʻlsa ham faylni oʻzi yopadi.\n\nHar doim `encoding="utf-8"` ni koʻrsating: aks holda boshqa tizimda qozoq va rus harflari notoʻgʻri oʻqilishi mumkin. Fayl `for line in f` bilan qatorma-qator oʻqiladi; qatorlar oxirida `\\n` bilan keladi, shuning uchun ular `strip()` bilan tozalanadi. Bu darsda fayllar brauzer xotirasida yaratiladi va sahifa yangilanganda yoʻqoladi.',
      },
      {
        title: "JSON",
        text: "JSON — maʼlumot almashishning umumiy tili: uni brauzer ham, server ham, mobil ilova ham, model ham tushunadi. `json.dumps` lugʻat va roʻyxatlarni matnga aylantiradi, `json.loads` — teskarisini; fayllar uchun `json.dump` va `json.load` bor.\n\n`ensure_ascii=False` harflarni `\\u04d8` kabi kodlar oʻrniga boricha qoldiradi, `indent=2` esa matnni oʻqishga qulay qiladi. JSON dagi `null` `None` ga, `true` esa `True` ga aylanadi.",
      },
      {
        title: "pathlib va CSV",
        text: "`pathlib.Path` fayl yoʻllari bilan ishlashni osonlashtiradi: `read_text`, `write_text`, `exists`, `suffix`. CSV — Excel ochadigan matnli fayldagi jadval. Maʼlumotlarda vergul boʻlsa, `csv.writer` qoʻshtirnoqlarni oʻzi qoʻyadi.\n\nOʻquv ishlari boʻyicha direktor oʻrinbosari uchun CSV hisobot qulay: uni dasturchisiz ochish, tartiblash va chop etish mumkin.",
      },
    ],
    predict: {
      question: "JSON tahlil qilinganda `null` va massiv nimaga aylanadi?",
      explain: "`null` `None` ga, massiv esa ikki elementli roʻyxatga aylanadi: `None 2` chiqadi.",
    },
    parsons: "Hisobotni JSON ga saqlab, uni qayta oʻqiydigan dasturni yigʻing.",
    practice: [
      {
        task: "`save_report(path, report)` va `load_report(path)` funksiyalarini yozing: lugʻatni JSON faylga yozish va qayta oʻqish.",
        hint: '`with open(path, "w", encoding="utf-8") as f: json.dump(report, f)`, oʻqish uchun esa — `json.load(f)`.',
      },
      {
        task: "`count_lines(path)` funksiyasini yozing: faylda nechta boʻsh boʻlmagan qator bor.",
        hint: "`sum(1 for line in f if line.strip())`.",
      },
    ],
    mistakes: [
      "Faylni `with` siz ochib, yopishni unutish: maʼlumotlar yozilmay qolishi mumkin.",
      '`encoding="utf-8"` ni koʻrsatmaslik — boshqa kompyuterda harflar tushunarsiz belgilarga aylanadi.',
      "`json.dump` (faylga) va `json.dumps` (satrga) ni adashtirish.",
    ],
    quiz: [
      {
        q: "Nega `with open(...)` deb yoziladi?",
        options: ["Fayl avtomatik yopiladi", "Bu tezroq", "U papka yaratadi"],
        why: "`with` blok ichida xato boʻlsa ham faylni yopadi.",
      },
      {
        q: "`json.dumps(data)` nima qaytaradi?",
        options: ["Lugʻat", "Fayl", "Satr"],
        why: "`dumps` — «dump to string»: JSON matni.",
      },
      {
        q: '`encoding="utf-8"` nima uchun kerak?',
        options: [
          "Faylni siqish uchun",
          "Harflar istalgan tizimda toʻgʻri oʻqilishi uchun",
          "Sonlar uchun zarur",
        ],
        why: "Standart kodlash tizimga bogʻliq, UTF-8 esa hamma joyda bir xil.",
      },
    ],
    layer: "`checker` paketida toʻplamni `works.json` dan yuklash va `report.json` ni yozish.",
  },

  http: {
    title: "HTTP va API",
    goal: "HTTP soʻrovi va javobini tushunish, JSON yuborish va olish, kalitlarni koddan tashqarida saqlash va servis javobini tekshirish.",
    blocks: [
      {
        title: "Soʻrov va javob",
        text: "HTTP — dasturlarning tarmoq orqali muloqot tili. Mijoz **soʻrov** yuboradi (`GET` — olish, `POST` — maʼlumot yuborish), server esa holat kodi va tanasi bor **javob** qaytaradi. `200` — muvaffaqiyat, `4xx` — mijoz xatosi (`404` topilmadi, `401` ruxsat yoʻq), `5xx` — server xatosi.\n\n`requests` kutubxonasi soʻrovni bir qatorda bajaradi. Har doim `timeout` qoʻying, aks holda qotib qolgan server dasturingizni ham qotiradi. Brauzerdagi Python da tarmoq yoʻq, shuning uchun bunday misollarni oʻz kompyuteringizda ishga tushiring.",
      },
      {
        title: "JSON yuborish va kalitlar",
        text: "`requests.post(url, json=payload)` lugʻatni JSON sifatida yuboradi. Kirish kaliti `Authorization` sarlavhasida (header) uzatiladi va koddan emas, **muhit oʻzgaruvchisidan** `os.environ[...]` olinadi: kod Git ga tushadi va kalitni hamma koʻradi.\n\n`raise_for_status()` 4xx va 5xx javoblarini istisnoga aylantiradi, shuning uchun xato sezilmay qolmaydi. Oʻqituvchi agenti toʻplamni tekshirishga aynan shu yoʻl bilan yuboradi.",
      },
      {
        title: "Javobni tekshiring",
        text: "Tashqi servis javobi — tekshirilmagan maʼlumot. Maydondan foydalanishdan oldin u mavjudligiga va turi toʻgʻriligiga ishonch hosil qiling: `isinstance(value, int)`. Aks holda kod keyinroq yiqilishini kutmasdan, tushunarli xato bilan toʻxtating.\n\nTil modelining javobi ham shunday tahlil qilinadi: u notoʻgʻri format qaytarishi mumkin, dastur esa buni sezishi kerak.",
      },
    ],
    predict: {
      question: "Sikl 200, 401 va 500 kodlari uchun nimani chiqaradi?",
      explain:
        '`get` lugʻatdan tavsifni qaytaradi yoki kod yoʻq boʻlsa `"?"` ni qaytaradi — 401 esa lugʻatda yoʻq.',
    },
    practice: [
      {
        task: "`build_payload(steps)` funksiyasini yozing: qadamlar roʻyxati va ularning soni bor soʻrov tanasi.",
        hint: '`{"steps": steps, "count": len(steps)}` lugʻatini qaytaring.',
      },
      {
        task: "`read_answer(text)` funksiyasini yozing: JSON ni tahlil qilib, `first_wrong` ni qaytaring; maydon boʻlmasa yoki `int` boʻlmasa — `ValueError`.",
        hint: '`data.get("first_wrong")`, `isinstance(value, int)` bilan tekshirish, aks holda `raise ValueError(...)`.',
      },
    ],
    mistakes: [
      "API kaliti toʻgʻridan-toʻgʻri kodda — u repozitoriy bilan birga sizib chiqadi.",
      "`timeout` siz soʻrov — dastur abadiy qotib qolishi mumkin.",
      "Javob maydonidan tekshirmasdan foydalanish — kutilmagan joyda `KeyError`.",
    ],
    quiz: [
      {
        q: "404 javob kodi nimani bildiradi?",
        options: ["Resurs topilmadi", "Hammasi yaxshi", "Server xatosi"],
        why: "4xx — mijoz xatolari; 404 — bunday manzil yoki resurs yoʻq.",
      },
      {
        q: "API kalitini qayerda saqlash kerak?",
        options: ["Kodda — qulay", "README da", "Muhit oʻzgaruvchisida"],
        why: "Kod Git ga tushadi, muhit oʻzgaruvchisi esa mashinada qoladi.",
      },
      {
        q: "Soʻrovdagi `timeout=10` nima uchun kerak?",
        options: [
          "Soʻrovni 10 marta takrorlash uchun",
          "Dastur abadiy kutib qolmasligi uchun",
          "Serverni tezlashtirish uchun",
        ],
        why: "Timeout boʻlmasa, qotib qolgan server dasturni ham qotiradi.",
      },
    ],
    layer:
      "`llm.py` moduli: kaliti muhit oʻzgaruvchisidan olinadigan modelga soʻrov va javobni tekshirish.",
  },

  errors: {
    title: "Istisnolar",
    goal: "Xato traceback ini oʻqish, kutilgan istisnolarni ushlash va notoʻgʻri maʼlumotlar haqida oʻz istisnolaringiz bilan xabar berish.",
    blocks: [
      {
        title: "Traceback",
        text: 'Biror narsa notoʻgʻri ketganda Python **istisno** (exception) koʻtaradi va traceback chiqaradi. Uni **pastdan** oʻqing: oxirgi qator turini (`ValueError`) va sababini aytadi, yuqoridagi qatorlar esa u qayerda sodir boʻlganini koʻrsatadi.\n\nMisol ataylab yiqiladi: `int("nineteen")` soʻzni songa aylantira olmaydi. Uni ishga tushiring va chiqishdan qator raqami va xabarni toping.',
      },
      {
        title: "try va except",
        text: "`try` yiqilishi mumkin boʻlgan kodni oʻraydi, `except ValueError` esa **aniq** istisnoni ushlaydi. `else` xato boʻlmasa bajariladi, `finally` — har doim.\n\nFaqat kutayotgan va qayta ishlay oladigan narsangizni ushlang. Yalangʻoch `except:` barcha xatolarni, jumladan koddagi imlo xatolarini ham yashiradi, bunday dasturni tuzatish esa juda qiyin.",
      },
      {
        title: "raise va oʻz istisnolaringiz",
        text: "`raise` xato haqida oʻzingiz xabar berishga imkon beradi. Oʻz `StepFormatError(ValueError)` klassingiz muammoni aniq nomlaydi, `ValueError` dan meros olish esa uni umumiy qiymat xatosi sifatida ham ushlash imkonini beradi.\n\nAgentda oʻqib boʻlmaydigan qadam butun toʻplamni tekshirishni toʻxtatmasligi kerak: u «oʻqituvchi koʻrishi kerak» belgisi bilan oʻtkazib yuboriladi, qolgan ishlar esa tekshirilaveradi.",
      },
    ],
    predict: {
      question: "Dastur nimani chiqaradi? Xato ushlangan boʻlsa, `finally` bajariladimi?",
      explain:
        "Roʻyxatda 5-indeks yoʻq → `IndexError`, `except` `x = 0` qiladi, soʻng `finally` har doim 1 qoʻshadi: 1 chiqadi.",
    },
    parsons: "Nolga boʻlganda `None` qaytaradigan xavfsiz boʻlish funksiyasini yigʻing.",
    practice: [
      {
        task: "`safe_parse(text)` funksiyasini yozing: kortejga ajratilgan qadam yoki qadamni oʻqib boʻlmasa `None`.",
        hint: "Tahlilni `try` ichiga oling va `except ValueError` da `None` qaytaring.",
      },
      {
        task: "`parse_strict(text)` funksiyasini yozing: qadamni tahlil qilish kabi, lekin matnda `=` boʻlmasa — xabarida matn bor `ValueError`.",
        hint: '`"=" not in text` ni tekshiring va `raise ValueError(f"...{text!r}")` ni chaqiring.',
      },
    ],
    mistakes: [
      "Yalangʻoch `except:` haqiqiy xatolarni yashiradi.",
      "Traceback ni yuqoridan oʻqib, oxirgi qatordagi mohiyatga yetib bormaslik.",
      "Chaqiruvchiga sababni bilish kerak boʻlgan joyda jimgina `None` qaytarish.",
    ],
    quiz: [
      {
        q: "`finally` bloki qachon bajariladi?",
        options: ["Har doim", "Faqat xato boʻlganda", "Faqat xato boʻlmaganda"],
        why: "`finally` — tozalash uchun: yopish, saqlash, boʻshatish.",
      },
      {
        q: "Nega hamma joyda `except Exception: pass` yozish yomon gʻoya?",
        options: [
          "Bu sekinroq",
          "Python buni taqiqlaydi",
          "Xatolar yashiriladi va nosozlikni topib boʻlmaydi",
        ],
        why: "Dastur notoʻgʻri maʼlumotlar bilan ishlashda davom etadi, muammo manbai esa yoʻqoladi.",
      },
      {
        q: '`int("x")` qanday istisno koʻtaradi?',
        options: ["TypeError", "ValueError", "KeyError"],
        why: "Argument turi toʻgʻri (satr), lekin qiymati notoʻgʻri.",
      },
    ],
    layer:
      "Oʻqib boʻlmaydigan qadamlar tekshiruvni toʻxtatmaydi: `StepFormatError` va hisobotdagi «oʻqituvchi koʻrishi kerak» belgisi.",
  },

  tests: {
    title: "pytest testlari",
    goal: "Agent funksiyalariga testlar yozish, ularni pytest bilan ishga tushirish va ular yordamida ishlab chiqish agenti yozgan kodni tekshirish.",
    blocks: [
      {
        title: "assert va test funksiyalari",
        text: "`assert shart` shart rost boʻlsa jimgina oʻtadi, yolgʻon boʻlsa `AssertionError` koʻtaradi. Test — `test_...` deb nomlangan funksiya: u kodni maʼlum kirish bilan chaqiradi va natijani tekshiradi.\n\nYaxshi test toʻgʻri holatni ham, xato holatni ham tekshiradi: har doim `True` qaytaradigan funksiya faqat birinchisidan oʻtardi.",
      },
      {
        title: "pytest",
        text: "pytest `test_*.py` fayllari va `test_*` funksiyalarini oʻzi topadi: `pytest -q` hammasini ishga tushiradi va nima yiqilganini va nima uchunligini koʻrsatadi. `@pytest.mark.parametrize` bitta testni koʻp kirishlarda ishga tushiradi — jadvalning har bir qatori alohida tekshiruvga aylanadi.\n\nBrauzerda loyiha fayllari yoʻq, shuning uchun bu misolni agent repozitoriysida ishga tushiring.",
      },
      {
        title: "Testlar spetsifikatsiya sifatida",
        text: "Testni koddan **oldin** yozish mumkin: avval «kirish → kutilgan javob» jadvali, soʻng undan oʻtadigan funksiya. Bu vazifani soʻzlardan koʻra aniqroq ifodalaydi.\n\nBu — ishlab chiqish agenti bilan ishlashning asosiy vositasi: u kod notoʻgʻri boʻlsa ham ishonch bilan yozadi. Sizning testlaringiz — uning kodi mahsulotga tushishidan oldin oʻtishi kerak boʻlgan chegara.",
      },
    ],
    predict: {
      question: "Funksiyada xato bor. Ikki tekshiruv va `all()` nimani koʻrsatadi?",
      explain:
        "`add(2, 2)` 4 emas, 0 qaytaradi — `False`; `add(3, 0)` tasodifan toʻgʻri — `True`. Bitta yolgʻon boʻlsa ham `all` `False` beradi. Bitta omadli holat hech narsani isbotlamaydi.",
    },
    practice: [
      {
        task: "Tekshiruvlar yiqilmoqda: `percent_saved` da xato bor. Uni toping va tuzating.",
        hint: "Tejalgani — «oldin» minus «keyin».",
      },
      {
        task: "`test_parse_step()` ni kamida uchta `assert` qatori bilan toʻldiring: oddiy qadam, ortiqcha boʻsh joylar, «−» belgisi.",
        hint: '`assert parse_step("12 + 7 = 19") == (12, "+", 7, 19)` va yana ikkita tekshiruv.',
      },
    ],
    mistakes: [
      "Har doim oʻtadigan test: xato holat tekshirilmaydi.",
      "Kutilgan qiymatni toʻgʻri javobga emas, kod qaytargan natijaga moslashtirish.",
      "Boʻsh va gʻalati kirishlarsiz faqat «baxtli yoʻl» ni tekshirish.",
    ],
    quiz: [
      {
        q: "Test qachon foydali?",
        options: ["Haqiqiy xatoda yiqila olsa", "Har doim oʻtsa", "Uzun boʻlsa"],
        why: "Yiqila olmaydigan test hech narsani tekshirmaydi.",
      },
      {
        q: "`@pytest.mark.parametrize` nima qiladi?",
        options: [
          "Testlarni tezlashtiradi",
          "Bitta testni koʻp kirishlarda ishga tushiradi",
          "Testni oʻtkazib yuboradi",
        ],
        why: "Har bir parametrlar toʻplami — testning alohida ishga tushirilishi.",
      },
      {
        q: "Nega ishlab chiqish agenti yozgan kodni test qilish kerak?",
        options: [
          "Faqat baho uchun",
          "Agent xato qilmaydi",
          "Agent ishonch bilan xato qilishi mumkin, testlar esa buni ushlaydi",
        ],
        why: "Ishonchli koʻrinadigan kod uning toʻgʻriligiga dalil emas.",
      },
    ],
    layer:
      "`parse_step`, `check_step` va `first_wrong` testlari bor `tests/` papkasi; `pytest -q` bilan hammasi oʻtadi.",
  },

  project: {
    title: "Loyiha: toʻplamni tekshirish moduli",
    goal: "Fan qatlamini — ishlar toʻplamini tekshiradigan `checker` paketini — testlari, README va pull request bilan yigʻish.",
    blocks: [
      {
        title: "Qatlam rejasi",
        text: "«Python tilida dasturlash» fanining qatlami — mahsulotning birinchi kodi: ishlar toʻplamini qabul qilib, har biridagi birinchi xato qadamni topadigan modul. U oldingi darslarning funksiyalaridan yigʻiladi: tahlil, qadamni tekshirish, ishni tekshirish, toʻplam boʻyicha hisobot.\n\nHar bir funksiya oʻz modulida turadi va testlar bilan qoplangan. Ishga tushirish bitta buyruq bilan: `python -m checker works.json > report.json`.",
      },
      {
        title: "Yigʻish",
        text: "Misolda butun yadro bitta faylda. `check_work` birinchi xato yoki **oʻqib boʻlmaydigan** qadamning raqamini qaytaradi: bunday qadamni jimgina oʻtkazib yuborib boʻlmaydi, uni oʻqituvchi koʻrishi kerak. Lugʻat generatori barcha oʻquvchilar boʻyicha hisobot tuzadi, `Counter` esa toza ishlarni va tekshiriladigan ishlarni sanaydi.\n\nMisolni ishga tushiring, soʻng qadamlarni oʻzgartirib, hisobot kutganingizdek oʻzgarishiga ishonch hosil qiling.",
      },
      {
        title: "Tayyorlik mezonlari",
        text: "Qatlam tayyor, agar kod `checker` paketida boʻlsa, testlar oʻtsa (`pytest -q`), README da ishga tushirish misoli boʻlsa va oʻzgarishlar oʻqituvchi va kursdoshingiz koʻrib chiqqan tarmoq va pull request orqali kelgan boʻlsa.\n\nBu yerda ishlab chiqish agenti bilan ishlash mumkin (SI darajasi 4): undan tuzilma taklif qilishni yoki kodni refaktoring qilishni soʻrang, lekin har bir oʻzgarish testlaringizdan oʻtadi, pull request da esa SI dan foydalanish haqidagi bayonotingiz boʻladi.",
      },
    ],
    predict: {
      question: "`check_work` natijalarning ikki roʻyxati uchun nima qaytaradi?",
      explain:
        "Birinchisida barcha qadamlar toʻgʻri — `None`. Ikkinchisida birinchi `False` ikkinchi qadamda — `2`; uchinchi qadam endi tekshirilmaydi.",
    },
    practice: [
      {
        task: "`check_set(works)` funksiyasini yozing: har bir oʻquvchi uchun birinchi xato yoki oʻqib boʻlmaydigan qadamning raqami yoki `None`.",
        hint: "`works.items()` boʻyicha yuring; qadamni tahlil qilish va tekshirishni `try` ichiga oling, xatoni esa xato qadam deb hisoblang.",
      },
      {
        task: "`summary(report)` funksiyasini yozing: jami nechta ish va nechtasida xato bor.",
        hint: "`len(report)` va `None` boʻlmagan qiymatlar boʻyicha yigʻindi.",
      },
    ],
    mistakes: [
      "Oʻqib boʻlmaydigan qadamni toʻgʻri deb oʻtkazib yuborish — oʻqituvchi muammodan bexabar qoladi.",
      "Qatlamni koʻrib chiqish (review) va testlarsiz `main` ga birlashtirish.",
      "Ishni SI dan foydalanish haqidagi bayonotsiz topshirish.",
    ],
    quiz: [
      {
        q: "Fan qatlami qachon topshirilgan hisoblanadi?",
        options: [
          "Kod mening noutbukimda ishlaganda",
          "Skrinshot boʻlganda",
          "Kod, testlar va README koʻrib chiqilgandan keyin birlashtirilganda",
        ],
        why: "Qatlam — mahsulotda yashaydigan va boshqalar tekshirgan narsa.",
      },
      {
        q: "Alohida tarmoq va pull request nima uchun kerak?",
        options: [
          "Oʻzgarishlar `main` ga birlashtirilishidan oldin koʻrib chiqilishi uchun",
          "Buni Git talab qiladi",
          "Bu tezroq",
        ],
        why: "Koʻrib chiqish muallif koʻrmaydigan xatolarni ushlaydi.",
      },
      {
        q: "`check_set` hisobotida oʻquvchi uchun `None` nimani bildiradi?",
        options: ["Ish boʻsh", "Barcha qadamlar toʻgʻri", "Dastur yiqildi"],
        why: "`None` xato qadam topilmaganini bildiradi.",
      },
    ],
    layer:
      "Fan qatlami: koʻrib chiqilgan pull request orqali mahsulotga birlashtirilgan, testlari va README si bor `checker` paketi.",
  },

  web: {
    title: "FastAPI: birinchi HTTP ishlovchi",
    goal: "Tekshirish funksiyasini veb-servisga aylantirish: kirishni tekshiradigan `POST /check` ishlovchisi.",
    blocks: [
      {
        title: "FastAPI ishlovchisi",
        text: 'FastAPI funksiyani veb-servis manziliga aylantiradi. `@app.post("/check")` dekoratori funksiyani metod va yoʻlga bogʻlaydi, `Work` pydantic modeli esa soʻrov tanasini tavsiflaydi. FastAPI `steps` satrlar roʻyxati ekanini oʻzi tekshiradi va aks holda 422 xatosi bilan javob beradi.\n\nIshga tushirish — `uvicorn main:app --reload`, `/docs` manzilida esa interaktiv API hujjatlari paydo boʻladi. Brauzer serverni ishga tushira olmaydi, shuning uchun misol sizning repozitoriyingiz uchun.',
      },
      {
        title: "Maʼlumotlarni qoʻlda tekshirish",
        text: "FastAPI siz uchun nima qilishini koʻrish uchun tekshiruvni qoʻlda yozamiz: ishlovchi soʻrov tanasini lugʻat sifatida oladi, tekshiradi va «holat kodi, javob tanasi» juftini qaytaradi.\n\nNotoʻgʻri soʻrov — server yiqilishi uchun sabab emas: bu mijozga 4xx kodi va tushunarli izoh bilan beriladigan javob. Tashqaridan kelgan narsa serverni buzmasligi kerak.",
      },
    ],
    practice: [
      {
        task: '`handle(body)` funksiyasini yozing: qadamlar boʻlmasa yoki roʻyxat boʻsh boʻlsa — `(400, {"detail": "no steps"})`, aks holda — `(200, {"count": qadamlar soni})`.',
        hint: 'Kalit boʻlmasa `body.get("steps")` `None` qaytaradi; `not steps` `None` uchun ham, `[]` uchun ham rost.',
      },
    ],
    mistakes: [
      "Notoʻgʻri kirishda 4xx bilan javob berish oʻrniga 500 bilan yiqilish.",
      "Soʻrov tanasiga turlarini tekshirmasdan ishonish.",
    ],
    quiz: [
      {
        q: "Soʻrovdagi notoʻgʻri maʼlumotlarga qaysi javob kodi mos keladi?",
        options: ["200", "422 yoki 400", "500"],
        why: "4xx — mijoz xatosi, 500 esa serverning oʻzi yiqilganini bildiradi.",
      },
      {
        q: "FastAPI da pydantic modeli nima beradi?",
        options: [
          "Soʻrov tanasini avtomatik tekshirish va hujjatlashtirish",
          "Maʼlumotlar bazasi",
          "Shifrlash",
        ],
        why: "Model boʻyicha FastAPI kirishni tekshiradi va `/docs` ni tuzadi.",
      },
    ],
    layer:
      "`checker` paketi ustidagi kirishni tekshiradigan `POST /check` endpointi va README dagi soʻrov misoli.",
  },

  ai: {
    title: "LLM ni chaqirish: prompt kod sifatida va javobni tahlil qilish",
    goal: "Promptni funksiya bilan tuzish, modelni rasmiy SDK orqali chaqirish va uning JSON javobiga ishonishdan oldin tekshirish.",
    blocks: [
      {
        title: "Prompt kod sifatida",
        text: "Agent prompti — qoʻlda terilgan satr emas, funksiya natijasi: qadamlar raqamlangan, javob formati aniq yozilgan. Shuning uchun prompt har bir ish uchun bir xil, uni test qilish va kod bilan birga Git da saqlash mumkin.\n\nJavob formatiga eʼtibor bering: biz faqat ikki maydonli JSON soʻraymiz. Format qanchalik aniq boʻlsa, dasturga javobni oʻqish shunchalik oson.",
      },
      {
        title: "Modelni chaqirish",
        text: "Rasmiy `anthropic` SDK soʻrov yuboradi: model, tokenlar chegarasi, tizim koʻrsatmasi va foydalanuvchi xabari. Kalit `ANTHROPIC_API_KEY` muhit oʻzgaruvchisidan olinadi. `fallbacks` parametri birinchi model javob berishdan bosh tortsa, soʻrovni boshqa modelga uzatadi.\n\nJavob — bloklar roʻyxati: matnli blokni olib, JSON ni tahlil qilamiz. Undan oldin `stop_reason` ni tekshiramiz: model bosh tortganda javob matni boʻlmaydi. Brauzerda tarmoq yoʻq, shuning uchun misol sizning repozitoriyingiz uchun.",
      },
    ],
    practice: [
      {
        task: '`parse_answer(text)` funksiyasini yozing: JSON `{"first_wrong": int yoki null, "reason": str}` → `(first_wrong, reason)` korteji, qolgan holatda — `ValueError`.',
        hint: "`json.loads`, soʻng turlarni `isinstance` bilan tekshiring; `json.JSONDecodeError` allaqachon `ValueError` dan meros olgan.",
      },
    ],
    mistakes: [
      "Model javobiga formatini tekshirmasdan ishonish.",
      "API kalitini kodda yoki promptda saqlash.",
    ],
    quiz: [
      {
        q: "Nega promptni funksiya bilan tuzgan maʼqul?",
        options: [
          "Model tezroq javob beradi",
          "Bu arzonroq",
          "U har bir ish uchun bir xil, uni test qilish va Git da saqlash mumkin",
        ],
        why: "Prompt — mahsulot kodining bir qismi.",
      },
      {
        q: "Modelning JSON javobidan foydalanishdan oldin u bilan nima qilish kerak?",
        options: [
          "Formati va maydon turlarini tekshirish",
          "Darhol oʻqituvchiga koʻrsatish",
          "Hech narsa: model xato qilmaydi",
        ],
        why: "Model notoʻgʻri format qaytarishi mumkin, dastur esa buni sezishi kerak.",
      },
    ],
    layer:
      "`llm.py` moduli: funksiya sifatidagi prompt, modelni SDK orqali chaqirish va javobni `parse_answer` bilan tekshirish, testlari bilan.",
  },

  ml: {
    title: "NumPy va pandas: roʻyxatlar oʻrniga jadval",
    goal: "NumPy massivlarida sikllarsiz hisoblash va ishlar maʼlumotlarini pandas jadvalida guruhlash.",
    blocks: [
      {
        title: "NumPy massivlari",
        text: "NumPy amalni butun massivga birdaniga qoʻllaydi: `before - after` element boʻyicha ayiradi, `.mean()` oʻrtachani beradi, `.round(1)` yaxlitlaydi. Kod qisqaroq, katta maʼlumotlarda esa sikllardan oʻnlab marta tezroq.\n\nBirinchi ishga tushirish NumPy ni brauzerga yuklaydi, bu bir necha soniya olishi mumkin.",
      },
      {
        title: "pandas jadvallari",
        text: 'DataFrame — turli turdagi ustunlari bor jadval, koddagi Excel varagʻi kabi. `groupby("class")["errors"].sum()` xatolarni sinflar boʻyicha qoʻshadi, `df[df["errors"] > 0]` filtri esa faqat xatolari bor qatorlarni qoldiradi.\n\nBu — modelga maʼlumot tayyorlashning asosi: oʻqitishdan oldin jadvalni yigʻish, tozalash va tushunish kerak.',
      },
    ],
    practice: [
      {
        task: "`errors_by_class(df)` funksiyasini yozing: `groupby` yordamida «sinf → xatolar yigʻindisi» lugʻati.",
        hint: '`df.groupby("class")["errors"].sum().to_dict()`.',
      },
    ],
    mistakes: [
      "NumPy hammasini bitta amal bilan hisoblaydigan joyda sikl yozish.",
      '`df["col"]` (ustun) va `df[shart]` (qatorlar filtri) ni adashtirish.',
    ],
    quiz: [
      {
        q: "NumPy massivlari uchun `before - after` nima qiladi?",
        options: [
          "Xato: massivlarni ayirib boʻlmaydi",
          "Element boʻyicha ayiradi",
          "Umumiy elementlarni olib tashlaydi",
        ],
        why: "NumPy amallari har bir elementga qoʻllanadi.",
      },
      {
        q: '`df.groupby("class")["errors"].sum()` nima qaytaradi?',
        options: [
          "Xatolarning umumiy soni",
          "Sinflar soni",
          "Har bir sinf boʻyicha alohida xatolar yigʻindisi",
        ],
        why: "`groupby` qatorlarni guruhlarga ajratadi, `sum` esa har bir guruh ichida qoʻshadi.",
      },
    ],
    layer:
      "Pilotni tahlil qilish daftari (notebook): pandas da sinflar boʻyicha tekshirish vaqti va xatolar.",
  },

  mobile: {
    title: "Ilova backendi uchun Python",
    goal: "Mobil ilovaga oxirgi sinxronlashdan beri oʻzgargan narsanigina yuborish va yigʻishni skript bilan avtomatlashtirish.",
    blocks: [
      {
        title: "Sinxronlash",
        text: "Telefon tez-tez oflayn boʻladi, shuning uchun ilova maʼlumotlarni qurilmada saqlaydi va sinxronlaydi. Hammasini qayta yubormaslik uchun telefon oʻzi koʻrgan versiya raqamini yuboradi, server esa faqat oʻzgargan yozuvlarni va yangi versiyani qaytaradi.\n\nBu trafik va batareyani tejaydi, oʻqituvchining oflayn belgilagan ishi esa yoʻqolmaydi.",
      },
      {
        title: "Yigʻish skripti",
        text: "Python xizmat skriptlari uchun qulay: ilova versiyasini oshirish, konfiguratsiyani yigʻish, resurslarni qayta nomlash. Skript `app.json` ni oʻqiydi, patch raqamini oshiradi va faylni qayta yozadi.\n\nBunday skript har bir yigʻishdan oldin CI da ishga tushadi, shuning uchun versiyalar adashmaydi.",
      },
    ],
    practice: [
      {
        task: '`bump(version)` funksiyasini yozing: `"1.4.9"` → `"1.4.10"` — oxirgi songa bir qoʻshing.',
        hint: '`split(".")`, `map(int, ...)` va qayta f-satr.',
      },
    ],
    mistakes: [
      'Versiyalarni satr sifatida taqqoslash: `"1.10" < "1.9"` — `True`.',
      "Har bir sinxronlashda telefonga barcha maʼlumotlarni yuborish.",
    ],
    quiz: [
      {
        q: "Sinxronlashda telefon versiya raqamini nima uchun yuboradi?",
        options: [
          "Server faqat oʻzgarishlarni qaytarishi uchun",
          "Parol xavfsizligi uchun",
          "Ilovani doʻkonda yangilash uchun",
        ],
        why: "Shunday qilib faqat telefonda hali yoʻq narsa yuboriladi.",
      },
      {
        q: "Nega versiyalarni satr sifatida taqqoslab boʻlmaydi?",
        options: [
          "Satrlar uzunroq",
          "Python buni taqiqlaydi",
          '`"1.10" < "1.9"`: satrlar belgima-belgi taqqoslanadi',
        ],
        why: "Sonlarni taqqoslang: versiyani nuqtalar boʻyicha ajrating.",
      },
    ],
    layer:
      "Versiya boʻyicha sinxronlash endpointi va ilovani yigʻish uchun `bump_version.py` skripti.",
  },

  iot: {
    title: "MicroPython: sensorni oʻqish",
    goal: "ESP32 platasida sensorni oʻqish va shovqinli koʻrsatkichlarni barqaror qiymatga aylantirish.",
    blocks: [
      {
        title: "Platadagi MicroPython",
        text: "MicroPython — mikrokontrollerlar uchun Python. `machine` moduli plata pinlariga kirish beradi: `ADC` analog sensorning kuchlanishini oʻqiydi va 0 dan 4095 gacha son qaytaradi. `time.sleep(1)` bor sikl sensorni soniyasiga bir marta soʻraydi.\n\nBu kod brauzerda emas, platada bajariladi: sizga ESP32 va USB kabel kerak.",
      },
      {
        title: "Silliqlash va foizga oʻtkazish",
        text: "Xom koʻrsatkichlar shovqinli: 3000 atrofidagi qiymatlar orasidagi tasodifiy 3500 sakrashi «sugʻorish kerakmi yoki yoʻqmi» qarorini buzadi. Oxirgi uchta qiymat boʻyicha sirpanuvchi oʻrtacha sakrashlarni silliqlaydi.\n\n`to_percent` funksiyasi xom sonni ikki kalibrlash nuqtasi boʻyicha namlikka oʻtkazadi: «quruq» va «hoʻl». Har bir sensor alohida kalibrlanadi.",
      },
    ],
    practice: [
      {
        task: "`moving_average(values, size)` funksiyasini yozing: har bir qiymat uchun uning oʻzi va undan oldingi koʻpi bilan `size − 1` ta qiymatning oʻrtachasi.",
        hint: "Har bir `i` uchun `values[max(0, i - size + 1): i + 1]` kesimi.",
      },
    ],
    mistakes: [
      "Silliqlashsiz bitta koʻrsatkich boʻyicha qaror qabul qilish.",
      "Bir sensorning kalibrlashini boshqasiga qoʻllash.",
    ],
    quiz: [
      {
        q: "Sirpanuvchi oʻrtacha nima uchun kerak?",
        options: [
          "Sensorni tezroq oʻqish uchun",
          "Tasodifiy sakrashlarni silliqlash uchun",
          "Batareyani tejash uchun",
        ],
        why: "Oyna boʻyicha oʻrtacha bitta shovqinli qiymatning taʼsirini kamaytiradi.",
      },
      {
        q: "`from machine import ADC` bor kod qayerda bajariladi?",
        options: ["Mikrokontrollerda", "Brauzerda", "Bulutli serverda"],
        why: "`machine` moduli faqat platadagi MicroPython da mavjud.",
      },
    ],
    layer: "Sensorni oʻqiydigan, qiymatni silliqlaydigan va serverga yuboradigan proshivka.",
  },

  fintech: {
    title: "Koddagi pul: butun tiyinlar va Decimal",
    goal: "Summalarni yaxlitlash xatolarisiz — butun tiyinlarda yoki Decimal da — saqlash va toʻlovni bitta tiyinni ham yoʻqotmasdan taqsimlash.",
    blocks: [
      {
        title: "Nega float emas",
        text: "`0.1 + 0.2` `0.30000000000000004` beradi: ikkilik kasr oʻnli ulushlarni aniq saqlay olmaydi. Minglab amallarda xato yigʻiladi va balans mos kelmaydi.\n\nBirinchi yechim — pulni **butun tiyinlarda** saqlash: 25 000 ₸ = 2 500 000 tiyin. Komissiya butun sonlar bilan (`//`) hisoblanadi, tenge esa faqat koʻrsatish uchun paydo boʻladi.",
      },
      {
        title: "Decimal",
        text: '`Decimal` oʻnli sonlarni aniq saqlaydi. Uni `0.1` dan emas, **satrdan** yarating: `Decimal("0.1")`. `quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)` buxgalterga tushunarli qoida boʻyicha tiyingacha yaxlitlaydi.\n\n25 000 ₸ dan 2,5% komissiya aynan 625.00 ₸, ushlab qolingandan keyingi summa esa tiyingacha mos keladi.',
      },
    ],
    practice: [
      {
        task: "`split_payment(total, parts)` funksiyasini yozing: tiyindagi summani bir-biridan koʻpi bilan bir tiyinga farq qiladigan va yigʻindisi aynan `total` boʻlgan qismlarga ajrating.",
        hint: "`divmod(total, parts)` asosiy qism va qoldiqni beradi; dastlabki «qoldiq» sonicha qismga bir tiyindan koʻproq beriladi.",
      },
    ],
    mistakes: [
      "Pulni `float` da saqlash.",
      "`Decimal` ni kasr sondan yaratish: `Decimal(0.1)` xatoni meros qilib oladi.",
    ],
    quiz: [
      {
        q: "Pul summalarini qanday ishonchli saqlash mumkin?",
        options: [
          "float da, koʻrsatishda yaxlitlab",
          "Satr sifatida",
          "Butun tiyinlarda yoki Decimal da",
        ],
        why: "Butun sonlar va Decimal ikkilik kasrlarning xatosini yigʻmaydi.",
      },
      {
        q: "0.1 qiymatli Decimal ni qanday toʻgʻri yaratish kerak?",
        options: ["`Decimal(0.1)`", '`Decimal("0.1")`', "`Decimal(1/10)`"],
        why: "Satrdan Decimal aniq oʻnli qiymatni oladi.",
      },
    ],
    layer:
      "Pul moduli: tiyindagi summalar, komissiya va toʻlovni taqsimlash, tiyingacha aniq testlari bilan.",
  },
};
