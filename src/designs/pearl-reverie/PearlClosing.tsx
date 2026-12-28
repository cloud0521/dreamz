import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { pearlWedding as wedding } from './wedding'
import ribbon from './assets/entourage/heirloom-ribbon.webp'
import sprig from './assets/entourage/entourage-gold-sprig.webp'
import heart from './assets/album/album-heart-divider.webp'
import floralTop from './assets/closing/thank-you-floral-top-left.webp'
import floralBottom from './assets/closing/thank-you-floral-bottom-right.webp'
import rings from './assets/closing/thank-you-rings.webp'
import folds from './assets/closing/thank-you-envelope-bottom.webp'
import silk from './assets/story/story-silk-top-right.webp'
import './PearlClosing.css'

const { coupleNames, weddingDate } = wedding.identity
const date = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
}).format(new Date(weddingDate))

export function PearlClosing() {
  const reduced = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduced ? false as const : { opacity: 0, y: 7 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .2 },
    transition: { duration: reduced ? 0 : .65, delay: reduced ? 0 : delay, ease: 'easeOut' as const },
  })

  return <footer className="pr-final-letter" id="thank-you" aria-labelledby="pr-final-title">
    <DesignFontStylesheet design="pearl-closing" href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" />
    <motion.div className="pr-final-stationery" {...reveal()}>
      <div className="pr-final-sheets" aria-hidden="true"><span /><span /><span /></div>
      <div className="pr-final-outline" aria-hidden="true" />
      <img className="pr-final-art pr-final-floral-top" src={floralTop} alt="" width="270" height="440" loading="lazy" />
      <img className="pr-final-art pr-final-silk" src={silk} alt="" width="488" height="362" loading="lazy" />
      <img className="pr-final-ribbon" src={ribbon} alt={wedding.identity.shortNames} width="1200" height="262" loading="lazy" />
      <motion.h2 id="pr-final-title" {...reveal(.05)}>Thank You</motion.h2>
      <img className="pr-final-divider" src={heart} alt="" width="560" height="75" loading="lazy" />

      <motion.div className="pr-final-message" {...reveal(.12)}>
        <p>{wedding.copy.closingLine || 'From the bottom of our hearts, thank you for being part of our love story and for celebrating this special day with us.'}</p>
        <p><em>Your presence, love and well wishes mean the world to us.</em></p>
      </motion.div>

      <motion.div className="pr-final-couple" {...reveal(.18)}>
        <div className="pr-final-rings" aria-hidden="true">
          <img src={sprig} alt="" width="60" height="90" loading="lazy" />
          <img src={rings} alt="" width="175" height="95" loading="lazy" />
          <img src={sprig} alt="" width="60" height="90" loading="lazy" />
        </div>
        <p>{coupleNames}</p>
        <time dateTime={weddingDate}>{date}</time>
      </motion.div>

      <motion.div className="pr-final-brand" {...reveal(.22)}>
        <img className="pr-final-divider" src={heart} alt="" width="560" height="75" loading="lazy" />
        <p className="pr-final-byline">A digital invitation by</p>
        <a className="brand-mark pr-final-site" href="https://www.dreamzinvites.asia">
          <span>Dream<span className="brand-z">Z</span></span>
          <span className="pr-final-url">www.dreamzinvites.asia</span>
        </a>
        <p className="pr-final-credit">{wedding.branding.signature}, creating timeless digital wedding experiences.</p>
        <a className="pr-final-designs" href="/designs">Explore Invitation Designs</a>
      </motion.div>

      <div className="pr-final-envelope" aria-hidden="true">
        <img className="pr-final-folds" src={folds} alt="" width="1024" height="131" loading="lazy" />
        <div className="pr-final-flap" />
        <motion.span className="pr-final-clasp" {...reveal(.1)} />
        <img className="pr-final-art pr-final-floral-bottom" src={floralBottom} alt="" width="289" height="530" loading="lazy" />
      </div>
    </motion.div>
  </footer>
}
