<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { fullTurn, heightAt, projectionOf } from '../../lib/revolution.js'

const props = defineProps({
  sweep: { type: Object, required: true },
  view: { type: String, required: true },
})
const plot = ref(null)
const width = ref(360), height = ref(190)
let observer
onMounted(() => {
  if (!window.ResizeObserver) return
  observer = new ResizeObserver(([{ contentRect }]) => {
    if (!contentRect.width || !contentRect.height) return
    width.value = contentRect.width
    height.value = contentRect.height
  })
  observer.observe(plot.value)
})
onBeforeUnmount(() => observer?.disconnect())

const drawing = computed(() => {
  const { axis, angle } = props.sweep
  const projection = projectionOf(props.sweep, props.view)
  const { radius, labels, cut } = projection
  const alongX = axis === 'x'
  const section = props.view === 'section'
  const { PI } = Math
  const bounds = radius ? [-radius, radius, -radius, radius]
    : alongX ? [0, PI, -2, 2] : [-PI, PI, 0, 2]
  const [x0, x1, y0, y1] = bounds
  const k = Math.max(1, Math.min((width.value - 66) / (x1 - x0), (height.value - 44) / (y1 - y0)))
  // With y up, a camera looking down from +y sees +x to the right and +z below.
  const down = labels[1] === 'z' ? 1 : -1
  const X = x => width.value / 2 + (x - (x0 + x1) / 2) * k
  const Y = y => height.value / 2 + down * (y - (y0 + y1) / 2) * k
  const at = ([x, y]) => X(x) + ',' + Y(y)
  const path = points => 'M' + points.map(at).join('L')
  const xEnd = X(x1) + 12, yEnd = Y(y1) + down * 10
  const axes = {
    h: 'M' + (X(x0) - 10) + ' ' + Y(0) + 'H' + xEnd + 'm-5 -3 5 3-5 3',
    v: 'M' + X(0) + ' ' + (Y(y0) - down * 10) + 'V' + yEnd +
      (down > 0 ? 'm-3 -5 3 5 3-5' : 'm-3 5 3-5 3 5'),
    horizontalLabel: [xEnd + 11, Y(0) + 1], verticalLabel: [X(0) + 12, yEnd + 1],
  }

  if (radius) {
    // The positive radial direction is up on zy and right on xz.
    const start = alongX ? -Math.PI / 2 : 0
    const end = start + angle
    const point = (r, a) => [X(0) + r * k * Math.cos(a), Y(0) + r * k * Math.sin(a)]
    const arc = (r, reverse = false) => {
      if (!r || !angle) return ''
      const turn = reverse ? 0 : 1
      const seg = 'A' + r*k + ' ' + r*k + ' 0 0 ' + turn + ' '
      return seg + point(r, (start + end) / 2) + seg + point(r, reverse ? start : end)
    }
    const sector = (inner, outer) => {
      if (angle === fullTurn) {
        const rim = 'M' + point(outer, start) + arc(outer) + 'Z'
        return inner ? rim + 'M' + point(inner, end) + arc(inner, true) + 'Z' : rim
      }
      return 'M' + point(outer, start) + arc(outer) + 'L' + point(inner, end) + arc(inner, true) + 'Z'
    }
    return {
      labels, axes, axial: true, area: section ? '' : sector(0, radius),
      slice: section ? sector(cut.inner, cut.outer) : '',
      filled: section,
      segment: 'M' + point(cut.inner, end) + 'L' + point(cut.outer, end),
    }
  }

  const front = props.view === 'front'
  const profile = front ? Array.from({ length: 97 }, (_, i) => {
    const x = PI * i / 96
    return [x, heightAt(x)]
  }) : []
  return {
    labels, axes, area: path(projection.outline) + 'Z',
    original: front ? path(profile) + 'Z' : '',
    slice: front ? '' : path(projection.line),
    segment: front ? path(projection.initial) : '',
    ticks: front ? [
      { x: X(PI), y: Y(0) + 14, text: 'π' },
      { x: X(0) - 12, y: Y(2) - (alongX ? 0 : 10), text: '2' },
    ] : [],
  }
})
</script>

<template>
  <svg ref="plot" role="img" :aria-label="view === 'section' ? '垂直于旋转轴的截面' : '旋转体在 ' + drawing.labels + ' 平面上的投影'">
    <path v-if="drawing.area" class="area" :class="{ axial: drawing.axial }" :d="drawing.area" />
    <path v-if="drawing.original" class="original" :d="drawing.original" />
    <g class="axes">
      <path :d="drawing.axes.h" />
      <path :d="drawing.axes.v" />
    </g>
    <path v-if="drawing.slice" class="slice" :class="{ filled: drawing.filled }" :d="drawing.slice" fill-rule="evenodd" />
    <path v-if="drawing.segment" class="segment" :d="drawing.segment" />
    <g class="labels">
      <text :x="drawing.axes.horizontalLabel[0]" :y="drawing.axes.horizontalLabel[1]">{{ drawing.labels[0] }}</text>
      <text :x="drawing.axes.verticalLabel[0]" :y="drawing.axes.verticalLabel[1]">{{ drawing.labels[1] }}</text>
      <text v-for="tick in drawing.ticks" :key="tick.text" :x="tick.x" :y="tick.y">{{ tick.text }}</text>
    </g>
  </svg>
</template>

<style scoped>
svg { display: block; width: 100%; height: 100%; }
path { stroke-linejoin: round; stroke-linecap: round; fill: none; }
.area { fill: var(--accent); fill-opacity: .09; stroke: var(--accent); stroke-opacity: .72; stroke-width: 1.5; }
.area.axial { fill-opacity: .16; }
.original { fill: var(--accent); fill-opacity: .13; stroke: var(--accent); stroke-width: 2; }
.axes { stroke: var(--ink-muted); stroke-opacity: .72; stroke-width: 1.1; }
.slice { stroke: var(--section-color); stroke-width: 2; stroke-dasharray: 4 4; }
.filled { fill: var(--section-color); fill-opacity: .23; stroke-dasharray: none; }
.segment { stroke: var(--section-color); stroke-width: 4; }
.labels { font: italic 15px KaTeX_Main, Georgia, serif; fill: var(--ink); text-anchor: middle; dominant-baseline: central; }
</style>
