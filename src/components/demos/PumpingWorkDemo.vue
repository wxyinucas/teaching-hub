<script setup>
import { computed, onBeforeUnmount, onDeactivated, ref, useId } from 'vue'
import MathFormula from '../MathFormula.vue'

const id = useId()
const depth = ref(0.3)
const height = computed(() => 1 - depth.value)
const intensity = computed(() => depth.value * height.value)
const playing = ref(false)
let frame

function pause() {
  if (frame != null) window.cancelAnimationFrame(frame)
  frame = undefined
  playing.value = false
}

function setDepth(h) {
  pause()
  depth.value = h
}

function play() {
  if (playing.value) return pause()
  if (depth.value === 1) depth.value = 0
  if (!window.requestAnimationFrame || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return setDepth(1)
  }
  const start = depth.value
  const t0 = window.performance.now()
  playing.value = true
  // Sweep the independent variable h, not the running time of a particular pump.
  function tick(time) {
    const h = start + Math.max(0, time - t0) / 12000
    depth.value = Math.min(1, Math.floor(h * 100) / 100)
    if (h < 1) frame = window.requestAnimationFrame(tick)
    else pause()
  }
  frame = window.requestAnimationFrame(tick)
}

onDeactivated(pause)
onBeforeUnmount(pause)

// Orthographic view of y = x² + z². A horizontal section projects to an ellipse.
// Its visible outline meets the bowl where z = tilt / (2 * scaleY).
const cx = 219
const rimY = 53
const scaleY = 194
const bottom = rimY + scaleY
const scaleX = 159
const tilt = 32
const tangentZ = tilt / (2 * scaleY)
const baseY = bottom + scaleY * tangentZ ** 2

function section(y) {
  const cy = bottom - scaleY * y
  const rx = scaleX * Math.sqrt(y)
  const ry = tilt * Math.sqrt(y)
  const half = scaleX * Math.sqrt(Math.max(0, y - tangentZ ** 2))
  return { cy, rx, ry, half, edgeY: cy + tilt * tangentZ }
}

// Project a slice between two levels. The two side arcs are parabolas,
// joined by the back of the upper ellipse and the front of the lower one.
function slice(top, below) {
  const controlY = baseY - scaleY * top.half * below.half / scaleX ** 2
  const mid = (top.half + below.half) / 2
  const lowerEdge = below.half
    ? 'A ' + [below.rx, below.ry, 0, 0, 0, cx + below.half, below.edgeY].join(' ')
    : ''
  return [
    'M', cx - top.half, top.edgeY,
    'Q', cx - mid, controlY, cx - below.half, below.half ? below.edgeY : baseY,
    lowerEdge,
    'Q', cx + mid, controlY, cx + top.half, top.edgeY,
    'A', top.rx, top.ry, 0, 1, 0, cx - top.half, top.edgeY, 'Z',
  ].join(' ')
}

const rim = section(1)
const base = section(0)
const glass = slice(rim, base)
const surface = computed(() => section(height.value))
const water = computed(() => slice(surface.value, base))
// Exaggerate dh for projection, shrinking the last slice so it stays inside the bowl.
const lower = computed(() => section(Math.max(0, height.value - 0.055)))
const layer = computed(() => slice(surface.value, lower.value))
const small = computed(() => surface.value.rx < 79)
const bracketX = computed(() => Math.min(394, cx + surface.value.rx + 44))
const plotX = h => 56 + 372 * h
const plotY = value => 248 - 752 * value
const pointX = computed(() => plotX(depth.value))
const pointY = computed(() => plotY(intensity.value))
const referenceLevels = [
  { h: 0, label: '满水' },
  { h: 0.5, label: '半高' },
  { h: 1, label: '抽空' },
]
</script>

