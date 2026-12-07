# W11｜第一笔程序化模拟交易

沿一笔买单回答三个问题：**会发出什么 → 超时后怎么查 → 查到什么才算核对完。** 三个实验用课程脚本和假券商，安装好环境即可离线跟做。第一节的模拟账户操作可按需复现。

## 准备离线环境

在 VS Code 打开已有的课程代码仓库，更新到包含 `week-11/paper_demo.py` 的版本。已有的 `w02-workbench` 目录可以继续用。从 **Terminal → New Terminal** 打开仓库根目录的集成终端，macOS 用 zsh，Windows 用 WSL 里的 Bash。[课程代码仓库](https://github.com/wxyinucas/ai-agents)

先同步本周的依赖。

~~~bash
uv sync --project week-11 --locked
~~~

在本页目录找到「离线实验准备脚本」，复制整块命令到刚才的终端执行一次。这会在临时目录创建 `w11_lab.py`，并在当前终端设置 `$w11_lab_dir`。接下来的 `price`、`timeout` 和 `close` 都在**同一个终端、同一个仓库根目录**运行。换了终端就重新执行一次准备脚本。

## 一｜确认前，报价变了

### 需求与目标

**卖一价**是当时最低的卖出报价。**买入限价**是一股最多愿意付多少钱，**成交价**是每笔实际成交的价格。

一个买入预览选了每股 5.835 港元的限价。等你确认时，卖一价已经涨到 5.840 港元，其他检查照常通过。先写下你预计程序会用什么价发单，以及此时能否确认买到。

### 给 Agent 的提示词

~~~text
请和我读 week-11/paper_demo.py。假设同一次提交的预览选了 5.835 港元，
到人确认时卖一涨到 5.840，其他检查均通过。
请先让我预测发给券商的价格和能否确认成交。再带我在 main() 找到
第 294 行的 --submit 开关、第 297 行的 parse_args()，以及第 334 行的
if args.submit 分支，看看默认预览和提交分别调用什么。
跟进 submit_once()，先看第 237 行如何调用 preview()，再对照
第 240、251、259–260 行，找出真正发给券商的 submitted_price。
请用我粘贴的假券商实验输出核对。只做离线代码阅读，不连接账户。
~~~

### 运行与核对

~~~bash
PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" price
~~~

找输出最后两行。确认时卖一是 **5.840**，实际提交限价仍是 **5.835**，假券商接单、已成交 **0 股**。第 251 行重新检查报价，第 260 行使用的是第 240 行保存的那次预览价格。

`offline-001` 是假券商给这笔委托的完整订单号（`order_id`），程序用完整号查单。终端显示的 `ne-001` 是它的尾号（`order_suffix`），也就是最后六个字符，便于核对展示的是哪笔单。

### 选做｜用自己的长桥 Demo 账户试一笔

已有长桥账号可以直接登录。还没有模拟账户时，先登录或注册，再选 `Open mock account` 申请。也可以用本页的实测记录完成核对，`W11-01` 是它脱敏后的课堂别名。[长桥账号入口](https://open.longbridge.com/connect)

在凭证页确认页头为 `Demo A/C`（模拟账户），准备这个账户的 App Key、App Secret 和 Access Token。本人只在 VS Code 终端的隐藏提示中填写。[长桥凭证页](https://open.longbridge.com/dashboard/tokens)

1. 在仓库根目录运行查账户。`mode: longbridge_paper` 表示脚本确认了模拟账户。记下 `symbol`（股票代码）和 `shares`（这只股票当前持有的股数）。

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py --account
   ~~~

2. 在 VS Code 打开本地的 `week-11/paper_demo.py`。文件顶部的 `SYMBOL` 固定为中国银行港股。改 `TARGET_LOTS` 为计划买完后总共持有的手数，空仓准备买一手时填 `1`，已有一手准备再补一手时填 `2`。`LIMIT_HKD = None` 时，预览用当时最低的卖出报价。保存后在有下午场的交易日北京时间 13:00 至 15:55 前运行：

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py
   ~~~

   核对 `symbol`、`quantity_shares`（本次委托股数，应等于预览显示的每手股数）、`limit_hkd`（每股买入限价，单位港元）和 `max_notional_hkd`（委托股数乘限价得出的股票价款上限）。`observed_ask_hkd` 是读到的卖一价，`quote_time_hkt` 是行情时间（香港时间），`time_in_force: Day` 表示委托当日有效。确认计划无误后再走下一步。

3. 本人运行提交命令，以它重新打印的预览为准。核对后亲自输入终端给出的 `SUBMIT …` 确认短语。

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py --submit
   ~~~

   记下订单尾号。如果结果不明或需要刷新，在同一台电脑用同一 Demo 账户查原单：

   ~~~bash
   uv run --project week-11 --locked python week-11/paper_demo.py --status
   ~~~

   查单结果里的 `status` 是平台报告的委托状态，`ordered_shares` 是委托股数，`reported_filled_shares` 是截至查询时平台报告的累计成交股数。到长桥投资组合切换至同一模拟账户，可以按订单尾号对照同一笔单。[长桥投资组合](https://trade.longbridge.com/?tab=portfolio)

## 二｜超时以后，能重发吗？

### 需求与目标

两种情形都从提交超时开始。本机先保存了请求，尚未确认券商订单号，因此核对阶段（`stage`）为 `PENDING`（待核对）。程序发单时附上**原备注**（`remark`），这是本机预存的文本标签，缺订单号时用来匹配原单。**请求编号**（`client_request_id`）由程序为提交请求生成，随请求交给券商识别重复请求。

A 按原备注唯一找到一笔买单，平台显示 `New`（新单，仍在挂单），本例累计成交 0 股。B 在这次查询里找不到匹配的原备注。预测每组的**提交调用次数**（程序实际调用券商 `submit_order()` 的次数）、查到的订单号和本机核对阶段。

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

| 查询结果 | 提交调用次数 | 找回的订单号 | 本机核对阶段 |
| --- | ---: | --- | --- |
| A　唯一找到原单 | 1 | `offline-001` | `SUBMITTED`（已记订单号，待结案） |
| B　暂时找不到 | 1 | 待查 | `PENDING`（待核对） |

在第 234–236 行找出拦住重复提交的判断。第 151–161、168–173 行展示了两种查法。有订单号就按号查，缺订单号时用原备注唯一匹配，核对标的、备注和委托数量后才补记订单号。B 的结果表示本次查询没有找到，保留 `PENDING`，继续核查原单。

## 三｜核对完了，买够了吗？

### 需求与目标

找回原单后，分别回答「本机能写 `FINAL`（已结案）吗」和「能确认原定的一手买到了吗」。下面是同一笔 1,000 股买单的三种独立结局，每种都从本机阶段 `SUBMITTED` 开始。

### 给 Agent 的提示词

~~~text
请带我读 paper_demo.py 的 trace_order()，重点对照第 178–182、196–203 行。
我会先根据下表写出每组能否结案、能否确认买到 1,000 股。等我答完再逐项核对。
如果成交额是 5830 港元，现金却少了 5832 港元，指出代码用哪些条件判 FINAL，
以及要补什么记录才能解释差额。只使用离线实验和题面。
~~~

### 运行与核对

平台报告的**终态**表示这张委托已结束，例如 `Filled`（已全成）或 `Canceled`（已撤单）。**成交明细股数**是把同一笔订单的逐笔成交（`executions`）按股数加总，**持仓增量**（`position_delta_shares`）是查询时的持股数减去发单前持股数。

| 平台委托状态 | 委托报累计成交 | 成交明细股数 | 持仓增量 |
| --- | ---: | ---: | ---: |
| ① 已撤单 | 0 | 0 | 0 |
| ② 显示已全成 | 1,000 | 600 | 600 |
| ③ 显示已全成 | 1,000 | 1,000 | 1,000 |

先写判断，再运行：

~~~bash
PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" close
~~~

- **① `FINAL`，买到 0 股。** 订单已结束，两处成交数和持股变化都对得上。
- **② `SUBMITTED`，目标待确认。** 委托报 1,000 股，明细只显示 600 股，要重新查询原委托、成交明细和持仓。
- **③ `FINAL`，买够一手。** 成交额 5,830 港元，现金差 −5,832 港元，表示现金减少 5,832 港元。差的 2 港元需要费用记录或同期流水来解释。

对尚未结案的记录，只有委托到了终态、委托报告的累计成交与逐笔成交加总相符、持仓增量也与成交股数相符，程序才写入 `FINAL`。**成交额**（`execution_value_hkd`）是每笔成交股数乘实际成交价再加总。**现金差**（`observed_cash_delta_hkd`）是查询时的港元现金减发单前港元现金，留作账户核对。

### 用一笔实测记录写小结

`W11-01` 是教师在 2026 年 12 月 3 日 14:57 做过的一笔模拟买单，编号已脱敏。试用两句话报告结果，每句话注明证据。

| 证据 | 内容 |
| --- | --- |
| 发出的买单 | 中国银行港股（`3988.HK`），买 1,000 股，每股限价 5.835 港元，当日有效 |
| 委托和成交 | `W11-01` 已全成，委托报累计成交 1,000 股，逐笔明细合计 1,000 股，每股 5.830 港元 |
| 账户变化 | 持股从 0 股到 1,000 股，港元现金减少 5,830 港元 |

股数用于核对这笔成交。要回答整个账户现在值多少钱，请在长桥查看同一时刻、同一展示币种的净资产。现有脚本用单只股票的持股和港元现金做核对。[长桥账户资产接口](https://open.longbridge.com/docs/trade/asset/account)

## 离线实验准备脚本

~~~bash
w11_lab_dir=$(mktemp -d /tmp/w11-runbook.XXXXXX)
cat > "$w11_lab_dir/w11_lab.py" <<'W11_LAB_PY'
from datetime import datetime
from decimal import Decimal
from pathlib import Path
from re import search
import sys
from tempfile import TemporaryDirectory
from types import SimpleNamespace as Row
from unittest.mock import Mock, patch

import paper_demo as demo

NOW = datetime(2026, 12, 7, 14, 0, tzinfo=demo.HK)
SYMBOL, ORDER_ID = demo.SYMBOL, "offline-001"
QTY, LIMIT, FILL_PRICE = Decimal(1000), Decimal("5.835"), Decimal("5.830")
NEXT_ASK = Decimal("5.840")


def account(trade, shares=0, cash=10000):
    positions = [Row(symbol=SYMBOL, quantity=Decimal(shares))]
    trade.stock_positions.return_value = Row(
        channels=[Row(account_channel="lb_papertrading", positions=positions)])
    trade.account_balance.return_value = [Row(currency="HKD", total_cash=Decimal(cash))]


def order(remark, status="New", filled=0):
    return Row(order_id=ORDER_ID, symbol=SYMBOL, remark=remark, quantity=QTY,
               status=status, executed_quantity=Decimal(filled), price=LIMIT)


def broker_and_quote():
    trade, quote = Mock(), Mock()
    account(trade)
    trade.today_orders.return_value = []
    trade.today_executions.return_value = []
    trade.estimate_max_purchase_quantity.return_value = Row(cash_max_qty=QTY)
    quote.static_info.return_value = [Row(symbol=SYMBOL, currency="HKD", lot_size=1000)]
    quote.quote.return_value = [Row(timestamp=NOW, trade_status=demo.TradeStatus.Normal)]
    quote.depth.side_effect = [Row(asks=[Row(position=1, price=price, volume=QTY)])
                               for price in (LIMIT, NEXT_ASK)]
    return trade, quote


def stopped(action, expected):
    try:
        action()
    except demo.DemoStop as error:
        assert expected in str(error), error
    else:
        raise AssertionError(f"应当停止：{expected}")


def price():
    trade, quote = broker_and_quote()

    def submit(*args, remark, **kwargs):
        trade.order_detail.return_value = order(remark)
        return Row(order_id=ORDER_ID)

    trade.submit_order.side_effect = submit
    demo.submit_once(trade, quote, 1, None)
    report = demo.read_receipts()[0][1]["last_check"]
    posted = trade.submit_order.call_args.kwargs["submitted_price"]
    assert quote.depth.call_count == 2 and posted == LIMIT
    assert report["status"] == "New" and report["reported_filled_shares"] == "0"
    print(f"预览限价={LIMIT}，确认时卖一={NEXT_ASK}，实际提交限价={posted}")
    print("模拟券商已接单，累计成交=0")


def timeout(found):
    trade, quote = broker_and_quote()

    def lose_response(*args, remark, client_request_id, **kwargs):
        _, receipt = demo.read_receipts()[0]
        assert receipt["stage"] == "PENDING"
        assert receipt["remark"] == remark and receipt["client_request_id"] == client_request_id
        trade.order_detail.return_value = order(remark)
        trade.today_orders.return_value = [order(remark if found else "另一笔请求")]
        raise TimeoutError

    trade.submit_order.side_effect = lose_response
    def send():
        demo.submit_once(trade, quote, 1, None)

    stopped(send, "未得到可确认的结果")
    stopped(send, "还有未核对完")
    path, receipt = demo.read_receipts()[0]
    assert receipt["stage"] == "PENDING" and not receipt.get("order_id")
    if found:
        demo.trace_order(trade, path, receipt)
        assert receipt["stage"] == "SUBMITTED" and receipt["order_id"] == ORDER_ID
    else:
        stopped(lambda: demo.trace_order(trade, path, receipt), "无法用本次备注唯一确认")
        assert receipt["stage"] == "PENDING" and not receipt.get("order_id")
    assert trade.submit_order.call_count == 1
    print(f"查回原单={receipt.get('order_id', '待查')}，本机状态={receipt['stage']}，提交次数=1")


def close():
    for status, reported, detailed, shares, cash, expected in (
        ("Canceled", 0, 0, 0, 10000, "FINAL"),
        ("Filled", 1000, 600, 600, 6502, "SUBMITTED"),
        ("Filled", 1000, 1000, 1000, 4168, "FINAL"),
    ):
        trade = Mock()
        account(trade, shares, cash)
        trade.order_detail.return_value = order("demo", status, reported)
        trade.today_executions.return_value = (
            [Row(order_id=ORDER_ID, quantity=Decimal(detailed), price=FILL_PRICE)] if detailed else [])
        receipt = dict(stage="SUBMITTED", order_id=ORDER_ID, remark="demo", quantity=str(QTY),
                       created_at=NOW.isoformat(), limit_hkd=str(LIMIT), before={"shares": "0", "cash_hkd": "10000"})
        _, result = demo.trace_order(trade, demo.STATE_DIR / "close.json", receipt)
        assert receipt["stage"] == expected
        print(f"{status}：累计={reported}，明细={detailed}，持仓增量={shares}，"
              f"本机={expected}，成交额={result['execution_value_hkd']}，现金差={result['observed_cash_delta_hkd']}")


if sys.argv[1:] not in (["price"], ["timeout"], ["close"]):
    raise SystemExit("用法：price | timeout | close")

for record_found in ([True, False] if sys.argv[1] == "timeout" else [None]):
    with (
        TemporaryDirectory() as journal,
        patch.object(demo, "STATE_DIR", Path(journal)),
        patch.object(demo, "datetime", Mock(wraps=datetime, now=Mock(return_value=NOW))),
        patch.object(demo, "sleep"),
        patch.object(demo, "show"),
        patch("builtins.input", side_effect=lambda prompt: search(r"SUBMIT [0-9a-f]+", prompt).group(0)),
    ):
        if record_found is None:
            {"price": price, "close": close}[sys.argv[1]]()
        else:
            timeout(record_found)
W11_LAB_PY
~~~
