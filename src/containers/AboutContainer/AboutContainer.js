import React from "react";
// import ServiceComponent from "../../components/ServiceComponent/ServiceComponent";
import { AboutSection } from "../../portfolioData";
import "./AboutSection.css";

export default function AboutContainer() {
  // const services = servicesData.map((item) => {
  //   return (
  //     <ServiceComponent
  //       key={item.id}
  //       serviceName={item.serviceName}
  //       serviceImg={item.serviceImg}
  //       serviceDescription={item.serviceDescription}
  //     />
  //   );
  // });

  return (
    <section
      className="about-me padding-top-bottom text-center custom__outline"
      id={AboutSection.id}
    >
      <div className="container">
        <h2
          className="h2__style text-uppercase d-inline-block position-relative custom__underline mb-5"
          data-title={AboutSection.title}
        >
          {AboutSection.title}
        </h2>
        <p className="about-me__intro">{AboutSection.intro}</p>
        <div className="about-me__body">
          <ul className="about-me__points">
            {AboutSection.points.map((point) => (
              <li className="glass" key={point.id}>
                <span className="glass__light" aria-hidden="true"></span>
                <span className="about-me__badge">
                  <i className={point.fontIcon}></i>
                </span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="about-me__highlights">
            {AboutSection.highlights.map((item) => (
              <li className="glass" key={item.id}>
                <span className="glass__light" aria-hidden="true"></span>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* <h3
          className="h2__style mt-5 text-uppercase d-inline-block position-relative custom__underline mb-5"
          data-title={AboutServices.title}
        >
          {AboutServices.title}
        </h3>
        <section className="row services__holder justify-content-center">
          {services}
        </section> */}
      </div>
    </section>
  );
}
