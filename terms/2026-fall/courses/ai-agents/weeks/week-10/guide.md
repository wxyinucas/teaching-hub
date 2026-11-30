# W10｜策略、测试与透明回测

本周完成两项核验：**检查规则是否产生预期的买卖信号，核对程序计算的成交、现金、持仓与总资产。**

先复习 W9 的行情校验，再用三天合成行情核对账本，接上月度 Toy 与 **5／20 均线交叉**。用小样例检查规则，再读取同一份固定 AAPL 数据，通过测试与图形追查具体记录。

| 段落 | 做什么 | 完成证据 |
| --- | --- | --- |
| 一：读数据 | 重跑 W9 校验，核对共同批次 | 两例通过，日期与价格配对、坏输入被拒绝 |
| 二：Toy 回测 | 先核账本，再按月选日 | 手算、选日计划与实际账本对应 |
| 三：均线交叉 | 核验 2／3，再运行 5／20 | 逐日判断与实际成交记录 |
| 四：自己写测试 | 暂回月度规则，构造反例 | 同一测试：正确版过、错误版因日期断言失败 |
| 五：可视化 | 回到第三段保存的 SMA 结果 | 本人记录生成的图与原记录对应 |
| 六：追溯交易 | 从一个成交点读记录与代码 | 说明条件、行动与账户变化 |

每段先复制标题下的“给 Agent 的提示词”，发送给 Agent；进入第二段的月度 Toy 小节时，再发送该小节的提示词。先核对 Agent 列出的计划与预期，再按顺序运行、检查输出文件，保留完成证据。Agent 已执行过同一命令时，直接核对输出，不重复执行。所有操作统一在当前固定课程仓库与 W10 环境中完成。

## 准备环境，找到文件

继续使用 VS Code 已打开的固定课程代码仓库。授课机目录是 `~/course/w02-workbench`；本周所有命令都在课程仓库根目录执行。

先在 VS Code 中打开课程仓库，检查 Git 状态并更新材料。遇到本地改动或合并冲突时，让 Agent 先保留现有工作，再完成更新。

在仓库根目录的终端执行：

```bash
uv sync --project week-10 --locked
```

本周所有课堂操作，包括第一段的数据复习，统一在已打开的课程仓库根目录执行，使用 `week-10/.venv` 中的 Python 3.12。交易日历与 Plotly 绘图依赖由 `uv.lock` 固定，`uv sync` 会一并安装；`--project week-10` 指定本周环境。授课机沿用已有的 `~/course/w02-workbench` 目录。

### 提示 VIRTUAL_ENV 与项目环境不一致

这表示当前终端已激活另一个环境；uv 会忽略它，仍使用 W10 环境。先在当前终端运行：

```bash
deactivate
```

若提示没有这个命令，退出原先激活环境的会话，或新建一个未激活旧环境的终端，再重跑原来的 uv 命令。使用 `uv run` 时，无需手动激活环境。

### 文件位置

先找到这些文件：

- 公共回测器：
  - `project/backtest.py`：接收行情、信号与配置，计算交易和账户变化。
  - `project/tests/test_backtest.py`：公共组件的测试。
- 本周输入与运行入口：
  - `week-10/config.json`：初始资金、计划股数与账户口径。
  - `week-10/fixtures/ledger-roundtrip.json`：三天合成行情与给定信号。
  - `week-10/demo_backtest.py`：运行演示，生成结果文件。
  - `week-10/check_backtest.py`：用独立预期检查实现。
  - `week-10/faults/omit_holdings.py`：故意漏算持仓市值的错误实现。
- 月度 Toy：
  - `week-10/monthly_toy.py`：按交易日历选日并生成信号，复用公共回测器。
  - `week-10/fixtures/monthly-toy.json`：三个月的合成价格样例，不是真实股票行情。
  - `week-10/check_monthly_toy.py`：先核对买卖日期，再检查接入账本的结果。
  - `week-10/demo_monthly_toy.py`：运行完整月度回测并导出文件。
- 均线交叉：
  - `week-10/sma_config.json`：短、长窗口，默认 5／20。
  - `week-10/sma_strategy.py`：计算均线、交叉与信号，复用公共回测器。
  - `week-10/check_sma.py`：小样例与接入回测后的检查。
  - `week-10/demo_sma.py`：在固定 AAPL 批次运行并导出计算与账户记录。
- 共同固定的真实行情：`data/aapl-us-2026-05-29_2026-11-29/`。
  - `raw.json`：保留最近 200 根日 K 的原始响应。
  - `bars.csv`：固定窗口内的行情；`metadata.json`：来源、请求口径、窗口与校验和。
  - `calendar.json`：对应交易日历、时区、包版本与日期序列。

## 第一段｜读懂获取与预处理代码

### 给 Agent 的提示词：数据复习

