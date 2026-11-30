// "Foreign language (English)" lessons (General English, semesters 1–2), Russian text:
// explanations, tasks and quizzes. The English material (examples, lines to order, model answers
// and rules) is eng-english-code.ts; translations: eng-english.ts in kk/, en/, uz/ and ky/
// (src/test/eng-lessons.test.ts).
import type { EngLessonTexts } from "./eng-lessons";

export const englishText: EngLessonTexts = {
  family: {
    title: "Я и моя семья: анкета, внешность, характер",
    goal: "Заполнять анкету, рассказывать о себе и описывать членов семьи: внешность, характер, занятия.",
    blocks: [
      {
        title: "Анкета и рассказ о себе",
        text: "В первые дни в университете вы заполняете анкеты и знакомитесь. Поля анкеты: **first name** (имя), **surname** (фамилия), **date of birth**, **city**, **email**. Рассказ о себе строится по плану: имя и возраст → откуда вы → где учитесь → семья → увлечения.\n\nВ примере — анкета и текст «About me» студентки Айгерим. Нажмите «Слушать», чтобы услышать произношение.",
      },
      {
        title: "Семья: внешность и характер",
        text: "Члены семьи: **parents**, **brother**, **sister**, **grandparents**. Внешность описывают через **to be** и **have got**: *He's tall. She has got dark hair.* Характер — прилагательными: **kind**, **patient**, **funny**, **hard-working**, **organised**.\n\nЕсли прилагательных несколько, порядок такой: мнение → размер → возраст → цвет: *lovely long dark hair*.",
      },
      {
        title: "Грамматика: to be, Present Simple, have got",
        text: "**To be** (am / is / are) говорит, кто вы и какой вы: *I'm a student. She is kind.* **Present Simple** — факты и привычки: *I live in Pavlodar, she lives in Astana*. В третьем лице глагол получает **-s**, а вопрос и отрицание строятся с **does / doesn't**: *Does he work? He doesn't work.*\n\n**Have got** — что у кого есть: *I've got a sister. She's got blue eyes.*",
      },
    ],
    parsons: "Соберите рассказ Тимура о себе: от приветствия до вопроса собеседнику.",
    practice: [
      {
        task: "Заполните пропуски `___` верными формами to be, Present Simple и have got.",
        hint: "В третьем лице: `works`, `has got`, вопрос — с `Does`.",
      },
      {
        task: "Напишите о себе и своей семье 50–90 слов: имя, возраст, откуда вы, где учитесь, кто есть в семье.",
        hint: "Начните с `My name is…` и не забудьте слово `family`.",
      },
    ],
    mistakes: [
      "Пропускать -s в третьем лице: *He live in Astana* → **He lives in Astana**.",
      "Ставить am перед смысловым глаголом: *I am live in Pavlodar* → **I live in Pavlodar**.",
      "Путать формы have got: *She have got a brother* → **She has got a brother**.",
    ],
    quiz: [
      {
        q: "Как правильно: «She ___ two brothers»?",
        options: ["have got", "has got", "is having"],
        why: "В третьем лице единственного числа — has got: she has got, he has got.",
      },
      {
        q: "Какой вопрос составлен верно?",
        options: ["Do he live in Astana?", "Does he lives in Astana?", "Does he live in Astana?"],
        why: "Does уже несёт -s третьего лица, поэтому глагол после него — в начальной форме: live.",
      },
      {
        q: "Что пишут в графе Surname?",
        options: ["Фамилию", "Имя", "Отчество"],
        why: "Surname, или family name, — фамилия; имя — first name.",
      },
    ],
    layer:
      "Портфолио: анкета и текст «About me» на 50–90 слов — первая запись языкового портфолио уровня A2.",
  },

  home: {
    title: "Дом и распорядок дня: there is / there are, Present Continuous",
    goal: "Описывать своё жильё, рассказывать об обычном дне и о том, что происходит сейчас, и писать об этом письмо другу.",
    blocks: [
      {
        title: "Мой дом",
        text: "Жильё описывают оборотом **there is / there are** — «есть, находится»: *There is a small kitchen. There are three rooms.* Отрицание — **there isn't / there aren't**, вопрос — **Is there…? Are there…?**\n\nПолезные слова: **flat** (квартира), **floor** (этаж), **living room**, **bedroom**, **hostel** (общежитие). В примере — квартира в Астане.",
      },
      {
        title: "Распорядок дня",
        text: "О привычках говорят в Present Simple с наречиями частотности: **always** → **usually** → **often** → **sometimes** → **never**. Наречие стоит перед смысловым глаголом, но после to be: *I usually get up at 7. I'm never late.*\n\nВремя и дни: *at 9*, *on weekdays*, *at the weekend* — британский вариант; в США говорят *on the weekend*.",
      },
      {
        title: "Поколения: Present Simple и Present Continuous",
        text: "Present Simple — то, что бывает обычно: *My grandmother usually cooks lunch.* Present Continuous (**am / is / are + -ing**) — то, что происходит сейчас: *Right now she is teaching my sister a song.*\n\nСлова-подсказки: **usually, every day** против **now, right now, at the moment**. В примере — три поколения одной семьи: что они делают обычно и что прямо сейчас.",
      },
    ],
    parsons: "Соберите письмо Алии другу о новом доме: от приветствия до подписи.",
    practice: [
      {
        task: "Заполните пропуски: there is / there are, наречие частотности на своём месте и Present Continuous.",
        hint: "Наречие — перед глаголом: `I usually get up`; сейчас — `is doing`.",
      },
      {
        task: "Напишите другу письмо о своём доме и обычном дне: 60–100 слов, с приветствием и подписью.",
        hint: "Начните с `Hi`, используйте `there are` и `usually`, закончите `Write soon`.",
      },
    ],
    mistakes: [
      "*There is two rooms* → **There are two rooms**: со множественным числом — there are.",
      "*I am usually get up at 7* → **I usually get up at 7**: в Present Simple am не нужен.",
      "Present Continuous для привычек: *I am getting up at 7 every day* → **I get up at 7 every day**.",
    ],
    quiz: [
      {
        q: "Как сказать «В комнате есть два стола»?",
        options: [
          "There is two desks in the room.",
          "There are two desks in the room.",
          "It has two desks in the room.",
        ],
        why: "Со множественным числом — there are; there is — с одним предметом.",
      },
      {
        q: "Где стоит наречие частотности?",
        options: [
          "Перед смысловым глаголом: I usually get up at 7.",
          "Только в конце: I get up at 7 usually.",
          "Перед подлежащим вместе с am: Usually I am get up at 7.",
        ],
        why: "Наречие частотности ставят перед смысловым глаголом, а с to be — после него: I'm never late.",
      },
      {
        q: "Какое время нужно: «Сейчас бабушка ___ (cook) обед»?",
        options: ["cooks", "cooked", "is cooking"],
        why: "Действие происходит в момент речи, поэтому нужен Present Continuous: is cooking.",
      },
    ],
    layer: "Портфолио: письмо другу о своём доме и распорядке дня на 60–100 слов.",
  },

  health: {
    title: "Здоровье, спорт и питание: much / many, should / must",
    goal: "Говорить о здоровом образе жизни, о еде и спорте, объяснять врачу, что болит, и давать советы.",
    blocks: [
      {
        title: "Здоровый образ жизни",
        text: "Тема здоровья — это привычки: сон (**sleep**), движение (**exercise**, **go to the gym**, **play volleyball**), питание (**healthy food**, **breakfast**, **sugary drinks**) и отдых (**take a break**).\n\nВ примере — пять привычек здорового студента. Обратите внимание на повелительные предложения: *Sleep…, Eat…, Don't study all night.*",
      },
      {
        title: "Исчисляемые и неисчисляемые",
        text: "Исчисляемые существительные имеют множественное число (*an apple — apples*), с ними говорят **many**. Неисчисляемые — нет: *water, bread, sugar, advice, information*, с ними — **much**.\n\n**Some** — в утверждениях, **any** — в вопросах и отрицаниях, а **a lot of** подходит и к тем и к другим: *a lot of fruit, a lot of vegetables*.",
      },
      {
        title: "У врача: should и must",
        text: "Совет — **should / shouldn't**: *You should stay in bed.* Строгое правило или запрет — **must / mustn't**: *You mustn't go to classes for two days.* А **don't have to** значит «не обязательно».\n\nЖалобы: *I've got a headache, a sore throat, a temperature, a cough.* Врач спрашивает: *What's the matter?*",
      },
    ],
    parsons: "Соберите диалог у врача: от вопроса врача до прощания.",
    practice: [
      {
        task: "Вставьте much, many, any или should.",
        hint: "Вода и молоко неисчисляемые, часы — исчисляемые: `How much`, `How many`.",
      },
      {
        task: "Напишите первокурснику советы о здоровом образе жизни: 50–90 слов, хотя бы один совет с should.",
        hint: "Используйте `you should` и `you shouldn't`; после них глагол без `to`.",
      },
    ],
    mistakes: [
      "*How many water* → **How much water**: вода неисчисляемая.",
      "*You should to rest* → **You should rest**: после should и must глагол идёт без to.",
      "*an information, two advices* → **some information, some advice**: эти слова неисчисляемые.",
    ],
    quiz: [
      {
        q: "Как спросить о количестве сахара?",
        options: ["How many sugar?", "How much sugar?", "How lot of sugar?"],
        why: "Сахар неисчисляемый, поэтому how much; how many — для исчисляемых: how many apples.",
      },
      {
        q: "Какое предложение верно?",
        options: [
          "You should to sleep more.",
          "You should sleeping more.",
          "You should sleep more.",
        ],
        why: "После should глагол идёт без to и без -ing.",
      },
      {
        q: "Чем mustn't отличается от don't have to?",
        options: [
          "mustn't — нельзя, don't have to — не обязательно",
          "Это одно и то же",
          "mustn't — не обязательно, don't have to — нельзя",
        ],
        why: "You mustn't smoke here — запрет; you don't have to come — можно не приходить.",
      },
    ],
    layer: "Портфолио: памятка первокурснику о здоровом образе жизни на 50–90 слов.",
  },

  world: {
    title: "Карта мира: Казахстан и англоязычные страны",
    goal: "Рассказывать о Казахстане и англоязычных странах, правильно ставить артикли с географическими названиями и сравнивать.",
    blocks: [
      {
        title: "Казахстан на карте мира",
        text: "Справка о стране (**fact file**) отвечает на вопросы: где она (**in Central Asia**), какая столица (**capital**), население (**population**), площадь (**area**), языки и соседи (**borders**).\n\nБольшие числа читают так: *2.7 million* — two point seven million, *20 million* — twenty million. Обратите внимание: в английском дробную часть отделяют точкой.",
      },
      {
        title: "Англоязычные страны",
        text: "Английский — официальный язык более чем в 50 странах. Главные из них: **the United Kingdom** (England, Scotland, Wales, Northern Ireland), **the USA**, **Canada**, **Australia**, **New Zealand** и **Ireland**.\n\nНациональность — прилагательное с большой буквы: *British, American, Canadian, Australian*; язык при этом — *English*.",
      },
      {
        title: "Артикли и степени сравнения",
        text: "С названиями стран, городов, озёр и вершин артикль не ставят: *Kazakhstan, London, Lake Balkhash, Mount Everest*. **The** нужен с морями, реками, горными цепями и названиями со словами United, States, Kingdom: *the Caspian Sea, the Irtysh, the Alps, the USA*.\n\nКороткие прилагательные: *big — bigger — the biggest*, длинные: *beautiful — more beautiful — the most beautiful*.",
      },
    ],
    parsons: "Соберите короткое выступление о Казахстане: три факта по порядку.",
    practice: [
      {
        task: "Вставьте артикль the там, где он нужен, и прилагательные в скобках в нужной степени.",
        hint: "`the largest`, `bigger`, `colder`; перед `UK` нужен артикль.",
      },
      {
        task: "Напишите справку о Казахстане или другой стране для иностранного студента: 50–90 слов, со словом capital и хотя бы одним сравнением.",
        hint: "Используйте `than` или `the largest`.",
      },
    ],
    mistakes: [
      "*the Kazakhstan, the London* → **Kazakhstan, London**: со странами и городами артикль не нужен.",
      "*Caspian Sea, USA* без артикля → **the Caspian Sea, the USA**: моря, реки и «соединённые» названия идут с the.",
      "*more big, the most large* → **bigger, the largest**: короткие прилагательные получают -er и -est.",
    ],
    quiz: [
      {
        q: "Где нужен артикль the?",
        options: ["the Kazakhstan", "the Caspian Sea", "the Lake Balkhash"],
        why: "С морями нужен the; со странами и с названиями вида Lake… — нет.",
      },
      {
        q: "Сравнительная степень от big:",
        options: ["more big", "biggest", "bigger"],
        why: "Короткие прилагательные получают -er, а согласная после краткой гласной удваивается: big — bigger.",
      },
      {
        q: "Как сказать «Сидней — самый большой город Австралии»?",
        options: [
          "Sydney is the biggest city in Australia.",
          "Sydney is bigger city of Australia.",
          "Sydney is the most big city in Australia.",
        ],
        why: "Превосходная степень — the + -est: the biggest; после неё обычно in + место.",
      },
    ],
    layer: "Портфолио: справка о Казахстане (fact file) для иностранного студента.",
  },

  cities: {
    title: "Города и достопримечательности: Past Simple, как пройти",
    goal: "Рассказывать о городах и поездках в прошедшем времени, спрашивать и объяснять дорогу.",
    blocks: [
      {
        title: "Путеводитель",
        text: "Текст путеводителя (**guidebook**) коротко объясняет, что посмотреть и почему: *Visit…, Walk along…, Don't miss…*\n\nПолезные слова: **sights** (достопримечательности), **museum**, **monument**, **square**, **embankment** (набережная), **viewing deck** (смотровая площадка). В примере — Астана, столица с 1997 года.",
      },
      {
        title: "Past Simple: рассказ о поездке",
        text: "О прошлом рассказывают в Past Simple. Правильные глаголы получают **-ed** (*visited, stayed, walked*), неправильные нужно знать: *go — went, see — saw, be — was / were*.\n\nВопрос и отрицание строятся с **did**, а глагол возвращается в начальную форму: *Did you like it? I didn't like the weather.*",
      },
      {
        title: "Как пройти",
        text: "Дорогу спрашивают вежливо: *Excuse me, how can I get to…? Is it far?* Отвечают повелительными предложениями: **go straight**, **turn left / right**, **take the second street on the left**.\n\nМесто описывают так: **next to** (рядом с), **opposite** (напротив), **on your right** (справа от вас).",
      },
    ],
    parsons: "Соберите диалог: прохожий объясняет дорогу до аптеки.",
    practice: [
      {
        task: "Поставьте глаголы в скобках в Past Simple.",
        hint: "Неправильные: `went`, `saw`, `were`; отрицание — `didn't like`.",
      },
      {
        task: "Напишите гостю маршрут от университета до любимого места в вашем городе: 50–90 слов.",
        hint: "Используйте `go straight`, `turn left` или `turn right`.",
      },
    ],
    mistakes: [
      "*goed, seed, buyed* → **went, saw, bought**: неправильные глаголы нужно выучить.",
      "*Did you went?* → **Did you go?**: после did глагол в начальной форме.",
      "*Turn to left* → **Turn left**: в указаниях дороги предлог не нужен.",
    ],
    quiz: [
      {
        q: "Past Simple от go:",
        options: ["went", "goed", "gone"],
        why: "Go — неправильный глагол: go — went — gone; gone — третья форма, она нужна в Present Perfect.",
      },
      {
        q: "Как вежливо спросить дорогу?",
        options: [
          "Where is museum?",
          "Tell me the museum.",
          "Excuse me, how can I get to the museum?",
        ],
        why: "Вежливый вопрос начинают с Excuse me, а how can I get to… — стандартная формула.",
      },
      {
        q: "«Напротив парка» по-английски:",
        options: ["next the park", "opposite the park", "in front the park"],
        why: "Opposite — напротив; next to и in front of требуют предлога: next to the park, in front of the park.",
      },
    ],
    layer: "Портфолио: маршрут по родному городу для гостя — основа мини-путеводителя модуля.",
  },

  traditions: {
    title: "Обычаи, традиции и праздники: Past Continuous",
    goal: "Рассказывать о праздниках Казахстана и англоязычных стран, писать поздравления и описывать события прошлого с фоном.",
    blocks: [
      {
        title: "Наурыз и праздники Казахстана",
        text: "Рассказ о празднике отвечает на вопросы: когда (*on 21–23 March*, *on 16 December*), что празднуют (**celebrate**), что делают люди (**cook, visit relatives, give presents**) и что желают (**wish**).\n\nВ примере — Наурыз: весеннее равноденствие, наурыз-коже из семи ингредиентов, юрты и концерты на площадях.",
      },
      {
        title: "Праздники англоязычных стран",
        text: "**Christmas** — главный семейный праздник Великобритании: ёлка, открытки, подарки. **Thanksgiving** в США отмечают в четвёртый четверг ноября: большой семейный ужин с индейкой и тыквенным пирогом.\n\nСравнивайте с нашими праздниками: что похоже, а что нет. Это частая тема устного экзамена.",
      },
      {
        title: "Past Continuous",
        text: "Past Continuous (**was / were + -ing**) описывает действие, которое длилось в какой-то момент прошлого: *At 8 o'clock we were cooking.*\n\nВместе с Past Simple он показывает фон и событие: *We were having dinner* (фон) *when my uncle arrived* (событие). Слова-подсказки: **when** и **while**.",
      },
    ],
    parsons: "Соберите поздравительную открытку с Наурызом: от обращения до подписи.",
    practice: [
      {
        task: "Поставьте глаголы в Past Continuous или Past Simple.",
        hint: "Фон — `were having`, событие — `arrived`.",
      },
      {
        task: "Расскажите о празднике в вашей семье: 60–100 слов, в прошедшем времени, с when или while.",
        hint: "Назовите праздник, например `Nauryz`, и используйте `while` или `when`.",
      },
    ],
    mistakes: [
      "*We were have dinner* → **We were having dinner**: в Past Continuous глагол с -ing.",
      "Past Continuous для короткого события: *when my uncle was arriving* → **when my uncle arrived**.",
      "Праздники, дни недели и месяцы пишут с заглавной буквы: **Nauryz, Christmas, Monday, March**.",
    ],
    quiz: [
      {
        q: "Когда в Казахстане празднуют Наурыз?",
        options: ["21–23 марта", "16 декабря", "1 января"],
        why: "Наурыз празднуют в дни весеннего равноденствия, 21–23 марта; 16 декабря — День независимости.",
      },
      {
        q: "Выберите верный перевод: «Мы ужинали, когда пришёл дядя».",
        options: [
          "We had dinner when my uncle was arriving.",
          "We were having dinner when my uncle arrived.",
          "We were have dinner when my uncle arrived.",
        ],
        why: "Длительное действие — Past Continuous (were having), короткое событие — Past Simple (arrived).",
      },
      {
        q: "Чем обычно заканчивают открытку?",
        options: ["Yours faithfully", "To whom it may concern", "Best wishes"],
        why: "Best wishes — тёплая подпись для открыток и писем друзьям; Yours faithfully — подпись официального письма, а To whom it may concern — его начало.",
      },
    ],
    layer:
      "Портфолио: поздравительная открытка и рассказ о празднике — для мини-путеводителя модуля.",
  },

  university: {
    title: "Мой университет: Present Perfect и онлайн-беседа",
    goal: "Рассказывать о своём университете и учёбе, говорить об опыте и недавних событиях в Present Perfect и вести онлайн-беседу с иностранным студентом.",
    blocks: [
      {
        title: "Мой университет",
        text: "Рассказ об университете: где он (**in the centre of…**), какие факультеты (**faculties**), что вы изучаете (**I study…**), какие предметы (**subjects**) и расписание (**timetable**), где учиться и отдыхать (**library, sports centre, student clubs**).\n\nВ примере — письмо Диаса студенту по обмену, который приедет в следующем семестре.",
      },
      {
        title: "Present Perfect",
        text: "Present Perfect (**have / has + третья форма**) связывает прошлое с настоящим: опыт (*Have you ever…? I've never…*), результат (*I've lost my card*) и недавние события с **just, already, yet**.\n\nЕсли названо законченное время — *in 2023, last week, yesterday*, — нужен Past Simple: *I went to London in 2023.*",
      },
      {
        title: "Онлайн-беседа «My university»",
        text: "Типовая программа предлагает обсудить университет с иностранным студентом онлайн. Готовьте ответы по схеме «ответ + причина + пример»: *Programming, because I like making things that work. I've made a small game in Python.*\n\nЗадавайте и встречные вопросы — *What about you?* — так беседа становится разговором, а не допросом.",
      },
    ],
    parsons: "Соберите письмо Диаса иностранному студенту: от приветствия до подписи.",
    practice: [
      {
        task: "Выберите Present Perfect или Past Simple и поставьте глаголы в нужную форму.",
        hint: "С `last week` — Past Simple; с `ever`, `already`, `yet` — Present Perfect.",
      },
      {
        task: "Напишите иностранному студенту письмо о своём университете: 70–110 слов, с Present Perfect.",
        hint: "Используйте `I've already…` или `I've joined…`.",
      },
    ],
    mistakes: [
      "Present Perfect с точным временем: *I have been to London in 2023* → **I went to London in 2023**.",
      "*I have went* → **I have gone** или **I went**: в Present Perfect нужна третья форма.",
      "*I study here since September* → **I've studied here since September**: с since и for — Present Perfect.",
    ],
    quiz: [
      {
        q: "Как сказать «Я уже сдал два теста»?",
        options: [
          "I am already passed two tests.",
          "I've already passed two tests.",
          "I have already pass two tests.",
        ],
        why: "Present Perfect — have + третья форма, а already стоит между ними.",
      },
      {
        q: "Какое предложение верно?",
        options: [
          "I have been to London in 2023.",
          "I have went to London in 2023.",
          "I went to London in 2023.",
        ],
        why: "Когда названо законченное время (in 2023), нужен Past Simple.",
      },
      {
        q: "Что уместно спросить у иностранного студента в беседе «My university»?",
        options: [
          "What do you study, and what's your favourite subject?",
          "How much money do your parents earn?",
          "Why is your university worse than ours?",
        ],
        why: "Вопросы об учёбе и интересах поддерживают разговор; деньги и сравнение «кто хуже» — неудобные темы.",
      },
    ],
    layer:
      "Портфолио: письмо иностранному студенту о своём университете и план онлайн-беседы «My university».",
  },

  "future-job": {
    title: "Будущая профессия: will, going to, Present Continuous",
    goal: "Описывать профессии в IT и нужные навыки, говорить о планах и прогнозах и выступать с рассказом о будущей профессии.",
    blocks: [
      {
        title: "Профессии в IT",
        text: "Профессию описывают через то, что человек делает: *A data analyst collects data and finds patterns.* Полезные слова: **developer**, **data analyst**, **UX designer**, **QA engineer**, **DevOps engineer**.\n\nНавыки — **skills**: *problem solving, teamwork, communication*. Английский в этом списке тоже есть.",
      },
      {
        title: "Будущее: going to, will, Present Continuous",
        text: "**Going to** — план, решённый заранее: *I'm going to become a data analyst.* **Will** — решение в момент речи и прогноз: *I'll help you. AI will change many jobs.*\n\n**Present Continuous** — договорённость с датой или временем: *I'm meeting my mentor on Friday.*",
      },
      {
        title: "Выступление о будущей профессии",
        text: "Короткое выступление строится так: кем вы будете → почему → что для этого нужно → ваши планы → прогноз.\n\nВ примере студент связывает профессию с агентом для учителя математики, которого делает его команда: живой пример убеждает лучше общих слов.",
      },
    ],
    parsons: "Соберите выступление о будущей профессии: от вступления до вопросов слушателей.",
    practice: [
      {
        task: "Поставьте глагол в нужную форму будущего: план, решение, договорённость или прогноз.",
        hint: "План — `going to`, решение и прогноз — `will`, договорённость — `I'm meeting`.",
      },
      {
        task: "Напишите текст выступления о будущей профессии: 70–120 слов, с going to, will и because.",
        hint: "Начните с `Today I'd like to talk about…`.",
      },
    ],
    mistakes: [
      "*I will to work* → **I will work**: после will глагол без to.",
      "*I going to be* → **I'm going to be**: нужен am, is или are.",
      "will для давно решённого плана: *Next year I will study databases* → **Next year I'm going to study databases**.",
    ],
    quiz: [
      {
        q: "Решение в момент речи: «Я помогу тебе!»",
        options: ["I'm going to help you!", "I'll help you!", "I help you!"],
        why: "Will — для решений, принятых прямо сейчас; going to — для заранее обдуманных планов.",
      },
      {
        q: "Договорённость с датой: «Я встречаюсь с ментором в пятницу».",
        options: [
          "I'm meeting my mentor on Friday.",
          "I will meeting my mentor on Friday.",
          "I meet with my mentor Friday will.",
        ],
        why: "Договорённости с точным временем выражают Present Continuous.",
      },
      {
        q: "Что делает QA engineer?",
        options: [
          "Проектирует экраны",
          "Ищет ошибки до того, как их найдут пользователи",
          "Настраивает серверы",
        ],
        why: "QA — quality assurance, обеспечение качества; экраны проектирует UX designer, а серверы настраивает DevOps engineer.",
      },
    ],
    layer: "Портфолио: текст и запись выступления о будущей профессии — итог первого семестра.",
  },

  "study-abroad": {
    title: "Образование и академическая мобильность: условные предложения",
    goal: "Сравнивать системы образования, рассказывать о Болонском процессе и академической мобильности и писать мотивационное письмо.",
    blocks: [
      {
        title: "Системы образования",
        text: "В Казахстане после школы сдают ЕНТ (*UNT*) и поступают в университет; бакалавриат (**a bachelor's degree**) длится четыре года. В Англии он занимает три года, в Шотландии — четыре, а в США в первые годы в **college** много общих курсов.\n\nВезде есть кредиты (**credits**): благодаря им можно переходить из вуза в вуз.",
      },
      {
        title: "Болонский процесс и мобильность",
        text: "Казахстан присоединился к Болонскому процессу в 2010 году. Поэтому студент может провести семестр в зарубежном вузе, и кредиты засчитают дома — это **academic mobility**.\n\nДля заявки обычно нужны выписка оценок (**transcript**), языковой сертификат и мотивационное письмо (**motivation letter**).",
      },
      {
        title: "Условные предложения",
        text: "Первый тип — реальное условие: *If I get a grant, I will study in Poland.* После **if** ставят настоящее время, а будущее — только в главной части.\n\nВторой тип — воображаемая ситуация: *If I studied abroad, I would learn a lot.* Совет: *If I were you, I would apply.*",
      },
    ],
    parsons: "Соберите мотивационное письмо: от обращения до подписи.",
    practice: [
      {
        task: "Поставьте глаголы в условные предложения первого и второго типа.",
        hint: "После `if` нет `will`: `If I get…, I will…`; совет — `If I were you`.",
      },
      {
        task: "Напишите мотивационное письмо на программу обмена: 90–140 слов, официальным стилем, без сокращений.",
        hint: "Начните с `Dear`, используйте `I am writing to apply`, закончите `Yours faithfully`.",
      },
    ],
    mistakes: [
      "*If I will get a grant* → **If I get a grant**: после if будущее время не ставят.",
      "*If I was you* в письменной речи → **If I were you**.",
      "Разговорный тон в мотивационном письме: *Hi! I'm Arman* → **Dear Selection Committee, I am writing to apply…**",
    ],
    quiz: [
      {
        q: "Как закончить письмо, которое начинается с Dear Selection Committee?",
        options: ["Yours sincerely", "Yours faithfully", "Love"],
        why: "Если имя адресата неизвестно, британское письмо заканчивают Yours faithfully; Yours sincerely — когда обращаются по имени.",
      },
      {
        q: "Какое условное предложение верно?",
        options: [
          "If I get a grant, I will go.",
          "If I will get a grant, I will go.",
          "If I would get a grant, I will go.",
        ],
        why: "В части с if будущее время не ставят: if I get…, I will…",
      },
      {
        q: "Что такое академическая мобильность?",
        options: [
          "Переезд в другой город после выпуска",
          "Учёба в другом вузе, когда кредиты засчитываются дома",
          "Дистанционное обучение",
        ],
        why: "Благодаря общей системе кредитов семестр за рубежом засчитывается в родном вузе.",
      },
    ],
    layer: "Портфолио: мотивационное письмо на программу академической мобильности.",
  },

  "money-home": {
    title: "Семья, бюджет и аренда жилья: модальные глаголы и вежливые вопросы",
    goal: "Говорить о семье в современном обществе и семейном бюджете, читать объявления об аренде и писать вежливый запрос арендодателю.",
    blocks: [
      {
        title: "Семья и бюджет",
        text: "Тема «Семья в современном обществе» — это роли (*both parents work and share the housework*) и деньги. Бюджет (**budget**) состоит из доходов (**income**: стипендия — *a grant*, подработка — *a part-time job*) и расходов (**expenses**: *rent, food, transport*).\n\nПолезные глаголы: **spend on**, **save**, **afford**.",
      },
      {
        title: "Аренда жилья за рубежом",
        text: "В объявлениях (**ads**) свои слова: **to let** — сдаётся, **furnished** — с мебелью, **bills included** — коммунальные услуги включены, **deposit** — залог.\n\nСравнивайте варианты: *This flat is cheaper, but that one is closer to the university.*",
      },
      {
        title: "Модальные глаголы и вежливые вопросы",
        text: "**Have to** — так нужно, **don't have to** — не обязательно, **can't** и **mustn't** — нельзя. Незнакомого человека просят вежливо: **Could you tell me…?**, **Would it be possible to…?**\n\nВ косвенном вопросе порядок слов прямой: *Could you tell me if the bills are included?*",
      },
    ],
    parsons: "Соберите письмо-запрос арендодателю: от обращения до подписи.",
    practice: [
      {
        task: "Вставьте have to, don't have to, could или can't по смыслу, указанному в скобках.",
        hint: "Обязательно — `have to`, не обязательно — `don't have to`, вежливая просьба — `Could you`.",
      },
      {
        task: "Напишите письмо-запрос арендодателю: 80–130 слов, официальным стилем, с двумя вежливыми вопросами.",
        hint: "Начните с `Dear`, используйте `I am writing` и `Could you tell me`, закончите `I look forward to hearing from you`.",
      },
    ],
    mistakes: [
      "*You mustn't buy furniture* в значении «не обязательно» → **You don't have to buy furniture**: mustn't — это запрет.",
      "*Could you tell me where is the flat?* → **Could you tell me where the flat is?**: в косвенном вопросе прямой порядок слов.",
      "Резкие формы в письме незнакомому человеку: *I want…* → **I would like…**, **Could you…?**",
    ],
    quiz: [
      {
        q: "«Вам не нужно покупать мебель» (не обязательно):",
        options: [
          "You mustn't buy furniture.",
          "You don't have to buy furniture.",
          "You can't buy furniture.",
        ],
        why: "Don't have to — нет необходимости; mustn't и can't — запрет.",
      },
      {
        q: "Что значит bills included в объявлении?",
        options: [
          "Коммунальные услуги входят в оплату",
          "Счета нужно оплатить заранее",
          "Счета присылают по почте",
        ],
        why: "Bills — счета за свет, воду, отопление и интернет; included — они уже в цене аренды.",
      },
      {
        q: "Какая просьба самая вежливая?",
        options: [
          "Tell me the price.",
          "I want to see the flat.",
          "Would it be possible to see the flat on Friday?",
        ],
        why: "Would it be possible… и Could you… смягчают просьбу, а повелительное наклонение и I want звучат резко.",
      },
    ],
    layer: "Портфолио: письмо-запрос арендодателю и личный бюджет студента на месяц.",
  },

  travel: {
    title: "Путешествия и туризм: планы, бронирование, буклет",
    goal: "Планировать поездку, бронировать жильё, решать проблемы в дороге и писать туристический буклет о Казахстане.",
    blocks: [
      {
        title: "Планируем поездку",
        text: "О планах поездки говорят с **going to** и Present Continuous (*We're taking the train*). Для расписаний — Present Simple: *The train leaves at 7.40.* Для возможного — **might / may**: *We might go horse riding.*\n\nПолезные слова: **trip**, **journey**, **guest house**, **book**, **return ticket**.",
      },
      {
        title: "Бронирование и проблемы в поездке",
        text: "Бронируют вежливо: *I'd like to book a double room for two nights. Is breakfast included?* О проблеме сообщают спокойно и точно: *The air conditioning doesn't work. My luggage hasn't arrived.*\n\nИ просят помочь: *Could you call a taxi for me, please?*",
      },
      {
        title: "Буклет о Казахстане",
        text: "Туристический буклет — короткие блоки с глаголом в начале: **Discover**, **Visit**, **See**, **Try**, **Don't miss**. Каждый блок — одно место и одна причина поехать.\n\nВ примере — горы, каньон Чарын, озеро Алаколь, бешбармак и мавзолей Ходжи Ахмеда Ясави.",
      },
    ],
    parsons: "Соберите письмо другу о плане поездки на Кольсайские озёра.",
    practice: [
      {
        task: "Поставьте глаголы в форму будущего по подсказке в скобках.",
        hint: "Расписание — `leaves`, договорённость — `are staying`, возможность — `might rain`.",
      },
      {
        task: "Напишите текст буклета о Казахстане для туристов: 70–120 слов, с глаголами в начале предложений.",
        hint: "Используйте `Visit`, `Try` и `Don't miss`.",
      },
    ],
    mistakes: [
      "*The train will leave at 7.40* о расписании → **The train leaves at 7.40**: расписания — в Present Simple.",
      "*It might to rain* → **It might rain**: после might глагол без to.",
      "Длинные абзацы в буклете: турист его просматривает, поэтому нужны короткие предложения с глаголом в начале.",
    ],
    quiz: [
      {
        q: "Как сказать о расписании поезда?",
        options: [
          "The train leaves at 7.40.",
          "The train will leave at 7.40.",
          "The train is leave at 7.40.",
        ],
        why: "Для расписаний используют Present Simple, даже если речь о будущем.",
      },
      {
        q: "Как сказать «Возможно, пойдёт дождь»?",
        options: ["It must rain.", "It might rain.", "It rains maybe."],
        why: "Might и may выражают возможность; must — уверенность или обязанность.",
      },
      {
        q: "Как забронировать номер?",
        options: [
          "Give me a room for two nights.",
          "I want room two nights.",
          "I'd like to book a double room for two nights.",
        ],
        why: "I'd like to… — вежливая формула заказа и бронирования.",
      },
    ],
    layer: "Портфолио: буклет о Казахстане для иностранных туристов.",
  },

  kazakhstan: {
    title: "Казахстан: история, символы и выдающиеся люди, пассивный залог",
    goal: "Рассказывать об истории, символах и экономике Казахстана и о его выдающихся людях, пересказывать текст и использовать пассив.",
    blocks: [
      {
        title: "История и государство",
        text: "Главные даты: независимость — 16 декабря 1991 года, Конституция — 1995 год, новая столица — 1997 год. Государственные символы — **the flag**, **the emblem**, **the anthem**.\n\nОб экономике: *Kazakhstan is rich in oil, gas, uranium and grain.*",
      },
      {
        title: "Выдающиеся люди",
        text: "Абай — поэт, композитор и мыслитель; его «Слова назидания» (*Words of Edification*) переведены на многие языки. Аль-Фараби родился около 870 года в Отраре, его называли «Вторым учителем» после Аристотеля. Кюй Курмангазы «Адай» играют оркестры по всему миру.\n\nГоды жизни пишут так: *Abai Kunanbayev (1845–1904)*.",
      },
      {
        title: "Пассивный залог",
        text: "Пассив (**to be + третья форма**) нужен, когда важно действие, а не тот, кто его совершил: *Nauryz is celebrated in March. The Constitution was adopted in 1995.*\n\nИсполнителя называют через **by**: *were written by Abai*.",
      },
    ],
    parsons: "Соберите выступление об Абае: от вступления до вывода.",
    practice: [
      {
        task: "Поставьте глаголы в пассив в настоящем или прошедшем времени.",
        hint: "`is celebrated`, `was adopted`, `were written by`, `are named after`.",
      },
      {
        task: "Напишите изложение-выступление о выдающемся человеке Казахстана: 80–130 слов, с was born и хотя бы одним пассивом.",
        hint: "Используйте `was born` и, например, `is called` или `is named after`.",
      },
    ],
    mistakes: [
      "*The Constitution adopted in 1995* → **The Constitution was adopted in 1995**: в пассиве нужен to be.",
      "*was write* → **was written**: в пассиве — третья форма глагола.",
      "Изложение, переписанное из текста целыми предложениями: пересказывайте своими словами и короче оригинала.",
    ],
    quiz: [
      {
        q: "«Конституция была принята в 1995 году»:",
        options: [
          "The Constitution adopted in 1995.",
          "The Constitution was adopted in 1995.",
          "The Constitution was adopt in 1995.",
        ],
        why: "Пассив — was / were + третья форма: was adopted.",
      },
      {
        q: "Кого называли «Вторым учителем» после Аристотеля?",
        options: ["Абая", "Курмангазы", "Аль-Фараби"],
        why: "Аль-Фараби комментировал труды Аристотеля, «Первого учителя», и сам получил имя «Второго учителя».",
      },
      {
        q: "Что такое изложение (summary)?",
        options: [
          "Короткий пересказ главного своими словами",
          "Перевод текста слово в слово",
          "Список новых слов",
        ],
        why: "Изложение передаёт главное своими словами и короче оригинала.",
      },
    ],
    layer:
      "Портфолио: изложение и выступление о выдающемся человеке Казахстана — для буклета модуля.",
  },

  science: {
    title: "Наука, технологии и экология: относительные придаточные, аннотация",
    goal: "Читать научно-популярные тексты об энергии и экологии, связывать мысли словами-связками и писать аннотацию статьи.",
    blocks: [
      {
        title: "Наука, технологии и экология",
        text: "Тема уровня B2 «Человек и природа» — это энергия, климат и инновации. Ключевые слова: **renewable energy**, **wind farm**, **solar park**, **emissions**, **storage**, **innovation**.\n\nВ примере — научно-популярная статья о зелёной энергетике Казахстана и об ЭКСПО-2017 «Future Energy».",
      },
      {
        title: "Относительные придаточные и связки",
        text: "**Who** — о людях, **which** — о предметах, **where** — о месте: *A wind farm is a place where turbines produce electricity.*\n\nСвязки делают текст логичным: добавить мысль — **in addition**, противопоставить — **however**, сделать вывод — **therefore, as a result**.",
      },
      {
        title: "Аннотация статьи",
        text: "Аннотация (**abstract**) — 60–100 слов: тема (*The article discusses…*), главная мысль автора (*The author explains…*), вывод (*The author concludes…*) и ваша оценка (*In my opinion…*).\n\nПишите своими словами и в настоящем времени.",
      },
    ],
    parsons: "Соберите аннотацию статьи об агенте для учителя: от темы до вывода.",
    practice: [
      {
        task: "Вставьте who или where и подходящие слова-связки.",
        hint: "О людях — `who`, о месте — `where`; противопоставление — `However`, результат — `As a result`.",
      },
      {
        task: "Напишите аннотацию научно-популярной статьи: 60–100 слов, со связкой и своей оценкой.",
        hint: "Используйте `The article…`, `The author…`, `However` и `In my opinion`.",
      },
    ],
    mistakes: [
      "*An engineer which designs* → **An engineer who designs**: who — о людях, which — о предметах.",
      "*However it depends* → **However, it depends**: после however в начале предложения ставят запятую.",
      "Аннотация, которая пересказывает все детали: в ней только тема, главная мысль, вывод и ваша оценка.",
    ],
    quiz: [
      {
        q: "Какое относительное местоимение используют для людей?",
        options: ["who", "which", "where"],
        why: "Who — о людях, which — о предметах, where — о месте.",
      },
      {
        q: "Какое слово вводит противопоставление?",
        options: ["Therefore", "In addition", "However"],
        why: "However значит «однако»; therefore вводит вывод, in addition добавляет мысль.",
      },
      {
        q: "Чего НЕ должно быть в аннотации?",
        options: ["Темы статьи", "Длинных цитат из текста", "Главного вывода автора"],
        why: "Аннотация пересказывает своими словами тему, мысль, вывод и оценку; длинные цитаты в ней лишние.",
      },
    ],
    layer: "Портфолио: аннотация научно-популярной статьи о технологиях или экологии.",
  },

  media: {
    title: "Новости, СМИ и реклама: косвенная речь, эссе «за и против»",
    goal: "Читать новости, отличать факты от мнений, замечать приёмы рекламы, пересказывать чужие слова и писать эссе «за и против».",
    blocks: [
      {
        title: "Новости",
        text: "Новостная заметка (**news story**) отвечает в первом абзаце (**lead**) на вопросы кто, что, где, когда и почему. Заголовок короткий и без артиклей: *STUDENTS BUILD AI HELPER FOR TEACHERS*.\n\nВ примере — новость о пилоте агента: 12 учителей, 26 минут вместо 43.",
      },
      {
        title: "Факты, мнения и реклама",
        text: "Факт можно проверить (*The pilot lasted four weeks*), мнение — нет (*This is the best app*). Реклама влияет на нас приёмами: числа без источника (*9 out of 10…*), «все уже пользуются» (**bandwagon**), «только сегодня» (**fear of missing out**).\n\nЧитая медиа, спрашивайте себя: откуда это известно?",
      },
      {
        title: "Косвенная речь",
        text: "Пересказывая чужие слова, время сдвигают на шаг назад: *is → was*, *will → would*, *finds → found*: *The teacher said that it found the error.*\n\nВопрос пересказывают через **if / whether** с прямым порядком слов: *She asked if it worked offline.*",
      },
    ],
    parsons: "Соберите эссе «за и против» о социальных сетях как источнике новостей.",
    practice: [
      {
        task: "Перескажите слова в косвенной речи.",
        hint: "Сдвиг времён: `was`, `would`; вопрос — `asked if`.",
      },
      {
        task: "Напишите эссе «за и против» на тему «Социальные сети — хороший источник новостей?»: 100–160 слов, без сокращений.",
        hint: "Используйте `On the one hand`, `On the other hand` и `In conclusion`.",
      },
    ],
    mistakes: [
      "*She asked does it work* → **She asked if it worked**: в косвенном вопросе нет do / does и порядок слов прямой.",
      "Только аргументы «за» в эссе «за и против»: нужны обе стороны и взвешенный вывод.",
      "Сокращения в эссе: *don't, can't* → **do not, cannot**: эссе пишут нейтральным стилем.",
    ],
    quiz: [
      {
        q: "Что из этого — мнение, а не факт?",
        options: [
          "The pilot lasted four weeks.",
          "This is the best app for teachers.",
          "12 teachers took part in the pilot.",
        ],
        why: "«Лучшее» — оценка, её нельзя проверить; длительность пилота и число учителей проверить можно.",
      },
      {
        q: "Студенты сказали: «We will test it in May». Как это пересказать?",
        options: [
          "The students said they would test it in May.",
          "The students said they tests it in May.",
          "The students said that we would tested it in May.",
        ],
        why: "В косвенной речи will сдвигается в would, а we становится they.",
      },
      {
        q: "Чем заканчивается эссе «за и против»?",
        options: [
          "Новым аргументом",
          "Цитатой без комментария",
          "Выводом, который взвешивает обе стороны",
        ],
        why: "Вывод (In conclusion…) подводит итог аргументам за и против; новых аргументов в нём нет.",
      },
    ],
    layer: "Портфолио: эссе «за и против» о медиа.",
  },

  "job-market": {
    title: "Профессия и рынок труда: резюме, сопроводительное письмо, собеседование",
    goal: "Писать резюме и сопроводительное письмо, отвечать на вопросы собеседования и правильно выбирать герундий или инфинитив.",
    blocks: [
      {
        title: "Компетенции и резюме",
        text: "Работодатели ищут не только **hard skills** (Python, SQL), но и **soft skills**: *communication, teamwork, problem solving*. Резюме (**CV**) для международной компании занимает одну страницу: профиль, опыт с результатами в цифрах, образование, навыки.\n\nФото, возраст и семейное положение в нём не указывают.",
      },
      {
        title: "Сопроводительное письмо",
        text: "Сопроводительное письмо (**cover letter**) отвечает на три вопроса: на какую позицию вы претендуете (*I am writing to apply for…*), почему вы подходите (опыт и пример) и что дальше (*I look forward to hearing from you*).\n\nПисьмо с обращением по имени — **Dear Ms Akhmetova** — заканчивают **Yours sincerely**.",
      },
      {
        title: "Собеседование: герундий и инфинитив",
        text: "После **enjoy, finish, avoid, be good at, be interested in** идёт герундий (-ing): *I enjoy working with data.* После **want, decide, hope, plan, would like** — инфинитив с to: *I want to become a data analyst.*\n\nНа вопросы собеседования отвечайте по схеме STAR: ситуация, задача, действие, результат.",
      },
    ],
    parsons: "Соберите ответ на вопрос «Tell me about yourself»: от настоящего к планам.",
    practice: [
      {
        task: "Поставьте глаголы в форму герундия или инфинитива.",
        hint: "`enjoy working`, `want to become`, `good at explaining`, `decided to test`.",
      },
      {
        task: "Напишите сопроводительное письмо на стажировку: 90–140 слов, официальным стилем, с результатом своего проекта.",
        hint: "Начните с `Dear`, используйте `I am writing to apply` и `I enjoy`, закончите `Yours sincerely`.",
      },
    ],
    mistakes: [
      "*I enjoy to work* → **I enjoy working**, но **I want to work**: форму определяет первый глагол.",
      "Обязанности вместо результатов в резюме: *Was responsible for testing* → **Cut checking time from 43 to 26 minutes**.",
      "Одно сопроводительное письмо на все вакансии: назовите компанию, позицию и объясните, почему именно вы.",
    ],
    quiz: [
      {
        q: "Какой вариант верный?",
        options: [
          "I enjoy to work with data.",
          "I enjoy working with data.",
          "I enjoy work with data.",
        ],
        why: "После enjoy идёт герундий: enjoy working.",
      },
      {
        q: "Как лучше ответить на вопрос о слабых сторонах?",
        options: [
          "Сказать, что слабых сторон нет",
          "Перечислить все свои недостатки",
          "Назвать реальную слабость и рассказать, как вы над ней работаете",
        ],
        why: "Работодатель проверяет честность и умение расти; ответ «их нет» звучит неубедительно.",
      },
      {
        q: "Что обычно НЕ указывают в резюме для международной компании?",
        options: [
          "Навыки и уровень английского",
          "Фото, возраст и семейное положение",
          "Проекты с результатами в цифрах",
        ],
        why: "Эти данные не относятся к работе и могут вести к дискриминации, поэтому их не пишут.",
      },
    ],
    layer:
      "Портфолио уровня B1: резюме, сопроводительное письмо и запись пробного собеседования — итог курса.",
  },

  guide: {
    title: "Проект: англоязычный гид для зарубежных гостей",
    goal: "Собрать из записей портфолио гид для иностранных студентов или гостей региона — текст и выступление с ответами на вопросы.",
    blocks: [
      {
        title: "Гид из портфолио",
        text: "За два семестра в портфолио накопились тексты о вас, городе, университете, праздниках и Казахстане. Проект собирает их в гид для иностранного гостя. Тема зависит от выбранной отрасли: например, гид для студентов (*edu*) или экскурсия по предприятию (*industry*).\n\nКаждый раздел гида отвечает на реальный вопрос гостя.",
      },
      {
        title: "Выступление",
        text: "Выступление строится по плану: приветствие → план (**First…, Then…, Finally…**) → разделы со связками (**Let's move on to…**) → вывод (**To sum up…**) → вопросы.\n\nГоворите по ключевым словам, а не читайте текст с листа.",
      },
      {
        title: "Проверка и взаимная рецензия",
        text: "Перед сдачей пройдите по чек-листу и обменяйтесь текстами с однокурсником (**peer review**): он отметит, где гостю будет непонятно.\n\nИИ на этом шаге допустим как помощник — уровень 3 шкалы AIAS: он может предложить правки, но текст и выступление ваши, а в заявлении об использовании ИИ вы указываете, что он сделал.",
      },
    ],
    parsons: "Соберите вступление и план выступления о гиде.",
    practice: [
      {
        task: "Напишите вводный раздел гида о своём городе: 80–130 слов.",
        hint: "Начните с `Welcome to…` и используйте `you can`.",
      },
      {
        task: "Напишите текст выступления о гиде: 100–150 слов, с планом и выводом.",
        hint: "Используйте `First`, `Finally` и `To sum up`.",
      },
    ],
    mistakes: [
      "Гид, собранный из всех записей портфолио подряд: оставьте то, что нужно гостю, и уберите повторы.",
      "Чтение выступления с листа: держите перед собой только план и ключевые слова.",
      "Непроверенные факты и числа: сверяйте каждую дату и цифру с официальным источником.",
    ],
    quiz: [
      {
        q: "Как вежливо переспросить вопрос из зала?",
        options: ["What?", "Could you repeat the question, please?", "Speak louder!"],
        why: "Could you…, please? — вежливая просьба; What? звучит грубо.",
      },
      {
        q: "Зачем однокурснику читать ваш гид до сдачи?",
        options: [
          "Чтобы найти места, где гостю будет непонятно",
          "Чтобы переписать текст за вас",
          "Это нужно только для оценки",
        ],
        why: "Взаимная рецензия показывает текст глазами читателя: свои пропуски автор не замечает.",
      },
      {
        q: "Какая фраза переводит выступление к следующей части?",
        options: ["To sum up…", "Good afternoon!", "Let's move on to…"],
        why: "Let's move on to… связывает части выступления, а To sum up… начинает вывод.",
      },
    ],
    layer:
      "Продукт: англоязычный гид для зарубежных гостей — текст и запись выступления, главная работа языкового портфолио.",
  },
};
