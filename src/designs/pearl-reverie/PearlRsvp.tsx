import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown, MessageSquare, Send, UserRound, UsersRound } from 'lucide-react'
import { DesignFontStylesheet } from '../../components/DesignFontStylesheet'
import { PearlMonogram } from './PearlMonogram'
import { sendPearlRsvp } from './rsvp'
import { pearlWedding as wedding } from './wedding'
import floral from './assets/rsvp/rsvp-floral-top-left.webp'
import silk from './assets/rsvp/rsvp-silk-top-right.webp'
import envelope from './assets/rsvp/rsvp-envelope-bottom.webp'
import seal from './assets/gate-gold-wax-seal.webp'
import './PearlRsvp.css'

const config = wedding.rsvp
const maxGuests = config.allowPlusOne ? Math.max(1, Math.min(5, config.defaultReservedSeats)) : 1
const options = [
  { value: 'yes', label: "Yes, I'll be there!" },
  { value: 'no', label: "Unfortunately, I can't." },
] as const

function GuestField({ children, reduced }: { children: ReactNode; reduced: boolean | null }) {
  const present = useIsPresent()
  return <motion.div inert={!present}
    initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
    exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}>
    <fieldset className="pr-reply-name-field" disabled={!present}>{children}</fieldset>
  </motion.div>
}

