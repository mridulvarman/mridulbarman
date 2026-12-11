<template>
  <div ref="sceneHost" class="scene-host" aria-hidden="true" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const sceneHost = ref<HTMLElement | null>(null)
const emit = defineEmits<{ unavailable: [] }>()
let cleanup: (() => void) | undefined

onMounted(async () => {
  if (!sceneHost.value) return

  const THREE = await import('three').catch(() => null)
  const host = sceneHost.value
  if (!host) return
  if (!THREE) {
    emit('unavailable')
    return
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  } catch {
    emit('unavailable')
    return
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.2
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
  camera.position.set(0, 0.1, 8.2)

  const core = new THREE.Group()
  scene.add(core)

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.35, 0.34, 180, 24, 2, 3),
    new THREE.MeshPhysicalMaterial({
      color: 0x3157ff,
      emissive: 0x071e8f,
      emissiveIntensity: 0.7,
      metalness: 0.82,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    }),
  )
  knot.rotation.x = 0.4
  core.add(knot)

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.1, 2),
    new THREE.MeshBasicMaterial({ color: 0xff6a2a, wireframe: true, transparent: true, opacity: 0.23 }),
  )
  core.add(wire)

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(2.62, 0.012, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0xb9c8ff, transparent: true, opacity: 0.42 }),
  )
  halo.rotation.x = 1.12
  halo.rotation.y = 0.24
  core.add(halo)

  const starGeometry = new THREE.BufferGeometry()
  const starCount = window.innerWidth < 700 ? 260 : 520
  const positions = new Float32Array(starCount * 3)
  for (let i = 0; i < starCount; i += 1) {
    const radius = 3.1 + Math.random() * 3.8
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi) * 0.55
  }
  starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({ color: 0x8da7ff, size: 0.022, transparent: true, opacity: 0.7, sizeAttenuation: true }),
  )
  scene.add(stars)

  scene.add(new THREE.HemisphereLight(0x91aaff, 0x02030c, 2.1))
  const key = new THREE.PointLight(0xff7440, 28, 14, 2)
  key.position.set(3.5, 2.2, 4)
  scene.add(key)
  const rim = new THREE.PointLight(0x3157ff, 35, 14, 2)
  rim.position.set(-3.5, -1.8, 3)
  scene.add(rim)

  const pointer = new THREE.Vector2()
  const target = new THREE.Vector2()
  const onPointerMove = (event: PointerEvent) => {
    target.x = (event.clientX / window.innerWidth - 0.5) * 0.7
    target.y = (event.clientY / window.innerHeight - 0.5) * 0.45
  }

  const resize = () => {
    const width = host.clientWidth
    const height = host.clientHeight
    renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(height, 1)
    camera.updateProjectionMatrix()
    core.scale.setScalar(width < 700 ? 0.85 : 1)
    if (reduceMotion) renderer.render(scene, camera)
  }
  resize()
  window.addEventListener('resize', resize)
  if (!reduceMotion) window.addEventListener('pointermove', onPointerMove, { passive: true })

  const timer = new THREE.Timer()
  timer.connect(document)
  const animate = () => {
    timer.update()
    const delta = timer.getDelta()
    const elapsed = timer.getElapsed()
    if (!reduceMotion) {
      pointer.x = THREE.MathUtils.damp(pointer.x, target.x, 3.5, delta)
      pointer.y = THREE.MathUtils.damp(pointer.y, target.y, 3.5, delta)
      core.rotation.y = elapsed * 0.16 + pointer.x
      core.rotation.x = Math.sin(elapsed * 0.34) * 0.08 + pointer.y
      wire.rotation.y = -elapsed * 0.09
      wire.rotation.z = elapsed * 0.06
      halo.rotation.z = elapsed * 0.12
      stars.rotation.y = elapsed * 0.01
    }
    renderer.render(scene, camera)
  }
  if (!reduceMotion) renderer.setAnimationLoop(animate)

  cleanup = () => {
    renderer.setAnimationLoop(null)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointerMove)
    timer.dispose()
    knot.geometry.dispose()
    knot.material.dispose()
    wire.geometry.dispose()
    wire.material.dispose()
    halo.geometry.dispose()
    halo.material.dispose()
    starGeometry.dispose()
    stars.material.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<style scoped>
.scene-host { position: absolute; inset: 0; }
.scene-host :deep(canvas) { display: block; width: 100%; height: 100%; }
</style>
