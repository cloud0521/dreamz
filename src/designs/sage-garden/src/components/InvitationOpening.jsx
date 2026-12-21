import { useEffect, useState } from "react";
import ChapelIntro from "./ChapelIntro.jsx";
import OpeningScreen, { prepareOpeningArtwork } from "./OpeningScreen.jsx";

function InvitationOpening({ isHeroImageReady, onOpen }) {
  const [hasVerseElapsed, setHasVerseElapsed] = useState(false);
  const [isArtworkReady, setIsArtworkReady] = useState(false);
  const [isCoverReady, setIsCoverReady] = useState(false);

  useEffect(() => {
    let active = true;
    const verseTimer = window.setTimeout(() => setHasVerseElapsed(true), 4200);

    prepareOpeningArtwork().then(() => {
      if (active) setIsArtworkReady(true);
    });

    return () => {
      active = false;
      window.clearTimeout(verseTimer);
    };
  }, []);

  const hasRevealStarted = hasVerseElapsed && isArtworkReady;
  const finishReveal = () => setIsCoverReady(true);

  return (
    <div className={`invitation-opening${hasRevealStarted ? " has-silk-reveal" : ""}`}>
      <OpeningScreen
        isHeroImageReady={isHeroImageReady}
        isReady={isCoverReady}
        onOpen={onOpen}
        onRevealEnd={finishReveal}
      />
      {!isCoverReady && (
        <ChapelIntro
          isLeaving={hasRevealStarted}
          onReducedRevealEnd={finishReveal}
        />
      )}
    </div>
  );
}

export default InvitationOpening;
