'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { PolaroidModal } from '@/components/polaroid-modal'
import { SectionTitle } from './section-title'

export function GallerySection({ photos }: { photos: string[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const [viewing, setViewing] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen || viewing) return
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, viewing])

  return (
    <section className="flex flex-col items-center gap-6" aria-labelledby="gallery-title">
      <SectionTitle id="gallery-title" hint={`${photos.length} little moments`}>
        our gallery
      </SectionTitle>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="pixel-box pixel-box-press bg-primary px-8 py-4 text-xl text-primary-foreground hover:bg-primary/90"
      >
        open gallery
      </button>

      {isOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-dialog-title"
          className="animate-fade-up fixed inset-0 z-50 overflow-y-auto bg-background"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b-4 border-foreground bg-card px-5 py-3">
            <h3 id="gallery-dialog-title" className="text-2xl text-primary">
              our gallery
            </h3>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setIsOpen(false)}
              className="pixel-box pixel-box-press flex size-11 items-center justify-center bg-card text-foreground"
              aria-label="close gallery"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          {photos.length === 0 ? (
            <p className="p-10 text-center text-lg text-muted-foreground">
              no photos yet, add some to /public/gallery
            </p>
          ) : (
            <ul className="mx-auto columns-2 gap-5 p-5 md:columns-3 lg:columns-4 lg:max-w-6xl">
              {photos.map((src, i) => (
                <li key={src} className="mb-5 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setViewing(src)}
                    className="flex w-full flex-col gap-2 bg-card p-2 pb-6 pixel-box transition-transform hover:-translate-y-1"
                    style={{ rotate: `${((i * 7) % 5) - 2}deg` }}
                    aria-label={`open photo ${i + 1}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src || '/placeholder.svg'} alt="" loading="lazy" className="w-full" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>,
        document.body,
      )}

      <PolaroidModal src={viewing} onClose={() => setViewing(null)} />
    </section>
  )
}
