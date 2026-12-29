# Rishabh Gupta | Personal Portfolio

Personal portfolio for **Rishabh Gupta**, a first-year B.Tech student in Computer Science Engineering – Data Science Analytics. The site introduces my background, interests, projects, skills, and ways to connect.

**Live Demo:** [portfolio-zero-lattency.vercel.app](https://portfolio-zero-lattency.vercel.app)

## Features

- Responsive layout with mobile navigation
- Sections for about, education, projects, skills, experience, and contact
- Motion effects that respect reduced-motion preferences
- Social links for GitHub, LinkedIn, and X
- Search and social-sharing metadata

## Built With

- React 18
- Vite 6
- Tailwind CSS 3
- Framer Motion
- Lucide React

## Getting Started

Install [Node.js](https://nodejs.org/) 18 or newer, then run:

```bash
npm ci
npm run dev
```

Vite prints a local development URL in the terminal.

## Production Build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`. The preview command serves that build locally.

## Deploying

The project is configured for a static Vite deployment and does not require environment variables. To deploy with Vercel:

1. Import `https://github.com/rishabh-appends/portfolio` in Vercel.
2. Select the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy the production build.

## Project Structure

```text
src/
  components/   Page sections and reusable UI
  data/         Portfolio text, project details, and social links
  styles/       Tailwind entry point and global styles
public/         Static assets such as the favicon
index.html      App shell and SEO metadata
```

Personal details, projects, skills, experience, and social links are maintained in `src/data/portfolio.js`.

## Find Me Online

- GitHub: [rishabh-appends](https://github.com/rishabh-appends)
- LinkedIn: [rishabhgupta-appends](https://www.linkedin.com/in/rishabhgupta-appends)
- X: [@rishabh_appends](https://x.com/rishabh_appends)
