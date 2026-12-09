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
import { applicationCategories } from "./applicationCategories.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(cleanup);

describe("applications section", () => {
  it("has six distinct, stable use cases", () => {
    expect(applicationCategories.map(({ id }) => id)).toEqual([
      "driveways",
      "patios-gardens",
      "walkways",
      "parking-areas",
      "public-spaces",
      "commercial-industrial",
    ]);
    expect(new Set(applicationCategories.map(({ id }) => id)).size).toBe(6);
  });

  it("renders German copy, illustrative disclosures, responsive images and one contact action", () => {
    const { container } = render(<App />);
    const section = container.querySelector("#applications");
    expect(section).toBeTruthy();
    expect(container.querySelectorAll("#applications")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Pflaster im Einsatz.",
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Einfahrten",
      "Terrassen & Gärten",
      "Gehwege",
      "Parkplätze",
      "Öffentliche Flächen",
      "Gewerbe & Industrie",
    ]);
    expect(
      within(section).getByText(
        /Die dargestellten Anwendungen sind illustrative Beispiele/,
      ),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        "Alle Anwendungsbilder sind KI-generierte Konzeptvisualisierungen.",
      ),
    ).toBeTruthy();
    expect(section.querySelectorAll("article")).toHaveLength(6);
    for (const image of within(section).getAllByRole("img")) {
      expect(image.getAttribute("alt")).toBeTruthy();
      expect(image.getAttribute("srcset")).toContain("640w");
      expect(image.getAttribute("srcset")).toContain("1280w");
      expect(image.getAttribute("loading")).toBe("lazy");
      expect(image.getAttribute("width")).toBe("1280");
      expect(image.getAttribute("height")).toBe("800");
    }
    expect(
      within(section)
        .getByRole("link", { name: "Projekt besprechen" })
        .getAttribute("href"),
    ).toBe("#contact");
    expect(within(section).getAllByRole("link")).toHaveLength(1);
  });

  it("updates every category and the disclosures when switching to English", async () => {
    const { container } = render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    const section = container.querySelector("#applications");
    expect(
      await within(section).findByRole("heading", {
        level: 2,
        name: "Paving in practice.",
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Driveways",
      "Patios & gardens",
      "Walkways",
      "Parking areas",
      "Public spaces",
      "Commercial & industrial",
    ]);
    expect(
      within(section).getByText(
        /The applications shown are illustrative examples/,
      ),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        "All application images are AI-generated concept visualizations.",
      ),
    ).toBeTruthy();
    expect(
      within(section).getByRole("img", {
        name: /Empty concrete-paved parking bays/,
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getByRole("link", { name: "Discuss your project" })
        .getAttribute("href"),
    ).toBe("#contact");
  });
});
