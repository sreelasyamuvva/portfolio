import { useState } from 'react'
import { Section, Fig, Wip, Hero } from './ui.jsx'
const DRIVE = 'https://drive.google.com/drive/folders/1TghUk5wZsGktj9YE3dOhuYKai6dfiHQH'
const FIGMA = 'https://www.figma.com/design/3l0oAjJAbRe2nwhS8iulxi/Team-3---Double-Tap--A5-?node-id=21-1075&p=f&t=JDbFjcS4bvDcH9Au-0'
const J = ['The Morning Avoider', 'The Rushed-but-Willing Student', 'The Fitness-Conscious Student', 'The Breakfast Enthusiast']
export default function Breakfast() {
  const [j, setJ] = useState(0)
  const a = 'underline underline-offset-4 decoration-line hover:text-accent'
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="Breakfast Paradox" sub="Breakfast is served every day at IIIT Hyderabad's four messes, and students still often miss it. We set out to understand why."
      meta={[['Status', 'In progress. Research, synthesis, personas and journey maps are done; ideation and flows come next.'], ['Team', 'Double Tap: Sanjana Venkatesan, Muthiah Sivavelan, Sree Lasya Muvva'], ['My role', 'Survey design, 12 of the interviews, interview guide, mind map, brainstorming, affinity mapping']]} />
    <Section title="The problem">
      <p>All four messes (Kadamba, Yukthahar, Bakul, Palash) open from 7:30 to 9:30 AM. Students told us they skip breakfast anyway, because of late nights, early classes, fixed hours and the walk from their hostel. Crowds gather in a few short windows rather than evenly through the morning.</p>
      <p>The research goal was to understand why students skip breakfast and how their routines, food preferences, class schedules and the mess's operations contribute, while understanding the needs and constraints of everyone involved.</p>
    </Section>
    <Section title="Research">
      <div className="grid gap-4 sm:grid-cols-3">
        {[['22', 'interviews: 21 students and 1 mess contractor'], ['182', 'survey responses (16 questions)'], ['2 weeks', 'of mess menus, plus field observation of breakfast hours']].map(([n, t]) => <div key={n} className="rounded-lg border border-line bg-white p-5"><div className="text-4xl font-semibold text-accent">{n}</div><p className="mt-2 text-base text-mute">{t}</p></div>)}
      </div>
      <p>We chose interviewees on purpose to include regular eaters, frequent skippers and people whose choice depends on something else. The interviews ran 28 September to 3 October 2026, using one guide of 19 questions. In total we had 9 regular or enthusiastic eaters, 5 frequent skippers and 6 situational eaters among the 20 recorded interviews.</p>
      <p className="text-base"><a className={a} href={DRIVE} target="_blank" rel="noreferrer">Browse the raw evidence: transcripts, recordings, survey responses, photos and notes</a></p>
    </Section>
    <Section title="Making sense of it">
      <p>We started wide with a brainstorm wall and individual mind maps, then clustered what we found with an affinity map and distilled seven themes for further investigation.</p>
      <Fig src="./img/brainstorm.png" caption="Team brainstorm on the Breakfast Paradox" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Fig src="./img/mindmap1.png" caption="Mind map: why do students skip breakfast? (Sree Lasya Muvva)" />
        <Fig src="./img/mindmap2.png" caption="Team mind map: factors affecting the paradox" />
      </div>
      <Fig src="./img/affinity.png" caption="Affinity map: 11 clusters, from morning routine and sleep to mess access and cost" />
      <Fig src="./img/a3-6.jpg" caption="Seven key themes and areas for further investigation" />
    </Section>
    <Section title="Stakeholders">
      <p>Students are at the centre, with the mess staff and contractor, committees, campus services, suppliers and delivery apps around them. We interviewed students and the Kadamba mess contractor. Campus administration and the campus health centre were planned but I have no interviews from them to show.</p>
      <Fig src="./img/stakeholder.png" caption="Stakeholder onion map and findings" />
    </Section>
    <Section title="What we found">
      <ul className="list-disc space-y-3 pl-5">
        <li><b>Skipping looks like a scheduling and sleep issue more than a food issue.</b> Students who skip most described early classes, heavy coursework, late nights and rushing to class. One interviewee sleeps around 12:30 AM and still eats every day, so a late night alone does not decide it.</li>
        <li><b>Demand is lumpy.</b> The Kadamba contractor's estimates work out to roughly 5 people a minute from 7:30 to 8:30, about 2 a minute in the lull, and 10 to 13 a minute in the last 15 minutes. Sundays peak between 9:00 and 9:30.</li>
        <li><b>Closing time leaves demand unserved.</b> The contractor says 20 to 30 students arrive after 9:30, and students asked for hours up to 10:30.</li>
        <li><b>The kitchen has no advance signal.</b> About 70% of food is prepared early and adjusted with scan counts. Exam days, festivals and holidays cause waste because the mess cannot tell who will not come. Students get 5 cancellations a month.</li>
        <li><b>Menus pull people in.</b> Puri, vada, bonda and idly bring crowds; pongal, upma and uggani bring fewer. Some students decide whether to go from the menu.</li>
        <li><b>Breakfast is also social.</b> Students said they are more motivated to go with friends.</li>
      </ul>
      <p className="text-base text-mute">These come from our interviews, the contractor interview, observation and menu records. The contractor's view covers Kadamba only, and the numbers are his estimates. We treat these as starting points for design, not proven causes.</p>
    </Section>
    <Section title="Personas">
      <p>Four personas, built from interview participants and the evidence above.</p>
      <div className="grid gap-4 sm:grid-cols-2">{[1, 2, 3, 4].map(n => <Fig key={n} src={`./img/persona${n}.png`} caption={`Persona ${n}: ${J[n - 1]}`} />)}</div>
    </Section>
    <Section title="Empathy map">
      <Fig src="./img/empathy.png" caption="Empathy map across the personas" />
    </Section>
    <Section title="Current user journeys">
      <p>Each journey follows a student before, during and after the breakfast decision, with the emotional curve, opportunities and who owns that part of the process.</p>
      <div className="flex flex-wrap gap-2" role="tablist">{J.map((t, i) => <button key={t} role="tab" aria-selected={i === j} onClick={() => setJ(i)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${i === j ? 'border-accent bg-accent text-white' : 'border-line hover:border-accent'}`}>{t}</button>)}</div>
      <Fig src={`./img/journey${j + 1}.png`} caption={`Journey map: ${J[j]}`} />
      <p className="text-base"><a className="underline underline-offset-4 hover:text-accent" href={FIGMA} target="_blank" rel="noreferrer">Open the personas and journey maps in Figma</a></p>
    </Section>
    <Section title="Still to come">
      <Wip>Problem definition and How Might We questions.</Wip>
      <Wip>Ideation and concept exploration, then the proposed solution.</Wip>
      <Wip>User flows, information architecture, wireframes, high-fidelity UI and a clickable prototype.</Wip>
      <Wip>Validation, iteration, learnings and next steps. I will only add results once there is evidence.</Wip>
    </Section>
  </article>)
}
