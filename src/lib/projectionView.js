import { Matrix4, OrthographicCamera, Vector3 } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

// Z is vertical. Fit the requested world span without stretching either axis.
// Projected x/y are CSS pixels from the viewport's top left, z is NDC depth.
export function createProjectionView(element, {
  position, span: [worldWidth, worldHeight], onProject, onResize, onStart,
}) {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  camera.up.set(0, 0, 1)
  const defaultPosition = new Vector3(...position)
  camera.position.copy(defaultPosition)
  const controls = new OrbitControls(camera, element)
  controls.enablePan = false
  controls.minZoom = 0.7
  controls.maxZoom = 2.6
  controls.rotateSpeed = 0.7
  controls.zoomSpeed = 0.7

  let width, height, frame

  function render() {
    if (!width || !height) return
    camera.updateMatrixWorld()
    const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    const p = new Vector3()
    const halfWidth = width / 2
    const halfHeight = height / 2
    const project = (x, y, z) => {
      p.set(x, y, z).applyMatrix4(matrix)
      return [(p.x + 1) * halfWidth, (1 - p.y) * halfHeight, p.z]
    }
    onProject(project, width, height, camera)
  }

  function resize() {
    width = element.clientWidth
    height = element.clientHeight
    if (!width || !height) return
    onResize?.(width, height, Math.min(2, window.devicePixelRatio || 1))
    const scale = Math.min(width / worldWidth, height / worldHeight)
    camera.right = width / (2 * scale)
    camera.left = -camera.right
    camera.top = height / (2 * scale)
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    render()
  }

  function stop() {
    if (frame != null) cancelAnimationFrame(frame)
    frame = null
  }

  function startInteraction() {
    stop()
    onStart?.()
  }

  // An xz projection looks along +y; a yz projection looks along -x.
  // Interpolate azimuth along the shorter arc to avoid crossing the origin.
  function setView(axis, targetZoom = axis ? 1.18 : 1) {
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
      camera.zoom = zoom + (targetZoom - zoom) * t
      camera.updateProjectionMatrix()
      // Programmatic zoom alone does not trigger OrbitControls' change event.
      if (!controls.update()) render()
      frame = fraction < 1 ? requestAnimationFrame(tick) : null
    }
    tick(startTime)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(element)
  resize()
  controls.addEventListener('change', render)
  controls.addEventListener('start', startInteraction)
  return {
    setView,
    render,
    dispose() {
      stop()
      observer.disconnect()
      controls.removeEventListener('change', render)
      controls.removeEventListener('start', startInteraction)
      controls.dispose()
    },
  }
}
