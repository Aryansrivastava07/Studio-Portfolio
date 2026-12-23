import { useLanguage } from './Language'
import { useEffect, useLayoutEffect, useState } from 'react'
import Hero from './Hero'
import Services from './Services'
import Gallery from './Gallery'
import { Arrow, Brand, Menu, Navigation, dial, phone, whatsapp } from './Navigation'

const offerings = [
  {
    name: 'Wedding photography',
    detail: 'Up to 12 hours of wedding coverage, from the first preparations to the last dance. We combine family portraits with candid photographs of the rituals and deliver a curated, high-resolution gallery.',
  },
  {
    name: 'Wedding films',
    detail: 'Choose a short cinematic highlight film, extended HD video coverage of the ceremony, or both. Tell us which rituals, performances and speeches you want to see in full.',
  },
  {
    name: 'Pre-wedding shoots',
    detail: 'A relaxed session for the two of you, indoors or out. We help you choose locations, plan your looks and make a set of edited photographs for invitations, announcements and albums.',
  },
  {
    name: 'Portraits & events',
    detail: 'Book an individual or family portrait, or bring us along for candid coverage of your engagement, haldi, mehndi, reception or cultural celebration. We work in the studio and on location.',
  },
  {
    name: 'Drone & event display',
    detail: 'Add aerial views of your venue and outdoor celebrations where flying is permitted. We can also set up an LCD display at the venue for guests to follow the ceremony.',
  },
  {
    name: 'Commercial shoots',
    detail: 'For businesses, we photograph products, teams and corporate events. Share where you plan to use the images so we can plan the lighting, framing and shot list with you.',
  },
]

const address = 'Near Hanuman Mandir, Gandhi Nagar, Pukhrayan, Kanpur Dehat, Uttar Pradesh, India'
const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Aryan Studio, ' + address)

function About() {
  const { t, hi } = useLanguage()
  return <section className="about wrap" id="studio" aria-labelledby="studio-title">
    <div className="about-copy">
      <div className="eyebrow mono">{t('Pukhrayan, Uttar Pradesh')}</div>
      <h2 id="studio-title">{t('The studio')}</h2>
      <p>{t('For over a decade, we’ve photographed weddings and made films for families in Pukhrayan and across Kanpur Dehat.')}</p>
      <p>{t('We make time for the family portrait and keep the camera rolling when everyone breaks into laughter. Both belong in your story.')}</p>
      <a className="text-link" href="#contact">{t('Meet us in Pukhrayan')} <Arrow angle={45} /></a>
    </div>
    <figure className="studio-print">
      <img src="/work/photo1.jpg" loading="lazy" decoding="async" alt={t('A bride and groom in a sunlit field')} />
      <figcaption className="mono">Aryan Studio &nbsp; / &nbsp; {t('Weddings')}</figcaption>
    </figure>
  </section>
}

function today() {
  return new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Kolkata'}).format(new Date())
}

