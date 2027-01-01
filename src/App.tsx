import { useEffect, useMemo, useState } from 'react'
import { marked } from 'marked'
import { BookOpen, ChevronLeft, ChevronRight, Compass, Menu, Sparkles, Lightbulb, Footprints } from 'lucide-react'
import { lessons, stages } from './data/lessons'
import ShapePlayground from './components/ShapePlayground'
import InstallAppButton from './components/InstallAppButton'

const modules = import.meta.glob('../content/lessons/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const challenges = [
  { prompt: 'Which shape has no corners at all?', choices: ['Triangle', 'Circle', 'Square'], answer: 1, hint: 'Trace all the way around. Does your finger ever meet a corner?' },
  { prompt: 'A shape has four straight sides. What is one thing it could be?', choices: ['A square', 'A sphere', 'A cone'], answer: 0, hint: 'A square is one member of the four-sided shape family.' },
  { prompt: 'Which one is a curved line?', choices: ['Edge of a ruler', 'Rainbow', 'Side of a book'], answer: 1, hint: 'Think of a rainbow bending across the sky.' },
  { prompt: 'What can two triangles make when you join their edges?', choices: ['Only a circle', 'Different bigger shapes', 'Nothing'], answer: 1, hint: 'Turn the pieces around and experiment. There can be more than one answer!' },
  { prompt: 'What do we call the opening made by two lines that meet?', choices: ['An angle', 'A circle', 'A side'], answer: 0, hint: 'Look at the corner of a book or an open pair of scissors.' },
  { prompt: 'How many straight sides does every triangle have?', choices: ['Two', 'Three', 'Four'], answer: 1, hint: 'Use your finger to travel around the triangle and count each side.' },
  { prompt: 'What must three sticks do to make a triangle?', choices: ['Stay in a straight row', 'Join to make a closed shape', 'Make a circle'], answer: 1, hint: 'The ends must meet all the way around.' },
  { prompt: 'Which shape has six straight sides?', choices: ['Hexagon', 'Pentagon', 'Triangle'], answer: 0, hint: 'Hexa is a clue that means six.' },
  { prompt: 'Which solid is shaped like a ball?', choices: ['Cube', 'Sphere', 'Cylinder'], answer: 1, hint: 'A ball is round all over.' },
  { prompt: 'What helps you measure a book in centimetres?', choices: ['A ruler', 'A spoon', 'A sock'], answer: 0, hint: 'Look for the tool with numbered marks.' },
  { prompt: 'A half-turn points you…', choices: ['Back the way you came', 'In the same direction', 'Up into the sky'], answer: 0, hint: 'Imagine turning around to face the opposite way.' },
  { prompt: 'Which playground plan shows geometry?', choices: ['A map with shapes, paths and structures', 'A blank page', 'A list of names'], answer: 0, hint: 'Geometry helps us design shapes, spaces and routes.' }
]

