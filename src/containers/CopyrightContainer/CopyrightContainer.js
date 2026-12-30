import React from "react";
import { copyright } from "../../portfolioData";
import "./CopyrightContainer.css";

export default function CopyrightContainer() {
  return (
    <footer className="copyright">
      <div className="container">
        &copy; {copyright.second__word}
      </div>
    </footer>
  );
}
