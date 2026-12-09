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
import { qualityBenefits } from "./qualityBenefits.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(cleanup);

describe("quality section", () => {
  it("presents five general considerations in German without category actions", () => {
    const { container } = render(<App />);
    const section = container.querySelector("#quality");
    expect(section).toBeTruthy();
    expect(qualityBenefits).toHaveLength(5);
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Gestaltung, die Bestand hat.",
      }),
    ).toBeTruthy();
    expect(within(section).getAllByRole("heading", { level: 3 })).toHaveLength(
      5,
    );
    for (const title of [
      "Langlebigkeit",
      "Gestaltungsvielfalt",
      "Pflegeleichtigkeit",
      "Funktionalität",
      "Witterungsbeständigkeit",
    ]) {
      expect(
        within(section).getByRole("heading", { level: 3, name: title }),
      ).toBeTruthy();
    }
    expect(
      within(section).getByText(
        "Geeignete Materialien und ein fachgerechter Aufbau können eine langfristige Nutzung unterstützen.",
      ),
    ).toBeTruthy();
    expect(within(section).queryAllByRole("link")).toHaveLength(0);
    expect(
      container.querySelectorAll("main > section").length,
    ).toBeGreaterThanOrEqual(4);
  });

  it("updates all five benefits in English", async () => {
    const { container } = render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    const section = container.querySelector("#quality");
    expect(
      await within(section).findByRole("heading", {
        level: 2,
        name: "Design that stands the test of time.",
      }),
    ).toBeTruthy();
    for (const title of [
      "Durability",
      "Design versatility",
      "Ease of maintenance",
      "Functionality",
      "Weather resistance",
    ]) {
      expect(
        within(section).getByRole("heading", { level: 3, name: title }),
      ).toBeTruthy();
    }
    expect(
      within(section).getByText(
        "Depending on the paving system, individual elements can be replaced and local areas maintained when necessary.",
      ),
    ).toBeTruthy();
  });
});
