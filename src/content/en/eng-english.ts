// "Foreign language (English)" lessons (General English, semesters 1–2), English text. Original:
// ../eng-english.ts; material: ../eng-english-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const englishText: EngLessonTexts = {
  family: {
    title: "Me and my family: a form, appearance, character",
    goal: "Fill in a form, talk about yourself and describe the members of your family: their appearance, character and what they do.",
    blocks: [
      {
        title: "A form and a text about yourself",
        text: "In your first days at university you fill in forms and meet new people. The fields of a form: **first name**, **surname**, **date of birth**, **city**, **email**. A text about yourself follows a plan: name and age → where you are from → where you study → family → hobbies.\n\nThe example shows the form and the “About me” text of a student, Aigerim. Press Listen to hear the pronunciation.",
      },
      {
        title: "Family: appearance and character",
        text: "Members of the family: **parents**, **brother**, **sister**, **grandparents**. Appearance is described with **to be** and **have got**: *He's tall. She has got dark hair.* Character is described with adjectives: **kind**, **patient**, **funny**, **hard-working**, **organised**.\n\nWhen there are several adjectives, the order is opinion → size → age → colour: *lovely long dark hair*.",
      },
      {
        title: "Grammar: to be, Present Simple, have got",
        text: "**To be** (am / is / are) says who you are and what you are like: *I'm a student. She is kind.* **Present Simple** is for facts and habits: *I live in Pavlodar, she lives in Astana*. In the third person the verb takes **-s**, and questions and negatives use **does / doesn't**: *Does he work? He doesn't work.*\n\n**Have got** says what someone has: *I've got a sister. She's got blue eyes.*",
      },
    ],
    parsons:
      "Put Timur's text about himself in order: from the greeting to the question for the listener.",
    practice: [
      {
        task: "Fill in the gaps `___` with the right forms of to be, Present Simple and have got.",
        hint: "In the third person: `works`, `has got`; the question starts with `Does`.",
      },
      {
        task: "Write 50–90 words about yourself and your family: your name, age, where you are from, where you study and who is in your family.",
        hint: "Start with `My name is…` and don't forget the word `family`.",
      },
    ],
    mistakes: [
      "Dropping the -s of the third person: *He live in Astana* → **He lives in Astana**.",
      "Putting am before the main verb: *I am live in Pavlodar* → **I live in Pavlodar**.",
      "Mixing up the forms of have got: *She have got a brother* → **She has got a brother**.",
    ],
    quiz: [
      {
        q: "Which is right: “She ___ two brothers”?",
        options: ["have got", "has got", "is having"],
        why: "The third person singular takes has got: she has got, he has got.",
      },
      {
        q: "Which question is correct?",
        options: ["Do he live in Astana?", "Does he lives in Astana?", "Does he live in Astana?"],
        why: "Does already carries the -s of the third person, so the verb after it is in the base form: live.",
      },
      {
        q: "What do you write in the Surname field?",
        options: ["Your family name", "Your first name", "Your patronymic"],
        why: "Surname, or family name, is the name you share with your family; your own name is the first name.",
      },
    ],
    layer:
      "Portfolio: a form and an “About me” text of 50–90 words, the first entry of the A2 language portfolio.",
  },

  home: {
    title: "Home and daily routine: there is / there are, Present Continuous",
    goal: "Describe your home, talk about a usual day and about what is happening now, and write a letter to a friend about it.",
    blocks: [
      {
        title: "My home",
        text: "A home is described with **there is / there are**: *There is a small kitchen. There are three rooms.* The negative is **there isn't / there aren't**, the question **Is there…? Are there…?**\n\nUseful words: **flat**, **floor**, **living room**, **bedroom**, **hostel** (a student residence). The example shows a flat in Astana.",
      },
      {
        title: "Daily routine",
        text: "Habits are described in the Present Simple with adverbs of frequency: **always** → **usually** → **often** → **sometimes** → **never**. The adverb goes before the main verb but after to be: *I usually get up at 7. I'm never late.*\n\nTimes and days: *at 9*, *on weekdays*, *at the weekend*, which is British English; Americans say *on the weekend*.",
      },
      {
        title: "Generations: Present Simple and Present Continuous",
        text: "The Present Simple is for what usually happens: *My grandmother usually cooks lunch.* The Present Continuous (**am / is / are + -ing**) is for what is happening now: *Right now she is teaching my sister a song.*\n\nClue words: **usually, every day** against **now, right now, at the moment**. The example shows three generations of one family: what they usually do and what they are doing right now.",
      },
    ],
    parsons:
      "Put Aliya's letter to a friend about her new home in order: from the greeting to the signature.",
    practice: [
      {
        task: "Fill in the gaps: there is / there are, an adverb of frequency in its place and the Present Continuous.",
        hint: "The adverb goes before the verb: `I usually get up`; now: `is doing`.",
      },
      {
        task: "Write a letter to a friend about your home and a usual day: 60–100 words, with a greeting and a signature.",
        hint: "Start with `Hi`, use `there are` and `usually`, and end with `Write soon`.",
      },
    ],
    mistakes: [
      "*There is two rooms* → **There are two rooms**: the plural takes there are.",
      "*I am usually get up at 7* → **I usually get up at 7**: the Present Simple needs no am.",
      "The Present Continuous for habits: *I am getting up at 7 every day* → **I get up at 7 every day**.",
    ],
    quiz: [
      {
        q: "How do you say that the room has two desks?",
        options: [
          "There is two desks in the room.",
          "There are two desks in the room.",
          "It has two desks in the room.",
        ],
        why: "The plural takes there are; there is goes with one thing.",
      },
      {
        q: "Where does an adverb of frequency go?",
        options: [
          "Before the main verb: I usually get up at 7.",
          "Only at the end: I get up at 7 usually.",
          "Before the subject, with am: Usually I am get up at 7.",
        ],
        why: "An adverb of frequency goes before the main verb, and after to be: I'm never late.",
      },
      {
        q: "Which tense do you need: “Right now my grandmother ___ (cook) lunch”?",
        options: ["cooks", "cooked", "is cooking"],
        why: "The action is happening at the moment of speaking, so it is the Present Continuous: is cooking.",
      },
    ],
    layer: "Portfolio: a letter to a friend about your home and daily routine, 60–100 words.",
  },

  health: {
    title: "Health, sport and food: much / many, should / must",
    goal: "Talk about a healthy lifestyle, food and sport, tell a doctor what is wrong and give advice.",
    blocks: [
      {
        title: "A healthy lifestyle",
        text: "Health is about habits: **sleep**, exercise (**go to the gym**, **play volleyball**), food (**healthy food**, **breakfast**, **sugary drinks**) and rest (**take a break**).\n\nThe example lists five habits of a healthy student. Note the imperatives: *Sleep…, Eat…, Don't study all night.*",
      },
      {
        title: "Countable and uncountable nouns",
        text: "Countable nouns have a plural (*an apple — apples*) and go with **many**. Uncountable nouns have none: *water, bread, sugar, advice, information*; they go with **much**.\n\n**Some** is for statements, **any** for questions and negatives, and **a lot of** suits both kinds: *a lot of fruit, a lot of vegetables*.",
      },
      {
        title: "At the doctor's: should and must",
        text: "Advice is **should / shouldn't**: *You should stay in bed.* A strict rule or a ban is **must / mustn't**: *You mustn't go to classes for two days.* And **don't have to** means “it is not necessary”.\n\nSymptoms: *I've got a headache, a sore throat, a temperature, a cough.* The doctor asks: *What's the matter?*",
      },
    ],
    parsons: "Put the dialogue at the doctor's in order: from the doctor's question to goodbye.",
    practice: [
      {
        task: "Fill in much, many, any or should.",
        hint: "Water and milk are uncountable, hours are countable: `How much`, `How many`.",
      },
      {
        task: "Write advice on a healthy lifestyle for a first-year student: 50–90 words, with at least one piece of advice with should.",
        hint: "Use `you should` and `you shouldn't`; the verb after them comes without `to`.",
      },
    ],
    mistakes: [
      "*How many water* → **How much water**: water is uncountable.",
      "*You should to rest* → **You should rest**: should and must take a verb without to.",
      "*an information, two advices* → **some information, some advice**: these nouns are uncountable.",
    ],
    quiz: [
      {
        q: "How do you ask about the amount of sugar?",
        options: ["How many sugar?", "How much sugar?", "How lot of sugar?"],
        why: "Sugar is uncountable, so it is how much; how many is for countable nouns: how many apples.",
      },
      {
        q: "Which sentence is correct?",
        options: [
          "You should to sleep more.",
          "You should sleeping more.",
          "You should sleep more.",
        ],
        why: "After should, the verb comes without to and without -ing.",
      },
      {
        q: "What is the difference between mustn't and don't have to?",
        options: [
          "mustn't — it is not allowed, don't have to — it is not necessary",
          "They mean the same",
          "mustn't — it is not necessary, don't have to — it is not allowed",
        ],
        why: "You mustn't smoke here is a ban; you don't have to come means you may stay away.",
      },
    ],
    layer: "Portfolio: a healthy lifestyle guide for first-year students, 50–90 words.",
  },

  world: {
    title: "The map of the world: Kazakhstan and English-speaking countries",
    goal: "Talk about Kazakhstan and the English-speaking countries, use articles with place names correctly and make comparisons.",
    blocks: [
      {
        title: "Kazakhstan on the map of the world",
        text: "A **fact file** answers these questions: where the country is (**in Central Asia**), its **capital**, its **population**, its **area**, its languages and its neighbours (**borders**).\n\nLarge numbers are read like this: *2.7 million* is two point seven million, *20 million* is twenty million. Note that English separates decimals with a point.",
      },
      {
        title: "English-speaking countries",
        text: "English is an official language in more than 50 countries. The main ones are **the United Kingdom** (England, Scotland, Wales, Northern Ireland), **the USA**, **Canada**, **Australia**, **New Zealand** and **Ireland**.\n\nA nationality is an adjective with a capital letter: *British, American, Canadian, Australian*; the language is still *English*.",
      },
      {
        title: "Articles and comparisons",
        text: "Names of countries, cities, lakes and single peaks take no article: *Kazakhstan, London, Lake Balkhash, Mount Everest*. **The** goes with seas, rivers, mountain ranges and names with United, States or Kingdom: *the Caspian Sea, the Irtysh, the Alps, the USA*.\n\nShort adjectives: *big — bigger — the biggest*; long ones: *beautiful — more beautiful — the most beautiful*.",
      },
    ],
    parsons: "Put a short talk about Kazakhstan in order: three facts, one after another.",
    practice: [
      {
        task: "Add the article the where it is needed, and put the adjectives in brackets into the right form.",
        hint: "`the largest`, `bigger`, `colder`; `UK` needs the article.",
      },
      {
        task: "Write a fact file about Kazakhstan or another country for an international student: 50–90 words, with the word capital and at least one comparison.",
        hint: "Use `than` or `the largest`.",
      },
    ],
    mistakes: [
      "*the Kazakhstan, the London* → **Kazakhstan, London**: countries and cities take no article.",
      "*Caspian Sea, USA* without an article → **the Caspian Sea, the USA**: seas, rivers and “united” names take the.",
      "*more big, the most large* → **bigger, the largest**: short adjectives take -er and -est.",
    ],
    quiz: [
      {
        q: "Where do you need the article the?",
        options: ["the Kazakhstan", "the Caspian Sea", "the Lake Balkhash"],
        why: "Seas take the; countries and names like Lake… do not.",
      },
      {
        q: "The comparative of big:",
        options: ["more big", "biggest", "bigger"],
        why: "Short adjectives take -er, and a consonant after a short vowel doubles: big — bigger.",
      },
      {
        q: "How do you say that Sydney is the largest city of Australia?",
        options: [
          "Sydney is the biggest city in Australia.",
          "Sydney is bigger city of Australia.",
          "Sydney is the most big city in Australia.",
        ],
        why: "The superlative is the + -est: the biggest; it is usually followed by in + a place.",
      },
    ],
    layer: "Portfolio: a fact file about Kazakhstan for an international student.",
  },

  cities: {
    title: "Cities and sights: the Past Simple, asking the way",
    goal: "Talk about cities and trips in the past, and ask for and give directions.",
    blocks: [
      {
        title: "A guidebook",
        text: "A **guidebook** text briefly explains what to see and why: *Visit…, Walk along…, Don't miss…*\n\nUseful words: **sights**, **museum**, **monument**, **square**, **embankment**, **viewing deck**. The example shows Astana, the capital since 1997.",
      },
      {
        title: "The Past Simple: a story about a trip",
        text: "Stories about the past are told in the Past Simple. Regular verbs take **-ed** (*visited, stayed, walked*); irregular ones have to be learnt: *go — went, see — saw, be — was / were*.\n\nQuestions and negatives use **did**, and the verb goes back to the base form: *Did you like it? I didn't like the weather.*",
      },
      {
        title: "Asking the way",
        text: "Ask for directions politely: *Excuse me, how can I get to…? Is it far?* The answer uses imperatives: **go straight**, **turn left / right**, **take the second street on the left**.\n\nPlaces are described with **next to**, **opposite** and **on your right**.",
      },
    ],
    parsons: "Put the dialogue in order: a passer-by explains the way to a pharmacy.",
    practice: [
      {
        task: "Put the verbs in brackets into the Past Simple.",
        hint: "Irregular verbs: `went`, `saw`, `were`; the negative is `didn't like`.",
      },
      {
        task: "Write a route for a guest from your university to your favourite place in your city: 50–90 words.",
        hint: "Use `go straight`, `turn left` or `turn right`.",
      },
    ],
    mistakes: [
      "*goed, seed, buyed* → **went, saw, bought**: irregular verbs have to be learnt.",
      "*Did you went?* → **Did you go?**: after did the verb is in the base form.",
      "*Turn to left* → **Turn left**: directions need no preposition here.",
    ],
    quiz: [
      {
        q: "The Past Simple of go:",
        options: ["went", "goed", "gone"],
        why: "Go is irregular: go — went — gone; gone is the third form, used in the Present Perfect.",
      },
      {
        q: "How do you ask the way politely?",
        options: [
          "Where is museum?",
          "Tell me the museum.",
          "Excuse me, how can I get to the museum?",
        ],
        why: "A polite question starts with Excuse me, and how can I get to… is the standard phrase.",
      },
      {
        q: "Which phrase means that the place faces the park across the street?",
        options: ["next the park", "opposite the park", "in front the park"],
        why: "Opposite needs nothing more; next to and in front of need their prepositions: next to the park, in front of the park.",
      },
    ],
    layer:
      "Portfolio: a route around your home town for a guest, the basis of the module's short guide.",
  },

  traditions: {
    title: "Customs, traditions and holidays: the Past Continuous",
    goal: "Talk about the holidays of Kazakhstan and the English-speaking countries, write greetings and describe past events with their background.",
    blocks: [
      {
        title: "Nauryz and the holidays of Kazakhstan",
        text: "A story about a holiday answers these questions: when (*on 21–23 March*, *on 16 December*), what people **celebrate**, what they do (**cook, visit relatives, give presents**) and what they **wish** each other.\n\nThe example is about Nauryz: the spring equinox, nauryz kozhe made of seven ingredients, yurts and concerts in the squares.",
      },
      {
        title: "Holidays of the English-speaking countries",
        text: "**Christmas** is the main family holiday in the UK: a tree, cards and presents. **Thanksgiving** in the USA is on the fourth Thursday of November: a big family dinner with turkey and pumpkin pie.\n\nCompare them with our holidays: what is similar and what is not. This is a common topic in the oral exam.",
      },
      {
        title: "The Past Continuous",
        text: "The Past Continuous (**was / were + -ing**) describes an action in progress at a moment in the past: *At 8 o'clock we were cooking.*\n\nTogether with the Past Simple it shows the background and the event: *We were having dinner* (background) *when my uncle arrived* (event). Clue words: **when** and **while**.",
      },
    ],
    parsons: "Put a Nauryz greeting card in order: from the greeting to the signature.",
    practice: [
      {
        task: "Put the verbs into the Past Continuous or the Past Simple.",
        hint: "The background is `were having`, the event is `arrived`.",
      },
      {
        task: "Tell the story of a holiday in your family: 60–100 words, in the past, with when or while.",
        hint: "Name the holiday, for example `Nauryz`, and use `while` or `when`.",
      },
    ],
    mistakes: [
      "*We were have dinner* → **We were having dinner**: the Past Continuous needs the -ing form.",
      "The Past Continuous for a short event: *when my uncle was arriving* → **when my uncle arrived**.",
      "Holidays, days and months start with a capital letter: **Nauryz, Christmas, Monday, March**.",
    ],
    quiz: [
      {
        q: "When is Nauryz celebrated in Kazakhstan?",
        options: ["21–23 March", "16 December", "1 January"],
        why: "Nauryz is celebrated at the spring equinox, on 21–23 March; 16 December is Independence Day.",
      },
      {
        q: "Choose the right sentence: the family was in the middle of dinner, and then the uncle came.",
        options: [
          "We had dinner when my uncle was arriving.",
          "We were having dinner when my uncle arrived.",
          "We were have dinner when my uncle arrived.",
        ],
        why: "The long action is the Past Continuous (were having), the short event is the Past Simple (arrived).",
      },
      {
        q: "How do you usually end a greeting card?",
        options: ["Yours faithfully", "To whom it may concern", "Best wishes"],
        why: "Best wishes is a warm ending for cards and letters to friends; Yours faithfully ends a formal letter, and To whom it may concern begins one.",
      },
    ],
    layer: "Portfolio: a greeting card and a story about a holiday, for the module's short guide.",
  },

  university: {
    title: "My university: the Present Perfect and an online talk",
    goal: "Talk about your university and your studies, describe experience and recent events in the Present Perfect and hold an online talk with a student from abroad.",
    blocks: [
      {
        title: "My university",
        text: "A text about a university says where it is (**in the centre of…**), what **faculties** it has, what you study (**I study…**), your **subjects** and **timetable**, and where to study and relax (**library, sports centre, student clubs**).\n\nThe example is a letter from Dias to an exchange student who will come next semester.",
      },
      {
        title: "The Present Perfect",
        text: "The Present Perfect (**have / has + the third form**) links the past with the present: experience (*Have you ever…? I've never…*), a result (*I've lost my card*) and recent events with **just, already, yet**.\n\nWhen a finished time is named, such as *in 2023, last week, yesterday*, you need the Past Simple: *I went to London in 2023.*",
      },
      {
        title: "An online talk: “My university”",
        text: "The standard curriculum suggests talking about your university with a student from abroad online. Prepare your answers as “answer + reason + example”: *Programming, because I like making things that work. I've made a small game in Python.*\n\nAsk questions back as well, such as *What about you?*, so that the talk is a conversation, not an interview.",
      },
    ],
    parsons:
      "Put Dias's letter to a student from abroad in order: from the greeting to the signature.",
    practice: [
      {
        task: "Choose the Present Perfect or the Past Simple and put the verbs into the right form.",
        hint: "With `last week` it is the Past Simple; with `ever`, `already`, `yet` it is the Present Perfect.",
      },
      {
        task: "Write a letter to a student from abroad about your university: 70–110 words, with the Present Perfect.",
        hint: "Use `I've already…` or `I've joined…`.",
      },
    ],
    mistakes: [
      "The Present Perfect with an exact time: *I have been to London in 2023* → **I went to London in 2023**.",
      "*I have went* → **I have gone** or **I went**: the Present Perfect needs the third form.",
      "*I study here since September* → **I've studied here since September**: since and for take the Present Perfect.",
    ],
    quiz: [
      {
        q: "How do you say that you have passed two tests by now?",
        options: [
          "I am already passed two tests.",
          "I've already passed two tests.",
          "I have already pass two tests.",
        ],
        why: "The Present Perfect is have + the third form, with already between them.",
      },
      {
        q: "Which sentence is correct?",
        options: [
          "I have been to London in 2023.",
          "I have went to London in 2023.",
          "I went to London in 2023.",
        ],
        why: "When a finished time is named (in 2023), you need the Past Simple.",
      },
      {
        q: "What is a good question for a student from abroad in a talk about universities?",
        options: [
          "What do you study, and what's your favourite subject?",
          "How much money do your parents earn?",
          "Why is your university worse than ours?",
        ],
        why: "Questions about studies and interests keep a conversation going; money and “who is worse” are awkward topics.",
      },
    ],
    layer:
      "Portfolio: a letter to a student from abroad about your university and a plan for the online talk “My university”.",
  },

  "future-job": {
    title: "The future profession: will, going to, the Present Continuous",
    goal: "Describe jobs in IT and the skills they need, talk about plans and predictions and give a talk about your future profession.",
    blocks: [
      {
        title: "Jobs in IT",
        text: "A job is described through what a person does: *A data analyst collects data and finds patterns.* Useful words: **developer**, **data analyst**, **UX designer**, **QA engineer**, **DevOps engineer**.\n\nAbilities are **skills**: *problem solving, teamwork, communication*. English is on that list too.",
      },
      {
        title: "The future: going to, will, the Present Continuous",
        text: "**Going to** is a plan made earlier: *I'm going to become a data analyst.* **Will** is a decision made at the moment of speaking, or a prediction: *I'll help you. AI will change many jobs.*\n\nThe **Present Continuous** is an arrangement with a date or a time: *I'm meeting my mentor on Friday.*",
      },
      {
        title: "A talk about your future profession",
        text: "A short talk goes like this: who you will be → why → what it takes → your plans → a prediction.\n\nIn the example, the student links the profession with the agent for a maths teacher that their team is building: a real example convinces better than general words.",
      },
    ],
    parsons:
      "Put a talk about the future profession in order: from the opening to the listeners' questions.",
    practice: [
      {
        task: "Put the verb into the right future form: a plan, a decision, an arrangement or a prediction.",
        hint: "A plan is `going to`, a decision and a prediction are `will`, an arrangement is `I'm meeting`.",
      },
      {
        task: "Write a talk about your future profession: 70–120 words, with going to, will and because.",
        hint: "Start with `Today I'd like to talk about…`.",
      },
    ],
    mistakes: [
      "*I will to work* → **I will work**: will takes a verb without to.",
      "*I going to be* → **I'm going to be**: you need am, is or are.",
      "will for a plan made long ago: *Next year I will study databases* → **Next year I'm going to study databases**.",
    ],
    quiz: [
      {
        q: "A decision at the moment of speaking: you offer your help.",
        options: ["I'm going to help you!", "I'll help you!", "I help you!"],
        why: "Will is for decisions made right now; going to is for plans thought out earlier.",
      },
      {
        q: "An arrangement with a date: a meeting with your mentor this Friday.",
        options: [
          "I'm meeting my mentor on Friday.",
          "I will meeting my mentor on Friday.",
          "I meet with my mentor Friday will.",
        ],
        why: "Arrangements with an exact time are expressed with the Present Continuous.",
      },
      {
        q: "What does a QA engineer do?",
        options: [
          "Designs screens",
          "Looks for bugs before the users find them",
          "Sets up servers",
        ],
        why: "QA stands for quality assurance; screens are designed by a UX designer, and servers are set up by a DevOps engineer.",
      },
    ],
    layer:
      "Portfolio: the text and a recording of a talk about your future profession, the result of the first semester.",
  },

  "study-abroad": {
    title: "Education and academic mobility: conditionals",
    goal: "Compare education systems, explain the Bologna Process and academic mobility and write a motivation letter.",
    blocks: [
      {
        title: "Education systems",
        text: "In Kazakhstan, school leavers take the *UNT* and enter a university; **a bachelor's degree** takes four years. In England it takes three years and in Scotland four, while in the USA the first years at **college** include many general courses.\n\nAll of them use **credits**, which let students move from one university to another.",
      },
      {
        title: "The Bologna Process and mobility",
        text: "Kazakhstan joined the Bologna Process in 2010. That is why a student can spend a semester at a university abroad and have the credits counted at home: this is **academic mobility**.\n\nAn application usually needs a **transcript** of grades, a language certificate and a **motivation letter**.",
      },
      {
        title: "Conditionals",
        text: "The first conditional is a real possibility: *If I get a grant, I will study in Poland.* After **if** you use the present, and the future only in the main clause.\n\nThe second conditional is an imaginary situation: *If I studied abroad, I would learn a lot.* Advice: *If I were you, I would apply.*",
      },
    ],
    parsons: "Put a motivation letter in order: from the greeting to the signature.",
    practice: [
      {
        task: "Put the verbs into first and second conditional sentences.",
        hint: "No `will` after `if`: `If I get…, I will…`; advice is `If I were you`.",
      },
      {
        task: "Write a motivation letter for an exchange programme: 90–140 words, in a formal style, without contractions.",
        hint: "Start with `Dear`, use `I am writing to apply` and end with `Yours faithfully`.",
      },
    ],
    mistakes: [
      "*If I will get a grant* → **If I get a grant**: no future tense after if.",
      "*If I was you* in writing → **If I were you**.",
      "A chatty tone in a motivation letter: *Hi! I'm Arman* → **Dear Selection Committee, I am writing to apply…**",
    ],
    quiz: [
      {
        q: "How do you end a letter that starts with Dear Selection Committee?",
        options: ["Yours sincerely", "Yours faithfully", "Love"],
        why: "When you do not know the name, a British letter ends with Yours faithfully; Yours sincerely is for letters that use the name.",
      },
      {
        q: "Which conditional sentence is correct?",
        options: [
          "If I get a grant, I will go.",
          "If I will get a grant, I will go.",
          "If I would get a grant, I will go.",
        ],
        why: "The if clause takes no future tense: if I get…, I will…",
      },
      {
        q: "What is academic mobility?",
        options: [
          "Moving to another city after graduation",
          "Studying at another university while the credits count at home",
          "Distance learning",
        ],
        why: "Thanks to a common credit system, a semester abroad counts at your home university.",
      },
    ],
    layer: "Portfolio: a motivation letter for an academic mobility programme.",
  },

  "money-home": {
    title: "Family, budget and renting a flat: modal verbs and polite questions",
    goal: "Talk about the family in modern society and the family budget, read flat ads and write a polite enquiry to a landlord.",
    blocks: [
      {
        title: "The family and the budget",
        text: "The topic “the family in modern society” is about roles (*both parents work and share the housework*) and money. A **budget** has **income** (*a grant*, *a part-time job*) and **expenses** (*rent, food, transport*).\n\nUseful verbs: **spend on**, **save**, **afford**.",
      },
      {
        title: "Renting a flat abroad",
        text: "Flat **ads** have their own words: **to let** means it is for rent, **furnished** means with furniture, **bills included** means that the bills are in the rent, and a **deposit** is money you get back at the end.\n\nCompare the options: *This flat is cheaper, but that one is closer to the university.*",
      },
      {
        title: "Modal verbs and polite questions",
        text: "**Have to** means it is necessary, **don't have to** means it is not necessary, and **can't** and **mustn't** mean it is not allowed. Ask a stranger politely: **Could you tell me…?**, **Would it be possible to…?**\n\nAn indirect question keeps the word order of a statement: *Could you tell me if the bills are included?*",
      },
    ],
    parsons: "Put an enquiry letter to a landlord in order: from the greeting to the signature.",
    practice: [
      {
        task: "Fill in have to, don't have to, could or can't, following the meaning in brackets.",
        hint: "Necessary is `have to`, not necessary is `don't have to`, a polite request is `Could you`.",
      },
      {
        task: "Write an enquiry letter to a landlord: 80–130 words, in a formal style, with two polite questions.",
        hint: "Start with `Dear`, use `I am writing` and `Could you tell me`, and end with `I look forward to hearing from you`.",
      },
    ],
    mistakes: [
      "*You mustn't buy furniture* meaning “it is not necessary” → **You don't have to buy furniture**: mustn't is a ban.",
      "*Could you tell me where is the flat?* → **Could you tell me where the flat is?**: an indirect question keeps statement word order.",
      "Blunt phrases in a letter to a stranger: *I want…* → **I would like…**, **Could you…?**",
    ],
    quiz: [
      {
        q: "Buying furniture is not necessary. How do you say it?",
        options: [
          "You mustn't buy furniture.",
          "You don't have to buy furniture.",
          "You can't buy furniture.",
        ],
        why: "Don't have to means there is no need; mustn't and can't are bans.",
      },
      {
        q: "What does bills included mean in an ad?",
        options: [
          "The utility bills are part of the rent",
          "The bills must be paid in advance",
          "The bills are sent by post",
        ],
        why: "Bills are for electricity, water, heating and the internet; included means they are already in the rent.",
      },
      {
        q: "Which request is the most polite?",
        options: [
          "Tell me the price.",
          "I want to see the flat.",
          "Would it be possible to see the flat on Friday?",
        ],
        why: "Would it be possible… and Could you… soften a request, while an imperative and I want sound blunt.",
      },
    ],
    layer: "Portfolio: an enquiry letter to a landlord and a student's budget for a month.",
  },

  travel: {
    title: "Travel and tourism: plans, booking, a brochure",
    goal: "Plan a trip, book accommodation, deal with problems on the way and write a tourist brochure about Kazakhstan.",
    blocks: [
      {
        title: "Planning a trip",
        text: "Travel plans use **going to** and the Present Continuous (*We're taking the train*). Timetables use the Present Simple: *The train leaves at 7.40.* Possibilities use **might / may**: *We might go horse riding.*\n\nUseful words: **trip**, **journey**, **guest house**, **book**, **return ticket**.",
      },
      {
        title: "Booking and problems on a trip",
        text: "Book politely: *I'd like to book a double room for two nights. Is breakfast included?* Report a problem calmly and precisely: *The air conditioning doesn't work. My luggage hasn't arrived.*\n\nAnd ask for help: *Could you call a taxi for me, please?*",
      },
      {
        title: "A brochure about Kazakhstan",
        text: "A tourist brochure is made of short blocks that start with a verb: **Discover**, **Visit**, **See**, **Try**, **Don't miss**. Each block is one place and one reason to go.\n\nThe example covers the mountains, the Charyn Canyon, Lake Alakol, beshbarmak and the Mausoleum of Khoja Ahmed Yasawi.",
      },
    ],
    parsons: "Put a letter to a friend about a trip to the Kolsai Lakes in order.",
    practice: [
      {
        task: "Put the verbs into a future form, following the clue in brackets.",
        hint: "A timetable is `leaves`, an arrangement is `are staying`, a possibility is `might rain`.",
      },
      {
        task: "Write a brochure text about Kazakhstan for tourists: 70–120 words, with verbs at the start of the sentences.",
        hint: "Use `Visit`, `Try` and `Don't miss`.",
      },
    ],
    mistakes: [
      "*The train will leave at 7.40* about a timetable → **The train leaves at 7.40**: timetables take the Present Simple.",
      "*It might to rain* → **It might rain**: might takes a verb without to.",
      "Long paragraphs in a brochure: tourists scan it, so it needs short sentences that start with a verb.",
    ],
    quiz: [
      {
        q: "How do you talk about a train timetable?",
        options: [
          "The train leaves at 7.40.",
          "The train will leave at 7.40.",
          "The train is leave at 7.40.",
        ],
        why: "Timetables take the Present Simple, even when they are about the future.",
      },
      {
        q: "How do you say that rain is possible?",
        options: ["It must rain.", "It might rain.", "It rains maybe."],
        why: "Might and may express possibility; must expresses certainty or obligation.",
      },
      {
        q: "How do you book a room?",
        options: [
          "Give me a room for two nights.",
          "I want room two nights.",
          "I'd like to book a double room for two nights.",
        ],
        why: "I'd like to… is the polite phrase for ordering and booking.",
      },
    ],
    layer: "Portfolio: a brochure about Kazakhstan for tourists from abroad.",
  },

  kazakhstan: {
    title: "Kazakhstan: history, symbols and great people, the passive voice",
    goal: "Talk about the history, symbols and economy of Kazakhstan and its great people, summarise a text and use the passive.",
    blocks: [
      {
        title: "History and the state",
        text: "The key dates: independence on 16 December 1991, the Constitution in 1995, the new capital in 1997. The state symbols are **the flag**, **the emblem** and **the anthem**.\n\nOn the economy: *Kazakhstan is rich in oil, gas, uranium and grain.*",
      },
      {
        title: "Great people",
        text: "Abai was a poet, a composer and a thinker; his *Words of Edification* have been translated into many languages. Al-Farabi was born in about 870 in Otrar and was called “the Second Teacher”, after Aristotle. Kurmangazy's kui “Adai” is played by orchestras all over the world.\n\nYears of life are written like this: *Abai Kunanbayev (1845–1904)*.",
      },
      {
        title: "The passive voice",
        text: "The passive (**to be + the third form**) is used when the action matters more than who did it: *Nauryz is celebrated in March. The Constitution was adopted in 1995.*\n\nThe doer is introduced with **by**: *were written by Abai*.",
      },
    ],
    parsons: "Put a talk about Abai in order: from the opening to the conclusion.",
    practice: [
      {
        task: "Put the verbs into the passive, in the present or the past.",
        hint: "`is celebrated`, `was adopted`, `were written by`, `are named after`.",
      },
      {
        task: "Write a summary talk about a great person of Kazakhstan: 80–130 words, with was born and at least one passive.",
        hint: "Use `was born` and, for example, `is called` or `is named after`.",
      },
    ],
    mistakes: [
      "*The Constitution adopted in 1995* → **The Constitution was adopted in 1995**: the passive needs to be.",
      "*was write* → **was written**: the passive takes the third form of the verb.",
      "A summary copied from the text sentence by sentence: retell it in your own words and make it shorter than the original.",
    ],
    quiz: [
      {
        q: "Which sentence says that the Constitution was adopted in 1995?",
        options: [
          "The Constitution adopted in 1995.",
          "The Constitution was adopted in 1995.",
          "The Constitution was adopt in 1995.",
        ],
        why: "The passive is was / were + the third form: was adopted.",
      },
      {
        q: "Who was called “the Second Teacher”, after Aristotle?",
        options: ["Abai", "Kurmangazy", "Al-Farabi"],
        why: "Al-Farabi wrote commentaries on Aristotle, “the First Teacher”, and was himself called “the Second Teacher”.",
      },
      {
        q: "What is a summary?",
        options: [
          "A short retelling of the main points in your own words",
          "A word-for-word translation of the text",
          "A list of new words",
        ],
        why: "A summary gives the main points in your own words and is shorter than the original.",
      },
    ],
    layer:
      "Portfolio: a summary and a talk about a great person of Kazakhstan, for the module's brochure.",
  },

  science: {
    title: "Science, technology and the environment: relative clauses, an abstract",
    goal: "Read popular science texts about energy and the environment, link ideas with linking words and write an abstract of an article.",
    blocks: [
      {
        title: "Science, technology and the environment",
        text: "The B2 topic “people and nature” is about energy, the climate and innovation. Key words: **renewable energy**, **wind farm**, **solar park**, **emissions**, **storage**, **innovation**.\n\nThe example is a popular science article about green energy in Kazakhstan and EXPO-2017, “Future Energy”.",
      },
      {
        title: "Relative clauses and linking words",
        text: "**Who** is for people, **which** for things, **where** for places: *A wind farm is a place where turbines produce electricity.*\n\nLinking words make a text logical: to add an idea, **in addition**; to contrast, **however**; to draw a conclusion, **therefore, as a result**.",
      },
      {
        title: "An abstract of an article",
        text: "An **abstract** is 60–100 words: the topic (*The article discusses…*), the author's main idea (*The author explains…*), the conclusion (*The author concludes…*) and your opinion (*In my opinion…*).\n\nWrite in your own words and in the present tense.",
      },
    ],
    parsons:
      "Put an abstract of an article about the teacher's agent in order: from the topic to the conclusion.",
    practice: [
      {
        task: "Fill in who or where and suitable linking words.",
        hint: "People take `who`, places take `where`; a contrast is `However`, a result is `As a result`.",
      },
      {
        task: "Write an abstract of a popular science article: 60–100 words, with a linking word and your opinion.",
        hint: "Use `The article…`, `The author…`, `However` and `In my opinion`.",
      },
    ],
    mistakes: [
      "*An engineer which designs* → **An engineer who designs**: who is for people, which for things.",
      "*However it depends* → **However, it depends**: however at the start of a sentence takes a comma.",
      "An abstract that retells every detail: it only gives the topic, the main idea, the conclusion and your opinion.",
    ],
    quiz: [
      {
        q: "Which relative pronoun is used for people?",
        options: ["who", "which", "where"],
        why: "Who is for people, which for things, where for places.",
      },
      {
        q: "Which word introduces a contrast?",
        options: ["Therefore", "In addition", "However"],
        why: "However introduces a contrast; therefore introduces a conclusion, and in addition adds an idea.",
      },
      {
        q: "What should NOT be in an abstract?",
        options: [
          "The topic of the article",
          "Long quotations from the text",
          "The author's main conclusion",
        ],
        why: "An abstract retells the topic, the idea, the conclusion and your opinion in your own words; long quotations do not belong there.",
      },
    ],
    layer:
      "Portfolio: an abstract of a popular science article about technology or the environment.",
  },

  media: {
    title: "News, the media and advertising: reported speech, a for-and-against essay",
    goal: "Read the news, tell facts from opinions, spot advertising techniques, report what people said and write a for-and-against essay.",
    blocks: [
      {
        title: "The news",
        text: "A **news story** answers who, what, where, when and why in its first paragraph, the **lead**. The headline is short and has no articles: *STUDENTS BUILD AI HELPER FOR TEACHERS*.\n\nThe example is a news story about the agent's pilot: 12 teachers, 26 minutes instead of 43.",
      },
      {
        title: "Facts, opinions and advertising",
        text: "A fact can be checked (*The pilot lasted four weeks*); an opinion cannot (*This is the best app*). Advertising works through techniques: numbers without a source (*9 out of 10…*), “everyone is already using it” (the **bandwagon**), “only today” (the **fear of missing out**).\n\nWhen you read the media, ask yourself: how do they know?",
      },
      {
        title: "Reported speech",
        text: "When you report someone's words, the tense moves one step back: *is → was*, *will → would*, *finds → found*: *The teacher said that it found the error.*\n\nA question is reported with **if / whether** and statement word order: *She asked if it worked offline.*",
      },
    ],
    parsons: "Put a for-and-against essay about social media as a source of news in order.",
    practice: [
      {
        task: "Report the words in reported speech.",
        hint: "Tenses move back: `was`, `would`; a question is `asked if`.",
      },
      {
        task: "Write a for-and-against essay on the topic “Is social media a good source of news?”: 100–160 words, without contractions.",
        hint: "Use `On the one hand`, `On the other hand` and `In conclusion`.",
      },
    ],
    mistakes: [
      "*She asked does it work* → **She asked if it worked**: a reported question has no do / does and keeps statement word order.",
      "Only arguments for in a for-and-against essay: you need both sides and a balanced conclusion.",
      "Contractions in an essay: *don't, can't* → **do not, cannot**: essays are written in a neutral style.",
    ],
    quiz: [
      {
        q: "Which of these is an opinion, not a fact?",
        options: [
          "The pilot lasted four weeks.",
          "This is the best app for teachers.",
          "12 teachers took part in the pilot.",
        ],
        why: "“The best” is a judgement that cannot be checked; the length of the pilot and the number of teachers can be.",
      },
      {
        q: "The students said, “We will test it in May”. How do you report it?",
        options: [
          "The students said they would test it in May.",
          "The students said they tests it in May.",
          "The students said that we would tested it in May.",
        ],
        why: "In reported speech will moves back to would, and we becomes they.",
      },
      {
        q: "How does a for-and-against essay end?",
        options: [
          "With a new argument",
          "With a quotation and no comment",
          "With a conclusion that weighs both sides",
        ],
        why: "The conclusion (In conclusion…) sums up the arguments for and against; it adds no new ones.",
      },
    ],
    layer: "Portfolio: a for-and-against essay about the media.",
  },

  "job-market": {
    title: "The profession and the job market: a CV, a cover letter, an interview",
    goal: "Write a CV and a cover letter, answer interview questions and choose between the gerund and the infinitive.",
    blocks: [
      {
        title: "Competences and the CV",
        text: "Employers look not only for **hard skills** (Python, SQL) but also for **soft skills**: *communication, teamwork, problem solving*. A **CV** for an international company fits on one page: a profile, experience with results in numbers, education and skills.\n\nIt does not include a photo, your age or your marital status.",
      },
      {
        title: "The cover letter",
        text: "A **cover letter** answers three questions: which position you are applying for (*I am writing to apply for…*), why you are a good fit (experience and an example) and what comes next (*I look forward to hearing from you*).\n\nA letter that uses the name, **Dear Ms Akhmetova**, ends with **Yours sincerely**.",
      },
      {
        title: "The interview: the gerund and the infinitive",
        text: "**Enjoy, finish, avoid, be good at, be interested in** are followed by the gerund (-ing): *I enjoy working with data.* **Want, decide, hope, plan, would like** are followed by the infinitive with to: *I want to become a data analyst.*\n\nAnswer interview questions with the STAR method: situation, task, action, result.",
      },
    ],
    parsons: "Put an answer to “Tell me about yourself” in order: from the present to your plans.",
    practice: [
      {
        task: "Put the verbs into the gerund or the infinitive.",
        hint: "`enjoy working`, `want to become`, `good at explaining`, `decided to test`.",
      },
      {
        task: "Write a cover letter for an internship: 90–140 words, in a formal style, with a result of your project.",
        hint: "Start with `Dear`, use `I am writing to apply` and `I enjoy`, and end with `Yours sincerely`.",
      },
    ],
    mistakes: [
      "*I enjoy to work* → **I enjoy working**, but **I want to work**: the first verb decides the form.",
      "Duties instead of results in a CV: *Was responsible for testing* → **Cut checking time from 43 to 26 minutes**.",
      "One cover letter for every vacancy: name the company and the position, and explain why you in particular.",
    ],
    quiz: [
      {
        q: "Which is correct?",
        options: [
          "I enjoy to work with data.",
          "I enjoy working with data.",
          "I enjoy work with data.",
        ],
        why: "Enjoy is followed by the gerund: enjoy working.",
      },
      {
        q: "What is the best answer to a question about your weaknesses?",
        options: [
          "Say that you have no weaknesses",
          "List all your faults",
          "Name a real weakness and explain how you are working on it",
        ],
        why: "The employer checks honesty and the ability to grow; “I have none” is not convincing.",
      },
      {
        q: "What does a CV for an international company usually NOT include?",
        options: [
          "Skills and the level of English",
          "A photo, age and marital status",
          "Projects with results in numbers",
        ],
        why: "These details have nothing to do with the job and can lead to discrimination, so they are left out.",
      },
    ],
    layer:
      "B1 portfolio: a CV, a cover letter and a recording of a mock interview, the result of the course.",
  },

  guide: {
    title: "Project: an English guide for guests from abroad",
    goal: "Turn the portfolio entries into a guide for international students or visitors to the region: a text and a talk with answers to questions.",
    blocks: [
      {
        title: "A guide from the portfolio",
        text: "Over two semesters the portfolio has collected texts about you, your city, your university, holidays and Kazakhstan. The project turns them into a guide for a guest from abroad. The topic depends on the chosen industry: for example, a guide for students (*edu*) or a tour of a company (*industry*).\n\nEvery section of the guide answers a real question of a guest.",
      },
      {
        title: "The talk",
        text: "A talk follows a plan: a greeting → the plan (**First…, Then…, Finally…**) → the sections with signposts (**Let's move on to…**) → the conclusion (**To sum up…**) → questions.\n\nSpeak from key words; do not read the text from the page.",
      },
      {
        title: "Checking and peer review",
        text: "Before you hand it in, go through the checklist and swap texts with a classmate (**peer review**): they will mark the places a guest will not understand.\n\nAI is allowed at this step as a helper, level 3 of the AIAS scale: it may suggest corrections, but the text and the talk are yours, and in your AI-use statement you say what it did.",
      },
    ],
    parsons: "Put the opening and the plan of the talk about the guide in order.",
    practice: [
      {
        task: "Write the introduction of a guide to your city: 80–130 words.",
        hint: "Start with `Welcome to…` and use `you can`.",
      },
      {
        task: "Write a talk about the guide: 100–150 words, with a plan and a conclusion.",
        hint: "Use `First`, `Finally` and `To sum up`.",
      },
    ],
    mistakes: [
      "A guide made of every portfolio entry in a row: keep what a guest needs and remove the repetition.",
      "Reading the talk from the page: keep only the plan and the key words in front of you.",
      "Facts and numbers that were not checked: check every date and figure in an official source.",
    ],
    quiz: [
      {
        q: "How do you politely ask someone in the audience to repeat a question?",
        options: ["What?", "Could you repeat the question, please?", "Speak louder!"],
        why: "Could you…, please? is a polite request; What? sounds rude.",
      },
      {
        q: "Why should a classmate read your guide before you hand it in?",
        options: [
          "To find the places a guest will not understand",
          "To rewrite the text for you",
          "It is only needed for the grade",
        ],
        why: "Peer review shows the text through a reader's eyes: authors do not see their own gaps.",
      },
      {
        q: "Which phrase moves a talk on to the next part?",
        options: ["To sum up…", "Good afternoon!", "Let's move on to…"],
        why: "Let's move on to… links the parts of a talk, while To sum up… starts the conclusion.",
      },
    ],
    layer:
      "Product: an English guide for guests from abroad, a text and a recording of the talk, the main work of the language portfolio.",
  },
};
