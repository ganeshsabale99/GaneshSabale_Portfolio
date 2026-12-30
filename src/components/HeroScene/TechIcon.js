import React from "react";

export default function TechIcon({ icon }) {
  return (
    <svg viewBox="0 0 24 24" style={{ fill: icon.color }} aria-hidden="true">
      {icon.backing && <path style={{ fill: icon.backing }} d="M2 2h20v20H2z" />}
      <path d={icon.path} />
    </svg>
  );
}
