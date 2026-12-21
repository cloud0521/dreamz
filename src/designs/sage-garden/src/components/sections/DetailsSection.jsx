import { image } from "../../data/weddingContent.js";
import "./DetailsSection.css";

function EventDetails({ label, venue, address, time, dateTime, illustration }) {
  return (
    <article className="wedding-day-event" data-reveal="art">
      <img
        className="wedding-day-medallion"
        src={image(illustration)}
        width={295}
        height={300}
        alt=""
        decoding="async"
      />
      <span className="wedding-day-vertical-divider" aria-hidden="true" />
      <div className="wedding-day-event-copy">
        <p className="wedding-day-eyebrow">{label}</p>
        <h3>{venue}</h3>
        <p className="wedding-day-address">{address}</p>
        <time className="wedding-day-time" dateTime={dateTime}>{time}</time>
      </div>
    </article>
  );
}

function DetailsSection() {
  return (
    <section
      className="wedding-day-section"
      id="details"
      aria-labelledby="wedding-day-title"
    >
      <img
        className="wedding-day-botanical wedding-day-botanical-top" data-ambient data-motion="sway"
        src={image("wedding-day-top-left-botanical")}
        width={390}
        height={260}
        alt=""
      />
      <img
        className="wedding-day-botanical wedding-day-botanical-bottom" data-ambient data-motion="sway"
        src={image("wedding-day-bottom-right-botanical")}
        width={462}
        height={322}
        alt=""
      />

      <div className="wedding-day-content">
        <header className="wedding-day-header" data-reveal="soft">
          <p className="wedding-day-eyebrow">The Celebration</p>
          <h2 id="wedding-day-title">The Wedding Day</h2>
          <p className="wedding-day-subtitle">Together, we begin our forever.</p>
          <div className="wedding-day-date">
            <span className="wedding-day-date-rule" aria-hidden="true" />
            <time dateTime="2027-06-12">June 12, 2027</time>
            <span className="wedding-day-date-rule" aria-hidden="true" />
          </div>
        </header>

        <div className="wedding-day-events">
          <EventDetails
            label="The Ceremony"
            venue="Willowmere Chapel"
            address="Tagaytay City, Cavite"
            time="3:00 in the afternoon"
            dateTime="2027-06-12T15:00:00+08:00"
            illustration="wedding-day-chapel"
          />
          <hr className="wedding-day-separator" data-reveal="line" />
          <EventDetails
            label="The Reception"
            venue="Fern & Field Estate"
            address="Silang, Cavite"
            time="5:30 in the evening"
            dateTime="2027-06-12T17:30:00+08:00"
            illustration="wedding-day-reception"
          />
        </div>
      </div>
    </section>
  );
}

export default DetailsSection;
