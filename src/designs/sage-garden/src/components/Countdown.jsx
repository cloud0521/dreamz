import { Fragment, useEffect, useState } from "react";

const weddingDate = new Date("2027-06-12T15:00:00+08:00");
const units = [
  ["days", 86_400_000, Infinity],
  ["hours", 3_600_000, 24],
  ["minutes", 60_000, 60],
  ["seconds", 1_000, 60],
];

const countdownAsset = (filename) =>
  `${import.meta.env.BASE_URL}design-assets/sage-garden/images/countdown/${filename}`;

function getTimeRemaining() {
  const remaining = Math.max(0, weddingDate.getTime() - Date.now());

  return Object.fromEntries(
    units.map(([label, duration, cycle]) => [
      label,
      Math.floor(remaining / duration) % cycle,
    ]),
  );
}

function RollingDigit({ digit }) {
  const [currentDigit, setCurrentDigit] = useState(digit);
  const [outgoingDigit, setOutgoingDigit] = useState(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (digit === currentDigit) return;

    setOutgoingDigit(currentDigit);
    setCurrentDigit(digit);
    setShouldAnimate(true);
  }, [digit, currentDigit]);

  useEffect(() => {
    if (outgoingDigit === null) return undefined;

    const timeoutId = window.setTimeout(() => {
      setOutgoingDigit(null);
      setShouldAnimate(false);
    }, 430);

    return () => window.clearTimeout(timeoutId);
  }, [outgoingDigit]);

  return (
    <span className="countdown-digit-window" aria-hidden="true">
      {outgoingDigit !== null && (
        <span className="countdown-digit is-outgoing" key={`out-${outgoingDigit}`}>
          {outgoingDigit}
        </span>
      )}
      <span
        className={`countdown-digit${shouldAnimate ? " is-entering" : ""}`}
        key={`in-${digit}`}
      >
        {currentDigit}
      </span>
    </span>
  );
}

function ShimmerDiamond({ index }) {
  const src = countdownAsset("gold-diamond.webp");

  return (
    <span
      className="countdown-shimmer-asset countdown-diamond-separator"
      style={{
        "--countdown-shimmer-mask": `url("${src}")`,
        "--countdown-shimmer-delay": `${index * 0.55}s`,
      }}
      aria-hidden="true"
    >
      <img src={src} alt="" />
      <span className="countdown-shimmer-glint" />
    </span>
  );
}

function Countdown() {
  const [time, setTime] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getTimeRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="countdown-clock"
      role="timer"
      aria-label="Time remaining until June 12, 2027"
    >
      {units.map(([label], index) => {
        const value = String(time[label] ?? 0).padStart(2, "0");

        return (
          <Fragment key={label}>
            <div className="countdown-art-unit">
              <div className="countdown-tile">
                <img
                  className="countdown-tile-art"
                  src={countdownAsset("countdown-tile.webp")}
                  alt=""
                  aria-hidden="true"
                />
                <span className="countdown-number-window" aria-hidden="true">
                  {value.split("").map((digit, digitIndex) => (
                    <RollingDigit
                      digit={digit}
                      key={`${label}-${digitIndex}`}
                    />
                  ))}
                </span>
                <span className="countdown-unit-label">{label}</span>
              </div>
            </div>
            {index < units.length - 1 && <ShimmerDiamond index={index} />}
          </Fragment>
        );
      })}
    </div>
  );
}

export default Countdown;