export function PearlRsvp({ opened }: { opened: boolean }) {
  const [attendance, setAttendance] = useState<'' | 'yes' | 'no'>('')
  const [guestCount, setGuestCount] = useState(1)
  const [names, setNames] = useState(() => Array<string>(maxGuests).fill(''))
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const [prompt, setPrompt] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const inlineLetter = useRef<HTMLDivElement>(null)
  const [inlineHeight, setInlineHeight] = useState(0)
  const attempt = useRef<{ fingerprint: string; requestId: string } | null>(null)
  const lock = useRef(false)
  const confirmation = useRef<HTMLHeadingElement>(null)
  const reduced = useReducedMotion()
  const eventId = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('event') || ''
  const demo = import.meta.env.VITE_DREAMZ_RSVP_DEMO || (!import.meta.env.VITE_DREAMZ_RSVP_INTEGRATION && !eventId)
  const activeCount = attendance === 'yes' ? guestCount : 1
  const sending = state === 'sending'
  const sent = state === 'sent'
  const hasDraft = Boolean(attendance || names.some(name => name.trim()) || message.trim())
  const deadline = config.deadline ? new Date(config.deadline).getTime() : Infinity

  useEffect(() => {
    if (!opened || sent || hasDraft) return
    const timer = window.setTimeout(() => {
      if (window.location.hash === '#rsvp' || Date.now() > deadline) return
      const section = dialog.current?.parentElement
      if (section?.contains(document.activeElement)) return
      setInlineHeight(inlineLetter.current?.offsetHeight ?? 0)
      setPrompt(true)
    }, 3200)
    return () => window.clearTimeout(timer)
  }, [opened, sent, hasDraft, deadline])

  useEffect(() => {
    if (!prompt || !dialog.current) return
    const popup = dialog.current
    const previousOverflow = document.body.style.overflow
    popup.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      popup.close()
      document.body.style.overflow = previousOverflow
    }
  }, [prompt])

  useEffect(() => {
    if (!prompt || !sent) return
    const timer = window.setTimeout(() => setPrompt(false), 3000)
    return () => window.clearTimeout(timer)
  }, [prompt, sent])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (lock.current || sent || !attendance) return
    const clean = names.slice(0, activeCount).map(name => name.trim())
    if (clean.some(name => !name) || new Set(clean.map(name => name.toLowerCase())).size !== clean.length) {
      setError('Please enter a unique full name for each guest.')
      return
    }

    lock.current = true
    setError('')
    setState('sending')
    try {
      if (!demo) await sendPearlRsvp(attempt, clean, attendance, message, website, eventId)
      setState('sent')
    } catch (failure) {
      setError(failure instanceof Error && failure.name !== 'AbortError'
        ? failure.message : 'Unable to send your response. Please try again.')
      setState('idle')
    } finally {
      lock.current = false
    }
  }

  const letter = <motion.div ref={prompt ? undefined : inlineLetter} className="pr-reply-envelope" data-sent={sent}
      initial={reduced || prompt ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .08 }} transition={{ duration: reduced ? 0 : .65 }}>
      <img className="pr-reply-art pr-reply-floral" src={floral} alt="" width="297" height="200" loading="lazy" />
      <img className="pr-reply-art pr-reply-silk" src={silk} alt="" width="287" height="177" loading="lazy" />
      <div className="pr-reply-paper">
        <header className="pr-reply-heading">
          <p className="pr-reply-eyebrow">RSVP</p>
          <div className="pr-reply-rule" aria-hidden="true"><i /></div>
          <h2 id="pr-reply-title">Kindly Respond</h2>
          <p>We would be honored by your presence at our wedding celebration.</p>
          {config.deadline && <p>Please reply by <time dateTime={config.deadline}>{new Date(config.deadline).toLocaleDateString('en-PH', { timeZone: 'Asia/Manila', dateStyle: 'long' })}</time>.</p>}
          <div className="pr-reply-rule" aria-hidden="true"><i /></div>
        </header>

        <AnimatePresence initial={false} mode="wait">
          {sent ? <motion.div className="pr-reply-confirmation" key="confirmation" role="status"
            initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : .5 }}
            onAnimationComplete={() => confirmation.current?.focus()}>
            <PearlMonogram />
            <h3 ref={confirmation} tabIndex={-1}>{attendance === 'yes' ? 'With Joy and Gratitude' : 'With Love and Understanding'}</h3>
            <div className="pr-reply-rule" aria-hidden="true"><i /></div>
            <p>Thank you, {names[0].trim()}.</p>
            <p>{attendance === 'yes'
              ? 'Thank you for confirming your attendance. We look forward to celebrating this special day with you!'
              : 'Thank you for letting us know. Your warm wishes mean so much to us.'}</p>
            <p>{attendance === 'yes' ? config.confirmation.accepted : config.confirmation.declined}</p>
            {demo && <small>Demo response only. No RSVP was sent.</small>}
          </motion.div> : <motion.form className="pr-reply-form" key="form" onSubmit={submit}
            aria-busy={sending} exit={reduced ? { opacity: 0 } : { opacity: 0, y: 34, clipPath: 'inset(0 0 12% 0)' }}
            transition={{ duration: reduced ? 0 : .45, ease: 'easeInOut' }}>
            <fieldset disabled={sending || sent} className="pr-reply-fields">
              <input name="website" value={website} onChange={event => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" hidden />
              <fieldset className="pr-reply-attendance">
                <legend>Will you be joining us?</legend>
                <div className="pr-reply-options">
                  {options.map(option => <label key={option.value} className="pr-reply-choice">
                    <input type="radio" name="attendance" value={option.value} checked={attendance === option.value}
                      onChange={() => { setAttendance(option.value); setError('') }} required />
                    <span className="pr-reply-check" aria-hidden="true"><Check size={13} /></span>
                    <span>{option.label}</span>
                  </label>)}
                </div>
              </fieldset>
              {config.allowPlusOne && attendance === 'yes' && <label className="pr-reply-count">
                <span><UsersRound aria-hidden="true" size={17} /> Number of Guests</span>
                <span className="pr-reply-select">
                  <select value={guestCount} onChange={event => { setGuestCount(Number(event.target.value)); setError('') }}>
                    {Array.from({ length: maxGuests }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" size={15} />
                </span>
              </label>}
              <div className="pr-reply-names">
                <AnimatePresence initial={false}>
                  {names.slice(0, activeCount).map((name, index) => <GuestField key={index} reduced={reduced}>
                    <label>{activeCount === 1 ? config.nameLabel : `Guest ${index + 1} full name`}
                      <span className="pr-reply-input"><UserRound aria-hidden="true" size={17} />
                        <input required maxLength={160} autoComplete={index === 0 ? 'name' : 'off'}
                          placeholder={config.namePlaceholder} value={name} onChange={event => {
                            setNames(current => current.map((value, i) => i === index ? event.target.value : value))
                            if (error) setError('')
                          }} />
                      </span>
                    </label>
                  </GuestField>)}
                </AnimatePresence>
              </div>
              {config.allowGuestMessage && <label className="pr-reply-message">Message for the Couple (Optional)
                <span className="pr-reply-input"><MessageSquare aria-hidden="true" size={17} />
                  <textarea maxLength={2000} rows={3} placeholder="Share your greetings or well wishes…" value={message}
                    onChange={event => setMessage(event.target.value)} />
                </span>
              </label>}
              <p className="pr-reply-policy"><strong>{config.policyTitle}</strong><br />{config.policyText}</p>
              <button className="pr-reply-submit" type="submit"><Send aria-hidden="true" size={17} />
                {sending ? 'Sending your response…' : 'Send RSVP'}
              </button>
            </fieldset>
            {sending && <span className="pr-reply-status" role="status">Sending your response…</span>}
            {error && <p className="pr-reply-error" role="alert">{error}</p>}
          </motion.form>}
        </AnimatePresence>
      </div>
      <div className="pr-reply-fold" aria-hidden="true">
        <img src={envelope} alt="" width="1024" height="215" loading="lazy" />
        <span className="pr-reply-seal"><img src={seal} alt="" width="360" height="360" loading="lazy" /><span>{wedding.identity.shortNames}</span></span>
      </div>
    </motion.div>

  return <section className="pr-royal-reply" id="rsvp" aria-label="RSVP">
    <DesignFontStylesheet design="pearl-rsvp" href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" />
    {prompt ? <div style={{ height: inlineHeight }} aria-hidden="true" /> : letter}
    <dialog ref={dialog} className="pr-reply-prompt" aria-labelledby="pr-reply-title"
      onCancel={event => { event.preventDefault(); setPrompt(false) }}>
      {prompt && <>
        <div className="pr-reply-prompt-bar">
          <button type="button" autoFocus onClick={() => setPrompt(false)}>{sent ? 'Close' : 'Reply later'} <span aria-hidden="true">×</span></button>
        </div>
        {letter}
      </>}
    </dialog>
  </section>
}
