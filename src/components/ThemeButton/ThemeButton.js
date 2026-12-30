import React, { useEffect, useRef, useState } from "react";
import { setBackground, useBackground } from "../../background";
import { pictures } from "../HeroScene/HeroScene";
import MiniAvatar, { avatar } from "./MiniAvatar";
import "./ThemeButton.css";

/* the page changes when the new bulb lights up, see MiniAvatar.css */
const CHANGE = 2690;
const DONE = 3600;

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
  const [turnTo, setTurnTo] = useState(null);
  const timers = useRef([]);
  useEffect(() => {
    new Image().src = avatar; // ready before the first click
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const change = () => {
    if (turnTo) return;
    const next = dark ? "sky" : "blue";
    if (
      !window.matchMedia ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setBackground(next);
      return;
    }
    new Image().src = pictures[next]; // ready before the page changes
    setTurnTo(dark ? "day" : "night");
    timers.current = [
      setTimeout(() => fadeTo(next), CHANGE),
      setTimeout(() => setTurnTo(null), DONE),
    ];
  };

  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <div className={`theme ${turnTo ? "theme--busy" : ""}`}>
      <button
        type="button"
        className="theme-button"
        aria-label={label}
        title={label}
        onClick={change}
      ></button>
      <MiniAvatar dark={dark} to={turnTo} />
    </div>
  );
}
