import { useEffect, useRef, useState, type Ref } from 'react'
import { motion, type Variants } from 'framer-motion'
import paper from './assets/azure-verse-paper.webp'
import floral from './assets/azure-verse-top-floral.webp'
import landscape from './assets/azure-verse-landscape.webp'
import upperOrnament from './assets/azure-verse-top-ornament.webp'
import lowerOrnament from './assets/azure-verse-bottom-ornament.webp'
import love from './assets/azure-verse-love-lettering.webp'

interface Props {
  reducedMotion: boolean | null
  continueButton: Ref<HTMLButtonElement>
  onContinue: () => void
  onRevealed: () => void
}

function reveal(reducedMotion: boolean | null, delay: number, duration: number, offset?: 'rise' | 'landscape' | 'scale'): Variants {
  const position = offset === 'scale' ? { scale: 1 } : offset ? { y: 0 } : {}
  const start = offset === 'scale' ? { scale: .98 } : offset ? { y: offset === 'landscape' ? 10 : 7 } : {}
  return {
    hidden: { opacity: 0, ...(reducedMotion ? position : start) },
    revealed: {
      opacity: 1,
      ...position,
      transition: { delay: reducedMotion ? 0 : delay, duration: reducedMotion ? 0 : duration, ease: [0.22, 1, 0.36, 1] },
    },
  }
}

export function AzureVerse({ reducedMotion, continueButton, onContinue, onRevealed }: Props) {
  const scene = useRef<HTMLElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const images = [...(scene.current?.querySelectorAll('img') ?? [])]
    const texture = new Image()
    texture.fetchPriority = 'high'
    texture.src = paper
    let active = true
    void Promise.allSettled([texture, ...images].map(image => image.decode())).then(() => {
      if (active) setReady(true)
    })
    return () => { active = false }
  }, [])

  return (
    <motion.section
      ref={scene}
      className="azure-verse"
      aria-label="Bible verse"
      initial="hidden"
      animate={ready ? 'revealed' : 'hidden'}
      exit={{ opacity: 0, transition: { duration: reducedMotion ? 0 : 1, ease: 'easeInOut' } }}
    >
      <motion.div
        className="azure-verse-paper"
        style={{ backgroundImage: `url("${paper}")` }}
        aria-hidden="true"
        variants={reveal(reducedMotion, 0, .9)}
      />
      <motion.img
        className="azure-verse-landscape"
        src={landscape}
        width={1024}
        height={750}
        alt=""
        variants={reveal(reducedMotion, .18, 1.55, 'landscape')}
      />
      <motion.div className="azure-verse-floral" variants={reveal(reducedMotion, .2, 1.15)} aria-hidden="true">
        <motion.img
          src={floral}
          width={560}
          height={440}
          alt=""
          animate={ready && !reducedMotion ? { rotate: [0, .35, 0, -.25, 0] } : { rotate: 0 }}
          transition={ready && !reducedMotion ? { delay: 1.4, duration: 18, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
        />
      </motion.div>
      <blockquote className="azure-verse-composition">
        <motion.img className="azure-verse-upper" src={upperOrnament} width={370} height={100} alt="" variants={reveal(reducedMotion, .43, .9)} />
        <motion.p className="azure-verse-words" variants={reveal(reducedMotion, .61, 1.02, 'rise')}>
          Let all that you do<br />be done in
        </motion.p>
        <motion.img className="azure-verse-love" src={love} width={635} height={280} alt="Love." fetchPriority="high" variants={reveal(reducedMotion, .88, 1.15, 'scale')} />
        <motion.cite className="azure-verse-reference" variants={reveal(reducedMotion, 1.15, .93)}>
          1 Corinthians 16:14
        </motion.cite>
        <motion.img
          className="azure-verse-lower"
          src={lowerOrnament}
          width={375}
          height={90}
          alt=""
          variants={reveal(reducedMotion, 1.25, .9)}
          onAnimationComplete={definition => { if (definition === 'revealed') onRevealed() }}
        />
      </blockquote>
      <button
        ref={continueButton}
        type="button"
        className="azure-verse-continue"
        aria-label="Continue to the wedding envelope"
        onClick={onContinue}
      />
    </motion.section>
  )
}
