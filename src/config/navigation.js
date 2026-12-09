/** Static on-page destinations. Labels are resolved by the shared i18n instance. */
export const navigationItems = Object.freeze([
  Object.freeze({
    id: "products",
    labelKey: "navigation.products",
    href: "#products",
  }),
  Object.freeze({
    id: "applications",
    labelKey: "navigation.applications",
    href: "#applications",
  }),
  Object.freeze({
    id: "projects",
    labelKey: "navigation.projects",
    href: "#projects",
  }),
  Object.freeze({ id: "about", labelKey: "navigation.about", href: "#about" }),
  Object.freeze({
    id: "contact",
    labelKey: "navigation.contact",
    href: "#contact",
  }),
]);

export const contactItem = navigationItems.find(({ id }) => id === "contact");
