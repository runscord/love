'use client'

import { useEffect, useState } from 'react'
import { PixelArt } from '@/components/pixel-art'
import { BEIGE_CAT, BLACK_CAT, HEART } from '@/lib/sprites'
import { cn } from '@/lib/utils'

type Phase = 'start' | 'walk' | 'zoom' | 'kiss' | 'welcome' | 'ps'

const TIMELINE: [Phase, number][] = [
  ['walk', 150],
  ['zoom', 3000],
  ['kiss', 3700],
  ['welcome', 7000],
  ['ps', 9900],
]
const DONE_AT = 12800

export function CatsIntro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('start')

  useEffect(() => {
    const timers = TIMELINE.map(([p, t]) => window.setTimeout(() => setPhase(p), t))
    timers.push(window.setTimeout(onDone, DONE_AT))
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  const walking = phase === 'walk'
  const arrived = phase !== 'start'
  const zoomed = phase === 'zoom' || phase === 'kiss'
  const kissing = phase === 'kiss'
  const showText = phase === 'welcome' || phase === 'ps'

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden" aria-live="polite">
      <div
        className={cn(
          'absolute inset-0 flex items-end justify-center transition-all duration-1000 ease-in-out',
          showText && 'opacity-0',
        )}
        style={{
          transform: zoomed ? 'scale(1.9)' : 'scale(1)',
          transformOrigin: '50% 72%',
        }}
      >
        <div className="relative mb-[22vh] h-40 w-full">
          <div className="absolute inset-x-0 bottom-0 h-2 bg-secondary" aria-hidden />

          <CatWithName
            name="swastik"
            sprite={BLACK_CAT}
            side="left"
            arrived={arrived}
            walking={walking}
            kissing={kissing}
          />
          <CatWithName
            name="aamna"
            sprite={BEIGE_CAT}
            side="right"
            arrived={arrived}
            walking={walking}
            kissing={kissing}
          />

          {kissing && (
            <div className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2" aria-hidden>
              <div className="animate-pop-in">
                <PixelArt sprite={HEART} scale={5} className="animate-heartbeat" />
              </div>
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="animate-float-up absolute left-1/2 top-0"
                  style={
                    {
                      animationDelay: `${0.2 + i * 0.22}s`,
                      '--drift': `${(i % 2 ? 1 : -1) * (20 + i * 9)}px`,
                    } as React.CSSProperties
                  }
                >
                  <PixelArt sprite={HEART} scale={2 + (i % 3)} />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {kissing && (
        <p className="animate-fade-up absolute top-[18vh] text-xl text-primary pixel-text-shadow md:text-2xl">mwah!</p>
      )}

      {phase === 'welcome' && (
        <h1 className="animate-fade-in-out text-balance px-6 text-center text-4xl text-primary pixel-text-shadow md:text-6xl">
          welcum to my website!
        </h1>
      )}
      {phase === 'ps' && (
        <p className="animate-fade-in-out text-balance px-6 text-center text-2xl text-foreground md:text-4xl">
          {"PS: i'm extremely obsessed with my gurl"}
        </p>
      )}

      <button
        type="button"
        onClick={onDone}
        className="absolute bottom-6 right-6 text-sm text-muted-foreground underline-offset-4 hover:underline"
      >
        skip intro
      </button>
    </main>
  )
}

function CatWithName({
  name,
  sprite,
  side,
  arrived,
  walking,
  kissing,
}: {
  name: string
  sprite: typeof BLACK_CAT
  side: 'left' | 'right'
  arrived: boolean
  walking: boolean
  kissing: boolean
}) {
  const isLeft = side === 'left'
  const offscreen = isLeft ? 'translateX(-60vw)' : 'translateX(60vw)'
  const kissShift = isLeft ? 'translateX(10px) rotate(6deg)' : 'translateX(-10px) rotate(-6deg)'

  return (
    <div
      className="absolute bottom-2 flex flex-col items-center gap-2"
      style={{
        [isLeft ? 'right' : 'left']: '50%',
        transform: !arrived ? offscreen : kissing ? kissShift : 'translateX(0)',
        transformOrigin: isLeft ? '100% 100%' : '0% 100%',
        transition: kissing ? 'transform 0.5s steps(4)' : 'transform 2.7s linear',
      }}
    >
      <span className="animate-bob whitespace-nowrap bg-card px-2 py-1 text-sm text-foreground pixel-box">{name}</span>
      <div className={cn(walking && 'animate-walk')}>
        <PixelArt sprite={sprite} scale={5} flip={!isLeft} title={`${name}, a pixel ${isLeft ? 'black' : 'beige'} cat`} />
      </div>
    </div>
  )
}
