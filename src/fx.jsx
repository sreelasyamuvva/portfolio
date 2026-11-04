import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
export function Cursor() {
  const [on, setOn] = useState(false), [label, setLabel] = useState('')
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 45 }), sy = useSpring(y, { stiffness: 600, damping: 45 })
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    setOn(true)
    const mv = e => { x.set(e.clientX); y.set(e.clientY); const t = e.target.closest?.('[data-cursor]'); setLabel(t ? t.dataset.cursor : '') }
    addEventListener('mousemove', mv); return () => removeEventListener('mousemove', mv)
  }, [])
  if (!on) return null
  return (<motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100]">
    <motion.div animate={{ width: label ? 88 : 14, height: label ? 88 : 14 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full bg-coral text-xs font-semibold text-white">{label}</motion.div>
  </motion.div>)
}
export const Reveal = ({ children, delay = 0, className = '', y = 32 }) => {
  const rm = useReducedMotion()
  return <motion.div className={className} initial={{ opacity: 0, y: rm ? 0 : y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}
export const Words = ({ text, className = '', delay = 0 }) => (
  <span className={className} aria-label={text}>{text.split(' ').map((w, i) => (
    <span key={i} aria-hidden className="mr-[.25em] inline-block overflow-hidden align-bottom pb-[.1em] -mb-[.1em]">
      <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
    </span>))}</span>)
export const Marquee = ({ items }) => (
  <div className="overflow-hidden border-y border-white/10 py-4" aria-hidden>
    <div className="marq flex w-max gap-10 whitespace-nowrap font-display text-2xl text-paper/70">
      {[...items, ...items].map((t, i) => <span key={i} className="flex items-center gap-10">{t}<span className="h-2 w-2 rounded-full bg-coral" /></span>)}
    </div>
  </div>)
