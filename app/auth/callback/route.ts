import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "../../../lib/supabase/server";
import { safeNext } from "../../../lib/safe-next";

/**
 * Auth callback. Supabase redirects here after:
 *  - email confirmation (sign-up)        → ?token_hash=...&type=signup|email
 *  - password-reset links                → ?token_hash=...&type=recovery
 *  - Google OAuth / PKCE code flow       → ?code=...
 * We establish the session cookie, then forward the user on (open-redirect safe).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const base = process.env.SITE_URL || origin;
  const code = searchParams.get("code");
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = safeNext(searchParams.get("next"));

  const supabase = await createClient();

  const resolve = () => {
    // Behind a proxy set SITE_URL; request headers are not trusted for this.
    return NextResponse.redirect(`${base}${next}`);
  };

  // OAuth / PKCE code exchange
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return resolve();
  }

  // Email confirmation / password recovery (token_hash flow)
  if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return resolve();
  }

  // On failure, send the user back to sign-in with an error flag.
  return NextResponse.redirect(`${base}/bejelentkezes?error=auth`);
}
