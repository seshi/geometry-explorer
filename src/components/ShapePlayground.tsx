import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Maximize2, Minimize2 } from 'lucide-react'

type Solid = 'cube' | 'sphere' | 'cylinder' | 'cone' | 'pyramid' | 'torus'
const solids: { id: Solid; label: string; clue: string }[] = [
  { id: 'cube', label: 'Cube', clue: 'Flat square faces, straight edges and corners.' },
  { id: 'sphere', label: 'Sphere', clue: 'A round surface like a ball. It can roll in many directions.' },
  { id: 'cylinder', label: 'Cylinder', clue: 'Two flat circular ends and one curved surface.' },
  { id: 'cone', label: 'Cone', clue: 'One circular base and a point at the top.' },
  { id: 'pyramid', label: 'Pyramid', clue: 'Triangle faces meet at one top point.' },
  { id: 'torus', label: 'Ring', clue: 'A curved solid with a hole through the middle.' }
]
const crayons = [
  { name: 'Red', value: '#ef6b62' }, { name: 'Orange', value: '#f49a45' },
  { name: 'Yellow', value: '#f3cf55' }, { name: 'Green', value: '#69ad79' },
  { name: 'Blue', value: '#69a8df' }, { name: 'Purple', value: '#a58bd5' },
  { name: 'Pink', value: '#e995b6' }, { name: 'Brown', value: '#a87955' },
  { name: 'Black', value: '#343b38' }
]
const PAPER = '#ffffff'

function makeGeometry(shape: Solid): THREE.BufferGeometry {
  let geometry: THREE.BufferGeometry
  switch (shape) {
    case 'cube': geometry = new THREE.BoxGeometry(1.65, 1.65, 1.65); break
    case 'sphere': geometry = new THREE.SphereGeometry(1.05, 32, 24); break
    case 'cylinder': geometry = new THREE.CylinderGeometry(.78, .78, 1.8, 32); break
    case 'cone': geometry = new THREE.ConeGeometry(1, 1.9, 32); break
    case 'pyramid': geometry = new THREE.ConeGeometry(1.15, 1.7, 4); break
    case 'torus': geometry = new THREE.TorusGeometry(.78, .32, 16, 40); break
  }
  const painted = geometry.toNonIndexed()
  geometry.dispose()
  const positions = painted.getAttribute('position')
  const colors = new Float32Array(positions.count * 3)
  const white = new THREE.Color(PAPER)
  for (let i = 0; i < positions.count; i++) white.toArray(colors, i * 3)
  painted.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  return painted
}

