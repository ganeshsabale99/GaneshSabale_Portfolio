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
        <div className="hero-info__photo">
          <img src={props.imgURL} alt={`${props.firstName} ${props.lastName}`} />
          <span className="hero-info__status" />
        </div>
        <p className="hero-info__greeting">
          Hi, I’m{" "}
          <span className="hero-info__wave" role="img" aria-label="waving hand">
            👋
          </span>
        </p>
      </div>
      <h1 className="hero-info__name">
        {props.firstName} <span>{props.lastName}</span>
      </h1>
      <p className="hero-info__job">{props.job}</p>
      <p className="hero-info__summary">{props.summary}</p>
      <div className="hero-info__social">
        {footerSocialData.map((item) => (
          <a
            key={item.id}
            href={item.socialURL}
            target="_blank"
            rel="noreferrer noopener"
            title={item.socialName}
            aria-label={item.socialName}
          >
            <i className={item.socialImg}></i>
          </a>
        ))}
      </div>
      <div className="hero-info__actions">
        <a
          className="hero-info__button hero-info__button--main"
          href={props.resumeLink}
          download={props.resumeFileName}
        >
          <i className={props.fontIcon}></i> {props.AnchorText}
        </a>
        <a className="hero-info__button" href={props.projectsLink}>
          <i className="fas fa-play"></i> {props.projectsText}
        </a>
      </div>
    </div>
  );
}
