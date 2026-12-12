import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRapier,
  type RapierRigidBody,
} from '@react-three/rapier'
import { Html } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { Hand, RotateCcw } from 'lucide-react'
import * as THREE from 'three'
import { createTechTexture, TECH_BALLS, type TechBallDef } from './techSpheres/techLogos'

interface SceneActions {
  reset: () => void
  scatter: () => void
}

interface SphereLayout {
  radius: number
  positions: THREE.Vector3Tuple[]
}

const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
const pointerFarAway = new THREE.Vector3(10000, 10000, 10000)

interface R3FPointerTarget extends EventTarget {
  hasPointerCapture: (pointerId: number) => boolean
  releasePointerCapture: (pointerId: number) => void
  setPointerCapture: (pointerId: number) => void
}

function getPointerTarget(target: EventTarget | null): R3FPointerTarget | null {
  if (
    !target ||
    !('hasPointerCapture' in target) ||
    !('releasePointerCapture' in target) ||
    !('setPointerCapture' in target)
  ) {
    return null
  }

  return target as R3FPointerTarget
}

function createSphereLayout(viewportWidth: number): SphereLayout {
  const isDesktop = viewportWidth >= 16
  const isTablet = viewportWidth >= 8
  const radius = isDesktop ? 0.8 : isTablet ? 0.62 : 0.45
  const gapX = isDesktop ? 1.72 : isTablet ? 1.34 : 0.96
  const gapY = isDesktop ? 1.65 : isTablet ? 1.3 : 0.93
  const rowWidths = [3, 4, 5, 4, 3]
  const positions: THREE.Vector3Tuple[] = []

  rowWidths.forEach((itemsInRow, row) => {
    for (let column = 0; column < itemsInRow; column += 1) {
      positions.push([
        (column - (itemsInRow - 1) / 2) * gapX,
        ((rowWidths.length - 1) / 2 - row) * gapY,
        (row + column) % 2 === 0 ? 0.06 : -0.06,
      ])
    }
  })

  return { radius, positions }
}

function updatePointerFromRay(ray: THREE.Ray, pointer: THREE.Vector3) {
  const point = ray.intersectPlane(dragPlane, pointer)
  if (point) {
    pointer.z = 0
  }
}

