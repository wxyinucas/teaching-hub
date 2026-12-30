<script setup>
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { routeLocationKey, routerKey } from 'vue-router'
import { futures, pastHeight, projectiles } from '../../lib/trajectory.js'
import HomogeneousEquationDemo from './HomogeneousEquationDemo.vue'
import LinearIndependenceDemo from './LinearIndependenceDemo.vue'

const route = inject(routeLocationKey, null)
const router = inject(routerKey, null)
const scenes = [
  { id: 'projectile', title: '一战 · 炮弹的落点' },
  { id: 'aircraft', title: '二战 · 飞机的轨迹' },
  { id: 'homogeneous', title: '一阶齐次方程' },
  { id: 'linear-independence', title: '函数的线性无关' },
  { id: 'plane-translation', title: '通解与平面平移' },
]
const scene = ref('projectile')
const modes = ['忽略阻力', '加入阻力', '检验对称性']
const mode = ref(modes[0])
const symmetry = computed(() => mode.value === modes[2])
const mirror = ref(true)
const time = ref(1)
const playing = ref(false)
let frame

function pause() {
  cancelAnimationFrame(frame)
  playing.value = false
}
function seek(t) {
  pause()
  time.value = t
}
function play() {
  if (playing.value) return pause()
  if (time.value === 1) time.value = 0
  const start = performance.now() - time.value * 5000
  playing.value = true
  function tick(now) {
    time.value = Math.max(0, Math.min(1, (now - start) / 5000))
    if (time.value < 1) frame = requestAnimationFrame(tick)
    else playing.value = false
  }
  frame = requestAnimationFrame(tick)
}
onBeforeUnmount(pause)

function changeScene(id) {
  const next = scenes.some(item => item.id === id) ? id : 'projectile'
  if (scene.value === next) return
  scene.value = next
  mode.value = modes[0]
  seek(next === 'aircraft' ? 0 : 1)
}
watch(() => route?.query?.scene, changeScene, { immediate: true })
function chooseMode(value) {
  if (mode.value === value) return
  if (value === modes[2]) {
    seek(1)
    mirror.value = true
  }
  mode.value = value
}
function selectScene(id) {
  changeScene(id)
  if (router && route) router.replace({ query: { ...route.query, scene: id } })
}

function trace(point, start, end) {
  const count = Math.max(1, Math.ceil((end - start) * 100))
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const { x, y } = point(start + (end - start) * i / count)
    return x.toFixed(2) + ',' + y.toFixed(2)
  })
  return 'M' + points.join(' L')
}

// Stop each path at its own landing time. Only complete time steps get
// a tick on the horizontal ruler, never the fractional last interval.
const tracks = computed(() => projectiles.slice(0, mode.value === modes[0] ? 1 : 2).map(model => {
  const stop = Math.min(time.value, model.end)
  function point(t) {
    const { x, y } = model.position(t)
    return { x: 110 + 765 * x, y: 268 - 1664 * y }
  }
  return {
    ...model, path: trace(point, 0, stop), tip: point(stop),
    landed: time.value >= model.end,
    samples: Array.from({ length: Math.floor(stop * 10) + 1 }, (_, i) => point(i / 10)),
  }
}))

// Align each pair of endpoints independently. Reflection about the
// perpendicular bisector preserves a quadratic graph through these endpoints.
const profiles = projectiles.map(model => {
  const range = model.position(model.end).x
  function point(t) {
    const { x, y } = model.position(t)
    return { x: 390 * (x / range - 0.5), y: 275 - 1500 * y }
  }
  return { ...model, path: trace(point, 0, model.end), summit: point(model.peak) }
})

