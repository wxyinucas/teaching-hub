<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createProjectionView } from '../../lib/projectionView.js'
import { fullTurn, orbit, regionPoint, regionsOf, slicesAt } from '../../lib/revolution.js'

const props = defineProps({ sweep: { type: Object, required: true } })
const canvas = ref(null)
const sectionCanvas = ref(null)
let view
let redrawSection
const { PI } = Math
const sample = (count, fn) => Array.from({ length: count + 1 }, (_, i) => fn(i / count))

// For the x axis keep y signed. The lower region starts on the opposite
// side of the axis and therefore moves towards negative z at first.
function meridian(axis, kind, t) {
  const [x, y] = regionPoint(kind, t)
  return axis === 'x' ? [x, y] : [y, x]
}

// Fit the complete sweep even when a region is hidden, so toggling the
// parabola never moves the camera or changes the apparent radius.
function sceneProjection(project, width, height, camera, sweep) {
  const { axis, problem } = sweep
  const alongX = axis === 'x'
  const paired = problem === '649'
  const cx = alongX ? (paired ? 2 : PI/2) : 0
  const cy = alongX || paired ? 0 : 1
  const raw = ([x, y, z]) => project(x - cx, -z, y - cy)
  // The ball is centred two units away from the origin. Short transverse
  // axes leave room for it without changing the equal scale of x, y and z.
  const axes = paired && alongX ? [
    [[-.18, 0, 0], [3.28, 0, 0]],
    [[0, -.24, 0], [0, .68, 0]],
    [[0, 0, -.24], [0, 0, .6]],
  ] : [
    [[-.55, 0, 0], [(paired ? 3 : PI) + .55, 0, 0]],
    [[0, paired ? -1.2 : -.55, 0], [0, paired ? 1.35 : alongX ? 2.55 : 3.25, 0]],
    [[0, 0, -.55], [0, 0, (paired ? 3 : alongX ? 2 : PI) + .55]],
  ]
  const points = axes.flat().map(raw)
  for (const kind of regionsOf({ axis, problem })) {
    for (let i = 0; i <= 24; i++) {
      const [s, r] = meridian(axis, kind, i/24)
      for (let j = 0; j < 24; j++) points.push(raw(orbit(axis, s, r, j * fullTurn / 24)))
    }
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

function drawRegion(ctx, scene, kind) {
  const { axis, angle, pixel, circle, width, height, color, line, fill } = scene
  const lower = kind === 'lower'
  const ink = color(lower ? 'section-color' : 'accent')
  const profile = sample(kind === 'sine' ? 80 : 56, t => meridian(axis, kind, t))
  const curve = theta => {
    const c = Math.cos(theta), d = Math.sin(theta)
    return profile.map(([s, r]) => pixel(axis === 'x' ? [s, r*c, r*d] : [r*c, s, r*d]))
  }
  const start = curve(0)
  let front = start
  if (angle > 0) {
    // Give every face the same winding so its projected area is filled once.
    const shell = new Path2D()
    function face(points) {
      const [a, b, c] = points
      if ((b[0]-a[0])*(c[1]-a[1]) < (b[1]-a[1])*(c[0]-a[0])) points.reverse()
      // fill() implicitly closes each face. Explicit closePath() on thousands
      // of faces in a growing path makes Chromium's redraw very expensive.
      shell.moveTo(...points[0])
      for (let i = 1; i < points.length; i++) shell.lineTo(...points[i])
    }
    const steps = Math.ceil(angle / fullTurn * (kind === 'sine' ? 96 : 72))
    face([...start])
    for (let i = 1; i <= steps; i++) {
      const next = curve(angle * i / steps)
      for (let j = 1; j < next.length; j++) face([front[j-1], front[j], next[j], next[j-1]])
      // The closing edge sweeps a disk for sine, an annulus for 649.
      if (axis === 'y') face([front[0], front.at(-1), next.at(-1), next[0]])
      front = next
    }
    face([...front])
    const shade = ctx.createLinearGradient(width*.2, 0, width*.8, height)
    shade.addColorStop(0, lower ? '#70d6c6' : '#a48bea')
    shade.addColorStop(.48, lower ? '#3db2ad' : '#9474ef')
    shade.addColorStop(1, lower ? '#007979' : '#5133b8')
    ctx.globalAlpha = kind === 'sine' ? .27 : .21
    ctx.fillStyle = shade
    ctx.fill(shell)
    const count = kind === 'sine' ? 12 : 8
    for (let i = 1; i < count; i++) {
      line(circle(...meridian(axis, kind, i/count)), ink, 1, .23)
    }
    for (let i = 1; i * PI / count < angle; i++) {
      line(curve(i * PI / count), ink, 1, .2)
    }
    if (axis === 'y' && !lower) {
      for (const r of [profile[0][1], profile.at(-1)[1]]) {
        if (r > 0) line(circle(0, r), ink, 1.7, .8)
      }
    }
    if (angle < fullTurn) {
      ctx.setLineDash([5, 5])
      line([...start, start[0]], ink, 1.5, .74)
      ctx.setLineDash([])
    }
  }
  fill(front, ink, angle === 0 ? .17 : .12)
  line([...front, front[0]], ink, 2.1)
}

function drawSolid(ctx, project, width, height, camera) {
  const { axis, angle } = props.sweep
  const { pixel, axes } = sceneProjection(project, width, height, camera, props.sweep)
  const style = getComputedStyle(canvas.value)
  const color = key => style.getPropertyValue('--' + key).trim()
  const ink = color('ink-muted'), purple = color('accent')
  const { line, fill } = prepareLayer(ctx, width, height)
  const circle = (s, r) => sample(120, t => pixel(orbit(axis, s, r, angle*t)))
  const scene = { axis, angle, pixel, circle, width, height, color, line, fill }
  for (const kind of regionsOf(props.sweep)) drawRegion(ctx, scene, kind)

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

  return scene
}

function drawSection(ctx, scene, sweep) {
  const { axis, angle, pixel, circle, width, height, color } = scene
  const { level } = sweep
  const { line, fill } = prepareLayer(ctx, width, height)
  const segments = []
  for (const { sign, inner, outer, kind } of slicesAt(sweep)) {
    const ink = color(kind === 'upper' ? 'accent' : 'section-color')
    const at = (r, theta) => pixel(orbit(axis, level, sign*r, theta))
    const rim = circle(level, sign*outer)
    const hole = inner ? circle(level, sign*inner) : [at(0, 0)]
    fill([...rim, ...hole.slice().reverse()], ink, .35)
    line(rim, ink, 2.5)
    if (inner > 0) line(hole, ink, 2.5)
    if (angle < fullTurn) line([at(inner, 0), at(outer, 0)], ink, 1.6)
    segments.push([at(inner, angle), at(outer, angle)])
  }
  const marker = color(sweep.problem === '649' ? 'cut-color' : 'section-color')
  for (const segment of segments) {
    line(segment, color('surface'), 6, .88)
    line(segment, marker, 3.6)
    for (const p of segment) {
      ctx.beginPath()
      ctx.arc(...p, 4, 0, fullTurn)
      ctx.fillStyle = marker
      ctx.fill()
    }
  }
}

let colors
onMounted(() => {
  if (!window.ResizeObserver) return
  const el = canvas.value
  const ctx = el.getContext('2d')
  const overlay = sectionCanvas.value.getContext('2d')
  view = createProjectionView(el, {
    position: [7, -10, 8], span: [7, 7],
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
      redrawSection = () => drawSection(overlay, scene, props.sweep)
      redrawSection()
    },
  })
  colors = new MutationObserver(view.render)
  colors.observe(document.documentElement, { attributeFilter: ['data-theme'] })
})
watch(() => props.sweep, (next, prev) => {
  if (!canvas.value?.clientWidth) return
  if (next.axis !== prev.axis || next.angle !== prev.angle ||
      next.problem !== prev.problem || next.part !== prev.part) view?.render()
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
    <canvas ref="canvas" role="img" aria-label="可拖动旋转和缩放的旋转体，图中标出当前截面" />
    <canvas ref="sectionCanvas" class="section-layer" aria-hidden="true" />
  </div>
</template>

<style scoped>
.space-layers { position: relative; width: 100%; height: 100%; }
canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; }
canvas:active { cursor: grabbing; }
.section-layer { position: absolute; inset: 0; pointer-events: none; }
</style>
