/**
 * Turn an untrusted redirect value into a same-site path, or the fallback.
 *
 * Steps:
 * 1. Reject control characters and backslashes. The URL parser drops tab,
 *    CR and LF, so "/<TAB>/evil.com" would become "//evil.com", and it reads
 *    "\" as "/".
 * 2. Require a leading "/".
 * 3. Reject "." and ".." path steps, plain or encoded as %2e. The parser
 *    resolves them, so "/..//evil.com" would become "//evil.com".
 * 4. Parse against a placeholder origin and require the origin to stay the
 *    same. This catches "//host" and any other form the parser treats as
 *    another site.
 * 5. Reject a result path that starts with "//" or "/\", as a last check.
 * 6. Return only the path, query and hash.
 */
const PLACEHOLDER_ORIGIN = "http://same-site.invalid";
const DOT_STEP = /(^|\/)(\.|%2e){1,2}(\/|\?|#|$)/i;

export function safeRedirectPath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string" || value.length === 0) return fallback;
  if (/[\u0000-\u001f\u007f\\]/.test(value)) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (DOT_STEP.test(value)) return fallback;
  let parsed: URL;
  try {
    parsed = new URL(value, PLACEHOLDER_ORIGIN);
  } catch {
    return fallback;
  }
  if (parsed.origin !== PLACEHOLDER_ORIGIN) return fallback;
  if (/^\/[\/\\]/.test(parsed.pathname)) return fallback;
  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
}
