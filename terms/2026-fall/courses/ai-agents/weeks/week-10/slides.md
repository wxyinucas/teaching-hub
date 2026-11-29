<!-- lesson: 第一课时：建立共同基准 -->
<!-- layout: columns -->
# 第一段｜读懂获取与预处理代码

合成样例 `unordered.json`：只展示 `time` 的日期与 `close`

<!-- column -->
## 输入

```text
2025-01-06 →  99
2025-01-02 → 100
2025-01-03 → 110
```

<!-- column -->
## 预期：按整行排序

```text
2025-01-02 → 100
2025-01-03 → 110
2025-01-06 →  99
```

<!-- footer -->
日期与价格一起移动；原输入保持不变。

---
<!-- layout: columns -->
# 缺少收盘价时，怎么办？

合成样例 `missing-close.json`：第二条记录缺少 `close`

<!-- column -->
## 输入：只看相关字段

```text
time: 2025-01-03
close: <missing>
```

<!-- column -->
## 预期：明确拒绝

```text
ValueError:
row 2: missing fields close
```

<!-- footer -->
不补零，不忽略这一行；原输入保持不变。

---
<!-- layout: content -->
# 重跑自己的 W9 校验

在自己的 **W9 项目环境** 中运行：

```bash
cd ~/course/w09-market-data
uv run python \
  ~/course/ai-agents/week-10/review_data.py \
  --candidate checks.py
```

成功标志：`RESULT: PASS (2/2 cases)`

<!-- footer -->
按实际位置替换课程仓库路径；预期的缺字段拒绝，也是成功的一部分。

---
<!-- layout: columns -->
# 获取、校验与复习

<!-- column -->
## 获取与保存
**fetch_batch.py**

`week-09/reference/`

请求 CLI → 调用校验 → 保存批次

<!-- column -->
## 校验与规范化
**checks.py**

`week-09/reference/`

`validate_bars(rows)`

返回新列表，或拒绝坏输入

<!-- column -->
## 离线复习
**review_data.py**

`week-10/`

用合成样例检查指定实现

<!-- footer -->
复习脚本不重新取行情，也不写入项目文件。

---
<!-- layout: content -->
# 从取数到批次保存

```text
fetch_batch.py · main()
├─ subprocess.run(...)      取得 CLI 响应
├─ json.loads(raw_text)     解析记录
├─ validate_bars(raw_rows)  检查与规范化
├─ metadata.update(...)    记录实际条数
└─ write_batch(...)         写入新批次
```

<!-- footer -->
真实取数分支节选：校验成功后，才写 `raw.json`、`bars.csv` 与 `metadata.json`。

---
<!-- layout: content -->
# JSON 文本与 Python 对象

```python
import json
raw_text = '[{"close": 100}]'
rows = json.loads(raw_text)
```

字符串 → 列表；列表内的对象 → 字典

<!-- footer -->
结构示例：`json` 是模块，`loads` 是函数；`close` 是键，`100` 是值。完整 K 线还需校验其他字段。

---
<!-- layout: content -->
# 离线复习如何调用校验

```text
review_data.py · main()
├─ load_candidate(path) → validate
├─ json.load(...)       → 两份合成样例
├─ validate(unordered)  → 检查排序与原输入
└─ validate(missing)    → 捕获预期 ValueError
```

<!-- footer -->
`validate` 指向加载的 `validate_bars`：默认教师参考；`--candidate` 切换自己的 `checks.py`。

---
<!-- layout: content -->
# validate_bars：检查与规范化

记录列表 → **规范化的新列表**；坏输入 → **异常**

```python
missing = [name for name in FIELDS if name not in row]
if missing:
    raise ValueError(
        f"row {index}: missing fields "
        f"{', '.join(missing)}"
    )
```

<!-- footer -->
`checks.py` 摘录，仅折行；其余还查时间、重复、有限数值、OHLC 与非负量额。

---
<!-- layout: content -->
# 新建记录，再按整行排序

```python
for index, row in enumerate(rows, start=1):
    normalized = {
        "time": instant.isoformat().replace(
            "+00:00", "Z")
    }
    # … 写入数值字段，检查 OHLC 与量额 …
    result.append(normalized)
return sorted(result, key=lambda row: row["time"])
```

<!-- footer -->
函数体节选，省略其余校验：新建字典；循环内收集，循环后排序。

---
<!-- layout: content -->
# 第二段｜Toy 策略跑通透明回测器

