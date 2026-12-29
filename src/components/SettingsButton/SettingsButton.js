import React from "react";
import { colorContainerData } from "../../portfolioData";

/* Opens the colour panel; main.js handles the click for every .color-toggler */
export default function SettingsButton({ className }) {
  return (
    <button
      type="button"
      className={`color-toggler ${className}`}
      aria-label={colorContainerData.paragraphOne}
      aria-controls="color-container"
      aria-expanded="false"
    >
      <i className={colorContainerData.fontIcon} aria-hidden="true"></i>
    </button>
  );
}
