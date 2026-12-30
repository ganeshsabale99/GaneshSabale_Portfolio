import React from "react";
import CardIcon from "../../components/CardIcon/CardIcon";
import { resumeData } from "../../portfolioData";
import "./ResumeContainer.css";

export default function ResumeContainer() {
  return (
    <section className="resume site-section site-section--tint" id={resumeData.id}>
      <div className="container site-split">
        <div>
          <h2 className="site-title">{resumeData.title}</h2>
          <p className="resume__links">
            <a
              className="site-link"
              href={resumeData.resumeURL}
              download={resumeData.resumeFileName}
            >
              {resumeData.resumeAnchorText}
            </a>
            <a
              className="site-link"
              href={resumeData.resumeURL}
              rel="noopener noreferrer"
              target="_blank"
            >
              {resumeData.resumeViewText}
            </a>
          </p>
        </div>
        <div>
          {resumeData.columns.map((column) => (
            <div className="resume__part" key={column.id}>
              <span className="card-light" aria-hidden="true"></span>
              <h3>
                <CardIcon name={column.icon} />
                {column.title}
              </h3>
              <ol>
                {column.items.map((item) => (
                  <li key={item.id}>
                    <span className="resume__date">{item.date}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p className="resume__place">{item.place}</p>
                      {item.text && <p>{item.text}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
