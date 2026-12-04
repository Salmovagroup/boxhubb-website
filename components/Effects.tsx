"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Motion from the approved design: scroll reveals, the hero word swap and the review slider.
 * Content is visible without JavaScript (the .js class is only added when scripts run),
 * and motion is off for people who prefer reduced motion (see the CSS).
 */
export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    // Reveal on scroll
    const els = Array.from(document.querySelectorAll(".rv:not(.in)"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
      );
      els.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else els.forEach((el) => el.classList.add("in"));

    // Hero word swap
    const swap = document.getElementById("swap");
    if (swap) {
      const words = (swap.dataset.words || "").split("|").filter(Boolean);
      let i = 0;
      const t = setInterval(() => {
        swap.classList.add("out");
        setTimeout(() => {
          i = (i + 1) % words.length;
          swap.textContent = words[i];
          swap.classList.remove("out");
        }, 350);
      }, 2600);
      cleanups.push(() => clearInterval(t));
    }

    // Review sliders
    document.querySelectorAll<HTMLElement>(".rev").forEach((r) => {
      const t = r.querySelector<HTMLElement>(".rev-t");
      if (!t) return;
      const stepW = () => {
        const c = t.querySelector<HTMLElement>(".rc");
        return c ? c.offsetWidth + 18 : 300;
      };
      const go = (d: number) => {
        const max = t.scrollWidth - t.clientWidth;
        let x = t.scrollLeft + d * stepW();
        if (x > max + 10) x = 0;
        if (x < -10) x = max;
        t.scrollTo({ left: x, behavior: "smooth" });
      };
      const p = r.querySelector(".rev-a.p");
      const n = r.querySelector(".rev-a.n");
      const prev = () => go(-1);
      const next = () => go(1);
      p?.addEventListener("click", prev);
      n?.addEventListener("click", next);
      let hover = false;
      const on = () => (hover = true);
      const off = () => (hover = false);
      r.addEventListener("mouseenter", on);
      r.addEventListener("mouseleave", off);
      r.addEventListener("touchstart", on, { passive: true });
      const timer = setInterval(() => {
        if (!hover && !document.hidden) go(1);
      }, 4500);
      cleanups.push(() => {
        clearInterval(timer);
        p?.removeEventListener("click", prev);
        n?.removeEventListener("click", next);
        r.removeEventListener("mouseenter", on);
        r.removeEventListener("mouseleave", off);
        r.removeEventListener("touchstart", on);
      });
    });

    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