function TechSphere({
  tech,
  index,
  position,
  radius,
  pointer,
  onAttach,
  onScatter,
  reducedMotion,
}: {
  tech: TechBallDef
  index: number
  position: THREE.Vector3Tuple
  radius: number
  pointer: React.MutableRefObject<THREE.Vector3>
  onAttach: (index: number, body: RapierRigidBody | null) => void
  onScatter: () => void
  reducedMotion: boolean
}) {
  const bodyRef = useRef<RapierRigidBody>(null)
  const dragStart = useRef<THREE.Vector3 | null>(null)
  const didDrag = useRef(false)
  const isHovering = useRef(false)
  const [hovered, setHovered] = useState(false)
  const { rapier } = useRapier()
  const { camera, gl } = useThree()
  const texture = useMemo(() => createTechTexture(tech), [tech])

  useEffect(() => () => texture.dispose(), [texture])

  useEffect(() => {
    const pointerNdc = new THREE.Vector2()
    const raycaster = new THREE.Raycaster()
    const point = new THREE.Vector3()

    const handlePointerMove = (event: PointerEvent) => {
      if (!isHovering.current && !dragStart.current) return

      const rect = gl.domElement.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      pointerNdc.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      )
      raycaster.setFromCamera(pointerNdc, camera)
      if (!raycaster.ray.intersectPlane(dragPlane, point)) return

      const body = bodyRef.current
      pointer.current.copy(point)
      if (!dragStart.current || !body) return

      if (point.distanceTo(dragStart.current) > 0.035) {
        didDrag.current = true
      }

      body.setNextKinematicTranslation({
        x: point.x,
        y: point.y,
        z: body.translation().z,
      })
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [camera, gl, pointer, rapier])

  useFrame(({ clock }, rawDelta) => {
    const body = bodyRef.current
    if (!body || body.isKinematic()) return

    const delta = Math.min(rawDelta, 1 / 30)
    const current = body.translation()
    const velocity = body.linvel()
    const elapsed = clock.elapsedTime
    const spring = 2.1
    const damping = 1.3
    const lift = reducedMotion ? 0 : Math.sin(elapsed * 1.05 + index * 0.75) * 0.13
    const force = {
      x: (position[0] - current.x) * spring - velocity.x * damping,
      y: (position[1] - current.y) * spring - velocity.y * damping + lift,
      z: (position[2] - current.z) * spring - velocity.z * damping,
    }

    body.applyImpulse(
      { x: force.x * delta, y: force.y * delta, z: force.z * delta },
      true,
    )

    if (!reducedMotion) {
      body.applyTorqueImpulse(
        {
          x: Math.sin(elapsed * 0.55 + index) * delta * 0.006,
          y: Math.cos(elapsed * 0.45 + index * 0.8) * delta * 0.008,
          z: Math.sin(elapsed * 0.4 + index * 0.6) * delta * 0.004,
        },
        true,
      )
    }

    const dx = pointer.current.x - current.x
    const dy = pointer.current.y - current.y
    const distance = Math.hypot(dx, dy)
    const radiusOfInfluence = 7

    if (distance > 0.08 && distance < radiusOfInfluence) {
      const falloff = (radiusOfInfluence - distance) / radiusOfInfluence
      const push = falloff * delta * 42
      body.applyImpulse(
        {
          x: (-dx / distance) * push,
          y: (-dy / distance) * push,
          z: 0,
        },
        true,
      )
    }
  })

  const setBodyRef = useCallback(
    (body: RapierRigidBody | null) => {
      bodyRef.current = body
      onAttach(index, body)
    },
    [index, onAttach],
  )

  const stopDragging = () => {
    const body = bodyRef.current
    if (!body || !dragStart.current) return

    dragStart.current = null
    body.setBodyType(rapier.RigidBodyType.Dynamic, true)
    body.setLinvel({ x: 0, y: 0, z: 0 }, true)
  }

  return (
    <RigidBody
      ref={setBodyRef}
      type="dynamic"
      colliders={false}
      position={position}
      linearDamping={1.35}
      angularDamping={0.9}
      canSleep={false}
      ccd
    >
      <BallCollider args={[radius]} restitution={0.76} friction={0.14} />
      <mesh
        castShadow
        receiveShadow
        onPointerOver={(event) => {
          event.stopPropagation()
          isHovering.current = true
          setHovered(true)
        }}
        onPointerOut={() => {
          isHovering.current = false
          setHovered(false)
        }}
        onPointerDown={(event) => {
          event.stopPropagation()
          const body = bodyRef.current
          if (!body) return

          didDrag.current = false
          dragStart.current = new THREE.Vector3()
          updatePointerFromRay(event.ray, dragStart.current)
          body.setBodyType(rapier.RigidBodyType.KinematicPositionBased, true)
          getPointerTarget(event.target)?.setPointerCapture(event.pointerId)
        }}
        onPointerUp={(event) => {
          event.stopPropagation()
          stopDragging()
          const target = getPointerTarget(event.target)
          if (target?.hasPointerCapture(event.pointerId)) {
            target.releasePointerCapture(event.pointerId)
          }
        }}
        onPointerCancel={stopDragging}
        onClick={(event) => {
          event.stopPropagation()
          if (!didDrag.current) onScatter()
          didDrag.current = false
        }}
      >
        <sphereGeometry args={[radius, 40, 40]} />
        <meshPhysicalMaterial
          map={texture}
          color="#f5f3ed"
          roughness={0.16}
          metalness={0.015}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      {hovered && (
        <Html
          position={[0, radius + 0.34, 0]}
          center
          distanceFactor={10}
          zIndexRange={[30, 0]}
          pointerEvents="none"
        >
          <span
            role="tooltip"
            className="whitespace-nowrap rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-800 shadow-lg shadow-slate-500/20 backdrop-blur-md"
          >
            {tech.label}
          </span>
        </Html>
      )}
    </RigidBody>
  )
}

function SphereField({
  actionsRef,
  reducedMotion,
}: {
  actionsRef: React.MutableRefObject<SceneActions>
  reducedMotion: boolean
}) {
  const viewport = useThree((state) => state.viewport)
  const layout = useMemo(() => createSphereLayout(viewport.width), [viewport.width])
  const bodies = useRef<Array<RapierRigidBody | null>>([])
  const pointer = useRef(pointerFarAway.clone())
  const { rapier } = useRapier()

  const attachBody = useCallback((index: number, body: RapierRigidBody | null) => {
    bodies.current[index] = body
  }, [])

  const reset = useCallback(() => {
    bodies.current.forEach((body, index) => {
      const position = layout.positions[index]
      if (!body || !position) return

      body.setBodyType(rapier.RigidBodyType.Dynamic, true)
      body.setTranslation({ x: position[0], y: position[1], z: position[2] }, true)
      body.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true)
      body.setLinvel({ x: 0, y: 0, z: 0 }, true)
      body.setAngvel({ x: 0, y: 0, z: 0 }, true)
    })
    pointer.current.copy(pointerFarAway)
  }, [layout.positions, rapier])

  const scatter = useCallback(() => {
    bodies.current.forEach((body) => {
      if (!body) return
      body.setBodyType(rapier.RigidBodyType.Dynamic, true)
      body.applyImpulse(
        {
          x: (Math.random() - 0.5) * 2.1,
          y: (Math.random() - 0.5) * 2.5,
          z: (Math.random() - 0.5) * 2.8,
        },
        true,
      )
      body.applyTorqueImpulse(
        {
          x: (Math.random() - 0.5) * 0.22,
          y: (Math.random() - 0.5) * 0.22,
          z: (Math.random() - 0.5) * 0.22,
        },
        true,
      )
    })
  }, [rapier])

  useEffect(() => {
    actionsRef.current = { reset, scatter }
    return () => {
      actionsRef.current = { reset: () => undefined, scatter: () => undefined }
    }
  }, [actionsRef, reset, scatter])

  useEffect(() => {
    bodies.current.forEach((body, index) => {
      const position = layout.positions[index]
      if (!body || !position) return

      body.setBodyType(rapier.RigidBodyType.Dynamic, true)
      body.setTranslation({ x: position[0], y: position[1], z: position[2] }, true)
      body.setLinvel({ x: 0, y: 0, z: 0 }, true)
      body.setAngvel({ x: 0, y: 0, z: 0 }, true)
    })
  }, [layout.positions, rapier])

  const wallThickness = 0.3
  const halfWidth = viewport.width / 2
  const halfHeight = viewport.height / 2

  return (
    <>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[halfWidth + wallThickness, wallThickness, 10]}
          position={[0, halfHeight + wallThickness, 0]}
        />
        <CuboidCollider
          args={[halfWidth + wallThickness, wallThickness, 10]}
          position={[0, -halfHeight - wallThickness, 0]}
        />
        <CuboidCollider
          args={[wallThickness, halfHeight + wallThickness, 10]}
          position={[halfWidth + wallThickness, 0, 0]}
        />
        <CuboidCollider
          args={[wallThickness, halfHeight + wallThickness, 10]}
          position={[-halfWidth - wallThickness, 0, 0]}
        />
      </RigidBody>
      <mesh
        position={[0, 0, -3]}
        onPointerMove={(event) => updatePointerFromRay(event.ray, pointer.current)}
        onPointerOut={() => pointer.current.copy(pointerFarAway)}
        onClick={(event) => {
          event.stopPropagation()
          scatter()
        }}
      >
        <planeGeometry args={[viewport.width * 1.2, viewport.height * 1.2]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {TECH_BALLS.map((tech, index) => {
        const position = layout.positions[index]
        if (!position) return null

        return (
          <TechSphere
            key={tech.id}
            tech={tech}
            index={index}
            position={position}
            radius={layout.radius}
            pointer={pointer}
            onAttach={attachBody}
            onScatter={scatter}
            reducedMotion={reducedMotion}
          />
        )
      })}
    </>
  )
}

