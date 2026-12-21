import { image } from "../../data/weddingContent.js";

function ThankYouSection() {
  return (
    <section id="thank-you" className="closing chapter-card" aria-label="Thank You">
      <img
        data-ambient data-motion="photo"
        src={image("captured-moment-13")}
        alt="Eve leaning on Ray’s shoulder by the water"
        loading="lazy"
      />
      <div className="closing-overlay" />
      <div className="closing-particles" aria-hidden="true" data-ambient>
        {Array.from({ length: 7 }, (_, index) => (
          <span key={index} style={{ "--particle-index": index }} />
        ))}
      </div>
      <div className="closing-copy" data-reveal="finale">
        <span className="eyebrow light">UNTIL FOREVER BEGINS</span>
        <h2>
          We can’t wait
          <br />
          to celebrate <em>with you.</em>
        </h2>
        <span className="closing-names">EVE <i>&amp;</i> RAY</span>
        <span className="closing-date">JUNE 12, 2027</span>
      </div>
    </section>
  );
}

export default ThankYouSection;
