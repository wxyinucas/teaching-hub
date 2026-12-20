<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { calculateSignals, DEFAULT_OPTIONS } from '../../lib/strategySignals.js'
import SignalPlot from './strategy/SignalPlot.vue'
import snapshot from './strategy/aapl.json'

// 课程代码仓库 data/aapl-us-2026-05-29_2026-11-29/bars.csv 的六列离线快照。
// 日期已转换为纽约当地交易日，按原始精度计算，显示时才舍入。
const bars = snapshot.map(([date, open, high, low, close, volume]) => ({ date, open, high, low, close, volume }))
const labels = { market: '行情', sma: '双均线交叉', mean: '均值回归', channel: '通道突破', compare: '三策略对照' }
const signals = { buy: '买入', sell: '卖出', hold: '观望' }
const initial = bars.findIndex(row => row.date === '2026-07-01')
const last = bars.length - 1
const view = ref('compare')
const teaching = ref(true)
const options = reactive({ ...DEFAULT_OPTIONS })
const day = ref(initial)
const preview = ref(null)
const span = ref(20)
const hidden = ref(true)
const candles = ref(true)
const fixed = ref(false)
const experiment = ref(false)
const offset = ref(0)
const comparing = computed(() => view.value === 'compare')
const modes = computed(() => comparing.value ? ['sma','mean','channel'] : [view.value])
const records = computed(() => {
  const calculated = calculateSignals(bars, options)
  return bars.map((bar, i) => ({ ...bar, ...calculated[i] }))
})
// 隐藏未来时，截止日始终是主动选择的日期。悬停只在已显示的交易日内读数。
const stop = computed(() => hidden.value ? day.value + 1 :
  Math.min(bars.length, Math.max(span.value, day.value + 1 + Math.floor(span.value / 3))))
const start = computed(() => Math.max(0, stop.value - span.value))
const visible = computed(() => records.value.slice(start.value, stop.value))
const comparisonScale = computed(() => {
  if (!comparing.value) return null
  const values = visible.value.flatMap(r => [
    r.close, r.sma.fast, r.sma.slow, r.mean.lower, r.mean.upper, r.channel.lower, r.channel.upper,
  ]).filter(Number.isFinite)
  return [Math.min(...values), Math.max(...values)]
})
const focus = computed(() => preview.value ?? day.value)
const row = computed(() => records.value[focus.value])
const price = computed(() => row.value.close)
const change = computed(() => focus.value ? price.value - bars[focus.value - 1].close : null)
const current = computed(() => row.value[view.value])
const demoPrice = computed(() => experiment.value && current.value?.ready
  ? Number((current.value.upper + offset.value / 100).toFixed(5)) : null)
