'use client'

import { useState } from 'react'
import { PixelArt } from '@/components/pixel-art'
import { PolaroidModal } from '@/components/polaroid-modal'
import { WOLFSBANE } from '@/lib/sprites'
import { BOUQUET_PHOTOS } from '@/lib/content'
import { SectionTitle } from './section-title'

const SLOTS = [
  { x: 16, bottom: 178, tilt: -30, z: 5 },
  { x: 32, bottom: 196, tilt: -15, z: 5 },
  { x: 50, bottom: 204, tilt: 0, z: 5 },
  { x: 68, bottom: 196, tilt: 15, z: 5 },
  { x: 84, bottom: 178, tilt: 30, z: 5 },
  { x: 24, bottom: 140, tilt: -20, z: 10 },
  { x: 38, bottom: 150, tilt: -8, z: 10 },
  { x: 50, bottom: 140, tilt: 2, z: 10 },
  { x: 62, bottom: 150, tilt: 9, z: 10 },
  { x: 76, bottom: 140, tilt: 21, z: 10 },
]

type FlowerState = 'bloom' | 'flying' | 'photo'

export function BouquetSection() {
  const [states, setStates] = useState<FlowerState[]>(() => SLOTS.map(() => 'bloom'))
  const [open, setOpen] = useState<string | null>(null)
  const picked = states.filter((s) => s !== 'bloom').length

  const pick = (i: number) => {
    setStates((prev) => prev.map((s, idx) => (idx === i ? 'flying' : s)))
    window.setTimeout(() => setStates((prev) => prev.map((s, idx) => (idx === i ? 'photo' : s))), 650)
  }

  return (
    <section className="flex flex-col items-center gap-6" aria-labelledby="bouquet-title">
      <SectionTitle id="bouquet-title" hint="pick a flower, any flower">
        a bouquet for you
      </SectionTitle>

      <div className="relative h-[360px] w-[320px] md:h-[400px] md:w-[360px]">
        <svg
          viewBox="0 0 300 110"
          className="absolute bottom-[160px] left-1/2 z-0 w-[300px] -translate-x-1/2"
          shapeRendering="crispEdges"
          aria-hidden
        >
          <polygon
            points="8,6 76,40 150,4 224,40 292,6 236,110 64,110"
            fill="var(--beige-dark)"
            stroke="var(--foreground)"
            strokeWidth="4"
            strokeLinejoin="miter"
          />
        </svg>

        {SLOTS.map((slot, i) => {
          const state = states[i]
          const src = BOUQUET_PHOTOS[i]
          return (
            <div
              key={i}
              className="absolute flex h-[120px] w-[54px] justify-center"
              style={{
                left: `${slot.x}%`,
                bottom: slot.bottom,
                transform: `translateX(-50%) rotate(${slot.tilt}deg)`,
                transformOrigin: '50% 100%',
                zIndex: state === 'photo' ? 30 + i : slot.z,
              }}
            >
              {state !== 'photo' && (
                <button
                  type="button"
                  onClick={() => pick(i)}
                  disabled={state === 'flying'}
                  aria-label={`pick wolfsbane flower ${i + 1}`}
                  className={
                    state === 'flying'
                      ? 'animate-fly-away'
                      : 'origin-bottom transition-transform hover:-translate-y-2 hover:scale-105 focus-visible:-translate-y-2 focus-visible:outline-none'
                  }
                >
                  <PixelArt sprite={WOLFSBANE} scale={6} />
                </button>
              )}
              {state === 'photo' && src && (
                <button
                  type="button"
                  onClick={() => setOpen(src)}
                  aria-label={`open photo ${i + 1}`}
                  className="animate-pop-in absolute -top-2 size-[72px] bg-card p-1 pixel-box"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src || '/placeholder.svg'} alt="" className="size-full object-cover" />
                </button>
              )}
            </div>
          )
        })}

        <svg
          viewBox="0 0 260 190"
          className="pointer-events-none absolute bottom-0 left-1/2 z-20 w-[260px] -translate-x-1/2"
          shapeRendering="crispEdges"
          aria-hidden
        >
          <polygon
            points="2,2 258,2 168,188 92,188"
            fill="var(--beige)"
            stroke="var(--foreground)"
            strokeWidth="4"
          />
          <polygon points="2,2 130,2 110,188 92,188" fill="var(--beige-dark)" opacity="0.45" />
          <rect x="54" y="96" width="152" height="18" fill="var(--primary)" stroke="var(--foreground)" strokeWidth="4" />
          <polygon points="130,105 84,80 84,130" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="4" />
          <polygon points="130,105 176,80 176,130" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth="4" />
          <rect x="118" y="93" width="24" height="24" fill="var(--primary)" stroke="var(--foreground)" strokeWidth="4" />
        </svg>
      </div>

      <div className="flex items-center gap-4">
        <p className="text-base text-muted-foreground">{picked}/10 flowers picked</p>
        {picked === SLOTS.length && (
          <button
            type="button"
            onClick={() => setStates(SLOTS.map(() => 'bloom'))}
            className="pixel-box pixel-box-press bg-card px-3 py-1 text-sm text-foreground hover:bg-secondary"
          >
            regrow
          </button>
        )}
      </div>

      <PolaroidModal src={open} onClose={() => setOpen(null)} />
    </section>
  )
}
