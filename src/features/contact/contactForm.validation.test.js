import { describe, expect, it } from "vitest";
import { contactFields, projectTypes } from "./contactForm.config.js";
import { validateContactForm } from "./contactForm.validation.js";

const valid = {
  name: "Élodie O’Connor-Silva",
  email: "elodie@example.org",
  phone: "+33 (0) 1 23 45 67 89",
  projectType: "patio-garden",
  message: "An outdoor space with a planted terrace.",
};

describe("contact form validation", () => {
  it("accepts valid international input and empty optional fields without mutation", () => {
    const values = { ...valid };
    expect(validateContactForm(values)).toEqual({});
    expect(values).toEqual(valid);
    expect(
      validateContactForm({ ...valid, phone: "", projectType: "" }),
    ).toEqual({});
    expect(
      validateContactForm({
        name: "李雷",
        email: "lee@example.org",
        message: "A paved courtyard.",
      }),
    ).toEqual({});
  });

  it("requires meaningful name, email and message values", () => {
    expect(validateContactForm({})).toEqual({
      name: "required",
      email: "required",
      message: "required",
    });
    expect(validateContactForm(null)).toEqual({
      name: "required",
      email: "required",
      message: "required",
    });
    expect(
      validateContactForm({
        ...valid,
        name: " ",
        email: "  ",
        message: "\n   ",
      }),
    ).toEqual({ name: "required", email: "required", message: "required" });
  });

  it("enforces length limits even when callers bypass HTML attributes", () => {
    expect(validateContactForm({ ...valid, name: "A" }).name).toBe("minLength");
    expect(
      validateContactForm({
        ...valid,
        name: "A".repeat(contactFields.name.maxLength + 1),
      }).name,
    ).toBe("maxLength");
    expect(
      validateContactForm({ ...valid, email: `${"a".repeat(250)}@example.org` })
        .email,
    ).toBe("maxLength");
    expect(
      validateContactForm({
        ...valid,
        phone: "1".repeat(contactFields.phone.maxLength + 1),
      }).phone,
    ).toBe("maxLength");
    expect(validateContactForm({ ...valid, message: "short" }).message).toBe(
      "minLength",
    );
    expect(
      validateContactForm({
        ...valid,
        message: "X".repeat(contactFields.message.maxLength + 1),
      }).message,
    ).toBe("maxLength");
  });

  it("checks email and optional phone syntax without assuming a German format", () => {
    for (const email of [
      "plainaddress",
      "a@",
      "a@example",
      "a b@example.org",
      "a@@example.org",
      "a@example..org",
      ".a@example.org",
    ]) {
      expect(validateContactForm({ ...valid, email }).email).toBe(
        "invalidEmail",
      );
    }
    for (const phone of ["abcde", "1234", "555<script>"]) {
      expect(validateContactForm({ ...valid, phone }).phone).toBe(
        "invalidPhone",
      );
    }
    expect(validateContactForm({ ...valid, phone: "+1\n5551234" }).phone).toBe(
      "invalidCharacters",
    );
    expect(
      validateContactForm({ ...valid, phone: "+1 (212) 555-0187" }),
    ).toEqual({});
  });

  it("uses the configured project-type allowlist", () => {
    expect(projectTypes).toHaveLength(7);
    for (const projectType of projectTypes)
      expect(validateContactForm({ ...valid, projectType })).toEqual({});
    expect(
      validateContactForm({ ...valid, projectType: "unknown" }).projectType,
    ).toBe("invalidProjectType");
  });

  it("handles unexpected value types without throwing or changing input", () => {
    const malformed = {
      ...valid,
      name: {},
      email: 42,
      phone: [],
      projectType: true,
      message: Symbol("message"),
    };
    expect(validateContactForm(malformed)).toEqual({
      name: "invalidType",
      email: "invalidType",
      phone: "invalidType",
      projectType: "invalidType",
      message: "invalidType",
    });
    expect(malformed.phone).toEqual([]);
    expect(validateContactForm([])).toEqual({
      name: "required",
      email: "required",
      message: "required",
    });
  });
});
