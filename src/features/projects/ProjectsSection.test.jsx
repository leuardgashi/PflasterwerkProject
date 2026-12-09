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
import { projectInspirations } from "./projectInspirations.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(cleanup);

describe("project inspiration", () => {
  it("keeps four unique concepts and presents them as illustrative in German", () => {
    const ids = projectInspirations.map(({ id }) => id);
    expect(ids).toEqual([
      "modern-residential",
      "timeless-garden",
      "urban-outdoor",
      "outdoor-living",
    ]);
    expect(new Set(ids).size).toBe(4);
    const { container } = render(<App />);
    const section = container.querySelector("#projects");
    expect(section).toBeTruthy();
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Ideen für besondere Außenräume.",
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map(({ textContent }) => textContent),
    ).toEqual([
      "Moderne Wohnarchitektur",
      "Zeitlose Gartengestaltung",
      "Urbane Freiräume",
      "Wohnen im Freien",
    ]);
    expect(
      within(section).getByText(/keine realisierten Referenzprojekte/),
    ).toBeTruthy();
    expect(
      within(section).getByText(/KI-generierte Konzeptvisualisierungen/),
    ).toBeTruthy();
    expect(within(section).queryAllByRole("link")).toHaveLength(0);
    for (const image of within(section).getAllByRole("img")) {
      expect(image.getAttribute("alt")).toBeTruthy();
      expect(image.getAttribute("srcset")).toContain("640w");
      expect(image.getAttribute("srcset")).toContain("1280w");
      expect(image.getAttribute("loading")).toBe("lazy");
    }
  });

  it("updates captions, alternatives and disclosures in English", async () => {
    const { container } = render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    const section = container.querySelector("#projects");
    expect(
      await within(section).findByRole("heading", {
        level: 2,
        name: "Ideas for distinctive outdoor spaces.",
      }),
    ).toBeTruthy();
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map(({ textContent }) => textContent),
    ).toEqual([
      "Contemporary residential architecture",
      "Timeless garden design",
      "Urban outdoor spaces",
      "Outdoor living",
    ]);
    expect(
      within(section).getByText(/do not represent completed company projects/),
    ).toBeTruthy();
    expect(
      within(section).getByRole("img", {
        name: /Broad paved pedestrian space/,
      }),
    ).toBeTruthy();
  });
});
