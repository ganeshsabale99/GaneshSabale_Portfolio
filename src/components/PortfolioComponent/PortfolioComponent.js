import React from "react";
import CardIcon from "../CardIcon/CardIcon";
import "./PortfolioComponent.css";

/*
 * Projects with a screenshot are cards; work projects have no public link or
 * picture, so they are rows of text.
 *
 * @param {props} is getting it's data through the PortfolioContainer.js
 *
 */
export default function PortfolioComponent(props) {
  const link = (url, text, className) => (
    <a
      className={className}
      aria-label={`${text}: ${props.projectName}`}
      rel="noopener noreferrer"
      target="_blank"
      href={url}
    >
      {text}
    </a>
  );

  return (
    <article
      className={`project ${props.imgURL ? "" : "project--work"} ${props.filter__word} all`}
    >
      <span className="card-light" aria-hidden="true"></span>
      {props.imgURL && (
        <a
          className="project__image"
          aria-label={`${props.liveDemoText}: ${props.projectName}`}
          rel="noopener noreferrer"
          target="_blank"
          href={props.liveDemo}
        >
          {/* width and height reserve the space, so the page does not jump when it loads */}
          <img src={props.imgURL} alt="" width="1350" height="627" loading="lazy" />
        </a>
      )}
      <div className="project__head">
        {props.icon && <CardIcon name={props.icon} />}
        <h3>{props.projectName}</h3>
        <p className="project__category">{props.category}</p>
      </div>
      <div className="project__body">
        <p>{props.project__info}</p>
        <p className="project__tech">{props.technologies.join(", ")}</p>
        {props.liveDemo && (
          <p className="project__links">
            {link(props.liveDemo, props.liveDemoText, "site-link")}
            {props.sourceURL && link(props.sourceURL, props.sourceCodeText, "site-link")}
          </p>
        )}
      </div>
    </article>
  );
}
