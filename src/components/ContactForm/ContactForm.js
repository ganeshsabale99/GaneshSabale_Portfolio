import React, { useState } from "react";
import { contactData } from "../../portfolioData";
import contactSchema from "../../contactSchema";
import "./ContactForm.css";

const readFields = (form) => {
  const fields = {};
  new FormData(form).forEach((value, name) => {
    fields[name] = value;
  });
  return fields;
};

/* The first problem of every field, e.g. { email: "Please enter your email" } */
const findErrors = (fields) => {
  const result = contactSchema.safeParse(fields);
  const errors = {};
  if (!result.success) {
    result.error.issues.forEach(({ path, message }) => {
      if (!errors[path[0]]) errors[path[0]] = message;
    });
  }
  return errors;
};

function Field({ name, label, error, tag: Tag = "input", ...rest }) {
  const errorId = `contact-${name}-error`;
  return (
    <div className="contact-form__field">
      <label className={rest.required ? "contact-form__label--required" : undefined} htmlFor={`contact-${name}`}>
        {label}
      </label>
      <Tag
        id={`contact-${name}`}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <p className="contact-form__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

/*
 * Messages go to netlify/functions/contact.js, which emails them with
 * Nodemailer. The field names must match contactSchema.js.
 */
export default function ContactForm() {
  const { form, email } = contactData;
  const [status, setStatus] = useState("idle"); // idle, sending, sent, failed
  const [errors, setErrors] = useState({});

  const send = (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const element = event.target;
    const fields = readFields(element);
    const found = findErrors(fields);
    setErrors(found);
    const wrong = Object.keys(fields).find((name) => found[name]);
    if (wrong) {
      setStatus("idle");
      element.elements[wrong].focus();
      return;
    }
    setStatus("sending");
    fetch("/.netlify/functions/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Status ${response.status}`);
        element.reset();
        setStatus("sent");
      })
      .catch(() => setStatus("failed"));
  };

  // a message under a field goes away as soon as the field is right
  const recheck = (event) => {
    const { name, form: element } = event.target;
    if (!errors[name]) return;
    const message = findErrors(readFields(element))[name];
    setErrors((current) => ({ ...current, [name]: message }));
  };

  return (
    <form
      className="site-card glass contact-form"
      onSubmit={send}
      onChange={recheck}
      noValidate
    >
      <span className="glass__light" aria-hidden="true"></span>
      <p hidden>
        <label>
          Leave this empty: <input name="website" defaultValue="" tabIndex="-1" autoComplete="off" />
        </label>
      </p>
      <h3 className="contact-form__title">{form.title}</h3>
      <div className="contact-form__row">
        <Field name="name" label={form.name} error={errors.name} type="text" autoComplete="name" maxLength="100" defaultValue="" required />
        <Field name="email" label={form.email} error={errors.email} type="email" autoComplete="email" maxLength="200" defaultValue="" required />
      </div>
      <div className="contact-form__row">
        <Field name="phone" label={form.phone} error={errors.phone} type="tel" autoComplete="tel" maxLength="30" defaultValue="" />
        <Field name="subject" label={form.subject} error={errors.subject} type="text" maxLength="150" defaultValue="" />
      </div>
      <Field name="message" label={form.message} error={errors.message} tag="textarea" rows="5" maxLength="5000" defaultValue="" required />
      <button
        type="submit"
        className="site-button site-button--main contact-form__send"
        disabled={status === "sending"}
      >
        {status === "sending" ? form.sending : form.send}
      </button>
      <p className={`contact-form__status contact-form__status--${status}`} role="status">
        {status === "sent" && form.sent}
        {status === "failed" && (
          <>
            {form.failed} <a href={`mailto:${email}`}>{email}</a>
          </>
        )}
      </p>
    </form>
  );
}