<template>
  <section class="pumping-work-demo">
    <header class="pump-heading">
      <div>
        <span>2023 年选择题 5</span>
        <h1>抽水做功</h1>
      </div>
      <p>将 <MathFormula tex="y=x^2\ (0\le x\le 1)" /> 绕 <MathFormula tex="y" /> 轴旋转，把水从底部抽到容器口。</p>
    </header>

    <div class="pump-controls">
      <label :for="id + '-depth'">提升距离 <MathFormula tex="h" /> <output>{{ depth.toFixed(2) }}</output></label>
      <div class="pump-track">
        <input
          :id="id + '-depth'"
          data-action="pump-depth"
          type="range" min="0" max="1" step="0.01" :value="depth"
          :aria-valuetext="'提升距离 ' + depth.toFixed(2) + '，水位高度 ' + height.toFixed(2)"
          @input="setDepth($event.target.valueAsNumber)"
        >
        <div class="pump-levels">
          <button v-for="level in referenceLevels" :key="level.h" type="button" :data-depth="level.h"
            :class="{ active: depth === level.h }" @click="setDepth(level.h)">
            {{ level.label }} {{ level.h }}
          </button>
        </div>
      </div>
      <button type="button" class="pump-play" data-action="pump-play" @click="play">
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path v-if="playing" d="M3 2h4v12H3zM10 2h4v12h-4z" />
          <path v-else d="M3 1 15 8 3 15Z" />
        </svg>
        {{ playing ? '暂停' : depth === 1 ? '重新演示' : '演示抽水' }}
      </button>
    </div>

    <div class="pump-plots">
      <figure>
        <figcaption>
          <span>水面高度</span>
          <strong><MathFormula tex="y=1-h=" /> <span data-pump-value="height">{{ height.toFixed(2) }}</span></strong>
        </figcaption>
        <svg class="pump-tank" viewBox="0 0 520 324" role="img" :aria-labelledby="id + '-tank'">
          <title :id="id + '-tank'">旋转抛物面容器，管道从底部通向容器口。{{ depth === 1 ? '水已抽空。' : '高亮水面最上层的体积微元。' }}</title>
          <defs>
            <linearGradient :id="id + '-glass'">
              <stop offset="0" stop-color="currentColor" stop-opacity=".13"/>
              <stop offset=".23" stop-color="currentColor" stop-opacity=".02"/>
              <stop offset=".68" stop-color="currentColor" stop-opacity=".04"/>
              <stop offset="1" stop-color="currentColor" stop-opacity=".16"/>
            </linearGradient>
            <linearGradient :id="id + '-water'" x2="0" y2="1">
              <stop stop-color="#ae91ff" stop-opacity=".35" />
              <stop offset="1" stop-color="#9170ee" stop-opacity=".64" />
            </linearGradient>
            <linearGradient :id="id + '-disc'" x2=".8" y2="1">
              <stop stop-color="#9270f4"/>
              <stop offset="1" stop-color="#6841cb"/>
            </linearGradient>
            <path :id="id + '-pipe'" d="M219 249V272Q219 284 231 284H425Q441 284 441 268V69Q441 53 457 53H494"/>
          </defs>

          <!-- The pump inlet remains at the bottom as the free surface falls. -->
          <g class="pump-pipe">
            <use :href="'#' + id + '-pipe'" stroke-width="13"/>
            <use :href="'#' + id + '-pipe'" stroke="var(--surface-muted)" stroke-width="9"/>
            <use v-if="depth < 1" :href="'#' + id + '-pipe'" stroke="var(--accent)" stroke-width="4"
              stroke-dasharray="12 9" :class="{ flowing: playing }"/>
            <path d="M493 45v16M205 249h28" stroke-width="4"/>
            <circle cx="441" cy="218" r="19" stroke-width="2" fill="var(--surface)"/>
            <path d="M433 224 441 209 449 224Z" stroke-width="2" stroke="var(--accent)" fill="var(--accent-soft)"/>
          </g>
          <g class="tank-label">
            <text x="467" y="32">出水口</text>
            <text x="477" y="224">泵</text>
            <path d="M204 251H175L152 274H126" class="leader" />
            <text x="92" y="280">进水口</text>
          </g>

          <path :d="glass" :fill="'url(#' + id + '-glass)'" class="glass-edge"/>
          <ellipse :cx="cx" :cy="rimY" :rx="rim.rx" :ry="rim.ry" class="glass-edge" fill="none"/>
          <path :d="'M' + cx + ' ' + rimY + 'V' + bottom" class="guide"/>
          <g v-if="depth < 1">
            <path :d="water" :fill="'url(#' + id + '-water)'" />
            <g data-pump-mark="layer">
              <path :d="layer" fill="#5330b0"/>
              <ellipse :cx="cx" :cy="surface.cy" :rx="surface.rx" :ry="surface.ry"
                :fill="'url(#' + id + '-disc)'" stroke="#bca6ff" stroke-width="1.3"/>
            </g>
          </g>
          <path :d="glass" fill="none" class="glass-edge" opacity=".62" />
          <g class="dimension">
            <path :d="'M34 ' + rimY + 'H60M34 ' + surface.cy + 'H' + (cx - surface.rx)" class="guide"/>
            <path :d="'M26 ' + rimY + 'H42M34 ' + rimY + 'V' + surface.cy + 'M26 ' + surface.cy + 'H42'" />
            <text x="15" :y="(rimY + surface.cy) / 2 + 6">h</text>
          </g>
          <g v-if="depth < 1" class="dimension">
            <line :x1="cx" :x2="cx + surface.rx" :y1="surface.cy" :y2="surface.cy" stroke="white" />
            <circle :cx="cx" :cy="surface.cy" r="2.8" fill="white" stroke="none"/>
            <text :x="cx + surface.rx / 2" :y="surface.cy - (small ? surface.ry + 6 : 4)"
              :class="{ 'on-disc': !small }">r</text>
            <text v-if="!small" :x="cx - surface.rx * 0.51" :y="surface.cy + 6" class="on-disc">dV</text>
            <g v-else>
              <path :d="'M128 ' + (surface.cy - 22) + 'H145L' + (cx - surface.rx * .55) + ' ' + surface.cy" class="leader"/>
              <text x="110" :y="surface.cy - 17">dV</text>
            </g>
            <line v-for="(edge, index) in [surface, lower]" :key="index" class="guide"
              :x1="cx + edge.rx" :x2="bracketX" :y1="edge.cy" :y2="edge.cy" />
            <g :transform="'translate(' + bracketX + ',0)'">
              <path :d="'M-6 ' + surface.cy + 'H6M0 ' + surface.cy + 'V' + lower.cy + 'M-6 ' + lower.cy + 'H6'"/>
              <text x="22" :y="(surface.cy + lower.cy) / 2 + 6">dh</text>
            </g>
          </g>
          <text v-else :x="cx" y="144" class="tank-label empty">水已抽空</text>
          <text x="260" y="317" class="tank-note">薄层厚度放大示意</text>
        </svg>
        <div class="pump-formula">
          <MathFormula tex="r=\sqrt y=\sqrt{1-h}" />
          <MathFormula tex="dV=\pi(1-h)\,dh" />
        </div>
      </figure>

      <figure>
        <figcaption>
          <span>同样下降 <MathFormula tex="dh" />，哪一层最费功？</span>
          <strong><MathFormula tex="h(1-h)=" /> <span data-pump-value="intensity">{{ intensity.toFixed(4) }}</span></strong>
        </figcaption>
        <svg viewBox="0 0 476 297" role="img" :aria-labelledby="id + '-plot'">
          <title :id="id + '-plot'">省略常数 ρgπ 后，单位下降高度所需的功为 h(1−h)，在 h 等于二分之一处最大。</title>
          <g class="plot-axis">
            <path d="M56 35V248H454M51 42L56 35 61 42M447 243L454 248 447 253"/>
            <text x="56" y="22" class="math-label">h(1−h)</text>
            <text x="465" y="254" class="math-label">h</text>
            <g v-for="v in [0.125, 0.25]" :key="v">
              <line x1="56" x2="428" :y1="plotY(v)" :y2="plotY(v)" class="grid-line"/>
              <text x="47" :y="plotY(v) + 5" text-anchor="end">{{ v }}</text>
            </g>
            <g v-for="h in [0, 0.25, 0.5, 0.75, 1]" :key="h">
              <line :x1="plotX(h)" :x2="plotX(h)" y1="248" y2="253"/>
              <text :x="plotX(h)" y="275">{{ h }}</text>
            </g>
          </g>
          <path d="M242 60V248" class="guide" />
          <!-- The quadratic Bézier has linear horizontal parameter h. -->
          <path d="M56 248Q242 -128 428 248" class="work-curve" />
          <circle cx="242" cy="60" r="4" class="peak"/>
          <g class="active-point">
            <path :d="'M56 ' + pointY + 'H' + pointX + 'V248'" class="project"/>
            <circle :cx="pointX" :cy="pointY" r="14" fill="currentColor" opacity=".16"/>
            <circle :cx="pointX" :cy="pointY" r="7" fill="currentColor" stroke="var(--surface)" stroke-width="2.5" data-pump-mark="point"/>
          </g>
        </svg>
        <div class="pump-formula">
          <MathFormula tex="dW=\rho g h\,dV" />
          <MathFormula tex="\dfrac{dW}{dh}=\rho g\pi\, h(1-h)" />
        </div>
      </figure>
    </div>
    <p class="pump-summary">
      <strong>抽出相同体积</strong>，水位越低，提升距离越大。
      <strong>水位下降相同的微小高度</strong>，还要看水层有多重。
    </p>
  </section>
