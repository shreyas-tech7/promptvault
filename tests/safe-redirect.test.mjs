// Run with: npm test (node --test). Node 22 strips TypeScript types itself.
import { test } from "node:test";
import assert from "node:assert/strict";
import { safeRedirectPath } from "../lib/safe-redirect.ts";

const allowed = [
  ["/", "/"],
  ["/prompts/new", "/prompts/new"],
  ["/prompts/abc?tab=1#top", "/prompts/abc?tab=1#top"],
  ["/%2F/evil.com", "/%2F/evil.com"],
  ["/%09/evil.com", "/%09/evil.com"],
  ["/prompts/v1.2", "/prompts/v1.2"],
  ["/prompts/..abc", "/prompts/..abc"],
];

const rejected = [
  "//evil.com",
  "/\\evil.com",
  "\\\\evil.com",
  "@evil.com",
  "%2F%2Fevil.com",
  "/\t/evil.com",
  "/\r/evil.com",
  "/\n/evil.com",
  "/\u0000/evil.com",
  "/\t\\evil.com",
  "/..//evil.com",
  "/.//evil.com",
  "/%2e%2e//evil.com",
  "/%2E%2E//evil.com",
  "/%2e//evil.com",
  "/./%2F/evil.com",
  "/prompts/../..//evil.com",
  "/..",
  "https://evil.com",
  "http://evil.com/path",
  "javascript:alert(1)",
  "evil.com",
  "",
];

test("keeps same-site paths", () => {
  for (const [input, expected] of allowed) {
    assert.equal(safeRedirectPath(input), expected, JSON.stringify(input));
  }
});

test("rejects values that leave the site", () => {
  for (const input of rejected) {
    assert.equal(safeRedirectPath(input), "/", JSON.stringify(input));
  }
});

test("rejects the encoded tab payload after query decoding", () => {
  const decoded = new URLSearchParams("redirectTo=%2F%09%2Fevil.com").get("redirectTo");
  assert.equal(decoded, "/\t/evil.com");
  assert.equal(safeRedirectPath(decoded), "/");
});

test("rejects non-strings and uses the fallback", () => {
  assert.equal(safeRedirectPath(null), "/");
  assert.equal(safeRedirectPath(undefined, "/login"), "/login");
  assert.equal(safeRedirectPath(42), "/");
});
