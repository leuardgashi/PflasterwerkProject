const publicEmailPattern = /^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const publicPhonePattern = /^\+?[\d ()./-]+$/;
function hasControlCharacters(value) {
  return [...value].some((character) => {
    const code = character.charCodeAt(0);
    return code < 32 || code === 127;
  });
}

/** Only fixed mailto and tel schemes are produced; invalid public config is omitted. */
export function getPublicContactInfo(contact) {
  const info = {};
  if (!contact || typeof contact !== "object") return info;

  const email = typeof contact.email === "string" ? contact.email.trim() : "";
  if (email && email.length <= 254 && publicEmailPattern.test(email)) {
    info.email = { label: email, href: `mailto:${email}` };
  }

  const phone = typeof contact.phone === "string" ? contact.phone.trim() : "";
  if (
    phone &&
    phone.length <= 40 &&
    publicPhonePattern.test(phone) &&
    (phone.match(/\d/g) || []).length >= 5
  ) {
    const display =
      typeof contact.displayPhone === "string"
        ? contact.displayPhone.trim()
        : "";
    info.phone = {
      label:
        display && !hasControlCharacters(display) && display.length <= 40
          ? display
          : phone,
      href: `tel:${phone.replace(/[\s()./-]/g, "")}`,
    };
  }

  for (const field of ["address", "openingHours"]) {
    const value =
      typeof contact[field] === "string" ? contact[field].trim() : "";
    if (value && value.length <= 200 && !hasControlCharacters(value))
      info[field] = value;
  }
  return info;
}
