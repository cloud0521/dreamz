import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { galleryPhotos, image } from "../data/weddingContent.js";

const scrollImage = (name) => image(`royal-scroll-${name}`);
const rollerImage = scrollImage("upper-roller");
const parchmentId = "royal-scroll-gallery";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function RoyalDivider() {
  return <img className="royal-gallery-divider" src={scrollImage("gold-divider")} width={648} height={72} alt="" />;
}

function RoyalCorner({ side, className }) {
  return (
    <img
      className={`${className} royal-branch-${side}`}
      src={scrollImage(`top-${side}-branch`)}
      width={side === "left" ? 411 : 408}
      height={side === "left" ? 396 : 407}
      alt=""
    />
  );
}

function ScrollCloseControl({ endpoint, onClose }) {
  return (
    <button className="royal-roll-up" type="button" onClick={onClose} ref={endpoint}>
      <svg viewBox="0 0 16 8" aria-hidden="true">
        <path d="m2 7 6-6 6 6" />
      </svg>
      Roll up scroll
    </button>
  );
}

function PhotoPreview({ photo, onClose }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const originalOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-label="Photo preview"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button className="gallery-lightbox-close" type="button" onClick={onClose} autoFocus>
        Close
      </button>
      <img src={photo.src} alt={photo.alt} />
    </dialog>
  );
}

function Gallery({ shouldPreload }) {
  const [phase, setPhase] = useState("closed");
  const [hasUnfolded, setHasUnfolded] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const pullRef = useRef(null);
  const closeRef = useRef(null);
  const photoTrigger = useRef(null);
  const gesture = useRef(null);
  const suppressPointerClick = useRef(false);
  const isExpanded = phase === "opening" || phase === "open";

  useEffect(() => {
    if (!shouldPreload) return;
    const firstPhoto = new window.Image();
    firstPhoto.fetchPriority = "low";
    firstPhoto.src = galleryPhotos[0].src;
  }, [shouldPreload]);

  useLayoutEffect(() => {
    if (phase === "open") closeRef.current?.focus({ preventScroll: true });
    if (phase === "closed" && hasUnfolded) pullRef.current?.focus({ preventScroll: true });
  }, [phase, hasUnfolded]);

  const openScroll = () => {
    if (phase !== "closed") return;
    setHasUnfolded(true);
    setPhase(window.matchMedia(reducedMotionQuery).matches ? "open" : "opening");
  };

  const clearGesture = () => {
    gesture.current = null;
    pullRef.current?.style.removeProperty("--royal-tug");
  };

  const handlePointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressPointerClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const vertical = event.clientY - start.y;
    const horizontal = Math.abs(event.clientX - start.x);

    if (Math.max(Math.abs(vertical), horizontal) > 7) suppressPointerClick.current = true;
    event.currentTarget.style.setProperty("--royal-tug", `${Math.min(10, Math.max(0, vertical) * 0.3)}px`);

    if (vertical >= 32 && vertical > horizontal) {
      clearGesture();
      openScroll();
    }
  };

  const closeScroll = (event, atBottom = false) => {
    if (phase !== "open") return;
    if (atBottom) {
      event.currentTarget.closest(".gallery-section").scrollIntoView({ block: "start" });
    }
    setPhase(window.matchMedia(reducedMotionQuery).matches ? "closed" : "closing");
  };

  const finishRolling = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== "grid-template-rows") return;
    if (phase === "opening") setPhase("open");
    if (phase === "closing") setPhase("closed");
  };

  return (
    <div
      className={`royal-scroll is-${phase}`}
      style={{
        "--royal-parchment": `url("${scrollImage("parchment")}")`,
        "--royal-photo-frame": `url("${scrollImage("gold-frame")}")`,
      }}
    >
      <div className="royal-scroll-head" data-reveal="fade">
        <img className="royal-upper-roller" src={rollerImage} width={981} height={160} alt="" />
        <button
          ref={pullRef}
          className="royal-pull-control"
          type="button"
          aria-expanded={isExpanded}
          aria-controls={parchmentId}
          disabled={phase !== "closed"}
          onClick={(event) => {
            if (event.detail === 0 || !suppressPointerClick.current) openScroll();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={clearGesture}
          onPointerCancel={clearGesture}
          onLostPointerCapture={clearGesture}
        >
          <span className="royal-tassel-motion" data-ambient>
            <img src={scrollImage("gold-tassel")} width={135} height={470} alt="" draggable="false" />
          </span>
          <span>Pull to unfold</span>
        </button>
      </div>

      <div className="royal-reveal">
        <div className="royal-clip" onTransitionEnd={finishRolling}>
          <div className="royal-clip-inner">
            <div className="royal-parchment" id={parchmentId} inert={phase !== "open"}>
              <RoyalCorner side="left" className="royal-parchment-branch is-top" />
              <RoyalCorner side="right" className="royal-parchment-branch is-top" />
              <RoyalCorner side="left" className="royal-parchment-branch is-bottom" />
              <RoyalCorner side="right" className="royal-parchment-branch is-bottom" />
              <ScrollCloseControl endpoint={closeRef} onClose={closeScroll} />
              <ol className="royal-gallery-photos">
                {galleryPhotos.map((photo, index) => {
                  const ornamentedFrame = Math.abs(photo.width / photo.height - 533 / 387) < 0.15;

                  return (
                    <li key={photo.src}>
                      <figure data-reveal="art">
                        <button
                          className={`royal-photo-frame${ornamentedFrame ? " is-ornamented" : ""}`}
                          type="button"
                          aria-label={`View photo ${index + 1}: ${photo.alt}`}
                          onClick={(event) => {
                            photoTrigger.current = event.currentTarget;
                            setSelectedPhoto(photo);
                          }}
                        >
                          <img
                            src={hasUnfolded ? photo.src : undefined}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading={index === 0 ? "eager" : "lazy"}
                            decoding="async"
                          />
                        </button>
                        <figcaption>{photo.alt}</figcaption>
                      </figure>
                      {index < galleryPhotos.length - 1 && <RoyalDivider />}
                    </li>
                  );
                })}
              </ol>
              <ScrollCloseControl onClose={(event) => closeScroll(event, true)} />
            </div>
          </div>
        </div>
        <img className="royal-lower-roller" src={rollerImage} width={981} height={160} alt="" data-reveal="fade" />
      </div>

      {selectedPhoto && (
        <PhotoPreview
          photo={selectedPhoto}
          onClose={() => {
            setSelectedPhoto(null);
            window.requestAnimationFrame(() => photoTrigger.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </div>
  );
}

export default Gallery;
export { RoyalCorner, RoyalDivider };
