import React from "react";
import "./SkillContainer.css";
import SkillsComponent from "../../components/SkillsComponent/SkillsComponent";
import { skillGroups, SkillsSection } from "../../portfolioData";

export default function SkillContainer() {
  const skills = skillGroups.map((group) => (
    <SkillsComponent
      key={group.id}
      title={group.title}
      fontIcon={group.fontIcon}
      skills={group.skills}
    />
  ));

  return (
    <section
      className="skills padding-top-bottom text-center  custom__outline"
      id={SkillsSection.id}
    >
      <div className="container">
        <h2
          className="h2__style text-uppercase d-inline-block position-relative  mb-5"
          data-title={SkillsSection.title}
        >
          {SkillsSection.title}
        </h2>
        <div className="skill-holder">{skills}</div>
      </div>
    </section>
  );
}