</template>

<style scoped>
.pump-heading, .pump-heading > div, .pump-controls, figcaption, .pump-formula {
  display: flex;
  align-items: center;
}
.pump-heading { justify-content: space-between; gap: 8px 24px; flex-wrap: wrap; }
.pump-heading > div { gap: 15px; }
.pump-heading h1 { font-size: 26px; line-height: 1.25; margin: 0; letter-spacing: .02em; }
.pump-heading span { color: var(--accent); font-weight: 650; font-size: 14px; }
.pump-heading p { color: var(--ink-muted); margin: 0; font-size: 15px; line-height: 1.65; }
.pump-controls {
  margin: 18px 0 22px;
  border-block: 1px solid var(--accent-border);
  background: var(--accent-soft);
  padding: 10px 20px;
  gap: 32px;
}
.pump-controls label { font-size: 16px; font-weight: 600; white-space: nowrap; }
output, figcaption strong { font-variant-numeric: tabular-nums; color: var(--accent-text); }
output { display: inline-block; margin-left: 10px; font-size: 23px; vertical-align: middle; }
.pump-track { flex: 1; min-width: 0; }
.pump-track input { display: block; width: 100%; height: 23px; margin: 0; accent-color: var(--accent); cursor: pointer; }
.pump-levels { display: grid; grid-template-columns: 1fr 1fr 1fr; }
.pump-levels button { padding: 1px 0; border: 0; background: none; font: inherit; font-size: 13px; color: var(--ink-muted); justify-self: center; }
.pump-levels button:first-child { justify-self: start; }
.pump-levels button:last-child { justify-self: end; }
.pump-levels button:hover, .pump-levels button.active { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
.pump-play {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  width: 114px; min-height: 39px; padding: 9px; border-radius: 5px;
  background: var(--accent-solid); color: var(--on-accent); border: 1px solid var(--accent-border);
  font-weight: 600; font-size: 14px;
}
.pump-play:hover { background: var(--accent-solid-strong); }
.pump-play svg { fill: currentColor; }
.pump-plots { display: grid; grid-template-columns: 1.09fr 1fr; }
figure { margin: 0; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
figure:first-child { padding-right: 24px; }
figure + figure { padding-left: 24px; border-left: 1px solid var(--border); }
figcaption { flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; min-height: 32px; font-size: 16px; font-weight: 600; }
figcaption strong { font-size: 17px; }
figure > svg { display: block; width: 100%; height: auto; margin: 8px auto; }
.pump-tank { color: var(--accent); }
.glass-edge { stroke: var(--ink-muted); stroke-width: 1.6; }
.pump-pipe { stroke: var(--ink-subtle); fill: none; }
.pump-pipe .flowing { animation: pump-flow .9s linear infinite; }
@keyframes pump-flow { to { stroke-dashoffset: -42; } }
@media (prefers-reduced-motion: reduce) { .pump-pipe .flowing { animation: none; } }
.leader, .guide { fill: none; stroke: var(--ink-subtle); stroke-width: 1.2; }
.guide { stroke-dasharray: 4 4; opacity: .76; }
.tank-label, .tank-note { text-anchor: middle; fill: var(--ink-muted); font-size: 16px; font-weight: 550; }
.tank-note { font-size: 13px; font-weight: 400; }
.empty { fill: var(--ink); font-size: 20px; }
.dimension { stroke: var(--accent); stroke-width: 1.7; fill: none; }
.dimension text, .math-label { text-anchor: middle; font: italic 21px KaTeX_Main, Georgia, serif; fill: var(--accent-text); stroke: none; }
.dimension text.on-disc { fill: white; font-size: 19px; }
.plot-axis { stroke: var(--ink-subtle); fill: none; stroke-width: 1.3; text-anchor: middle; }
.plot-axis text:not(.math-label) { font: 16px KaTeX_Main, Georgia, serif; fill: var(--ink-muted); stroke: none; }
.grid-line { stroke: var(--border); stroke-dasharray: 4 5; }
.work-curve { fill: none; stroke: var(--accent); stroke-width: 3.4; stroke-linecap: round; }
.peak { stroke: var(--accent); fill: var(--surface); stroke-width: 2; }
.active-point { color: var(--accent); }
.project { stroke: currentColor; stroke-width: 1.5; stroke-dasharray: 5 4; fill: none; }
.pump-formula { gap: 8px 26px; justify-content: center; flex-wrap: wrap; padding-top: 9px; min-height: 57px; font-size: 17px; }
.pump-summary { margin: 20px 0 0; border-top: 1px solid var(--border); padding-top: 16px; font-size: 15px; line-height: 1.8; text-align: center; }
.pump-summary strong { color: var(--accent-text); }
.pump-summary strong + strong { margin-left: 1.2em; }
@media (min-width: 861px) and (max-height: 800px) {
  .pump-controls { margin: 10px 0; padding-block: 6px; }
  figure > svg { max-height: 39vh; margin: 3px auto; }
  .pump-summary { margin-top: 10px; padding-top: 10px; }
  .pump-formula { padding-top: 0; min-height: 48px; }
}
@media (max-width: 1080px) {
  .pump-formula { font-size: 15px; gap: 6px 12px; }
  figcaption, figcaption strong { font-size: 15px; }
  figure:first-child { padding-right: 14px; }
  figure + figure { padding-left: 14px; }
}
@media (max-width: 860px) {
  .pump-heading { display: grid; }
  .pump-controls { gap: 12px; padding: 8px 12px; }
  .pump-plots { grid-template-columns: 1fr; }
  figure:first-child { padding-right: 0; }
  figure + figure { padding: 16px 0 0; margin-top: 18px; border-left: 0; border-top: 1px solid var(--border); }
  figure > svg { max-width: 530px; }
  .pump-formula { min-height: 0; font-size: 16px; }
  .pump-summary { text-align: left; }
  .pump-summary strong + strong { margin-left: 0; }
}
@media (max-width: 620px) {
  .pump-controls { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin: 12px 0; }
  .pump-track { grid-area: 2 / 1 / auto / -1; }
  .pump-play { width: 96px; padding: 5px; min-height: 36px; font-size: 13px; }
  .pump-controls label, .pump-heading p { font-size: 14px; }
  output { font-size: 18px; }
  .pump-formula { font-size: 14px; }
}
</style>
