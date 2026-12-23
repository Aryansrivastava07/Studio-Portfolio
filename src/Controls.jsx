import { useLanguage } from './Language'
import { useEffect, useRef, useState } from 'react'
import { useMotionValueEvent } from 'motion/react'

// A low chord with slightly detuned overtones. The lens position opens the filter.
function ambience() {
  const context = new AudioContext()
  const output = context.createGain()
  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.Q.value = 0.8
  output.gain.value = 0
  filter.connect(output).connect(context.destination)

  for (const [index, frequency] of [55, 82.41, 110.25, 164.65, 219.9, 277.18, 329.95, 440.5].entries()) {
    const tone = context.createOscillator()
    const level = context.createGain()
    level.gain.value = 0.05 / (1 + index * 0.35)
    tone.type = index < 3 ? 'triangle' : 'sine'
    tone.frequency.value = frequency
    tone.connect(level).connect(filter)
    tone.start()
  }
  return {
    open: p => filter.frequency.setTargetAtTime(125 + 1150 * p * p, context.currentTime, 0.18),
    play() {
      context.resume()
      output.gain.setTargetAtTime(1, context.currentTime, 0.22)
    },
    close() {
      output.gain.setTargetAtTime(0, context.currentTime, 0.055)
      setTimeout(() => context.close(), 330)
    },
  }
}

export function Sound({ progress }) {
  const { t, hi } = useLanguage()
  const synth = useRef(null)
  const [enabled, setEnabled] = useState(false)
  useMotionValueEvent(progress, 'change', p => synth.current?.open(p))
  useEffect(() => () => synth.current?.close(), [])

  function toggle() {
    if (enabled) {
      synth.current.close()
      synth.current = null
    } else {
      synth.current = ambience()
      synth.current.open(progress.get())
      synth.current.play()
    }
    setEnabled(!enabled)
  }

  return (
    <button className="sound" aria-label={t('Sound')} aria-pressed={enabled} onClick={toggle}>
      <span className="wave" aria-hidden="true">
        {[5, 11, 18, 8, 14, 6].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: -i * 0.32 + 's' }} />
        ))}
      </span>
      {t(enabled ? 'Sound on' : 'Sound off')}
    </button>
  )
}

export function Fullscreen() {
  const { t, hi } = useLanguage()
  const [active, setActive] = useState(false)
  useEffect(() => {
    const sync = () => setActive(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])
  if (!document.fullscreenEnabled) return null

  async function toggle() {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }

  return (
    <button className="fullscreen" aria-label={t(active ? 'Exit fullscreen' : 'Enter fullscreen')} onClick={toggle}>
      <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d={active ? 'M1 6h5V1m8 0v5h5M1 14h5v5m8 0v-5h5' : 'M2 7V2h5m6 0h5v5M2 13v5h5m6 0h5v-5'} />
      </svg>
    </button>
  )
}