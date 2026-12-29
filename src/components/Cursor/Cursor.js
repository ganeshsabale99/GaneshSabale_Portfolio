import React, { useEffect, useRef } from "react";
import "./Cursor.css";

const CLICKABLE = "a, button, [data-color]";
const TYPING = "input, textarea, select";

const matches = (query) => Boolean(window.matchMedia) && window.matchMedia(query).matches;

/*
 * A dot that sits on the mouse and a ring that glides after it. Only for a real
 * mouse: touch screens and "reduce motion" keep the normal behaviour, and text
 * fields keep the normal text cursor.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!matches("(hover: hover) and (pointer: fine)") || matches("(prefers-reduced-motion: reduce)")) {
      return undefined;
    }
    const page = document.documentElement;
    const mouse = { x: 0, y: 0 };
    const follower = { x: 0, y: 0 };
    let shown = false;
    let frame = null;
    let last = 0;

    const place = (element, { x, y }) => {
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const follow = (now) => {
      const part = 1 - Math.exp(-Math.min(now - last, 50) / 65);
      last = now;
      follower.x += (mouse.x - follower.x) * part;
      follower.y += (mouse.y - follower.y) * part;
      const far = Math.hypot(mouse.x - follower.x, mouse.y - follower.y) > 0.1;
      place(ring.current, far ? follower : mouse);
      frame = far ? requestAnimationFrame(follow) : null;
    };
    const show = (on) => {
      shown = on;
      page.classList.toggle("has-cursor", on);
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") {
        show(false);
        return;
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!shown) {
        Object.assign(follower, mouse);
        show(true);
      }
      place(dot.current, mouse);
      if (frame === null) {
        last = performance.now();
        frame = requestAnimationFrame(follow);
      }
    };
    const onOver = ({ target }) => {
      page.classList.toggle("cursor-on-link", Boolean(target.closest(CLICKABLE)));
      page.classList.toggle("cursor-on-text", Boolean(target.closest(TYPING)));
    };
    const onDown = () => page.classList.add("cursor-pressed");
    const onUp = () => page.classList.remove("cursor-pressed");
    const onLeave = () => show(false);

    const events = [
      [window, "pointermove", onMove],
      [document, "pointerover", onOver],
      [window, "pointerdown", onDown],
      [window, "pointerup", onUp],
      [window, "pointercancel", onUp],
      [window, "dragend", onUp],
      [page, "pointerleave", onLeave],
      [window, "blur", onLeave],
    ];
    events.forEach(([on, name, handler]) => on.addEventListener(name, handler, { passive: true }));
    return () => {
      events.forEach(([on, name, handler]) => on.removeEventListener(name, handler));
      cancelAnimationFrame(frame);
      page.classList.remove("has-cursor", "cursor-on-link", "cursor-on-text", "cursor-pressed");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <span className="cursor__place" ref={ring}>
        <span className="cursor__ring"></span>
      </span>
      <span className="cursor__place" ref={dot}>
        <span className="cursor__dot"></span>
      </span>
    </div>
  );
}