function LessonArt({ index }: { index: number }) {
  const captions = ['Shape spotting safari', 'Count the sides!', 'Lines on the move', 'Shape puzzle workshop', 'Angle explorers', 'Triangle detectives', 'Triangle builders', 'Polygon pattern palace', '3D shape safari', 'Measuring detectives', 'Map-maker adventure', 'Geometry playground']
  return <div className={`art-scene art-${index + 1}`} aria-label={captions[index]} role="img">
    <div className="art-sun"/><div className="art-cloud cloud-one"/><div className="art-cloud cloud-two"/>
    {index === 0 && <svg viewBox="0 0 620 270" aria-hidden="true"><circle cx="125" cy="145" r="58" fill="#f5b84f"/><rect x="245" y="88" width="112" height="112" rx="8" fill="#76b6a0" transform="rotate(8 301 144)"/><polygon points="465,205 525,85 585,205" fill="#ee8874"/><circle cx="125" cy="145" r="22" fill="#fff0c9"/><path d="M260 145h82M301 105v80" stroke="#fff" strokeWidth="8" strokeLinecap="round"/></svg>}
    {index === 1 && <svg viewBox="0 0 620 270" aria-hidden="true"><polygon points="115,205 180,82 245,205" fill="#f2a36e"/><rect x="300" y="95" width="120" height="120" rx="7" fill="#78b9a3"/><polygon points="500,205 535,95 570,205" fill="#e9c35d"/><g fill="#fff" fontSize="22" fontWeight="700"><text x="175" y="235" textAnchor="middle">3</text><text x="360" y="235" textAnchor="middle">4</text><text x="535" y="235" textAnchor="middle">3</text></g></svg>}
    {index === 2 && <svg viewBox="0 0 620 270" aria-hidden="true"><path d="M45 190 Q150 30 260 180 T500 140" fill="none" stroke="#ee8b76" strokeWidth="15" strokeLinecap="round"/><path d="M80 225 L210 70 L330 220 L480 65" fill="none" stroke="#5b9b87" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/><circle cx="210" cy="70" r="12" fill="#f2c35f"/><circle cx="480" cy="65" r="12" fill="#f2c35f"/></svg>}
    {index === 3 && <svg viewBox="0 0 620 270" aria-hidden="true"><rect x="110" y="55" width="190" height="170" rx="12" fill="#f0c15d"/><polygon points="110,140 205,55 300,140" fill="#e98975"/><polygon points="110,140 205,225 300,140" fill="#79b6a1"/><rect x="365" y="85" width="105" height="105" fill="#86b5a2" transform="rotate(12 417 137)"/><polygon points="490,190 540,90 590,190" fill="#ed987c"/></svg>}
    {index === 4 && <svg viewBox="0 0 620 270" aria-hidden="true"><path d="M110 210 L110 65" stroke="#5c9b87" strokeWidth="17" strokeLinecap="round"/><path d="M110 210 L275 210" stroke="#5c9b87" strokeWidth="17" strokeLinecap="round"/><path d="M110 210 A145 145 0 0 1 255 65" fill="none" stroke="#f0b94f" strokeWidth="9" strokeDasharray="9 9"/><path d="M390 210 L500 65 L575 210" fill="none" stroke="#e98773" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/></svg>}
    {index === 5 && <svg viewBox="0 0 620 270" aria-hidden="true"><polygon points="100,210 190,55 280,210" fill="#ee997a"/><polygon points="340,210 430,90 555,210" fill="#72b6a0"/><path d="M190 55 L190 210" stroke="#fff4d7" strokeWidth="5" strokeDasharray="7 8"/><path d="M430 90 L490 210" stroke="#fff4d7" strokeWidth="5" strokeDasharray="7 8"/></svg>} 
    {index === 6 && <svg viewBox="0 0 620 270" aria-hidden="true"><polygon points="100,210 180,65 260,210" fill="#ef9877"/><polygon points="320,210 410,65 500,210" fill="#78b6a0"/><path d="M180 65 L410 65" stroke="#f0bf55" strokeWidth="10" strokeLinecap="round"/></svg>}
    {index === 7 && <svg viewBox="0 0 620 270" aria-hidden="true"><polygon points="90,140 130,70 210,70 250,140 210,210 130,210" fill="#e9b95c"/><polygon points="270,140 310,70 390,70 430,140 390,210 310,210" fill="#78b6a0"/><polygon points="450,140 490,70 570,70 610,140 570,210 490,210" fill="#e99078"/></svg>}
    {index === 8 && <svg viewBox="0 0 620 270" aria-hidden="true"><path d="M150 80 L220 40 L290 80 L290 180 L220 220 L150 180 Z" fill="#80b5a0"/><path d="M150 80 L220 120 L290 80 M220 120 L220 220" stroke="#eaf4e8" strokeWidth="5" fill="none"/><circle cx="440" cy="130" r="82" fill="#efaa6c"/><ellipse cx="440" cy="130" rx="82" ry="28" fill="#f7d59c"/></svg>}
    {index === 9 && <svg viewBox="0 0 620 270" aria-hidden="true"><path d="M110 190 L500 190" stroke="#77a98e" strokeWidth="12" strokeLinecap="round"/><path d="M170 190 L170 90 M310 190 L310 55 M450 190 L450 115" stroke="#e89b70" strokeWidth="18" strokeLinecap="round"/><path d="M140 80 L200 80 M280 45 L340 45 M420 105 L480 105" stroke="#f0c45e" strokeWidth="8" strokeLinecap="round"/></svg>}
    {index === 10 && <svg viewBox="0 0 620 270" aria-hidden="true"><path d="M90 190 L90 90 L260 90 L260 190 L420 190 L420 75 L540 75" fill="none" stroke="#75ad96" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><path d="M515 50 L545 75 L515 100" fill="none" stroke="#e98e73" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/><circle cx="90" cy="190" r="18" fill="#efbc59"/><circle cx="540" cy="75" r="18" fill="#efbc59"/></svg>}
    {index === 11 && <svg viewBox="0 0 620 270" aria-hidden="true"><rect x="85" y="130" width="145" height="90" rx="10" fill="#eab95c"/><polygon points="75,135 158,55 240,135" fill="#e88f78"/><circle cx="355" cy="155" r="58" fill="#78b6a0"/><path d="M470 215 L520 85 L570 215 Z" fill="#e9a16d"/><path d="M85 235 H570" stroke="#8eaf81" strokeWidth="12" strokeLinecap="round"/></svg>}
    <span className="art-caption">{captions[index]}</span>
  </div>
}

