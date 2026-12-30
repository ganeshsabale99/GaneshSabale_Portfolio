import React from "react";
import "./CardIcon.css";

/* Line drawings on a 24 x 24 grid. */
const icons = {
  screen: "M3 4h18v12H3zM8 20h8M12 16v4",
  server: "M4 4h16v6H4zM4 14h16v6H4zM7.5 7h.01M7.5 17h.01",
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  sliders: "M4 7h8M18 7h2M4 17h2M12 17h8M15 4.5v5M9 14.5v5",
  briefcase: "M3 7h18v13H3zM8.5 7V4h7v3M3 13h18M12 12v2",
  layers: "M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5",
  people: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.4c2.1.8 3.5 2.8 3.5 5.6",
  pulse: "M2 12h5l3-8 4 16 3-8h5",
  gauge: "M4.5 19a9.5 9.5 0 1115 0M12 14l4.5-5M12 14h.01",
  chart: "M3 3v18h18M7 15l4-5 3 3 6-7",
  shield: "M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5",
  pie: "M12 3a9 9 0 109 9h-9zM16 3.5A9 9 0 0120.5 8H16z",
  graduate: "M12 4L1.5 9.5 12 15l10.5-5.5zM6 12v5c2 2 10 2 12 0v-5M22.5 9.5V16",
  linkedin: "M3 3h18v18H3zM7.5 10.5V17M7.5 7h.01M11.5 17v-6.5M11.5 13.5c0-4 5-4 5 0V17",
  github: "M9 19c-4.5 1.5-4.5-2.3-6.5-2.8M15.5 21.5v-3.4c0-1 .1-1.4-.5-2 2.9-.3 5.7-1.4 5.7-6.3a4.9 4.9 0 00-1.3-3.4 4.5 4.5 0 00-.1-3.4s-1.1-.3-3.6 1.3a12.3 12.3 0 00-6.4 0C6.8 2.7 5.7 3 5.7 3a4.5 4.5 0 00-.1 3.4 4.9 4.9 0 00-1.3 3.4c0 4.9 2.8 6 5.7 6.3-.6.6-.6 1.2-.5 2v3.4",
  mail: "M2.5 5h19v14h-19zM2.5 6.5L12 13l9.5-6.5",
  phone: "M7 2h10v20H7zM11 18.5h2",
};

/* Icon in a coloured square. Only the dark theme shows it (css/dark.css). */
export default function CardIcon({ name }) {
  return (
    <span className="card-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={icons[name]} />
      </svg>
    </span>
  );
}
