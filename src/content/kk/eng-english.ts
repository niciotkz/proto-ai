// "Шетел тілі (ағылшын тілі)" сабақтары (жалпы ағылшын тілі, 1–2 семестрлер), қазақша мәтін.
// Түпнұсқа: ../eng-english.ts; материал: ../eng-english-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const englishText: EngLessonTexts = {
  family: {
    title: "Мен және менің отбасым: сауалнама, сыртқы келбет, мінез",
    goal: "Сауалнама толтыру, өзі туралы айту және отбасы мүшелерін сипаттау: сыртқы келбеті, мінезі, немен айналысатыны.",
    blocks: [
      {
        title: "Сауалнама және өзің туралы әңгіме",
        text: "Университеттегі алғашқы күндері сауалнама толтырып, адамдармен танысасыз. Сауалнама өрістері: **first name** (аты), **surname** (тегі), **date of birth**, **city**, **email**. Өзің туралы әңгіме жоспар бойынша құрылады: аты мен жасы → қайдан екені → қайда оқитыны → отбасы → қызығушылықтары.\n\nМысалда — студент Әйгерімнің сауалнамасы мен «About me» мәтіні. Айтылуын есту үшін «Тыңдау» батырмасын басыңыз.",
      },
      {
        title: "Отбасы: сыртқы келбет пен мінез",
        text: "Отбасы мүшелері: **parents**, **brother**, **sister**, **grandparents**. Сыртқы келбет **to be** және **have got** арқылы сипатталады: *He's tall. She has got dark hair.* Мінез — сын есімдермен: **kind**, **patient**, **funny**, **hard-working**, **organised**.\n\nСын есімдер бірнешеу болса, реті мынадай: баға → өлшем → жас → түс: *lovely long dark hair*.",
      },
      {
        title: "Грамматика: to be, Present Simple, have got",
        text: "**To be** (am / is / are) кім және қандай екеніңізді айтады: *I'm a student. She is kind.* **Present Simple** — фактілер мен әдеттер: *I live in Pavlodar, she lives in Astana*. Үшінші жақта етістікке **-s** жалғанады, ал сұрақ пен болымсыз түрі **does / doesn't** арқылы жасалады: *Does he work? He doesn't work.*\n\n**Have got** кімде не бар екенін айтады: *I've got a sister. She's got blue eyes.*",
      },
    ],
    parsons:
      "Тимурдың өзі туралы әңгімесін құрастырыңыз: сәлемдесуден бастап әңгімелесушіге қойылған сұраққа дейін.",
    practice: [
      {
        task: "`___` бос орындарын to be, Present Simple және have got тұлғаларымен толтырыңыз.",
        hint: "Үшінші жақта: `works`, `has got`, сұрақ — `Does` арқылы.",
      },
      {
        task: "Өзіңіз және отбасыңыз туралы 50–90 сөз жазыңыз: атыңыз, жасыңыз, қайдан екеніңіз, қайда оқитыныңыз, отбасыңызда кімдер бар.",
        hint: "`My name is…` деп бастаңыз және `family` сөзін ұмытпаңыз.",
      },
    ],
    mistakes: [
      "Үшінші жақтағы -s-ті түсіріп кету: *He live in Astana* → **He lives in Astana**.",
      "Негізгі етістіктің алдына am қою: *I am live in Pavlodar* → **I live in Pavlodar**.",
      "have got тұлғаларын шатастыру: *She have got a brother* → **She has got a brother**.",
    ],
    quiz: [
      {
        q: "Қайсысы дұрыс: «She ___ two brothers»?",
        options: ["have got", "has got", "is having"],
        why: "Үшінші жақ жекеше түрде — has got: she has got, he has got.",
      },
      {
        q: "Қай сұрақ дұрыс құрылған?",
        options: ["Do he live in Astana?", "Does he lives in Astana?", "Does he live in Astana?"],
        why: "Үшінші жақтың -s жалғауы does-та тұр, сондықтан одан кейінгі етістік бастапқы түрде болады: live.",
      },
      {
        q: "Surname өрісіне не жазылады?",
        options: ["Тегі", "Аты", "Әкесінің аты"],
        why: "Surname, яғни family name, — тегі; аты — first name.",
      },
    ],
    layer:
      "Портфолио: сауалнама және 50–90 сөзден тұратын «About me» мәтіні — A2 деңгейіндегі тілдік портфолионың алғашқы жазбасы.",
  },

  home: {
    title: "Үй және күн тәртібі: there is / there are, Present Continuous",
    goal: "Өз тұрғын үйіңізді сипаттау, әдеттегі күн және дәл қазір болып жатқан нәрсе туралы айту, бұл туралы досқа хат жазу.",
    blocks: [
      {
        title: "Менің үйім",
        text: "Тұрғын үй **there is / there are** («бар, орналасқан») тіркесімен сипатталады: *There is a small kitchen. There are three rooms.* Болымсыз түрі — **there isn't / there aren't**, сұрақ — **Is there…? Are there…?**\n\nПайдалы сөздер: **flat** (пәтер), **floor** (қабат), **living room**, **bedroom**, **hostel** (жатақхана). Мысалда — Астанадағы пәтер.",
      },
      {
        title: "Күн тәртібі",
        text: "Әдеттер туралы Present Simple мен жиілік үстеулері арқылы айтылады: **always** → **usually** → **often** → **sometimes** → **never**. Үстеу негізгі етістіктің алдында, ал to be-дан кейін тұрады: *I usually get up at 7. I'm never late.*\n\nУақыт пен күндер: *at 9*, *on weekdays*, *at the weekend* — британдық нұсқа; АҚШ-та *on the weekend* дейді.",
      },
      {
        title: "Ұрпақтар: Present Simple және Present Continuous",
        text: "Present Simple — әдетте болатын нәрсе: *My grandmother usually cooks lunch.* Present Continuous (**am / is / are + -ing**) — дәл қазір болып жатқан нәрсе: *Right now she is teaching my sister a song.*\n\nКөмекші сөздер: **usually, every day** және **now, right now, at the moment**. Мысалда — бір отбасының үш ұрпағы: әдетте не істейтіні және дәл қазір не істеп жатқаны.",
      },
    ],
    parsons:
      "Әлияның жаңа үйі туралы досына жазған хатын құрастырыңыз: сәлемдесуден қолтаңбаға дейін.",
    practice: [
      {
        task: "Бос орындарды толтырыңыз: there is / there are, өз орнындағы жиілік үстеуі және Present Continuous.",
        hint: "Үстеу етістіктің алдында: `I usually get up`; қазір — `is doing`.",
      },
      {
        task: "Досыңызға өз үйіңіз бен әдеттегі күніңіз туралы хат жазыңыз: 60–100 сөз, сәлемдесу мен қолтаңбасы бар.",
        hint: "`Hi` деп бастаңыз, `there are` және `usually` қолданыңыз, `Write soon` деп аяқтаңыз.",
      },
    ],
    mistakes: [
      "*There is two rooms* → **There are two rooms**: көпше түрмен — there are.",
      "*I am usually get up at 7* → **I usually get up at 7**: Present Simple-да am керек емес.",
      "Әдеттер үшін Present Continuous: *I am getting up at 7 every day* → **I get up at 7 every day**.",
    ],
    quiz: [
      {
        q: "«Бөлмеде екі үстел бар» қалай айтылады?",
        options: [
          "There is two desks in the room.",
          "There are two desks in the room.",
          "It has two desks in the room.",
        ],
        why: "Көпше түрмен — there are; there is — бір затпен.",
      },
      {
        q: "Жиілік үстеуі қайда тұрады?",
        options: [
          "Негізгі етістіктің алдында: I usually get up at 7.",
          "Тек соңында: I get up at 7 usually.",
          "Бастауыштың алдында, am-мен бірге: Usually I am get up at 7.",
        ],
        why: "Жиілік үстеуі негізгі етістіктің алдына, ал to be-мен бірге одан кейін қойылады: I'm never late.",
      },
      {
        q: "Қай шақ керек: «Қазір әжем түскі ас ___ (cook)»?",
        options: ["cooks", "cooked", "is cooking"],
        why: "Әрекет сөйлеу сәтінде болып жатыр, сондықтан Present Continuous керек: is cooking.",
      },
    ],
    layer: "Портфолио: досқа өз үйің мен күн тәртібің туралы 60–100 сөзден тұратын хат.",
  },

  health: {
    title: "Денсаулық, спорт және тамақтану: much / many, should / must",
    goal: "Салауатты өмір салты, тамақ пен спорт туралы айту, дәрігерге не ауыратынын түсіндіру және кеңес беру.",
    blocks: [
      {
        title: "Салауатты өмір салты",
        text: "Денсаулық тақырыбы — әдеттер туралы: ұйқы (**sleep**), қозғалыс (**exercise**, **go to the gym**, **play volleyball**), тамақтану (**healthy food**, **breakfast**, **sugary drinks**) және демалыс (**take a break**).\n\nМысалда — дені сау студенттің бес әдеті. Бұйрық райлы сөйлемдерге назар аударыңыз: *Sleep…, Eat…, Don't study all night.*",
      },
      {
        title: "Саналатын және саналмайтын зат есімдер",
        text: "Саналатын зат есімдердің көпше түрі бар (*an apple — apples*), олармен **many** қолданылады. Саналмайтындарда көпше түр жоқ: *water, bread, sugar, advice, information*, олармен **much** айтылады.\n\n**Some** — болымды сөйлемде, **any** — сұрақ пен болымсыз сөйлемде, ал **a lot of** екеуіне де келеді: *a lot of fruit, a lot of vegetables*.",
      },
      {
        title: "Дәрігерде: should және must",
        text: "Кеңес — **should / shouldn't**: *You should stay in bed.* Қатаң ереже немесе тыйым — **must / mustn't**: *You mustn't go to classes for two days.* Ал **don't have to** «міндетті емес» дегенді білдіреді.\n\nШағымдар: *I've got a headache, a sore throat, a temperature, a cough.* Дәрігер сұрайды: *What's the matter?*",
      },
    ],
    parsons: "Дәрігердегі диалогты құрастырыңыз: дәрігердің сұрағынан қоштасуға дейін.",
    practice: [
      {
        task: "much, many, any немесе should сөзін қойыңыз.",
        hint: "Су мен сүт саналмайды, сағат саналады: `How much`, `How many`.",
      },
      {
        task: "Бірінші курс студентіне салауатты өмір салты туралы кеңес жазыңыз: 50–90 сөз, кемінде бір кеңес should-пен.",
        hint: "`you should` және `you shouldn't` қолданыңыз; олардан кейін етістік `to`-сыз келеді.",
      },
    ],
    mistakes: [
      "*How many water* → **How much water**: су саналмайды.",
      "*You should to rest* → **You should rest**: should пен must-тан кейін етістік to-сыз келеді.",
      "*an information, two advices* → **some information, some advice**: бұл сөздер саналмайды.",
    ],
    quiz: [
      {
        q: "Қанттың мөлшері туралы қалай сұраймыз?",
        options: ["How many sugar?", "How much sugar?", "How lot of sugar?"],
        why: "Қант саналмайды, сондықтан how much; how many — саналатындар үшін: how many apples.",
      },
      {
        q: "Қай сөйлем дұрыс?",
        options: [
          "You should to sleep more.",
          "You should sleeping more.",
          "You should sleep more.",
        ],
        why: "Should-тан кейін етістік to-сыз және -ing-сіз келеді.",
      },
      {
        q: "Mustn't пен don't have to-ның айырмасы неде?",
        options: [
          "mustn't — болмайды, don't have to — міндетті емес",
          "Екеуі бірдей",
          "mustn't — міндетті емес, don't have to — болмайды",
        ],
        why: "You mustn't smoke here — тыйым; you don't have to come — келмеуге болады.",
      },
    ],
    layer:
      "Портфолио: бірінші курс студентіне салауатты өмір салты туралы 50–90 сөзден тұратын жадынама.",
  },

  world: {
    title: "Әлем картасы: Қазақстан және ағылшын тілді елдер",
    goal: "Қазақстан мен ағылшын тілді елдер туралы айту, географиялық атаулармен артикльдерді дұрыс қолдану және салыстыру.",
    blocks: [
      {
        title: "Әлем картасындағы Қазақстан",
        text: "Ел туралы анықтама (**fact file**) мына сұрақтарға жауап береді: ел қайда орналасқан (**in Central Asia**), астанасы (**capital**), халқы (**population**), аумағы (**area**), тілдері мен көршілері (**borders**).\n\nҮлкен сандар былай оқылады: *2.7 million* — two point seven million, *20 million* — twenty million. Назар аударыңыз: ағылшын тілінде бөлшек бөлігі нүктемен ажыратылады.",
      },
      {
        title: "Ағылшын тілді елдер",
        text: "Ағылшын тілі 50-ден астам елде ресми тіл болып саналады. Олардың негізгілері: **the United Kingdom** (England, Scotland, Wales, Northern Ireland), **the USA**, **Canada**, **Australia**, **New Zealand** және **Ireland**.\n\nҰлты бас әріппен жазылатын сын есім: *British, American, Canadian, Australian*; ал тілі — *English*.",
      },
      {
        title: "Артикльдер және салыстыру шырайлары",
        text: "Ел, қала, көл және жеке шың атауларымен артикль қойылмайды: *Kazakhstan, London, Lake Balkhash, Mount Everest*. **The** теңіздермен, өзендермен, тау жоталарымен және United, States, Kingdom сөздері бар атаулармен қойылады: *the Caspian Sea, the Irtysh, the Alps, the USA*.\n\nҚысқа сын есімдер: *big — bigger — the biggest*, ұзындары: *beautiful — more beautiful — the most beautiful*.",
      },
    ],
    parsons: "Қазақстан туралы қысқа баяндаманы құрастырыңыз: үш факт ретімен.",
    practice: [
      {
        task: "Қажет жерге the артиклін қойып, жақшадағы сын есімдерді тиісті шырайға қойыңыз.",
        hint: "`the largest`, `bigger`, `colder`; `UK` алдында артикль керек.",
      },
      {
        task: "Шетелдік студентке Қазақстан немесе басқа ел туралы анықтама жазыңыз: 50–90 сөз, capital сөзі мен кемінде бір салыстыру болсын.",
        hint: "`than` немесе `the largest` қолданыңыз.",
      },
    ],
    mistakes: [
      "*the Kazakhstan, the London* → **Kazakhstan, London**: елдер мен қалаларға артикль керек емес.",
      "Артикльсіз *Caspian Sea, USA* → **the Caspian Sea, the USA**: теңіздер, өзендер және «біріккен» атаулар the-мен келеді.",
      "*more big, the most large* → **bigger, the largest**: қысқа сын есімдерге -er және -est жалғанады.",
    ],
    quiz: [
      {
        q: "The артиклі қай жерде керек?",
        options: ["the Kazakhstan", "the Caspian Sea", "the Lake Balkhash"],
        why: "Теңіздермен the керек; елдермен және Lake… түріндегі атаулармен керек емес.",
      },
      {
        q: "Big сөзінің салыстырмалы шырайы:",
        options: ["more big", "biggest", "bigger"],
        why: "Қысқа сын есімдерге -er жалғанады, ал қысқа дауыстыдан кейінгі дауыссыз екі еселенеді: big — bigger.",
      },
      {
        q: "«Сидней — Австралияның ең үлкен қаласы» қалай айтылады?",
        options: [
          "Sydney is the biggest city in Australia.",
          "Sydney is bigger city of Australia.",
          "Sydney is the most big city in Australia.",
        ],
        why: "Күшейтпелі шырай — the + -est: the biggest; одан кейін әдетте in + орын келеді.",
      },
    ],
    layer: "Портфолио: шетелдік студентке арналған Қазақстан туралы анықтама (fact file).",
  },

  cities: {
    title: "Қалалар мен көрікті жерлер: Past Simple, жол сілтеу",
    goal: "Қалалар мен сапарлар туралы өткен шақта айту, жол сұрау және жол сілтеу.",
    blocks: [
      {
        title: "Жолсерік",
        text: "Жолсерік мәтіні (**guidebook**) не көру керегін және неге екенін қысқа түсіндіреді: *Visit…, Walk along…, Don't miss…*\n\nПайдалы сөздер: **sights** (көрікті жерлер), **museum**, **monument**, **square**, **embankment** (жағалау), **viewing deck** (көру алаңы). Мысалда — 1997 жылдан бері астана болып келе жатқан Астана.",
      },
      {
        title: "Past Simple: сапар туралы әңгіме",
        text: "Өткен оқиғалар Past Simple-да айтылады. Дұрыс етістіктерге **-ed** жалғанады (*visited, stayed, walked*), бұрыс етістіктерді білу керек: *go — went, see — saw, be — was / were*.\n\nСұрақ пен болымсыз түрі **did** арқылы жасалады, ал етістік бастапқы түріне оралады: *Did you like it? I didn't like the weather.*",
      },
      {
        title: "Жол сұрау",
        text: "Жолды сыпайы сұрайды: *Excuse me, how can I get to…? Is it far?* Бұйрық райлы сөйлемдермен жауап береді: **go straight**, **turn left / right**, **take the second street on the left**.\n\nОрын былай сипатталады: **next to** (жанында), **opposite** (қарсысында), **on your right** (оң жағыңызда).",
      },
    ],
    parsons: "Диалогты құрастырыңыз: жолаушы дәріханаға баратын жолды түсіндіреді.",
    practice: [
      {
        task: "Жақшадағы етістіктерді Past Simple-ға қойыңыз.",
        hint: "Бұрыс етістіктер: `went`, `saw`, `were`; болымсыз түрі — `didn't like`.",
      },
      {
        task: "Қонаққа университеттен қалаңыздағы сүйікті орныңызға дейінгі бағытты жазыңыз: 50–90 сөз.",
        hint: "`go straight`, `turn left` немесе `turn right` қолданыңыз.",
      },
    ],
    mistakes: [
      "*goed, seed, buyed* → **went, saw, bought**: бұрыс етістіктерді жаттау керек.",
      "*Did you went?* → **Did you go?**: did-тен кейін етістік бастапқы түрде болады.",
      "*Turn to left* → **Turn left**: жол сілтегенде бұл жерде предлог керек емес.",
    ],
    quiz: [
      {
        q: "Go етістігінің Past Simple түрі:",
        options: ["went", "goed", "gone"],
        why: "Go — бұрыс етістік: go — went — gone; gone — үшінші түрі, ол Present Perfect-те керек.",
      },
      {
        q: "Жолды қалай сыпайы сұрайды?",
        options: [
          "Where is museum?",
          "Tell me the museum.",
          "Excuse me, how can I get to the museum?",
        ],
        why: "Сыпайы сұрақ Excuse me сөзінен басталады, ал how can I get to… — қалыпты формула.",
      },
      {
        q: "«Саябақтың қарсысында» ағылшынша:",
        options: ["next the park", "opposite the park", "in front the park"],
        why: "Opposite — қарсысында; next to және in front of өз предлогымен келеді: next to the park, in front of the park.",
      },
    ],
    layer:
      "Портфолио: қонаққа арналған туған қала бойынша бағыт — модульдегі шағын жолсеріктің негізі.",
  },

  traditions: {
    title: "Салт-дәстүрлер мен мерекелер: Past Continuous",
    goal: "Қазақстан мен ағылшын тілді елдердің мерекелері туралы айту, құттықтау жазу және өткен оқиғаларды аясымен сипаттау.",
    blocks: [
      {
        title: "Наурыз және Қазақстанның мерекелері",
        text: "Мереке туралы әңгіме мына сұрақтарға жауап береді: қашан (*on 21–23 March*, *on 16 December*), нені тойлайды (**celebrate**), адамдар не істейді (**cook, visit relatives, give presents**) және не тілейді (**wish**).\n\nМысалда — Наурыз: көктемгі күн мен түннің теңелуі, жеті дәмнен жасалған наурыз көже, алаңдардағы киіз үйлер мен концерттер.",
      },
      {
        title: "Ағылшын тілді елдердің мерекелері",
        text: "**Christmas** — Ұлыбританияның басты отбасылық мерекесі: шырша, ашықхаттар, сыйлықтар. АҚШ-тағы **Thanksgiving** қарашаның төртінші бейсенбісінде тойланады: күркетауық пен асқабақ бәлішімен үлкен отбасылық кешкі ас.\n\nБіздің мерекелермен салыстырыңыз: не ұқсас, не ұқсамайды. Бұл ауызша емтиханның жиі тақырыбы.",
      },
      {
        title: "Past Continuous",
        text: "Past Continuous (**was / were + -ing**) өткен шақтың белгілі бір сәтінде созылып жатқан әрекетті сипаттайды: *At 8 o'clock we were cooking.*\n\nPast Simple-мен бірге ол аяны және оқиғаны көрсетеді: *We were having dinner* (ая) *when my uncle arrived* (оқиға). Көмекші сөздер: **when** және **while**.",
      },
    ],
    parsons:
      "Наурыз мерекесімен құттықтау ашықхатын құрастырыңыз: қаратпа сөзден қолтаңбаға дейін.",
    practice: [
      {
        task: "Етістіктерді Past Continuous немесе Past Simple-ға қойыңыз.",
        hint: "Ая — `were having`, оқиға — `arrived`.",
      },
      {
        task: "Отбасыңыздағы мереке туралы айтып беріңіз: 60–100 сөз, өткен шақта, when немесе while қатысатын.",
        hint: "Мерекені атаңыз, мысалы `Nauryz`, және `while` немесе `when` қолданыңыз.",
      },
    ],
    mistakes: [
      "*We were have dinner* → **We were having dinner**: Past Continuous-та етістік -ing-пен келеді.",
      "Қысқа оқиғаға Past Continuous қолдану: *when my uncle was arriving* → **when my uncle arrived**.",
      "Мерекелер, апта күндері мен айлар бас әріппен жазылады: **Nauryz, Christmas, Monday, March**.",
    ],
    quiz: [
      {
        q: "Қазақстанда Наурыз қашан тойланады?",
        options: ["21–23 наурыз", "16 желтоқсан", "1 қаңтар"],
        why: "Наурыз көктемгі күн мен түннің теңелуі күндері, 21–23 наурызда тойланады; 16 желтоқсан — Тәуелсіздік күні.",
      },
      {
        q: "Дұрыс аудармасын таңдаңыз: «Ағам келгенде біз кешкі ас ішіп отырған едік».",
        options: [
          "We had dinner when my uncle was arriving.",
          "We were having dinner when my uncle arrived.",
          "We were have dinner when my uncle arrived.",
        ],
        why: "Созылыңқы әрекет — Past Continuous (were having), қысқа оқиға — Past Simple (arrived).",
      },
      {
        q: "Ашықхат әдетте немен аяқталады?",
        options: ["Yours faithfully", "To whom it may concern", "Best wishes"],
        why: "Best wishes — ашықхаттар мен достарға жазылған хаттардың жылы қолтаңбасы; Yours faithfully — ресми хаттың қолтаңбасы, ал To whom it may concern — оның басы.",
      },
    ],
    layer:
      "Портфолио: құттықтау ашықхаты және мереке туралы әңгіме — модульдегі шағын жолсерік үшін.",
  },

  university: {
    title: "Менің университетім: Present Perfect және онлайн-әңгіме",
    goal: "Өз университетің мен оқуың туралы айту, Present Perfect арқылы тәжірибе мен жақында болған оқиғаларды сипаттау және шетелдік студентпен онлайн-әңгіме жүргізу.",
    blocks: [
      {
        title: "Менің университетім",
        text: "Университет туралы әңгіме: ол қайда (**in the centre of…**), қандай факультеттер бар (**faculties**), не оқисыз (**I study…**), қандай пәндер (**subjects**) мен кесте (**timetable**), қайда оқып, демалуға болады (**library, sports centre, student clubs**).\n\nМысалда — Диастың келесі семестрде келетін алмасу студентіне жазған хаты.",
      },
      {
        title: "Present Perfect",
        text: "Present Perfect (**have / has + үшінші түр**) өткенді қазіргімен байланыстырады: тәжірибе (*Have you ever…? I've never…*), нәтиже (*I've lost my card*) және **just, already, yet** сөздерімен жақында болған оқиғалар.\n\nАяқталған уақыт аталса — *in 2023, last week, yesterday* — Past Simple керек: *I went to London in 2023.*",
      },
      {
        title: "«My university» онлайн-әңгімесі",
        text: "Үлгілік бағдарлама университетті шетелдік студентпен онлайн талқылауды ұсынады. Жауаптарды «жауап + себеп + мысал» үлгісімен дайындаңыз: *Programming, because I like making things that work. I've made a small game in Python.*\n\nҚарсы сұрақтар да қойыңыз — *What about you?* — сонда сұхбат жауап алу емес, әңгімеге айналады.",
      },
    ],
    parsons: "Диастың шетелдік студентке жазған хатын құрастырыңыз: сәлемдесуден қолтаңбаға дейін.",
    practice: [
      {
        task: "Present Perfect немесе Past Simple-ды таңдап, етістіктерді тиісті түрге қойыңыз.",
        hint: "`last week` болса — Past Simple; `ever`, `already`, `yet` болса — Present Perfect.",
      },
      {
        task: "Шетелдік студентке өз университетіңіз туралы хат жазыңыз: 70–110 сөз, Present Perfect қатысатын.",
        hint: "`I've already…` немесе `I've joined…` қолданыңыз.",
      },
    ],
    mistakes: [
      "Нақты уақытпен Present Perfect қолдану: *I have been to London in 2023* → **I went to London in 2023**.",
      "*I have went* → **I have gone** немесе **I went**: Present Perfect-те үшінші түр керек.",
      "*I study here since September* → **I've studied here since September**: since пен for-мен — Present Perfect.",
    ],
    quiz: [
      {
        q: "«Мен екі тесті тапсырып қойдым» қалай айтылады?",
        options: [
          "I am already passed two tests.",
          "I've already passed two tests.",
          "I have already pass two tests.",
        ],
        why: "Present Perfect — have + үшінші түр, ал already олардың арасында тұрады.",
      },
      {
        q: "Қай сөйлем дұрыс?",
        options: [
          "I have been to London in 2023.",
          "I have went to London in 2023.",
          "I went to London in 2023.",
        ],
        why: "Аяқталған уақыт аталса (in 2023), Past Simple керек.",
      },
      {
        q: "«My university» әңгімесінде шетелдік студенттен не сұраған орынды?",
        options: [
          "What do you study, and what's your favourite subject?",
          "How much money do your parents earn?",
          "Why is your university worse than ours?",
        ],
        why: "Оқу мен қызығушылық туралы сұрақтар әңгімені жалғастырады; ақша мен «кім нашар» деген салыстыру — ыңғайсыз тақырыптар.",
      },
    ],
    layer:
      "Портфолио: шетелдік студентке өз университетің туралы хат және «My university» онлайн-әңгімесінің жоспары.",
  },

  "future-job": {
    title: "Болашақ мамандық: will, going to, Present Continuous",
    goal: "IT мамандықтары мен қажетті дағдыларды сипаттау, жоспарлар мен болжамдар туралы айту және болашақ мамандық туралы баяндама жасау.",
    blocks: [
      {
        title: "IT мамандықтары",
        text: "Мамандықты адамның не істейтіні арқылы сипаттайды: *A data analyst collects data and finds patterns.* Пайдалы сөздер: **developer**, **data analyst**, **UX designer**, **QA engineer**, **DevOps engineer**.\n\nДағдылар — **skills**: *problem solving, teamwork, communication*. Бұл тізімде ағылшын тілі де бар.",
      },
      {
        title: "Келер шақ: going to, will, Present Continuous",
        text: "**Going to** — алдын ала шешілген жоспар: *I'm going to become a data analyst.* **Will** — сөйлеу сәтіндегі шешім және болжам: *I'll help you. AI will change many jobs.*\n\n**Present Continuous** — күні немесе уақыты белгіленген келісім: *I'm meeting my mentor on Friday.*",
      },
      {
        title: "Болашақ мамандық туралы баяндама",
        text: "Қысқа баяндама былай құрылады: кім боласыз → неге → бұл үшін не керек → жоспарларыңыз → болжам.\n\nМысалда студент мамандықты өз командасы жасап жатқан математика мұғаліміне арналған агентпен байланыстырады: нақты мысал жалпы сөзден гөрі сендіргіш.",
      },
    ],
    parsons:
      "Болашақ мамандық туралы баяндаманы құрастырыңыз: кіріспеден тыңдаушылардың сұрақтарына дейін.",
    practice: [
      {
        task: "Етістікті келер шақтың тиісті түріне қойыңыз: жоспар, шешім, келісім немесе болжам.",
        hint: "Жоспар — `going to`, шешім мен болжам — `will`, келісім — `I'm meeting`.",
      },
      {
        task: "Болашақ мамандық туралы баяндама мәтінін жазыңыз: 70–120 сөз, going to, will және because қатысатын.",
        hint: "`Today I'd like to talk about…` деп бастаңыз.",
      },
    ],
    mistakes: [
      "*I will to work* → **I will work**: will-ден кейін етістік to-сыз келеді.",
      "*I going to be* → **I'm going to be**: am, is немесе are керек.",
      "Әлдеқашан шешілген жоспарға will қолдану: *Next year I will study databases* → **Next year I'm going to study databases**.",
    ],
    quiz: [
      {
        q: "Сөйлеу сәтіндегі шешім: «Мен саған көмектесемін!»",
        options: ["I'm going to help you!", "I'll help you!", "I help you!"],
        why: "Will — дәл қазір қабылданған шешімдер үшін; going to — алдын ала ойластырылған жоспарлар үшін.",
      },
      {
        q: "Күні белгіленген келісім: «Жұмада менторыммен кездесемін».",
        options: [
          "I'm meeting my mentor on Friday.",
          "I will meeting my mentor on Friday.",
          "I meet with my mentor Friday will.",
        ],
        why: "Нақты уақыты бар келісімдер Present Continuous арқылы беріледі.",
      },
      {
        q: "QA engineer не істейді?",
        options: [
          "Экрандарды жобалайды",
          "Қателерді пайдаланушылар тапқанға дейін іздейді",
          "Серверлерді баптайды",
        ],
        why: "QA — quality assurance, сапаны қамтамасыз ету; экрандарды UX designer жобалайды, ал серверлерді DevOps engineer баптайды.",
      },
    ],
    layer:
      "Портфолио: болашақ мамандық туралы баяндаманың мәтіні мен жазбасы — бірінші семестрдің қорытындысы.",
  },

  "study-abroad": {
    title: "Білім беру және академиялық ұтқырлық: шартты сөйлемдер",
    goal: "Білім беру жүйелерін салыстыру, Болон процесі мен академиялық ұтқырлық туралы айту және мотивациялық хат жазу.",
    blocks: [
      {
        title: "Білім беру жүйелері",
        text: "Қазақстанда мектептен кейін ҰБТ (*UNT*) тапсырып, университетке түседі; бакалавриат (**a bachelor's degree**) төрт жылға созылады. Англияда ол үш жыл, Шотландияда төрт жыл алады, ал АҚШ-та **college**-дің алғашқы жылдарында жалпы курстар көп.\n\nБарлық жерде кредиттер (**credits**) бар: солардың арқасында бір университеттен екіншісіне ауысуға болады.",
      },
      {
        title: "Болон процесі және ұтқырлық",
        text: "Қазақстан Болон процесіне 2010 жылы қосылды. Сондықтан студент семестрді шетелдік университетте өткізе алады, ал кредиттері елде есепке алынады — бұл **academic mobility**.\n\nӨтінімге әдетте бағалар үзіндісі (**transcript**), тіл сертификаты және мотивациялық хат (**motivation letter**) керек.",
      },
      {
        title: "Шартты сөйлемдер",
        text: "Бірінші түрі — нақты шарт: *If I get a grant, I will study in Poland.* **If**-тен кейін осы шақ қойылады, ал келер шақ тек басыңқы бөлікте болады.\n\nЕкінші түрі — қиялдағы жағдай: *If I studied abroad, I would learn a lot.* Кеңес: *If I were you, I would apply.*",
      },
    ],
    parsons: "Мотивациялық хатты құрастырыңыз: қаратпа сөзден қолтаңбаға дейін.",
    practice: [
      {
        task: "Етістіктерді бірінші және екінші түрдегі шартты сөйлемдерге қойыңыз.",
        hint: "`if`-тен кейін `will` болмайды: `If I get…, I will…`; кеңес — `If I were you`.",
      },
      {
        task: "Алмасу бағдарламасына мотивациялық хат жазыңыз: 90–140 сөз, ресми стильде, қысқартуларсыз.",
        hint: "`Dear` деп бастаңыз, `I am writing to apply` қолданыңыз, `Yours faithfully` деп аяқтаңыз.",
      },
    ],
    mistakes: [
      "*If I will get a grant* → **If I get a grant**: if-тен кейін келер шақ қойылмайды.",
      "Жазба тілде *If I was you* → **If I were you**.",
      "Мотивациялық хаттағы ауызекі сарын: *Hi! I'm Arman* → **Dear Selection Committee, I am writing to apply…**",
    ],
    quiz: [
      {
        q: "Dear Selection Committee деп басталған хатты қалай аяқтайды?",
        options: ["Yours sincerely", "Yours faithfully", "Love"],
        why: "Алушының аты белгісіз болса, британдық хат Yours faithfully деп аяқталады; Yours sincerely — атымен жүгінгенде.",
      },
      {
        q: "Қай шартты сөйлем дұрыс?",
        options: [
          "If I get a grant, I will go.",
          "If I will get a grant, I will go.",
          "If I would get a grant, I will go.",
        ],
        why: "If бар бөлікте келер шақ қойылмайды: if I get…, I will…",
      },
      {
        q: "Академиялық ұтқырлық дегеніміз не?",
        options: [
          "Оқуды бітірген соң басқа қалаға көшу",
          "Кредиттері өз вузында есепке алынатын басқа университетте оқу",
          "Қашықтан оқыту",
        ],
        why: "Ортақ кредит жүйесінің арқасында шетелде өткен семестр өз вузыңда есепке алынады.",
      },
    ],
    layer: "Портфолио: академиялық ұтқырлық бағдарламасына мотивациялық хат.",
  },

  "money-home": {
    title: "Отбасы, бюджет және тұрғын үй жалдау: модаль етістіктер мен сыпайы сұрақтар",
    goal: "Қазіргі қоғамдағы отбасы мен отбасы бюджеті туралы айту, жалға беру хабарландыруларын оқу және үй иесіне сыпайы сұрау хат жазу.",
    blocks: [
      {
        title: "Отбасы және бюджет",
        text: "«Қазіргі қоғамдағы отбасы» тақырыбы — рөлдер (*both parents work and share the housework*) мен ақша туралы. Бюджет (**budget**) кірістерден (**income**: шәкіртақы — *a grant*, қосымша жұмыс — *a part-time job*) және шығыстардан (**expenses**: *rent, food, transport*) тұрады.\n\nПайдалы етістіктер: **spend on**, **save**, **afford**.",
      },
      {
        title: "Шетелде тұрғын үй жалдау",
        text: "Хабарландыруларда (**ads**) өз сөздері бар: **to let** — жалға беріледі, **furnished** — жиһазымен, **bills included** — коммуналдық қызметтер бағаға кіреді, **deposit** — кепілақы.\n\nНұсқаларды салыстырыңыз: *This flat is cheaper, but that one is closer to the university.*",
      },
      {
        title: "Модаль етістіктер және сыпайы сұрақтар",
        text: "**Have to** — солай істеу керек, **don't have to** — міндетті емес, **can't** және **mustn't** — болмайды. Бейтаныс адамнан сыпайы сұрайды: **Could you tell me…?**, **Would it be possible to…?**\n\nЖанама сұрақта сөздердің тура тәртібі сақталады: *Could you tell me if the bills are included?*",
      },
    ],
    parsons: "Үй иесіне жазылған сұрау хатты құрастырыңыз: қаратпа сөзден қолтаңбаға дейін.",
    practice: [
      {
        task: "Жақшадағы мағынаға қарай have to, don't have to, could немесе can't қойыңыз.",
        hint: "Міндетті — `have to`, міндетті емес — `don't have to`, сыпайы өтініш — `Could you`.",
      },
      {
        task: "Үй иесіне сұрау хат жазыңыз: 80–130 сөз, ресми стильде, екі сыпайы сұрақпен.",
        hint: "`Dear` деп бастаңыз, `I am writing` және `Could you tell me` қолданыңыз, `I look forward to hearing from you` деп аяқтаңыз.",
      },
    ],
    mistakes: [
      "«Міндетті емес» мағынасында *You mustn't buy furniture* → **You don't have to buy furniture**: mustn't — тыйым.",
      "*Could you tell me where is the flat?* → **Could you tell me where the flat is?**: жанама сұрақта сөз тәртібі тура.",
      "Бейтаныс адамға жазылған хаттағы дөрекі тұлғалар: *I want…* → **I would like…**, **Could you…?**",
    ],
    quiz: [
      {
        q: "«Жиһаз сатып алудың қажеті жоқ» (міндетті емес):",
        options: [
          "You mustn't buy furniture.",
          "You don't have to buy furniture.",
          "You can't buy furniture.",
        ],
        why: "Don't have to — қажеттілік жоқ; mustn't пен can't — тыйым.",
      },
      {
        q: "Хабарландырудағы bills included нені білдіреді?",
        options: [
          "Коммуналдық қызметтер төлемге кіреді",
          "Шоттарды алдын ала төлеу керек",
          "Шоттар поштамен жіберіледі",
        ],
        why: "Bills — жарық, су, жылу және интернет шоттары; included — олар жалға алу бағасына кірген.",
      },
      {
        q: "Қай өтініш ең сыпайы?",
        options: [
          "Tell me the price.",
          "I want to see the flat.",
          "Would it be possible to see the flat on Friday?",
        ],
        why: "Would it be possible… және Could you… өтінішті жұмсартады, ал бұйрық рай мен I want дөрекі естіледі.",
      },
    ],
    layer: "Портфолио: үй иесіне сұрау хат және студенттің бір айлық жеке бюджеті.",
  },

  travel: {
    title: "Саяхат және туризм: жоспарлар, брондау, буклет",
    goal: "Сапарды жоспарлау, тұрғын жайды брондау, жолдағы қиындықтарды шешу және Қазақстан туралы туристік буклет жазу.",
    blocks: [
      {
        title: "Сапарды жоспарлаймыз",
        text: "Сапар жоспарлары туралы **going to** және Present Continuous арқылы айтады (*We're taking the train*). Кесте үшін — Present Simple: *The train leaves at 7.40.* Мүмкін нәрсе үшін — **might / may**: *We might go horse riding.*\n\nПайдалы сөздер: **trip**, **journey**, **guest house**, **book**, **return ticket**.",
      },
      {
        title: "Брондау және сапардағы қиындықтар",
        text: "Сыпайы брондайды: *I'd like to book a double room for two nights. Is breakfast included?* Қиындық туралы сабырлы әрі нақты хабарлайды: *The air conditioning doesn't work. My luggage hasn't arrived.*\n\nЖәне көмек сұрайды: *Could you call a taxi for me, please?*",
      },
      {
        title: "Қазақстан туралы буклет",
        text: "Туристік буклет — етістіктен басталатын қысқа блоктар: **Discover**, **Visit**, **See**, **Try**, **Don't miss**. Әр блок — бір орын және баруға бір себеп.\n\nМысалда — таулар, Шарын шатқалы, Алакөл, бесбармақ және Қожа Ахмет Ясауи кесенесі.",
      },
    ],
    parsons: "Досқа Көлсай көлдеріне сапар жоспары туралы хатты құрастырыңыз.",
    practice: [
      {
        task: "Жақшадағы нұсқауға қарай етістіктерді келер шақ түріне қойыңыз.",
        hint: "Кесте — `leaves`, келісім — `are staying`, мүмкіндік — `might rain`.",
      },
      {
        task: "Туристерге арналған Қазақстан туралы буклет мәтінін жазыңыз: 70–120 сөз, сөйлемдер етістіктен басталсын.",
        hint: "`Visit`, `Try` және `Don't miss` қолданыңыз.",
      },
    ],
    mistakes: [
      "Кесте туралы *The train will leave at 7.40* → **The train leaves at 7.40**: кестелер — Present Simple-да.",
      "*It might to rain* → **It might rain**: might-тан кейін етістік to-сыз келеді.",
      "Буклеттегі ұзын абзацтар: турист оны көз жүгіртіп оқиды, сондықтан етістіктен басталатын қысқа сөйлемдер керек.",
    ],
    quiz: [
      {
        q: "Пойыз кестесі туралы қалай айтады?",
        options: [
          "The train leaves at 7.40.",
          "The train will leave at 7.40.",
          "The train is leave at 7.40.",
        ],
        why: "Кестелер үшін Present Simple қолданылады, тіпті келешек туралы болса да.",
      },
      {
        q: "«Жаңбыр жаууы мүмкін» қалай айтылады?",
        options: ["It must rain.", "It might rain.", "It rains maybe."],
        why: "Might пен may мүмкіндікті білдіреді; must — сенімділікті немесе міндетті.",
      },
      {
        q: "Нөмірді қалай брондайды?",
        options: [
          "Give me a room for two nights.",
          "I want room two nights.",
          "I'd like to book a double room for two nights.",
        ],
        why: "I'd like to… — тапсырыс беру мен брондаудың сыпайы формуласы.",
      },
    ],
    layer: "Портфолио: шетелдік туристерге арналған Қазақстан туралы буклет.",
  },

  kazakhstan: {
    title: "Қазақстан: тарих, рәміздер және көрнекті тұлғалар, ырықсыз етіс",
    goal: "Қазақстанның тарихы, рәміздері мен экономикасы және көрнекті тұлғалары туралы айту, мәтінді мазмұндау және ырықсыз етісті қолдану.",
    blocks: [
      {
        title: "Тарих және мемлекет",
        text: "Басты даталар: тәуелсіздік — 1991 жылғы 16 желтоқсан, Конституция — 1995 жыл, жаңа астана — 1997 жыл. Мемлекеттік рәміздер — **the flag**, **the emblem**, **the anthem**.\n\nЭкономика туралы: *Kazakhstan is rich in oil, gas, uranium and grain.*",
      },
      {
        title: "Көрнекті тұлғалар",
        text: "Абай — ақын, композитор және ойшыл; оның «Қара сөздері» (*Words of Edification*) көптеген тілдерге аударылған. Әл-Фараби шамамен 870 жылы Отырарда туған, оны Аристотельден кейінгі «Екінші ұстаз» деп атаған. Құрманғазының «Адай» күйін бүкіл әлемдегі оркестрлер орындайды.\n\nӨмір сүрген жылдары былай жазылады: *Abai Kunanbayev (1845–1904)*.",
      },
      {
        title: "Ырықсыз етіс",
        text: "Ырықсыз етіс (**to be + үшінші түр**) әрекетті кім жасағаны емес, әрекеттің өзі маңызды болғанда қолданылады: *Nauryz is celebrated in March. The Constitution was adopted in 1995.*\n\nОрындаушы **by** арқылы аталады: *were written by Abai*.",
      },
    ],
    parsons: "Абай туралы баяндаманы құрастырыңыз: кіріспеден қорытындыға дейін.",
    practice: [
      {
        task: "Етістіктерді осы шақтағы немесе өткен шақтағы ырықсыз етіске қойыңыз.",
        hint: "`is celebrated`, `was adopted`, `were written by`, `are named after`.",
      },
      {
        task: "Қазақстанның көрнекті тұлғасы туралы мазмұндама-баяндама жазыңыз: 80–130 сөз, was born және кемінде бір ырықсыз етіс қатысатын.",
        hint: "`was born` және, мысалы, `is called` немесе `is named after` қолданыңыз.",
      },
    ],
    mistakes: [
      "*The Constitution adopted in 1995* → **The Constitution was adopted in 1995**: ырықсыз етісте to be керек.",
      "*was write* → **was written**: ырықсыз етісте етістіктің үшінші түрі қолданылады.",
      "Мәтіннен тұтас сөйлемдермен көшірілген мазмұндама: өз сөзіңізбен және түпнұсқадан қысқа баяндаңыз.",
    ],
    quiz: [
      {
        q: "«Конституция 1995 жылы қабылданды»:",
        options: [
          "The Constitution adopted in 1995.",
          "The Constitution was adopted in 1995.",
          "The Constitution was adopt in 1995.",
        ],
        why: "Ырықсыз етіс — was / were + үшінші түр: was adopted.",
      },
      {
        q: "Аристотельден кейін кімді «Екінші ұстаз» деп атаған?",
        options: ["Абайды", "Құрманғазыны", "Әл-Фарабиді"],
        why: "Әл-Фараби «Бірінші ұстаз» Аристотельдің еңбектеріне түсініктеме жазып, өзі «Екінші ұстаз» атанған.",
      },
      {
        q: "Мазмұндама (summary) дегеніміз не?",
        options: [
          "Негізгі ойды өз сөзіңмен қысқаша баяндау",
          "Мәтінді сөзбе-сөз аудару",
          "Жаңа сөздердің тізімі",
        ],
        why: "Мазмұндама басты ойды өз сөзіңмен және түпнұсқадан қысқа береді.",
      },
    ],
    layer:
      "Портфолио: Қазақстанның көрнекті тұлғасы туралы мазмұндама мен баяндама — модуль буклеті үшін.",
  },

  science: {
    title: "Ғылым, технология және экология: қатыстық бағыныңқылар, аңдатпа",
    goal: "Энергия мен экология туралы ғылыми-көпшілік мәтіндерді оқу, ойды байланыстырғыш сөздермен жалғау және мақалаға аңдатпа жазу.",
    blocks: [
      {
        title: "Ғылым, технология және экология",
        text: "B2 деңгейіндегі «Адам және табиғат» тақырыбы — энергия, климат және инновациялар туралы. Негізгі сөздер: **renewable energy**, **wind farm**, **solar park**, **emissions**, **storage**, **innovation**.\n\nМысалда — Қазақстанның жасыл энергетикасы және «Future Energy» ЭКСПО-2017 туралы ғылыми-көпшілік мақала.",
      },
      {
        title: "Қатыстық бағыныңқылар және байланыстырғыштар",
        text: "**Who** — адамдар туралы, **which** — заттар туралы, **where** — орын туралы: *A wind farm is a place where turbines produce electricity.*\n\nБайланыстырғыштар мәтінді қисынды етеді: ой қосу — **in addition**, қарсы қою — **however**, қорытынды жасау — **therefore, as a result**.",
      },
      {
        title: "Мақалаға аңдатпа",
        text: "Аңдатпа (**abstract**) — 60–100 сөз: тақырып (*The article discusses…*), автордың негізгі ойы (*The author explains…*), қорытынды (*The author concludes…*) және сіздің бағаңыз (*In my opinion…*).\n\nӨз сөзіңізбен және осы шақта жазыңыз.",
      },
    ],
    parsons:
      "Мұғалімге арналған агент туралы мақаланың аңдатпасын құрастырыңыз: тақырыптан қорытындыға дейін.",
    practice: [
      {
        task: "who немесе where және лайықты байланыстырғыш сөздерді қойыңыз.",
        hint: "Адамдар туралы — `who`, орын туралы — `where`; қарсы қою — `However`, нәтиже — `As a result`.",
      },
      {
        task: "Ғылыми-көпшілік мақалаға аңдатпа жазыңыз: 60–100 сөз, байланыстырғыш сөз бен өз бағаңыз болсын.",
        hint: "`The article…`, `The author…`, `However` және `In my opinion` қолданыңыз.",
      },
    ],
    mistakes: [
      "*An engineer which designs* → **An engineer who designs**: who — адамдар туралы, which — заттар туралы.",
      "*However it depends* → **However, it depends**: сөйлем басындағы however-ден кейін үтір қойылады.",
      "Барлық егжей-тегжейді баяндайтын аңдатпа: онда тек тақырып, негізгі ой, қорытынды және сіздің бағаңыз болады.",
    ],
    quiz: [
      {
        q: "Адамдар үшін қай қатыстық есімдік қолданылады?",
        options: ["who", "which", "where"],
        why: "Who — адамдар туралы, which — заттар туралы, where — орын туралы.",
      },
      {
        q: "Қай сөз қарсы қоюды енгізеді?",
        options: ["Therefore", "In addition", "However"],
        why: "However «алайда» дегенді білдіреді; therefore қорытынды енгізеді, in addition ой қосады.",
      },
      {
        q: "Аңдатпада НЕ болмауы керек?",
        options: ["Мақала тақырыбы", "Мәтіннен ұзын дәйексөздер", "Автордың негізгі қорытындысы"],
        why: "Аңдатпа тақырыпты, ойды, қорытындыны және бағаны өз сөзіңмен береді; ұзын дәйексөздер онда артық.",
      },
    ],
    layer: "Портфолио: технология немесе экология туралы ғылыми-көпшілік мақалаға аңдатпа.",
  },

  media: {
    title: "Жаңалықтар, БАҚ және жарнама: төлеу сөз, «жақтаймын және қарсымын» эссесі",
    goal: "Жаңалықтарды оқу, фактіні пікірден ажырату, жарнама тәсілдерін байқау, біреудің сөзін жеткізу және «жақтаймын және қарсымын» эссесін жазу.",
    blocks: [
      {
        title: "Жаңалықтар",
        text: "Жаңалық хабары (**news story**) бірінші абзацта (**lead**) кім, не, қайда, қашан және неге деген сұрақтарға жауап береді. Тақырыбы қысқа және артикльсіз болады: *STUDENTS BUILD AI HELPER FOR TEACHERS*.\n\nМысалда — агент пилоты туралы жаңалық: 12 мұғалім, 43 минуттың орнына 26 минут.",
      },
      {
        title: "Фактілер, пікірлер және жарнама",
        text: "Фактіні тексеруге болады (*The pilot lasted four weeks*), пікірді — жоқ (*This is the best app*). Жарнама бізге тәсілдер арқылы әсер етеді: дереккөзсіз сандар (*9 out of 10…*), «бәрі қолданып жүр» (**bandwagon**), «тек бүгін» (**fear of missing out**).\n\nБАҚ оқығанда өзіңізден сұраңыз: бұл қайдан белгілі?",
      },
      {
        title: "Төлеу сөз",
        text: "Біреудің сөзін жеткізгенде шақ бір саты артқа жылжиды: *is → was*, *will → would*, *finds → found*: *The teacher said that it found the error.*\n\nСұрақ **if / whether** арқылы және сөздердің тура тәртібімен жеткізіледі: *She asked if it worked offline.*",
      },
    ],
    parsons:
      "Әлеуметтік желілер жаңалық көзі ретінде деген тақырыптағы «жақтаймын және қарсымын» эссесін құрастырыңыз.",
    practice: [
      {
        task: "Сөздерді төлеу сөзбен жеткізіңіз.",
        hint: "Шақтардың жылжуы: `was`, `would`; сұрақ — `asked if`.",
      },
      {
        task: "«Әлеуметтік желілер — жақсы жаңалық көзі ме?» тақырыбына «жақтаймын және қарсымын» эссесін жазыңыз: 100–160 сөз, қысқартуларсыз.",
        hint: "`On the one hand`, `On the other hand` және `In conclusion` қолданыңыз.",
      },
    ],
    mistakes: [
      "*She asked does it work* → **She asked if it worked**: жанама сұрақта do / does болмайды, сөз тәртібі тура.",
      "«Жақтаймын және қарсымын» эссесінде тек «жақтайтын» дәлелдер: екі жақ та және салмақты қорытынды керек.",
      "Эсседегі қысқартулар: *don't, can't* → **do not, cannot**: эссе бейтарап стильде жазылады.",
    ],
    quiz: [
      {
        q: "Мыналардың қайсысы факт емес, пікір?",
        options: [
          "The pilot lasted four weeks.",
          "This is the best app for teachers.",
          "12 teachers took part in the pilot.",
        ],
        why: "«Ең жақсы» — баға, оны тексеру мүмкін емес; пилоттың ұзақтығы мен мұғалімдер санын тексеруге болады.",
      },
      {
        q: "Студенттер: «We will test it in May» деді. Мұны қалай жеткіземіз?",
        options: [
          "The students said they would test it in May.",
          "The students said they tests it in May.",
          "The students said that we would tested it in May.",
        ],
        why: "Төлеу сөзде will would-ға ауысады, ал we they-ге айналады.",
      },
      {
        q: "«Жақтаймын және қарсымын» эссесі немен аяқталады?",
        options: [
          "Жаңа дәлелмен",
          "Түсініктемесіз дәйексөзбен",
          "Екі жақты да салмақтайтын қорытындымен",
        ],
        why: "Қорытынды (In conclusion…) жақтайтын және қарсы дәлелдерді түйіндейді; онда жаңа дәлелдер болмайды.",
      },
    ],
    layer: "Портфолио: медиа туралы «жақтаймын және қарсымын» эссесі.",
  },

  "job-market": {
    title: "Мамандық және еңбек нарығы: түйіндеме, ілеспе хат, сұхбат",
    goal: "Түйіндеме мен ілеспе хат жазу, сұхбат сұрақтарына жауап беру және герундий мен инфинитивті дұрыс таңдау.",
    blocks: [
      {
        title: "Құзыреттер және түйіндеме",
        text: "Жұмыс берушілер тек **hard skills** (Python, SQL) емес, **soft skills** те іздейді: *communication, teamwork, problem solving*. Халықаралық компанияға арналған түйіндеме (**CV**) бір беттен тұрады: профиль, нәтижелері сандармен көрсетілген тәжірибе, білім, дағдылар.\n\nОнда фото, жас және отбасылық жағдай көрсетілмейді.",
      },
      {
        title: "Ілеспе хат",
        text: "Ілеспе хат (**cover letter**) үш сұраққа жауап береді: қандай лауазымға үміткерсіз (*I am writing to apply for…*), неге сәйкес келесіз (тәжірибе және мысал) және әрі қарай не болады (*I look forward to hearing from you*).\n\nАтымен жүгінген хат — **Dear Ms Akhmetova** — **Yours sincerely** деп аяқталады.",
      },
      {
        title: "Сұхбат: герундий және инфинитив",
        text: "**Enjoy, finish, avoid, be good at, be interested in** сөздерінен кейін герундий (-ing) келеді: *I enjoy working with data.* **Want, decide, hope, plan, would like** сөздерінен кейін — to бар инфинитив: *I want to become a data analyst.*\n\nСұхбат сұрақтарына STAR үлгісімен жауап беріңіз: жағдай, міндет, әрекет, нәтиже.",
      },
    ],
    parsons:
      "«Tell me about yourself» сұрағына жауапты құрастырыңыз: қазіргіден жоспарларға дейін.",
    practice: [
      {
        task: "Етістіктерді герундий немесе инфинитив түріне қойыңыз.",
        hint: "`enjoy working`, `want to become`, `good at explaining`, `decided to test`.",
      },
      {
        task: "Тағылымдамаға ілеспе хат жазыңыз: 90–140 сөз, ресми стильде, өз жобаңыздың нәтижесімен.",
        hint: "`Dear` деп бастаңыз, `I am writing to apply` және `I enjoy` қолданыңыз, `Yours sincerely` деп аяқтаңыз.",
      },
    ],
    mistakes: [
      "*I enjoy to work* → **I enjoy working**, бірақ **I want to work**: тұлғаны бірінші етістік анықтайды.",
      "Түйіндемеде нәтиже орнына міндеттер: *Was responsible for testing* → **Cut checking time from 43 to 26 minutes**.",
      "Барлық бос орынға бір ілеспе хат: компанияны, лауазымды атап, неге дәл сіз екеніңізді түсіндіріңіз.",
    ],
    quiz: [
      {
        q: "Қай нұсқа дұрыс?",
        options: [
          "I enjoy to work with data.",
          "I enjoy working with data.",
          "I enjoy work with data.",
        ],
        why: "Enjoy-дан кейін герундий келеді: enjoy working.",
      },
      {
        q: "Әлсіз жақтар туралы сұраққа қалай жауап берген дұрыс?",
        options: [
          "Әлсіз жақтарым жоқ деу",
          "Барлық кемшіліктерін тізіп шығу",
          "Нақты әлсіздікті атап, онымен қалай жұмыс істеп жүргеніңізді айту",
        ],
        why: "Жұмыс беруші адалдық пен өсу қабілетін тексереді; «олар жоқ» деген жауап сенімсіз естіледі.",
      },
      {
        q: "Халықаралық компанияға арналған түйіндемеде әдетте нені КӨРСЕТПЕЙДІ?",
        options: [
          "Дағдылар мен ағылшын тілінің деңгейі",
          "Фото, жас және отбасылық жағдай",
          "Нәтижелері сандармен берілген жобалар",
        ],
        why: "Бұл деректер жұмысқа қатысы жоқ және кемсітушілікке әкелуі мүмкін, сондықтан оларды жазбайды.",
      },
    ],
    layer:
      "B1 деңгейіндегі портфолио: түйіндеме, ілеспе хат және сынақ сұхбатының жазбасы — курстың қорытындысы.",
  },

  guide: {
    title: "Жоба: шетелдік қонақтарға арналған ағылшынша жолсерік",
    goal: "Портфолио жазбаларынан шетелдік студенттерге немесе өңір қонақтарына арналған жолсерік құрастыру — мәтін және сұрақтарға жауабы бар баяндама.",
    blocks: [
      {
        title: "Портфолиодан жасалған жолсерік",
        text: "Екі семестр ішінде портфолиода өзіңіз, қалаңыз, университетіңіз, мерекелер мен Қазақстан туралы мәтіндер жиналды. Жоба оларды шетелдік қонаққа арналған жолсерікке біріктіреді. Тақырыбы таңдалған салаға байланысты: мысалы, студенттерге арналған жолсерік (*edu*) немесе кәсіпорынға экскурсия (*industry*).\n\nЖолсеріктің әр бөлімі қонақтың нақты сұрағына жауап береді.",
      },
      {
        title: "Баяндама",
        text: "Баяндама жоспар бойынша құрылады: сәлемдесу → жоспар (**First…, Then…, Finally…**) → байланыстырғыштары бар бөлімдер (**Let's move on to…**) → қорытынды (**To sum up…**) → сұрақтар.\n\nМәтінді парақтан оқымай, тірек сөздер бойынша сөйлеңіз.",
      },
      {
        title: "Тексеру және өзара рецензия",
        text: "Тапсырмас бұрын тексеру парағы бойынша өтіп, курстасыңызбен мәтін алмасыңыз (**peer review**): ол қонаққа түсініксіз болатын жерлерді белгілейді.\n\nБұл қадамда ЖИ көмекші ретінде рұқсат етіледі — AIAS шкаласының 3-деңгейі: ол түзетулер ұсына алады, бірақ мәтін мен баяндама сіздікі, ал ЖИ-ді пайдалану туралы мәлімдемеде оның не істегенін көрсетесіз.",
      },
    ],
    parsons: "Жолсерік туралы баяндаманың кіріспесі мен жоспарын құрастырыңыз.",
    practice: [
      {
        task: "Қалаңыз туралы жолсеріктің кіріспе бөлімін жазыңыз: 80–130 сөз.",
        hint: "`Welcome to…` деп бастаңыз және `you can` қолданыңыз.",
      },
      {
        task: "Жолсерік туралы баяндама мәтінін жазыңыз: 100–150 сөз, жоспары мен қорытындысы болсын.",
        hint: "`First`, `Finally` және `To sum up` қолданыңыз.",
      },
    ],
    mistakes: [
      "Портфолионың барлық жазбасынан қатарынан құралған жолсерік: қонаққа керегін қалдырып, қайталауларды алып тастаңыз.",
      "Баяндаманы парақтан оқу: алдыңызда тек жоспар мен тірек сөздер болсын.",
      "Тексерілмеген фактілер мен сандар: әр дата мен санды ресми дереккөзбен салыстырыңыз.",
    ],
    quiz: [
      {
        q: "Залдан қойылған сұрақты қалай сыпайы қайта сұрайды?",
        options: ["What?", "Could you repeat the question, please?", "Speak louder!"],
        why: "Could you…, please? — сыпайы өтініш; What? дөрекі естіледі.",
      },
      {
        q: "Курстасыңыз жолсерігіңізді тапсырғанға дейін неге оқуы керек?",
        options: [
          "Қонаққа түсініксіз болатын жерлерді табу үшін",
          "Мәтінді сіздің орныңызға қайта жазу үшін",
          "Бұл тек баға үшін керек",
        ],
        why: "Өзара рецензия мәтінді оқырман көзімен көрсетеді: автор өз олқылықтарын байқамайды.",
      },
      {
        q: "Қай тіркес баяндаманы келесі бөлімге өткізеді?",
        options: ["To sum up…", "Good afternoon!", "Let's move on to…"],
        why: "Let's move on to… баяндаманың бөлімдерін байланыстырады, ал To sum up… қорытындыны бастайды.",
      },
    ],
    layer:
      "Өнім: шетелдік қонақтарға арналған ағылшынша жолсерік — мәтін және баяндама жазбасы, тілдік портфолионың басты жұмысы.",
  },
};
