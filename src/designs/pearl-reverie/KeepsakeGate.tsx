import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useAnimationControls } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { PearlMonogram } from './PearlMonogram'
import { pearlWedding as wedding } from './wedding'
import clasp from './assets/gate-gold-wax-seal.webp'
import stationery from './assets/timeless-ivory-stationery.webp'
import divider from './assets/hero-divider.webp'
import './KeepsakeGate.css'

const ease = [.35, .05, .22, 1] as const
type Frame = { left: number; top: number; width: number; height: number }

function frameOf(element: Element): Frame {
  const { left, top, width, height } = element.getBoundingClientRect()
  return { left, top, width, height }
}
export function KeepsakeGate({ onOpen, onReveal, onEnter }: {
  onOpen: () => void
  onReveal: () => void
  onEnter: () => void
}) {
  const envelope = useAnimationControls()
  const seal = useAnimationControls()
  const flap = useAnimationControls()
  const letter = useAnimationControls()
  const pocket = useAnimationControls()
  const back = useAnimationControls()
  const backdrop = useAnimationControls()
  const card = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  const mounted = useRef(false)
  const [opening, setOpening] = useState(false)
  const [flapOpen, setFlapOpen] = useState(false)
  const [transfer, setTransfer] = useState<{ from: Frame; to: Frame } | null>(null)
  const photo = wedding.gallery.find(item => item.src === wedding.assets.heroNoBorder) || wedding.gallery[0]

  useEffect(() => {
    mounted.current = true
    if (photo?.src) {
      const image = new Image()
      image.fetchPriority = 'high'
      image.sizes = '(min-width: 768px) and (orientation: landscape) 62vw, 100vw'
      if (photo.srcSet) image.srcset = photo.srcSet
      image.src = photo.src
      void image.decode().catch(() => {})
    }
    return () => {
      mounted.current = false
      ;[envelope, seal, flap, letter, pocket, back, backdrop].forEach(control => control.stop())
    }
  }, [envelope, seal, flap, letter, pocket, back, backdrop, photo?.src, photo?.srcSet])

  async function openInvitation() {
    if (started.current) return
    started.current = true
    onOpen()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { onEnter(); return }
    setOpening(true)
    onReveal()
    await Promise.all([
      envelope.start({ rotate: 0, y: 0, transition: { duration: .35, ease } }),
      seal.start({ opacity: 0, y: -8, transition: { duration: .3, ease } }),
    ])
    if (!mounted.current) return
    await flap.start({ rotateX: -175, transition: { duration: .8, ease } })
    if (!mounted.current) return
    setFlapOpen(true)
    // Keep the print inside the pocket until its lower edge clears the fold.
    await letter.start({ y: '-120%', transition: { duration: .85, ease } })
    if (!mounted.current) return
    const hero = document.querySelector('.pr-cinematic-photo')
    if (!card.current || !hero || !photo?.src) { onEnter(); return }
    const from = frameOf(card.current)
    const to = frameOf(hero)
    setTransfer({ from, to })
    void envelope.start({ y: '115%', opacity: 0, transition: { duration: .85, ease } })
    void backdrop.start({ opacity: 0, transition: { duration: .85, ease } })
  }

  const paperContent = <>
    {photo?.src && <img src={photo.src} srcSet={photo.srcSet} sizes="100vw" alt="" style={{ objectPosition: photo.objectPosition || photo.focalPoint || '50% 42%' }} />}
    <span className="pr-letter-caption"><span className="pr-letter-names">{wedding.identity.coupleNames}</span>
    <span className="pr-letter-date">{wedding.opening.revealLine}</span></span>
  </>

  return <section className="pr-envelope" data-opening={opening} data-flap-open={flapOpen} data-transferring={Boolean(transfer)} aria-label="Open wedding invitation">
    <DesignFontStylesheet design="pearl-keepsake" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&display=swap" />
    <motion.div className="pr-keepsake-background" animate={backdrop} aria-hidden="true"
      style={{ backgroundImage: `url(${stationery})` }} />
    <header className="pr-gate-title">
      <div className="pr-hero-monogram"><PearlMonogram /></div>
      <h1 className="pr-keepsake-heading">{wedding.identity.coupleNames}</h1>
      <img className="pr-gate-divider" src={divider} alt="" />
    </header>
    <div className="pr-keepsake-art">
      <motion.div className="pr-keepsake-envelope" initial={{ rotate: -6, y: 0 }} animate={envelope}>
        <motion.div className="pr-envelope-back" animate={back} aria-hidden="true" />
        <motion.div className="pr-envelope-flap" initial={{ rotateX: 0 }} animate={flap} aria-hidden="true">
          <div className="pr-flap-front">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0 L50 56 L100 0" vectorEffect="non-scaling-stroke" /></svg>
          </div><div className="pr-flap-reverse" />
        </motion.div>
        <motion.div ref={card} className="pr-envelope-letter" initial={{ y: 0 }} animate={letter}
          style={{ visibility: transfer ? 'hidden' : 'visible' }} aria-hidden="true">{paperContent}</motion.div>
        <motion.div className="pr-envelope-pocket" animate={pocket} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100 L50 54 L100 100" vectorEffect="non-scaling-stroke" /></svg>
        </motion.div>
        <motion.div className="pr-envelope-seal" initial={{ opacity: 1, y: 0 }} animate={seal}>
          <img src={clasp} alt="" width="360" height="360" />
          <span>{wedding.identity.shortNames}</span>
        </motion.div>
      </motion.div>
      <button className="pr-keepsake-hit" type="button" tabIndex={-1} aria-hidden="true" disabled={opening} onClick={() => void openInvitation()} />
    </div>
    <button className="pr-keepsake-action" aria-label="Open invitation" type="button" disabled={opening} onClick={() => void openInvitation()}><span aria-hidden="true">❧</span><span>Open invitation</span><span aria-hidden="true">❧</span></button>
    {transfer && createPortal(<motion.div className="pr-letter-transfer" initial={transfer.from} animate={transfer.to}
      transition={{ duration: .85, ease }} onAnimationComplete={onEnter} aria-hidden="true">
      <motion.img src={photo?.src} srcSet={photo?.srcSet} sizes="100vw" alt=""
        style={{ objectPosition: photo?.objectPosition || photo?.focalPoint || '50% 42%' }} />
    </motion.div>, document.body)}
  </section>
}
