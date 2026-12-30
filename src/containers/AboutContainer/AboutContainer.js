import React from "react";
import CardIcon from "../../components/CardIcon/CardIcon";
import { AboutSection } from "../../portfolioData";
import "./AboutSection.css";

export default function AboutContainer() {
  return (
    <section className="about-me site-section" id={AboutSection.id}>
      <div className="container site-split">
        <h2 className="site-title">{AboutSection.title}</h2>
        <div>
          <p className="about-me__intro">{AboutSection.intro}</p>
          {AboutSection.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <dl className="about-me__numbers">
            {AboutSection.highlights.map((item) => (
              <div key={item.id}>
                <dt>{item.label}</dt>
                <dd>
                  <CardIcon name={item.icon} />
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
