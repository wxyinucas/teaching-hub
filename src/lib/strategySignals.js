export const DEFAULT_OPTIONS = Object.freeze({
  short: 2, long: 3, mean: 5, threshold: 3, channel: 5, source: 'close',
})

// end 是右侧开区间端点。end = i 排除今天，end = i + 1 包含今天。
function averageClose(bars, end, count) {
  if (end < count) return null
  let total = 0
  for (let i = end - count; i < end; i++) total += bars[i].close
  return total / count
}

// 只忽略浮点计算尾差，避免恰好触及 3% 时误判为越界。
function compare(a, b) {
  const tolerance = 1e-12 * Math.max(Math.abs(a), Math.abs(b))
  return Math.abs(a - b) <= tolerance ? 0 : Math.sign(a - b)
}

function crossover(bars, i, { short, long }) {
  const fast = averageClose(bars, i + 1, short)
  const slow = averageClose(bars, i + 1, long)
  const prevFast = averageClose(bars, i, short)
  const prevSlow = averageClose(bars, i, long)
  const ready = prevFast !== null && prevSlow !== null
  let signal = 'hold'
  if (ready) {
    const before = compare(prevFast, prevSlow)
    const now = compare(fast, slow)
    if (before <= 0 && now > 0) signal = 'buy'
    if (before >= 0 && now < 0) signal = 'sell'
  }
  return { fast, slow, prevFast, prevSlow, ready, signal }
}

function reversion(bars, i, { mean, threshold }) {
  const average = averageClose(bars, i, mean)
  if (average === null) {
    return { average, deviation: null, upper: null, lower: null, ready: false, signal: 'hold' }
  }
  const price = bars[i].close
  const deviation = (price / average - 1) * 100
  const upper = average * (1 + threshold / 100)
  const lower = average * (1 - threshold / 100)
  let signal = 'hold'
  if (compare(price, lower) < 0) signal = 'buy'
  if (compare(price, upper) > 0) signal = 'sell'
  return { average, deviation, upper, lower, ready: true, signal }
}

function breakout(bars, i, { channel, source }) {
  if (i < channel) return { upper: null, lower: null, ready: false, signal: 'hold' }
  const previous = bars.slice(i - channel, i)
  const upper = Math.max(...previous.map(bar => source === 'range' ? bar.high : bar.close))
  const lower = Math.min(...previous.map(bar => source === 'range' ? bar.low : bar.close))
  const price = bars[i].close
  const signal = price > upper ? 'buy' : price < lower ? 'sell' : 'hold'
  return { upper, lower, ready: true, signal }
}

// 输入按交易日升序排列。输出逐日给出信号和当时可见的指标，不模拟账户成交。
export function calculateSignals(bars, options = {}) {
  const settings = { ...DEFAULT_OPTIONS, ...options }
  return bars.map((_, i) => ({
    sma: crossover(bars, i, settings),
    mean: reversion(bars, i, settings),
    channel: breakout(bars, i, settings),
  }))
}
