import { useLayoutEffect, useRef } from 'react'
import { motion, useTransform } from 'motion/react'

// Optical center of the light trail, measured in the full-size studio file.
const ring = { x: 991, y: 665, radius: 480, width: 1999, height: 1333 }
const framing = { width: ring.width, height: ring.height, left: -ring.x, top: -ring.y }
const sparks = Array.from({length: 145}, (_, i) => {
  const z = (i * 71 % 151) / 151
  const x = 306 + 153 * z ** 2
  return <path key={i} transform={'rotate(' + i * 137.508 + ')'}
    d={'M' + x + ' 0h' + (1 + i % 9) * (0.22 + z ** 2)}
    stroke={i % 3 ? '#ff9854' : '#fff7ce'} strokeWidth={0.6 + i % 4 * 0.34}
    opacity={1 - z * 0.73} />
})

function ease(t) {
  const n = Math.min(1, Math.max(0, t))
  return n * n * (3 - 2 * n)
}

function frame(p, { width, height, diameter }) {
  const cover = Math.max(width / (2 * ring.x - 4), height / (2 * ring.y - 4))
  const opening = aperture(p)
  const zoom = lensZoom(p)
  const pupil = diameter * zoom * 0.126 * opening
  const corner = Math.hypot(width, height) / 2 + 2
  const radius = pupil + (corner - pupil) * ease((p - 0.49) / 0.44)
  const max = cover * (1.065 - 0.065 * ease((p - 0.68) / 0.32))
  const field = 0.92 - 0.12 * ease((p - 0.19) / 0.49)
  const natural = radius * field / ring.radius
  const fit = natural / (1 + (natural / max) ** 6) ** (1 / 6)
  return { radius, corner, cover, scale: Math.max(fit, Math.min(max, radius / 652)) }
}

export const lensZoom = p => Math.exp(2.04 * Math.min(0.84, p) ** 1.52)
export const aperture = p => 0.306 + 0.694 * ease((p - 0.07) / 0.51)

export default function Portal({ progress, barrel, reduced }) {
  const windowRef = useRef(null)
  const sky = useRef(null)
  const atmosphere = useRef(null)

  // Scale a fixed, rounded viewport and counter-scale the landscape inside it.
  // This keeps the crop on the compositor instead of repainting a clip path.
  useLayoutEffect(() => {
    const pane = windowRef.current
    let bounds
    function render(p) {
      const {radius, corner, cover, scale} = frame(p, bounds)
      const windowScale = Math.max(0.001, (reduced ? corner : radius) / 300)
      const transform = 'scale(' + windowScale + ')'
      sky.current.style.transform = 'scale(' + (reduced ? cover : scale) / windowScale + ')'
      pane.style.transform = transform
      if (atmosphere.current) atmosphere.current.style.transform = transform
    }
    const measure = () => {
      const {width, height} = pane.parentElement.getBoundingClientRect()
      // On ultra-wide displays keep the entire ring inside the frame.
      // The original full-bleed photo continues under the feathered sides.
      const fit = Math.min(1, height * (2 * ring.x - 4) / (1190 * width))
      sky.current.style.setProperty('--ring-fit', fit)
      bounds = { width, height, diameter: parseFloat(getComputedStyle(barrel.current).width) }
      render(progress.get())
    }
    const observer = new ResizeObserver(measure)
    observer.observe(pane.parentElement)
    observer.observe(barrel.current)
    measure()
    const unsubscribe = progress.on('change', render)
    return () => { unsubscribe(); observer.disconnect() }
  }, [barrel, progress, reduced])
  const opacity = useTransform(progress, [0.08, 0.21, 0.41], [0, 0.72, 1])
  const fade = useTransform(progress, [0.2, 0.82], [0, 1])
  const light = useTransform(progress, [0.19, 0.39, 0.57, 0.79], [0, 0.24, 0.92, 0])
  const burst = useTransform(progress, [0.30, 0.54, 0.76], [0, 1, 0])
  const spin = useTransform(progress, [0.23, 0.84], [-17, 12])
  const haze = useTransform(progress, [0.43, 0.87, 1], [0, 0.55, 0.34])

  return (
    <>
      <motion.div className="window" ref={windowRef} style={{opacity: reduced ? fade : opacity}}>
        <div className="sky" ref={sky}>
          <img src="/work/photo9.jpg" className="scenery" alt="" style={framing} />
          <img src="/work/photo9.jpg" className="wide-ring" alt="" style={framing} />
        </div>
      </motion.div>
      <motion.div className="vignette" style={{opacity: reduced ? fade : haze}} />
      {!reduced && <>
        <motion.div className="atmosphere" ref={atmosphere} style={{ opacity: light }}>
          <div className="portal-edge" />
          <motion.svg viewBox="-300 -300 600 600" className="glints"
            style={{ opacity: burst, rotate: spin }}>
            {sparks}
          </motion.svg>
          <div className="edge-glare" />
        </motion.div>
      </>}
    </>
  )
}