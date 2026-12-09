import { describe, expect, it } from "vitest";
import { siteConfig } from "./site.js";

describe("public site configuration", () => {
  it("has a usable German default and exactly the planned unique locales", () => {
    expect(siteConfig.defaultLanguage).toBe("de");
    expect(siteConfig.supportedLanguages).toEqual(["de", "en"]);
    expect(new Set(siteConfig.supportedLanguages).size).toBe(
      siteConfig.supportedLanguages.length,
    );
    expect(siteConfig.supportedLanguages).toContain(siteConfig.defaultLanguage);
    expect(siteConfig.brandName.trim()).not.toBe("");
    expect(siteConfig.siteTitle.trim()).not.toBe("");
  });
});
