import React from "react";
import SettingsButton from "../../components/SettingsButton/SettingsButton";
import {
  colorList,
  colorContainerData,
  defaultColor,
} from "../../portfolioData";
import ColorComponent from "../../components/ColorsComponent/ColorsComponent";
// importing CSS
import "./ColorContainer.css";

export default function ColorContainer() {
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
    </section>
  );
}
