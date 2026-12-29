import React, { useState } from "react";
import { contactData, footerSocialData } from "../../portfolioData";
import ContactForm from "../../components/ContactForm/ContactForm";
import "./ContactContainer.css";

export default function ContactContainer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(contactData.email).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {} // blocked by the browser: the address is still on the page
    );
  };

  return (
    <section
      className="contact padding-top-bottom custom__outline text-center"
      id={contactData.id}
    >
      <div className="container">
        <h2
          className="h2__style text-uppercase d-inline-block position-relative custom__underline mb-5"
          data-title={contactData.contactText}
        >
          {contactData.contactText}
        </h2>
        <p className="mb-4">{contactData.intro}</p>
        <div className="contact__columns">
          <div>
            <div className="contact__cards">
              {footerSocialData.map((item) => {
                const newTab = item.socialURL.startsWith("http");
                return (
                  <a
                    key={item.id}
                    className="site-card glass contact__card"
                    href={item.socialURL}
                    target={newTab ? "_blank" : undefined}
                    rel={newTab ? "noopener noreferrer" : undefined}
                  >
                    <span className="glass__light" aria-hidden="true"></span>
                    <span className="site-badge">
                      <i className={item.socialImg}></i>
                    </span>
                    <span className="contact__text">
                      <span className="contact__label">{item.socialName}</span>
                      <span className="contact__value">{item.display}</span>
                    </span>
                  </a>
                );
              })}
            </div>
            <div className="site-buttons">
              <a
                className="site-button"
                href={`mailto:${contactData.email}`}
              >
                <i className="fas fa-paper-plane"></i> Email Me
              </a>
              {navigator.clipboard && (
                <button type="button" className="site-button" onClick={copyEmail}>
                  <i className="fas fa-copy"></i>{" "}
                  <span aria-live="polite">
                    {copied ? contactData.copiedText : contactData.copyText}
                  </span>
                </button>
              )}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
