import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Camera, ChevronDown, CircleHelp, HeartHandshake, UsersRound } from 'lucide-react'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import divider from './assets/entourage/entourage-infinity-divider.webp'
import ribbon from './assets/entourage/heirloom-ribbon.webp'
import magnoliaTop from './assets/notes/notes-magnolia-top-left.webp'
import magnoliaBottom from './assets/notes/notes-magnolia-lower-clean.webp'
import silk from './assets/notes/notes-silk-bottom-left.webp'
import { pearlWedding as wedding } from './wedding'
import './PearlGuestGuide.css'

const icons = { arrival: CalendarDays, 'plus-one': UsersRound, children: HeartHandshake, photos: Camera }

export function PearlGuestGuide() {
  const { faqs = [], gifts = [] } = wedding
  const { title, intro } = wedding.copy.guestGuide
  const [opened, setOpened] = useState<string | null>(faqs[0]?.id ?? null)
  const reduced = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduced ? false as const : { opacity: 0, y: 7 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .12 },
    transition: { duration: reduced ? 0 : .65, delay: reduced ? 0 : delay, ease: 'easeOut' as const },
  })

  if (!faqs.length && !gifts.length) return null

  return <section className="pr-guest-guide" id="notes" aria-labelledby="pr-guest-guide-title">
    <DesignFontStylesheet design="pearl-notes" href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" />
    <motion.div className="pr-notes-stationery" {...reveal()}>
      <div className="pr-notes-sheets" aria-hidden="true"><span /><span /><span /></div>
      <div className="pr-notes-inner-outline" aria-hidden="true" />
      <img className="pr-notes-ribbon" src={ribbon} alt="" width="1200" height="262" loading="lazy" />
      <img className="pr-notes-art pr-notes-magnolia-top" src={magnoliaTop} alt="" width="190" height="430" loading="lazy" />
      <img className="pr-notes-art pr-notes-silk" src={silk} alt="" width="400" height="186" loading="lazy" />
      <img className="pr-notes-art pr-notes-magnolia-bottom" src={magnoliaBottom} alt="" width="269" height="326" loading="lazy" />
      <motion.header className="pr-guest-guide-heading" {...reveal(.04)}>
        <h2 id="pr-guest-guide-title">Wedding Notes</h2>
        <img className="pr-notes-divider" src={divider} alt="" width="484" height="33" loading="lazy" />
        <p className="pr-notes-subtitle">{title}</p>
        {intro && <p className="pr-guest-guide-intro">{intro}</p>}
        <img className="pr-notes-divider pr-notes-divider-small" src={divider} alt="" width="484" height="33" loading="lazy" />
      </motion.header>

      <div className="pr-guest-guide-layout">
        {faqs.length > 0 && <div className="pr-guest-guide-questions">
          {faqs.map((faq, index) => {
            const expanded = opened === faq.id
            const Icon = icons[faq.id as keyof typeof icons] ?? CircleHelp
            const buttonId = `pr-note-question-${faq.id}`
            const answerId = `pr-note-answer-${faq.id}`
            return <motion.div className="pr-notes-plaque pr-notes-question" data-open={expanded}
              key={faq.id} {...reveal(index * .055)}>
              <button type="button" id={buttonId} aria-expanded={expanded} aria-controls={answerId}
                onClick={() => setOpened(expanded ? null : faq.id)}>
                <span className="pr-notes-question-icon"><Icon aria-hidden="true" size={21} strokeWidth={1.5} /></span>
                <span>{faq.question}</span>
                <ChevronDown className="pr-notes-chevron" aria-hidden="true" size={17} strokeWidth={1.7} />
              </button>
              <div className="pr-notes-answer" id={answerId} role="region" aria-labelledby={buttonId} aria-hidden={!expanded}>
                <div><p>{faq.answer}</p></div>
              </div>
            </motion.div>
          })}
        </div>}

        {gifts.map(gift => <motion.article className="pr-notes-plaque pr-guest-guide-letter" key={gift.id} {...reveal()}>
          <svg className="pr-notes-bow" viewBox="0 0 48 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M24 10C16-4 3 1 9 8c3 4 10 4 15 2Zm0 0c8-14 21-9 15-2-3 4-10 4-15 2Zm0 0c-4 8-9 11-17 12m17-12c4 8 9 11 17 12M21 12h6" />
          </svg>
          <h3>{gift.title}</h3>
          <p>{gift.description}</p>
          {gift.details && <p>{gift.details}</p>}
          <img className="pr-notes-divider" src={divider} alt="" width="484" height="33" loading="lazy" />
        </motion.article>)}
      </div>
    </motion.div>
  </section>
}
