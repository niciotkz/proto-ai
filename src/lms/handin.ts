// The project hand-in for the second rating (РК2): five links a student collects in one place.
// Shared by the server (validation) and the pages (the same check before saving).

export const handinItems = ["github", "deploy", "slides", "video", "report"] as const;
export type HandinItem = (typeof handinItems)[number];
export type Handin = Record<HandinItem, string> & { updatedAt: string | null };

export const emptyHandin: Handin = {
  github: "",
  deploy: "",
  slides: "",
  video: "",
  report: "",
  updatedAt: null,
};

const githubRepo = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/;
const httpsLink = /^https:\/\/[^\s/?#]+\.[^\s/?#]+(?:[/?#]\S*)?$/;

// GitHub must point at a repository; the other links may live anywhere (Cloudflare, Google Drive,
// YouTube, Canva…), as long as they are https.
export function handinUrlOk(item: HandinItem, url: string) {
  if (url.length > 300) return false;
  return item === "github" ? githubRepo.test(url) : httpsLink.test(url);
}

export const handinCount = (handin: Handin) => handinItems.filter((item) => handin[item]).length;
