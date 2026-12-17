<script setup>
import { computed, ref } from 'vue'

// A view declares { id, label } and supplies #id and optionally #id-tools.
// Only "space" has a dedicated position. The other views follow the supplied order.
const props = defineProps({
  views: { type: Array, required: true },
  initialVisible: { type: Array, default: null },
})
const selected = ref(props.initialVisible ?? props.views.map(view => view.id))
const visible = computed(() => {
  const ids = props.views.map(view => view.id)
  const active = ids.filter(id => selected.value.includes(id))
  return active.length ? active : ids.slice(0, 1)
})
const planes = computed(() => visible.value.filter(id => id !== 'space'))

function toggle(id) {
  const current = visible.value
  if (!current.includes(id)) selected.value = [...current, id]
  else if (current.length > 1) selected.value = current.filter(item => item !== id)
}
</script>

<template>
  <div v-if="views.length" class="multi-view-layout">
    <div class="view-picker" role="group" aria-label="选择显示的视图">
      <span>显示</span>
      <button
        v-for="view in views" :key="view.id" type="button"
        :data-view-toggle="view.id" :aria-pressed="visible.includes(view.id)"
        :disabled="visible.length === 1 && visible[0] === view.id"
        @click="toggle(view.id)"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16">
          <rect x="1" y="1" width="14" height="14" rx="3" />
          <path v-if="visible.includes(view.id)" d="M4.5 8l2.3 2.5 4.8-5" />
        </svg>
        {{ view.label }}
      </button>
      <slot name="picker-tools" />
    </div>
    <div class="view-grid" :class="{ 'has-space': visible.includes('space') }" :data-planes="planes.length">
      <!-- Keep the camera and user-selected orientation when a view is hidden. -->
      <figure
        v-for="view in views" v-show="visible.includes(view.id)" :key="view.id"
        :data-view="view.id" :class="{ 'first-plane': view.id === planes[0] }"
      >
        <figcaption>
          <strong>{{ view.label }}</strong>
          <slot :name="view.id + '-tools'" />
        </figcaption>
        <div class="view-plot">
          <slot :name="view.id" :visible="visible.includes(view.id)" />
        </div>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.multi-view-layout { container-type: inline-size; }
.view-picker, button, figcaption { display: flex; align-items: center; }
.view-picker { flex-wrap: wrap; gap: 4px 8px; margin-bottom: 10px; font-size: 14px; }
.view-picker span { margin-right: 4px; color: var(--ink-muted); }
button {
  gap: 7px; min-height: 32px; padding: 5px 10px;
  border: 1px solid transparent; border-radius: 6px;
  color: var(--ink-muted); background: transparent;
}
button[aria-pressed="true"] {
  background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent-text);
}
button:not(:disabled):hover { color: var(--accent); border-color: var(--accent); }
button svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.3; }
button[aria-pressed="true"] rect { fill: var(--accent-solid); stroke: var(--accent-solid); }
button path { stroke: var(--on-accent); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.view-grid {
  display: grid; gap: 1px; background: var(--border); border-block: 1px solid var(--border);
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
figure {
  display: grid; grid-template-rows: auto minmax(0, 1fr); margin: 0;
  min-width: 0; background: var(--surface); padding: 6px 10px;
}
figcaption { justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; min-height: 28px; font-size: 15px; }
figcaption strong { font-weight: 600; }
.view-plot { position: relative; min-width: 0; min-height: 0; }
@container (width > 660px) {
  .view-grid {
    height: var(--multi-view-height, clamp(380px, 50vh, 540px));
    grid-template-rows: minmax(0, 1fr);
  }
  [data-view="space"] { grid-area: 1 / 1 / -1 / 2; }
  [data-planes="0"], [data-planes="1"]:not(.has-space) { grid-template-columns: minmax(0, 1fr); }
  [data-planes="3"]:not(.has-space) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .has-space[data-planes="2"], .has-space[data-planes="3"], [data-planes="4"] {
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }
  .has-space:is([data-planes="3"], [data-planes="4"]) {
    grid-template-columns: minmax(0, 1.8fr) repeat(2, minmax(0, 1fr));
  }
  .has-space[data-planes="3"] .first-plane { grid-column: span 2; }
}
@container (max-width: 660px) {
  .view-picker { gap: 4px; }
  button { padding-inline: 7px; }
  .view-grid { grid-auto-rows: clamp(220px, 47cqw, 320px); }
  [data-view="space"] { grid-area: auto / 1 / auto / -1; order: -1; }
  [data-planes="1"] .first-plane, [data-planes="3"] .first-plane { grid-column: 1 / -1; }
  figure { padding-inline: 6px; }
  figcaption { font-size: 14px; }
}
@container (max-width: 400px) {
  .view-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
