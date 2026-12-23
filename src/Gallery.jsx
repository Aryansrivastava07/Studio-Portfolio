import { useLanguage } from './Language'
import { useEffect, useRef, useState } from 'react'
import { Arrow, CloseButton, Modal } from './Navigation'

import { photographs } from './photographs'

const categories = ['All work', 'Weddings', 'Pre-wedding', 'Haldi', 'Portraits']
const num = n => String(n).padStart(2, '0')

function Photograph({ photo, large }) {
  const { t, hi } = useLanguage()
  return <div className={'print' + (photo.sideways ? ' turn' : '')}>
    <img src={photo.src} alt={t(photo.alt)} decoding="async" loading={large ? 'eager' : 'lazy'} />
  </div>
}

function PlayIcon({ playing }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
    <path fill="currentColor" d={playing ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M5 2.7v18.6L21 12Z'}/>
  </svg>
}

function Viewer({ photos, initial, close }) {
  const { t, hi } = useLanguage()
  const [index, setIndex] = useState(initial.index)
  const [playing, setPlaying] = useState(initial.play)
  const swipe = useRef(null)
  const photo = photos[index]
  const advance = delta => {
    setPlaying(false)
    setIndex(i => (i + delta + photos.length) % photos.length)
  }
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex(i => (i + 1) % photos.length), 4200)
    return () => clearInterval(timer)
  }, [playing, photos.length])
  const key = e => {
    if (e.key === 'ArrowRight') advance(1)
    if (e.key === 'ArrowLeft') advance(-1)
    if (e.key === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault()
      setPlaying(value => !value)
    }
  }
  const touchEnd = e => {
    if (!swipe.current) return
    const end = e.changedTouches[0]
    const dx = end.clientX - swipe.current.clientX
    if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - swipe.current.clientY))) advance(dx < 0 ? 1 : -1)
    swipe.current = null
  }
  return <Modal label={t('Photo viewer')} className="viewer" onDismiss={close}>
    <div className="viewer-content" onKeyDown={key}>
      <div className="viewer-head">
        <span className="mono"><b>{num(index + 1)}</b> / {num(photos.length)}</span>
        <button className="slide-play" onClick={() => setPlaying(!playing)}>
          <PlayIcon playing={playing}/> {t(playing ? 'Pause' : 'Play slideshow')}
        </button>
        <CloseButton onClick={close} />
      </div>
      <div className="projection" onTouchStart={e => {swipe.current = e.touches.length === 1 ? e.touches[0] : null}} onTouchEnd={touchEnd}>
        <Photograph key={photo.title} photo={photo} large />
      </div>
      <div className="viewer-foot">
        <div aria-live={playing ? 'off' : 'polite'}>{t(photo.title)}<small className="mono">{t(photo.category)}</small></div>
        <button className="round" aria-label={t('Previous photograph')} onClick={() => advance(-1)}><Arrow angle={180}/></button>
        <button className="round" aria-label={t('Next photograph')} onClick={() => advance(1)}><Arrow/></button>
      </div>
    </div>
  </Modal>
}

export default function Gallery() {
  const { t, hi } = useLanguage()
  const [filter, setFilter] = useState(categories[0])
  const [expanded, setExpanded] = useState(false)
  const [viewer, setViewer] = useState(null)
  const all = filter === categories[0]
  const photos = all ? photographs : photographs.filter(photo => photo.category === filter)
  const selection = expanded ? photos : photos.slice(0, 5)
  return <section className="work-section wrap" aria-labelledby="work-title">
    <div className="work-heading">
      <h2 id="work-title">{t('Selected work')}<sup>{num(photos.length)}</sup></h2>
      <button className="showreel" onClick={() => setViewer({ index: 0, play: true })}>
        <span className="round"><PlayIcon /></span> {t('Play slideshow')}
      </button>
    </div>
    <div className="filters" role="group" aria-label={t('Filter photographs')}>
      {categories.map(category => <button key={category} aria-pressed={category === filter}
        onClick={() => {setFilter(category); setExpanded(false)}}>{t(category)}</button>)}
    </div>
    <div key={filter} className={'prints ' + (all ? 'edit' : 'set set-' + photos.length + ' ' + filter.toLowerCase())}>
      {selection.map((photo,index) =>
        <button key={photo.title} className="frame" data-photo={photographs.indexOf(photo)} aria-label={t('Open') + ' ' + t(photo.title)} aria-haspopup="dialog"
          onClick={() => setViewer({index, play: false})}>
          <Photograph photo={photo} />
          <span className="photo-meta">
            <span>{t(photo.title)}<small className="mono">{t(photo.category)}</small></span>
            <Arrow angle={-45}/>
          </span>
        </button>
      )}
    </div>
    {all && <div className="gallery-more">
      <button className="outlined" aria-expanded={expanded} onClick={() => {
        setExpanded(!expanded)
        if (expanded) document.getElementById('work').scrollIntoView()
      }}>
        {expanded ? t('Show selected work') : hi ? 'सभी ' + photos.length + ' तस्वीरें देखें' : 'View all ' + photos.length + ' photographs'}
        <Arrow angle={expanded ? -90 : 90} />
      </button>
    </div>}
    {viewer && <Viewer photos={photos} initial={viewer} close={() => setViewer(null)} />}
  </section>
}