import React, { useEffect, useRef } from "react";
import addCanvas from "./network";
import "./GlassBackdrop.css";

/* Animated background for the hero and the sections. "glows" adds slow drifting lights. */
export default function GlassBackdrop({ glows }) {
  const canvas = useRef(null);
  useEffect(() => addCanvas(canvas.current), []);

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
