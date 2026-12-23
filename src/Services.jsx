import { useLanguage, details } from './Language'
import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useSpring, useTransform } from 'motion/react'
import { Arrow } from './Navigation'
import './services.css'

const equipment = ['Mirrorless camera', 'Cinema camera', 'Prime lens', 'Flash', 'Camera drone', 'Studio light']
const count = equipment.length
const number = i => String(i+1).padStart(2,'0')
const ease = t => t*t*(3-2*t)

function Service({ item, index, position, active, onChoose }) {
  const { t, hi } = useLanguage()
  const side = index % 2 ? -1 : 1
  const range = [index-.9,index-.1,index+.1,index+.9]
  const x = useTransform(position, range, [side*100,0,0,side*100].map(x=>x+'%'), {ease})
  const rotate = useTransform(position, range, [-68,0,0,68], {ease})
  const scale = useTransform(position,[index-.55,index,index+.55],[.68,1,.68],{ease})
  const opacity = useTransform(position,[index-.57,index-.43,index+.43,index+.57],[0,1,1,0],{ease})
  const textOpacity = useTransform(position,[index-.45,index-.17,index+.17,index+.45],[0,1,1,0],{ease})
  const shift = useTransform(position,range,[side*75,0,0,side*75],{ease})
  return <article className={'service-scene'+(side===-1?' reversed':'')} inert={!active}>
    <motion.div className="instrument" style={{x,rotate,scale,opacity}} aria-hidden="true">
      <div className={'gear-photo gear-'+index}>
        <img src="/equipment.png" loading="lazy" decoding="async" alt=""
          style={{left: -(index%3)*100+'%', top:index<3?'0':'-100%'}}/>
      </div>
    </motion.div>
    <motion.div className="service-copy" style={{x:shift,opacity:textOpacity}}>
      <div className="eyebrow mono">{number(index)} &nbsp; / &nbsp; {t(equipment[index])}</div>
      <h3>{t(item.name)}</h3>
      <p>{hi ? details[index] : item.detail}</p>
      <a href="#contact" className="text-link" onClick={()=>onChoose(item.name)}>{t('Enquire now')} <Arrow angle={45}/></a>
    </motion.div>
  </article>
}

export default function Services({ items, onChoose }) {
  const { t, hi } = useLanguage()
  const [flat,setFlat] = useState(false)
  useLayoutEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce), (max-height: 585px), (max-width: 700px) and (max-height: 710px)')
    const sync=()=>setFlat(media.matches)
    sync()
    media.addEventListener('change',sync)
    return ()=>media.removeEventListener('change',sync)
  },[])
  const track = useRef(null)
  const stage = useRef(null)
  const [active,setActive] = useState(0)
  const position = useSpring(0,{ stiffness:130, damping:23, restDelta:.0001 })
  useMotionValueEvent(position,'change',v=>setActive(Math.round(v)))
  const metrics = useRef({})
  useLayoutEffect(()=>{
    if(flat) return
    const root=track.current
    const panel=stage.current
    function update(){
      const {start,step}=metrics.current
      if(!step) return
      const next=Math.max(0,Math.min(count-1,(window.scrollY-start)/step))
      if(next!==metrics.current.last){
        metrics.current.last=next
        position.set(next)
      }
    }
    function measure(){
      const start=window.scrollY+root.getBoundingClientRect().top-parseFloat(getComputedStyle(panel).top)
      const step=(root.clientHeight-panel.clientHeight)/(count-1)
      metrics.current={start,step}
      update()
    }
    const observer=new ResizeObserver(measure)
    observer.observe(document.body)
    observer.observe(root)
    measure()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',measure)
    return ()=>{
      observer.disconnect()
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',measure)
    }
  },[position,flat])
  function go(i){
    const {start,step}=metrics.current
    window.scrollTo({top:start+i*step,behavior:'smooth'})
  }
  return <section ref={track} className={flat?"flat-services":""} id="services" aria-labelledby="services-title">
    <div ref={stage} className="service-stage wrap">
      <div className="service-bar">
        <h2 id="services-title">{t('Services')}</h2>
        <a href="#contact" className="text-link" onClick={()=>onChoose('Custom package')}>{t('Custom package')} <Arrow angle={45}/></a>
      </div>
      <div className="service-scenes">
        {items.map((item,index)=><Service key={item.name} {...{item,index,position,onChoose}} active={flat||index===active}/>)}
      </div>
      <nav className="service-steps" aria-label={t('Choose a service')}>
        {items.map(({name},i)=><button key={name} className="mono" aria-label={t(name)} aria-current={active===i?'step':undefined} onClick={()=>go(i)}>{number(i)}</button>)}
      </nav>
    </div>
  </section>
}