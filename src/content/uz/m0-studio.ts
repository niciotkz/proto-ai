import type { StudioStep } from "../types";

// Uzbek version of src/content/m0-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in either language.
export const m0Studio: Record<string, StudioStep[]> = {
  "m0-l1": [
    {
      example: [
        [
          "Muammo",
          "Matematika oʻqituvchisi 10 ta ishdan iborat toʻplamni tahlil qilganda xatolarni qidirishga taxminan 40 daqiqa sarflaydi, haftasiga 12 ta toʻplam.",
        ],
        [
          "Gipoteza",
          "Yordamchi tahlilni 43 daqiqadan 26 daqiqagacha qisqartiradi, chunki xatoning qadami va sababini oldindan belgilaydi; 34 daqiqadan koʻp boʻlsa, notoʻgʻri.",
        ],
      ],
      fields: [
        {
          id: "problem",
          label: "Muammo",
          hint: "Kim + vaziyat + nimani yoʻqotadi + qancha + qanchalik tez-tez",
        },
        {
          id: "hypothesis",
          label: "Gipoteza",
          hint: "Metrika: baza → maqsad, mexanizm va rad etish mezoni",
        },
      ],
    },
    {
      example: [
        [
          "Sxema",
          "Ismsiz yechim → xatoli qadam → 20 ta xato xaritasi boʻyicha sabab → keyingi topshiriq; oʻqituvchi yuboradi.",
        ],
        [
          "Agentga topshiriq",
          "«„Xato sababi“ ustunini qoʻsh; kirishni oʻzgartirma; oltin toʻplamdagi 3 ta yechimda tekshir».",
        ],
        [
          "Sifat",
          "20 ta sintetik yechim, 30 ta xato; asosiy metrika — Recall: 90%, Precision 84%.",
        ],
      ],
      fields: [
        {
          id: "steps",
          label: "Yordamchi sxemasi",
          hint: "Kirish → 2–4 qadam → natija; inson nimani hal qiladi",
        },
        {
          id: "data",
          label: "Modelga qanday maʼlumotlar ketadi",
          hint: "Faqat anonimlashtirilgan yoki sintetik",
        },
        {
          id: "task",
          label: "Ishlab chiqish agentiga birinchi topshiriq",
          hint: "Nima qilish + nimaga tegmaslik + 10 daqiqada qanday tekshirish",
        },
        {
          id: "quality",
          label: "Oltin toʻplam va asosiy metrika",
          hint: "Nechta misol, qaysi javob toʻgʻri; Recall yoki Precision",
        },
      ],
    },
    {
      example: [
        ["Ishtirokchilar", "3 ta maktabdan 12 matematika oʻqituvchisi; 1 oʻqituvchida pilot."],
        [
          "Sxema va metrika",
          "Yordamchi bilan va usiz toʻplam, tartib almashadi; toʻplamga ketgan daqiqalar va oʻtkazib yuborishlar.",
        ],
        [
          "Hukm",
          "43 → 28 daqiqa, samara ≈ 35%: 26 daqiqalik maqsadga erishilmadi, 34 mezonidan oshilmadi.",
        ],
      ],
      fields: [
        {
          id: "people",
          label: "Ishtirokchilar kim va nechta",
          hint: "Maqsadli guruhdan 10–20 kishi, faqat tanishlar emas",
        },
        {
          id: "measure",
          label: "Sxema va metrika",
          hint: "«Oldin / keyin»; metrika baza qanday oʻlchangan boʻlsa, shunday oʻlchanadi",
        },
        {
          id: "verdict",
          label: "Hukm qoidasi",
          hint: "Qaysi raqamlarda gipoteza tasdiqlanadi, qisman tasdiqlanadi, rad etiladi",
        },
      ],
    },
    {
      example: [
        [
          "Hissa",
          "Tipik xatolarning aniq xaritasi oʻtkazib yuborishlarni oshirmasdan tahlil vaqtini qisqartiradi.",
        ],
        ["Ablyatsiya", "Xatolar xaritasisiz Recall 90% dan 67% gacha tushadi: hissa — 23 f. p."],
        [
          "RQ",
          "Xatolarning aniq xaritasi matematika oʻqituvchilarining tahlil vaqti va oʻtkazib yuborishlariga qanday taʼsir qiladi?",
        ],
      ],
      fields: [
        {
          id: "contribution",
          label: "Bitta jumlada hissa",
          hint: "Mahsulot nomisiz; ablyatsiya uchun qaysi komponentni oʻchirasiz",
        },
        {
          id: "rq",
          label: "Tadqiqot savoli (RQ)",
          hint: "[Komponent] [kimning] [metrika]siga qanday taʼsir qiladi?",
        },
      ],
    },
    {
      example: [
        ["Xaridor", "Xususiy maktab; foydalanuvchi — oʻqituvchi."],
        [
          "Foyda va narx",
          "15 daq × 52 toʻplam = 13 soat × 5 000 ₸ = oyiga 65 000 ₸; obuna 25 000 ₸.",
        ],
        ["Talab", "Maktabning niyat xati."],
      ],
      fields: [
        {
          id: "buyer",
          label: "Kim toʻlaydi",
          hint: "Foydalanuvchi va xaridor turli odamlar boʻlishi mumkin",
        },
        {
          id: "value",
          label: "Puldagi foyda va narx",
          hint: "Tejash × chastota × soat narxi; narx foydadan past",
        },
        {
          id: "proof",
          label: "Talabni isbotlaydigan harakat",
          hint: "Kutish roʻyxati, niyat xati, pullik pilot — maqtov emas",
        },
      ],
    },
  ],
};
