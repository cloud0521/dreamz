import { useEffect, useRef, useState, type RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Music2, Pause, Play } from 'lucide-react'
import './PearlNavigator.css'

const pageNumber = (page: number) => String(page).padStart(2, '0')

export function PearlNavigator({ root, playing, hasMusic, onToggleMusic }: {
  root: RefObject<HTMLElement | null>
  playing: boolean
  hasMusic: boolean
  onToggleMusic: () => void
}) {
  const reduced = useReducedMotion()
  const sections = useRef<HTMLElement[]>([])
  const pending = useRef<number | null>(null)
  const unlock = useRef<number>(0)
  const updatePage = useRef<() => void>(() => {})
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    const invitation = root.current
    if (!invitation) return
    sections.current = Array.from(invitation.querySelectorAll<HTMLElement>(':scope > section[id], :scope > footer[id]'))
    setTotal(sections.current.length)
    let frame = 0
    let focusFrame = 0

    function measure() {
      frame = 0
      if (pending.current !== null) return
      const readingLine = Math.min(window.innerHeight * .28, 160)
      let current = 0
      for (const [index, section] of sections.current.entries()) {
        if (section.getBoundingClientRect().top > readingLine) break
        current = index
      }
      const scroller = document.scrollingElement
      const atEnd = scroller
        && scroller.scrollHeight > scroller.clientHeight
        && scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= 2
      setPage(atEnd ? sections.current.length - 1 : current)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    function release() {
      if (pending.current === null) return
      pending.current = null
      window.clearTimeout(unlock.current)
      schedule()
    }
    updatePage.current = schedule

    function updateEditing() {
      cancelAnimationFrame(focusFrame)
      focusFrame = requestAnimationFrame(() => {
        setEditing(Boolean(document.activeElement?.matches('#rsvp :is(input:not([type]), input[type="text"], textarea, select)')))
      })
    }

    function followHash() {
      const destination = sections.current.find(section => '#' + section.id === window.location.hash)
      if (destination) {
        release()
        destination.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
      schedule()
    }

    followHash()
    updateEditing()
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule)
    resize?.observe(invitation)
    const html = document.documentElement
    const previousPadding = html.style.scrollPaddingBottom
    html.style.scrollPaddingBottom = 'calc(84px + env(safe-area-inset-bottom, 0px))'
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('scrollend', release)
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchstart', release, { passive: true })
    window.addEventListener('hashchange', followHash)
    document.addEventListener('focusin', updateEditing)
    document.addEventListener('focusout', updateEditing)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(focusFrame)
      window.clearTimeout(unlock.current)
      pending.current = null
      resize?.disconnect()
      html.style.scrollPaddingBottom = previousPadding
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scrollend', release)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
      window.removeEventListener('hashchange', followHash)
      document.removeEventListener('focusin', updateEditing)
      document.removeEventListener('focusout', updateEditing)
    }
  }, [root])

  function navigate(delta: number) {
    if (pending.current !== null) return
    const next = page + delta
    const destination = sections.current[next]
    if (!destination) return
    setPage(next)
    if (!reduced) {
      pending.current = next
      unlock.current = window.setTimeout(() => {
        pending.current = null
        updatePage.current()
      }, 950)
    }
    destination.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' })
  }

  if (!total) return null

  return <div className="pr-nav-dock" data-editing={editing}>
    <motion.nav className="pr-nav-pill" aria-label="Invitation pages and music"
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .7, ease: 'easeOut' }}>
      <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => navigate(-1)}><ChevronLeft aria-hidden="true" size={19} /></button>
      <span className="pr-nav-counter" aria-live="polite" aria-atomic="true">
        <motion.span key={page} initial={reduced ? false : { opacity: .48 }} animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : .23 }}>{pageNumber(page + 1)} <span aria-hidden="true">/</span><span className="pr-nav-sr-only"> of </span> {pageNumber(total)}</motion.span>
      </span>
      <button type="button" aria-label="Next page" disabled={page >= total - 1} onClick={() => navigate(1)}><ChevronRight aria-hidden="true" size={19} /></button>
      {hasMusic && <>
        <span className="pr-nav-rule" aria-hidden="true" />
        <Music2 className="pr-nav-note" size={15} aria-hidden="true" />
        <button className="pr-nav-music" type="button" aria-label={playing ? 'Pause music' : 'Play music'}
          data-playing={playing} onClick={onToggleMusic}>
          <motion.span key={String(playing)} initial={reduced ? false : { opacity: .55 }} animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : .22 }}>{playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}</motion.span>
        </button>
        <span className="pr-nav-equalizer" data-playing={playing} aria-hidden="true"><i /><i /><i /><i /></span>
      </>}
    </motion.nav>
  </div>
}
