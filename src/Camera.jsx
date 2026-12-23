import { useEffect, useLayoutEffect, useRef } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'
import Iris from './Iris'
import Portal, { lensZoom, aperture } from './Portal'

const stops = Array.from({ length: 240 }, (_, i) => {
  if (Math.abs(Math.cos(i * Math.PI / 120)) < 0.5) return null
  const major = i % 10 === 0
  const center = i % 120 === 0
  const length = center ? 20 : major ? 16 : i % 5 === 0 ? 11 : 6
  return <path key={i} d={'M0 -512v-' + length} transform={'rotate(' + 1.5 * i + ')'}
    stroke={center ? '#ff4927' : '#161615'} strokeOpacity={major ? 0.85 : 0.5}
    strokeWidth={center ? 3.5 : major ? 2.2 : 1.15} />
})

function Dial({ progress, reduced }) {
  const rotate = useTransform(progress, [0, 0.32], [0, -34])
  const opacity = useTransform(progress, [0.04, 0.22], [1, 0])
  return (
    <motion.div className="dial" style={{opacity}}>
      <motion.svg viewBox="-550 -550 1100 1100" style={{ rotate: reduced ? 0 : rotate }}>
        {stops}
      </motion.svg>
      <svg viewBox="-550 -550 1100 1100">
        <path d="M-429 -268A506 506 0 0 1 429 -268M-429 268A506 506 0 0 0 429 268" fill="none" stroke="#161615" opacity=".24"/>
        <path fill="#fa4c20" d="M-10 -553h20L0 -538Z M-10 553h20L0 538Z"/>
      </svg>
    </motion.div>
  )
}

function Reflections({ progress }) {
  const x = useSpring(0, {stiffness: 75, damping: 18})
  const y = useSpring(0, {stiffness: 75, damping: 18})
  useEffect(() => {
    const aim = e => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX / window.innerWidth - 0.5)
      y.set(e.clientY / window.innerHeight - 0.5)
    }
    const reset = () => { x.set(0); y.set(0) }
    window.addEventListener('pointermove', aim)
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      window.removeEventListener('pointermove', aim)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [x, y])

  const sweep = useTransform(() => x.get() * 58 - y.get() * 24 + progress.get() * 151)
  const slide = useTransform(() => (x.get() * 22 - progress.get() * 9) + '%')
  const rise = useTransform(() => (y.get() * 22 + progress.get() * 14) + '%')
  const shadowX = useTransform(x, [-0.5, 0.5], ['2.1%', '-2.1%'])
  const shadowY = useTransform(y, [-0.5, 0.5], ['4%', '1.4%'])
  return <>
    <motion.div className="cast" style={{x: shadowX, y: shadowY}} />
    <motion.div className="metal-light" style={{rotate: sweep}} />
    <div className="reflections">
      <motion.div className="reflection-light" style={{x: slide, y: rise}} />
      <motion.div className="coating" style={{rotate: sweep}} />
    </div>
  </>
}

// Cut the lens once at source resolution. All three textures remain unchanged
// while scrolling, even when the barrel extends far beyond the viewport.
function prepareLens(image, gear, focus, glass) {
  if (!image.naturalWidth) return
  const ctx = gear.getContext('2d', { willReadFrequently: true })
  const side = gear.width
  ctx.drawImage(image, 0, 0, side, side)
  const pixels = ctx.getImageData(0, 0, side, side)
  const rgba = pixels.data
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const i = (y * side + x) * 4
      const r2 = (x - side / 2) ** 2 + (y - side / 2) ** 2
      // Omit the covered center and key the original white backdrop off the teeth.
      if (r2 < 524 ** 2) rgba[i + 3] = 0
      else if (r2 > 556 ** 2) rgba[i + 3] = 569 - rgba[i] - rgba[i + 1] - rgba[i + 2]
    }
  }
  ctx.putImageData(pixels, 0, 0)

  function circle(canvas, center, hole = 0) {
    const c = canvas.getContext('2d')
    const radius = canvas.width / 2
    c.beginPath()
    c.arc(radius, radius, radius, 0, Math.PI * 2)
    if (hole) c.arc(radius, radius, hole, 0, Math.PI * 2, true)
    c.clip()
    c.drawImage(image, radius - center, radius - center)
  }
  circle(focus, 627, 395)
  circle(glass, 620)
}

export default function Camera({ progress, reduced, lens }) {
  const barrel = useRef(null)
  const gearLayer = useRef(null)
  const focusLayer = useRef(null)
  const glassLayer = useRef(null)
  useLayoutEffect(() => {
    prepareLens(lens, gearLayer.current, focusLayer.current, glassLayer.current)
  }, [lens])
  const zoom = useTransform(progress, lensZoom)
  const gear = useTransform(progress, p => 118 * (1 - (1 - p) ** 2))
  const focus = useTransform(progress, p => -63 * Math.sin(p * 1.88))
  const glass = useTransform(progress, p => 5.6 * Math.sin(p * 4.3))
  const opening = useTransform(progress, aperture)
  const opacity = useTransform(progress, [0.77, 0.90], [1, 0])
  const staticOpacity = useTransform(progress, [0.2, 0.7], [1, 0])

  return (
    <div className="camera" aria-hidden="true">
      <motion.div className="barrel" ref={barrel}
        style={reduced ? { opacity: staticOpacity } : { scale: zoom, opacity }}>
        <div className="lens-mount">
          <Dial progress={progress} reduced={reduced} />
          <motion.canvas ref={gearLayer} className="gear" width="1254" height="1254"
            style={{ rotate: reduced ? 0 : gear }} />
          <motion.canvas ref={focusLayer} className="focus" width="1066" height="1066"
            style={{ rotate: reduced ? 0 : focus }} />
          <motion.canvas ref={glassLayer} className="glass" width="800" height="800"
            style={{ rotate: reduced ? 0 : glass }} />
          {!reduced && <>
            <Iris opening={opening} progress={progress} />
            <Reflections progress={progress} />
          </>}
        </div>
      </motion.div>
      <Portal progress={progress} barrel={barrel} reduced={reduced} />
    </div>
  )
}

