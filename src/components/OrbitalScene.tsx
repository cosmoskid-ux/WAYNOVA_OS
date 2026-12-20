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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const core = new THREE.Group()
    scene.add(core)

    const glowCanvas = document.createElement('canvas')
    glowCanvas.width = 256
    glowCanvas.height = 256
    const context = glowCanvas.getContext('2d')
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 4, 128, 128, 124)
      gradient.addColorStop(0, 'rgba(189,174,255,0.42)')
      gradient.addColorStop(0.28, 'rgba(125,103,255,0.17)')
      gradient.addColorStop(0.62, 'rgba(84,66,196,0.055)')
      gradient.addColorStop(1, 'rgba(84,66,196,0)')
      context.fillStyle = gradient
      context.fillRect(0, 0, 256, 256)
    }
    const glowTexture = new THREE.CanvasTexture(glowCanvas)
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
    glow.scale.set(5.8, 5.8, 1)
    core.add(glow)

    const innerGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }))
    innerGlow.scale.set(3.1, 3.1, 1)
    core.add(innerGlow)

    const coreShell = new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x7568dc, transparent: true, opacity: 0.075, side: THREE.DoubleSide }),
    )
    core.add(coreShell)

    const wireShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 2),
      new THREE.MeshBasicMaterial({ color: 0xa99bff, wireframe: true, transparent: true, opacity: 0.44 }),
    )
    core.add(wireShell)

    const innerMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 1),
      new THREE.MeshBasicMaterial({ color: 0xd2c9ff, wireframe: true, transparent: true, opacity: 0.2 }),
    )
    core.add(innerMesh)

    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xf1d99c, transparent: true, opacity: 0.95 }),
    )
    core.add(nucleus)

    const rings: THREE.Group[] = []
    const ringSpecs = [
      { radius: 1.68, tube: 0.008, color: 0xe0c27e, opacity: 0.8, rotation: [0.88, 0.2, 0.32] as const, speed: 0.0024 },
      { radius: 2.08, tube: 0.005, color: 0x8c7eff, opacity: 0.52, rotation: [1.3, 0.22, -0.55] as const, speed: -0.0015 },
      { radius: 2.43, tube: 0.0035, color: 0xb6a8ff, opacity: 0.28, rotation: [0.35, 1.05, 0.82] as const, speed: 0.0009 },
    ]

    ringSpecs.forEach((spec, index) => {
      const group = new THREE.Group()
      group.rotation.set(spec.rotation[0], spec.rotation[1], spec.rotation[2])
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 8, 220),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity }),
      )
      group.add(ring)

      const markerAngle = index * 1.9 + 0.65
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(index === 0 ? 0.055 : 0.038, 16, 16),
        new THREE.MeshBasicMaterial({ color: index === 0 ? 0xf0d596 : 0xbcb1ff }),
      )
      marker.position.set(Math.cos(markerAngle) * spec.radius, Math.sin(markerAngle) * spec.radius, 0)
      group.add(marker)

      const markerGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: index === 0 ? 0xe6c77e : 0x9586ff, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }))
      markerGlow.position.copy(marker.position)
      markerGlow.scale.set(0.48, 0.48, 1)
      group.add(markerGlow)
      core.add(group)
      rings.push(group)
      ;(group.userData as { speed: number }).speed = spec.speed
    })

    const starCount = 520
    const positions = new Float32Array(starCount * 3)
    const starSizes = new Float32Array(starCount)
    for (let i = 0; i < starCount; i += 1) {
      const radius = 2.7 + Math.random() * 4.3
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
      starSizes[i] = 0.5 + Math.random() * 0.9
    }
    const starGeometry = new THREE.BufferGeometry()
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeometry.setAttribute('aScale', new THREE.BufferAttribute(starSizes, 1))
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: 0xc8c2ff, size: 0.022, transparent: true, opacity: 0.72, sizeAttenuation: true }),
    )
    scene.add(stars)

    const finePoints = new THREE.Group()
    for (let i = 0; i < 18; i += 1) {
      const angle = (i / 18) * Math.PI * 2
      const radius = 2.58 + (i % 3) * 0.12
      const point = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 8, 8),
        new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? 0xe2c783 : 0x8d83e8, transparent: true, opacity: 0.65 }),
      )
      point.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.72, (i % 5 - 2) * 0.13)
      finePoints.add(point)
    }
    core.add(finePoints)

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
        core.rotation.y += 0.00125
        core.rotation.x = Math.sin(Date.now() * 0.00022) * 0.055
        rings.forEach((ring) => { ring.rotation.z += (ring.userData as { speed: number }).speed })
        stars.rotation.y -= 0.00008
        innerMesh.rotation.y -= 0.0018
        innerMesh.rotation.x += 0.0007
        nucleus.scale.setScalar(1 + Math.sin(Date.now() * 0.002) * 0.055)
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
        if (object instanceof THREE.Sprite) object.material.dispose()
      })
      glowTexture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="orbital-scene" ref={hostRef} aria-label="Animated three-dimensional WAYNOVA intelligence core" role="img" />
}
