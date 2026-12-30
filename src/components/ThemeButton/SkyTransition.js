import React from "react";
import { createPortal } from "react-dom";
import "./SkyTransition.css";

const HILLS = "M0 40 Q30 14 66 30 T130 22 T190 30 T220 18 V60 H0z";

/*
 * A small piece of sky under the theme button: the sun sets and the moon rises
 * when it gets dark ("night"), and the other way round for the light theme ("day").
 */
export default function SkyTransition({ to }) {
  return createPortal(
    <div className={`sky sky--to-${to}`} aria-hidden="true">
      <div className="sky__night">
        <span className="sky__stars"></span>
      </div>
      <div className="sky__dusk"></div>
      <span className="sky__sun"></span>
      <svg className="sky__moon" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#eef3ff" />
        <circle cx="34" cy="36" r="9" fill="#d3dcf2" />
        <circle cx="64" cy="58" r="13" fill="#d3dcf2" />
        <circle cx="38" cy="71" r="6" fill="#d3dcf2" />
        <circle cx="66" cy="26" r="5" fill="#d3dcf2" />
      </svg>
      <svg className="sky__hills" viewBox="0 0 220 60" preserveAspectRatio="none">
        <path d={HILLS} fill="#7ea9c6" />
        <path className="sky__night-hills" d={HILLS} fill="#050e2b" />
      </svg>
    </div>,
    document.body
  );
}
