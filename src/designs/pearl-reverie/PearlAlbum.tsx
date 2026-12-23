import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import type { GalleryItem } from '../timeless-ivory/src/types/wedding'
import binding from './assets/album/album-binder-ring.webp'
import pearls from './assets/album/album-pearl-strand.webp'
import divider from './assets/album/album-heart-divider.webp'
import silkTop from './assets/album/album-silk-top-right.webp'
import silkBottom from './assets/album/album-silk-bottom-left.webp'
import floralTop from './assets/album/album-floral-top-left.webp'
import floralBottom from './assets/album/album-floral-bottom-right.webp'
import './PearlAlbum.css'

const photoSizes = '(min-width: 960px) min(55vw, 650px), 90vw'
const decorations = [
  { src: floralTop, name: 'floral-top' },
  { src: silkTop, name: 'silk-top' },
  { src: silkBottom, name: 'silk-bottom' },
]

function preparePhoto(photo: GalleryItem) {
  const image = new Image()
  image.sizes = photoSizes
  if (photo.srcSet) image.srcset = photo.srcSet
  image.src = photo.src
  return image.decode()
}

export function PearlAlbum({ photos }: { photos: GalleryItem[] }) {
  const [selected, setSelected] = useState(0)
  const [shown, setShown] = useState(0)
  const [failed, setFailed] = useState(false)
  const strip = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const touch = useRef<{x: number; y: number} | null>(null)
  const reduced = useReducedMotion()
  const nearby = useInView(page, { margin: '150px' })
  const photo = photos[shown]

  useEffect(() => {
    const next = photos[selected]
    if (!next || selected === shown) return
    let current = true
    void preparePhoto(next).then(() => {
      if (current) {
        setShown(selected)
        setFailed(false)
      }
    }, () => {
      if (current) {
        setSelected(shown)
        setFailed(true)
      }
    })
    return () => { current = false }
  }, [photos, selected, shown])

  useEffect(() => {
    if (!nearby || photos.length < 2) return
    for (const difference of [-1, 1]) {
      const adjacent = photos[(shown + difference + photos.length) % photos.length]
      void preparePhoto(adjacent).catch(() => {})
    }
  }, [nearby, photos, shown])

  useEffect(() => {
    const track = strip.current
    const button = track?.children[shown] as HTMLButtonElement | undefined
    if (!track || !button) return
    track.scrollTo({
      left: button.offsetLeft + (button.offsetWidth - track.clientWidth) / 2,
      behavior: reduced ? 'instant' : 'smooth',
    })
  }, [reduced, shown])

  if (!photo) return null

  function choose(index: number) {
    setFailed(false)
    setSelected(index)
  }

  function move(delta: number) {
    setFailed(false)
    setSelected(index => (index + delta + photos.length) % photos.length)
  }

  return <section className="pr-album" id="gallery" aria-labelledby="pr-album-title">
    {decorations.map(({ src, name }) => <img key={name} className={`pr-album-art pr-album-${name}`} src={src} alt="" loading="lazy" />)}
    <motion.div className="pr-album-book" ref={page}
      initial={reduced ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .12 }} transition={{ duration: reduced ? 0 : .7, ease: 'easeOut' }}>
      <div className="pr-album-binding" aria-hidden="true">
        {[0, 1, 2, 3].map(ring => <img key={ring} src={binding} alt="" width="190" height="92" loading="lazy" />)}
      </div>
      <header className="pr-album-heading">
        <span className="pr-album-camera" aria-hidden="true"><Camera size={30} strokeWidth={1.25} /><Heart size={8} strokeWidth={2} /></span>
        <h2 id="pr-album-title"><em>Captured</em> Moments</h2>
        <img src={divider} alt="" width="560" height="75" loading="lazy" />
        <p>A glimpse of the moments that made our story even more special.</p>
      </header>
      <div className="pr-album-gallery" aria-label="Wedding photographs"
        onKeyDown={event => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }}>
        <div className="pr-album-print" tabIndex={0} role="group" aria-label="Wedding photo. Swipe or use the left and right arrow keys to browse."
          onTouchStart={event => {
            const point = event.touches[0]
            touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
          }}
          onTouchCancel={() => { touch.current = null }}
          onTouchEnd={event => {
            const start = touch.current
            touch.current = null
            if (!start) return
            const point = event.changedTouches[0]
            const dx = point.clientX - start.x
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.25) move(dx < 0 ? 1 : -1)
          }}>
          <div className="pr-album-photo">
            <AnimatePresence initial={false}>
              <motion.img key={photo.id} src={photo.src} srcSet={photo.srcSet} sizes={photoSizes}
                alt={photo.alt} loading="lazy" decoding="async"
                style={{ objectPosition: photo.objectPosition || photo.focalPoint || 'center' }}
                initial={reduced ? false : { opacity: 0, x: 9, rotate: 1.2 }}
                animate={{ opacity: 1, x: 0, rotate: 0, zIndex: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, x: -7, transition: { delay: .12, duration: .36 } }}
                transition={{ duration: reduced ? 0 : .45, ease: [.22, .61, .36, 1] }} />
            </AnimatePresence>
          </div>
          <img className="pr-album-pearls" src={pearls} alt="" loading="lazy" />
          <img className="pr-album-floral-bottom" src={floralBottom} alt="" loading="lazy" />
        </div>
        <div className="pr-album-navigation">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photo" disabled={photos.length < 2}><ChevronLeft size={18} /></button>
          <div className="pr-album-thumbnails" ref={strip}>
            {photos.map((item, index) => <button key={item.id} type="button" onClick={() => choose(index)}
              aria-pressed={shown === index} aria-label={`Show photo ${index + 1}: ${item.caption || item.alt}`}>
              <img src={item.src} srcSet={item.srcSet} sizes="100px" alt="" loading="lazy" decoding="async" />
            </button>)}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next photo" disabled={photos.length < 2}><ChevronRight size={18} /></button>
        </div>
        <p className="pr-album-caption" role="status">{failed ? 'This photograph could not load. Choose another photo.' : <>{photo.caption && <span>{photo.caption}</span>}{shown + 1} / {photos.length}</>}</p>
      </div>
    </motion.div>
  </section>
}