```text
在当前固定课程仓库根目录，与我一起复习行情校验，不切换项目或环境。
先读 week-09/reference/checks.py、week-10/review_data.py 和其使用的两份样例，
解释日期与价格如何一起排序、为何缺 close 必须拒绝，先列出预期。
然后运行 uv run --project week-10 --locked python week-10/review_data.py，
对照两例实际输出，说明预期 ValueError 为什么也算检查通过。
再运行 uv run --project week-10 --locked python week-10/check_market_batch.py，
核对固定 AAPL 批次的行数、日期与校验结果。只读本地文件，不联网，不改实现或预期。
```

用固定课程项目里的校验代码和样例核对两条约定：**整行排序，不打乱日期与价格；缺少收盘价时明确拒绝，不补造价格。**

### 在固定课程项目中检查

保持在 VS Code 已打开的课程仓库根目录，使用同一个终端执行：

```bash
uv run --project week-10 --locked python week-10/review_data.py
```

程序默认检查仓库已有的 `week-09/reference/checks.py`，读取同一仓库 `week-09/fixtures/` 中的样例。无需携带个人 W9 文件、另建项目或切换 Python 环境；脚本只读本地材料，不联网取数，也不写入项目文件。

先预测两份合成输入，再对照实际输出：

- **乱序记录：** `2025-01-06 → 99`、`2025-01-02 → 100`、`2025-01-03 → 110`。
  - 预期变为 `01-02 → 100`、`01-03 → 110`、`01-06 → 99`；日期与价格一起移动，原输入不变。
- **缺少收盘价：** 第二条 `2025-01-03` 记录没有 `close`。
  - 预期由 `validate_bars` 抛出 `ValueError`；不补零、不忽略这一行，原输入仍不变。
  - 复习脚本捕获这次预期异常，所以看到 `Candidate rejection: ValueError` 后，整轮仍应通过。

核对结果：**`RESULT: PASS (2/2 cases)`**，退出码 `0`。若检查失败，定位失败的样例，比较预期与实际值，不只看最后一行。

### 从文件职责读到调用顺序

- `week-09/reference/fetch_batch.py`：获取响应，调用校验，保存批次。
- `week-09/reference/checks.py`：`validate_bars(rows)` 检查字段和数值，返回规范化的新记录列表。
- `week-10/review_data.py`：加载仓库内固定的校验实现，用两份固定样例检查它。

真实取数分支节选：

```text
fetch_batch.py · main()
├─ subprocess.run(...)      获取 CLI 响应文本
├─ json.loads(raw_text)     解析记录
├─ validate_bars(raw_rows)  检查与规范化
├─ metadata.update(...)    记录实际条数
└─ write_batch(...)         校验成功后保存
```

`json` 是 Python 标准库模块，`loads` 是其中的函数；它将 JSON 文本解析为 Python 对象。本批响应解析后是记录列表 `list`，其中每条记录为 `dict`。解析成功只表示文本格式正确，价格、时间与 OHLC 是否合理还要交给 `validate_bars`。

离线复习不重新走取数流程：

```text
review_data.py · main()
├─ load_candidate(...)     → validate
├─ json.load(...)          → 两份合成样例
├─ validate(unordered)     → 排序、配对与原输入
└─ validate(missing)       → 捕获预期 ValueError
```

这里 `validate` 指向加载的 `validate_bars`。打开 `checks.py`，依次定位缺字段的 `missing`／`raise`、新建字典与 `append`，以及循环外按 `time` 排整行的 `sorted`；代入刚才的日期和价格，核对处理过程。

### 取得共同固定的 AAPL 数据

更新课程代码仓库，直接使用其中的固定批次，**不要重新联网下载行情**。标的是 `AAPL.US`；固定窗口按交易所当地日期为 `2026-05-29` 至 `2026-11-29`，采用 `NASDAQ` 日历与 `America/New_York` 时区，不复权、常规交易时段。

这批文件位于课程代码仓库的 `data/aapl-us-2026-05-29_2026-11-29/`。`raw.json` 保留最近 200 根日 K；后续策略使用筛选后的 `bars.csv`，共 **127 根**，实际首末交易日为 `2026-05-29` 与 `2026-11-27`。窗口结束日没有交易时，不补造行情。

完成复习后，继续在同一课程仓库根目录、同一 W10 环境中检查固定批次：

```bash
uv run --project week-10 --locked python week-10/check_market_batch.py
```

核对结果：`MARKET_BATCH_CHECK=PASS`、退出码 `0`。教师已完成来源、字段与 OHLC／数值、NASDAQ 日期覆盖、SHA-256 校验和，以及 CSV 与原始响应裁剪结果的一致性核验。后续实验继续读取同一批文件，不随当前日期刷新或覆盖。接下来先用合成数据核对规则与账本，再接这份真实行情。

## 第二段｜Toy 策略跑通透明回测器

### 给 Agent 的提示词：三天账本

```text
在当前课程仓库根目录，与我一起核验公共回测器。
所有 Python 命令使用 uv run --project week-10 --locked python。
先读 week-10/config.json 和 week-10/fixtures/ledger-roundtrip.json，
不运行，先列出三天的现金、股数、总资产与盈亏预期。
运行 week-10/demo_backtest.py 和 week-10/check_backtest.py，
再用 --candidate week-10/faults/omit_holdings.py 检查错误版。
对照手算与实际文件，解释为什么错误版的最终资产看似正确，测试仍应失败。
已有演示输出时先保留它，换一个新目录；不要更改预期或删除断言来迎合结果。
```

