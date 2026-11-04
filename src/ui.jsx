import React from 'react'
import { useState } from 'react'
import { Reveal, Words } from './fx.jsx'
export const Section = ({ title, children, id }) => (
  <section id={id} className="grid gap-6 border-t border-line py-16 md:grid-cols-[1fr_3fr] md:gap-10">
    <h2 className="font-display text-3xl font-bold md:sticky md:top-24 md:self-start">{title}</h2>
    <div className="min-w-0 space-y-6 text-lg leading-relaxed">{React.Children.map(children, c => <Reveal>{c}</Reveal>)}</div>
  </section>)
export const Fig = ({ src, caption, className = '' }) => (
  <figure className={className}>
    <a href={src} target="_blank" rel="noreferrer" data-cursor="Open" className="block overflow-hidden rounded-lg border border-line bg-white">
      <img src={src} alt={caption} loading="lazy" className="w-full transition-transform duration-700 hover:scale-[1.03]" /></a>
    <figcaption className="mt-2 text-sm text-mute">{caption}</figcaption>
  </figure>)
export const Wip = ({ children }) => (
  <div className="rounded-lg border border-dashed border-mute/50 bg-white/50 p-5 text-base text-mute"><span className="font-semibold text-ink">Work in progress. </span>{children}</div>)
export const Hero = ({ title, sub, meta }) => (
  <header className="relative left-1/2 w-screen -translate-x-1/2 bg-ink text-paper [background-image:radial-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:24px_24px]">
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-24 md:pt-32">
      <h1 className="max-w-5xl font-display text-5xl font-extrabold leading-[.95] tracking-tight md:text-8xl"><Words text={title} /></h1>
      <Reveal delay={0.5}><p className="mt-8 max-w-2xl text-xl text-paper/70">{sub}</p></Reveal>
      <Reveal delay={0.7}><dl className="mt-12 grid gap-6 border-t border-white/15 pt-6 text-base sm:grid-cols-3">{meta.map(([k, v]) => <div key={k}><dt className="text-coral">{k}</dt><dd className="mt-1">{v}</dd></div>)}</dl></Reveal>
    </div>
  </header>)
export function BeforeAfter({ before, after, caption }) {
  const [p, setP] = useState(50)
  return (<figure>
    <div className="relative select-none overflow-hidden rounded-lg border border-line bg-white focus-within:ring-2 focus-within:ring-coral">
      <img src={after} alt="Redesign concept home page" className="block aspect-[16/9] w-full object-cover object-top" />
      <img src={before} alt="Current IRCTC page" className="absolute inset-0 h-full w-full object-cover object-top" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }} />
      <div className="absolute inset-y-0 w-0.5 bg-coral" style={{ left: p + '%' }}><span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral px-2 py-1 text-xs text-white">⇄</span></div>
      <span className="absolute left-3 top-3 rounded bg-ink/80 px-2 py-1 text-xs text-white">Current IRCTC</span>
      <span className="absolute right-3 top-3 rounded bg-accent px-2 py-1 text-xs text-white">Redesign concept</span>
      <input type="range" min="0" max="100" value={p} onChange={e => setP(+e.target.value)} aria-label="Drag to compare the current IRCTC page with the redesign" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
    <figcaption className="mt-2 text-sm text-mute">{caption}</figcaption></figure>)
}
export function Annotated({ src, notes, caption }) {
  const [a, setA] = useState(0)
  return (<figure>
    <div className="relative overflow-hidden rounded-lg border border-line bg-white">
      <img src={src} alt={caption} className="w-full" />
      {notes.map((n, i) => <button key={i} aria-label={`Annotation ${i + 1}: ${n.t}`} onClick={() => setA(i)} onMouseEnter={() => setA(i)} style={{ left: n.x + '%', top: n.y + '%' }}
        className={`absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm font-semibold text-white ring-4 ring-white/70 transition-transform hover:scale-110 ${a === i ? 'scale-110 bg-coral' : 'bg-accent'}`}>{i + 1}</button>)}
    </div>
    <p className="mt-3 rounded-lg border border-line bg-white p-4 text-base"><b>{notes[a].t}. </b><span className="text-mute">{notes[a].d}</span></p>
    <p className="mt-2 text-sm text-mute">{caption}</p></figure>)
}
