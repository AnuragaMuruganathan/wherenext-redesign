"use client";
import { useEffect, useState } from "react";
import Img from "./Img";
import { NAV } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the section in view.
  useEffect(() => {
    const ids = [...NAV.map((n) => n.id), "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="hdr">
      <div className="hdr__in">
        <a href="#top" className="hdr__logo" aria-label="Oasis by Where NeXt? home" onClick={() => setOpen(false)}>
          <Img name="logo-oasis" alt="Oasis by Where NeXt?" priority />
        </a>
        <nav className={`hdr__nav${open ? " is-open" : ""}`} aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--red hdr__cta" onClick={() => setOpen(false)}>
            Enquire
          </a>
        </nav>
        <button
          type="button"
          className={`hdr__burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