本段先用**给定信号**核对账本，再让月度规则产生信号。两层分开检查：账本正确不代表选日正确，选日正确也不代表未来盈利。

### 先确定预期，再运行演示

本轮初始资金为 **50,000**，计划买 **10 股**，零手续费。买卖均用当日 `(high + low) / 2` 模拟成交，持仓按每日 `close` 估值；期末不强制卖出。

打开配置和合成样例，先核对这份手算答案：

| 日期与动作 | 现金 | 持仓股数 | 收盘价 | 总资产 | 累计盈亏 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 01-02，按 100 买入 10 股 | 49,000 | 10 | 100 | 50,000 | 0 |
| 01-03，持有 | 49,000 | 10 | 105 | 50,050 | 50 |
| 01-15，按 110 卖出全部持仓 | 50,100 | 0 | 110 | 50,100 | 100 |

- 总资产＝现金＋持仓股数×收盘价。
- 累计盈亏＝总资产－初始资金。
- 这些日期与信号是给定的合成输入，不用于证明月度选日正确。当日高低均价依赖整日信息，是这次模拟的约定。

运行演示：

```bash
uv run --project week-10 --locked python week-10/demo_backtest.py
```

终端会打印每日账本，并生成 `week-10/outputs/ledger-roundtrip/`：

- `trades.csv`：两笔实际模拟交易；核对日期、股数、成交价和交易前后状态。
- `daily.csv`：三条每日记录；现金应为 `49000、49000、50100`，总资产应为 `50000、50050、50100`。
- `summary.json`：最终总资产 `50100`、持仓 `0`、累计盈亏 `100`、交易笔数 `2`。

金额在内核中用 `Decimal` 计算，导出为十进制字符串；股数和交易笔数仍是整数。

#### 已有输出时如何重跑

默认不覆盖已有目录。保留第一轮结果时，换一个尚不存在的输出目录：

```bash
uv run --project week-10 --locked python week-10/demo_backtest.py --out week-10/outputs/ledger-roundtrip-2
```

确认要更新同一目录中的三份结果时：

```bash
uv run --project week-10 --locked python week-10/demo_backtest.py --overwrite
```

### 检查正确版与故意错误版

#### 正确版应通过

```bash
uv run --project week-10 --locked python week-10/check_backtest.py
```

先读具体检查结果，再核对末尾的 `ACCOUNTING_CHECK`。正确版应为 `ACCOUNTING_CHECK=PASS`，退出码为 `0`；开头两句英文只说明检查范围。检查同时覆盖公共账本行为与本周手算答案。若检查失败，定位具体断言，比较预期与实际值。

只检查公共组件时使用：

```bash
uv run --project week-10 --locked python -m unittest discover -s project/tests -v
```

#### 错误版应被拒绝

```bash
uv run --project week-10 --locked python week-10/check_backtest.py --candidate week-10/faults/omit_holdings.py
```

`--candidate` 指定本次接受检查的实现，不修改公共回测器。这个版本故意把“总资产”算成“现金”，漏掉持仓市值。

- **预期看到失败：** `ACCOUNTING_CHECK=FAIL`，退出码为 `1`；这是测试发现了给定错误。
- **重点看持有日：** 正确总资产为 `50050`，错误版只有现金 `49000`，漏算了 `1050` 的持仓市值。
- **不能只看最终结果：** 全部卖出后，现金与总资产又相等，错误版也能得到最终 `50100`。因此还要核对持仓期间的账本。

通过这轮检查，支持的是**给定信号以后的成交与账户计算**；月度选日由下一轮单独检查，均线判断与策略收益也需要各自的证据。

### 月度 Toy：先检查买卖日期

### 给 Agent 的提示词：月度选日与回测

```text
在当前课程仓库根目录，读取 week-10/monthly_toy.py、
week-10/config.json 与 week-10/fixtures/monthly-toy.json。
所有 Python 命令使用 uv run --project week-10 --locked python。
先按规则列出2025年1～3月的买卖日，再用W10的uv环境运行
week-10/check_monthly_toy.py 和 week-10/demo_monthly_toy.py，对照计划、实际交易与每日账本。
用三轮买卖价手算盈亏；结合现有检查解释缺少买卖日为何整月跳过。
再按本段命令接上仓库固定 AAPL 批次，用新输出目录保留本轮结果，不联网。
沿用公共回测器，保留旧结果，不修改预期或删除断言来迎合结果。
```

规则是：**每月第一个交易日买入，离同月 15 日最近的交易日卖出，等距选较早日。** 用完整月份的交易所日历选出这两天，再检查行情是否覆盖；缺买入或卖出日则跳过整轮，不挪到已有行情的第一天或最后一天。只缺月末行情、但买卖两天都有时，可以运行。

默认示例使用 NYSE 日历。先核对这份独立预期：

