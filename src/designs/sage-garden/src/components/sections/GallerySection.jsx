import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import Gallery, { RoyalDivider, RoyalCorner } from "../Gallery.jsx";
import { image } from "../../data/weddingContent.js";
import "./GallerySection.css";

const reelUrl = "https://www.facebook.com/reel/1196222671738619/";

function WeddingFilmPreview() {
  return (
    <article className="wedding-film" aria-labelledby="wedding-film-title">
      <header className="wedding-film-heading" data-reveal="soft">
        <h3 id="wedding-film-title">Our Story in Motion</h3>
        <p>Some memories are too beautiful to stand still.</p>
      </header>
      <a
        className="wedding-film-preview" data-reveal="photograph"
        aria-label="Watch our wedding film on Facebook (opens in a new tab)"
        href={reelUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          className="wedding-film-thumbnail" data-ambient data-motion="photo"
          src={image("reel-thumbnail")}
          width={2048}
          height={1365}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="film-play-button" aria-hidden="true">
          <Play size={26} fill="currentColor" strokeWidth={0} />
        </span>
      </a>
      <p className="wedding-film-caption" data-reveal="soft">Press play to relive our moments.</p>
      <RoyalDivider />
    </article>
  );
}

function GallerySection() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHasEntered(true);
      observer.disconnect();
    }, { rootMargin: "180px 0px" });

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="gallery-section"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <RoyalCorner side="left" className="royal-gallery-branch" />
      <RoyalCorner side="right" className="royal-gallery-branch" />
      <header className="royal-gallery-intro" data-reveal="stationery">
        <h2 id="gallery-title">Captured Moments</h2>
        <RoyalDivider />
        <p>Every frame holds a piece of our story.</p>
      </header>
      <Gallery shouldPreload={hasEntered} />
      <WeddingFilmPreview />
    </section>
  );
}

export default GallerySection;
