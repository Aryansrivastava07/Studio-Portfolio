import { useLanguage, LanguageButton } from './Language'
import { useEffect, useRef } from 'react'

export const phone = '+91 94515 45987'
export const dial = 'tel:+919451545987'
export const whatsapp = 'https://wa.me/919451545987'
const links = [['work', 'Portfolio'], ['studio', 'Studio'], ['services', 'Services'], ['contact', 'Contact']]

export function Arrow({ angle = 0 }) {
  return <svg aria-hidden="true" className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" style={{transform: 'rotate(' + angle + 'deg)'}}>
    <path d="M3.5 12h17M12 3.5l8.5 8.5-8.5 8.5"/>
  </svg>
}

export function Brand({ onClick }) {
  const { t, hi } = useLanguage()
  return <a className="brand" href="#home" aria-label={t('Aryan Studio home')} onClick={onClick}>
    <span className="brand-mark" />Aryan Studio
  </a>
}

export function MenuButton({ onClick }) {
  const { t, hi } = useLanguage()
  return <button className="menu-button" aria-haspopup="dialog" onClick={onClick}>
    {t('Menu')} <span aria-hidden="true" />
  </button>
}

export function Modal({ label, className, onDismiss, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog ref={ref} aria-label={label} className={className} onCancel={onDismiss}>
    {children}
  </dialog>
}

export function CloseButton({ onClick }) {
  const { t, hi } = useLanguage()
  return <button className="round close" aria-label={t('Close')} onClick={onClick}>
    <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="m5 5 14 14M19 5 5 19"/>
    </svg>
  </button>
}

export function Menu({ close }) {
  const { t, hi } = useLanguage()
  return <Modal className="menu" label={t('Site menu')} onDismiss={close}>
    <div className="menu-bar"><Brand onClick={close}/><CloseButton onClick={close}/></div>
    <div className="menu-body">
      <nav aria-label={t('Main')}>
        {links.map(([id, name], i) =>
          <a key={id} href={'#' + id} onClick={close}>
            <span className="mono">0{i + 1}</span>{t(name)}<Arrow angle={-45} />
          </a>)}
      </nav>
      <div className="menu-picture">
        <img src="/work/photo6.jpg" alt={t('Couple lying together under the trees')} />
        <div className="mono">{t('Pukhrayan, India')}</div>
      </div>
    </div>
    <div className="menu-bar menu-tail">
      <a href={dial}>{phone}</a>
      <a href="#contact" onClick={close} className="text-link">{t('Book a shoot')} <Arrow angle={-45}/></a>
    </div>
  </Modal>
}

export function Navigation({ openMenu }) {
  const { t, hi } = useLanguage()
  return <nav className="site-nav" aria-label={t('Portfolio navigation')}>
    <Brand />
    <div className="nav-links">
      {links.slice(0,3).map(([id,name]) => <a href={'#' + id} key={id}>{t(name)}</a>)}
    </div>
    <div className="nav-actions"><LanguageButton />
      <a href="#contact" className="text-link">{t('Book a shoot')} <Arrow angle={-45} /></a>
      <MenuButton onClick={openMenu} />
    </div>
  </nav>
}