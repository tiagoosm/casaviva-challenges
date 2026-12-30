import { useEffect, useRef } from 'react'

/** Hills with a radio mast, drawn in a 100 x 60 space so it can be sampled at any size. */
export function paint(ctx: CanvasRenderingContext2D) {
  const shape = (color: string, draw: () => void) => {
    ctx.fillStyle = color
    ctx.beginPath()
    draw()
    ctx.fill()
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 46)
  sky.addColorStop(0, '#1f5a85')
  sky.addColorStop(0.65, '#5fa3b8')
  sky.addColorStop(1, '#f3c98b')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 100, 60)
  shape('#ffe2a6', () => ctx.arc(71, 33, 6, 0, 7))
  shape('#4f8794', () => {
    ctx.moveTo(0, 38)
    ctx.bezierCurveTo(14, 26, 24, 30, 36, 37)
    ctx.bezierCurveTo(52, 26, 66, 34, 78, 38)
    ctx.bezierCurveTo(88, 32, 95, 33, 100, 36)
    ctx.lineTo(100, 60)
    ctx.lineTo(0, 60)
  })
  ctx.strokeStyle = '#173b45'
  ctx.lineWidth = 0.45
  ctx.beginPath()
  ctx.moveTo(20.5, 44)
  ctx.lineTo(23, 14)
  ctx.lineTo(25.5, 44)
  for (let y = 41, side = 1; y > 17; y -= 3.4, side = -side) {
    const half = (y - 14) / 12
    ctx.moveTo(23 - side * half, y)
    ctx.lineTo(23 + side * (half - 0.28), y - 3.4)
  }
  ctx.moveTo(23, 14)
  ctx.lineTo(23, 9)
  ctx.stroke()
  shape('#ff6a55', () => ctx.arc(23, 9, 0.8, 0, 7))
  shape('#2f6b5c', () => {
    ctx.moveTo(0, 41)
    ctx.bezierCurveTo(18, 36, 34, 43, 50, 47)
    ctx.bezierCurveTo(70, 38, 86, 42, 100, 47)
    ctx.lineTo(100, 60)
    ctx.lineTo(0, 60)
  })
  shape('#1d4a44', () => {
    ctx.moveTo(0, 53)
    ctx.bezierCurveTo(26, 44, 44, 52, 62, 54)
    ctx.bezierCurveTo(78, 49, 90, 50, 100, 54)
    ctx.lineTo(100, 60)
    ctx.lineTo(0, 60)
  })
}

const WIDTHS = [10, 24, 60, 1200]

/** `detail` goes from 0 (coarse blocks) to 3 (sharp). */
export function Wallpaper({ detail }: { detail: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const width = WIDTHS[detail]
  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    ctx.setTransform(width / 100, 0, 0, width / 100, 0, 0)
    paint(ctx)
  }, [width])
  return (
    <canvas
      ref={ref}
      className="wallpaper"
      width={width}
      height={width * 0.6}
      style={{ objectFit: 'cover', imageRendering: detail < 3 ? 'pixelated' : 'auto' }}
      aria-hidden="true"
    />
  )
}
