import React, { useEffect, useRef } from "react";
import addCanvas from "./network";
import { useBackground } from "../../background";
import "./GlassBackdrop.css";

/* Animated background for the hero and the sections. "glows" adds slow drifting lights. */
export default function GlassBackdrop({ glows }) {
  const canvas = useRef(null);
  const background = useBackground();
  // drawn again in the colours of the other theme
  useEffect(() => addCanvas(canvas.current), [background]);

  return (
    <div className="glass-backdrop" aria-hidden="true">
      {glows && (
        <>
          <span className="glass-backdrop__glow glass-backdrop__glow--blue"></span>
          <span className="glass-backdrop__glow glass-backdrop__glow--cyan"></span>
          <span className="glass-backdrop__glow glass-backdrop__glow--violet"></span>
          <span className="glass-backdrop__blend"></span>
        </>
      )}
      <canvas ref={canvas} />
    </div>
  );
}
