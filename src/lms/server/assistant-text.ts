// The words the assistant writes without AI (offline answers, drafts of syllabi, applications and
// articles, viva questions, novelty notes), in every site language. Prompts to Claude stay in
// Russian and only name the language of the answer (`answerIn`).
import type { AiLevel } from "@/lms/campus";
import type { Locale } from "@/lib/locale";

type Text = {
  answerIn: string;
  tutor: { refuse: (level: number) => string; notFound: string; head: string; tail: string };
  levels: Record<AiLevel, string>;
  grade: {
    criterion: string;
    weak: string;
    covered: string;
    short: string;
    fine: string;
    concern: string;
  };
  syllabus: {
    title: string;
    info: string;
    teacher: string;
    goal: string;
    outcomes: string;
    prereq: string;
    plan: string;
    assessment: string;
    scale: string;
    policy: string;
    literature: string;
    code: string;
    credits: string;
    unit: string;
    term: string;
    language: string;
    fill: string;
    outcomesHint: string;
    prereqHint: string;
    week: string;
    topic: string;
    tasks: string;
    assessmentText: (weight: number, rest: number, min: number) => string;
    element: string;
    period: string;
    weight: string;
    points: string;
    letter: string;
    policyText: string;
    literatureHint: string;
  };
  document: { fill: string; offline: string };
  viva: {
    explain: (sentence: string) => string;
    understanding: string;
    redo: string;
    reflection: string;
  };
  application: { title: string; problem: string; solution: string; results: string; team: string };
  article: { sections: string[]; topic: string; field: string; results: string; doc: string };
  novelty: { close: string; partial: string; none: string; suggestions: string[] };
};

