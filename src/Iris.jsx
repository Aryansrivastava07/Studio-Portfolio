import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValueEvent, useTransform } from 'motion/react'

const blades = 9
const step = Math.PI * 2 / blades
const half = 192

// Brushed, blackened steel. Only the blade geometry changes from frame to frame.
function steel(ctx) {
  const plate = document.createElement('canvas')
  plate.width = plate.height = half * 2
  const pen = plate.getContext('2d')
  const grain = pen.createImageData(plate.width, plate.height)
  let seed = 2603
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < grain.data.length; i += 4) {
    const tone = 72 + (random() - 0.5) * 41
    grain.data[i] = tone
    grain.data[i + 1] = tone
    grain.data[i + 2] = tone + 4
    grain.data[i + 3] = 255
  }
  pen.putImageData(grain, 0, 0)
  for (let i = 0; i < 3700; i++) {
    const x = random() * plate.width
    const y = random() * plate.height
    const l = random() ** 6 * 46 + 1
    pen.strokeStyle = random() > 0.5 ? '#f0dfbf21' : '#08090b35'
    pen.lineWidth = 0.45
    pen.beginPath()
    pen.moveTo(x, y)
    pen.lineTo(x + l, y - l * (0.73 + random() * 0.23))
    pen.stroke()
  }
  return ctx.createPattern(plate, 'repeat')
}

function draw(ctx, texture, fraction) {
  const r = fraction * half
  const pivot = -0.56 - 0.89 * fraction
  const point = (length, angle) => [Math.cos(angle) * length, Math.sin(angle) * length]
  // The free edge of each leaf sweeps out along the tangent of the pupil.
  const run = Math.sqrt((half * 1.3) ** 2 - r ** 2)
  const turn = Math.atan2(run, r) * 0.83
  const corner = angle => point(r * 1.035, angle)
  const outer = angle => point(half * 1.3, turn + angle)
  const guide = angle => point(Math.hypot(r, run * 0.53), angle + Math.atan2(run * 0.53, r) * 0.88)
  const leaf = new Path2D()
  leaf.moveTo(...corner(0))
  leaf.quadraticCurveTo(...guide(0), ...outer(0))
  leaf.lineTo(...outer(step))
  leaf.quadraticCurveTo(...guide(step), ...corner(step))
  leaf.quadraticCurveTo(...point(r, step / 2), ...corner(0))
  leaf.closePath()

  ctx.setTransform(1, 0, 0, 1, half, half)
  ctx.fillStyle = '#030407'
  ctx.fillRect(-half, -half, half * 2, half * 2)
  for (let i = 0; i < blades; i++) {
    const angle = step * i + pivot
    const intensity = Math.pow(0.5 + 0.5 * Math.cos(angle + 1.08), 2)
    const [start] = corner(0)
    const [x, y] = guide(0)
    const span = (r * 0.6 + 12) / Math.hypot(y, x - start)
    const g = ctx.createLinearGradient(start, 0, start - span * y, span * (x - start))
    g.addColorStop(0, '#07070bf2')
    g.addColorStop(0.16, '#12131899')
    g.addColorStop(0.83, '#18131900')
    g.addColorStop(1, '#07070b45')
    ctx.save()
    ctx.rotate(angle)
    ctx.globalAlpha = 0.45 + 0.55 * intensity
    ctx.fillStyle = texture
    ctx.fill(leaf)
    ctx.globalAlpha = 1
    ctx.fillStyle = g
    ctx.fill(leaf)
    ctx.strokeStyle = '#060609'
    ctx.lineWidth = 1.5
    ctx.stroke(leaf)
    ctx.clip(leaf)
    ctx.translate(-1.1, 0)
    ctx.lineWidth = 0.9
    ctx.globalAlpha = 0.08 + 0.39 * intensity
    ctx.strokeStyle = '#ffe5c7'
    ctx.stroke(leaf)
    ctx.restore()
  }

  const lip = ctx.createRadialGradient(0, 0, r, 0, 0, half * 1.08)
  lip.addColorStop(0, 'rgba(255,148,78,' + (fraction ** 2 * 0.28) + ')')
  lip.addColorStop(0.25, '#14141a00')
  lip.addColorStop(0.65, '#090a0f28')
  lip.addColorStop(1, '#010308eb')
  ctx.fillStyle = lip
  ctx.beginPath()
  ctx.arc(0, 0, half, 0, Math.PI * 2)
  ctx.arc(0, 0, r, 0, Math.PI * 2, true)
  ctx.fill()
}

export default function Iris({ progress, opening }) {
  const canvas = useRef(null)
  const plate = useRef(null)
  const opacity = useTransform(progress, [0.005, 0.086], [0, 1])
  useLayoutEffect(() => {
    const ctx = canvas.current.getContext('2d', { alpha: false })
    const texture = steel(ctx)
    plate.current = f => draw(ctx, texture, f)
    plate.current(opening.get())
  }, [opening])
  useMotionValueEvent(opening, 'change', f => plate.current?.(f))

  return <motion.canvas ref={canvas} className="iris" width={half * 2} height={half * 2}
    style={{ opacity }} />
}
