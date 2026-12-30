import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE } from "../../lib/demo";

/**
 * One-click demo entry point for external links.
 * Sets the demo cookie and drops the visitor straight into the dashboard —
 * no email/password, no extra click on the login page.
 */
export function GET(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/dashboard";
  url.search = "";
  const response = NextResponse.redirect(url);
  response.cookies.set(DEMO_COOKIE, "1", {
    path: "/",
    maxAge: 86400,
    sameSite: "lax",
  });
  return response;
}
