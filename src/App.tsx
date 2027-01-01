import { useEffect, useMemo, useState } from 'react'
import { marked } from 'marked'
import { BookOpen, ChevronLeft, ChevronRight, Compass, Menu, Sparkles } from 'lucide-react'
import { lessons, stages } from './data/lessons'

const modules = import.meta.glob('../content/lessons/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export default function App() {
  const [active, setActive] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [completed, setCompleted] = useState<string[]>([])
  const lesson = lessons[active]
  const markdown = modules[`../content/lessons/${lesson.file}`] ?? '# Lesson coming soon\n\nWe are preparing this exploration.'
  const html = useMemo(() => marked.parse(markdown) as string, [markdown])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [active])
  const finish = () => setCompleted(prev => prev.includes(lesson.id) ? prev : [...prev, lesson.id])
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="./"><span className="brand-mark"><Compass size={21}/></span><span>geometry<span className="brand-light"> explorer</span></span></a>
      <div className="topbar-right"><span className="grade-pill">A curious mind’s guide · Grades 2–3</span><button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle chapters"><Menu/></button></div>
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
            return <button key={item.id} className={`lesson-link ${active === index ? 'active' : ''}`} onClick={() => {setActive(index);setMenuOpen(false)}}>
              <span className="lesson-status">{completed.includes(item.id) ? '✓' : String(index + 1).padStart(2, '0')}</span><span>{item.title}</span>
            </button>
          })}
        </section>)}
        <div className="sidebar-note"><Sparkles size={16}/><span>There is more than one way to be a good mathematician. Stay curious.</span></div>
      </aside>
      <main className="reader">
        <div className="breadcrumb"><BookOpen size={14}/> <span>SHAPE DETECTIVES</span><span className="crumb-sep">/</span><span>LESSON {String(active + 1).padStart(2, '0')}</span></div>
        <div className="lesson-meta"><span>{lesson.duration} exploration</span><span className="meta-dot">·</span><span>{completed.includes(lesson.id) ? 'Exploration complete' : 'Explore at your own pace'}</span></div>
        <h1>{lesson.title}</h1><p className="lesson-subtitle">{lesson.subtitle}</p>
        <div className="reader-rule"/>
        <article className="lesson-content" dangerouslySetInnerHTML={{__html: html}}/>
        <div className="finish-card"><div className="finish-icon"><Sparkles/></div><div><strong>Ready to explain what you discovered?</strong><p>Tell someone what surprised you, or draw your own example.</p></div><button className="finish-button" onClick={finish}>{completed.includes(lesson.id) ? 'Completed ✓' : 'Mark explored'}</button></div>
        <nav className="lesson-nav"><button disabled={active === 0} onClick={() => setActive(active - 1)}><ChevronLeft size={17}/> Previous</button><span>{active + 1} of {lessons.length}</span><button disabled={active === lessons.length - 1} onClick={() => setActive(active + 1)}>Next lesson <ChevronRight size={17}/></button></nav>
        <footer>Made for curious minds. Take your time; discovery has no stopwatch.</footer>
      </main>
    </div>
  </div>
}
