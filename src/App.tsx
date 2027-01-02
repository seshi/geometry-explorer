import { useEffect, useMemo, useRef, useState } from 'react'
import { marked } from 'marked'
import { ChevronLeft, ChevronRight, Compass, List, Sparkles, X, Mic, Volume2, VolumeX } from 'lucide-react'
import { lessons, stages } from './data/lessons'
import ShapePlayground from './components/ShapePlayground'
import InstallAppButton from './components/InstallAppButton'

const modules = import.meta.glob('../content/lessons/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const challenges = [
['Which shape has no corners at all?',['Triangle','Circle','Square'],1,'Trace all the way around.'],
['A shape has four straight sides. What could it be?',['A square','A sphere','A cone'],0,'A square has four straight sides.'],
['Which one is a curved line?',['Edge of a ruler','Rainbow','Side of a book'],1,'Think of a rainbow.'],
['What can two triangles make?',['Only a circle','Different bigger shapes','Nothing'],1,'Turn the pieces around.'],
['What is the opening made by two lines that meet?',['An angle','A circle','A side'],0,'Look at a book corner.'],
['How many straight sides does every triangle have?',['Two','Three','Four'],1,'Count each side.'],
['What must three sticks do to make a triangle?',['Stay in a row','Join to make a closed shape','Make a circle'],1,'The ends must meet.'],
['Which shape has six straight sides?',['Hexagon','Pentagon','Triangle'],0,'Hexa means six.'],
['Which solid is shaped like a ball?',['Cube','Sphere','Cylinder'],1,'A ball is round all over.'],
['What helps measure a book in centimetres?',['A ruler','A spoon','A sock'],0,'Look for numbered marks.'],
['A half-turn points you…',['Back the way you came','The same way','Up'],0,'Imagine turning around.'],
['Which playground plan shows geometry?',['A map with shapes and paths','A blank page','A list of names'],0,'Geometry helps us design spaces.']
] as const
type Page = { kind: 'cover'|'reading'|'play'|'challenge'|'finish'; title?: string; html?: string }
function buildPages(md: string, title: string, index: number): Page[] {
 const parts = md.replace(/^---\s*[\s\S]*?---\s*/m,'').trim().split(/(?=^#{2,3}\s)/m).map(x=>x.trim()).filter(Boolean)
 const reading: Page[] = parts.map((part,i)=>({kind:'reading',title:part.match(/^#{2,3}\s+(.+)$/m)?.[1] || (i===0?'Let’s explore':'Look a little closer'),html:marked.parse(part.replace(/^#{1,3}\s+.+$/m,'').trim() || part) as string}))
 return [{kind:'cover',title},...reading,...(index===8?[{kind:'play' as const}]:[]),{kind:'challenge'},{kind:'finish'}]
}
function LessonArt({index}:{index:number}) {
 const colors=['#f5d88d','#cce5d4','#d5e5f5','#f4d5c2','#f5e4a9','#d5eadf','#f3d9c9','#e8e0b8','#d5e7eb','#f5dfcc','#dbe5f2','#dce9d1']
 return <div className="book-art" style={{background:colors[index]}}><svg viewBox="0 0 520 220"><circle cx="105" cy="110" r="48"/><rect x="205" y="62" width="95" height="95" rx="8"/><path d="M365 160 L415 60 L465 160 Z"/></svg><span>LOOK · THINK · DISCOVER</span></div>
}

type BuddyProps = { lessonTitle:string; pageTitle:string; pageKind:Page['kind']; challenge:typeof challenges[number]; answer:number|null; onTurn:(n:number)=>void; onAnswer:(n:number)=>void }
function LearningBuddy({lessonTitle,pageTitle,pageKind,challenge,answer,onTurn,onAnswer}:BuddyProps) {
 const [open,setOpen]=useState(false);
 const [listening,setListening]=useState(false),[muted,setMuted]=useState(false),[message,setMessage]=useState('Hi explorer! I’m Pip. I’ll be right here if you need a clue.');
 const recognition=useRef<any>(null);
 const speak=(words:string)=>{setMessage(words);if(muted||!('speechSynthesis' in window))return;window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(words);utterance.lang='en-IN';utterance.rate=.88;utterance.pitch=1.12;window.speechSynthesis.speak(utterance)};
 const hint=()=>{if(pageKind==='challenge'){speak('Here is a little clue. '+challenge[3]+' Take your time. What do you think?');return}if(pageKind==='play'){speak('Try turning the shape slowly. Look at its flat faces and curved parts. What do you notice?');return}if(pageKind==='finish'){speak('You made it to the end of this adventure! Tell me one thing that surprised you.');return}speak('Look carefully at this page: '+pageTitle+'. Can you spot something that repeats, changes, or looks familiar?');};
 const repeat=()=>speak(pageKind==='challenge'?challenge[0]:'We are exploring '+lessonTitle+'. This page is called '+pageTitle+'.');
 const handleSpeech=(raw:string)=>{const said=raw.toLowerCase().trim();if(/hint|clue|help|stuck/.test(said)){hint();return}if(/repeat|again|say that/.test(said)){repeat();return}if(/next|turn the page|go on/.test(said)){onTurn(1);speak('Let’s see what is on the next page!');return}if(/back|previous/.test(said)){onTurn(-1);speak('Let’s look at that page again.');return}if(pageKind==='challenge'){const letter=['a','b','c'].find(l=>said===l||said.includes('option '+l)||said.includes('letter '+l));const choiceIndex=challenge[1].findIndex((choice,i)=>said.includes(choice.toLowerCase())||letter===String.fromCharCode(97+i));if(choiceIndex>=0){onAnswer(choiceIndex);speak(choiceIndex===challenge[2]?'Wonderful thinking! You found it!':'Good try. Every guess helps us learn. Would you like a clue?');return}}speak('I heard you! Let’s explore together. You can say “hint”, “repeat”, or “next page”.');};
 const listen=()=>{const w=window as any;const Speech=w.SpeechRecognition||w.webkitSpeechRecognition;if(!Speech){speak('Voice listening is not available in this browser yet. You can still tap Hint or Repeat and I will read it aloud.');return}try{const r=new Speech();recognition.current=r;r.lang='en-IN';r.interimResults=false;r.maxAlternatives=1;r.onstart=()=>setListening(true);r.onend=()=>setListening(false);r.onerror=()=>{setListening(false);setMessage('I couldn’t hear that clearly. Try once more, or tap Hint.');};r.onresult=(event:any)=>handleSpeech(event.results[0][0].transcript);r.start()}catch{setListening(false);speak('Let’s try that again. You can also use the hint button.')}};
 useEffect(()=>()=>{recognition.current?.stop();if('speechSynthesis' in window)window.speechSynthesis.cancel()},[]);
 useEffect(()=>{if(answer===challenge[2]&&pageKind==='challenge')speak('Brilliant! You worked it out. I love how you kept thinking.');},[answer]);
 return <div className="pip-float" aria-label="Pip learning companion">{open&&<section className="pip-panel" aria-label="Chat with Pip"><div className="pip-panel-head"><div className="buddy-avatar" aria-hidden="true">✦</div><div className="buddy-title"><strong>Meet Pip</strong><span>{listening?'Listening…':'Your learning buddy'}</span></div><button className="pip-close" onClick={()=>setOpen(false)} aria-label="Close Pip"><X size={19}/></button></div><p className="pip-message" aria-live="polite">{message}</p><div className="buddy-actions"><button onClick={hint}><Sparkles size={17}/> Hint</button><button onClick={repeat}><Volume2 size={17}/> Repeat</button><button className={listening?'buddy-listening':''} onClick={listen}><Mic size={17}/>{listening?'Listening':'Talk to Pip'}</button><button className="buddy-sound" aria-label={muted?'Turn voice on':'Mute voice'} onClick={()=>{setMuted(v=>!v);if(!muted&&'speechSynthesis' in window)window.speechSynthesis.cancel()}}>{muted?<VolumeX size={17}/>:<Volume2 size={17}/>}</button></div></section>}<button className="pip-fab" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close Pip assistant':'Open Pip assistant'} aria-expanded={open}><span className="pip-fab-face">✦</span><span className="pip-fab-label">Pip</span></button></div>
}

export default function App() {
 const [active,setActive]=useState(0),[pageIndex,setPageIndex]=useState(0),[menuOpen,setMenuOpen]=useState(false),[completed,setCompleted]=useState<string[]>([]),[answer,setAnswer]=useState<number|null>(null),[earnedLessons,setEarnedLessons]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('geometry-explorer-stars')||'[]')}catch{return []}}),[celebration,setCelebration]=useState(false)
 const touchStart=useRef<{x:number;y:number}|null>(null)
 const lesson=lessons[active]
 const markdown=modules['../content/lessons/'+lesson.file] || '# Let’s explore\n\nWe are preparing this adventure.'
 const pages=useMemo(()=>buildPages(markdown,lesson.title,active),[markdown,lesson.title,active])
 const page=pages[Math.min(pageIndex,pages.length-1)], challenge=challenges[active]
 const turn=(delta:number)=>setPageIndex(n=>Math.max(0,Math.min(pages.length-1,n+delta)))
 const submitAnswer=(choice:number)=>{setAnswer(choice);if(choice===challenge[2]&&!earnedLessons.includes(lesson.id)){setEarnedLessons(old=>[...old,lesson.id]);setCelebration(true)}}
 useEffect(()=>{localStorage.setItem('geometry-explorer-stars',JSON.stringify(earnedLessons))},[earnedLessons])
 useEffect(()=>{if(!celebration)return;const timer=window.setTimeout(()=>setCelebration(false),2800);return()=>window.clearTimeout(timer)},[celebration])
 const chooseLesson=(i:number)=>{setActive(i);setPageIndex(0);setAnswer(null);setMenuOpen(false)}
 useEffect(()=>{setPageIndex(0);setAnswer(null)},[active])
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1);if(e.key==='Escape')setMenuOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[pages.length])
 const startTouch=(e:React.TouchEvent<HTMLElement>)=>{const t=e.target as HTMLElement;if(t.closest('button,canvas,input,.shape-lab'))return;touchStart.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}
 const endTouch=(e:React.TouchEvent<HTMLElement>)=>{if(!touchStart.current)return;const dx=e.changedTouches[0].clientX-touchStart.current.x,dy=e.changedTouches[0].clientY-touchStart.current.y;touchStart.current=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)turn(dx<0?1:-1)}
 const stage=active<3?'Shape detectives':active<6?'Angle explorers':active<9?'Shape builders':'Geometry inventors'
 return <div className="app-shell book-app"><header className="topbar book-topbar"><a className="brand" href="./"><span className="brand-mark"><Compass size={21}/></span><span>geometry<span className="brand-light"> explorer</span></span></a><div className="book-top-actions"><span className="book-stage">{stage}</span><InstallAppButton/><button className="book-menu-button" onClick={()=>setMenuOpen(true)}><List size={22}/> Contents</button></div></header>
 {menuOpen&&<div className="book-drawer-backdrop" onClick={()=>setMenuOpen(false)}/>}
 <aside className={'book-drawer '+(menuOpen?'book-drawer-open':'')} aria-hidden={!menuOpen}><div className="drawer-head"><strong>Book contents</strong><button onClick={()=>setMenuOpen(false)} aria-label="Close contents"><X/></button></div><p className="drawer-progress">{completed.length} of {lessons.length} adventures explored</p>{stages.map((s,si)=><section className="drawer-stage" key={s.name}><h3>{si+1}. {s.name}</h3><small>{s.weeks}</small>{lessons.slice(s.range[0],s.range[1]).map((item,i)=>{const idx=s.range[0]+i;return <button key={item.id} className={'drawer-lesson '+(idx===active?'current':'')} onClick={()=>chooseLesson(idx)}><span>{completed.includes(item.id)?'★':idx+1}</span>{item.title}</button>})}</section>)}</aside>
 <main className="book-reader" onTouchStart={startTouch} onTouchEnd={endTouch}><div className="book-meta"><span>ADVENTURE {String(active+1).padStart(2,'0')}</span><span>·</span><span>{lesson.duration}</span><span className="book-meta-spacer"/><span className="book-star-total" aria-label={earnedLessons.length+' stars earned'}>⭐ {earnedLessons.length}</span><span>PAGE {pageIndex+1} / {pages.length}</span></div>
 <section className="book-page" key={active+'-'+pageIndex}>
 {page.kind==='cover'&&<div className="book-cover-page"><div className="book-cover-copy"><span className="book-eyebrow">YOUR NEXT LITTLE ADVENTURE</span><h1>{lesson.title}</h1><p>{lesson.subtitle}</p><div className="book-invitation">Look closely. Make a guess. Let’s discover!</div><button className="book-primary" onClick={()=>turn(1)}>Open the adventure <ChevronRight/></button></div><LessonArt index={active}/></div>}
 {page.kind==='reading'&&<div className="book-reading-page"><div className="book-page-heading"><span>LET’S DISCOVER</span><h1>{page.title}</h1></div><article className="book-prose" dangerouslySetInnerHTML={{__html:page.html||''}}/></div>}
 {page.kind==='play'&&<div className="book-activity-page"><div className="book-page-heading"><span>YOUR TURN TO PLAY</span><h1>Colour and turn a 3D shape!</h1><p>Choose a crayon, then tap, drag and explore.</p></div><ShapePlayground/></div>}
 {page.kind==='challenge'&&<div className="book-challenge-page"><div className="book-page-heading"><span>PAUSE AND THINK</span><h1>Can you solve this?</h1></div><div className="book-question">{challenge[0]}</div><div className="book-choices">{challenge[1].map((choice,i)=><button key={choice} className={answer===i?(i===challenge[2]?'correct':'try-again'):''} onClick={()=>submitAnswer(i)}><b>{String.fromCharCode(65+i)}</b>{choice}{answer===i&&<span>{i===challenge[2]?'✓':'↻'}</span>}</button>)}</div>{answer!==null&&<p className="book-feedback">{answer===challenge[2]?'Brilliant noticing! You found it. ⭐':'Good try! Here is a clue: '+challenge[3]}</p>}</div>}
 {page.kind==='finish'&&<div className="book-finish-page"><Sparkles size={46}/><span>ADVENTURE COMPLETE</span><h1>What did you discover?</h1><p>Tell someone what surprised you, or draw your own example.</p><button className="book-primary" onClick={()=>setCompleted(old=>old.includes(lesson.id)?old:[...old,lesson.id])}>{completed.includes(lesson.id)?'Adventure explored ✓':'I explored this!'}</button><button className="book-next-adventure" onClick={()=>chooseLesson(active<lessons.length-1?active+1:0)}>{active<lessons.length-1?'Start the next adventure':'Explore again'} <ChevronRight/></button></div>}
 </section><nav className="book-navigation"><button disabled={pageIndex===0} onClick={()=>turn(-1)}><ChevronLeft/><span>Back</span></button><div className="book-page-dots">{pages.map((_,i)=><button key={i} aria-label={'Go to page '+(i+1)} aria-current={i===pageIndex?'page':undefined} className={i===pageIndex?'active':''} onClick={()=>setPageIndex(i)}/>)}</div><button disabled={pageIndex===pages.length-1} onClick={()=>turn(1)}><span>Turn page</span><ChevronRight/></button></nav><p className="book-swipe-hint">Swipe left or right to turn the page</p>{celebration&&<div className="pip-celebration" role="status" aria-live="polite"><div className="pip-celebration-card"><div className="pip-confetti" aria-hidden="true">🎉 ✨ 🎊</div><div className="pip-earned-star">⭐</div><h2>You did it!</h2><p>A brilliant answer! You earned a star.</p><button onClick={()=>setCelebration(false)}>Keep exploring</button></div></div>}<LearningBuddy lessonTitle={lesson.title} pageTitle={page.title||lesson.title} pageKind={page.kind} challenge={challenge} answer={answer} onTurn={turn} onAnswer={submitAnswer}/></main></div>
}
