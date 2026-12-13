# Sree Lasya Muvva: Product, Design and Technology Portfolio

Personal portfolio of Sree Lasya Muvva, a Product Design and Management student at IIIT Hyderabad with a computer science and engineering background.

Case studies span three areas:

- **Product and Strategy:** Queueless (restaurant queue platform) and Construction Cost Estimation (market research and validation).
- **Design and Experience:** Breakfast Paradox / FlexiBreakfast (design thinking) and IRCTC reimagined (UX audit and prototype).
- **Engineering and AI:** retinal vessel segmentation, real-time object detection on edge GPUs (confidential, general description only) and an AI English communication platform.

## Tech stack

React, Vite, Tailwind CSS, Framer Motion and Lucide icons. Fonts: Bricolage Grotesque and Instrument Sans (Google Fonts).

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints, usually http://localhost:5173. For a production build run `npm run build`.

## Project structure

```
public/
  img/            Project images and research artifacts
  resume.pdf      Downloadable resume
src/
  App.jsx         Home page, project filters, navigation, routing
  Breakfast.jsx   Breakfast Paradox case study
  Queueless.jsx   Queueless case study
  Construction.jsx  Construction cost estimation case study
  Irctc.jsx       IRCTC case study
  Tech.jsx        Retinal segmentation, edge detection and English platform pages
  ui.jsx          Shared case study components
  fx.jsx          Cursor, scroll reveals, text animation
  data.js         Contact details, skills, timeline
vercel.json       Rewrites so case study links like /queueless work directly
```

## Updating the portfolio

- **Contact details, skills, timeline:** edit `src/data.js`.
- **Resume:** replace `public/resume.pdf`, keeping the same name.
- **Images:** add files to `public/img` and reference them as `/img/your-file.png`.
- **New project:** create a page component, add a route in `src/App.jsx` and an entry in the `WORK` list.

## Deployment

Hosted on Vercel and connected to this repository. Pushing to `main` updates the live site.
