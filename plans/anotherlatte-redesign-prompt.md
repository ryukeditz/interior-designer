Transform my existing React/Vite website into a premium editorial studio site inspired by the structure, restraint, rhythm, and polish of https://anotherlatte.com/, but keep the brand as Nestora Studio. Do not copy Another Latte's name, text, or assets. Capture the same level of luxury, whitespace, typography confidence, image-first storytelling, and minimal interaction design.

You are editing a real codebase, not generating a mockup.

Project context:
- Stack: React 19 + Vite + GSAP
- Main files: `src/App.jsx`, `src/styles.css`, `src/content.js`, and components inside `src/components/`
- The app already builds successfully with `npm run build`
- Keep the current content structure and project data from `src/content.js`
- Use the existing local project images from `public/images/projects/villa 1`, `public/images/projects/villa 2`, and `public/images/projects/villa 3`
- Avoid relying on random remote AI image URLs for the main experience
- Keep the contact form working with the existing API logic
- Keep the project detail view, but redesign it so it feels more immersive and editorial

What is wrong with the current result:
- It still feels like a generic portfolio template instead of a world-class design studio site
- The hero is too simple and not emotionally strong enough
- The navigation, spacing, and section rhythm do not yet match the premium editorial reference
- Some sections feel boxy and component-driven rather than art-directed
- The visual hierarchy is not as elegant or restrained as the reference

Target visual direction:
- Warm latte/off-white background similar in spirit to `#eee9e0`
- Deep ash text similar in spirit to `#262626`
- Refined neutral palette with maybe one muted accent drawn from stone, walnut, brass, or olive
- Typography should feel like Neue Haas Display or a similar refined Swiss editorial family
- Use very large, light-weight headings with tight line-height and confident negative letter spacing
- Body copy should be understated, airy, and highly readable
- Borders/dividers should be thin and quiet
- The whole site should feel expensive, calm, cinematic, and modern

Layout direction inspired by the reference:
- A full-screen hero with a cinematic background image
- A massive centered Nestora Studio wordmark over the hero image
- A subtle dark gradient over the hero image so white text remains crisp
- A transparent header over the hero that becomes a soft blurred light header after scrolling
- A bottom hero metadata strip with 3 concise labels
- A staggered two-column projects grid where alternating cards sit lower for a fashion/editorial rhythm
- Strong image-first storytelling with minimal but elegant captions
- Huge breathing room between sections
- About, approach, services, and contact sections should feel like curated editorial spreads, not default website blocks
- Footer should end with a bold oversized brand statement or wordmark instead of a generic small footer

Important brand rule:
- Keep the site clearly branded as Nestora Studio
- Keep my existing copy and project content as the base, but rewrite section layouts and presentation
- Do not make it a clone; make it feel like Nestora Studio viewed through the same design quality and spatial rhythm

Implementation requirements:
- Rewrite the layout and styling as needed across the React components and `src/styles.css`
- Keep the code clean, production-ready, and fully working
- Do not add new dependencies unless absolutely necessary
- Keep GSAP animations subtle and elegant
- Avoid flashy parallax overload or trendy UI gimmicks
- Prioritize motion that feels slow, smooth, and premium
- Make sure mobile layout is excellent, not just compressed desktop
- Keep accessibility in mind: contrast, focus states, readable text, keyboard-friendly interactive elements
- Preserve smooth anchor scrolling
- Preserve the WhatsApp and contact pathways, but style them more elegantly
- Use CSS variables for the design system
- Fix any broken-looking typography or encoding artifacts if present
- Avoid placeholder gray boxes; every major visual block should use a real image or a deliberate textured surface

Hero requirements:
- The hero should feel unmistakably premium on first load
- Use one of the strongest existing local images as the hero background if possible
- Show `Nestora Studio` as the dominant headline/wordmark
- Add a smaller supporting line that communicates interior architecture / spatial branding / creative direction
- Keep the bottom metadata strip with 3 short items, for example discipline, location, and studio quality

Projects section requirements:
- Make the projects grid feel close in rhythm to the reference site
- Use large images with restrained captions
- Add a subtle hover treatment: image zoom, text shift, overlay label, or softened opacity
- Keep the project cards clickable into the existing detail view
- Make sure the first screenful of projects looks striking and not crowded

About and approach requirements:
- Present these sections with a more art-directed split layout
- Use strong typographic contrast and generous whitespace
- Make the approach section feel more like a studio philosophy spread than a standard list

Services requirements:
- Services should feel editorial and premium, not like a plain repeated row component
- You can use large numbering, image slices, strong separators, and asymmetrical spacing
- Keep it elegant and restrained

Project detail requirements:
- The detail view should feel like a premium case-study page
- Large hero image, strong title treatment, elegant metadata, calm long-form narrative, and a gallery with deliberate rhythm
- Preserve the existing selectedProject flow in React unless you have a much better lightweight approach

Footer requirements:
- Replace the current generic footer feeling with a strong closing moment
- Large typography, minimal supporting information, refined links

Output requirements:
- Return complete updated code for every file you change
- If you change a file, print the full final contents of that file
- Keep filenames clear above each code block
- Do not give me a vague design description; actually rewrite the code
- Ensure the result builds successfully in the existing Vite project

Files you will likely need to update:
- `src/App.jsx`
- `src/styles.css`
- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/ProjectsSection.jsx`
- `src/components/AboutSection.jsx`
- `src/components/ApproachSection.jsx`
- `src/components/ServicesSection.jsx`
- `src/components/ContactSection.jsx`
- `src/components/ProjectDetailTemplate.jsx`
- `src/components/Footer.jsx`
- `src/components/FloatingWhatsApp.jsx`
- `src/content.js` only if needed for cleaner labels or copy fixes

Design keywords to follow closely:
- editorial
- cinematic
- Swiss
- restrained
- luxurious
- quiet confidence
- large-scale typography
- asymmetrical rhythm
- image-led
- tactile
- minimal but not empty

Do not respond with explanations first. Respond with the updated code.
