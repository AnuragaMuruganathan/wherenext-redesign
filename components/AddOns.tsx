"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "./Img";
import Split from "./Split";
import Tabs from "./Tabs";
import { ADDONS } from "@/lib/content";

export default function AddOns() {
  const [id, setId] = useState(ADDONS[0].id);
  const tab = ADDONS.find((a) => a.id === id)!;
  return (
    <section id="add-ons" className="frame addons">
      <div className="addons__head">
        <Split text="Add more to your retreat" />
        <Tabs items={ADDONS.map((a) => ({ id: a.id, label: a.label }))} value={id} onChange={setId} name="addons" />
      </div>
      <div className="addons__body" id="addons-panel" role="tabpanel">
        <div className="addons__imgs">
          {tab.imgs.map((im, k) => (
            <div className="ph" key={k}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={im.img}
                  className="layer"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: k * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Img name={im.img} alt={im.alt} slot={{ w: "20vw", h: "F - 90px", mw: "33vw", mh: "62vw" }} />
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            className="prices"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            <ul>
              {tab.items.map(([k, v]) => (
                <li key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn--ink">Add to my enquiry</a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