const num = value => value == null ? '—' : value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 3 })
const signed = value => (value > 0 ? '+' : '') + value.toFixed(2)
const pct = value => signed(value) + '%'
const md = date => date.slice(5).replace('-', '/')
const count = kind => ({ sma: options.long, mean: options.mean, channel: options.channel }[kind] ?? 0)
const sourceName = computed(() => options.source === 'close' ? '收盘价' : '盘中高低价')
const counts = computed(() => {
  const result = { buy: 0, sell: 0, hold: 0 }
  for (const item of visible.value) result[item[view.value].signal]++
  return result
})
const params = computed(() => ({
  market: [],
  sma: [
    ['short', '短均线', 1, options.long - 1, 1, '日'],
    ['long', '长均线', options.short + 1, 30, 1, '日'],
  ],
  mean: [['mean', '均值窗口', 2, 30, 1, '日'], ['threshold', '偏离阈值', 0.5, 10, 0.5, '%']],
  channel: [['channel', '通道窗口', 2, 30, 1, '日']],
}[view.value]))
const rules = computed(() => ({
  sma: '短均线从下方或相等变为高于长均线就买。反向下穿就卖，留在同一侧就等。',
  mean: '用此前 ' + options.mean + ' 日的收盘均价作参照。偏高超过 ' + options.threshold + '% 就卖，偏低超过同一幅度就买。',
  channel: '以前 ' + options.channel + ' 日的' + sourceName.value + '定上下沿。收盘高于上沿就买，低于下沿就卖，碰线时等。',
}))
function explanation(kind) {
  const v = row.value[kind]
  if (!v.ready) return ['历史不足', '还需 ' + (count(kind) - focus.value) + ' 个交易日才能判断。']
  if (kind === 'sma') {
    const diff = num(v.fast - v.slow)
    const prev = num(v.prevFast - v.prevSlow)
    const why = v.signal === 'hold' ? '没有发生新的交叉。' : v.signal === 'buy' ? '短均线刚刚上穿长均线。' : '短均线刚刚下穿长均线。'
    return ['短线 − 长线　' + prev + ' → ' + diff, why]
  }
  if (kind === 'mean') {
    const why = v.signal === 'hold' ? '偏离未超过阈值。' : '偏' + (v.signal === 'sell' ? '高' : '低') + '超过 ' + options.threshold + '% 的阈值。'
    return ['均价 ' + num(v.average) + '　偏离 ' + pct(v.deviation), why]
  }
  if (v.signal === 'hold') return ['区间 ' + num(v.lower) + ' – ' + num(v.upper), '收盘价未越过通道边界。']
  return v.signal === 'buy' ? [num(price.value) + ' > ' + num(v.upper), '收盘价突破此前 ' + count(kind) + ' 日上沿。']
    : [num(price.value) + ' < ' + num(v.lower), '收盘价跌破此前 ' + count(kind) + ' 日下沿。']
}
function choose(mode) {
  view.value = mode
  preview.value = null
  experiment.value = false
}
function select(index) {
  preview.value = null
  day.value = Math.min(last, Math.max(0, index))
  experiment.value = false
}
function reset() {
  Object.assign(options, DEFAULT_OPTIONS)
  select(initial)
  span.value = 20
  hidden.value = candles.value = teaching.value = true
  fixed.value = false
  view.value = 'compare'
}
function keydown(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return
  if (event.target.closest?.('input,select,textarea,[contenteditable=true]')) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    select(day.value + (event.key === 'ArrowLeft' ? -1 : 1))
  }
}
onMounted(() => window.addEventListener('keydown', keydown))
onBeforeUnmount(() => window.removeEventListener('keydown', keydown))
</script>

