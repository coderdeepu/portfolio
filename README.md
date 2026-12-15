# Deepesh R — Cybersecurity Portfolio

A modern, responsive personal portfolio website for **Deepesh R**, an aspiring SOC Analyst and Blue Team cybersecurity enthusiast. Built with React, Vite, and Tailwind CSS, and configured for deployment on GitHub Pages.

## Live Site

After deployment, the site will be available at:

- https://coderdeepu.github.io/<repository-name>/

> Replace <repository-name> with your actual GitHub repository name (for a user site repo named coderdeepu.github.io, the URL is https://coderdeepu.github.io/).

## Features

- Professional cybersecurity-themed dark UI (black/navy + green/cyan accents)
- Responsive layout for desktop, tablet, and mobile
- Sections: Hero, About, Skills, Experience, Projects, Certifications, Learning Journey, Contact
- Smooth in-page navigation with active section highlighting
- Subtle animated hero background (respects prefers-reduced-motion)
- SEO-friendly meta tags and semantic structure
- Data-driven content via a single profile file for easy updates
- GitHub Actions workflow for automatic GitHub Pages deployment

## Tech Stack

- **React 19** (UI)
- **Vite** (build tool / dev server)
- **Tailwind CSS v4** (styling)
- **GitHub Actions** (deployment)

## Project Structure

`	ext
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Pages deployment workflow
├── public/
│   ├── favicon.svg           # Site icon
│   └── resume.pdf            # (add your resume here)
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Journey.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── profile.js        # <-- EDIT THIS to update your content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended; v20 used in CI)
- npm (comes with Node.js)

### Install

`ash
npm install
`

### Run locally (development)

`ash
npm run dev
`

Then open the URL shown in the terminal (usually http://localhost:5173).

### Build for production

`ash
npm run build
`

The production build is output to the dist/ folder.

### Preview the production build

`ash
npm run preview
`

## Customizing Content

Most personal content lives in one file:

- src/data/profile.js

Update this file to change:
- Name, title, and about text
- Skills
- Internships
- Certifications (including erifyUrl for credential links)
- Projects (including GitHub repo links when ready)
- Contact details (add your email to the email field)

### Add your resume

Place your resume PDF at:

`
public/resume.pdf
`

The "Download Resume" button in the hero section links to ./resume.pdf.

### Add project GitHub links

In src/data/profile.js, set the github field for each project:

`js
github: 'https://github.com/coderdeepu/your-repo-name',
`

> Only add real repository URLs. Leave empty ('') if a repo isn't published yet.

## Deploy to GitHub Pages

This project is preconfigured for GitHub Pages using GitHub Actions.

### 1. Create a GitHub repository

Create a new repository on GitHub (for example: portfolio or coderdeepu.github.io).

> **Do not push anything until you're ready and have confirmed.**

### 2. Push the project

`ash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/coderdeepu/<repository-name>.git
git push -u origin main
`

### 3. Enable GitHub Pages

1. Go to your repository on GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included workflow (.github/workflows/deploy.yml) will build and deploy on every push to main.

You can also trigger a deploy manually from the **Actions** tab using "Run workflow".

### Notes on the base path

ite.config.js uses ase: './', which makes the built site work when hosted from a subpath (like https://coderdeepu.github.io/portfolio/). This is the safest default for GitHub Pages project sites.

## Quality Checklist

- [x] Responsive (desktop/tablet/mobile)
- [x] Semantic sections and accessible navigation
- [x] No fabricated experience/certifications/links
- [x] Production build verified
- [x] GitHub Pages workflow included

## License

This project is personal portfolio content for Deepesh R. Feel free to use the structure as inspiration, but please do not reuse personal information.
