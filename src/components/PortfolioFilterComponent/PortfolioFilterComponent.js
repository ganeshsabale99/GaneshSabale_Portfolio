import React from "react";
import "./PortfolioFilterComponent.css";

/*
 *
 * @param {props} is getting it's data through the PortfolioContainer.js
 *
 */
export default function PortfolioFilterComponent(props) {
  return (
    <button
      type="button"
      className={`gallery__list--item filter ${props.active}`}
      aria-pressed={props.active !== ""}
      data-filter={props.filtering}
    >
      {props.list__word}
    </button>
  );
}
