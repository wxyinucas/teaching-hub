<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { createProjectionView } from '../../lib/projectionView.js'

const props = defineProps({
  example: { type: Object, required: true },
  values: { type: Array, required: true },
  goal: { type: Array, required: true },
  translatePlane: Boolean,
})
const plot = ref(null)
const frame = shallowRef(null)
let view
const plane = computed(() => props.example.basis.length === 2)

onMounted(() => {
  if (!window.ResizeObserver) return
  view = createProjectionView(plot.value, {
    position: props.translatePlane ? [-4, -12, 3.4] : plane.value ? [-7, -10, 8] : [10, -6, 10],
    span: [6, 6],
    onProject: (project, width, height, camera) => {
      frame.value = { project, width, height, zoom: camera.zoom, edge: Math.abs(camera.position.z) < 0.15 }
    },
  })
})
onBeforeUnmount(() => view?.dispose())

// For both three-function examples the middle sample of every combination
// is the mean of its neighbours. A rigid rotation puts that plane at z = 0,
// so the xz view shows exactly why the third sample can miss.
function rotate([x, y, z]) {
  return [(x + y + z) / Math.sqrt(3), (z - x) / Math.sqrt(2), (x - 2 * y + z) / Math.sqrt(6)]
}
const path = points => 'M' + points.join('L')
const origin = [0, 0, 0]
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

// Fit the whole slider range, independent of the current coefficients.
const space = computed(() => {
  if (!frame.value) return null
  const { project, width, height, zoom, edge } = frame.value
  const { samples, basis, ticks, limits: [min, max], target } = props.example
  // Draw the same patch of u + w = 2v for both function pairs. Its
  // parameters are the middle height and half the difference of the ends.
  const position = plane.value
    ? (middle, rise) => [middle - rise, middle, middle + rise]
    : a => samples.map(x => a * basis[0](x))
  const corners = plane.value
    ? [position(min, min), position(max, min), position(max, max), position(min, max)]
    : [position(min), position(max)]
  const length = plane.value ? 1.88 : 3.2
  const axes = samples.map((_, i) => origin.map((_, j) => i === j ? length : 0))
  const projectPoint = p => project(...(plane.value ? rotate(p) : p)).slice(0, 2)
  const goal = props.translatePlane ? null : samples.map(target)
  const box = plane.value ? [] : goal.flatMap((_, i) => [
    goal.map((x, j) => i === j ? x : 0),
    goal.map((x, j) => i === j ? 0 : x),
  ])
  const targets = plane.value ? [[1, 1, 1], [1, 0, 1]] : [goal]
  // Include both endpoints of the animation so the grid never rescales as it moves.
  const bounds = props.translatePlane
    ? [...corners, ...corners.map(([u, v, w]) => [u + 1, v, w + 1])].map(projectPoint)
    : [...axes, ...corners, ...box, ...targets, origin].map(projectPoint)
  const extent = i => [Math.min(...bounds.map(p => p[i])), Math.max(...bounds.map(p => p[i]))]
  const [left, right] = extent(0), [top, bottom] = extent(1)
  const scale = zoom * Math.min((width - 96) / (right - left), (height - 60) / (bottom - top))
  function pixel(p) {
    const [x, y] = projectPoint(p)
    return [width / 2 + scale * (x - (left + right) / 2), height / 2 + scale * (y - (top + bottom) / 2)]
  }
  const o = pixel(origin)
  const grid = []
  if (plane.value) {
    for (let i = 1; i < 10; i++) {
      const u = min + (max - min) * i / 10
      grid.push(path([position(u, min), position(u, max)].map(pixel)))
      grid.push(path([position(min, u), position(max, u)].map(pixel)))
    }
  }
  const labels = []
  const axisLines = props.translatePlane || (plane.value && edge) ? [] : axes.map((a, i) => {
    const point = pixel(a)
    const d = distance(o, point)
    if (d > 22) {
      const x = Math.max(35, Math.min(width - 35, point[0] + 27 * (point[0] - o[0]) / d))
      const y = Math.max(11, Math.min(height - 11, point[1] + 16 * (point[1] - o[1]) / d))
      if (!labels.some(l => Math.abs(l.x - x) < 56 && Math.abs(l.y - y) < 18)) {
        labels.push({ x, y, text: 'f(' + ticks[i] + ')' })
      }
    }
    return path([o, point])
  })
  const guides = []
  if (!plane.value) {
    // Trace the three coordinates of the fixed target back to the axes.
    for (let i = 0; i < 3; i++) {
      const side = box[2 * i + 1]
      guides.push(path([pixel(goal), pixel(side)]))
      for (let j = 0; j < 3; j++) {
        if (i !== j) guides.push(path([pixel(side), pixel(box[2 * j])]))
      }
    }
  } else if (!props.translatePlane) {
    const [x, y, z] = goal
    const h = (x - 2 * y + z) / 6
    if (Math.abs(h) > 1e-9) guides.push(path([pixel(goal), pixel([x - h, y + 2 * h, z - h])]))
  }
  const vertices = corners.map(pixel)
  return { o, pixel, guides, area: path(vertices) + (plane.value ? 'Z' : ''), axisLines, labels, grid, vertices }
})

