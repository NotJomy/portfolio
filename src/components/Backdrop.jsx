import { useEffect, useRef } from 'react'

const PALETTE = ['#ffb86b', '#ff8f73', '#ffd9a8', '#f7efe6', '#8fe0c8', '#d79bff']

const VERTEX = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.13 + aPhase) * 0.95;
    p.y += cos(uTime * 0.1 + aPhase * 1.7) * 0.55;
    p.z += sin(uTime * 0.08 + aPhase * 0.6) * 0.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (22.0 / max(-mv.z, 0.1));
    vColor = aColor;
    vTwinkle = 0.5 + 0.5 * sin(uTime * 0.55 + aPhase * 3.1);
  }
`

const FRAGMENT = `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float halo = smoothstep(0.5, 0.0, d);
    float core = smoothstep(0.2, 0.0, d);
    float alpha = (pow(halo, 2.6) * 0.55 + core * 0.45) * (0.3 + 0.7 * vTwinkle);
    gl_FragColor = vec4(vColor, alpha * 0.62);
  }
`

function setupBackdrop(THREE, host) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    })
  } catch {
    return undefined
  }

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  let reduced = reduceQuery.matches

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 80)
  camera.position.set(0, 0, 15)

  renderer.setClearColor(0x000000, 0)
  renderer.domElement.setAttribute('aria-hidden', 'true')
  host.appendChild(renderer.domElement)

  const total = window.innerWidth < 700 ? 70 : 150
  const positions = new Float32Array(total * 3)
  const colors = new Float32Array(total * 3)
  const sizes = new Float32Array(total)
  const phases = new Float32Array(total)
  const color = new THREE.Color()

  for (let i = 0; i < total; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 30
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = -8 + Math.random() * 12

    color.set(PALETTE[Math.floor(Math.random() * PALETTE.length)])
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b

    sizes[i] = 1.6 + Math.pow(Math.random(), 1.8) * 7.5
    phases[i] = Math.random() * Math.PI * 2
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))

  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms: {
      uTime: { value: 2.4 },
      uPixelRatio: { value: 1 },
    },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  })

  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  const pointer = { x: 0, y: 0 }
  let raf = 0
  let last = 0
  let time = 2.4

  const resize = () => {
    const width = window.innerWidth
    const height = window.innerHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    material.uniforms.uPixelRatio.value = renderer.getPixelRatio()
    if (reduced) renderer.render(scene, camera)
  }

  const renderFrame = (now) => {
    raf = requestAnimationFrame(renderFrame)
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    time += delta
    material.uniforms.uTime.value = time
    camera.position.x += (pointer.x * 1.1 - camera.position.x) * 0.035
    camera.position.y += (-pointer.y * 0.7 - camera.position.y) * 0.035
    camera.lookAt(0, 0, 0)
    renderer.render(scene, camera)
  }

  const stop = () => {
    if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }

  const start = () => {
    if (raf || reduced || document.hidden) return
    last = performance.now()
    raf = requestAnimationFrame(renderFrame)
  }

  const onPointerMove = (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1
  }

  const onVisibility = () => {
    if (document.hidden) stop()
    else start()
  }

  const onReduceChange = (event) => {
    reduced = event.matches
    if (reduced) {
      stop()
      camera.position.set(0, 0, 15)
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    } else {
      start()
    }
  }

  resize()
  if (reduced) {
    renderer.render(scene, camera)
  } else {
    start()
  }

  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  reduceQuery.addEventListener('change', onReduceChange)

  return () => {
    stop()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('visibilitychange', onVisibility)
    reduceQuery.removeEventListener('change', onReduceChange)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    if (renderer.domElement.parentNode === host) {
      host.removeChild(renderer.domElement)
    }
  }
}

// Fondo WebGL: un campo lento de luces cálidas (bokeh / luciérnagas) con
// parallax de puntero. Three.js se carga en un chunk aparte para no bloquear
// la primera pintura; si WebGL falla o el usuario pide menos movimiento,
// el degradado CSS del body sigue siendo el fondo.
export default function Backdrop() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let disposed = false
    let cleanup

    import('three')
      .then((THREE) => {
        if (disposed) return
        cleanup = setupBackdrop(THREE, host)
      })
      .catch(() => {
        // Sin WebGL el degradado CSS del body queda como fondo.
      })

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  return <div className="backdrop" ref={hostRef} aria-hidden="true" />
}
