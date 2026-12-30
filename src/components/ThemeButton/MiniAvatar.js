import React from "react";
import avatar from "./avatar-mini.png";
import "./MiniAvatar.css";

export { avatar };

/* thumb and four fingers, open upwards */
const FINGERS =
  "M330 214 Q312 204 307 186 M333 208 Q325 194 326 180 M343 206 V177 M353 208 Q361 194 361 181 M357 214 Q374 204 378 189";

/* The sun or the moon as a bulb, with a screw thread on top. */
function Bulb({ kind, place }) {
  return (
    <div className={`mini__bulb mini__bulb--${kind} mini__bulb--${place}`}>
      <span className="mini__glow"></span>
      <span className="mini__thread"></span>
      <svg viewBox="0 0 100 100">
        {kind === "sun" ? (
          <>
            <circle cx="50" cy="50" r="50" fill="#ffbe2e" />
            <circle cx="40" cy="38" r="26" fill="#ffd764" />
            <circle cx="36" cy="32" r="12" fill="#ffeaa0" />
          </>
        ) : (
          <>
            <circle cx="50" cy="50" r="50" fill="#eef3ff" />
            <circle cx="34" cy="36" r="9" fill="#cdd8f2" />
            <circle cx="64" cy="58" r="13" fill="#cdd8f2" />
            <circle cx="38" cy="71" r="6" fill="#cdd8f2" />
            <circle cx="66" cy="26" r="5" fill="#cdd8f2" />
          </>
        )}
        <circle className="mini__off" cx="50" cy="50" r="50" fill="#56647c" />
      </svg>
    </div>
  );
}

/*
 * The lamp in the navigation bar, with the sun in the light theme and the moon in
 * the dark one. When the theme changes ("to"), a miniature of the avatar comes up
 * next to it, unscrews the old bulb and puts in the other one.
 */
export default function MiniAvatar({ dark, to }) {
  if (!to) {
    return (
      <div className="mini" aria-hidden="true">
        <Bulb kind={dark ? "moon" : "sun"} place="still" />
        <span className="mini__cord"></span>
        <span className="mini__socket"></span>
      </div>
    );
  }
  const [before, after] = to === "night" ? ["sun", "moon"] : ["moon", "sun"];

  return (
    <div className="mini mini--busy" aria-hidden="true">
      <Bulb kind={before} place="old" />
      <Bulb kind={after} place="new" />
      <div className="mini__stage">
        <div className="mini__figure">
          <div className="mini__arm">
            <Bulb kind={before} place="taken" />
            <Bulb kind={after} place="brought" />
            <svg className="mini__sleeve" viewBox="0 0 400 314">
              <defs>
                <linearGradient id="mini-sleeve" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4668a4" />
                  <stop offset="0.5" stopColor="#4a70ae" />
                  <stop offset="1" stopColor="#2b4678" />
                </linearGradient>
              </defs>
              <path d={FINGERS} stroke="#b9744f" strokeWidth="18" />
              <path d={FINGERS} stroke="#eaa984" strokeWidth="13" />
              <ellipse cx="343" cy="211" rx="22" ry="17" fill="#eaa984" />
              <path d="M256 262 Q318 300 341 238" stroke="url(#mini-sleeve)" strokeWidth="52" />
              <path d="M321 222 L365 231" stroke="#2a4576" strokeWidth="13" />
            </svg>
          </div>
          <img className="mini__body" src={avatar} alt="" />
        </div>
      </div>
      <span className="mini__cord"></span>
      <span className="mini__socket"></span>
    </div>
  );
}
