/**
 * Return true if `a` and `b` are anagrams (same characters with the same
 * multiplicities). Order does not matter.
 * Defaults: case-sensitive; whitespace and punctuation count as characters.
 * You may add an optional `options` parameter to document different
 * policies (e.g., ignoreCase, ignoreWhitespace, normalizeUnicode).
 */

export function isAnagram(a, b, options = {}) {
  if (typeof a !== "string" || typeof b !== "string") {
    throw new TypeError("Both arguments should be string");
  }

  if (options.ignoreCase) {
    a = a.toLowerCase();
    b = b.toLowerCase();
  }

  if (options.ignoreWhiteSpace) {
    a = a.replace(/\s+/gu, "");
    b = b.replace(/\s+/gu, "");
  }

  let first = a.split("").sort().join("");
  let second = b.split("").sort().join("");

  return first === second;
}
