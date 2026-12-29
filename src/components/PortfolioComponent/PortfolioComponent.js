import React from "react";
import TechList from "../TechList/TechList";
import "./PortfolioComponent.css";

/*
 *
 * @param {props} is getting it's data through the PortfolioContainer.js
 *
 */

export default function PortfolioComponent(props) {
  return (
    <article className={`project glass ${props.imgURL ? "" : "project--work"} ${
        props.filter__word
      } all`}>
      <span className="glass__light" aria-hidden="true"></span>
      {props.imgURL ? (
        <a
          className="project__image"
          aria-label={`${props.liveDemoText}: ${props.projectName}`}
          rel="noopener noreferrer"
          target="_blank"
          href={props.liveDemo}
        >
          {/* width and height reserve the space, so the page does not jump when it loads */}
          <img src={props.imgURL} alt="" width="1350" height="627" loading="lazy" />
          <span className="project__category">{props.category}</span>
        </a>
      ) : (
        <div className="project__image project__image--icon">
          <i className={props.fontIcon}></i>
          <span className="project__category">{props.category}</span>
        </div>
      )}
      <div className="project__body">
        <h3>{props.projectName}</h3>
        <p>{props.project__info}</p>
        <TechList items={props.technologies.map((name) => ({ name }))} />
        {props.liveDemo ? (
          <div className="project__links">
            <a
              className="project__link project__link--main"
              aria-label={`${props.liveDemoText}: ${props.projectName}`}
              rel="noopener noreferrer"
              target="_blank"
              href={props.liveDemo}
            >
              <i className="fas fa-external-link-alt"></i> {props.liveDemoText}
            </a>
            {props.sourceURL && (
              <a
                className="project__link"
                aria-label={`${props.sourceCodeText}: ${props.projectName}`}
                rel="noopener noreferrer"
                target="_blank"
                href={props.sourceURL}
              >
                <i className="fab fa-github"></i> {props.sourceCodeText}
              </a>
            )}
          </div>
        ) : (
          <p className="project__private">
            <i className="fas fa-lock"></i> {props.privateText}
          </p>
        )}
      </div>
    </article>
  );
}
