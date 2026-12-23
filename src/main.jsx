import { LanguageProvider } from './Language'
import '@fontsource-variable/noto-sans-devanagari'
import { createRoot } from 'react-dom/client'
import { ParallaxProvider } from 'react-scroll-parallax'
import '@fontsource/barlow-condensed/latin-800.css'
import './styles.css'
import './portfolio.css'
import './collage.css'
import Studio from './Studio'

function preload(src) {
  const image = new Image()
  image.src = src
  return image
}

async function start() {
  const lens = preload('/prime.webp')
  const scene = preload('/work/photo9.jpg')
  // The first wheel event should only move layers, never start downloading them.
  await Promise.allSettled([
    lens.decode(), scene.decode(),
    document.fonts.load('800 30px "Barlow Condensed"'),
    document.fonts.load('500 16px Inter'),
  ])
  createRoot(document.getElementById('root')).render(
    <ParallaxProvider>
      <LanguageProvider><Studio lens={lens} /></LanguageProvider>
    </ParallaxProvider>,
  )
}

start()