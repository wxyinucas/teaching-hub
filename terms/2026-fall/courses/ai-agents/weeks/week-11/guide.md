# W11｜第一笔程序化模拟交易

沿一笔买单回答三个问题：**会发出什么 → 超时后怎么查 → 查到什么才算核对完。** 三个实验用课程脚本和假券商，安装好环境即可离线跟做。第一节的模拟账户操作可按需复现。

## 准备离线环境

在 VS Code 打开已有的 [课程代码仓库](https://github.com/wxyinucas/ai-agents)，更新到包含 `week-11/paper_demo.py` 的版本。在仓库根目录的集成终端执行：

~~~bash
uv sync --project week-11 --locked
~~~

打开 [W11 台本](#/terms/2026-fall/courses/ai-agents/weeks/week-11/runbook)，在第二课时末尾找到「课前复制｜离线演练脚本」，复制整块命令到上面这个终端执行一次。它只会创建临时文件。下面三个命令都在**同一个终端、同一个仓库根目录**运行。换了终端就再复制一次准备命令。

## 一｜确认前，报价变了

### 需求与目标

一个买入预览选择了每股 5.835 港元。等你确认时，卖方最低报价已经变成 5.840 港元，其他检查照常通过。先写下你预计程序会用什么价发单，以及此时能否确认买到。

### 给 Agent 的提示词

~~~text
请和我读 week-11/paper_demo.py。假设同一次提交的预览选了 5.835 港元，
到人确认时卖一涨到 5.840，其他检查均通过。
请先让我预测发给券商的价格和能否确认成交。然后带我从 preview() 找到
submit_once() 的 submitted_price，重点看第 240、251、259–260 行。
请用我粘贴的假券商实验输出核对。只做离线代码阅读，不连接账户。
~~~

### 运行与核对

~~~bash
PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" price
~~~

找输出最后两行。确认时卖一是 **5.840**，实际提交限价仍是 **5.835**，假券商接单、已成交 **0 股**。第 251 行重新检查报价，第 260 行使用的是第 240 行保存的那次预览价格。

### 选做｜用自己的长桥 Demo 账户试一笔

打开[长桥凭证页](https://open.longbridge.com/dashboard/tokens)，确认页头为 `Demo A/C`。使用这个模拟账户的 App Key、App Secret、Access Token，本人只在 VS Code 终端的隐藏提示中填写。需要注册可参考 [W9 的 Demo 步骤](#/terms/2026-fall/courses/ai-agents/weeks/week-09/guide)。

1. 在仓库根目录运行查账户，看到 `mode: longbridge_paper` 后记下本标的的 `shares`。

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py --account
   ~~~

2. 打开 [参考代码](https://github.com/wxyinucas/ai-agents/blob/main/week-11/paper_demo.py)。文件顶部的 `SYMBOL` 固定为中国银行港股。改 `TARGET_LOTS` 为计划买完后总共持有的手数，空仓准备买一手时填 `1`，已有一手准备再补一手时填 `2`。`LIMIT_HKD = None` 时，预览用当时最低的卖出报价。保存后在有下午场的交易日北京时间 13:00 至 15:55 前运行：

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py
   ~~~

   核对标的、股数、每股限价和金额上限。确认计划无误后再走下一步。

3. 本人运行提交命令，以它重新打印的预览为准。核对后亲自输入终端给出的确认短语。

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py --submit
   ~~~

   记下订单尾号。如果结果不明或需要刷新，在同一台电脑用同一 Demo 账户查原单：

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py --status
   ~~~

   在 [长桥投资组合](https://trade.longbridge.com/?tab=portfolio) 里切到同一模拟账户，可对照同一笔订单的股数和状态。

## 二｜超时以后，能重发吗？

### 需求与目标

两种情形下，终端都在提交时超时，本机已存 `PENDING`，还没有券商订单号。A 在查询里按原备注唯一找到一笔仍未成交的买单，B 在这次查询里找不到原备注。预测每组的提交调用次数、查到的订单号和本机最终状态。

### 给 Agent 的提示词

~~~text
请带我读 paper_demo.py 的 submit_once()、find_order()、trace_order()。
从本机已经写入 PENDING、但提交超时开始。先让我自己判断：
A 查到唯一匹配原备注的订单，成交 0 股；B 暂未查到匹配。
假券商实验会试着重跑一次提交，再查原单。每组真正发给券商几次、
有没有订单号、记录是什么状态？等我给出判断，再用 timeout 的输出与代码核对。
只读取本地文件和离线输出。
~~~

### 运行与核对

~~~bash
PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" timeout
~~~

| 查询结果 | 提交调用次数 | 找回的订单号 | 本机记录 |
| --- | ---: | --- | --- |
| A　唯一找到原单 | 1 | `offline-001` | `SUBMITTED` |
| B　暂时找不到 | 1 | 待查 | `PENDING` |

在第 234–236 行找出拦住重复提交的判断。再在第 151–161、168–173 行找到按原备注查单并补记订单号的步骤。B 只能说明本次查询没找到，平台是否收到还要核实。

## 三｜核对完了，买够了吗？

### 需求与目标

找回原单后，分别回答「本机能写 `FINAL` 吗」和「能确认原定的一手买到了吗」。三组都从还在 `SUBMITTED` 的 1,000 股买单开始。

### 给 Agent 的提示词

~~~text
请带我读 paper_demo.py 的 trace_order()，重点对照第 178–182、196–203 行。
我会先根据下表写出每组能否结案、能否确认买到 1,000 股。等我答完再逐项核对。
如果成交额是 5830 港元，现金却少了 5832 港元，指出代码用哪些条件判 FINAL，
以及要补什么记录才能解释差额。只使用离线实验和题面。
~~~

### 运行与核对

| 平台委托状态 | 委托报已成交 | 明细合计 | 持股增加 |
| --- | ---: | ---: | ---: |
| ① 已撤单 | 0 | 0 | 0 |
| ② 显示已全成 | 1,000 | 600 | 600 |
| ③ 显示已全成 | 1,000 | 1,000 | 1,000 |

先写判断，再运行：

~~~bash
PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" close
~~~

- **① `FINAL`，买到 0 股。** 订单已结束，两处成交数和持股变化都对得上。
- **② `SUBMITTED`，目标待确认。** 委托报 1,000 股，明细只显示 600 股，要刷新这笔订单及其成交记录。
- **③ `FINAL`，买够一手。** 成交额 5,830 港元，现金少了 5,832 港元，差的 2 港元需要费用记录或同期间其他流水来解释。

### 用一笔实测记录写小结

`W11-01` 是教师在 2026 年 12 月 3 日 14:57 做过的一笔模拟买单，编号已脱敏。试用两句话报告结果，每句话注明证据。

| 证据 | 内容 |
| --- | --- |
| 发出的买单 | 中国银行港股（`3988.HK`），买 1,000 股，每股限价 5.835 港元 |
| 委托和成交 | 已全成，逐笔明细合计 1,000 股，每股 5.830 港元 |
| 账户变化 | 持股从 0 股到 1,000 股，港元现金减少 5,830 港元 |

股数用于核对这笔成交。要回答整个账户现在值多少钱，请在长桥查看同一时刻、同一展示币种的净资产。现有脚本用单只股票的持股和港元现金做核对。[长桥账户资产接口](https://open.longbridge.com/docs/trade/asset/account)
