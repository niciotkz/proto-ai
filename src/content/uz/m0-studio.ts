import type { StudioStep } from "../types";

// Uzbek version of src/content/m0-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in either language.
export const m0Studio: Record<string, StudioStep[]> = {
  "m0-l1": [
    {
      example: [
        [
          "Muammo",
          "Matematika oʻqituvchisi 10 ta ishdan iborat toʻplamni tahlil qilishga taxminan 40 daqiqa sarflaydi, haftasiga 12 ta toʻplam (3 ta intervyu).",
        ],
        [
          "Gipoteza",
          "Yordamchi oʻtkazib yuborishlarni koʻpaytirmasdan tahlilni 43 daqiqadan 26 daqiqaga qisqartiradi; agar 34 daqiqadan koʻp qolsa, gipoteza notoʻgʻri.",
        ],
      ],
      fields: [
        {
          id: "problem",
          label: "Muammo",
          hint: "Kim → qachon → nimani yoʻqotadi → qancha → qanchalik tez-tez",
        },
        {
          id: "hypothesis",
          label: "Gipoteza",
          hint: "Metrika: baza → maqsad va xato qilganingizni tan oladigan chegara",
        },
      ],
    },
    {
      example: [
        ["Kirish", "Oʻquvchi yechimining ismi va sinfi koʻrsatilmagan matni."],
        [
          "Qadamlar",
          "Xatoli qadamni topish → xatolar xaritasi boʻyicha sababini aytish → keyingi topshiriqni taklif qilish.",
        ],
        [
          "Inson hal qiladi",
          "Oʻqituvchi tahlilni tekshiradi va topshiriqni oʻquvchiga oʻzi yuboradi.",
        ],
      ],
      fields: [
        {
          id: "steps",
          label: "Yordamchi nima qiladi",
          hint: "Kirish → 2–4 qadam → natija. Qadamlar har safar bir xil boʻlsa, bu workflow",
        },
        {
          id: "human",
          label: "Inson nimani hal qiladi",
          hint: "Qaytarib boʻlmaydigan harakatlar va yakuniy qarorlar — faqat inson tugmasi bilan",
        },
        {
          id: "data",
          label: "Modelga qanday maʼlumotlar beriladi",
          hint: "Faqat anonimlashtirilgan yoki sintetik",
        },
      ],
    },
    {
      example: [
        ["Ishtirokchilar", "Uchta maktabdan 12 nafar matematika oʻqituvchisi."],
        ["Sxema", "Bitta toʻplam yordamchi bilan, boshqasi usiz; tartib almashlab turiladi."],
        [
          "Nimani oʻlchaymiz",
          "Bitta toʻplamga ketgan daqiqalar va oʻtkazib yuborilgan xato sabablari.",
        ],
      ],
      fields: [
        {
          id: "people",
          label: "Ishtirokchilar kim va nechta",
          hint: "Faqat tanishlar emas, maqsadli guruhdan 10–20 kishi",
        },
        {
          id: "measure",
          label: "Nimani va qanday oʻlchaysiz",
          hint: "Gipotezadagi metrikani — bazani oʻlchagan usulda",
        },
      ],
    },
    {
      example: [
        [
          "Ilmiy hissa",
          "Tipik xatolarning aniq xaritasi oʻtkazib yuborishlarni koʻpaytirmasdan tahlil vaqtini qisqartiradi.",
        ],
        ["Tekshiruv", "Xatolar xaritasisiz oltin toʻplamdagi Recall 90% dan 67% ga tushadi."],
      ],
      fields: [
        {
          id: "contribution",
          label: "Ilmiy hissa bitta jumlada",
          hint: "Mahsulot nomini olib tashlang: maʼno saqlanib qolishi kerak",
        },
      ],
    },
    {
      example: [
        ["Xaridor", "Xususiy maktab; foydalanuvchi — oʻqituvchi."],
        ["Foyda va narx", "25 000 ₸ obuna evaziga oyiga taxminan 65 000 ₸ foyda."],
        ["Talab dalili", "Maktabning niyat xati."],
      ],
      fields: [
        {
          id: "buyer",
          label: "Kim va nima uchun toʻlaydi",
          hint: "Foydalanuvchi va xaridor turli odamlar boʻlishi mumkin",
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
