import { sendRsvp } from './lib/rsvp';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, Gift, MapPin, Music2, Pause, Send } from 'lucide-react';
import { useWeddingExperience } from './contexts/WeddingExperienceContext';
import mobileAttire from './assets/mobile-attire.webp';
import desktopAttire from './assets/desktop-attire.webp';
import erMonogram from './assets/er-monogram.png';

const ease = [0.22, 1, 0.36, 1];
function Fade({ children, className = '', delay = 0 }) { const reduced = useReducedMotion(); return <motion.div className={className} initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: reduced ? .1 : .9, delay, ease }}>{children}</motion.div>; }
function Mark({ initials, className = '' }) { return <span className={`ti-mark ${className}`} role="img" aria-label={`${initials} wedding monogram`}><img src={erMonogram} alt="" aria-hidden="true" /></span>; }
function Label({ index, children }) { return <div className="ti-label"><span>{String(index).padStart(2, '0')}</span><p>{children}</p></div>; }

function SaveTheDate({ identity }) {
  const date = new Date(identity.weddingDate);
  const parts = {
    month: new Intl.DateTimeFormat('en-PH', { month: 'long', timeZone: 'Asia/Manila' }).format(date),
    day: new Intl.DateTimeFormat('en-PH', { day: '2-digit', timeZone: 'Asia/Manila' }).format(date),
    weekday: new Intl.DateTimeFormat('en-PH', { weekday: 'long', timeZone: 'Asia/Manila' }).format(date),
    year: new Intl.DateTimeFormat('en-PH', { year: 'numeric', timeZone: 'Asia/Manila' }).format(date),
  };
  const [firstName, secondName] = identity.coupleNames.split(/\s*&\s*/);
  return <section className="ti-save-date" aria-label={`Save the date for ${identity.coupleNames}`}><Fade className="ti-save-date-wrap"><Label index={1}>Save the date</Label><div className="ti-save-date-card"><div className="ti-save-date-content"><p className="ti-std-title">Save the date</p><div className="ti-std-rule"><i>❧</i></div><p className="ti-std-kicker">For the wedding of</p><h2><span>{firstName}</span><i>and</i><span>{secondName}</span></h2><span className="ti-std-ornament">❧</span><p className="ti-std-month">{parts.month}</p><div className="ti-std-date"><span>{parts.weekday}</span><strong>{parts.day}</strong><span>{parts.year}</span></div><p className="ti-std-follow">Formal invitation<br />to follow</p></div></div></Fade></section>;
}

function OpeningGate({ identity, opening, onEnter }) {
  const [leaving, setLeaving] = useState(false); const reduced = useReducedMotion();
  const enter = () => { setLeaving(true); window.setTimeout(onEnter, reduced ? 100 : 1000); };
  return <motion.main className="ti-gate" animate={leaving ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: reduced ? .1 : .9 }}><span className="ti-gate-edition">Private invitation · 2027</span><div className="ti-gate-center"><Mark initials={identity.shortNames} className="ti-mark--gate" /><p>{opening.familyLine}</p><h1>{identity.coupleNames}</h1><span>{opening.revealLine}</span><button type="button" onClick={enter}>Open invitation</button></div><blockquote>“{opening.verse}” <cite>{opening.citation}</cite></blockquote></motion.main>;
}

