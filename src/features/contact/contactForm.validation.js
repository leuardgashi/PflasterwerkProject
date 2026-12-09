import { contactFields, projectTypes } from "./contactForm.config.js";

const emailPattern = /^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/;
const phonePattern = /^\+?[\d ()./-]+$/;

function hasControlCharacters(value, allowParagraphs = false) {
  return [...value].some((character) => {
    const code = character.charCodeAt(0);
    return (
      code === 127 ||
      (code < 32 && !(allowParagraphs && [9, 10, 13].includes(code)))
    );
  });
}

/** Field errors are stable IDs; the form translates them at render time. */
export function validateContactForm(input) {
  const values =
    input && typeof input === "object" && !Array.isArray(input) ? input : {};
  const errors = {};

  for (const [field, rules] of Object.entries(contactFields)) {
    const raw = values[field];
    if (raw == null) {
      if (rules.required) errors[field] = "required";
      continue;
    }
    if (typeof raw !== "string") {
      errors[field] = "invalidType";
      continue;
    }
    const value = raw.trim();
    if (!value) {
      if (rules.required) errors[field] = "required";
      continue;
    }
    if (hasControlCharacters(raw, field === "message")) {
      errors[field] = "invalidCharacters";
      continue;
    }
    if (rules.maxLength && raw.length > rules.maxLength) {
      errors[field] = "maxLength";
      continue;
    }
    if (rules.minLength && value.length < rules.minLength) {
      errors[field] = "minLength";
      continue;
    }
    if (
      field === "email" &&
      (!emailPattern.test(value) ||
        value.split("@")[0].startsWith(".") ||
        value.split("@")[0].endsWith(".") ||
        value.includes(".."))
    ) {
      errors[field] = "invalidEmail";
    } else if (
      field === "phone" &&
      (!phonePattern.test(value) || (value.match(/\d/g) || []).length < 5)
    ) {
      errors[field] = "invalidPhone";
    } else if (field === "projectType" && !projectTypes.includes(value)) {
      errors[field] = "invalidProjectType";
    }
  }

  return errors;
}
