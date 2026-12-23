import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { animate, cancelFrame, frame, useMotionValue } from 'motion/react'

const clamp = t => Math.max(0, Math.min(1, t))
const tau = 2 * Math.PI
// The integral of a raised cosine is flat at both ends. Overlapping wheel
// impulses add together without restarting an easing curve at every notch.
function remaining(t) {
  return 1 - t + Math.sin(tau * t) / tau
}

export default function useTimeline(container, reduced, duration) {
  const progress = useMotionValue(0)
  const [playing, setPlaying] = useState(false)
  const [distance, setDistance] = useState(window.innerHeight * 3)
  const extent = useRef(distance)
  const player = useRef(null)
  const reset = useRef(null)

  const stop = useCallback(() => {
    if (!player.current) return
    player.current.stop()
    player.current = null
    reset.current(progress.get())
    setPlaying(false)
  }, [progress])

  useLayoutEffect(() => {
    const samples = []
    let target = 0
    let touch = false
    let durationMs = 0

    function paint({ timestamp }) {
      const now = document.timeline.currentTime ?? timestamp
      let next = target
      let active = 0
      for (const sample of samples) {
        const t = Math.max(0, (now - sample.start) / sample.duration)
        if (t >= 1) continue
        next -= sample.delta * remaining(t)
        samples[active++] = sample
      }
      samples.length = active
      progress.set(clamp(next))
      if (active) frame.read(paint)
    }

    reset.current = value => {
      cancelFrame(paint)
      samples.length = 0
      target = value
      progress.set(value)
    }

    function scroll() {
      if (player.current) return
      const next = clamp(window.scrollY / extent.current)
      if (next === target) return
      if (reduced) return reset.current(next)
      // Keep one response time throughout a gesture, including its inertia.
      // Fine trackpad steps need less smoothing than discrete wheel clicks.
      if (!samples.length) {
        const pixels = Math.abs(next - target) * extent.current
        durationMs = touch ? 135 : pixels < 32 ? 180 : 330
      }
      samples.push({
        delta: next - target,
        start: document.timeline.currentTime ?? performance.now(),
        duration: durationMs,
      })
      target = next
      frame.read(paint)
    }

    let measured = false
    function measure() {
      // The gallery continues below the pinned intro. Only the track controls
      // the lens, even when filters or service details change the page height.
      const max = Math.max(1, container.current.clientHeight - window.innerHeight)
      if (measured && max === extent.current) return
      measured = true
      extent.current = max
      setDistance(max)
      if (!player.current) reset.current(clamp(window.scrollY / max))
    }
    function wheel() {
      touch = false
      stop()
    }
    function drag() {
      touch = true
      stop()
    }
    function key(event) {
      if (event.key === ' ' && event.target instanceof HTMLButtonElement) return
      if (['Escape', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'End', 'Home', ' '].includes(event.key)) wheel()
    }
    function jump() {
      // Anchor navigation skips the scroll sequence, including on return.
      stop()
      reset.current(clamp(window.scrollY / extent.current))
    }
    const resize = new ResizeObserver(measure)
    resize.observe(container.current)
    measure()
    window.addEventListener('hashchange', jump)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', scroll, {passive: true})
    window.addEventListener('wheel', wheel, {passive: true})
    window.addEventListener('touchmove', drag, {passive: true})
    window.addEventListener('keydown', key)
    return () => {
      cancelFrame(paint)
      stop()
      resize.disconnect()
      window.removeEventListener('hashchange', jump)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('touchmove', drag)
      window.removeEventListener('keydown', key)
    }
  }, [progress, reduced, stop, container])

  function seek(target, seconds, isIntro = false) {
    stop()
    const start = progress.get()
    reset.current(start)
    function update(t) {
      // Keep the animation at subpixel precision during playback. Native scroll
      // is only the position to resume from when the user takes over.
      window.scrollTo(0, extent.current * t)
      progress.set(t)
    }
    if ((reduced && !isIntro) || seconds <= 0 || target === start) {
      update(target)
      reset.current(target)
      return
    }
    setPlaying(isIntro)
    player.current = animate(start, target, {
      duration: seconds, ease: isIntro ? 'linear' : 'easeInOut',
      onUpdate: update,
      onComplete: () => {
        player.current = null
        reset.current(target)
        setPlaying(false)
      },
    })
  }

  function play() {
    if (playing) return stop()
    if (progress.get() > 0.996) {
      window.scrollTo(0, 0)
      reset.current(0)
    }
    seek(1, duration * (1 - progress.get()), true)
  }
  return { progress, playing, distance, seek, play, stop }
}