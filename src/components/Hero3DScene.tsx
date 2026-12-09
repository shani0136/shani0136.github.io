import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useReducedMotion } from 'framer-motion'

export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [webglError, setWebglError] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglError(true)
      return
    }

    const initW = container.clientWidth || 420
    const initH = container.clientHeight || 420

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, initW / initH, 0.1, 100)
    camera.position.set(0, 0, 7.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(initW, initH)
    container.appendChild(renderer.domElement)

    // Controls: drag to inspect 3D architecture
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.rotateSpeed = 0.65
    controls.minPolarAngle = Math.PI / 3
    controls.maxPolarAngle = Math.PI / 1.5

    // Lighting tailored to warm terracotta-bronze + gold palette
    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8)
    keyLight.position.set(8, 10, 6)
    scene.add(keyLight)

    const warmLight = new THREE.PointLight(0xc26b48, 2.2, 24)
    warmLight.position.set(-6, -4, 5)
    scene.add(warmLight)

    const goldLight = new THREE.PointLight(0xf59e0b, 1.5, 20)
    goldLight.position.set(5, -5, 4)
    scene.add(goldLight)

    // Core Group
    const coreGroup = new THREE.Group()
    scene.add(coreGroup)

    // Outer faceted wireframe icosahedron cage
    const cageGeo = new THREE.IcosahedronGeometry(1.52, 1)
    const cageMat = new THREE.MeshStandardMaterial({
      color: 0xa65536,
      emissive: 0xc26b48,
      emissiveIntensity: 0.35,
      wireframe: true,
      roughness: 0.25,
      metalness: 0.85,
    })
    const cageMesh = new THREE.Mesh(cageGeo, cageMat)
    coreGroup.add(cageMesh)

    // Inner polished nucleus sphere
    const nucleusGeo = new THREE.SphereGeometry(0.84, 32, 32)
    const nucleusMat = new THREE.MeshPhysicalMaterial({
      color: 0xc26b48,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat)
    coreGroup.add(nucleusMesh)

    // 3 Orbital Gimbal Rings
    const ring1Geo = new THREE.TorusGeometry(2.3, 0.022, 16, 100)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xc26b48,
      transparent: true,
      opacity: 0.8,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    coreGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.68, 0.018, 16, 100)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xd98a43,
      transparent: true,
      opacity: 0.65,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    coreGroup.add(ring2)

    const ring3Geo = new THREE.TorusGeometry(3.05, 0.016, 16, 100)
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0x634c40,
      transparent: true,
      opacity: 0.5,
    })
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat)
    coreGroup.add(ring3)

    // Particle Constellation (140 points)
    const count = 140
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const c1 = new THREE.Color('#c26b48')
    const c2 = new THREE.Color('#d98a43')

    for (let i = 0; i < count; i++) {
      const r = 2.9 + Math.random() * 1.9
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const mix = Math.random() > 0.45 ? c1 : c2
      colors[i * 3] = mix.r
      colors[i * 3 + 1] = mix.g
      colors[i * 3 + 2] = mix.b
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particlesMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    coreGroup.add(particles)

    // Auto-pause render loop when scrolled out of view
    let isVisible = true
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting)
      },
      { threshold: 0.1 },
    )
    intersectionObserver.observe(container)

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = entry.contentRect.width || 420
      const h = entry.contentRect.height || 420
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    let rafId = 0
    let t = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      if (!prefersReducedMotion) {
        t += 0.016
        cageMesh.rotation.y += 0.0055
        cageMesh.rotation.x = Math.sin(t * 0.4) * 0.2
        coreGroup.position.y = Math.sin(t * 1.1) * 0.12

        ring1.rotation.x = t * 0.25
        ring1.rotation.y = t * 0.18
        ring2.rotation.y = -t * 0.32
        ring2.rotation.z = t * 0.22
        ring3.rotation.z = -t * 0.28
        ring3.rotation.x = t * 0.14
        particles.rotation.y = t * 0.06
      }

      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      controls.dispose()
      cageGeo.dispose()
      cageMat.dispose()
      nucleusGeo.dispose()
      nucleusMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      ring3Geo.dispose()
      ring3Mat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [prefersReducedMotion])

  if (webglError) {
    return (
      <div className="w-full h-[360px] sm:h-[420px] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center p-6 text-center">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          Interactive 3D Core running in optimized view mode
        </p>
      </div>
    )
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] flex items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] bg-[var(--bg-surface)]/90 border border-[var(--border-subtle)] shadow-xs whitespace-nowrap backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Drag to Inspect 3D Architecture</span>
        </span>
      </div>
    </div>
  )
}
