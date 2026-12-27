# Dulan Dhanush | Personal Portfolio

<p align="center">
  <strong>Software Engineering · AI · Emerging Technology</strong>
  <br />
  A personal portfolio showcasing my projects, technical interests, and development journey.
  <br /><br />
  <a href="https://dulandhanush.github.io/portfolio-website/">View Live Portfolio</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/DulanDhanush">GitHub</a>
  &nbsp;·&nbsp;
  <a href="https://linkedin.com/in/dulan-dhanush-b76a44300">LinkedIn</a>
</p>

---

## Overview

This repository contains the source code for my personal portfolio website.

The portfolio is designed to present my work, development experience, technical interests, and ongoing learning in software engineering. It provides a central place to explore my projects, review my CV, and connect with me.

The application is built with React and TypeScript, with a responsive interface, interactive components, and a dark visual design.

**Live Website:**  
https://dulandhanush.github.io/portfolio-website/

## Features

- **Responsive Design** — Layouts adapted for desktop, tablet, and mobile devices.
- **Interactive Navigation** — Navigation between portfolio sections with smooth scrolling.
- **Command Palette** — Quick navigation through keyboard shortcuts and searchable commands.
- **Project Showcase** — Explore selected projects, their descriptions, and relevant links.
- **CV Viewer** — View and download my CV directly from the portfolio.
- **Contact Form** — Contact functionality integrated with Formspree.
- **Social Links** — Direct access to my professional profiles.
- **Custom Visual Identity** — Personal branding, typography, icons, and visual elements.
- **GitHub Pages Deployment** — Automated production builds and deployment through GitHub Actions.

## Technology Stack

| Category            | Technologies              |
| ------------------- | ------------------------- |
| Frontend            | React 19, TypeScript      |
| Build Tool          | Vite                      |
| Styling             | Tailwind CSS v4           |
| Animations          | Motion                    |
| Icons               | Lucide React, React Icons |
| Document Rendering  | PDF.js                    |
| Contact Integration | Formspree                 |
| Hosting             | GitHub Pages              |
| CI/CD               | GitHub Actions            |

## Getting Started

You can run the project locally by following these steps.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (Node.js 22 recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/DulanDhanush/portfolio-website.git
```

### 2. Navigate to the project directory

```bash
cd portfolio-website
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Vite will provide a local development URL in the terminal, usually:

```text
http://localhost:5173/
```

Open that address in your browser.

## Available Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the development server.                |
| `npm run build`   | Creates an optimized production build.        |
| `npm run preview` | Runs a local preview of the production build. |
| `npm run lint`    | Runs ESLint to check the codebase.            |

## Project Structure

The repository follows a component-based React application structure.

```text
portfolio-website/
│
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment workflow
│
├── public/
│   ├── cv/                     # CV document
│   └── images/                 # Public images and visual assets
│
├── src/
│   ├── components/             # Reusable interface components
│   ├── sections/               # Portfolio sections
│   ├── data/                   # Portfolio content and project data
│   ├── App.tsx                 # Main application component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

## Deployment

The portfolio is hosted using GitHub Pages.

Deployment is automated through GitHub Actions.

Whenever changes are pushed to the `main` branch:

1. GitHub Actions checks out the repository.
2. Node.js is configured.
3. Project dependencies are installed.
4. Vite generates the production build.
5. The generated `dist` directory is uploaded and deployed to GitHub Pages.

The production website is available at:

https://dulandhanush.github.io/portfolio-website/

### GitHub Pages Configuration

The Vite configuration uses the repository's deployment path:

```typescript
base: "/portfolio-website/";
```

GitHub Pages is configured to use **GitHub Actions** as its deployment source.

## Selected Projects

The portfolio showcases selected projects from my development journey, including:

- **HumanStyle** — An AI-oriented writing tool focused on making generated writing more natural while preserving the original meaning and voice.
- **MarketScope** — A software project exploring market-related information and analysis.
- **MERN Tech Blog** — A blog application built around the MERN technology stack.
- **Lecture Reminder Bot** — A project focused on lecture reminders and notifications.
- **YouTube MP3 Desktop** — A desktop application for audio extraction from YouTube videos.
- **Smart Agriculture System** — A Java desktop application developed with database integration.

Visit the live portfolio to explore the projects and their available source-code links.

## Connect With Me

I'm interested in software engineering, AI-powered applications, and emerging technologies. I'm continuously learning, experimenting, and building projects to strengthen my technical skills.

<p>
  <a href="https://github.com/DulanDhanush">GitHub</a>
  &nbsp;·&nbsp;
  <a href="https://linkedin.com/in/dulan-dhanush-b76a44300">LinkedIn</a>
  &nbsp;·&nbsp;
  <a href="https://dulandhanush.github.io/portfolio-website/">Portfolio</a>
</p>

**Email:** dulandhanush0@gmail.com

---

<p align="center">
  <sub>Designed and developed by Dulan Dhanush.</sub>
  <br />
  <sub>All glory to God.</sub>
</p>
