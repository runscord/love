'use client'

import { useRef, useState } from 'react'
import { PixelArt } from '@/components/pixel-art'
import { CAMERA } from '@/lib/sprites'
import { cn } from '@/lib/utils'
import { SectionTitle } from './section-title'

export function CameraSection() {
  const [shots, setShots] = useState(0)
  const [flashing, setFlashing] = useState(false)
  const timer = useRef<number | null>(null)

  const snap = () => {
    setShots((s) => s + 1)
    setFlashing(true)
    navigator.vibrate?.(30)
    if (timer.current) clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setFlashing(false), 900)
  }

  return (
    <section className="flex flex-col items-center gap-6" aria-labelledby="camera-title">
      <SectionTitle id="camera-title" hint="tap the camera">
        say cheese
      </SectionTitle>

      <button
        type="button"
        onClick={snap}
        aria-label="take a photo"
        className={cn('transition-transform hover:-rotate-3 hover:scale-105 active:scale-95', flashing && 'animate-shake')}
      >
        <PixelArt sprite={CAMERA} scale={12} />
      </button>

      <div className="min-h-20" aria-live="polite">
        {shots > 0 && (
          <p
            key={shots}
            className="animate-pop-in relative max-w-xs bg-card px-5 py-4 text-center text-lg text-foreground pixel-box"
          >
            yoo calm down im blinded by ur beauty
          </p>
        )}
      </div>

      {flashing && <div key={shots} className="animate-flash pointer-events-none fixed inset-0 z-50 bg-card" aria-hidden />}
    </section>
  )
}
