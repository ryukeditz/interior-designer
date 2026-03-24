Redesign my existing React/Vite website so it feels dramatically closer in layout rhythm, typography scale, whitespace discipline, and cinematic editorial polish to https://anotherlatte.com/, while remaining fully branded as Nestora Studio. Do not copy Another Latte's brand name, copywriting, or images. Copy the level of refinement, not the identity.

This is a real code rewrite task, not a mockup task.

You are editing an existing production-style codebase:
- Stack: React 19 + Vite + GSAP
- Main app files live in `src/`
- Key files: `src/App.jsx`, `src/styles.css`, `src/content.js`, `src/components/*`
- The project already builds successfully
- Keep the existing project data and general content from `src/content.js`
- Keep the contact form logic working
- Keep the internal selected-project detail flow working
- Use the existing local images in `public/images/projects/villa 1`, `villa 2`, and `villa 3`
- Stop depending on generic remote placeholder imagery for the main visual experience wherever possible

The current result still feels too template-like because:
- the hero is too generic and not cinematic enough
- headings are not large/light enough
- sections still read like reusable portfolio components instead of curated editorial compositions
- spacing is too uniform and safe
- cards feel too boxy
- footer ending is too ordinary
- the overall art direction is not yet at the level of the reference

I want a more aggressive redesign. Push it much closer to Another Latte's visual rhythm.

Core art direction:
- warm latte / stone off-white background
- deep ash / charcoal typography
- restrained neutral palette
- huge airy typography
- Swiss/editorial feeling
- luxury through restraint, not decoration
- minimal but not empty
- image-led storytelling
- asymmetrical rhythm
- confident whitespace
- full-bleed moments mixed with quiet structured grids

Strict visual rules:
- Remove generic portfolio-template feeling
- Remove obvious “card UI” treatment wherever possible
- Avoid rounded-corner SaaS aesthetics
- Avoid obvious drop-shadow-heavy boxes
- Avoid cramped text blocks
- Avoid small timid headings
- Avoid overdesigned buttons
- Avoid trendy gimmicks
- Avoid flashy parallax

Design system requirements:
- Background tone similar in spirit to `#eee9e0`
- Text tone similar in spirit to `#262626`
- Optional muted accents can come from walnut, olive, stone, brass, or faded clay
- Use CSS custom properties for all major design tokens
- Typography should feel like Neue Haas Display / Swiss editorial typography
- Headlines should be much larger than they are now, with lighter weight and tight line-height
- Fine dividers should be subtle and elegant
- Body text should feel premium, calm, and sparse

Hero direction:
- Make the hero a true full-screen cinematic opening
- Use a strong real interior image from the local project assets as the hero background
- Add a subtle dark gradient or wash so the hero text reads cleanly
- Put an oversized `Nestora Studio` wordmark at the center of the hero, similar in confidence and scale to the reference
- Keep the typography very large, very light, and very restrained
- Add one supporting line that communicates the studio’s disciplines in a refined way
- Add a bottom information strip with exactly 3 items
- Keep the header transparent over the hero and let it transition into a soft light blurred header on scroll

Header direction:
- Very minimal
- Small elegant brand mark / wordmark
- Centered or carefully balanced navigation
- No chunky CTA in the header
- The header should feel almost invisible at first, then quietly appear through scroll state

Projects section direction:
- This section is the most important after the hero
- Build a staggered two-column editorial grid with strong vertical offsets similar in feel to Another Latte
- Images should dominate
- Text should be minimal and elegant
- Stronger spacing between projects
- Let alternating project cards sit lower to create rhythm
- Make hover behavior subtle and premium
- Keep cards clickable into the existing detail view
- First viewport of projects should feel like a design studio portfolio, not a generic React gallery

About section direction:
- Make it feel like an editorial spread
- Large text block with very strong type hierarchy
- Use image and text tension, not boxed layout
- Fewer obvious section containers

Approach section direction:
- This should feel like studio philosophy, not a checklist
- Use oversized heading, restrained steps, and a more gallery-like layout
- Avoid uniform boxed sub-items

Services section direction:
- Replace the current repeated-row generic feel with a more art-directed composition
- Use large numbering, elegant separators, image fragments, and uneven spacing
- Make the section feel premium and curated

Project detail view direction:
- Turn it into a true case-study experience
- Strong opening image
- Much better title scale
- Refined metadata presentation
- Long-form narrative with whitespace and rhythm
- Gallery should feel curated, not like a plain equal grid
- Keep the existing React interaction model unless there is a clearly better lightweight approach

Contact section direction:
- Quiet, elegant, and editorial
- Keep the existing form functionality
- Improve the layout so it feels less like a standard contact block
- Make the contact information feel premium and sparse

Footer direction:
- End with a strong oversized Nestora Studio closing statement or giant wordmark
- This should be a memorable final visual moment
- Keep supporting links minimal and refined
- It should feel much closer to the emotional impact of Another Latte’s footer ending

Motion direction:
- GSAP motion should be subtle, slow, and polished
- Fades, lifts, reveals, and gentle timing changes are enough
- No heavy effects
- No excessive motion stacking

Technical requirements:
- Rewrite the actual React components and CSS
- Keep the code clean and buildable
- Do not just describe changes
- Return full final contents for every changed file
- Put the filename above each code block
- Keep mobile responsiveness excellent
- Preserve accessibility and keyboard interaction
- Preserve anchor navigation
- Preserve WhatsApp/contact pathways
- Fix any broken-looking special characters or encoding issues in existing copy if needed

Files most likely to need real changes:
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
- `src/content.js` if labels or copy need cleanup

Extra instruction:
- If the current layout structure is limiting the result, you are allowed to substantially restructure the JSX and CSS, as long as the app remains clean and functional
- Prioritize visual quality over preserving the old section markup
- Make it feel designed by a high-end creative studio, not assembled from reusable site sections

Output format:
- Give me only the rewritten code
- For every changed file, print the full updated file content
- Do not start with explanations

The goal:
Make Nestora Studio feel as elevated, cinematic, art-directed, and editorially paced as Another Latte, while still being clearly Nestora Studio.
