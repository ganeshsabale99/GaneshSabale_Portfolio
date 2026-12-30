import React from "react";
import SkillsComponent from "../../components/SkillsComponent/SkillsComponent";
import { skillGroups, SkillsSection } from "../../portfolioData";

export default function SkillContainer() {
  return (
    <section className="skills site-section site-section--tint" id={SkillsSection.id}>
      <div className="container site-split">
        <h2 className="site-title">{SkillsSection.title}</h2>
        <div>
          {skillGroups.map((group) => (
            <SkillsComponent
              key={group.id}
              title={group.title}
              icon={group.icon}
              skills={group.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
