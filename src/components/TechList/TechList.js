import React from "react";
import TechIcon from "../HeroScene/TechIcon";
import skillIcons from "./skillIcons";
import "./TechList.css";

/* Row of technologies, with their logo when there is one in skillIcons.js. */
export default function TechList({ items }) {
  return (
    <ul className="tech-list">
      {items.map(({ name }) => (
        <li key={name}>
          {skillIcons[name] && <TechIcon icon={skillIcons[name]} />}
          {name}
        </li>
      ))}
    </ul>
  );
}
