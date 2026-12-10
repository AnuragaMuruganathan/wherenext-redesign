"use client";
import { useState, type FormEvent } from "react";
import Img from "./Img";
import Split from "./Split";
import { CONTACT } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const next: Errors = {};
    if (!get("name")) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next.email = "Please add a valid email.";
    if (!get("message")) next.message = "Tell us a little about your retreat.";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    const body = [`Name: ${get("name")}`, `Email: ${get("email")}`, `Phone: ${get("phone")}`, `Group size: ${get("group")}`, "", get("message")].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Retreat enquiry for Oasis")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="frame frame--last contact">
      <div className="contact__info">
        <Split text="Host your retreat at Oasis" />
        <p className="lead">We reply within 24 hours.</p>
        <ul className="contact__list">
          <li><span>Email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li><span>WhatsApp</span><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phone}</a></li>
          <li><span>Visit</span><a href={CONTACT.maps} target="_blank" rel="noopener noreferrer">{CONTACT.addressShort}</a></li>
          <li><span>Instagram</span><a href={CONTACT.instagramOasis} target="_blank" rel="noopener noreferrer">@wherenext.oasis</a></li>
        </ul>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <div className="form__grid">
          <label>
            <span>Name</span>
            <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
            {errors.name && <em id="e-name" role="alert">{errors.name}</em>}
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" spellCheck={false} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
            {errors.email && <em id="e-email" role="alert">{errors.email}</em>}
          </label>
          <label>
            <span>Phone <small>(optional)</small></span>
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" />
          </label>
          <label>
            <span>Group size <small>(optional)</small></span>
            <input name="group" inputMode="numeric" autoComplete="off" />
          </label>
          <label className="form__wide">
            <span>Your retreat</span>
            <textarea name="message" rows={3} autoComplete="off" aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} />
            {errors.message && <em id="e-message" role="alert">{errors.message}</em>}
          </label>
        </div>
        <div className="form__foot">
          <button type="submit" className="btn btn--red">Send enquiry</button>
          <p aria-live="polite">{sent ? "Your email app should open with the details filled in." : "Opens your email app with the details filled in."}</p>
        </div>
      </form>
      <figure className="ph contact__img" data-zoom>
        <Img name="batur" alt="Friends watching the sunrise from Mount Batur" slot={{ w: "20vw", h: "F" }} />
      </figure>
    </section>
  );
}
