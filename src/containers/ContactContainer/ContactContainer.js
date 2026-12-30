import React, { useState } from "react";
import { contactData, footerSocialData } from "../../portfolioData";
import CardIcon from "../../components/CardIcon/CardIcon";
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
    <section className="contact site-section" id={contactData.id}>
      <div className="container contact__columns">
        <div>
          <h2 className="site-title">{contactData.contactText}</h2>
          <p>{contactData.intro}</p>
          <dl className="contact__list">
            {footerSocialData.map((item) => {
              const newTab = item.socialURL.startsWith("http");
              return (
                <div key={item.id}>
                  <dt>
                    <CardIcon name={item.icon} />
                    {item.socialName}
                  </dt>
                  <dd>
                    <a
                      className="site-link"
                      href={item.socialURL}
                      target={newTab ? "_blank" : undefined}
                      rel={newTab ? "noopener noreferrer" : undefined}
                    >
                      {item.display}
                    </a>
                  </dd>
                </div>
              );
            })}
          </dl>
          {navigator.clipboard && (
            <button type="button" className="site-button" onClick={copyEmail}>
              <span aria-live="polite">
                {copied ? contactData.copiedText : contactData.copyText}
              </span>
            </button>
          )}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
