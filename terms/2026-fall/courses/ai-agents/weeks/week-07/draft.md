# W7 备课草稿

## 已进入材料的设计

主线与课堂步骤见 `runbook.md`，六题的规格、错误代码和检查见学生仓库 `week-07/exercises.ipynb`。本轮改用 NumPy 数值计算，依次观察掩码、广播、窗口聚合、排序索引、向量试步、分组与总体均值。

教师在浏览器 Jupyter 演示，Notebook 保留折叠的 VS Code 步骤。每课时选一道检查题，两人轮流展示输入、停点与实际值、改动和重跑结果。全班对照时由学生口头说明，教师在教师机上照做；本周不做双机共享。

## 已实测

- [x] 两周环境：`week-06`、`week-07` 各自 `uv sync --locked` 通过，`week-07` 能用 NumPy，`week-06` 不装 NumPy。
- [x] `demo.ipynb`：普通运行得到 `直接调用 (6.0, 3.0)` 与 `报告 (6.0, 6.0)`；把 `mean_b` 改成 `mean(group_b)` 后两个检查用例均通过。
- [x] `exercises.ipynb` 六题的 Playground 均按预期失败，六段折叠参考解答均通过各自检查与变式。
- [x] 浏览器 Jupyter 的 Debugger Panel：启用小虫图标（会重启内核）、行号左侧窄条设断点、两次停住、Continue 与 Next 均可用。

## 待实测

- [ ] 确认在投影中能看清 NumPy 数组、`shape` 和布尔掩码。
- [ ] 留意 NumPy 起步说明是否够用，记录学生第一次卡在数组操作还是定位问题。