| 月份 | 买入日 | 卖出日 |
| --- | --- | --- |
| 2025-01 | 2025-01-02 | 2025-01-15 |
| 2025-02 | 2025-02-03 | 2025-02-14 |
| 2025-03 | 2025-03-03 | 2025-03-14 |

```bash
uv run --project week-10 --locked python week-10/check_monthly_toy.py
```

先把动态选日结果与表中日期逐项对照，再核对 `MONTHLY_DATES=PASS`、`MONTHLY_BACKTEST=PASS`，以及最终的 `MONTHLY_CHECK=PASS`、退出码 `0`。同时查看“15 日休市”“等距选早日”“行情从月中开始”和“缺卖出日”的检查结果；不要用被测选日函数生成预期。

再检查一个故意只向前找卖出日的版本：

```bash
uv run --project week-10 --locked python week-10/check_monthly_toy.py --candidate week-10/faults/only_previous_day.py
```

这条**应当失败**：在合成日历的 13 日与 16 日之间，正确规则选离 15 日更近的 16 日，错误版却选 13 日。应看到 `MONTHLY_DATES=FAIL`、`MONTHLY_CHECK=FAIL`，退出码 `1`；说明检查拒绝了这个错误。

### 用月度信号跑完整回测

日期检查通过后运行：

```bash
uv run --project week-10 --locked python week-10/demo_monthly_toy.py
```

这次信号由月度规则生成，再交给原来的公共回测器。**默认价格明确标为合成数据，不是某只股票的历史行情。** 按三轮买卖价 `100 → 110`、`120 → 115`、`80 → 95`，每轮 10 股、零手续费，先手算盈亏：`+100、-50、+150`。再核对程序输出：最终资产 **50,200**、累计盈亏 **200**、实际交易 **6 笔**。

教师已在 W10 的 uv Python 3.12.14、日历包 5.7.0 环境完成检查与演示；日期、六笔成交和最终资产均与上述预期一致。按下面的清单核对本次运行产生的文件。

打开 `week-10/outputs/monthly-toy/`：

- `plan.csv`：每月的买卖日、是否运行，以及跳过原因；先看日期有没有选对。
- `calendar.json`：日历名称、时区、包版本与完整交易日序列；本例日历包为 `pandas-market-calendars==5.7.0`。
- `trades.csv`：实际发生的买卖，核对日期、股数与模拟成交价。
- `daily.csv`：每日的现金、持仓、总资产与盈亏。
- `summary.json`：账户配置与最终汇总。

重跑时默认不覆盖旧目录。要保留原结果，追加 `--out week-10/outputs/monthly-toy-2`；确认更新原目录的结果时执行：

```bash
uv run --project week-10 --locked python week-10/demo_monthly_toy.py --overwrite
```

#### 接入共同固定的真实行情

用同一套规则与回测器读取 AAPL 批次：

```bash
uv run --project week-10 --locked python week-10/demo_monthly_toy.py --batch data/aapl-us-2026-05-29_2026-11-29 --calendar NASDAQ --out week-10/outputs/monthly-aapl-20261129
```

输出仍包括 `plan.csv`、`calendar.json`、`trades.csv`、`daily.csv` 和 `summary.json`。先核对计划日期、跳过原因和实际成交，再查看资产变化。若已生成过这个目录，确认更新原结果时，在命令末尾追加 `--overwrite`；要保留原结果则换一个输出目录。

固定窗口从月末开始，第一月缺少规则所需的买卖行情时应跳过，不能把窗口首日当月初买入日。真实回测用于观察历史行为与表现，不能替代前面的合成规则测试与手算答案。

教师已完成本批次回测：5 月因买卖日未覆盖而跳过，6～11 月完成六轮、12 笔交易。先对照本次输出的 `plan.csv` 与 `trades.csv`，核对跳过月份和成交笔数，再查看资产和盈亏。

本周课堂统一读取上述仓库内固定的 AAPL 批次，不需要另带个人 W9 项目或行情文件。程序按市场时区取得交易日，再选日与回测；首尾月份缺少买卖日行情时，读取 `plan.csv` 中的跳过原因，不为产生交易改动日期。

### 结合结果读几处关键函数

- `monthly_toy.py · select_monthly_dates(session_dates, available_dates)`：完整日历与行情覆盖日期 → 每月买卖计划。找 `min(...距离..., 日期)`，看等距时为什么取较早日；再找缺买卖行情的判断。
- 同文件 `build_monthly_signals(plans)`：只把可运行计划变成买卖信号，不为跳过轮次另找日期。
- `project/backtest.py · run_backtest(bars, signals, config)`：行情、信号与配置 → 成交、逐日账本和汇总。先看空仓与资金约束，再看 `market_value`、`equity`。

正式运行路径节选：

```text
demo_monthly_toy.py · main()
└─ run_monthly_backtest(...)
   ├─ calendar_for_months(...)
   ├─ select_monthly_dates(...)
   ├─ build_monthly_signals(...)
   └─ run_backtest(bars, signals, config)
```

