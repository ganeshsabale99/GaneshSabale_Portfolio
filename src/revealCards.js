/* The parts of a section rise into place the first time they are scrolled into view. */
export default function revealCards() {
  if (
    !window.IntersectionObserver ||
    !window.matchMedia ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }, index) => {
        observer.unobserve(target);
        target.style.transitionDelay = `${index * 80}ms`;
        target.classList.add("reveal--in");
        // hand the card back to its normal hover styles
        setTimeout(() => {
          target.classList.remove("reveal", "reveal--in");
          target.style.transitionDelay = "";
        }, 1000 + index * 80);
      });
  });

  document.querySelectorAll("main .container > *").forEach((block) => {
    block.classList.add("reveal");
    observer.observe(block);
  });
}
