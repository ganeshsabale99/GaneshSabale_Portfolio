import React from "react";
import CardIcon from "../CardIcon/CardIcon";
import TechList from "../TechList/TechList";
import "./SkillsComponent.css";

/*
 *
 * @param {props} is getting it's data through the SkillContainer.js
 *
 */
export default function SkillsComponent({ title, icon, skills }) {
  return (
    <div className="skill-group">
      <span className="card-light" aria-hidden="true"></span>
      <h3>
        <CardIcon name={icon} />
        {title}
      </h3>
      <TechList items={skills} />
    </div>
  );
}
