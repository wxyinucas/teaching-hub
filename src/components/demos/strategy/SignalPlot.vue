<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  kind: { type: String, required: true },
  rows: { type: Array, required: true },
  cursor: { type: Number, required: true },
  lookback: { type: Number, default: 0 },
  compact: Boolean,
  comparisonScale: Array,
  extremes: Boolean,
  dates: Boolean,
  candles: Boolean,
  fixed: Boolean,
  simulated: { type: Number, default: null },
})
const emit = defineEmits(['preview', 'pick'])
const canvas = ref()
const width = ref(720)
const height = ref(260)
let observer
onMounted(() => {
  if (!window.ResizeObserver) return
  observer = new ResizeObserver(([entry]) => {
    width.value = Math.max(230, Math.round(entry.contentRect.width))
    height.value = Math.max(80, Math.round(entry.contentRect.height))
  })
  observer.observe(canvas.value)
})
onBeforeUnmount(() => observer?.disconnect())

const market = computed(() => props.kind === 'market')
const selected = computed(() => props.rows[props.cursor])
const left = 12
const right = computed(() => width.value - 61)
const pitch = computed(() => (right.value - left) / props.rows.length)
const x = i => left + pitch.value * (i + .5)
const bottom = computed(() => height.value - (props.dates ? 27 : 7))
const base = computed(() => market.value ? bottom.value * .75 : bottom.value)
const volumePeak = computed(() => Math.max(...props.rows.map(d => d.volume)))
const volumeHeight = row => row.volume / volumePeak.value * (bottom.value - base.value - 6)
const body = computed(() => Math.max(1, Math.min(28, pitch.value * .63)))
const tickCount = computed(() => props.compact ? 3 : Math.max(2, Math.min(8, Math.floor(base.value / 42))))
const start = computed(() => Math.max(0, props.cursor - props.lookback))

// A fixed channel is one day's reference interval. In rolling mode each day has its own interval.
const data = computed(() => props.rows.map((bar, i) => {
  const record = props.fixed ? selected.value.channel : bar[props.kind]
  const inWindow = i >= start.value && i <= props.cursor
  return {
    ...bar,
    ...record,
    upper: props.fixed && !inWindow ? null : record?.upper,
    lower: props.fixed && !inWindow ? null : record?.lower,
    signal: props.fixed && i !== props.cursor ? 'hold' : record?.signal,
  }
}))
const scale = computed(() => {
  const prices = data.value.flatMap(row => [
    row.close, row.fast, row.slow, row.upper, row.lower,
    (market.value && props.candles || props.extremes) ? row.high : null,
    (market.value && props.candles || props.extremes) ? row.low : null,
  ]).filter(Number.isFinite)
  if (props.simulated != null) prices.push(props.simulated)
  const [low, high] = props.comparisonScale ?? [Math.min(...prices), Math.max(...prices)]
  const gap = Math.max(1, high - low)
  const min = (low + high - gap) / 2
  const max = min + gap
  const pad = (base.value - 25) / gap
  return { min, max, pad }
})
const y = v => 12 + (scale.value.max - v) * scale.value.pad
const yTicks = computed(() => {
  const { min, max } = scale.value
  const ideal = (max - min) / tickCount.value
  const magnitude = 10 ** Math.floor(Math.log10(ideal))
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map(k => k * magnitude)
    .reduce((best, v) => Math.abs(v - ideal) < Math.abs(best - ideal) ? v : best)
  const ticks = []
  for (let v = Math.ceil(min / step) * step; v <= max; v += step) ticks.push(Number(v.toFixed(2)))
  return ticks
})
const dateTicks = computed(() => {
  const n = props.rows.length
  const count = Math.min(n, Math.max(2, Math.floor(right.value / 83)))
  return Array.from({ length: count }, (_, i) => count === 1 ? 0 : Math.round(i * (n - 1) / (count - 1)))
})
function line(key, stepped = false) {
  const points = []
  data.value.forEach((row, i) => {
    if (row[key] == null) return
    if (points.length && stepped) {
      points.push([x(i - .5), points.at(-1)[1]], [x(i - .5), y(row[key])])
    }
    points.push([x(i), y(row[key])])
  })
  return points
}
const channel = computed(() => props.kind === 'channel')
const upper = computed(() => line('upper', channel.value))
const lower = computed(() => line('lower', channel.value))
const band = computed(() => upper.value.concat(lower.value.slice().reverse()))
const marks = computed(() => data.value.flatMap((r, i) => {
  if (!r.signal || r.signal === 'hold' || market.value) return []
  const offset = r.signal === 'buy' ? 1 : -1
  return [{ i, cx: x(i), cy: y(r.close) + offset * 9, side: r.signal, offset }]
}))
function indexAt(event) {
  const px = event.clientX - canvas.value.getBoundingClientRect().left
  return Math.min(props.rows.length - 1, Math.max(0, Math.floor((px - left) / pitch.value)))
}
function preview(event) {
  if (event.pointerType === 'mouse') emit('preview', indexAt(event))
}
</script>

