'use client'

import { useState } from 'react'
import { PixelArt } from '@/components/pixel-art'
import { HEART } from '@/lib/sprites'
import { START_DATE } from '@/lib/content'

function daysSinceStart() {
  const start = new Date(START_DATE.year, START_DATE.month - 1, START_DATE.day)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((today.getTime() - start.getTime()) / 86_400_000)
}

export function TopBar() {
  const [days] = useState(daysSinceStart)
  const startLabel = `${String(START_DATE.day).padStart(2, '0')}.${String(START_DATE.month).padStart(2, '0')}.${START_DATE.year}`

  return (
    <header className="sticky top-0 z-40 border-b-4 border-foreground bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
        <p className="font-serif text-4xl leading-none text-primary">{'ily <3'}</p>
        <div className="flex items-center gap-3">
          <PixelArt sprite={HEART} scale={3} className="animate-heartbeat" />
          <div className="flex flex-col items-end leading-tight">
            <span className="text-xl text-foreground md:text-2xl">
              {Math.abs(days)} {Math.abs(days) === 1 ? 'day' : 'days'}
            </span>
            <span className="text-xs text-muted-foreground">
              {days >= 0 ? `since ${startLabel}` : `until ${startLabel}`}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
