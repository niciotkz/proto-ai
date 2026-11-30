// "Chet tili (ingliz tili)" darslari (umumiy ingliz tili, 1–2-semestrlar), oʻzbekcha matn (lotin
// yozuvi: oʻ va gʻ — U+02BB, tutuq belgisi — U+02BC). Asl matn: ../eng-english.ts; material:
// ../eng-english-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const englishText: EngLessonTexts = {
  family: {
    title: "Men va oilam: anketa, tashqi koʻrinish, xarakter",
    goal: "Anketa toʻldirish, oʻzingiz haqingizda gapirish va oila aʼzolarini tasvirlash: tashqi koʻrinishi, xarakteri, nima bilan shugʻullanishi.",
    blocks: [
      {
        title: "Anketa va oʻzingiz haqingizda hikoya",
        text: "Universitetdagi dastlabki kunlarda anketalar toʻldirasiz va odamlar bilan tanishasiz. Anketa maydonlari: **first name** (ism), **surname** (familiya), **date of birth**, **city**, **email**. Oʻzingiz haqingizdagi hikoya reja asosida tuziladi: ism va yosh → qayerdan ekansiz → qayerda oʻqiysiz → oila → qiziqishlar.\n\nMisolda talaba Aygerimning anketasi va «About me» matni berilgan. Talaffuzni eshitish uchun «Tinglash» tugmasini bosing.",
      },
      {
        title: "Oila: tashqi koʻrinish va xarakter",
        text: "Oila aʼzolari: **parents**, **brother**, **sister**, **grandparents**. Tashqi koʻrinish **to be** va **have got** orqali tasvirlanadi: *He's tall. She has got dark hair.* Xarakter sifatlar bilan: **kind**, **patient**, **funny**, **hard-working**, **organised**.\n\nSifatlar bir nechta boʻlsa, tartib shunday: baho → oʻlcham → yosh → rang: *lovely long dark hair*.",
      },
      {
        title: "Grammatika: to be, Present Simple, have got",
        text: "**To be** (am / is / are) kimligingiz va qandayligingizni aytadi: *I'm a student. She is kind.* **Present Simple** — faktlar va odatlar: *I live in Pavlodar, she lives in Astana*. Uchinchi shaxsda feʼlga **-s** qoʻshiladi, soʻroq va inkor esa **does / doesn't** bilan tuziladi: *Does he work? He doesn't work.*\n\n**Have got** kimda nima borligini aytadi: *I've got a sister. She's got blue eyes.*",
      },
    ],
    parsons:
      "Timurning oʻzi haqidagi hikoyasini tuzing: salomlashishdan suhbatdoshga beriladigan savolgacha.",
    practice: [
      {
        task: "`___` boʻsh joylarini to be, Present Simple va have got shakllari bilan toʻldiring.",
        hint: "Uchinchi shaxsda: `works`, `has got`, savol esa `Does` bilan.",
      },
      {
        task: "Oʻzingiz va oilangiz haqida 50–90 soʻz yozing: ismingiz, yoshingiz, qayerdan ekansiz, qayerda oʻqiysiz, oilangizda kimlar bor.",
        hint: "`My name is…` bilan boshlang va `family` soʻzini unutmang.",
      },
    ],
    mistakes: [
      "Uchinchi shaxsdagi -s ni tushirib qoldirish: *He live in Astana* → **He lives in Astana**.",
      "Asosiy feʼl oldidan am qoʻyish: *I am live in Pavlodar* → **I live in Pavlodar**.",
      "have got shakllarini adashtirish: *She have got a brother* → **She has got a brother**.",
    ],
    quiz: [
      {
        q: "Qaysi biri toʻgʻri: «She ___ two brothers»?",
        options: ["have got", "has got", "is having"],
        why: "Uchinchi shaxs birlikda — has got: she has got, he has got.",
      },
      {
        q: "Qaysi savol toʻgʻri tuzilgan?",
        options: ["Do he live in Astana?", "Does he lives in Astana?", "Does he live in Astana?"],
        why: "Uchinchi shaxsning -s qoʻshimchasi does tarkibida, shuning uchun undan keyingi feʼl boshlangʻich shaklda boʻladi: live.",
      },
      {
        q: "Surname maydoniga nima yoziladi?",
        options: ["Familiya", "Ism", "Otasining ismi"],
        why: "Surname, yaʼni family name, — familiya; ism esa first name.",
      },
    ],
    layer:
      "Portfolio: anketa va 50–90 soʻzli «About me» matni — A2 darajadagi til portfoliosining birinchi yozuvi.",
  },

  home: {
    title: "Uy va kun tartibi: there is / there are, Present Continuous",
    goal: "Oʻz uyingizni tasvirlash, odatiy kun va ayni paytda nima boʻlayotgani haqida gapirish hamda bu haqda doʻstingizga xat yozish.",
    blocks: [
      {
        title: "Mening uyim",
        text: "Uy-joy **there is / there are** («bor, joylashgan») birikmasi bilan tasvirlanadi: *There is a small kitchen. There are three rooms.* Inkor shakli — **there isn't / there aren't**, soʻroq — **Is there…? Are there…?**\n\nFoydali soʻzlar: **flat** (kvartira), **floor** (qavat), **living room**, **bedroom**, **hostel** (yotoqxona). Misolda Astanadagi kvartira tasvirlangan.",
      },
      {
        title: "Kun tartibi",
        text: "Odatlar haqida Present Simple va takrorlanish ravishlari bilan gapiriladi: **always** → **usually** → **often** → **sometimes** → **never**. Ravish asosiy feʼldan oldin, lekin to be dan keyin turadi: *I usually get up at 7. I'm never late.*\n\nVaqt va kunlar: *at 9*, *on weekdays*, *at the weekend* — britancha variant; AQShda *on the weekend* deyishadi.",
      },
      {
        title: "Avlodlar: Present Simple va Present Continuous",
        text: "Present Simple — odatda boʻladigan narsa: *My grandmother usually cooks lunch.* Present Continuous (**am / is / are + -ing**) — ayni paytda boʻlayotgan narsa: *Right now she is teaching my sister a song.*\n\nYordamchi soʻzlar: **usually, every day** va **now, right now, at the moment**. Misolda bir oilaning uch avlodi: ular odatda nima qilishi va hozir nima qilayotgani.",
      },
    ],
    parsons: "Aliyaning yangi uyi haqida doʻstiga yozgan xatini tuzing: salomlashishdan imzogacha.",
    practice: [
      {
        task: "Boʻsh joylarni toʻldiring: there is / there are, oʻz oʻrnidagi takrorlanish ravishi va Present Continuous.",
        hint: "Ravish feʼldan oldin: `I usually get up`; hozir — `is doing`.",
      },
      {
        task: "Doʻstingizga uyingiz va odatiy kuningiz haqida xat yozing: 60–100 soʻz, salomlashish va imzo bilan.",
        hint: "`Hi` bilan boshlang, `there are` va `usually` ni ishlating, `Write soon` bilan tugating.",
      },
    ],
    mistakes: [
      "*There is two rooms* → **There are two rooms**: koʻplik bilan — there are.",
      "*I am usually get up at 7* → **I usually get up at 7**: Present Simple da am kerak emas.",
      "Odatlar uchun Present Continuous: *I am getting up at 7 every day* → **I get up at 7 every day**.",
    ],
    quiz: [
      {
        q: "«Xonada ikkita stol bor» qanday aytiladi?",
        options: [
          "There is two desks in the room.",
          "There are two desks in the room.",
          "It has two desks in the room.",
        ],
        why: "Koʻplik bilan — there are; there is — bitta narsa bilan.",
      },
      {
        q: "Takrorlanish ravishi qayerda turadi?",
        options: [
          "Asosiy feʼldan oldin: I usually get up at 7.",
          "Faqat oxirida: I get up at 7 usually.",
          "Egadan oldin, am bilan birga: Usually I am get up at 7.",
        ],
        why: "Takrorlanish ravishi asosiy feʼldan oldin, to be bilan esa undan keyin qoʻyiladi: I'm never late.",
      },
      {
        q: "Qaysi zamon kerak: «Hozir buvim tushlik ___ (cook)»?",
        options: ["cooks", "cooked", "is cooking"],
        why: "Harakat nutq paytida boʻlyapti, shuning uchun Present Continuous kerak: is cooking.",
      },
    ],
    layer: "Portfolio: doʻstga uyingiz va kun tartibingiz haqida 60–100 soʻzli xat.",
  },

  health: {
    title: "Salomatlik, sport va ovqatlanish: much / many, should / must",
    goal: "Sogʻlom turmush tarzi, ovqat va sport haqida gapirish, shifokorga nima ogʻriyotganini tushuntirish va maslahat berish.",
    blocks: [
      {
        title: "Sogʻlom turmush tarzi",
        text: "Salomatlik mavzusi — odatlar haqida: uyqu (**sleep**), harakat (**exercise**, **go to the gym**, **play volleyball**), ovqatlanish (**healthy food**, **breakfast**, **sugary drinks**) va dam olish (**take a break**).\n\nMisolda sogʻlom talabaning beshta odati berilgan. Buyruq gaplarga eʼtibor bering: *Sleep…, Eat…, Don't study all night.*",
      },
      {
        title: "Sanaladigan va sanalmaydigan otlar",
        text: "Sanaladigan otlarning koʻplik shakli bor (*an apple — apples*), ular bilan **many** ishlatiladi. Sanalmaydiganlarda koʻplik yoʻq: *water, bread, sugar, advice, information*, ular bilan **much** aytiladi.\n\n**Some** — darak gapda, **any** — soʻroq va inkor gapda, **a lot of** esa ikkalasiga ham mos: *a lot of fruit, a lot of vegetables*.",
      },
      {
        title: "Shifokorda: should va must",
        text: "Maslahat — **should / shouldn't**: *You should stay in bed.* Qatʼiy qoida yoki taqiq — **must / mustn't**: *You mustn't go to classes for two days.* **Don't have to** esa «shart emas» degani.\n\nShikoyatlar: *I've got a headache, a sore throat, a temperature, a cough.* Shifokor soʻraydi: *What's the matter?*",
      },
    ],
    parsons: "Shifokordagi dialogni tuzing: shifokorning savolidan xayrlashuvgacha.",
    practice: [
      {
        task: "much, many, any yoki should ni qoʻying.",
        hint: "Suv va sut sanalmaydi, soatlar sanaladi: `How much`, `How many`.",
      },
      {
        task: "Birinchi kurs talabasiga sogʻlom turmush tarzi haqida maslahatlar yozing: 50–90 soʻz, kamida bitta maslahat should bilan.",
        hint: "`you should` va `you shouldn't` ni ishlating; ulardan keyin feʼl `to` siz keladi.",
      },
    ],
    mistakes: [
      "*How many water* → **How much water**: suv sanalmaydi.",
      "*You should to rest* → **You should rest**: should va must dan keyin feʼl to siz keladi.",
      "*an information, two advices* → **some information, some advice**: bu soʻzlar sanalmaydi.",
    ],
    quiz: [
      {
        q: "Shakar miqdori haqida qanday soʻraladi?",
        options: ["How many sugar?", "How much sugar?", "How lot of sugar?"],
        why: "Shakar sanalmaydi, shuning uchun how much; how many — sanaladiganlar uchun: how many apples.",
      },
      {
        q: "Qaysi gap toʻgʻri?",
        options: [
          "You should to sleep more.",
          "You should sleeping more.",
          "You should sleep more.",
        ],
        why: "Should dan keyin feʼl to siz va -ing siz keladi.",
      },
      {
        q: "Mustn't va don't have to ning farqi nimada?",
        options: [
          "mustn't — mumkin emas, don't have to — shart emas",
          "Ikkalasi bir xil",
          "mustn't — shart emas, don't have to — mumkin emas",
        ],
        why: "You mustn't smoke here — taqiq; you don't have to come — kelmasangiz ham boʻladi.",
      },
    ],
    layer:
      "Portfolio: birinchi kurs talabasi uchun sogʻlom turmush tarzi haqida 50–90 soʻzli eslatma.",
  },

  world: {
    title: "Dunyo xaritasi: Qozogʻiston va ingliz tilida soʻzlashuvchi mamlakatlar",
    goal: "Qozogʻiston va ingliz tilida soʻzlashuvchi mamlakatlar haqida gapirish, geografik nomlar bilan artikllarni toʻgʻri qoʻllash va solishtirish.",
    blocks: [
      {
        title: "Dunyo xaritasida Qozogʻiston",
        text: "Mamlakat haqidagi maʼlumotnoma (**fact file**) quyidagi savollarga javob beradi: mamlakat qayerda (**in Central Asia**), poytaxti (**capital**), aholisi (**population**), maydoni (**area**), tillari va qoʻshnilari (**borders**).\n\nKatta sonlar shunday oʻqiladi: *2.7 million* — two point seven million, *20 million* — twenty million. Eʼtibor bering: ingliz tilida kasr qismi nuqta bilan ajratiladi.",
      },
      {
        title: "Ingliz tilida soʻzlashuvchi mamlakatlar",
        text: "Ingliz tili 50 dan ortiq mamlakatda rasmiy til hisoblanadi. Ularning asosiylari: **the United Kingdom** (England, Scotland, Wales, Northern Ireland), **the USA**, **Canada**, **Australia**, **New Zealand** va **Ireland**.\n\nMillat bosh harf bilan yoziladigan sifat: *British, American, Canadian, Australian*; til esa — *English*.",
      },
      {
        title: "Artikllar va sifat darajalari",
        text: "Mamlakat, shahar, koʻl va alohida choʻqqi nomlari bilan artikl qoʻyilmaydi: *Kazakhstan, London, Lake Balkhash, Mount Everest*. **The** dengizlar, daryolar, togʻ tizmalari va United, States, Kingdom soʻzlari bor nomlar bilan qoʻyiladi: *the Caspian Sea, the Irtysh, the Alps, the USA*.\n\nQisqa sifatlar: *big — bigger — the biggest*, uzunlari: *beautiful — more beautiful — the most beautiful*.",
      },
    ],
    parsons: "Qozogʻiston haqida qisqa nutqni tuzing: uchta fakt tartib bilan.",
    practice: [
      {
        task: "Kerakli joyga the artiklini qoʻying va qavs ichidagi sifatlarni kerakli darajaga qoʻying.",
        hint: "`the largest`, `bigger`, `colder`; `UK` oldidan artikl kerak.",
      },
      {
        task: "Chet ellik talaba uchun Qozogʻiston yoki boshqa mamlakat haqida maʼlumotnoma yozing: 50–90 soʻz, capital soʻzi va kamida bitta solishtirish bilan.",
        hint: "`than` yoki `the largest` ni ishlating.",
      },
    ],
    mistakes: [
      "*the Kazakhstan, the London* → **Kazakhstan, London**: mamlakat va shaharlar bilan artikl kerak emas.",
      "Artiklsiz *Caspian Sea, USA* → **the Caspian Sea, the USA**: dengizlar, daryolar va «birlashgan» nomlar the bilan keladi.",
      "*more big, the most large* → **bigger, the largest**: qisqa sifatlarga -er va -est qoʻshiladi.",
    ],
    quiz: [
      {
        q: "The artikli qayerda kerak?",
        options: ["the Kazakhstan", "the Caspian Sea", "the Lake Balkhash"],
        why: "Dengizlar bilan the kerak; mamlakatlar va Lake… koʻrinishidagi nomlar bilan kerak emas.",
      },
      {
        q: "Big soʻzining qiyosiy darajasi:",
        options: ["more big", "biggest", "bigger"],
        why: "Qisqa sifatlarga -er qoʻshiladi, qisqa unlidan keyingi undosh esa ikkilanadi: big — bigger.",
      },
      {
        q: "«Sidney — Avstraliyaning eng katta shahri» qanday aytiladi?",
        options: [
          "Sydney is the biggest city in Australia.",
          "Sydney is bigger city of Australia.",
          "Sydney is the most big city in Australia.",
        ],
        why: "Orttirma daraja — the + -est: the biggest; undan keyin odatda in + joy keladi.",
      },
    ],
    layer: "Portfolio: chet ellik talaba uchun Qozogʻiston haqida maʼlumotnoma (fact file).",
  },

  cities: {
    title: "Shaharlar va diqqatga sazovor joylar: Past Simple, yoʻl soʻrash",
    goal: "Shaharlar va safarlar haqida oʻtgan zamonda gapirish, yoʻl soʻrash va yoʻl koʻrsatish.",
    blocks: [
      {
        title: "Yoʻlboshlovchi",
        text: "Yoʻlboshlovchi matni (**guidebook**) nimani koʻrish kerakligini va nima uchunligini qisqa tushuntiradi: *Visit…, Walk along…, Don't miss…*\n\nFoydali soʻzlar: **sights** (diqqatga sazovor joylar), **museum**, **monument**, **square**, **embankment** (sohil boʻyi), **viewing deck** (tomosha maydonchasi). Misolda 1997-yildan beri poytaxt boʻlgan Astana.",
      },
      {
        title: "Past Simple: safar haqida hikoya",
        text: "Oʻtgan voqealar Past Simple da hikoya qilinadi. Toʻgʻri feʼllarga **-ed** qoʻshiladi (*visited, stayed, walked*), notoʻgʻri feʼllarni bilish kerak: *go — went, see — saw, be — was / were*.\n\nSoʻroq va inkor **did** bilan tuziladi, feʼl esa boshlangʻich shaklga qaytadi: *Did you like it? I didn't like the weather.*",
      },
      {
        title: "Yoʻl soʻrash",
        text: "Yoʻl xushmuomalalik bilan soʻraladi: *Excuse me, how can I get to…? Is it far?* Javob buyruq gaplar bilan beriladi: **go straight**, **turn left / right**, **take the second street on the left**.\n\nJoy shunday tasvirlanadi: **next to** (yonida), **opposite** (qarshisida), **on your right** (oʻng tomoningizda).",
      },
    ],
    parsons: "Dialogni tuzing: yoʻlovchi dorixonaga boradigan yoʻlni tushuntiradi.",
    practice: [
      {
        task: "Qavs ichidagi feʼllarni Past Simple ga qoʻying.",
        hint: "Notoʻgʻri feʼllar: `went`, `saw`, `were`; inkor — `didn't like`.",
      },
      {
        task: "Mehmon uchun universitetdan shahringizdagi sevimli joyingizgacha boʻlgan yoʻnalishni yozing: 50–90 soʻz.",
        hint: "`go straight`, `turn left` yoki `turn right` ni ishlating.",
      },
    ],
    mistakes: [
      "*goed, seed, buyed* → **went, saw, bought**: notoʻgʻri feʼllarni yodlash kerak.",
      "*Did you went?* → **Did you go?**: did dan keyin feʼl boshlangʻich shaklda boʻladi.",
      "*Turn to left* → **Turn left**: yoʻl koʻrsatishda bu yerda predlog kerak emas.",
    ],
    quiz: [
      {
        q: "Go feʼlining Past Simple shakli:",
        options: ["went", "goed", "gone"],
        why: "Go — notoʻgʻri feʼl: go — went — gone; gone — uchinchi shakl, u Present Perfect da kerak.",
      },
      {
        q: "Yoʻl qanday xushmuomalalik bilan soʻraladi?",
        options: [
          "Where is museum?",
          "Tell me the museum.",
          "Excuse me, how can I get to the museum?",
        ],
        why: "Xushmuomala savol Excuse me bilan boshlanadi, how can I get to… esa odatiy ibora.",
      },
      {
        q: "«Bogʻ qarshisida» inglizcha:",
        options: ["next the park", "opposite the park", "in front the park"],
        why: "Opposite — qarshisida; next to va in front of oʻz predlogi bilan keladi: next to the park, in front of the park.",
      },
    ],
    layer:
      "Portfolio: mehmon uchun ona shahringiz boʻylab yoʻnalish — modul yoʻlboshlovchisining asosi.",
  },

  traditions: {
    title: "Urf-odatlar, anʼanalar va bayramlar: Past Continuous",
    goal: "Qozogʻiston va ingliz tilida soʻzlashuvchi mamlakatlarning bayramlari haqida gapirish, tabrik yozish va oʻtgan voqealarni fon bilan tasvirlash.",
    blocks: [
      {
        title: "Navroʻz va Qozogʻiston bayramlari",
        text: "Bayram haqidagi hikoya quyidagi savollarga javob beradi: qachon (*on 21–23 March*, *on 16 December*), nima nishonlanadi (**celebrate**), odamlar nima qiladi (**cook, visit relatives, give presents**) va nima tilashadi (**wish**).\n\nMisolda Navroʻz: bahorgi kun-tun tengligi, yetti masalliqdan tayyorlanadigan navroʻz koʻjasi, maydonlardagi oʻtovlar va konsertlar.",
      },
      {
        title: "Ingliz tilida soʻzlashuvchi mamlakatlar bayramlari",
        text: "**Christmas** — Buyuk Britaniyaning asosiy oilaviy bayrami: archa, tabriknomalar, sovgʻalar. AQShdagi **Thanksgiving** noyabrning toʻrtinchi payshanbasida nishonlanadi: kurka va qovoq pirogi bilan katta oilaviy kechki ovqat.\n\nBizning bayramlarimiz bilan solishtiring: nimasi oʻxshash, nimasi farq qiladi. Bu ogʻzaki imtihonning tez-tez uchraydigan mavzusi.",
      },
      {
        title: "Past Continuous",
        text: "Past Continuous (**was / were + -ing**) oʻtmishdagi maʼlum bir paytda davom etayotgan harakatni tasvirlaydi: *At 8 o'clock we were cooking.*\n\nPast Simple bilan birga u fon va voqeani koʻrsatadi: *We were having dinner* (fon) *when my uncle arrived* (voqea). Yordamchi soʻzlar: **when** va **while**.",
      },
    ],
    parsons: "Navroʻz bilan tabriknomani tuzing: murojaatdan imzogacha.",
    practice: [
      {
        task: "Feʼllarni Past Continuous yoki Past Simple ga qoʻying.",
        hint: "Fon — `were having`, voqea — `arrived`.",
      },
      {
        task: "Oilangizdagi bayram haqida hikoya qiling: 60–100 soʻz, oʻtgan zamonda, when yoki while bilan.",
        hint: "Bayramni ayting, masalan `Nauryz`, va `while` yoki `when` ni ishlating.",
      },
    ],
    mistakes: [
      "*We were have dinner* → **We were having dinner**: Past Continuous da feʼl -ing bilan keladi.",
      "Qisqa voqea uchun Past Continuous: *when my uncle was arriving* → **when my uncle arrived**.",
      "Bayramlar, hafta kunlari va oylar bosh harf bilan yoziladi: **Nauryz, Christmas, Monday, March**.",
    ],
    quiz: [
      {
        q: "Qozogʻistonda Navroʻz qachon nishonlanadi?",
        options: ["21–23 mart", "16 dekabr", "1 yanvar"],
        why: "Navroʻz bahorgi kun-tun tengligi kunlarida, 21–23 martda nishonlanadi; 16 dekabr — Mustaqillik kuni.",
      },
      {
        q: "Toʻgʻri tarjimani tanlang: «Amakim kelganda biz kechki ovqat qilayotgan edik».",
        options: [
          "We had dinner when my uncle was arriving.",
          "We were having dinner when my uncle arrived.",
          "We were have dinner when my uncle arrived.",
        ],
        why: "Davomli harakat — Past Continuous (were having), qisqa voqea — Past Simple (arrived).",
      },
      {
        q: "Tabriknoma odatda qanday tugaydi?",
        options: ["Yours faithfully", "To whom it may concern", "Best wishes"],
        why: "Best wishes — tabriknoma va doʻstlarga xat uchun iliq imzo; Yours faithfully rasmiy xatni tugatadi, To whom it may concern esa uni boshlaydi.",
      },
    ],
    layer: "Portfolio: tabriknoma va bayram haqida hikoya — modul yoʻlboshlovchisi uchun.",
  },

  university: {
    title: "Mening universitetim: Present Perfect va onlayn suhbat",
    goal: "Universitetingiz va oʻqishingiz haqida gapirish, Present Perfect yordamida tajriba va yaqinda boʻlgan voqealarni tasvirlash hamda chet ellik talaba bilan onlayn suhbat qurish.",
    blocks: [
      {
        title: "Mening universitetim",
        text: "Universitet haqidagi hikoya: u qayerda (**in the centre of…**), qanday fakultetlar bor (**faculties**), nimani oʻrganasiz (**I study…**), qanday fanlar (**subjects**) va dars jadvali (**timetable**), qayerda oʻqish va dam olish mumkin (**library, sports centre, student clubs**).\n\nMisolda Diasning keyingi semestrda keladigan almashinuv talabasiga yozgan xati.",
      },
      {
        title: "Present Perfect",
        text: "Present Perfect (**have / has + uchinchi shakl**) oʻtmishni hozirgi bilan bogʻlaydi: tajriba (*Have you ever…? I've never…*), natija (*I've lost my card*) va **just, already, yet** bilan yaqinda boʻlgan voqealar.\n\nTugagan vaqt aytilsa — *in 2023, last week, yesterday* — Past Simple kerak: *I went to London in 2023.*",
      },
      {
        title: "«My university» onlayn suhbati",
        text: "Namunaviy dastur universitetni chet ellik talaba bilan onlayn muhokama qilishni taklif qiladi. Javoblarni «javob + sabab + misol» sxemasi boʻyicha tayyorlang: *Programming, because I like making things that work. I've made a small game in Python.*\n\nQarshi savollar ham bering — *What about you?* — shunda suhbat soʻroqqa emas, gaplashuvga aylanadi.",
      },
    ],
    parsons: "Diasning chet ellik talabaga yozgan xatini tuzing: salomlashishdan imzogacha.",
    practice: [
      {
        task: "Present Perfect yoki Past Simple ni tanlang va feʼllarni kerakli shaklga qoʻying.",
        hint: "`last week` bilan — Past Simple; `ever`, `already`, `yet` bilan — Present Perfect.",
      },
      {
        task: "Chet ellik talabaga universitetingiz haqida xat yozing: 70–110 soʻz, Present Perfect bilan.",
        hint: "`I've already…` yoki `I've joined…` ni ishlating.",
      },
    ],
    mistakes: [
      "Aniq vaqt bilan Present Perfect: *I have been to London in 2023* → **I went to London in 2023**.",
      "*I have went* → **I have gone** yoki **I went**: Present Perfect da uchinchi shakl kerak.",
      "*I study here since September* → **I've studied here since September**: since va for bilan — Present Perfect.",
    ],
    quiz: [
      {
        q: "«Men allaqachon ikkita testni topshirdim» qanday aytiladi?",
        options: [
          "I am already passed two tests.",
          "I've already passed two tests.",
          "I have already pass two tests.",
        ],
        why: "Present Perfect — have + uchinchi shakl, already esa ularning orasida turadi.",
      },
      {
        q: "Qaysi gap toʻgʻri?",
        options: [
          "I have been to London in 2023.",
          "I have went to London in 2023.",
          "I went to London in 2023.",
        ],
        why: "Tugagan vaqt aytilganda (in 2023) Past Simple kerak.",
      },
      {
        q: "«My university» suhbatida chet ellik talabadan nima soʻrash oʻrinli?",
        options: [
          "What do you study, and what's your favourite subject?",
          "How much money do your parents earn?",
          "Why is your university worse than ours?",
        ],
        why: "Oʻqish va qiziqishlar haqidagi savollar suhbatni davom ettiradi; pul va «kim yomonroq» degan solishtirish — noqulay mavzular.",
      },
    ],
    layer:
      "Portfolio: chet ellik talabaga universitetingiz haqida xat va «My university» onlayn suhbatining rejasi.",
  },

  "future-job": {
    title: "Kelajakdagi kasb: will, going to, Present Continuous",
    goal: "IT kasblari va ular uchun kerakli koʻnikmalarni tasvirlash, rejalar va bashoratlar haqida gapirish hamda kelajakdagi kasb haqida nutq soʻzlash.",
    blocks: [
      {
        title: "IT kasblari",
        text: "Kasb inson nima qilishi orqali tasvirlanadi: *A data analyst collects data and finds patterns.* Foydali soʻzlar: **developer**, **data analyst**, **UX designer**, **QA engineer**, **DevOps engineer**.\n\nKoʻnikmalar — **skills**: *problem solving, teamwork, communication*. Bu roʻyxatda ingliz tili ham bor.",
      },
      {
        title: "Kelasi zamon: going to, will, Present Continuous",
        text: "**Going to** — oldindan hal qilingan reja: *I'm going to become a data analyst.* **Will** — nutq paytidagi qaror va bashorat: *I'll help you. AI will change many jobs.*\n\n**Present Continuous** — sanasi yoki vaqti belgilangan kelishuv: *I'm meeting my mentor on Friday.*",
      },
      {
        title: "Kelajakdagi kasb haqida nutq",
        text: "Qisqa nutq shunday tuziladi: kim boʻlasiz → nima uchun → buning uchun nima kerak → rejalaringiz → bashorat.\n\nMisolda talaba kasbni jamoasi yaratayotgan matematika oʻqituvchisi uchun agent bilan bogʻlaydi: aniq misol umumiy soʻzlardan koʻra ishonarliroq.",
      },
    ],
    parsons: "Kelajakdagi kasb haqidagi nutqni tuzing: kirishdan tinglovchilar savollarigacha.",
    practice: [
      {
        task: "Feʼlni kelasi zamonning kerakli shakliga qoʻying: reja, qaror, kelishuv yoki bashorat.",
        hint: "Reja — `going to`, qaror va bashorat — `will`, kelishuv — `I'm meeting`.",
      },
      {
        task: "Kelajakdagi kasb haqida nutq matnini yozing: 70–120 soʻz, going to, will va because bilan.",
        hint: "`Today I'd like to talk about…` bilan boshlang.",
      },
    ],
    mistakes: [
      "*I will to work* → **I will work**: will dan keyin feʼl to siz keladi.",
      "*I going to be* → **I'm going to be**: am, is yoki are kerak.",
      "Allaqachon hal qilingan reja uchun will: *Next year I will study databases* → **Next year I'm going to study databases**.",
    ],
    quiz: [
      {
        q: "Nutq paytidagi qaror: «Men senga yordam beraman!»",
        options: ["I'm going to help you!", "I'll help you!", "I help you!"],
        why: "Will — hozir qabul qilingan qarorlar uchun; going to — oldindan oʻylangan rejalar uchun.",
      },
      {
        q: "Sanasi belgilangan kelishuv: «Juma kuni mentorim bilan uchrashaman».",
        options: [
          "I'm meeting my mentor on Friday.",
          "I will meeting my mentor on Friday.",
          "I meet with my mentor Friday will.",
        ],
        why: "Aniq vaqtli kelishuvlar Present Continuous bilan ifodalanadi.",
      },
      {
        q: "QA engineer nima qiladi?",
        options: [
          "Ekranlarni loyihalaydi",
          "Xatolarni foydalanuvchilar topmasidan oldin qidiradi",
          "Serverlarni sozlaydi",
        ],
        why: "QA — quality assurance, sifatni taʼminlash; ekranlarni UX designer loyihalaydi, serverlarni esa DevOps engineer sozlaydi.",
      },
    ],
    layer: "Portfolio: kelajakdagi kasb haqidagi nutq matni va yozuvi — birinchi semestr yakuni.",
  },

  "study-abroad": {
    title: "Taʼlim va akademik mobillik: shart gaplar",
    goal: "Taʼlim tizimlarini solishtirish, Boloniya jarayoni va akademik mobillik haqida gapirish hamda motivatsion xat yozish.",
    blocks: [
      {
        title: "Taʼlim tizimlari",
        text: "Qozogʻistonda maktabdan keyin YaMT (*UNT*) topshirib, universitetga kiriladi; bakalavriat (**a bachelor's degree**) toʻrt yil davom etadi. Angliyada u uch yil, Shotlandiyada toʻrt yil oladi, AQShda esa **college** ning dastlabki yillarida umumiy kurslar koʻp.\n\nHamma joyda kreditlar (**credits**) bor: ular tufayli bir universitetdan boshqasiga oʻtish mumkin.",
      },
      {
        title: "Boloniya jarayoni va mobillik",
        text: "Qozogʻiston Boloniya jarayoniga 2010-yilda qoʻshilgan. Shuning uchun talaba semestrni chet el universitetida oʻtkazishi, kreditlari esa vatanida hisobga olinishi mumkin — bu **academic mobility**.\n\nAriza uchun odatda baholar koʻchirmasi (**transcript**), til sertifikati va motivatsion xat (**motivation letter**) kerak.",
      },
      {
        title: "Shart gaplar",
        text: "Birinchi tur — real shart: *If I get a grant, I will study in Poland.* **If** dan keyin hozirgi zamon qoʻyiladi, kelasi zamon esa faqat bosh qismda boʻladi.\n\nIkkinchi tur — xayoliy vaziyat: *If I studied abroad, I would learn a lot.* Maslahat: *If I were you, I would apply.*",
      },
    ],
    parsons: "Motivatsion xatni tuzing: murojaatdan imzogacha.",
    practice: [
      {
        task: "Feʼllarni birinchi va ikkinchi turdagi shart gaplarga qoʻying.",
        hint: "`if` dan keyin `will` boʻlmaydi: `If I get…, I will…`; maslahat — `If I were you`.",
      },
      {
        task: "Almashinuv dasturiga motivatsion xat yozing: 90–140 soʻz, rasmiy uslubda, qisqartmalarsiz.",
        hint: "`Dear` bilan boshlang, `I am writing to apply` ni ishlating, `Yours faithfully` bilan tugating.",
      },
    ],
    mistakes: [
      "*If I will get a grant* → **If I get a grant**: if dan keyin kelasi zamon qoʻyilmaydi.",
      "Yozma nutqda *If I was you* → **If I were you**.",
      "Motivatsion xatdagi soʻzlashuv ohangi: *Hi! I'm Arman* → **Dear Selection Committee, I am writing to apply…**",
    ],
    quiz: [
      {
        q: "Dear Selection Committee bilan boshlangan xat qanday tugatiladi?",
        options: ["Yours sincerely", "Yours faithfully", "Love"],
        why: "Qabul qiluvchining ismi nomaʼlum boʻlsa, britancha xat Yours faithfully bilan tugaydi; Yours sincerely — ismi bilan murojaat qilinganda.",
      },
      {
        q: "Qaysi shart gap toʻgʻri?",
        options: [
          "If I get a grant, I will go.",
          "If I will get a grant, I will go.",
          "If I would get a grant, I will go.",
        ],
        why: "If boʻlgan qismda kelasi zamon qoʻyilmaydi: if I get…, I will…",
      },
      {
        q: "Akademik mobillik nima?",
        options: [
          "Oʻqishni tugatgandan keyin boshqa shaharga koʻchish",
          "Kreditlari oʻz oliygohida hisobga olinadigan boshqa universitetda oʻqish",
          "Masofaviy taʼlim",
        ],
        why: "Umumiy kredit tizimi tufayli chet elda oʻtgan semestr oʻz oliygohingizda hisobga olinadi.",
      },
    ],
    layer: "Portfolio: akademik mobillik dasturiga motivatsion xat.",
  },

  "money-home": {
    title: "Oila, byudjet va uy-joy ijarasi: modal feʼllar va xushmuomala savollar",
    goal: "Zamonaviy jamiyatdagi oila va oila byudjeti haqida gapirish, ijara eʼlonlarini oʻqish va uy egasiga xushmuomala soʻrov xati yozish.",
    blocks: [
      {
        title: "Oila va byudjet",
        text: "«Zamonaviy jamiyatda oila» mavzusi — rollar (*both parents work and share the housework*) va pul haqida. Byudjet (**budget**) daromadlar (**income**: stipendiya — *a grant*, qoʻshimcha ish — *a part-time job*) va xarajatlardan (**expenses**: *rent, food, transport*) iborat.\n\nFoydali feʼllar: **spend on**, **save**, **afford**.",
      },
      {
        title: "Chet elda uy-joy ijarasi",
        text: "Eʼlonlarda (**ads**) oʻz soʻzlari bor: **to let** — ijaraga beriladi, **furnished** — mebeli bilan, **bills included** — kommunal xizmatlar narxga kiradi, **deposit** — garov puli.\n\nVariantlarni solishtiring: *This flat is cheaper, but that one is closer to the university.*",
      },
      {
        title: "Modal feʼllar va xushmuomala savollar",
        text: "**Have to** — shunday qilish kerak, **don't have to** — shart emas, **can't** va **mustn't** — mumkin emas. Notanish odamdan xushmuomalalik bilan soʻraladi: **Could you tell me…?**, **Would it be possible to…?**\n\nOʻzlashtirma savolda soʻz tartibi darak gapdagidek boʻladi: *Could you tell me if the bills are included?*",
      },
    ],
    parsons: "Uy egasiga soʻrov xatini tuzing: murojaatdan imzogacha.",
    practice: [
      {
        task: "Qavs ichidagi maʼnoga qarab have to, don't have to, could yoki can't ni qoʻying.",
        hint: "Shart — `have to`, shart emas — `don't have to`, xushmuomala iltimos — `Could you`.",
      },
      {
        task: "Uy egasiga soʻrov xati yozing: 80–130 soʻz, rasmiy uslubda, ikkita xushmuomala savol bilan.",
        hint: "`Dear` bilan boshlang, `I am writing` va `Could you tell me` ni ishlating, `I look forward to hearing from you` bilan tugating.",
      },
    ],
    mistakes: [
      "«Shart emas» maʼnosida *You mustn't buy furniture* → **You don't have to buy furniture**: mustn't — taqiq.",
      "*Could you tell me where is the flat?* → **Could you tell me where the flat is?**: oʻzlashtirma savolda soʻz tartibi darak gapdagidek.",
      "Notanish odamga xatdagi qoʻpol shakllar: *I want…* → **I would like…**, **Could you…?**",
    ],
    quiz: [
      {
        q: "«Mebel sotib olishingiz shart emas»:",
        options: [
          "You mustn't buy furniture.",
          "You don't have to buy furniture.",
          "You can't buy furniture.",
        ],
        why: "Don't have to — zarurat yoʻq; mustn't va can't — taqiq.",
      },
      {
        q: "Eʼlondagi bills included nimani bildiradi?",
        options: [
          "Kommunal xizmatlar toʻlovga kiradi",
          "Hisoblarni oldindan toʻlash kerak",
          "Hisoblar pochta orqali yuboriladi",
        ],
        why: "Bills — elektr, suv, isitish va internet hisoblari; included — ular ijara narxiga allaqachon kiritilgan.",
      },
      {
        q: "Qaysi iltimos eng xushmuomala?",
        options: [
          "Tell me the price.",
          "I want to see the flat.",
          "Would it be possible to see the flat on Friday?",
        ],
        why: "Would it be possible… va Could you… iltimosni yumshatadi, buyruq mayli va I want esa qoʻpol eshitiladi.",
      },
    ],
    layer: "Portfolio: uy egasiga soʻrov xati va talabaning bir oylik shaxsiy byudjeti.",
  },

  travel: {
    title: "Sayohat va turizm: rejalar, bron qilish, buklet",
    goal: "Safarni rejalashtirish, turar joyni bron qilish, yoʻldagi muammolarni hal qilish va Qozogʻiston haqida turistik buklet yozish.",
    blocks: [
      {
        title: "Safarni rejalashtiramiz",
        text: "Safar rejalari haqida **going to** va Present Continuous bilan gapiriladi (*We're taking the train*). Jadval uchun — Present Simple: *The train leaves at 7.40.* Ehtimol uchun — **might / may**: *We might go horse riding.*\n\nFoydali soʻzlar: **trip**, **journey**, **guest house**, **book**, **return ticket**.",
      },
      {
        title: "Bron qilish va safardagi muammolar",
        text: "Xushmuomalalik bilan bron qilinadi: *I'd like to book a double room for two nights. Is breakfast included?* Muammo haqida xotirjam va aniq xabar beriladi: *The air conditioning doesn't work. My luggage hasn't arrived.*\n\nVa yordam soʻraladi: *Could you call a taxi for me, please?*",
      },
      {
        title: "Qozogʻiston haqida buklet",
        text: "Turistik buklet — feʼl bilan boshlanadigan qisqa bloklar: **Discover**, **Visit**, **See**, **Try**, **Don't miss**. Har bir blok — bitta joy va borish uchun bitta sabab.\n\nMisolda togʻlar, Charin kanyoni, Alakoʻl, beshbarmoq va Xoja Ahmad Yassaviy maqbarasi.",
      },
    ],
    parsons: "Doʻstga Koʻlsay koʻllariga safar rejasi haqidagi xatni tuzing.",
    practice: [
      {
        task: "Qavs ichidagi koʻrsatmaga qarab feʼllarni kelasi zamon shakliga qoʻying.",
        hint: "Jadval — `leaves`, kelishuv — `are staying`, ehtimol — `might rain`.",
      },
      {
        task: "Sayyohlar uchun Qozogʻiston haqida buklet matnini yozing: 70–120 soʻz, gaplar feʼl bilan boshlansin.",
        hint: "`Visit`, `Try` va `Don't miss` ni ishlating.",
      },
    ],
    mistakes: [
      "Jadval haqida *The train will leave at 7.40* → **The train leaves at 7.40**: jadvallar — Present Simple da.",
      "*It might to rain* → **It might rain**: might dan keyin feʼl to siz keladi.",
      "Bukletdagi uzun xatboshilar: sayyoh uni koʻz yugurtirib oʻqiydi, shuning uchun feʼl bilan boshlanadigan qisqa gaplar kerak.",
    ],
    quiz: [
      {
        q: "Poyezd jadvali haqida qanday aytiladi?",
        options: [
          "The train leaves at 7.40.",
          "The train will leave at 7.40.",
          "The train is leave at 7.40.",
        ],
        why: "Jadvallar uchun Present Simple ishlatiladi, gap kelajak haqida boʻlsa ham.",
      },
      {
        q: "«Yomgʻir yogʻishi mumkin» qanday aytiladi?",
        options: ["It must rain.", "It might rain.", "It rains maybe."],
        why: "Might va may ehtimolni bildiradi; must — ishonch yoki majburiyatni.",
      },
      {
        q: "Xona qanday bron qilinadi?",
        options: [
          "Give me a room for two nights.",
          "I want room two nights.",
          "I'd like to book a double room for two nights.",
        ],
        why: "I'd like to… — buyurtma berish va bron qilishning xushmuomala iborasi.",
      },
    ],
    layer: "Portfolio: chet ellik sayyohlar uchun Qozogʻiston haqida buklet.",
  },

  kazakhstan: {
    title: "Qozogʻiston: tarix, ramzlar va buyuk shaxslar, majhul nisbat",
    goal: "Qozogʻistonning tarixi, ramzlari, iqtisodiyoti va buyuk shaxslari haqida gapirish, matnni bayon qilish va majhul nisbatni qoʻllash.",
    blocks: [
      {
        title: "Tarix va davlat",
        text: "Asosiy sanalar: mustaqillik — 1991-yil 16-dekabr, Konstitutsiya — 1995-yil, yangi poytaxt — 1997-yil. Davlat ramzlari — **the flag**, **the emblem**, **the anthem**.\n\nIqtisodiyot haqida: *Kazakhstan is rich in oil, gas, uranium and grain.*",
      },
      {
        title: "Buyuk shaxslar",
        text: "Abay — shoir, bastakor va mutafakkir; uning «Nasihatlar»i (*Words of Edification*) koʻplab tillarga tarjima qilingan. Forobiy taxminan 870-yilda Oʻtrorda tugʻilgan, uni Arastudan keyingi «Ikkinchi muallim» deb atashgan. Qurmangʻazining «Adoy» kuyini butun dunyodagi orkestrlar ijro etadi.\n\nYashagan yillari shunday yoziladi: *Abai Kunanbayev (1845–1904)*.",
      },
      {
        title: "Majhul nisbat",
        text: "Majhul nisbat (**to be + uchinchi shakl**) harakatni kim bajargani emas, harakatning oʻzi muhim boʻlganda ishlatiladi: *Nauryz is celebrated in March. The Constitution was adopted in 1995.*\n\nBajaruvchi **by** orqali aytiladi: *were written by Abai*.",
      },
    ],
    parsons: "Abay haqidagi nutqni tuzing: kirishdan xulosagacha.",
    practice: [
      {
        task: "Feʼllarni hozirgi yoki oʻtgan zamondagi majhul nisbatga qoʻying.",
        hint: "`is celebrated`, `was adopted`, `were written by`, `are named after`.",
      },
      {
        task: "Qozogʻistonning buyuk shaxsi haqida bayon-nutq yozing: 80–130 soʻz, was born va kamida bitta majhul nisbat bilan.",
        hint: "`was born` va, masalan, `is called` yoki `is named after` ni ishlating.",
      },
    ],
    mistakes: [
      "*The Constitution adopted in 1995* → **The Constitution was adopted in 1995**: majhul nisbatda to be kerak.",
      "*was write* → **was written**: majhul nisbatda feʼlning uchinchi shakli ishlatiladi.",
      "Matndan butun gaplar bilan koʻchirilgan bayon: oʻz soʻzlaringiz bilan va asl matndan qisqaroq hikoya qiling.",
    ],
    quiz: [
      {
        q: "«Konstitutsiya 1995-yilda qabul qilingan»:",
        options: [
          "The Constitution adopted in 1995.",
          "The Constitution was adopted in 1995.",
          "The Constitution was adopt in 1995.",
        ],
        why: "Majhul nisbat — was / were + uchinchi shakl: was adopted.",
      },
      {
        q: "Arastudan keyin kimni «Ikkinchi muallim» deb atashgan?",
        options: ["Abayni", "Qurmangʻazini", "Forobiyni"],
        why: "Forobiy «Birinchi muallim» Arastu asarlariga sharhlar yozgan va oʻzi «Ikkinchi muallim» nomini olgan.",
      },
      {
        q: "Bayon (summary) nima?",
        options: [
          "Asosiy fikrni oʻz soʻzlaringiz bilan qisqa hikoya qilish",
          "Matnni soʻzma-soʻz tarjima qilish",
          "Yangi soʻzlar roʻyxati",
        ],
        why: "Bayon asosiy fikrni oʻz soʻzlaringiz bilan va asl matndan qisqaroq beradi.",
      },
    ],
    layer: "Portfolio: Qozogʻistonning buyuk shaxsi haqida bayon va nutq — modul bukleti uchun.",
  },

  science: {
    title: "Fan, texnologiya va ekologiya: nisbiy ergash gaplar, annotatsiya",
    goal: "Energiya va ekologiya haqidagi ilmiy-ommabop matnlarni oʻqish, fikrlarni bogʻlovchi soʻzlar bilan bogʻlash va maqolaga annotatsiya yozish.",
    blocks: [
      {
        title: "Fan, texnologiya va ekologiya",
        text: "B2 darajadagi «Inson va tabiat» mavzusi — energiya, iqlim va innovatsiyalar haqida. Kalit soʻzlar: **renewable energy**, **wind farm**, **solar park**, **emissions**, **storage**, **innovation**.\n\nMisolda Qozogʻistonning yashil energetikasi va «Future Energy» EXPO-2017 haqida ilmiy-ommabop maqola.",
      },
      {
        title: "Nisbiy ergash gaplar va bogʻlovchilar",
        text: "**Who** — odamlar haqida, **which** — narsalar haqida, **where** — joy haqida: *A wind farm is a place where turbines produce electricity.*\n\nBogʻlovchi soʻzlar matnni mantiqiy qiladi: fikr qoʻshish — **in addition**, qarama-qarshi qoʻyish — **however**, xulosa chiqarish — **therefore, as a result**.",
      },
      {
        title: "Maqolaga annotatsiya",
        text: "Annotatsiya (**abstract**) — 60–100 soʻz: mavzu (*The article discusses…*), muallifning asosiy fikri (*The author explains…*), xulosa (*The author concludes…*) va sizning bahoingiz (*In my opinion…*).\n\nOʻz soʻzlaringiz bilan va hozirgi zamonda yozing.",
      },
    ],
    parsons:
      "Oʻqituvchi uchun agent haqidagi maqolaning annotatsiyasini tuzing: mavzudan xulosagacha.",
    practice: [
      {
        task: "who yoki where va mos bogʻlovchi soʻzlarni qoʻying.",
        hint: "Odamlar haqida — `who`, joy haqida — `where`; qarama-qarshilik — `However`, natija — `As a result`.",
      },
      {
        task: "Ilmiy-ommabop maqolaga annotatsiya yozing: 60–100 soʻz, bogʻlovchi soʻz va oʻz bahoingiz bilan.",
        hint: "`The article…`, `The author…`, `However` va `In my opinion` ni ishlating.",
      },
    ],
    mistakes: [
      "*An engineer which designs* → **An engineer who designs**: who — odamlar haqida, which — narsalar haqida.",
      "*However it depends* → **However, it depends**: gap boshidagi however dan keyin vergul qoʻyiladi.",
      "Barcha tafsilotlarni hikoya qiladigan annotatsiya: unda faqat mavzu, asosiy fikr, xulosa va sizning bahoingiz boʻladi.",
    ],
    quiz: [
      {
        q: "Odamlar uchun qaysi nisbiy olmosh ishlatiladi?",
        options: ["who", "which", "where"],
        why: "Who — odamlar haqida, which — narsalar haqida, where — joy haqida.",
      },
      {
        q: "Qaysi soʻz qarama-qarshilikni kiritadi?",
        options: ["Therefore", "In addition", "However"],
        why: "However «biroq» degani; therefore xulosani kiritadi, in addition fikr qoʻshadi.",
      },
      {
        q: "Annotatsiyada nima boʻlmasligi KERAK?",
        options: ["Maqola mavzusi", "Matndan uzun iqtiboslar", "Muallifning asosiy xulosasi"],
        why: "Annotatsiya mavzu, fikr, xulosa va bahoni oʻz soʻzlaringiz bilan beradi; uzun iqtiboslar unda ortiqcha.",
      },
    ],
    layer: "Portfolio: texnologiya yoki ekologiya haqidagi ilmiy-ommabop maqolaga annotatsiya.",
  },

  media: {
    title: "Yangiliklar, OAV va reklama: oʻzlashtirma gap, «tarafdor va qarshi» essesi",
    goal: "Yangiliklarni oʻqish, faktni fikrdan ajratish, reklama usullarini payqash, birovning soʻzlarini yetkazish va «tarafdor va qarshi» essesini yozish.",
    blocks: [
      {
        title: "Yangiliklar",
        text: "Yangilik xabari (**news story**) birinchi xatboshida (**lead**) kim, nima, qayerda, qachon va nima uchun degan savollarga javob beradi. Sarlavha qisqa va artiklsiz boʻladi: *STUDENTS BUILD AI HELPER FOR TEACHERS*.\n\nMisolda agent sinovi haqidagi yangilik: 12 oʻqituvchi, 43 daqiqa oʻrniga 26 daqiqa.",
      },
      {
        title: "Faktlar, fikrlar va reklama",
        text: "Faktni tekshirish mumkin (*The pilot lasted four weeks*), fikrni esa yoʻq (*This is the best app*). Reklama bizga usullar orqali taʼsir qiladi: manbasiz raqamlar (*9 out of 10…*), «hamma allaqachon foydalanyapti» (**bandwagon**), «faqat bugun» (**fear of missing out**).\n\nOAVni oʻqiyotganda oʻzingizdan soʻrang: bu qayerdan maʼlum?",
      },
      {
        title: "Oʻzlashtirma gap",
        text: "Birovning soʻzlarini yetkazganda zamon bir pogʻona orqaga suriladi: *is → was*, *will → would*, *finds → found*: *The teacher said that it found the error.*\n\nSavol **if / whether** orqali va darak gapdagi soʻz tartibi bilan yetkaziladi: *She asked if it worked offline.*",
      },
    ],
    parsons:
      "Ijtimoiy tarmoqlar yangilik manbai sifatida mavzusidagi «tarafdor va qarshi» essesini tuzing.",
    practice: [
      {
        task: "Soʻzlarni oʻzlashtirma gap bilan yetkazing.",
        hint: "Zamonlar siljishi: `was`, `would`; savol — `asked if`.",
      },
      {
        task: "«Ijtimoiy tarmoqlar — yaxshi yangilik manbaimi?» mavzusida «tarafdor va qarshi» essesini yozing: 100–160 soʻz, qisqartmalarsiz.",
        hint: "`On the one hand`, `On the other hand` va `In conclusion` ni ishlating.",
      },
    ],
    mistakes: [
      "*She asked does it work* → **She asked if it worked**: oʻzlashtirma savolda do / does boʻlmaydi, soʻz tartibi darak gapdagidek.",
      "«Tarafdor va qarshi» essesida faqat «tarafdor» dalillar: ikkala tomon ham, muvozanatli xulosa ham kerak.",
      "Essedagi qisqartmalar: *don't, can't* → **do not, cannot**: esse betaraf uslubda yoziladi.",
    ],
    quiz: [
      {
        q: "Bulardan qaysi biri fakt emas, fikr?",
        options: [
          "The pilot lasted four weeks.",
          "This is the best app for teachers.",
          "12 teachers took part in the pilot.",
        ],
        why: "«Eng yaxshi» — baho, uni tekshirib boʻlmaydi; sinov davomiyligi va oʻqituvchilar sonini tekshirish mumkin.",
      },
      {
        q: "Talabalar: «We will test it in May» deyishdi. Buni qanday yetkazamiz?",
        options: [
          "The students said they would test it in May.",
          "The students said they tests it in May.",
          "The students said that we would tested it in May.",
        ],
        why: "Oʻzlashtirma gapda will would ga oʻtadi, we esa they ga aylanadi.",
      },
      {
        q: "«Tarafdor va qarshi» essesi nima bilan tugaydi?",
        options: [
          "Yangi dalil bilan",
          "Izohsiz iqtibos bilan",
          "Ikkala tomonni tarozuga soladigan xulosa bilan",
        ],
        why: "Xulosa (In conclusion…) tarafdor va qarshi dalillarni yakunlaydi; unda yangi dalillar boʻlmaydi.",
      },
    ],
    layer: "Portfolio: media haqida «tarafdor va qarshi» essesi.",
  },

  "job-market": {
    title: "Kasb va mehnat bozori: rezyume, ilova xat, ish suhbati",
    goal: "Rezyume va ilova xat yozish, ish suhbati savollariga javob berish hamda gerundiy va infinitivni toʻgʻri tanlash.",
    blocks: [
      {
        title: "Kompetensiyalar va rezyume",
        text: "Ish beruvchilar faqat **hard skills** (Python, SQL) emas, **soft skills** ni ham qidiradi: *communication, teamwork, problem solving*. Xalqaro kompaniya uchun rezyume (**CV**) bir sahifadan iborat: profil, natijalari raqamlarda berilgan tajriba, taʼlim, koʻnikmalar.\n\nUnda surat, yosh va oilaviy holat koʻrsatilmaydi.",
      },
      {
        title: "Ilova xat",
        text: "Ilova xat (**cover letter**) uchta savolga javob beradi: qaysi lavozimga daʼvogarsiz (*I am writing to apply for…*), nima uchun mos kelasiz (tajriba va misol) va keyin nima boʻladi (*I look forward to hearing from you*).\n\nIsm bilan murojaat qilingan xat — **Dear Ms Akhmetova** — **Yours sincerely** bilan tugaydi.",
      },
      {
        title: "Ish suhbati: gerundiy va infinitiv",
        text: "**Enjoy, finish, avoid, be good at, be interested in** dan keyin gerundiy (-ing) keladi: *I enjoy working with data.* **Want, decide, hope, plan, would like** dan keyin to bilan infinitiv keladi: *I want to become a data analyst.*\n\nSuhbat savollariga STAR sxemasi boʻyicha javob bering: vaziyat, vazifa, harakat, natija.",
      },
    ],
    parsons: "«Tell me about yourself» savoliga javobni tuzing: hozirgidan rejalargacha.",
    practice: [
      {
        task: "Feʼllarni gerundiy yoki infinitiv shakliga qoʻying.",
        hint: "`enjoy working`, `want to become`, `good at explaining`, `decided to test`.",
      },
      {
        task: "Amaliyotga ilova xat yozing: 90–140 soʻz, rasmiy uslubda, loyihangiz natijasi bilan.",
        hint: "`Dear` bilan boshlang, `I am writing to apply` va `I enjoy` ni ishlating, `Yours sincerely` bilan tugating.",
      },
    ],
    mistakes: [
      "*I enjoy to work* → **I enjoy working**, lekin **I want to work**: shaklni birinchi feʼl belgilaydi.",
      "Rezyumeda natija oʻrniga vazifalar: *Was responsible for testing* → **Cut checking time from 43 to 26 minutes**.",
      "Barcha boʻsh oʻrinlarga bitta ilova xat: kompaniya va lavozimni ayting, nega aynan siz ekaningizni tushuntiring.",
    ],
    quiz: [
      {
        q: "Qaysi variant toʻgʻri?",
        options: [
          "I enjoy to work with data.",
          "I enjoy working with data.",
          "I enjoy work with data.",
        ],
        why: "Enjoy dan keyin gerundiy keladi: enjoy working.",
      },
      {
        q: "Zaif tomonlar haqidagi savolga qanday javob bergan maʼqul?",
        options: [
          "Zaif tomonlarim yoʻq deyish",
          "Barcha kamchiliklarni sanab chiqish",
          "Haqiqiy zaiflikni aytib, uning ustida qanday ishlayotganingizni gapirish",
        ],
        why: "Ish beruvchi halollik va oʻsish qobiliyatini tekshiradi; «ular yoʻq» degan javob ishonarsiz eshitiladi.",
      },
      {
        q: "Xalqaro kompaniya uchun rezyumeda odatda nima KOʻRSATILMAYDI?",
        options: [
          "Koʻnikmalar va ingliz tili darajasi",
          "Surat, yosh va oilaviy holat",
          "Natijalari raqamlarda berilgan loyihalar",
        ],
        why: "Bu maʼlumotlar ishga aloqasi yoʻq va kamsitishga olib kelishi mumkin, shuning uchun ular yozilmaydi.",
      },
    ],
    layer: "B1 darajadagi portfolio: rezyume, ilova xat va sinov suhbatining yozuvi — kurs yakuni.",
  },

  guide: {
    title: "Loyiha: chet ellik mehmonlar uchun inglizcha yoʻlboshlovchi",
    goal: "Portfolio yozuvlaridan chet ellik talabalar yoki mintaqa mehmonlari uchun yoʻlboshlovchi tuzish — matn va savollarga javoblari bor nutq.",
    blocks: [
      {
        title: "Portfoliodan yoʻlboshlovchi",
        text: "Ikki semestr davomida portfolioda siz, shahringiz, universitetingiz, bayramlar va Qozogʻiston haqidagi matnlar toʻplandi. Loyiha ularni chet ellik mehmon uchun yoʻlboshlovchiga jamlaydi. Mavzu tanlangan sohaga bogʻliq: masalan, talabalar uchun yoʻlboshlovchi (*edu*) yoki korxonaga ekskursiya (*industry*).\n\nYoʻlboshlovchining har bir boʻlimi mehmonning haqiqiy savoliga javob beradi.",
      },
      {
        title: "Nutq",
        text: "Nutq reja boʻyicha tuziladi: salomlashish → reja (**First…, Then…, Finally…**) → bogʻlovchilari bor boʻlimlar (**Let's move on to…**) → xulosa (**To sum up…**) → savollar.\n\nMatnni varaqdan oʻqimang, tayanch soʻzlar boʻyicha gapiring.",
      },
      {
        title: "Tekshirish va oʻzaro taqriz",
        text: "Topshirishdan oldin nazorat roʻyxati boʻyicha tekshirib chiqing va kursdoshingiz bilan matn almashing (**peer review**): u mehmonga tushunarsiz boʻladigan joylarni belgilaydi.\n\nBu bosqichda SI yordamchi sifatida ruxsat etiladi — AIAS shkalasining 3-darajasi: u tuzatishlar taklif qilishi mumkin, lekin matn va nutq sizniki, SIdan foydalanish haqidagi bayonotda esa u nima qilganini koʻrsatasiz.",
      },
    ],
    parsons: "Yoʻlboshlovchi haqidagi nutqning kirish qismi va rejasini tuzing.",
    practice: [
      {
        task: "Shahringiz haqidagi yoʻlboshlovchining kirish boʻlimini yozing: 80–130 soʻz.",
        hint: "`Welcome to…` bilan boshlang va `you can` ni ishlating.",
      },
      {
        task: "Yoʻlboshlovchi haqidagi nutq matnini yozing: 100–150 soʻz, reja va xulosa bilan.",
        hint: "`First`, `Finally` va `To sum up` ni ishlating.",
      },
    ],
    mistakes: [
      "Portfolioning barcha yozuvlaridan ketma-ket tuzilgan yoʻlboshlovchi: mehmonga keraklisini qoldiring, takrorlarni olib tashlang.",
      "Nutqni varaqdan oʻqish: oldingizda faqat reja va tayanch soʻzlar boʻlsin.",
      "Tekshirilmagan faktlar va raqamlar: har bir sana va raqamni rasmiy manba bilan solishtiring.",
    ],
    quiz: [
      {
        q: "Zaldan berilgan savolni qanday xushmuomalalik bilan qayta soʻraladi?",
        options: ["What?", "Could you repeat the question, please?", "Speak louder!"],
        why: "Could you…, please? — xushmuomala iltimos; What? qoʻpol eshitiladi.",
      },
      {
        q: "Kursdoshingiz yoʻlboshlovchingizni topshirishdan oldin nega oʻqishi kerak?",
        options: [
          "Mehmonga tushunarsiz boʻladigan joylarni topish uchun",
          "Matnni siz uchun qayta yozish uchun",
          "Bu faqat baho uchun kerak",
        ],
        why: "Oʻzaro taqriz matnni oʻquvchi koʻzi bilan koʻrsatadi: muallif oʻz kamchiliklarini sezmaydi.",
      },
      {
        q: "Qaysi ibora nutqni keyingi qismga oʻtkazadi?",
        options: ["To sum up…", "Good afternoon!", "Let's move on to…"],
        why: "Let's move on to… nutq qismlarini bogʻlaydi, To sum up… esa xulosani boshlaydi.",
      },
    ],
    layer:
      "Mahsulot: chet ellik mehmonlar uchun inglizcha yoʻlboshlovchi — matn va nutq yozuvi, til portfoliosining asosiy ishi.",
  },
};
