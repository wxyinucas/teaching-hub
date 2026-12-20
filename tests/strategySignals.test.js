import { describe, expect, it } from 'vitest'
import { calculateSignals } from '../src/lib/strategySignals.js'

const bars = prices => prices.map(close => ({ close, high: close, low: close }))
const last = (prices, options) => calculateSignals(bars(prices), options).at(-1)

describe('W13 策略信号', () => {
  it('7 月 1 日均线等待、均值回归卖出、通道突破买入，改变高点的定义会改变信号', () => {
    const week = bars([293.08, 275.15, 283.78, 281.74, 289.36, 294.38])
    week[0].high = 299.70
    const { sma, mean, channel } = calculateSignals(week).at(-1)
    expect(sma.signal).toBe('hold')
    expect(sma.prevFast).toBeCloseTo(285.55)
    expect(sma.slow).toBeCloseTo(288.493, 3)
    expect(mean.signal).toBe('sell')
    expect(mean.deviation).toBeCloseTo(3.43)
    expect(channel).toMatchObject({ upper: 293.08, lower: 275.15, signal: 'buy' })
    expect(calculateSignals(week, { source: 'range' }).at(-1).channel.signal).toBe('hold')
  })

  it('历史不足时仍绘制已经能计算的均线，交叉必须有前后两天', () => {
    const { sma, mean, channel } = last([10, 10, 10])
    expect(sma).toMatchObject({ fast: 10, slow: 10, prevSlow: null, ready: false, signal: 'hold' })
    expect(mean).toMatchObject({ average: null, ready: false, signal: 'hold' })
    expect(channel).toMatchObject({ upper: null, ready: false, signal: 'hold' })
    expect(last([10, 10, 10, 11]).sma.signal).toBe('buy')
    expect(last([10, 10, 10, 9]).sma.signal).toBe('sell')
  })

  it('严格突破排除今天和过期的高点，恰好碰线时保持观望', () => {
    expect(last([30, 8, 9, 10, 11, 12, 13]).channel.signal).toBe('buy')
    expect(last([8, 9, 10, 11, 12, 12]).channel.signal).toBe('hold')
    expect(last([8, 9, 10, 11, 12, 8]).channel.signal).toBe('hold')
    expect(last([8, 9, 10, 11, 12, 7]).channel.signal).toBe('sell')
    for (const price of [97, 103]) {
      expect(last([100, 100, price], { mean: 2, threshold: 3 }).mean.signal).toBe('hold')
    }
  })

  it('追加未来行情不改变已经算出的信号与指标', () => {
    const past = bars([7, 3, 6, 9, 1, 5, 8])
    const full = calculateSignals([...past, ...bars([1000, 2])])
    expect(full.slice(0, past.length)).toEqual(calculateSignals(past))
  })
})
