import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function OrbitalScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 8.2)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const core = new THREE.Group()
    scene.add(core)
    const glowCanvas = document.createElement('canvas')
    glowCanvas.width = 256; glowCanvas.height = 256
    const ctx = glowCanvas.getContext('2d')
    if (ctx) {
      const gradient = ctx.createRadialGradient(128, 128, 5, 128, 128, 124)
      gradient.addColorStop(0, 'rgba(204,187,255,.48)')
      gradient.addColorStop(.3, 'rgba(132,103,255,.24)')
      gradient.addColorStop(.68, 'rgba(81,59,190,.07)')
      gradient.addColorStop(1, 'rgba(81,59,190,0)')
      ctx.fillStyle = gradient; ctx.fillRect(0, 0, 256, 256)
    }
    const glowTexture = new THREE.CanvasTexture(glowCanvas)
    const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
    aura.scale.set(5.6, 5.6, 1); core.add(aura)

    // A smooth, luminous sphere replaces the previous polygonal wireframe geometry.
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 96, 96),
      new THREE.MeshPhysicalMaterial({ color: 0x7968d8, roughness: .22, metalness: .38, transparent: true, opacity: .78, clearcoat: 1, clearcoatRoughness: .18 })
    )
    core.add(shell)
    const inner = new THREE.Mesh(
      new THREE.SphereGeometry(.83, 72, 72),
      new THREE.MeshBasicMaterial({ color: 0x372b83, transparent: true, opacity: .36 })
    )
    core.add(inner)
    const heart = new THREE.Mesh(
      new THREE.SphereGeometry(.35, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0xc5a7ff, transparent: true, opacity: .72 })
    )
    core.add(heart)

    // Soft curved bands sit close to the sphere, like layered energy currents.
    const bands: THREE.Mesh[] = []
    const bandSpecs = [
      { radius: 1.2, tube: .035, color: 0xe3c47e, opacity: .88, tilt: [.9, .15, .2] },
      { radius: 1.28, tube: .018, color: 0xa99aff, opacity: .62, tilt: [1.25, .4, -.55] },
      { radius: 1.34, tube: .012, color: 0xe5d5a8, opacity: .42, tilt: [.25, 1.1, .8] },
    ]
    bandSpecs.forEach((spec, index) => {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 12, 240),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity })
      )
      band.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2])
      core.add(band); bands.push(band)
    })

    const starsGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(260 * 3)
    for (let i = 0; i < 260; i++) {
      const radius = 2.5 + Math.random() * 4.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const stars = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0xbab0ff, size: .018, transparent: true, opacity: .58 }))
    scene.add(stars)

    const resize = () => {
      const width = Math.max(host.clientWidth, 1), height = Math.max(host.clientHeight, 1)
      camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false)
    }
    resize()
    const observer = new ResizeObserver(resize); observer.observe(host)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!reducedMotion) {
        core.rotation.y += .0012
        core.rotation.x = Math.sin(performance.now() * .00022) * .035
        bands.forEach((band, bandIndex) => { band.rotation.z += bandIndex === 0 ? .0018 : bandIndex === 1 ? -.0011 : .0007 })
        heart.scale.setScalar(1 + Math.sin(performance.now() * .0017) * .045)
        stars.rotation.y -= .00006
      }
      renderer.render(scene, camera)
    }
    animate()
    return () => {
      cancelAnimationFrame(frame); observer.disconnect()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose()
          const material = object.material
          if (Array.isArray(material)) material.forEach((item) => item.dispose())
          else material.dispose()
        }
        if (object instanceof THREE.Sprite) object.material.dispose()
      })
      glowTexture.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  return <div className="orbital-scene" ref={hostRef} aria-label="WAYNOVA smooth spherical intelligence core" role="img" />
}
