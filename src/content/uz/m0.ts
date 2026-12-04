import type { Module } from "../types";

// Module 0 in Uzbek: the whole course in one two-hour lesson. Each step is one module of the
// course and each block one idea: brief theory, its formula, the formula on the running case and
// the practice for the student's own project (see src/content/m0.ts).
export const m0: Module = {
  id: "m0",
  code: "M0",
  title: "Quick Start",
  subtitle: "Butun kurs 2 soatda: har bir modulning nazariyasi, formulasi va amaliyoti",
  hours: 2,
  result: "Bir sahifalik loyiha rejasi: kurs formulalari boʻyicha 7 qator",
  direct: true,
  lessons: [
    {
      id: "m0-l1",
      num: 0,
      title: "Butun kurs 2 soatda",
      hours: 2,
      goal: "Besh modulning asosiy formulalarini — muammo, gipoteza, sifat, samara, hissa va foyda — oʻzlashtirish va har birini oʻz loyihangizga qoʻllash.",
      outcome:
        "Bir sahifalik loyiha rejasi: muammo, gipoteza, yordamchi sxemasi, sifat tekshiruvi, aprobatsiya, hissa va xaridor — kurs formulalari boʻyicha raqamlar bilan.",
      theory: [
        {
          h: "Kurs bir sahifada",
          p: [
            "Kurs — 5 modul, 18 dars, 16 hafta. Har bir modul bitta savolga javob beradi va keyingisi tayanadigan hujjatni topshiradi. Bu darsning har bir qadami — bitta modul: nazariya, formula, keysdagi misol va loyihangiz uchun amaliyot.",
          ],
          table: {
            head: ["Modul", "Savol", "Asosiy formula", "Natija"],
            rows: [
              [
                "M1. Muammo",
                "Haqiqiy muammo bormi?",
                "Muammo = kim + vaziyat + nimani yoʻqotadi + qancha + qanchalik tez-tez",
                "Gipotezali muammo pasporti",
              ],
              [
                "M2. SI bilan prototip",
                "Yechim ishlaydimi?",
                "Recall = toʻgʻri topilgan ÷ barcha xatolar",
                "Havola orqali tekshirilgan prototip",
              ],
              [
                "M3. Aprobatsiya",
                "U odamlarga yordam beradimi?",
                "Samara = (oldin − keyin) ÷ oldin",
                "Aprobatsiya hisoboti",
              ],
              [
                "M4. Maqola",
                "Biz qanday yangi narsani bildik?",
                "Hissa = komponent bilan metrika − usiz",
                "Ilmiy maqola skeleti",
              ],
              [
                "M5. Startap",
                "Buning uchun kim toʻlaydi?",
                "Foyda = tejash × chastota × soat narxi",
                "Pitch va 90 kunlik reja",
              ],
            ],
          },
          example:
            "Kurs keysi — matematika oʻqituvchisining SI-yordamchisi: u oʻquvchi yechimidagi xatoni topadi, sababini aytadi va keyingi topshiriqni taklif qiladi. Uning raqamlari barcha modullardan oʻtadi: gipoteza 43 → 26 daqiqa, prototip Recall 90%, 12 oʻqituvchida aprobatsiya — 28 daqiqa, obuna oyiga 25 000 ₸.",
        },
        {
          h: "1-qadam. M1. Muammo: inson yoʻqotishi raqamlarda",
          p: [
            "Loyiha texnologiyadan emas, aniq bir insonning yoʻqotishidan boshlanadi. «Oʻqituvchilar uchun agent» — yechim gʻoyasi, muammo esa — kim, nimani va qancha yoʻqotadi. Raqamlar kelajak rejalaridan emas, oxirgi holat haqidagi intervyudan olinadi.",
          ],
          formula: "Muammo = kim + vaziyat + nimani yoʻqotadi + qancha + qanchalik tez-tez",
          figure: {
            kind: "formula",
            title: "Keysdagi formula",
            parts: [
              { label: "Kim", value: "Matematika oʻqituvchisi" },
              { label: "Vaziyat", value: "Yozma yechimlarni tahlil qilish" },
              { label: "Nimani yoʻqotadi", value: "Xatolarni qidirishga ketgan vaqt" },
              { label: "Qancha", value: "10 ta ishga ≈ 40 daqiqa" },
              { label: "Qanchalik tez-tez", value: "Haftasiga 12 ta toʻplam" },
            ],
          },
          list: [
            "Intervyu — bu ishni oʻzi bajaradigan kamida 3 kishi bilan.",
            "Analog — hozir uddalashning har qanday usuli: servis, Excel, hamkasb, «hech narsa qilmaslik».",
            "Oq dogʻ = odamlar uchun muhim + barcha analoglarda zaif + sizning qoʻlingizdan keladi. Bu yangilikning asosi.",
          ],
          example:
            "3 ta intervyu: toʻplamni tahlil qilish — taxminan 40 daqiqa, haftasiga 12 ta toʻplam, yaʼni haftasiga 8 soat. 6 ta analogdan birortasi ham xato sababini aytmaydi va oʻquvchilar ismlarini maktab ichida saqlamaydi — bu oq dogʻ.",
          practice:
            "Muammongizni formula boʻyicha yozing va haftalik yoʻqotishni hisoblang. Tayyor, agar unda inson, vaziyat, raqam va chastota boʻlsa va «SI», «agent», «ilova» soʻzlari boʻlmasa.",
        },
        {
          h: "1-qadam. Gipoteza: tekshiruvdan oldingi raqamlar",
          p: [
            "Gipoteza — tekshirsa boʻladigan vaʼda: yechim qaysi metrikani, qaysi qiymatdan qaysi qiymatgacha oʻzgartiradi. Baza (baseline) intervyudan olinmaydi, oʻlchanadi. Rad etish mezoni tekshiruvdan oldin yoziladi, aks holda har qanday natijani muvaffaqiyat deb eʼlon qilish mumkin.",
          ],
          formula:
            "Biz ishonamizki, [kim] uchun [yechim] [metrika]ni [baza]dan [maqsad]gacha oʻzgartiradi, chunki [mexanizm]. Gipoteza notoʻgʻri, agar [mezon].",
          figure: {
            kind: "outcomes",
            title: "Keysning tekshiruvdan oldin yozilgan hukm qoidasi",
            items: [
              {
                title: "Tasdiqlandi",
                text: "≤ 26 daqiqa va oʻtkazib yuborishlar ≤ 13%",
                tone: "go",
              },
              {
                title: "Qisman samara",
                text: "27–34 daqiqa: maqsadga erishilmadi",
                tone: "change",
              },
              {
                title: "Rad etildi",
                text: "> 34 daqiqa yoki oʻtkazib yuborishlar > 13%",
                tone: "stop",
              },
            ],
          },
          example:
            "2 oʻqituvchida 6 ta toʻplamda oʻlchov: 43 daqiqa (tarqoqlik 35–51) va xato sabablarining 13% i oʻtkazib yuborilgan. Gipoteza: yordamchi tahlilni 43 daqiqadan 26 daqiqagacha qisqartiradi, chunki xatoning qadami va sababini oldindan belgilaydi; 34 daqiqadan koʻp qolsa, u notoʻgʻri.",
          practice:
            "Gipotezangizni formula boʻyicha yozing. Oʻlchov yoʻq boʻlsa — bazani baho deb belgilang va 3-darsgacha 3–6 ta bir xil topshiriqqa ketgan vaqtni oʻlchang.",
        },
        {
          h: "2-qadam. M2. Tuzilma: muammoni hal qiladigan eng oddiy narsa",
          p: [
            "LLM matnni ehtimolliklar boʻyicha davom ettiradi: u fakt yoki havolani ishonch bilan oʻylab topishi va xatoingizga qoʻshilishi mumkin. Shuning uchun uning javobi — tekshiriladigan qoralama, tuzilma esa eng oddiysi tanlanadi.",
          ],
          formula: "Narx = chaqiruv narxi × bitta ishga chaqiruvlar × ishlar soni",
          figure: {
            kind: "equation",
            title: "Bitta toʻplamni tahlil qilish narxi",
            caption: "Narxlar shartli: har bir model narxining manbasi va sanasi yoziladi.",
            ops: ["×", "×", "="],
            items: [
              { value: "0,004 $", label: "modelni bitta chaqirish" },
              { value: "2", label: "bitta yechimga chaqiruv" },
              { value: "10", label: "toʻplamdagi yechimlar" },
              { value: "0,08 $", label: "bitta toʻplam uchun" },
            ],
          },
          list: [
            "Qadamlar har bir holat uchun bir xil — qadamlar zanjiri (workflow) kerak. Agent faqat keyingi qadam oraliq natijaga bogʻliq boʻlsa kerak.",
            "Qaytarib boʻlmaydigan harakatni — yuborish, oʻchirish, toʻlash — faqat insonning tugmasi bajaradi.",
            "Modelga faqat anonimlashtirilgan yoki sintetik maʼlumotlar beriladi.",
          ],
          example:
            "Tahlil qadamlari bir xil, shuning uchun MVP — workflow: ismsiz yechim → xatoli qadam → 20 ta tipik xato xaritasi boʻyicha sabab → keyingi topshiriq. Topshiriqni oʻquvchiga oʻqituvchi yuboradi.",
          practice:
            "Yordamchingiz sxemasini «kirish → 2–4 qadam → natija» koʻrinishida chizing, inson nimani hal qilishini va modelga qanday maʼlumotlar ketishini belgilang hamda bitta ishning narxini hisoblang.",
        },
        {
          h: "2-qadam. Yigʻish: kodni agent yozadi, javobgar — siz",
          p: [
            "Kursda dasturlash shart emas: kodni topshiriqlaringiz boʻyicha ishlab chiqish agenti yozadi. Sizning ishingiz — vazifa qoʻyish, oʻzgarishlarni (diff) oʻqish va natijani qoʻlda tekshirish.",
          ],
          formula: "Oʻzgarish = topshiriq → tarmoq → diff → qoʻlda tekshirish → merge yoki revert",
          figure: {
            kind: "chain",
            title: "Bitta oʻzgarish yoʻli",
            start: "Agentga topshiriq",
            end: "Havola orqali prototip",
            items: ["Tarmoq", "Diff", "Qoʻlda tekshirish", "Merge yoki revert"],
          },
          list: [
            "Topshiriq = nima qilish + nimaga tegmaslik + 10 daqiqada qanday tekshirish.",
            "Agentning «tayyor» degani — tekshiruv emas: natijani oching va ssenariydan oʻting.",
            "API kaliti — serverdagi muhit oʻzgaruvchisida, hech qachon kodda va chatda emas.",
          ],
          example:
            "Keys topshirigʻi: «Tahlil jadvaliga „xato sababi“ ustunini qoʻsh; kirishni oʻzgartirma; oltin toʻplamdagi 3 ta yechimda tekshir». Agent tarmoqda ishladi, diffda 3 ta fayl, tekshiruvdan oʻtdi — merge.",
          practice:
            "Prototipingiz uchun ishlab chiqish agentiga birinchi topshiriqni formula boʻyicha yozing: nima qilish, nimaga tegmaslik, 10 daqiqada qanday tekshirish.",
        },
        {
          h: "2-qadam. Sifat: oltin toʻplamdagi raqamlar",
          p: [
            "Muvaffaqiyatli namoyish hech narsani isbotlamaydi. Sifat oltin toʻplamda — javoblari oldindan maʼlum boʻlgan misollarda — oʻlchanadi, asosiy metrika esa birinchi ishga tushirishdan oldin tanlanadi.",
          ],
          formula:
            "Recall = toʻgʻri topilgan ÷ barcha xatolar · Precision = toʻgʻri topilgan ÷ barcha koʻrsatilgan",
          figure: {
            kind: "stats",
            title: "Keys prototipini tekshirish",
            items: [
              {
                value: "90%",
                label: "Recall: kiritilgan 30 ta xatodan 27 tasi topildi",
                source: "27 ÷ 30",
              },
              {
                value: "84%",
                label: "Precision: koʻrsatilgan 32 ta joydan 27 tasi — haqiqiy xatolar",
                source: "27 ÷ 32",
              },
              {
                value: "7 / 7",
                label: "qizil jamoa hujumlari qaytarildi",
                source: "Maʼlumotlardagi matn — buyruq emas",
              },
            ],
          },
          list: [
            "Recall past — yordamchi xatolarni oʻtkazib yuboradi; Precision past — bekorga xavotir uygʻotadi.",
            "Raqamlardan keyin prototipga hujum qilinadi: maʼlumotlardagi matn — buyruq emas, maʼlumot.",
          ],
          example:
            "Keysning oltin toʻplami — 30 ta kiritilgan xatoli 20 ta sintetik yechim. Asosiy metrika — Recall: oʻtkazib yuborilgan xato ortiqcha tekshiruvdan qimmatroq.",
          practice:
            "Oltin toʻplamingizni tavsiflang: nechta misol, ulardagi qaysi javob toʻgʻri va qaysi metrika asosiy — Recall yoki Precision.",
        },
        {
          h: "3-qadam. M3. Aprobatsiya: birinchi ishtirokchidan oldin protokol",
          p: [
            "Testlar tizim ishlashini isbotlaydi, lekin u odamlarga yordam berishini emas. Buni odamlarda, birinchi ishtirokchidan oldin yozilgan va keyin oʻzgartirilmaydigan protokol boʻyicha tekshiradilar.",
          ],
          formula:
            "Protokol = M1 dagi gipoteza + «oldin / keyin» sxemasi + 10–20 ishtirokchi + metrika + rozilik va pilot",
          figure: {
            kind: "formula",
            title: "Keys protokoli",
            parts: [
              { label: "Gipoteza", value: "43 → 26 daqiqa, mezon 34" },
              { label: "Sxema", value: "Yordamchi bilan va usiz toʻplam, tartib almashadi" },
              { label: "Ishtirokchilar", value: "3 ta maktabdan 12 oʻqituvchi" },
              { label: "Metrika", value: "Toʻplamga ketgan daqiqalar va oʻtkazib yuborishlar" },
              { label: "Etika", value: "Rozilik va 1 oʻqituvchida pilot" },
            ],
          },
          list: [
            "Ishtirokchilar — maqsadli guruhdan, faqat tanishlar emas.",
            "Metrika M1 dagi baza qanday oʻlchangan boʻlsa, xuddi shunday oʻlchanadi.",
          ],
          practice:
            "Aprobatsiyangiz protokolini yozing: ishtirokchilar kim va nechta, qanday sxema va nimani oʻlchaysiz.",
        },
        {
          h: "3-qadam. Natija: samara va qoida boʻyicha hukm",
          p: [
            "Jadvalga barcha ishtirokchilar kiradi, hatto noqulaylari ham. Oʻrtacha qiymat tarqoqlik bilan hisoblanadi, hukmni esa taassurot emas, M1 da yozilgan qoida chiqaradi.",
          ],
          formula: "Samara = (oldin − keyin) ÷ oldin",
          figure: {
            kind: "equation",
            title: "Keys aprobatsiyasi: 12 oʻqituvchida toʻplamga ketgan daqiqalar",
            caption: "Yordamchi bilan 12 ishtirokchidan 11 tasi tezroq ishladi.",
            ops: ["−", "="],
            items: [
              { value: "43 daq", label: "yordamchisiz" },
              { value: "28 daq", label: "yordamchi bilan" },
              { value: "15 daq", label: "tejash: 15 ÷ 43 ≈ 35%" },
            ],
          },
          example:
            "28 daqiqa: 26 daqiqalik maqsadga erishilmadi, 34 mezonidan oshilmadi — hukm «qisman samara». Intervyular farqni tushuntirdi: oʻqituvchilar tahlilga hali ishonmagani uchun yechimlarni qayta oʻqigan.",
          practice:
            "Protokolga hukm qoidasini yozing: qaysi raqamlarda gipotezangiz tasdiqlanadi, qisman samara beradi yoki rad etiladi.",
        },
        {
          h: "4-qadam. M4. Hissa: mahsulot emas, bilim",
          p: [
            "Ishlaydigan prototip — hali fan emas. Ilmiy hissa — mahsulot nomi olib tashlansa ham toʻgʻri qoladigan yangi, tekshirsa boʻladigan bilim. U ablyatsiya bilan oʻlchanadi: bitta komponent oʻchiriladi va metrika qanchalik tushishi koʻriladi.",
          ],
          formula: "Komponent hissasi = u bilan metrika − usiz metrika",
          figure: {
            kind: "equation",
            title: "Keys ablyatsiyasi: oltin toʻplamdagi Recall",
            ops: ["−", "="],
            items: [
              { value: "90%", label: "xatolar xaritasi bilan" },
              { value: "67%", label: "xatolar xaritasisiz" },
              { value: "23 f. p.", label: "xatolar xaritasining hissasi" },
            ],
          },
          example:
            "Keys hissasi: tipik xatolarning aniq xaritasi oʻtkazib yuborishlarni oshirmasdan tahlil vaqtini qisqartiradi. Yordamchi nomi jumladan olib tashlandi — maʼno saqlanib qoldi.",
          practice:
            "Loyihangiz hissasini mahsulot nomisiz bitta jumlada yozing va ablyatsiya uchun oʻchiradigan komponentni ayting.",
        },
        {
          h: "4-qadam. Maqola: allaqachon qilingan ishdan",
          p: [
            "Maqola noldan yozilmaydi: uning boʻlimlari kurs natijalarida tayyor turibdi. Tadqiqot savolidan (RQ) boshlanadi va ish oʻz nomi bilan ataladi: 12 ishtirokchi — isbot emas, pilot tadqiqot.",
          ],
          formula: "Maqola (IMRaD) = Introduction + Methods + Results + Discussion",
          figure: {
            kind: "formula",
            title: "Boʻlimlar qayerdan olinadi",
            parts: [
              { label: "Introduction", value: "Muammo pasporti va analoglar" },
              { label: "Methods", value: "Aprobatsiya protokoli" },
              { label: "Results", value: "Aprobatsiya hisoboti" },
              { label: "Discussion", value: "Cheklovlar va keyingi qadam" },
            ],
          },
          example:
            "Keysning RQ savoli: tipik xatolarning aniq xaritasi matematika oʻqituvchilarining tahlil vaqti va oʻtkazib yuborishlar soniga qanday taʼsir qiladi?",
          practice:
            "Loyihangizning RQ savolini shablon boʻyicha yozing: [komponent] [kimning] [metrika]siga qanday taʼsir qiladi?",
        },
        {
          h: "5-qadam. M5. Toʻlovchi uchun puldagi foyda",
          p: [
            "Foydalanuvchi va xaridor — turli rollar: oʻqituvchi foydalanadi, maktab toʻlaydi. Xaridorga foyda pulda koʻrsatiladi, narx esa foydadan sezilarli darajada past boʻlishi kerak.",
          ],
          formula: "Oylik foyda = bitta ishdagi tejash × oyiga ishlar × soat narxi",
          figure: {
            kind: "equation",
            title: "Yordamchining xususiy maktab uchun oylik foydasi",
            ops: ["×", "=", "×", "="],
            items: [
              { value: "15 daq", label: "toʻplamdagi tejash" },
              { value: "52", label: "oyiga toʻplam" },
              { value: "13 soat", label: "oyiga" },
              { value: "5 000 ₸", label: "soat narxi" },
              { value: "65 000 ₸", label: "oylik foyda" },
            ],
          },
          example:
            "Obuna — oyiga 25 000 ₸, foyda esa 65 000 ₸: maktab toʻlaganidan 2,6 baravar koʻp oladi.",
          practice:
            "Loyihangiz xaridorini ayting, u uchun foydani oʻz raqamlaringiz bilan hisoblang va narxni foydadan past qoʻying.",
        },
        {
          h: "5-qadam. Iqtisodiyot va talabning isboti",
          p: [
            "Mijoz uni jalb qilish narxidan sezilarli koʻp pul keltirsa, biznes yashaydi. Talabni maqtov emas, odamlarning harakatlari isbotlaydi.",
          ],
          formula: "LTV = ARPU × marja × muddat; LTV ÷ CAC ≥ 3",
          figure: {
            kind: "equation",
            title: "Keysning LTV / CAC nisbati: moʻljal — kamida 3",
            ops: ["÷", "="],
            items: [
              { value: "264 000 ₸", label: "LTV: 25 000 ₸ × 0,88 × 12 oy" },
              { value: "60 000 ₸", label: "CAC: bitta maktabni jalb qilish" },
              { value: "4,4", label: "zaxira bilan oʻzini oqlaydi" },
            ],
          },
          list: [
            "Bozor pastdan yuqoriga hisoblanadi: mijozlar × narx × 12 oy.",
            "Talab zinapoyasi: intervyu → kutish roʻyxati → niyat xati → pullik pilot.",
          ],
          example:
            "Keys bozori — 75 maktab × 25 000 ₸ × 12 = yiliga 22,5 mln ₸: bu venchur kompaniya emas, kichik biznes, va bunday halol xulosa ham natija.",
          practice:
            "Loyihangizga talabni isbotlaydigan bitta harakatni tanlang — kutish roʻyxati, niyat xati yoki pullik pilot — va uni kim qilishini ayting.",
        },
        {
          h: "Shpargalka: kursning 10 formulasi",
          table: {
            head: ["Formula", "Qanday hisoblash", "Keys"],
            rows: [
              [
                "Muammo",
                "kim + vaziyat + nimani yoʻqotadi + qancha + qanchalik tez-tez",
                "matematika oʻqituvchisi, 10 ta ishga ≈ 40 daq, haftasiga 12 marta",
              ],
              ["Gipoteza", "baza → maqsad, mexanizm, rad etish mezoni", "43 → 26 daqiqa, mezon 34"],
              ["Narx", "chaqiruv narxi × ishga chaqiruvlar × ishlar", "0,004 $ × 2 × 10 = 0,08 $"],
              ["Recall", "toʻgʻri topilgan ÷ barcha xatolar", "27 ÷ 30 = 90%"],
              ["Precision", "toʻgʻri topilgan ÷ barcha koʻrsatilgan", "27 ÷ 32 ≈ 84%"],
              ["Samara", "(oldin − keyin) ÷ oldin", "(43 − 28) ÷ 43 ≈ 35%"],
              ["Hissa", "komponent bilan metrika − usiz", "90% − 67% = 23 f. p."],
              ["Foyda", "tejash × chastota × soat narxi", "13 soat × 5 000 ₸ = oyiga 65 000 ₸"],
              ["LTV ÷ CAC", "ARPU × marja × muddat ÷ CAC, kamida 3", "264 000 ÷ 60 000 = 4,4"],
              ["Bozor", "mijozlar × narx × 12 oy", "75 × 25 000 ₸ × 12 = 22,5 mln ₸"],
            ],
          },
          rule: "Inson hal qiladi va javob beradi: SI qoralama tayyorlaydi, siz uni tekshirasiz.",
        },
      ],
      terms: [
        [
          "Muammo",
          "Aniq bir insonning raqamlardagi yoʻqotishi: kim, qanday vaziyatda, nimani yoʻqotadi, qancha, qanchalik tez-tez",
        ],
        [
          "Oq dogʻ",
          "Odamlar uchun muhim, barcha analoglarda zaif va sizning qoʻlingizdan keladi; yangilikning asosi",
        ],
        [
          "Gipoteza",
          "Tekshiruvdan oldin yozilgan metrika, baza, maqsad, mexanizm va rad etish mezoni",
        ],
        ["Baseline", "Yechimdan oldingi, oʻlchov bilan olingan metrika qiymati"],
        ["Workflow", "Maʼlum qadamlar zanjiri, unda model — qadamlardan biri"],
        [
          "Ishlab chiqish agenti",
          "Topshiriqlaringiz boʻyicha kod yozadigan dastur; javobgar — siz",
        ],
        ["Oltin toʻplam", "Halol tekshiruv uchun javoblari oldindan maʼlum misollar"],
        [
          "Recall / Precision",
          "Barcha xatolar ichida topilganlar ulushi / topilganlar ichida toʻgʻrilari ulushi",
        ],
        ["Aprobatsiya", "Oldindan yozilgan protokol boʻyicha foydani odamlarda tekshirish"],
        ["Ablyatsiya", "Hissasini oʻlchash uchun bitta komponentni oʻchirish"],
        ["IMRaD", "Maqola tuzilmasi: Introduction, Methods, Results, Discussion"],
        ["LTV / CAC", "Mijoz butun vaqt davomida qancha keltiradi / uni jalb qilish qancha turadi"],
      ],
      templates: [
        {
          name: "Bir sahifalik loyiha rejasi",
          body: "1. Muammo: [kim] [vaziyat]da [qanchalik tez-tez] [qancha] yoʻqotadi\n2. Gipoteza: [metrika] [baza]dan [maqsad]gacha, chunki [mexanizm]; notoʻgʻri, agar [mezon]\n3. Sxema: kirish → [2–4 qadam] → natija; inson [nimani] hal qiladi; modelga [qanday maʼlumotlar] ketadi\n4. Sifat: [N] ta misoldan iborat oltin toʻplam; asosiy metrika — [Recall yoki Precision]\n5. Aprobatsiya: [kim], [N] ishtirokchi, [oldin / keyin] sxemasi, [metrika]ni oʻlchaymiz; hukm: [qoida]\n6. Hissa: [mahsulot nomisiz bilim]; ablyatsiya uchun [komponent]ni oʻchiramiz\n7. Xaridor: [kim toʻlaydi]; foyda oyiga [summa]; narx [summa]; talabni [harakat] isbotlaydi",
        },
        {
          name: "Formula boʻyicha gipoteza",
          body: "Biz ishonamizki, [kim] uchun [yechim] [metrika]ni [baza]dan [maqsad]gacha oʻzgartiradi, chunki [mexanizm]. Gipoteza notoʻgʻri, agar [mezon].",
        },
        {
          name: "Prompt: rejaning zaif joylarini top",
          body: "Mana loyihamning rejasi: [reja]. Uning eng zaif 3 joyini top: qayerda raqam yoʻq, qayerda raqam oʻlchovdan olinmagan, qayerda xulosa maʼlumotlardan kengroq. Yangi funksiyalar taklif qilma va rejani maqtama.",
        },
      ],
      practice: {
        title: "Bir sahifalik loyiha rejasi",
        minutes: 50,
        steps: [
          "1-qadam. Formulalar boʻyicha muammo va gipoteza; oʻlchovsiz baza baho deb belgilangan. (12 daq)",
          "2-qadam. «Kirish → qadamlar → natija» sxemasi, agentga birinchi topshiriq va oltin toʻplam. (15 daq)",
          "3-qadam. Aprobatsiya protokoli va hukm qoidasi. (10 daq)",
          "4-qadam. Bitta jumladagi hissa va RQ. (5 daq)",
          "5-qadam. Xaridor, puldagi foyda, narx va talabni isbotlaydigan harakat. (8 daq)",
        ],
        deliverable:
          "Bir sahifalik loyiha rejasi: kurs formulalari boʻyicha 7 qator — muammodan xaridorgacha.",
      },
      homework: [
        "1-qadam. Kasbingizdagi bitta odamdan muammo vaqtini olgan oxirgi holat haqida soʻrang va uning raqamlarini yozing: qancha va qanchalik tez-tez.",
        "5-qadam. Rejadagi har bir raqamni belgilang: oʻlchov, baho yoki boʻsh — va boʻsh katakni kursning qaysi darsi yopishini yozing.",
      ],
      checklist: [
        "Muammo formula boʻyicha yozilgan: kim, vaziyat, nimani yoʻqotadi, qancha, qanchalik tez-tez.",
        "Gipotezada baza, maqsad, mexanizm va rad etish mezoni bor.",
        "Sxemada model nima qilishi, inson nimani hal qilishi va modelga qanday maʼlumotlar ketishi koʻrinadi.",
        "Oltin toʻplam tavsiflangan va asosiy sifat metrikasi tanlangan.",
        "Aprobatsiya protokolida ishtirokchilar, sxema, metrika va hukm qoidasi bor.",
        "Hissa mahsulot nomisiz yozilgan, RQ bor.",
        "Foyda pulda hisoblangan, xaridor, narx va talabni isbotlaydigan harakat aytilgan.",
      ],
      mistakes: [
        "Texnologiyadan boshlash: «agent yarataman» deyish, u kimning yoʻqotishini qisqartirishini bilmasdan.",
        "Bazani oʻlchovdan emas, intervyudan olish.",
        "Rad etish mezonini maʼlumotlardan keyin oʻylab topish.",
        "Workflow yetarli boʻlgan joyda avtonom agent qurish.",
        "Tejashni «oldin» emas, «keyin» qiymatiga boʻlish va oshirilgan samara olish.",
        "Foydalanuvchini xaridor bilan adashtirish va «qancha toʻlagan boʻlardingiz?» deb soʻrash.",
      ],
      quiz: [
        {
          q: "Intervyudagi qaysi savol xushmuomala javob emas, raqam beradi?",
          options: [
            "Ishlarni tahlil qilish uchun SI-yordamchidan foydalanarmidingiz?",
            "Oxirgi marta ishlar toʻplamini tahlil qilish necha daqiqa oldi?",
            "Ishlarni tahlil qilish koʻp vaqt olishiga qoʻshilasizmi?",
          ],
          correct: 1,
          why: "Yaqin oʻtmish haqidagi savol raqam beradi. Kelajak va rozilik haqidagi savollar xushmuomalalikni yigʻadi.",
        },
        {
          q: "Maqsad — 26 daqiqa, rad etish mezoni — 34. Aprobatsiya 28 daqiqa koʻrsatdi, oʻtkazib yuborishlar 13% dan oshmadi. Hukm qanday?",
          options: ["Gipoteza tasdiqlandi", "Qisman samara", "Gipoteza rad etildi"],
          correct: 1,
          why: "Maqsadga erishilmadi, lekin mezondan oshilmadi: M1 da yozilgan qoida shunday hal qiladi.",
        },
        {
          q: "Tahlil qadamlari har bir yechim uchun bir xil. MVP da nima qurish kerak?",
          options: [
            "Qadamlarni oʻzi tanlaydigan avtonom agent",
            "Model qadamlardan biri boʻlgan qadamlar zanjiri (workflow)",
            "Bir-biri bilan bahslashadigan bir nechta agent",
          ],
          correct: 1,
          why: "Yoʻl oldindan maʼlum boʻlsa, workflow oddiyroq, arzonroq va ishonchliroq. Agent keyingi qadam oraliq natijaga bogʻliq boʻlganda kerak.",
        },
        {
          q: "Toʻplamda 30 ta kiritilgan xato bor. Yordamchi 32 ta joyni koʻrsatdi, ulardan 27 tasi toʻgʻri. Recall nechaga teng?",
          options: ["90%", "84%", "27%"],
          correct: 0,
          why: "Recall = toʻgʻri topilgan ÷ barcha xatolar = 27 ÷ 30 = 90%. 27 ÷ 32 ≈ 84% — bu Precision.",
        },
        {
          q: "Yordamchisiz tahlil 43 daqiqa, yordamchi bilan esa 28 daqiqa oldi. Samara nechaga teng?",
          options: ["15%", "35%", "54%"],
          correct: 1,
          why: "Samara = (43 − 28) ÷ 43 ≈ 35%. «Oldin» qiymatiga boʻlinadi: 15 ÷ 28 ≈ 54% — baza xatosi.",
        },
        {
          q: "Xatolar xaritasi bilan Recall — 90%, usiz — 67%. Xatolar xaritasining hissasi qancha?",
          options: ["67 f. p.", "157%", "23 f. p."],
          correct: 2,
          why: "Hissa = komponent bilan metrika − usiz: 90 − 67 = 23 foiz punkti.",
        },
        {
          q: "Tejash — toʻplamda 15 daqiqa, oyiga 52 ta toʻplam, oʻqituvchining bir soati 5 000 ₸ turadi. Oylik foyda qancha?",
          options: ["65 000 ₸", "260 000 ₸", "3 900 000 ₸"],
          correct: 0,
          why: "15 × 52 = 780 daqiqa = 13 soat; 13 × 5 000 ₸ = 65 000 ₸. Avval daqiqalar soatga aylantiriladi.",
        },
        {
          q: "Talabni eng kuchli nima isbotlaydi?",
          options: [
            "Taqdimotdagi maqtov",
            "«Albatta sotib olamiz» degan vaʼda",
            "Imzolangan niyat xati yoki pullik pilot",
          ],
          correct: 2,
          why: "Odamlarning soʻzi emas, qilgan ishi hisobga olinadi.",
        },
      ],
    },
  ],
};
