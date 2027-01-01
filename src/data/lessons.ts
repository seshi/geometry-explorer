export type Lesson = { id: string; title: string; subtitle: string; duration: string; file: string }
export const lessons: Lesson[] = [
  { id: 'meet-the-shapes', title: 'Meet the shapes', subtitle: 'Look closely. Shapes are all around us.', duration: '15 min', file: '01-meet-the-shapes.md' },
  { id: 'sides-and-corners', title: 'Sides, corners and vertices', subtitle: 'Count the clues around each shape.', duration: '15 min', file: '02-sides-and-corners.md' },
  { id: 'lines-everywhere', title: 'Lines are everywhere', subtitle: 'Follow straight, curved and crossing paths.', duration: '15 min', file: '03-lines-everywhere.md' },
  { id: 'shapes-within-shapes', title: 'Build shapes inside shapes', subtitle: 'Fit little pieces together to make big pictures.', duration: '20 min', file: '04-shapes-within-shapes.md' },
  { id: 'discover-angles', title: "Let's discover angles", subtitle: 'Open, close and turn your way around corners.', duration: '20 min', file: '05-discover-angles.md' },
  { id: 'triangle-detectives', title: 'Triangle detectives', subtitle: 'Three sides. Many possibilities.', duration: '20 min', file: '06-triangle-detectives.md' },
  { id: 'triangle-workshop', title: 'Triangle construction studio', subtitle: 'Become a builder and test your triangle ideas.', duration: '20 min', file: '07-triangle-construction-studio.md' },
  { id: 'polygon-patterns', title: 'Polygon pattern workshop', subtitle: 'Create repeating patterns with straight-sided shapes.', duration: '20 min', file: '08-polygon-pattern-workshop.md' },
  { id: 'three-dimensional-shapes', title: 'Meet 3D shapes', subtitle: 'Explore cubes, spheres, cones and cylinders.', duration: '20 min', file: '09-meet-3d-shapes.md' },
  { id: 'compare-and-measure', title: 'Compare and measure', subtitle: 'Make a guess, measure carefully and compare.', duration: '20 min', file: '10-compare-and-measure.md' },
  { id: 'maps-and-turns', title: 'Maps, turns and directions', subtitle: 'Use geometry to find your way around.', duration: '20 min', file: '11-maps-turns-and-directions.md' },
  { id: 'geometry-playground', title: 'Design a geometry playground', subtitle: 'Bring all your discoveries together in one big project.', duration: '30 min', file: '12-design-a-geometry-playground.md' }
]
export const stages = [
  { name: 'Shape detectives', weeks: 'Weeks 1–3', description: 'Shapes, sides, corners and lines', range: [0, 3] },
  { name: 'Angle explorers', weeks: 'Weeks 4–6', description: 'Shape puzzles, angles and triangles', range: [3, 6] },
  { name: 'Shape builders', weeks: 'Weeks 7–9', description: 'Build triangles, patterns and 3D solids', range: [6, 9] },
  { name: 'Geometry inventors', weeks: 'Weeks 10–12', description: 'Measure, navigate and design', range: [9, 12] }
]