<template>
  <div class="strategy-lab" :class="{ comparing, teaching }">
    <h1 class="sr-only">同一份行情，三种策略</h1>
    <div class="lab-tools">
      <nav aria-label="选择观察视角">
        <button v-for="(title, id) in labels" :key="id" type="button" :aria-pressed="view === id" @click="choose(id)">
          <svg v-if="id === 'compare'" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M1 3h14M1 8h14M1 13h14"/><path d="M5 1v4m6 1v4m-4 1v4" stroke-width="3"/>
          </svg>
          {{ title }}
        </button>
      </nav>
      <div class="actions">
        <button type="button" :aria-expanded="teaching" @click="teaching = !teaching; experiment = false">
          <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <rect x="1.5" y="2" width="15" height="14" rx="2"/><path d="M11 2v14"/>
          </svg>
          {{ teaching ? '收起讲解' : '展开讲解' }}
        </button>
        <button type="button" title="恢复 7 月 1 日的课堂对照和原始参数" @click="reset">复位</button>
      </div>
    </div>

    <div class="terminal">
      <header class="quote">
        <div class="stock" :class="{ inspecting: preview != null }">
          <strong>AAPL<span>.US</span></strong>
          <b>{{ num(price) }}</b>
          <span v-if="change != null" :class="change >= 0 ? 'up' : 'down'">
            {{ signed(change) }} ({{ pct(change / (price - change) * 100) }})
          </span>
          <small>USD · {{ row.date }}</small>
        </div>
        <div class="ranges">
          <div class="switches" role="group" aria-label="图表范围">
            <button v-for="n in [6,20,60,bars.length]" :key="n" :aria-pressed="span === n" @click="span = n">
              {{ n === bars.length ? '全部' : n + ' 日' }}
            </button>
          </div>
          <label><input v-model="hidden" type="checkbox">隐藏未来</label>
        </div>
      </header>

      <div v-for="kind in modes" :key="kind" class="lane" :data-kind="kind">
        <section class="visual">
          <div class="legend">
            <button v-if="comparing" class="lane-title" :title="'查看' + labels[kind] + '的计算过程'" @click="choose(kind)">
              {{ labels[kind] }} <span aria-hidden="true">›</span>
            </button>
            <div v-if="kind === 'market'" class="switches">
              <button :aria-pressed="candles" @click="candles = true">日 K</button>
              <button :aria-pressed="!candles" @click="candles = false">收盘线</button>
            </div>
            <template v-if="kind === 'sma'">
              <span><i class="purple"></i>短线 {{ options.short }} 日</span>
              <span><i class="gold"></i>长线 {{ options.long }} 日</span>
            </template>
            <template v-if="kind === 'mean'">
              <span><i class="gold"></i>{{ options.mean }} 日均价</span>
              <span><i class="purple"></i>±{{ options.threshold }}% 区间</span>
            </template>
            <template v-if="kind === 'channel'">
              <span><i class="purple"></i>前 {{ options.channel }} 日{{ sourceName }}通道</span>
              <div v-if="!comparing" class="switches">
                <button :aria-pressed="!fixed" @click="fixed = false">逐日滚动</button>
                <button :aria-pressed="fixed" @click="fixed = true">单日参照</button>
              </div>
            </template>
            <span v-if="kind !== 'market' || !candles"><i></i>收盘</span>
            <span v-if="kind === 'market'"><b class="up">收 ≥ 开</b> / <b class="down">收 &lt; 开</b></span>
            <span v-else class="signal" :class="row[kind].signal">{{ experiment ? '原价 · ' : '' }}{{ signals[row[kind].signal] }}</span>
          </div>
          <SignalPlot :kind="kind" :rows="visible" :cursor="focus - start"
            :comparison-scale="comparisonScale" :lookback="count(kind)" :compact="comparing" :dates="!comparing || kind === 'channel'"
            :candles="candles" :fixed="!comparing && kind === 'channel' && fixed"
            :extremes="kind === 'channel' && options.source === 'range' && !comparing" :simulated="demoPrice" @preview="i => preview = i == null || experiment ? null : start + i"
            @pick="i => select(start + i)" />
        </section>

        <aside v-if="teaching && comparing" class="brief">
          <strong>{{ explanation(kind)[0] }}</strong>
          <span>{{ explanation(kind)[1] }}</span>
          <button @click="choose(kind)">查看计算 <span aria-hidden="true">→</span></button>
        </aside>
        <aside v-else-if="teaching && kind === 'market'" class="detail">
          <h2>当日行情</h2>
          <dl>
            <template v-for="(label, key) in {open:'开盘', high:'最高', low:'最低', close:'收盘'}" :key="key">
              <dt>{{ label }}</dt><dd>{{ num(row[key]) }}</dd>
            </template>
            <dt>成交量</dt><dd>{{ row.volume.toLocaleString('en-US') }} 股</dd>
          </dl>
          <p>每根 K 线代表一个交易日。实体连接开盘价和收盘价，上下影线标出盘中最高价和最低价。</p>
          <p>点击图中的日期，再切换策略，比较同一天的三个判断。</p>
          <button class="go" @click="choose('compare')">对照三种策略 →</button>
        </aside>
        <aside v-else-if="teaching" class="detail">
          <h2>{{ labels[kind] }}</h2>
          <p v-if="!experiment">{{ rules[kind] }}</p>
          <div v-if="!experiment" class="params">
            <label v-for="[key, title, min, max, step, unit] in params" :key="key">
              {{ title }} <input v-model.number="options[key]" type="range" :aria-label="title" :min="min" :max="max" :step="step">
              <b>{{ options[key] }} {{ unit }}</b>
            </label>
            <div v-if="kind === 'channel'" class="switches">
              <button :aria-pressed="options.source === 'close'" @click="options.source = 'close'">收盘价</button>
              <button :aria-pressed="options.source === 'range'" @click="options.source = 'range'">盘中高低价</button>
            </div>
          </div>
          <div v-if="!experiment" class="calculation">
            <h3>{{ md(row.date) }} 的判断</h3>
            <p v-if="focus > 0" class="lookback-dates">此前 {{ Math.min(focus, count(kind)) }} 日　{{ md(bars[Math.max(0, focus - count(kind))].date) }} – {{ md(bars[focus - 1].date) }}</p>
            <template v-if="current.ready">
              <dl v-if="kind === 'sma'">
                <dt>昨日短线 − 长线</dt><dd>{{ num(current.prevFast) }} − {{ num(current.prevSlow) }}</dd>
                <dt>今日短线 − 长线</dt><dd>{{ num(current.fast) }} − {{ num(current.slow) }}</dd>
              </dl>
              <dl v-else-if="kind === 'mean'">
                <dt>前期均价</dt><dd>{{ num(current.average) }}</dd>
                <dt>偏离幅度</dt><dd>({{ num(price) }} / {{ num(current.average) }} − 1) × 100%</dd>
              </dl>
              <dl v-else>
                <dt>上沿</dt><dd>{{ num(current.upper) }}</dd>
                <dt>下沿</dt><dd>{{ num(current.lower) }}</dd>
              </dl>
            </template>
            <strong>{{ explanation(kind)[0] }}</strong>
            <p>{{ explanation(kind)[1] }}</p>
          </div>
          <template v-if="kind === 'channel' && current.ready">
            <div v-if="experiment" class="trial">
              <h3>收盘恰好碰到上沿，买不买？</h3>
              <p>固定此前 {{ options.channel }} 日的上沿，只改变今天的收盘价。金色虚线表示模拟价格。</p>
              <dl>
                <dt>历史收盘价</dt><dd>{{ num(price) }}</dd>
                <dt>通道上沿</dt><dd>{{ num(current.upper) }}</dd>
              </dl>
              <label>模拟价 <input v-model.number="offset" aria-label="模拟价格偏离上沿的美分数" type="range" min="-100" max="100" step="1"><b>{{ num(demoPrice) }}</b></label>
              <div class="switches">
                <button v-for="(title,i) in ['低 0.01','恰好碰线','高 0.01']" :key="title"
                  :aria-pressed="offset === i - 1" @click="offset = i - 1">{{ title }}</button>
              </div>
              <dl class="outcomes">
                <dt>严格突破　{{ num(demoPrice) }} &gt; {{ num(current.upper) }}</dt>
                <dd :class="{ up: offset > 0 }">{{ offset > 0 ? '买入' : '不买' }}</dd>
                <dt>触及上沿　{{ num(demoPrice) }} ≥ {{ num(current.upper) }}</dt>
                <dd :class="{ up: offset >= 0 }">{{ offset >= 0 ? '买入' : '不买' }}</dd>
              </dl>
            </div>
            <button class="go" :aria-expanded="experiment" @click="experiment = !experiment; offset = 0">
              {{ experiment ? '结束实验，恢复原价' : '碰线实验 · 改变今日收盘价' }}
            </button>
          </template>
        </aside>
      </div>

      <div class="key">
        <span v-if="view !== 'market'"><b class="up">▲</b> 买入　<b class="down">▼</b> 卖出　<span class="window"></span> 参照日期</span>
        <span v-else>AAPL.US · 日 K · 不复权</span>
        <span v-if="!experiment && !comparing && view !== 'market' && !(view === 'channel' && fixed)">
          图中 {{ visible.length }} 日　买 {{ counts.buy }}　卖 {{ counts.sell }}　观望 {{ counts.hold }}
        </span>
        <span v-else-if="experiment"><i class="sample-line"></i> 模拟收盘价 · 历史数据保留</span>
        <span v-else>点击图表定位日期，按 ← → 逐日查看</span>
      </div>
      <footer>
        <div class="transport">
          <button title="上一交易日" aria-label="上一交易日" :disabled="day === 0" @click="select(day - 1)">‹</button>
          <select :value="day" aria-label="当前交易日" @change="select(Number($event.target.value))">
            <option v-for="(item,i) in bars" :key="item.date" :value="i">{{ item.date }}</option>
          </select>
          <button title="下一交易日" aria-label="下一交易日" :disabled="day === last" @click="select(day + 1)">›</button>
        </div>
        <div class="scrub">
          <span>{{ md(bars[0].date) }}</span>
          <input type="range" aria-label="沿交易日移动" min="0" :max="last" :value="day" :aria-valuetext="row.date" @input="select(Number($event.target.value))">
          <span>{{ md(bars[last].date) }}</span>
        </div>
        <button class="example" @click="select(initial)">回到 7 月 1 日</button>
      </footer>
    </div>
    <p class="source">课堂固定行情 · 2026-05-29 至 2026-11-27 · 127 个交易日　图中标记为策略信号，未模拟成交。</p>
  </div>
