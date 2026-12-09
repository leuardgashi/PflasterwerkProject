import { describe, expect, it } from "vitest";
import de from "./locales/de.json";
import en from "./locales/en.json";

function leafKeys(value, prefix = "") {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof entry === "string" ? [path] : leafKeys(entry, path);
  });
}

describe("bundled translations", () => {
  it("provides the same non-empty keys in German and English", () => {
    const germanKeys = leafKeys(de).sort();
    const englishKeys = leafKeys(en).sort();

    expect(englishKeys).toEqual(germanKeys);
    for (const key of germanKeys) {
      const segments = key.split(".");
      const germanValue = segments.reduce(
        (value, segment) => value[segment],
        de,
      );
      const englishValue = segments.reduce(
        (value, segment) => value[segment],
        en,
      );
      expect(germanValue.trim()).not.toBe("");
      expect(englishValue.trim()).not.toBe("");
    }
  });
});
