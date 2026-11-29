import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import type { DesignGalleryImage, InvitationDesign } from '../types/design'

type DesignProductGalleryProps = { design: InvitationDesign }

function DesignProductGallery({ design }: DesignProductGalleryProps) {
  const images: DesignGalleryImage[] = design.galleryImages
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openZoom = (index: number) => {
    setZoomedIndex(index)
    requestAnimationFrame(() => dialogRef.current?.showModal())
  }

  const closeZoom = () => dialogRef.current?.close()

  const selectImage = (index: number) => {
    setActiveIndex(index)
    const slide = carouselRef.current?.children[index] as HTMLElement | undefined
    slide?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }

  const updateActiveImage = () => {
    const carousel = carouselRef.current
    if (!carousel || !carousel.clientWidth) return
    const carouselCenter = carousel.getBoundingClientRect().left + carousel.clientWidth / 2
    let closestIndex = 0
    let closestDistance = Number.POSITIVE_INFINITY

    Array.from(carousel.children).forEach((slide, index) => {
      const bounds = slide.getBoundingClientRect()
      const distance = Math.abs(bounds.left + bounds.width / 2 - carouselCenter)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  const renderPreview = (image: DesignGalleryImage, index: number, className = '') => (
    <button
      key={image.src}
      className={`product-gallery-preview ${className}`.trim()}
      type="button"
      onClick={() => openZoom(index)}
      aria-label={`Enlarge ${image.label.toLowerCase()} preview`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        fetchPriority={index === 0 ? 'high' : 'auto'}
        loading={index === 0 ? 'eager' : 'lazy'}
        decoding="async"
      />
      <span>{image.label}</span>
    </button>
  )

  return (
    <div className="product-gallery" role="group" aria-label={`${design.name} invitation previews`}>
      {images.length === 2 ? (
        <div className="product-gallery-stage product-gallery-pair">
          {images.map((image, index) => renderPreview(image, index))}
        </div>
      ) : images.length > 2 ? (
        <>
          <div
            className="product-gallery-stage product-gallery-carousel"
            ref={carouselRef}
            onScroll={updateActiveImage}
            role="group"
            aria-label="Swipe through invitation previews"
          >
            {images.map((image, index) => renderPreview(image, index, 'product-gallery-slide'))}
          </div>
          <div className="product-gallery-pagination" role="group" aria-label="Choose a preview">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className="product-gallery-page-dot"
                aria-label={`Show ${image.label.toLowerCase()} preview`}
                aria-pressed={activeIndex === index}
                onClick={() => selectImage(index)}
              />
            ))}
          </div>
        </>
      ) : images.length === 1 ? (
        <div className="product-gallery-stage product-gallery-single">
          {renderPreview(images[0], 0)}
        </div>
      ) : (
        <div className="product-gallery-stage product-gallery-stage-empty">
          <div className="product-preview-coming-soon">
            <span className="eyebrow">{design.theme}</span>
            <p>{design.name}</p>
            <span>Preview coming soon</span>
          </div>
        </div>
      )}

      {zoomedIndex !== null && images[zoomedIndex] && (
        <dialog
          ref={dialogRef}
          className="product-gallery-dialog"
          aria-label={`${design.name} enlarged preview`}
          onClose={() => setZoomedIndex(null)}
          onClick={(event) => { if (event.target === dialogRef.current) closeZoom() }}
        >
          <div className="product-gallery-dialog-content">
            <button type="button" className="product-gallery-dialog-close" onClick={closeZoom} aria-label="Close enlarged preview">
              <X size={20} aria-hidden="true" />
            </button>
            <img
              src={images[zoomedIndex].src}
              alt={images[zoomedIndex].alt}
              width={images[zoomedIndex].width}
              height={images[zoomedIndex].height}
            />
            <p>{images[zoomedIndex].label}</p>
          </div>
        </dialog>
      )}
    </div>
  )
}

export default DesignProductGallery
