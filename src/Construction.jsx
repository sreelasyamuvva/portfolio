import { Section, Fig, Hero } from './ui.jsx'
const GH = 'https://github.com/sreelasyamuvva/Construction-Cost-Market-Research'
const K1 = [['93%', 'Budget overrun rate', 'Final cost exceeded the initial estimate'], ['10.38%', 'Average budget overrun', "Representative average from the survey's overrun ranges"], ['10.75%', 'Significant overrun rate', 'Overrun above 20%, among respondents with a known final cost'], ['41%', 'Unexpected expense rate', 'Reported unexpected or unplanned expenses or repairs'], ['3.87 / 5', 'Estimation confidence', 'Average confidence in the initial budget']]
const K2 = [['41%', 'Cost-control pain rate', 'An overrun and unexpected expenses or repairs'], ['87%', 'Solution adoption intent', 'Would probably or definitely use a reliable estimator'], ['70%', 'Budget control difficulty', 'Found staying within budget difficult or very difficult'], ['73%', 'Active budget monitoring', 'Regularly compare actual and planned spending']]
const Kpi = ({ k }) => <div className="rounded-lg border border-line bg-white p-5 transition-shadow hover:shadow-lg"><div className="font-display text-4xl font-extrabold text-accent">{k[0]}</div><h3 className="mt-2 font-semibold">{k[1]}</h3><p className="mt-1 text-base text-mute">{k[2]}</p></div>
export default function Construction() {
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="Smart construction cost estimation" sub="Market research and validation on why homeowners go over budget, and what a reliable pre-construction estimate could change."
      meta={[['Type', 'Team 9 market research and validation: Srivatsan Ramesh, Muthiah Sivavelan, Sree Lasya Muvva'], ['My role', 'Designed all survey questions, analysed the results and built the Tableau dashboard'], ['Evidence', '22 homeowner survey responses and 7 homeowner interviews. Findings are directional.']]} />
    <Section title="The problem">
      <p>People building a house struggle to estimate their budget accurately and to monitor spending, which leads to cost overruns. We wanted to know whether overruns are a recurring experience, what drives them, how people estimate and track today, and whether there is demand for a better tool.</p>
    </Section>
    <Section title="How we validated it">
      <p>We targeted people who had built, were building or planned to build a house, with a 12-question survey covering budget, estimation method, confidence, final cost difference, causes, tracking and interest in a tool. We collected 22 responses and also interviewed 7 homeowners.</p>
      <p><b>An important limit:</b> the 22 responses were extrapolated to a 100-record dataset (using SMOTE) for Tableau analysis. The percentages below come from that dataset, so they are directional and not statistically representative.</p>
    </Section>
    <Section title="The dashboard">
      <Fig src="./img/construction-dashboard.jpg" caption="Tableau dashboard: KPIs, causes of cost difference, estimation method, monitoring and solution adoption" />
      <p className="text-base"><a className="underline underline-offset-4 hover:text-accent" href={GH} target="_blank" rel="noreferrer">View the project on GitHub</a></p>
    </Section>
    <Section title="Five KPIs"><div className="grid gap-4 sm:grid-cols-2">{K1.map(k => <Kpi key={k[1]} k={k} />)}</div></Section>
    <Section title="Four supporting metrics"><div className="grid gap-4 sm:grid-cols-2">{K2.map(k => <Kpi key={k[1]} k={k} />)}</div></Section>
    <Section title="What we learned">
      <ul className="list-disc space-y-3 pl-5">
        <li><b>The problem is multi-causal.</b> Construction delays (50), design changes, material prices and labour costs (46 each) were the most reported causes. Respondents could pick several.</li>
        <li><b>Estimation is contractor-led and fragmented.</b> 41% estimated through a contractor and 28% combined sources.</li>
        <li><b>Confidence does not prevent overruns.</b> Average confidence was 3.87 out of 5 even though overruns were widespread.</li>
        <li><b>Control is mostly manual.</b> 56% used notebooks, 18% used spreadsheets and 14% did not track.</li>
        <li><b>People already monitor spending.</b> 73% compare actual and planned spending, so the larger gap is a reliable estimate before construction starts.</li>
      </ul>
    </Section>
    <Section title="Proposed solution">
      <p className="font-display text-2xl font-bold">Estimate, plan, monitor, control.</p>
      <p>A tool that estimates total cost from location, house size, materials, labour and contractor inputs, adds contingency for unexpected costs, and after construction starts tracks budget against actual spending with alerts. The focus is estimation and planning, with monitoring as support.</p>
      <p className="text-base text-mute">This is a proposal. It has not been built or tested. The 87% adoption figure is an initial signal of interest only.</p>
    </Section>
  </article>)
}