<template>
  <div ref="canvas" class="chart" @pointermove="preview" @pointerleave="emit('preview', null)"
    @click="emit('pick', indexAt($event))">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img"
      :aria-label="`${selected.date} 收盘 ${selected.close} 美元，${rows.length} 个交易日${market ? '行情与成交量' : '价格与指标'}`">
      <g v-for="tick in yTicks" :key="tick">
        <line :x1="left" :x2="right" :y1="y(tick)" :y2="y(tick)" class="grid" />
        <text :x="right + 9" :y="y(tick) + 4">{{ tick }}</text>
      </g>
      <rect v-if="!market && cursor > start" class="reference" :x="x(start - .5)" y="2"
        :width="pitch * (cursor - start)" :height="base - 2" />
      <g v-if="market">
        <line :x1="left" :x2="right" :y1="base" :y2="base" class="grid" />
        <text :x="right + 8" :y="base + 16">成交量</text>
        <g v-for="(row, i) in rows" :key="row.date" :class="row.close >= row.open ? 'up' : 'down'">
          <rect :x="x(i) - body / 2" :width="body" :y="bottom - volumeHeight(row)"
            :height="volumeHeight(row)" opacity=".5" fill="currentColor" />
          <template v-if="candles">
            <line :x1="x(i)" :x2="x(i)" :y1="y(row.high)" :y2="y(row.low)" stroke="currentColor" stroke-width="1.4" />
            <rect :x="x(i) - body / 2" :width="body" :y="y(Math.max(row.open, row.close))"
              :height="Math.max(1.6, Math.abs(y(row.open)-y(row.close)))" fill="currentColor" />
          </template>
        </g>
      </g>
      <g v-if="extremes">
        <line v-for="(r,i) in rows" :key="i" class="wick" :x1="x(i)" :x2="x(i)" :y1="y(r.high)" :y2="y(r.low)" />
      </g>
      <g v-if="kind === 'mean' || channel">
        <polygon :points="band.join(' ')" class="band" />
        <polyline :points="upper.join(' ')" class="bound" />
        <polyline :points="lower.join(' ')" class="bound" />
        <polyline v-if="!channel" :points="line('average').join(' ')" class="average" />
      </g>
      <polyline v-if="!market || !candles" :points="line('close').join(' ')" class="price" :class="{ faint: kind === 'sma' }" />
      <g v-if="kind === 'sma'">
        <polyline :points="line('fast').join(' ')" class="fast" />
        <polyline :points="line('slow').join(' ')" class="slow" />
      </g>
      <g v-if="!compact && rows.length <= 22 && !(market && candles)">
        <circle v-for="(row,i) in rows" :key="i" :cx="x(i)" :cy="y(row.close)" r="2.6" fill="var(--ink)" />
      </g>
      <line :x1="x(cursor)" :x2="x(cursor)" y1="0" :y2="bottom" class="cursor" />
      <path v-for="m in marks" :key="m.i" :class="m.side === 'buy' ? 'up' : 'down'"
        :transform="`translate(${m.cx} ${m.cy}) scale(${pitch < 9 ? .65 : 1} ${m.offset * (pitch < 9 ? .65 : 1)})`"
        d="M0 -3.5 L5 4.5 H-5 Z" fill="currentColor" />
      <circle :cx="x(cursor)" :cy="y(selected.close)" r="4.5" class="point" />
      <g v-if="simulated != null">
        <line :x1="left" :x2="right" :y1="y(simulated)" :y2="y(simulated)" class="simulation" />
        <circle :cx="x(cursor)" :cy="y(simulated)" r="5.5" fill="var(--gold)" />
      </g>
      <g v-if="dates">
        <text v-for="i in dateTicks" :key="i" :x="x(i)" :y="height - 6"
          :text-anchor="i === 0 ? 'start' : 'middle'">{{ rows[i].date.slice(5) }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.chart { position: relative; min-height: 0; cursor: crosshair; touch-action: pan-y; user-select: none; }
svg { position: absolute; inset: 0; width: 100%; height: 100%; }
text { font: 12px system-ui, sans-serif; font-variant-numeric: tabular-nums; fill: var(--ink-muted); }
.wick { stroke: var(--ink-subtle); stroke-width: 2.5; opacity: .6; }
.grid { stroke: var(--border); stroke-dasharray: 3 4; }
.cursor { stroke: var(--accent); stroke-dasharray: 4 3; stroke-width: 1.3; }
.point { stroke: var(--surface); stroke-width: 2; fill: var(--accent-solid); }
.reference { fill: var(--accent); opacity: .065; }
.band { fill: var(--accent); opacity: .095; }
polyline { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.bound { stroke: var(--accent); stroke-width: 1.75; }
.price { stroke: var(--ink); stroke-width: 2.2; }
.price.faint { stroke: var(--ink-muted); stroke-width: 1.4; opacity: .6; }
.fast { stroke: var(--accent); stroke-width: 2.4; }
.slow, .average, .simulation { stroke: var(--gold); }
.average, .simulation { stroke-dasharray: 5 4; stroke-width: 1.7; }
.up { color: var(--rise); }
.down { color: var(--fall); }
</style>
