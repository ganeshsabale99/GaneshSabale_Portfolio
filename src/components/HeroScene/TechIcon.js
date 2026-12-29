import React from "react";

export default function TechIcon({ icon }) {
  return (
    <svg viewBox="0 0 24 24" fill={icon.color} aria-hidden="true">
      {icon.backing && <path fill={icon.backing} d="M2 2h20v20H2z" />}
      <path d={icon.path} />
    </svg>
  );
}
