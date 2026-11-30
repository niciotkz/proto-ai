// The course "Foreign language (English)" of Proto AI Engineering: General English of semesters
// 1–2 after the standard curriculum of the Ministry of Education (2018): the social and everyday
// sphere at A2, the sociocultural and academic spheres at B1, and the B2 topics (science and the
// environment, the media, the job market) at the end. The language of the profession follows in
// semester 3 (eng-prof-english-code.ts). Core lessons follow the rows of the discipline's plan
// (eng-course-1.ts); the course runs over two semesters, so each lesson covers two weeks. The
// structure and the English material are shared by all languages; the material uses British
// spelling, like the course books of the reading list (the professional course uses US spelling,
// like documentation). src/test/eng-lessons.test.ts checks that every model answer meets its
// rules and every starter does not.
import { en } from "./eng-code-util";
import type { EngLessonPlan } from "./eng-lessons";

const core = (week: number) => ({
  kind: "core" as const,
  topic: Math.floor((week - 1) / 3),
  week,
  minutes: 45,
  ai: 2,
  language: "en" as const,
});

export const englishLessons: readonly EngLessonPlan[] = [
  // ── Topic 1: me and my life (A2) ───────────────────────────────────────────────────────────
  {
    id: "family",
    ...core(1),
    examples: [
      {
        lang: "en",
        code: en`
          STUDENT FORM
          First name:    Aigerim
          Surname:       Sadykova
          Date of birth: 14/03/2008
          City:          Pavlodar
          Programme:     Software Engineering, year 1
          Email:         aigerim.s@example.com

          About me
          Hi! My name is Aigerim. I'm 18 and I'm from Pavlodar.
          I'm a first-year student. I study software engineering.
          I live in a student hostel with two other girls.
          In my free time I play volleyball and read science fiction.
        `,
      },
      {
        lang: "en",
        code: en`
          My family is not very big. There are five of us.
          My father, Nurlan, is an engineer. He's tall and quiet, and he has got a grey beard.
          My mother, Saule, is a maths teacher. She's kind, patient and very organised.
          My brother Daniyar is 22. He has got short dark hair, and he's really funny.
          My little sister Ayana is 9. She loves drawing.
          My grandparents live near us. My grandmother tells the best stories in the family.
        `,
      },
      {
        lang: "en",
        code: en`
          to be           I am (I'm) • you / we / they are • he / she / it is
                          Are you a student? — Yes, I am. / No, I'm not.

          Present Simple  I live in Pavlodar. • She lives in Astana.
                          Do you play volleyball? • Does he work at a bank?
                          He doesn't like coffee.

          have got        I have got (I've got) a sister. • She has got (she's got) blue eyes.
                          Have you got a brother? — Yes, I have. / No, I haven't.
        `,
      },
    ],
    parsons: [
      "Hello! My name is Timur.",
      "I'm 17 and I'm from Shymkent.",
      "Now I'm a first-year student in Astana.",
      "There are four people in my family: my parents, my sister and me.",
      "My sister Dana is 24. She's a doctor.",
      "And what about you? Tell me about your family!",
    ],
    practice: [
      {
        starter: en`
          My name ___ Aigerim. I ___ 18 years old.
          My father ___ (work) at a power plant.
          My brother ___ got short dark hair.
          ___ your sister live in Almaty?
        `,
        solution: en`
          My name is Aigerim. I am 18 years old.
          My father works at a power plant.
          My brother has got short dark hair.
          Does your sister live in Almaty?
        `,
        rules: [
          {
            all: ["my name is aigerim", "father works", "brother has got", "does your sister live"],
          },
          { any: ["i am 18", "i'm 18"] },
          { none: ["___", "(work)"] },
        ],
      },
      {
        starter: "",
        solution:
          "Hello! My name is Timur and I'm 17. I'm from Shymkent, but now I live in Astana. I'm a first-year student and I study computer science. There are four people in my family: my parents, my sister and me. My father is a driver and my mother is a nurse. My sister Dana is a doctor. She's kind and very clever. In my free time I play football and learn English.",
        rules: [
          { any: ["my name is", "i'm", "i am"] },
          { all: ["family"] },
          {
            any: ["mother", "father", "parents", "brother", "sister", "grandmother", "grandfather"],
          },
          { words: [50, 90] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },
  {
    id: "home",
    ...core(2),
    examples: [
      {
        lang: "en",
        code: en`
          We live in a flat on the fifth floor of a new building in Astana.
          There are three rooms: a living room and two bedrooms.
          There is a small kitchen with a big window.
          There isn't a balcony, but there are a lot of plants.
          My favourite place is my desk next to the window.
        `,
      },
      {
        lang: "en",
        code: en`
          On weekdays I usually get up at 7.
          I always have breakfast with my grandmother.
          Classes start at 9 and finish at 3.
          I often study in the library after classes.
          I sometimes cook dinner, but I never wash the dishes. My brother does!
          At the weekend I visit my parents.
        `,
      },
      {
        lang: "en",
        code: en`
          Three generations live in our home.
          My grandmother usually cooks lunch, and my grandfather reads the news.
          My parents work in the city centre.
          Right now my grandmother is teaching my little sister a Kazakh song,
          and my parents are watching a film.
          In many young families today, both parents work, and grandparents help with the children.
        `,
      },
    ],
    parsons: [
      "Hi Sam,",
      "Thanks for your email! Let me tell you about my new home.",
      "I live in a student hostel near the university.",
      "My room is on the third floor. There are two beds, two desks and a wardrobe.",
      "The second bed is Madina's. She's my roommate from Taraz.",
      "Write soon,",
      "Aliya",
    ],
    practice: [
      {
        starter: en`
          ___ a big window in my room.
          ___ two desks and a wardrobe.
          I ___ (usually / get up) at 7.
          Right now my sister ___ (do) her homework.
        `,
        solution: en`
          There is a big window in my room.
          There are two desks and a wardrobe.
          I usually get up at 7.
          Right now my sister is doing her homework.
        `,
        rules: [
          {
            all: [
              "there is a big window",
              "there are two desks",
              "i usually get up",
              "is doing her homework",
            ],
          },
          { none: ["___", "(usually", "(do)"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Hi Sam,

          Thanks for your email! I live in a student hostel near the university. My room is on the third floor. There are two beds, two desks and a big window. I share the room with Madina, a girl from Taraz. On weekdays I usually get up at 7 and have breakfast in the canteen. Classes finish at 3, and then I often study in the library. At the weekend I sometimes visit my grandparents.

          Write soon,
          Aliya
        `,
        rules: [
          { starts: ["hi", "hello", "dear"] },
          { any: ["there is", "there are", "there's"] },
          { any: ["usually", "always", "often", "sometimes", "never"] },
          { any: ["write soon", "best wishes", "love", "see you", "take care"] },
          { words: [60, 100] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "health",
    ...core(3),
    examples: [
      {
        lang: "en",
        code: en`
          Five habits of healthy students
          1. Sleep for seven or eight hours. Don't study all night before an exam.
          2. Move every day: walk to the university, play volleyball or go to the gym.
          3. Eat a good breakfast: some porridge, an egg or some fruit.
          4. Drink water, not a lot of sugary drinks.
          5. Put your phone away for an hour before bed.
        `,
      },
      {
        lang: "en",
        code: en`
          Countable (a / some / many)    an apple, some apples, How many apples?
          Uncountable (some / much)      some water, some bread, How much sugar?
          Questions and negatives        Is there any milk? — No, there isn't any milk.
                                         Are there any eggs? — Yes, there are some eggs.
          a lot of (with both)           a lot of fruit, a lot of vegetables
        `,
      },
      {
        lang: "en",
        code: en`
          Doctor:  What's the matter?
          Student: I've got a headache and a sore throat.
          Doctor:  Have you got a temperature?
          Student: Yes, a little.
          Doctor:  You should stay in bed and drink a lot of warm tea.
                   You mustn't go to classes for two days.
          Student: Should I take any medicine?
          Doctor:  Yes, take these tablets after meals.
        `,
      },
    ],
    parsons: [
      "Doctor: Good morning. What's the matter?",
      "Student: I've got a bad cough and a temperature.",
      "Doctor: When did it start?",
      "Student: On Monday.",
      "Doctor: You should stay at home and drink a lot of water.",
      "Student: Thank you, doctor. Goodbye.",
    ],
    practice: [
      {
        starter: en`
          How ___ water do you drink a day?
          How ___ hours do you sleep?
          Is there ___ milk in the fridge?
          You look tired. You ___ go to bed early.
        `,
        solution: en`
          How much water do you drink a day?
          How many hours do you sleep?
          Is there any milk in the fridge?
          You look tired. You should go to bed early.
        `,
        rules: [
          { all: ["how much water", "how many hours", "is there any milk", "you should go"] },
          { none: ["___"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Dear first-year student,

          University life is busy, so you should take care of your health. You should sleep for at least seven hours, especially before exams. You shouldn't drink a lot of energy drinks. Eat some fruit and vegetables every day and have a good breakfast. You should also move more: walk to classes or join a sports club. And you mustn't forget about your friends!

          Good luck,
          Asel
        `,
        rules: [
          { any: ["you should", "you shouldn't", "you should not"] },
          {
            any: ["sleep", "sport", "walk", "gym", "water", "breakfast", "fruit", "vegetables"],
          },
          { none: ["should to", "must to"] },
          { words: [50, 90] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },

  // ── Topic 2: the world around us (A2) ──────────────────────────────────────────────────────
  {
    id: "world",
    ...core(4),
    examples: [
      {
        lang: "en",
        code: en`
          Country fact file: Kazakhstan
          Capital:     Astana
          Population:  about 20 million
          Area:        2.7 million square kilometres, the ninth largest country in the world
          Languages:   Kazakh (the state language), Russian
          Borders:     Russia, China, Kyrgyzstan, Uzbekistan and Turkmenistan
          Water:       the Caspian Sea, Lake Balkhash, the Irtysh River
        `,
      },
      {
        lang: "en",
        code: en`
          English is an official language in more than 50 countries.
          The United Kingdom: England, Scotland, Wales and Northern Ireland. Capital: London.
          The United States of America: 50 states. Capital: Washington, D.C.
          Canada: English and French are official languages. Capital: Ottawa.
          Australia: a country and a continent. Capital: Canberra.
          New Zealand: two main islands. Capital: Wellington.
          Ireland: Capital: Dublin.
        `,
      },
      {
        lang: "en",
        code: en`
          No article     Kazakhstan, Canada, London, Lake Balkhash, Mount Everest
          the            the UK, the USA, the Caspian Sea, the Irtysh, the Alps
                         (seas, rivers, mountain ranges; names with United, States, Kingdom)

          Comparatives   Canada is bigger than Kazakhstan.
                         Winters in Astana are colder than in Almaty.
          Superlatives   Russia is the largest country in the world.
                         Kazakhstan is the largest country without a sea coast.
                         Australia is one of the most beautiful countries to visit.
        `,
      },
    ],
    parsons: [
      "Let me tell you three things about Kazakhstan.",
      "First, it is very big: the ninth largest country in the world.",
      "Second, it has two big cities: Astana, the capital, and Almaty.",
      "Finally, it has amazing nature, for example the Charyn Canyon.",
      "Thank you for listening!",
    ],
    practice: [
      {
        starter: en`
          ___ Caspian Sea is ___ (large) lake in the world.
          Canada is ___ (big) than Kazakhstan.
          London is the capital of ___ UK.
          Astana is ___ (cold) than Almaty in winter.
        `,
        solution: en`
          The Caspian Sea is the largest lake in the world.
          Canada is bigger than Kazakhstan.
          London is the capital of the UK.
          Astana is colder than Almaty in winter.
        `,
        rules: [
          { all: ["the caspian sea is the largest", "bigger than", "of the uk", "colder than"] },
          { none: ["___", "(large)", "(big)", "(cold)", "more big", "more cold"] },
        ],
      },
      {
        starter: "",
        solution:
          "Kazakhstan is in Central Asia, between Russia and China. It is the ninth largest country in the world and the largest country without a sea coast. The capital is Astana, but the biggest city is Almaty. The longest river is the Irtysh. Winters in Astana are colder than in Moscow, and summers are hot and dry. People speak Kazakh and Russian, and many young people also speak English.",
        rules: [
          { all: ["capital"] },
          {
            any: [
              "than",
              "the largest",
              "the biggest",
              "the most",
              "the longest",
              "the highest",
              "the oldest",
            ],
          },
          { words: [50, 90] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },
  {
    id: "cities",
    ...core(5),
    examples: [
      {
        lang: "en",
        code: en`
          Astana: a young capital
          Astana became the capital of Kazakhstan in 1997. The city stands on the Ishim River.
          Visit Baiterek: its viewing deck is 97 metres high, and from there you can see
          the whole city. Walk along the embankment in summer or skate in the central park
          in winter. Don't miss the National Museum of Kazakhstan, one of the largest museums
          in Central Asia.
        `,
      },
      {
        lang: "en",
        code: en`
          Last summer my family visited London.
          We arrived on Friday and stayed in a small hotel near Hyde Park.
          On Saturday we went to the British Museum. It was free!
          We saw the Tower of London and walked across Tower Bridge.
          I didn't like the weather (it rained every day), but I loved the city.
        `,
      },
      {
        lang: "en",
        code: en`
          A: Excuse me, how can I get to Khan Shatyr?
          B: Go straight along this street to the traffic lights.
             Then turn left and walk for five minutes.
             It's on your right, opposite the park.
          A: Is it far?
          B: No, it's about ten minutes on foot.
          A: Thank you very much!
        `,
      },
    ],
    parsons: [
      "Excuse me, is there a pharmacy near here?",
      "Yes, there is one on Abai Avenue.",
      "How do I get there?",
      "Go straight on and take the second street on the left.",
      "The pharmacy is next to the bank.",
      "Thanks a lot!",
    ],
    practice: [
      {
        starter: en`
          Last year we ___ (go) to Almaty.
          We ___ (stay) with my aunt.
          We ___ (see) the Medeu ice rink.
          I ___ (not / like) the traffic, but the mountains ___ (be) beautiful.
        `,
        solution: en`
          Last year we went to Almaty.
          We stayed with my aunt.
          We saw the Medeu ice rink.
          I didn't like the traffic, but the mountains were beautiful.
        `,
        rules: [
          { all: ["we went", "we stayed", "we saw", "were beautiful"] },
          { any: ["didn't like", "did not like"] },
          { none: ["___", "goed", "seed", "(go)", "(stay)", "(see)", "(be)"] },
        ],
      },
      {
        starter: "",
        solution:
          "Welcome to Pavlodar! My favourite place is the Irtysh embankment. From the university, go straight along the main street to the traffic lights. Then turn left and walk for about ten minutes. You will see the river in front of you. Walk along the embankment to the mosque: it is beautiful in the evening. On the way, there is a nice café opposite the bus stop. Last summer I walked there every day with my friends.",
        rules: [
          { any: ["turn left", "turn right"] },
          { any: ["go straight", "walk along", "go along", "cross"] },
          { none: ["turn to left", "turn to right"] },
          { words: [50, 90] },
        ],
      },
    ],
    quiz: [0, 2, 1],
  },
  {
    id: "traditions",
    ...core(6),
    examples: [
      {
        lang: "en",
        code: en`
          Nauryz is the spring holiday of Kazakhstan. People celebrate it on 21–23 March,
          when day and night are equal. Families cook nauryz kozhe, a soup of seven ingredients,
          and visit their relatives. In the city squares there are concerts, yurts and games.
          People wish each other a happy and rich new year.
        `,
      },
      {
        lang: "en",
        code: en`
          Christmas (25 December) is the most important family holiday in the UK.
          People decorate a Christmas tree, send cards and give presents.
          Thanksgiving is on the fourth Thursday of November in the USA.
          Families get together for a big dinner with turkey and pumpkin pie.
          In Kazakhstan, Independence Day is on 16 December.
        `,
      },
      {
        lang: "en",
        code: en`
          Past Continuous: an action in progress at a moment in the past
            At 8 o'clock we were cooking nauryz kozhe.

          Past Continuous + Past Simple: a long action and a short one
            We were having dinner when my uncle arrived.
            While I was watching the concert, it started to snow.
        `,
      },
    ],
    parsons: [
      "Dear Emma,",
      "Happy Nauryz from Kazakhstan!",
      "It is our spring holiday, and it celebrates the new year.",
      "Today my family is cooking nauryz kozhe, and I'm helping my grandmother.",
      "I wish you a lot of happiness, health and luck in the new year!",
      "Best wishes,",
      "Zhanna",
    ],
    practice: [
      {
        starter: en`
          We ___ (have) dinner when my uncle ___ (arrive).
          While I ___ (watch) the concert, it ___ (start) to snow.
          At 8 o'clock yesterday my parents ___ (decorate) the yurt.
        `,
        solution: en`
          We were having dinner when my uncle arrived.
          While I was watching the concert, it started to snow.
          At 8 o'clock yesterday my parents were decorating the yurt.
        `,
        rules: [
          {
            all: [
              "were having dinner",
              "uncle arrived",
              "was watching",
              "started to snow",
              "were decorating",
            ],
          },
          { none: ["___"] },
        ],
      },
      {
        starter: "",
        solution:
          "My favourite holiday is Nauryz. Last year we celebrated it at my grandparents' house in Turkistan. On the morning of 22 March, my mother and grandmother were cooking nauryz kozhe, and my cousins were decorating the yard. While we were having lunch, our neighbours came to congratulate us. In the evening we went to the city square. There were concerts, games and a lot of people in national costumes. It was a happy day, and we wished each other a good year.",
        rules: [
          {
            any: [
              "nauryz",
              "new year",
              "independence day",
              "christmas",
              "ait",
              "birthday",
              "thanksgiving",
            ],
          },
          { any: ["while", "when"] },
          { any: ["was", "were"] },
          { words: [60, 100] },
        ],
      },
    ],
    quiz: [0, 1, 2],
  },

  // ── Topic 3: study and work (A2–B1) ────────────────────────────────────────────────────────
  {
    id: "university",
    ...core(7),
    examples: [
      {
        lang: "en",
        code: en`
          Hi Lucas,
          I'm happy that you're coming to our university next semester!
          Our university is in the centre of Astana. It has six faculties and about 12,000 students.
          I study software engineering. This semester I've got maths, programming, history and English.
          Classes start at 9 and usually finish at 3. The library is open until 10 in the evening.
          There is a sports centre and a student club for almost everything: robotics, music, debate.
          See you soon,
          Dias
        `,
      },
      {
        lang: "en",
        code: en`
          Experience (ever / never)  Have you ever studied abroad? — No, I've never been abroad.
          A result now               I've lost my student card. (I haven't got it now.)
          just / already / yet       I've just finished my first project.
                                     We've already had two tests this semester.
                                     Have you chosen your clubs yet? — Not yet.

          Present Perfect or Past Simple?
            I've been to London.             (some time in my life)
            I went to London in 2023.        (a finished time)
        `,
      },
      {
        lang: "en",
        code: en`
          Q: What do you study?
          A: I study software engineering. It's a four-year programme.
          Q: What's your favourite subject?
          A: Programming, because I like making things that work.
          Q: What have you done this semester?
          A: I've joined the robotics club, and I've made a small game in Python.
          Q: What do you like about student life?
          A: I like the people and the freedom, but I miss my mum's cooking!
        `,
      },
    ],
    parsons: [
      "Hi Lucas,",
      "Thanks for your questions about our university.",
      "It is in the centre of Astana, near the river.",
      "I've studied here for three months, and I really like it.",
      "The best thing is the student clubs: I've already joined two.",
      "See you in February,",
      "Dias",
    ],
    practice: [
      {
        starter: en`
          I ___ (join) the robotics club last week.
          ___ you ever ___ (be) to London?
          We ___ already ___ (have) two tests this semester.
          I ___ (not / choose) my elective yet.
        `,
        solution: en`
          I joined the robotics club last week.
          Have you ever been to London?
          We have already had two tests this semester.
          I haven't chosen my elective yet.
        `,
        rules: [
          {
            all: [
              "joined the robotics club",
              "have you ever been",
              "already had two tests",
              "chosen my elective yet",
            ],
          },
          { any: ["haven't chosen", "have not chosen"] },
          { none: ["___", "have joined the robotics club last week"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Hi Lucas,

          I'm glad you're coming to our university! It is in the centre of Astana, and about 12,000 students study here. I'm a first-year student of software engineering. I've already had my first exams, and I've passed them all! My favourite subject is programming. Classes usually start at 9 and finish at 3. There is a big library, a sports centre and a lot of student clubs. I've joined the robotics club, and we've just built our first robot. You'll love it here.

          See you soon,
          Dias
        `,
        rules: [
          { starts: ["hi", "hello", "dear"] },
          { all: ["university"] },
          {
            any: [
              "i've",
              "we've",
              "have already",
              "have just",
              "have been",
              "haven't",
              "has been",
              "have joined",
              "have studied",
            ],
          },
          { words: [70, 110] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },
  {
    id: "future-job",
    ...core(8),
    examples: [
      {
        lang: "en",
        code: en`
          A software developer writes and tests code for apps and websites.
          A data analyst collects data and finds patterns that help a business decide.
          A UX designer studies users and designs screens that are easy to use.
          A QA engineer looks for bugs before the users find them.
          A DevOps engineer keeps servers and deployments running.
          Skills that employers want: problem solving, teamwork, communication and English.
        `,
      },
      {
        lang: "en",
        code: en`
          going to: a plan or an intention        I'm going to become a data analyst.
          will: a decision now or a prediction    I'll help you with the project.
                                                  AI will change many jobs.
          Present Continuous: an arrangement      I'm meeting my mentor on Friday.
        `,
      },
      {
        lang: "en",
        code: en`
          In the future I'm going to work as a software developer.
          I chose this profession because I love solving problems.
          A developer needs to know programming, maths and English.
          Right now I'm learning Python, and next year I'm going to study databases.
          I think AI will not replace developers, but it will change how we work.
          For example, our team is building an agent that helps a maths teacher check works.
        `,
      },
    ],
    parsons: [
      "Today I'd like to talk about my future profession.",
      "I'm going to be a data analyst.",
      "Data analysts find patterns in data and help people make decisions.",
      "To do this job, you need maths, programming and good English.",
      "After my second year, I'm going to do an internship at a bank.",
      "Thank you! Do you have any questions?",
    ],
    practice: [
      {
        starter: en`
          After university I ___ (be) a data analyst. (a plan)
          The bag looks heavy. I ___ (help) you! (a decision now)
          I ___ (meet) my mentor at 3 o'clock on Friday. (an arrangement)
          In ten years, AI ___ (change) many jobs. (a prediction)
        `,
        solution: en`
          After university I am going to be a data analyst. (a plan)
          The bag looks heavy. I will help you! (a decision now)
          I am meeting my mentor at 3 o'clock on Friday. (an arrangement)
          In ten years, AI will change many jobs. (a prediction)
        `,
        rules: [
          { any: ["i am going to be", "i'm going to be"] },
          { any: ["i will help", "i'll help"] },
          { any: ["i am meeting", "i'm meeting"] },
          { all: ["will change many jobs"] },
          { none: ["___", "(be)", "(help)", "(meet)", "(change)"] },
        ],
      },
      {
        starter: "",
        solution:
          "Today I'd like to talk about my future profession. I'm going to be a software developer. Developers write and test code for apps and websites. I chose this job because I love solving problems and I like seeing the result of my work. A developer needs programming, maths and good English. Right now I'm learning Python, and next summer I'm going to do an internship. I think AI will not replace developers, but it will change our work. Thank you for listening!",
        rules: [
          { any: ["going to"] },
          { any: ["will", "'ll"] },
          { any: ["because"] },
          { words: [70, 120] },
        ],
      },
    ],
    quiz: [1, 0, 1],
  },
  {
    id: "study-abroad",
    ...core(9),
    examples: [
      {
        lang: "en",
        code: en`
          In Kazakhstan, children start school at 6 or 7 and study for 11 years.
          After the UNT, students enter a university. A bachelor's degree usually takes four years.
          In the UK, a bachelor's degree takes three years in England and four in Scotland.
          In the USA, students go to college; the first two years include many general courses.
          All these countries use credits, so students can move between universities.
        `,
      },
      {
        lang: "en",
        code: en`
          Kazakhstan joined the Bologna Process in 2010.
          Thanks to it, a student from Almaty can study for one semester in Europe,
          and the credits count at home. This is called academic mobility.
          To apply for an exchange, you usually need a transcript of your grades,
          a language certificate and a motivation letter.
        `,
      },
      {
        lang: "en",
        code: en`
          First conditional: a real possibility
            If I get a grant, I will study in Poland next year.

          Second conditional: an imaginary situation
            If I studied abroad, I would learn a lot about other cultures.
            If I were you, I would apply for an exchange.
        `,
      },
    ],
    parsons: [
      "Dear Selection Committee,",
      "I am writing to apply for the exchange programme in Software Engineering.",
      "I am a first-year student at a university in Astana.",
      "I would like to study abroad because I want to learn how other universities teach AI.",
      "If I am selected, I will share my experience with the students of my faculty.",
      "Thank you for considering my application.",
      "Yours faithfully,",
      "Arman Seitkali",
    ],
    practice: [
      {
        starter: en`
          If I ___ (get) a grant, I ___ (study) in Poland next year.
          If I ___ (be) you, I ___ (apply) for an exchange.
          If she ___ (have) more time, she would learn Korean.
        `,
        solution: en`
          If I get a grant, I will study in Poland next year.
          If I were you, I would apply for an exchange.
          If she had more time, she would learn Korean.
        `,
        rules: [
          { all: ["if i get a grant", "if i were you", "if she had more time"] },
          { any: ["i will study", "i'll study"] },
          { any: ["i would apply", "i'd apply"] },
          { none: ["___", "if i will get", "if i would be"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Dear Selection Committee,

          I am writing to apply for the one-semester exchange programme in Computer Science. I am a first-year student of Software Engineering at a university in Astana.

          I would like to study abroad for two reasons. First, I want to learn how European universities teach artificial intelligence. Second, I would like to improve my English and meet students from other countries. In my free time, I work on an AI agent that helps a maths teacher check students' works.

          If I am selected, I will share my experience with the students of my faculty.

          Thank you for considering my application.

          Yours faithfully,
          Arman Seitkali
        `,
        rules: [
          { starts: ["dear"] },
          { all: ["i am writing to apply"] },
          { any: ["yours faithfully", "yours sincerely"] },
          { none: ["i'm", "don't", "can't", "wanna"] },
          { words: [90, 140] },
        ],
      },
    ],
    quiz: [1, 0, 1],
  },

  // ── Topic 4: society and culture (B1) ──────────────────────────────────────────────────────
  {
    id: "money-home",
    ...core(10),
    examples: [
      {
        lang: "en",
        code: en`
          In many families today, both parents work and share the housework.
          Young people often leave home to study and live on a student budget.
          A simple budget has two parts: income (a grant, a part-time job, help from parents)
          and expenses (rent, food, transport, the phone).
          A good rule: plan your spending at the start of the month and save a little.
        `,
      },
      {
        lang: "en",
        code: en`
          TO LET: a one-bedroom flat, 10 minutes from the university.
          Furnished, washing machine, Wi-Fi. £650 a month, bills included.
          Deposit: one month's rent. No pets. Available from 1 September.
        `,
      },
      {
        lang: "en",
        code: en`
          have to / don't have to   You have to pay a deposit. You don't have to buy furniture.
          can / can't (allowed)     Can I keep a bicycle in the flat? — Sorry, you can't.
          Polite questions          Could you tell me if the bills are included?
                                    Would it be possible to see the flat on Friday?
        `,
      },
    ],
    parsons: [
      "Dear Mr Brown,",
      "I am writing about the one-bedroom flat in your advertisement.",
      "I am a student from Kazakhstan, and I am starting my studies in September.",
      "Could you tell me if the rent includes bills?",
      "Would it be possible to see the flat online this week?",
      "I look forward to hearing from you.",
      "Yours sincerely,",
      "Aruzhan Bekova",
    ],
    practice: [
      {
        starter: en`
          You ___ pay a deposit of one month's rent. (it is necessary)
          You ___ buy furniture: the flat is furnished. (it is not necessary)
          ___ you tell me if the bills are included? (a polite question)
          Sorry, you ___ keep pets in the flat. (it is not allowed)
        `,
        solution: en`
          You have to pay a deposit of one month's rent. (it is necessary)
          You don't have to buy furniture: the flat is furnished. (it is not necessary)
          Could you tell me if the bills are included? (a polite question)
          Sorry, you can't keep pets in the flat. (it is not allowed)
        `,
        rules: [
          { all: ["you have to pay", "tell me if the bills"] },
          { any: ["don't have to buy", "do not have to buy"] },
          { any: ["could you tell", "would you tell"] },
          { any: ["can't keep", "cannot keep", "mustn't keep"] },
          { none: ["___"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Dear Mr Brown,

          I am writing about the one-bedroom flat in your advertisement on the university website. I am a student from Kazakhstan, and I am starting a one-semester exchange programme in September.

          I have a few questions. Could you tell me if the rent includes bills and Wi-Fi? How long is the minimum contract? I also have a bicycle: would it be possible to keep it in the hall?

          Would it be possible to see the flat online this week?

          I look forward to hearing from you.

          Yours sincerely,
          Aruzhan Bekova
        `,
        rules: [
          { starts: ["dear"] },
          { all: ["i am writing", "i look forward to hearing from you"] },
          { any: ["could you", "would it be possible", "would you"] },
          { any: ["yours sincerely", "yours faithfully"] },
          { words: [80, 130] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "travel",
    ...core(11),
    examples: [
      {
        lang: "en",
        code: en`
          A: Where are you going this summer?
          B: We're going to Lake Kaindy and the Kolsai Lakes.
          A: How are you getting there?
          B: We're taking the train to Almaty, and then a minibus.
             The train leaves at 7.40 on Friday evening.
          A: Where will you stay?
          B: In a guest house. We might go horse riding if the weather is good.
        `,
      },
      {
        lang: "en",
        code: en`
          Booking a room   I'd like to book a double room for two nights, from 12 to 14 July.
                           Is breakfast included?
          A problem        Excuse me, the air conditioning in my room doesn't work.
                           I'm afraid my luggage hasn't arrived.
                           Could you call a taxi for me, please?
        `,
      },
      {
        lang: "en",
        code: en`
          Discover Kazakhstan
          Ski in the mountains near Almaty in winter and swim in Lake Alakol in summer.
          See the Charyn Canyon, a red canyon about 200 kilometres from Almaty.
          Try beshbarmak, the national dish, and drink kymyz with a nomad family.
          Visit Turkistan and the Mausoleum of Khoja Ahmed Yasawi, a UNESCO World Heritage Site.
          The best time to visit: May, June and September.
        `,
      },
    ],
    parsons: [
      "Hi Tom,",
      "Great news: I've booked our trip to the Kolsai Lakes!",
      "The train leaves Astana at 7.40 on Friday evening.",
      "We're arriving in Almaty on Saturday morning.",
      "From there, a minibus is taking us to the lakes.",
      "If it rains, we might visit the Charyn Canyon instead.",
      "See you at the station,",
      "Erlan",
    ],
    practice: [
      {
        starter: en`
          The train ___ (leave) at 7.40. (a timetable)
          We ___ (stay) in a guest house: I booked it yesterday. (an arrangement)
          Take an umbrella: it ___ (rain) in the mountains. (a possibility)
        `,
        solution: en`
          The train leaves at 7.40. (a timetable)
          We are staying in a guest house: I booked it yesterday. (an arrangement)
          Take an umbrella: it might rain in the mountains. (a possibility)
        `,
        rules: [
          { all: ["train leaves at"] },
          { any: ["we are staying", "we're staying"] },
          { any: ["might rain", "may rain", "could rain"] },
          { none: ["___", "(leave)", "(stay)", "(rain)"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Discover Kazakhstan!

          Kazakhstan is a great place for people who love nature and history. In winter, ski in the mountains near Almaty. In summer, swim in Lake Alakol or walk around the Kolsai Lakes. Don't miss the Charyn Canyon: it is red, wild and beautiful. Visit Turkistan and see the Mausoleum of Khoja Ahmed Yasawi, a UNESCO World Heritage Site. Try beshbarmak and kymyz with a nomad family. The best time to visit is May, June or September. You will want to come back!
        `,
        rules: [
          { any: ["visit", "see", "try", "discover", "don't miss"] },
          {
            any: [
              "astana",
              "almaty",
              "turkistan",
              "charyn",
              "kolsai",
              "kaindy",
              "burabay",
              "balkhash",
              "alakol",
              "shymkent",
              "altai",
            ],
          },
          { words: [70, 120] },
        ],
      },
    ],
    quiz: [0, 1, 2],
  },
  {
    id: "kazakhstan",
    ...core(12),
    examples: [
      {
        lang: "en",
        code: en`
          Kazakhstan became independent on 16 December 1991.
          The Constitution was adopted in 1995, and the capital was moved to Astana in 1997.
          The state symbols are the flag, the emblem and the anthem.
          The blue flag shows a golden sun and a steppe eagle.
          Kazakhstan is rich in oil, gas, uranium and grain,
          and it is a bridge between Europe and Asia.
        `,
      },
      {
        lang: "en",
        code: en`
          Abai Kunanbayev (1845–1904) was a poet, a composer and a thinker.
          His "Words of Edification" are read in many languages.
          Al-Farabi was born in Otrar in about 870.
          He was called "the Second Teacher", after Aristotle.
          Kurmangazy (1823–1896) was a great composer of kuis:
          his kui "Adai" is played by orchestras all over the world.
        `,
      },
      {
        lang: "en",
        code: en`
          Active    People celebrate Nauryz in March.
          Passive   Nauryz is celebrated in March.
          Past      The Constitution was adopted in 1995.
                    The new capital was built on the Ishim River.
          With by   "Words of Edification" were written by Abai.
        `,
      },
    ],
    parsons: [
      "I'd like to tell you about Abai Kunanbayev.",
      "He was born in 1845 in the Chingiz mountains.",
      "He was a poet, a composer and a thinker.",
      "He translated Pushkin and Lermontov into Kazakh.",
      "Today his books are read all over the world, and many streets are named after him.",
      "That's why I think he is the most important Kazakh writer.",
    ],
    practice: [
      {
        starter: en`
          Nauryz ___ (celebrate) on 21–23 March.
          The Constitution ___ (adopt) in 1995.
          "Words of Edification" ___ (write) by Abai.
          Today many streets ___ (name) after him.
        `,
        solution: en`
          Nauryz is celebrated on 21–23 March.
          The Constitution was adopted in 1995.
          "Words of Edification" were written by Abai.
          Today many streets are named after him.
        `,
        rules: [
          { all: ["is celebrated", "was adopted", "were written by abai", "are named after"] },
          { none: ["___", "(celebrate)", "(adopt)", "(write)", "(name)"] },
        ],
      },
      {
        starter: "",
        solution:
          "I'd like to tell you about al-Farabi. He was born in about 870 in Otrar, a city on the Silk Road in the south of Kazakhstan. He studied in Baghdad and wrote more than a hundred works on philosophy, mathematics, music and politics. He was called the Second Teacher, because people believed that only Aristotle knew more. His ideas are still studied at universities. Today the Kazakh National University is named after him. I think his life shows that knowledge can connect cultures.",
        rules: [
          { all: ["was born"] },
          {
            any: [
              "is called",
              "was called",
              "are read",
              "is read",
              "is played",
              "are played",
              "was written",
              "were written",
              "is named",
              "are named",
              "was built",
              "are studied",
              "is known",
            ],
          },
          { words: [80, 130] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },

  // ── Topic 5: the modern world (B1–B2) ──────────────────────────────────────────────────────
  {
    id: "science",
    ...core(13),
    examples: [
      {
        lang: "en",
        code: en`
          Can the steppe power the country?
          Kazakhstan gets most of its electricity from coal, but this is changing.
          Today wind farms and solar parks produce a growing share of energy.
          The idea was shown to the world at EXPO-2017 in Astana, which was called "Future Energy".
          The steppe is windy and sunny, so the country has a huge potential.
          However, green energy needs storage, because the wind does not blow all the time.
        `,
      },
      {
        lang: "en",
        code: en`
          Relative clauses
            A wind farm is a place where many turbines produce electricity.
            Engineers who design solar parks need maths and physics.
            The battery, which stores energy, is the most expensive part.

          Linking words
            in addition, moreover        add an idea
            however, although            show a contrast
            therefore, as a result       show a result
        `,
      },
      {
        lang: "en",
        code: en`
          The article "Can the steppe power the country?" discusses green energy in Kazakhstan.
          The author explains that the country still depends on coal.
          However, wind and solar energy are growing.
          The author concludes that energy storage is the main problem.
          In my opinion, the article is useful, because it explains a complex topic in simple words.
        `,
      },
    ],
    parsons: [
      'The article "Robots in the classroom" is about AI in schools.',
      "The author describes how an AI agent helps a maths teacher check works.",
      "According to the article, the teacher now spends 26 minutes instead of 43.",
      "However, the author warns that a person must make the final decision.",
      "In conclusion, the article shows both the benefits and the limits of AI.",
    ],
    practice: [
      {
        starter: en`
          An engineer ___ designs wind farms needs good maths.
          Astana is the city ___ EXPO-2017 took place.
          Solar energy is clean. ___, it depends on the weather.
          The project saved time. ___, the teacher had more time for her students.
        `,
        solution: en`
          An engineer who designs wind farms needs good maths.
          Astana is the city where EXPO-2017 took place.
          Solar energy is clean. However, it depends on the weather.
          The project saved time. As a result, the teacher had more time for her students.
        `,
        rules: [
          { any: ["engineer who designs", "engineer that designs"] },
          { all: ["city where expo-2017", "however, it depends"] },
          { any: ["as a result, the teacher", "therefore, the teacher"] },
          { none: ["___", "engineer which"] },
        ],
      },
      {
        starter: "",
        solution:
          'The article "Can the steppe power the country?" discusses green energy in Kazakhstan. The author explains that most electricity still comes from coal. However, wind farms and solar parks are growing quickly, and the idea was shown at EXPO-2017 in Astana. The author concludes that the main problem is storage, because the wind does not blow all the time. In my opinion, the article is useful, because it explains a complex topic in simple words.',
        rules: [
          { all: ["the article", "the author"] },
          { any: ["however", "in addition", "therefore", "moreover", "as a result"] },
          { any: ["in my opinion", "i think", "i believe"] },
          { words: [60, 100] },
        ],
      },
    ],
    quiz: [0, 2, 1],
  },
  {
    id: "media",
    ...core(14),
    examples: [
      {
        lang: "en",
        code: en`
          STUDENTS BUILD AI HELPER FOR TEACHERS
          Pavlodar, 12 March. A team of first-year students has built an AI agent
          that checks maths homework. In a pilot with 12 teachers, checking a set of works
          took 26 minutes instead of 43. "It finds the error and explains it,"
          said one of the teachers. Critics say that a teacher must still decide on the final grade.
        `,
      },
      {
        lang: "en",
        code: en`
          Fact      The pilot lasted four weeks.           (you can check it)
          Opinion   This is the best app for teachers.     (someone's view)

          Advertising techniques
            "9 out of 10 teachers recommend it"   numbers without a source
            "Everyone is using it!"               the bandwagon
            "Only today: 50% off!"                hurry, or the fear of missing out
        `,
      },
      {
        lang: "en",
        code: en`
          Direct     "It finds the error," the teacher said.
          Reported   The teacher said that it found the error.

          Direct     "We will test it in May," the students said.
          Reported   The students said that they would test it in May.

          Question   "Does it work offline?" she asked.
          Reported   She asked if it worked offline.
        `,
      },
    ],
    parsons: [
      "Many people say that social media is the best source of news for young people.",
      "On the one hand, news on social media is fast and free.",
      "In addition, you can see different opinions and comment on them.",
      "On the other hand, fake news spreads very quickly online.",
      "Moreover, algorithms show us only what we already agree with.",
      "In conclusion, social media is useful, but we should check facts in reliable sources.",
    ],
    practice: [
      {
        starter: en`
          "The app is free," the teacher said.
          The teacher said that the app ___ free.
          "We will test it in May," the students said.
          The students said that they ___ test it in May.
          "Does it work offline?" she asked.
          She asked ___ it worked offline.
        `,
        solution: en`
          "The app is free," the teacher said.
          The teacher said that the app was free.
          "We will test it in May," the students said.
          The students said that they would test it in May.
          "Does it work offline?" she asked.
          She asked if it worked offline.
        `,
        rules: [
          { all: ["the app was free", "they would test it", "worked offline"] },
          { any: ["asked if it", "asked whether it"] },
          { none: ["___"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Many young people get their news from social media instead of newspapers or television. Is this a good idea?

          On the one hand, social media is fast and free. You can learn about an event a few minutes after it happens. In addition, you can read different opinions and discuss them with other people.

          On the other hand, fake news spreads very quickly online, and it is not always easy to check who wrote a post. Moreover, algorithms often show us only the opinions that we already agree with.

          In conclusion, social media can be a useful source of news, but readers should always check important facts in reliable sources, such as official websites and well-known newspapers.
        `,
        rules: [
          { all: ["on the one hand", "on the other hand", "in conclusion"] },
          { any: ["in addition", "moreover", "however", "furthermore"] },
          { none: ["i'm", "don't", "can't", "isn't", "won't", "gonna"] },
          { words: [100, 160] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "job-market",
    ...core(15),
    examples: [
      {
        lang: "en",
        code: en`
          DIAS ABENOV
          Junior Python Developer
          Astana, Kazakhstan | dias.abenov@example.com

          PROFILE
          First-year software engineering student who enjoys building tools for teachers.

          EXPERIENCE
          2026  AI agent for maths teachers (student project)
                • Built a checker that finds errors in students' solutions (Python).
                • Cut the time to check 10 works from 43 to 26 minutes in a pilot with 12 teachers.

          EDUCATION
          2026–2030  BSc Software Engineering, a university in Astana

          SKILLS
          Python, SQL, Git • English B1 • Kazakh and Russian (native)
        `,
      },
      {
        lang: "en",
        code: en`
          Dear Ms Akhmetova,
          I am writing to apply for the summer internship in data analysis advertised on your website.
          I am a first-year student of software engineering. I enjoy working with data,
          and I have already built a small agent that helps a maths teacher check works.
          I would welcome the chance to learn from your team and to improve my skills in SQL.
          I look forward to hearing from you.
          Yours sincerely,
          Dias Abenov
        `,
      },
      {
        lang: "en",
        code: en`
          Gerund (-ing) after    enjoy, finish, avoid, consider, be good at, be interested in
                                 I enjoy working with data. I'm good at explaining things.
          Infinitive (to) after  want, decide, hope, plan, would like
                                 I want to become a data analyst. I'd like to join your team.

          Interview questions
            Tell me about yourself.
            What are your strengths and weaknesses?
            Why do you want to work for us?
            Where do you see yourself in five years?
        `,
      },
    ],
    parsons: [
      "I'm a first-year student of software engineering in Astana.",
      "I'm interested in data analysis and AI.",
      "At university, I've worked on an agent that helps maths teachers check works.",
      "In that project, I learned to write clean code and to work in a team.",
      "Now I'd like to get real experience in a company like yours.",
    ],
    practice: [
      {
        starter: en`
          I enjoy ___ (work) with data.
          I want ___ (become) a data analyst.
          I'm good at ___ (explain) things to people.
          We decided ___ (test) the agent with 12 teachers.
        `,
        solution: en`
          I enjoy working with data.
          I want to become a data analyst.
          I'm good at explaining things to people.
          We decided to test the agent with 12 teachers.
        `,
        rules: [
          { all: ["enjoy working", "want to become", "good at explaining", "decided to test"] },
          { none: ["___", "enjoy to work", "good at explain"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Dear Ms Akhmetova,

          I am writing to apply for the summer internship in data analysis advertised on your website.

          I am a first-year student of Software Engineering at a university in Astana. I am interested in data and artificial intelligence. In a student project, I built an agent that helps a maths teacher check students' works. In a pilot with 12 teachers, the time to check 10 works fell from 43 to 26 minutes.

          I enjoy solving problems and working in a team, and I would like to improve my SQL skills in a real company.

          I look forward to hearing from you.

          Yours sincerely,
          Dias Abenov
        `,
        rules: [
          { starts: ["dear"] },
          { all: ["i am writing to apply"] },
          { any: ["i enjoy", "i am interested in", "i am good at"] },
          { any: ["yours sincerely", "yours faithfully"] },
          { none: ["i'm", "don't", "can't", "i've"] },
          { words: [90, 140] },
        ],
      },
    ],
    quiz: [1, 2, 1],
  },

  // ── The project: an English guide for guests from abroad ────────────────────────────────────
  {
    id: "guide",
    kind: "project",
    minutes: 90,
    ai: 3,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Welcome to Pavlodar: a guide for international students
          1. About the city: where it is, how big it is, what it is famous for
          2. Our university: faculties, student life, clubs
          3. Getting around: transport and useful routes
          4. Food and customs: what to try, how to behave as a guest
          5. Holidays: Nauryz, Independence Day and what happens in the city
          6. Useful phrases in Kazakh: Sálem! Rahmet!
        `,
      },
      {
        lang: "en",
        code: en`
          Opening     Good afternoon! Today we'd like to present our guide to Pavlodar.
          Plan        First, ... Then, ... Finally, ...
          Signposts   Let's move on to ... As you can see on this slide ... To sum up ...
          Closing     Thank you for listening. We'd be happy to answer your questions.
          Questions   That's a good question. / Could you repeat the question, please?
        `,
      },
      {
        lang: "en",
        code: en`
          Before you hand it in
          [ ] Every section answers a real question of a guest.
          [ ] Sentences are short, and every section has a heading.
          [ ] Facts and numbers are checked in official sources.
          [ ] A classmate has read the text (peer review).
          [ ] The talk takes 5 minutes, and every speaker has a part.
        `,
      },
    ],
    parsons: [
      "Good afternoon! Today we'd like to present our guide to Pavlodar.",
      "First, we'll tell you about the city and our university.",
      "Then, we'll explain how to get around and what to try.",
      "Finally, we'll show you how we celebrate Nauryz.",
      "To sum up, Pavlodar is a friendly city for international students.",
      "Thank you for listening. We'd be happy to answer your questions.",
    ],
    practice: [
      {
        starter: "",
        solution:
          "Welcome to Pavlodar! Pavlodar is a green city on the Irtysh River in the north-east of Kazakhstan. More than 300,000 people live here. In summer you can swim and walk along the embankment, and in winter you can skate in the city park. Our university is in the city centre, and you will find clubs for robotics, music and sport there. Don't miss the Mashhur Zhusup Mosque, one of the largest in Kazakhstan. Try baursaks with tea in a local café, and remember: if a family invites you, always bring a small present.",
        rules: [
          { starts: ["welcome"] },
          { any: ["you can", "you will"] },
          { any: ["visit", "try", "don't miss", "walk"] },
          { words: [80, 130] },
        ],
      },
      {
        starter: "",
        solution:
          "Good afternoon! Today we'd like to present our guide to Pavlodar for international students. First, we'll tell you about the city: it is green, calm and not very expensive. Then, we'll show you our university and the student clubs, where it is easy to make new friends. After that, let's move on to transport and food: we'll explain how to get around and what to try. Finally, we'll show you how we celebrate Nauryz in the city square. To sum up, Pavlodar is a friendly city for students from abroad. Thank you for listening. We'd be happy to answer your questions.",
        rules: [
          { all: ["first", "finally"] },
          { any: ["to sum up", "in conclusion"] },
          { any: ["questions"] },
          { words: [100, 150] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
];
