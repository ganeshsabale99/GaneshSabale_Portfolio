import React from "react";
import TechIcon from "../HeroScene/TechIcon";
import skillIcons from "./skillIcons";
import "./TechList.css";

/* Row of technology chips. Each item shows its logo, or its fontIcon if it has no logo. */
export default function TechList({ items }) {
  return (
    <ul className="tech-list">
      {items.map((item) => (
        <li key={item.name}>
          <span className="tech-list__logo">
            {skillIcons[item.name] ? (
              <TechIcon icon={skillIcons[item.name]} />
            ) : (
              <i className={item.fontIcon}></i>
            )}
          </span>
          {item.name}
        </li>
      ))}
    </ul>
  );
}
