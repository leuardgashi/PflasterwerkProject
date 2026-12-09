// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import App from "../../../App.jsx";
import { i18n } from "../../../i18n/index.js";
import { languageStorageKey } from "../../../i18n/languagePreference.js";

beforeEach(async () => {
  localStorage.removeItem(languageStorageKey);
  document.head.insertAdjacentHTML(
    "beforeend",
    '<meta name="description" content="">',
  );
  await i18n.changeLanguage("de");
});

afterEach(() => {
  cleanup();
  document.querySelector('meta[name="description"]')?.remove();
  vi.restoreAllMocks();
});

describe("language switching", () => {
  it("changes visible content, selected state, storage, and metadata without reload", async () => {
    render(<App />);

    const german = screen.getByRole("button", {
      name: "Sprache zu Deutsch wechseln",
    });
    const english = screen.getByRole("button", {
      name: "Sprache zu Englisch wechseln",
    });
    expect(german.getAttribute("aria-pressed")).toBe("true");
    expect(english.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(english);

    await screen.findByText("Paving the spaces that matter.");
    expect(
      screen
        .getByRole("button", { name: "Switch language to English" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(localStorage.getItem(languageStorageKey)).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe(
      "PFLASTERWERK — Shaping outdoor spaces | Concept preview",
    );
    expect(
      document.querySelector('meta[name="description"]')?.content,
    ).toContain("Concept preview");
  });

  it("keeps switching when storage writes fail", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    render(<App />);

    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );

    await waitFor(() => {
      expect(screen.getByText("Paving the spaces that matter.")).toBeTruthy();
    });
    expect(document.documentElement.lang).toBe("en");
  });
});
