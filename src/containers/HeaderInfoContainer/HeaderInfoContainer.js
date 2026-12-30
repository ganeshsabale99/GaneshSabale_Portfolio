import React from "react";
import GlassBackdrop from "../../components/GlassBackdrop/GlassBackdrop";
import HeaderInfo from "../../components/HeaderInfo/HeaderInfo";
import HeroScene from "../../components/HeroScene/HeroScene";
import { headerInfo, headerStats } from "../../portfolioData";

import "./HeaderInfoContainer.css";

export default function HeaderInfoContainer() {
  return (
    <section className="hero" id="home">
      <GlassBackdrop />
      <div className="hero__inner">
        <HeaderInfo {...headerInfo} />
        <HeroScene />
      </div>
      <ul className="hero__stats">
        {headerStats.map((stat) => (
          <li key={stat.id}>
            <strong>{stat.value}</strong> {stat.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
