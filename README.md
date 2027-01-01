# Geometry Explorer

A visual, curiosity-led geometry learning experience for Grades 2–3.

## Learning philosophy
Explore first. Notice patterns. Build with your hands. Explain your thinking. Formal vocabulary follows discovery—not the other way around.

## Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Content
Lessons live as Markdown in `content/lessons/`; the reader and curriculum metadata live separately in `src/`. Add a lesson by creating a Markdown file and registering it in `src/data/lessons.ts`.

## Deployment
Pushes to `main` build the Vite site and publish it to GitHub Pages. Enable **Settings → Pages → Build and deployment → GitHub Actions** if it is not already selected.

## License
Project code and original educational content: MIT unless otherwise stated. This project is independently authored and is inspired by visual-discovery pedagogy; it does not reproduce Math 3.0 text or illustrations.
