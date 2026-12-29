/* Headings, texts and cards rise into place the first time they are scrolled into view. */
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

  const blocks = Array.from(
    document.querySelectorAll("main .container > *")
  ).filter((block) => !block.querySelector(".glass"));
  const cards = Array.from(document.querySelectorAll(".glass"));

  blocks.concat(cards).forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}