function Booking({ service, onChoose }) {
  const { t, hi } = useLanguage()
  const [error, setError] = useState('')
  function enquire(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const read = key => data.get(key).trim()
    const phoneValue = read('phone').replace(/[०-९]/g, n => String(n.charCodeAt(0)-2406))
    const digits = phoneValue.replace(/\D/g, '')
    if (!read('name')) return setError('Please add your name.')
    if (!/^[+0-9().\s-]+$/.test(phoneValue) || digits.length < 7 || digits.length > 15) return setError('Please check your phone number, including your area code.')
    if (read('date') && read('date') < today()) return setError('Please choose today or a future date.')
    const message = (hi ? [
      'नमस्ते आर्यन स्टूडियो, मेरा नाम ' + read('name') + ' है।',
      'कृपया उपलब्धता और शुल्क की जानकारी दें।',
      'सेवा — ' + t(service),
      read('date') && 'तारीख — ' + read('date').split('-').reverse().join('/'),
      read('venue') && 'स्थान — ' + read('venue'),
      'फ़ोन — ' + read('phone'),
      read('email') && 'ईमेल — ' + read('email'),
      read('details'),
    ] : [
      'Hello Aryan Studio, I’m ' + read('name') + '.',
      'Could you share your availability and pricing?',
      'Service — ' + service,
      read('date') && 'Date — ' + read('date').split('-').reverse().join('/'),
      read('venue') && 'Location — ' + read('venue'),
      'Phone — ' + read('phone'),
      read('email') && 'Email — ' + read('email'),
      read('details'),
    ]).filter(Boolean).join('\n')
    setError('')
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }
  return <form aria-label={t('Shoot enquiry')} onSubmit={enquire} onChange={() => setError('')}>
    <label>{t('Name')} *<input name="name" placeholder={t('Your full name')} required maxLength={75} autoComplete="name" /></label>
    <label>{t('Phone')} *<input name="phone" type="tel" placeholder="+91 00000 00000" autoComplete="tel"
      maxLength={22} required /></label>
    <label className="wide">{t('Email')}<input name="email" type="email" autoComplete="email" placeholder={t('Email address (optional)')} maxLength={120} /></label>
    <label className="wide">{t('Service')} *
      <select name="service" value={service} required onChange={e => onChoose(e.target.value)}>
        <option value="" disabled>{t('Choose a service')}</option>
        {offerings.map(({name}) => <option key={name} value={name}>{t(name)}</option>)}
        <option value="Custom package">{t('Custom package')}</option>
      </select>
    </label>
    <label>{t('Event date')}<input name="date" type="date" min={today()} /></label>
    <label>{t('Location')}<input name="venue" placeholder={t('City or venue')} maxLength={100} /></label>
    <label className="wide">{t('Details')}<textarea name="details" rows="2" placeholder={t('Tell us about your plans')} maxLength={500} /></label>
    {error && <div className="form-error wide" role="alert">{t(error)}</div>}
    <div className="wide submit-area">
      <button className="send" type="submit">{t('Continue to WhatsApp')} <Arrow angle={-45} /></button>
      <small>{t('You’ll review and send your enquiry in WhatsApp. Your date is confirmed by the studio.')}</small>
    </div>
  </form>
}

function Contact(props) {
  const { t, hi } = useLanguage()
  return <section className="contact wrap" id="contact" aria-labelledby="contact-title">
    <div className="contact-copy">
      <div className="eyebrow mono">{t('Bookings & enquiries')}</div>
      <h2 id="contact-title">{t('Let’s talk')}<em>.</em></h2>
      <a className="call" href={dial}>{phone}</a>
      <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">{t('Chat on WhatsApp')} <Arrow angle={-45}/></a>
      <address>{t('Near Hanuman Mandir, Gandhi Nagar')}<br/>{t('Pukhrayan, Kanpur Dehat')}<br/>{t('Uttar Pradesh, India')}</address>
      <a className="text-link" href={maps} target="_blank" rel="noreferrer">{t('Get directions')} <Arrow angle={-45}/></a>
    </div>
    <Booking {...props} />
  </section>
}

export default function Studio({ lens }) {
  const { t, hi } = useLanguage()
  const [menu, setMenu] = useState(false)
  const [service, choose] = useState('')
  const open = () => setMenu(true)
  // Keep the old public links useful on both hosts. The hero mounts after
  // decoding, when the browser has already tried to follow the initial hash.
  useLayoutEffect(() => {
    const path = location.pathname.replace(/\/$/, '').split('/').at(-1)
    const target = location.hash.slice(1) || ({portfolio:'work', services:'services', contact:'contact'})[path]
    if (target) document.getElementById(target)?.scrollIntoView()
  }, [])
  useEffect(() => {
    const close = () => setMenu(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])
  return <>
    <a className="skip" href="#work">{t('Skip to portfolio')}</a>
    <main>
      <Hero lens={lens} openMenu={open} />
      <div className="portfolio" id="work">
        <Navigation openMenu={open} />
        <Gallery />
        <div className="paper">
          <About />
          <Services items={offerings} onChoose={choose} />
        </div>
        <Contact service={service} onChoose={choose} />
        <footer className="credits">
          <Brand />
          <small className="mono">© {new Date().getFullYear()} Aryan Studio</small>
          <a className="text-link" href="#home">{t('Back to top')} <Arrow angle={-90}/></a>
        </footer>
      </div>
    </main>
    {menu && <Menu close={() => setMenu(false)} />}
  </>
}