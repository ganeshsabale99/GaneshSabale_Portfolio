import React from "react";
import "./HeaderInfo.css";
import { footerSocialData } from "../../portfolioData";

/*
 *
 * @param {props} is getting it's data through the HeaderInfoContainer.js
 *
 */
export default function HeaderInfo(props) {
  return (
    <div className="hero-info">
      <div className="hero-info__intro">
        <img src={props.imgURL} alt={`${props.firstName} ${props.lastName}`} />
        <p>{props.job}</p>
      </div>
      <h1 className="hero-info__name">
        {props.firstName} {props.lastName}
      </h1>
      <p className="hero-info__summary">{props.summary}</p>
      <div className="hero-info__actions">
        <a className="site-button site-button--main" href={props.projectsLink}>
          {props.projectsText}
        </a>
        <a
          className="site-button"
          href={props.resumeLink}
          download={props.resumeFileName}
        >
          {props.AnchorText}
        </a>
      </div>
      <ul className="hero-info__social">
        {footerSocialData.map((item) => (
          <li key={item.id}>
            <a href={item.socialURL} target="_blank" rel="noreferrer noopener">
              {item.socialName}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
