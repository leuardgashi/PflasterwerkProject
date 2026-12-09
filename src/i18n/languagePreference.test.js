import { describe, expect, it, vi } from "vitest";
import {
  getInitialLanguage,
  languageStorageKey,
  readLanguagePreference,
  saveLanguagePreference,
} from "./languagePreference.js";

describe("language preference", () => {
  it("starts in German when no preference exists", () => {
    const storage = { getItem: () => null };

    expect(readLanguagePreference(storage)).toBeNull();
    expect(getInitialLanguage(storage)).toBe("de");
  });

  it("uses a valid saved language and ignores unsupported values", () => {
    const storage = { getItem: () => "en" };
    expect(getInitialLanguage(storage)).toBe("en");

    storage.getItem = () => "fr";
    expect(getInitialLanguage(storage)).toBe("de");
  });

  it("writes only a supported selection under the application key", () => {
    const storage = { setItem: vi.fn() };

    expect(saveLanguagePreference("en", storage)).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith(languageStorageKey, "en");
    expect(saveLanguagePreference("fr", storage)).toBe(false);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });

  it("continues safely when storage access throws", () => {
    const storage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };

    expect(getInitialLanguage(storage)).toBe("de");
    expect(saveLanguagePreference("en", storage)).toBe(false);
  });
});
