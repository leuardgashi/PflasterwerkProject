/** Public configuration only. Values shipped to the browser cannot be secret. */
const temporaryBrandName = 'PFLASTERWERK'

export const siteConfig = Object.freeze({
  brandName: temporaryBrandName,
  defaultLanguage: 'de',
  supportedLanguages: Object.freeze(['de', 'en']),
  siteTitle: temporaryBrandName,
})
