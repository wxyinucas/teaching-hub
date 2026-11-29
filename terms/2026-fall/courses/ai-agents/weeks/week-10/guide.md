# W10｜月度 Toy 与透明回测器

这一轮先回答：**给定买卖信号以后，程序是否正确计算成交、现金、持仓与总资产？**

先用三天合成行情和给定信号核对账本，再接入月度 Toy：**先选对买卖日期，再运行完整回测。** 均线策略与绘图随后加入。

## 准备环境，找到文件

继续使用已有的课程代码仓库。以下以 `~/course/ai-agents` 为例；仓库仍叫 `w02-workbench` 时，替换这一处路径即可，不需要重新 clone。

先在 VS Code 中打开课程仓库，检查 Git 状态并更新材料。有本地改动或合并冲突时，请 Agent 帮助保留自己的工作，再完成更新。

在仓库根目录的终端执行：

```bash
cd ~/course/ai-agents
uv sync --project week-10 --locked
```

本周使用 `week-10/.venv` 中的 Python 3.12，交易日历依赖由 `uv.lock` 固定，`uv sync` 会一并安装。下面的命令都从**课程仓库根目录**运行，由 `--project week-10` 指定环境。

### 提示 VIRTUAL_ENV 与项目环境不一致

这表示当前终端已激活另一个环境；uv 会忽略它，仍使用 W10 环境。先在当前终端运行：

```bash
deactivate
```

若提示没有这个命令，退出原先激活环境的会话，或新建一个未激活旧环境的终端。然后重跑原来的 uv 命令即可；`uv run` 无需手动激活环境。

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
- 共同固定的真实行情：`data/aapl-us-2026-05-29_2026-11-29/`。
  - `raw.json`：保留最近 200 根日 K 的原始响应。
  - `bars.csv`：固定窗口内的行情；`metadata.json`：来源、请求口径、窗口与校验和。
  - `calendar.json`：对应交易日历、时区、包版本与日期序列。

## 取得共同固定的 AAPL 数据

更新课程代码仓库即可取得这批数据，**不用每人重新联网下载**。标的是 `AAPL.US`；固定窗口按交易所当地日期为 `2026-05-29` 至 `2026-11-29`，采用 `NASDAQ` 日历与 `America/New_York` 时区，不复权、常规交易时段。

这批文件位于课程代码仓库的 `data/aapl-us-2026-05-29_2026-11-29/`。`raw.json` 保留最近 200 根日 K；后续策略使用筛选后的 `bars.csv`，共 **127 根**，实际首末交易日为 `2026-05-29` 与 `2026-11-27`。窗口结束日没有交易时，不补造行情。

先离线检查默认批次：

```bash
uv run --project week-10 --locked python week-10/check_market_batch.py
```

应看到 `MARKET_BATCH_CHECK=PASS`、退出码 `0`。教师已完成来源、字段与 OHLC／数值、NASDAQ 日期覆盖、SHA-256 校验和，以及 CSV 与原始响应裁剪结果的一致性核验。后续实验继续读取同一批文件，不随当前日期刷新或覆盖。下面先用合成数据核对规则与账本，再接这份真实行情。

## 先确定预期，再运行演示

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

### 已有输出时如何重跑

默认不覆盖已有目录。保留第一轮结果时，换一个尚不存在的输出目录：

```bash
uv run --project week-10 --locked python week-10/demo_backtest.py --out week-10/outputs/ledger-roundtrip-2
```

确认要更新同一目录中的三份结果时：

```bash
uv run --project week-10 --locked python week-10/demo_backtest.py --overwrite
```

## 检查正确版与故意错误版

### 正确版应通过

```bash
uv run --project week-10 --locked python week-10/check_backtest.py
```

开头两句英文只说明检查范围；是否通过，看末尾的 `ACCOUNTING_CHECK`。正确版应为 `ACCOUNTING_CHECK=PASS`，退出码为 `0`。检查同时覆盖公共账本行为与本周手算答案。发生失败时，先读具体断言中的预期与实际值。

只检查公共组件时使用：

```bash
uv run --project week-10 --locked python -m unittest discover -s project/tests -v
```

### 错误版应被拒绝

```bash
uv run --project week-10 --locked python week-10/check_backtest.py --candidate week-10/faults/omit_holdings.py
```

`--candidate` 指定本次接受检查的实现，不修改公共回测器。这个版本故意把“总资产”算成“现金”，漏掉持仓市值。

- **预期看到失败：** `ACCOUNTING_CHECK=FAIL`，退出码为 `1`；这是测试发现了给定错误。
- **重点看持有日：** 正确总资产为 `50050`，错误版只有现金 `49000`，漏算了 `1050` 的持仓市值。
- **不能只看最终结果：** 全部卖出后，现金与总资产又相等，错误版也能得到最终 `50100`。因此还要核对持仓期间的账本。

通过这轮检查，支持的是**给定信号以后的成交与账户计算**；月度选日由下一轮单独检查，均线判断与策略收益也需要各自的证据。

