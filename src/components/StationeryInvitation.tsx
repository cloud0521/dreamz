import { useEffect, useRef, useState, type ComponentType, type FormEvent } from 'react'
import { ArrowDown, ArrowLeft, Music2, Pause, Play } from 'lucide-react'
import { sendRsvp } from '../lib/stationery-rsvp'
import './stationery-invitation.css'

type OpeningReadiness = {
  visible: boolean
  heroReady: boolean
  onReady: () => void
}

export type StationeryOpening = OpeningReadiness & {
  date: string
  dateLabel: string
  opened: boolean
  onBegin: () => void
  onOpened: () => void
}

type StationeryProps = {
  slug: string
  names: [string, string]
  date: string
  dateLabel: string
  venue: string
  address: string
  playMusicOnOpen?: boolean
  Hero?: ComponentType<{ date: string; dateLabel: string }>
  opening?: OpeningReadiness & { Component: ComponentType<StationeryOpening> }
}

function useCountdown(date: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const seconds = Math.max(0, Math.floor((new Date(date).getTime() - now) / 1000))
  return [
    ['Days', Math.floor(seconds / 86400)],
    ['Hours', Math.floor(seconds / 3600) % 24],
    ['Minutes', Math.floor(seconds / 60) % 60],
    ['Seconds', seconds % 60],
  ] as const
}

export default function StationeryInvitation({ slug, names, date, dateLabel, venue, address, playMusicOnOpen = false, Hero, opening }: StationeryProps) {
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [form, setForm] = useState({ name: '', attendance: 'yes', guests: '1', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const audio = useRef<HTMLAudioElement>(null)
  const attempt = useRef<{ fingerprint: string; requestId: string } | null>(null)
  const countdown = useCountdown(date)
  const art = `/design-assets/${slug}/botanical.jpg`
  const eventId = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('event') || ''
  const demo = import.meta.env.VITE_DREAMZ_RSVP_DEMO || (!import.meta.env.VITE_DREAMZ_RSVP_INTEGRATION && !eventId)

  useEffect(() => {
    const player = audio.current
    return () => { player?.pause() }
  }, [])

  async function toggleMusic() {
    const player = audio.current
    if (!player) return
    if (!player.paused) {
      player.pause()
      return
    }
    try {
      await player.play()
    } catch {
      setPlaying(!player.paused)
    }
  }

  function beginOpening() {
    if (playMusicOnOpen) void toggleMusic()
  }

  function finishOpening() {
    setOpened(true)
    window.scrollTo({ top: 0, behavior: opening ? 'instant' : 'auto' })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    setError('')
    setStatus('sending')
    try {
      if (!demo) await sendRsvp(attempt, form, '', slug, eventId)
      setStatus('sent')
      attempt.current = null
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Unable to send your response. Please try again.')
      setStatus('idle')
    }
  }

  return (
    <main className="stationery-invite" style={{ '--stationery-art': `url("${art}")` } as React.CSSProperties}>
      <audio ref={audio} loop preload="none" src="/shared/invitations/music-6050121ce9df9e7d0b182cb2.mp3" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {opening && <opening.Component
        date={date}
        dateLabel={dateLabel}
        opened={opened}
        visible={opening.visible}
        heroReady={opening.heroReady}
        onReady={opening.onReady}
        onBegin={beginOpening}
        onOpened={finishOpening}
      />}
      {!opened && !opening && (
        <section className="stationery-cover" aria-label="Invitation opening">
          <div className="stationery-cover-content">
            <span className="stationery-kicker">Together with their families</span>
            <p className="stationery-names"><em>{names[0]}</em><span>&amp;</span><em>{names[1]}</em></p>
            <p className="stationery-date">{dateLabel}</p>
            <button type="button" className="stationery-button" onClick={() => {
              beginOpening()
              finishOpening()
            }}>Open the invitation <ArrowDown size={17} /></button>
          </div>
        </section>
      )}
      {opened && (
        <>
          {Hero ? <Hero date={date} dateLabel={dateLabel} /> : <section className="stationery-intro">
            <div className="stationery-cover-content">
              <span className="stationery-kicker">The wedding of</span>
              <h1 className="stationery-names"><em>{names[0]}</em><span>&amp;</span><em>{names[1]}</em></h1>
              <p className="stationery-date">{dateLabel}</p>
              <a className="stationery-button" href="#wedding-day">Wedding details <ArrowDown size={17} /></a>
            </div>
          </section>}
          <section className="stationery-section" id="wedding-day">
            <span className="stationery-kicker">Save the date</span>
            <h2>The wedding day</h2>
            <p>{dateLabel}</p>
            <h3>{venue}</h3>
            <p>{address}</p>
            <a className="stationery-text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue + ', ' + address)}`} target="_blank" rel="noreferrer">View on Google Maps ↗</a>
          </section>
          <section className="stationery-section stationery-countdown">
            <span className="stationery-kicker">The countdown</span>
            <h2>Until we say “I do”</h2>
            <div className="stationery-units">
              {countdown.map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}
            </div>
          </section>
          <section className="stationery-section" id="rsvp">
            <span className="stationery-kicker">Your reply</span>
            <h2>Kindly RSVP</h2>
            {status === 'sent' ? (
              <div role="status"><p>Thank you, {form.name}.</p>{demo && <small>Demo response only. No RSVP was sent.</small>}</div>
            ) : (
              <form className="stationery-form" onSubmit={submit}>
                <label>Full name<input required maxLength={160} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Attendance<select value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })}><option value="yes">Joyfully attending</option><option value="no">Regretfully declining</option></select></label>
                <label>Message<textarea maxLength={2000} rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
                {error && <p role="alert">{error}</p>}
                <button className="stationery-button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send RSVP'}</button>
              </form>
            )}
          </section>
          <footer className="stationery-footer">
            <p>{names[0]} &amp; {names[1]}</p>
            <a href="/designs"><ArrowLeft size={16} /> Back to DreamZ designs</a>
          </footer>
        </>
      )}
      {opened && <button className="stationery-music" type="button" onClick={toggleMusic} aria-label={playing ? 'Pause background music' : 'Play background music'} aria-pressed={playing}>{playing ? <Pause size={18} /> : <Music2 size={18} />}<span>{playing ? 'Pause music' : 'Music'}</span>{!playing && <Play size={12} />}</button>}
    </main>
  )
}

