import React, { useEffect, useState } from "react";
import NavbarLinks from "../../components/Navbar/NavbarLinks/NavbarLinks";
import NavbarIcon from "../../components/Navbar/NavbarIcon/NavbarIcon";
import ThemeButton from "../../components/ThemeButton/ThemeButton";
import NavbarLogo from "../../components/Navbar/NavbarLogo/NavbarLogo";
import { navbarLinks, logoData } from "../../portfolioData";
import "./HeaderContainer.css";

export default function HeaderContainer() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      <nav className="navbar navbar-expand-md" id="navbar">
        <div className="container">
          {logoDetails}
          <ThemeButton />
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
    </header>
  );
}
