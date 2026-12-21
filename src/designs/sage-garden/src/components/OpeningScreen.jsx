import { useRef, useState } from "react";
import { image } from "../data/weddingContent.js";
import { isDesignAnimationName } from "../../../animation-events.js";

const landingImage = (filename) =>
  `${import.meta.env.BASE_URL}design-assets/sage-garden/images/landing/${filename}`;
const invitationBackdrop = `${import.meta.env.BASE_URL}design-assets/sage-garden/images/emerald-silk-background.webp`;

function prepareOpeningArtwork() {
  return Promise.allSettled([
    invitationBackdrop,
    image("logo"),
    landingImage("goldleafltpng.webp"),
    landingImage("goldleafrbpng.webp"),
    landingImage("devider.webp"),
    landingImage("emerald-gold-button.webp"),
  ].map((src) => {
    const artwork = new window.Image();
    artwork.src = src;
    return artwork.decode();
  }));
}

function OpeningScreen({ isHeroImageReady, onOpen, isReady, onRevealEnd }) {
  const [isOpening, setIsOpening] = useState(false);
  const openingStarted = useRef(false);

  const handleOpen = () => {
    if (openingStarted.current || !isHeroImageReady || !isReady) return;
    openingStarted.current = true;
    setIsOpening(true);
    onOpen();
  };

  return (
    <div
      className={`opening${isReady ? " is-cover-ready" : ""}${isOpening ? " is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation opening"
      inert={!isReady}
    >
      <div
        className="opening-backdrop"
        style={{ "--opening-background": `url("${invitationBackdrop}")` }}
        aria-hidden="true"
      />
      <svg className="opening-filter-defs" aria-hidden="true" focusable="false">
        <filter
          id="opening-gold-detail-filter"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    2 -1 -1 0 0"
          />
          <feComponentTransfer>
            <feFuncA type="linear" slope="1.7" intercept="-0.12" />
          </feComponentTransfer>
        </filter>
      </svg>
      <span
        className="opening-flower-wrap opening-flower-top-left"
        style={{ "--flower-mask": `url("${landingImage("goldleafltpng.webp")}")` }}
        aria-hidden="true"
      >
        <span className="opening-flower-ambient opening-flower-ambient-top-left" />
        <img
          className="opening-flower opening-flower-image"
          src={landingImage("goldleafltpng.webp")}
          alt=""
        />
        <img
          className="opening-flower-sweep opening-flower-sweep-top-left"
          src={landingImage("goldleafltpng.webp")}
          alt=""
        />
        <span
          className="opening-flower-highlight highlight-top-left-anchor"
          style={{ "--shine-x": "40%", "--shine-y": "5%" }}
        />
        <span
          className="opening-flower-highlight highlight-top-left-one"
          style={{ "--shine-x": "78%", "--shine-y": "9%" }}
        />
        <span
          className="opening-flower-highlight highlight-top-left-two"
          style={{ "--shine-x": "19%", "--shine-y": "29%" }}
        />
        <span
          className="opening-flower-highlight highlight-top-left-three"
          style={{ "--shine-x": "48%", "--shine-y": "23%" }}
        />
        <span
          className="opening-flower-highlight highlight-top-left-four"
          style={{ "--shine-x": "55%", "--shine-y": "51%" }}
        />
        <span
          className="opening-flower-highlight highlight-top-left-five"
          style={{ "--shine-x": "15%", "--shine-y": "66%" }}
        />
      </span>
      <span
        className="opening-flower-wrap opening-flower-bottom-right"
        style={{ "--flower-mask": `url("${landingImage("goldleafrbpng.webp")}")` }}
        aria-hidden="true"
      >
        <span className="opening-flower-ambient opening-flower-ambient-bottom-right" />
        <img
          className="opening-flower opening-flower-image"
          src={landingImage("goldleafrbpng.webp")}
          alt=""
        />
        <img
          className="opening-flower-sweep opening-flower-sweep-bottom-right"
          src={landingImage("goldleafrbpng.webp")}
          alt=""
        />
        <span
          className="opening-flower-highlight highlight-bottom-right-one"
          style={{ "--shine-x": "82%", "--shine-y": "86%" }}
        />
        <span
          className="opening-flower-highlight highlight-bottom-right-two"
          style={{ "--shine-x": "68%", "--shine-y": "51%" }}
        />
        <span
          className="opening-flower-highlight highlight-bottom-right-three"
          style={{ "--shine-x": "35%", "--shine-y": "69%" }}
        />
        <span
          className="opening-flower-highlight highlight-bottom-right-four"
          style={{ "--shine-x": "55%", "--shine-y": "75%" }}
        />
        <span
          className="opening-flower-highlight highlight-bottom-right-five"
          style={{ "--shine-x": "18%", "--shine-y": "86%" }}
        />
      </span>

      <div
        className="opening-content"
        role="group"
        aria-label="Invitation cover"
      >
        <span className="opening-logo-motion" aria-hidden="true">
          <img className="opening-logo" src={image("logo")} alt="" />
        </span>

        <div
          className="opening-copy opening-reveal"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && isDesignAnimationName(event.animationName, "opening-content-reveal")) {
              onRevealEnd();
            }
          }}
        >
          <span className="opening-heading">A PROMISE FOR THE JOURNEY</span>
          <img
            className="opening-divider"
            src={landingImage("devider.webp")}
            alt=""
            aria-hidden="true"
          />
          <p className="opening-quote">
            “When the time is right, I, the Lord, will make it happen.”
          </p>
          <small className="opening-citation">ISAIAH 60:22</small>
          <img
            className="opening-divider"
            src={landingImage("devider.webp")}
            alt=""
            aria-hidden="true"
          />
          <button
            className="open-invitation"
            type="button"
            onClick={handleOpen}
            disabled={isOpening || !isHeroImageReady || !isReady}
          >
            OPEN THE INVITATION
          </button>
        </div>
      </div>

      <div className="opening-foot-wrap opening-reveal">
        <span className="opening-foot">
          A DAY TO REMEMBER · JUNE 12, 2027
        </span>
      </div>
    </div>
  );
}

export default OpeningScreen;
export { prepareOpeningArtwork };
