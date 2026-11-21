import { describe, expect, it } from "vitest";
import { siteGate } from "@/lib/site-gate";

const env = { SITE_PASSWORD: "класс-42" };

describe("site gate", () => {
  it("is open when no password is set", async () => {
    expect(await siteGate(new Request("https://x.dev/course"), {})).toBeNull();
  });

  it("shows the password page, rejects a wrong password and admits the right one", async () => {
    const page = await siteGate(new Request("https://x.dev/course?a=1"), env);
    expect(page?.status).toBe(401);
    expect(await page?.text()).toContain('value="/course?a=1"');

    const post = (password: string) =>
      siteGate(
        new Request("https://x.dev/__gate", {
          method: "POST",
          body: new URLSearchParams({ password, next: "/course" }),
        }),
        env,
      );
    expect((await post("нет"))?.status).toBe(401);

    const ok = await post("класс-42");
    expect(ok?.status).toBe(303);
    expect(ok?.headers.get("location")).toBe("/course");
    const cookie = ok?.headers.get("set-cookie")?.split(";")[0] ?? "";

    const after = await siteGate(new Request("https://x.dev/course", { headers: { cookie } }), env);
    expect(after).toBeNull();
    const rpc = await siteGate(new Request("https://x.dev/_rpc", { method: "POST" }), env);
    expect(rpc?.status).toBe(401);
  });
});
