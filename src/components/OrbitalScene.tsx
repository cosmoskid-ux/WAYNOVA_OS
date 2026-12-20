import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function OrbitalScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 7)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const core = new THREE.Group()
    scene.add(core)

    const globe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.28, 2),
      new THREE.MeshBasicMaterial({
        color: 0x8b82ff,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      }),
    )
    core.add(globe)

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.82, 3),
      new THREE.MeshBasicMaterial({
        color: 0x9d8cff,
        transparent: true,
        opacity: 0.055,
      }),
    )
    core.add(inner)

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xd5b56d,
      transparent: true,
      opacity: 0.72,
    })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.006, 8, 180), ringMaterial)
    ring.rotation.set(0.9, 0.25, 0.3)
    core.add(ring)

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.004, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0x7168c9, transparent: true, opacity: 0.45 }),
    )
    ringTwo.rotation.set(1.25, 0.2, -0.55)
    core.add(ringTwo)

    const starCount = 260
    const positions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i += 1) {
      const radius = 2.5 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }
    const starGeometry = new THREE.BufferGeometry()
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: 0xc5c1ff, size: 0.018, transparent: true, opacity: 0.75 }),
    )
    scene.add(stars)

    const resize = () => {
      const width = Math.max(host.clientWidth, 1)
      const height = Math.max(host.clientHeight, 1)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    let frame = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const animate = () => {
      frame = window.requestAnimationFrame(animate)
      if (!reducedMotion) {
        core.rotation.y += 0.0018
        core.rotation.x = Math.sin(Date.now() * 0.00025) * 0.08
        stars.rotation.y -= 0.00012
      }
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose()
          const material = object.material
          if (Array.isArray(material)) material.forEach((item) => item.dispose())
          else material.dispose()
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="orbital-scene" ref={hostRef} aria-label="Animated three-dimensional WAYNOVA core" role="img" />
}
