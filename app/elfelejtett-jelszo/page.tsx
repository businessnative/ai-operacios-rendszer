"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { authError } from "../../lib/supabase/config";
import { AuthShell } from "../../components/auth/auth-shell";
import { AuthField, AuthSubmit, AuthAlert, AuthDoneMark } from "../../components/auth/auth-form";

export default function ElfelejtettJelszoPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo: `${window.location.origin}/auth/callback?next=/uj-jelszo` },
    );
    setLoading(false);
    if (resetError) {
      setError(authError("Nem sikerült elküldeni a levelet. Próbáld újra."));
      return;
    }
    setDone(true);
  }

  return (
    <AuthShell
      title={done ? "Elküldtük a levelet" : "Jelszó visszaállítása"}
      subtitle={
        done ? (
          <>
            Ha létezik fiók a(z) <span className="text-fg">{email}</span> címmel,
            küldtünk rá egy jelszó-visszaállító linket.
          </>
        ) : (
          "Add meg az email címed, és küldünk egy visszaállító linket."
        )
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
      {done ? (
        <AuthDoneMark kind="sent" />
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
          {error ? <AuthAlert kind="error">{error}</AuthAlert> : null}
          <AuthSubmit loading={loading}>Visszaállító link küldése</AuthSubmit>
        </form>
      )}
    </AuthShell>
  );
}
