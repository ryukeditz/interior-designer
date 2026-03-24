# Nestora Studio — Local Development Snapshot

## Overview
- Stack: React (Vite) + GSAP (ScrollTrigger) front-end, Express + Mongoose-ready API back-end
- Purpose: Premium editorial interior design studio site with case studies, services, contact, and CMS-ready scaffolding
- Local URLs: Front-end http://localhost:5175 (auto-picked) / Back-end http://localhost:4000

## Front-End Content & Structure
- Hero: Centered wordmark, support line, CTA to projects, secondary CTA to WhatsApp; background image via `heroContent.heroImage`
- Navigation: Anchor links (Studio, Projects, Services, Contact); header gains background after scroll
- Projects: 6 fully populated entries (title, location, year, category, client, size, concept, process, materials, image gallery)
- About: Philosophy + supporting image
- Approach: 4-stage process (Concept, Development, Material Dialogue, Execution) + anchor image
- Services: Four services with rich descriptions and visual anchors
- Contact: Form fields (name, email, project type, location, budget, message) posting to `${VITE_API_URL||'http://localhost:4000'}/api/contact`; contact details include email, phone, WhatsApp, Instagram
- Footer: Closing statement, contact links (email/phone/WhatsApp), location, Instagram, navigation links, textured background
- Floating WhatsApp: Fixed bottom-right button (global)
- Project Detail Template: Hero image, metadata sidebar, concept, process, material chips, gallery, closing CTAs (contact + WhatsApp)

## Key Files
- Content: `src/content.js`
- Layout/flow: `src/App.jsx`
- Components: `src/components/` (Hero, Header, ProjectsSection, AboutSection, ApproachSection, ServicesSection, ContactSection, ProjectDetailTemplate, Footer, FloatingWhatsApp)
- Styles: `src/styles.css`
- Back-end: `server/index.js`, models in `server/models/Project.js`, `Service.js`, `ContactMessage.js`
- Env: `.env` with `VITE_API_URL=http://localhost:4000`

## Data Highlights (Projects)
1) Villa Solis — Doha, Qatar — Residential — 2024 — Private Client — 820 sqm — Travertine/linen/bronze palette — Concept: filtered daylight via stone fins; Process: light studies + stone thresholds; Images: 3 URLs  
2) Harbour Atelier — Copenhagen — Workspace — 2025 — Design Collective — 540 sqm — Oak/linen/steel — Concept: harbour views framed by oak portals; Process: acoustic linen screens and concealed services; Images: 3 URLs  
3) Casa Vetra — Milan — Residential — 2024 — Private Client — 310 sqm — Limestone/bronze/walnut — Concept: crafted boxes with deep thresholds; Process: door reveal mockups, bronze prototypes; Images: 3 URLs  
4) Linea Hotel — Barcelona — Hospitality — 2023 — Boutique Group — 6,400 sqm — Alabaster/plaster/oak/brass — Concept: terraced public zones, diffused alabaster light; Process: prototype suites with acoustic fabric walling; Images: 3 URLs  
5) Atlas Workspace — Dubai — Workplace — 2025 — Technology Group — 1,200 sqm — Mineral plaster/oak/nickel/boucle — Concept: calm spines with planting; Process: glare/climate sims, joinery prototypes; Images: 3 URLs  
6) Fjord Gallery Residence — Oslo — Residential — 2023 — Art Collector — 460 sqm — Bleached oak/microcement/wool/steel — Concept: gallery spine with north light; Process: reflection control tests, bespoke plinths/rails; Images: 3 URLs

## Services (with visuals)
- Interior Design: Concept planning, layout, lighting direction, execution detailing (residential/hospitality)
- Spatial Branding: Identity integration with interior form, signage, experiential positioning (hospitality/retail)
- Creative Direction: Narrative definition across architecture/objects/visual communication, shoots/launches
- Product Design: Custom furniture/object systems extending architectural language

## Approach Stages
- Concept — Site/light/client intent distilled into proportion, threshold, atmosphere
- Development — Spatial planning, mock-ups, detail iterations testing light/acoustics/flow
- Material Dialogue — Palettes balanced for touch/maintenance/sourcing with maker collaboration
- Execution — Coordinated documentation and site presence to deliver intent

## Contact Details
- Email: roshan3132007@gmail.com
- Phone: +91 62890 59806
- WhatsApp: https://wa.me/916289059806
- Instagram: https://instagram.com/nestorastudio
- Location: London — working internationally

## Back-End
- Express server at port 4000; routes: `/api/health`, `/api/projects` (GET/POST), `/api/services` (GET/POST), `/api/contact` (POST)
- Models: projects, services, contact_messages (Mongoose schemas)
- If `MONGODB_URI` is unset, runs in in-memory mock mode (no persistence)

## Local Run
- Install deps: `npm install`
- Start API: `npm run server` (expects `MONGODB_URI` for persistence; otherwise mock)
- Start front-end: `npm run dev -- --host --port 5174` (falls back to next free port; currently 5175)
- Env: ensure `.env` contains `VITE_API_URL=http://localhost:4000`

## Animation Coverage
- Intro: staged wordmark/support/hero/header fade/scale
- Scroll reveals: hero, projects stagger, about, approach, services list stagger, contact, cards (`reveal-up`/`reveal-fade`/`reveal-card`), hero parallax

## Outstanding (optional)
- Set `MONGODB_URI` for real persistence
- QA visual balance on http://localhost:5175 after asset loads
- Update imagery to final photography when available
