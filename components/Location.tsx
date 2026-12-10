import Img from "./Img";
import Split from "./Split";
import Mark from "./Mark";
import { CONTACT } from "@/lib/content";

const POINTS = ["500 m to the beach", "Central Canggu, private and quiet", "Rice fields and temples all around"];

export default function Location() {
  return (
    <section id="location" className="frame location">
      <div className="location__map">
        <iframe
          title="Map showing Oasis by Where NeXt? in Canggu, Bali"
          src="https://www.google.com/maps?q=Oasis+by+Where+NeXt,+Jl.+Nelayan+No.30,+Canggu,+Bali&z=15&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="location__side">
        <div className="location__text">
          <Split text="Prime Canggu, without the chaos" />
          <div data-reveal>
            <ul className="checks">
              {POINTS.map((p) => (
                <li key={p}><Mark className="mark" />{p}</li>
              ))}
            </ul>
            <address>{CONTACT.address}</address>
            <a href={CONTACT.maps} className="btn btn--ink" target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
        <figure className="ph location__img" data-zoom>
          <Img name="rice-terrace" alt="Misty rice terraces and palms near Oasis" slot={{ w: "42vw", h: "F * 0.55", mw: "100vw", mh: "56vw" }} position="50% 60%" />
        </figure>
      </div>
    </section>
  );
}
