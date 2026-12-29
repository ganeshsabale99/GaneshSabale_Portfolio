import React from "react";
import "./NavbarLogo.css";

/*
 *
 * @param {props} is getting it's data through the HeaderContainer.js
 *
 */
export default function NavbarLogo(props) {
  return (
    <a
      className="navbar-brand logo"
      href="#home"
      aria-label={props.name__ariaLabel}
      data-name={props.name__ariaLabel}
    >
      <b className="logo__mark" aria-hidden="true">
        {props.first__word[0]}
        {props.inspan[0]}
      </b>
      <span className="logo__name">
        {props.first__word} <span>{props.inspan}</span>
      </span>
    </a>
  );
}
