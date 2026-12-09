/** Public configuration only. Values shipped to the browser cannot be secret. */
const temporaryBrandName = "PFLASTERWERK";

export const siteConfig = Object.freeze({
  brandName: temporaryBrandName,
  defaultLanguage: "de",
  supportedLanguages: Object.freeze(["de", "en"]),
  siteTitle: temporaryBrandName,
  /** Add only client-verified public details. Never put private values here. */
  contact: Object.freeze({
    email: null,
    phone: null,
    displayPhone: null,
    address: null,
    openingHours: null,
  }),
});
