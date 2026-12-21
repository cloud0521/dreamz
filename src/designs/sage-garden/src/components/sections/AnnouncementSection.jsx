import { announcementPhoto, image } from "../../data/weddingContent.js";
import "./AnnouncementSection.css";

function AnnouncementSection() {
  return (
    <section
      className="announcement-card"
      id="home"
      aria-label="Wedding Announcement"
    >
      <div className="announcement-portrait">
        <div className="announcement-portrait-frame">
          <img
            data-ambient data-motion="photo"
            src={announcementPhoto}
            alt="Eve and Ray smiling side by side beneath a tree"
            width={2048}
            height={1365}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <img
          className="announcement-branch announcement-branch-upper" data-ambient data-motion="sway"
          src={image("upper-right-branch")}
          alt=""
          width={515}
          height={474}
        />
        <img
          className="announcement-branch announcement-branch-lower" data-ambient data-motion="sway"
          src={image("lower-left-branch")}
          alt=""
          width={450}
          height={513}
        />
      </div>

      <div className="announcement-letter">
        <p className="announcement-eyebrow">Together with their families</p>
        <h1>Eve &amp; Ray</h1>
        <p className="announcement-message">
          invite you to celebrate a day filled with love, joy, and the
          beginning of forever.
        </p>
        <img
          className="announcement-divider"
          src={image("botanical-divider")}
          alt=""
          width={577}
          height={55}
        />
        <time className="announcement-date" dateTime="2027-06-12T15:00:00+08:00">
          <span className="announcement-month">June</span>
          <span className="announcement-weekday">Saturday</span>
          <strong>12</strong>
          <span className="announcement-hour">At 3:00 PM</span>
          <span className="announcement-year">2027</span>
        </time>

        <img
          className="announcement-date-accent"
          src={image("button-botanical-accent")}
          alt=""
          width={156}
          height={55}
        />
        <a href="#countdown" className="announcement-link">
          Explore the Invitation
        </a>
      </div>
    </section>
  );
}

export default AnnouncementSection;
