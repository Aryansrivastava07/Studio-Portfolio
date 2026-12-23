import { memo, useEffect, useRef } from 'react'
import { motion, useTransform } from 'motion/react'
import { photographs } from './photographs'

const clips = {
  petals: { src: '/films/petals.mp4', poster: photographs[2].src },
  twilight: { src: '/films/twilight.mp4', poster: photographs[5].src },
  vows: { src: '/films/vows.mp4', poster: photographs[4].src },
}

// Each strip has room for a complete frame behind both screen edges.
// Randomise once on entry, inside staggered slots that keep neighbours apart.
// Each slot gives the media, right edge, vertical centre, width and height.
const vary = n => n * (Math.random() * 2 - 1)
const travel = 158
const rows = [
  { seconds: 81, slots: [
    [1, 16, 25, 11, 24], ['petals', 42, 21, 21, 19],
    [13, 65, 25, 16, 15], [7, 97, 22, 22, 22],
    [9, 119, 27, 15, 16], [5, 149, 20, 20, 18],
  ]},
  { seconds: 65, slots: [
    [10, 6, 47, 18, 20], [3, 35, 52, 21, 22],
    [0, 62, 48, 17, 18], ['twilight', 96, 50, 23, 21],
    [11, 117, 46, 11, 21], [4, 143, 52, 18, 17],
  ]},
  { seconds: 74, slots: [
    [6, 18, 74, 12, 23], [14, 47, 77, 21, 17],
    [8, 72, 72, 16, 18], ['vows', 102, 76, 22, 24],
    [12, 125, 71, 16, 16], [2, 151, 77, 19, 21],
  ]},
].map(({seconds,slots}, row) => slots.map(([id, right, y, width, height], col) => ({
  id,
  mask: (col + row * 3) % 4 + 1,
  style: {
    '--position': right + vary(1.3),
    '--size': width * 1.09 + vary(.8),
    '--height': height * 1.09 + vary(1.5),
    '--tilt': vary(3.6) + 'deg',
    '--seconds': seconds + 's',
    top: y + vary(1.75) + '%',
  },
})))

// Keep video decoding independent from the display's refresh rate. Composite
// the canvas with the stills and update it only when a decoded frame arrives.
function Film({ clip }) {
  const source = useRef(null)
  const picture = useRef(null)
  const native = !('requestVideoFrameCallback' in HTMLVideoElement.prototype)
  useEffect(() => {
    if (native) return
    const video = source.current
    const canvas = picture.current
    const context = canvas.getContext('2d')
    let callback
    function draw() {
      if (video.readyState >= 2) context.drawImage(video, 0, 0, canvas.width, canvas.height)
      callback = video.requestVideoFrameCallback(draw)
    }
    callback = video.requestVideoFrameCallback(draw)
    return () => video.cancelVideoFrameCallback(callback)
  }, [native])
  return <>
    <video ref={source} src={clip.src} poster={clip.poster} preload="none" muted playsInline loop
      tabIndex={-1} hidden={!native} disablePictureInPicture />
    {!native && <>
      <img className="film-poster" alt="" src={clip.poster} decoding="async" />
      <canvas ref={picture} width="480" height="300" />
    </>}
  </>
}

function Tile({ slot, reduced }) {
  const { id, mask, style } = slot
  const clip = clips[id]
  const photo = photographs[id]
  return <div className="floating-frame" style={style}>
    <div className={'feather edge-' + mask} data-photo={id}>
      {clip && !reduced
        ? <Film clip={clip} />
        : <div className={'print' + (photo?.sideways ? ' turn' : '')}>
            <img alt="" src={clip?.poster ?? photo.src} draggable={false} decoding="async" fetchPriority="low" />
          </div>}
    </div>
  </div>
}

function Strip({ slots, progress, index, reduced }) {
  const start = [.843, .83, .858][index]
  const opacity = useTransform(progress, [start, start + .057, start + .124], [0, .36, 1])
  return <motion.div className="film-strip" style={{opacity}}>
    {slots.map(slot => <Tile key={slot.id} slot={slot} reduced={reduced}/>)}
  </motion.div>
}

function Collage({ progress, reduced }) {
  const root = useRef(null)
  const dim = useTransform(progress, [.70, .815], [0, .56], { ease: t => t * t * (3 - 2 * t) })
  useEffect(() => {
    if (reduced) return
    const el = root.current
    const videos = Array.from(el.querySelectorAll('video'))
    let near = progress.get() > .68
    let visible = false
    let running = false
    const update = () => {
      const next = near && visible && !document.hidden
      if (next === running) return
      running = next
      el.classList.toggle('moving', running)
      for (const video of videos) {
        // Muted inline playback can still be disabled by battery saver.
        // In that case keep the matching poster in the moving strip.
        if (running) video.play().catch(() => {})
        else video.pause()
      }
    }
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio > .01
      update()
    }, { threshold: .01 })
    observe.observe(el)
    const unsubscribe = progress.on('change', p => {
      if (near !== (p > .68)) {
        near = p > .68
        update()
      }
    })
    document.addEventListener('visibilitychange', update)
    return () => {
      unsubscribe()
      observe.disconnect()
      document.removeEventListener('visibilitychange', update)
      videos.forEach(video => video.pause())
    }
  }, [progress, reduced])
  return <div ref={root} className="collage" aria-hidden="true" style={{'--travel': travel}}>
    <motion.div className="lens-dim" style={{ opacity: dim }} />
    <div className="floating-work">
      {rows.map((slots,index) => <Strip key={index} index={index} slots={slots} progress={progress} reduced={reduced} />)}
    </div>
  </div>
}

export default memo(Collage)