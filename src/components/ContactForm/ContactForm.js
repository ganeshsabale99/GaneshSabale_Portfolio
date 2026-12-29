import React, { useState } from "react";
import { contactData } from "../../portfolioData";
import "./ContactForm.css";

/*
 * Messages go to Netlify Forms. The form name and field names must match
 * the hidden form in public/index.html, which Netlify reads when it deploys.
 */
export default function ContactForm() {
  const { form, email } = contactData;
  const [status, setStatus] = useState("idle"); // idle, sending, sent, failed

  const send = (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const element = event.target;
    setStatus("sending");
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(element)).toString(),
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Status ${response.status}`);
        element.reset();
        setStatus("sent");
      })
      .catch(() => setStatus("failed"));
  };

  return (
    <form
      className="site-card glass contact-form"
      name="contact__main"
      method="POST"
      onSubmit={send}
    >
      <span className="glass__light" aria-hidden="true"></span>
      <input type="hidden" name="form-name" value="contact__main" />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" defaultValue="" tabIndex="-1" autoComplete="off" />
        </label>
      </p>
      <h3 className="contact-form__title">{form.title}</h3>
      <div className="contact-form__row">
        <label>
          {form.name}
          <input type="text" name="YourName" autoComplete="name" maxLength="100" required />
        </label>
        <label>
          {form.email}
          <input type="email" name="Email" autoComplete="email" maxLength="200" required />
        </label>
      </div>
      <label>
        {form.subject}
        <input type="text" name="Subject" defaultValue="" maxLength="150" />
      </label>
      <label>
        {form.message}
        <textarea name="message" rows="5" maxLength="5000" required></textarea>
      </label>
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
