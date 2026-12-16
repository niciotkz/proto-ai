import type { Locale } from "@/lib/locale";

// The landing presentation about the two courses: why there are two stages, what stage I
// (agentic development) gives, the selection, and stage II (three years, up to production).
export type RolloutShare = { label: string; value: string; text: string };
export type TwoCoursesDeck = {
  button: string;
  ui: { back: string; prev: string; next: string; fullscreen: string; of: string };
  cover: { kicker: string; title: string; subtitle: string; lead: string; stage1: string; stage2: string; points: { title: string; text: string }[] };
  why: {
    kicker: string; title: string; lead: string; done: string; next: string;
    // The share before is of those who did not know, the share after of those who can do it.
    result: { title: string; stats: { value?: string; name: string; text: string }[]; before: RolloutShare; after: RolloutShare };
    rollout: { title: string; steps: string[] };
    queue: { title: string; groups: string[] };
    years: { year: string; stage: string }[];
  };
  stage1: { title: string; facts: string[]; points: string[] };
  topics1: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  topics2: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  skills: { kicker: string; title: string; items: string[]; groups: { title: string; items: string[] }[] };
  selection: { kicker: string; title: string; lead: string; steps: string[] };
  // On slide 4 the rows are the engineering modules and the year's own line; the third row takes
  // its name from the years' disciplines.
  stage2: { kicker: string; title: string; lead: string; label: string; facts: string[]; from: string; to: string; rows: [string, string]; years: { year: string; text: string; focus: string; disciplines: { title: string; items: string[] } }[] };
  // Slide 5 sums the path up with the numbers of the slides before it. A head may open with a number;
  // "out" is what the student leaves a step with, and on the last step where the product goes next.
  path: { kicker: string; title: string; facts: string[]; out: string; next: string; steps: { label: string; head: string; text?: string; out: string[] }[] };
  // Slide 6 compares what counts in three regions, then the levels an answer shows. The bars are
  // drawn to worldFigures, so a number changes there and in every language.
  world: {
    kicker: string; title: string;
    regions: { name: string; text: string; chips: string[]; chart: string; bars: { value: string; label: string }[] }[];
    levels: { title: string; items: { name: string; text: string }[] };
    sources: string;
  };
  certificate: { kicker: string; label: string; title: string; course: string; awarded: string; topicsTitle: string; note: string };
  end: { kicker: string; title: string; lead: string; primary: string; secondary: string };
};

// Slide 6, by region: the whole that a full bar stands for and the numbers. The last region has one
// number, in thousands, so it gets no bar. Each region has one of worldSources, in the same order.
export const worldFigures = [
  { whole: 100, values: [73, 42] },
  { whole: 618, values: [95, 618] },
  { whole: 697, values: [697] },
];
export const worldSources = [
  { name: "NACE", url: "https://naceweb.org/job-market/trends-and-predictions/employer-use-of-skills-based-hiring-practices-grows" },
  { name: "China Economic Information Service", url: "https://www.cnfin.com/xy-lb/detail/20260630/4433503_1.html" },
  { name: "gov.kz", url: "https://www.gov.kz/memleket/entities/sci/press/news/details/1246581?lang=ru" },
];

