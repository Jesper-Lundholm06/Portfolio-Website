import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import './Gallery.css'

// Gallery placeholder.
// To add real images, replace the `items` array below with your image data,
// e.g. const items = [{ src: '/yatzy-1.jpg', alt: 'Detection view' }, ...]
// and the component will render them in the grid.
export default function Gallery({ items = [] }) {
  const slots = items.length > 0 ? items : [0, 1, 2, 3]
  const [active, setActive] = useState(null) // det öppnade item-objektet, annars null

  // Stäng med ESC + lås scroll medan lightboxen är öppen
  useEffect(() => {
    if (!active) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    document.addEventListener('keydown', onKeyDown)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [active])

  return (
    <>
      <div className="gallery">
        {slots.map((item, i) =>
          item && item.src ? (
            <figure className="gallery__item" key={i}>
              <img
                src={item.src}
                alt={item.alt || ''}
                onClick={() => setActive(item)}
              />
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          ) : (
            <div className="gallery__placeholder" key={i} aria-hidden="true">
              <span className="gallery__hint">Image {i + 1}</span>
            </div>
          )
        )}
      </div>

      {active && createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <figure
            className="lightbox__content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox__close"
              onClick={() => setActive(null)}
              aria-label="Stäng"
            >
              ×
            </button>
            <img src={active.src} alt={active.alt || ''} />
            {active.caption && (
              <figcaption className="lightbox__caption">{active.caption}</figcaption>
            )}
          </figure>
        </div>,
        document.body
      )}
    </>
  )
}