const plane = (height, t) => ({ x: 465 + 365 * t, y: 338 - 310 * height(t) })
const history = trace(t => plane(pastHeight, t), -1, 0)
const observations = Array.from({ length: 9 }, (_, i) => plane(pastHeight, i / 8 - 1))
const now = plane(pastHeight, 0)
const tangent = trace(t => plane(futures[0].height, t), -0.3, 0.3)
const branches = computed(() => futures.map(model => ({
  ...model, path: trace(t => plane(model.height, t), 0, time.value),
  tip: plane(model.height, time.value),
})))
</script>

<template>
  <section class="trajectory-demo">
    <nav class="demo-scene-nav" aria-label="本专题演示">
      <button v-for="item in scenes" :key="item.id" type="button" :data-scene="item.id"
        :class="{ 'is-active': scene === item.id }" :aria-current="scene === item.id ? 'page' : undefined"
        @click="selectScene(item.id)">{{ item.title }}</button>
    </nav>
    <template v-if="scene === 'projectile'">
      <header>
        <h1>炮弹一定沿抛物线飞行吗？</h1>
        <div class="modes" role="group" aria-label="比较运动规律">
          <button v-for="option in modes" :key="option" type="button" :aria-pressed="mode === option"
            @click="chooseMode(option)">{{ option }}</button>
        </div>
      </header>
      <template v-if="symmetry">
        <p>两幅图分别把起点与落点拉开到同样宽。沿中间的竖线左右翻转，轨迹能重合吗？</p>
        <svg viewBox="0 0 1000 370" role="img" aria-label="无阻力时，最高点在正中。有线性阻力时，最高点偏向落点，轨迹与镜像分开。">
          <g v-for="(profile, i) in profiles" :key="profile.id" :class="profile.id"
            :transform="'translate(' + (250 + i * 500) + ' 0)'">
            <text text-anchor="middle" class="name" y="30">{{ profile.name }}</text>
            <path class="axis" d="M-212 275 H212" />
            <path class="divider" d="M0 48 V275" />
            <path class="curve" :d="profile.path" />
            <path v-if="mirror" class="curve future mirrored" transform="scale(-1 1)" :d="profile.path" />
            <circle class="sample" :cx="profile.summit.x" :cy="profile.summit.y" r="7" />
            <text class="name" :x="profile.summit.x + 14" :y="profile.summit.y - 13">最高点</text>
            <g v-for="(label, j) in ['起点', '中点', '落点']" :key="label" :transform="'translate(' + ((j - 1) * 195) + ' 275)'">
              <circle class="mark" :r="j === 1 ? 4 : 6" />
              <text text-anchor="middle" y="32">{{ label }}</text>
            </g>
          </g>
        </svg>
        <div class="note"><strong>起点与落点等高</strong><span>如果高度是水平位置的二次函数，最高点一定在中点正上方。</span></div>
      </template>
      <template v-else>
        <p>起点和初速度相同。每隔相同时间标一个点，比较下方相邻两点的水平间距。</p>
        <svg viewBox="0 0 1000 370" role="img" aria-label="抛体轨迹与等时间隔的水平位置。加入线性阻力后，水平间距逐渐缩短。">
          <path class="axis" d="M110 268 V22 m-6 10 6-10 6 10 M110 268 H972 m-10 -6 10 6-10 6" />
          <text x="87" y="36" text-anchor="end">高度</text>
          <text x="977" y="245" text-anchor="end">水平位置</text>
          <g v-for="(track, index) in tracks" :key="track.id" :class="track.id">
            <path class="curve" :d="track.path" />
            <g v-for="(point, i) in track.samples" :key="i">
              <line v-if="i" class="project" :x1="point.x" :y1="point.y" :x2="point.x" :y2="310 + index * 38" />
              <circle class="sample" :cx="point.x" :cy="point.y" r="5.7" />
            </g>
            <g :transform="'translate(0 ' + (310 + index * 38) + ')'">
              <text x="88" y="7" text-anchor="end" class="name">{{ track.name }}</text>
              <line class="ruler" x1="110" x2="875" y1="0" y2="0" />
              <circle v-for="(point, i) in track.samples" :key="i" class="mark" :cx="point.x" cy="0" r="5.5" />
            </g>
            <circle class="tip" :cx="track.tip.x" :cy="track.tip.y" r="8" />
            <text v-if="track.landed" class="name" :x="track.tip.x + 15" y="287">落点</text>
          </g>
        </svg>
        <div class="note">
          <strong>{{ mode === modes[1] ? '水平间距逐渐缩短' : '水平方向匀速运动' }}</strong>
          <span>{{ mode === modes[1] ? '简化模型中，空气静止，阻力大小与速率成正比。' : '忽略空气阻力，重力加速度恒定。' }}</span>
        </div>
      </template>
    </template>

    <template v-else-if="scene === 'aircraft'">
      <header>
        <h1>知道现在的高度和爬升速度，能确定以后怎么飞吗？</h1>
      </header>
      <p>横轴表示时间。实线记录过去，虚线表示从现在起可能出现的变化。</p>
      <svg viewBox="0 0 1000 370" role="img" aria-label="高度随时间的变化。三种可能的未来在当前时刻有相同的高度和切线。">
        <rect x="465" y="17" width="505" height="313" rx="4" class="later" />
        <path class="axis" d="M100 330 V22 m-6 10 6-10 6 10 M100 330 H974 m-10 -6 10 6-10 6" />
        <text x="80" y="36" text-anchor="end">高度</text>
        <text x="970" y="358" text-anchor="end">时间</text>
        <text x="260" y="48" text-anchor="middle">已有记录</text>
        <text x="705" y="48" text-anchor="middle">可能的未来</text>
        <path class="divider" d="M465 17 V330" />
        <text x="465" y="358" text-anchor="middle" class="name">现在</text>
        <g class="past">
          <path class="curve" :d="history" />
          <circle v-for="(pt, i) in observations" :key="i" class="sample" :cx="pt.x" :cy="pt.y" r="6" />
        </g>
        <g v-if="time === 0">
          <path class="tangent" :d="tangent" />
          <text x="587" y="156">当前切线</text>
        </g>
        <g v-else v-for="branch in branches" :key="branch.id" :class="branch.id">
          <path class="curve future" :d="branch.path" />
          <circle class="mark" :cx="branch.tip.x" :cy="branch.tip.y" r="6" />
          <text v-if="time > 0.65" :x="branch.tip.x + 16" :y="branch.tip.y + 7" class="name">{{ branch.name }}</text>
        </g>
        <circle class="tip past" :cx="now.x" :cy="now.y" r="8" />
      </svg>
      <div class="note">
        <strong>{{ time === 0 ? '沿切线延长' : '同一个起点，同一条切线' }}</strong>
        <span>{{ time === 0 ? '这一步已经假设爬升速度保持不变。' : '后面的高度取决于爬升速度接下来怎样变化。' }}</span>
      </div>
    </template>

    <HomogeneousEquationDemo v-if="scene === 'homogeneous'" />
    <LinearIndependenceDemo v-else-if="scene === 'linear-independence' || scene === 'plane-translation'"
      :key="scene" :translate-plane="scene === 'plane-translation'" />
    <div v-else-if="symmetry" class="controls">
      <button type="button" class="play" :aria-pressed="mirror" @click="mirror = !mirror">
        {{ mirror ? '隐藏镜像' : '叠加镜像' }}
      </button>
      <span>实线为原轨迹，橙色虚线为左右翻转后的轨迹。</span>
    </div>
    <div v-else class="controls">
      <button type="button" class="play" @click="play">
        {{ playing ? '暂停' : time === 1 ? '重播' : time > 0 ? '继续' : scene === 'aircraft' ? '展开三种可能' : '播放' }}
      </button>
      <input type="range" min="0" max="1" step="0.001" :value="time"
        :aria-label="scene === 'aircraft' ? '从现在起的时间' : '飞行时间'" @input="seek($event.target.valueAsNumber)">
      <button type="button" class="reset" @click="seek(0)">{{ scene === 'aircraft' ? '回到现在' : '回到起点' }}</button>
    </div>
  </section>