const ru: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "На главную", prev: "Назад", next: "Далее", fullscreen: "Во весь экран", of: "из" },
  cover: {
    kicker: "Proto AI · два этапа",
    title: "От идеи до продакшена в два этапа",
    subtitle: "Новая модель интеграции ИИ в образовательный процесс",
    lead: "Педагогическая ИИ-инженерия для студентов гуманитарных специальностей.",
    stage1: "Этап I · от профессиональной проблемы до инновационного прототипа",
    stage2: "Этап II · от прототипа до продакшена",
    points: [
      { title: "Обратный метод", text: "Не от теории к практике, а от живой проблемы — к прототипу. Он и становится основой продукта, науки, стартапа." },
      { title: "ИИ — лишь средство", text: "Главный навык — не сделать «что-то с ИИ», а увидеть дефицит, собрать решение и проверить его на практике." },
      { title: "Продуктовое мышление", text: "Сначала реальная боль конкретного ученика и учителя, потом рабочий сервис — и только за ним код, архитектура и питч." },
    ],
  },
  why: {
    kicker: "План внедрения",
    title: "От обучения — к расписанию",
    lead: "В идеале студент делает прототип с 1-го курса и развивает его четыре года — до продакшена.",
    done: "Что уже сделано",
    next: "Что дальше",
    result: {
      title: "1-й семестр",
      stats: [
        { value: "11", name: "групп", text: "факультета физики и математики" },
        { value: "36", name: "часов", text: "обучения на 4-м курсе" },
        { name: "Прототипы", text: "есть у студентов к диплому" },
      ],
      before: { label: "До курса", value: "95%", text: "студентов не знали, что такое ИИ-агентная разработка, пользовались ИИ как чатом" },
      after: { label: "Сейчас", value: "100%", text: "могут делать AI-решения на основе агентной разработки" },
    },
    rollout: { title: "Со 2-го семестра", steps: ["Курс в расписании", "Курс в Платонусе", "Апробация прототипов на практике"] },
    queue: { title: "На очереди", groups: ["ППС", "1-й курс бакалавриата", "Докторанты", "Магистранты", "Сотрудники вуза"] },
    years: [{ year: "1 курс", stage: "прототип" }, { year: "2 курс", stage: "развитие" }, { year: "3 курс", stage: "развитие" }, { year: "4 курс", stage: "продакшен" }],
  },
  stage1: {
    title: "AI агентная разработка: от профессиональной проблемы до инновационного прототипа",
    facts: ["5 модулей", "36 часов", "любая специальность"],
    points: [
      "Найти живую проблему в своей профессии",
      "Поставить задачу ИИ-агенту и проверить его код",
      "Провести апробацию на реальных людях",
      "Защитить прототип с доказанной новизной",
    ],
  },
  topics1: {
    "kicker": "Основные темы · этап I",
    "title": "От проблемы к проверенному прототипу",
    "groups": [
      {
        "title": "Проблема и идея",
        "items": [
          "Потребности пользователей",
          "Поиск аналогов и новизна",
          "Техническое задание"
        ]
      },
      {
        "title": "ИИ и разработка",
        "items": [
          "LLM и промпты",
          "Работа с ИИ-агентом",
          "Проверка кода и прототип"
        ]
      },
      {
        "title": "Проверка и защита",
        "items": [
          "Апробация и обратная связь",
          "Стоимость, польза и риски",
          "Доказательства и защита"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Основные темы · этап II",
    "title": "Модули программы Proto AI Engineering",
    "groups": [
      {
        "title": "База",
        "items": [
          "Python и инженерная практика",
          "Математика для ИИ",
          "SQL и подготовка данных"
        ]
      },
      {
        "title": "Модели",
        "items": [
          "Машинное обучение",
          "Нейросети и LLM",
          "Промпты, RAG и инструменты"
        ]
      },
      {
        "title": "Надёжность",
        "items": [
          "Оценка качества моделей",
          "API, тесты и безопасность",
          "Мониторинг и продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория и позиционирование", "Каналы продвижения", "Аналитика и рост продукта"] },
      { title: "Наука", items: ["Гипотезы и эксперименты", "Научная статья и публикация", "Гранты и исследовательский проект"] },
      { title: "Стартап", items: ["Бизнес-модель и рынок", "Командообразование и роли", "Акселераторы и инвестиции", "Питч и запуск стартапа"] }
    ]
  },
  skills: {
    kicker: "Этап I · основные темы",
    title: "От кастдева до своего продукта",
    groups: [
      { title: "Проблема и CustDev", items: ["Кастдев-интервью · The Mom Test", "JTBD и 5 «почему»", "Потребности и проверка гипотез"] },
      { title: "Идея и проектирование", items: ["Аналоги, новизна и права", "Baseline и метрики успеха", "Техническое задание и MVP"] },
      { title: "ИИ и агентная разработка", items: ["LLM, промпты и контекст", "ИИ-агенты и делегирование", "Codex, Git и архитектура"] },
      { title: "Прототип и надёжность", items: ["Проверка кода и тестирование", "Безопасность и личные данные", "Публикация и документация"] },
      { title: "Бэкенд и деплой", items: ["Сервер, API и база данных", "Деплой на серверы в Казахстане", "Безопасность, доступы и бэкапы"] },
      { title: "Pitch Day и защита", items: ["Питч-дек и живая демонстрация", "Защита и вопросы комиссии", "Командная работа и роли"] },
    ],
    items: [
      "Работать с ИИ-агентами как с командой",
      "Превращать проблему в техническое задание",
      "Проверять результат, а не верить ему",
      "Собирать и показывать прототип",
      "Считать стоимость и пользу решения",
      "Защищать идею перед комиссией",
    ],
  },
  selection: {
    kicker: "Отбор",
    title: "Дальше идут самые мотивированные",
    lead: "На второй этап студенты попадают по отбору: по результатам первого этапа и своему прототипу.",
    steps: ["Прототип и апробация", "Защита проекта", "Решение комиссии"],
  },
  stage2: {
    kicker: "Этап II",
    title: "Proto AI Engineering: от прототипа до продакшена",
    lead: "Не только теория, а живое применение знаний в своём продукте",
    label: "Всё наслаивается на ваш прототип",
    facts: ["30 недель в двух семестрах"],
    from: "Прототип",
    to: "Продакшен",
    rows: ["Модули инженерии", "Линия года"],
    years: [
      { year: "1 год", text: "Python, инженерная практика, математика для ИИ и данные", focus: "Маркетинг: аудитория и позиционирование", disciplines: { title: "Вузовские дисциплины", items: ["Алгебра", "Физика", "Теория вероятностей", "Маркетинг"] } },
      { year: "2 год", text: "Машинное обучение, нейросети и LLM, приложения на LLM", focus: "Наука: эксперименты, статьи и гранты", disciplines: { title: "Вузовские дисциплины", items: ["Английский язык", "Философия", "Психология", "Педагогика"] } },
      { year: "3 год", text: "Оценка качества, продакшен и запуск продукта", focus: "Стартап: акселераторы, инвестиции и питч", disciplines: { title: "Вузовские дисциплины", items: ["Право и этика ИИ", "Экономика и финансы продукта", "Менеджмент", "Предпринимательство"] } },
    ],
  },
  path: {
    kicker: "Итог · весь путь",
    title: "Один продукт от начала до конца",
    facts: ["2 этапа", "4 года учёбы"],
    out: "На выходе",
    next: "Куда дальше",
    steps: [
      { label: "Этап I", head: "36 часов", text: "Прототип с ИИ-агентом", out: ["Прототип", "Сертификат"] },
      { label: "Отбор", head: "Лучшие проекты", out: ["Место на этапе II"] },
      { label: "Этап II", head: "3 года инженерии", text: "База, модели, надёжность", out: ["Статья", "Аналитика", "Питч"] },
      { label: "Продакшен", head: "Готовый продукт", text: "Вырос из вашего прототипа", out: ["Наука", "Стартап", "Астана Хаб"] },
    ],
  },
  world: {
    kicker: "США · Китай · Казахстан",
    title: "ИИ и образование",
    regions: [
      { name: "США", text: "Работодатели всё чаще спрашивают", chips: ["GPA", "цвет диплома", "что сделано с ИИ"], chart: "Отбирают по GPA", bars: [{ value: "73%", label: "2019" }, { value: "42%", label: "2026" }] },
      { name: "Китай", text: "Государство даёт гранты", chips: ["1 человек", "ИИ", "продакшен"], chart: "Хабы для соло-компаний с ИИ", bars: [{ value: "95", label: "начало 2026" }, { value: "618", label: "июнь 2026" }] },
      { name: "Казахстан", text: "Государство учит массово, развивает ИИ и запускает ИИ-программы", chips: ["сертификат", "свой продукт"], chart: "Сертификаты по ИИ", bars: [{ value: "697 тыс.", label: "июнь 2026" }] },
    ],
    levels: { title: "Ответ показывает уровень", items: [
      { name: "Слайды, картинки, сайты", text: "просто генерация" },
      { name: "Прототип", text: "решает реальную проблему" },
      { name: "Продакшен", text: "есть пользователи" },
      { name: "Монетизация", text: "за продукт платят" },
    ] },
    sources: "Источники",
  },
  certificate: {
    kicker: "Этап I · сертификат",
    label: "Сертификат",
    title: "о прохождении курса",
    course: "ИИ-разработка: от профессиональной проблемы до инновационного прототипа",
    awarded: "Выдаётся после защиты прототипа на Pitch Day",
    topicsTitle: "Освоенные темы",
    note: "Proto AI · этап I · 5 модулей",
  },
  end: {
    kicker: "Ваш ход",
    title: "Начните с первого этапа",
    lead: "Найдите проблему в своей профессии — и соберите первый прототип уже на этом курсе.",
    primary: "Начать обучение",
    secondary: "Смотреть программу",
  },
};

const kk: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "Басты бетке", prev: "Артқа", next: "Әрі қарай", fullscreen: "Толық экран", of: "/" },
  cover: {
    kicker: "Proto AI · екі кезең",
    title: "Идеядан продакшенге дейін екі кезеңде",
    subtitle: "ЖИ-ді білім беру үдерісіне интеграциялаудың жаңа моделі",
    lead: "Гуманитарлық мамандық студенттеріне арналған педагогикалық ЖИ-инженерия.",
    stage1: "I кезең · кәсіби мәселеден инновациялық прототипке дейін",
    stage2: "II кезең · прототиптен продакшенге дейін",
    points: [
      { title: "Кері әдіс", text: "Теориядан практикаға емес, өзекті мәселеден прототипке қарай жүреміз. Дәл осы прототип өнімнің, ғылымның, стартаптың негізіне айналады." },
      { title: "ЖИ — тек құрал", text: "Басты дағды — «ЖИ-мен бірдеңе» жасау емес, олқылықты көріп, шешім құрастырып, оны практикада тексеру." },
      { title: "Өнім маманындай ойлау", text: "Алдымен нақты оқушы мен мұғалімнің шынайы ауыртпалығы, содан кейін жұмыс істейтін сервис, ал код, архитектура және питч — содан соң ғана." },
    ],
  },
  why: {
    kicker: "Енгізу жоспары",
    title: "Оқытудан — сабақ кестесіне",
    lead: "Идеалда студент 1-курстан бастап прототип жасайды және оны төрт жыл бойы продакшенге дейін дамытады.",
    done: "Не істелді",
    next: "Алда не бар",
    result: {
      title: "1-семестр",
      stats: [
        { value: "11", name: "топ", text: "физика және математика факультетінен" },
        { value: "36", name: "сағат", text: "4-курс студенттерін оқыту" },
        { name: "Прототиптер", text: "дипломдық жұмысқа арналған" },
      ],
      before: { label: "Курсқа дейін", value: "95%", text: "студенттер ЖИ агенттік әзірлеудің не екенін білмеді, ЖИ-ді чат ретінде пайдаланды" },
      after: { label: "Қазір", value: "100%", text: "агенттік әзірлеу негізінде ЖИ-шешімдер жасай алады" },
    },
    rollout: { title: "2-семестрден бастап", steps: ["Курс сабақ кестесінде", "Курс Платонуста", "Прототиптердің практикадағы апробациясы"] },
    queue: { title: "Кезекте", groups: ["ПОҚ", "Бакалавриаттың 1-курсы", "Докторанттар", "Магистранттар", "Университет қызметкерлері"] },
    years: [{ year: "1-курс", stage: "прототип" }, { year: "2-курс", stage: "дамыту" }, { year: "3-курс", stage: "дамыту" }, { year: "4-курс", stage: "продакшен" }],
  },
  stage1: {
    title: "AI агенттік әзірлеу: кәсіби мәселеден инновациялық прототипке дейін",
    facts: ["5 модуль", "36 сағат", "кез келген мамандық"],
    points: [
      "Кәсібіңіздегі өзекті мәселені табу",
      "ЖИ-агентке тапсырма беріп, оның кодын тексеру",
      "Нақты адамдармен апробация жүргізу",
      "Жаңалығы дәлелденген прототипті қорғау",
    ],
  },
  topics1: {
    "kicker": "Негізгі тақырыптар · I кезең",
    "title": "Мәселеден тексерілген прототипке",
    "groups": [
      {
        "title": "Мәселе және идея",
        "items": [
          "Пайдаланушы қажеттіліктері",
          "Баламалар мен жаңалық",
          "Техникалық тапсырма"
        ]
      },
      {
        "title": "ЖИ және әзірлеу",
        "items": [
          "LLM және промпттар",
          "ЖИ-агентпен жұмыс",
          "Кодты тексеру және прототип"
        ]
      },
      {
        "title": "Тексеру және қорғау",
        "items": [
          "Апробация және кері байланыс",
          "Құн, пайда және тәуекелдер",
          "Дәлелдер және қорғау"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Негізгі тақырыптар · II кезең",
    "title": "Proto AI Engineering бағдарламасының модульдері",
    "groups": [
      {
        "title": "Негіз",
        "items": [
          "Python және инженерлік тәжірибе",
          "ЖИ үшін математика",
          "SQL және деректерді дайындау"
        ]
      },
      {
        "title": "Модельдер",
        "items": [
          "Машиналық оқыту",
          "Нейрожелілер және LLM",
          "Промпттар, RAG және құралдар"
        ]
      },
      {
        "title": "Сенімділік",
        "items": [
          "Модель сапасын бағалау",
          "API, тесттер және қауіпсіздік",
          "Мониторинг және продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория және позициялау", "Ілгерілету арналары", "Аналитика және өнімнің өсуі"] },
      { title: "Ғылым", items: ["Гипотезалар мен эксперименттер", "Ғылыми мақала және жарияланым", "Гранттар және зерттеу жобасы"] },
      { title: "Стартап", items: ["Бизнес-модель және нарық", "Команда құру және рөлдер", "Акселераторлар, инвестициялар", "Питч және стартапты іске қосу"] }
    ]
  },
  skills: {
    kicker: "I кезең · негізгі тақырыптар",
    title: "Кастдевтен өз өніміңізге дейін",
    groups: [
      { title: "Мәселе және CustDev", items: ["Кастдев-сұхбат · The Mom Test", "JTBD және 5 «неге»", "Қажеттіліктер мен гипотезалар"] },
      { title: "Идея және жобалау", items: ["Баламалар, жаңалық және құқықтар", "Baseline және табыс метрикалары", "Техникалық тапсырма және MVP"] },
      { title: "ЖИ және агенттік әзірлеу", items: ["LLM, промпттар және контекст", "ЖИ-агенттер және міндеттерді бөлу", "Codex, Git және архитектура"] },
      { title: "Прототип және сенімділік", items: ["Кодты тексеру және тестілеу", "Қауіпсіздік және жеке деректер", "Жариялау және құжаттама"] },
      { title: "Бэкенд және деплой", items: ["Сервер, API және дерекқор", "Қазақстан серверлеріне деплой", "Қауіпсіздік, рұқсаттар, көшірмелер"] },
      { title: "Pitch Day және қорғау", items: ["Питч-дек және тікелей көрсетілім", "Қорғау, комиссия сұрақтары", "Командалық жұмыс және рөлдер"] },
    ],
    items: [
      "ЖИ-агенттермен команда ретінде жұмыс істеу",
      "Мәселені техникалық тапсырмаға айналдыру",
      "Нәтижеге сенбей, оны тексеру",
      "Прототипті жинап, көрсету",
      "Шешімнің құны мен пайдасын есептеу",
      "Идеяны комиссия алдында қорғау",
    ],
  },
  selection: {
    kicker: "Іріктеу",
    title: "Әрі қарай ең ынталылары өтеді",
    lead: "Екінші кезеңге студенттер іріктеу арқылы түседі: бірінші кезеңнің нәтижелері мен өз прототипі бойынша.",
    steps: ["Прототип және апробация", "Жобаны қорғау", "Комиссия шешімі"],
  },
  stage2: {
    kicker: "II кезең",
    title: "Proto AI Engineering: прототиптен продакшенге дейін",
    lead: "Тек теория емес, білімді өз өніміңізде нақты қолдану",
    label: "Бәрі сіздің прототипіңізге кірігеді",
    facts: ["30 апта, екі семестр"],
    from: "Прототип",
    to: "Продакшен",
    rows: ["Инженерия модульдері", "Жыл бағыты"],
    years: [
      { year: "1 жыл", text: "Python, инженерлік тәжірибе, ЖИ үшін математика және деректер", focus: "Маркетинг: аудитория және позициялау", disciplines: { title: "Университет пәндері", items: ["Алгебра", "Физика", "Ықтималдық теориясы", "Маркетинг"] } },
      { year: "2 жыл", text: "Машиналық оқыту, нейрожелілер мен LLM, LLM қосымшалары", focus: "Ғылым: эксперименттер, мақалалар, гранттар", disciplines: { title: "Университет пәндері", items: ["Ағылшын тілі", "Философия", "Психология", "Педагогика"] } },
      { year: "3 жыл", text: "Сапаны бағалау, продакшен және өнімді іске қосу", focus: "Стартап: акселераторлар, инвестициялар, питч", disciplines: { title: "Университет пәндері", items: ["ЖИ құқығы мен этикасы", "Өнім экономикасы мен қаржысы", "Менеджмент", "Кәсіпкерлік"] } },
    ],
  },
  path: {
    kicker: "Қорытынды · бүкіл жол",
    title: "Бір өнім басынан аяғына дейін",
    facts: ["2 кезең", "4 жыл оқу"],
    out: "Нәтижесі",
    next: "Әрі қарай",
    steps: [
      { label: "I кезең", head: "36 сағат", text: "ЖИ-агентпен прототип", out: ["Прототип", "Сертификат"] },
      { label: "Іріктеу", head: "Үздік жобалар", out: ["II кезеңнен орын"] },
      { label: "II кезең", head: "3 жыл инженерия", text: "Негіз, модельдер, сенімділік", out: ["Мақала", "Аналитика", "Питч"] },
      { label: "Продакшен", head: "Дайын өнім", text: "Прототипіңізден өсіп шықты", out: ["Ғылым", "Стартап", "Astana Hub"] },
    ],
  },
  world: {
    kicker: "АҚШ · Қытай · Қазақстан",
    title: "ЖИ және білім беру",
    regions: [
      { name: "АҚШ", text: "Жұмыс берушілер жиірек сұрайды", chips: ["GPA", "диплом түсі", "ЖИ-мен не жасалды"], chart: "GPA бойынша іріктейді", bars: [{ value: "73%", label: "2019" }, { value: "42%", label: "2026" }] },
      { name: "Қытай", text: "Мемлекет грант береді", chips: ["1 адам", "ЖИ", "продакшен"], chart: "ЖИ соло-компанияларына арналған хабтар", bars: [{ value: "95", label: "2026 жылдың басы" }, { value: "618", label: "2026 жылғы маусым" }] },
      { name: "Қазақстан", text: "Мемлекет жаппай оқытады, ЖИ-ді дамытады, ЖИ бағдарламаларын ашады", chips: ["сертификат", "өз өнімі"], chart: "ЖИ бойынша сертификаттар", bars: [{ value: "697 мың", label: "2026 жылғы маусым" }] },
    ],
    levels: { title: "Жауап деңгейді көрсетеді", items: [
      { name: "Слайд, сурет, сайт", text: "жай ғана генерация" },
      { name: "Прототип", text: "нақты мәселені шешеді" },
      { name: "Продакшен", text: "пайдаланушылары бар" },
      { name: "Монетизация", text: "өнімге ақша төленеді" },
    ] },
    sources: "Дереккөздер",
  },
  certificate: {
    kicker: "I кезең · сертификат",
    label: "Сертификат",
    title: "курсты аяқтағаны туралы",
    course: "ЖИ-әзірлеу: кәсіби мәселеден инновациялық прототипке дейін",
    awarded: "Pitch Day-де прототипті қорғағаннан кейін беріледі",
    topicsTitle: "Меңгерілген тақырыптар",
    note: "Proto AI · I кезең · 5 модуль",
  },
  end: {
    kicker: "Кезек сізде",
    title: "Бірінші кезеңнен бастаңыз",
    lead: "Кәсібіңіздегі мәселені тауып, алғашқы прототипті осы курста-ақ жинаңыз.",
    primary: "Оқуды бастау",
    secondary: "Бағдарламаны көру",
  },
};

const en: TwoCoursesDeck = {
  button: "Presentation",
  ui: { back: "Home", prev: "Back", next: "Next", fullscreen: "Full screen", of: "of" },
  cover: {
    kicker: "Proto AI · two stages",
    title: "From idea to production in two stages",
    subtitle: "A new model for integrating AI into education",
    lead: "Pedagogical AI engineering for humanities students.",
    stage1: "Stage I · from a professional problem to an innovative prototype",
    stage2: "Stage II · from prototype to production",
    points: [
      { title: "The reverse method", text: "Not from theory to practice, but from a real problem to a prototype. That prototype becomes the basis for a product, research or a startup." },
      { title: "AI is only a means", text: "The key skill is not making “something with AI” but spotting a gap, building a solution and testing it in practice." },
      { title: "Product thinking", text: "First the real pain point of a specific student and teacher, then a working service, and only then the code, architecture and pitch." },
    ],
  },
  why: {
    kicker: "Rollout plan",
    title: "From training to the timetable",
    lead: "Ideally, a student builds a prototype from year 1 and develops it for four years, all the way to production.",
    done: "What's done",
    next: "What's next",
    result: {
      title: "Semester 1",
      stats: [
        { value: "11", name: "groups", text: "from the Faculty of Physics and Mathematics" },
        { value: "36", name: "hours", text: "of training for 4th-year students" },
        { name: "Prototypes", text: "for students' diploma projects" },
      ],
      before: { label: "Before the course", value: "95%", text: "of students did not know what AI agentic development was and used AI as a chat" },
      after: { label: "Now", value: "100%", text: "can build AI solutions using agentic development" },
    },
    rollout: { title: "From semester 2", steps: ["The course in the timetable", "The course in Platonus", "Prototype pilots during the practicum"] },
    queue: { title: "Next in line", groups: ["Faculty", "1st-year bachelor's students", "Doctoral students", "Master's students", "University staff"] },
    years: [{ year: "Year 1", stage: "prototype" }, { year: "Year 2", stage: "development" }, { year: "Year 3", stage: "development" }, { year: "Year 4", stage: "production" }],
  },
  stage1: {
    title: "AI agentic development: from a professional problem to an innovative prototype",
    facts: ["5 modules", "36 hours", "any major"],
    points: [
      "Find a real problem in your profession",
      "Brief an AI agent and check its code",
      "Run a pilot with real people",
      "Defend a prototype with proven novelty",
    ],
  },
  topics1: {
    "kicker": "Core topics · stage I",
    "title": "From a problem to a tested prototype",
    "groups": [
      {
        "title": "Problem and idea",
        "items": [
          "User needs",
          "Alternatives and novelty",
          "Technical specification"
        ]
      },
      {
        "title": "AI and development",
        "items": [
          "LLMs and prompts",
          "Working with an AI agent",
          "Code review and prototype"
        ]
      },
      {
        "title": "Testing and defence",
        "items": [
          "Pilot and feedback",
          "Cost, value and risks",
          "Evidence and project defence"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Core topics · stage II",
    "title": "Proto AI Engineering programme modules",
    "groups": [
      {
        "title": "Foundations",
        "items": [
          "Python and engineering practice",
          "Mathematics for AI",
          "SQL and data preparation"
        ]
      },
      {
        "title": "Models",
        "items": [
          "Machine learning",
          "Neural networks and LLMs",
          "Prompts, RAG and tools"
        ]
      },
      {
        "title": "Reliability",
        "items": [
          "Model quality evaluation",
          "APIs, tests and security",
          "Monitoring and production"
        ]
      },
      { title: "Marketing", items: ["Audience and positioning", "Promotion channels", "Analytics and product growth"] },
      { title: "Science", items: ["Hypotheses and experiments", "Research paper and publication", "Grants and research projects"] },
      { title: "Startup", items: ["Business model and market", "Team building and roles", "Accelerators and investment", "Pitch and startup launch"] }
    ]
  },
  skills: {
    kicker: "Stage I · core topics",
    title: "From customer discovery to a product",
    groups: [
      { title: "Problem and CustDev", items: ["Discovery interviews · The Mom Test", "JTBD and the 5 whys", "User needs and hypothesis testing"] },
      { title: "Idea and design", items: ["Alternatives, novelty and IP rights", "Baseline and success metrics", "Technical specification and MVP"] },
      { title: "AI and agentic development", items: ["LLMs, prompts and context", "AI agents and delegation", "Codex, Git and architecture"] },
      { title: "Prototype and reliability", items: ["Code review and testing", "Safety and personal data", "Deployment and documentation"] },
      { title: "Backend and deployment", items: ["Server, APIs and database", "Deployment to Kazakhstan servers", "Security, access and backups"] },
      { title: "Pitch Day and defence", items: ["Pitch deck and live demo", "Defence and panel questions", "Teamwork and project roles"] },
    ],
    items: [
      "Work with AI agents as a team",
      "Turn a problem into a specification",
      "Check results instead of trusting them",
      "Build and demo a prototype",
      "Weigh a solution's cost and value",
      "Defend an idea before a panel",
    ],
  },
  selection: {
    kicker: "Selection",
    title: "The most motivated go on",
    lead: "Students enter stage II by selection, based on their stage I results and their prototype.",
    steps: ["Prototype and pilot", "Project defence", "Panel decision"],
  },
  stage2: {
    kicker: "Stage II",
    title: "Proto AI Engineering: from prototype to production",
    lead: "Not just theory, but hands-on use of knowledge in your own product",
    label: "Everything builds onto your prototype",
    facts: ["30 weeks in two semesters"],
    from: "Prototype",
    to: "Production",
    rows: ["Engineering modules", "Track of the year"],
    years: [
      { year: "Year 1", text: "Python, engineering practice, maths for AI and data", focus: "Marketing: audience and positioning", disciplines: { title: "University subjects", items: ["Algebra", "Physics", "Probability theory", "Marketing"] } },
      { year: "Year 2", text: "Machine learning, neural networks and LLMs, LLM applications", focus: "Science: experiments, papers and grants", disciplines: { title: "University subjects", items: ["English", "Philosophy", "Psychology", "Pedagogy"] } },
      { year: "Year 3", text: "Evaluating quality, production and product launch", focus: "Startup: accelerators, investment and pitch", disciplines: { title: "University subjects", items: ["AI law and ethics", "Product economics and finance", "Management", "Entrepreneurship"] } },
    ],
  },
  path: {
    kicker: "Summary · the whole path",
    title: "One product from start to finish",
    facts: ["2 stages", "4 years of study"],
    out: "Outcome",
    next: "Where next",
    steps: [
      { label: "Stage I", head: "36 hours", text: "Prototype with an AI agent", out: ["Prototype", "Certificate"] },
      { label: "Selection", head: "The best projects", out: ["A place in stage II"] },
      { label: "Stage II", head: "3 years of engineering", text: "Foundations, models, reliability", out: ["Paper", "Analytics", "Pitch"] },
      { label: "Production", head: "A finished product", text: "Grown from your prototype", out: ["Science", "Startup", "Astana Hub"] },
    ],
  },
  world: {
    kicker: "USA · China · Kazakhstan",
    title: "AI and education",
    regions: [
      { name: "USA", text: "Employers increasingly ask about", chips: ["GPA", "honours", "what you built with AI"], chart: "Screen by GPA", bars: [{ value: "73%", label: "2019" }, { value: "42%", label: "2026" }] },
      { name: "China", text: "The government gives grants", chips: ["1 person", "AI", "production"], chart: "Hubs for one-person AI companies", bars: [{ value: "95", label: "early 2026" }, { value: "618", label: "June 2026" }] },
      { name: "Kazakhstan", text: "The state trains at scale, develops AI and launches AI programs", chips: ["certificate", "own product"], chart: "AI certificates", bars: [{ value: "697K", label: "June 2026" }] },
    ],
    levels: { title: "The answer shows your level", items: [
      { name: "Slides, pictures, websites", text: "just generated" },
      { name: "Prototype", text: "solves a real problem" },
      { name: "Production", text: "has users" },
      { name: "Monetisation", text: "people pay for the product" },
    ] },
    sources: "Sources",
  },
  certificate: {
    kicker: "Stage I · certificate",
    label: "Certificate",
    title: "of course completion",
    course: "AI development: from a professional problem to an innovative prototype",
    awarded: "Awarded after defending the prototype at Pitch Day",
    topicsTitle: "Topics mastered",
    note: "Proto AI · stage I · 5 modules",
  },
  end: {
    kicker: "Your move",
    title: "Start with stage I",
    lead: "Find a problem in your profession and build your first prototype in this very course.",
    primary: "Start learning",
    secondary: "See the programme",
  },
};

const uz: TwoCoursesDeck = {
  button: "Taqdimot",
  ui: { back: "Bosh sahifa", prev: "Orqaga", next: "Keyingi", fullscreen: "Toʻliq ekran", of: "/" },
  cover: {
    kicker: "Proto AI · ikki bosqich",
    title: "Gʻoyadan ishlab chiqarishgacha ikki bosqichda",
    subtitle: "SI ni taʼlim jarayoniga integratsiya qilishning yangi modeli",
    lead: "Gumanitar mutaxassislik talabalari uchun pedagogik SI muhandisligi.",
    stage1: "I bosqich · kasbiy muammodan innovatsion prototipgacha",
    stage2: "II bosqich · prototipdan ishlab chiqarishgacha",
    points: [
      { title: "Teskari usul", text: "Nazariyadan amaliyotga emas, dolzarb muammodan prototipga boramiz. Aynan shu prototip mahsulot, ilm-fan va startapga asos boʻladi." },
      { title: "SI — faqat vosita", text: "Asosiy koʻnikma — «SI bilan nimadir» qilish emas, balki boʻshliqni koʻrish, yechim yigʻish va uni amalda tekshirish." },
      { title: "Mahsulot tafakkuri", text: "Avval aniq oʻquvchi va oʻqituvchining haqiqiy ogʻrigʻi, keyin ishlaydigan servis — kod, arxitektura va pitch esa shundan soʻnggina." },
    ],
  },
  why: {
    kicker: "Joriy etish rejasi",
    title: "Oʻqitishdan — dars jadvaliga",
    lead: "Ideal holda talaba 1-kurstdan boshlab prototip yaratadi va uni toʻrt yil davomida ishlab chiqarishgacha yetkazadi.",
    done: "Nima qilindi",
    next: "Bundan keyin nima",
    result: {
      title: "1-semestr",
      stats: [
        { value: "11", name: "guruh", text: "fizika va matematika fakultetidan" },
        { value: "36", name: "soat", text: "4-kurs talabalarini oʻqitish" },
        { name: "Prototiplar", text: "talabalarning diplom ishlari uchun" },
      ],
      before: { label: "Kursdan oldin", value: "95%", text: "talabalar SI agentli ishlab chiqish nima ekanini bilmagan, SIdan chat sifatida foydalangan" },
      after: { label: "Hozir", value: "100%", text: "agentli ishlab chiqish asosida SI yechimlarini yarata oladi" },
    },
    rollout: { title: "2-semestrdan", steps: ["Kurs dars jadvalida", "Kurs Platonusda", "Prototiplarning amaliyotdagi aprobatsiyasi"] },
    queue: { title: "Navbatda", groups: ["Oʻqituvchilar", "Bakalavriatning 1-kursi", "Doktorantlar", "Magistrantlar", "Universitet xodimlari"] },
    years: [{ year: "1-kurs", stage: "prototip" }, { year: "2-kurs", stage: "rivojlantirish" }, { year: "3-kurs", stage: "rivojlantirish" }, { year: "4-kurs", stage: "ishlab chiqarish" }],
  },
  stage1: {
    title: "AI agentli ishlab chiqish: kasbiy muammodan innovatsion prototipgacha",
    facts: ["5 modul", "36 soat", "har qanday mutaxassislik"],
    points: [
      "Kasbingizdagi dolzarb muammoni topish",
      "SI-agentga vazifa berish va uning kodini tekshirish",
      "Haqiqiy odamlar bilan aprobatsiya oʻtkazish",
      "Yangiligi isbotlangan prototipni himoya qilish",
    ],
  },
  topics1: {
    "kicker": "Asosiy mavzular · I bosqich",
    "title": "Muammodan tekshirilgan prototipgacha",
    "groups": [
      {
        "title": "Muammo va gʻoya",
        "items": [
          "Foydalanuvchi ehtiyojlari",
          "Analoglar va yangilik",
          "Texnik topshiriq"
        ]
      },
      {
        "title": "SI va ishlab chiqish",
        "items": [
          "LLM va promptlar",
          "SI-agent bilan ishlash",
          "Kodni tekshirish va prototip"
        ]
      },
      {
        "title": "Tekshirish va himoya",
        "items": [
          "Aprobatsiya va fikr-mulohaza",
          "Narx, foyda va xavflar",
          "Dalillar va loyiha himoyasi"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Asosiy mavzular · II bosqich",
    "title": "Proto AI Engineering dasturining modullari",
    "groups": [
      {
        "title": "Asos",
        "items": [
          "Python va muhandislik amaliyoti",
          "SI uchun matematika",
          "SQL va maʼlumotlarni tayyorlash"
        ]
      },
      {
        "title": "Modellar",
        "items": [
          "Mashinali oʻqitish",
          "Neyron tarmoqlar va LLM",
          "Promptlar, RAG va vositalar"
        ]
      },
      {
        "title": "Ishonchlilik",
        "items": [
          "Model sifatini baholash",
          "API, testlar va xavfsizlik",
          "Monitoring va ishlab chiqarish"
        ]
      },
      { title: "Marketing", items: ["Auditoriya va pozitsiyalash", "Targʻibot kanallari", "Tahlil va mahsulot oʻsishi"] },
      { title: "Ilm-fan", items: ["Gipotezalar va tajribalar", "Ilmiy maqola va nashr", "Grantlar va tadqiqot loyihasi"] },
      { title: "Startap", items: ["Biznes-model va bozor", "Jamoa tuzish va rollar", "Akseleratorlar va investitsiyalar", "Pitch va startapni ishga tushirish"] }
    ]
  },
  skills: {
    kicker: "I bosqich · asosiy mavzular",
    title: "Kastdevdan oʻz mahsulotingizgacha",
    groups: [
      { title: "Muammo va CustDev", items: ["Kastdev intervyusi · The Mom Test", "JTBD va 5 «nega»", "Ehtiyojlar va gipotezani tekshirish"] },
      { title: "Gʻoya va loyihalash", items: ["Analoglar, yangilik va huquqlar", "Baseline va muvaffaqiyat mezonlari", "Texnik topshiriq va MVP"] },
      { title: "SI va agentli ishlab chiqish", items: ["LLM, promptlar va kontekst", "SI-agentlar va vazifa taqsimoti", "Codex, Git va arxitektura"] },
      { title: "Prototip va ishonchlilik", items: ["Kodni tekshirish va testlash", "Xavfsizlik va shaxsiy maʼlumotlar", "Nashr qilish va hujjatlar"] },
      { title: "Bekend va deploy", items: ["Server, API va maʼlumotlar bazasi", "Qozogʻiston serverlariga deploy", "Xavfsizlik, ruxsatlar va zaxira"] },
      { title: "Pitch Day va himoya", items: ["Pitch-dek va jonli namoyish", "Himoya va komissiya savollari", "Jamoaviy ish va loyiha rollari"] },
    ],
    items: [
      "SI-agentlar bilan jamoa kabi ishlash",
      "Muammoni texnik topshiriqqa aylantirish",
      "Natijaga ishonmay, uni tekshirish",
      "Prototipni yigʻish va koʻrsatish",
      "Yechimning narxi va foydasini hisoblash",
      "Gʻoyani komissiya oldida himoya qilish",
    ],
  },
  selection: {
    kicker: "Saralash",
    title: "Eng gʻayratlilari davom etadi",
    lead: "Ikkinchi bosqichga talabalar saralash orqali kiradi: birinchi bosqich natijalari va oʻz prototipi boʻyicha.",
    steps: ["Prototip va aprobatsiya", "Loyiha himoyasi", "Komissiya qarori"],
  },
  stage2: {
    kicker: "II bosqich",
    title: "Proto AI Engineering: prototipdan ishlab chiqarishgacha",
    lead: "Faqat nazariya emas, bilimni oʻz mahsulotingizda amalda qoʻllash",
    label: "Barchasi sizning prototipingizga qoʻshiladi",
    facts: ["30 hafta, ikki semestr"],
    from: "Prototip",
    to: "Ishlab chiqarish",
    rows: ["Muhandislik modullari", "Yil yoʻnalishi"],
    years: [
      { year: "1-yil", text: "Python, muhandislik amaliyoti, SI uchun matematika va maʼlumotlar", focus: "Marketing: auditoriya va pozitsiyalash", disciplines: { title: "Universitet fanlari", items: ["Algebra", "Fizika", "Ehtimollik nazariyasi", "Marketing"] } },
      { year: "2-yil", text: "Mashinali oʻqitish, neyron tarmoqlar va LLM, LLM ilovalari", focus: "Ilm-fan: tajribalar, maqolalar va grantlar", disciplines: { title: "Universitet fanlari", items: ["Ingliz tili", "Falsafa", "Psixologiya", "Pedagogika"] } },
      { year: "3-yil", text: "Sifatni baholash, ishlab chiqarish va mahsulotni ishga tushirish", focus: "Startap: akseleratorlar, investitsiya va pitch", disciplines: { title: "Universitet fanlari", items: ["SI huquqi va etikasi", "Mahsulot iqtisodi va moliyasi", "Menejment", "Tadbirkorlik"] } },
    ],
  },
  path: {
    kicker: "Xulosa · butun yoʻl",
    title: "Bitta mahsulot boshidan oxirigacha",
    facts: ["2 bosqich", "4 yil oʻqish"],
    out: "Natija",
    next: "Keyingi yoʻl",
    steps: [
      { label: "I bosqich", head: "36 soat", text: "SI-agent bilan prototip", out: ["Prototip", "Sertifikat"] },
      { label: "Saralash", head: "Eng yaxshi loyihalar", out: ["II bosqichdan oʻrin"] },
      { label: "II bosqich", head: "3 yil muhandislik", text: "Asos, modellar, ishonchlilik", out: ["Maqola", "Tahlil", "Pitch"] },
      { label: "Ishlab chiqarish", head: "Tayyor mahsulot", text: "Prototipingizdan oʻsib chiqqan", out: ["Fan", "Startap", "Astana Hub"] },
    ],
  },
  world: {
    kicker: "AQSH · Xitoy · Qozogʻiston",
    title: "SI va taʼlim",
    regions: [
      { name: "AQSH", text: "Ish beruvchilar koʻproq soʻraydi", chips: ["GPA", "diplom rangi", "SI bilan nima yaratilgan"], chart: "GPA boʻyicha saralaydi", bars: [{ value: "73%", label: "2019" }, { value: "42%", label: "2026" }] },
      { name: "Xitoy", text: "Davlat grant beradi", chips: ["1 kishi", "SI", "ishlab chiqarish"], chart: "SI solo-kompaniyalari uchun xablar", bars: [{ value: "95", label: "2026-yil boshi" }, { value: "618", label: "2026-yil iyun" }] },
      { name: "Qozogʻiston", text: "Davlat ommaviy oʻqitadi, SIni rivojlantiradi va SI dasturlarini ishga tushiradi", chips: ["sertifikat", "oʻz mahsuloti"], chart: "SI boʻyicha sertifikatlar", bars: [{ value: "697 ming", label: "2026-yil iyun" }] },
    ],
    levels: { title: "Javob darajani koʻrsatadi", items: [
      { name: "Slaydlar, rasmlar, saytlar", text: "shunchaki generatsiya" },
      { name: "Prototip", text: "haqiqiy muammoni hal qiladi" },
      { name: "Ishlab chiqarish", text: "foydalanuvchilari bor" },
      { name: "Monetizatsiya", text: "mahsulot uchun pul toʻlanadi" },
    ] },
    sources: "Manbalar",
  },
  certificate: {
    kicker: "I bosqich · sertifikat",
    label: "Sertifikat",
    title: "kursni tamomlagani haqida",
    course: "SI bilan ishlab chiqish: kasbiy muammodan innovatsion prototipgacha",
    awarded: "Pitch Dayʼda prototip himoya qilingandan keyin beriladi",
    topicsTitle: "Oʻzlashtirilgan mavzular",
    note: "Proto AI · I bosqich · 5 modul",
  },
  end: {
    kicker: "Navbat sizda",
    title: "Birinchi bosqichdan boshlang",
    lead: "Kasbingizdagi muammoni toping va birinchi prototipni shu kursning oʻzida yigʻing.",
    primary: "Oʻqishni boshlash",
    secondary: "Dasturni koʻrish",
  },
};

const ky: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "Башкы бет", prev: "Артка", next: "Кийинки", fullscreen: "Толук экран", of: "/" },
  cover: {
    kicker: "Proto AI · эки баскыч",
    title: "Идеядан продакшенге чейин эки баскычта",
    subtitle: "ЖИни билим берүү процессине интеграциялоонун жаңы модели",
    lead: "Гуманитардык адистиктердин студенттери үчүн педагогикалык ЖИ-инженерия.",
    stage1: "I баскыч · кесиптик көйгөйдөн инновациялык прототипке чейин",
    stage2: "II баскыч · прототиптен продакшенге чейин",
    points: [
      { title: "Тескери ыкма", text: "Теориядан практикага эмес, актуалдуу көйгөйдөн прототипке карай барабыз. Дал ушул прототип продуктунун, илимдин, стартаптын негизи болуп калат." },
      { title: "ЖИ — курал гана", text: "Негизги көндүм — «ЖИ менен бир нерсе» жасоо эмес, боштукту көрүп, чечим түзүп, аны практикада текшерүү." },
      { title: "Продукт адисиндей ойлонуу", text: "Адегенде конкреттүү окуучу менен мугалимдин чыныгы кыйынчылыгы, андан кийин иштеген сервис, ал эми код, архитектура жана питч — андан соң гана." },
    ],
  },
  why: {
    kicker: "Ишке ашыруу планы",
    title: "Окутуудан — сабак кестесине",
    lead: "Идеалда студент 1-курстан тартып прототип түзөт жана аны төрт жыл бою продакшенге чейин өнүктүрөт.",
    done: "Эмне жасалды",
    next: "Алдыда эмне бар",
    result: {
      title: "1-семестр",
      stats: [
        { value: "11", name: "топ", text: "физика жана математика факультетинен" },
        { value: "36", name: "саат", text: "4-курстун студенттерин окутуу" },
        { name: "Прототиптер", text: "дипломдук иштер үчүн" },
      ],
      before: { label: "Курска чейин", value: "95%", text: "студенттер ЖИ агенттик иштеп чыгууну билген эмес, ЖИни чат катары колдонушкан" },
      after: { label: "Азыр", value: "100%", text: "агенттик иштеп чыгуу менен ЖИ-чечимдерди жасай алат" },
    },
    rollout: { title: "2-семестрден баштап", steps: ["Курс сабак кестесинде", "Курс Платонуста", "Прототиптердин практикадагы апробациясы"] },
    queue: { title: "Кезекте", groups: ["Окутуучулар", "Бакалавриаттын 1-курсу", "Докторанттар", "Магистранттар", "Университет кызматкерлери"] },
    years: [{ year: "1-курс", stage: "прототип" }, { year: "2-курс", stage: "өнүктүрүү" }, { year: "3-курс", stage: "өнүктүрүү" }, { year: "4-курс", stage: "продакшен" }],
  },
  stage1: {
    title: "AI агенттик иштеп чыгуу: кесиптик көйгөйдөн инновациялык прототипке чейин",
    facts: ["5 модуль", "36 саат", "каалаган адистик"],
    points: [
      "Кесиптеги актуалдуу көйгөйдү табуу",
      "ЖИ-агентке тапшырма берип, анын кодун текшерүү",
      "Чыныгы адамдар менен апробация өткөрүү",
      "Жаңылыгы далилденген прототипти коргоо",
    ],
  },
  topics1: {
    "kicker": "Негизги темалар · I баскыч",
    "title": "Көйгөйдөн текшерилген прототипке",
    "groups": [
      {
        "title": "Көйгөй жана идея",
        "items": [
          "Колдонуучунун муктаждыктары",
          "Аналогдор жана жаңылык",
          "Техникалык тапшырма"
        ]
      },
      {
        "title": "ЖИ жана иштеп чыгуу",
        "items": [
          "LLM жана промпттор",
          "ЖИ-агент менен иштөө",
          "Кодду текшерүү жана прототип"
        ]
      },
      {
        "title": "Текшерүү жана коргоо",
        "items": [
          "Апробация жана пикирлер",
          "Баа, пайда жана тобокелдиктер",
          "Далилдер жана долбоорду коргоо"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Негизги темалар · II баскыч",
    "title": "Proto AI Engineering программасынын модулдары",
    "groups": [
      {
        "title": "Негиз",
        "items": [
          "Python жана инженердик практика",
          "ЖИ үчүн математика",
          "SQL жана маалыматты даярдоо"
        ]
      },
      {
        "title": "Моделдер",
        "items": [
          "Машиналык окутуу",
          "Нейрон тармактар жана LLM",
          "Промпттор, RAG жана куралдар"
        ]
      },
      {
        "title": "Ишенимдүүлүк",
        "items": [
          "Моделдин сапатын баалоо",
          "API, тесттер жана коопсуздук",
          "Мониторинг жана продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория жана позициялоо", "Илгерилетүү каналдары", "Аналитика жана продукттун өсүшү"] },
      { title: "Илим", items: ["Гипотезалар жана эксперименттер", "Илимий макала жана жарыялоо", "Гранттар жана изилдөө долбоору"] },
      { title: "Стартап", items: ["Бизнес-модель жана рынок", "Команда түзүү жана ролдор", "Акселераторлор, инвестициялар", "Питч жана стартапты баштоо"] }
    ]
  },
  skills: {
    kicker: "I баскыч · негизги темалар",
    title: "Кастдевден өз продуктуңузга чейин",
    groups: [
      { title: "Көйгөй жана CustDev", items: ["Кастдев-маек · The Mom Test", "JTBD жана 5 «эмне үчүн»", "Муктаждыктар жана гипотезалар"] },
      { title: "Идея жана долбоорлоо", items: ["Аналогдор, жаңылык жана укуктар", "Baseline жана ийгилик метрикалары", "Техникалык тапшырма жана MVP"] },
      { title: "ЖИ жана агенттик иштеп чыгуу", items: ["LLM, промпттор жана контекст", "ЖИ-агенттер жана тапшырма бөлүшүү", "Codex, Git жана архитектура"] },
      { title: "Прототип жана ишенимдүүлүк", items: ["Кодду текшерүү жана тесттер", "Коопсуздук жана жеке маалымат", "Жарыялоо жана документтер"] },
      { title: "Бэкенд жана деплой", items: ["Сервер, API, маалымат базасы", "Казакстан серверлерине деплой", "Коопсуздук, уруксаттар, көчүрмөлөр"] },
      { title: "Pitch Day жана коргоо", items: ["Питч-дек жана жандуу көрсөтүү", "Коргоо, комиссиянын суроолору", "Командалык иш жана ролдор"] },
    ],
    items: [
      "ЖИ-агенттер менен команда катары иштөө",
      "Көйгөйдү техникалык тапшырмага айлантуу",
      "Натыйжага ишенбей, аны текшерүү",
      "Прототипти чогултуп, көрсөтүү",
      "Чечимдин баасын жана пайдасын эсептөө",
      "Идеяны комиссиянын алдында коргоо",
    ],
  },
  selection: {
    kicker: "Тандоо",
    title: "Андан ары эң шыктуулары өтөт",
    lead: "Экинчи баскычка студенттер тандоо аркылуу өтөт: биринчи баскычтын жыйынтыктары жана өз прототиби боюнча.",
    steps: ["Прототип жана апробация", "Долбоорду коргоо", "Комиссиянын чечими"],
  },
  stage2: {
    kicker: "II баскыч",
    title: "Proto AI Engineering: прототиптен продакшенге чейин",
    lead: "Теория гана эмес, билимди өз продуктуңузда иш жүзүндө колдонуу",
    label: "Баары сиздин прототибиңизге кошулат",
    facts: ["30 жума, эки семестр"],
    from: "Прототип",
    to: "Продакшен",
    rows: ["Инженерия модулдары", "Жыл багыты"],
    years: [
      { year: "1-жыл", text: "Python, инженердик практика, ЖИ үчүн математика жана маалыматтар", focus: "Маркетинг: аудитория жана позициялоо", disciplines: { title: "Университет дисциплиналары", items: ["Алгебра", "Физика", "Ыктымалдуулук теориясы", "Маркетинг"] } },
      { year: "2-жыл", text: "Машиналык окутуу, нейрон тармактар жана LLM, LLM колдонмолору", focus: "Илим: эксперименттер, макалалар, гранттар", disciplines: { title: "Университет дисциплиналары", items: ["Англис тили", "Философия", "Психология", "Педагогика"] } },
      { year: "3-жыл", text: "Сапатты баалоо, продакшен жана продуктту ишке киргизүү", focus: "Стартап: акселераторлор, инвестиция, питч", disciplines: { title: "Университет дисциплиналары", items: ["ЖИ укугу жана этикасы", "Продукт экономикасы жана каржысы", "Менеджмент", "Ишкердик"] } },
    ],
  },
  path: {
    kicker: "Жыйынтык · бүт жол",
    title: "Бир продукт башынан аягына чейин",
    facts: ["2 баскыч", "4 жыл окуу"],
    out: "Натыйжа",
    next: "Андан ары",
    steps: [
      { label: "I баскыч", head: "36 саат", text: "ЖИ-агент менен прототип", out: ["Прототип", "Сертификат"] },
      { label: "Тандоо", head: "Мыкты долбоорлор", out: ["II баскычтан орун"] },
      { label: "II баскыч", head: "3 жыл инженерия", text: "Негиз, моделдер, ишенимдүүлүк", out: ["Макала", "Аналитика", "Питч"] },
      { label: "Продакшен", head: "Даяр продукт", text: "Прототибиңизден өсүп чыкты", out: ["Илим", "Стартап", "Astana Hub"] },
    ],
  },
  world: {
    kicker: "АКШ · Кытай · Казакстан",
    title: "ЖИ жана билим берүү",
    regions: [
      { name: "АКШ", text: "Иш берүүчүлөр көбүрөөк сурашат", chips: ["GPA", "дипломдун түсү", "ЖИ менен эмне жасалды"], chart: "GPA боюнча тандашат", bars: [{ value: "73%", label: "2019" }, { value: "42%", label: "2026" }] },
      { name: "Кытай", text: "Мамлекет грант берет", chips: ["1 адам", "ЖИ", "продакшен"], chart: "ЖИ соло-компаниялары үчүн хабдар", bars: [{ value: "95", label: "2026-жылдын башы" }, { value: "618", label: "2026-жылдын июну" }] },
      { name: "Казакстан", text: "Мамлекет жапырт окутат, ЖИни өнүктүрөт жана ЖИ программаларын ишке киргизет", chips: ["сертификат", "өз продуктусу"], chart: "ЖИ боюнча сертификаттар", bars: [{ value: "697 миң", label: "2026-жылдын июну" }] },
    ],
    levels: { title: "Жооп деңгээлди көрсөтөт", items: [
      { name: "Слайд, сүрөт, сайт", text: "жөн гана генерация" },
      { name: "Прототип", text: "чыныгы көйгөйдү чечет" },
      { name: "Продакшен", text: "колдонуучулары бар" },
      { name: "Монетизация", text: "продуктуга акча төлөнөт" },
    ] },
    sources: "Булактар",
  },
  certificate: {
    kicker: "I баскыч · сертификат",
    label: "Сертификат",
    title: "курсту бүтүргөнү тууралуу",
    course: "ЖИ менен иштеп чыгуу: кесиптик көйгөйдөн инновациялык прототипке чейин",
    awarded: "Pitch Dayде прототипти коргогондон кийин берилет",
    topicsTitle: "Өздөштүрүлгөн темалар",
    note: "Proto AI · I баскыч · 5 модуль",
  },
  end: {
    kicker: "Кезек сизде",
    title: "Биринчи баскычтан баштаңыз",
    lead: "Кесибиңиздеги көйгөйдү таап, биринчи прототипти ушул курста эле чогултуңуз.",
    primary: "Окууну баштоо",
    secondary: "Программаны көрүү",
  },
};

const fr: TwoCoursesDeck = {
  button: "Présentation",
  ui: { back: "Accueil", prev: "Retour", next: "Suivant", fullscreen: "Plein écran", of: "sur" },
  cover: {
    kicker: "Proto AI · deux étapes",
    title: "De l’idée à la production en deux étapes",
    subtitle: "Un nouveau modèle d’intégration de l’IA dans l’enseignement",
    lead: "L’ingénierie de l’IA au service de la pédagogie, pour les étudiants en sciences humaines.",
    stage1: "Étape I · d’un problème professionnel à un prototype innovant",
    stage2: "Étape II · du prototype à la production",
    points: [
      { title: "La méthode inversée", text: "Non pas de la théorie à la pratique, mais d’un vrai problème à un prototype. C’est ce prototype qui devient la base d’un produit, d’une recherche ou d’une start-up." },
      { title: "L’IA n’est qu’un moyen", text: "La compétence clé n’est pas de faire « quelque chose avec l’IA », mais de repérer une lacune, de construire une solution et de la tester en pratique." },
      { title: "Penser produit", text: "D’abord la difficulté réelle d’un élève et d’un enseignant précis, puis un service qui fonctionne, et seulement ensuite le code, l’architecture et le pitch." },
    ],
  },
  why: {
    kicker: "Plan de déploiement",
    title: "De la formation à l’emploi du temps",
    lead: "Idéalement, l’étudiant crée un prototype dès la 1re année et le développe pendant quatre ans, jusqu’à la production.",
    done: "Ce qui est fait",
    next: "La suite",
    result: {
      title: "Semestre 1",
      stats: [
        { value: "11", name: "groupes", text: "de la faculté de physique et de mathématiques" },
        { value: "36", name: "heures", text: "de formation en 4e année" },
        { name: "Prototypes", text: "pour les projets de fin d’études" },
      ],
      before: { label: "Avant le cours", value: "95 %", text: "des étudiants ignoraient le développement agentique et utilisaient l’IA comme un chat" },
      after: { label: "Aujourd’hui", value: "100 %", text: "savent créer des solutions d’IA grâce au développement agentique" },
    },
    rollout: { title: "Dès le semestre 2", steps: ["Le cours à l’emploi du temps", "Le cours dans Platonus", "L’expérimentation des prototypes en stage"] },
    queue: { title: "Ensuite", groups: ["Enseignants", "Étudiants de 1re année de licence", "Doctorants", "Étudiants de master", "Personnel de l’université"] },
    years: [{ year: "1re année", stage: "prototype" }, { year: "2e année", stage: "développement" }, { year: "3e année", stage: "développement" }, { year: "4e année", stage: "production" }],
  },
  stage1: {
    title: "Développement agentique avec l’IA : d’un problème professionnel à un prototype innovant",
    facts: ["5 modules", "36 heures", "toute filière"],
    points: [
      "Trouver un vrai problème dans son métier",
      "Briefer un agent IA et vérifier son code",
      "Mener une expérimentation avec de vraies personnes",
      "Soutenir un prototype à la nouveauté prouvée",
    ],
  },
  topics1: {
    kicker: "Thèmes clés · étape I",
    title: "D’un problème à un prototype testé",
    groups: [
      { title: "Problème et idée", items: ["Besoins des utilisateurs", "Alternatives et nouveauté", "Cahier des charges"] },
      { title: "IA et développement", items: ["LLM et prompts", "Travail avec un agent IA", "Revue de code et prototype"] },
      { title: "Test et soutenance", items: ["Expérimentation et retours", "Coût, valeur et risques", "Preuves et soutenance du projet"] },
    ],
  },
  topics2: {
    kicker: "Thèmes clés · étape II",
    title: "Modules du programme Proto AI Engineering",
    groups: [
      { title: "Fondamentaux", items: ["Python et pratique de l’ingénierie", "Mathématiques pour l’IA", "SQL et préparation des données"] },
      { title: "Modèles", items: ["Apprentissage automatique", "Réseaux de neurones et LLM", "Prompts, RAG et outils"] },
      { title: "Fiabilité", items: ["Évaluation de la qualité des modèles", "API, tests et sécurité", "Supervision et production"] },
      { title: "Marketing", items: ["Public cible et positionnement", "Canaux de promotion", "Analytique et croissance du produit"] },
      { title: "Science", items: ["Hypothèses et expériences", "Article de recherche et publication", "Subventions et projets de recherche"] },
      { title: "Start-up", items: ["Modèle économique et marché", "Constitution de l’équipe et rôles", "Accélérateurs et investissement", "Pitch et lancement de la start-up"] },
    ],
  },
  skills: {
    kicker: "Étape I · thèmes clés",
    title: "De la découverte client au produit",
    groups: [
      { title: "Problème et CustDev", items: ["Entretiens de découverte · The Mom Test", "JTBD et les 5 pourquoi", "Besoins des utilisateurs et test d’hypothèses"] },
      { title: "Idée et conception", items: ["Alternatives, nouveauté et propriété intellectuelle", "Point de départ et indicateurs de succès", "Cahier des charges et MVP"] },
      { title: "IA et développement agentique", items: ["LLM, prompts et contexte", "Agents IA et délégation", "Codex, Git et architecture"] },
      { title: "Prototype et fiabilité", items: ["Revue de code et tests", "Sécurité et données personnelles", "Déploiement et documentation"] },
      { title: "Backend et déploiement", items: ["Serveur, API et base de données", "Déploiement sur des serveurs au Kazakhstan", "Sécurité, accès et sauvegardes"] },
      { title: "Pitch Day et soutenance", items: ["Pitch deck et démo en direct", "Soutenance et questions du jury", "Travail d’équipe et rôles dans le projet"] },
    ],
    items: [
      "Travailler en équipe avec des agents IA",
      "Transformer un problème en cahier des charges",
      "Vérifier les résultats au lieu d’y croire",
      "Créer et présenter un prototype",
      "Peser le coût et la valeur d’une solution",
      "Défendre une idée devant un jury",
    ],
  },
  selection: {
    kicker: "Sélection",
    title: "Les plus motivés continuent",
    lead: "On accède à l’étape II sur sélection, d’après les résultats de l’étape I et le prototype.",
    steps: ["Prototype et expérimentation", "Soutenance du projet", "Décision du jury"],
  },
  stage2: {
    kicker: "Étape II",
    title: "Proto AI Engineering : du prototype à la production",
    lead: "Pas seulement de la théorie, mais des savoirs appliqués à votre propre produit",
    label: "Tout s’ajoute à votre prototype",
    facts: ["30 semaines sur deux semestres"],
    from: "Prototype",
    to: "Production",
    rows: ["Modules d’ingénierie", "Parcours de l’année"],
    years: [
      { year: "1re année", text: "Python, pratique de l’ingénierie, maths pour l’IA et données", focus: "Marketing : public cible et positionnement", disciplines: { title: "Matières universitaires", items: ["Algèbre", "Physique", "Théorie des probabilités", "Marketing"] } },
      { year: "2e année", text: "Apprentissage automatique, réseaux de neurones et LLM, applications de LLM", focus: "Science : expériences, articles et subventions", disciplines: { title: "Matières universitaires", items: ["Anglais", "Philosophie", "Psychologie", "Pédagogie"] } },
      { year: "3e année", text: "Évaluation de la qualité, production et lancement du produit", focus: "Start-up : accélérateurs, investissement et pitch", disciplines: { title: "Matières universitaires", items: ["Droit et éthique de l’IA", "Économie et finances du produit", "Management", "Entrepreneuriat"] } },
    ],
  },
  path: {
    kicker: "En résumé · tout le parcours",
    title: "Un seul produit du début à la fin",
    facts: ["2 étapes", "4 ans d’études"],
    out: "Résultat",
    next: "Et ensuite",
    steps: [
      { label: "Étape I", head: "36 heures", text: "Prototype avec un agent IA", out: ["Prototype", "Certificat"] },
      { label: "Sélection", head: "Les meilleurs projets", out: ["Place à l’étape II"] },
      { label: "Étape II", head: "3 ans d’ingénierie", text: "Fondamentaux, modèles, fiabilité", out: ["Article", "Analytique", "Pitch"] },
      { label: "Production", head: "Un produit fini", text: "Né de votre prototype", out: ["Science", "Start-up", "Astana Hub"] },
    ],
  },
  world: {
    kicker: "États-Unis · Chine · Kazakhstan",
    title: "L’IA et l’éducation",
    regions: [
      { name: "États-Unis", text: "Les employeurs demandent de plus en plus", chips: ["moyenne", "mention", "vos projets avec l’IA"], chart: "Filtrent sur la moyenne", bars: [{ value: "73 %", label: "2019" }, { value: "42 %", label: "2026" }] },
      { name: "Chine", text: "L’État accorde des subventions", chips: ["1 personne", "IA", "production"], chart: "Hubs pour entreprises solo avec IA", bars: [{ value: "95", label: "début 2026" }, { value: "618", label: "juin 2026" }] },
      { name: "Kazakhstan", text: "L’État forme en masse, développe l’IA et lance des programmes d’IA", chips: ["certificat", "son propre produit"], chart: "Certificats en IA", bars: [{ value: "697 000", label: "juin 2026" }] },
    ],
    levels: { title: "La réponse révèle le niveau", items: [
      { name: "Diapos, images, sites", text: "simple génération" },
      { name: "Prototype", text: "résout un vrai problème" },
      { name: "Production", text: "a des utilisateurs" },
      { name: "Monétisation", text: "les clients paient" },
    ] },
    sources: "Sources",
  },
  certificate: {
    kicker: "Étape I · certificat",
    label: "Certificat",
    title: "de fin de cours",
    course: "Développement avec l’IA : d’un problème professionnel à un prototype innovant",
    awarded: "Délivré après la soutenance du prototype au Pitch Day",
    topicsTitle: "Thèmes maîtrisés",
    note: "Proto AI · étape I · 5 modules",
  },
  end: {
    kicker: "À vous de jouer",
    title: "Commencez par l’étape I",
    lead: "Trouvez un problème dans votre métier et créez votre premier prototype dans ce cours même.",
    primary: "Commencer",
    secondary: "Voir le programme",
  },
};

const it: TwoCoursesDeck = {
  button: "Presentazione",
  ui: { back: "Home", prev: "Indietro", next: "Avanti", fullscreen: "Schermo intero", of: "di" },
  cover: {
    kicker: "Proto AI · due fasi",
    title: "Dall’idea alla produzione in due fasi",
    subtitle: "Un nuovo modello per integrare l’IA nella formazione",
    lead: "Ingegneria dell’IA al servizio della pedagogia, per studenti di discipline umanistiche.",
    stage1: "Fase I · da un problema professionale a un prototipo innovativo",
    stage2: "Fase II · dal prototipo alla produzione",
    points: [
      { title: "Il metodo inverso", text: "Non dalla teoria alla pratica, ma da un problema reale a un prototipo. È proprio il prototipo a diventare la base di un prodotto, di una ricerca o di una startup." },
      { title: "L’IA è solo un mezzo", text: "La competenza chiave non è fare «qualcosa con l’IA», ma individuare una lacuna, costruire una soluzione e verificarla nella pratica." },
      { title: "Mentalità di prodotto", text: "Prima la difficoltà reale di uno studente e di un insegnante concreti, poi un servizio funzionante, e solo dopo codice, architettura e pitch." },
    ],
  },
  why: {
    kicker: "Piano di introduzione",
    title: "Dalla formazione all’orario delle lezioni",
    lead: "Idealmente lo studente crea un prototipo dal 1° anno e lo sviluppa per quattro anni, fino alla produzione.",
    done: "Cosa è stato fatto",
    next: "Prossimi passi",
    result: {
      title: "Semestre 1",
      stats: [
        { value: "11", name: "gruppi", text: "della Facoltà di Fisica e Matematica" },
        { value: "36", name: "ore", text: "di formazione al 4° anno" },
        { name: "Prototipi", text: "per i progetti di tesi" },
      ],
      before: { label: "Prima del corso", value: "95%", text: "degli studenti non sapeva cosa fosse lo sviluppo agentico con l’IA e usava l’IA come una chat" },
      after: { label: "Ora", value: "100%", text: "sa creare soluzioni di IA con lo sviluppo agentico" },
    },
    rollout: { title: "Dal semestre 2", steps: ["Il corso nell’orario delle lezioni", "Il corso in Platonus", "La sperimentazione dei prototipi nel tirocinio"] },
    queue: { title: "I prossimi", groups: ["Docenti", "Studenti del 1° anno di laurea triennale", "Dottorandi", "Studenti magistrali", "Personale dell’università"] },
    years: [{ year: "1° anno", stage: "prototipo" }, { year: "2° anno", stage: "sviluppo" }, { year: "3° anno", stage: "sviluppo" }, { year: "4° anno", stage: "produzione" }],
  },
  stage1: {
    title: "Sviluppo agentico con l’IA: da un problema professionale a un prototipo innovativo",
    facts: ["5 moduli", "36 ore", "qualsiasi indirizzo"],
    points: [
      "Trovare un problema reale nella propria professione",
      "Dare istruzioni a un agente IA e verificarne il codice",
      "Sperimentare con persone reali",
      "Discutere un prototipo dalla novità dimostrata",
    ],
  },
  topics1: {
    kicker: "Temi chiave · fase I",
    title: "Da un problema a un prototipo testato",
    groups: [
      { title: "Problema e idea", items: ["Bisogni degli utenti", "Alternative e novità", "Specifica tecnica"] },
      { title: "IA e sviluppo", items: ["LLM e prompt", "Lavorare con un agente IA", "Revisione del codice e prototipo"] },
      { title: "Test e discussione", items: ["Sperimentazione e feedback", "Costi, valore e rischi", "Prove e discussione del progetto"] },
    ],
  },
  topics2: {
    kicker: "Temi chiave · fase II",
    title: "Moduli del programma Proto AI Engineering",
    groups: [
      { title: "Fondamenti", items: ["Python e pratica ingegneristica", "Matematica per l’IA", "SQL e preparazione dei dati"] },
      { title: "Modelli", items: ["Machine learning", "Reti neurali e LLM", "Prompt, RAG e strumenti"] },
      { title: "Affidabilità", items: ["Valutazione della qualità dei modelli", "API, test e sicurezza", "Monitoraggio e produzione"] },
      { title: "Marketing", items: ["Pubblico e posizionamento", "Canali di promozione", "Analisi dei dati e crescita del prodotto"] },
      { title: "Scienza", items: ["Ipotesi ed esperimenti", "Articolo scientifico e pubblicazione", "Finanziamenti e progetti di ricerca"] },
      { title: "Startup", items: ["Modello di business e mercato", "Costruzione del team e ruoli", "Acceleratori e investimenti", "Pitch e lancio della startup"] },
    ],
  },
  skills: {
    kicker: "Fase I · temi chiave",
    title: "Dalla scoperta del cliente al prodotto",
    groups: [
      { title: "Problema e CustDev", items: ["Interviste di scoperta · The Mom Test", "JTBD e i 5 perché", "Bisogni degli utenti e verifica delle ipotesi"] },
      { title: "Idea e progettazione", items: ["Alternative, novità e proprietà intellettuale", "Punto di partenza e metriche di successo", "Specifica tecnica e MVP"] },
      { title: "IA e sviluppo agentico", items: ["LLM, prompt e contesto", "Agenti IA e delega", "Codex, Git e architettura"] },
      { title: "Prototipo e affidabilità", items: ["Revisione del codice e test", "Sicurezza e dati personali", "Deploy e documentazione"] },
      { title: "Backend e deploy", items: ["Server, API e database", "Deploy su server in Kazakistan", "Sicurezza, accessi e backup"] },
      { title: "Pitch Day e discussione", items: ["Pitch deck e demo dal vivo", "Discussione e domande della commissione", "Lavoro di squadra e ruoli nel progetto"] },
    ],
    items: [
      "Lavorare in squadra con agenti IA",
      "Trasformare un problema in una specifica",
      "Verificare i risultati invece di fidarsi",
      "Costruire e presentare un prototipo",
      "Valutare costi e valore di una soluzione",
      "Difendere un’idea davanti a una commissione",
    ],
  },
  selection: {
    kicker: "Selezione",
    title: "Vanno avanti i più motivati",
    lead: "Si accede alla fase II per selezione, in base ai risultati della fase I e al prototipo.",
    steps: ["Prototipo e sperimentazione", "Discussione del progetto", "Decisione della commissione"],
  },
  stage2: {
    kicker: "Fase II",
    title: "Proto AI Engineering: dal prototipo alla produzione",
    lead: "Non solo teoria, ma uso pratico delle conoscenze nel tuo prodotto",
    label: "Tutto si costruisce sul tuo prototipo",
    facts: ["30 settimane in due semestri"],
    from: "Prototipo",
    to: "Produzione",
    rows: ["Moduli di ingegneria", "Percorso dell’anno"],
    years: [
      { year: "1° anno", text: "Python, pratica ingegneristica, matematica per l’IA e dati", focus: "Marketing: pubblico e posizionamento", disciplines: { title: "Materie universitarie", items: ["Algebra", "Fisica", "Teoria della probabilità", "Marketing"] } },
      { year: "2° anno", text: "Machine learning, reti neurali e LLM, applicazioni con LLM", focus: "Scienza: esperimenti, articoli e finanziamenti", disciplines: { title: "Materie universitarie", items: ["Inglese", "Filosofia", "Psicologia", "Pedagogia"] } },
      { year: "3° anno", text: "Valutazione della qualità, produzione e lancio del prodotto", focus: "Startup: acceleratori, investimenti e pitch", disciplines: { title: "Materie universitarie", items: ["Diritto ed etica dell’IA", "Economia e finanza del prodotto", "Management", "Imprenditorialità"] } },
    ],
  },
  path: {
    kicker: "In sintesi · l’intero percorso",
    title: "Un solo prodotto dall’inizio alla fine",
    facts: ["2 fasi", "4 anni di studi"],
    out: "Risultato",
    next: "E poi",
    steps: [
      { label: "Fase I", head: "36 ore", text: "Prototipo con un agente IA", out: ["Prototipo", "Certificato"] },
      { label: "Selezione", head: "I progetti migliori", out: ["Posto nella fase II"] },
      { label: "Fase II", head: "3 anni di ingegneria", text: "Fondamenti, modelli, affidabilità", out: ["Articolo", "Analisi", "Pitch"] },
      { label: "Produzione", head: "Un prodotto finito", text: "Nato dal tuo prototipo", out: ["Scienza", "Startup", "Astana Hub"] },
    ],
  },
  world: {
    kicker: "USA · Cina · Kazakistan",
    title: "L’IA e l’istruzione",
    regions: [
      { name: "USA", text: "Le aziende chiedono sempre più spesso", chips: ["media", "voto di laurea", "che cosa hai creato con l’IA"], chart: "Filtrano per media", bars: [{ value: "73%", label: "2019" }, { value: "42%", label: "2026" }] },
      { name: "Cina", text: "Lo Stato concede sovvenzioni", chips: ["1 persona", "IA", "produzione"], chart: "Hub per aziende individuali con l’IA", bars: [{ value: "95", label: "inizio 2026" }, { value: "618", label: "giugno 2026" }] },
      { name: "Kazakistan", text: "Lo Stato forma in massa, sviluppa l’IA e lancia programmi di IA", chips: ["certificato", "un proprio prodotto"], chart: "Certificati in IA", bars: [{ value: "697 mila", label: "giugno 2026" }] },
    ],
    levels: { title: "La risposta rivela il livello", items: [
      { name: "Slide, immagini, siti", text: "semplice generazione" },
      { name: "Prototipo", text: "risolve un problema reale" },
      { name: "Produzione", text: "ha degli utenti" },
      { name: "Monetizzazione", text: "i clienti pagano" },
    ] },
    sources: "Fonti",
  },
  certificate: {
    kicker: "Fase I · certificato",
    label: "Certificato",
    title: "di completamento del corso",
    course: "Sviluppo con l’IA: da un problema professionale a un prototipo innovativo",
    awarded: "Rilasciato dopo la discussione del prototipo al Pitch Day",
    topicsTitle: "Temi acquisiti",
    note: "Proto AI · fase I · 5 moduli",
  },
  end: {
    kicker: "Tocca a te",
    title: "Inizia dalla fase I",
    lead: "Trova un problema nella tua professione e crea il tuo primo prototipo proprio in questo corso.",
    primary: "Inizia a studiare",
    secondary: "Vedi il programma",
  },
};

export const twoCoursesDeck: Record<Locale, TwoCoursesDeck> = { ru, kk, en, uz, ky, fr, it };
