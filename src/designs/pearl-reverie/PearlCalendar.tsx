import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { PearlMonogram } from './PearlMonogram'
import top from './assets/calendar/countdown-rose.webp'
import bottom from './assets/calendar/countdown-magnolia.webp'
import fabricTop from './assets/calendar/countdown-fabric-top-right.webp'
import fabricBottom from './assets/calendar/countdown-fabric-bottom-left.webp'
import divider from './assets/calendar/countdown-divider.webp'
import ring from './assets/calendar/countdown-date-ring.webp'
import './PearlCalendar.css'
import { pearlWedding as wedding } from './wedding'

const zone = 'Asia/Manila'
const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export function PearlCalendar() {
  const reduced = useReducedMotion()
  const date = new Date(wedding.identity.weddingDate)
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date)
  const part = (name: string) => Number(parts.find(p => p.type === name)?.value)
  const year = part('year'), month = part('month'), day = part('day')
  const offset = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const monthLabel = new Intl.DateTimeFormat('en-PH', { timeZone: zone, month: 'long', year: 'numeric' }).format(date)
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const seconds = Math.max(0, Math.floor((date.getTime() - now) / 1000))
  const units = [
    ['Days', Math.floor(seconds / 86400)],
    ['Hours', Math.floor(seconds / 3600) % 24],
    ['Minutes', Math.floor(seconds / 60) % 60],
    ['Seconds', seconds % 60],
  ] as const
  const reveal = {
    initial: reduced ? false as const : { opacity: 0, y: 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .25 },
    transition: { duration: .7, ease: 'easeOut' as const },
  }

  return <section className="pr-calendar" id="countdown" aria-label="Wedding calendar and countdown">
    <DesignFontStylesheet design="pearl-calendar" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&display=swap" />
    <div className="pr-calendar-light" aria-hidden="true" />
    {([{src: top, corner: 'tl'}, {src: bottom, corner: 'br'}, {src: fabricTop, corner: 'tr'}, {src: fabricBottom, corner: 'bl'}]).map(({src, corner}) =>
      <div key={corner} className={`pr-calendar-art pr-calendar-${corner}`} aria-hidden="true">
        <motion.img src={src} alt="" animate={reduced || corner === 'tr' || corner === 'bl' ? {rotate: 0} : {rotate: [0, 1.2, 0, 0]}}
          transition={{duration: 18, times: [0, .25, .5, 1], repeat: Infinity, ease: 'easeInOut'}} />
      </div>)}
    <motion.div className="pr-month" {...reveal}>
      <div className="pr-calendar-monogram"><PearlMonogram /></div>
      <h2>{monthLabel}</h2>
      <img className="pr-calendar-divider" src={divider} alt="" />
      <div className="pr-days">
        {weekdays.map(d => <span className="pr-weekday" key={d} aria-label={d}>{d.slice(0, 2)}</span>)}
        {Array.from({ length: offset }, (_, i) => <span key={'empty-' + i} aria-hidden="true" />)}
        {Array.from({ length: days }, (_, i) => i + 1).map(d => <span className={d === day ? 'pr-wedding-day' : ''} key={d} aria-label={d === day ? `${d}, wedding day` : undefined}>
          {d}
          {d === day && <motion.img className="pr-date-ring" src={ring} alt=""
            initial={reduced ? false : { opacity: .35, scale: .86 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : .75, ease: 'easeOut' }} />}
        </span>)}
      </div>
    </motion.div>
    <motion.div className="pr-countdown" {...reveal}>
      <h2>Until we say “I do”</h2>
      <img className="pr-calendar-divider" src={divider} alt="" />
      <div className="pr-units" role="timer" aria-label="Time until the wedding" aria-live="off">
        {units.map(([label, value]) => <div key={label}>
          <span className="pr-unit-value"><motion.strong key={value}
            initial={reduced ? false : { opacity: .55 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}>
            {String(value).padStart(2, '0')}
          </motion.strong></span>
          <span className="pr-unit-label">{label}</span>
        </div>)}
      </div>
      {seconds === 0 && <p className="pr-arrived">Our wedding day has arrived.</p>}
    </motion.div>
  </section>
}
