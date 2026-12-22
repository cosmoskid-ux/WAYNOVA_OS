import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.22;

    float driftA = sin(uv.y * 17.0 + sin(uv.x * 11.0 - t) * 2.4 - t * 2.0);
    float driftB = sin(uv.x * 23.0 - uv.y * 13.0 + t * 1.7);
    float cloud = driftA * 0.55 + driftB * 0.32;
    float pulse = sin(uv.y * 8.0 + uv.x * 6.0 - t * 2.5) * 0.5 + 0.5;

    vec3 deep = vec3(0.075, 0.035, 0.20);
    vec3 violet = vec3(0.34, 0.19, 0.78);
    vec3 lavender = vec3(0.68, 0.48, 1.0);
    vec3 gold = vec3(1.0, 0.73, 0.34);

    float lightFlow = smoothstep(-0.42, 0.72, cloud + pulse * 0.28);
    vec3 color = mix(deep, violet, lightFlow);
    color = mix(color, lavender, smoothstep(0.42, 0.9, cloud + pulse * 0.42) * 0.62);

    float current = sin(uv.x * 19.0 + sin(uv.y * 14.0 + t) * 2.1 - uv.y * 9.0 - t * 2.4);
    float goldFilament = smoothstep(0.91, 0.985, current) * smoothstep(0.12, 0.7, pulse);
    color = mix(color, gold, goldFilament * 0.92);

    float innerGlow = exp(-((uv.x - 0.48) * (uv.x - 0.48) + (uv.y - 0.52) * (uv.y - 0.52)) * 8.0);
    color += vec3(0.25, 0.12, 0.48) * innerGlow * 0.42;

    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);
    color += mix(vec3(0.25, 0.13, 0.72), vec3(1.0, 0.68, 0.3), goldFilament) * rim * 0.85;

    gl_FragColor = vec4(color, 1.0);
  }
`

export default function OrbitalScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0, 5.4)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      })
    } catch (error) {
      console.warn('WAYNOVA core is using its visual fallback because WebGL is unavailable.', error)
      host.classList.add('orbital-fallback')
      return () => host.classList.remove('orbital-fallback')
    }
    const isMobile = window.matchMedia('(max-width: 700px)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.1 : 1.35))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)
    const handleContextLost = (event: Event) => {
      event.preventDefault()
      host.classList.add('orbital-fallback')
    }
    const handleContextRestored = () => host.classList.remove('orbital-fallback')
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost)
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored)

    const core = new THREE.Group()
    scene.add(core)

    const glowCanvas = document.createElement('canvas')
    glowCanvas.width = 256
    glowCanvas.height = 256
    const context = glowCanvas.getContext('2d')
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 4, 128, 128, 124)
      gradient.addColorStop(0, 'rgba(190,155,255,.58)')
      gradient.addColorStop(0.34, 'rgba(124,78,255,.28)')
      gradient.addColorStop(0.7, 'rgba(80,48,190,.09)')
      gradient.addColorStop(1, 'rgba(80,48,190,0)')
      context.fillStyle = gradient
      context.fillRect(0, 0, 256, 256)
    }

    const glowTexture = new THREE.CanvasTexture(glowCanvas)
    const aura = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }))
    aura.scale.set(4.7, 4.7, 1)
    core.add(aura)

    const energyMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader,
      fragmentShader,
    })
    const energySphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.18, 80, 80),
      energyMaterial,
    )
    core.add(energySphere)

    const heartMaterial = new THREE.MeshBasicMaterial({
      color: 0xc6a6ff,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.66, 40, 40), heartMaterial)
    core.add(heart)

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

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clock = new THREE.Clock()
    let frame = 0

    let lastRender = 0
    const targetFrameMs = isMobile ? 1000 / 40 : 1000 / 55
    const animate = (now: number) => {
      frame = requestAnimationFrame(animate)
      if (document.hidden) return
      if (now - lastRender < targetFrameMs) return
      lastRender = now
      const elapsed = clock.getElapsedTime()
      energyMaterial.uniforms.uTime.value = reducedMotion ? 0 : elapsed
      if (!reducedMotion) {
        core.rotation.y = Math.sin(elapsed * 0.16) * 0.12
        core.rotation.x = Math.sin(elapsed * 0.2) * 0.07
        heart.scale.setScalar(1 + Math.sin(elapsed * 1.1) * 0.035)
      }
      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(animate)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastRender = 0
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(animate)
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      cancelAnimationFrame(frame)
      observer.disconnect()
      energySphere.geometry.dispose()
      energyMaterial.dispose()
      heart.geometry.dispose()
      heartMaterial.dispose()
      aura.material.dispose()
      glowTexture.dispose()
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost)
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored)
      renderer.dispose()
      renderer.domElement.remove()
      host.classList.remove('orbital-fallback')
    }
  }, [])

  return <div className="orbital-scene" ref={hostRef} aria-label="WAYNOVA organic purple and gold energy core" role="img" />
}