前面的空信号 `run_backtest(bars, {}, config)` 只复用校验；正式回测独立从初资开始，不继承校验过程的账户。**完成本段：** 选一组计划日期和一笔现金／总资产变化，指出对应的保存记录与代码，说明它们如何对应。



## 第三段｜与 Agent 合作实现经典策略

### 给 Agent 的提示词：均线规则与实际运行

```text
在当前课程仓库根目录，先读 week-10/sma_config.json、
week-10/sma_strategy.py、week-10/check_sma.py 与 project/backtest.py。
所有 Python 命令使用 uv run --project week-10 --locked python。
用2/3窗口手算[3,2,1,4,5,2,1]的均线与信号，
确认第4条上穿、第6条下穿，第5条只是持续高于。
运行 week-10/check_sma.py，再运行 week-10/demo_sma.py。
在decisions.csv选一次交叉，对照前后两日均线、实际成交与账户变化，
指出对应的关键代码；沿用公共回测器，已有输出时使用新目录。
保留原始数据和旧输出，不修改预期或删除断言来迎合结果。
```

月度 Toy 按日期行动，这次改为比较近期与较长期的收盘价平均值。默认短窗 **5**、长窗 **20**，按交易记录条数计算；参数在 `week-10/sma_config.json`，账户资金与股数继续使用 `week-10/config.json`。

- **金叉：** 前一日短均线不高于长均线，当日变为高于；空仓时买入。
- **死叉：** 前一日短均线不低于长均线，当日变为低于；卖出实际持仓。
- 其余保持，不重复加仓、不做空。一直高于不等于每天都发生一次上穿；当前刚好相等不触发买卖。

每条均线必须有完整窗口。数据不足时结果留空，不补零；前后两日的短、长均线均有效才比较。默认 5／20 最早从第 **21 条**记录判断交叉。

### 用 2／3 窗口手算

测试另用较小窗口，算法与真实展示相同。输入收盘价为 `[3, 2, 1, 4, 5, 2, 1]`：

| 第几条 | 收盘价 | SMA 2 | SMA 3 | 应有信号 |
| --- | ---: | ---: | ---: | --- |
| 1 | 3 | — | — | 保持，预热 |
| 2 | 2 | 2.5 | — | 保持，预热 |
| 3 | 1 | 1.5 | 2 | 保持，前一日长均线无效 |
| 4 | 4 | 2.5 | 7/3 | 上穿，买入 |
| 5 | 5 | 4.5 | 10/3 | 保持，仍高于而非再次上穿 |
| 6 | 2 | 3.5 | 11/3 | 下穿，卖出 |
| 7 | 1 | 1.5 | 8/3 | 保持 |

运行检查：

```bash
uv run --project week-10 --locked python week-10/check_sma.py
```

核对结果：`SMA_CHECK=PASS`、退出码 `0`。逐项查看手算均值、预热、等号、真正交叉，以及追加未来数据后过去记录是否保持不变的检查，不只看最终收益。

用仓库提供的这七条记录运行小样例：

```bash
uv run --project week-10 --locked python week-10/demo_sma.py --fixture week-10/fixtures/sma-crossover.json --short-window 2 --long-window 3 --out week-10/outputs/sma-hand-example
```

这是明确标为合成的数据，`01-01` 至 `01-07` 只用于编号，不代表真实交易日历。沿用本周账户配置，1 月 4 日按 4 买入 10 股，1 月 6 日按 2 卖出，最终应为 `49980`、盈亏 `-20`。已有这个输出目录时，追加 `--overwrite` 或换目录。

再检查一个把“持续高于”误当“每次都上穿”的版本：

```bash
uv run --project week-10 --locked python week-10/check_sma.py --candidate week-10/faults/only_above.py
```

这条已实测为 `SMA_CHECK=FAIL`、退出码 `1`：上表第 5 条应保持，错误版却再次发出买入信号。即使回测器因已有持仓而忽略这次买入、最终账本仍与手算相同，信号仍不符合规则；所以还要核对决策记录。

### 在固定 AAPL 数据上运行

```bash
uv run --project week-10 --locked python week-10/demo_sma.py
```

默认读取共同 AAPL 批次与 5／20 配置，不重新获取行情。打开 `week-10/outputs/sma-aapl-20261129/`：

- `decisions.csv`：每个交易日当时实际计算的前后均线、交叉、信号，以及实际成交和现金／持仓前后状态；预热值留空。先选一行，解释信号为什么成立或没有成立。
- `trades.csv`：实际发生的买卖；信号出现不保证实际有成交，还要看当日持仓和资金。
- `daily.csv`：每日现金、持仓、市值、总资产与盈亏。
- `summary.json`：数据来源、窗口参数、账户配置与最终结果。

教师已完成 14 项检查与真实批次演示。首个可比较前后两日均线的日期为 `2026-06-29`；全批产生 4 次金叉、3 次死叉，实际成交 7 笔。末尾持有 10 股，现金 `46593.1450` 加持仓市值 `3585.40`，总资产为 `50178.5450`、盈亏 `178.5450`。对照自己的实际文件核验，不能把末尾现金当作总资产。

