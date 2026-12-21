import { image } from "../data/weddingContent.js";
import { isDesignAnimationName } from "../../../animation-events.js";
import "./ChapelIntro.css";

const divider = image("bible-botanical-divider");

function ChapelIntro({ isLeaving, onReducedRevealEnd }) {
  return (
    <div
      className="chapel-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Bible verse"
      inert={isLeaving}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && isDesignAnimationName(event.animationName, "chapel-dissolve-reduced")) {
          onReducedRevealEnd();
        }
      }}
    >
      <div className="chapel-page">
        <img
          className="chapel-watercolor chapel-watercolor-top"
          src={image("bible-top-right-watercolor")}
          width={686}
          height={560}
          alt=""
        />
        <img
          className="chapel-watercolor chapel-watercolor-bottom"
          src={image("bible-bottom-left-watercolor")}
          width={686}
          height={560}
          alt=""
        />

        <div className="chapel-composition">
          <div className="chapel-frame" aria-hidden="true" />
          <img
            className="chapel-branch chapel-branch-top"
            src={image("bible-top-left-branch")}
            width={800}
            height={620}
            alt=""
          />
          <img
            className="chapel-branch chapel-branch-bottom"
            src={image("bible-bottom-right-branch")}
            width={800}
            height={620}
            alt=""
          />

          <div className="chapel-scripture">
            <img className="chapel-divider" src={divider} width={726} height={250} alt="" />
            <figure>
              <blockquote>“Do everything in love.”</blockquote>
              <figcaption><cite>1 CORINTHIANS 16:14</cite></figcaption>
            </figure>
            <div className="chapel-book-stage">
              <img
                className="chapel-book"
                src={image("bible-open-book")}
                width={800}
                height={434}
                alt=""
                fetchPriority="high"
              />
            </div>
            <img className="chapel-divider" src={divider} width={726} height={250} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChapelIntro;