export default function App() {
  const [active, setActive] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [completed, setCompleted] = useState<string[]>([])
  const [answer, setAnswer] = useState<number | null>(null)
  const lesson = lessons[active]
  const challenge = challenges[active]
  const markdown = modules[`../content/lessons/${lesson.file}`] ?? '# Lesson coming soon\n\nWe are preparing this exploration.'
  const html = useMemo(() => marked.parse(markdown) as string, [markdown])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setAnswer(null) }, [active])
  const finish = () => setCompleted(prev => prev.includes(lesson.id) ? prev : [...prev, lesson.id])
  const goTo = (index: number) => { setActive(index); setMenuOpen(false) }
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="./"><span className="brand-mark"><Compass size={21}/></span><span>geometry<span className="brand-light"> explorer</span></span></a>
      <div className="topbar-right"><span className="grade-pill">A curious mind’s guide · Grades 2–3</span><InstallAppButton/><button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle chapters"><Menu/></button></div>
    </header>
    <div className="layout">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-heading"><span>YOUR JOURNEY</span><span className="progress-count">{completed.length}/{lessons.length}</span></div>
        <div className="progress-track"><div style={{width: `${completed.length / lessons.length * 100}%`}}/></div>
        {stages.map((stage, si) => <section className="stage" key={stage.name}>
          <div className="stage-title"><span className="stage-dot">{si + 1}</span><div><strong>{stage.name}</strong><small>{stage.weeks}</small></div></div>
          <p className="stage-desc">{stage.description}</p>
          {lessons.slice(stage.range[0], Math.min(stage.range[1], lessons.length)).map((item, i) => {
            const index = stage.range[0] + i
            return <button key={item.id} className={`lesson-link ${active === index ? 'active' : ''}`} onClick={() => goTo(index)}>
              <span className="lesson-status">{completed.includes(item.id) ? '★' : String(index + 1).padStart(2, '0')}</span><span>{item.title}</span>
            </button>
          })}
        </section>)}
        <div className="sidebar-note"><Sparkles size={16}/><span>There is more than one way to be a good mathematician. Stay curious.</span></div>
      </aside>
      <main className="reader">
        <div className="breadcrumb"><BookOpen size={14}/> <span>{active < 3 ? 'SHAPE DETECTIVES' : active < 6 ? 'ANGLE EXPLORERS' : active < 9 ? 'SHAPE BUILDERS' : 'GEOMETRY INVENTORS'}</span><span className="crumb-sep">/</span><span>LESSON {String(active + 1).padStart(2, '0')}</span></div>
        <div className="lesson-meta"><span>{lesson.duration} adventure</span><span className="meta-dot">·</span><span>{completed.includes(lesson.id) ? 'Adventure complete' : 'No rush. Explore and play!'}</span></div>
        <h1>{lesson.title}</h1><p className="lesson-subtitle">{lesson.subtitle}</p>
        <LessonArt index={active}/>
        <section className="mission-intro"><span className="mission-icon"><Footprints size={19}/></span><div><strong>Today’s little adventure</strong><p>Look closely, make a guess, and see what you can discover. There are no trick questions!</p></div></section>
        <article className="lesson-content" dangerouslySetInnerHTML={{__html: html}}/>\n        <ShapePlayground/>
        <section className="challenge-card">
          <div className="challenge-heading"><span><Lightbulb size={18}/></span><div><small>QUICK DISCOVERY</small><h2>Can you solve this?</h2></div></div>
          <p className="challenge-question">{challenge.prompt}</p>
          <div className="challenge-options">{challenge.choices.map((choice, i) => <button key={choice} className={`choice-button ${answer === i ? (i === challenge.answer ? 'choice-correct' : 'choice-wrong') : ''}`} onClick={() => setAnswer(i)}>{String.fromCharCode(65 + i)} <span>{choice}</span>{answer === i && <b>{i === challenge.answer ? '✓' : '↻'}</b>}</button>)}</div>
          {answer !== null && <p className={`answer-feedback ${answer === challenge.answer ? 'feedback-good' : 'feedback-hint'}`}>{answer === challenge.answer ? 'Brilliant noticing! You found it. ⭐' : `Good try! Here's a clue: ${challenge.hint}`}</p>}
        </section>
        <div className="finish-card"><div className="finish-icon"><Sparkles/></div><div><strong>Ready to share your discovery?</strong><p>Tell someone what surprised you, or draw your own example.</p></div><button className="finish-button" onClick={finish}>{completed.includes(lesson.id) ? 'Explored ✓' : 'I explored this!'}</button></div>
        <nav className="lesson-nav"><button disabled={active === 0} onClick={() => goTo(active - 1)}><ChevronLeft size={17}/> Previous</button><span>{active + 1} of {lessons.length}</span><button disabled={active === lessons.length - 1} onClick={() => goTo(active + 1)}>Next adventure <ChevronRight size={17}/></button></nav>
        <footer>Made for curious minds. Take your time; discovery has no stopwatch.</footer>
      </main>
    </div>
  </div>
}