已有输出时，换 `--out week-10/outputs/sma-aapl-20261129-2` 保留旧结果；确认更新原目录时运行：

```bash
uv run --project week-10 --locked python week-10/demo_sma.py --overwrite
```

沿用此前的模拟成交价和账户口径；期末仍持仓时，以最后收盘价计入总资产，不强制卖出。后续图形读取这些运行记录，不重新计算一份理由。

### 沿同一行记录读代码

打开 `week-10/sma_strategy.py`：

- `calculate_sma(closes, window)`：收盘价与窗口 → 等长均线序列；不足完整窗口为 `None`，不是零。
- `generate_sma_decisions(bars, ...)`：行情与窗口 → 每日均线、交叉与信号。重点看 `ready`、`cross_up`／`cross_down`；把小样例第 4、5 条代入，区分“发生上穿”和“持续高于”。
- `run_sma_backtest(...)`：把信号交给公共回测器，再按日期顺序合并本轮实际账本；信号是请求，成交还要看持仓和资金。

**完成本段：** 核对 2／3 手算与实际信号一致、`SMA_CHECK=PASS`；运行 5／20 整批回测，从 `decisions.csv` 选一条信号，解释判断依据，并在 `trades.csv`／`daily.csv` 中指出对应的成交或保持记录。


## 第四段｜自己写一个能拒绝错误的测试

### 给 Agent 的提示词：一起设计一条测试

```text
在当前固定课程仓库根目录，与我合作完成本段的一条测试。
先读选日需求和 week-10/exercises/test_monthly_intent.py，
暂不读取 week-10/reference/test_monthly_intent.py，不直接给出教师反例。
先解释为什么初始例子区分不了两种规则，让我先提出一个合成月的全部交易日、
固定买卖日期预期与理由，再检查我的理由并协助修改这一条测试。
只改 week-10/exercises/test_monthly_intent.py，不改正确版、错误版或运行器，
不调用被测函数来生成预期。所有 Python 命令使用 uv run --project week-10 --locked python。
用同一个 --test-file 分别检查正确版和 week-10/faults/only_previous_day.py。
核对正确版通过、错误版因买卖日期断言失败；导入或语法错误不算完成。
```

前面运行的是教师准备的测试；这次由你改写**一条测试**，检验程序是否执行了你理解的规则。

这里**暂回月度规则练一条测试，完成后回到第三段保存的 SMA 结果**；不把月度输出与 SMA 输出混用。卖出日是在同月交易日中离 15 日最近的一天，等距取早日。错误版 `only_previous_day.py` 只向 15 日之前找。你的任务是给出一组输入，让这两种做法产生不同答案。

### 先看一条区分不了错误的测试

打开 `week-10/exercises/test_monthly_intent.py`。初始例子设定一个假想月份**只有** `2025-01-02、01-15、01-31` 三个交易日，买卖日预期写成 `01-02`、`01-15`；这不是某个交易所的真实日历。

- `sessions`：这个假想月份的全部交易日。
- `available`：已经取得行情的日期，本例先让三天都有行情。
- `expected`：事先确定的 `(买入日, 卖出日)`；按规则说明这组日期的理由。

在仓库根目录分别检查正确版与错误版：

```bash
uv run --project week-10 --locked python week-10/check_monthly_toy.py --test-file week-10/exercises/test_monthly_intent.py
uv run --project week-10 --locked python week-10/check_monthly_toy.py --test-file week-10/exercises/test_monthly_intent.py --candidate week-10/faults/only_previous_day.py
```

**初始两次都应通过。** 因为 15 日本来就在日历中，这条测试无法区分“找最近日”和“只向前找”。这不表示错误版已经正确，只表示这个例子还不够。

`--test-file` 只运行指定文件中 `StudentDateChecks` 的测试，不混入教师的完整测试。运行器把所选实现交给 `self.select_dates(sessions, available)`；你只改输入、硬编码的预期和解释，不改运行器或被测算法。

### 修改一条，再运行两次

- 自定一个合成日历，让正确规则与错误版选到不同卖出日；构造时考虑“15 日不交易”的情况。
- 在运行前写出买入日、卖出日的固定预期，说明按自然日距离为什么如此；不调用被测函数来生成答案。
- 重跑上面两条命令，保留实际结果：**正确版通过，错误版失败**。若仍然都通过，继续检查输入是否真的能区分规则。

与 Agent 合作完成修改，保留一条测试、预期理由和两次运行结果，并说明这条测试拒绝了什么错误。

### 做完后对照教师参考

参考文件为 `week-10/reference/test_monthly_intent.py`，使用另一份明确标为合成的输入。用相同方式检查：

```bash
uv run --project week-10 --locked python week-10/check_monthly_toy.py --test-file week-10/reference/test_monthly_intent.py
uv run --project week-10 --locked python week-10/check_monthly_toy.py --test-file week-10/reference/test_monthly_intent.py --candidate week-10/faults/only_previous_day.py
```

教师参考已实测：正确版通过，错误版因日期断言 `2025-05-13 != 2025-05-16` 失败。找到这条失败断言，对照固定预期与错误版的实际日期；文件加载或导入出错不算找到了反例。比较自己的反例与教师参考，说明各自的预期理由，保留自己构造的输入。

