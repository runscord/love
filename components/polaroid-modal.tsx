'use client'

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

type PolaroidModalProps = {
  src: string | null
  caption?: string
  onClose: () => void
}

export function PolaroidModal({ src, caption, onClose }: PolaroidModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!src) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [src, onClose])

  if (!src) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'photo'}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/60 p-6"
      onClick={onClose}
    >
      <figure
        className="animate-pop-in flex w-full max-w-sm -rotate-2 flex-col gap-4 bg-card p-4 pb-6 pixel-box"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-square w-full overflow-hidden bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src || "/placeholder.svg"} alt={caption || 'a photo of us'} className="size-full object-cover" />
        </div>
        {caption && (
          <figcaption className="text-pretty text-center font-serif text-3xl leading-snug text-foreground">
            {caption}
          </figcaption>
        )}
      </figure>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="pixel-box pixel-box-press absolute right-6 top-6 flex size-11 items-center justify-center bg-card text-foreground"
        aria-label="close photo"
      >
        <X className="size-5" aria-hidden />
      </button>
    </div>,
    document.body,
  )
}
