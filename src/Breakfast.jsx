import { useState } from 'react'
import { Section, Fig, Hero } from './ui.jsx'
const PROTO = 'https://www.figma.com/proto/iknSTiXIT1lr78l79MHMxh/BF-Breakfast?node-id=6-3&t=36dChngLSQzMwJ2N-1&scaling=contain&content-scaling=responsive&page-id=0%3A1&starting-point-node-id=6%3A3'
const DEMO = 'https://drive.google.com/drive/folders/1bUzfZyrLZ91k0HTSMuyPVZWcvuxBhpK5'
const DRIVE = 'https://drive.google.com/drive/folders/1hqrvfvYHXXVs-W3wkm5IUStRMXNydLNR'
const ART = [['Brainstorm', './img/brainstorm.png', 'Team brainstorm on the Breakfast Paradox'], ['My mind map', './img/mindmap1.png', 'Mind map: why do students skip breakfast? (Sree Lasya Muvva)'], ['Team mind map', './img/mindmap2.png', 'Team mind map: factors affecting the paradox'], ['Affinity map', './img/affinity.png', 'Affinity map: 11 themes emerged from the brainstorm'], ['Stakeholders', './img/stakeholder.png', 'Stakeholder onion map, use cases and findings']]
const STATS = [['80.2%', 'woke up late (of 182 survey respondents)'], ['64.8%', 'cited a class-time clash'], ['50.5%', 'weigh sleep or fatigue in the decision'], ['48.9%', 'cite random mess allocation as a barrier'], ['~60%', 'of registered students do not avail breakfast'], ['2.16×', 'mess arrivals: 49 at 9:02 AM, 106 at 9:32 AM (two snapshots)']]
const PERSONAS = ['The Sleep-First Late Riser', 'The Time-Pressed Classgoer (primary)', 'The Preference-Driven Student', 'The Routine-Dependent Occasional Skipper']
const METRICS = [['Uptake', 'Students using Window 2'], ['Access', 'Waiting and collection time'], ['Wastage', 'Food left after each window'], ['Feasibility', 'Extra staffing and serving cost'], ['Feedback', 'Satisfaction and willingness to reuse'], ['Schedule fit', 'No missed or late classes']]
export default function Breakfast() {
  const [a, setA] = useState(0)
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="Breakfast Paradox: FlexiBreakfast" sub="Breakfast is served every day at IIIT Hyderabad's messes, and students still often miss it. We researched why and designed a flexible breakfast concept."
      meta={[['Course', 'Design Thinking (PD1.301), first semester, IIIT Hyderabad. Faculty: Prof. Raman Saxena'], ['Team', 'Double Tap: Sanjana Venkatesan, Muthiah Sivavelan, Sree Lasya Muvva'], ['My role', 'Research analysis, personas, journey map, POV and HMW, ideation, and the information flow and features of FlexiBreakfast']]} />
        <div className="flex flex-wrap gap-3 pb-10">
      <a href={PROTO} target="_blank" rel="noreferrer" data-cursor="Open" className="inline-block rounded-full bg-accent px-6 py-3 text-white transition-colors hover:bg-ink">Explore the prototype</a>
      <a href={DEMO} target="_blank" rel="noreferrer" data-cursor="Open" className="inline-block rounded-full border border-ink px-6 py-3 transition-colors hover:border-accent hover:text-accent">Watch the demo and walkthrough</a>
    </div>
    <Section title="The problem">
      <p>Fixed mess breakfast hours, late-night student routines and early academic schedules create a mismatch between when breakfast is available and when students can eat. Meals are missed, eating habits suffer, and the mess struggles to plan food preparation.</p>
      <p>Our research goal was to understand why students skip breakfast and how routines, food preferences, campus schedules and food-service operations contribute, while understanding the needs and constraints of the people involved.</p>
    </Section>
    <Section title="Research">
      <p>We combined a 182-response student survey, 20 student interviews plus one interview note, an interview with the Kadamba mess contractor, one week of breakfast observations at Kadamba, two weeks of menus across four messes, and an analysis of registered versus actual breakfast attendance.</p>
      <p className="text-base"><a className="underline underline-offset-4 hover:text-accent" href={DRIVE} target="_blank" rel="noreferrer">Browse the raw evidence: transcripts, recordings, survey responses, photos and notes</a></p>
    </Section>
    <Section title="Making sense of it">
      <p>Select an artifact to inspect it. We started wide with brainstorming and mind maps, clustered the findings into 11 affinity themes, and mapped who is involved in the breakfast system.</p>
      <div className="flex flex-wrap gap-2" role="tablist">{ART.map(([t], i) => <button key={t} role="tab" aria-selected={i === a} onClick={() => setA(i)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${i === a ? 'border-accent bg-accent text-white' : 'border-line hover:border-accent'}`}>{t}</button>)}</div>
      <Fig src={ART[a][1]} caption={ART[a][2]} />
    </Section>
    <Section title="What the research showed">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{STATS.map(([n, t]) => <div key={n} className="rounded-lg border border-line bg-white p-5 transition-shadow hover:shadow-lg"><div className="font-display text-4xl font-extrabold text-accent">{n}</div><p className="mt-2 text-base text-mute">{t}</p></div>)}</div>
      <ul className="list-disc space-y-3 pl-5">
        <li><b>Time is the biggest barrier.</b> The 7:30 to 9:30 AM window overlaps with 8:30 AM classes.</li>
        <li><b>Skipping the mess does not mean skipping the meal.</b> 44.5% use alternative food sources and 48.4% go straight to lunch.</li>
        <li><b>Menu and access shape motivation.</b> Students check the day's menu, popular dishes create queues, and some run out.</li>
        <li><b>Demand continues near closing.</b> Sunday arrivals come later, and a queue was still present at 9:33 AM.</li>
        <li><b>Mess demand is hard to predict.</b> Around 60% of registered students do not avail breakfast.</li>
      </ul>
      <Fig src="./img/bf-19-19.png" caption="Why students skip breakfast (survey)" />
      <Fig src="./img/bf-20-20.png" caption="Field observations: late-morning demand (arrival snapshots, not total attendance)" />
      <p className="text-base text-mute">Survey figures are percentages of all 182 respondents. The arrival figures are observational snapshots.</p>
    </Section>
    <Section title="Personas">
      <p>Four personas, with the Time-Pressed Classgoer as our primary persona.</p>
      <ul className="grid gap-2 sm:grid-cols-2">{PERSONAS.map(p => <li key={p} className="rounded-lg border border-line bg-white p-4 font-medium">{p}</li>)}</ul>
      <Fig src="./img/bf-21-21.png" caption="The four personas" />
      <Fig src="./img/bf-22-22.png" caption="Digging into the wake-up-late group, and why it led to our primary persona" />
      <Fig src="./img/bf-24-24.png" caption="Empathy map for the primary persona" />
    </Section>
    <Section title="Current journey and needs">
      <Fig src="./img/bf-25-25.png" caption="Current-state journey map for the Time-Pressed Classgoer. It was built from affinity themes and the problem statement and is to be validated with students." />
      <Fig src="./img/bf-26-26.png" caption="Jobs to be done" />
    </Section>
    <Section title="Problem framing">
      <p className="font-display text-2xl font-bold">How might we make nutritious breakfast more accessible and convenient for IIIT-H students, particularly those who stay up late and have limited time before their first class, so that they can consistently have breakfast without sacrificing sleep or arriving late to class?</p>
      <Fig src="./img/bf-29-29.png" caption="How Might We statements by point of view" />
    </Section>
    <Section title="Ideation">
      <p>We generated 23 ideas using four methods: brainstorming and brain-writing (10), systems thinking (6), analogy thinking (4), and opposite thinking with random stimulus (3). We grouped them into three opportunity areas: flexible access, faster or planned collection, and better service coordination.</p>
      <Fig src="./img/bf-32-32.png" caption="Ideation: 23 ideas from four methods" />
      <Fig src="./img/bf-38-38.png" caption="From 23 ideas to one concept, with the evidence behind it" />
      <p className="text-base text-mute">We chose a coherent combination of ideas rather than scoring them, so the selection is a judgement based on the research.</p>
    </Section>
    <Section title="The solution: FlexiBreakfast">
      <p>FlexiBreakfast offers two access windows. <b>Window 1</b> is the existing 7:30 to 9:30 AM breakfast. <b>Window 2</b> is a proposed post-class quick pickup, 10:30 to 11:30 AM, with a limited ready-to-collect menu from a designated counter. Optional reservations give the mess a demand signal so it can plan quantities, staff and the pickup counter.</p>
      <Fig src="./img/bf-39-39.png" caption="FlexiBreakfast: two windows, quick pickup and demand planning" />
      <p className="text-base"><a className="underline underline-offset-4 hover:text-accent" href={PROTO} target="_blank" rel="noreferrer">Open the clickable Figma prototype</a> or <a className="underline underline-offset-4 hover:text-accent" href={DEMO} target="_blank" rel="noreferrer">watch the voice-over walkthrough of our full design thinking process</a>.</p>
      <p>On the student side the proposed flow is: open MyIIIT, register for a window and pick items, confirm and get a QR pickup pass, then collect it at the counter. Behind the scenes the mess receives demand, plans and prepares, allocates resources, then serves and monitors.</p>
      <Fig src="./img/bf-41-41.png" caption="FlexiBreakfast information architecture" />
      <Fig src="./img/bf-42-42.png" caption="How FlexiBreakfast works: student journey and mess operations" />
      <Fig src="./img/bf-43-43.png" caption="Why these features" />
    </Section>
    <Section title="Validation plan">
      <p>We propose a two-week pilot at one mess with early-morning-class students, keeping the existing service as Window 1 and trying Window 2 on selected weekdays, with feedback gathered throughout.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{METRICS.map(([k, v]) => <div key={k} className="rounded-lg border border-line bg-white p-4"><h3 className="font-semibold">{k}</h3><p className="text-base text-mute">{v}</p></div>)}</div>
      <Fig src="./img/bf-40-40.png" caption="Solution proposal and pilot plan" />
      <p className="text-base text-mute">FlexiBreakfast has not been piloted. MyIIIT integration and the QR pickup pass are proposed mechanisms, not existing features, and the Window 2 time is a proposed slot to be confirmed against class schedules and mess feasibility.</p>
    </Section>
  </article>)
}
