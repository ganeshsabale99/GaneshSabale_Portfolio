import React, { useEffect, useRef, useState } from "react";
import animateScene from "./animateScene";
import TechIcon from "./TechIcon";
import techIcons from "./techIcons";
import sceneImage from "./scene.jpg";
import "./HeroScene.css";

const prefersReducedMotion = () =>
  Boolean(
    window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

/* The developer at his desk, with his tech stack floating around him. */
export default function HeroScene() {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // a cached picture can finish before React attaches onLoad
    if (imageRef.current.complete && imageRef.current.naturalWidth) setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return undefined;
    const stop = animateScene(canvasRef.current, imageRef.current, prefersReducedMotion());
    setAnimated(Boolean(stop));
    return stop || undefined;
  }, [loaded]);

  return (
    <div className="hero-scene">
      <div className="hero-scene__fade">
        <div className="hero-scene__picture">
          <img
            ref={imageRef}
            src={sceneImage}
            onLoad={() => setLoaded(true)}
            alt="Illustration of Ganesh Sabale writing code on a laptop at his desk"
          />
          <canvas
            ref={canvasRef}
            className={animated ? "is-ready" : ""}
            aria-hidden="true"
          />
        </div>
      </div>
      <svg className="hero-scene__orbit" viewBox="0 0 1136 612" aria-hidden="true">
        <path d="M80 330 Q 100 130 325 72 T 645 105" />
      </svg>
      {techIcons.map((icon) => (
        <span
          key={icon.name}
          className={`hero-scene__chip hero-scene__chip--${icon.name
            .toLowerCase()
            .replace(".", "")}`}
          aria-hidden="true"
        >
          <TechIcon icon={icon} />
        </span>
      ))}
    </div>
  );
}
