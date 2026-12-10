'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { PolaroidModal } from '@/components/polaroid-modal'
import { FERRIS_CARRIAGES } from '@/lib/content'
import { SectionTitle } from './section-title'

const SIZE = 340
const CENTER = SIZE / 2
const RADIUS = 138
const COUNT = FERRIS_CARRIAGES.length
const STEP = 360 / COUNT
const BOTTOM = 90
const FRICTION = 0.975

const toRad = (deg: number) => (deg * Math.PI) / 180

function indexAtBottom(rotation: number) {
  const raw = Math.round((BOTTOM - rotation) / STEP)
  return ((raw % COUNT) + COUNT) % COUNT
}

export function FerrisWheel() {
  const [rotation, setRotation] = useState(BOTTOM)
  const [opened, setOpened] = useState<number | null>(null)
  const [spinning, setSpinning] = useState(false)

  const rot = useRef(BOTTOM)
  const vel = useRef(0)
  const frame = useRef<number | null>(null)
  const drag = useRef<{ lastAngle: number; startX: number; startY: number; active: boolean; moved: boolean } | null>(null)
  const wheelRef = useRef<HTMLDivElement>(null)

  const stop = () => {
    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = null
  }

  const settle = useCallback(() => {
    const target = BOTTOM + Math.round((rot.current - BOTTOM) / STEP) * STEP
    const tick = () => {
      const diff = target - rot.current
      if (Math.abs(diff) < 0.2) {
        rot.current = target
        setRotation(target)
        setSpinning(false)
        frame.current = null
        setOpened(indexAtBottom(target))
        return
      }
      rot.current += diff * 0.18
      setRotation(rot.current)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  const coast = useCallback(() => {
    stop()
    setSpinning(true)
    const tick = () => {
      rot.current += vel.current
      vel.current *= FRICTION
      setRotation(rot.current)
      if (Math.abs(vel.current) < 0.25) return settle()
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [settle])

  useEffect(() => stop, [])

  const spin = () => {
    if (spinning) return
    vel.current = (8 + Math.random() * 8) * (Math.random() > 0.5 ? 1 : -1)
    coast()
  }

  const pointerAngle = (e: React.PointerEvent) => {
    const rect = wheelRef.current!.getBoundingClientRect()
    return (Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2)) * 180) / Math.PI
  }

  const onPointerDown = (e: React.PointerEvent) => {
    stop()
    vel.current = 0
    drag.current = { lastAngle: pointerAngle(e), startX: e.clientX, startY: e.clientY, active: true, moved: false }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d?.active) return
    if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 6) {
      d.moved = true
      setSpinning(true)
      wheelRef.current?.setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const angle = pointerAngle(e)
    let delta = angle - d.lastAngle
    if (delta > 180) delta -= 360
    if (delta < -180) delta += 360
    d.lastAngle = angle
    rot.current += delta
    vel.current = delta * 0.9
    setRotation(rot.current)
  }

  const onPointerUp = () => {
    const d = drag.current
    if (!d) return
    d.active = false
    if (d.moved) {
      if (Math.abs(vel.current) < 0.5) settle()
      else coast()
    } else if (spinning) {
      settle()
    }
  }

  const openCarriage = (i: number) => {
    if (drag.current?.moved || spinning) return
    setOpened(i)
  }

  const current = opened !== null ? FERRIS_CARRIAGES[opened] : null
  const atBottom = indexAtBottom(rotation)

  return (
    <section className="flex flex-col items-center gap-6" aria-labelledby="ferris-title">
      <SectionTitle id="ferris-title" hint="drag it round & round, or hit spin">
        our ferris wheel
      </SectionTitle>

      <div className="relative" style={{ width: SIZE, height: SIZE + 70 }}>
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE + 70}`}
          className="absolute inset-0"
          shapeRendering="crispEdges"
          aria-hidden
        >
          <polygon
            points={`${CENTER},${CENTER} ${CENTER - 110},${SIZE + 58} ${CENTER - 92},${SIZE + 58}`}
            fill="var(--secondary)"
            stroke="var(--foreground)"
            strokeWidth="4"
          />
          <polygon
            points={`${CENTER},${CENTER} ${CENTER + 110},${SIZE + 58} ${CENTER + 92},${SIZE + 58}`}
            fill="var(--secondary)"
            stroke="var(--foreground)"
            strokeWidth="4"
          />
          <rect x={CENTER - 140} y={SIZE + 56} width={280} height={10} fill="var(--foreground)" />
          <rect x={CENTER - 44} y={SIZE + 34} width={88} height={22} fill="var(--card)" stroke="var(--foreground)" strokeWidth="4" />
        </svg>

        <div
          ref={wheelRef}
          className="absolute inset-x-0 top-0 cursor-grab touch-none select-none active:cursor-grabbing"
          style={{ height: SIZE }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="absolute inset-0"
            style={{ transform: `rotate(${rotation}deg)` }}
            aria-hidden
          >
            <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="var(--foreground)" strokeWidth="10" />
            <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="var(--primary)" strokeWidth="4" />
            <circle cx={CENTER} cy={CENTER} r={RADIUS - 30} fill="none" stroke="var(--secondary)" strokeWidth="4" />
            {FERRIS_CARRIAGES.map((_, i) => {
              const a = toRad(i * STEP)
              return (
                <line
                  key={i}
                  x1={CENTER}
                  y1={CENTER}
                  x2={CENTER + RADIUS * Math.cos(a)}
                  y2={CENTER + RADIUS * Math.sin(a)}
                  stroke="var(--foreground)"
                  strokeWidth="4"
                />
              )
            })}
            {FERRIS_CARRIAGES.map((_, i) => {
              const a = toRad(i * STEP)
              return (
                <rect
                  key={`b-${i}`}
                  x={CENTER + RADIUS * Math.cos(a) - 5}
                  y={CENTER + RADIUS * Math.sin(a) - 5}
                  width={10}
                  height={10}
                  fill="var(--card)"
                  stroke="var(--foreground)"
                  strokeWidth="3"
                />
              )
            })}
            <rect x={CENTER - 14} y={CENTER - 14} width={28} height={28} fill="var(--primary)" stroke="var(--foreground)" strokeWidth="4" />
          </svg>

          {FERRIS_CARRIAGES.map((c, i) => {
            const a = toRad(i * STEP + rotation)
            const x = CENTER + RADIUS * Math.cos(a)
            const y = CENTER + RADIUS * Math.sin(a)
            const highlighted = !spinning && i === atBottom
            return (
              <button
                key={c.src}
                type="button"
                onClick={() => openCarriage(i)}
                aria-label={`carriage ${i + 1}: ${c.line}`}
                className="absolute flex w-14 flex-col items-center"
                style={{ left: x - 28, top: y - 2 }}
              >
                <span className="h-3 w-1 bg-foreground" aria-hidden />
                <span
                  className={`block size-14 p-1 pixel-box transition-colors ${highlighted ? 'bg-primary' : 'bg-card'}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.src || '/placeholder.svg'} alt="" draggable={false} className="pointer-events-none size-full object-cover" />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={spin}
        disabled={spinning}
        className="pixel-box pixel-box-press bg-primary px-6 py-3 text-lg text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
      >
        {spinning ? 'wheeee...' : 'spin the wheel'}
      </button>

      <PolaroidModal src={current?.src ?? null} caption={current?.line} onClose={() => setOpened(null)} />
    </section>
  )
}