function arrow(from, tip, kind) {
  const dx = tip[0] - from[0], dy = tip[1] - from[1]
  const angle = Math.atan2(dy, dx) * 180 / Math.PI
  return { tip, angle, d: distance(from, tip), line: path([from, tip]), kind }
}
const arrows = computed(() => {
  if (!space.value) return []
  const { o, pixel } = space.value
  const mix = pixel(props.values)
  const goal = pixel(props.goal)
  return [
    arrow(props.translatePlane ? mix : o, goal, 'target'),
    arrow(props.translatePlane ? mix : o, mix, 'mix'),
  ]
})

// A translation projects to the same pixel offset everywhere, including
// at the four corners. Keep the original mesh fixed as a reference.
const translation = computed(() => {
  if (!props.translatePlane || !space.value) return null
  const [to, from] = arrows.value.map(item => item.tip)
  const dx = to[0] - from[0], dy = to[1] - from[1]
  if (Math.hypot(dx, dy) < .01) return null
  const edges = space.value.vertices.map(([x, y]) => path([[x, y], [x + dx, y + dy]]))
  return { transform: 'translate(' + dx + ' ' + dy + ')', edges }
})

// Orthographic projection can hide a difference along the viewing direction.
const overlap = computed(() => arrows.value.length === 2
  && props.values.some((v, i) => v !== props.goal[i])
  && distance(arrows.value[0].tip, arrows.value[1].tip) < 8)
defineExpose({
  overlap,
  side: () => view?.setView('x', 1),
  reset: () => view?.setView(null),
})
</script>

<template>
  <svg ref="plot" role="img" :class="{ translating: translatePlane }"
    :aria-label="translatePlane ? '紫色平面上的每一点都沿相同方向移动相同距离，形成橙色平面' : plane ? '拖动旋转，组合点在一个平面内移动' : '拖动旋转，组合点沿一条直线移动'">
    <g v-if="space">
      <path :d="space.area" :class="plane ? 'plane' : 'track'" />
      <path v-for="(d, i) in space.grid" :key="i" class="mesh" :d="d" />
      <g v-if="translation" class="translation">
        <path v-for="(d, i) in translation.edges" :key="i" class="guide" :d="d" />
        <g class="shifted" :transform="translation.transform">
          <path :d="space.area" class="plane" />
          <path v-for="(d, i) in space.grid" :key="i" class="mesh" :d="d" />
        </g>
      </g>
      <path v-for="d in space.axisLines" :key="d" class="axis" :d="d" />
      <path v-for="(d, i) in space.guides" :key="'guide-' + i" :d="d" class="guide" :class="{ drop: plane }" />
      <circle :cx="space.o[0]" :cy="space.o[1]" r="3" class="origin" />
      <g v-for="arrow in arrows" :key="arrow.kind" :class="arrow.kind">
        <path v-if="arrow.d > 6" class="shaft" :d="arrow.line" />
        <g :transform="'translate(' + arrow.tip + ') rotate(' + arrow.angle + ')'">
          <path v-if="arrow.d > 22" class="head" d="M-4 0 -16 -5 -13 0 -16 5Z" />
          <circle :r="arrow.kind === 'mix' ? 5 : 8" />
        </g>
      </g>
      <text v-for="label in space.labels" :key="label.text" :x="label.x" :y="label.y">{{ label.text }}</text>
    </g>
  </svg>
</template>

<style scoped>
svg { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }
svg:active { cursor: grabbing; }
.guide { stroke: var(--goal); stroke-opacity: .48; stroke-width: 1.3; stroke-dasharray: 4 5; }
.guide.drop { stroke-width: 2.1; stroke-opacity: .9; stroke-dasharray: 3 4; }
path { stroke-linecap: round; fill: none; }
.plane { fill: var(--accent); fill-opacity: .085; stroke: var(--accent); stroke-opacity: .48; }
.mesh { stroke: var(--accent); stroke-opacity: .23; }
.track { stroke: var(--accent); stroke-opacity: .19; stroke-width: 9; }
.axis { stroke: var(--ink-subtle); stroke-width: 1.35; opacity: .68; }
.origin { fill: var(--ink-muted); }
.shaft { stroke: currentColor; stroke-width: 3; }
.target .shaft { stroke-dasharray: 6 5; }
.translating .target .shaft { stroke-dasharray: none; }
.translating .plane { stroke-width: 1.75; stroke-opacity: .82; }
.shifted .plane { stroke: var(--goal); fill: var(--goal); fill-opacity: .1; }
.shifted .mesh { stroke: var(--goal); }
.head { fill: currentColor; }
text {
  fill: var(--ink-muted); stroke: var(--surface); stroke-width: 4; paint-order: stroke;
  font: italic 16px Georgia, serif; text-anchor: middle; dominant-baseline: central;
}
</style>
