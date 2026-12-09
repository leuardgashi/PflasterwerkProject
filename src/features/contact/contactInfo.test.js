import { describe, expect, it } from "vitest";
import { getPublicContactInfo } from "./contactInfo.js";

describe("public contact details", () => {
  it("omits absent or malformed values and unsafe URL characters", () => {
    expect(getPublicContactInfo(null)).toEqual({});
    expect(
      getPublicContactInfo({
        email: "name@example.org?subject=x",
        phone: "+49\n123456",
        address: "Street\nName",
        openingHours: null,
      }),
    ).toEqual({});
  });

  it("builds only mailto and tel links for verified-style public values", () => {
    expect(
      getPublicContactInfo({
        email: "hello@example.org",
        phone: "+49 (30) 123-4567",
        displayPhone: "+49 30 123 4567",
        address: "Sample Street 1",
        openingHours: "Mon–Fri",
      }),
    ).toEqual({
      email: { label: "hello@example.org", href: "mailto:hello@example.org" },
      phone: { label: "+49 30 123 4567", href: "tel:+49301234567" },
      address: "Sample Street 1",
      openingHours: "Mon–Fri",
    });
  });
});
