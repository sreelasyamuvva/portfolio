# Sree Lasya Muvva: UX and Product Design Portfolio

Personal portfolio of Sree Lasya Muvva, a Product Design and Management student at IIIT Hyderabad with an engineering background.

It includes two case studies:

- **Breakfast Paradox**: a team research and design project on why IIIT Hyderabad students skip breakfast (in progress).
- **IRCTC: reimagining train booking**: a UX audit and a Figma Make redesign concept with traditional and AI-assisted train search.

## Tech stack

React, Vite, Tailwind CSS, Framer Motion and Lucide icons. Fonts: Bricolage Grotesque and Instrument Sans (Google Fonts).

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints, usually http://localhost:5173.

To make a production build:

```bash
npm run build
```

## Project structure

```
public/
  img/            Project images and research artifacts
  resume.pdf      Downloadable resume
src/
  App.jsx         Home page, navigation, page transitions
  Breakfast.jsx   Breakfast Paradox case study
  Irctc.jsx       IRCTC case study
  ui.jsx          Shared case study components
  fx.jsx          Cursor, scroll reveals, text animation
  data.js         Contact details, skills, timeline
```

## Updating the portfolio

- **Contact details, skills, timeline:** edit `src/data.js`.
- **Resume:** replace `public/resume.pdf` with the new file, keeping the same name.
- **Images:** add files to `public/img` and reference them as `./img/your-file.png`.
- **Case study content:** edit `src/Breakfast.jsx` or `src/Irctc.jsx`. Sections marked "Work in progress" use the `Wip` component, so swap them for real content as the project advances.
- **New project:** create a page component like `src/Irctc.jsx`, add a route for it in `src/App.jsx`, and add a `Project` card on the home page.

## Deployment

The site is hosted on Vercel and connected to this GitHub repository. Pushing a change to the `main` branch updates the live site automatically.