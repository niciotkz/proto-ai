// The message check of the Күміс университет guide. It runs in the browser on the signs the
// guide teaches, so the text never leaves the page and the check works offline.
// Patterns cover Russian and Kazakh, whatever the site language is. `\b` does not see Cyrillic
// as letters, so word edges are written as (?<!\p{L}) and (?!\p{L}).
import {
  analyzeLink,
  findLinks,
  findPhones,
  type LinkReport,
  type PhoneReport,
} from "./kumis-links";

export const flagIds = [
  "code",
  "card",
  "transfer",
  "urgency",
  "secrecy",
  "fakeLink",
  "link",
  "prize",
  "authority",
  "relative",
  "documents",
  "courier",
  "remoteApp",
  "foreignNumber",
] as const;
export type Flag = (typeof flagIds)[number];

type Pattern = { re: RegExp; weight: number };

// Signs found by words. fakeLink and foreignNumber come from the link and phone analysis.
const patterns: Partial<Record<Flag, Pattern>> = {
  code: {
    re: /код\p{L}*\s+(из|в|подтвержд|с)|(смс|sms)[\s-]*код|продиктуй|парол|cvv|cvc|три цифры|пин[\s-]?код|(?<!\p{L})pin(?!\p{L})|растау код|құпиясөз|кодты (айт|жібер|енгіз)|кодын|(пришли|перешли|отправь) код/iu,
    weight: 3,
  },
  card: {
    re: /(номер|данн\p{L}*|реквизит\p{L}*)\s+(вашей\s+)?карт|карт\p{L}*\s+(деректер|нөмір)|оборот\p{L}* карты|картаның артындағы/iu,
    weight: 3,
  },
  transfer: {
    re: /переве(ди|дите|сти)|перевод\p{L}*\s+на|предоплат|оплат(ите|и)(?!\p{L})|залог|комисси|госпошлин|(безопасн|защищ[её]нн)\p{L}* сч[её]т|аудар(ыңыз|ып|шы)|төле(ңіз|ші)|алдын ала төлем|кепілақы|қауіпсіз шот/iu,
    weight: 2,
  },
  urgency: {
    re: /срочно|немедленно|последний день|в течение \d+|только сегодня|иначе|будет (отключ|заблокир|списан)|заблокир|шұғыл|тез арада|соңғы күн|тек бүгін|әйтпесе|бұғатта/iu,
    weight: 1,
  },
  secrecy: {
    re: /никому не (говор|сообщ|рассказ)|не (говорите|звоните|сообщайте) (родн|близк|никому|в банк)|это секрет|ешкімге айтпа|туыстарға (айтпа|хабарласпа)/iu,
    weight: 2,
  },
  prize: {
    re: /выиграл|(?<!\p{L})приз|розыгрыш|компенсаци|вам положен|гарантирован\p{L}* доход|без риска|\d+\s?% (в|за) (месяц|день)|ұтып ал|сыйлық|өтемақы|кепілді табыс|тәуекелсіз/iu,
    weight: 2,
  },
  authority: {
    re: /служб\p{L}* безопасности|следовател|полици|милици|прокуратур|соцзащит|пенсионн\p{L}* фонд|казпочт|қазпошта|(?<!\p{L})оператор|поддержк|қауіпсіздік қызметі|тергеуші/iu,
    weight: 1,
  },
  relative: {
    re: /(?<!\p{L})(мам|пап|бабуш|дедуш|сынок|внук|апа|әже|ата|балаң)\p{L}*[\s\S]{0,80}(авари|в беде|беда|задерж|больниц|апат|қиындық|аурухана)|сбил\p{L}* человека|адамды қағып/iu,
    weight: 3,
  },
  documents: {
    re: /паспорт|удостоверени|селфи с|фото документ|жеке куәлік|құжаттардың суретін|(?<!\p{L})(эцп|эцқ)(?!\p{L})/iu,
    weight: 2,
  },
  courier: {
    re: /(курьер|водител)\p{L}*[\s\S]{0,60}(деньг|наличн|ақша)|(деньг|наличн|ақша)\p{L}*[\s\S]{0,60}(курьер|водител|жүргізуші)|отдайте деньги|передайте (деньги|наличные)/iu,
    weight: 2,
  },
  remoteApp: {
    re: /anydesk|rustdesk|teamviewer|rudesktop|(установите|скачайте) (приложение|программу)|қосымша(ны)? орнатыңыз/iu,
    weight: 3,
  },
};

const weights: Record<"fakeLink" | "link" | "foreignNumber", number> = {
  fakeLink: 3,
  link: 1,
  foreignNumber: 1,
};