给定买卖信号，先算 **现金、持仓与总资产**。

| 日期 | 操作／模拟价 | 收盘价 |
| --- | --- | --- |
| 01-02 | 买 10 股／100 | 100 |
| 01-03 | 保持 | 105 |
| 01-15 | 卖 10 股／110 | 110 |

<!-- footer -->
三天合成行情；初始 50,000、零费用。先检查账本，暂不检查如何选日。

---
<!-- layout: columns -->
# 月度 Toy：先约定哪天买卖

<!-- column -->
## 日历产生信号
**先选日**

买：每月首个交易日

卖：同月离 15 日最近

等距取较早日

<!-- column -->
## 行情决定能否运行
**再查覆盖**

选定买卖日都要有行情

缺任一天，整轮跳过

不改用下载首日

<!-- footer -->
计划 10 股；高低均价模拟成交，收盘价估值。现金不足缩量，期末不强平。

---
<!-- layout: content -->
# 运行 Toy，留下可核对的记录

在课程仓库根目录运行；随后打开输出记录：

```bash
uv run --project week-10 --locked python \
  week-10/demo_backtest.py --overwrite
uv run --project week-10 --locked python \
  week-10/check_backtest.py
uv run --project week-10 --locked python \
  week-10/demo_monthly_toy.py --overwrite
```

<!-- footer -->
先核对三天账本，再看月度 `plan.csv`、`trades.csv`、`daily.csv`。成功标志：日期、成交和资产都与预期对应。

---
<!-- layout: content -->
# 三天账本：现金和总资产并不相同

| 日期 | 现金 | 持仓 | 总资产 |
| --- | --- | --- | --- |
| 01-02 | 49,000 | 10 | 50,000 |
| 01-03 | 49,000 | 10 | 50,050 |
| 01-15 | 50,100 | 0 | 50,100 |

<!-- footer -->
`outputs/ledger-roundtrip/daily.csv` 的实际记录：第二天没有卖出，但持仓升值已经计入资产。

---
<!-- layout: columns -->
# 合成月度例：日期、成交与盈亏

<!-- column -->
## 日期与价格
**NYSE 日期 · 合成价格**

1 月：02 → 15；100 → 110

2 月：03 → 14；120 → 115

3 月：03 → 14；80 → 95

<!-- column -->
## 独立手算与实际结果
**每轮 10 股**

盈亏：+100、−50、+150

最终资产：50,200

实际：六笔成交，合计 +200

<!-- footer -->
`outputs/monthly-toy/`：日期、账本分别核对；这不是一只真实股票的收益。

---
<!-- layout: columns -->
# 同一规则，接上真实 AAPL

<!-- column -->
## 先看计划
**NASDAQ · 固定半年批次**

5 月应买 01 日、卖 15 日

批次从 05-29 开始

这一轮跳过，不挪日

<!-- column -->
## 再看运行
**其后六轮**

12 笔成交

最终资产：50,546.44

累计盈亏：+546.44

<!-- footer -->
按 Guide 的固定 AAPL 命令运行，查看 `outputs/monthly-aapl-20261129/`；收益不替代规则检查。

---
<!-- layout: columns -->
# Toy 的三个文件，各管什么？

<!-- column -->
## 组织与保存
**demo_monthly_toy.py**

读取配置与行情

调用策略，保存结果

<!-- column -->
## 产生信号
**monthly_toy.py**

完整日历 → 选日

覆盖检查 → 买卖信号

<!-- column -->
## 执行与记账
**project/backtest.py**

信号 → 实际成交

现金、持仓 → 资产

<!-- footer -->
前两份文件在 `week-10/`；共同回测器在 `project/`，不负责决定哪天买卖。

---
<!-- layout: content -->
# 月度规则如何进入回测器？

```text
demo_monthly_toy.py · main()
└─ run_monthly_backtest(...)
   ├─ calendar_for_months(...)
   ├─ select_monthly_dates(...)
   ├─ build_monthly_signals(...)
   └─ run_backtest(bars, signals, config)
```

<!-- footer -->
正式运行路径节选；此前的空信号调用只校验输入。正式调用重新从初资开始，随后导出计划与账本。

---
<!-- layout: content -->
# select_monthly_dates：从整月选日

完整月份的交易日＋行情日期 → 每月买卖计划

```python
target = days[0].replace(day=15)
buy_day = days[0]
sell_day = min(
    days,
    key=lambda day: (abs((day - target).days), day)
)
```

