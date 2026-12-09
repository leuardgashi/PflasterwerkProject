export const contactFields = Object.freeze({
  name: Object.freeze({
    required: true,
    minLength: 2,
    maxLength: 100,
    type: "text",
    autoComplete: "name",
  }),
  email: Object.freeze({
    required: true,
    maxLength: 254,
    type: "email",
    autoComplete: "email",
  }),
  phone: Object.freeze({
    required: false,
    maxLength: 40,
    type: "tel",
    autoComplete: "tel",
  }),
  projectType: Object.freeze({ required: false }),
  message: Object.freeze({ required: true, minLength: 10, maxLength: 2000 }),
});

export const projectTypes = Object.freeze([
  "driveway",
  "patio-garden",
  "walkway",
  "parking",
  "public-space",
  "commercial-industrial",
  "other",
]);

export const initialContactValues = Object.freeze({
  name: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
});
