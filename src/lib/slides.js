import { renderSlideMarkdown } from './markdown.js'

const directivePattern = /<!--\s*(layout|section|subsection|column|footer|lead|lesson|timer|formulas-title|formulas|table-style)\s*(?::\s*([^>]*?))?\s*-->/gi
const allowedLayouts = new Set(['cover', 'question', 'columns', 'prompt', 'agenda', 'tree', 'exercise', 'content'])
const allowedTableStyles = new Set(['comparison'])

function splitPages(source) {
  const pages = []
  let lines = []
  let fence = null

  for (const line of source.replace(/\r\n?/g, '\n').split('\n')) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)
    if (marker) {
      if (!fence) fence = marker[1][0]
      else if (marker[1][0] === fence) fence = null
    }
    if (!fence && /^\s*---\s*$/.test(line)) {
      pages.push(lines.join('\n').trim())
      lines = []
    } else {
      lines.push(line)
    }
  }
  pages.push(lines.join('\n').trim())
  return pages.filter(Boolean)
}

function directive(source, name) {
  const match = source.match(new RegExp(`<!--\\s*${name}\\s*:\\s*([^>]*?)\\s*-->`, 'i'))
  return match?.[1].trim() ?? ''
}

function stripDirectives(source) {
  return source.replace(directivePattern, '').trim()
}

function readTitle(source, level = 1) {
  const lines = source.split('\n')
  const pattern = new RegExp(`^#{${level}}\\s+(.+?)\\s*$`)
  const index = lines.findIndex((line) => pattern.test(line))
  if (index < 0) throw new Error(`课件页缺少 ${'#'.repeat(level)} 标题。`)
  const title = lines[index].match(pattern)[1]
  lines.splice(index, 1)
  return { title, body: lines.join('\n').trim() }
}

function readSubtitle(source) {
  const lines = source.split('\n')
  const index = lines.findIndex((line) => /^>\s+/.test(line))
  if (index < 0) return { subtitle: '', body: source.trim() }
  const subtitle = lines[index].replace(/^>\s+/, '').trim()
  lines.splice(index, 1)
  return { subtitle, body: lines.join('\n').trim() }
}

function readColumn(source) {
  const clean = stripDirectives(source)
  const { title, body: afterTitle } = readTitle(clean, 2)
  const lines = afterTitle.split('\n')
  const tagIndex = lines.findIndex((line) => line.trim())
  let tag = ''
  if (tagIndex >= 0) {
    const match = lines[tagIndex].trim().match(/^\*\*(.+)\*\*$/)
    if (match) {
      tag = match[1]
      lines.splice(tagIndex, 1)
    }
  }
  return { title, tag, html: renderSlideMarkdown(lines.join('\n')) }
}

function splitFooter(raw) {
  const parts = raw.split(/<!--\s*footer\s*-->/i)
  if (parts.length > 2) throw new Error('一页课件只能有一个 footer。')
  return {
    main: parts[0],
    footerHtml: parts[1] ? renderSlideMarkdown(stripDirectives(parts[1])) : '',
  }
}

function readColumns(raw) {
  const { main, footerHtml } = splitFooter(raw)
  const columnParts = main.split(/<!--\s*column\s*-->/i)
  const prefix = columnParts.shift()
  if (columnParts.length < 2 || columnParts.length > 3) throw new Error('columns 布局只支持两栏或三栏。')
  const { title, body: leadSource } = readTitle(stripDirectives(prefix))
  return {
    title,
    leadHtml: renderSlideMarkdown(leadSource),
    columns: columnParts.map(readColumn),
    footerHtml,
  }
}

function readContent(raw, index, sectionIndex) {
  const { main, footerHtml } = splitFooter(raw)
  const clean = stripDirectives(main)
  const { title, body } = readTitle(clean)
  const tableStyle = directive(raw, 'table-style')
  if (tableStyle && !allowedTableStyles.has(tableStyle)) {
    throw new Error(`不支持的课件表格样式：${tableStyle}`)
  }
  return {
    number: index + 1,
    layout: 'content',
    sectionIndex,
    title,
    html: renderSlideMarkdown(body),
    footerHtml,
    tableStyle,
  }
}

