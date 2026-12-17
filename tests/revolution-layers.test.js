import { afterEach, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import RevolutionSpace from '../src/components/demos/RevolutionSpace.vue'
import { fullTurn } from '../src/lib/revolution.js'

let wrapper
afterEach(() => {
  wrapper?.unmount()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('reuses the shell while slicing and repaints both layers for a new sweep or camera', async () => {
  vi.stubGlobal('ResizeObserver', class {
    observe(el) {
      Object.defineProperties(el, { clientWidth: { value: 540 }, clientHeight: { value: 420 } })
    }
    disconnect() {}
  })
  const closeFace = vi.fn()
  vi.stubGlobal('Path2D', class {
    moveTo() {}
    lineTo() {}
    closePath() { closeFace() }
  })
  const contexts = new Map()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function () {
    if (!contexts.has(this)) contexts.set(this, {
      canvas: this, clearRect: vi.fn(), fill: vi.fn(), setTransform() {}, setLineDash() {},
      beginPath() {}, lineTo() {}, closePath() {}, arc() {}, stroke() {}, strokeText() {}, fillText() {},
      createLinearGradient: () => ({ addColorStop() {} }),
    })
    return contexts.get(this)
  })

  const sweep = { axis: 'x', angle: fullTurn, level: 1 }
  wrapper = mount(RevolutionSpace, { props: { sweep } })
  const layers = wrapper.findAll('canvas')
  expect(layers).toHaveLength(2)
  const [solid, section] = layers
  const shell = contexts.get(solid.element)
  const cut = contexts.get(section.element)
  expect(shell.fill).toHaveBeenCalledWith(expect.any(Path2D))
  expect(closeFace).not.toHaveBeenCalled()

  function expectRedraw(shellChanged) {
    if (shellChanged) expect(shell.clearRect).toHaveBeenCalled()
    else expect(shell.clearRect).not.toHaveBeenCalled()
    expect(cut.clearRect).toHaveBeenCalled()
    shell.clearRect.mockClear()
    cut.clearRect.mockClear()
  }
  expectRedraw(true)
  await wrapper.setProps({ sweep: { ...sweep, level: 0.5 } })
  expectRedraw(false)
  await wrapper.setProps({ sweep: { ...sweep, level: 0.5, axis: 'y' } })
  expectRedraw(true)
  await wrapper.setProps({ sweep: { axis: 'y', level: 0.5, angle: Math.PI } })
  expectRedraw(true)
  await solid.trigger('wheel', { deltaY: -100 })
  expectRedraw(true)

  const paired = { problem: '649', axis: 'x', part: 'both', angle: fullTurn, level: 2 }
  await wrapper.setProps({ sweep: paired })
  expectRedraw(true)
  await wrapper.setProps({ sweep: { ...paired, level: 2.6 } })
  expectRedraw(false)
  await wrapper.setProps({ sweep: { ...paired, part: 'upper', level: 2.6 } })
  expectRedraw(true)
})