function Gallery({ gallery, names }) {
  const [active, setActive] = useState(0); const [open, setOpen] = useState(false); const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches); const [turning, setTurning] = useState(null); const reduced = useReducedMotion(); const touch = useRef(null);
  useEffect(() => { const query = window.matchMedia('(min-width: 1024px)'); const update = () => setWide(query.matches); update(); query.addEventListener('change', update); return () => query.removeEventListener('change', update); }, []);
  useEffect(() => { setTurning(null); setActive((page) => wide ? Math.floor(page / 2) * 2 : Math.min(page, gallery.length - 1)); }, [wide, gallery.length]);
  const last = wide ? Math.max(0, gallery.length - (gallery.length % 2 || 2)) : gallery.length - 1; const step = wide ? 2 : 1;
  const move = (by) => { if (turning) return; const target = Math.max(0, Math.min(last, active + by)); if (target === active) return; if (reduced) setActive(target); else setTurning({ direction: by > 0 ? 1 : -1, target }); };
  const atStart = active === 0; const atEnd = active >= last; const forward = turning?.direction === 1; const backward = turning?.direction === -1;
  const leftPage = wide ? gallery[turning ? (forward ? active : turning.target) : active] : null; const rightPage = wide ? gallery[turning ? (forward ? turning.target + 1 : active + 1) : active + 1] : gallery[turning ? (forward ? turning.target : active) : active];
  const turnFront = turning ? (wide ? gallery[forward ? active + 1 : active] : gallery[forward ? active : turning.target]) : null; const turnBack = turning ? (wide ? gallery[forward ? turning.target : turning.target + 1] : gallery[forward ? turning.target : active]) : null;
  const pageContents = (page, number) => page && <><span>{String(number + 1).padStart(2, '0')}</span><img src={page.src} alt={page.alt} /><figcaption>{page.caption}</figcaption></>;
  const finishTurn = () => { if (!turning) return; setActive(turning.target); setTurning(null); };
  const startSwipe = (e) => { if (!turning) touch.current = { x: e.clientX, y: e.clientY }; }; const endSwipe = (e) => { if (!open || turning || !touch.current) return; const dx = e.clientX - touch.current.x; const dy = e.clientY - touch.current.y; touch.current = null; if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.25) move(dx < 0 ? step : -step); };
  const turnFrom = !wide && backward ? -180 : 0; const turnTo = forward ? -180 : (wide ? 180 : 0);
  return <div className={`ti-book${open ? ' is-open' : ''}${turning ? ' is-turning' : ''}`} role="region" aria-roledescription="3D book-style invitation" aria-label={`${names}'s wedding album`} tabIndex={0} onKeyDown={(e) => { if (!open && (e.key === 'Enter' || e.key === ' ')) setOpen(true); if (open && e.key === 'ArrowLeft') move(-step); if (open && e.key === 'ArrowRight') move(step); }}>
    <div className="ti-book-scene" onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { touch.current = null; }}>
      <div className="ti-book-pages">
        {leftPage && <figure className="ti-book-page ti-book-page--left">{pageContents(leftPage, turning && backward ? turning.target : active)}</figure>}
        {rightPage ? <figure className="ti-book-page ti-book-page--right">{pageContents(rightPage, wide ? (turning ? (forward ? turning.target + 1 : active + 1) : active + 1) : (turning && forward ? turning.target : active))}</figure> : <div className="ti-book-page ti-book-page--right ti-book-page--blank" aria-hidden="true" />}
        {turning && <motion.div className={`ti-book-turning-page ${wide && backward ? 'is-left' : 'is-right'}`} initial={{ rotateY: turnFrom, boxShadow: '0 0 0 rgba(55,43,29,0)' }} animate={{ rotateY: turnTo, boxShadow: ['0 0 0 rgba(55,43,29,0)', '0 22px 42px rgba(55,43,29,.2)', '0 2px 8px rgba(55,43,29,.05)'] }} transition={{ duration: 1.18, ease, boxShadow: { times: [0, .52, 1] } }} onAnimationComplete={finishTurn}><div className="ti-book-face ti-book-face--front">{pageContents(turnFront, wide ? (forward ? active + 1 : active) : (forward ? active : turning.target))}</div><div className="ti-book-face ti-book-face--back">{pageContents(turnBack, wide ? (forward ? turning.target : turning.target + 1) : (forward ? turning.target : active))}</div></motion.div>}
      </div>
      <motion.button type="button" className="ti-book-cover" onClick={() => setOpen(true)} aria-label="Open wedding album" aria-hidden={open} tabIndex={open ? -1 : 0} animate={{ rotateY: open ? -168 : 0 }} transition={{ duration: reduced ? .1 : 1.35, ease }}><Mark initials={names.replace(/^[^A-Z]*([A-Z]).*&\s*([A-Z]).*$/, '$1 & $2')} /><strong>Our photographs</strong><span>A collection of moments before forever</span><i>Open album</i></motion.button>
    </div>
    <div className="ti-book-controls" aria-hidden={!open}><button type="button" onClick={() => move(-step)} disabled={!open || atStart || turning} aria-label={wide ? 'Previous invitation spread' : 'Previous invitation page'}><ArrowLeft /> Previous</button><span>{wide ? (gallery[active + 1] ? `${String(active + 1).padStart(2, '0')}—${String(active + 2).padStart(2, '0')}` : String(active + 1).padStart(2, '0')) : String(active + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span><button type="button" onClick={() => move(step)} disabled={!open || atEnd || turning} aria-label={wide ? 'Next invitation spread' : 'Next invitation page'}>Next <ArrowRight /></button></div>
  </div>;
}

export default function App() {
  const experience = useWeddingExperience(); const { identity, opening, assets, copy, schedule, gallery, entourage = [], gifts = [], faqs = [], branding, rsvp } = experience; const [firstName, secondName] = identity.coupleNames.split(/\s*&\s*/); const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false); const [music, setMusic] = useState(false); const [openFaq, setOpenFaq] = useState(null); const [submitted, setSubmitted] = useState(false); const [demoSubmission, setDemoSubmission] = useState(false); const [submitting, setSubmitting] = useState(false); const [rsvpError, setRsvpError] = useState('');
  const attendanceOptions = rsvp.questions.find((q) => q.id === 'attendance')?.options || []; const seatOptions = rsvp.questions.find((q) => q.id === 'guest-count')?.options || []; const [form, setForm] = useState({ name: '', attendance: attendanceOptions[0]?.value || 'yes', guests: seatOptions[0]?.value || String(rsvp.defaultReservedSeats), message: '' }); const [remaining, setRemaining] = useState(() => Math.max(0, new Date(identity.weddingDate).getTime() - Date.now())); const audioRef = useRef(null);
  const rsvpAttempt = useRef(null);
  const rsvpPending = useRef(false);
  useEffect(() => { const audio = new Audio(); audio.loop = true; audio.preload = 'none'; audio.src = opening.musicSrc || '/shared/invitations/music-6050121ce9df9e7d0b182cb2.mp3'; audio.volume = .32; audioRef.current = audio; return () => { audio.pause(); audioRef.current = null; }; }, [opening.musicSrc]);
  useEffect(() => { const timer = window.setInterval(() => setRemaining(Math.max(0, new Date(identity.weddingDate).getTime() - Date.now())), 1000); return () => window.clearInterval(timer); }, [identity.weddingDate]);
  const countdown = useMemo(() => { const s = Math.floor(remaining / 1000); return [['Days', Math.floor(s / 86400)], ['Hours', Math.floor((s % 86400) / 3600)], ['Minutes', Math.floor((s % 3600) / 60)], ['Seconds', s % 60]]; }, [remaining]);
  const weddingDate = new Intl.DateTimeFormat('en-PH', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Manila' }).format(new Date(identity.weddingDate));
  const enter = () => { setEntered(true); audioRef.current?.play().then(() => setMusic(true)).catch(() => setMusic(false)); }; const toggleMusic = () => { if (!audioRef.current) return; if (music) audioRef.current.pause(); else audioRef.current.play().catch(() => {}); setMusic(!music); };
  const submitRsvp = async (event) => {
    event.preventDefault();
    if (rsvpPending.current || !form.name.trim()) return;
    const eventId = new URLSearchParams(window.location.search).get('event') || '';
    const demoMode = import.meta.env.VITE_DREAMZ_RSVP_DEMO || (!import.meta.env.VITE_DREAMZ_RSVP_INTEGRATION && !eventId);
    if (demoMode) { setDemoSubmission(true); setSubmitted(true); return; }
    const website = String(new FormData(event.currentTarget).get('website') ?? '');
    rsvpPending.current = true;
    setRsvpError('');
    setSubmitting(true);
    try {
      await sendRsvp(rsvpAttempt, form, website, 'burgundy-romance', eventId);
      setSubmitted(true);
    } catch (error) {
      setRsvpError(error.message || 'We could not save your response. Please try again.');
    } finally {
      rsvpPending.current = false;
      setSubmitting(false);
    }
  };
  if (!entered) return <OpeningGate identity={identity} opening={opening} onEnter={enter} />;
  return <div className="ti-shell"><header className="ti-nav"><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}><Mark initials={identity.shortNames} /></button><nav aria-label="Invitation navigation"><a href="#details">Details</a><a href="#story">Story</a><a href="#gallery">Gallery</a><a href="#rsvp">RSVP</a></nav><button type="button" onClick={toggleMusic} aria-label={music ? 'Pause music' : 'Play music'}>{music ? <Pause /> : <Music2 />}</button></header><main>
    <section className="ti-intro"><motion.img className="ti-intro-botanical" src={assets.florals.corner} alt="" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: .8 }} transition={{ duration: reduced ? .1 : 1.6, delay: .2 }} /><motion.div className="ti-intro-date" initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? .1 : .8, delay: .35 }}><span>{new Intl.DateTimeFormat('en-PH', { weekday: 'long', timeZone: 'Asia/Manila' }).format(new Date(identity.weddingDate))}</span><strong>{new Intl.DateTimeFormat('en-PH', { day: '2-digit', timeZone: 'Asia/Manila' }).format(new Date(identity.weddingDate))}</strong><i><b>—</b>❧<b>—</b></i><span>{new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric', timeZone: 'Asia/Manila' }).format(new Date(identity.weddingDate))}</span></motion.div><motion.div className="ti-intro-names" initial={{ opacity: 0, y: reduced ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? .1 : 1, delay: .65 }}><p>{copy.coverKicker}</p><h1><span>{firstName}</span><i>and</i><span>{secondName}</span></h1><div><span>{schedule.ceremony.timeLabel}</span><span>{schedule.ceremony.venue}</span></div></motion.div><motion.button type="button" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? .1 : .8, delay: 1.15 }} onClick={() => document.querySelector('#portrait')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}>Scroll to begin <ArrowDown /></motion.button></section>
    <SaveTheDate identity={identity} />
    <section className="ti-portrait" id="portrait"><Fade className="ti-portrait-image"><img src={assets.hero} alt={`${firstName} and ${secondName} together`} /><span>Before forever · 2027</span></Fade><Fade className="ti-portrait-note" delay={.12}><Label index={2}>The invitation</Label><blockquote>“{copy.promise?.text || opening.verse}”</blockquote><p>{firstName} and {secondName} joyfully invite you to share in a day shaped by love, faith, and family.</p></Fade></section>
    <section className="ti-details" id="details"><Label index={3}>Wedding day</Label><header><p>When &amp; where</p><h2>The celebration</h2></header><div className="ti-events">{[schedule.ceremony, schedule.reception].map((event, i) => <Fade className="ti-event" key={event.title} delay={i * .1}><span>0{i + 1}</span><div><p>{event.title}</p><h3>{event.venue}</h3><ul><li><Clock3 />{event.timeLabel}</li><li><MapPin />{event.address}</li></ul>{event.mapUrl && <a href={event.mapUrl} target="_blank" rel="noreferrer">Open in maps <ArrowRight /></a>}</div></Fade>)}</div><motion.div className="ti-countdown" initial={{ opacity: 0, y: reduced ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .55 }} transition={{ duration: reduced ? .1 : .8, ease: 'easeOut' }}><div className="ti-countdown-ornament" aria-hidden="true"><span /><b>✦</b><span /></div><h2><span>Until we say</span><em>‘I do’</em></h2><div className="ti-countdown-divider" aria-hidden="true"><span /><b>♥</b><span /></div><div className="ti-countdown-units" aria-label="Time remaining until the wedding">{countdown.map(([label, value]) => <span className="ti-countdown-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><i>{label}</i></span>)}</div></motion.div></section>
    {copy.story && <section className="ti-story" id="story"><Fade className="ti-story-copy"><Label index={3}>{copy.story.eyebrow}</Label><p>{copy.story.kicker}</p><h2>{copy.story.heading}</h2><div>{copy.story.text}</div></Fade><Fade className="ti-story-image" delay={.12}><img src={assets.storyPortrait} alt={copy.story.photoAlt || `${firstName} and ${secondName}`} /></Fade><Fade className="ti-story-quote"><blockquote>“{copy.story.quote}”</blockquote><Mark initials={identity.shortNames} /></Fade></section>}
    {gallery.length > 0 && <section className="ti-gallery-section" id="gallery"><header><Label index={4}>Photographs</Label><h2>Moments<br />before forever</h2><p>{copy.gallery.intro}</p></header><Gallery gallery={gallery} names={identity.coupleNames} /></section>}
    <section className="ti-party-attire">{entourage.length > 0 && <div className="ti-party"><Label index={5}>Our people</Label><h2>Standing beside us</h2><div>{entourage.map((person) => <p key={person.id}><span>{person.role}</span><strong>{person.name}</strong></p>)}</div></div>}<div className="ti-attire-card"><picture><source media="(max-width: 760px)" srcSet={mobileAttire} /><img src={desktopAttire} alt="Classic and refined wedding attire guide in timeless neutral shades" loading="lazy" /></picture><div className="ti-sr-only"><h2>{schedule.dressCode.name}</h2><p>{schedule.dressCode.description}</p><span>{copy.attireNote}</span></div></div></section>
    <section className="ti-rsvp" id="rsvp"><div className="ti-rsvp-heading"><Label index={7}>Your reply</Label><h2>Will you<br />join us?</h2><p>{rsvp.intro}</p><span>{rsvp.policyText}</span></div><div className="ti-rsvp-form"><AnimatePresence mode="wait">{!submitted ? <motion.form key="form" onSubmit={submitRsvp} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><input type="text" name="website" tabIndex={-1} autoComplete="off" hidden /><label><span>{rsvp.nameLabel}</span><input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={rsvp.namePlaceholder} /></label><div><label><span>{rsvp.attendanceLabel}</span><select value={form.attendance} onChange={(e) => setForm({ ...form, attendance: e.target.value })}>{attendanceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label><label><span>{rsvp.seatsLabel}</span><select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>{seatOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label></div>{rsvp.allowGuestMessage && <label><span>{rsvp.messageLabel}</span><textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={rsvp.messagePlaceholder} /></label>}{rsvpError && <p role="alert">{rsvpError}</p>}<button type="submit" disabled={submitting}>{submitting ? 'Sending…' : <>{rsvp.submitLabel}<Send /></>}</button></motion.form> : <motion.div className="ti-thanks" key="thanks" role="status" aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><Check /><h3>Thank you, {form.name}.</h3><p>{form.attendance === 'yes' ? rsvp.confirmation.accepted : rsvp.confirmation.declined}</p>{demoSubmission && <small>Demo response only. No RSVP was sent.</small>}</motion.div>}</AnimatePresence></div></section>
    <section className="ti-notes">{gifts[0] && <Fade className="ti-gift"><Gift /><p>{gifts[0].title}</p><span>{gifts[0].description}</span><small>{gifts[0].details}</small></Fade>}<div className="ti-faqs">{faqs.map((faq, index) => <article key={faq.id}><button type="button" onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)} aria-expanded={openFaq === faq.id}><span>{String(index + 1).padStart(2, '0')}</span>{faq.question}<ChevronDown /></button><AnimatePresence>{openFaq === faq.id && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{faq.answer}</motion.p>}</AnimatePresence></article>)}</div></section>
    <footer className="ti-footer"><Mark initials={identity.shortNames} /><p>{copy.closingLine}</p><h2>{firstName} <i>&amp;</i> {secondName}</h2><span>{weddingDate}</span><small>{branding.signature}</small></footer>
  </main></div>;
}
