import Img from "./Img";
import Split from "./Split";
import { FACILITIES } from "@/lib/content";

const AREAS = ["gym", "yoga", "contrast", "common", "work", "games"];

export default function Facilities() {
  return (
    <section id="facilities" className="frame facilities dark">
      <div className="bento" data-stagger>
        <div className="bento__text">
          <Split text="Everything you need. Nothing you don’t." />
          <p className="lead">2,000 sqm of facilities, all yours for the length of your stay.</p>
          <a href="#contact" className="btn btn--red">Plan your retreat</a>
        </div>
        {FACILITIES.map((f, i) => (
          <article className="tile" key={f.title} style={{ gridArea: AREAS[i] }}>
            <Img name={f.img} alt={f.title} slot={{ w: "25vw", h: i === 0 ? "F" : "F / 2", mw: "100vw", mh: "80vw" }} />
            <div className="tile__body">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
