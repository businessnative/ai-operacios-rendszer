import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE } from "../demo";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "./config";

/**
 * Refreshes the Supabase session on every request and guards /dashboard:
 *  - signed-in user: their own dashboard, a leftover demo cookie is removed;
 *  - demo cookie without a session: the dashboard with sample data. The cookie
 *    is not a permission, anyone can set it, so never load real data for it;
 *  - neither: sign-in page, or the demo when no Supabase project is connected.
 */
export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const onDashboard = pathname.startsWith("/dashboard");
  const isDemo = request.cookies.get(DEMO_COOKIE)?.value === "1";

  const urlFor = (path: string) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = "";
    return url;
  };

  if (!supabaseConfigured) {
    return onDashboard && !isDemo ? NextResponse.redirect(urlFor("/demo")) : NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getUser() checks the token with Supabase and refreshes the cookie.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirects have to carry the refreshed auth cookies along.
  const redirectTo = (url: URL) => {
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };

  if (onDashboard && !user && !isDemo) {
    const url = urlFor("/bejelentkezes");
    url.searchParams.set("next", pathname);
    return redirectTo(url);
  }
  if (user && (pathname === "/bejelentkezes" || pathname === "/regisztracio")) {
    return redirectTo(urlFor("/dashboard"));
  }
  if (user && isDemo) response.cookies.delete(DEMO_COOKIE);
  return response;
}
