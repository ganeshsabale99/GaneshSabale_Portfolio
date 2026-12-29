import React from "react";
import "./NavbarLinks.css";

/*
 *
 * @param {props} is getting it's data through the HeaderContainer.js
 *
 */
export default function NavbarLinks(props) {
  return (
    <>
      <li
        id={props.label__span__title}
        className="text-capitalize nav-item"
        data-target=".navbar-collapse.show"
        data-toggle="collapse"
      >
        <a
          href={props.navigateTo}
          aria-label={props.label__span__title}
          className={`nav-link ${
            props.navigateTo === "#contact" ? "nav-link--button" : ""
          }`}
        >
          {props.label__span__title}
        </a>
      </li>
    </>
  );
}
