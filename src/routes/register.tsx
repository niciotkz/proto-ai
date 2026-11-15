import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { AuthLayout, Field, inputClass } from "@/components/lms/auth-layout";
import { GoogleButton, OrDivider } from "@/components/lms/google-button";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { errorText, forgetLmsStatus } from "@/lms/client";
import { homeFor } from "@/lms/guards";
import { rpc } from "@/lms/rpc";

export const Route = createFileRoute("/register")({
  validateSearch: z.object({ code: z.string().optional() }),
  staticData: { chrome: "bare" },
  head: ({ match }) => ({
    meta: [{ title: `${match.context.locale === "kk" ? "Тіркелу" : "Регистрация"} | Proto AI` }],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const { lms, locale } = useI18n();
  const search = Route.useSearch();
  const { lms: status } = Route.useRouteContext();
  const router = useRouter();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", code: search.code ?? "" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const setup = status.needsSetup;

  async function finishGoogle(credential: string) {
    setBusy(true);
    setError(null);
    try {
      const code = form.code.trim();
      const { role } = await rpc("auth.google", {
        credential,
        locale,
        ...(code ? { code } : {}),
      });
      forgetLmsStatus();
      await router.invalidate();
      await navigate({ to: homeFor(role) });
    } catch (caught) {
      setError(errorText(lms, caught));
    } finally {
      setBusy(false);
    }
  }

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  if (status.backend === "offline") {
    return (
      <AuthLayout>
        <h1 className="font-display text-3xl font-bold tracking-tight">{lms.auth.registerTitle}</h1>
        <p className="mt-3 text-muted-foreground">{lms.auth.offline}</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
        {setup ? lms.auth.setupTitle : lms.auth.registerTitle}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {setup ? lms.auth.setupText : lms.auth.registerText}
      </p>
      {status.google && (
        <div className="mt-8">
          <GoogleButton
            clientId={status.google}
            locale={locale}
            mode="signup"
            onCredential={(credential) => void finishGoogle(credential)}
            onError={() => setError(lms.errors.google_invalid)}
          />
          {!setup && (
            <p className="mt-3 text-center text-xs text-muted-foreground">{lms.auth.googleCode}</p>
          )}
          <OrDivider label={lms.auth.orEmail} />
        </div>
      )}
      <form
        className={status.google ? "space-y-4" : "mt-8 space-y-4"}
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError(null);
          try {
            const code = form.code.trim();
            const { role } = await rpc("auth.register", {
              name: form.name,
              email: form.email,
              password: form.password,
              locale,
              ...(code ? { code } : {}),
            });
            forgetLmsStatus();
            await router.invalidate();
            await navigate({ to: homeFor(role) });
          } catch (caught) {
            setError(errorText(lms, caught));
          } finally {
            setBusy(false);
          }
        }}
      >
        <Field label={lms.auth.name}>
          <input
            className={inputClass}
            required
            minLength={2}
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
          />
        </Field>
        <Field label={lms.auth.email}>
          <input
            className={inputClass}
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
          />
        </Field>
        <Field label={lms.auth.password} hint={lms.auth.passwordHint}>
          <input
            className={inputClass}
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password}
            onChange={update("password")}
          />
        </Field>
        {!setup && (
          <Field label={lms.auth.code} hint={lms.auth.codeHint}>
            <input
              className={`${inputClass} font-mono uppercase tracking-widest`}
              value={form.code}
              onChange={update("code")}
            />
          </Field>
        )}
        {error && (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
        )}
        <Button type="submit" size="lg" className="h-11 w-full rounded-xl" disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {lms.auth.signUp}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {lms.auth.haveAccount}{" "}
        <Link to="/login" search={{}} className="font-medium text-primary hover:underline">
          {lms.auth.signIn}
        </Link>
      </p>
    </AuthLayout>
  );
}
