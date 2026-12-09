// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import App from "../../App.jsx";
import { i18n } from "../../i18n/index.js";
import { productCategories } from "./productCategories.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(cleanup);

describe("product catalogue", () => {
  it("uses five stable, distinct illustrative categories", () => {
    expect(productCategories.map(({ id }) => id)).toEqual([
      "paving-stones",
      "patio-slabs",
      "interlocking-pavers",
      "permeable-paving",
      "kerbstones",
    ]);
    expect(productCategories.filter(({ featured }) => featured)).toHaveLength(
      1,
    );
  });

  it("renders the German section with real images, hierarchy, disclosures, and one inquiry action", () => {
    const { container } = render(<App />);
    const section = container.querySelector("#products");
    expect(section).toBeTruthy();
    expect(container.querySelectorAll("#products")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Materialien für jeden Außenbereich.",
      }),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        "Die dargestellten Produktkategorien dienen als Beispiele. Das endgültige Sortiment wird noch abgestimmt.",
      ),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        "Alle Produktbilder sind KI-generierte Konzeptvisualisierungen.",
      ),
    ).toBeTruthy();

    const articles = section.querySelectorAll("article");
    expect(articles).toHaveLength(5);
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Pflastersteine",
      "Terrassenplatten",
      "Verbundpflaster",
      "Ökopflaster",
      "Bordsteine",
    ]);
    for (const article of articles) {
      const image = within(article).getByRole("img");
      expect(image.getAttribute("alt")).toBeTruthy();
      expect(image.getAttribute("srcset")).toContain("640w");
      expect(image.getAttribute("srcset")).toContain("1280w");
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(Number(image.getAttribute("width"))).toBeGreaterThan(0);
      expect(Number(image.getAttribute("height"))).toBeGreaterThan(0);
    }
    expect(
      within(section)
        .getByRole("link", { name: "Beratung anfragen" })
        .getAttribute("href"),
    ).toBe("#contact");
    expect(within(section).getAllByRole("link")).toHaveLength(1);
  });

  it("switches every category, alt text, disclosure, and inquiry action to English", async () => {
    const { container } = render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    const section = container.querySelector("#products");
    expect(
      await within(section).findByRole("heading", {
        level: 2,
        name: "Materials for every outdoor space.",
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Paving stones",
      "Patio slabs",
      "Interlocking pavers",
      "Permeable paving",
      "Kerbstones",
    ]);
    expect(
      within(section).getByText(
        "The product categories shown are illustrative. The final range is subject to confirmation.",
      ),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        "All product images are AI-generated concept visualizations.",
      ),
    ).toBeTruthy();
    expect(
      within(section).getByRole("img", {
        name: /Open-cell concrete grid pavers/,
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getByRole("link", { name: "Request advice" })
        .getAttribute("href"),
    ).toBe("#contact");
  });
});
