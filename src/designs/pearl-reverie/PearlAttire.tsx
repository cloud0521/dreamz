import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import illustration from './assets/attire/attire-couple-editorial.webp'
import magnoliaTop from './assets/attire/attire-magnolia-top-left.webp'
import magnoliaBottom from './assets/attire/attire-magnolia-bottom-right.webp'
import silk from './assets/attire/attire-silk-top-right.webp'
import { pearlWedding as wedding, pearlPalette } from './wedding'
import './PearlAttire.css'

const attire = [
  { title: 'Ladies', description: 'Evening gown or formal dress.', outline: 'M9 2l1 5-2 5-4 10h16l-4-10-2-5 1-5m-6 5h6M10 12l-2 10m6-10 2 10' },
  { title: 'Gentlemen', description: 'Suit or tuxedo with a tie or bow tie.', outline: 'M8 3 3 6 1.5 22h21L21 6l-5-3M8 3l4 17 4-17M8 3l-2 7 3 1-2 3 5 6 5-6-2-3 3-1-2-7M10 5l2 1 2-1' },
]

export function PearlAttire() {
  const { dressCode } = wedding.schedule
  const reduced = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduced ? false as const : { opacity: 0, y: 7 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .15 },
    transition: { duration: reduced ? 0 : .7, delay: reduced ? 0 : delay, ease: 'easeOut' as const },
  })

  return <section className="pr-attire" id="attire" aria-labelledby="pr-attire-title">
    <DesignFontStylesheet design="pearl-attire" href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" />
    <img className="pr-attire-art pr-attire-magnolia-top" src={magnoliaTop} alt="" loading="lazy" />
    <img className="pr-attire-art pr-attire-silk" src={silk} alt="" loading="lazy" />
    <img className="pr-attire-art pr-attire-magnolia-bottom" src={magnoliaBottom} alt="" loading="lazy" />
    <div className="pr-attire-layout">
      <motion.header className="pr-attire-heading" {...reveal()}>
        <p className="pr-attire-eyebrow">Attire Guide</p>
        <div className="pr-attire-rule" aria-hidden="true"><i /></div>
        <h2 id="pr-attire-title">Dress Code</h2>
        <p className="pr-attire-plaque">{dressCode.name}</p>
        <p className="pr-attire-description">{dressCode.description}</p>
      </motion.header>
      <div className="pr-attire-editorial">
        <motion.figure className="pr-attire-illustration" {...reveal()}>
          <img src={illustration} alt="Champagne evening gown and dark tuxedo beneath a gold arch"
            width="610" height="695" loading="lazy" decoding="async" />
        </motion.figure>
        <div className="pr-attire-guidance">
          {attire.map(({ title, description, outline }, index) => <motion.div key={title} {...reveal(index * .12)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={outline} /></svg>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.div>)}
        </div>
      </div>
      <div className="pr-attire-palette">
        <h3 className="pr-attire-plaque">Color Palette</h3>
        <ul className="pr-attire-swatches">
          {pearlPalette.map(({ name, color }, index) => <motion.li key={name} {...reveal(index * .07)}>
            <span className="pr-attire-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
            <span>{name}</span>
          </motion.li>)}
        </ul>
        <p className="pr-attire-accent-note">Ivory silk is an accent color. Choose a darker shade for your outfit.</p>
        {wedding.copy.attireNote && <p className="pr-attire-note">{wedding.copy.attireNote}</p>}
      </div>
    </div>
  </section>
}
