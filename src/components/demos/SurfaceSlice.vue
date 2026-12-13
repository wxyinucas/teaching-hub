<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { limit, saddle } from '../../lib/partialDerivatives.js'
import { createSurfaceScene } from '../../lib/surfaceScene.js'

const props = defineProps({ section: { type: Object, required: true } })
const canvas = ref(null)
const project = shallowRef(null)
let scene
const aligned = ref(false)
function setView(faceCut) {
  aligned.value = faceCut
  scene?.setView(faceCut ? props.section.axis : null)
}

onMounted(() => {
  if (!window.ResizeObserver) return
  scene = createSurfaceScene(canvas.value, saddle, limit, (fn) => { project.value = fn })
})
onBeforeUnmount(() => scene?.dispose())
watch(() => props.section.axis, () => {
  if (aligned.value) setView(true)
})
defineExpose({ reset: () => setView(false) })

const marks = computed(() => {
  const { lift, curve, tangent, u, z } = props.section
  const pixel = (...xyz) => project.value(...xyz).slice(0, 2)
  const toScreen = points => points.map(pair => pixel(...lift(...pair)).join(',')).join(' ')
  const plane = toScreen([[-limit, -limit], [limit, -limit], [limit, limit], [-limit, limit]])
  const axes = ['x', 'y', 'z'].map((name, i) => {
    const tip = d => pixel(...[0, 1, 2].map(j => j === i ? d : 0))
    const end = aligned.value ? 2.14 : 2.48
    return { name, from: tip(-end), to: tip(end), label: tip(end + 0.18) }
  })
  const point = pixel(...lift(u, z))
  const nearAxis = axes.some(({ label }) => Math.hypot(label[0] - point[0], label[1] - (point[1] - 19)) < 21)
  return {
    axes, plane, curve: toScreen(curve), tangent: toScreen(tangent),
    point, labelY: point[1] + (nearAxis || point[1] < 32 ? 20 : -19),
  }
})
</script>

<template>
  <div class="space-plot">
    <canvas
      ref="canvas"
      :class="{ aligned }"
      role="img"
      aria-label="马鞍面和竖直截面，可拖动旋转、滚轮缩放"
      @pointerdown="aligned = false"
      @wheel.passive="aligned = false"
    ></canvas>
    <svg v-if="project" aria-hidden="true">
      <polygon :points="marks.plane" class="cut-plane" />
      <g v-for="axis in marks.axes" :key="axis.name">
        <template v-if="!aligned || axis.name !== section.fixedAxis">
          <line class="space-axis" :x1="axis.from[0]" :y1="axis.from[1]" :x2="axis.to[0]" :y2="axis.to[1]" />
          <text :x="axis.label[0]" :y="axis.label[1]">{{ axis.name }}</text>
        </template>
      </g>
      <polyline class="halo" :points="marks.curve" />
      <polyline class="cut-line" :points="marks.curve" />
      <polyline class="halo" :points="marks.tangent" />
      <polyline class="tangent" :points="marks.tangent" />
      <circle :cx="marks.point[0]" :cy="marks.point[1]" r="5.5" />
      <text :x="marks.point[0]" :y="marks.labelY">P</text>
    </svg>
    <div class="view-tools">
      <button type="button" :aria-pressed="aligned" @click="setView(true)">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M7 3H3v4m10-4h4v4M3 13v4h4m6 0h4v-4" />
          <circle cx="10" cy="10" r="3.4" />
        </svg>
        正对截面
      </button>
      <button type="button" @click="setView(false)">重置视角</button>
    </div>
  </div>
</template>

<style scoped>
.space-plot { position: relative; height: 100%; min-height: 0; }
canvas, .space-plot > svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
canvas { cursor: grab; touch-action: none; transition: opacity .32s ease; }
canvas:active { cursor: grabbing; }
canvas.aligned { opacity: .31; }
@media (prefers-reduced-motion: reduce) {
  canvas { transition: none; }
}
.space-plot > svg { pointer-events: none; }
.space-axis { stroke: var(--ink-muted); stroke-width: 1.1; stroke-dasharray: 4 4; opacity: .75; }
.cut-plane { fill: var(--plane); fill-opacity: .13; stroke: var(--plane); stroke-width: 1.35; }
polyline { fill: none; stroke-linejoin: round; stroke-linecap: round; }
.halo { stroke: var(--surface); stroke-width: 5.6; opacity: .9; }
.cut-line { stroke: var(--section-line); stroke-width: 3.6; }
.tangent { stroke: var(--tangent); stroke-width: 2.8; }
.space-plot > svg circle { fill: var(--ink); stroke: var(--surface); stroke-width: 2.4; }
text { font: italic 18px KaTeX_Main, Georgia, serif; fill: var(--ink); text-anchor: middle; dominant-baseline: central; stroke: var(--surface); stroke-width: 4px; paint-order: stroke; }
.view-tools { position: absolute; top: calc(100% + 2px); left: 0; display: flex; gap: 6px; }
.view-tools button { display: flex; align-items: center; gap: 5px; padding: 6px 9px; background: var(--surface); border: 1px solid var(--border); border-radius: 5px; font-size: 12px; color: var(--ink-muted); }
.view-tools button:hover, .view-tools button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
.view-tools svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; }
</style>
