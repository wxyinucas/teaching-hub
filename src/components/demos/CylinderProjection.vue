<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId } from 'vue'
import { createProjectionView } from '../../lib/projectionView.js'

const props = defineProps({
  depth: { type: Number, required: true },
  halfWidth: { type: Number, required: true },
})
const id = useId()
const viewport = ref(null)
const aligned = ref(false)
const project = shallowRef(null)
const end = 1.5
let view

onMounted(() => {
  if (!window.ResizeObserver) return
  // The cylinder axis is the scene's y axis. World z is the vertical
  // coordinate called y on the end-face diagram. All lengths are in radii.
  view = createProjectionView(viewport.value, {
    position: [7, -5.8, 2.6],
    span: [4.25, 2.9],
    onProject(fn, width, height, camera) {
      // At a steep tilt the projected height includes much of the barrel's
      // length. Fit both rims at neutral zoom, keeping manual zoom independent.
      const mid = height / 2
      const rimHeight = Math.hypot(fn(1, 0, 0)[1] - mid, fn(0, 0, 1)[1] - mid)
      const extent = Math.abs(fn(0, end, 0)[1] - mid) + rimHeight
      const fit = Math.min(1, 0.92 * mid * camera.zoom / extent)
      project.value = fit === 1 ? fn : (x, y, z) => {
        const [u, v, depth] = fn(x, y, z)
        return [width / 2 + (u - width / 2) * fit, mid + (v - mid) * fit, depth]
      }
    },
    onStart() { aligned.value = false },
  })
})
onBeforeUnmount(() => view?.dispose())

function setView(front) {
  aligned.value = front
  view?.setView(front ? 'x' : null)
}

const path = points => 'M' + points.map(([x, y]) => x.toFixed(2) + ',' + y.toFixed(2)).join('L')

// Each solid is a straight extrusion of a convex end face. The silhouette
// from any angle is the convex hull of its two projected rims.
function outline(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const side = list => {
    const edge = []
    for (const p of list) {
      while (edge.length >= 2) {
        const a = edge.at(-2)
        const b = edge.at(-1)
        if ((b[0]-a[0]) * (p[1]-a[1]) > (b[1]-a[1]) * (p[0]-a[0])) break
        edge.pop()
      }
      edge.push(p)
    }
    return edge.slice(0, -1)
  }
  return path([...side(sorted), ...side(sorted.reverse())]) + 'Z'
}

const rim = Array.from({ length: 144 }, (_, i) => {
  const angle = i * Math.PI / 72
  return [Math.cos(angle), -Math.sin(angle)]
})
const tank = computed(() => {
  const p = project.value
  const front = p(0, -end, 0)[2] < p(0, end, 0)[2] ? -end : end
  const ring = y => rim.map(([x,z]) => p(x, y, z))
  const a = ring(front)
  const b = ring(-front)
  const half = points => points.slice(0, 73)
  return {
    front,
    shell: outline([...a, ...b]),
    water: outline([...half(a), ...half(b)]),
    surface: path([a[0], b[0], b[72], a[72]]) + 'Z',
    rear: path(b) + 'Z',
    face: path(a) + 'Z',
    wetFace: path(half(a)) + 'Z',
    waterline: path([a[0], a[72]]),
    center: p(0, front, 0),
  }
})

const layer = computed(() => {
  const d = props.depth
  const w = props.halfWidth
  const y = tank.value.front
  const p = project.value
  const left = p(-w, y, -d)
  const right = p(w, y, -d)
  return {
    plane: path([left, p(-w, -y, -d), p(w, -y, -d), right]) + 'Z',
    strip: path([left, right]),
    left, right,
  }
})
</script>

<template>
  <figure class="cylinder">
    <figcaption>
      <strong>横放的圆柱形水桶</strong>
      <div class="camera">
        <button type="button" :aria-pressed="aligned" @click="setView(true)">正对端面</button>
        <button type="button" @click="setView(false)">重置视角</button>
      </div>
    </figcaption>
    <svg ref="viewport" class="model" role="img" aria-label="横放的半桶水。紫色水平截面与端面相交成一条窄带。可拖动旋转，滚轮或双指缩放。">
      <defs>
        <linearGradient :id="id + '-glass'" x1="0" x2=".15" y2="1">
          <stop stop-color="currentColor" stop-opacity=".12"/>
          <stop offset=".38" stop-color="currentColor" stop-opacity=".01"/>
          <stop offset="1" stop-color="currentColor" stop-opacity=".13"/>
        </linearGradient>
        <linearGradient :id="id + '-water'" x2="0" y2="1">
          <stop stop-color="var(--water)" stop-opacity=".10"/>
          <stop offset="1" stop-color="var(--water)" stop-opacity=".48"/>
        </linearGradient>
      </defs>
      <g v-if="project">
        <path :d="tank.shell" :fill="'url(#' + id + '-glass)'" class="shell" />
        <path :d="tank.rear" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".65"/>
        <path :d="tank.water" :fill="'url(#' + id + '-water)'" stroke="var(--water)" stroke-opacity=".6"/>
        <path :d="tank.surface" class="waterline" fill="var(--water)" fill-opacity=".2"/>
        <path :d="layer.plane" class="plane" />
        <path :d="tank.face" stroke="var(--ink-muted)" stroke-width="1.8" fill="var(--surface)" fill-opacity=".22"/>
        <path :d="tank.wetFace" fill="var(--water)" fill-opacity=".18" stroke="var(--water)" stroke-width="1.6"/>
        <path :d="tank.waterline" class="waterline"/>
        <circle :cx="tank.center[0]" :cy="tank.center[1]" r="3" fill="var(--ink)" />
        <path :d="layer.strip" class="chord" stroke="var(--surface)" stroke-width="8"/>
        <path :d="layer.strip" class="chord" stroke="var(--band)" stroke-width="5"/>
        <circle v-for="(point,i) in [layer.left,layer.right]" :key="i" :cx="point[0]" :cy="point[1]" r="4" fill="var(--band)"/>
      </g>
    </svg>
    <div class="hint">拖动旋转 · 滚轮或双指缩放</div>
  </figure>
</template>

<style scoped>
.cylinder { min-width: 0; margin: 0; }
figcaption, .camera { display: flex; align-items: center; gap: 6px; }
figcaption { justify-content: space-between; height: 32px; font-size: 15px; }
button { background: transparent; color: var(--ink-muted); font-size: 13px; border: 1px solid var(--border); border-radius: 5px; padding: 5px 9px; }
button:hover, button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
.model { display: block; width: 100%; height: var(--plot-height); cursor: grab; touch-action: none; color: var(--ink-subtle); }
.model:active { cursor: grabbing; }
.shell { stroke: currentColor; stroke-width: 1.5; }
.waterline { stroke: var(--water); stroke-width: 1.6; }
.plane { fill: var(--band); fill-opacity: .22; stroke: var(--band); stroke-opacity: .75; stroke-width: 1.3; }
.chord { stroke-linecap: round; }
.hint { color: var(--ink-muted); text-align: center; font-size: 13px; }
@media (max-width: 425px) {
  figcaption { font-size: 13px; }
  button { font-size: 12px; padding: 5px; }
}
</style>
