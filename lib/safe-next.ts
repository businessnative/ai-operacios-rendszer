/**
 * Returns a safe internal redirect target for the user-controlled `next` param.
 * Only paths on this site pass; everything else falls back.
 */
export function safeNext(value: string | null | undefined, fallback = "/dashboard"): string {
  // Browsers drop tabs and line breaks and read a backslash as "/", so "/\t/host" would
  // leave the site. Control characters and backslashes are refused outright.
  if (!value || !value.startsWith("/") || /[\u0000-\u001f\\]/.test(value)) return fallback;
  const base = "http://internal.invalid";
  try {
    // Return the value as given: a normalised path could start with "//".
    return new URL(value, base).origin === base ? value : fallback;
  } catch {
    return fallback;
  }
}
