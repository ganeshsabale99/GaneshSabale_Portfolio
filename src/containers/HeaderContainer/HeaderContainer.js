import React, { useEffect, useRef, useState } from "react";
import NavbarLinks from "../../components/Navbar/NavbarLinks/NavbarLinks";
import NavbarIcon from "../../components/Navbar/NavbarIcon/NavbarIcon";
import SettingsButton from "../../components/SettingsButton/SettingsButton";
import NavbarLogo from "../../components/Navbar/NavbarLogo/NavbarLogo";
import { navbarLinks, logoData } from "../../portfolioData";
import "./HeaderContainer.css";

export default function HeaderContainer() {
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const page = document.documentElement;
      const length = page.scrollHeight - window.innerHeight;
      setScrolled(window.pageYOffset > 20);
      progress.current.style.transform = `scaleX(${
        length > 0 ? Math.min(window.pageYOffset / length, 1) : 0
      })`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navbar_anchor = navbarLinks.map((item) => {
    return (
      <NavbarLinks
        key={item.id}
        id={item.label__span__title}
        navigateTo={item.navigateTo}
        label__span__title={item.label__span__title}
      />
    );
  });
  const logoDetails = logoData.map((item) => {
    return (
      <NavbarLogo
        key={item.id}
        first__word={item.first__word}
        inspan={item.inspan}
        name__ariaLabel={item.name__ariaLabel}
      />
    );
  });

  return (
    <header
      className={`header fixed-top w-100 ${scrolled ? "header--scrolled" : ""}`}
    >
      {/* <!-- Navigation bar   fixed-top --> */}
      <nav className="navbar navbar-expand-md navbar-dark" id="navbar">
        <div className="container">
          {logoDetails}
          {/* colour settings, phones only */}
          <SettingsButton className="color-toggler--bar" />
          {/* hamburger icon */}
          <NavbarIcon />
          <div
            className="collapse navbar-collapse"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ml-auto">{navbar_anchor}</ul>
          </div>
        </div>
      </nav>
      <span className="header__progress" ref={progress} aria-hidden="true"></span>
    </header>
  );
}
