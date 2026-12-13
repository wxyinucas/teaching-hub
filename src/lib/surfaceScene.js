import {
  DoubleSide, Matrix4, Mesh, OrthographicCamera, PlaneGeometry, Scene,
  ShaderMaterial, Vector3, WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

// z is vertical. Each slice, tangent and label is projected through the same
// camera as the mesh, so the SVG annotations stay sharp at any zoom.
function surfaceMesh(heightAt, extent) {
  const geometry = new PlaneGeometry(2 * extent, 2 * extent, 80, 80)
  const positions = geometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    positions.setZ(i, heightAt(positions.getX(i), positions.getY(i)))
  }
  const material = new ShaderMaterial({
    side: DoubleSide,
    uniforms: { extent: { value: extent } },
    vertexShader: `
      varying vec3 p;
      void main() {
        p = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 p;
      uniform float extent;
      void main() {
        // Shade by height and slope; draw a square grid in the xy domain.
        vec3 normal = normalize(cross(dFdx(p), dFdy(p)));
        float light = 0.85 + 0.15 * dot(normal, normalize(vec3(-0.6, -0.4, 0.8)));
        float t = smoothstep(-extent, extent, p.z);
        vec3 color = mix(vec3(0.24, 0.23, 0.65), vec3(0.63, 0.52, 0.93), t);
        color = mix(color, vec3(0.65, 0.84, 1.0), 0.56 * (1.0 - abs(2.0*t - 1.0)));
        vec2 cell = p.xy * 8.0 / extent;
        vec2 dist = abs(fract(cell + 0.5) - 0.5) / max(fwidth(cell), vec2(0.0001));
        float line = 1.0 - smoothstep(0.08, 0.9, min(dist.x, dist.y));
        gl_FragColor = vec4(mix(color * light, vec3(0.17, 0.12, 0.42), 0.52 * line), 1.0);
      }
    `,
  })
  return new Mesh(geometry, material)
}

// Keep the same camera and controls on classroom machines without WebGL 2.
function softwareSurface(canvas, extent, heightAt) {
  const ctx = canvas.getContext('2d')
  const n = 16
  const grid = Array.from({ length: n + 1 }, (_, i) => (
    Array.from({ length: n + 1 }, (_, j) => {
      const x = extent * (2 * i / n - 1)
      const y = extent * (2 * j / n - 1)
      return [x, y, heightAt(x, y)]
    })
  ))
  return (project, width, height, pixelRatio) => {
    if (!ctx) return
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    ctx.clearRect(0, 0, width, height)
    const cells = []
    const vertices = grid.map(row => row.map(p => project(...p)))
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const corners = [vertices[i][j], vertices[i + 1][j], vertices[i + 1][j + 1], vertices[i][j + 1]]
        const depth = corners.reduce((sum, p) => sum + p[2], 0)
        const h = (grid[i][j][2] + grid[i + 1][j + 1][2]) / (2 * extent)
        cells.push({ corners, depth, h })
      }
    }
    ctx.strokeStyle = '#514689'
    ctx.lineWidth = 0.85
    for (const { corners, h } of cells.sort((a, b) => b.depth - a.depth)) {
      ctx.fillStyle = 'hsl(' + (245 + h * 12) + ' 63% ' + (68 + 14 * h) + '%)'
      ctx.beginPath()
      for (const [x, y] of corners) ctx.lineTo(x, y)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
  }
}

export function createSurfaceScene(canvas, heightAt, extent, onProject) {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  camera.up.set(0, 0, 1)
  const defaultPosition = new Vector3(5, -8, 4.8)
  camera.position.copy(defaultPosition)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.minZoom = 0.7
  controls.maxZoom = 2.6
  controls.rotateSpeed = 0.7
  controls.zoomSpeed = 0.7

  const context = canvas.getContext('webgl2', { antialias: true, alpha: true })
  const renderer = context && new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new Scene()
  const mesh = renderer && surfaceMesh(heightAt, extent)
  if (mesh) scene.add(mesh)
  const fallback = !renderer && softwareSurface(canvas, extent, heightAt)
  let width, height, ratio, frame

  function render() {
    camera.updateMatrixWorld()
    const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    const p = new Vector3()
    const project = (x, y, z) => {
      p.set(x, y, z).applyMatrix4(matrix)
      return [(p.x + 1) * width / 2, (1 - p.y) * height / 2, p.z]
    }
    if (renderer) renderer.render(scene, camera)
    else fallback(project, width, height, ratio)
    onProject(project)
  }

  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    ratio = Math.min(2, window.devicePixelRatio || 1)
    if (renderer) {
      renderer.setPixelRatio(ratio)
      renderer.setSize(width, height, false)
    } else {
      canvas.width = width * ratio
      canvas.height = height * ratio
    }
    const scale = Math.min(width / 6.5, height / 6.15) * (2 / extent)
    camera.right = width / (2 * scale)
    camera.left = -camera.right
    camera.top = height / (2 * scale)
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    render()
  }

  function stop() {
    cancelAnimationFrame(frame)
  }

  // An xz projection looks along +y; a yz projection looks along -x.
  // Interpolate azimuth along the shorter arc to avoid crossing the origin.
  function setView(axis) {
    stop()
    const target = axis === 'x' ? new Vector3(0, -1, 0)
      : axis === 'y' ? new Vector3(1, 0, 0) : defaultPosition
    const start = camera.position.clone()
    const angle = Math.atan2(start.y, start.x)
    const delta = Math.atan2(target.y, target.x) - angle
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
    const elevation = v => Math.atan2(v.z, Math.hypot(v.x, v.y))
    const zoom = camera.zoom
    const startTime = performance.now()
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const tick = time => {
      const fraction = reduced ? 1 : Math.min(1, (time - startTime) / 550)
      const t = fraction * fraction * (3 - 2 * fraction)
      const a = angle + turn * t
      const b = (1 - t) * elevation(start) + t * elevation(target)
      const r = defaultPosition.length()
      camera.position.set(r * Math.cos(a) * Math.cos(b), r * Math.sin(a) * Math.cos(b), r * Math.sin(b))
      camera.zoom = zoom + ((axis ? 1.18 : 1) - zoom) * t
      camera.updateProjectionMatrix()
      controls.update()
      if (fraction < 1) frame = requestAnimationFrame(tick)
    }
    tick(startTime)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  controls.addEventListener('change', render)
  controls.addEventListener('start', stop)
  canvas.addEventListener('webglcontextrestored', render)
  return {
    setView,
    dispose() {
      stop()
      observer.disconnect()
      controls.removeEventListener('change', render)
      controls.removeEventListener('start', stop)
      controls.dispose()
      mesh?.geometry.dispose()
      mesh?.material.dispose()
      renderer?.dispose()
      canvas.removeEventListener('webglcontextrestored', render)
    },
  }
}
