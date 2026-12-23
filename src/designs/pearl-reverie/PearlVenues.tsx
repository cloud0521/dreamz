import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { CalendarDays, Clock, MapPin } from 'lucide-react'
import type { WeddingExperience } from '../timeless-ivory/src/types/wedding'
import rings from './assets/venues/venue-rings.webp'
import divider from './assets/venues/venue-pearl-divider.webp'
import church from './assets/venues/venue-church-illustration.webp'
import reception from './assets/venues/venue-reception-illustration.webp'
import churchMedallion from './assets/venues/venue-church-medallion.webp'
import receptionMedallion from './assets/venues/venue-reception-medallion.webp'
import silkTop from './assets/venues/venue-silk-top-left.webp'
import silkBottom from './assets/venues/venue-silk-bottom-right.webp'
import './PearlVenues.css'

const dateFormat = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

export function PearlVenues({ schedule }: { schedule: WeddingExperience['schedule'] }) {
  const reduced = useReducedMotion()
  const journey = useRef<HTMLOListElement>(null)
  const journeyVisible = useInView(journey, { once: true, amount: 'some' })
  const events = [
    { ...schedule.ceremony, label: 'Ceremony', art: church, medallion: churchMedallion },
    { ...schedule.reception, label: 'Reception', art: reception, medallion: receptionMedallion },
  ].filter(event => event.venue)
  if (!events.length) return null

  const reveal = {
    initial: reduced ? false as const : { opacity: 0, y: 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .18 },
    transition: { duration: reduced ? 0 : .65, ease: 'easeOut' as const },
  }

  return <section className="pr-venues" id="venues" aria-labelledby="pr-venues-title">
    <img className="pr-venue-silk pr-venue-silk-top" src={silkTop} alt="" loading="lazy" />
    <img className="pr-venue-silk pr-venue-silk-bottom" src={silkBottom} alt="" loading="lazy" />
    <motion.header className="pr-venues-heading" {...reveal}>
      <img className="pr-venue-rings" src={rings} width="138" height="94" alt="" loading="lazy" />
      <h2 id="pr-venues-title">Wedding Day</h2>
      <img className="pr-venue-divider" src={divider} width="550" height="44" alt="" loading="lazy" />
      <p>The Venue Details</p>
    </motion.header>

    <ol ref={journey} className="pr-venue-journey" data-single={events.length === 1}>
      {events.map((event, index) => <li key={event.label} className="pr-venue-stop">
        {index < events.length - 1 && <motion.div className="pr-venue-path" aria-hidden="true"
          initial={false}
          animate={{ clipPath: reduced || journeyVisible ? 'inset(0 0 0 0)' : 'inset(0 100% 100% 0)' }}
          transition={{ duration: reduced ? 0 : 1.15, ease: 'easeInOut' }}><span /></motion.div>}
        <motion.img className="pr-venue-medallion" src={event.medallion} alt="" loading="lazy" {...reveal} />
        <motion.article className="pr-venue-paper" {...reveal}>
          <p className="pr-venue-label">{event.label}</p>
          <h3>{event.venue}</h3>
          <figure className="pr-venue-picture">
            <img src={event.art} alt="" loading="lazy" decoding="async" />
            <figcaption>Decorative illustration</figcaption>
          </figure>
          <ul className="pr-venue-information">
            {event.dateTime && <li><CalendarDays aria-hidden="true" /><time dateTime={event.dateTime}>{dateFormat.format(new Date(event.dateTime))}</time></li>}
            {event.timeLabel && <li><Clock aria-hidden="true" /><span>{event.timeLabel}</span></li>}
            {event.address && <li><MapPin aria-hidden="true" /><span>{event.address}</span></li>}
          </ul>
          {event.mapUrl && <a className="pr-venue-map" href={event.mapUrl} target="_blank" rel="noreferrer"
            aria-label={`View map for ${event.venue} (opens in a new tab)`}><MapPin aria-hidden="true" />View Map</a>}
        </motion.article>
      </li>)}
    </ol>
  </section>
}
