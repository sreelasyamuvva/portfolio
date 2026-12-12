import { Section, Fig, Wip, Hero, BeforeAfter, Annotated } from './ui.jsx'
const PROTO = 'https://box-ninth-75145143.figma.site/'
const NOTES = [{ x: 34, y: 63, t: 'Traditional search', d: 'The familiar form: stations, date, passengers, class and flexible dates, kept for people who know their journey.' }, { x: 75, y: 70, t: 'Describe your journey', d: 'A free-text box with an example prompt, so people can say what they want in their own words.' }, { x: 78, y: 80, t: 'Preference chips', d: 'Lowest price, maximum comfort, fastest journey, morning travel, minimum waiting and fewer transfers can be tapped instead of typed.' }, { x: 75, y: 88, t: 'One clear action', d: 'Find My Best Journey turns the description and chips into suggested trains (demo data in this prototype).' }]
const DECISIONS = [['Simplified navigation', 'Fewer competing options, with Book Tickets, My Journeys, PNR Status and Train Discovery grouped so features are easy to find.'], ['AI assistant beside traditional search', 'The assistant sits next to the booking form instead of replacing it, so people can search manually or describe their journey.'], ['Preference chips', 'Lowest Price, Maximum Comfort, Fastest Journey and Minimum Waiting let people state priorities in one tap.'], ['Personalised recommendations', 'Labelled picks reduce the effort of comparing many trains.'], ['Side-by-side comparison', 'Fare, times, duration and availability are comparable in one place.'], ['Guided booking flow', 'Five clear steps with visible progress reduce cognitive load.'], ['Transparent payment breakdown', 'Base fare, extra charges and total payable are shown before payment.'], ['Clear payment status', 'Distinct states with next steps reduce anxiety about whether a booking succeeded.'], ['Consistent visual hierarchy', 'A clean blue-and-white theme with consistent cards and prominent primary buttons.'], ['Familiar railway structure', 'Recognisable terminology and services keep the redesign approachable for existing users.']]
const pains = [['Login and session issues', 'Repeated login attempts, session timeouts that interrupt booking, and lost journey details.'], ['Payment uncertainty', 'Unclear whether a booking succeeded after a failed or delayed payment, unclear final fare and extra charges, and little visibility into payment status and refunds.'], ['Complex navigation', 'Hard to compare timings, fares, seat availability and classes. Search results feel information-heavy.']]
export default function Irctc() {
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="IRCTC: reimagining the train booking experience" sub="A UX audit of the IRCTC website and a redesign concept that adds an AI-assisted way to find trains next to the familiar search."
      meta={[['Type', 'Solo concept project'], ['Tools', 'Figma Make'], ['Scope', 'UX audit and interactive prototype with demo data. No user testing, no live IRCTC data.']]} />
    <div className="pb-10"><a href={PROTO} target="_blank" rel="noreferrer" data-cursor="Open" className="inline-block rounded-full bg-accent px-6 py-3 text-white hover:bg-ink transition-colors">Explore interactive prototype</a></div>
    <Section title="The existing experience">
      <p>The current booking page puts a booking form on a full-bleed photo, with a beta-site banner above it and many navigation links at the top.</p>
      <BeforeAfter before="./img/irctc-old.png" after="./img/irctc-home.png" caption="Drag to compare the current IRCTC train search page with the redesign concept" />
    </Section>
    <Section title="UX audit">
      <p>I studied the site's structure and booking experience and identified three pain points. These come from my own audit, not from a user study or statistics.</p>
      <div className="grid gap-4">{pains.map(([t, d]) => <div key={t} className="rounded-lg border border-line bg-white p-5"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-base text-mute">{d}</p></div>)}</div>
    </Section>
    <Section title="Design goals">
      <p>Make booking easier to navigate, more transparent and less stressful: keep journey details when a session ends, show fares and payment status clearly, and make trains easy to compare.</p>
    </Section>
    <Section title="Traditional and AI search">
      <p>The new home page offers two ways to start. Traditional search keeps the familiar form with stations, date, passengers and class. Next to it, a journey assistant lets people describe their trip in their own words and refine it with preference chips such as lowest price, maximum comfort, fastest journey, morning travel, minimum waiting and fewer transfers.</p>
      <p>AI search complements the standard form rather than replacing it, so people who know exactly what they want are not slowed down.</p>
      <Annotated src="./img/irctc-home.png" caption="Redesigned home page. Select a number to read the annotation." notes={NOTES} />
      <p className="text-base text-mute">The assistant is a design concept in the prototype. It is not connected to live IRCTC inventory and does not make bookings.</p>
    </Section>
    <Section title="Suggested journeys">
      <p>Recommendations show departure, arrival, duration, a short reason and a starting fare, with labels like Best overall and Best value. Train Discovery groups trains by how people travel: fast mornings, comfort, value and after-work departures.</p>
      <Fig src="./img/irctc-reco.png" caption="Recommended journeys with reasons and fares (demo data)" />
      <Fig src="./img/irctc-discovery.png" caption="Train Discovery, organised by travel preference (demo data)" />
    </Section>
    <Section title="Search results and booking">
      <p>The results page lists trains with departure, arrival, duration, class fares and seats left, a match score and a Compare checkbox. Filters cover departure time, price range and travel class.</p>
      <Fig src="./img/irctc-results.png" caption="Train search results with filters, match score and compare (demo data)" />
      <p>Booking is split into five steps with a visible progress bar: Select Train, Passenger Details, Review Booking, Payment and Confirmation.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <Fig src="./img/irctc-passenger.png" caption="Step 2: passenger details, asking only for what is needed to reserve a seat" />
        <Fig src="./img/irctc-review.png" caption="Step 3: fare summary (base fare, taxes, service fee, total) with nothing pre-selected" />
        <Fig src="./img/irctc-payment.png" caption="Step 4: payment methods and a payment promise (prototype, no real charges)" />
      </div>
    </Section>
    <Section title="When payment fails">
      <p>If a payment cannot be confirmed, the screen says no ticket has been booked and shows a transaction reference, whether money was deducted, refund guidance, and next actions: check booking status, retry or get help. The help centre answers the same question in its FAQ.</p>
      <div className="grid gap-4 md:grid-cols-2"><Fig src="./img/irctc-failed.png" caption="Payment could not be confirmed (demo copy)" /><Fig src="./img/irctc-help.png" caption="Help and support with an FAQ on deducted payments" /></div>
    </Section>
    <Section title="Managing trips">
      <Fig src="./img/irctc-journeys.png" caption="My Journeys: upcoming, completed, cancelled and saved trips" />
      <Fig src="./img/irctc-pnr.png" caption="PNR status check, with a demo PNR" />
    </Section>
    <Section title="Design decisions">
      <p className="font-display text-2xl font-bold">Traditional booking first, AI assistance second. Both lead to the same comparison and booking flow, and nobody is forced to use AI.</p>
      <ol className="space-y-3 text-base">{DECISIONS.map(([t, w], i) => <li key={t} className="rounded-lg border border-line bg-white p-4"><b>{i + 1}. {t}.</b> <span className="text-mute">{w}</span></li>)}</ol>
      <p className="text-base text-mute">These decisions respond to the audit pain points. They are design reasoning, not tested results.</p>
    </Section>
    <Section title="What is shown and what is not">
      <p><b>Shown in the prototype:</b> home with both search types, recommendations, Train Discovery, search results with filters and compare, the booking flow (passenger details, review, payment), an unconfirmed-payment state, help and support, My Journeys and PNR status.</p>
      <Wip>Not shown here: the simplified login that keeps journey details, the confirmation screen, and the processing and successful payment states.</Wip>
    </Section>
    <Section title="Learnings">
      <p>This project taught me to start from a clear audit of what is hard for people, to give AI a place beside conventional tools, and to be upfront about what is validated. Next steps would be testing the flows with real travellers.</p>
    </Section>
  </article>)
}
