# Teaching Hub

一个按“学期 → 课程 → 教学周”组织的公开备课网站。已经进入制作的教学周用 `week.json` 登记真实存在的材料；台本是核心，其余材料按课程需要建立：

新课程或新任务应先阅读 [`docs/prep-system.md`](docs/prep-system.md)，只迁移通用备课方法，不直接继承既有课程内容。

- **Manifest（机器登记）**：说明本周是什么，并登记网站公开的正式材料。
- **Draft（可选临时收件箱）**：接住尚未归位的想法，不作为教学依据。
- **Runbook（台本）**：主要用于课前规划与放行，课中按需展开教师提示。
- **Slides（可选可视化材料）**：具体用于课堂展示还是教师演练，由课程契约说明。
- **Guide（可选学生指南）**：学生需要独立执行、核验和接续时才建立。

首个学期为 `2026-fall`，当前课程包括 AI Agents 与高等数学（上）。AI Agents 的 W1 已形成基线，W2、W3 已进入首版迭代；高等数学已建立 16 周课程地图，W1 已进入首版台本迭代。

## 内容目录

```text
terms/
└── 2026-fall/
    ├── term.json
    ├── templates/
    │   ├── runbook-template.md
    │   └── slides-template.md
    └── courses/
        ├── ai-agents/
        │   ├── course.json
        │   ├── course-design/
        │   └── weeks/
        │       ├── week-01/
        │       ├── week-02/
        │       └── week-03/
        └── calculus-i/
            ├── course.json
            ├── course-design/
            └── weeks/
```

同一学期的模板集中维护；课程可以在 `course-design/` 中声明自己的备课单位和材料职责。课程内容按周组织，周内课次与课时不继续增加目录层级。

`term.json`、`course.json` 与 `week.json` 会被网站自动发现；新增课程或教学周不需要修改 Vue 路由。课程可以在 `course.json.weekMap` 中登记完整课程地图，而不创建空周目录；只有实际存在的 `week.json` 才建立可进入的正式教学周并登记资源。`draft.md` 始终不公开。

要暂时关闭一门课的展示，在 `course.json` 中设置 `"visible": false`。首页将不再列出该课程，课程和材料的旧链接也会显示“未找到课程或材料”。删除该字段即可恢复。这个开关只控制站内展示，构建产物仍可能包含正文和静态文件。

## 本地运行

需要 Node.js 22 或兼容版本：

```bash
npm ci
npm run dev
```

自动检查与生产构建：

```bash
npm run check
```

网站使用 Hash 路由，适合 GitHub Pages 的静态托管。推送到 `main` 后，GitHub Actions 只校验已登记的公开资源并完成生产构建，再发布 `dist/`；完整交互测试在修改程序代码时按需运行。

## 内容契约

台本遵循课程契约，并在结构兼容时复制 [`terms/2026-fall/templates/runbook-template.md`](terms/2026-fall/templates/runbook-template.md) 填写。二级标题划分周内执行区段，三级标题划分推进段；推进段的数量与长度由课程契约决定，排课中的课时边界不必成为内容卡片。总览保留根问题、最低出口与硬收口，展开区域再写讲述提示、活动、转场和 Plan B。

课件以 [`terms/2026-fall/templates/slides-template.md`](terms/2026-fall/templates/slides-template.md) 为常用示例；模板不穷举网站能力。单独一行 `---` 分页，默认是普通内容页。当前布局、分页标记和按课次导航的说明见[模板说明](terms/2026-fall/templates/README.md#slides-布局与标记)。选择展示方式前，按[实现入口](terms/2026-fall/templates/README.md#网站展示能力的查看入口)核对解析器、渲染组件和样式；文档与实现不一致时，以实际行为为准。当前不支持动画、逐项出现、讲者备注、自定义 HTML 或页面级 CSS。

学生指南只承载学生需要独立执行、核验或课后接续的内容。台本决定教师何时推进和如何取舍；Slides 的受众与用途由课程契约说明。不同材料可以有少量有意重复，但同一规则必须只有一个权威出处。

## 网站与课程代码

本仓库按学期聚拢台本、Slides、Guide 与课程设计。新发布的课程实验代码、测试和工具由外部课程仓库统一维护，不在网站另存下载副本：[`ai-agents`](https://github.com/wxyinucas/ai-agents) 承载工作台与独立课堂实验，W3 材料唯一维护在它的 `week-03/` 独立 uv 子项目中；[`ai-agents-project`](https://github.com/wxyinucas/ai-agents-project) 留作后续持续系统，启用时承载相应的逐周任务、模板、公开测试与工具。两个仓库按用途分工，不是复制材料的流水线。Guide 链接相应仓库并说明如何获取、更新和使用；W3 沿用学生 W2 已 clone 的 `ai-agents` 仓库和 Git 历史。旧 Longbridge 教师工具已迁至 `ai-agents-project/course/pilots/longbridge-gate-a/`，暂作历史存放，不纳入当前学生路线；已有 W4 `demo/` 仍随对应课程迭代另行处理。

## 公开边界

本仓库只包含可公开的教学内容与网站源码。行政申请表、历史稿、旧 PDF/Beamer 工具链、生成文件、字体文件、缓存和依赖目录均保留在本地旧档案，不进入本仓库。
