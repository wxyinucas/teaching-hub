<script setup>
import { computed, ref, useId } from 'vue'
import { structureExamQuestion } from '../lib/exams.js'
import { renderNotes } from '../lib/markdown.js'

const props = defineProps({
  question: { type: Object, required: true },
  index: { type: Number, required: true },
  inPaper: Boolean,
})
const open = ref(false)
const answerId = useId()
const label = computed(() => {
  const { year, paperSection, paperNumber, points } = props.question
  const reference = paperSection
    ? paperSection + (paperNumber === null ? '，原卷无题号' : `第 ${paperNumber} 题`)
    : `第 ${props.index + 1} 道题`
  return `${year} 年${reference}，${points} 分`
})
const content = computed(() => {
  const { stem, options, optionColumns } = structureExamQuestion(props.question.source)
  return {
    stem: renderNotes(stem).html,
    options: options.map((option) => ({ label: option.label, html: renderNotes(option.source).html })),
    optionColumns,
  }
})
const solution = computed(() => renderNotes(props.question.answer).html)
</script>

<template>
  <article class="exam-question" :aria-label="label">
    <template v-if="inPaper">
      <span v-if="question.paperNumber !== null" class="exam-number">{{ question.paperNumber }}.</span>
    </template>
    <span v-else-if="question.paperSection" class="exam-source">{{ question.paperSection }}｜{{ question.paperNumber ?? '—' }}</span>
    <div class="exam-tools">
      <span class="exam-score">{{ question.points }} 分</span>
      <button
        v-if="question.answer"
        class="answer-toggle"
        type="button"
        :aria-label="`${open ? '收起答案' : '参考答案'}，${label}`"
        :aria-controls="answerId"
        :aria-expanded="open"
        @click="open = !open"
      >
        {{ open ? '收起答案' : '参考答案' }}
      </button>
    </div>
    <div class="notes-content exam-question-content">
      <div class="exam-question-stem" v-html="content.stem"></div>
      <div v-if="content.options.length" class="exam-options" :class="`exam-options--${content.optionColumns}`">
        <div v-for="option in content.options" :key="option.label" class="exam-option">
          <span class="exam-option-label">{{ option.label }}.</span>
          <div class="exam-option-content" v-html="option.html"></div>
        </div>
      </div>
    </div>
    <div v-if="question.answer" :id="answerId" class="exam-answer notes-content" :hidden="!open">
      <div v-if="open" v-html="solution"></div>
    </div>
  </article>
</template>