## 第五段｜把同一份结果放到图上

### 给 Agent 的提示词：把已有结果画出来

```text
在当前固定课程仓库根目录，与我一起展示第三段已保存的 SMA 回测结果。
先确认实际运行目录，检查其中 decisions.csv、trades.csv、daily.csv、summary.json；
不假定结果一定在默认目录，不把月度 Toy 输出当作 SMA 输出。
已有 report.html 就打开并核对；尚未生成时，用
uv run --project week-10 --locked python week-10/plot_backtest.py --run 实际运行目录
生成报告。保留已有文件，不自动使用 --overwrite；需要另存时使用新的 --out。
复用默认 adapter，只读固定行情与同一轮记录，不重跑策略、均线或账本，不联网取数。
逐项检查周/日 K、资产/盈亏切换、持仓和成交点；选一笔与原 CSV 对照，报告实际结果。
```

回到**第三段已经保存的 SMA 运行结果**，让价格、实际买卖、账户与持仓沿同一时间轴对齐。图中值的四个来源是：

- 原行情批次 `bars.csv`：OHLC。
- SMA 运行目录 `decisions.csv`：日频均线与当时判断。
- 同目录 `trades.csv`：实际模拟成交。
- 同目录 `daily.csv`：现金、持仓、总资产与盈亏。

共同批次的展示示例：

![AAPL 固定批次的周 K、日频均线、实际成交、账户与持仓](assets/2026-fall/ai-agents/week-10/backtest-overview.svg)

先完成第三段的 SMA 回测；更新材料后同步新增绘图依赖，再在课程仓库根目录生成报告：

```bash
uv sync --project week-10 --locked
uv run --project week-10 --locked python week-10/plot_backtest.py
```

核对结果：`PLOT_REPORT=PASS`、退出码 `0`。默认输入是共同 AAPL 数据批次与 `week-10/outputs/sma-aapl-20261129/`，输出在同一运行目录：

- `report.html`：可交互的本地报告，内嵌 Plotly，不依赖在线 CDN。
- `plot-data.json`：本次交给图形的统一数据，方便核对字段与来源。

生成报告不重新运行策略，不修改行情或原有 CSV。已有报告时，先确认是否更新这两个派生文件：确认更新后追加 `--overwrite`；保留原报告时，用 `--out` 指定新目录。

### 打开报告，沿时间观察

用本机浏览器打开 `week-10/outputs/sma-aapl-20261129/report.html`。需要通过本地 HTTP 打开时，在另一个终端运行：

```bash
uv run --project week-10 --locked python -m http.server 8000 --bind 127.0.0.1 --directory week-10/outputs/sma-aapl-20261129
```

