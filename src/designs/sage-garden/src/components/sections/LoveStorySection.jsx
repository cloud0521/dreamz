import { image } from "../../data/weddingContent.js";
import "./LoveStorySection.css";

const curve = "M0 68 C69 18 111 8 172 24 S318 69 400 22";

function LoveStorySection() {
  return (
    <section
      className="love-story"
      id="story"
      aria-label="Our Love Story"
    >
      <div className="love-story-photo">
        <div className="love-story-photo-reveal" data-reveal="photograph">
          <img
            data-ambient data-motion="photo"
            src={image("captured-moment-04")}
            alt="Eve and Ray walking hand in hand along a park path"
            width={2048}
            height={1365}
            fetchPriority="low"
            decoding="async"
          />
        </div>
      </div>

      <div
        className="love-story-panel"
        style={{ "--story-silk": `url("${image("love-story-emerald-silk")}")` }}
      >
        <svg
          className="love-story-curve"
          viewBox="0 0 400 86"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={`${curve} L400 86 H0 Z`} className="love-story-curve-fill" />
          <path d={curve} className="love-story-curve-edge" vectorEffect="non-scaling-stroke" />
          <path d={curve} className="love-story-curve-detail" transform="translate(0 8)" vectorEffect="non-scaling-stroke" />
        </svg>

        <img
          className="love-story-branch"
          src={image("love-story-upper-right-branch")}
          alt=""
          width={450}
          height={286}
        />

        <div className="love-story-content">
          <h2 data-reveal="soft"><span>Our</span>{" "}Love Story</h2>
          <img className="love-story-divider" data-reveal="line" src={image("love-story-gold-divider")} alt="" width={577} height={55} />
          <p className="love-story-subtitle" data-reveal="soft">A bookshop hello, a thousand little yeses.</p>
          <p className="love-story-description" data-reveal="soft">
            On a rainy afternoon in 2019, Eve and Ray reached for the same book in
            a little neighborhood shop. Coffee turned into long walks, shared
            playlists, and the kind of quiet friendship that felt like home. Years
            later, beneath the old trees where they first said “I love you,” Ray
            asked Eve to build a life together.
          </p>
          <p className="love-story-signature" data-reveal="soft">Eve &amp; Ray</p>
          <img className="love-story-ornament" data-reveal="fade" src={image("love-story-bottom-ornament")} alt="" width={640} height={170} />
        </div>
      </div>
    </section>
  );
}

export default LoveStorySection;
