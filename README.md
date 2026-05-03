# Architecture Portfolio Website

A modern responsive architecture portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Overview

This project is a portfolio website for an architecture and design brand. It includes:
- A landing hero section
- Featured projects cards with modal details
- About section with bilingual content
- Contact section with editable contact details
- Admin panel for managing content locally
- RTL support for Arabic language
- Local storage persistence for content updates

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Wouter for routing
- Local storage for data persistence
- Firebase CLI installed locally for hosting/deployment support

## Project Structure

- `App.tsx` — application shell with routing, theme, tooltip, and error boundary
- `src/main.tsx` — React root render entry point
- `pages/Portfolio.tsx` — main portfolio page with site sections and admin logic
- `components/` — UI components for navigation, hero, projects, about, contact, footer, admin panel, modals
- `hooks/useStorage.ts` — model management and localStorage persistence
- `DEPLOYMENT.md` — deployment guide for multiple hosting platforms

## Key Features

### Bilingual Support
- English and Arabic content in all major sections
- Automatic RTL layout switching for Arabic
- Language selection persisted in `localStorage`

### Admin Panel
- Protected by password (`admin` by default)
- Editable tabs for:
  - Hero content
  - Projects
  - About section
  - Contact details
  - Settings and messages
- Changes are saved to local storage and immediately reflected on the site

### Projects Section
- Displays featured and regular project cards
- Supports multiple project images
- Includes premium project highlighting
- Click a project to open a detailed modal

### Contact & Site Info
- Contact section contains editable email, phone, and location
- Footer and navigation integrate content from the shared model

## Running Locally

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the site in your browser at:

```text
http://localhost:5173
```

## Build

Create a production build:

```bash
npm run build
```

The output is generated in `dist/`.

## Preview Production Build

```bash
npm run preview
```

## Deployment

See `DEPLOYMENT.md` for deployment instructions across these platforms:
- Vercel
- Netlify
- GitHub Pages
- Docker
- AWS Amplify
- Firebase Hosting
- Self-hosted VPS

## Firebase Hosting Notes

This project already has `firebase-tools` installed locally as a development dependency. You can initialize and deploy using:

```bash
npx firebase init hosting
npm run build
npx firebase deploy
```

## Customization

The site content is driven by the model in `hooks/useStorage.ts`.

Update default text, project entries, and contact details there, or use the admin panel to edit content in the browser.

## Useful Files

- `App.tsx` — application root and provider setup
- `pages/Portfolio.tsx` — page composition and admin state logic
- `components/AdminPanel.tsx` — admin UI and content tabs
- `hooks/useStorage.ts` — default content model and persistence
- `DEPLOYMENT.md` — deployment guide for hosting

## Notes

- The admin password default is `admin`.
- The site currently supports only one local admin account and local storage persistence.
- For production deployment, replace any sample data and set up a secure backend if needed.
