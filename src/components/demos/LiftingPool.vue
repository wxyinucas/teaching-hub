<script setup>
import { computed, useId } from 'vue'
import { weightBelow } from '../../lib/liftingWork.js'

const props = defineProps({
  pool: Boolean,
  byPath: Boolean,
  index: { type: Number, required: true },
  strip: { type: Object, required: true },
  front: { type: Number, required: true },
})
const emit = defineEmits(['pick'])
const uid = useId()
const unit = 80
const top = 74
const left = 98
const right = 464
const y = depth => top + unit * depth
const buckets = [
  { x: 194, start: 1, label: '甲', weight: 10 },
  { x: 365, start: 3, label: '乙', weight: 20 },
]
const stepX = (left + right) / 2
const inside = 'M98 74H464V314H281V154H98Z'
const layers = [
  { label: '上层', x: left, start: 0, end: 1 },
  { label: '下层', x: stepX, start: 1, end: 3 },
]
const lift = computed(() => 3 - props.front)
const sweepLeft = computed(() => props.front > 1 ? stepX : left)
const carried = computed(() => weightBelow(props.front))
// Tracers start at a range of depths. As the line overtakes them they
// join it. The line tallies weight; it does not depict compressed water.
const tracers = layers.flatMap(({ x, start, end }) =>
  Array.from({ length: 14 }, (_, i) => ({
    x: x + (i + 0.5) * (right - x) / 14,
    depth: start + ((i * 5 % 14) + .5) * (end - start) / 14,
  })))
const segmentY = computed(() => y(props.strip.start))
const segmentHeight = computed(() => unit * (props.strip.end - props.strip.start))
const laneActive = i => props.byPath ? i >= props.index : i === props.index
const marker = name => 'url(#' + uid + '-' + name + ')'

// Measure depth at the dot on the bucket. In the path view the bucket
// stays put until the ascending line reaches its starting depth.
function bucketY(bucket) {
  return y(props.byPath ? Math.min(bucket.start, props.front) : Math.max(0, bucket.start - lift.value))
}

function pick(event) {
  const svg = event.currentTarget
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())
  if (point.x < left || point.x > right || point.y > y(3)) return
  if (props.byPath) emit('pick', point.y < y(1) ? 0 : 1)
  else if (!props.pool) emit('pick', point.x < stepX ? 0 : 1)
  else {
    const h = (point.y - top) / unit + lift.value
    if (h >= 0 && h <= 3 && (h <= 1 || point.x >= stepX)) emit('pick', h < 1 ? 0 : 1)
  }
}
</script>

