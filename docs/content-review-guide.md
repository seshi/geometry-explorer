# Geometry Explorer — Content Review Guide

This branch is a review candidate. It is intentionally not published to GitHub Pages.

## What is included

There are 12 original Grade 2–3 lessons, arranged as a 12-week path:

| Week | Lesson | Main discovery |
|---:|---|---|
| 1 | Meet the shapes | Recognise circles, triangles, squares and rectangles |
| 2 | Sides, corners and vertices | Count and describe boundaries |
| 3 | Lines are everywhere | Notice straight, curved and crossing lines |
| 4 | Build shapes inside shapes | Compose and rearrange smaller shapes |
| 5 | Let's discover angles | Notice openings and turns |
| 6 | Triangle detectives | Identify triangles in different orientations |
| 7 | Triangle construction studio | Build and test triangles with strips |
| 8 | Polygon pattern workshop | Recognise polygons and create repeating patterns |
| 9 | Meet 3D shapes | Explore cubes, spheres, cylinders, cones and cuboids |
| 10 | Compare and measure | Estimate, compare and measure length |
| 11 | Maps, turns and directions | Follow routes and describe turns |
| 12 | Design a geometry playground | Apply shape, solid, measurement and spatial ideas |

## Review each lesson for

- **Mathematical accuracy:** are definitions, examples and answer choices correct?
- **Age fit:** can a Grade 2–3 learner understand the words with light adult support?
- **Discovery before explanation:** does the learner get to notice, guess, test and then name?
- **Activity practicality:** are materials easy to find, instructions clear and safety notes sensible?
- **Reasoning:** does the puzzle invite explaining, not just guessing?
- **Voice:** is the tone encouraging without being babyish or overly wordy?
- **Visual support:** does the illustration help explain the idea rather than decorate the page?
- **Accessibility:** are colour, text size and interaction not the only way to understand the task?

## Important design choices

- No countdowns, leaderboards or speed-based scoring.
- Incorrect answers should receive a useful hint, never a penalty.
- Accept drawings, models, spoken explanations and multiple valid solutions.
- Household activities involving cutting or small parts need adult help.
- The 3D playground is an exploration aid; learners should also handle or draw real objects.

## Current interactive experience

- Each lesson has an original SVG scene and a short multiple-choice discovery prompt.
- The Three.js playground supports six rotatable solids. Drag to inspect; select a different solid to compare its features.
- Lesson completion is a lightweight in-session marker, not a graded score.

## Approval gate

1. Review the 12 lessons in order, ideally with a child in the target age range.
2. Record corrections in the PR review or as comments against the relevant lesson.
3. Fix content and re-run `npm run validate:content` and `npm run build`.
4. Approve and merge the review branch only when the content and interaction are accepted.
5. Publish from `main` after approval. Review-branch pushes do not deploy.
