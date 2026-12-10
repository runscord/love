import { memo } from 'react'
import type { Sprite } from '@/lib/sprites'
import { cn } from '@/lib/utils'

type PixelArtProps = {
  sprite: Sprite
  scale?: number
  className?: string
  flip?: boolean
  title?: string
}

export const PixelArt = memo(function PixelArt({
  sprite,
  scale = 4,
  className,
  flip = false,
  title,
}: PixelArtProps) {
  const width = Math.max(...sprite.rows.map((r) => r.length))
  const height = sprite.rows.length

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      shapeRendering="crispEdges"
      className={cn('block', className)}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {sprite.rows.flatMap((row, y) =>
        row.split('').map((char, x) => {
          const fill = sprite.palette[char]
          if (!fill) return null
          return <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />
        }),
      )}
    </svg>
  )
})
