'use client'

import { useState } from 'react'
import { PixelArt } from '@/components/pixel-art'
import { HEART } from '@/lib/sprites'
import { LETTER } from '@/lib/content'
import { SectionTitle } from './section-title'

type Stage = 'closed' | 'opening' | 'open'

export function LoveLetter() {
  const [stage, setStage] = useState<Stage>('closed')

  const open = () => {
    if (stage !== 'closed') return
    setStage('opening')
    window.setTimeout(() => setStage('open'), 1100)
  }

  return (
    <section className="flex flex-col items-center gap-6" aria-labelledby="letter-title">
      <SectionTitle id="letter-title" hint={stage === 'open' ? 'for your eyes only' : 'tap to open'}>
        you&apos;ve got mail
      </SectionTitle>

      {stage !== 'open' ? (
        <button
          type="button"
          onClick={open}
          aria-label="open the letter from swastik"
          className="group relative h-52 w-80 [perspective:800px] md:h-60 md:w-96"
        >
          <div
            className="absolute inset-x-6 top-4 bottom-4 bg-card pixel-box transition-transform duration-700 ease-out"
            style={{ transform: stage === 'opening' ? 'translateY(-55%)' : 'translateY(0)', transitionDelay: '0.45s' }}
            aria-hidden
          >
            <div className="flex flex-col gap-3 p-5">
              <span className="h-2 w-3/4 bg-muted" />
              <span className="h-2 w-full bg-muted" />
              <span className="h-2 w-2/3 bg-muted" />
            </div>
          </div>

          <div className="absolute inset-0 bg-beige pixel-box" aria-hidden />
          <div
            className="absolute inset-0 bg-beige-dark/60"
            style={{ clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)' }}
            aria-hidden
          />

          <div
            className="absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-in [transform-style:preserve-3d]"
            style={{
              transform: stage === 'opening' ? 'rotateX(180deg)' : 'rotateX(0)',
              zIndex: stage === 'opening' ? 0 : 10,
            }}
            aria-hidden
          >
            <div
              className="size-full bg-beige-dark"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
          </div>

          <div
            className="absolute left-1/2 top-[58%] z-20 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 group-hover:scale-110"
            style={{ opacity: stage === 'opening' ? 0 : 1 }}
            aria-hidden
          >
            <div className="bg-card p-2 pixel-box">
              <PixelArt sprite={HEART} scale={4} />
            </div>
          </div>

          <span
            className="absolute bottom-3 right-5 z-20 font-serif text-3xl text-foreground transition-opacity"
            style={{ opacity: stage === 'opening' ? 0 : 1 }}
          >
            from {LETTER.from}
          </span>
        </button>
      ) : (
        <article className="animate-fade-up flex w-full max-w-md flex-col gap-4 bg-card px-7 py-8 pixel-box">
          <p className="font-serif text-3xl text-primary">to {LETTER.to},</p>
          <div className="flex flex-col gap-4 font-serif text-2xl leading-relaxed text-foreground">
            {LETTER.body
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((para, i) => (
                <p key={i} className="text-pretty">
                  {para}
                </p>
              ))}
          </div>
          <div className="flex flex-col items-end gap-1 font-serif text-2xl text-foreground">
            <span>{LETTER.signOff}</span>
            <span className="text-3xl text-primary">{LETTER.from}</span>
          </div>
          <button
            type="button"
            onClick={() => setStage('closed')}
            className="pixel-box pixel-box-press self-center bg-secondary px-4 py-2 text-sm text-foreground hover:bg-muted"
          >
            fold it back up
          </button>
        </article>
      )}
    </section>
  )
}
