// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "../../App.jsx";
import { i18n } from "../../i18n/index.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(cleanup);

describe("hero experience", () => {
  it("renders German content, image description, and working section actions", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Steine, die Räume gestalten.",
      }),
    ).toBeTruthy();
    expect(screen.getByText("Gestaltung beginnt am Boden.")).toBeTruthy();
    expect(
      screen.getByText(
        "Betonpflaster und Platten als Gestaltungselemente für Wege, Terrassen und weitere Außenflächen.",
      ),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Produkte entdecken" })
        .getAttribute("href"),
    ).toBe("#products");
    expect(
      screen
        .getByRole("link", { name: "Kontakt aufnehmen" })
        .getAttribute("href"),
    ).toBe("#contact");

    const image = screen.getByRole("img", {
      name: /Innenhofs mit hellgrauen Betonpflastersteinen/,
    });
    expect(image.getAttribute("src")).toBeTruthy();
    expect(image.getAttribute("srcset")).toContain("800w");
    expect(image.getAttribute("srcset")).toContain("1600w");
    expect(image.getAttribute("width")).toBe("1600");
    expect(image.getAttribute("height")).toBe("900");
    expect(image.getAttribute("fetchpriority")).toBe("high");
    expect(image.hasAttribute("loading")).toBe(false);
    expect(
      screen.getByText("Konzeptvisualisierung · KI-generiert"),
    ).toBeTruthy();
  });

  it("updates the hero, image alternative, and caption when switching to English", async () => {
    render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Paving the spaces that matter.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText("Great spaces start from the ground up."),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Explore products" })
        .getAttribute("href"),
    ).toBe("#products");
    expect(
      screen.getByRole("link", { name: "Get in touch" }).getAttribute("href"),
    ).toBe("#contact");
    expect(
      screen.getByRole("img", {
        name: /Illustrative view of a planted courtyard/,
      }),
    ).toBeTruthy();
    expect(
      screen.getByText("Concept visualization · AI-generated"),
    ).toBeTruthy();
  });
});
