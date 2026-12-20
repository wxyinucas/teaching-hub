<script setup>
import { computed, inject, ref, watch } from 'vue'
import { routeLocationKey, routerKey } from 'vue-router'
import CircleExhaustionDemo from './CircleExhaustionDemo.vue'
import LocalRiemannMicroscopeDemo from './LocalRiemannMicroscopeDemo.vue'
import RiemannApproximationDemo from './RiemannApproximationDemo.vue'
import AntiderivativeFamilyDemo from './AntiderivativeFamilyDemo.vue'
import BoundedAreaSlicingDemo from './BoundedAreaSlicingDemo.vue'
import TextbookAreaSlicingDemo from './TextbookAreaSlicingDemo.vue'
import PolarAreaElementDemo from './PolarAreaElementDemo.vue'
import ReflectionSubstitutionDemo from './ReflectionSubstitutionDemo.vue'
import PumpingWorkDemo from './PumpingWorkDemo.vue'
import WaterPressureDemo from './WaterPressureDemo.vue'
import LiftingWorkDemo from './LiftingWorkDemo.vue'
import PowerReflectionDemo from './PowerReflectionDemo.vue'
import GraphPairingDemo from './GraphPairingDemo.vue'
import ReflectionParityDemo from './ReflectionParityDemo.vue'
import RevolutionDemo from './RevolutionDemo.vue'

const route = inject(routeLocationKey, null)
const router = inject(routerKey, null)
const scenes = [
  { id: 'exhaustion', label: '1 · 割圆与上下夹逼', component: CircleExhaustionDemo },
  { id: 'local', label: '2 · 一个小区间内的任取', component: LocalRiemannMicroscopeDemo },
  { id: 'riemann', label: '3 · 任分任取与共同极限', component: RiemannApproximationDemo },
  { id: 'antiderivative-family', label: '4 · 原函数族与积分上限函数', component: AntiderivativeFamilyDemo },
  { id: 'area-slicing', label: '5 · 元素法与区域竖切', component: BoundedAreaSlicingDemo },
  { id: 'textbook-area-slicing', label: '6 · 同一区域的两种切法', component: TextbookAreaSlicingDemo },
  { id: 'polar-area', label: '7 · 极坐标与面积元', component: PolarAreaElementDemo },
  { id: 'reflection-substitution', label: '8 · 反射代换与镜像积分', component: ReflectionSubstitutionDemo },
  { id: 'pumping-work', label: '9 · 抽水做功', component: PumpingWorkDemo },
  { id: 'water-pressure', label: '10 · 半圆端面的水压力', component: WaterPressureDemo },
  { id: 'lifting-work', label: '11 · 两桶水与一池水', component: LiftingWorkDemo },
  { id: 'power-reflection', label: '12 · 幂函数与反函数', component: PowerReflectionDemo },
  { id: 'revolution', label: '13 · 旋转体与动态截面', component: RevolutionDemo },
  { id: 'graph-pairing', label: '14 · 图像配对与整段重合', component: GraphPairingDemo },
  { id: 'reflection-parity', label: '15 · 换个原点看奇偶性', component: ReflectionParityDemo },
]
const sceneIds = scenes.map(({ id }) => id)
const normalizeScene = (value) => (sceneIds.includes(value) ? value : 'exhaustion')
const scene = ref(normalizeScene(route?.query?.scene))
const activeComponent = computed(() => (
  scenes.find(({ id }) => id === scene.value)?.component ?? CircleExhaustionDemo
))

watch(() => route?.query?.scene, (value) => {
  scene.value = normalizeScene(value)
})

function selectScene(value) {
  scene.value = normalizeScene(value)
  if (router && route) {
    router.replace({
      query: {
        ...route.query,
        scene: scene.value === 'exhaustion' ? undefined : scene.value,
      },
    })
  }
}
</script>

<template>
  <section class="definite-integral-demo">
    <nav class="demo-scene-nav" aria-label="定积分概念演示">
      <select aria-label="选择演示场景" :value="scene" @change="selectScene($event.target.value)">
        <option v-for="item in scenes" :key="item.id" :value="item.id">{{ item.label }}</option>
      </select>
      <button
        v-for="item in scenes"
        :key="item.id"
        type="button"
        :data-scene="item.id"
        :class="{ 'is-active': scene === item.id }"
        :aria-current="scene === item.id ? 'page' : undefined"
        @click="selectScene(item.id)"
      >{{ item.label }}</button>
    </nav>

    <KeepAlive>
      <component :is="activeComponent" />
    </KeepAlive>
  </section>
</template>

<style scoped>
.definite-integral-demo {
  max-width: 1180px;
  margin: 0 auto;
  padding: clamp(22px, 3vw, 38px);
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}
.definite-integral-demo :deep(.circle-exhaustion-demo),
.definite-integral-demo :deep(.local-riemann-microscope-demo),
.definite-integral-demo :deep(.riemann-approximation-demo),
.definite-integral-demo :deep(.antiderivative-family-demo),
.definite-integral-demo :deep(.bounded-area-slicing-demo),
.definite-integral-demo :deep(.textbook-area-slicing-demo),
.definite-integral-demo :deep(.polar-area-element-demo),
.definite-integral-demo :deep(.reflection-substitution-demo) {
  max-width: none;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
}
.demo-scene-nav {
  flex-wrap: wrap;
  margin: -6px 0 20px;
}
.demo-scene-nav button { flex-basis: auto; min-height: 34px; padding: 5px 6px; }
.definite-integral-demo:has(.revolution-demo, .graph-pairing-demo, .reflection-parity-demo) { padding: 18px 24px; }
.definite-integral-demo:has(.revolution-demo, .graph-pairing-demo, .reflection-parity-demo) .demo-scene-nav { margin: 0 0 14px; }
:fullscreen .definite-integral-demo:has(.revolution-demo, .graph-pairing-demo, .reflection-parity-demo) .demo-scene-nav { border: 0; }
:fullscreen .definite-integral-demo:has(.revolution-demo, .graph-pairing-demo, .reflection-parity-demo) .demo-scene-nav button { display: none; }
:fullscreen .definite-integral-demo:has(.revolution-demo, .graph-pairing-demo, .reflection-parity-demo) .demo-scene-nav select { display: block; width: 100%; }
.demo-scene-nav select {
  display: none;
  min-width: 0;
  border: 1px solid var(--accent-border);
  border-radius: 5px;
  padding: 7px 10px;
  background: var(--surface);
  color: var(--accent-text);
  font: inherit;
  font-size: 14px;
}
@media (max-width: 1119px), (max-height: 800px) {
  .demo-scene-nav { display: grid; grid-template-columns: minmax(0, 1fr); margin: 0 0 14px; border: 0; }
  .demo-scene-nav button { display: none; }
  .demo-scene-nav select { display: block; }
  .definite-integral-demo { padding: 16px 20px; }
}
@media (max-width: 680px) {
  .definite-integral-demo, .definite-integral-demo:has(.revolution-demo, .graph-pairing-demo, .reflection-parity-demo) { padding: 16px; }
}
</style>