保持这个终端运行，然后[打开本机回测报告](http://127.0.0.1:8000/report.html)。这是自己电脑生成的文件，不是课程网站上的报告链接；浏览结束后在该终端按 `Ctrl+C` 停止服务。

图中三区共用时间轴：

- **价格：** K 线、日频短／长均线，以及实际发生的买卖点。
- **账户：** 切换总资产或累计盈亏，值直接来自本次账本。
- **持仓：** 查看每天实际持有的股数，联系成交和资产变化。

先从整批概览选一个窗口，联动放大，观察自动切换：显示范围超过 45 个自然日时使用周 K，缩到不超过 45 日时使用日 K。手动查看时，使用报告中的周／日 K 选项。周 K 来自同批日 K 的首开、最高、最低、末收，**日频均线、交易与账户记录保持不变**。

点一根周 K 先缩到该周，再点日 K 或成交点，查看对应的前后均线、交叉判断、实际成交状态与账户前后值。选一笔交易，对照 `decisions.csv` 和 `trades.csv`：改变显示范围后，同一笔的日期、股数、价格和账户值应相同。下一段再沿这笔记录读代码。

教师已在 PC 和 iPad 尺寸完成查看核验：周／日切换、近 1 月范围与成交点记录均通过。用 `2026-08-25` 的买入作对照，核对报告与保存记录中的值一致：10 股、模拟成交价 `310.90`、现金由 `49952.70` 变为 `46843.70`。

### 接入不同格式的结果

行情与回测结果的文件格式相同时，直接使用默认 `week-10/plot_adapter.py`，用 `--batch` 与 `--run` 指定目录。**格式不同时才另写 adapter**，导出：

```python
load_plot_data(batch_dir, run_dir)
```

它返回统一的 `meta`、`bars`、`daily`、`trades`、`decisions`，再通过 `--adapter` 指定该模块；`--batch` 和 `--run` 分别指定行情与回测结果目录。转换只负责字段、日期、单位与记录对应，不重新计算均线、策略或账本。

呈现方式自行选择；展示价格、均线、交易、资产与持仓，并确保能定位同一笔记录。小时 K 留作扩展，本周不从日 K 还原小时行情。

**完成本段：** 用本次运行记录生成图表，对照原 CSV；选中同一笔成交，缩放并切换周／日 K，确认日期、股数、价格与账户值保持不变。格式相同时直接复用默认 adapter。

## 第六段｜从图追溯一次交易

### 给 Agent 的提示词：追溯一笔交易

```text
在当前固定课程仓库，沿实际报告中一笔已有成交与我一起做代码导读。
先确认同一轮 SMA 运行目录，不重新生成策略、交易记录或盈亏。
先对照decisions.csv、trades.csv、daily.csv的同一天，
再定位week-10/sma_strategy.py的generate_sma_decisions、run_sma_backtest，
以及project/backtest.py的实际执行分支。
用记录中的前后均线代入条件，手算一次现金变化，
解释原本的规则与代码实际行为是否一致，并指出依据；只看相关的几行代码。
无成交日的 daily.csv sim_price 只是参考价，用 trades.csv 确认实际成交，不把二者混淆。
```

定位 **AAPL 的 `2026-08-25` 买入**，依次核对图上位置、当时记录与实际代码。读取 `week-10/outputs/sma-aapl-20261129/` 中已保存的 CSV，不要重新运行策略。

![AAPL 的 8 月 17 日至 31 日：日 K、已保存均线与 8 月 25 日买入点](assets/2026-fall/ai-agents/week-10/trade-2026-08-25.svg)

### 在图上定位 8 月 25 日

- 打开上一节生成的 `report.html`，选择日 K，把窗口设为 `2026-08-17 → 2026-08-31`，点“查看”。
- 在“定位一笔成交”中选 `2026-08-25`，找到价格区的买入三角，并对照持仓由 `0 → 10`。
- 先说自己的预期：前一日短均线不高于长均线，今天变为高于，且当前空仓时买入；持续高于不代表每天再买一次。

### 从记录找到买入条件

在 `decisions.csv` 找到 `2026-08-25` 行，对照这四个值：

| 字段 | 含义 | 值 |
| --- | --- | ---: |
| `prev_short_ma` | 前一日短均线 | 311.57 |
| `prev_long_ma` | 前一日长均线 | 313.01 |
| `short_ma` | 当日短均线 | 311.544 |
| `long_ma` | 当日长均线 | 311.501 |

所以前一日 `311.57 ≤ 313.01`，当日 `311.544 > 311.501`；记录应为 `ready=True`、`cross_up=True`、`signal=buy`。

打开 `week-10/sma_strategy.py` 的 `generate_sma_decisions`，把这些值代入当前源码中的两行：

```python
cross_up = bool(ready and previous_short <= previous_long and short_ma > long_ma)
signal = "buy" if cross_up else "sell" if cross_down else "hold"
```

定位同文件的 `calculate_sma`，核对均线取自包含当日在内的最近 5／20 条收盘价；再到 `generate_sma_decisions`，确认 `previous_short`、`previous_long` 取自前一条记录的均线。

### 买入请求如何变成成交与账户变化

同文件的 `run_sma_backtest` 按日期把信号交给公共回测器。打开 `project/backtest.py` 的 `run_backtest`，定位 `if signal == "buy"`：交易前持仓是 0，现金 `49952.70`，计划买 10 股。

模拟价为 `(313.59 + 308.21) / 2 = 310.90`。源码先用资金约束确定实际股数：

```python
affordable = int(cash // sim_price)
executed_shares = min(planned_shares, affordable)
```

资金足够买 10 股，因而 `trades.csv` 同日应记录 `buy`、10 股、价格 `310.90`、现金 `49952.70 → 46843.70`，持仓 `0 → 10`。

再看 `daily.csv`：当日收盘价为 `309.90`，持仓市值 `10 × 309.90 = 3099.00`，总资产为 `46843.70 + 3099.00 = 49942.70`。对应 `run_backtest` 中的 `market_value`、`equity`、`pnl`。

比前一日少的 `10.00` 来自模拟买价与收盘估值价之差；累计盈亏 `-57.30` 还包含此前的 `-47.30`。分别核对“条件成立”“买到多少”和“账面盈亏”，不能只看买入后是否赚钱。

### 再点 8 月 26 日：还高于，为什么没再买

前一日已经 `311.544 > 311.501`，当日仍为 `310.868 > 310.264`。上穿条件的前半段不成立，因此应为 `cross_up=False`、`signal=hold`，没有新成交。

现金仍是 `46843.70`、持仓仍是 10 股；总资产升到 `49978.20`，来自收盘价变为 `313.45`。沿同一个条件和同一份账本，解释一次行动与一次保持。

### 换一笔，说明自己的代码是否表达了原意

在本次生成的图中另选一笔已经发生的成交，沿用所选股票与呈现方式。保留图上日期、对应记录与简短说明，按以下顺序展示：

- 先用一句话说明，希望什么条件触发什么行动。
- 指出图上日期、对应记录，以及实现判断和执行的少量关键代码。
- 代入一次前后均线，或手算一次现金变化，说明实际结果是否符合原意。

若发现规则与实际行为不匹配，指出具体差异，再用第四段的方法构造反例。本段按已有记录完成追溯，不新增整套测试。
