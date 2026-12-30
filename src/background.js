import { useEffect, useState } from "react";

/* The colours themselves are in css/backgrounds.css. The first one is the default. */
export const backgrounds = [
  { name: "blue", label: "Blue", color: "#0f2a6a", bar: "#0a1c4c" },
  { name: "purple", label: "Purple", color: "#2e1d70", bar: "#1f1450" },
  { name: "teal", label: "Teal", color: "#0b4553", bar: "#06303a" },
  { name: "grey", label: "Grey", color: "#262d3e", bar: "#1a1f2c" },
];

const KEY = "background";
const listeners = new Set();
const find = (name) => backgrounds.find((item) => item.name === name) || backgrounds[0];

let current = backgrounds[0].name;

function apply(name) {
  const { bar } = find(name);
  current = find(name).name;
  document.documentElement.setAttribute("data-background", current);
  // the colour of the browser's own bar on phones
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", bar);
}

try {
  apply(localStorage.getItem(KEY));
} catch (error) {
  apply(null); // storage can be switched off
}

export function setBackground(name) {
  apply(name);
  try {
    localStorage.setItem(KEY, current);
  } catch (error) {
    // not remembered, but it still works for this visit
  }
  listeners.forEach((listener) => listener(current));
}

export function useBackground() {
  const [name, setName] = useState(current);
  useEffect(() => {
    listeners.add(setName);
    return () => {
      listeners.delete(setName);
    };
  }, []);
  return name;
}
