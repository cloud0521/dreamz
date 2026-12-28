import { PearlNavigator } from './PearlNavigator'
import { PearlClosing } from './PearlClosing'
import { PearlGuestGuide } from './PearlGuestGuide'
import { PearlEntourage } from './PearlEntourage'
import { PearlAlbum } from './PearlAlbum'
import { PearlCalendar } from './PearlCalendar'
import { PearlEditorialHero } from './PearlEditorialHero'
import { PearlLoveStory } from './PearlLoveStory'
import { KeepsakeGate } from './KeepsakeGate'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { PearlRsvp } from './PearlRsvp'
import { pearlWedding as wedding, principalSponsorPairs } from './wedding'
import { PearlVenues } from './PearlVenues'
import { PearlAttire } from './PearlAttire'
import scriptureMobile from './assets/pearl-scripture-mobile.webp'
import scriptureDesktop from './assets/pearl-scripture-desktop.webp'
import './theme.css'

const dateFormat = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', ...options }).format(new Date(date))

function InvitationContent({ opened }: { opened: boolean }) {
  const story = wedding.copy.story
  const cards = [
    <PearlEditorialHero key="announcement" date={dateFormat(wedding.identity.weddingDate, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} />,
    <PearlCalendar key="countdown" />,
    story && <PearlLoveStory key="story" story={story} photo={wedding.gallery[1]} />,
    <PearlAlbum key="gallery" photos={wedding.gallery} />,
    <PearlVenues key="venues" schedule={wedding.schedule} />,
    <PearlEntourage key="entourage" members={wedding.entourage ?? []} sponsorPairs={principalSponsorPairs} />,
    <PearlAttire key="attire" />,
    <PearlGuestGuide key="notes" />,
    <PearlRsvp key="rsvp" opened={opened} />,
    <PearlClosing key="thank-you" />,
  ]
  return <>
    {cards.flatMap((card, index) => card ? [
      ...(index > 0 ? [<PearlCardDivider key={`divider-${card.key}`} />] : []),
      card,
    ] : [])}
  </>
}

function PearlCardDivider() {
  const reduced = useReducedMotion()
  return <div className="pr-card-divider" aria-hidden="true">
    <motion.span
      initial={reduced ? false : { opacity: .3, scaleX: .4 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : .8, ease: 'easeOut' }}
    />
  </div>
}

export default function PearlReverieModule() {
  const [stage, setStage] = useState<'verse' | 'envelope' | 'transition' | 'main'>('verse')
  const [leavingVerse, setLeavingVerse] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const intro = useRef<HTMLElement>(null)
  const [introNeedsScroll, setIntroNeedsScroll] = useState(false)
  const reduced = useReducedMotion()
  const introActive = stage !== 'main'
  const reveal = useCallback(() => setStage('transition'), [])
  const enter = useCallback(() => setStage('main'), [])
  useEffect(() => {
    if (stage !== 'verse') return
    const timer = window.setTimeout(() => {
      if (reduced) setStage('envelope')
      else setLeavingVerse(true)
    }, 6000)
    return () => window.clearTimeout(timer)
  }, [stage, reduced])
  useLayoutEffect(() => {
    if (!introActive || !intro.current) return
    const root = intro.current
    const measure = () => {
      const section = root.querySelector<HTMLElement>('.pr-verse, .pr-envelope')
      if (!section) return
      if (section.classList.contains('pr-envelope')) {
        const heading = section.querySelector<HTMLElement>('.pr-keepsake-heading')
        setIntroNeedsScroll(window.innerHeight < 250 || window.innerWidth < 220 ||
          Boolean(heading && heading.scrollHeight > window.innerHeight * .3))
        return
      }
      const content = [...section.children].filter(child => !['PICTURE', 'AUDIO'].includes(child.tagName) && !child.classList.contains('pr-verse-light'))
      const style = getComputedStyle(section)
      const contentHeight = content.reduce((total, child) => {
        const childStyle = getComputedStyle(child)
        return total + child.getBoundingClientRect().height + parseFloat(childStyle.marginTop) + parseFloat(childStyle.marginBottom)
      }, 0)
      const gap = (parseFloat(style.rowGap) || 0) * Math.max(0, content.length - 1)
      const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
      setIntroNeedsScroll(contentHeight + gap + padding > window.innerHeight + 1 ||
        content.some(child => child.getBoundingClientRect().width > section.clientWidth + 1))
    }
    measure()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    root.querySelectorAll('.pr-verse-group').forEach(element => observer?.observe(element))
    window.addEventListener('resize', measure)
    return () => { observer?.disconnect(); window.removeEventListener('resize', measure) }
  }, [introActive, stage, introNeedsScroll])
  useLayoutEffect(() => {
    if (!introActive || introNeedsScroll) return
    const elements = [document.documentElement, document.body]
    const previous = elements.map(element => ({ overflow: element.style.overflow, minHeight: element.style.minHeight, height: element.style.height }))
    elements.forEach(element => {
      element.style.overflow = 'hidden'
      element.style.minHeight = '0'
      element.style.height = '100%'
    })
    return () => { elements.forEach((element, index) => { Object.assign(element.style, previous[index]) }) }
  }, [introActive, introNeedsScroll])
  const fadeFrame = useRef(0)
  useEffect(() => {
    const player = audio.current
    return () => { cancelAnimationFrame(fadeFrame.current); player?.pause() }
  }, [])

  function startMusic(fade = false) {
    const player = audio.current
    if (!player || !player.paused) return
    const targetVolume = player.volume
    if (fade && !reduced) player.volume = targetVolume * .12
    void player.play().then(() => {
      if (!fade || reduced || player.paused) return
      const startedAt = performance.now()
      const rise = (now: number) => {
        if (player.paused) { player.volume = targetVolume; return }
        const progress = Math.min(1, (now - startedAt) / 1100)
        player.volume = targetVolume * (.12 + .88 * progress)
        if (progress < 1) fadeFrame.current = requestAnimationFrame(rise)
      }
      fadeFrame.current = requestAnimationFrame(rise)
    }, () => {
      player.volume = targetVolume
      setPlaying(false)
    })
  }

  function toggleMusic() {
    if (audio.current?.paused) startMusic()
    else audio.current?.pause()
  }
  const verseWords = wedding.opening.verse.trim().split(/\s+/)
  const verseEnd = verseWords.pop()
  return <main ref={intro} className={`pearl-reverie pr-root${introActive ? ' pr-intro-active' : ''}${introActive && introNeedsScroll ? ' pr-intro-overflow' : ''}`}>
    {wedding.opening.musicSrc && <audio ref={audio} src={wedding.opening.musicSrc} loop preload="none" onPlaying={() => setPlaying(true)} onWaiting={() => setPlaying(false)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setPlaying(false)} />}
    {stage === 'verse' && <motion.section className="pr-verse" aria-label="Bible verse"
      animate={{ opacity: leavingVerse ? 0 : 1 }} transition={{ duration: reduced ? 0 : .35 }}
      onAnimationComplete={() => { if (leavingVerse) setStage('envelope') }}>
      <DesignFontStylesheet design="pearl-scripture" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&display=swap" />
      <picture className="pr-verse-background"><source media="(min-width: 768px)" srcSet={scriptureDesktop} /><img src={scriptureMobile} alt="" fetchPriority="high" /></picture>
      <div className="pr-verse-light" aria-hidden="true" />
      <div className="pr-verse-group">
        <svg className="pr-latin-cross" viewBox="0 0 24 48" aria-hidden="true" fill="none">
          <path d="M12 2v44M3 15h18" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
        <blockquote className="pr-scripture-text">“{verseWords.join(' ')}{' '}<em>{verseEnd}”</em></blockquote>
        <p className="pr-scripture-reference">{wedding.opening.citation}</p>
      </div>
    </motion.section>}
    {(stage === 'envelope' || stage === 'transition') && <KeepsakeGate onOpen={() => startMusic(true)} onReveal={reveal} onEnter={enter} />}
    {(stage === 'transition' || stage === 'main') && <InvitationContent opened={stage === 'main'} />}
    {stage === 'main' && <PearlNavigator root={intro} playing={playing} hasMusic={Boolean(wedding.opening.musicSrc)} onToggleMusic={toggleMusic} />}
  </main>
}



