import { PearlGuestGuide } from './PearlGuestGuide'
import { PearlEntourage } from './PearlEntourage'
import { PearlAlbum } from './PearlAlbum'
import { PearlCalendar } from './PearlCalendar'
import { PearlEditorialHero } from './PearlEditorialHero'
import { PearlLoveStory } from './PearlLoveStory'
import { KeepsakeGate } from './KeepsakeGate'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { sendPearlRsvp } from './rsvp'
import { pearlWedding as wedding, principalSponsorPairs } from './wedding'
import { PearlVenues } from './PearlVenues'
import { PearlAttire } from './PearlAttire'
import scriptureMobile from './assets/pearl-scripture-mobile.webp'
import scriptureDesktop from './assets/pearl-scripture-desktop.webp'
import './theme.css'

const dateFormat = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', ...options }).format(new Date(date))

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : { opacity: [0.75, 1], y: [8, 0] }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: .7, ease: 'easeOut' }}>{children}</motion.div>
}

function ResponseLetter() {
  const config = wedding.rsvp
  const [names, setNames] = useState([''])
  const [attendance, setAttendance] = useState('yes')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const attempt = useRef<{ fingerprint: string; requestId: string } | null>(null)
  const lock = useRef(false)
  const eventId = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('event') || ''
  const demo = import.meta.env.VITE_DREAMZ_RSVP_DEMO || (!import.meta.env.VITE_DREAMZ_RSVP_INTEGRATION && !eventId)
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (lock.current) return
    const clean = names.map(n => n.trim())
    if (clean.some(n => !n) || new Set(clean.map(n => n.toLowerCase())).size !== clean.length) { setError('Please enter a unique full name for each guest.'); return }
    lock.current = true
    setState('sending'); setError('')
    try {
      if (!demo) await sendPearlRsvp(attempt, clean, attendance, message, website, eventId)
      setState('sent')
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Unable to send your response. Please try again.')
      setState('idle')
    } finally { lock.current = false }
  }
  return <section className="pr-section pr-response" id="rsvp">
    <div className="pr-letter">
      <p className="pr-label">Response letter</p><h2>Kindly RSVP</h2><p>{config.intro}</p>
      {state === 'sent' ? <div role="status"><h3>Thank you, {names[0]}.</h3><p>{attendance === 'yes' ? config.confirmation.accepted : config.confirmation.declined}</p>{demo && <small>Demo response only. No RSVP was sent.</small>}</div> :
        <form onSubmit={submit} className="pr-form">
          <input name="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" hidden />
          <label>{config.attendanceLabel}<select value={attendance} onChange={e => setAttendance(e.target.value)}><option value="yes">Joyfully accept</option><option value="no">Regretfully decline</option></select></label>
          {config.allowPlusOne && attendance === 'yes' && <label>{config.seatsLabel}<select value={names.length} onChange={e => setNames(Array.from({ length: Number(e.target.value) }, (_, i) => names[i] || ''))}>{Array.from({length: Math.min(5, config.defaultReservedSeats)}, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></label>}
          {names.map((name, i) => <label key={i}>{names.length === 1 ? config.nameLabel : `Guest ${i + 1} full name`}<input required maxLength={160} autoComplete={i === 0 ? 'name' : 'off'} placeholder={config.namePlaceholder} value={name} onChange={e => setNames(names.map((n, j) => i === j ? e.target.value : n))} /></label>)}
          {config.allowGuestMessage && <label>{config.messageLabel}<textarea maxLength={2000} rows={4} placeholder={config.messagePlaceholder} value={message} onChange={e => setMessage(e.target.value)} /></label>}
          <p className="pr-policy"><strong>{config.policyTitle}</strong><br />{config.policyText}</p>
          {error && <p role="alert">{error}</p>}
          <button className="pr-button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : config.submitLabel}</button>
        </form>}
    </div>
  </section>
}

function InvitationContent() {
  const story = wedding.copy.story
  return <>
    <PearlEditorialHero date={dateFormat(wedding.identity.weddingDate, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} />
    <PearlCalendar />
    {story && <PearlLoveStory story={story} photo={wedding.gallery[1]} />}
    <PearlAlbum photos={wedding.gallery} />
    <PearlVenues schedule={wedding.schedule} />
    <PearlEntourage members={wedding.entourage ?? []} sponsorPairs={principalSponsorPairs} />
    <PearlAttire />
    <PearlGuestGuide />
    <ResponseLetter />
    <footer className="pr-closing" id="thank-you"><div className="pr-closing-photo">{wedding.gallery.at(-1)?.src && <img src={wedding.gallery.at(-1)?.src} alt={wedding.gallery.at(-1)?.alt || ''} loading="lazy" />}</div><Reveal><p className="pr-label">Thank you</p><h2>{wedding.copy.closingLine}</h2><p>{wedding.identity.coupleNames} · {wedding.opening.revealLine}</p><span className="pr-monogram">{wedding.identity.shortNames}</span><a className="pr-text-link" href="/designs">Back to DreamZ designs</a></Reveal></footer>
  </>
}

export default function PearlReverieModule() {
  const [stage, setStage] = useState<'verse' | 'envelope' | 'transition' | 'main'>('verse')
  const [leavingVerse, setLeavingVerse] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [pastHero, setPastHero] = useState(false)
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
useEffect(() => {
    if (stage !== 'main' || !('IntersectionObserver' in window)) return
    const hero = intro.current?.querySelector('.pr-cinematic')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [stage])
  useEffect(() => { const player = audio.current; return () => { player?.pause() } }, [])
  async function music() {
    if (!audio.current) return
    if (playing) { audio.current.pause(); setPlaying(false) }
    else { try { await audio.current.play(); setPlaying(true) } catch { setPlaying(false) } }
  }
  const verseWords = wedding.opening.verse.trim().split(/\s+/)
  const verseEnd = verseWords.pop()
  return <main ref={intro} className={`pearl-reverie pr-root${introActive ? ' pr-intro-active' : ''}${introActive && introNeedsScroll ? ' pr-intro-overflow' : ''}`}>
    {wedding.opening.musicSrc && <audio ref={audio} src={wedding.opening.musicSrc} loop preload="none" />}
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
    {(stage === 'envelope' || stage === 'transition') && <KeepsakeGate onReveal={reveal} onEnter={enter} />} 
    {(stage === 'transition' || stage === 'main') && <InvitationContent />}
    {stage === 'main' && pastHero && wedding.opening.musicSrc && <button className="pr-music" type="button" onClick={music} aria-label={playing ? 'Pause background music' : 'Play background music'} aria-pressed={playing}>
      <span className="pr-music-wave" aria-hidden="true"><i /><i /><i /></span>
      <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
      {playing ? 'Pause music' : 'Play music'}
      <span className="pr-music-wave" aria-hidden="true"><i /><i /><i /></span>
    </button>}
  </main>
}



