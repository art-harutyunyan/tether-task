import { isAnagram } from "../anagram.js";

describe("Anagram function tests", () => {
  describe("Anagram without options", () => {
    test("TC:1 - Returns TRUE for simle anagram", () => {
      expect(isAnagram("listen", "silent")).toBe(true);
    });

    test("TC:2 - Returns FALSE if strings have different chars", () => {
      expect(isAnagram("hello", "mouse")).toBe(false);
    });

    test("TC:3 - Returns typeError if the passed arguments are not strings", () => {
      expect(() => isAnagram(10, "something")).toThrow(TypeError);
    });

    test("TC:4 - Returns typeError if the passed arguments are not strings", () => {
      expect(() => isAnagram(10, 10)).toThrow(TypeError);
    });

    test("TC:5 - Returns typeError if the passed arguments are not strings", () => {
      expect(() => isAnagram("string", 10)).toThrow(TypeError);
    });

    test("TC:6 - Returns FALSE if the string have same chars but with different frequencies", () => {
      expect(isAnagram("abba", "abbb")).toBe(false);
    });

    test("TC:7 - Returns TRUE if the duplicate chars frequencis match", () => {
      expect(isAnagram("abba", "abab")).toBe(true);
    });

    test("TC:8 - Returns TRUE for empty strings", () => {
      expect(isAnagram("", "")).toBe(true);
    });

    test("TC:9 - Returns FALSE if the strings have different lenghts", () => {
      expect(isAnagram("movie", "online")).toBe(false);
    });

    test("TC:10 - Returns FALSE for case-sensitive by default", () => {
      expect(isAnagram("Silent", "Listen")).toBe(false);
    });

    test("TC:11 - Returns FALSE for whitespace by default", () => {
      expect(isAnagram("S ilent", "Listen")).toBe(false);
    });

    test("TC:12 - Counts punctuation as a character", () => {
      expect(isAnagram("!silent", "listen!")).toBe(true);
      expect(isAnagram("!silent", "listen")).toBe(false);
    });
  });

  describe("Anagram with options", () => {
    test("TC:13 - Ignores case if ignoreCase is true", () => {
      expect(isAnagram("Silent", "Listen", { ignoreCase: true })).toBe(true);
    });

    test("TC:14 - Ignores whitespace if ignoreWhiteSpace is true", () => {
      expect(
        isAnagram("ignorewhitespace", "iwnore ghipe stace", {
          ignoreWhiteSpace: true,
        }),
      ).toBe(true);
    });

    test("TC:15 - Combine case and whitespace options", () => {
      expect(
        isAnagram("Ignorewhitespace", "iwnore Ghipe stace", {
          ignoreCase: true,
          ignoreWhiteSpace: true,
        }),
      ).toBe(true);
    });
  });
});
