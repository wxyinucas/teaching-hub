const topicTitlePattern = /^%%%\s*(.*?)\s*%%%$/
const yearPattern = /^\\section\*\{(\d{4}) 年\}$/
const questionHeaderPattern = /^\\textbf\{(?:([^{}｜]+)｜(\d+|—) · )?(\d+) 分\}(?:\s+% (topic-only))?$/
const structuralMarkerPattern = /^\\(?:section\*?|textbf)\b/
const mathPattern = /(\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])*\$)/g
const optionMarkerPattern = /(^|\n|　)[ \t]*([A-D])\.[ \t]*/gm

function outsideMath(source, transform) {
  return source
    .split(mathPattern)
    .map((part) => {
      if (!part.startsWith('$')) return transform(part)
      const delimiter = part.startsWith('$$') ? '$$' : '$'
      return `${delimiter}${part.slice(delimiter.length, -delimiter.length).trim()}${delimiter}`
    })
    .join('')
}

export function normalizeExamQuestion(source) {
  const normalized = outsideMath(source, (text) => text
    .replace(/\\underline\{\\hspace\{[^{}]+\}\}/g, '________')
    .replace(/\\quad\b/g, '　')
    .replace(/\\\\(?=[ \t]*(?:\n|$))/g, '  '))
  return normalized.replace(/[ \t]*\n(?=A\.\s)/, '\n\n')
}

export function structureExamQuestion(source) {
  const body = normalizeExamQuestion(source)
  const markers = [...body.matchAll(optionMarkerPattern)]
  if (markers.map((marker) => marker[2]).join('') !== 'ABCD') {
    return { body, stem: body, options: [], optionColumns: 0 }
  }

  const rowLengths = []
  let rowLength = 0
  markers.forEach((marker, index) => {
    const startsRow = index === 0 || marker[1] === '\n' || body[marker.index - 1] === '\n'
    if (startsRow && rowLength) {
      rowLengths.push(rowLength)
      rowLength = 0
    }
    rowLength += 1
  })
  rowLengths.push(rowLength)

  const options = markers.map((marker, index) => ({
    label: marker[2],
    source: body.slice(
      marker.index + marker[0].length,
      markers[index + 1]?.index ?? body.length,
    ).trim(),
  }))

  return {
    body,
    stem: body.slice(0, markers[0].index).trim(),
    options,
    optionColumns: Math.max(...rowLengths),
  }
}

export function parseExamCollection(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const title = lines.find((line) => topicTitlePattern.test(line.trim()))?.trim().match(topicTitlePattern)?.[1] ?? ''
  const years = []
  let yearGroup = null
  let question = null

  function finishQuestion() {
    if (!question) return
    question.source = question.lines.join('\n').trim()
    delete question.lines
    if (!question.source) throw new Error(`${question.year} 年 ${question.points} 分题缺少题干。`)
    yearGroup.questions.push(question)
    question = null
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    const yearMatch = line.match(yearPattern)
    if (yearMatch) {
      finishQuestion()
      const year = Number(yearMatch[1])
      if (years.some((group) => group.year === year)) throw new Error(`${year} 年在真题文件中重复分组。`)
      if (years.length && year <= years.at(-1).year) throw new Error('真题年份必须按时间递增排列。')
      yearGroup = { year, questions: [] }
      years.push(yearGroup)
      continue
    }

    const headerMatch = line.match(questionHeaderPattern)
    if (headerMatch) {
      finishQuestion()
      if (!yearGroup) throw new Error('真题分值必须写在对应年份之后。')
      const paperSection = headerMatch[1]?.trim() ?? ''
      const paperNumber = headerMatch[2] && headerMatch[2] !== '—' ? Number(headerMatch[2]) : null
      const points = Number(headerMatch[3])
      if (paperNumber !== null && paperNumber <= 0) throw new Error('真题原卷题号必须为正数。')
      if (points <= 0) throw new Error('真题分值必须为正数。')
      question = {
        year: yearGroup.year,
        paperSection,
        paperNumber,
        topicOnly: Boolean(headerMatch[4]),
        sourceId: paperSection ? `${yearGroup.year}:${paperSection}:${paperNumber ?? 'unnumbered'}` : null,
        points,
        lines: [],
      }
      continue
    }

    if (line && structuralMarkerPattern.test(line)) {
      throw new Error(`无法识别的真题结构标记：${line}`)
    }

    if (question) {
      question.lines.push(rawLine)
      continue
    }

    if (line && !topicTitlePattern.test(line)) throw new Error(`无法识别的真题结构：${line}`)
  }

  finishQuestion()
  const questionCount = years.reduce((sum, group) => sum + group.questions.length, 0)
  const totalPoints = years.reduce((sum, group) => (
    sum + group.questions.reduce((yearSum, item) => yearSum + item.points, 0)
  ), 0)
  return { title, years, questionCount, totalPoints }
}

// Each manuscript lists original sections in order and keys its answers by sourceId.
// A statement before “### 参考答案” restores a paper that differs from a practice version.
export function assembleExamPapers(collections, manuscripts) {
  const bank = new Map()
  for (const collection of collections) {
    for (const { questions } of collection.years) {
      for (const question of questions) {
        // Supplemental papers are available by topic, outside this archive of complete papers.
        if (question.topicOnly) continue
        const id = question.sourceId
        if (!id || bank.has(id)) throw new Error(`原卷题号缺失或重复：${id}`)
        bank.set(id, question)
      }
    }
  }

  const years = new Set()
  const papers = manuscripts.map((source) => {
    let year
    let questionCount = 0
    let totalPoints = 0
    const sections = source.trim().replace(/\r\n?/g, '\n').split(/^(?=# )/m).map((section) => {
      const [heading, ...items] = section.split(/^## /m)
      if (!heading.startsWith('# ') || !items.length) throw new Error(`试卷大题格式有误：${heading.trim()}`)
      const questions = items.map((item) => {
        const [header, ...body] = item.split('\n')
        const id = header.trim()
        const question = bank.get(id)
        if (!question) throw new Error(`找不到对应题目或题号已使用：${id}`)
        bank.delete(id)
        year ??= question.year
        if (year !== question.year) throw new Error(`试卷年份不一致：${id}`)

        const parts = body.join('\n').trim().split(/^### 参考答案$/m)
        const answer = parts.at(-1).trim()
        const statement = parts.length === 1 ? question.source : parts[0].trim()
        if (!answer || !statement || parts.length > 2) throw new Error(`请检查题面和参考答案：${id}`)
        questionCount++
        totalPoints += question.points
        return { ...question, source: statement, answer }
      })
      return {
        title: heading.slice(2).trim(),
        questions,
        totalPoints: questions.reduce((sum, q) => sum + q.points, 0),
      }
    })
    if (years.has(year)) throw new Error(`${year} 年试卷重复。`)
    years.add(year)
    return { year, sections, questionCount, totalPoints }
  })
  if (bank.size) throw new Error(`下列真题尚未编入试卷：${[...bank.keys()].join('、')}`)
  return papers
}
