import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import BacktestLabDemo from '../src/components/demos/BacktestLabDemo.vue'

let demo
beforeEach(() => { demo = mount(BacktestLabDemo) })
afterEach(() => demo.unmount())

const date = () => demo.get('time').text()
const click = text => demo.findAll('button').find(button => button.text() === text).trigger('click')
const entries = () => Object.fromEntries(demo.findAll('dt').map(dt => [dt.text(), dt.element.nextElementSibling.textContent]))
const select = () => demo.get('select[aria-label="当前交易日"]')
const next = () => demo.get('[aria-label="下一交易日"]')

describe('W14 回测演示', () => {
  it('区分收盘信号、次日成交和已持仓不加仓，键盘跨过休市日', async () => {
    expect(date()).toBe('2026-07-01')
    expect(select().findAll('option')).toHaveLength(127)
    expect(demo.findAll('path.trade')).toHaveLength(23)
    expect(entries()).toMatchObject({ '6/30 收盘信号': '观望', 'V1 总资产': '49,981.05' })
    expect(demo.get('aside').text()).toContain('成交 0 股')
    expect(demo.get('aside').text()).toContain('今日收盘信号买入')
    expect(demo.get('aside').text()).toContain('下一个交易日 7/2')

    await next().trigger('click')
    expect(date()).toBe('2026-07-02')
    expect(demo.get('aside').text()).toContain('买入 10 股')
    expect(entries()).toMatchObject({
      '7/1 收盘信号': '买入', 执行前持仓: '0 股', 模拟成交价: '301.55', 现金: '46,965.55',
      持仓市值: '3,086.30', 'V1 总资产': '50,051.85',
    })
    expect(demo.get('aside').text()).toContain('下一个交易日 7/6')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await nextTick()
    expect(date()).toBe('2026-07-06')
    expect(entries()).toMatchObject({ '7/2 收盘信号': '买入', 执行前持仓: '10 股', 未成交原因: '已有持仓，不加仓' })
    expect(demo.get('aside').text()).toContain('成交 0 股')
    await click('11/27')
    expect(next().element.disabled).toBe(true)
    expect(demo.get('aside').text()).toContain('样本到此结束')
  })

  it('将最大回撤的峰谷与初始本金分开，用选中日之前的历史求当日峰值', async () => {
    await click('资产与回撤')
    expect(date()).toBe('2026-07-01')
    expect(demo.findAll('polyline')).toHaveLength(2)
    expect(entries()['峰值 · 6/16']).toBe('50,000.00')
    await click('7/17')
    expect(entries()).toMatchObject({ V1: '50,302.95', 较峰值变动: '0.00', 较本金盈亏: '+302.95' })
    await click('11/6')
    expect(entries()).toMatchObject({
      V1: '49,707.11', 基准: '50,330.85', '峰值 · 7/17': '50,302.95',
      初始本金: '50,000.00', 较峰值变动: '−595.84', 较本金盈亏: '−292.89',
    })
    expect(demo.get('aside').text()).toContain('−1.18%')
    expect(demo.get('aside').text()).toContain('−0.59%')
    await click('复位')
    expect(date()).toBe('2026-07-01')
    expect(demo.get('nav button[aria-pressed=true]').text()).toBe('信号与成交')
  })

  it('区分 7/24 空仓少赚和 7/31 两账户等额下跌，切换视角不丢日期', async () => {
    await click('相对基准')
    await click('7/24')
    expect(entries()).toMatchObject({
      V1: '0.00', 基准: '+113.60', 差额变化: '−113.60',
      'V1 · 0 股': '50,178.80', '7/23 差额': '+55.05', 今日差额: '−58.55',
    })
    await click('7/31')
    expect(entries()).toMatchObject({
      V1: '−245.20', 基准: '−245.20', 差额变化: '0.00',
      'V1 · 10 股': '49,875.45', '7/30 差额': '−120.80', 今日差额: '−120.80',
    })
    await click('信号与成交')
    expect(date()).toBe('2026-07-31')
    expect(demo.get('aside').text()).toContain('今日收盘信号卖出')
  })

  it('悬停只预览，点击固定成交日，成交价保留三位小数，首日不编造前日差额', async () => {
    const chart = demo.get('.chart')
    const move = new MouseEvent('pointermove', { clientX: 0 })
    Object.defineProperty(move, 'pointerType', { value: 'mouse' })
    chart.element.dispatchEvent(move)
    await nextTick()
    expect(date()).toBe('2026-05-29')
    await chart.trigger('pointerleave')
    expect(date()).toBe('2026-07-01')
    await demo.get('path.trade').trigger('click')
    expect(date()).toBe('2026-06-17')
    expect(entries().模拟成交价).toBe('298.215')
    await select().setValue('0')
    expect(demo.get('[aria-label="上一交易日"]').element.disabled).toBe(true)
    await click('相对基准')
    expect(entries()).toMatchObject({ V1: '—', 基准: '—', 差额变化: '—', 今日差额: '0.00' })
  })
})
