"use client";

import Link from "next/link";
import { useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { authError } from "../../lib/supabase/config";
import { AuthShell } from "../../components/auth/auth-shell";
import {
  AuthField,
  AuthPasswordField,
  AuthSubmit,
  AuthAlert,
  AuthDoneMark,
} from "../../components/auth/auth-form";
import { Arrow } from "../../components/forms/flow";

function RegisztracioInner() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("A jelszó legyen legalább 8 karakter.");
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: name.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      },
    });

    if (signUpError) {
      setLoading(false);
      setError(
        signUpError.message.toLowerCase().includes("already")
          ? "Ezzel az email címmel már van fiók. Jelentkezz be."
          : authError("A regisztráció nem sikerült. Próbáld újra."),
      );
      return;
    }

    // If email confirmation is on, no session is returned yet.
    if (data.session) {
      router.push("/dashboard");
      router.refresh();
      return;
    }

    setLoading(false);
    setDone(true);
  }

  if (done) {
    return (
      <AuthShell
        title="Ellenőrizd a postaládád"
        subtitle={
          <>
            Küldtünk egy megerősítő linket ide:{" "}
            <span className="text-fg">{email}</span>. Kattints rá a fiókod
            aktiválásához.
          </>
        }
        footer={
          <Link
            href="/bejelentkezes"
            className="text-fg-muted hover:text-fg transition-colors underline underline-offset-4 decoration-fg-faint hover:decoration-fg"
          >
            Vissza a bejelentkezéshez
          </Link>
        }
      >
        <AuthDoneMark kind="mail" />
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Fiók létrehozása"
      subtitle="Pár másodperc, és kész az Orma Studio fiókod."
      footer={
        <>
          Van már fiókod?{" "}
          <Link
            href="/bejelentkezes"
            className="text-fg-muted hover:text-fg transition-colors underline underline-offset-4 decoration-fg-faint hover:decoration-fg"
          >
            Jelentkezz be
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <AuthField
            id="name"
            label="Név"
            autoComplete="name"
            value={name}
            onChange={setName}
            placeholder="Teljes neved"
            required
          />
          <AuthField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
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
            placeholder="Legalább 8 karakter"
            strength
            status={password.length >= 8 ? "valid" : undefined}
          />
          {error ? <AuthAlert kind="error">{error}</AuthAlert> : null}
          <AuthSubmit loading={loading}>
            Fiók létrehozása <Arrow />
          </AuthSubmit>
          <p className="text-center text-[11px] leading-relaxed text-fg-dim">
            A regisztrációval elfogadod az{" "}
            <Link href="/adatvedelmi" className="underline underline-offset-2 hover:text-fg-muted">
              adatvédelmi tájékoztatót
            </Link>
            .
          </p>
        </form>
      </div>
    </AuthShell>
  );
}

export default function RegisztracioPage() {
  return (
    <Suspense fallback={null}>
      <RegisztracioInner />
    </Suspense>
  );
}
