"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { authError } from "../../lib/supabase/config";
import { AuthShell } from "../../components/auth/auth-shell";
import { AuthPasswordField, AuthSubmit, AuthAlert, AuthDoneMark } from "../../components/auth/auth-form";

export default function UjJelszoPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  // Redirect to the dashboard shortly after a successful password update.
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => {
      router.push("/dashboard");
      router.refresh();
    }, 1400);
    return () => clearTimeout(t);
  }, [done, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("A jelszó legyen legalább 8 karakter.");
      return;
    }
    if (password !== confirm) {
      setError("A két jelszó nem egyezik.");
      return;
    }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(
        updateError.message.toLowerCase().includes("session")
          ? "A link lejárt. Kérj újat a jelszó-visszaállító oldalon."
          : authError("Nem sikerült frissíteni a jelszót. Próbáld újra."),
      );
      return;
    }
    setDone(true);
  }

  return (
    <AuthShell
      title={done ? "Jelszó frissítve" : "Új jelszó beállítása"}
      subtitle={
        done
          ? "Átirányítunk a vezérlőpultra…"
          : "Adj meg egy új, biztonságos jelszót a fiókodhoz."
      }
      footer={
        done ? null : (
          <Link
            href="/bejelentkezes"
            className="text-fg-muted hover:text-fg transition-colors underline underline-offset-4 decoration-fg-faint hover:decoration-fg"
          >
            Vissza a bejelentkezéshez
          </Link>
        )
      }
    >
      {done ? (
        <div className="flex flex-col gap-6">
          <AuthDoneMark kind="check" />
          {/* A vonal pontosan addig telik, amíg az átirányítás tart (1400 ms). */}
          <div
            className="fa-countdown"
            style={{ "--fa-dur": "1400ms" } as React.CSSProperties}
            aria-hidden="true"
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <AuthPasswordField
            id="password"
            label="Új jelszó"
            autoComplete="new-password"
            value={password}
            onChange={setPassword}
            placeholder="Legalább 8 karakter"
            strength
            status={password.length >= 8 ? "valid" : undefined}
          />
          <AuthPasswordField
            id="confirm"
            label="Jelszó megerősítése"
            autoComplete="new-password"
            value={confirm}
            onChange={setConfirm}
            // Visszajelzés gépelés közben: pipa, ha a két jelszó egyezik; jelzés,
            // ha már eltér. A beküldéskori ellenőrzés változatlan.
            status={
              confirm === ""
                ? undefined
                : confirm === password
                  ? "valid"
                  : password.startsWith(confirm)
                    ? undefined
                    : "invalid"
            }
            message="A két jelszó még nem egyezik."
          />
          {error ? <AuthAlert kind="error">{error}</AuthAlert> : null}
          <AuthSubmit loading={loading}>Jelszó mentése</AuthSubmit>
        </form>
      )}
    </AuthShell>
  );
}