<template>
  <svg class="lift-pool" viewBox="0 0 570 350" role="img" @click="pick"
    :aria-label="'左侧深一米，右侧深三米。' + (pool
      ? byPath ? '紫线由池底上升，线下方的水随之上升。' : '上层与下层各重二十千牛，分别提升到池口。'
      : byPath ? '先提乙桶，在一米处与甲桶会合，再一同升到池口。' : '甲桶上升一米，乙桶上升三米。')">
    <defs>
      <clipPath :id="uid + '-inside'"><path :d="inside" /></clipPath>
      <linearGradient :id="uid + '-glass'">
        <stop stop-color="currentColor" stop-opacity=".18" />
        <stop offset=".28" stop-color="currentColor" stop-opacity=".03" />
        <stop offset=".9" stop-color="currentColor" stop-opacity=".08" />
        <stop offset="1" stop-color="currentColor" stop-opacity=".16" />
      </linearGradient>
      <pattern :id="uid + '-hatch'" width="9" height="9" patternUnits="userSpaceOnUse">
        <path d="M0 9 9 0" stroke="var(--ink-subtle)" opacity=".38" stroke-width="1.2"/>
      </pattern>
      <marker v-for="name in ['up','soft']" :id="uid + '-' + name" :key="name"
        viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M1 1 9 5 1 9 3 5Z" :fill="name==='up' ? 'var(--lift)' : 'var(--water)'"/>
      </marker>
    </defs>

    <!-- The rim and depth scale stay in exactly the same place for all four views. -->
    <path d="M70 74H98V154H281V314H464V74H492V84H475V325H270V165H87V84H70Z" :fill="marker('hatch')" />
    <path :d="inside" :fill="marker('glass')" color="var(--water)" opacity=".54"/>
    <path class="wall" d="M70 74H98V154H281V314H464V74H492"/>
    <g class="ruler">
      <text x="54" y="44">深度</text>
      <path d="M56 74V314" class="tick-line"/>
      <g v-for="d in [0,1,2,3]" :key="d">
        <path :d="'M50 '+y(d)+'h12'" class="tick-line" />
        <text x="39" :y="y(d)+6" text-anchor="end">{{ d }} m</text>
        <path v-if="d<3" :d="'M62 '+y(d)+'H464'" class="rule" />
      </g>
      <text x="515" y="65">池口</text>
    </g>
    <g v-if="byPath" class="gate" :clip-path="marker('inside')">
      <rect :x="left" :y="segmentY" width="366" :height="segmentHeight" fill="var(--lift)" opacity=".12"/>
      <path v-if="!pool" :d="'M98 '+segmentY+'H464M98 '+y(strip.end)+'H464'" class="dashed"/>
      <path v-if="!pool" :d="'M'+sweepLeft+' '+y(front)+'H464'" class="front"/>
    </g>
    <g v-if="!pool" data-model="buckets">
      <g v-for="(bucket,i) in buckets" :key="i" :class="['lane', { active: laneActive(i) }]">
        <line :x1="bucket.x - 56" :x2="bucket.x - 56" :y1="y(bucket.start)-2" :y2="top+3"
          class="trail" :marker-end="marker(laneActive(i) ? 'up' : 'soft')"/>
        <line v-if="byPath && laneActive(i)" :x1="bucket.x - 56" :x2="bucket.x - 56"
          :y1="y(strip.end)-2" :y2="segmentY+3" class="bright-trail" :marker-end="marker('up')"/>
        <text v-if="!byPath" :x="bucket.x+65" :y="y(bucket.start/2)+5" class="distance">{{ bucket.start }} m</text>
        <g :transform="'translate('+bucket.x+' '+y(bucket.start)+')'" class="origin">
          <path d="M-37 -43H37L30 0H-30Z" />
          <text y="-15">{{ bucket.label }}</text>
        </g>
        <g :transform="'translate('+bucket.x+' '+bucketY(bucket)+')'" data-mark="bucket">
          <path d="M-34 -36C-34 -78 34 -78 34 -36" class="handle"/>
          <path d="M-37 -43H37L30 0H-30Z" class="pail" />
          <path d="M-37 -43H37L30 0H-30Z" :fill="marker('glass')"/>
          <path d="M-35 -36Q-18 -40 0 -36T35 -36L30 0H-30Z" fill="currentColor" opacity=".25"/>
          <path d="M-39 -43H39" class="lip" />
          <text y="-13" class="pail-label">{{ bucket.weight }} N</text>
          <circle r="4.2" fill="currentColor"/>
        </g>
        <text :x="bucket.x" :y="y(bucket.start)+31" class="source-name">{{ bucket.label }}桶</text>
      </g>
    </g>
    <g v-else data-model="pool">
      <g v-if="byPath" data-mark="lift-front" :data-weight="carried">
        <text x="281" y="28" class="readout">随紫线上升的水重 {{ Number(carried.toFixed(1)) }} kN</text>
        <g :clip-path="marker('inside')">
          <!-- Only water above the moving line is still at its starting depth. -->
          <rect :x="left" :y="top" width="366" :height="front*unit" fill="var(--water)" opacity=".17"/>
          <rect :x="left" :y="y(front)" width="366" :height="unit*lift" fill="var(--surface)" opacity=".8"/>
          <path d="M98 154H464" class="dashed" />
          <g v-for="(dot,i) in tracers" :key="i">
            <circle :cx="dot.x" :cy="y(Math.min(front,dot.depth))" :r="dot.depth<front?2.7:4"
              :fill="dot.depth<front ? 'var(--water)' : 'var(--lift)'"/>
          </g>
        </g>
        <g v-for="x in [190,373]" :key="x" class="readout">
          <path v-if="x>=sweepLeft && front>0" :d="'M'+x+' '+(y(front)-3)+'v-25m-6 7 6-7 6 7'" class="bracket"/>
        </g>
        <path :d="'M'+sweepLeft+' '+y(front)+'H464'" class="front"/>
        <text x="183" y="193" class="readout">深度 {{ Number(front.toFixed(2)) }} m</text>
        <text x="183" y="220" class="pool-note">{{ front>1 ? '仅右侧加入' : front===1 ? '到达台阶' : front===0 ? '到达池口' : '两侧一起加入' }}</text>
      </g>
      <g v-else>
        <text x="281" y="28" class="pool-note">上下两层各重 20 kN</text>
        <g :clip-path="marker('inside')">
          <g :transform="'translate(0 '+(-unit*lift)+')'" data-mark="moving-water">
            <g v-for="({label,x,start,end},i) in layers" :key="label" :class="['sheet',{active:i===index}]">
              <rect :x="x" :y="y(start)" :width="right-x" :height="(end-start)*unit" fill="var(--surface)"/>
              <rect :x="x" :y="y(start)" :width="right-x" :height="(end-start)*unit" fill="currentColor" class="tint" stroke="currentColor"/>
              <g v-if="end-lift>.32" :transform="'translate('+((x+right)/2)+' '+y((Math.max(start,lift)+end)/2)+')'">
                <text y="6" class="layer-label">{{ label }}</text>
                <path v-for="offset in [-57,57]" :key="offset" :d="'M'+offset+' 9v-18m-5 6 5-6 5 6'" stroke-width="2"/>
              </g>
            </g>
          </g>
        </g>
        <g class="selected-layer">
          <path :d="'M'+layers[index].x+' '+segmentY+'H464v'+segmentHeight+'H'+layers[index].x" class="dashed"/>
          <path :d="'M495 '+y(strip.distance)+'V74'" class="bright-trail" :marker-end="marker('up')"/>
          <path :d="'M464 '+y(strip.distance)+'h31'" class="rule"/>
          <text x="534" :y="y(strip.distance/2)+6">{{ strip.distance }} m</text>
        </g>
        <path v-for="x in [188,373]" :key="x" :d="'M'+x+' 66V45m-6 7 6-7 6 7'" class="outflow"/>
      </g>
    </g>
    <g v-if="byPath" class="gate" data-mark="path">
      <path :d="'M484 '+segmentY+'h10v'+segmentHeight+'h-10'" class="bracket" />
      <text x="528" :y="segmentY+segmentHeight/2+6">{{ strip.distance }} m</text>
    </g>
  </svg>
