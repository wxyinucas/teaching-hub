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
.demo-scene-nav { margin-top: -6px; margin-bottom: 24px; }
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
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
@media (max-width: 900px) {
  .demo-scene-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  .definite-integral-demo { padding: 22px 16px; }
  .demo-scene-nav button { padding-inline: 8px; }
}
@media (max-width: 460px) {
  .demo-scene-nav { grid-template-columns: 1fr; }
}
</style>
