"use client";

import { useEffect, useState } from "react";
import { createClient } from "./supabase/client";
import { DEMO_USER, isDemoClient } from "./demo";

export interface WorkspaceUser {
  name: string;
  firstName: string;
  email: string;
  demo: boolean;
}

/**
 * The signed-in dashboard user: the demo persona when the demo cookie is set
 * or the dashboard runs embedded in the homepage frame,
 * otherwise the Supabase session user (name from user_metadata.full_name).
 * Returns null until resolved so the UI can render a neutral placeholder.
 */
export function useWorkspaceUser(): WorkspaceUser | null {
  const [user, setUser] = useState<WorkspaceUser | null>(null);

  useEffect(() => {
    // Embedded in the homepage frame (LiveDemo) the dashboard is always the
    // demo — also for a signed-in visitor, whose own data must not be shown on
    // a marketing page and whose session stays untouched.
    let embedded = false;
    try {
      embedded = window.self !== window.top;
    } catch {
      embedded = true;
    }
    if (embedded || isDemoClient()) {
      setUser({ name: DEMO_USER.name, firstName: "Márton", email: DEMO_USER.email, demo: true });
      return;
    }
    let cancelled = false;
    createClient()
      .auth.getUser()
      .then(({ data }) => {
        if (cancelled || !data.user) return;
        const email = data.user.email ?? "";
        const full = (data.user.user_metadata?.full_name as string | undefined)?.trim() || email.split("@")[0];
        // Hungarian order is "Vezetéknév Keresztnév" — greet by the last token.
        const parts = full.split(/\s+/);
        setUser({ name: full, firstName: parts[parts.length - 1] ?? full, email, demo: false });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return user;
}
