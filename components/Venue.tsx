import Img from "./Img";
import Split from "./Split";
import Mark from "./Mark";

const FACTS = [
  { t: "Exclusive hire", d: "The whole venue is yours, never shared.", img: "pool-sunset" },
  { t: "14 rooms, 30 guests", d: "Bungalows and suites in five styles.", img: "room-butterfly" },
  { t: "500 m to the beach", d: "Central Canggu, among rice fields.", img: "rice-terrace" },
  { t: "Breakfast included", d: "Daily buffet, with a chef for more.", img: "dining-bar" },
];

export default function Venue() {
  return (
    <section id="venue" className="frame venue">
      <div className="venue__text">
        <Split text="Made for retreat hosts" />
        <p className="lead">
          An eco-friendly retreat centre in Canggu, surrounded by rice fields and temples. You bring the programme. We take care of the rest.
        </p>
        <ul className="facts" data-stagger>
          {FACTS.map((f) => (
            <li key={f.t}>
              <Img name={f.img} alt="" className="facts__bg" slot={{ w: "21vw", h: "F / 2.6", mw: "50vw", mh: "160px" }} />
              <Mark className="mark" />
              <strong>{f.t}</strong>
              <span>{f.d}</span>
            </li>
          ))}
        </ul>
        <div className="row-ctas">
          <a href="#rooms" className="btn btn--ink">See the rooms</a>
          <a href="#host" className="btn btn--line">Ways to host</a>
        </div>
      </div>
      <div className="venue__mosaic">
        <figure className="ph venue__a" data-zoom>
          <Img name="aerial-close" alt="Aerial view of the Oasis pool, bungalows and solar roof" slot={{ w: "40vw", h: "F", mw: "57vw", mh: "72vw" }} />
        </figure>
        <figure className="ph venue__b" data-zoom>
          <Img name="bungalow-pool" alt="Bamboo bungalow opening onto the pool" slot={{ w: "30vw", h: "F / 2", mw: "43vw", mh: "36vw" }} />
        </figure>
        <figure className="ph venue__c" data-zoom>
          <Img name="room-bathroom" alt="Bungalow en suite with bathtub and garden window" slot={{ w: "30vw", h: "F / 2", mw: "43vw", mh: "36vw" }} />
        </figure>
      </div>
    </section>
  );
}
