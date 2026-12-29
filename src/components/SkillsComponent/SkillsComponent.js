import React from "react";
import TechList from "../TechList/TechList";
import "./SkillsComponent.css";

/*
 *
 * @param {props} is getting it's data through the SkillContainer.js
 *
 */
export default function SkillsComponent({ title, fontIcon, skills }) {
  return (
    <article className="skill-group glass">
      <span className="glass__light" aria-hidden="true"></span>
      <h3 className="skill-group__title">
        <span className="skill-group__badge">
          <i className={fontIcon}></i>
        </span>
        {title}
      </h3>
      <TechList items={skills} />
    </article>
  );
}
