'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Delete } from 'lucide-react'
import { PixelArt } from '@/components/pixel-art'
import { HEART, HEART_EMPTY, LOCK_BODY, LOCK_SHACKLE } from '@/lib/sprites'
import { PASSWORD } from '@/lib/content'
import { cn } from '@/lib/utils'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'] as const

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'wrong' | 'open'>('idle')
  const [shakeKey, setShakeKey] = useState(0)
  const busy = useRef(false)

  const submit = useCallback(
    (value: string) => {
      busy.current = true
      if (value === PASSWORD) {
        setStatus('open')
        navigator.vibrate?.([40, 60, 40])
        window.setTimeout(onUnlock, 1600)
        return
      }
      setStatus('wrong')
      setShakeKey((k) => k + 1)
      navigator.vibrate?.([120, 60, 120])
      window.setTimeout(() => {
        setCode('')
        setStatus('idle')
        busy.current = false
      }, 650)
    },
    [onUnlock],
  )

  const press = useCallback(
    (key: string) => {
      if (busy.current) return
      if (key === 'clear') return setCode('')
      if (key === 'back') return setCode(code.slice(0, -1))
      if (code.length >= PASSWORD.length) return
      const next = code + key
      setCode(next)
      if (next.length === PASSWORD.length) {
        busy.current = true
        window.setTimeout(() => submit(next), 180)
      }
    },
    [code, submit],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') press('back')
      else if (e.key === 'Escape') press('clear')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [press])

  const isOpen = status === 'open'

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6 py-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">private property of us</p>
        <h1 className="text-balance text-3xl text-primary pixel-text-shadow md:text-4xl">enter the secret code</h1>
      </div>

      <div
        key={shakeKey}
        className={cn('flex flex-col items-center gap-8', status === 'wrong' && 'animate-shake')}
      >
        <div className={cn('relative flex flex-col items-center', isOpen && 'animate-heartbeat')}>
          <div
            className="transition-transform duration-700 ease-out"
            style={{
              transform: isOpen ? 'translateY(-36px) rotate(-14deg)' : 'translateY(0)',
              transformOrigin: '75% 100%',
            }}
          >
            <PixelArt sprite={LOCK_SHACKLE} scale={10} />
          </div>
          <PixelArt sprite={LOCK_BODY} scale={10} title={isOpen ? 'heart lock, unlocked' : 'heart lock'} />
          {isOpen && (
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="animate-float-up absolute bottom-1/3"
                  style={
                    {
                      left: `${10 + i * 11}%`,
                      animationDelay: `${i * 0.08}s`,
                      '--drift': `${(i - 4) * 14}px`,
                    } as React.CSSProperties
                  }
                >
                  <PixelArt sprite={HEART} scale={3} />
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-3" aria-live="polite" aria-label={`${code.length} of ${PASSWORD.length} digits entered`}>
          {Array.from({ length: PASSWORD.length }).map((_, i) => (
            <PixelArt key={i} sprite={i < code.length ? HEART : HEART_EMPTY} scale={4} />
          ))}
        </div>
      </div>

      <p className="h-6 text-center text-base text-muted-foreground" role="status">
        {status === 'wrong' && 'nuh uh, wrong code hehe'}
        {status === 'open' && 'welcome home, my love'}
      </p>

      <div className="grid grid-cols-3 gap-4">
        {KEYS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => press(key)}
            disabled={isOpen}
            aria-label={key === 'back' ? 'delete last digit' : key === 'clear' ? 'clear code' : `digit ${key}`}
            className={cn(
              'pixel-box pixel-box-press flex size-16 items-center justify-center bg-card text-2xl text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none disabled:opacity-60 md:size-20',
              (key === 'clear' || key === 'back') && 'bg-muted text-base',
            )}
          >
            {key === 'back' ? <Delete className="size-6" aria-hidden /> : key}
          </button>
        ))}
      </div>
    </main>
  )
}