function WebGLFallback() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-5 text-center text-[var(--text-primary)]">
      <p className="font-semibold">3D rendering is unavailable in this browser.</p>
      <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
        The technology stack is still available here:
      </p>
      <ul className="flex max-w-3xl flex-wrap justify-center gap-2">
        {TECH_BALLS.map((tech) => (
          <li
            key={tech.id}
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-mono text-[var(--text-secondary)]"
          >
            {tech.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function TechSpheresCanvas() {
  const actionsRef = useRef<SceneActions>({
    reset: () => undefined,
    scatter: () => undefined,
  })
  const regionRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const [isVisible, setIsVisible] = useState(true)

  const handleReset = useCallback(() => actionsRef.current.reset(), [])

  useEffect(() => {
    const region = regionRef.current
    if (!region || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.02 },
    )
    observer.observe(region)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      id="tech-spheres-region"
      ref={regionRef}
      role="region"
      aria-label="Interactive three-dimensional technology stack"
      className="relative h-[690px] w-full scroll-mt-28 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl shadow-[#38271D]/10 dark:shadow-black/30 sm:h-[580px] lg:h-[560px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(244,162,97,0.16),transparent_48%),radial-gradient(ellipse_at_12%_12%,rgba(201,107,50,0.09),transparent_42%),linear-gradient(135deg,var(--bg-page)_0%,var(--bg-surface)_52%,var(--accent-soft)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/4 h-64 w-64 rounded-full bg-[var(--accent-primary)]/12 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-[var(--accent-secondary)]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] grid place-items-center overflow-hidden"
      >
        <span className="select-none text-center text-6xl font-black tracking-[0.16em] text-[var(--text-primary)]/[0.04] sm:text-8xl lg:text-9xl">
          TECH STACK
        </span>
      </div>

      <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] shadow-sm backdrop-blur-md sm:left-6 sm:top-5">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_rgba(244,162,97,0.85)]" />
        19 technologies · interactive 3D
      </div>

      <button
        type="button"
        onClick={handleReset}
        className="absolute right-4 top-4 z-20 inline-flex min-h-10 scroll-mt-28 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-md shadow-[#38271D]/5 backdrop-blur-md transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-secondary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)] sm:right-6 sm:top-5"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset Gravity
      </button>

      <Canvas
        dpr={[1, 1.4]}
        frameloop={isVisible ? 'always' : 'never'}
        camera={{ position: [0, 0, 14], fov: 40, near: 0.1, far: 80 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<WebGLFallback />}
        onPointerMissed={() => actionsRef.current.scatter()}
        className="!absolute inset-0 z-10 scroll-mt-28 touch-none"
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[-6, 8, 8]} intensity={2.1} />
        <pointLight position={[-6, 2, 4]} color="#F4A261" intensity={22} distance={18} />
        <pointLight position={[6, -2, 2]} color="#E28F52" intensity={16} distance={18} />
        <pointLight position={[0, 7, -3]} color="#FFF5EB" intensity={12} distance={16} />
        <Physics gravity={[0, -0.035, 0]} timeStep={1 / 60} interpolate>
          <SphereField
            actionsRef={actionsRef}
            reducedMotion={Boolean(prefersReducedMotion)}
          />
        </Physics>
      </Canvas>

      <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 sm:bottom-5">
        <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3.5 py-2 text-[10px] text-[var(--text-secondary)] shadow-md shadow-[#38271D]/5 backdrop-blur-md sm:text-xs">
          <Hand className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
          Move cursor to push the cluster · drag to grab · click to scatter
        </div>
      </div>

      <ul className="sr-only" aria-label="Technology logos in the scene">
        {TECH_BALLS.map((tech) => (
          <li key={tech.id}>{tech.label}</li>
        ))}
      </ul>
    </div>
  )
}
