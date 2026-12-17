<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createProjectionView } from '../../lib/projectionView.js'
import { fullTurn, orbit, profilePoint, sectionAt } from '../../lib/revolution.js'

const props = defineProps({ sweep: { type: Object, required: true } })
const canvas = ref(null)
const sectionCanvas = ref(null)
let view
let redrawSection
const { PI } = Math
const sample = (count, fn) => Array.from({ length: count + 1 }, (_, i) => fn(i / count))

// The shared Three.js camera uses world Z up. Keep mathematical y vertical,
// and centre the complete solid so dragging or changing the sweep never pans it.
function sceneProjection(project, width, height, camera, axis) {
  const alongX = axis === 'x'
  const raw = ([x, y, z]) => project(x - (alongX ? PI/2 : 0), -z, y - (alongX ? 0 : 1))
  const axes = [
    [[-.55, 0, 0], [PI + .55, 0, 0]],
    [[0, -.55, 0], [0, alongX ? 2.55 : 3.25, 0]],
    [[0, 0, -.55], [0, 0, (alongX ? 2 : PI) + .55]],
  ]
  // Fit a full revolution rather than the current sector. Zoom remains manual.
  const points = axes.flat().map(raw)
  for (let i = 0; i <= 24; i++) {
    const x = i * PI / 24
    for (let j = 0; j < 24; j++) points.push(raw(profilePoint(axis, x, j * fullTurn / 24)))
  }
  const xs = points.map(p => p[0]), ys = points.map(p => p[1])
  const left = Math.min(...xs), right = Math.max(...xs)
  const top = Math.min(...ys), bottom = Math.max(...ys)
  const k = camera.zoom * Math.min((width - 58) / (right - left), (height - 56) / (bottom - top))
  const pixel = point => {
    const [x, y] = raw(point)
    return [width / 2 + k * (x - (left + right)/2), height / 2 + k * (y - (top + bottom)/2)]
  }
  return { pixel, axes }
}

function prepareLayer(ctx, width, height) {
  ctx.clearRect(0, 0, width, height)
  ctx.lineCap = ctx.lineJoin = 'round'
  function line(points, stroke, weight, alpha = 1) {
    ctx.beginPath()
    points.forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.globalAlpha = alpha
    ctx.lineWidth = weight
    ctx.strokeStyle = stroke
    ctx.stroke()
  }
  function fill(points, paint, opacity) {
    ctx.beginPath()
    points.forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.closePath()
    ctx.globalAlpha = opacity
    ctx.fillStyle = paint
    ctx.fill('evenodd')
  }
  return { line, fill }
}

function drawSolid(ctx, project, width, height, camera) {
  const { axis, angle } = props.sweep
  const { pixel, axes } = sceneProjection(project, width, height, camera, axis)
  const style = getComputedStyle(canvas.value)
  const color = key => style.getPropertyValue('--' + key).trim()
  const ink = color('ink-muted'), purple = color('accent')
  const { line, fill } = prepareLayer(ctx, width, height)
  const curve = theta => sample(80, t => pixel(profilePoint(axis, PI*t, theta)))
  const circle = (s, r) => sample(120, t => pixel(orbit(axis, s, r, angle*t)))

  // A translucent shell keeps the moving cut visible even behind the surface.
  // Use a single fill for the union of projected faces. Give every face the
  // same winding so overlapping panels do not double the opacity or leave gaps.
  if (angle > 0) {
    const shell = new Path2D()
    function face(points) {
      const [a, b, c] = points
      if ((b[0]-a[0])*(c[1]-a[1]) < (b[1]-a[1])*(c[0]-a[0])) points.reverse()
      // fill() implicitly closes each subpath. Explicitly closing thousands
      // of faces on this growing path is very expensive in Chromium.
      shell.moveTo(...points[0])
      for (let i = 1; i < points.length; i++) shell.lineTo(...points[i])
    }
    const steps = Math.ceil(angle / fullTurn * 96)
    let last = curve(0)
    face([...last])
    for (let i = 1; i <= steps; i++) {
      const next = curve(angle * i / steps)
      for (let j = 1; j < next.length; j++) face([last[j-1], last[j], next[j], next[j-1]])
      if (axis === 'y') face([next[0], last.at(-1), next.at(-1)])
      last = next
    }
    face(last)
    const shade = ctx.createLinearGradient(width*.2, 0, width*.8, height)
    shade.addColorStop(0, '#a48bea')
    shade.addColorStop(.48, '#9474ef')
    shade.addColorStop(1, '#5133b8')
    ctx.globalAlpha = .27
    ctx.fillStyle = shade
    ctx.fill(shell)
    for (let i = 1; i < 12; i++) {
      const x = i * PI / 12, y = 2 * Math.sin(x)
      line(axis === 'x' ? circle(x, y) : circle(y, x), purple, 1, .23)
    }
    for (let i = 1; i < 24 && i * fullTurn / 24 < angle; i++) {
      line(curve(i * fullTurn / 24), purple, 1, .22)
    }
    if (axis === 'y') line(circle(0, PI), purple, 1.7, .8)
  }

  // Keep the original region and the advancing face distinguishable.
  const start = curve(0)
  if (angle > 0 && angle < fullTurn) {
    ctx.setLineDash([5, 5])
    line([...start, start[0]], purple, 1.5, .74)
    ctx.setLineDash([])
  }
  const front = angle === 0 ? start : curve(angle)
  fill(front, purple, angle === 0 ? .17 : .12)
  line([...front, front[0]], purple, 2.1)

  axes.forEach((ends, i) => {
    const main = 'xyz'[i] === axis
    const [a, b] = ends.map(pixel)
    const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy)
    if (length < 25) return
    const u = dx/length, v = dy/length
    if (!main) ctx.setLineDash([4, 4])
    line([a, b], main ? purple : ink, main ? 1.9 : 1.1, main ? 1 : .88)
    ctx.setLineDash([])
    const tip = d => [b[0]-7*u+d*v, b[1]-7*v-d*u]
    line([tip(-3), b, tip(3)], main ? purple : ink, 1.6)
    ctx.font = 'italic 18px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.strokeStyle = color('surface')
    ctx.lineWidth = 4
    ctx.strokeText('xyz'[i], b[0]+13*u, b[1]+13*v)
    ctx.fillStyle = main ? purple : ink
    ctx.fillText('xyz'[i], b[0]+13*u, b[1]+13*v)
  })

  return { axis, angle, pixel, circle, width, height, teal: color('section-color'), surface: color('surface') }
}

