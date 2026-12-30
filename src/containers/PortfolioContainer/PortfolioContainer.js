import React from "react";
import PortfolioComponent from "../../components/PortfolioComponent/PortfolioComponent";
import PortfolioFilterComponent from "../../components/PortfolioFilterComponent/PortfolioFilterComponent";
import {
  projectsData,
  portfolioList,
  portfolioSection,
} from "../../portfolioData";
import "./PortfolioContainer.css";

export default function PortfolioContainer() {
  const projects = projectsData.map((item) => {
    return (
      <PortfolioComponent
        key={item.id}
        liveDemo={item.liveDemo}
        projectName={item.projectName}
        imgURL={item.imgURL}
        icon={item.icon}
        category={item.category}
        technologies={item.technologies}
        project__info={item.project__info}
        liveDemoText={item.liveDemoText}
        sourceCodeText={item.sourceCodeText}
        sourceURL={item.sourceURL}
        filter__word={item.filter__word}
      />
    );
  });

  const filterList = portfolioList.map((item) => {
    return (
      <PortfolioFilterComponent
        key={item.id}
        filtering={item.filtering}
        list__word={item.list__word}
        active={item.active}
      />
    );
  });

  return (
    <section className="portfolio site-section" id={portfolioSection.id}>
      <div className="container">
        <h2 className="site-title">{portfolioSection.title}</h2>
        <p className="portfolio__intro">{portfolioSection.paragraph}</p>
        <div className="gallery__list" role="group" aria-label="Filter projects">
          {filterList}
        </div>
        <div className="card-holder">{projects}</div>
      </div>
    </section>
  );
}