// Words that point to a topic of the guide, so the reader can open the matching page.
const topicWords: Record<string, RegExp> = {
  post: /посылк|казпочт|қазпошта|сәлемдеме|трек|доставк|жеткізу/giu,
  "bank-call": /банк|служб\p{L}* безопасности|қауіпсіздік қызметі|карт\p{L}* (заблок|бұғат)/giu,
  relative: /авари|в беде|сбил|апат|қиындыққа|следовател|тергеуші/giu,
  social: /пенси|соцзащит|соцфонд|зейнетақы|1414|выплат|төлемақы/giu,
  "online-shop": /магазин|скидк|акци|дүкен|жеңілдік/giu,
  messenger: /whatsapp|telegram|ватсап|голосу|проголосу|дауыс бер/giu,
  investment: /инвест|крипт|доход|заработ|табыс|биткоин/giu,
  loan: /кредит|займ|микрозайм|несие/giu,
  medicine: /анализ|врач|поликлиник|медосмотр|дәрігер|емхана|(?<!\p{L})бад(?!\p{L})/giu,
  yandex: /яндекс|yandex/giu,
  "phone-number": /оператор|номер будет|отключ\p{L}* номер|нөміріңіз|сим-?карт/giu,
  vacancies: /ваканси|работа на дому|работ[уа] курьер|собеседовани|жұмыс|бос орын/giu,
  "social-media": /instagram|инстаграм|розыгрыш|ұтыс|одноклассник/giu,
  door: /газов|счётчик|счетчик|газшы|есептегіш/giu,
};

export type Verdict = "likely" | "careful" | "none";
export type CheckResult = {
  flags: Flag[];
  verdict: Verdict;
  links: LinkReport[];
  phones: PhoneReport[];
  topics: string[];
  marks: { start: number; end: number }[];
};

export function checkMessage(text: string): CheckResult {
  const links = findLinks(text).map(({ url, index }) => ({ ...analyzeLink(url), index }));
  const phones = findPhones(text);
  const found = new Set<Flag>();
  for (const id of flagIds) if (patterns[id]?.re.test(text)) found.add(id);
  if (links.length) found.add("link");
  if (links.some((link) => link.verdict === "suspicious")) found.add("fakeLink");
  if (phones.some((phone) => phone.country !== "kz")) found.add("foreignNumber");
  const flags = flagIds.filter((id) => found.has(id));
  const score = flags.reduce(
    (sum, id) => sum + (patterns[id]?.weight ?? weights[id as keyof typeof weights]),
    0,
  );

  const topics = Object.entries(topicWords)
    .map(([id, re]) => [id, [...text.matchAll(re)].length] as const)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([id]) => id);

  // The fragments that raised a sign, for the highlighted copy of the message.
  const spans: { start: number; end: number }[] = [];
  for (const id of flags) {
    const pattern = patterns[id];
    if (!pattern) continue;
    for (const match of text.matchAll(new RegExp(pattern.re.source, `${pattern.re.flags}g`))) {
      if (match[0]) spans.push({ start: match.index, end: match.index + match[0].length });
    }
  }
  for (const link of links) {
    if (link.verdict !== "official")
      spans.push({ start: link.index, end: link.index + link.url.length });
  }
  for (const phone of phones) {
    if (phone.country !== "kz") spans.push({ start: phone.index, end: phone.index + phone.length });
  }
  spans.sort((a, b) => a.start - b.start);
  const marks: { start: number; end: number }[] = [];
  for (const span of spans) {
    const last = marks[marks.length - 1];
    if (last && span.start <= last.end) last.end = Math.max(last.end, span.end);
    else marks.push({ ...span });
  }

  return {
    flags,
    verdict: score >= 4 ? "likely" : score >= 1 ? "careful" : "none",
    links: links.map(({ index: _index, ...link }) => link),
    phones: phones.map(({ index: _index, length: _length, ...phone }) => phone),
    topics,
    marks,
  };
}

// Splits the text into plain and marked pieces for display.
export function highlight(text: string, marks: { start: number; end: number }[]) {
  const pieces: { text: string; marked: boolean }[] = [];
  let at = 0;
  for (const mark of marks) {
    if (mark.start > at) pieces.push({ text: text.slice(at, mark.start), marked: false });
    pieces.push({ text: text.slice(mark.start, mark.end), marked: true });
    at = mark.end;
  }
  if (at < text.length) pieces.push({ text: text.slice(at), marked: false });
  return pieces;
}
