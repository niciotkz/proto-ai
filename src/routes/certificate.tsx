import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Award, Printer } from "lucide-react";

import { LogoMark } from "@/components/lms/brand";
import { QrCode } from "@/components/lms/qr";
import { PageHeader, Panel, Ring } from "@/components/lms/ui";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useAction } from "@/lms/client";
import { maxCourseScore } from "@/lms/course";
import { formatFullDate } from "@/lms/format";
import { requireUser } from "@/lms/guards";
import { rpc } from "@/lms/rpc";
import { titleWord } from "@/lms/strings/titles";

export const Route = createFileRoute("/certificate")({
  beforeLoad: ({ context, location }) => {
    requireUser(context, location.href);
  },
  loader: () => rpc("learn.certificate"),
  head: ({ match }) => ({
    meta: [{ title: `${titleWord(match.context.locale, "certificate")} | Proto AI` }],
  }),
  component: CertificatePage,
});

function CertificatePage() {
  const { lms, content, locale } = useI18n();
  const data = Route.useLoaderData();
  const user = Route.useRouteContext({ select: (context) => context.lms.user });
  const router = useRouter();
  const run = useAction();
  const c = lms.certificate;
  const certificate = data.certificate;
  const track = content.tracks.find((item) => item.id === (certificate?.track_id ?? user?.trackId));
  const verifyUrl =
    certificate && typeof window !== "undefined"
      ? `${window.location.origin}/verify/${certificate.id}`
      : "";

  if (!certificate) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <PageHeader title={c.title} subtitle={c.subtitle} />
        <Panel>
          <div className="flex flex-wrap items-center gap-6">
            <Ring value={data.total ? data.done / data.total : 0} size={110}>
              <span className="font-display text-2xl font-bold">
                {data.total ? Math.round((data.done / data.total) * 100) : 0}%
              </span>
            </Ring>
            <div className="space-y-1 text-sm">
              <p className="font-display text-lg font-semibold">{track?.title}</p>
              <p className="text-muted-foreground">{c.progress(data.done, data.total)}</p>
              <p className="text-muted-foreground">{c.attendance(data.attendance)}</p>
            </div>
          </div>
          <Button
            className="mt-6"
            disabled={!data.eligible}
            onClick={async () => {
              if (await run(() => rpc("learn.issueCertificate"))) await router.invalidate();
            }}
          >
            <Award />
            {data.eligible ? c.issue : c.notYet}
          </Button>
        </Panel>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="print-hide flex justify-end">
        <Button onClick={() => window.print()}>
          <Printer />
          {c.print}
        </Button>
      </div>
      <article className="relative overflow-hidden rounded-[2rem] border-[10px] border-double border-primary/30 bg-white p-10 text-[oklch(0.25_0.06_260)] shadow-2xl sm:p-14">
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-gradient-to-br from-primary/20 to-chart-5/20 blur-2xl" />
        <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-gradient-to-br from-chart-2/20 to-primary/10 blur-2xl" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-3">
              <LogoMark className="size-12" />
              <span className="font-display text-xl font-extrabold">Proto AI</span>
            </span>
            <span className="font-mono text-xs text-slate-500">№ {certificate.id}</span>
          </div>
          <p className="mt-12 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            {c.heading}
          </p>
          <p className="mt-6 text-slate-500">{c.confirms}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {user?.name}
          </h1>
          <p className="mt-4 text-lg">
            {c.completed} <span className="font-semibold text-primary">«{track?.title}»</span>
          </p>
          <p className="text-slate-500">{c.of}</p>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-1 text-sm">
              <p className="font-medium">{c.score(certificate.score, maxCourseScore)}</p>
              <p>{c.attendance(certificate.attendance)}</p>
              <p className="text-slate-500">
                {c.issued(formatFullDate(certificate.issued_at, locale))}
              </p>
            </div>
            {verifyUrl && (
              <div className="text-center">
                <QrCode value={verifyUrl} label={c.verify} className="size-28" />
                <p className="mt-1 text-[11px] text-slate-500">{c.verify}</p>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
