import { Section, Fig, Hero } from './ui.jsx'
const DRIVE = 'https://drive.google.com/drive/u/0/folders/1ujAM7pT-nfG1DgZAR85dsj4Uo2hmn7qw'
const PROTO = 'https://dine-wait-less.base44.app/'
const D = [['76%', 'waited for a table in the last 6 months'], ['59%', 'avoided a restaurant because of queues'], ['63%', 'prefer joining a queue digitally'], ['65%', 'said they would use Queueless'], ['80%', 'want alerts when the queue changes']]
const R = [['41%', 'customers leave before a table is available'], ['32%', 'face repeated questions about waiting time'], ['47%', 'lose 6 or more groups in a busy week'], ['3%', 'currently use a digital queue system']]
const M = [['₹83.5 Cr', 'TAM', '92,800 target restaurants × ₹9,000 a year'], ['₹59.7 Cr', 'SAM', '66,300 restaurants with daily queues × ₹9,000'], ['₹4.5 L', 'Year 1 SOM', '50 paying restaurants × ₹9,000']]
const KPIS = [['Customer adoption', 'QR scans, queue joining rate'], ['Queue performance', 'Queue-to-seat conversion, ETA accuracy'], ['Customer experience', 'Customer satisfaction'], ['Restaurant adoption', 'Active restaurants, retention'], ['Business', 'Monthly recurring revenue, CAC']]
const Stat = ({ s, c = 'text-accent' }) => <div className="rounded-lg border border-line bg-white p-5 transition-shadow hover:shadow-lg"><div className={`font-display text-4xl font-extrabold ${c}`}>{s[0]}</div><p className="mt-2 text-base text-mute">{s[1]}</p></div>
export default function Queueless() {
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="Queueless: queue intelligence for restaurants" sub="A QR-based digital queue for diners and a queue panel for restaurant staff, taken from customer discovery to a business case and pilot plan."
      meta={[['Course', 'Product management, first semester, IIIT Hyderabad. Team: Grishma Trivedi, Aniket Anand, Aditya Pandya, Sree Lasya Muvva'], ['My role', 'Pricing and ROI, go-to-market strategy, metrics, pilot metrics and most of the business case'], ['Status', 'A proposed business model with a working prototype. It has not been validated in a pilot.']]} />
    <div className="pb-10">
      <div className="flex flex-wrap gap-3">
        <a href={PROTO} target="_blank" rel="noreferrer" data-cursor="Open" className="inline-block rounded-full bg-accent px-6 py-3 text-white transition-colors hover:bg-ink">Explore the prototype</a>
        <a href={DRIVE} target="_blank" rel="noreferrer" data-cursor="Open" className="inline-block rounded-full border border-ink px-6 py-3 transition-colors hover:border-accent hover:text-accent">Read the full strategy and business case (PDF)</a>
      </div>
      <p className="mt-4 max-w-2xl rounded-lg border border-line bg-white p-4 text-base text-mute"><b className="text-ink">Full document:</b> this Google Drive folder contains a PDF with Queueless's complete strategy and business case in detail, including the market research, competitive analysis, market sizing, pricing and ROI, go-to-market plan, metrics and pilot roadmap summarised on this page.</p>
    </div>
    <Section title="The problem">
      <p>Waiting for a table is not the problem. Not knowing how long the wait will be is. Diners stand in line without a reliable estimate, and restaurants juggle manual lists, entrance queues and phone coordination, which loses customers who leave.</p>
    </Section>
    <Section title="Customer discovery">
      <p>We surveyed 200+ diners and 50+ restaurants.</p>
      <h3 className="font-display text-xl font-bold">Diners</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{D.map(s => <Stat key={s[1]} s={s} />)}</div>
      <h3 className="font-display text-xl font-bold">Restaurants</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{R.map(s => <Stat key={s[1]} s={s} c="text-coral" />)}</div>
      <p className="text-base text-mute">These are survey findings, not measured results of the product.</p>
    </Section>
    <Section title="Competitive landscape">
      <p>We mapped 24 competitors across queue-management tools, restaurant management platforms and booking services, including flock, Linewise, Petpooja, OpenTable and EazyDiner, and also manual lists and physical queues. We did not assume competitors lack queue features. Our bet is a focused product with simple QR onboarding, better queue visibility and insight into lost walk-ins, without replacing a restaurant's POS or needing new hardware.</p>
    </Section>
    <Section title="Product and prototype">
      <p>The target buyer is the restaurant owner or manager (a B2B subscription). Diners scan a QR code, join in about twenty seconds with no app, and follow a live estimate. The prototype shows this flow.</p>
      <Fig src="./img/q-landing.png" caption="Prototype landing page. The figures shown are demo data, not measured results." />
      <div className="grid gap-4 md:grid-cols-3"><Fig src="./img/q-join.png" caption="Joining: party size, name, phone, seating and notification preferences" /><Fig src="./img/q-listed.png" caption="Confirmation with queue number, estimate and people ahead" /><Fig src="./img/q-track.png" caption="Live tracking with status steps and options to change party or leave" /></div>
      <Fig src="./img/q-restaurants.png" caption="Choosing a restaurant and joining a waitlist (demo restaurants)" />
      <Fig src="./img/q-features.png" caption="How it works and the features shown in the prototype" />
    </Section>
    <Section title="Market size">
      <div className="grid gap-4 sm:grid-cols-3">{M.map(s => <div key={s[1]} className="rounded-lg border border-line bg-white p-5"><div className="font-display text-3xl font-extrabold text-accent">{s[0]}</div><h3 className="mt-1 font-semibold">{s[1]}</h3><p className="mt-1 text-base text-mute">{s[2]}</p></div>)}</div>
      <p className="text-base text-mute">All figures are estimated annual subscription revenue, not profit. The 3,00,000 dine-in restaurant base and the target shares are team estimates, so treat the sizes as directional.</p>
    </Section>
    <Section title="Business model and pricing">
      <p>Queueless is a B2B subscription. Diners pay nothing. We propose two plans: Starter at ₹499 a month and Pro at ₹999 a month, with ₹750 a month as the blended assumption for planning. In our survey 45% of the target segment would pay ₹500 or more, and 92% of restaurants serving 600+ customers a day would. Pricing is a hypothesis still to be tested.</p>
    </Section>
    <Section title="ROI for a restaurant">
      <p>An illustrative example, not a finding: at a ₹750 subscription, a ₹1,500 average bill, a 20% contribution margin and 4 recovered groups a month, the net benefit is ₹450 a month, a 60% return. Break-even is about 3 recovered groups a month. CAC, churn, operating cost and LTV are not yet known, so profitability and break-even for the business cannot be calculated.</p>
    </Section>
    <Section title="Go-to-market">
      <p>Start with about 5 pilot restaurants with high footfall, then grow to 50 paying restaurants in Year 1, 200 in Year 2 and 600 in Year 3 (targets of ₹4.5 L, ₹18 L and ₹54 L annual recurring revenue). Early customers come through direct onboarding and referrals, with visible QR signage and simple staff training to reduce adoption risk. These are plans, not results.</p>
    </Section>
    <Section title="Metrics and validation">
      <p className="font-display text-2xl font-bold">North Star: successful queue-to-seat visits.</p>
      <p>It counts diners who join the queue and are seated within the communicated wait, so it tracks whether the waiting problem is actually solved rather than just sign-ups.</p>
      <ul className="grid gap-3 sm:grid-cols-2">{KPIS.map(([k, v]) => <li key={k} className="rounded-lg border border-line bg-white p-4"><b>{k}.</b> <span className="text-mute">{v}</span></li>)}</ul>
      <p>The pilot would test whether diners will use QR entry, whether estimates are accurate, whether drop-offs fall, whether staff find it easy, and whether restaurants will pay ₹499 to ₹999 a month, by comparing before and after queue abandonment and repeated enquiries.</p>
    </Section>
    <Section title="Read more">
      <p>For the complete strategy and business case in detail, <a className="underline underline-offset-4 hover:text-accent" href={DRIVE} target="_blank" rel="noreferrer">open the PDF in the Queueless Google Drive folder</a>.</p>
    </Section>
    <Section title="Risks and what I learned">
      <p>The main risks are restaurant adoption, strong competition and substitutes (manual lists, WhatsApp), price sensitivity, staff resistance and inaccurate estimates. The biggest lesson is that the hard part is convincing restaurants and diners to change how they manage waiting, not building the queue.</p>
    </Section>
  </article>)
}
