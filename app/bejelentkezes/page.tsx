"use client";

import Link from "next/link";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { authError } from "../../lib/supabase/config";
import { safeNext } from "../../lib/safe-next";
import { DEMO_COOKIE, clearDemoCookie } from "../../lib/demo";
import { AuthShell } from "../../components/auth/auth-shell";
import {
  AuthField,
  AuthPasswordField,
  AuthSubmit,
  AuthDivider,
  AuthAlert,
} from "../../components/auth/auth-form";
import { Arrow } from "../../components/forms/flow";

function BejelentkezesInner() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(
    params.get("error") === "auth" ? "A bejelentkezés nem sikerült. Próbáld újra." : "",
  );
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError) {
      setLoading(false);
      setError(
        signInError.message.toLowerCase().includes("invalid")
          ? "Hibás email cím vagy jelszó."
          : signInError.message.toLowerCase().includes("confirm")
            ? "Erősítsd meg az email címedet a belépés előtt."
            : authError("A bejelentkezés nem sikerült. Próbáld újra."),
      );
      return;
    }
    clearDemoCookie();
    router.push(next);
    router.refresh();
  }

  function handleDemo() {
    document.cookie = `${DEMO_COOKIE}=1; path=/; max-age=86400; samesite=lax`;
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthShell
      title="Üdv újra."
      subtitle="Lépj be a vezérlőpultodba, vagy nézz körül regisztráció nélkül a demóban."
      footer={
        <>
          Nincs még fiókod?{" "}
          <Link
            href="/regisztracio"
            className="text-fg-muted hover:text-fg transition-colors underline underline-offset-4 decoration-fg-faint hover:decoration-fg"
          >
            Regisztrálj
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        {/* A demó a fő belépési út: a kártya széle a kurzor közelében
            felfénylik, a gomb nyila a kártya fölött járva előrelép. */}
        <div className="group fx-spot rounded-md border border-border-strong bg-surface p-5 [--fx-r:300px]">
          <div className="relative z-[3] flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-accent-tone mb-1.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-tone" />
                Demó mód
              </div>
              <p className="text-[14px] text-fg-muted leading-relaxed">
                A teljes vezérlőpult mintaadatokkal. Nem kér e-mailt, semmit nem ment el.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDemo}
            className="btn-premium btn-premium-primary rounded-btn relative z-[3] w-full inline-flex h-12 items-center justify-center gap-2 bg-accent text-accent-fg font-mono text-xs uppercase tracking-[0.22em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg"
          >
            Belépés a demóba <Arrow />
          </button>
        </div>
        <AuthDivider label="vagy lépj be fiókkal" />
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" autoComplete="off">
          <AuthField
            id="email"
            label="Email"
            type="email"
            autoComplete="off"
            value={email}
            onChange={setEmail}
            placeholder="nev@example.hu"
            required
          />
          <AuthPasswordField
            id="password"
            label="Jelszó"
            autoComplete="new-password"
            value={password}
            onChange={setPassword}
            rightSlot={
              <Link
                href="/elfelejtett-jelszo"
                className="font-mono text-[10px] tracking-[0.1em] text-fg-dim hover:text-fg-muted uppercase transition-colors"
              >
                Elfelejtetted?
              </Link>
            }
          />
          {error ? <AuthAlert kind="error">{error}</AuthAlert> : null}
          <AuthSubmit loading={loading} variant="secondary">
            Belépés fiókkal <Arrow />
          </AuthSubmit>
        </form>
      </div>
    </AuthShell>
  );
}

export default function BejelentkezesPage() {
  return (
    <Suspense fallback={null}>
      <BejelentkezesInner />
    </Suspense>
  );
}