export default function ShapePlayground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const meshRef = useRef<THREE.Mesh | null>(null)
  const colorRef = useRef('#ef6b62')
  const pointerStarts = useRef(new Map<number, { x: number; y: number }>())
  const [shape, setShape] = useState<Solid>('cube')
  const [autoSpin, setAutoSpin] = useState(false)
  const [selectedColor, setSelectedColor] = useState(crayons[0].value)
  const [paintCount, setPaintCount] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const selected = solids.find(item => item.id === shape)!

  useEffect(() => { colorRef.current = selectedColor }, [selectedColor])

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#f5f5f2')
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100)
    camera.position.set(3.4, 2.5, 4.4)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)
    scene.add(new THREE.HemisphereLight(0xffffff, 0x999999, 2))
    const light = new THREE.DirectionalLight(0xffffff, 2)
    light.position.set(3, 5, 4)
    scene.add(light)

    const geometry = makeGeometry(shape)
    const material = new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: .8, metalness: 0 })
    const solid = new THREE.Mesh(geometry, material)
    solid.castShadow = true
    scene.add(solid)
    meshRef.current = solid
    const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, shape === 'sphere' || shape === 'torus' ? 24 : 1), new THREE.LineBasicMaterial({ color: '#343b38', transparent: true, opacity: .85 }))
    solid.add(outline)

    const floor = new THREE.Mesh(new THREE.CircleGeometry(2.25, 48), new THREE.MeshBasicMaterial({ color: '#e6e8e3' }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.15
    scene.add(floor)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = .06
    controls.enablePan = false
    controls.minDistance = 3
    controls.maxDistance = 8
    controls.target.set(0, 0, 0)

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1)
      const height = Math.max(mount.clientHeight, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    resize()

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    const paint = (event: PointerEvent) => {
      const start = pointerStarts.current.get(event.pointerId)
      pointerStarts.current.delete(event.pointerId)
      // A tap paints; a drag rotates. Multi-touch gestures are reserved for zoom.
      if (!start || pointerStarts.current.size > 0) return
      const dx = event.clientX - start.x
      const dy = event.clientY - start.y
      if (dx * dx + dy * dy > 64) return
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hit = raycaster.intersectObject(solid, false)[0]
      if (!hit || hit.faceIndex == null) return
      const colors = geometry.getAttribute('color') as THREE.BufferAttribute
      const firstVertex = hit.faceIndex * 3
      const paintColor = new THREE.Color(colorRef.current)
      for (let i = 0; i < 3; i++) colors.setXYZ(firstVertex + i, paintColor.r, paintColor.g, paintColor.b)
      colors.needsUpdate = true
      setPaintCount(count => count + 1)
    }
    const rememberPointer = (event: PointerEvent) => {
      pointerStarts.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }
    const clearPointer = (event: PointerEvent) => { pointerStarts.current.delete(event.pointerId) }
    renderer.domElement.addEventListener('pointerdown', rememberPointer)
    renderer.domElement.addEventListener('pointerup', paint)
    renderer.domElement.addEventListener('pointercancel', clearPointer)

    let frame = 0
    let running = true
    const animate = () => {
      if (!running) return
      frame = requestAnimationFrame(animate)
      if (autoSpin) solid.rotation.y += .004
      controls.update()
      renderer.render(scene, camera)
    }
    animate()
    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      renderer.domElement.removeEventListener('pointerdown', rememberPointer)
      renderer.domElement.removeEventListener('pointerup', paint)
      renderer.domElement.removeEventListener('pointercancel', clearPointer)
      pointerStarts.current.clear()
      controls.dispose()
      meshRef.current = null
      geometry.dispose()
      material.dispose()
      outline.geometry.dispose()
      ;(outline.material as THREE.Material).dispose()
      floor.geometry.dispose()
      ;(floor.material as THREE.Material).dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement)
    }
  }, [shape, autoSpin])

  const reset = () => {
    const mesh = meshRef.current
    if (!mesh) return
    const colors = mesh.geometry.getAttribute('color') as THREE.BufferAttribute
    const white = new THREE.Color(PAPER)
    for (let i = 0; i < colors.count; i++) colors.setXYZ(i, white.r, white.g, white.b)
    colors.needsUpdate = true
    setPaintCount(0)
  }

  return <section className={expanded ? 'shape-lab is-expanded' : 'shape-lab'}>
    <div className="shape-lab-heading">
      <div><span className="lab-kicker">TOUCH • TURN • COLOUR</span><h2>3D Shape Colouring Studio</h2><p>Tap to colour. Drag to turn. Pinch to zoom.</p></div>
      <div className="shape-lab-heading-actions">
        <button className="expand-studio" type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>
          {expanded ? <Minimize2 size={17}/> : <Maximize2 size={17}/>}
          {expanded ? 'Exit full screen' : 'Full screen'}
        </button>
        {!expanded && <span className="lab-star">✦</span>}
      </div>
    </div>
    <div className="shape-lab-stage"><div className="three-mount colour-canvas" ref={mountRef}/><div className="drag-tip">Tap a shape patch to colour · Drag to rotate · Pinch to zoom</div></div>
    <div className="colour-toolbar">
      <div className="crayon-heading"><strong>Pick a crayon</strong><span>{paintCount} little patches coloured</span></div>
      <div className="crayon-palette" aria-label="Choose a colouring crayon">
        {crayons.map(crayon => <button key={crayon.name} type="button" title={crayon.name} aria-label={crayon.name} aria-pressed={selectedColor === crayon.value} className={selectedColor === crayon.value ? 'crayon selected' : 'crayon'} style={{ '--crayon': crayon.value } as React.CSSProperties} onClick={() => setSelectedColor(crayon.value)} />)}
        <button type="button" className="crayon-eraser" onClick={() => setSelectedColor(PAPER)} aria-pressed={selectedColor === PAPER}>□ Eraser</button>
      </div>
      <div className="colour-actions"><span>Colour one small patch at a time.</span><button type="button" onClick={reset}>Start over</button></div>
    </div>
    <div className="solid-picker" aria-label="Choose a 3D shape">
      {solids.map(item => <button key={item.id} type="button" className={shape === item.id ? 'solid-choice selected' : 'solid-choice'} onClick={() => { setShape(item.id); setPaintCount(0) }}>{item.label}</button>)}
    </div>
    <div className="solid-clue"><strong>{selected.label} clue:</strong> {selected.clue}</div>
    <button className="spin-toggle" type="button" onClick={() => setAutoSpin(value => !value)}>{autoSpin ? 'Pause the spin' : 'Spin it for me'}</button>
  </section>
}
