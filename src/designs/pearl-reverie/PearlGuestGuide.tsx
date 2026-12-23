import divider from './assets/story/story-pearl-divider.webp'
import { pearlWedding as wedding } from './wedding'
import './PearlGuestGuide.css'

export function PearlGuestGuide() {
  const { faqs = [], gifts = [] } = wedding
  const { eyebrow, title, intro } = wedding.copy.guestGuide
  if (!faqs.length && !gifts.length) return null

  return <section className="pr-guest-guide" id="notes" aria-labelledby="pr-guest-guide-title">
    <header className="pr-guest-guide-heading">
      <p className="pr-guest-guide-eyebrow">{eyebrow}</p>
      <h2 id="pr-guest-guide-title">{title}</h2>
      <img src={divider} alt="" width="433" height="53" loading="lazy" />
      {intro && <p className="pr-guest-guide-intro">{intro}</p>}
    </header>

    <div className="pr-guest-guide-layout" data-paired={Boolean(faqs.length && gifts.length)}>
      {faqs.length > 0 && <div className="pr-guest-guide-questions">
        {faqs.map(faq => <details key={faq.id}>
          <summary>
            <span>{faq.question}</span>
            <span className="pr-guest-guide-mark" aria-hidden="true" />
          </summary>
          <p className="pr-guest-guide-answer">{faq.answer}</p>
        </details>)}
      </div>}

      {gifts.length > 0 && <div className="pr-guest-guide-gifts">
        {gifts.map(gift => <article className="pr-guest-guide-letter" key={gift.id}>
          <img src={divider} alt="" width="433" height="53" loading="lazy" />
          <h3>{gift.title}</h3>
          <p>{gift.description}</p>
          {gift.details && <p>{gift.details}</p>}
        </article>)}
      </div>}
    </div>
  </section>
}
