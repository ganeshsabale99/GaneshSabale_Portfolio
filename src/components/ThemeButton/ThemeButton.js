import React, { useEffect, useRef, useState } from "react";
import { setBackground, useBackground } from "../../background";
import { pictures } from "../HeroScene/HeroScene";
import SkyTransition from "./SkyTransition";
import "./ThemeButton.css";

/* the page changes when one light is down and the other not yet up, see SkyTransition.css */
const CHANGE = 1640;
const DONE = 3600;

const SUN = "M12 7a5 5 0 100 10 5 5 0 000-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1";
const MOON = "M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7z";

/* Fades to the other theme; browsers that cannot do that change at once. */
function fadeTo(theme) {
  if (!document.startViewTransition) {
    setBackground(theme);
    return;
  }
  const fade = document.startViewTransition(() => setBackground(theme));
  // skipped, for example in a hidden tab: the theme has still changed
  fade.ready.catch(() => {});
}

/* Switches between the light theme ("sky") and the dark one ("blue"). */
export default function ThemeButton() {
  const dark = useBackground() === "blue";
  const [skyTo, setSkyTo] = useState(null);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const change = () => {
    if (skyTo) return;
    const next = dark ? "sky" : "blue";
    if (
      !window.matchMedia ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setBackground(next);
      return;
    }
    new Image().src = pictures[next]; // ready before the page changes
    setSkyTo(dark ? "day" : "night");
    timers.current = [
      setTimeout(() => fadeTo(next), CHANGE),
      setTimeout(() => setSkyTo(null), DONE),
    ];
  };

  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <>
      <button
        type="button"
        className="theme-button"
        aria-label={label}
        title={label}
        onClick={change}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={dark ? SUN : MOON} />
        </svg>
      </button>
      {skyTo && <SkyTransition to={skyTo} />}
    </>
  );
}
