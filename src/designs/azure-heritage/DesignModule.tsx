import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import StationeryInvitation from '../../components/StationeryInvitation'
import { AzureHero, AzureHeroPreload } from './AzureHero'
import { AzureOpening } from './AzureOpening'
import { AzureVerse } from './AzureVerse'
import './theme.css'

const READING_MS = 3500
const DESIGN_SLUG = 'azure-heritage'

export default function AzureHeritageModule() {
  const reducedMotion = useReducedMotion()
  const [entranceComplete, setEntranceComplete] = useState(false)
  const [envelopeReady, setEnvelopeReady] = useState(false)
  const [continueRequested, setContinueRequested] = useState(false)
  const [introFinished, setIntroFinished] = useState(false)
  const [heroReady, setHeroReady] = useState(false)
  const envelope = useRef<HTMLDivElement>(null)
  const verse = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const showVerse = !continueRequested || !envelopeReady

  const continueToEnvelope = useCallback(() => {
    moveFocus.current = document.activeElement === verse.current
    setContinueRequested(true)
  }, [])

  const markEnvelopeReady = useCallback(() => setEnvelopeReady(true), [])
  const markHeroReady = useCallback(() => setHeroReady(true), [])

  useEffect(() => {
    if (!entranceComplete || continueRequested) return
    const timer = window.setTimeout(continueToEnvelope, READING_MS)
    return () => window.clearTimeout(timer)
  }, [entranceComplete, continueRequested, continueToEnvelope])

  useEffect(() => {
    if (introFinished && moveFocus.current && document.activeElement === document.body) {
      envelope.current?.querySelector('button')?.focus({ preventScroll: true })
    }
  }, [introFinished])

  return (
    <div className={`azure-heritage-theme${introFinished ? '' : ' azure-verse-active'}`}>
      {!showVerse && <AzureHeroPreload onReady={markHeroReady} />}
      <div ref={envelope} inert={!introFinished}>
        <StationeryInvitation
          slug={DESIGN_SLUG}
          names={['Amara', 'Julian']}
          date="2027-10-16T15:00:00+08:00"
          dateLabel="October 16, 2027"
          venue="San Sebastian Basilica"
          address="Quiapo, Manila, Philippines"
          playMusicOnOpen
          Hero={AzureHero}
          opening={{ Component: AzureOpening, visible: !showVerse, heroReady, onReady: markEnvelopeReady }}
        />
      </div>
      <AnimatePresence onExitComplete={() => setIntroFinished(true)}>
        {showVerse && (
          <AzureVerse
            key="verse"
            reducedMotion={reducedMotion}
            continueButton={verse}
            onContinue={continueToEnvelope}
            onRevealed={() => setEntranceComplete(true)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
