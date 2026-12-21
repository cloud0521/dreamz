import { image } from "../../data/weddingContent.js";
import "./AttireSection.css";

const guestColors = [
  { name: "Deep sage", color: "#405a45" },
  { name: "Medium sage", color: "#6f856e" },
  { name: "Soft sage", color: "#91a58d" },
  { name: "Pale sage", color: "#b4c4ae" },
  { name: "Ivory sage", color: "#dfe7d9" },
];

const entourageColors = [
  { name: "Deep sage green", color: "#4d684f" },
  { name: "Medium sage green", color: "#71886e" },
  { name: "Light sage green", color: "#b9c8b1" },
];

const corners = ["top-left", "top-right", "bottom-left", "bottom-right"];
const titleOutline = "M53 4 H507 Q524 4 530 17 Q539 27 556 31 V73 Q539 77 530 87 Q524 100 507 100 H53 Q36 100 30 87 Q21 77 4 73 V31 Q21 27 30 17 Q36 4 53 4 Z";

function ColorPalette({ colors, label, compact = false }) {
  return (
    <div className={`attire-palette${compact ? " is-compact" : ""}`} role="group" aria-label={label} data-reveal="palette">
      {colors.map(({ name, color }, index) => (
        <span
          className="attire-swatch"
          key={name}
          style={{ backgroundColor: color, "--swatch-delay": (index * 55) + "ms" }}
          title={name}
          role="img"
          aria-label={name}
        />
      ))}
    </div>
  );
}

function AttireSection() {


  return (
    <section
      id="attire"
      className="attire-guide"
      aria-labelledby="attire-title"
      style={{ "--attire-texture": `url("${image("attire-ivory-texture")}")` }}
    >
      <div className="attire-panel">
        <div className="attire-frame" data-reveal="fade" aria-hidden="true">
          {corners.map((corner) => (
            <img
              className={`attire-frame-corner is-${corner}`}
              src={image(`attire-frame-${corner}`)}
              width={180}
              height={180}
              alt=""
              key={corner}
            />
          ))}
        </div>

        <div className="attire-content">
          <header className="attire-guide-header" data-reveal="soft">
            <div className="attire-title-frame">
              <svg viewBox="0 0 560 104" preserveAspectRatio="none" aria-hidden="true">
                <path d={titleOutline} vectorEffect="non-scaling-stroke" />
                <path className="attire-foil-reflection" d={titleOutline} pathLength="100" vectorEffect="non-scaling-stroke" data-ambient />
                <path d={titleOutline} transform="translate(8 5) scale(.97143 .90385)" vectorEffect="non-scaling-stroke" />
              </svg>
              <h2 id="attire-title">Attire Guide</h2>
            </div>
            <p>Dressed for a beautiful day.</p>
            <img className="attire-botanical-divider" src={image("attire-botanical-divider")} width={246} height={50} alt="" />
          </header>

          <section className="attire-guide-guests" aria-labelledby="attire-guests">
            <div className="attire-guest-copy" data-reveal="soft">
              <h3 id="attire-guests">Our Dear Guests</h3>
              <p>
                We kindly encourage our guests to wear formal or semi-formal attire
                inspired by our chosen soft sage and natural neutrals.
              </p>
            </div>
            <ColorPalette colors={guestColors} label="Guest attire color palette" />
            <img
              className="attire-guest-outfits" data-reveal="art"
              src={image("attire-guest-outfits")}
              width={640}
              height={399}
              alt="Four guest attire examples: a sage gown, an ivory floral dress, a beige suit, and a forest-green suit."
              loading="lazy"
              decoding="async"
            />
          </section>

          <section className="attire-guide-entourage" data-reveal="soft" aria-labelledby="attire-entourage">
            <hr className="attire-guide-separator" />
            <h3 id="attire-entourage">Our Entourage</h3>
            <div className="attire-entourage-grid">
              <div>
                <h4>Gentlemen</h4>
                <p>Light beige barong with black pants.</p>
              </div>
              <span aria-hidden="true" />
              <div>
                <h4>Ladies</h4>
                <p>Formal gown in sage and complementary natural tones.</p>
              </div>
            </div>
            <ColorPalette colors={entourageColors} label="Entourage attire color palette" compact />
            <img className="attire-bottom-divider" data-reveal="fade" src={image("attire-bottom-divider")} width={610} height={61} alt="" />
          </section>
        </div>
      </div>
    </section>
  );
}

export default AttireSection;
