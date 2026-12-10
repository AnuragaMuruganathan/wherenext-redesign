"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Img from "./Img";
import Split from "./Split";
import { HERO_SLIDES } from "@/lib/content";

export default function Hero() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(true);
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Pause without a visible control: on hover, keyboard focus, off-screen or background tab.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const vis = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  useEffect(() => {
    if (reduce || hold || !inView || hidden) return;
    const t = setInterval(() => setI((n) => (n + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [reduce, hold, inView, hidden]);

  const s = HERO_SLIDES[i];
  return (
    <section
      id="top"
      ref={ref}
      className="frame hero"
      aria-label="Oasis by Where NeXt?"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }}
    >
      <div className="hero__media">
        <AnimatePresence initial={false}>
          <motion.div
            key={s.img}
            className="hero__slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            <motion.div
              className="hero__kb"
              initial={{ scale: reduce ? 1 : 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: "linear" }}
            >
              <Img name={s.img} alt={s.alt} priority={i === 0} slot={{ w: "100vw", h: "F", mw: "100vw", mh: "(100vh - 64px)" }} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__content">
        <Split as="h1" className="hero__title" text="Your private retreat venue in Canggu" />
        <motion.p
          className="hero__lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Built for fitness, yoga and self-love retreats. A private gym, a bamboo yoga shala and 14 rooms for up to 30 guests.
        </motion.p>
        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <a href="#venue" className="btn btn--white">Explore the venue</a>
          <a href="#contact" className="btn btn--red">Check availability</a>
        </motion.div>
      </div>
    </section>
  );
}
