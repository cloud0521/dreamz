import Countdown from "../Countdown.jsx";

const countdownAsset = (filename) =>
  `${import.meta.env.BASE_URL}design-assets/sage-garden/images/countdown/${filename}`;

function ShimmerAsset({ filename, className }) {
  const src = countdownAsset(filename);

  return (
    <span
      className={`countdown-shimmer-asset ${className}`}
      style={{ "--countdown-shimmer-mask": `url("${src}")` }}
      aria-hidden="true"
    >
      <img src={src} alt="" />
      <span className="countdown-shimmer-glint" />
    </span>
  );
}

function CountdownSection() {
  return (
    <section
      className="countdown-section chapter-card"
      id="countdown"
      aria-label="Countdown to Forever"
    >
      <div className="countdown-artwork" data-ambient aria-hidden="true">
        <img
          className="countdown-artwork-background"
          src={countdownAsset("clean-background.webp")}
          alt=""
        />
        <img
          className="countdown-artwork-corner countdown-artwork-top-left"
          src={countdownAsset("top-left-wave.webp")}
          alt=""
        />
        <div
          className="countdown-artwork-corner countdown-artwork-top-right countdown-floral-wrap"
          aria-hidden="true"
        >
          <div className="countdown-floral-sway countdown-floral-sway-top-right" data-motion="sway">
            <img src={countdownAsset("top-right-leaves.webp")} alt="" />
          </div>
        </div>
        <div
          className="countdown-artwork-corner countdown-artwork-bottom-left countdown-floral-wrap"
          aria-hidden="true"
        >
          <div className="countdown-floral-sway countdown-floral-sway-bottom-left" data-motion="sway">
            <img src={countdownAsset("bottom-left-leaves.webp")} alt="" />
          </div>
        </div>
        <img
          className="countdown-artwork-corner countdown-artwork-bottom-right"
          src={countdownAsset("bottom-right-wave.webp")}
          alt=""
        />
      </div>

      <div className="countdown-content" data-reveal="stationery">
        <h2>
          <span className="countdown-title-lead">Counting down to</span>
          <em>“I do.”</em>
        </h2>

        <ShimmerAsset
          filename="gold-divider.webp"
          className="countdown-gold-divider countdown-divider-above"
        />
        <Countdown />
        <ShimmerAsset
          filename="gold-divider.webp"
          className="countdown-gold-divider countdown-divider-below"
        />

        <span className="countdown-date">JUNE 12, 2027 · 3:00 PM</span>
      </div>
    </section>
  );
}

export default CountdownSection;
