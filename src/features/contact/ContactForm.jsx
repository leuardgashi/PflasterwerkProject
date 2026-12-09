import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  contactFields,
  initialContactValues,
  projectTypes,
} from "./contactForm.config.js";
import { validateContactForm } from "./contactForm.validation.js";
import "./ContactForm.css";

export function ContactForm() {
  const { t } = useTranslation();
  const [values, setValues] = useState(() => ({ ...initialContactValues }));
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [previewValid, setPreviewValid] = useState(false);
  const fieldRefs = useRef({});
  const errors = validateContactForm(values);
  const hasErrors = Object.keys(errors).length > 0;

  function visibleError(field) {
    return attempted || touched[field] ? errors[field] : undefined;
  }

  function errorText(field, code) {
    return t(`contact.validation.${code}`, {
      min: contactFields[field].minLength,
      max: contactFields[field].maxLength,
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setPreviewValid(false);
  }

  function handleBlur(event) {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setAttempted(true);
    const currentErrors = validateContactForm(values);
    const firstInvalid = Object.keys(contactFields).find(
      (field) => currentErrors[field],
    );
    if (firstInvalid) {
      setPreviewValid(false);
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    setPreviewValid(true);
  }

  function textField(field) {
    const rules = contactFields[field];
    const error = visibleError(field);
    return (
      <div className="contact-form__field">
        <label htmlFor={`contact-${field}`}>
          {t(`contact.fields.${field}`)}{" "}
          <span>
            {t(rules.required ? "contact.required" : "contact.optional")}
          </span>
        </label>
        <input
          id={`contact-${field}`}
          ref={(element) => {
            fieldRefs.current[field] = element;
          }}
          name={field}
          type={rules.type}
          autoComplete={rules.autoComplete}
          required={rules.required}
          minLength={rules.minLength}
          maxLength={rules.maxLength}
          value={values[field]}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `contact-${field}-error` : undefined}
        />
        {error && (
          <p id={`contact-${field}-error`} className="contact-form__error">
            {errorText(field, error)}
          </p>
        )}
      </div>
    );
  }

  const projectError = visibleError("projectType");
  const messageError = visibleError("message");

  return (
    <div className="contact-form">
      <div className="contact-form__intro">
        <h3 id="contact-form-heading">{t("contact.formHeading")}</h3>
        <p id="contact-preview-notice" className="contact-form__notice">
          {t("contact.previewNotice")}
        </p>
      </div>
      <form
        method="dialog"
        noValidate
        aria-labelledby="contact-form-heading"
        aria-describedby="contact-preview-notice"
        onSubmit={handleSubmit}
      >
        {attempted && hasErrors && (
          <p className="contact-form__summary" role="alert">
            {t("contact.validation.summary")}
          </p>
        )}
        <div className="contact-form__row">
          {textField("name")}
          {textField("email")}
        </div>
        <div className="contact-form__row">
          {textField("phone")}
          <div className="contact-form__field">
            <label htmlFor="contact-projectType">
              {t("contact.fields.projectType")}{" "}
              <span>{t("contact.optional")}</span>
            </label>
            <select
              id="contact-projectType"
              ref={(element) => {
                fieldRefs.current.projectType = element;
              }}
              name="projectType"
              value={values.projectType}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(projectError)}
              aria-describedby={
                projectError ? "contact-projectType-error" : undefined
              }
            >
              <option value="">{t("contact.projectTypeEmpty")}</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {t(`contact.projectTypes.${type}`)}
                </option>
              ))}
            </select>
            {projectError && (
              <p id="contact-projectType-error" className="contact-form__error">
                {errorText("projectType", projectError)}
              </p>
            )}
          </div>
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-message">
            {t("contact.fields.message")} <span>{t("contact.required")}</span>
          </label>
          <textarea
            id="contact-message"
            ref={(element) => {
              fieldRefs.current.message = element;
            }}
            name="message"
            required
            minLength={contactFields.message.minLength}
            maxLength={contactFields.message.maxLength}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(messageError)}
            aria-describedby={
              messageError ? "contact-message-error" : undefined
            }
            rows={6}
          />
          {messageError && (
            <p id="contact-message-error" className="contact-form__error">
              {errorText("message", messageError)}
            </p>
          )}
        </div>
        <div className="contact-form__footer">
          <button type="submit">{t("contact.submit")}</button>
          {previewValid && (
            <p className="contact-form__result" role="status">
              {t("contact.previewResult")}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
