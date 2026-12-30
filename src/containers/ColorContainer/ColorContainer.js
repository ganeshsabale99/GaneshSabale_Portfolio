import React from "react";
import SettingsButton from "../../components/SettingsButton/SettingsButton";
import {
  colorList,
  colorContainerData,
  defaultColor,
} from "../../portfolioData";
import ColorComponent from "../../components/ColorsComponent/ColorsComponent";
import { backgrounds, setBackground, useBackground } from "../../background";
// importing CSS
import "./ColorContainer.css";

export default function ColorContainer() {
  const background = useBackground();
  const colors = colorList.map((color) => {
    return <ColorComponent key={color.id} id={color.id} color={color.color} />;
  });

  return (
    <section className="color-container" id="color-container">
      {/* on phones the button in the top bar takes over */}
      <SettingsButton className="color-toggler--side" />
      <p>{colorContainerData.paragraphOne}</p>
      <ul className="color-list-style" id="color-list">
        {colors}
      </ul>
      <hr />
      <p>{colorContainerData.paragraphTwo}</p>
      {/* default color container */}
      <ul className="color-list-style color-list-default">
        <li
          className="color-list-li"
          data-color={defaultColor.defaultColor}
        ></li>
      </ul>
      <hr />
      <p id="background-title">{colorContainerData.paragraphThree}</p>
      <div className="background-list" role="group" aria-labelledby="background-title">
        {backgrounds.map(({ name, label, color }) => (
          <button
            key={name}
            type="button"
            aria-label={label}
            title={label}
            aria-pressed={name === background}
            style={{ backgroundColor: color }}
            onClick={() => setBackground(name)}
          ></button>
        ))}
      </div>
    </section>
  );
}
