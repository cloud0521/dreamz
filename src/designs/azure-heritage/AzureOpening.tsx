import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useIsPresent, useReducedMotion, type Transition } from 'framer-motion'
import type { StationeryOpening } from '../../components/StationeryInvitation'
import paper from './assets/azure-opening-paper.webp'
import floral from './assets/azure-opening-top-right-floral.webp'
import estate from './assets/azure-opening-estate.webp'
import leaf from './assets/azure-opening-gate-leaf.webp'
import './AzureOpening.css'

const gateMovement: Transition = { duration: 1.9, ease: [0.42, 0.04, 0.26, 1] }
const gates = [
  { side: 'left', angle: 83 },
  { side: 'right', angle: -83 },
] as const

function PorcelainGate({ date, dateLabel, visible, heroReady, onBegin, onOpened, onReady }: Omit<StationeryOpening, 'opened'>) {
  const section = useRef<HTMLElement>(null)
  const activated = useRef(false)
  const completed = useRef(false)
  const [opening, setOpening] = useState(false)
  const [gateOpen, setGateOpen] = useState(false)
  const present = useIsPresent()
  const reduced = useReducedMotion()

  useEffect(() => {
    const texture = new Image()
    texture.src = paper
    const images = Array.from(section.current?.querySelectorAll('img') ?? [])
    let mounted = true
    void Promise.allSettled([texture, ...images].map(image => image.decode())).then(() => {
      if (mounted) onReady()
    })
    return () => { mounted = false }
  }, [onReady])

  useEffect(() => {
    if (!gateOpen || !heroReady || completed.current) return
    completed.current = true
    onOpened()
  }, [gateOpen, heroReady, onOpened])

  function openGate() {
    if (activated.current) return
    activated.current = true
    onBegin()
    setOpening(true)
    if (reduced) setGateOpen(true)
  }

  return (
    <motion.section
      ref={section}
      className={`azure-opening${present ? '' : ' azure-opening-leaving'}`}
      aria-label="Open the wedding invitation"
      inert={!present}
      initial={false}
      exit={{ opacity: 0, transition: { duration: reduced ? .25 : .86, ease: 'easeInOut' } }}
      style={{ '--azure-opening-paper': `url("${paper}")` } as CSSProperties}
    >
      <motion.div
        className="azure-opening-composition"
        initial={false}
        animate={{ opacity: visible ? 1 : .25 }}
        transition={{ duration: reduced ? 0 : .85, ease: 'easeOut' }}
      >
        {gates.map(({ side, angle }) => (
          <div key={side} className={`azure-opening-floral azure-opening-floral-${side}`} aria-hidden="true">
            <motion.div
              className="azure-opening-floral-sway"
              animate={visible && !opening && !reduced ? { rotate: [0, angle > 0 ? .55 : -.55, 0, 0] } : { rotate: 0 }}
              transition={visible && !opening && !reduced
                ? { duration: 19, times: [0, .28, .57, 1], repeat: Infinity, ease: 'easeInOut' }
                : { duration: reduced ? 0 : .6 }}
            >
              <img src={floral} width={900} height={822} alt="" />
            </motion.div>
          </div>
        ))}

        <motion.header className="azure-opening-copy"
          animate={{ opacity: opening && !reduced ? 0 : 1 }}
          transition={{ duration: reduced ? 0 : .62, ease: 'easeInOut' }}>
          <p className="azure-opening-announcement">Together with their families</p>
          <div className="azure-opening-ornament" aria-hidden="true"><span /></div>
          <p className="azure-opening-names">Eve <span>&amp;</span> Ray</p>
          <time dateTime={date}>{dateLabel}</time>
          <button className="azure-opening-button" type="button" disabled={opening || !present} onClick={openGate}>
            <span>Open the invitation</span>
          </button>
        </motion.header>

        <motion.div
          className="azure-opening-estate"
          aria-hidden="true"
          initial={false}
          animate={{ scale: opening && !reduced ? 1.023 : 1 }}
          transition={reduced ? { duration: 0 } : gateMovement}
        >
          <img className="azure-opening-landscape" src={estate} width={1400} height={700} alt="" />
          <div className="azure-opening-gates">
            {gates.map(({ side, angle }) => (
              <motion.div
                key={side}
                className={`azure-opening-gate azure-opening-gate-${side}`}
                initial={false}
                animate={opening ? 'open' : 'closed'}
                variants={{ closed: { rotateY: 0 }, open: { rotateY: reduced ? 0 : angle } }}
                transition={reduced ? { duration: 0 } : gateMovement}
                onAnimationComplete={side === 'right' ? state => { if (state === 'open') setGateOpen(true) } : undefined}
              >
                <img src={leaf} width={600} height={800} alt="" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export function AzureOpening({ opened, ...opening }: StationeryOpening) {
  return <AnimatePresence>{!opened && <PorcelainGate key="gate" {...opening} />}</AnimatePresence>
}
