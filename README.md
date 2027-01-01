# Geometry Explorer

A visual, curiosity-led geometry learning experience for Grades 2–3.

## Learning philosophy
Explore first. Notice patterns. Build with your hands. Explain your thinking. Formal vocabulary follows discovery—not the other way around. There are no timed tests or speed scores.

## The 12-week journey
1. **Shape detectives:** meet shapes, count sides and corners, notice lines.
2. **Angle explorers:** compose shapes, discover angles and investigate triangles.
3. **Shape builders:** construct triangles, explore polygons and meet 3D solids.
4. **Geometry inventors:** compare and measure, navigate with maps and design a playground.

The 12 original lesson texts live in `content/lessons/`; the curriculum map is in `content/curriculum/roadmap.yaml`.

## Visual and interactive learning
- Original SVG illustrations for each lesson.
- A Three.js 3D playground with cube, sphere, cylinder, cone, pyramid and ring solids.
- Drag to rotate, zoom to inspect and select a solid to reveal its shape clues.
- A short, lesson-aligned discovery question with hints and feedback.
- Responsive lesson reader and progress markers.

## Development
```bash
npm install
npm run dev
```

## Build and content validation
```bash
npm run validate:content
npm run build
npm run preview
```

The content validator checks that all 12 registered lesson files exist, contain an opening mystery prompt and reflection, and are substantial enough to be a complete exploration.

## Review and deployment
Work in the `content-review` branch first. Pushes to review branches run content validation and a production build, but **do not deploy**. Review the learning content, visuals, age suitability and accessibility before merging to `main`.

Only pushes to `main` publish to GitHub Pages. The deployment workflow can also be manually dispatched from `main`; do not run it until the content is approved.

See [the content review guide](docs/content-review-guide.md) before approval.

## License
Project code and original educational content: MIT unless otherwise stated. This project is independently authored and is inspired by visual-discovery pedagogy; it does not reproduce Math 3.0 text or illustrations.
