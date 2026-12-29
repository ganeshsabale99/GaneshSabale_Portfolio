import React from "react";
import GlassBackdrop from "../../components/GlassBackdrop/GlassBackdrop";
import HeaderInfo from "../../components/HeaderInfo/HeaderInfo";
import HeroScene from "../../components/HeroScene/HeroScene";
import TechIcon from "../../components/HeroScene/TechIcon";
import techIcons from "../../components/HeroScene/techIcons";
import { headerInfo, headerStats } from "../../portfolioData";

import "./HeaderInfoContainer.css";

export default function HeaderInfoContainer() {
  return (
    <section className="hero" id="home">
      <GlassBackdrop />
      <div className="hero__inner">
        <HeaderInfo {...headerInfo} />
        <div className="hero__stage">
          <HeroScene />
          <ul className="hero__stack">
            {techIcons.map((icon) => (
              <li key={icon.name}>
                <TechIcon icon={icon} /> {icon.name}
              </li>
            ))}
          </ul>
          <ul className="hero__stats">
            {headerStats.map((stat) => (
              <li key={stat.id}>
                <i className={stat.fontIcon}></i>
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