export const assistantText: Record<Locale, Text> = {
  ru: {
    answerIn: "русском",
    tutor: {
      refuse: (level) =>
        `В этом задании ИИ не пишет текст работы за вас (уровень политики ${level}). Но я могу помочь иначе: объяснить понятия, задать наводящие вопросы и помочь с планом. С чего начнём?`,
      notFound:
        "В материалах курса не нашлось подходящего фрагмента. Уточните вопрос или напишите преподавателю.",
      head: "Вот что говорят материалы курса:",
      tail: "_Режим без ИИ: ответ собран из фрагментов материалов курса._",
    },
    levels: {
      1: "Уровень 1 — без ИИ: работа выполняется без генеративного ИИ.",
      2: "Уровень 2 — ИИ для планирования: можно обсуждать идеи, план и источники, но текст и решения пишет студент.",
      3: "Уровень 3 — ИИ для доработки: можно просить замечания к своему черновику и правку языка; содержание — студента.",
      4: "Уровень 4 — ИИ как соавтор: можно генерировать части с проверкой и явной пометкой, что сделано ИИ.",
      5: "Уровень 5 — исследование с ИИ: ИИ используется свободно, использование описывается.",
    },
    grade: {
      criterion: "Общее качество работы",
      weak: "Слабо раскрыто: в тексте мало ключевых понятий критерия.",
      covered: "Критерий в целом раскрыт.",
      short: "Работа короткая: раскройте ключевые пункты задания подробнее и приведите примеры.",
      fine: "Работа покрывает основные пункты задания. Усильте аргументацию по критериям, отмеченным как слабые.",
      concern:
        "Черновик без ИИ: баллы оценены по ключевым словам и объёму, проверьте каждый критерий сами.",
    },
    syllabus: {
      title: "СИЛЛАБУС",
      info: "1. Сведения о дисциплине",
      teacher: "2. Преподаватель",
      goal: "3. Цель дисциплины",
      outcomes: "4. Результаты обучения",
      prereq: "5. Пререквизиты и постреквизиты",
      plan: "6. Тематический план",
      assessment: "7. Политика оценивания",
      scale: "8. Шкала оценивания",
      policy: "9. Политика дисциплины и академическая честность",
      literature: "10. Литература",
      code: "Код",
      credits: "Кредиты (ECTS)",
      unit: "Кафедра / программа",
      term: "Семестр",
      language: "Язык обучения",
      fill: "_Заполнить._",
      outcomesHint: "_Сформулируйте результаты глаголами таксономии Блума._",
      prereqHint: "_Уточняет кафедра._",
      week: "Неделя",
      topic: "Тема",
      tasks: "Задания",
      assessmentText: (weight, rest, min) =>
        `Итоговая оценка = рейтинг допуска × ${weight} + экзамен × ${rest}. Рейтинг допуска — среднее РК1 и РК2. Допуск к экзамену — рейтинг не ниже ${min}.`,
      element: "Элемент",
      period: "Период",
      weight: "Вес",
      points: "Балл",
      letter: "Буква",
      policyText:
        "Работы пишутся на платформе: история написания, вставки и журнал ИИ видны преподавателю. Отчёт о сходстве — сигнал для разговора, а не приговор. Использование ИИ раскрывается в заявлении к каждой работе.",
      literatureHint: "_Добавьте основную и дополнительную литературу._",
    },
    document: {
      fill: "_Заполните этот раздел._",
      offline: "> Шаблон собран без ИИ. Проверьте требования конкурса на официальном сайте.",
    },
    viva: {
      explain: (sentence) => `Объясните своими словами: «${sentence}»`,
      understanding: "понимание",
      redo: "Что бы вы сделали иначе, если бы начали заново, и почему?",
      reflection: "рефлексия",
    },
    application: {
      title: "Название",
      problem: "Проблема",
      solution: "Решение",
      results: "Результаты",
      team: "Команда",
    },
    article: {
      sections: [
        "Аннотация",
        "Ключевые слова",
        "Введение",
        "Обзор литературы",
        "Материалы и методы",
        "Результаты",
        "Обсуждение",
        "Заключение",
        "Список литературы",
      ],
      topic: "Тема",
      field: "Область",
      results: "Результаты",
      doc: "Статья",
    },
    novelty: {
      close:
        "В реестре есть проект с заметно похожим описанием. Чётко покажите, чем ваша идея отличается.",
      partial:
        "В реестре есть проекты с частично похожим описанием. Покажите, чем ваша идея отличается, и проверьте аналоги на рынке.",
      none: "Похожих описаний в реестре платформы не нашлось. Это не значит, что идея нова для рынка: проверьте аналоги.",
      suggestions: [
        "Сузьте целевого пользователя",
        "Покажите измеримый эффект",
        "Добавьте таблицу сравнения с аналогами",
      ],
    },
  },
  kk: {
    answerIn: "казахском",
    tutor: {
      refuse: (level) =>
        `Бұл тапсырмада ЖИ жұмыстың мәтінін жаза алмайды (саясат деңгейі ${level}). Бірақ көмектесе аламын: тақырыпты түсіндіремін, жоспар құруға сұрақтар қоямын. Неден бастаймыз?`,
      notFound:
        "Курс материалдарынан бұл сұраққа сәйкес бөлім таппадым. Сұрақты нақтылаңыз немесе оқытушыға жазыңыз.",
      head: "Курс материалдарында бұл туралы:",
      tail: "_ЖИ кілтсіз режим: жауап материалдардан алынған үзінділерден құралды._",
    },
    levels: {
      1: "1-деңгей — ЖИ-сыз: жұмыс генеративтік ЖИ-сыз орындалады.",
      2: "2-деңгей — жоспарлауға арналған ЖИ: идеяларды, жоспарды және дереккөздерді талқылауға болады, бірақ мәтін мен шешімдерді студент жазады.",
      3: "3-деңгей — жетілдіруге арналған ЖИ: өз жобаңызға ескертпелер мен тілдік түзетуді сұрауға болады; мазмұны — студенттікі.",
      4: "4-деңгей — ЖИ тең автор ретінде: бөліктерді тексеріп, ЖИ жасағанын анық белгілеп генерациялауға болады.",
      5: "5-деңгей — ЖИ-мен зерттеу: ЖИ еркін қолданылады, қолданылуы сипатталады.",
    },
    grade: {
      criterion: "Жұмыстың жалпы сапасы",
      weak: "Әлсіз ашылған: мәтінде критерийдің негізгі ұғымдары аз.",
      covered: "Критерий жалпы ашылған.",
      short: "Жұмыс қысқа: тапсырманың негізгі тармақтарын толығырақ ашып, мысалдар келтіріңіз.",
      fine: "Жұмыс тапсырманың негізгі тармақтарын қамтиды. Әлсіз деп белгіленген критерийлер бойынша дәлелдемені күшейтіңіз.",
      concern:
        "ЖИ-сыз жоба: ұпайлар түйінді сөздер мен көлем бойынша бағаланды, әр критерийді өзіңіз тексеріңіз.",
    },
    syllabus: {
      title: "СИЛЛАБУС",
      info: "1. Пән туралы мәліметтер",
      teacher: "2. Оқытушы",
      goal: "3. Пәннің мақсаты",
      outcomes: "4. Оқыту нәтижелері",
      prereq: "5. Пререквизиттер және постреквизиттер",
      plan: "6. Тақырыптық жоспар",
      assessment: "7. Бағалау саясаты",
      scale: "8. Бағалау шкаласы",
      policy: "9. Пән саясаты және академиялық адалдық",
      literature: "10. Әдебиеттер",
      code: "Код",
      credits: "Кредиттер (ECTS)",
      unit: "Кафедра / бағдарлама",
      term: "Семестр",
      language: "Оқыту тілі",
      fill: "_Толтыру керек._",
      outcomesHint: "_Оқыту нәтижелерін Блум етістіктерімен жазыңыз._",
      prereqHint: "_Кафедра нақтылайды._",
      week: "Апта",
      topic: "Тақырып",
      tasks: "Тапсырмалар",
      assessmentText: (weight, rest, min) =>
        `Қорытынды баға = рейтинг × ${weight} + емтихан × ${rest}. Рейтинг — АБ1 мен АБ2 орташасы. Емтиханға жіберу — рейтинг кемінде ${min}.`,
      element: "Элемент",
      period: "Кезең",
      weight: "Салмақ",
      points: "Балл",
      letter: "Әріп",
      policyText:
        "Жұмыстар платформада жазылады: жазу тарихы, кірістірулер және ЖИ журналы оқытушыға көрінеді. Ұқсастық тексерісі — әңгімеге сигнал, үкім емес.",
      literatureHint: "_Негізгі және қосымша әдебиеттерді қосыңыз._",
    },
    document: {
      fill: "_Осы бөлімді толтырыңыз._",
      offline: "> ЖИ кілтсіз режимде құрылған үлгі. Конкурс талаптарын ресми сайттан тексеріңіз.",
    },
    viva: {
      explain: (sentence) => `Өз сөзіңізбен түсіндіріңіз: «${sentence}»`,
      understanding: "түсіну",
      redo: "Жұмысты қайта жасасаңыз, нені басқаша істер едіңіз және неге?",
      reflection: "рефлексия",
    },
    application: {
      title: "Атауы",
      problem: "Мәселе",
      solution: "Шешім",
      results: "Нәтижелер",
      team: "Команда",
    },
    article: {
      sections: [
        "Аңдатпа",
        "Түйін сөздер",
        "Кіріспе",
        "Әдебиетке шолу",
        "Әдістер мен материалдар",
        "Нәтижелер",
        "Талқылау",
        "Қорытынды",
        "Әдебиеттер тізімі",
      ],
      topic: "Тақырып",
      field: "Сала",
      results: "Нәтижелер",
      doc: "Мақала",
    },
    novelty: {
      close: "Реестрде мәтіні ұқсас жоба бар. Айырмашылықты нақты көрсетіңіз.",
      partial:
        "Тізілімде сипаттамасы ішінара ұқсас жобалар бар. Идеяңыздың айырмашылығын көрсетіп, нарықтағы аналогтарды тексеріңіз.",
      none: "Платформа реестрінде ұқсас сипаттама табылмады. Бұл нарықтағы жаңалықты білдірмейді: аналогтарды тексеріңіз.",
      suggestions: [
        "Мақсатты пайдаланушыны тарылтыңыз",
        "Өлшенетін әсерді көрсетіңіз",
        "Аналогтармен салыстыру кестесін қосыңыз",
      ],
    },
  },
  en: {
    answerIn: "английском",
    tutor: {
      refuse: (level) =>
        `In this assignment the AI does not write the text of the work for you (policy level ${level}). But I can help in other ways: explain the concepts, ask guiding questions and help with a plan. Where shall we start?`,
      notFound:
        "No matching passage was found in the course materials. Rephrase the question or write to the teacher.",
      head: "Here is what the course materials say:",
      tail: "_No-AI mode: the answer is assembled from passages of the course materials._",
    },
    levels: {
      1: "Level 1 — no AI: the work is done without generative AI.",
      2: "Level 2 — AI for planning: ideas, the plan and sources may be discussed, but the student writes the text and the solutions.",
      3: "Level 3 — AI for editing: the student may ask for comments on their own draft and for language editing; the content is the student’s.",
      4: "Level 4 — AI as a co-author: parts may be generated, with checking and a clear label of what the AI did.",
      5: "Level 5 — research with AI: AI is used freely, and its use is described.",
    },
    grade: {
      criterion: "Overall quality of the work",
      weak: "Weakly covered: the text has few of the criterion’s key concepts.",
      covered: "The criterion is covered overall.",
      short:
        "The work is short: develop the key points of the assignment in more detail and give examples.",
      fine: "The work covers the main points of the assignment. Strengthen the argument on the criteria marked as weak.",
      concern:
        "A draft without AI: the points are estimated from keywords and length, so check every criterion yourself.",
    },
    syllabus: {
      title: "SYLLABUS",
      info: "1. Course information",
      teacher: "2. Teacher",
      goal: "3. Course aim",
      outcomes: "4. Learning outcomes",
      prereq: "5. Prerequisites and post-requisites",
      plan: "6. Topic plan",
      assessment: "7. Assessment policy",
      scale: "8. Grading scale",
      policy: "9. Course policy and academic integrity",
      literature: "10. Reading list",
      code: "Code",
      credits: "Credits (ECTS)",
      unit: "Department / programme",
      term: "Semester",
      language: "Language of instruction",
      fill: "_To be completed._",
      outcomesHint: "_Formulate the outcomes with verbs from Bloom’s taxonomy._",
      prereqHint: "_To be specified by the department._",
      week: "Week",
      topic: "Topic",
      tasks: "Assignments",
      assessmentText: (weight, rest, min) =>
        `Final grade = admission rating × ${weight} + exam × ${rest}. The admission rating is the average of MT1 and MT2. Admission to the exam requires a rating of at least ${min}.`,
      element: "Element",
      period: "Period",
      weight: "Weight",
      points: "Points",
      letter: "Letter",
      policyText:
        "Work is written on the platform: the writing history, pastes and the AI log are visible to the teacher. The similarity report is a signal for a conversation, not a verdict. The use of AI is disclosed in a statement attached to every piece of work.",
      literatureHint: "_Add the core and further reading._",
    },
    document: {
      fill: "_Fill in this section._",
      offline:
        "> The template was built without AI. Check the call’s requirements on the official site.",
    },
    viva: {
      explain: (sentence) => `Explain in your own words: “${sentence}”`,
      understanding: "understanding",
      redo: "What would you do differently if you started again, and why?",
      reflection: "reflection",
    },
    application: {
      title: "Title",
      problem: "Problem",
      solution: "Solution",
      results: "Results",
      team: "Team",
    },
    article: {
      sections: [
        "Abstract",
        "Keywords",
        "Introduction",
        "Literature review",
        "Materials and methods",
        "Results",
        "Discussion",
        "Conclusion",
        "References",
      ],
      topic: "Topic",
      field: "Field",
      results: "Results",
      doc: "Article",
    },
    novelty: {
      close:
        "The register has a project with a noticeably similar description. Show clearly how your idea differs.",
      partial:
        "The register has projects with partly similar descriptions. Show how your idea differs and check the alternatives on the market.",
      none: "No similar descriptions were found in the platform register. That does not mean the idea is new to the market: check the alternatives.",
      suggestions: [
        "Narrow down the target user",
        "Show a measurable effect",
        "Add a comparison table with the alternatives",
      ],
    },
  },
  uz: {
    answerIn: "узбекском (латиницей)",
    tutor: {
      refuse: (level) =>
        `Bu topshiriqda SI ish matnini siz uchun yozmaydi (siyosat darajasi ${level}). Lekin boshqacha yordam bera olaman: tushunchalarni tushuntiraman, yoʻnaltiruvchi savollar beraman va reja tuzishga yordamlashaman. Nimadan boshlaymiz?`,
      notFound:
        "Kurs materiallarida mos parcha topilmadi. Savolni aniqlashtiring yoki oʻqituvchiga yozing.",
      head: "Kurs materiallarida bu haqda shunday deyilgan:",
      tail: "_SIsiz rejim: javob kurs materiallaridan olingan parchalardan tuzildi._",
    },
    levels: {
      1: "1-daraja — SIsiz: ish generativ SIsiz bajariladi.",
      2: "2-daraja — rejalashtirish uchun SI: gʻoyalar, reja va manbalarni muhokama qilish mumkin, lekin matn va yechimlarni talaba yozadi.",
      3: "3-daraja — takomillashtirish uchun SI: oʻz qoralamasiga izohlar va til tahririni soʻrash mumkin; mazmuni — talabaniki.",
      4: "4-daraja — SI hammuallif sifatida: qismlarni tekshirib va SI nima qilganini aniq belgilab generatsiya qilish mumkin.",
      5: "5-daraja — SI bilan tadqiqot: SI erkin ishlatiladi, undan foydalanish tasvirlanadi.",
    },
    grade: {
      criterion: "Ishning umumiy sifati",
      weak: "Zaif ochilgan: matnda mezonning asosiy tushunchalari kam.",
      covered: "Mezon umuman ochilgan.",
      short: "Ish qisqa: topshiriqning asosiy bandlarini batafsilroq oching va misollar keltiring.",
      fine: "Ish topshiriqning asosiy bandlarini qamrab oladi. Zaif deb belgilangan mezonlar boʻyicha dalillarni kuchaytiring.",
      concern:
        "SIsiz qoralama: ballar kalit soʻzlar va hajm boʻyicha baholandi, har bir mezonni oʻzingiz tekshiring.",
    },
    syllabus: {
      title: "SILLABUS",
      info: "1. Fan haqida maʼlumot",
      teacher: "2. Oʻqituvchi",
      goal: "3. Fanning maqsadi",
      outcomes: "4. Taʼlim natijalari",
      prereq: "5. Prerekvizitlar va postrekvizitlar",
      plan: "6. Mavzular rejasi",
      assessment: "7. Baholash siyosati",
      scale: "8. Baholash shkalasi",
      policy: "9. Fan siyosati va akademik halollik",
      literature: "10. Adabiyotlar",
      code: "Kod",
      credits: "Kreditlar (ECTS)",
      unit: "Kafedra / dastur",
      term: "Semestr",
      language: "Taʼlim tili",
      fill: "_Toʻldirish kerak._",
      outcomesHint: "_Natijalarni Blum taksonomiyasi feʼllari bilan ifodalang._",
      prereqHint: "_Kafedra aniqlashtiradi._",
      week: "Hafta",
      topic: "Mavzu",
      tasks: "Topshiriqlar",
      assessmentText: (weight, rest, min) =>
        `Yakuniy baho = kirish reytingi × ${weight} + imtihon × ${rest}. Kirish reytingi — ON1 va ON2 ning oʻrtachasi. Imtihonga kirish — reyting kamida ${min}.`,
      element: "Element",
      period: "Davr",
      weight: "Vazn",
      points: "Ball",
      letter: "Harf",
      policyText:
        "Ishlar platformada yoziladi: yozilish tarixi, qoʻyishlar va SI jurnali oʻqituvchiga koʻrinadi. Oʻxshashlik hisoboti — hukm emas, balki suhbat uchun signal. SIdan foydalanish har bir ishga ilova qilinadigan bayonotda ochib beriladi.",
      literatureHint: "_Asosiy va qoʻshimcha adabiyotlarni qoʻshing._",
    },
    document: {
      fill: "_Bu boʻlimni toʻldiring._",
      offline: "> Shablon SIsiz tuzildi. Tanlov talablarini rasmiy saytda tekshiring.",
    },
    viva: {
      explain: (sentence) => `Oʻz soʻzlaringiz bilan tushuntiring: «${sentence}»`,
      understanding: "tushunish",
      redo: "Agar qaytadan boshlaganingizda, nimani boshqacha qilgan boʻlardingiz va nima uchun?",
      reflection: "refleksiya",
    },
    application: {
      title: "Nomi",
      problem: "Muammo",
      solution: "Yechim",
      results: "Natijalar",
      team: "Jamoa",
    },
    article: {
      sections: [
        "Annotatsiya",
        "Kalit soʻzlar",
        "Kirish",
        "Adabiyotlar sharhi",
        "Materiallar va usullar",
        "Natijalar",
        "Muhokama",
        "Xulosa",
        "Adabiyotlar roʻyxati",
      ],
      topic: "Mavzu",
      field: "Soha",
      results: "Natijalar",
      doc: "Maqola",
    },
    novelty: {
      close:
        "Reyestrda tavsifi sezilarli darajada oʻxshash loyiha bor. Gʻoyangiz nimasi bilan farq qilishini aniq koʻrsating.",
      partial:
        "Reyestrda tavsifi qisman oʻxshash loyihalar bor. Gʻoyangiz nimasi bilan farq qilishini koʻrsating va bozordagi analoglarni tekshiring.",
      none: "Platforma reyestrida oʻxshash tavsiflar topilmadi. Bu gʻoya bozor uchun yangi degani emas: analoglarni tekshiring.",
      suggestions: [
        "Maqsadli foydalanuvchini toraytiring",
        "Oʻlchanadigan samarani koʻrsating",
        "Analoglar bilan taqqoslash jadvalini qoʻshing",
      ],
    },
  },
  ky: {
    answerIn: "кыргызском",
    tutor: {
      refuse: (level) =>
        `Бул тапшырмада ЖИ иштин текстин сиз үчүн жазбайт (саясаттын деңгээли ${level}). Бирок башкача жардам бере алам: түшүнүктөрдү түшүндүрөм, багыттоочу суроолорду берем жана план түзүүгө жардам берем. Эмнеден баштайбыз?`,
      notFound:
        "Курстун материалдарынан ылайыктуу үзүндү табылган жок. Сурооңузду тактаңыз же окутуучуга жазыңыз.",
      head: "Курстун материалдарында бул тууралуу мындай делет:",
      tail: "_ЖИсиз режим: жооп курстун материалдарынан алынган үзүндүлөрдөн түзүлдү._",
    },
    levels: {
      1: "1-деңгээл — ЖИсиз: иш генеративдик ЖИсиз аткарылат.",
      2: "2-деңгээл — пландоо үчүн ЖИ: идеяларды, планды жана булактарды талкууласа болот, бирок текстти жана чечимдерди студент жазат.",
      3: "3-деңгээл — иштеп чыгуу үчүн ЖИ: өз караламасына пикир жана тилдик оңдоолорду сураса болот; мазмуну — студенттики.",
      4: "4-деңгээл — ЖИ авторлош катары: бөлүктөрдү текшерүү жана ЖИ эмне кылганын ачык белгилөө менен генерациялаштырса болот.",
      5: "5-деңгээл — ЖИ менен изилдөө: ЖИ эркин колдонулат, колдонулушу сүрөттөлөт.",
    },
    grade: {
      criterion: "Иштин жалпы сапаты",
      weak: "Начар ачылган: текстте критерийдин негизги түшүнүктөрү аз.",
      covered: "Критерий жалпысынан ачылган.",
      short: "Иш кыска: тапшырманын негизги пункттарын кененирээк ачып, мисалдарды келтириңиз.",
      fine: "Иш тапшырманын негизги пункттарын камтыйт. Начар деп белгиленген критерийлер боюнча далилдөөнү күчөтүңүз.",
      concern:
        "ЖИсиз каралама: баллдар негизги сөздөр жана көлөм боюнча бааланды, ар бир критерийди өзүңүз текшериңиз.",
    },
    syllabus: {
      title: "СИЛЛАБУС",
      info: "1. Сабак жөнүндө маалымат",
      teacher: "2. Окутуучу",
      goal: "3. Сабактын максаты",
      outcomes: "4. Окутуунун натыйжалары",
      prereq: "5. Пререквизиттер жана постреквизиттер",
      plan: "6. Тематикалык план",
      assessment: "7. Баалоо саясаты",
      scale: "8. Баалоо шкаласы",
      policy: "9. Сабактын саясаты жана академиялык чынчылдык",
      literature: "10. Адабияттар",
      code: "Коду",
      credits: "Кредиттер (ECTS)",
      unit: "Кафедра / программа",
      term: "Семестр",
      language: "Окутуу тили",
      fill: "_Толтуруу керек._",
      outcomesHint: "_Натыйжаларды Блумдун таксономиясынын этиштери менен түзүңүз._",
      prereqHint: "_Кафедра тактайт._",
      week: "Жума",
      topic: "Тема",
      tasks: "Тапшырмалар",
      assessmentText: (weight, rest, min) =>
        `Жыйынтыктоочу баа = жиберүү рейтинги × ${weight} + экзамен × ${rest}. Жиберүү рейтинги — АК1 жана АК2нин орточосу. Экзаменге жиберүү — рейтинг кеминде ${min}.`,
      element: "Элемент",
      period: "Мезгил",
      weight: "Салмагы",
      points: "Балл",
      letter: "Тамга",
      policyText:
        "Иштер платформада жазылат: жазылуу тарыхы, коюулар жана ЖИ журналы окутуучуга көрүнөт. Окшоштук боюнча отчет — өкүм эмес, сүйлөшүүгө сигнал. ЖИни колдонуу ар бир ишке тиркелген билдирүүдө ачыкталат.",
      literatureHint: "_Негизги жана кошумча адабияттарды кошуңуз._",
    },
    document: {
      fill: "_Бул бөлүмдү толтуруңуз._",
      offline: "> Үлгү ЖИсиз түзүлдү. Сынактын талаптарын расмий сайттан текшериңиз.",
    },
    viva: {
      explain: (sentence) => `Өз сөзүңүз менен түшүндүрүңүз: «${sentence}»`,
      understanding: "түшүнүү",
      redo: "Кайра баштасаңыз, эмнени башкача кылмаксыз жана эмне үчүн?",
      reflection: "рефлексия",
    },
    application: {
      title: "Аталышы",
      problem: "Көйгөй",
      solution: "Чечим",
      results: "Натыйжалар",
      team: "Команда",
    },
    article: {
      sections: [
        "Аннотация",
        "Негизги сөздөр",
        "Киришүү",
        "Адабияттарга сереп",
        "Материалдар жана ыкмалар",
        "Натыйжалар",
        "Талкуулоо",
        "Корутунду",
        "Адабияттардын тизмеси",
      ],
      topic: "Тема",
      field: "Тармак",
      results: "Натыйжалар",
      doc: "Макала",
    },
    novelty: {
      close:
        "Реестрде сүрөттөмөсү байкаларлык окшош долбоор бар. Идеяңыз эмнеси менен айырмаланарын так көрсөтүңүз.",
      partial:
        "Реестрде сүрөттөмөсү жарым-жартылай окшош долбоорлор бар. Идеяңыз эмнеси менен айырмаланарын көрсөтүп, рыноктогу аналогдорду текшериңиз.",
      none: "Платформанын реестринен окшош сүрөттөмөлөр табылган жок. Бул идея рынок үчүн жаңы дегенди билдирбейт: аналогдорду текшериңиз.",
      suggestions: [
        "Максаттуу колдонуучуну тарытыңыз",
        "Өлчөнө турган таасирди көрсөтүңүз",
        "Аналогдор менен салыштыруу таблицасын кошуңуз",
      ],
    },
  },
  fr: {
    answerIn: "французском",
    tutor: {
      refuse: (level) =>
        `Dans ce devoir, l’IA ne rédige pas le texte du travail à votre place (niveau de politique ${level}). Mais je peux vous aider autrement : expliquer les notions, poser des questions qui orientent et aider à faire un plan. Par quoi commençons-nous ?`,
      notFound:
        "Aucun passage correspondant n’a été trouvé dans les supports du cours. Reformulez la question ou écrivez à l’enseignant.",
      head: "Voici ce que disent les supports du cours :",
      tail: "_Mode sans IA : la réponse est composée de passages des supports du cours._",
    },
    levels: {
      1: "Niveau 1 — sans IA : le travail se fait sans IA générative.",
      2: "Niveau 2 — IA pour planifier : on peut discuter des idées, du plan et des sources, mais l’étudiant rédige lui-même le texte et les solutions.",
      3: "Niveau 3 — IA pour réviser : l’étudiant peut demander des commentaires sur son propre brouillon et une correction de la langue ; le contenu reste le sien.",
      4: "Niveau 4 — IA coautrice : des parties peuvent être générées, avec vérification et une mention claire de ce qu’a fait l’IA.",
      5: "Niveau 5 — recherche avec l’IA : l’IA est utilisée librement et son usage est décrit.",
    },
    grade: {
      criterion: "Qualité générale du travail",
      weak: "Peu traité : le texte contient peu de notions clés du critère.",
      covered: "Le critère est traité dans l’ensemble.",
      short:
        "Le travail est court : développez davantage les points clés du devoir et donnez des exemples.",
      fine: "Le travail couvre les points principaux du devoir. Renforcez l’argumentation sur les critères signalés comme faibles.",
      concern:
        "Brouillon sans IA : les points sont estimés d’après les mots clés et la longueur, vérifiez donc vous-même chaque critère.",
    },
    syllabus: {
      title: "SYLLABUS",
      info: "1. Informations sur le cours",
      teacher: "2. Enseignant",
      goal: "3. Objectif du cours",
      outcomes: "4. Acquis d’apprentissage",
      prereq: "5. Prérequis et cours suivants",
      plan: "6. Plan des thèmes",
      assessment: "7. Modalités d’évaluation",
      scale: "8. Barème de notation",
      policy: "9. Règles du cours et intégrité académique",
      literature: "10. Bibliographie",
      code: "Code",
      credits: "Crédits (ECTS)",
      unit: "Département / programme",
      term: "Semestre",
      language: "Langue d’enseignement",
      fill: "_À compléter._",
      outcomesHint: "_Formulez les acquis avec les verbes de la taxonomie de Bloom._",
      prereqHint: "_À préciser par le département._",
      week: "Semaine",
      topic: "Thème",
      tasks: "Devoirs",
      assessmentText: (weight, rest, min) =>
        `Note finale = note d’admission × ${weight} + examen × ${rest}. La note d’admission est la moyenne de CI1 et CI2. L’admission à l’examen exige une note d’au moins ${min}.`,
      element: "Élément",
      period: "Période",
      weight: "Poids",
      points: "Points",
      letter: "Lettre",
      policyText:
        "Les travaux sont rédigés sur la plateforme : l’historique de rédaction, les collages et le journal de l’IA sont visibles par l’enseignant. Le rapport de similarité est un signal pour un entretien, pas un verdict. L’usage de l’IA est indiqué dans une déclaration jointe à chaque travail.",
      literatureHint: "_Ajoutez les lectures principales et complémentaires._",
    },
    document: {
      fill: "_Remplissez cette section._",
      offline:
        "> Le modèle a été créé sans IA. Vérifiez les exigences de l’appel sur le site officiel.",
    },
    viva: {
      explain: (sentence) => `Expliquez avec vos propres mots : « ${sentence} »`,
      understanding: "compréhension",
      redo: "Que feriez-vous autrement si vous recommenciez, et pourquoi ?",
      reflection: "réflexion",
    },
    application: {
      title: "Titre",
      problem: "Problème",
      solution: "Solution",
      results: "Résultats",
      team: "Équipe",
    },
    article: {
      sections: [
        "Résumé",
        "Mots clés",
        "Introduction",
        "Revue de la littérature",
        "Matériels et méthodes",
        "Résultats",
        "Discussion",
        "Conclusion",
        "Références",
      ],
      topic: "Thème",
      field: "Domaine",
      results: "Résultats",
      doc: "Article",
    },
    novelty: {
      close:
        "Le registre contient un projet à la description nettement similaire. Montrez clairement en quoi votre idée diffère.",
      partial:
        "Le registre contient des projets aux descriptions en partie similaires. Montrez en quoi votre idée diffère et vérifiez les alternatives sur le marché.",
      none: "Aucune description similaire n’a été trouvée dans le registre de la plateforme. Cela ne veut pas dire que l’idée est nouvelle pour le marché : vérifiez les alternatives.",
      suggestions: [
        "Précisez l’utilisateur cible",
        "Montrez un effet mesurable",
        "Ajoutez un tableau comparatif avec les alternatives",
      ],
    },
  },
  it: {
    answerIn: "итальянском",
    tutor: {
      refuse: (level) =>
        `In questo compito l’IA non scrive il testo del lavoro al posto tuo (livello della policy ${level}). Ma posso aiutarti in altri modi: spiegare i concetti, farti domande guida e aiutarti con un piano. Da dove cominciamo?`,
      notFound:
        "Nei materiali del corso non è stato trovato nessun passaggio pertinente. Riformula la domanda o scrivi al docente.",
      head: "Ecco cosa dicono i materiali del corso:",
      tail: "_Modalità senza IA: la risposta è composta da passaggi dei materiali del corso._",
    },
    levels: {
      1: "Livello 1 — senza IA: il lavoro si svolge senza IA generativa.",
      2: "Livello 2 — IA per pianificare: si possono discutere idee, piano e fonti, ma il testo e le soluzioni li scrive lo studente.",
      3: "Livello 3 — IA per rivedere: lo studente può chiedere commenti sulla propria bozza e una revisione linguistica; il contenuto resta suo.",
      4: "Livello 4 — IA come coautrice: alcune parti possono essere generate, con verifica e indicazione chiara di ciò che ha fatto l’IA.",
      5: "Livello 5 — ricerca con l’IA: l’IA si usa liberamente e il suo uso viene descritto.",
    },
    grade: {
      criterion: "Qualità complessiva del lavoro",
      weak: "Trattato poco: il testo contiene pochi concetti chiave del criterio.",
      covered: "Nel complesso il criterio è trattato.",
      short:
        "Il lavoro è breve: sviluppa meglio i punti chiave del compito e porta degli esempi.",
      fine: "Il lavoro tratta i punti principali del compito. Rafforza l’argomentazione sui criteri segnalati come deboli.",
      concern:
        "Bozza senza IA: i punti sono stimati in base alle parole chiave e alla lunghezza, quindi verifica tu ogni criterio.",
    },
    syllabus: {
      title: "SYLLABUS",
      info: "1. Informazioni sul corso",
      teacher: "2. Docente",
      goal: "3. Obiettivo del corso",
      outcomes: "4. Risultati di apprendimento",
      prereq: "5. Prerequisiti e corsi successivi",
      plan: "6. Piano degli argomenti",
      assessment: "7. Modalità di valutazione",
      scale: "8. Scala di valutazione",
      policy: "9. Regole del corso e integrità accademica",
      literature: "10. Bibliografia",
      code: "Codice",
      credits: "Crediti (ECTS)",
      unit: "Dipartimento / corso di studio",
      term: "Semestre",
      language: "Lingua di insegnamento",
      fill: "_Da completare._",
      outcomesHint: "_Formula i risultati con i verbi della tassonomia di Bloom._",
      prereqHint: "_Da precisare a cura del dipartimento._",
      week: "Settimana",
      topic: "Argomento",
      tasks: "Compiti",
      assessmentText: (weight, rest, min) =>
        `Voto finale = voto di ammissione × ${weight} + esame × ${rest}. Il voto di ammissione è la media di PI1 e PI2. Per essere ammessi all’esame serve un voto di almeno ${min}.`,
      element: "Elemento",
      period: "Periodo",
      weight: "Peso",
      points: "Punti",
      letter: "Lettera",
      policyText:
        "I lavori si scrivono sulla piattaforma: la cronologia di scrittura, gli incollaggi e il registro dell’IA sono visibili al docente. Il rapporto di somiglianza è un segnale per un colloquio, non un verdetto. L’uso dell’IA viene indicato in una dichiarazione allegata a ogni lavoro.",
      literatureHint: "_Aggiungi la bibliografia di base e quella di approfondimento._",
    },
    document: {
      fill: "_Compila questa sezione._",
      offline:
        "> Il modello è stato creato senza IA. Verifica i requisiti del bando sul sito ufficiale.",
    },
    viva: {
      explain: (sentence) => `Spiega con parole tue: «${sentence}»`,
      understanding: "comprensione",
      redo: "Cosa faresti diversamente se ricominciassi, e perché?",
      reflection: "riflessione",
    },
    application: {
      title: "Titolo",
      problem: "Problema",
      solution: "Soluzione",
      results: "Risultati",
      team: "Team",
    },
    article: {
      sections: [
        "Abstract",
        "Parole chiave",
        "Introduzione",
        "Revisione della letteratura",
        "Materiali e metodi",
        "Risultati",
        "Discussione",
        "Conclusioni",
        "Bibliografia",
      ],
      topic: "Argomento",
      field: "Ambito",
      results: "Risultati",
      doc: "Articolo",
    },
    novelty: {
      close:
        "Nel registro c’è un progetto con una descrizione molto simile. Mostra chiaramente in cosa si distingue la tua idea.",
      partial:
        "Nel registro ci sono progetti con descrizioni in parte simili. Mostra in cosa si distingue la tua idea e verifica le alternative sul mercato.",
      none: "Nel registro della piattaforma non sono state trovate descrizioni simili. Ciò non significa che l’idea sia nuova per il mercato: verifica le alternative.",
      suggestions: [
        "Restringi l’utente target",
        "Mostra un effetto misurabile",
        "Aggiungi una tabella di confronto con le alternative",
      ],
    },
  },
};