<!-- footer -->
`monthly_toy.py` 摘录，仅折行：先比自然日距离，再比日期；这里的 `days` 来自完整日历。

---
<!-- layout: content -->
# 缺少选定行情，整轮跳过

```python
reasons = []
if buy_day not in available:
    reasons.append("missing_buy_bar")
if sell_day not in available:
    reasons.append("missing_sell_bar")
```

<!-- footer -->
`select_monthly_dates` 节选：有原因则记为 `skipped`；`build_monthly_signals` 跳过该轮，不另找日期。

---
<!-- layout: content -->
# run_backtest：计划买入与实际成交

行情＋信号＋账户配置 → 实际成交与逐日账本

```python
affordable = int(cash // sim_price)
executed_shares = min(planned_shares, affordable)
# … 检查确实买到至少一股 …
cash -= executed_shares * sim_price
position = executed_shares
```

<!-- footer -->
`project/backtest.py` 的空仓买入分支节选：50,000 买 10 股 × 100，现金变 49,000；不足则整数缩量。

---
<!-- layout: content -->
# run_backtest：持仓也属于资产

```python
market_value = position * close
equity = cash + market_value
```

第二天：**49,000 + 10 × 105 = 50,050**

累计盈亏：**50,050 − 50,000 = +50**

<!-- footer -->
源码摘录。尚未卖出，持仓已按收盘价计入总资产；下一段只替换产生信号的规则。

---
<!-- lesson: 第二课时：实现与检验 -->
<!-- layout: columns -->
# 第三段｜与 Agent 合作实现经典策略

<!-- column -->
## 保持共同底座
**行情与账户不变**

同一份 AAPL 日 K

同一个公共回测器

初资 50,000、计划 10 股

<!-- column -->
## 替换信号规则
**收盘价的 SMA 交叉**

真实展示：短 5／长 20

上穿请求买，下穿请求卖

其余保持，不重复加仓

<!-- footer -->
SMA：最近完整窗口的收盘价平均数。先用 2／3 小样例检验规则，再跑完整真实批次。

---
<!-- layout: columns -->
# 上穿一次，还是每天都买？

合成收盘价 `[3, 2, 1, 4, 5, 2, 1]` · 短 2／长 3

<!-- column -->
## 第 3 条
**预热**

短 1.5；长 2

前日长窗缺值 → 保持

<!-- column -->
## 第 4 条
**上穿**

短 2.5；长 7／3

前日 ≤，当日 > → 买

<!-- column -->
## 第 5 条
**持续高于**

短 4.5；长 10／3

前日已 > → 保持

<!-- footer -->
步骤编号，非交易日历。前后四个均值有效才比较；5／20 最早第 21 条。

---
<!-- layout: content -->
# 把规则交给 Agent，把判断留在记录里

> 读 W10 的均线参数、策略和测试。
> 用 2／3 窗口手算七条样例，解释第 4 条买、第 5 条不买。
> 帮我核验实现，再用固定 AAPL 跑 5／20。
> 不改回测器；指出一条决策记录如何对应规则。

<!-- footer -->
留下参数、逐日决策与一条解释；遇到不符时先定位条件，不随结果修改文字规则。

---
<!-- layout: content -->
# 先跑 2／3，再跑 5／20

小样例的完整运行命令见 Guide；真实批次运行：

```bash
uv run --project week-10 --locked python \
  week-10/check_sma.py
uv run --project week-10 --locked python \
  week-10/demo_sma.py --overwrite
```

<!-- footer -->
检查通过后打开 `outputs/sma-aapl-20261129/decisions.csv`：选一行说明前后均线与实际行动。

---
<!-- layout: columns -->
# 小样例：买一次，卖一次

<!-- column -->
## 预期信号
**2／3 · 七条收盘价**

第 4 条：买 10 股 × 4

第 5 条：保持

第 6 条：卖 10 股 × 2

<!-- column -->
## 实际账本
**同一个公共回测器**

买后现金：49,960

卖后现金：49,980

累计盈亏：−20

<!-- footer -->
`outputs/sma-hand-example/`：对照 `decisions.csv` 与 `trades.csv`；样例日期不代表真实市场。

---
<!-- layout: columns -->
# 真实 5／20：信号与成交分别查看

<!-- column -->
## 决策与执行
**固定 AAPL 批次**

首次可判断：06-29