function readExercise(raw, index, sectionIndex) {
  const { main, footerHtml } = splitFooter(raw)
  const formulaParts = main.split(/<!--\s*formulas\s*-->/i)
  const standalone = directive(raw, 'formulas') === 'none'
  if (standalone && (formulaParts.length !== 1 || directive(raw, 'formulas-title'))) {
    throw new Error('单栏课堂题不能同时指定参考栏内容或标题。')
  }
  if (!standalone && formulaParts.length !== 2) throw new Error('课堂题页面须使用一个 formulas 注释分隔题目与积分表。')

  const clean = stripDirectives(formulaParts[0])
  const { title, body } = readTitle(clean)
  if (standalone && !body) throw new Error('单栏课堂题须填写题目正文。')
  const formulaSource = stripDirectives(formulaParts[1] ?? '')
  if (!standalone && !formulaSource) throw new Error('课堂题页面的积分表不能为空。')

  const timerSource = directive(raw, 'timer')
  const timerSeconds = Number(timerSource)
  if (!timerSource || !Number.isInteger(timerSeconds) || timerSeconds < 30 || timerSeconds > 3600) {
    throw new Error('课堂题倒计时须为 30 到 3600 之间的整数秒。')
  }

  const formulaTitle = standalone ? '' : directive(raw, 'formulas-title') || '可能用到的积分表'

  return {
    number: index + 1,
    layout: 'exercise',
    sectionIndex,
    title,
    html: renderSlideMarkdown(body),
    footerHtml,
    formulaHtml: renderSlideMarkdown(formulaSource),
    formulaTitle,
    timerSeconds,
  }
}

export function parseSlides(source) {
  const rawPages = splitPages(source)
  if (!rawPages.length) throw new Error('课件至少需要一页。')
  const sections = rawPages.map((page) => directive(page, 'section')).filter(Boolean)
  const lessonStarts = rawPages.flatMap((page, index) => {
    const label = directive(page, 'lesson')
    return label ? [{ label, startPage: index + 1 }] : []
  })
  if (lessonStarts.length && lessonStarts[0].startPage !== 1) {
    throw new Error('按课次分类的课件须从第一页标记 lesson。')
  }
  const lessons = lessonStarts.map((entry, index) => {
    const endPage = (lessonStarts[index + 1]?.startPage ?? rawPages.length + 1) - 1
    return { ...entry, endPage, count: endPage - entry.startPage + 1 }
  })
  let sectionIndex = -1

  const slides = rawPages.map((raw, index) => {
    const section = directive(raw, 'section')
    if (section) {
      sectionIndex += 1
      if (stripDirectives(raw)) throw new Error('section 页只写 section 注释，不再填写正文。')
      return { number: index + 1, layout: 'section', section, sectionIndex, sections }
    }

    const layout = directive(raw, 'layout') || 'content'
    if (!allowedLayouts.has(layout)) throw new Error(`不支持的课件布局：${layout}`)
    if (layout === 'columns') {
      return { number: index + 1, layout, sectionIndex, ...readColumns(raw) }
    }
    if (layout === 'exercise') return readExercise(raw, index, sectionIndex)
    if (layout === 'content') return readContent(raw, index, sectionIndex)
    if (layout === 'tree') return { ...readContent(raw, index, sectionIndex), layout }

    const clean = stripDirectives(raw)
    const { title, body: afterTitle } = readTitle(clean)
    if (layout === 'cover' || layout === 'question') {
      const { subtitle, body } = readSubtitle(afterTitle)
      return {
        number: index + 1, layout, sectionIndex, title, subtitle,
        html: renderSlideMarkdown(body),
      }
    }
    return {
      number: index + 1, layout, sectionIndex, title,
      html: renderSlideMarkdown(afterTitle),
      copyText: layout === 'prompt' ? afterTitle.trim() : '',
    }
  })

  return { slides, sections, lessons, count: slides.length }
}
