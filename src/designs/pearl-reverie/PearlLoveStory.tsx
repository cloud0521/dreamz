import { motion, useReducedMotion } from 'framer-motion'
import type { GalleryItem, WeddingExperience } from '../timeless-ivory/src/types/wedding'
import floral from './assets/story/story-floral-top-left.webp'
import floralBottom from './assets/story/story-floral-bottom-right.webp'
import silkTop from './assets/story/story-silk-top-right.webp'
import silkBottom from './assets/story/story-silk-bottom-left.webp'
import coffee from './assets/story/story-icon-coffee.webp'
import car from './assets/story/story-icon-car.webp'
import home from './assets/story/story-icon-home.webp'
import divider from './assets/story/story-pearl-divider.webp'
import trim from './assets/pearl-love-letter-trim.webp'
import './PearlLoveStory.css'

type Story = NonNullable<WeddingExperience['copy']['story']>

const milestones = [
  { icon: coffee, title: 'The First Hello', text: 'They met over coffee in Makati, where a simple introduction turned into hours of conversation.' },
  { icon: car, title: 'The Adventures', text: 'Through Sunday drives and everyday escapes, they discovered the joy of exploring life together.' },
  { icon: home, title: 'The Home in Each Other', text: 'Through family, routines, and ordinary days, they found a love that felt steady, joyful, and unmistakably like home.' },
]

export function PearlLoveStory({ story, photo }: { story: Story; photo?: GalleryItem }) {
  const reduced = useReducedMotion()
  const reveal = {
    initial: reduced ? false as const : { opacity: 0, y: 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .2 },
    transition: { duration: .65, ease: 'easeOut' as const },
  }

  return <section className="pr-story" id="story" aria-labelledby="pr-love-story-title">
    <div className="pr-story-art" aria-hidden="true">
      <img className="pr-story-floral pr-story-floral-top" src={floral} alt="" loading="lazy" />
      <img className="pr-story-silk pr-story-silk-top" src={silkTop} alt="" loading="lazy" />
    </div>
    <motion.header className="pr-story-header" {...reveal}>
      <h2 id="pr-love-story-title"><em>Our</em> Love Story</h2>
      <img className="pr-story-divider" src={divider} alt="" width="433" height="53" loading="lazy" />
      <p>A simple hello, a shared coffee, and an unexpected connection that slowly turned into a lifelong journey together.</p>
    </motion.header>
    <div className="pr-story-journey">
      <ol className="pr-story-timeline">
        {milestones.map(({ icon, title, text }, index) =>
          <motion.li key={title} {...reveal}>
            {index < milestones.length - 1 && <motion.span className="pr-story-line" aria-hidden="true"
              initial={reduced ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: .25 }} transition={{ duration: reduced ? 0 : .8 }} />}
            <img className="pr-story-icon" src={icon} alt="" loading="lazy" />
            <div><h3>{title}</h3><p>{text}</p></div>
          </motion.li>)}
      </ol>
      <motion.div className="pr-story-quote" {...reveal}>
        {story.quote && <blockquote>“{story.quote}”</blockquote>}
        <img className="pr-story-divider" src={divider} alt="" width="433" height="53" loading="lazy" />
      </motion.div>
    </div>
    {photo?.src && <motion.figure className="pr-story-photo" {...reveal}>
      <div className="pr-story-photo-window">
        <img className="pr-story-portrait" src={photo.src} srcSet={photo.srcSet}
          sizes="(min-width: 900px) 48vw, 100vw" alt={story.photoAlt || photo.alt}
          loading="lazy" decoding="async" style={{ objectPosition: photo.objectPosition || photo.focalPoint || 'center 35%' }} />
      </div>
      <img className="pr-story-trim" src={trim} alt="" width="1824" height="600" loading="lazy" />
      <img className="pr-story-silk pr-story-silk-bottom" src={silkBottom} alt="" loading="lazy" />
      <img className="pr-story-floral-bottom" src={floralBottom} alt="" loading="lazy" />
    </motion.figure>}
  </section>
}
