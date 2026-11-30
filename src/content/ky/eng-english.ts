// "Чет тили (англис тили)" сабактары (жалпы англис тили, 1–2-семестрлер), кыргызча текст. Түп
// нуска: ../eng-english.ts; материал: ../eng-english-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const englishText: EngLessonTexts = {
  family: {
    title: "Мен жана менин үй-бүлөм: анкета, сырткы келбет, мүнөз",
    goal: "Анкета толтуруу, өзүңүз жөнүндө айтуу жана үй-бүлө мүчөлөрүн сүрөттөө: сырткы келбети, мүнөзү, эмне менен алектенери.",
    blocks: [
      {
        title: "Анкета жана өзүңүз жөнүндө аңгеме",
        text: "Университеттеги алгачкы күндөрү анкета толтуруп, адамдар менен таанышасыз. Анкетанын талаалары: **first name** (аты), **surname** (фамилиясы), **date of birth**, **city**, **email**. Өзүңүз жөнүндө аңгеме план боюнча түзүлөт: аты жана жашы → кайдан экени → кайда окуйт → үй-бүлө → кызыкчылыктар.\n\nМисалда — студент Айгеримдин анкетасы жана «About me» тексти. Айтылышын угуу үчүн «Угуу» баскычын басыңыз.",
      },
      {
        title: "Үй-бүлө: сырткы келбет жана мүнөз",
        text: "Үй-бүлө мүчөлөрү: **parents**, **brother**, **sister**, **grandparents**. Сырткы келбет **to be** жана **have got** аркылуу сүрөттөлөт: *He's tall. She has got dark hair.* Мүнөз — сын атоочтор менен: **kind**, **patient**, **funny**, **hard-working**, **organised**.\n\nСын атоочтор бир нечеү болсо, тартиби мындай: баа → өлчөм → курак → түс: *lovely long dark hair*.",
      },
      {
        title: "Грамматика: to be, Present Simple, have got",
        text: "**To be** (am / is / are) ким экениңизди жана кандай экениңизди айтат: *I'm a student. She is kind.* **Present Simple** — фактылар жана адаттар: *I live in Pavlodar, she lives in Astana*. Үчүнчү жакта этишке **-s** уланат, ал эми суроо жана терс форма **does / doesn't** менен түзүлөт: *Does he work? He doesn't work.*\n\n**Have got** кимде эмне бар экенин айтат: *I've got a sister. She's got blue eyes.*",
      },
    ],
    parsons:
      "Тимурдун өзү жөнүндө аңгемесин түзүңүз: саламдашуудан маектешке берилген суроого чейин.",
    practice: [
      {
        task: "`___` бош орундарын to be, Present Simple жана have got формалары менен толтуруңуз.",
        hint: "Үчүнчү жакта: `works`, `has got`, суроо — `Does` менен.",
      },
      {
        task: "Өзүңүз жана үй-бүлөңүз жөнүндө 50–90 сөз жазыңыз: атыңыз, жашыңыз, кайдан экениңиз, кайда окуйсуз, үй-бүлөңүздө кимдер бар.",
        hint: "`My name is…` деп баштаңыз жана `family` сөзүн унутпаңыз.",
      },
    ],
    mistakes: [
      "Үчүнчү жактагы -s уланбай калышы: *He live in Astana* → **He lives in Astana**.",
      "Негизги этиштин алдына am коюу: *I am live in Pavlodar* → **I live in Pavlodar**.",
      "have got формаларын чаташтыруу: *She have got a brother* → **She has got a brother**.",
    ],
    quiz: [
      {
        q: "Кайсынысы туура: «She ___ two brothers»?",
        options: ["have got", "has got", "is having"],
        why: "Үчүнчү жактын жекелик санында — has got: she has got, he has got.",
      },
      {
        q: "Кайсы суроо туура түзүлгөн?",
        options: ["Do he live in Astana?", "Does he lives in Astana?", "Does he live in Astana?"],
        why: "Үчүнчү жактын -s мүчөсү does сөзүндө турат, ошондуктан андан кийинки этиш баштапкы формада болот: live.",
      },
      {
        q: "Surname талаасына эмне жазылат?",
        options: ["Фамилия", "Аты", "Атасынын аты"],
        why: "Surname, башкача айтканда family name, — фамилия; аты — first name.",
      },
    ],
    layer:
      "Портфолио: анкета жана 50–90 сөздөн турган «About me» тексти — A2 деңгээлиндеги тил портфолиосунун биринчи жазуусу.",
  },

  home: {
    title: "Үй жана күн тартиби: there is / there are, Present Continuous",
    goal: "Өз үйүңүздү сүрөттөө, кадимки күн жана дал азыр эмне болуп жатканы жөнүндө айтуу, бул тууралуу досуңузга кат жазуу.",
    blocks: [
      {
        title: "Менин үйүм",
        text: "Турак жай **there is / there are** («бар, жайгашкан») айкашы менен сүрөттөлөт: *There is a small kitchen. There are three rooms.* Терс формасы — **there isn't / there aren't**, суроо — **Is there…? Are there…?**\n\nПайдалуу сөздөр: **flat** (батир), **floor** (кабат), **living room**, **bedroom**, **hostel** (жатакана). Мисалда — Астанадагы батир.",
      },
      {
        title: "Күн тартиби",
        text: "Адаттар жөнүндө Present Simple жана кайталануу тактоочтору менен айтылат: **always** → **usually** → **often** → **sometimes** → **never**. Тактооч негизги этиштин алдында, ал эми to be этишинен кийин турат: *I usually get up at 7. I'm never late.*\n\nУбакыт жана күндөр: *at 9*, *on weekdays*, *at the weekend* — британ варианты; АКШда *on the weekend* дешет.",
      },
      {
        title: "Муундар: Present Simple жана Present Continuous",
        text: "Present Simple — адатта боло турган нерсе: *My grandmother usually cooks lunch.* Present Continuous (**am / is / are + -ing**) — дал азыр болуп жаткан нерсе: *Right now she is teaching my sister a song.*\n\nЖардамчы сөздөр: **usually, every day** жана **now, right now, at the moment**. Мисалда — бир үй-бүлөнүн үч мууну: адатта эмне кылышат жана азыр эмне кылып жатышат.",
      },
    ],
    parsons:
      "Алиянын жаңы үйү тууралуу досуна жазган катын түзүңүз: саламдашуудан колтамгага чейин.",
    practice: [
      {
        task: "Бош орундарды толтуруңуз: there is / there are, өз ордундагы кайталануу тактоочу жана Present Continuous.",
        hint: "Тактооч этиштин алдында: `I usually get up`; азыр — `is doing`.",
      },
      {
        task: "Досуңузга үйүңүз жана кадимки күнүңүз жөнүндө кат жазыңыз: 60–100 сөз, саламдашуу жана колтамга менен.",
        hint: "`Hi` деп баштаңыз, `there are` жана `usually` колдонуңуз, `Write soon` деп бүтүрүңүз.",
      },
    ],
    mistakes: [
      "*There is two rooms* → **There are two rooms**: көптүк сан менен — there are.",
      "*I am usually get up at 7* → **I usually get up at 7**: Present Simple чагында am керек эмес.",
      "Адаттар үчүн Present Continuous: *I am getting up at 7 every day* → **I get up at 7 every day**.",
    ],
    quiz: [
      {
        q: "«Бөлмөдө эки стол бар» кантип айтылат?",
        options: [
          "There is two desks in the room.",
          "There are two desks in the room.",
          "It has two desks in the room.",
        ],
        why: "Көптүк сан менен — there are; there is — бир буюм менен.",
      },
      {
        q: "Кайталануу тактоочу кайда турат?",
        options: [
          "Негизги этиштин алдында: I usually get up at 7.",
          "Аягында гана: I get up at 7 usually.",
          "Ээнин алдында, am менен бирге: Usually I am get up at 7.",
        ],
        why: "Кайталануу тактоочу негизги этиштин алдына, ал эми to be менен андан кийин коюлат: I'm never late.",
      },
      {
        q: "Кайсы чак керек: «Азыр чоң апам түшкү тамак ___ (cook)»?",
        options: ["cooks", "cooked", "is cooking"],
        why: "Аракет сүйлөп жаткан учурда болуп жатат, ошондуктан Present Continuous керек: is cooking.",
      },
    ],
    layer: "Портфолио: досуңузга үйүңүз жана күн тартибиңиз жөнүндө 60–100 сөздөн турган кат.",
  },

  health: {
    title: "Ден соолук, спорт жана тамактануу: much / many, should / must",
    goal: "Сергек жашоо, тамак жана спорт жөнүндө айтуу, дарыгерге эмне ооруп жатканын түшүндүрүү жана кеңеш берүү.",
    blocks: [
      {
        title: "Сергек жашоо",
        text: "Ден соолук темасы — адаттар жөнүндө: уйку (**sleep**), кыймыл (**exercise**, **go to the gym**, **play volleyball**), тамактануу (**healthy food**, **breakfast**, **sugary drinks**) жана эс алуу (**take a break**).\n\nМисалда — ден соолугу чың студенттин беш адаты. Буйрук ыңгайындагы сүйлөмдөргө көңүл буруңуз: *Sleep…, Eat…, Don't study all night.*",
      },
      {
        title: "Саналуучу жана саналбоочу зат атоочтор",
        text: "Саналуучу зат атоочтордун көптүк формасы бар (*an apple — apples*), алар менен **many** колдонулат. Саналбоочуларда көптүк форма жок: *water, bread, sugar, advice, information*, алар менен **much** айтылат.\n\n**Some** — ырастоочу сүйлөмдө, **any** — суроо жана терс сүйлөмдө, ал эми **a lot of** экөөнө тең туура келет: *a lot of fruit, a lot of vegetables*.",
      },
      {
        title: "Дарыгерде: should жана must",
        text: "Кеңеш — **should / shouldn't**: *You should stay in bed.* Катуу эреже же тыюу — **must / mustn't**: *You mustn't go to classes for two days.* Ал эми **don't have to** «милдеттүү эмес» дегенди билдирет.\n\nДаттануулар: *I've got a headache, a sore throat, a temperature, a cough.* Дарыгер сурайт: *What's the matter?*",
      },
    ],
    parsons: "Дарыгердеги диалогду түзүңүз: дарыгердин суроосунан коштошууга чейин.",
    practice: [
      {
        task: "much, many, any же should сөзүн коюңуз.",
        hint: "Суу менен сүт саналбайт, сааттар саналат: `How much`, `How many`.",
      },
      {
        task: "Биринчи курстун студентине сергек жашоо боюнча кеңештерди жазыңыз: 50–90 сөз, жок дегенде бир кеңеш should менен.",
        hint: "`you should` жана `you shouldn't` колдонуңуз; алардан кийин этиш `to`-суз келет.",
      },
    ],
    mistakes: [
      "*How many water* → **How much water**: суу саналбайт.",
      "*You should to rest* → **You should rest**: should жана must сөздөрүнөн кийин этиш to бөлүкчөсүз келет.",
      "*an information, two advices* → **some information, some advice**: бул сөздөр саналбайт.",
    ],
    quiz: [
      {
        q: "Канттын көлөмү тууралуу кантип сурайбыз?",
        options: ["How many sugar?", "How much sugar?", "How lot of sugar?"],
        why: "Кант саналбайт, ошондуктан how much; how many — саналуучулар үчүн: how many apples.",
      },
      {
        q: "Кайсы сүйлөм туура?",
        options: [
          "You should to sleep more.",
          "You should sleeping more.",
          "You should sleep more.",
        ],
        why: "Should сөзүнөн кийин этиш to бөлүкчөсүз жана -ing мүчөсүз келет.",
      },
      {
        q: "Mustn't менен don't have to эмнеси менен айырмаланат?",
        options: [
          "mustn't — болбойт, don't have to — милдеттүү эмес",
          "Экөө бирдей",
          "mustn't — милдеттүү эмес, don't have to — болбойт",
        ],
        why: "You mustn't smoke here — тыюу; you don't have to come — келбесеңиз да болот.",
      },
    ],
    layer:
      "Портфолио: биринчи курстун студенти үчүн сергек жашоо жөнүндө 50–90 сөздөн турган эскертме.",
  },

  world: {
    title: "Дүйнөнүн картасы: Казакстан жана англис тилдүү өлкөлөр",
    goal: "Казакстан жана англис тилдүү өлкөлөр жөнүндө айтуу, географиялык аталыштар менен артиклдерди туура колдонуу жана салыштыруу.",
    blocks: [
      {
        title: "Дүйнөнүн картасындагы Казакстан",
        text: "Өлкө тууралуу маалымдама (**fact file**) мындай суроолорго жооп берет: өлкө кайда жайгашкан (**in Central Asia**), борбору (**capital**), калкы (**population**), аянты (**area**), тилдери жана кошуналары (**borders**).\n\nЧоң сандар мындай окулат: *2.7 million* — two point seven million, *20 million* — twenty million. Көңүл буруңуз: англис тилинде бөлчөк бөлүгү чекит менен ажыратылат.",
      },
      {
        title: "Англис тилдүү өлкөлөр",
        text: "Англис тили 50дөн ашык өлкөдө расмий тил болуп саналат. Алардын негизгилери: **the United Kingdom** (England, Scotland, Wales, Northern Ireland), **the USA**, **Canada**, **Australia**, **New Zealand** жана **Ireland**.\n\nУлут баш тамга менен жазылуучу сын атооч: *British, American, Canadian, Australian*; ал эми тили — *English*.",
      },
      {
        title: "Артиклдер жана салыштыруу даражалары",
        text: "Өлкө, шаар, көл жана өзүнчө чоку аталыштары менен артикль коюлбайт: *Kazakhstan, London, Lake Balkhash, Mount Everest*. **The** деңиздер, дарыялар, тоо кыркалары жана United, States, Kingdom сөздөрү бар аталыштар менен коюлат: *the Caspian Sea, the Irtysh, the Alps, the USA*.\n\nКыска сын атоочтор: *big — bigger — the biggest*, узундары: *beautiful — more beautiful — the most beautiful*.",
      },
    ],
    parsons: "Казакстан жөнүндө кыска баяндаманы түзүңүз: үч факт ирети менен.",
    practice: [
      {
        task: "Керектүү жерге the артиклин коюп, кашаадагы сын атоочторду тиешелүү даражага коюңуз.",
        hint: "`the largest`, `bigger`, `colder`; `UK` алдында артикль керек.",
      },
      {
        task: "Чет өлкөлүк студент үчүн Казакстан же башка өлкө жөнүндө маалымдама жазыңыз: 50–90 сөз, capital сөзү жана жок дегенде бир салыштыруу менен.",
        hint: "`than` же `the largest` колдонуңуз.",
      },
    ],
    mistakes: [
      "*the Kazakhstan, the London* → **Kazakhstan, London**: өлкөлөр жана шаарлар менен артикль керек эмес.",
      "Артиклсиз *Caspian Sea, USA* → **the Caspian Sea, the USA**: деңиздер, дарыялар жана «бириккен» аталыштар the менен келет.",
      "*more big, the most large* → **bigger, the largest**: кыска сын атоочторго -er жана -est уланат.",
    ],
    quiz: [
      {
        q: "The артикли кайда керек?",
        options: ["the Kazakhstan", "the Caspian Sea", "the Lake Balkhash"],
        why: "Деңиздер менен the керек; өлкөлөр жана Lake… түрүндөгү аталыштар менен керек эмес.",
      },
      {
        q: "Big сөзүнүн салыштырма даражасы:",
        options: ["more big", "biggest", "bigger"],
        why: "Кыска сын атоочторго -er уланат, ал эми кыска үндүүдөн кийинки үнсүз эки эселенет: big — bigger.",
      },
      {
        q: "«Сидней — Австралиянын эң чоң шаары» кантип айтылат?",
        options: [
          "Sydney is the biggest city in Australia.",
          "Sydney is bigger city of Australia.",
          "Sydney is the most big city in Australia.",
        ],
        why: "Күчөтмө даража — the + -est: the biggest; андан кийин адатта in + орун келет.",
      },
    ],
    layer: "Портфолио: чет өлкөлүк студент үчүн Казакстан жөнүндө маалымдама (fact file).",
  },

  cities: {
    title: "Шаарлар жана көрүнүктүү жерлер: Past Simple, жол суроо",
    goal: "Шаарлар жана саякаттар жөнүндө өткөн чакта айтуу, жол суроо жана жол көрсөтүү.",
    blocks: [
      {
        title: "Жол көрсөткүч",
        text: "Жол көрсөткүчтүн тексти (**guidebook**) эмнени көрүү керек экенин жана эмне үчүн экенин кыскача түшүндүрөт: *Visit…, Walk along…, Don't miss…*\n\nПайдалуу сөздөр: **sights** (көрүнүктүү жерлер), **museum**, **monument**, **square**, **embankment** (жээк), **viewing deck** (көрүү аянтчасы). Мисалда — 1997-жылдан бери борбор болуп келе жаткан Астана.",
      },
      {
        title: "Past Simple: саякат жөнүндө аңгеме",
        text: "Өткөн окуялар Past Simple чагында айтылат. Туура этиштерге **-ed** уланат (*visited, stayed, walked*), туура эмес этиштерди билүү керек: *go — went, see — saw, be — was / were*.\n\nСуроо жана терс форма **did** менен түзүлөт, ал эми этиш баштапкы формасына кайтат: *Did you like it? I didn't like the weather.*",
      },
      {
        title: "Жол суроо",
        text: "Жолду сылык сурашат: *Excuse me, how can I get to…? Is it far?* Буйрук ыңгайындагы сүйлөмдөр менен жооп беришет: **go straight**, **turn left / right**, **take the second street on the left**.\n\nОрун мындай сүрөттөлөт: **next to** (жанында), **opposite** (каршысында), **on your right** (оң жагыңызда).",
      },
    ],
    parsons: "Диалогду түзүңүз: жолоочу дарыканага бара турган жолду түшүндүрөт.",
    practice: [
      {
        task: "Кашаадагы этиштерди Past Simple чагына коюңуз.",
        hint: "Туура эмес этиштер: `went`, `saw`, `were`; терс формасы — `didn't like`.",
      },
      {
        task: "Конок үчүн университеттен шаарыңыздагы сүйүктүү жериңизге чейинки каттамды жазыңыз: 50–90 сөз.",
        hint: "`go straight`, `turn left` же `turn right` колдонуңуз.",
      },
    ],
    mistakes: [
      "*goed, seed, buyed* → **went, saw, bought**: туура эмес этиштерди жаттоо керек.",
      "*Did you went?* → **Did you go?**: did сөзүнөн кийин этиш баштапкы формада болот.",
      "*Turn to left* → **Turn left**: жол көрсөткөндө бул жерде предлог керек эмес.",
    ],
    quiz: [
      {
        q: "Go этишинин Past Simple формасы:",
        options: ["went", "goed", "gone"],
        why: "Go — туура эмес этиш: go — went — gone; gone — үчүнчү форма, ал Present Perfect чагында керек.",
      },
      {
        q: "Жолду кантип сылык сурашат?",
        options: [
          "Where is museum?",
          "Tell me the museum.",
          "Excuse me, how can I get to the museum?",
        ],
        why: "Сылык суроо Excuse me деп башталат, ал эми how can I get to… — кадимки формула.",
      },
      {
        q: "«Сейил бактын каршысында» англисче:",
        options: ["next the park", "opposite the park", "in front the park"],
        why: "Opposite — каршысында; next to жана in front of өз предлогу менен келет: next to the park, in front of the park.",
      },
    ],
    layer:
      "Портфолио: конок үчүн туулган шаарыңыз боюнча каттам — модулдагы кичинекей жол көрсөткүчтүн негизи.",
  },

  traditions: {
    title: "Үрп-адаттар, салттар жана майрамдар: Past Continuous",
    goal: "Казакстандын жана англис тилдүү өлкөлөрдүн майрамдары жөнүндө айтуу, куттуктоо жазуу жана өткөн окуяларды алардын фону менен сүрөттөө.",
    blocks: [
      {
        title: "Нооруз жана Казакстандын майрамдары",
        text: "Майрам жөнүндө аңгеме мындай суроолорго жооп берет: качан (*on 21–23 March*, *on 16 December*), эмнени майрамдашат (**celebrate**), адамдар эмне кылышат (**cook, visit relatives, give presents**) жана эмне каалашат (**wish**).\n\nМисалда — Нооруз: жазгы күн менен түндүн теңелиши, жети азыктан жасалган нооруз көже, аянттардагы боз үйлөр жана концерттер.",
      },
      {
        title: "Англис тилдүү өлкөлөрдүн майрамдары",
        text: "**Christmas** — Улуу Британиянын башкы үй-бүлөлүк майрамы: балаты, открыткалар, белектер. АКШдагы **Thanksgiving** ноябрдын төртүнчү бейшембисинде белгиленет: үндүк жана ашкабак пирогу менен чоң үй-бүлөлүк кечки тамак.\n\nБиздин майрамдар менен салыштырыңыз: эмнеси окшош, эмнеси айырмаланат. Бул оозеки экзамендин көп кездешкен темасы.",
      },
      {
        title: "Past Continuous",
        text: "Past Continuous (**was / were + -ing**) өткөндөгү белгилүү бир учурда созулуп жаткан аракетти сүрөттөйт: *At 8 o'clock we were cooking.*\n\nPast Simple чагы менен бирге ал фонду жана окуяны көрсөтөт: *We were having dinner* (фон) *when my uncle arrived* (окуя). Жардамчы сөздөр: **when** жана **while**.",
      },
    ],
    parsons: "Нооруз менен куттуктоо открыткасын түзүңүз: кайрылуудан колтамгага чейин.",
    practice: [
      {
        task: "Этиштерди Past Continuous же Past Simple чагына коюңуз.",
        hint: "Фон — `were having`, окуя — `arrived`.",
      },
      {
        task: "Үй-бүлөңүздөгү майрам жөнүндө айтып бериңиз: 60–100 сөз, өткөн чакта, when же while менен.",
        hint: "Майрамды атаңыз, мисалы `Nauryz`, жана `while` же `when` колдонуңуз.",
      },
    ],
    mistakes: [
      "*We were have dinner* → **We were having dinner**: Past Continuous чагында этиш -ing менен келет.",
      "Кыска окуя үчүн Past Continuous: *when my uncle was arriving* → **when my uncle arrived**.",
      "Майрамдар, апта күндөрү жана айлар баш тамга менен жазылат: **Nauryz, Christmas, Monday, March**.",
    ],
    quiz: [
      {
        q: "Казакстанда Нооруз качан майрамдалат?",
        options: ["21–23-март", "16-декабрь", "1-январь"],
        why: "Нооруз жазгы күн менен түндүн теңелген күндөрүндө, 21–23-мартта майрамдалат; 16-декабрь — Көз карандысыздык күнү.",
      },
      {
        q: "Туура котормосун тандаңыз: «Таякем келгенде биз кечки тамак ичип жаткан элек».",
        options: [
          "We had dinner when my uncle was arriving.",
          "We were having dinner when my uncle arrived.",
          "We were have dinner when my uncle arrived.",
        ],
        why: "Созулган аракет — Past Continuous (were having), кыска окуя — Past Simple (arrived).",
      },
      {
        q: "Открытка адатта эмне менен бүтөт?",
        options: ["Yours faithfully", "To whom it may concern", "Best wishes"],
        why: "Best wishes — открыткалар жана досторго жазылган каттар үчүн жылуу колтамга; Yours faithfully расмий катты бүтүрөт, ал эми To whom it may concern аны баштайт.",
      },
    ],
    layer:
      "Портфолио: куттуктоо открыткасы жана майрам жөнүндө аңгеме — модулдагы кичинекей жол көрсөткүч үчүн.",
  },

  university: {
    title: "Менин университетим: Present Perfect жана онлайн маек",
    goal: "Университетиңиз жана окууңуз жөнүндө айтуу, Present Perfect аркылуу тажрыйбаны жана жакында болгон окуяларды сүрөттөө, чет өлкөлүк студент менен онлайн маек куруу.",
    blocks: [
      {
        title: "Менин университетим",
        text: "Университет жөнүндө аңгеме: ал кайда (**in the centre of…**), кандай факультеттер бар (**faculties**), эмнени окуйсуз (**I study…**), кандай сабактар (**subjects**) жана сабактардын жадыбалы (**timetable**), кайда окуп, эс алса болот (**library, sports centre, student clubs**).\n\nМисалда — Диастын кийинки семестрде келе турган алмашуу студентине жазган каты.",
      },
      {
        title: "Present Perfect",
        text: "Present Perfect (**have / has + үчүнчү форма**) өткөндү азыркы менен байланыштырат: тажрыйба (*Have you ever…? I've never…*), натыйжа (*I've lost my card*) жана **just, already, yet** сөздөрү менен жакында болгон окуялар.\n\nАякталган убакыт аталса — *in 2023, last week, yesterday* — Past Simple керек: *I went to London in 2023.*",
      },
      {
        title: "«My university» онлайн маеги",
        text: "Типтүү программа университетти чет өлкөлүк студент менен онлайн талкуулоону сунуштайт. Жоопторду «жооп + себеп + мисал» үлгүсү менен даярдаңыз: *Programming, because I like making things that work. I've made a small game in Python.*\n\nКаршы суроолорду да бериңиз — *What about you?* — ошондо маек сурак эмес, сүйлөшүү болуп калат.",
      },
    ],
    parsons: "Диастын чет өлкөлүк студентке жазган катын түзүңүз: саламдашуудан колтамгага чейин.",
    practice: [
      {
        task: "Present Perfect же Past Simple чагын тандап, этиштерди тиешелүү формага коюңуз.",
        hint: "`last week` болсо — Past Simple; `ever`, `already`, `yet` болсо — Present Perfect.",
      },
      {
        task: "Чет өлкөлүк студентке университетиңиз жөнүндө кат жазыңыз: 70–110 сөз, Present Perfect менен.",
        hint: "`I've already…` же `I've joined…` колдонуңуз.",
      },
    ],
    mistakes: [
      "Так убакыт менен Present Perfect: *I have been to London in 2023* → **I went to London in 2023**.",
      "*I have went* → **I have gone** же **I went**: Present Perfect чагында үчүнчү форма керек.",
      "*I study here since September* → **I've studied here since September**: since жана for менен — Present Perfect.",
    ],
    quiz: [
      {
        q: "«Мен эки тестти тапшырып койдум» кантип айтылат?",
        options: [
          "I am already passed two tests.",
          "I've already passed two tests.",
          "I have already pass two tests.",
        ],
        why: "Present Perfect — have + үчүнчү форма, ал эми already алардын ортосунда турат.",
      },
      {
        q: "Кайсы сүйлөм туура?",
        options: [
          "I have been to London in 2023.",
          "I have went to London in 2023.",
          "I went to London in 2023.",
        ],
        why: "Аякталган убакыт аталганда (in 2023) Past Simple керек.",
      },
      {
        q: "«My university» маегинде чет өлкөлүк студенттен эмнени сураса болот?",
        options: [
          "What do you study, and what's your favourite subject?",
          "How much money do your parents earn?",
          "Why is your university worse than ours?",
        ],
        why: "Окуу жана кызыкчылыктар тууралуу суроолор маекти улантат; акча жана «ким начар» деген салыштыруу — ыңгайсыз темалар.",
      },
    ],
    layer:
      "Портфолио: чет өлкөлүк студентке университетиңиз жөнүндө кат жана «My university» онлайн маегинин планы.",
  },

  "future-job": {
    title: "Келечектеги кесип: will, going to, Present Continuous",
    goal: "IT кесиптерин жана аларга керектүү көндүмдөрдү сүрөттөө, пландар жана божомолдор жөнүндө айтуу, келечектеги кесип тууралуу баяндама жасоо.",
    blocks: [
      {
        title: "IT кесиптери",
        text: "Кесипти адамдын эмне кылары аркылуу сүрөттөшөт: *A data analyst collects data and finds patterns.* Пайдалуу сөздөр: **developer**, **data analyst**, **UX designer**, **QA engineer**, **DevOps engineer**.\n\nКөндүмдөр — **skills**: *problem solving, teamwork, communication*. Бул тизмеде англис тили да бар.",
      },
      {
        title: "Келер чак: going to, will, Present Continuous",
        text: "**Going to** — алдын ала чечилген план: *I'm going to become a data analyst.* **Will** — сүйлөп жаткан учурдагы чечим жана божомол: *I'll help you. AI will change many jobs.*\n\n**Present Continuous** — күнү же убактысы белгиленген макулдашуу: *I'm meeting my mentor on Friday.*",
      },
      {
        title: "Келечектеги кесип жөнүндө баяндама",
        text: "Кыска баяндама мындай түзүлөт: ким болосуз → эмне үчүн → бул үчүн эмне керек → пландарыңыз → божомол.\n\nМисалда студент кесипти өз командасы жасап жаткан математика мугалими үчүн агент менен байланыштырат: так мисал жалпы сөздөрдөн көрө ишенимдүү.",
      },
    ],
    parsons:
      "Келечектеги кесип жөнүндө баяндаманы түзүңүз: кириш сөздөн угуучулардын суроолоруна чейин.",
    practice: [
      {
        task: "Этишти келер чактын тиешелүү формасына коюңуз: план, чечим, макулдашуу же божомол.",
        hint: "План — `going to`, чечим жана божомол — `will`, макулдашуу — `I'm meeting`.",
      },
      {
        task: "Келечектеги кесип жөнүндө баяндаманын текстин жазыңыз: 70–120 сөз, going to, will жана because менен.",
        hint: "`Today I'd like to talk about…` деп баштаңыз.",
      },
    ],
    mistakes: [
      "*I will to work* → **I will work**: will сөзүнөн кийин этиш to бөлүкчөсүз келет.",
      "*I going to be* → **I'm going to be**: am, is же are керек.",
      "Эчак чечилген план үчүн will: *Next year I will study databases* → **Next year I'm going to study databases**.",
    ],
    quiz: [
      {
        q: "Сүйлөп жаткан учурдагы чечим: «Мен сага жардам берем!»",
        options: ["I'm going to help you!", "I'll help you!", "I help you!"],
        why: "Will — дал азыр кабыл алынган чечимдер үчүн; going to — алдын ала ойлонулган пландар үчүн.",
      },
      {
        q: "Күнү белгиленген макулдашуу: «Жума күнү менторум менен жолугам».",
        options: [
          "I'm meeting my mentor on Friday.",
          "I will meeting my mentor on Friday.",
          "I meet with my mentor Friday will.",
        ],
        why: "Так убактысы бар макулдашуулар Present Continuous менен берилет.",
      },
      {
        q: "QA engineer эмне кылат?",
        options: [
          "Экрандарды долбоорлойт",
          "Каталарды колдонуучулар тапканга чейин издейт",
          "Серверлерди орнотот",
        ],
        why: "QA — quality assurance, сапатты камсыздоо; экрандарды UX designer долбоорлойт, ал эми серверлерди DevOps engineer орнотот.",
      },
    ],
    layer:
      "Портфолио: келечектеги кесип жөнүндө баяндаманын тексти жана жазуусу — биринчи семестрдин жыйынтыгы.",
  },

  "study-abroad": {
    title: "Билим берүү жана академиялык мобилдүүлүк: шарттуу сүйлөмдөр",
    goal: "Билим берүү системаларын салыштыруу, Болон процесси жана академиялык мобилдүүлүк жөнүндө айтуу, мотивациялык кат жазуу.",
    blocks: [
      {
        title: "Билим берүү системалары",
        text: "Казакстанда мектептен кийин бирдиктүү улуттук тестти (*UNT*) тапшырып, университетке өтүшөт; бакалавриат (**a bachelor's degree**) төрт жылга созулат. Англияда ал үч жыл, Шотландияда төрт жыл алат, ал эми АКШда **college** окуусунун алгачкы жылдарында жалпы курстар көп.\n\nБардык жерде кредиттер (**credits**) бар: алардын аркасында бир университеттен экинчисине которулууга болот.",
      },
      {
        title: "Болон процесси жана мобилдүүлүк",
        text: "Казакстан Болон процессине 2010-жылы кошулган. Ошондуктан студент семестрди чет өлкөдөгү университетте өткөрө алат, ал эми кредиттери мекенинде эсепке алынат — бул **academic mobility**.\n\nАрызга адатта баалардын көчүрмөсү (**transcript**), тил сертификаты жана мотивациялык кат (**motivation letter**) керек.",
      },
      {
        title: "Шарттуу сүйлөмдөр",
        text: "Биринчи түрү — чыныгы шарт: *If I get a grant, I will study in Poland.* **If** сөзүнөн кийин учур чак коюлат, ал эми келер чак башкы бөлүктө гана болот.\n\nЭкинчи түрү — элестетилген абал: *If I studied abroad, I would learn a lot.* Кеңеш: *If I were you, I would apply.*",
      },
    ],
    parsons: "Мотивациялык катты түзүңүз: кайрылуудан колтамгага чейин.",
    practice: [
      {
        task: "Этиштерди биринчи жана экинчи түрдөгү шарттуу сүйлөмдөргө коюңуз.",
        hint: "`if` сөзүнөн кийин `will` болбойт: `If I get…, I will…`; кеңеш — `If I were you`.",
      },
      {
        task: "Алмашуу программасына мотивациялык кат жазыңыз: 90–140 сөз, расмий стилде, кыскартууларсыз.",
        hint: "`Dear` деп баштаңыз, `I am writing to apply` колдонуңуз, `Yours faithfully` деп бүтүрүңүз.",
      },
    ],
    mistakes: [
      "*If I will get a grant* → **If I get a grant**: if сөзүнөн кийин келер чак коюлбайт.",
      "Жазуу тилинде *If I was you* → **If I were you**.",
      "Мотивациялык каттагы оозеки маанай: *Hi! I'm Arman* → **Dear Selection Committee, I am writing to apply…**",
    ],
    quiz: [
      {
        q: "Dear Selection Committee деп башталган катты кантип бүтүрүшөт?",
        options: ["Yours sincerely", "Yours faithfully", "Love"],
        why: "Алуучунун аты белгисиз болсо, британ каты Yours faithfully менен бүтөт; Yours sincerely — аты менен кайрылганда.",
      },
      {
        q: "Кайсы шарттуу сүйлөм туура?",
        options: [
          "If I get a grant, I will go.",
          "If I will get a grant, I will go.",
          "If I would get a grant, I will go.",
        ],
        why: "If бар бөлүктө келер чак коюлбайт: if I get…, I will…",
      },
      {
        q: "Академиялык мобилдүүлүк деген эмне?",
        options: [
          "Окууну бүткөндөн кийин башка шаарга көчүү",
          "Кредиттери өз жогорку окуу жайында эсепке алынган башка университетте окуу",
          "Аралыктан окуу",
        ],
        why: "Жалпы кредит системасынын аркасында чет өлкөдө өткөн семестр өз жогорку окуу жайыңызда эсепке алынат.",
      },
    ],
    layer: "Портфолио: академиялык мобилдүүлүк программасына мотивациялык кат.",
  },

  "money-home": {
    title: "Үй-бүлө, бюджет жана батир ижарасы: модалдык этиштер жана сылык суроолор",
    goal: "Азыркы коомдогу үй-бүлө жана үй-бүлөлүк бюджет жөнүндө айтуу, ижара жарыяларын окуу жана үй ээсине сылык суроо кат жазуу.",
    blocks: [
      {
        title: "Үй-бүлө жана бюджет",
        text: "«Азыркы коомдогу үй-бүлө» темасы — ролдор (*both parents work and share the housework*) жана акча жөнүндө. Бюджет (**budget**) кирешелерден (**income**: стипендия — *a grant*, кошумча иш — *a part-time job*) жана чыгашалардан (**expenses**: *rent, food, transport*) турат.\n\nПайдалуу этиштер: **spend on**, **save**, **afford**.",
      },
      {
        title: "Чет өлкөдө батир ижарасы",
        text: "Жарыяларда (**ads**) өз сөздөрү бар: **to let** — ижарага берилет, **furnished** — эмереги менен, **bills included** — коммуналдык кызматтар баага кирет, **deposit** — күрөө акчасы.\n\nВарианттарды салыштырыңыз: *This flat is cheaper, but that one is closer to the university.*",
      },
      {
        title: "Модалдык этиштер жана сылык суроолор",
        text: "**Have to** — ушундай кылуу керек, **don't have to** — милдеттүү эмес, **can't** жана **mustn't** — болбойт. Тааныш эмес адамдан сылык сурашат: **Could you tell me…?**, **Would it be possible to…?**\n\nКыйыр суроодо сөздөрдүн тартиби ырастоочу сүйлөмдөгүдөй болот: *Could you tell me if the bills are included?*",
      },
    ],
    parsons: "Үй ээсине жазылган суроо катты түзүңүз: кайрылуудан колтамгага чейин.",
    practice: [
      {
        task: "Кашаадагы маанисине жараша have to, don't have to, could же can't коюңуз.",
        hint: "Милдеттүү — `have to`, милдеттүү эмес — `don't have to`, сылык өтүнүч — `Could you`.",
      },
      {
        task: "Үй ээсине суроо кат жазыңыз: 80–130 сөз, расмий стилде, эки сылык суроо менен.",
        hint: "`Dear` деп баштаңыз, `I am writing` жана `Could you tell me` колдонуңуз, `I look forward to hearing from you` деп бүтүрүңүз.",
      },
    ],
    mistakes: [
      "«Милдеттүү эмес» маанисинде *You mustn't buy furniture* → **You don't have to buy furniture**: mustn't — тыюу.",
      "*Could you tell me where is the flat?* → **Could you tell me where the flat is?**: кыйыр суроодо сөз тартиби ырастоочу сүйлөмдөгүдөй.",
      "Тааныш эмес адамга жазылган каттагы орой формалар: *I want…* → **I would like…**, **Could you…?**",
    ],
    quiz: [
      {
        q: "«Эмерек сатып алуунун кереги жок» (милдеттүү эмес):",
        options: [
          "You mustn't buy furniture.",
          "You don't have to buy furniture.",
          "You can't buy furniture.",
        ],
        why: "Don't have to — зарылдык жок; mustn't жана can't — тыюу.",
      },
      {
        q: "Жарыядагы bills included эмнени билдирет?",
        options: [
          "Коммуналдык кызматтар төлөмгө кирет",
          "Эсептерди алдын ала төлөө керек",
          "Эсептер почта аркылуу жөнөтүлөт",
        ],
        why: "Bills — жарык, суу, жылуулук жана интернет эсептери; included — алар ижара баасына буга чейин кирген.",
      },
      {
        q: "Кайсы өтүнүч эң сылык?",
        options: [
          "Tell me the price.",
          "I want to see the flat.",
          "Would it be possible to see the flat on Friday?",
        ],
        why: "Would it be possible… жана Could you… өтүнүчтү жумшартат, ал эми буйрук ыңгайы жана I want орой угулат.",
      },
    ],
    layer: "Портфолио: үй ээсине суроо кат жана студенттин бир айлык жеке бюджети.",
  },

  travel: {
    title: "Саякат жана туризм: пландар, брондоо, буклет",
    goal: "Саякатты пландоо, жашай турган жайды брондоо, жолдогу көйгөйлөрдү чечүү жана Казакстан жөнүндө туристтик буклет жазуу.",
    blocks: [
      {
        title: "Саякатты пландайбыз",
        text: "Саякат пландары жөнүндө **going to** жана Present Continuous менен айтышат (*We're taking the train*). Жадыбал үчүн — Present Simple: *The train leaves at 7.40.* Мүмкүн болгон нерсе үчүн — **might / may**: *We might go horse riding.*\n\nПайдалуу сөздөр: **trip**, **journey**, **guest house**, **book**, **return ticket**.",
      },
      {
        title: "Брондоо жана сапардагы көйгөйлөр",
        text: "Сылык брондошот: *I'd like to book a double room for two nights. Is breakfast included?* Көйгөй жөнүндө токтоо жана так кабарлашат: *The air conditioning doesn't work. My luggage hasn't arrived.*\n\nЖана жардам сурашат: *Could you call a taxi for me, please?*",
      },
      {
        title: "Казакстан жөнүндө буклет",
        text: "Туристтик буклет — этиш менен башталган кыска блоктор: **Discover**, **Visit**, **See**, **Try**, **Don't miss**. Ар бир блок — бир жер жана барууга бир себеп.\n\nМисалда — тоолор, Чарын капчыгайы, Алакөл, бешбармак жана Кожо Ахмед Ясави күмбөзү.",
      },
    ],
    parsons: "Досуңузга Көлсай көлдөрүнө саякат планы жөнүндө катты түзүңүз.",
    practice: [
      {
        task: "Кашаадагы көрсөтмөгө жараша этиштерди келер чактын формасына коюңуз.",
        hint: "Жадыбал — `leaves`, макулдашуу — `are staying`, мүмкүнчүлүк — `might rain`.",
      },
      {
        task: "Туристтер үчүн Казакстан жөнүндө буклеттин текстин жазыңыз: 70–120 сөз, сүйлөмдөр этиш менен башталсын.",
        hint: "`Visit`, `Try` жана `Don't miss` колдонуңуз.",
      },
    ],
    mistakes: [
      "Жадыбал жөнүндө *The train will leave at 7.40* → **The train leaves at 7.40**: жадыбалдар — Present Simple чагында.",
      "*It might to rain* → **It might rain**: might сөзүнөн кийин этиш to бөлүкчөсүз келет.",
      "Буклеттеги узун абзацтар: турист аны көз жүгүртүп окуйт, ошондуктан этиш менен башталган кыска сүйлөмдөр керек.",
    ],
    quiz: [
      {
        q: "Поезддин жадыбалы жөнүндө кантип айтышат?",
        options: [
          "The train leaves at 7.40.",
          "The train will leave at 7.40.",
          "The train is leave at 7.40.",
        ],
        why: "Жадыбалдар үчүн Present Simple колдонулат, сөз келечек жөнүндө болсо да.",
      },
      {
        q: "«Жамгыр жаашы мүмкүн» кантип айтылат?",
        options: ["It must rain.", "It might rain.", "It rains maybe."],
        why: "Might жана may мүмкүнчүлүктү билдирет; must — ишенимди же милдетти.",
      },
      {
        q: "Бөлмөнү кантип брондошот?",
        options: [
          "Give me a room for two nights.",
          "I want room two nights.",
          "I'd like to book a double room for two nights.",
        ],
        why: "I'd like to… — буйрутма берүүнүн жана брондоонун сылык формуласы.",
      },
    ],
    layer: "Портфолио: чет өлкөлүк туристтер үчүн Казакстан жөнүндө буклет.",
  },

  kazakhstan: {
    title: "Казакстан: тарых, символдор жана улуу инсандар, туюк мамиле",
    goal: "Казакстандын тарыхы, символдору, экономикасы жана улуу инсандары жөнүндө айтуу, текстти баяндоо жана туюк мамилени колдонуу.",
    blocks: [
      {
        title: "Тарых жана мамлекет",
        text: "Негизги даталар: көз карандысыздык — 1991-жылдын 16-декабры, Конституция — 1995-жыл, жаңы борбор — 1997-жыл. Мамлекеттик символдор — **the flag**, **the emblem**, **the anthem**.\n\nЭкономика жөнүндө: *Kazakhstan is rich in oil, gas, uranium and grain.*",
      },
      {
        title: "Улуу инсандар",
        text: "Абай — акын, композитор жана ойчул; анын «Кара сөздөрү» (*Words of Edification*) көп тилдерге которулган. Аль-Фараби болжол менен 870-жылы Отрарда туулган, аны Аристотелден кийинки «Экинчи устат» деп аташкан. Курмангазынын «Адай» күүсүн дүйнө жүзүндөгү оркестрлер аткарышат.\n\nЖашаган жылдары мындай жазылат: *Abai Kunanbayev (1845–1904)*.",
      },
      {
        title: "Туюк мамиле",
        text: "Туюк мамиле (**to be + үчүнчү форма**) аракетти ким жасаганы эмес, аракеттин өзү маанилүү болгондо колдонулат: *Nauryz is celebrated in March. The Constitution was adopted in 1995.*\n\nАткаруучу **by** аркылуу аталат: *were written by Abai*.",
      },
    ],
    parsons: "Абай жөнүндө баяндаманы түзүңүз: кириш сөздөн корутундуга чейин.",
    practice: [
      {
        task: "Этиштерди учур же өткөн чактагы туюк мамилеге коюңуз.",
        hint: "`is celebrated`, `was adopted`, `were written by`, `are named after`.",
      },
      {
        task: "Казакстандын улуу инсаны жөнүндө баяндама жазыңыз: 80–130 сөз, was born жана жок дегенде бир туюк мамиле менен.",
        hint: "`was born` жана, мисалы, `is called` же `is named after` колдонуңуз.",
      },
    ],
    mistakes: [
      "*The Constitution adopted in 1995* → **The Constitution was adopted in 1995**: туюк мамиледе to be керек.",
      "*was write* → **was written**: туюк мамиледе этиштин үчүнчү формасы колдонулат.",
      "Тексттен бүтүн сүйлөмдөр менен көчүрүлгөн баяндама: өз сөзүңүз менен жана түп нускадан кыскараак айтып бериңиз.",
    ],
    quiz: [
      {
        q: "«Конституция 1995-жылы кабыл алынган»:",
        options: [
          "The Constitution adopted in 1995.",
          "The Constitution was adopted in 1995.",
          "The Constitution was adopt in 1995.",
        ],
        why: "Туюк мамиле — was / were + үчүнчү форма: was adopted.",
      },
      {
        q: "Аристотелден кийин кимди «Экинчи устат» деп аташкан?",
        options: ["Абайды", "Курмангазыны", "Аль-Фарабини"],
        why: "Аль-Фараби «Биринчи устат» Аристотелдин эмгектерине түшүндүрмө жазып, өзү «Экинчи устат» деген атка ээ болгон.",
      },
      {
        q: "Баяндама (summary) деген эмне?",
        options: [
          "Негизги ойду өз сөзүңүз менен кыскача айтып берүү",
          "Текстти сөзмө-сөз которуу",
          "Жаңы сөздөрдүн тизмеси",
        ],
        why: "Баяндама негизги ойду өз сөзүңүз менен жана түп нускадан кыскараак берет.",
      },
    ],
    layer:
      "Портфолио: Казакстандын улуу инсаны жөнүндө баяндама жана сөз сүйлөө — модулдун буклети үчүн.",
  },

  science: {
    title: "Илим, технология жана экология: аныктоочтук багыныңкы сүйлөмдөр, аннотация",
    goal: "Энергия жана экология тууралуу илимий-популярдуу тексттерди окуу, ойлорду байланыштыруучу сөздөр менен туташтыруу жана макалага аннотация жазуу.",
    blocks: [
      {
        title: "Илим, технология жана экология",
        text: "B2 деңгээлиндеги «Адам жана жаратылыш» темасы — энергия, климат жана инновациялар жөнүндө. Негизги сөздөр: **renewable energy**, **wind farm**, **solar park**, **emissions**, **storage**, **innovation**.\n\nМисалда — Казакстандын жашыл энергетикасы жана «Future Energy» ЭКСПО-2017 тууралуу илимий-популярдуу макала.",
      },
      {
        title: "Аныктоочтук багыныңкы сүйлөмдөр жана байланыштыруучулар",
        text: "**Who** — адамдар жөнүндө, **which** — буюмдар жөнүндө, **where** — орун жөнүндө: *A wind farm is a place where turbines produce electricity.*\n\nБайланыштыруучу сөздөр текстти ырааттуу кылат: ой кошуу — **in addition**, каршы коюу — **however**, корутунду чыгаруу — **therefore, as a result**.",
      },
      {
        title: "Макалага аннотация",
        text: "Аннотация (**abstract**) — 60–100 сөз: тема (*The article discusses…*), автордун негизги ою (*The author explains…*), корутунду (*The author concludes…*) жана сиздин баа (*In my opinion…*).\n\nӨз сөзүңүз менен жана учур чакта жазыңыз.",
      },
    ],
    parsons:
      "Мугалим үчүн агент жөнүндө макаланын аннотациясын түзүңүз: темадан корутундуга чейин.",
    practice: [
      {
        task: "who же where жана ылайыктуу байланыштыруучу сөздөрдү коюңуз.",
        hint: "Адамдар жөнүндө — `who`, орун жөнүндө — `where`; каршы коюу — `However`, натыйжа — `As a result`.",
      },
      {
        task: "Илимий-популярдуу макалага аннотация жазыңыз: 60–100 сөз, байланыштыруучу сөз жана өз бааңыз менен.",
        hint: "`The article…`, `The author…`, `However` жана `In my opinion` колдонуңуз.",
      },
    ],
    mistakes: [
      "*An engineer which designs* → **An engineer who designs**: who — адамдар жөнүндө, which — буюмдар жөнүндө.",
      "*However it depends* → **However, it depends**: сүйлөмдүн башындагы however сөзүнөн кийин үтүр коюлат.",
      "Бардык майда-чүйдөсүн айтып берген аннотация: анда тема, негизги ой, корутунду жана сиздин баа гана болот.",
    ],
    quiz: [
      {
        q: "Адамдар үчүн кайсы ат атооч колдонулат?",
        options: ["who", "which", "where"],
        why: "Who — адамдар жөнүндө, which — буюмдар жөнүндө, where — орун жөнүндө.",
      },
      {
        q: "Кайсы сөз каршы коюуну киргизет?",
        options: ["Therefore", "In addition", "However"],
        why: "However «бирок» дегенди билдирет; therefore корутундуну киргизет, in addition ой кошот.",
      },
      {
        q: "Аннотацияда эмне БОЛБОШУ керек?",
        options: ["Макаланын темасы", "Тексттен узун цитаталар", "Автордун негизги корутундусу"],
        why: "Аннотация теманы, ойду, корутундуну жана бааны өз сөзүңүз менен берет; узун цитаталар анда ашыкча.",
      },
    ],
    layer: "Портфолио: технология же экология жөнүндө илимий-популярдуу макалага аннотация.",
  },

  media: {
    title: "Жаңылыктар, ЖМК жана жарнама: кыйыр сөз, «макулмун жана каршымын» эссеси",
    goal: "Жаңылыктарды окуу, фактыны пикирден ажыратуу, жарнаманын ыкмаларын байкоо, башка бирөөнүн сөзүн жеткирүү жана «макулмун жана каршымын» эссесин жазуу.",
    blocks: [
      {
        title: "Жаңылыктар",
        text: "Жаңылык кабары (**news story**) биринчи абзацта (**lead**) ким, эмне, кайда, качан жана эмне үчүн деген суроолорго жооп берет. Аталышы кыска жана артиклсиз болот: *STUDENTS BUILD AI HELPER FOR TEACHERS*.\n\nМисалда — агенттин сыноосу тууралуу жаңылык: 12 мугалим, 43 мүнөттүн ордуна 26 мүнөт.",
      },
      {
        title: "Фактылар, пикирлер жана жарнама",
        text: "Фактыны текшерүүгө болот (*The pilot lasted four weeks*), пикирди — жок (*This is the best app*). Жарнама бизге ыкмалар аркылуу таасир этет: булагы жок сандар (*9 out of 10…*), «баары колдонуп жатат» (**bandwagon**), «бүгүн гана» (**fear of missing out**).\n\nЖМКны окуп жатканда өзүңүздөн сураңыз: бул кайдан белгилүү?",
      },
      {
        title: "Кыйыр сөз",
        text: "Бирөөнүн сөзүн жеткиргенде чак бир тепкич артка жылат: *is → was*, *will → would*, *finds → found*: *The teacher said that it found the error.*\n\nСуроо **if / whether** аркылуу жана ырастоочу сүйлөмдөгүдөй сөз тартиби менен жеткирилет: *She asked if it worked offline.*",
      },
    ],
    parsons:
      "Социалдык тармактар жаңылык булагы катары деген темадагы «макулмун жана каршымын» эссесин түзүңүз.",
    practice: [
      {
        task: "Сөздөрдү кыйыр сөз менен жеткириңиз.",
        hint: "Чактардын жылышы: `was`, `would`; суроо — `asked if`.",
      },
      {
        task: "«Социалдык тармактар — жакшы жаңылык булагыбы?» темасына «макулмун жана каршымын» эссесин жазыңыз: 100–160 сөз, кыскартууларсыз.",
        hint: "`On the one hand`, `On the other hand` жана `In conclusion` колдонуңуз.",
      },
    ],
    mistakes: [
      "*She asked does it work* → **She asked if it worked**: кыйыр суроодо do / does болбойт, сөз тартиби ырастоочу сүйлөмдөгүдөй.",
      "«Макулмун жана каршымын» эссесинде «макул» деген далилдер гана: эки тарап тең жана салмактуу корутунду керек.",
      "Эсседеги кыскартуулар: *don't, can't* → **do not, cannot**: эссе бейтарап стилде жазылат.",
    ],
    quiz: [
      {
        q: "Булардын кайсынысы факт эмес, пикир?",
        options: [
          "The pilot lasted four weeks.",
          "This is the best app for teachers.",
          "12 teachers took part in the pilot.",
        ],
        why: "«Эң жакшы» — баа, аны текшерүүгө болбойт; сыноонун узактыгын жана мугалимдердин санын текшерүүгө болот.",
      },
      {
        q: "Студенттер: «We will test it in May» дешти. Муну кантип жеткиребиз?",
        options: [
          "The students said they would test it in May.",
          "The students said they tests it in May.",
          "The students said that we would tested it in May.",
        ],
        why: "Кыйыр сөздө will would формасына өтөт, ал эми we they болуп калат.",
      },
      {
        q: "«Макулмун жана каршымын» эссеси эмне менен бүтөт?",
        options: [
          "Жаңы далил менен",
          "Түшүндүрмөсүз цитата менен",
          "Эки тарапты тең салмактаган корутунду менен",
        ],
        why: "Корутунду (In conclusion…) макул жана каршы далилдерди жыйынтыктайт; анда жаңы далилдер болбойт.",
      },
    ],
    layer: "Портфолио: медиа жөнүндө «макулмун жана каршымын» эссеси.",
  },

  "job-market": {
    title: "Кесип жана эмгек рыногу: резюме, коштомо кат, аңгемелешүү",
    goal: "Резюме жана коштомо кат жазуу, аңгемелешүүнүн суроолоруна жооп берүү жана герундий менен инфинитивди туура тандоо.",
    blocks: [
      {
        title: "Компетенциялар жана резюме",
        text: "Иш берүүчүлөр **hard skills** (Python, SQL) гана эмес, **soft skills** да издешет: *communication, teamwork, problem solving*. Эл аралык компания үчүн резюме (**CV**) бир беттен турат: профиль, натыйжалары сандар менен берилген тажрыйба, билим, көндүмдөр.\n\nАнда сүрөт, жаш жана үй-бүлөлүк абал көрсөтүлбөйт.",
      },
      {
        title: "Коштомо кат",
        text: "Коштомо кат (**cover letter**) үч суроого жооп берет: кайсы кызмат ордуна талапкерсиз (*I am writing to apply for…*), эмне үчүн ылайык келесиз (тажрыйба жана мисал) жана андан ары эмне болот (*I look forward to hearing from you*).\n\nАты менен кайрылган кат — **Dear Ms Akhmetova** — **Yours sincerely** менен бүтөт.",
      },
      {
        title: "Аңгемелешүү: герундий жана инфинитив",
        text: "**Enjoy, finish, avoid, be good at, be interested in** сөздөрүнөн кийин герундий (-ing) келет: *I enjoy working with data.* **Want, decide, hope, plan, would like** сөздөрүнөн кийин to менен инфинитив келет: *I want to become a data analyst.*\n\nАңгемелешүүнүн суроолоруна STAR үлгүсү менен жооп бериңиз: абал, милдет, аракет, натыйжа.",
      },
    ],
    parsons: "«Tell me about yourself» суроосуна жоопту түзүңүз: азыркыдан пландарга чейин.",
    practice: [
      {
        task: "Этиштерди герундий же инфинитив формасына коюңуз.",
        hint: "`enjoy working`, `want to become`, `good at explaining`, `decided to test`.",
      },
      {
        task: "Стажировкага коштомо кат жазыңыз: 90–140 сөз, расмий стилде, долбооруңуздун натыйжасы менен.",
        hint: "`Dear` деп баштаңыз, `I am writing to apply` жана `I enjoy` колдонуңуз, `Yours sincerely` деп бүтүрүңүз.",
      },
    ],
    mistakes: [
      "*I enjoy to work* → **I enjoy working**, бирок **I want to work**: форманы биринчи этиш аныктайт.",
      "Резюмеде натыйжанын ордуна милдеттер: *Was responsible for testing* → **Cut checking time from 43 to 26 minutes**.",
      "Бардык бош орундарга бир эле коштомо кат: компанияны жана кызмат ордун атап, эмне үчүн дал сиз экениңизди түшүндүрүңүз.",
    ],
    quiz: [
      {
        q: "Кайсы вариант туура?",
        options: [
          "I enjoy to work with data.",
          "I enjoy working with data.",
          "I enjoy work with data.",
        ],
        why: "Enjoy сөзүнөн кийин герундий келет: enjoy working.",
      },
      {
        q: "Алсыз жактар тууралуу суроого кантип жооп берген оң?",
        options: [
          "Алсыз жактарым жок деп айтуу",
          "Бардык кемчиликтерди тизмелеп чыгуу",
          "Чыныгы алсыздыкты атап, анын үстүндө кантип иштеп жатканыңызды айтуу",
        ],
        why: "Иш берүүчү чынчылдыкты жана өсүү жөндөмүн текшерет; «алар жок» деген жооп ишенимсиз угулат.",
      },
      {
        q: "Эл аралык компания үчүн резюмеде адатта эмне КӨРСӨТҮЛБӨЙТ?",
        options: [
          "Көндүмдөр жана англис тилинин деңгээли",
          "Сүрөт, жаш жана үй-бүлөлүк абал",
          "Натыйжалары сандар менен берилген долбоорлор",
        ],
        why: "Бул маалыматтардын ишке тиешеси жок жана басмырлоого алып келиши мүмкүн, ошондуктан аларды жазышпайт.",
      },
    ],
    layer:
      "B1 деңгээлиндеги портфолио: резюме, коштомо кат жана сыноо аңгемелешүүсүнүн жазуусу — курстун жыйынтыгы.",
  },

  guide: {
    title: "Долбоор: чет өлкөлүк коноктор үчүн англисче жол көрсөткүч",
    goal: "Портфолионун жазууларынан чет өлкөлүк студенттер же аймактын коноктору үчүн жол көрсөткүч түзүү — текст жана суроолорго жооптору бар баяндама.",
    blocks: [
      {
        title: "Портфолиодон жасалган жол көрсөткүч",
        text: "Эки семестрдин ичинде портфолиодо сиз, шаарыңыз, университетиңиз, майрамдар жана Казакстан жөнүндө тексттер чогулду. Долбоор аларды чет өлкөлүк конок үчүн жол көрсөткүчкө бириктирет. Темасы тандалган тармакка жараша болот: мисалы, студенттер үчүн жол көрсөткүч (*edu*) же ишканага экскурсия (*industry*).\n\nЖол көрсөткүчтүн ар бир бөлүмү коноктун чыныгы суроосуна жооп берет.",
      },
      {
        title: "Баяндама",
        text: "Баяндама план боюнча түзүлөт: саламдашуу → план (**First…, Then…, Finally…**) → байланыштыруучулары бар бөлүмдөр (**Let's move on to…**) → корутунду (**To sum up…**) → суроолор.\n\nТекстти барактан окубай, таяныч сөздөр боюнча сүйлөңүз.",
      },
      {
        title: "Текшерүү жана өз ара рецензия",
        text: "Тапшыраардан мурун текшерүү тизмеси боюнча өтүп, курсташыңыз менен текст алмашыңыз (**peer review**): ал конокко түшүнүксүз боло турган жерлерди белгилейт.\n\nБул кадамда ЖИ жардамчы катары уруксат берилет — AIAS шкаласынын 3-деңгээли: ал оңдоолорду сунуштай алат, бирок текст жана баяндама сиздики, ал эми ЖИни колдонуу тууралуу арызда анын эмне кылганын көрсөтөсүз.",
      },
    ],
    parsons: "Жол көрсөткүч жөнүндө баяндаманын кириш сөзүн жана планын түзүңүз.",
    practice: [
      {
        task: "Шаарыңыз жөнүндө жол көрсөткүчтүн кириш бөлүмүн жазыңыз: 80–130 сөз.",
        hint: "`Welcome to…` деп баштаңыз жана `you can` колдонуңуз.",
      },
      {
        task: "Жол көрсөткүч жөнүндө баяндаманын текстин жазыңыз: 100–150 сөз, планы жана корутундусу менен.",
        hint: "`First`, `Finally` жана `To sum up` колдонуңуз.",
      },
    ],
    mistakes: [
      "Портфолионун бардык жазууларынан катары менен түзүлгөн жол көрсөткүч: конокко кереги калсын, кайталоолорду алып салыңыз.",
      "Баяндаманы барактан окуу: алдыңызда план жана таяныч сөздөр гана болсун.",
      "Текшерилбеген фактылар жана сандар: ар бир датаны жана санды расмий булак менен салыштырыңыз.",
    ],
    quiz: [
      {
        q: "Залдан берилген суроону кантип сылык кайра сурашат?",
        options: ["What?", "Could you repeat the question, please?", "Speak louder!"],
        why: "Could you…, please? — сылык өтүнүч; What? орой угулат.",
      },
      {
        q: "Курсташыңыз жол көрсөткүчүңүздү тапшырганга чейин эмне үчүн окушу керек?",
        options: [
          "Конокко түшүнүксүз боло турган жерлерди табуу үчүн",
          "Текстти сиздин ордуңузга кайра жазуу үчүн",
          "Бул баа үчүн гана керек",
        ],
        why: "Өз ара рецензия текстти окурмандын көзү менен көрсөтөт: автор өз кемчиликтерин байкабайт.",
      },
      {
        q: "Кайсы сөз айкашы баяндаманы кийинки бөлүккө өткөрөт?",
        options: ["To sum up…", "Good afternoon!", "Let's move on to…"],
        why: "Let's move on to… баяндаманын бөлүктөрүн байланыштырат, ал эми To sum up… корутундуну баштайт.",
      },
    ],
    layer:
      "Продукт: чет өлкөлүк коноктор үчүн англисче жол көрсөткүч — текст жана баяндаманын жазуусу, тил портфолиосунун башкы иши.",
  },
};
