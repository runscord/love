'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SONG } from '@/lib/content'

function Reel({ cx, spinning }: { cx: number; spinning: boolean }) {
  return (
    <g
      className={spinning ? 'animate-reel' : undefined}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      <rect x={cx - 5} y={13} width={10} height={10} fill="var(--beige)" />
      <rect x={cx - 4} y={12} width={8} height={1} fill="var(--beige)" />
      <rect x={cx - 4} y={23} width={8} height={1} fill="var(--beige)" />
      <rect x={cx - 6} y={14} width={1} height={8} fill="var(--beige)" />
      <rect x={cx + 5} y={14} width={1} height={8} fill="var(--beige)" />
      <rect x={cx - 1} y={13} width={2} height={3} fill="var(--cassette-dark)" />
      <rect x={cx - 1} y={20} width={2} height={3} fill="var(--cassette-dark)" />
      <rect x={cx - 5} y={17} width={3} height={2} fill="var(--cassette-dark)" />
      <rect x={cx + 2} y={17} width={3} height={2} fill="var(--cassette-dark)" />
      <rect x={cx - 1} y={17} width={2} height={2} fill="var(--cassette-dark)" />
    </g>
  )
}

export function CassettePlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [mounted, setMounted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)

  useEffect(() => setMounted(true), [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      return
    }
    try {
      await audio.play()
      setMissing(false)
    } catch {
      setMissing(true)
    }
  }

  if (!mounted) return null

  return createPortal(
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {missing && (
        <p
          role="status"
          className="animate-pop-in max-w-44 border-2 border-border bg-card px-3 py-2 text-xs leading-relaxed text-card-foreground shadow-[3px_3px_0_var(--border)]"
        >
          {'no song yet! drop it in public/music/'}
        </p>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `pause ${SONG.title}` : `play ${SONG.title}`}
        aria-pressed={playing}
        className="pointer-events-auto relative transition-transform active:translate-y-0.5 hover:-rotate-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {playing && (
          <span aria-hidden className="absolute -top-5 left-2 animate-note text-lg text-primary">
            {'♪'}
          </span>
        )}
        {playing && (
          <span
            aria-hidden
            className="absolute -top-6 right-4 animate-note text-base text-primary [animation-delay:0.7s]"
          >
            {'♫'}
          </span>
        )}
        <svg
          viewBox="0 0 48 32"
          width={112}
          height={75}
          shapeRendering="crispEdges"
          aria-hidden
          className={playing ? 'animate-bob' : undefined}
        >
          <rect x={1} y={0} width={46} height={32} fill="var(--border)" />
          <rect x={0} y={1} width={48} height={30} fill="var(--border)" />
          <rect x={1} y={1} width={46} height={30} fill="var(--cassette)" />
          <rect x={1} y={1} width={46} height={2} fill="var(--cassette-light)" />

          <rect x={4} y={4} width={40} height={6} fill="var(--beige)" />
          <rect x={4} y={9} width={40} height={1} fill="var(--beige-dark)" />
          <rect x={4} y={6} width={40} height={1} fill="var(--primary)" />

          <rect x={10} y={11} width={28} height={14} fill="var(--cassette-dark)" />
          <rect x={17} y={15} width={14} height={6} fill="var(--border)" />
          <rect x={18} y={16} width={12} height={4} fill="var(--cassette-light)" />
          <Reel cx={16} spinning={playing} />
          <Reel cx={32} spinning={playing} />

          <rect x={12} y={26} width={24} height={5} fill="var(--cassette-dark)" />
          <rect x={14} y={28} width={2} height={2} fill="var(--border)" />
          <rect x={32} y={28} width={2} height={2} fill="var(--border)" />
          <rect x={22} y={28} width={4} height={2} fill="var(--border)" />
        </svg>
        <span className="pointer-events-none absolute left-0 right-0 top-1.5 truncate px-3 text-center font-serif text-xs leading-none text-foreground">
          {SONG.title}
        </span>
      </button>

      <audio
        ref={audioRef}
        src={SONG.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setMissing(true)
        }}
      />
    </div>,
    document.body,
  )
}
