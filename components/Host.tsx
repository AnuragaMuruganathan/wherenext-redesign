"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "./Img";
import Split from "./Split";
import Tabs from "./Tabs";
import { HOST, SEASONS } from "@/lib/content";

export default function Host() {
  const [id, setId] = useState(HOST[0].id);
  const [year, setYear] = useState("2027");
  const t = HOST.find((h) => h.id === id)!;
  const external = t.cta.href.startsWith("http");
  return (
    <section id="host" className="frame host dark">
      <div className="host__media">
        <AnimatePresence initial={false}>
          <motion.div
            key={t.img}
            className="host__img"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Img name={t.img} alt={t.alt} slot={{ w: "42vw", h: "F", mw: "100vw", mh: "75vw" }} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="host__body">
        <Split text="Host at Oasis" />
        <Tabs items={HOST.map((h) => ({ id: h.id, label: h.label }))} value={id} onChange={setId} name="host" tone="dark" />
        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            className="host__panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            {t.id === "retreats" ? (
              <div className="season">
                <div className="season__head">
                  <span>Nightly rate, whole venue (USD)</span>
                  <div className="season__toggle" role="group" aria-label="Year">
                    {Object.keys(SEASONS).map((y) => (
                      <button key={y} type="button" aria-pressed={y === year} onClick={() => setYear(y)}>{y}</button>
                    ))}
                  </div>
                </div>
                <ul className="table">
                  {SEASONS[year].map(([s, m, p]) => (
                    <li key={s}><span>{s}</span><em>{m}</em><strong>{p}</strong></li>
                  ))}
                </ul>
              </div>
            ) : (
              <ul className="table">
                {t.rows.map(([k, v]) => (
                  <li key={k}><span>{k}</span><strong>{v}</strong></li>
                ))}
              </ul>
            )}
            <a href={t.cta.href} className="btn btn--red" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {t.cta.label}
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
