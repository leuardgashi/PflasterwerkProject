// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import App from "../App.jsx";
import { navigationItems } from "../config/navigation.js";
import { i18n } from "../i18n/index.js";

let desktopListeners;
let desktopMedia;

beforeEach(async () => {
  await i18n.changeLanguage("de");
  desktopListeners = new Set();
  desktopMedia = {
    matches: false,
    addEventListener: vi.fn((event, listener) =>
      desktopListeners.add(listener),
    ),
    removeEventListener: vi.fn((event, listener) =>
      desktopListeners.delete(listener),
    ),
  };
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => desktopMedia),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Phase 03 layout", () => {
  it("renders semantic landmarks, skip link, one H1 and all nav targets", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getByRole("contentinfo")).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Zum Inhalt springen" })
        .getAttribute("href"),
    ).toBe("#main-content");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const { id, href } of navigationItems) {
      expect(document.querySelectorAll(`#${id}`)).toHaveLength(1);
      expect(
        document.querySelectorAll(`a[href="${href}"]`).length,
      ).toBeGreaterThan(0);
    }
  });

  it("keeps mobile links hidden until opened and closes on selection", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Menü öffnen" });
    const nav = document.getElementById("mobile-navigation");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-controls")).toBe(nav.id);
    expect(nav.hidden).toBe(true);
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(nav.hidden).toBe(false);
    fireEvent.click(within(nav).getByRole("link", { name: "Produkte" }));
    expect(nav.hidden).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("returns focus to the toggle when Escape closes the menu", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Menü öffnen" });
    fireEvent.click(toggle);
    within(document.getElementById("mobile-navigation"))
      .getByRole("link", { name: "Inspiration" })
      .focus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle).toBe(document.activeElement);
  });

  it("closes the mobile disclosure when skipping to content", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Menü öffnen" }));
    fireEvent.click(screen.getByRole("link", { name: "Zum Inhalt springen" }));
    expect(document.getElementById("mobile-navigation").hidden).toBe(true);
  });

  it("resets the open disclosure on a desktop media change or resize", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Menü öffnen" });
    fireEvent.click(toggle);
    desktopMedia.matches = true;
    act(() => {
      for (const listener of desktopListeners) listener();
    });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.getElementById("mobile-navigation").hidden).toBe(true);
    desktopMedia.matches = false;
    fireEvent.click(toggle);
    desktopMedia.matches = true;
    fireEvent(window, new Event("resize"));
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("translates navigation and legal notices without closing an open menu", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Menü öffnen" }));
    const nav = document.getElementById("mobile-navigation");
    fireEvent.click(
      within(nav).getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    await screen.findByRole("heading", {
      name: "Paving the spaces that matter.",
    });
    expect(nav.hidden).toBe(false);
    expect(within(nav).getByRole("link", { name: "Products" })).toBeTruthy();
    expect(screen.getByRole("contentinfo").textContent).toContain(
      "Legal notice",
    );
    const summary = screen.getByText("Legal notice");
    expect(summary.closest("details").textContent).toContain(
      "before public release",
    );
    expect(summary.closest("details").open).toBe(false);
    fireEvent.click(summary);
    expect(summary.closest("details").open).toBe(true);
  });
});
