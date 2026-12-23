import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { PearlMonogram } from './PearlMonogram'
import { pearlWedding as wedding } from './wedding'
import topLeft from './assets/hero-top-left.webp'
import bottomLeft from './assets/hero-bottom-left.webp'
import bottomRight from './assets/hero-bottom-right.webp'
import divider from './assets/hero-divider.webp'
import './PearlEditorialHero.css'

export function PearlEditorialHero({ date }: { date: string }) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const reduced = useReducedMotion()
  const photo = wedding.gallery.find(item => item.src === wedding.assets.heroNoBorder) || wedding.gallery[0]
  const names = wedding.identity.coupleNames
  const longName = names.length > 20

  return <section className={`pr-cinematic${!photo?.src || photoFailed ? ' pr-cinematic-no-photo' : ''}`} id="announcement" aria-label="Wedding announcement">
    <DesignFontStylesheet design="pearl-editorial" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@0,400;1,400&display=swap" />
    {photo?.src && !photoFailed && <div className="pr-cinematic-photo">
      <motion.div className="pr-cinematic-breath" animate={reduced ? { scale: 1 } : { scale: [1, 1.04, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}>
        <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 768px) and (orientation: landscape) 62vw, 100vw" alt={photo.alt}
          width="1264" height="850" fetchPriority="high" onError={() => setPhotoFailed(true)}
          style={{ objectPosition: photo.objectPosition || photo.focalPoint || '50% 42%' }} />
      </motion.div>
    </div>}
    {([{ src: topLeft, corner: 'tl' }, { src: bottomLeft, corner: 'bl' }, { src: bottomRight, corner: 'br' }] as const).map(({ src, corner }) =>
      <div key={corner} className={`pr-botanical pr-botanical-${corner}`} aria-hidden="true">
        <motion.img src={src} alt="" initial={false}
          animate={reduced ? { rotate: 0 } : { rotate: [0, 1.3, 0, 0] }}
          transition={{ duration: 14, times: [0, .25, .5, 1], repeat: Infinity, ease: 'easeInOut' }} />
      </div>)}
    <header className={'pr-cinematic-copy' + (longName ? ' pr-cinematic-long' : '')}>
      <div className="pr-hero-monogram"><PearlMonogram /></div>
      <h1>{names}</h1>
      <img className="pr-hero-divider" src={divider} alt="" aria-hidden="true" />
      <div className="pr-cinematic-date">
        <p>{date}</p>
        {wedding.schedule.ceremony.timeLabel && <span>{wedding.schedule.ceremony.timeLabel}</span>}
      </div>
    </header>
  </section>
}