</template>

<style scoped>
.lift-pool { display: block; width: 100%; user-select: none; cursor: pointer; }
text { text-anchor: middle; font-size: 17px; fill: currentColor; }
.ruler, .pool-note { color: var(--ink-muted); }
.ruler text { font-size: 15px; }
.ruler text[text-anchor="end"] { text-anchor: end; }
path { stroke-linejoin: round; stroke-linecap: round; }
.wall, .handle, .tick-line, .rule, .bracket, .dashed, .origin path, .sheet path, .outflow {
  fill: none; stroke: currentColor; stroke-width: 1.5;
}
.wall { color: var(--ink-muted); stroke-width: 2.6; }
.rule { stroke-dasharray: 4 6; opacity: .5; }
.lane, .sheet, .outflow { color: var(--water); }
.lane.active, .gate, .selected-layer, .sheet.active { color: var(--lift); }
.trail, .bright-trail { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-dasharray: 4 6; }
.bright-trail { stroke-width: 3.5; stroke-dasharray: none; }
.origin { opacity: .65; }
.origin path { stroke-dasharray: 4 5; }
.pail { stroke: currentColor; stroke-width: 2; fill: var(--surface); }
.pail-label, .layer-label, .source-name, .distance, .gate text, .selected-layer text { font-weight: 650; }
.lip { stroke: currentColor; stroke-width: 4; }
.sheet .tint { opacity: .1; }
.sheet.active .tint { opacity: .34; }
.readout { color: var(--lift); font-weight: 650; }
.front { fill: none; stroke: var(--lift); stroke-width: 4; }
.layer-label { fill: var(--ink); }
.dashed { stroke-dasharray: 8 6; stroke-width: 2.8; }
.bracket, .outflow { stroke-width: 2.2; }
</style>
