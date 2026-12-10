"use client";
import { motion } from "framer-motion";
import { useRef, type KeyboardEvent } from "react";

type Item = { id: string; label: string };

/** Accessible tab list with a sliding indicator (shared layout animation). */
export default function Tabs({ items, value, onChange, name, tone = "light" }: { items: Item[]; value: string; onChange: (id: string) => void; name: string; tone?: "light" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const i = items.findIndex((t) => t.id === value);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % items.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + items.length) % items.length;
    else return;
    e.preventDefault();
    onChange(items[n].id);
    (ref.current?.querySelectorAll("button")[n] as HTMLButtonElement | undefined)?.focus();
  };
  return (
    <div className={`tabs tabs--${tone}`} role="tablist" aria-label={name} ref={ref} onKeyDown={onKey}>
      {items.map((t) => {
        const on = t.id === value;
        return (
          <button key={t.id} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => onChange(t.id)}>
            {on && <motion.span layoutId={`tab-${name}`} className="tabs__pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="tabs__label">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
