import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createProjectionView } from '../src/lib/projectionView.js'
import { createSurfaceScene } from '../src/lib/surfaceScene.js'

let view
let resize
let disconnect

beforeEach(() => {
  disconnect = vi.fn()
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback) { resize = callback }
    observe() {}
    disconnect = disconnect
  })
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

afterEach(() => {
  view?.dispose()
  view = null
  vi.unstubAllGlobals()
})

function setSize(element, width, height) {
  Object.defineProperties(element, {
    clientWidth: { configurable: true, value: width },
    clientHeight: { configurable: true, value: height },
  })
}

describe('shared orthographic projection', () => {
  it('aligns the end face without stretching it and refreshes on zoom and resize', () => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    setSize(element, 600, 400)
    let project
    view = createProjectionView(element, {
      position: [5, -8, 4.8], span: [4, 4],
      onProject(fn) { project = fn },
    })
    const initial = project(1, 2, 3)
    view.setView('x', 1)
    expect(project(1, 0, 0)[0]).toBeCloseTo(400)
    expect(project(0, 0, 1)[1]).toBeCloseTo(100)
    expect(project(0, -1, 0)[2]).toBeLessThan(project(0, 1, 0)[2])
    view.setView('x', 1.5)
    expect(project(1, 0, 0)[0]).toBeCloseTo(450)
    setSize(element, 200, 400)
    resize()
    expect(project(1, 0, 0)[0]).toBeCloseTo(175)
    expect(project(0, 0, 1)[1]).toBeCloseTo(125)
    setSize(element, 600, 400)
    resize()
    view.setView(null)
    project(1, 2, 3).forEach((v, i) => expect(v).toBeCloseTo(initial[i]))
  })

  it('preserves the spring surface scale, both axes and the canvas fallback', () => {
    const canvas = document.createElement('canvas')
    setSize(canvas, 650, 615)
    const context = {
      setTransform() {}, clearRect() {}, beginPath() {}, lineTo() {}, closePath() {},
      fill: vi.fn(), stroke() {},
    }
    canvas.getContext = type => type === '2d' ? context : null
    let project
    view = createSurfaceScene(canvas, (x, y) => (x * x - y * y) / 2, 2, fn => { project = fn })
    expect(context.fill).toHaveBeenCalled()
    view.setView('x')
    expect(project(1, 0, 0)[0]).toBeCloseTo(325 + 118)
    view.setView('y')
    expect(project(0, 1, 0)[0]).toBeCloseTo(325 + 118)
    expect(project(0, 0, 1)[1]).toBeCloseTo(307.5 - 118)
    view.dispose()
    view = null
    expect(disconnect).toHaveBeenCalledOnce()
  })
})
