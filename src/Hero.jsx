import { useLanguage, LanguageButton } from './Language'
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react'
import { Parallax } from 'react-scroll-parallax'
import Collage from './Collage'
import Camera from './Camera'
import useTimeline from './useTimeline'
import { Sound, Fullscreen } from './Controls'
import { Brand, MenuButton, Arrow } from './Navigation'

const duration = 12
const lensEnd = 2 / 3
const framing = [1, 1.085]

// Each column is one digit wide. Only translate the columns that change.
function Digit({ value, tens = false }) {
  const y = useTransform(value, n => -10 * (tens ? Math.floor(n / 10) : n % 10) + '%')
  return <span className="digit"><motion.span style={{ y }}>0123456789</motion.span></span>
}

function Timecode({ progress }) {
  const seconds = useTransform(progress, p => Math.floor(Math.round(p * duration * 24) / 24))
  const frames = useTransform(progress, p => Math.round(p * duration * 24) % 24)
  return <div className="recording mono" aria-hidden="true">
    <span className="rec">REC</span>
    <span className="timecode">00:00:<Digit value={seconds} tens /><Digit value={seconds} />:<Digit value={frames} tens /><Digit value={frames} /></span>
  </div>
}

function SequenceButton({ progress, playing, finished, onClick }) {
  const { t, hi } = useLanguage()
  const title = t(playing ? 'Pause' : finished ? 'Replay' : 'Play intro')
  return (
    <button className="sequence" onClick={onClick} aria-label={title}>
      <span className="preview">
        <img src="/work/photo9.jpg" alt="" />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d={playing ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M5 2.7v18.6L21 12Z'} />
        </svg>
        <motion.span className="preview-playhead" style={{scaleX: progress}} />
      </span>
      <span className="sequence-text">{title}<small className="mono">00:{duration}</small></span>
    </button>
  )
}

function Viewfinder({ progress, distance, reduced }) {
  const opacity = useTransform(progress, [0.035, 0.2], [1, 0])
  const stop = useTransform(progress, p => Math.round(80 - 66 * Math.min(1, p / 0.52)))
  return (
    <motion.div aria-hidden="true" style={{opacity}}>
      <Parallax className="viewfinder" disabled={reduced} startScroll={0} endScroll={distance * 0.24}
        scale={framing} easing="easeInQuad">
        <i /><i /><i /><i />
        <div className="detail focal mono">
          <svg viewBox="0 0 22 16" aria-hidden="true">
            <path d="M1 4h4V2h4v12H5v-2H1zm8-1h6v10H9m6-11h6v12h-6zM18 3v10" />
          </svg>
          35 MM
        </div>
        <div className="detail f-stop mono">
          <svg viewBox="-11 -11 22 22" aria-hidden="true">
            <circle r="9.5" />
            {Array.from({length:6}, (_, i) => <path key={i} d="M-2.2 -3.8H8.6" transform={'rotate(' + i * 60 + ')'} />)}
          </svg>
          <span className="timecode">T<Digit value={stop} tens />.<Digit value={stop} /></span>
        </div>
      </Parallax>
    </motion.div>
  )
}

function Title({ progress, reduced }) {
  const opacity = useTransform(progress, [0.035, 0.24], [1, 0])
  const spread = useTransform(progress, [0, 0.32], ['0%', '53%'], {ease: t => t ** 1.35})
  return (
    <motion.h1 className="title" style={{opacity, '--spread': reduced ? '0%' : spread}} aria-label="Aryan Studio">
      {['Aryan', 'Studio'].map(word => (
        <div key={word} className="word">
          <svg viewBox="0 0 400 200" aria-hidden="true" preserveAspectRatio="none">
            <text x="0" y="198" textLength="400" lengthAdjust="spacingAndGlyphs">{word.toUpperCase()}</text>
          </svg>
        </div>
      ))}
    </motion.h1>
  )
}

export default function Hero({ lens, openMenu }) {
  const { t, hi } = useLanguage()
  const reduced = useReducedMotion()
  const container = useRef(null)
  const { progress, playing, distance, seek, play, stop } = useTimeline(container, reduced, duration)
  // Hold the fully opened photograph still for the dim and gallery reveal.
  const lensProgress = useTransform(progress, [0, lensEnd], [0, 1])
  const [finished, setFinished] = useState(false)
  const [dark, setDark] = useState(false)
  const timing = useRef({ last: 0, slow: 0, simplified: false })
  const introOpacity = useTransform(lensProgress, [0.02, 0.22], [1, 0])
  const captionOpacity = useTransform(progress, [0.84, 0.98], [0, 1])
  const captionRise = useTransform(progress, [0.84, 1], [24, 0])
  const shade = useTransform(lensProgress, [0.08, 0.22, 0.33], [0, 0.35, 1])
  const scrim = useTransform(lensProgress, [0.21, 0.29, 0.78, 0.94], [0, 1, 1, 0.68])
  const hint = useTransform(progress, [0.04, 0.107, 0.995, 1], [1, 0, 0, 1])
  const hintEvents = useTransform(hint, opacity => opacity > 0.25 ? 'auto' : 'none')

  useMotionValueEvent(progress, 'change', p => {
    if (dark !== (p > lensEnd * 0.23)) setDark(p > lensEnd * 0.23)
    if (finished !== (p > 0.996)) setFinished(p > 0.996)
    // Leave the lens, aperture and landscape intact on slower graphics chips.
    // Drop only the decorative layers if several frames miss the budget.
    const track = timing.current
    if (track.simplified || reduced) return
    const now = document.timeline.currentTime ?? performance.now()
    const dt = now - track.last
    track.last = now
    if (dt <= 0 || dt > 200) return
    track.slow = Math.max(0, track.slow + (dt > 28 ? 2 : -1))
    if (track.slow >= 10) {
      track.simplified = true
      container.current.classList.add('simplified')
    }
  })

  return (
    <div id="home" ref={container} className="scroll-track">
      <section className={'stage' + (dark ? ' light-ink' : '')} aria-label={t('Aryan Studio intro')}>
        <motion.div aria-hidden="true" className="shade" style={{opacity: shade}} />
        <Viewfinder progress={lensProgress} distance={distance * lensEnd} reduced={reduced} />
        <Title progress={lensProgress} reduced={reduced} />
        <Camera lens={lens} progress={lensProgress} reduced={reduced} />
        <Collage progress={progress} reduced={reduced} />
        <motion.div aria-hidden="true" className="scrim" style={{ opacity: scrim }} />
        <header>
          <Brand onClick={event => { event.preventDefault(); seek(0, 1.2) }} />
          <Timecode progress={progress} />
          <div className="tools">
            <LanguageButton />
            <Sound progress={progress} />
            <Fullscreen />
            <MenuButton onClick={() => { stop(); openMenu() }} />
          </div>
        </header>
        <footer>
          <div className="caption">
            <motion.p style={{ opacity: introOpacity }}>{t('Photography & films')}<br/>
              <a className="work-shortcut" href="#work" onClick={stop} inert={dark}>{t('View work')} <Arrow angle={45} /></a>
            </motion.p>
            <motion.div className="end-title" style={{ opacity: captionOpacity, y: reduced ? 0 : captionRise }}>
              <span className="mono">Aryan Studio</span>
              {t('Weddings')}
            </motion.div>
          </div>
          <motion.button className="scroll-hint mono" style={{ opacity: hint, pointerEvents: hintEvents }}
            onClick={() => {
              if (finished) { stop(); location.hash = 'work'; document.getElementById('work').scrollIntoView() }
              else seek(1, 4.8)
            }}>
            <span className="mouse" aria-hidden="true" />
            {t(finished ? 'View portfolio' : 'Scroll to explore')}
          </motion.button>
          <SequenceButton progress={progress} playing={playing} onClick={play} finished={finished} />
        </footer>
      </section>
    </div>
  )
}