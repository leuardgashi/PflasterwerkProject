// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import App from "../../App.jsx";
import { i18n } from "../../i18n/index.js";

beforeEach(async () => {
  await i18n.changeLanguage("de");
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function renderContact() {
  const { container } = render(<App />);
  return { container, section: container.querySelector("#contact") };
}

function fillValid(section) {
  fireEvent.change(within(section).getByLabelText(/Name/), {
    target: { value: "Test Person" },
  });
  fireEvent.change(within(section).getByLabelText(/E-Mail-Adresse/), {
    target: { value: "test@example.org" },
  });
  fireEvent.change(within(section).getByLabelText(/Nachricht/), {
    target: { value: "A fictional paved courtyard concept." },
  });
}

describe("contact preview", () => {
  it("replaces the placeholder with one accessible form and no invented contact links", () => {
    const { container, section } = renderContact();
    expect(section).toBeTruthy();
    expect(
      within(section).getByRole("heading", {
        level: 2,
        name: "Lassen Sie uns Ihr Projekt besprechen.",
      }),
    ).toBeTruthy();
    expect(
      within(section).getByRole("heading", { level: 3, name: "Ihre Anfrage" }),
    ).toBeTruthy();
    expect(
      within(section).getByRole("form", { name: "Ihre Anfrage" }),
    ).toBeTruthy();
    expect(
      within(section).getByText(
        /Bitte verwenden Sie ausschließlich fiktive Testdaten/,
      ),
    ).toBeTruthy();
    expect(within(section).getAllByText("(Pflichtfeld)")).toHaveLength(3);
    expect(
      within(section)
        .getByLabelText(/E-Mail-Adresse/)
        .getAttribute("type"),
    ).toBe("email");
    expect(
      within(section)
        .getByLabelText(/Telefonnummer/)
        .getAttribute("type"),
    ).toBe("tel");
    expect(within(section).getByLabelText(/Projekttyp/).tagName).toBe("SELECT");
    expect(within(section).queryAllByRole("link")).toHaveLength(0);
    expect(container.querySelectorAll("#contact")).toHaveLength(1);
    expect(container.querySelectorAll("form")).toHaveLength(1);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(
      container.querySelectorAll('a[href="#contact"]').length,
    ).toBeGreaterThan(0);
    expect(container.textContent).not.toContain(
      "Kontaktmöglichkeiten werden ergänzt",
    );
  });

  it("shows associated errors, focuses the first invalid field and preserves values", () => {
    const { section } = renderContact();
    const name = within(section).getByLabelText(/Name/);
    const email = within(section).getByLabelText(/E-Mail-Adresse/);
    fireEvent.change(email, { target: { value: "bad-address" } });
    fireEvent.click(
      within(section).getByRole("button", { name: "Anfrage prüfen" }),
    );
    expect(name).toBe(document.activeElement);
    expect(email.value).toBe("bad-address");
    expect(name.getAttribute("aria-invalid")).toBe("true");
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(
      document.getElementById(name.getAttribute("aria-describedby"))
        .textContent,
    ).toContain("Bitte füllen");
    expect(
      document.getElementById(email.getAttribute("aria-describedby"))
        .textContent,
    ).toContain("E-Mail-Adresse");
    expect(within(section).getByRole("alert").textContent).toContain(
      "markierten Felder",
    );
    expect(within(section).queryByRole("status")).toBeNull();
  });

  it("validates without network, persistence, navigation or false submission feedback", () => {
    const fetch = vi.fn();
    const xhr = vi.fn();
    vi.stubGlobal("fetch", fetch);
    vi.stubGlobal("XMLHttpRequest", xhr);
    const storage = vi.spyOn(Storage.prototype, "setItem");
    const { section } = renderContact();
    fillValid(section);
    fireEvent.change(within(section).getByLabelText(/Projekttyp/), {
      target: { value: "driveway" },
    });
    const form = within(section).getByRole("form");
    expect(form.getAttribute("method")).toBe("dialog");
    const initialUrl = window.location.href;
    const submit = new Event("submit", { bubbles: true, cancelable: true });
    fireEvent(form, submit);
    expect(submit.defaultPrevented).toBe(true);
    expect(within(section).getByRole("status").textContent).toBe(
      "Ihre Eingaben sind gültig. In dieser Vorschau wurde keine Anfrage gesendet.",
    );
    expect(within(section).getByLabelText(/Name/).value).toBe("Test Person");
    expect(window.location.href).toBe(initialUrl);
    expect(fetch).not.toHaveBeenCalled();
    expect(xhr).not.toHaveBeenCalled();
    expect(storage).not.toHaveBeenCalled();
    expect(
      within(section).queryByText(/erfolgreich gesendet|received|submitted/i),
    ).toBeNull();
    fireEvent.change(within(section).getByLabelText(/Nachricht/), {
      target: { value: "A changed fictional concept." },
    });
    expect(within(section).queryByRole("status")).toBeNull();
  });

  it("preserves input and retranslates validation feedback when switching language", async () => {
    const { section } = renderContact();
    fireEvent.change(within(section).getByLabelText(/Name/), {
      target: { value: "A" },
    });
    fireEvent.change(within(section).getByLabelText(/E-Mail-Adresse/), {
      target: { value: "wrong" },
    });
    fireEvent.click(
      within(section).getByRole("button", { name: "Anfrage prüfen" }),
    );
    expect(
      within(section).getByText("Mindestens 2 Zeichen erforderlich."),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Sprache zu Englisch wechseln" }),
    );
    expect(
      await within(section).findByRole("heading", {
        level: 2,
        name: "Let's discuss your project.",
      }),
    ).toBeTruthy();
    expect(within(section).getByLabelText(/Name/).value).toBe("A");
    expect(within(section).getByLabelText(/Email address/).value).toBe("wrong");
    expect(
      within(section).getByText("At least 2 characters are required."),
    ).toBeTruthy();
    expect(
      within(section).getByText("Please enter a valid email address."),
    ).toBeTruthy();
    expect(
      within(section).getByRole("button", { name: "Validate inquiry" }),
    ).toBeTruthy();
  });

  it("keeps user text as input value rather than executable markup", () => {
    const { section } = renderContact();
    const message = within(section).getByLabelText(/Nachricht/);
    fireEvent.change(message, {
      target: { value: "<img src=x onerror=alert(1)>" },
    });
    expect(message.value).toContain("<img");
    expect(section.querySelectorAll("img")).toHaveLength(0);
  });
});
