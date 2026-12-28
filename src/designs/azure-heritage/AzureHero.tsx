import { useEffect, useRef } from 'react'
import { preload } from 'react-dom'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import portrait from '../pearl-reverie/assets/photos/a1.webp'
import portraitSmall from '../pearl-reverie/assets/photos/a1-704.webp'
import paper from './assets/azure-hero-paper.webp'
import upperFloral from './assets/azure-hero-top-right-floral.webp'
import lowerFloral from './assets/azure-hero-bottom-left-floral.webp'
import './AzureHero.css'

const portraitSet = `${portraitSmall} 704w, ${portrait} 1264w`
const portraitSizes = '(min-width: 900px) and (min-aspect-ratio: 1/1) 66vw, 100vw'
const ease = [0.22, 1, 0.36, 1] as const

export function AzureHeroPreload({ onReady }: { onReady: () => void }) {
  preload(portrait, { as: 'image', imageSrcSet: portraitSet, imageSizes: portraitSizes, fetchPriority: 'high' })
  for (const src of [paper, upperFloral, lowerFloral]) preload(src, { as: 'image' })

  useEffect(() => {
    const image = new Image()
    image.sizes = portraitSizes
    image.srcset = portraitSet
    image.src = portrait
    let active = true
    function finish() {
      if (active) onReady()
    }
    void image.decode().then(finish, finish)
    return () => { active = false }
  }, [onReady])

  return null
}

export function AzureHero({ date, dateLabel }: { date: string; dateLabel: string }) {
  const hero = useRef<HTMLElement>(null)
  const visible = useInView(hero)
  const reduced = useReducedMotion()
  const moving = visible && !reduced
  const settle = (delay: number, duration: number) => ({ delay: reduced ? 0 : delay, duration: reduced ? 0 : duration, ease })

  return (
    <section
      ref={hero}
      className="azure-folded-hero"
      aria-labelledby="azure-hero-names"
      style={{ '--azure-hero-paper': `url("${paper}")` } as React.CSSProperties}
    >
      <motion.div className="azure-hero-panel azure-hero-upper" aria-hidden="true"
        initial={reduced ? false : { opacity: .45, y: -9 }} animate={{ opacity: 1, y: 0 }} transition={settle(0, 1.3)} />
      <motion.div className="azure-hero-panel azure-hero-lower" aria-hidden="true"
        initial={reduced ? false : { opacity: .4, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={settle(.05, 1.28)} />

      <motion.div className="azure-hero-photo"
        initial={reduced ? false : { opacity: .34 }} animate={{ opacity: 1 }} transition={settle(.06, 1.25)}>
        <motion.img
          src={portrait}
          srcSet={portraitSet}
          sizes={portraitSizes}
          width={1264}
          height={848}
          alt="Eve and Ray holding hands as they walk together"
          fetchPriority="high"
          animate={moving ? { scale: [1, 1.035, 1] } : { scale: 1 }}
          transition={moving ? { duration: 50, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
        />
      </motion.div>

      {([
        { corner: 'upper', source: upperFloral, sway: 1.15, duration: 19 },
        { corner: 'lower', source: lowerFloral, sway: -1.15, duration: 23 },
      ] as const).map(({ corner, source, sway, duration }) => (
        <motion.div key={corner} className={`azure-hero-botanical azure-hero-botanical-${corner}`} aria-hidden="true"
          initial={reduced ? false : { opacity: .45 }} animate={{ opacity: 1 }} transition={settle(.12, 1.2)}>
          <motion.img src={source} width={900} height={822} alt=""
            animate={moving ? { rotate: [0, sway, 0, 0] } : { rotate: 0 }}
            transition={moving ? { delay: 1.35, duration, times: [0, .29, .58, 1], repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
          />
        </motion.div>
      ))}

      <motion.header className="azure-hero-title"
        initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={settle(.16, 1.16)}>
        <p className="azure-hero-announcement">The wedding of</p>
        <h1 id="azure-hero-names">
          <span>Eve <span className="azure-hero-ampersand">&amp;</span></span>
          {' '}<span className="azure-hero-second-name">Ray</span>
        </h1>
      </motion.header>
      <motion.div className="azure-hero-details"
        initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={settle(.16, 1.16)}>
        <time dateTime={date}>{dateLabel}</time>
        <a className="azure-hero-next" href="#wedding-day">
          Wedding details
          <motion.span aria-hidden="true" animate={moving ? { y: [0, 4, 0, 0] } : { y: 0 }}
            transition={moving ? { delay: 1.4, duration: 4, times: [0, .24, .48, 1], repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
            <ArrowDown size={16} strokeWidth={1.35} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  )
}
