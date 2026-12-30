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
      {props.first__word} {props.inspan}
    </a>
  );
}