## 月度 Toy：先检查买卖日期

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

先看动态选日是否与表中日期相符。应先看到 `MONTHLY_DATES=PASS`，再看到 `MONTHLY_BACKTEST=PASS`，最终为 `MONTHLY_CHECK=PASS`、退出码 `0`。检查还应覆盖“15 日休市”“等距选早日”“行情从月中开始”和“缺卖出日”等情况；预期不能由被测选日函数自己生成。

再检查一个故意只向前找卖出日的版本：

```bash
uv run --project week-10 --locked python week-10/check_monthly_toy.py --candidate week-10/faults/only_previous_day.py
```

这条**应当失败**：在合成日历的 13 日与 16 日之间，正确规则选离 15 日更近的 16 日，错误版却选 13 日。应看到 `MONTHLY_DATES=FAIL`、`MONTHLY_CHECK=FAIL`，退出码 `1`；说明检查拒绝了这个错误。

## 用月度信号跑完整回测

日期检查通过后运行：

```bash
uv run --project week-10 --locked python week-10/demo_monthly_toy.py
```

这次信号由月度规则生成，再交给原来的公共回测器。**默认价格明确标为合成数据，不是某只股票的历史行情。** 三轮买卖价分别为 `100 → 110`、`120 → 115`、`80 → 95`，每轮 10 股、零手续费，事先可算出盈亏为 `+100、-50、+150`。最终应为资产 **50,200**、累计盈亏 **200**、实际交易 **6 笔**；把这份预期与程序输出对照。

教师已在 W10 的 uv Python 3.12.14、日历包 5.7.0 环境完成检查与演示；日期、六笔成交和最终资产均与上述预期一致。你仍应核对自己运行产生的文件。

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

### 接入共同固定的真实行情

用同一套规则与回测器读取 AAPL 批次：

```bash
uv run --project week-10 --locked python week-10/demo_monthly_toy.py --batch data/aapl-us-2026-05-29_2026-11-29 --calendar NASDAQ --out week-10/outputs/monthly-aapl-20261129
```

输出仍包括 `plan.csv`、`calendar.json`、`trades.csv`、`daily.csv` 和 `summary.json`。先核对计划日期、跳过原因和实际成交，再查看资产变化。若已生成过这个目录，确认更新原结果时，在命令末尾追加 `--overwrite`；要保留原结果则换一个输出目录。

固定窗口从月末开始，第一月缺少规则所需的买卖行情时应跳过，不能把窗口首日当月初买入日。真实回测用于观察历史行为与表现，不能替代前面的合成规则测试与手算答案。

教师已完成本批次回测：5 月因买卖日未覆盖而跳过，6～11 月完成六轮、12 笔交易。你可以先对照自己的 `plan.csv` 与 `trades.csv`，再查看程序实际输出的资产和盈亏。

### 换成自己的 W9 数据批次

不需要重新联网取数或授权。已有 W9 的 `bars.csv` 与 `metadata.json` 时，替换下面的批次目录与输出目录即可。W9 的 AAPL 使用 `NASDAQ` 日历；选择其他市场时使用对应日历。

```bash
uv run --project week-10 --locked python week-10/demo_monthly_toy.py --batch ~/course/w09-market-data/data/自己的批次名 --calendar NASDAQ --out week-10/outputs/my-monthly-toy
```

程序先把 W9 的 `time` 按市场时区转换成交易日，再选日与回测。来源以批次元数据为准；合成批次不能当作真实行情。下载窗口可能从月中开始，或在卖出日前结束，因此首尾月份可能被跳过：读 `plan.csv` 的原因，不为产生交易改动日期。

教师已用 W9 的合成批次验证读取入口：缺少 1 月 15 日的卖出行情时，保留 `02 → 15` 计划并跳过该月，零交易、资产保持 `50000`。共同真实行情使用上方固定的 AAPL 批次。

### 与 Agent 核验月度规则

```text
读取 week-10/monthly_toy.py、config.json 与 fixtures/monthly-toy.json。
先按规则列出2025年1～3月的买卖日，再用W10的uv环境运行
check_monthly_toy.py和demo_monthly_toy.py，对照计划、实际交易与每日账本。
用三轮买卖价手算盈亏；再试缺买入日或卖出日的输入，确认该月跳过而不挪日期。
沿用公共回测器，保留旧结果，不修改预期或删除断言来迎合结果。
```

## 与 Agent 核验账本

```text
在当前课程仓库核验公共回测器。
先读 week-10/config.json 和 week-10/fixtures/ledger-roundtrip.json，
不运行，先列出三天的现金、股数、总资产与盈亏预期。
使用 week-10 的 uv 环境运行 demo_backtest.py 和 check_backtest.py，
再用 --candidate week-10/faults/omit_holdings.py 检查错误版。
对照手算与实际文件，解释为什么错误版的最终资产看似正确，测试仍应失败。
已有演示输出时先保留它，换一个新目录；不要更改预期或删除断言来迎合结果。
```
