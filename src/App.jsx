import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, ArrowLeft, Download } from 'lucide-react'
import { PROFILE, SKILLS, TIMELINE, METHODS } from './data.js'
import { Cursor, Reveal, Words, Marquee } from './fx.jsx'
import Breakfast from './Breakfast.jsx'
import Irctc from './Irctc.jsx'

const routeOf = () => (location.hash.startsWith('#/') ? location.hash.slice(2) : null)
const useRoute = () => {
  const [r, setR] = useState(routeOf() || '')
  useEffect(() => { const f = () => { const n = routeOf(); if (n !== null) { setR(n); scrollTo(0, 0) } }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return r
}
const Layer = ({ src, mx, my, d, rot, className }) => {
  const x = useTransform(mx, v => v * d), y = useTransform(my, v => v * d)
  return <motion.img src={src} alt="" style={{ x, y, rotate: rot }} className={`absolute rounded-xl shadow-2xl shadow-black/50 ${className}`} />
}
function Nav({ go }) {
  const { scrollY, scrollYProgress } = useScroll(), prev = useRef(0), [hide, setHide] = useState(false)
  useMotionValueEvent(scrollY, 'change', v => { setHide(v > prev.current && v > 240); prev.current = v })
  return (<>
    <motion.nav animate={{ y: hide ? -90 : 0 }} transition={{ duration: 0.35 }} className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-sm text-white">
        <a href="#/" className="font-display text-lg font-bold">Sree Lasya Muvva</a>
        <div className="flex gap-7">{['work', 'about', 'contact'].map(id => <button key={id} onClick={() => go(id)} className="capitalize underline-offset-8 hover:underline">{id}</button>)}</div>
      </div>
    </motion.nav>
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-coral" />
  </>)
}
const Project = ({ to, title, line, status, img, img2, flip }) => (
  <Reveal>
    <a href={to} data-cursor="View" className="group grid items-center gap-10 lg:grid-cols-12">
      <div className={`relative lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}>
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl"><img src={img} alt="" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" /></div>
        <img src={img2} alt="" className={`absolute -bottom-8 w-1/3 rounded-xl border-4 border-paper shadow-2xl transition-transform duration-500 group-hover:-translate-y-3 ${flip ? '-left-3 group-hover:-rotate-2' : '-right-3 group-hover:rotate-2'}`} />
      </div>
      <div className="lg:col-span-4">
        <h3 className="font-display text-4xl font-extrabold leading-none md:text-6xl">{title}</h3>
        <p className="mt-5 text-lg text-mute">{line}</p>
        <p className="mt-4 text-sm font-medium text-accent">{status}</p>
        <span className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-medium group-hover:border-coral group-hover:text-coral">Open case study <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
      </div>
    </a>
  </Reveal>)
function Home({ go }) {
  const mx = useMotionValue(0), my = useMotionValue(0), { scrollY } = useScroll(), py = useTransform(scrollY, [0, 700], [0, -90])
  const btn = 'rounded-full px-7 py-3.5 font-medium transition-colors'
  return (<>
    <header onMouseMove={e => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5) }} className="bg-ink text-paper [background-image:radial-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:24px_24px]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-paper/70">Product Design and Management, IIIT Hyderabad</p>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[.95] tracking-tight md:text-7xl xl:text-8xl"><Words text="Designing thoughtful experiences through research, technology and empathy." delay={0.2} /></h1>
          <Reveal delay={0.9}><p className="mt-8 max-w-xl text-lg text-paper/70">I'm {PROFILE.name}, a Product Design and Management student with an engineering background. I enjoy understanding human problems, uncovering insights through research and translating them into meaningful digital experiences.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => go('work')} className={`${btn} bg-coral text-ink hover:bg-white`}>View my work</button>
              <button onClick={() => go('about')} className={`${btn} border border-white/40 hover:border-coral hover:text-coral`}>About me</button>
            </div></Reveal>
        </div>
        <motion.div style={{ y: py }} className="relative aspect-[6/5] w-full lg:col-span-5" aria-hidden>
          <Layer src="./img/irctc-home.png" mx={mx} my={my} d={30} rot={-3} className="left-0 top-8 w-[82%]" />
          <Layer src="./img/affinity.png" mx={mx} my={my} d={60} rot={4} className="right-0 top-0 w-[56%]" />
          <Layer src="./img/persona1.png" mx={mx} my={my} d={95} rot={-2} className="bottom-0 left-[12%] w-[58%]" />
        </motion.div>
      </div>
      <Marquee items={METHODS} />
    </header>
    <section id="work" className="mx-auto max-w-6xl space-y-28 px-6 py-24">
      <Reveal><h2 className="font-display text-4xl font-extrabold md:text-6xl">Selected work</h2><p className="mt-3 max-w-xl text-lg text-mute">Two projects, shown with the process behind them, including what is still unfinished.</p></Reveal>
      <Project to="#/breakfast" img="./img/affinity.png" img2="./img/persona1.png" title="Breakfast Paradox" line="Why a meal served every day is still often missed by students at IIIT Hyderabad." status="Team project, in progress: research and synthesis complete" />
      <Project flip to="#/irctc" img="./img/irctc-home.png" img2="./img/irctc-reco.png" title="IRCTC: reimagining train booking" line="A UX audit of IRCTC and a Figma Make prototype with traditional and AI-assisted train search." status="Solo concept project: prototype with demo data" />
    </section>
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5"><h2 className="font-display text-4xl font-extrabold md:text-6xl">About me</h2>
          <p className="mt-8 font-display text-2xl leading-snug md:text-3xl">A product designer with an engineering mindset, driven by user research, analytical thinking and thoughtful problem-solving.</p>
          <p className="mt-6 text-lg text-mute">I'm an emerging designer. I use interviews, surveys, affinity mapping, personas, journey maps and stakeholder mapping, and I prototype in Figma.</p></Reveal>
        <div className="space-y-14 lg:col-span-7">
          <ol className="relative space-y-8 border-l-2 border-line pl-8">{TIMELINE.map(([d, t, w]) => <Reveal key={t}><li className="relative"><span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-white bg-coral" /><p className="text-sm text-mute">{d}</p><p className="font-display text-xl font-bold">{t}</p><p className="text-mute">{w}</p></li></Reveal>)}</ol>
          <div className="grid gap-8 sm:grid-cols-2">{SKILLS.map(([k, v]) => <Reveal key={k}><h3 className="font-display text-lg font-bold">{k}</h3><ul className="mt-3 flex flex-wrap gap-2">{v.map(s => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm transition-colors hover:border-accent hover:bg-accent hover:text-white">{s}</li>)}</ul></Reveal>)}</div>
        </div>
      </div>
    </section>
    <section id="contact" className="bg-ink py-28 text-paper">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><p className="text-paper/70">Get in touch</p>
          <a href={`mailto:${PROFILE.email}`} data-cursor="Email" className="mt-4 block font-display text-2xl font-bold transition-colors hover:text-coral sm:text-3xl md:text-4xl">{PROFILE.email}</a>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/40 px-6 py-3 hover:border-coral hover:text-coral">LinkedIn</a>
            <a href="./resume.pdf" download="Sree-Lasya-Muvva-Resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-medium text-ink hover:bg-white"><Download size={18} /> Download resume</a>
          </div></Reveal>
      </div>
    </section>
  </>)
}
export default function App() {
  const r = useRoute()
  const go = id => { const f = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); if (r) { location.hash = '#/'; setTimeout(f, 700) } else f() }
  return (<div>
    <Cursor /><Nav go={go} />
    <AnimatePresence mode="wait">
      <motion.main key={r || 'home'} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}>
        {r === 'breakfast' ? <Breakfast /> : r === 'irctc' ? <Irctc /> : <Home go={go} />}
        {r && <div className="mx-auto max-w-6xl px-6 py-20"><a href="#/" className="inline-flex items-center gap-2 font-medium hover:text-coral"><ArrowLeft size={18} /> Back to all work</a></div>}
      </motion.main>
    </AnimatePresence>
    <footer className="bg-ink py-8 text-center text-sm text-paper/60">© 2026 Sree Lasya Muvva</footer>
  </div>)
}