4 次上穿，3 次下穿

7 笔实际成交

<!-- column -->
## 期末账户
**没有强制平仓**

现金：46,593.1450

持仓：10 股，市值 3,585.40

总资产：50,178.5450

<!-- footer -->
对照 `decisions.csv`、`trades.csv`、`summary.json`；末尾现金不等于总资产，历史收益不说明未来。

---
<!-- layout: columns -->
# 均线策略的文件与结果

<!-- column -->
## 运行与参数
**week-10/**

`demo_sma.py` 组织与导出

`sma_config.json` 保存 5／20

`config.json` 保存账户约定

<!-- column -->
## 判断与记录
**week-10/sma_strategy.py**

收盘价 → 均线与信号

公共回测器 → 本轮账本

合并为逐日决策记录

<!-- footer -->
`check_sma.py` 用小样例与固定批次核验；`project/backtest.py` 继续承担执行与记账。

---
<!-- layout: content -->
# 从收盘价到实际账户记录

```text
demo_sma.py · main()
└─ run_sma_backtest(...)
   ├─ generate_sma_decisions(...)
   │  └─ calculate_sma(...) × 2
   ├─ run_backtest(bars, signals, config)
   └─ zip(decisions, result["daily"])
```

<!-- footer -->
正式路径节选；此前空信号调用只校验。正式回测独立初始化账户，之后按日期顺序合并判断与实际账本。

---
<!-- layout: content -->
# calculate_sma：完整窗口才有均值

收盘价列表＋窗口 → 等长均值列表

```python
means = [None] * len(values)
for index in range(window - 1, len(values)):
    means[index] = sum(
        values[index - window + 1:index + 1],
        Decimal(0),
    ) / window
```

<!-- footer -->
`sma_strategy.py` 节选，仅折行；起始校验略。窗口包含当日；不足为 `None`，CSV 留空，不补零。

---
<!-- layout: content -->
# generate_sma_decisions：先确认能比较

```python
ready = all(value is not None for value in (
    short_ma, long_ma,
    previous_short, previous_long
))
```

<!-- footer -->
源码摘录，仅折行。当前与前一条的短、长均线都有效；5／20 第 20 条仅当日长窗完整，第 21 条才能比较。

---
<!-- layout: content -->
# generate_sma_decisions：上穿是一种变化

```python
cross_up = bool(
    ready
    and previous_short <= previous_long
    and short_ma > long_ma
)
```

<!-- footer -->
源码摘录，仅折行。第 4 条：1.5 ≤ 2，随后 2.5 > 7／3；第 5 条前一天已高于，因此不是新上穿。

---
<!-- layout: content -->
# 判断记录与实际执行，合在同一行

```python
"decisions": [
    {**decision, **ledger}
    for decision, ledger
    in zip(decisions, result["daily"])
],
```

<!-- footer -->
`run_sma_backtest` 返回字典节选，仅折行。信号是请求；实际 `status`、现金和持仓来自账本。下一段检查错误规则能否被拒绝。

---
<!-- layout: columns -->
# 第四段｜开发测试，检查诉求是否实现

暂回月度 Toy：**同一条测试，检查两份选日实现**

<!-- column -->
## 已冻结的规则

- 买：每月首个交易日
- 卖：离 15 日最近
- 等距：取较早日

<!-- column -->
## 初始合成月

- 全部交易日：`01-02、01-15、01-31`
- 独立预期：买 `02`，卖 `15`
- 正确版 **PASS**，错误版也 **PASS**

<!-- footer -->
这个输入区分不了“最近日”和“只向前找”；通过测试，还不能说明测试有辨别力。

---
<!-- layout: columns -->
# 让两条规则给出不同答案

修改 `week-10/exercises/test_monthly_intent.py`

<!-- column -->
## 你来决定

- 一个完整的合成月
- 可用行情覆盖选定日期
- 固定买卖日 + 一句依据

<!-- column -->
## 做到什么算成功？

- 正确版：通过
- 错误版：日期断言失败
- 两次输入、预期完全相同

<!-- footer -->
按 Guide 的两条命令切换候选；不改算法，不让算法生成预期，导入错误不算抓到选日错误。

---
<!-- layout: columns -->
# 一份最小反例

假想月份只有三个交易日：`2025-05-01、05-13、05-16`

<!-- column -->
## 独立答案

买入：**05-01**

卖出：**05-16**

16 日距 15 日 **1 天**；13 日距 **2 天**

<!-- column -->
## 切换实现后的实际结果

正确版：`01 → 16`，**PASS**

错误版：`01 → 13`，**FAIL**

失败位置：**实际卖出日 ≠ 固定答案**

<!-- footer -->
参考文件：`week-10/reference/test_monthly_intent.py`。这是完整合成日历，不是真实交易所日历。

---
<!-- layout: content -->
# 测试文件与候选实现如何接起来

```text
check_monthly_toy.py · main()
├─ --test-file → StudentDateChecks
├─ --candidate → select_monthly_dates
├─ 将候选接到 self.select_dates
└─ unittest → 运行同一条测试
```

<!-- footer -->
省略参数解析与加载细节。指定 `--test-file` 时，只运行所选测试，不混入教师整套检查。

---
<!-- layout: content -->
# 固定答案与实际结果比较

**预期来自规则；实际来自本次候选。**

```python
expected = ("2025-05-01", "2025-05-16")
plans = self.select_dates(sessions, available)
self.assertEqual(
    (plans[0]["buy_date"], plans[0]["sell_date"]),
    expected,
)
```

<!-- footer -->
`reference/test_monthly_intent.py` 节选，仅折行。固定输入与答案，才能比较不同实现。

---
<!-- layout: content -->
# 错误规则少看了哪一边？

```python
earlier = [
    day for day in session_dates
    if day.startswith(plan["month"])
    and int(day[-2:]) <= 15
]
plan["sell_date"] = max(earlier)
```

<!-- footer -->
`faults/only_previous_day.py` 节选，仅折行：16 日被排除，只能选 13 日。测试把这个差异暴露出来。

---
<!-- lesson: 第三课时：观察与解释 -->
<!-- layout: columns -->
# 第五段｜可视化策略的历史表现

回到第三段的 **SMA 5／20**：已经运行完毕，现在读取记录。

<!-- column -->
## 输入

- 原行情批次：OHLC
- SMA 运行目录：决策、成交、账本
- 参数与批次来源

<!-- column -->
## 输出

- 价格、均线与实际买卖点
- 总资产／盈亏与持仓
- 可缩放、可定位的离线报告

<!-- footer -->
换展示方式，不重跑策略或账户；周 K 聚合只服务显示。

---
<!-- layout: content -->
# 同一段历史，三种观察

![AAPL 固定批次：周 K、日频均线与实际成交、总资产及持仓](assets/2026-fall/ai-agents/week-10/backtest-overview.svg)

---
<!-- layout: content -->
# 把自己的记录画出来

```bash
uv run --project week-10 --locked \
  python week-10/plot_backtest.py
```

- 打开运行目录中的 `report.html`
- 选一笔成交，对照 `trades.csv` 与 `daily.csv`
- 缩放、切换周／日，再核对同一笔

<!-- footer -->
默认读取共同 AAPL 与第三段 SMA；自选结果按 Guide 指定目录。相同格式直接复用，格式不同时才需要 adapter。

---
<!-- layout: columns -->
# 同一笔交易，换尺度也不改值

共同示例：**AAPL · 2026-08-25**

<!-- column -->
## 先核对原记录

买入 **10 股**

模拟价 **310.90**

现金：`49952.70 → 46843.70`

<!-- column -->
## 再改变显示范围

周 K → 日 K

全窗口 → 8 月局部

同一日期、股数、价格、账户值 **不变**

<!-- footer -->
成功标准是本人记录正确出图并能逐笔核对；小时 K 需要更细数据，另作扩展。

---
<!-- layout: columns -->
# 每条图线从哪里来？

`plot_adapter.py · load_plot_data()` 只读取、对齐已有记录。

<!-- column -->
## 价格与指标

`bars.csv` → OHLC

`decisions.csv` → 日频均线、信号

<!-- column -->
## 行动与账户

`trades.csv` → 实际买卖点

`daily.csv` → 资产、盈亏、持仓

<!-- footer -->
行情取原批次；其余取本次运行目录。均线预热缺值继续留空，不补零、不重算。

---
<!-- layout: content -->
# 从文件到离线报告

```text
plot_backtest.py · main()
├─ plot_adapter.load_plot_data()
└─ backtest_plot.write_report()
   ├─ plot_data.prepare_plot_data()
   └─ report_html() → backtest-report.html
```

<!-- footer -->
调用路径节选：读入 → 核对记录、聚合周 K → 显示；只写 `report.html` 与 `plot-data.json`。

---
<!-- layout: content -->
# 周 K 聚合了什么？

周一自然周：**首开 · 最高 · 最低 · 末收**

```python
current = result[-1]
current["end_date"] = row["date"]
current["dates"].append(row["date"])
# … 最高价、最低价的数值比较省略 …
current["close"] = row["close"]
```

<!-- footer -->
`aggregate_weekly_bars()` 同周分支节选。增加展示用周 K；日频均线、成交与账户仍用原记录。

---
<!-- layout: columns -->
# 第六段｜从图追溯一次交易

从已经保存的结果中，选一笔实际模拟成交。

<!-- column -->
## 先说原意
**条件 → 行动**

什么条件触发买入或卖出？

希望交易多少，受到什么约束？

<!-- column -->
## 再找证据
**图点 → 记录 → 代码**

圈出决策条件与执行分支

代入数值，核对一次计算

<!-- footer -->
完成标志：能解释这一次行动，以及对应的账户变化。

---
<!-- layout: content -->
# 从图中定位 8 月 25 日

![固定 AAPL 批次的 8 月 17 日至 31 日日K、已保存的5与20日均线，以及8月25日实际模拟买入点。](assets/2026-fall/ai-agents/week-10/trade-2026-08-25.svg)

<!-- footer -->
参考图来自同一次回测；实际报告中选日 K、窗口 `08-17 → 08-31`，定位 `08-25`。

---
<!-- layout: content -->
# 8 月 25 日：为什么发出买入信号？

共同 AAPL 批次 · `decisions.csv` · 2026 年

| 指标 | 08-24 | 08-25 |
| --- | ---: | ---: |
| SMA 5 | 311.57 | 311.544 |
| SMA 20 | 313.01 | 311.501 |

<!-- footer -->
前日短线不高于长线 → 当日高于；`ready=True`，`cross_up=True`，请求 `buy`。

---
<!-- layout: content -->
# 一笔买入经过哪些函数？

```text
demo_sma.py · main()
└─ sma_strategy.py · run_sma_backtest(...)
   ├─ generate_sma_decisions(...) → 决策
   └─ backtest.py · run_backtest(...) → 账本
```

<!-- footer -->
正式计算路径节选，前置校验略；随后按日合并决策与本轮实际账本。

---
<!-- layout: content -->
# 上穿条件怎样变成 buy？

```python
cross_up = bool(
    ready
    and previous_short <= previous_long
    and short_ma > long_ma
)
```

<!-- footer -->
`generate_sma_decisions` 节选，仅折行；本日为 `True`，信号选择 `buy`。

---
<!-- layout: content -->
# 从买入请求到实际成交

空仓、现金足够：10 股，现金 `49952.70 → 46843.70`

```python
sim_price = (high + low) / 2
affordable = int(cash // sim_price)
executed_shares = min(planned_shares, affordable)
cash -= executed_shares * sim_price
position = executed_shares
```

<!-- footer -->
`run_backtest` 已通过空仓与股数检查的路径节选；模拟价 `(313.59 + 308.21) / 2 = 310.90`。

---
<!-- layout: content -->
# 为什么当天总资产减少了 10？

```python
market_value = position * close
equity = cash + market_value
```

`46843.70 + 10 × 309.90 = 49942.70`

<!-- footer -->
按 `310.90` 买入，按收盘 `309.90` 估值；累计盈亏 `−57.30` 包含此前 `−47.30`。

---
<!-- layout: content -->
# 8 月 26 日：高于，却没有再次上穿

同一份 `decisions.csv`，移到后一交易日。

| 指标 | 08-25 | 08-26 |
| --- | ---: | ---: |
| SMA 5 | 311.544 | 310.868 |
| SMA 20 | 311.501 | 310.264 |

<!-- footer -->
前日已高于：`cross_up=False`，`hold`；现金、持仓不变，总资产随收盘价升至 `49978.20`。

---
<!-- layout: columns -->
# 本次课回顾

<!-- column -->
## 规则
**想做什么**

明确输入与条件

固定本次实验口径

<!-- column -->
## 测试
**是否照做**

给出独立预期

让错误实现被拒绝

<!-- column -->
## 追溯
**为何这样行动**

定位一笔交易

对照记录与关键代码

<!-- footer -->
历史收益描述这段数据上的表现；执行是否符合原意，由证据回答。
