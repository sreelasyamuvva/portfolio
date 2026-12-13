import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, ArrowLeft, Download } from 'lucide-react'
import { PROFILE, SKILLS, TIMELINE, METHODS } from './data.js'
import { Cursor, Reveal, Words, Marquee } from './fx.jsx'
import Breakfast from './Breakfast.jsx'
import Irctc from './Irctc.jsx'
import Construction from './Construction.jsx'
import Queueless from './Queueless.jsx'
import { Retinal, Drone, English } from './Tech.jsx'

const pathRoute = () => { const p = location.pathname.replace(/^\/|\/$/g, ''); if (p) return p; return location.hash.startsWith('#/') ? location.hash.slice(2) : '' }
const navigate = to => { history.pushState({}, '', to); dispatchEvent(new PopStateEvent('popstate')) }
const useRoute = () => {
  const [r, setR] = useState(pathRoute())
  useEffect(() => { const f = () => { setR(pathRoute()); scrollTo(0, 0) }; addEventListener('popstate', f); addEventListener('hashchange', f); return () => { removeEventListener('popstate', f); removeEventListener('hashchange', f) } }, [])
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
        <a href="/" className="font-display text-lg font-bold">Sree Lasya Muvva</a>
        <div className="flex gap-7">{['work', 'about', 'contact'].map(id => <button key={id} onClick={() => go(id)} className="capitalize underline-offset-8 hover:underline">{id}</button>)}</div>
      </div>
    </motion.nav>
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-coral" />
  </>)
}
const Project = ({ to, title, line, status, img, img2, flip, cat, role }) => (
  <Reveal>
    <a href={to} data-cursor="View" className="group grid items-center gap-10 lg:grid-cols-12">
      <div className={`relative lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}>
        {img ? <div className="overflow-hidden rounded-2xl bg-white shadow-xl"><img src={img} alt="" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" /></div> : <div className="grid aspect-[16/10] place-items-center rounded-2xl bg-ink p-8 text-center font-display text-3xl font-extrabold text-paper shadow-xl transition-colors group-hover:bg-accent md:text-5xl">{title}</div>}
        {img2 && <img src={img2} alt="" className={`absolute -bottom-8 w-1/3 rounded-xl border-4 border-paper object-cover object-top shadow-2xl transition-transform duration-500 group-hover:-translate-y-3 ${flip ? '-left-3 group-hover:-rotate-2' : '-right-3 group-hover:rotate-2'}`} />}
      </div>
      <div className="lg:col-span-4">
        <p className="mb-3 text-sm font-medium text-coral">{cat}</p>
        <h3 className="font-display text-4xl font-extrabold leading-none md:text-6xl">{title}</h3>
        <p className="mt-5 text-lg text-mute">{line}</p>
        <p className="mt-4 text-sm font-medium text-accent">{status}</p>
        <p className="mt-1 text-sm text-mute">{role}</p>
        <span className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-medium group-hover:border-coral group-hover:text-coral">Open case study <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
      </div>
    </a>
  </Reveal>)
const WORK = [
  { to: '/breakfast', cat: 'Design and Experience', img: '/img/affinity.png', img2: '/img/persona1.png', title: 'Breakfast Paradox: FlexiBreakfast', line: 'Why a meal served every day is still often missed by students at IIIT Hyderabad, and a flexible breakfast concept to fix it.', status: 'Team project: research to a proposed concept (not piloted)', role: 'Research analysis, personas, journey map, POV and HMW, FlexiBreakfast information flow' },
  { to: '/queueless', cat: 'Product and Strategy', img: '/img/q-landing.png', img2: '/img/q-track.png', title: 'Queueless: queue intelligence', line: 'A QR-based digital queue for restaurants, from customer discovery to business case, pricing, go-to-market and pilot metrics.', status: 'Team project: proposed business model with a prototype, not piloted', role: 'Pricing and ROI, GTM, metrics, pilot metrics' },
  { to: '/irctc', cat: 'Design and Experience', img: '/img/irctc-home.png', img2: '/img/irctc-reco.png', title: 'IRCTC: reimagining train booking', line: 'A UX audit of IRCTC and a Figma Make prototype with traditional and AI-assisted train search.', status: 'Solo concept project: prototype with demo data', role: 'UX audit, interaction design, AI search concept' },
  { to: '/construction', cat: 'Product and Strategy', img: '/img/construction-dashboard.jpg', img2: '/img/construction-dashboard.jpg', title: 'Construction cost estimation', line: 'Why homeowners go over budget, and where a pre-construction estimator could help.', status: 'Team market research: directional findings, proposed solution', role: 'Survey design, analysis, Tableau dashboard' },
  { to: '/retinal', cat: 'Engineering and AI', img: '/img/nitc-19-19.jpg', img2: '/img/nitc-14-14.jpg', title: 'Retinal vessel segmentation', line: 'Deep-learning experiments comparing U-Net and SA-UNet variants for retinal blood vessel segmentation.', status: 'Research internship, NIT Calicut: Dice 0.78, IoU 0.64', role: 'Model experiments and evaluation' },
  { to: '/drone', cat: 'Engineering and AI', title: 'Real-time object detection on edge GPUs', line: 'A machine-learning research internship project on aerial object detection for edge hardware.', status: 'Research internship, DRDO CHESS (confidential: general description only)', role: 'Data curation, YOLOv8 detection, edge deployment constraints' },
  { to: '/english', cat: 'Engineering and AI', title: 'AI English communication platform', line: 'A Flask web app for practising English through AI conversation, group discussion and slide summaries.', status: 'Academic team project, RGUKT Ongole', role: 'Coordinated a team of five' },
]
function Work() {
  const cats = ['All', ...new Set(WORK.map(w => w.cat))], [c, setC] = useState('All')
  const list = c === 'All' ? WORK : WORK.filter(w => w.cat === c)
  return (<>
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">{cats.map(t => <button key={t} role="tab" aria-selected={t === c} onClick={() => setC(t)} className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${t === c ? 'border-ink bg-ink text-paper' : 'border-line bg-white hover:border-accent'}`}>{t}</button>)}</div>
    <div className="space-y-28"><AnimatePresence mode="popLayout">{list.map((w, i) => <motion.div key={w.to} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Project {...w} flip={i % 2 === 1} /></motion.div>)}</AnimatePresence></div>
  </>)
}
function Home({ go }) {
  const mx = useMotionValue(0), my = useMotionValue(0), { scrollY } = useScroll(), py = useTransform(scrollY, [0, 700], [0, -90])
  const btn = 'rounded-full px-7 py-3.5 font-medium transition-colors'
  return (<>
    <header onMouseMove={e => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5) }} className="bg-ink text-paper [background-image:radial-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:24px_24px]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-paper/70">Product Design and Management, IIIT Hyderabad</p>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[.95] tracking-tight md:text-7xl xl:text-8xl"><Words text="Think deeply. Design thoughtfully. Build intelligently." delay={0.2} /></h1>
          <Reveal delay={0.9}><p className="mt-8 max-w-xl text-lg text-paper/70">I'm {PROFILE.name}. I research a problem, shape it into a product strategy, design the experience and understand how it gets built, from market research and KPIs to personas, prototypes and machine-learning code.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => go('work')} className={`${btn} bg-coral text-ink hover:bg-white`}>View my work</button>
              <button onClick={() => go('about')} className={`${btn} border border-white/40 hover:border-coral hover:text-coral`}>About me</button>
            </div></Reveal>
        </div>
        <motion.div style={{ y: py }} className="relative aspect-[6/5] w-full lg:col-span-5" aria-hidden>
          <Layer src="/img/irctc-home.png" mx={mx} my={my} d={30} rot={-3} className="left-0 top-8 w-[82%]" />
          <Layer src="/img/affinity.png" mx={mx} my={my} d={60} rot={4} className="right-0 top-0 w-[56%]" />
          <Layer src="/img/construction-dashboard.jpg" mx={mx} my={my} d={95} rot={-2} className="bottom-0 left-[12%] w-[58%]" />
        </motion.div>
      </div>
      <Marquee items={METHODS} />
    </header>
    <section id="work" className="mx-auto max-w-6xl space-y-14 px-6 py-24">
      <Reveal><h2 className="font-display text-4xl font-extrabold md:text-6xl">Selected work</h2><p className="mt-3 max-w-xl text-lg text-mute">Each project is shown with the process behind it and a clear line between research, proposals and what was actually built.</p></Reveal>
      <Work />
    </section>
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5"><h2 className="font-display text-4xl font-extrabold md:text-6xl">About me</h2>
          <p className="mt-8 font-display text-xl leading-snug md:text-2xl">I enjoy working at the intersection of people, products and technology. I'm interested in understanding why problems exist, what makes solutions valuable, and how thoughtful decisions can turn ideas into meaningful products.</p>
          <p className="mt-6 text-lg text-mute">My approach combines curiosity, research and analytical thinking. I enjoy exploring different perspectives, connecting user needs with business goals, and translating insights into solutions that are both useful and practical.</p></Reveal>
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
            <a href="/resume.pdf" download="Sree-Lasya-Muvva-Resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-medium text-ink hover:bg-white"><Download size={18} /> Download resume</a>
          </div></Reveal>
      </div>
    </section>
  </>)
}
export default function App() {
  const r = useRoute()
  useEffect(() => { const h = e => { const l = e.target.closest?.('a[href^="/"]'); if (!l || l.target || l.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); navigate(l.getAttribute('href')) }; document.addEventListener('click', h); return () => document.removeEventListener('click', h) }, [])
  const go = id => { const f = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); if (r) { navigate('/'); setTimeout(f, 700) } else f() }
  return (<div>
    <Cursor /><Nav go={go} />
    <AnimatePresence mode="wait">
      <motion.main key={r || 'home'} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}>
        {r === 'breakfast' ? <Breakfast /> : r === 'irctc' ? <Irctc /> : r === 'construction' ? <Construction /> : r === 'queueless' ? <Queueless /> : r === 'retinal' ? <Retinal /> : r === 'drone' ? <Drone /> : r === 'english' ? <English /> : <Home go={go} />}
        {r && <div className="mx-auto max-w-6xl px-6 py-20"><a href="/" className="inline-flex items-center gap-2 font-medium hover:text-coral"><ArrowLeft size={18} /> Back to all work</a></div>}
      </motion.main>
    </AnimatePresence>
    <footer className="bg-ink py-8 text-center text-sm text-paper/60">© 2026 Sree Lasya Muvva</footer>
  </div>)
}
