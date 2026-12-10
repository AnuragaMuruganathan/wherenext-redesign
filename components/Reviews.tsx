import Img from "./Img";
import Split from "./Split";
import { REVIEWS } from "@/lib/content";

const Stars = () => (
  <span className="stars" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L1.4 7.8l6-.7z" /></svg>
    ))}
  </span>
);

export default function Reviews() {
  return (
    <section id="reviews" className="frame reviews dark" aria-label="Host reviews">
      <figure className="ph reviews__img" data-zoom>
        <Img name="dance-pool" alt="Balinese dancer performing by the Oasis pool at night" slot={{ w: "46vw", h: "F", mw: "100vw", mh: "62vw" }} />
      </figure>
      <div className="reviews__body">
        <Split text="More than a venue. A proven experience." />
        <div className="reviews__list" data-stagger>
          {REVIEWS.map((r) => (
            <figure className="review" key={r.name}>
              <blockquote>{r.title}</blockquote>
              <figcaption>
                <Stars />
                <span>{r.name}, {r.from}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
