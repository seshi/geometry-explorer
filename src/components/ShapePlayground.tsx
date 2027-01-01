import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

type Solid = 'cube' | 'sphere' | 'cylinder' | 'cone' | 'pyramid' | 'torus'
const solids: { id: Solid; label: string; clue: string }[] = [
  { id: 'cube', label: 'Cube', clue: 'Flat square faces, straight edges and corners.' },
  { id: 'sphere', label: 'Sphere', clue: 'A round surface like a ball. It can roll in many directions.' },
  { id: 'cylinder', label: 'Cylinder', clue: 'Two flat circular ends and one curved surface.' },
  { id: 'cone', label: 'Cone', clue: 'One circular base and a point at the top.' },
  { id: 'pyramid', label: 'Pyramid', clue: 'Triangle faces meet at one top point.' },
  { id: 'torus', label: 'Ring', clue: 'A curved solid with a hole through the middle.' }
]

function makeGeometry(shape: Solid): THREE.BufferGeometry {
  switch (shape) {
    case 'cube': return new THREE.BoxGeometry(1.65, 1.65, 1.65)
    case 'sphere': return new THREE.SphereGeometry(1.05, 40, 32)
    case 'cylinder': return new THREE.CylinderGeometry(.78, .78, 1.8, 48)
    case 'cone': return new THREE.ConeGeometry(1, 1.9, 48)
    case 'pyramid': return new THREE.ConeGeometry(1.15, 1.7, 4)
    case 'torus': return new THREE.TorusGeometry(.78, .32, 24, 64)
  }
}

export default function ShapePlayground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [shape, setShape] = useState<Solid>('cube')
  const [autoSpin, setAutoSpin] = useState(true)
  const selected = solids.find(item => item.id === shape)!

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#eaf1e8')
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100)
    camera.position.set(3.4, 2.5, 4.4)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mount.appendChild(renderer.domElement)

    scene.add(new THREE.HemisphereLight(0xffffff, 0x9aaa9a, 2.1))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(3, 5, 4)
    keyLight.castShadow = true
    scene.add(keyLight)
    const fillLight = new THREE.DirectionalLight(0xffd99a, 1.1)
    fillLight.position.set(-4, 1, -3)
    scene.add(fillLight)

    const material = new THREE.MeshStandardMaterial({ color: '#e99a63', roughness: .34, metalness: .04 })
    const solid = new THREE.Mesh(makeGeometry(shape), material)
    solid.castShadow = true
    solid.receiveShadow = true
    scene.add(solid)

    const floor = new THREE.Mesh(new THREE.CircleGeometry(2.25, 64), new THREE.MeshStandardMaterial({ color: '#d8e5d5', roughness: 1 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.15
    floor.receiveShadow = true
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
      controls.dispose()
      solid.geometry.dispose()
      material.dispose()
      floor.geometry.dispose()
      ;(floor.material as THREE.Material).dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement)
    }
  }, [shape, autoSpin])

  return <section className="shape-lab">
    <div className="shape-lab-heading"><div><span className="lab-kicker">TOUCH • TURN • DISCOVER</span><h2>3D Shape Playground</h2><p>Pick a solid, then drag it to look at every side.</p></div><span className="lab-star">✦</span></div>
    <div className="shape-lab-stage"><div className="three-mount" ref={mountRef}/><div className="drag-tip">↻ Drag to turn · Pinch or scroll to zoom</div></div>
    <div className="solid-picker" aria-label="Choose a 3D shape">
      {solids.map(item => <button key={item.id} className={shape === item.id ? 'solid-choice selected' : 'solid-choice'} onClick={() => setShape(item.id)}>{item.label}</button>)}
    </div>
    <div className="solid-clue"><strong>{selected.label} clue:</strong> {selected.clue}</div>
    <button className="spin-toggle" onClick={() => setAutoSpin(value => !value)}>{autoSpin ? 'Pause the spin' : 'Spin it for me'}</button>
  </section>
}
