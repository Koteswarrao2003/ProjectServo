import { useEffect } from "react";

const useRevealOnScroll = () => {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0.08) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: [0, 0.08, 0.2], rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach((item) => observer.observe(item));

    // Hash navigation can land directly on a section before observer callbacks settle.
    // Ensure reveal content doesn't remain faded.
    const revealTimer = setTimeout(() => {
      items.forEach((item) => item.classList.add("reveal-visible"));
    }, 500);

    return () => {
      clearTimeout(revealTimer);
      observer.disconnect();
    };
  }, []);
};

export default useRevealOnScroll;
