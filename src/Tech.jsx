import { Section, Fig, Hero } from './ui.jsx'
const Tags = ({ items }) => <ul className="flex flex-wrap gap-2">{items.map(t => <li key={t} className="rounded-full border border-line bg-white px-3 py-1 text-base">{t}</li>)}</ul>
const Link = ({ href, children }) => <a className="underline underline-offset-4 hover:text-accent" href={href} target="_blank" rel="noreferrer">{children}</a>
const Stat = ({ n, t }) => <div className="rounded-lg border border-line bg-white p-5 transition-shadow hover:shadow-lg"><div className="font-display text-4xl font-extrabold text-accent">{n}</div><p className="mt-2 text-base text-mute">{t}</p></div>
const Flow = ({ steps }) => <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">{steps.map(([t, d], i) => <li key={t} className="flex-1 rounded-lg border border-line bg-white p-4"><span className="text-sm text-coral">{i + 1}</span><h3 className="font-semibold">{t}</h3><p className="text-base text-mute">{d}</p></li>)}</ol>

export function Retinal() {
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="Retinal blood vessel segmentation" sub="Deep-learning experiments on segmenting blood vessels in retinal images, a step towards supporting diabetic retinopathy detection."
      meta={[['Context', 'Summer research internship, NIT Calicut (May to June 2025)'], ['Stack', 'Python, TensorFlow/Keras, U-Net and SA-UNet variants'], ['Result', 'Best Dice 0.78 and IoU 0.64']]} />
    <Section title="The problem"><p>Retinal blood vessels are an important signal for eye disease such as diabetic retinopathy, but marking them by hand is slow. The goal was to segment vessels automatically and compare architectures and training choices.</p></Section>
    <Section title="Approach"><p>I studied SA-UNet (a U-Net with spatial attention) and U-Net variants, and trained and compared them on retinal fundus images from the DRIVE dataset (CHASE_DB1 was also part of the study). I changed one thing at a time and compared Dice and IoU.</p>
      <Tags items={['U-Net', 'SA-UNet', 'Batch normalisation', 'Dropout', 'Dice loss', 'Adaptive learning rate', 'DRIVE', 'CHASE_DB1']} /></Section>
    <Section title="Experiments">
      <Fig src="./img/nitc-14-14.jpg" caption="U-Net baseline: image, ground-truth mask and prediction" />
      <p>For SA-UNet I lowered the threshold, reduced the attention kernel from 7×7 to 5×5, switched from binary cross-entropy to Dice loss, and added adaptive learning-rate scheduling.</p>
      <Fig src="./img/nitc-16-16.jpg" caption="SA-UNet tuning steps" />
      <Fig src="./img/nitc-17-17.jpg" caption="U-Net with a single batch-norm layer (Dice 0.78, IoU 0.64)" />
    </Section>
    <Section title="Results">
      <div className="grid gap-4 sm:grid-cols-3"><Stat n="0.78" t="Dice, U-Net with single batch normalisation" /><Stat n="0.64" t="IoU for the same model" /><Stat n="0.77 / 0.63" t="Dice and IoU with double batch normalisation" /></div>
      <Fig src="./img/nitc-19-19.jpg" caption="Predicted mask of the U-Net with batch normalisation" />
      <p className="text-base text-mute">The best score came from the simpler U-Net with a single batch-norm layer, not from the attention variant. I also visualised intermediate feature maps to see what each layer responds to.</p>
    </Section>
    <Section title="Limits and learnings"><p>These are results from one internship project on public benchmark data, not a clinical system. The main lesson was that careful, controlled experiments (threshold, loss, scheduling) mattered more than adding architectural complexity.</p>
      <p className="text-base"><Link href="https://github.com/sreelasyamuvva/Retinal-blood-vessel-segmentation">View the code on GitHub</Link></p></Section>
  </article>)
}
export function Drone() {
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="Real-time object detection on edge GPUs" sub="A machine-learning research internship project on detecting objects in aerial surveillance video for real-time use on edge hardware."
      meta={[['Context', 'ML research internship, CHESS, DRDO (August 2025 to January 2026)'], ['Team', 'Worked together with a project partner'], ['Stack', 'Python, YOLOv8, NVIDIA edge GPUs']]} />
    <Section title="Overview">
      <p>The work involved curating about 13,000 annotated images from 450 aerial surveillance videos, building a YOLOv8-based detector, and balancing accuracy against inference speed for real-time deployment on edge hardware.</p>
      <Tags items={['Data curation', 'YOLOv8', 'Class imbalance', 'Data augmentation', 'Model tuning', 'Edge deployment']} />
    </Section>
    <Section title="Challenges"><p>The main challenges were an imbalanced set of object classes, getting the model to perform well on small aerial objects, and meeting real-time speed constraints on edge GPUs.</p>
      <p className="text-base text-mute">This project is confidential, so I have kept this page to a general description with no data, images, code or results. I am happy to talk through what I can in an interview.</p></Section>
  </article>)
}
export function English() {
  return (<article className="mx-auto max-w-6xl px-6">
    <Hero title="AI-driven English communication platform" sub="A web platform for practising spoken English through AI conversations, group discussions and slide summaries."
      meta={[['Context', 'Software Engineering Lab, RGUKT Ongole'], ['Team', 'Team of five. I coordinated planning, implementation, API integration and feature development.'], ['Stack', 'Flask, Python, JavaScript, Deepgram, Groq, Google Generative AI']]} />
    <Section title="What it does">
      <ul className="list-disc space-y-3 pl-5">
        <li><b>Group discussion.</b> Generates a topic, simulates several participants, and gives vocabulary and grammar suggestions on the user's contributions.</li>
        <li><b>One-on-one AI conversation.</b> A voice conversation: speech is converted to text, an AI model replies, and the reply can be spoken back.</li>
        <li><b>Slide summariser.</b> Upload a PowerPoint file and get a concise summary of each slide.</li>
      </ul>
    </Section>
    <Section title="How it is built">
      <Flow steps={[['Web interface', 'HTML, CSS and JavaScript'], ['Flask backend', 'Python with REST-style endpoints, sessions and file upload'], ['AI services', 'Deepgram for speech, Google Generative AI and Groq for language, python-pptx and Pillow for slides']]} />
      <p>The app also has an admin module for user and session management, activity monitoring and analytics, plus About, Technical Details and Contact pages.</p>
      <Tags items={['Flask', 'Python', 'JavaScript', 'Deepgram', 'Groq', 'Google Generative AI', 'python-pptx', 'Pillow']} />
    </Section>
    <Section title="Notes"><p className="text-base text-mute">This is an academic project. The repository includes documentation with design, UML diagrams, testing and screenshots. I have not measured learning outcomes or user results.</p>
      <p className="text-base"><Link href="https://github.com/sreelasyamuvva/AI-ProJ">View the repository on GitHub</Link></p></Section>
  </article>)
}
