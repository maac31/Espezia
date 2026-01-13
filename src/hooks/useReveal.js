import { useEffect } from "react";

export function useReveal(deps = []) {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("active");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => {
      if (!el.classList.contains("active")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, deps);
}
