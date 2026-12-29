import React from "react";
import { resumeData } from "../../portfolioData";
import "./ResumeContainer.css";

export default function ResumeContainer() {
  return (
    <section
      className="resume padding-top-bottom text-center custom__outline"
      id={resumeData.id}
    >
      <div className="container">
        <h2
          className="h2__style text-uppercase d-inline-block position-relative custom__underline mb-5"
          data-title={resumeData.id}
        >
          {resumeData.id}
        </h2>
        <p className="mb-4">{resumeData.resumeInfo}</p>
        <div className="resume__columns">
          {resumeData.columns.map((column) => (
            <article className="site-card glass" key={column.id}>
              <span className="glass__light" aria-hidden="true"></span>
              <h3 className="resume__title">
                <span className="site-badge">
                  <i className={column.fontIcon}></i>
                </span>
                {column.title}
              </h3>
              <ol className="resume__timeline">
                {column.items.map((item) => (
                  <li key={item.id}>
                    <span className="resume__date">{item.date}</span>
                    <h4>{item.title}</h4>
                    <p className="resume__place">{item.place}</p>
                    {item.text && <p>{item.text}</p>}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="site-buttons">
          <a
            className="site-button site-button--main"
            href={resumeData.resumeURL}
            download={resumeData.resumeFileName}
          >
            <i className="fas fa-download"></i> {resumeData.resumeAnchorText}
          </a>
          <a
            className="site-button"
            href={resumeData.resumeURL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <i className="fas fa-eye"></i> {resumeData.resumeViewText}
          </a>
        </div>
      </div>
    </section>
  );
}