function drawSection(ctx, scene, level) {
  const { axis, angle, pixel, circle, width, height, teal, surface } = scene
  const { line, fill } = prepareLayer(ctx, width, height)
  const at = (r, theta) => pixel(orbit(axis, level, r, theta))
  const { inner, outer } = sectionAt(axis, level)
  const rim = circle(level, outer), hole = circle(level, inner)
  fill([...rim, ...hole.slice().reverse()], teal, .35)
  line(rim, teal, 2.5)
  if (inner > 0) line(hole, teal, 2.5)
  if (angle < fullTurn) line([at(inner, 0), at(outer, 0)], teal, 1.6)
  const segment = [at(inner, angle), at(outer, angle)]
  line(segment, surface, 6, .88)
  line(segment, teal, 3.6)
  for (const p of segment) {
    ctx.beginPath()
    ctx.arc(...p, 4, 0, fullTurn)
    ctx.fillStyle = teal
    ctx.fill()
  }
}

let colors
onMounted(() => {
  if (!window.ResizeObserver) return
  const el = canvas.value
  const ctx = el.getContext('2d')
  const overlay = sectionCanvas.value.getContext('2d')
  view = createProjectionView(el, {
    position: [6, -10, 5.6], span: [7, 7],
    onResize(w, h, ratio) {
      for (const layer of [ctx, overlay]) {
        layer.canvas.width = w * ratio
        layer.canvas.height = h * ratio
        layer.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
    },
    onProject(...args) {
      // The lower canvas retains the shell and axes. Keep its exact projection
      // for the overlay until the next camera, viewport, theme or sweep change.
      const scene = drawSolid(ctx, ...args)
      redrawSection = () => drawSection(overlay, scene, props.sweep.level)
      redrawSection()
    },
  })
  colors = new MutationObserver(view.render)
  colors.observe(document.documentElement, { attributeFilter: ['data-theme'] })
})
watch(() => props.sweep, (next, prev) => {
  if (!canvas.value?.clientWidth) return
  if (next.axis !== prev.axis || next.angle !== prev.angle) view?.render()
  else if (next.level !== prev.level) redrawSection?.()
})
onBeforeUnmount(() => {
  colors?.disconnect()
  view?.dispose()
})
defineExpose({ reset: () => view?.setView(null) })
</script>

<template>
  <div class="space-layers">
    <canvas ref="canvas" role="img" aria-label="可拖动旋转和缩放的旋转体，绿色标出当前截面" />
    <canvas ref="sectionCanvas" class="section-layer" aria-hidden="true" />
  </div>
</template>

<style scoped>
.space-layers { position: relative; width: 100%; height: 100%; }
canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; }
canvas:active { cursor: grabbing; }
.section-layer { position: absolute; inset: 0; pointer-events: none; }
</style>
