"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "./Img";
import Split from "./Split";
import Mark from "./Mark";
import { ROOMS } from "@/lib/content";

export default function Rooms() {
  const [roomId, setRoomId] = useState(ROOMS[0].id);
  const [view, setView] = useState(0);
  const room = ROOMS.find((r) => r.id === roomId)!;
  const v = room.views[Math.min(view, room.views.length - 1)];
  const isPlan = room.id === "plans";

  return (
    <section id="rooms" className="frame rooms">
      <div className="rooms__side">
        <Split text="Rooms designed for connection" />
        <p className="lead">14 eco-friendly rooms in five styles, for up to 30 guests.</p>
        <div className="rooms__list" role="group" aria-label="Room types">
          {ROOMS.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={r.id === roomId}
              aria-controls="room-panel"
              className="rooms__item"
              onClick={() => { setRoomId(r.id); setView(0); }}
            >
              <Mark className="mark" />
              <span className="rooms__name">{r.name}</span>
              <span className="rooms__count">{r.count}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={room.id}
            className="rooms__detail"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p>{room.text}</p>
            <ul className="chips">
              {room.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className={`rooms__stage${isPlan ? " is-plan" : ""}`} id="room-panel" role="region" aria-live="polite" aria-label={room.name}>
        <AnimatePresence initial={false}>
          <motion.div
            key={v.img}
            className="rooms__img"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Img
              name={v.img}
              alt={`${room.name}: ${v.label}`}
              slot={{ w: "65vw", h: "F", mw: "100vw", mh: "75vw" }}
              fit={isPlan ? "contain" : "cover"}
            />
          </motion.div>
        </AnimatePresence>
        {room.views.length > 1 && (
          <div className="rooms__views" role="group" aria-label={`${room.name} views`}>
            {room.views.map((rv, k) => (
              <button key={rv.img} type="button" aria-pressed={k === view} onClick={() => setView(k)}>
                {rv.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
