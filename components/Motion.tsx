"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide scroll choreography. Everything animates transform/opacity only,
 * inside its own clipped section, once. No pins.
 */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Kinetic headings: each word rises inside its own clipped line box.
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".w > span");
        gsap.fromTo(words, { yPercent: 110 }, {
          yPercent: 0, duration: 0.6, ease: "power3.out", stagger: 0.04,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      // Content reveal, staggered per group.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((group) => {
        const kids = group.children;
        gsap.fromTo(kids, { autoAlpha: 0, y: 18 }, {
          autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.06,
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });
      // Cinematic image settle: scale inside a clipped frame, scrubbed.
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((wrap) => {
        const img = wrap.querySelector("img");
        if (!img) return;
        gsap.fromTo(img, { scale: 1.14 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom 60%", scrub: 0.6 },
        });
      });
      // Bento tiles wave in.
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((grid) => {
        gsap.fromTo(grid.children, { autoAlpha: 0, scale: 0.94 }, {
          autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)",
          stagger: { each: 0.07, grid: "auto", from: "start" },
          scrollTrigger: { trigger: grid, start: "top 85%", once: true },
        });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });
  return null;
}
