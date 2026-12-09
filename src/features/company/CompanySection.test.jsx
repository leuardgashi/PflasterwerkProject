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
import { siteConfig } from "../../config/site.js";
import { i18n } from "../../i18n/index.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(cleanup);

describe("company presentation", () => {
  it("uses public brand configuration and discloses provisional content", () => {
    const { container } = render(<App />);
    const section = container.querySelector("#about");
    expect(section).toBeTruthy();
    expect(
      within(section).getByText(`Über ${siteConfig.brandName}`),
    ).toBeTruthy();
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Material. Funktion. Gestaltung.",
      }),
    ).toBeTruthy();
    expect(
      within(section).getByText(/Das Unternehmensprofil wird ergänzt/),
    ).toBeTruthy();
    expect(within(section).queryAllByRole("link")).toHaveLength(0);
    expect(container.querySelectorAll("#projects")).toHaveLength(1);
    expect(container.querySelectorAll("#about")).toHaveLength(1);
    expect(container.querySelectorAll("#contact")).toHaveLength(1);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(
      screen
        .getAllByRole("link", { name: "Inspiration" })
        .every((link) => link.getAttribute("href") === "#projects"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link", { name: "Kontakt" })
        .some((link) => link.getAttribute("href") === "#contact"),
    ).toBe(true);
  });

  it("updates the brand introduction and disclosure when language changes", async () => {
    const { container } = render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    const section = container.querySelector("#about");
    expect(
      await within(section).findByText(`About ${siteConfig.brandName}`),
    ).toBeTruthy();
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Material. Function. Design.",
      }),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        /completed when verified information is available/,
      ),
    ).toBeTruthy();
    expect(
      screen
        .getAllByRole("link", { name: "Inspiration" })
        .every((link) => link.getAttribute("href") === "#projects"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link", { name: "Contact" })
        .some((link) => link.getAttribute("href") === "#contact"),
    ).toBe(true);
  });
});
