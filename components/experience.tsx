'use client'

import { useCallback, useState } from 'react'
import { LockScreen } from './lock-screen'
import { CatsIntro } from './cats-intro'

type Stage = 'locked' | 'intro' | 'site'

export function Experience({ site }: { site: React.ReactNode }) {
  const [stage, setStage] = useState<Stage>('locked')
  const toIntro = useCallback(() => setStage('intro'), [])
  const toSite = useCallback(() => {
    window.scrollTo(0, 0)
    setStage('site')
  }, [])

  if (stage === 'locked') return <LockScreen onUnlock={toIntro} />
  if (stage === 'intro') return <CatsIntro onDone={toSite} />
  return <>{site}</>
}
