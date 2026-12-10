import Img from "./Img";
import Split from "./Split";
import { ECO } from "@/lib/content";

export default function Eco() {
  return (
    <section id="eco" className="frame eco">
      <div className="eco__col">
        <div className="eco__text">
          <Split text="Mindful by design" />
          <p className="lead">Built for long-term care of Bali, with Net Zero as our goal.</p>
          <div className="eco__list" data-reveal>
            {ECO.map((e) => (
              <div className="eco__item" key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
        </div>
        <figure className="ph eco__b" data-zoom>
          <Img name="ubud-terraces" alt="Sunlit rice terraces with palms" slot={{ w: "62vw", h: "F * 0.6", mw: "100vw", mh: "62vw" }} />
        </figure>
      </div>
      <figure className="ph eco__a" data-zoom>
        <Img name="solar" alt="Solar panels on the Oasis roof above the pool" slot={{ w: "38vw", h: "F", mw: "100vw", mh: "125vw" }} />
      </figure>
    </section>
  );
}