</template>

<style scoped>
.trajectory-demo {
  --teal: #047970;
  --amber: #b45212;
  max-width: 1180px;
  margin: 0 auto;
  padding: 18px clamp(18px, 2.5vw, 34px) 22px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}
:root[data-theme="dark"] .trajectory-demo { --teal: #59d6c5; --amber: #ffad68; }
.demo-scene-nav { margin: -8px 0 18px; }
.demo-scene-nav button { font-size: 16px; }
header, .modes, .controls, .note { display: flex; align-items: center; }
header { justify-content: space-between; gap: 14px; min-height: 46px; }
h1 { margin: 0; font-size: clamp(20px, 2.05vw, 28px); letter-spacing: -.015em; }
p { margin: 5px 0 0; color: var(--ink-muted); font-size: clamp(15px, 1.38vw, 18px); }
.modes { padding: 3px; gap: 3px; background: var(--surface-muted); border-radius: 8px; }
.modes button, .controls button {
  min-height: 40px; padding: 8px 16px; border: 0; border-radius: 6px;
  background: transparent; color: var(--ink-muted); font-size: 16px; font-weight: 600;
}
.modes button[aria-pressed="true"], .controls .play { background: var(--accent-solid); color: var(--on-accent); }
.controls { gap: 20px; margin-top: 16px; }
.controls .play { min-width: 136px; }
.controls .reset { border: 1px solid var(--border); color: var(--accent-text); }
.controls input { margin: 0; flex: 1; cursor: pointer; accent-color: var(--accent); height: 40px; }
.note { gap: 18px; flex-wrap: wrap; background: var(--surface-muted); border-radius: 6px; padding: 12px 16px; line-height: 1.55; }
.note strong { color: var(--accent-text); font-size: 18px; }
svg { display: block; width: 100%; margin: 12px auto; }
svg text { font-size: 20px; fill: var(--ink-muted); }
svg .name { fill: currentColor; font-weight: 600; }
.ideal, .past, .steady { color: var(--accent); }
.drag, .level { color: var(--teal); }
.descend, .mirrored { color: var(--amber); }
.axis, .tangent, .divider, .ruler, .project, .curve { fill: none; stroke: currentColor; }
.axis, .tangent, .divider { color: var(--ink-subtle); stroke-width: 1.6; }
.tangent { stroke-width: 2.6; stroke-dasharray: 7 5; }
.divider { stroke-dasharray: 5 6; }
.later { fill: var(--accent); fill-opacity: .04; }
.ruler { stroke-width: 2; opacity: .27; }
.project { stroke-width: 1.3; opacity: .32; stroke-dasharray: 4 5; }
.curve { stroke-width: 3.8; stroke-linecap: round; stroke-linejoin: round; }
.future { stroke-dasharray: 10 8; }
.sample, .mark, .tip { fill: currentColor; }
.sample, .tip { stroke: var(--surface); stroke-width: 2; }
.tip { stroke-width: 3; }
@media (max-width: 930px) {
  .demo-scene-nav button { padding-inline: 4px; font-size: 14px; }
}
@media (max-height: 900px) {
  .trajectory-demo { padding-block: 12px 14px; }
  .demo-scene-nav { margin-bottom: 10px; }
  .controls { margin-top: 10px; }
  svg { max-height: max(220px, calc(100dvh - 465px)); margin-block: 6px; }
  :fullscreen svg { max-height: calc(100dvh - 317px); }
}
@media (max-width: 980px) {
  svg text { font-size: 22px; }
  .modes button { padding-inline: 11px; }
  .note { font-size: 15px; gap: 5px 12px; }
  .note strong { font-size: 16px; }
}
</style>
