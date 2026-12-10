"use client";
import { useState } from "react";
import Img from "./Img";
import Split from "./Split";
import { FAQS, CONTACT } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="faq" className="frame faq">
      <div className="faq__side">
        <div className="faq__text">
          <Split text="Good to know" />
          <p className="lead">Minimum stay is 6 nights. Ask us anything else and we reply within 24 hours.</p>
          <div className="row-ctas">
            <a href="#contact" className="btn btn--ink">Ask a question</a>
            <a href={CONTACT.whatsapp} className="btn btn--line" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <figure className="ph faq__img" data-zoom>
          <Img name="sunrise" alt="Sunrise over the clouds from a Bali volcano" slot={{ w: "39vw", h: "F * 0.7", mw: "100vw", mh: "56vw" }} />
        </figure>
      </div>
      <div className="acc">
        {FAQS.map((f, i) => {
          const on = open === i;
          return (
            <div className={`acc__item${on ? " is-open" : ""}`} key={f.q}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                  {f.q}
                  <span className="acc__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="acc__panel" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <div><p>{f.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
