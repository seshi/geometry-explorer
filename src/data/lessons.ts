export type Lesson = { id: string; title: string; subtitle: string; duration: string; file: string }
export const lessons: Lesson[] = [
  { id: 'meet-the-shapes', title: 'Meet the shapes', subtitle: 'Look closely. Shapes are all around us.', duration: '15 min', file: '01-meet-the-shapes.md' },
  { id: 'sides-and-corners', title: 'Sides, corners and vertices', subtitle: 'What makes one shape different from another?', duration: '15 min', file: '02-sides-and-corners.md' },
  { id: 'lines-everywhere', title: 'Lines are everywhere', subtitle: 'Straight, curved, and crossing paths.', duration: '15 min', file: '03-lines-everywhere.md' },
  { id: 'shapes-within-shapes', title: 'Build shapes inside shapes', subtitle: 'Can smaller pieces make a bigger picture?', duration: '20 min', file: '04-shapes-within-shapes.md' },
  { id: 'discover-angles', title: "Let's discover angles", subtitle: 'Every corner has a little story.', duration: '20 min', file: '05-discover-angles.md' },
  { id: 'triangle-detectives', title: 'Triangle detectives', subtitle: 'Three sides. Many possibilities.', duration: '20 min', file: '06-triangle-detectives.md' }
]
export const stages = [
  { name: 'Shape detectives', weeks: 'Weeks 1–3', description: 'Shapes, lines and patterns', range: [0, 3] },
  { name: 'Angle explorers', weeks: 'Weeks 4–6', description: 'Corners, angles and symmetry', range: [3, 6] },
  { name: 'Shape builders', weeks: 'Weeks 7–9', description: 'Triangles, polygons and 3D objects', range: [6, 9] },
  { name: 'Geometry inventors', weeks: 'Weeks 10–12', description: 'Measurement, spatial thinking and projects', range: [9, 12] }
]