</template>
<style scoped>
/* Keep the site's fullscreen control in the same row as the local view controls. */
:global(.demo-reader[data-demo="strategy-lab"]) { position: relative; margin-top: 12px; }
:global(.demo-reader[data-demo="strategy-lab"] .demo-reader-toolbar) { position: absolute; top: 7px; right: 0; width: auto; z-index: 1; }
:global(.demo-reader[data-demo="strategy-lab"]:fullscreen) { margin: 0; padding: 10px 22px; }
:global(.demo-reader[data-demo="strategy-lab"]:fullscreen .demo-reader-toolbar) { top: 17px; right: 22px; }
:global(.demo-reader[data-demo="strategy-lab"]:fullscreen .strategy-lab) { --plot-height: calc(100dvh - 248px); }
.strategy-lab {
  --rise: #00796b;
  --fall: #bd4534;
  --gold: #b26911;
  --plot-height: clamp(423px, 100dvh - 355px, 800px);
  font-variant-numeric: tabular-nums;
}
:global(:root[data-theme="dark"] .strategy-lab) { --rise: #52d9b1; --fall: #ff9181; --gold: #ffc170; }
button, select { border: 0; background: transparent; color: inherit; padding: 0; font: inherit; }
button:not(:disabled):hover, select:hover { color: var(--accent); }
button:disabled { opacity: .32; }
button, select, input, label { cursor: pointer; }
input { accent-color: var(--accent); margin: 0; }
input[type="range"] { min-width: 50px; height: 26px; flex: 1; width: 100%; }
.lab-tools, nav, .actions, .quote, .stock, .ranges, .switches, .legend, .key, .transport, .scrub, footer, label, nav button, .actions button {
  display: flex; align-items: center;
}
.lab-tools, .quote, .key, footer { justify-content: space-between; }
.lab-tools { padding-right: 76px; gap: 14px; margin-bottom: 12px; }
nav { gap: clamp(12px,2.2vw,38px); }
nav button { gap: 7px; font-size: 16px; font-weight: 600; padding: 12px 1px; color: var(--ink-muted); border-bottom: 3px solid transparent; }
nav button[aria-pressed="true"] { color: var(--accent); border-color: currentColor; }
.actions { gap: 8px; }
.actions button, .example { gap: 6px; padding: 0 12px; height: 34px; font-size: 13px; border-radius: 5px; color: var(--accent-text); background: var(--surface); border: 1px solid var(--border); }
.actions button[aria-expanded="true"] { background: var(--accent-soft); border-color: var(--accent-border); }
.terminal { border: 1px solid var(--border); border-radius: 10px; background: var(--surface); overflow: hidden; }
.quote { padding: 15px 22px; border-bottom: 1px solid var(--border); gap: 10px; flex-wrap: wrap; }
.stock { gap: 14px; }
.stock strong, .stock b { font-size: 23px; letter-spacing: -.45px; }
.stock b { font-weight: 550; }
.stock strong span { color: var(--ink-muted); font-size: 16px; }
.stock > span { font-size: 15px; font-weight: 560; }
.stock small { color: var(--ink-muted); font-size: 14px; }
.ranges { gap: 20px; }
.ranges label, .legend { font-size: 13px; gap: 7px; }
.ranges input { width: 15px; height: 15px; }
.switches { background: var(--surface-muted); border-radius: 6px; padding: 3px; gap: 2px; }
.switches button { font-size: 13px; padding: 5px 12px; color: var(--ink-muted); line-height: 1.35; border: 1px solid transparent; border-radius: 4px; }
.switches button[aria-pressed="true"] { background: var(--surface); color: var(--accent); font-weight: 600; border-color: var(--border); }
.lane { display: grid; grid-template-columns: minmax(0, 1fr); min-height: calc(var(--plot-height) - 22px); }
.lane + .lane { border-top: 1px solid var(--border); }
.teaching .lane { grid-template-columns: minmax(0, 1fr) clamp(310px, 27%, 415px); }
.comparing .lane { min-height: max(130px, (var(--plot-height) - 22px) / 3); }
.comparing .lane:last-of-type { min-height: max(152px, (var(--plot-height) - 22px) / 3 + 22px); }
.visual { min-width: 0; padding: 12px 16px 7px; display: grid; grid-template-rows: auto minmax(78px,1fr); gap: 5px; }
.legend { flex-wrap: wrap; gap: 7px 16px; margin-inline: 8px; color: var(--ink-muted); }
.lane-title { font-weight: 650; font-size: 16px; color: var(--ink); }
.lane-title span { margin-left: 2px; color: var(--accent); }
.legend i { display: inline-block; width: 16px; border-bottom: 2.5px solid var(--ink); margin: 0 5px 4px 0; }
.legend .purple { border-color: var(--accent); }
.legend .gold { border-color: var(--gold); }
.signal { margin-left: auto; border-radius: 5px; font-size: 14px; padding: 3px 12px; font-weight: 650; background: var(--surface-muted); color: var(--ink-muted); }
.up, .buy { color: var(--rise); }
.down, .sell { color: var(--fall); }
.buy, .sell { background: color-mix(in srgb, currentColor 10%, var(--surface)); }
aside { min-width: 0; border-left: 1px solid var(--border); background: color-mix(in srgb, var(--surface-muted) 35%, var(--surface)); padding: 19px 22px; }
.brief { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 7px; font-size: 15px; padding-block: 11px; }
.brief strong { font-size: 17px; font-weight: 620; color: var(--accent-text); }
.brief span { color: var(--ink-muted); }
.brief button { color: var(--accent); font-size: 13px; font-weight: 550; margin-top: 3px; padding-block: 3px; }
.brief button span { color: inherit; }
.brief button:hover { text-decoration: underline; }
.detail { font-size: 15px; line-height: 1.56; }
h2, h3, p, dl, dd { margin: 0; }
h2 { font-size: 20px; color: var(--accent-text); }
h3 { font-size: 16px; }
.detail p { margin: 5px 0; }
.detail dl { display: grid; grid-template-columns: auto 1fr; gap: 6px; margin: 12px 0; font-size: 14px; }
dt { color: var(--ink-muted); }
dd { text-align: right; font-weight: 550; }
.params { display: grid; gap: 7px; padding: 11px 0; margin: 12px 0; border-block: 1px solid var(--border); }
.detail label { gap: 10px; font-size: 14px; }
.detail label b { min-width: 44px; text-align: right; }
.detail .switches button { flex: 1; padding: 5px; }
.lookback-dates { color: var(--ink-muted); font-size: 13px; }
.calculation strong { font-size: 16px; color: var(--accent); }
.go { display: block; width: 100%; padding: 7px; color: var(--accent-text); background: var(--accent-soft); border: 1px solid var(--accent-border); border-radius: 5px; font-size: 14px; font-weight: 550; margin-top: 12px; }
.trial { padding-top: 6px; }
.trial .switches { margin-top: 6px; }
.trial p { font-size: 14px; }
.trial .outcomes { border-top: 1px solid var(--border); padding-top: 11px; }
.sample-line { display: inline-block; width: 22px; border-bottom: 2px dashed var(--gold); vertical-align: middle; }
.stock.inspecting small { color: var(--accent); font-weight: 600; }
@media (max-height: 810px) {
  .detail { padding-block: 12px; }
  .detail dl { margin: 8px 0; }
  .params { padding: 8px 0; margin: 8px 0; }
  .quote { padding-block: 10px; }
}
.key { font-size: 13px; color: var(--ink-muted); padding: 9px 24px; gap: 10px; flex-wrap: wrap; border-top: 1px solid var(--border); }
.key b { font-size: 12px; }
.window { display: inline-block; width: 14px; height: 11px; background: var(--accent-soft); border: 1px solid var(--accent-border); vertical-align: -1px; }
footer { padding: 12px 22px; gap: 26px; border-top: 1px solid var(--border); }
.transport { gap: 4px; }
.transport button { width: 36px; height: 35px; font: 24px/1 system-ui; border-radius: 5px; background: var(--surface-muted); }
.transport select { color: var(--accent-text); font-weight: 620; font-size: 15px; height: 36px; }
.scrub { flex: 1; gap: 13px; font-size: 13px; color: var(--ink-muted); }
.source { text-align: right; color: var(--ink-muted); font-size: 12px; margin-top: 10px; }
@media (max-width: 1110px) {
  .stock { gap: 9px; }
  .actions button { padding-inline: 9px; }
  .legend { gap: 5px 11px; margin-inline: 3px; }
  .teaching .lane { grid-template-columns: minmax(0, 1fr) 283px; }
  .brief, .detail { padding-inline: 15px; }
  .brief strong { font-size: 15px; }
  .ranges { gap: 12px; }
  .switches button { padding-inline: 9px; }
  .quote, footer { padding-inline: 16px; }
  .visual { padding-inline: 10px; }
}
@media (max-width: 940px) {
  .quote { padding: 10px 13px; }
  .stock small { font-size: 13px; }
  .stock strong, .stock b { font-size: 19px; }
  .stock > span { font-size: 13px; }
  .ranges label, .switches button { font-size: 12px; }
  .ranges { gap: 8px; }
  .switches button { padding-inline: 6px; }
  .teaching .lane { grid-template-columns: minmax(0, 1fr) 242px; }
  .detail { font-size: 14px; }
  .detail dl { font-size: 13px; }
  nav { gap: 14px; }
  nav button { font-size: 14px; }
  .legend { gap: 4px 8px; font-size: 12px; }
  .lane-title { font-size: 14px; }
  .key { padding-inline: 13px; }
  footer { gap: 14px; }
}
@media (max-width: 730px) {
  .lab-tools { flex-wrap: wrap; padding: 0; }
  nav { flex-wrap: wrap; }
  .actions { order: -1; }
  .teaching .lane { grid-template-columns: minmax(0, 1fr); }
  .visual { min-height: 300px; }
  .comparing .visual { min-height: 180px; }
  aside { border-left: 0; border-top: 1px solid var(--border); }
  footer { flex-wrap: wrap; }
  .scrub { flex-basis: 100%; order: 1; }
  .stock { flex-wrap: wrap; }
}
</style>
