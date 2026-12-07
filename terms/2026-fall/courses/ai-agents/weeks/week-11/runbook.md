# W11｜第一笔程序化模拟交易

> 北京时间 13:30–14:20、14:30–15:20 · 两节主课 · Longbridge 港股 Demo

## 知识地图

- 根问题：程序把买单发给长桥以后，我们凭什么说这件事完成了？
- 最低出口：能沿同一笔买单说明发出了什么、超时后怎么找回、哪些证据对齐后可以结案。
- 硬收口：14:10 起只查询和核对。现场最多发一笔模拟单。

- **Road map：确认准备发什么 → 超时后找回原单 → 判断能否结案**
  - 第一节留下发单前持股数，以及已知的订单尾号或待查标记。第二节取走回信，先找回原单，再沿找回的编号判断能否结案。15:30–16:20 留作学生自选离线跟跑或答疑，主课在 15:20 前结束。练习固定用中国银行港股买一手、每股限价 5.835 港元。现场报价和状态按长桥的实际记录读。
  - 课堂用长桥展示平台上的记录，用 VS Code 读代码、跑离线实验。现场单查不全时，用下方的脱敏实测记录 `W11-01` 讲平台部分。

## 本次课 · 从发单到结案

### 0-50 | 程序到底会发什么？

> 13:30–14:20。指出哪行代码真的发单，并核对等人确认时价格或持仓变化会有什么后果。

#### 课前｜打开代码、试到确认提示

- [ ] **打开代码，装好依赖。** 在授课机 VS Code 用 `File → Open Folder…` 打开课程代码仓库，再打开 `week-11/paper_demo.py`。用 `Terminal → New Terminal` 打开仓库根目录的集成终端。macOS 用 zsh，Windows 用 WSL 的 Bash。课前和课上都用这个终端。

  ~~~bash
  uv sync --project week-11 --locked
  ~~~

- [ ] **查 Demo 持仓。** 在凭证页确认 `Demo A/C`（模拟账户）。每次运行在线命令前先暂停投屏，在隐藏提示中输入该账户的 App Key（应用标识）、App Secret（应用密钥）和 Access Token（访问令牌）。查到账户后核对 `mode`（运行模式）为 `longbridge_paper`（长桥模拟盘），记下 `symbol`（股票代码）和 `shares`（当前持股数）。只把要展示的字段摘到 VS Code 临时文本页，再恢复投屏。[长桥凭证页](https://open.longbridge.com/dashboard/tokens)

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py --account
  ~~~

- [ ] **核对预览。** 在代码顶部把 `TARGET_LOTS`（买完后希望总共持有的手数）设好。空仓买一手填 `1`，已有一手再买一手填 `2`。保留 `LIMIT_HKD = None`（让程序取预览时的卖一价作为每股买入限价），保存文件。在有下午场的交易日北京时间 13:00 至 15:55 前运行，核对 `symbol`（股票代码）、`quantity_shares`（本次委托股数，恰好一手）、`limit_hkd`（每股最高买价，单位港元）、`max_notional_hkd`（股数乘限价得出的股票价款上限）。

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py
  ~~~

- [ ] **试到确认提示就停。** 预览通过后单独运行这条命令。它会重新预览，`SUBMIT …` 是授权程序发出本次委托的人工确认短语。预演时看到它就按 **`Ctrl+C`**。在长桥投资组合打开同一个 Demo 账户的订单列表，留作上课核对回执。[长桥投资组合](https://trade.longbridge.com/?tab=portfolio)

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py --submit
  ~~~

- [ ] **准备两节课共用的展示页。** 在 VS Code 开一个临时文本页，让学生沿同一笔 Demo 买单看清楚「计划买什么、平台实际做了什么」。第一节先记委托股数、限价和发单前持股，再补订单尾号（完整订单号的最后六个字符）或「待查」、当时能确认的成交股数。第二节回到这页，按同一笔订单核对委托、逐笔成交和持仓变化。现场预览或查单受阻时，把这四行实测记录贴进展示页。`W11-01` 是这笔实测单脱敏后的课堂别名。

  ~~~text
  W11-01｜2026 年 12 月 3 日 14:57 · 长桥港股 Demo 实测
  请求      3988.HK，买入 1,000 股，每股限价 HK$5.835，当日有效
  委托详情  W11-01，Filled，提交 1,000 股，累计成交 1,000 股
  成交明细  W11-01，1,000 股 × HK$5.830／股
  账户记录  持仓 0 → 1,000 股，港元现金减少 HK$5,830
  ~~~

  读 `W11-01` 时，先指请求里的最高买价 5.835，再让学生从成交明细读出实际成交价 5.830。`Filled` 表示平台报告这张委托已全部成交。问「哪几个数一起支持买到了 1,000 股？」让学生指出委托累计、成交明细合计和持仓增量。

- [ ] **试跑三个离线实验。** 实验让本地 `paper_demo.py` 用假行情和假券商重放同一个买一手的计划。课上每次先请学生写下判断，再指着实验输出核对。课前在同一终端复制执行整块命令，它会在临时目录创建脚本并依次试跑。保留这个终端，课上可单独重跑每个实验。

  - **`price` 看确认过的限价怎样发出去。** 卖一是当时最低的卖出报价，买入限价是委托允许的每股最高买价。预览选的是 5.835，确认后重查时的卖一已涨到 5.840。指假券商收到的提交限价仍是 5.835，再指累计成交 0 股，让学生用两项输出分别回答「按什么价发了」和「此时买到了多少」。
  - **`timeout` 看超时后怎样找回原单。** 第一次提交时程序没等到假券商的回信，调用超时。实验先重跑提交，再查原单。提交调用次数按程序实际向券商调用 `submit_order()` 的次数算，两组都只有 1 次，因为本机拦住了重发。A 按备注找回原单，B 暂时查不到匹配，输出「待查」。
    - **订单号、备注、请求编号各有用途。** `order_id` 是券商给委托的完整订单号，查原单时用它。`offline-001` 是假券商给的完整示例订单号，`price` 里打印的 `ne-001` 是它的尾号。`remark` 是本机预存、发单时附在委托上的文本标签，缺订单号时用原备注匹配。`client_request_id` 是本机为提交请求生成的编号，随请求交给券商识别重复请求。
    - **本机记录的核对阶段 `stage`。** `PENDING`（待核对）表示程序已保存请求，还没有确认券商订单号，券商是否收到仍待核实。B 留在这个阶段。`SUBMITTED`（已记订单号，待结案）表示已有券商订单号，还要核对结果。A 进入这个阶段。`FINAL`（已结案）表示程序已核对到足够证据，买到多少还要看成交股数。
  - **`close` 看证据齐到什么程度才能结案。** 给同一笔单三种可能的查询结果，让学生分别判断能否结案、是否买够一手。已撤且三处股数都为 0 可以结案。委托报全成但明细只有 600 股要继续查。第三组全成且股数对齐，可以结案也确认买够一手。输出依次为 `FINAL`、`SUBMITTED`、`FINAL`。
    - **平台委托状态 `status`。** 这是券商报告的状态。`New` 是新单仍在挂单（超时题 A 累计成交 0 股），`Filled` 是平台报已全成，`Canceled` 是平台报已撤单。终态指平台报告这张委托已结束，例如全成或已撤。
    - **三个股数。** 累计成交是委托详情报告的截至查询时已成交股数。逐笔成交加总是把这张单的每条成交明细的股数加起来。持仓增量是查询时该股票的持股数减去发单前持股数。结案时核对平台已到终态，三个股数一致。
    - **两个金额。** 成交额是每笔成交的股数乘实际成交价再加总。现金差是查询时港元现金减发单前港元现金。第③组成交额 5,830 港元，现金差 −5,832 港元，表示现金减少 5,832 港元。该组仍可结案，差的 2 港元用费用记录或同期流水另行核对。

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

  PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" price
  PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" timeout
  PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" close
  ~~~

时间是最迟切换点。学生写完就验证；现场操作提前结束就查回执，不能继续就用备用记录。

#### 13:30–13:42｜确认前，报价变了

- 投屏 VS Code 的 `week-11/paper_demo.py`。上周策略给出买入目标，今天看这个目标怎么变成对长桥的一次调用。
- **从命令追到实际发单。** 在 VS Code 里按关键字找这三处。
  1. **定义和解析参数。** 搜 `add_argument("--submit"`（第 294 行）。`action="store_true"` 把 `--submit` 定义成开关。第 297 行 `args = parser.parse_args()` 读取这次的命令参数，带开关时 `args.submit` 是 `True`，省略时是 `False`。
  2. **看程序选哪条路。** 搜 `if args.submit:`（第 334 行）。`--account` 和 `--status` 各有前面的查询分支。省略这两个参数时才会走到这里。`True` 走 `submit_once()`，`False` 走 `else` 里的 `preview()`。

     ~~~python
     if args.submit:
         submit_once(trade, quote, target_lots, limit)
     else:
         preview(trade, quote, target_lots, limit)
     ~~~

  3. **找到预览和发单的具体动作。** 搜 `def preview(`（第 212 行），第 227–229 行的 `show({...})` 打印委托股数和限价。再搜 `def submit_once(`（第 233 行），第 237 行也先调用 `preview()`，第 244 行等人输入确认短语。通过人工确认和复查后，第 259–260 行的 `trade.submit_order(..., submitted_price=price)` 才向长桥发单。
- **先写预测，再揭晓。** 切到 [Slides 1「确认前，报价变了」](#/terms/2026-fall/courses/ai-agents/weeks/week-11/slides/1)，留 90 秒，请每人独立写在自己的纸上或编辑器里。给定这次提交命令内的预览选了每股 5.835 港元。等人确认时卖一价从 5.835 涨到 5.840，其他检查都通过。请学生各写两项：程序会用什么价格提交？刚提交时能确定买到了吗？
- **读核心行。** 第 224–229 行把当时的卖一价当作买入限价，写到预览里。第 240 行从这次预览取出 `price`。第 251 行重新检查卖一价和数量，`price` 沿用第 240 行取出的值。第 260 行发出的仍是本人确认过的价格。卖一是当前最低的卖出报价。即使服务端收到了买单，市场仍可能没有满足限价的对手盘。
- **跑离线核对。** 在同一终端贴下面一行。它走真实的 `submit_once()`，用假券商记录最后收到的价格。

  ~~~bash
  PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" price
  ~~~

- 对照输出：确认时的卖一为 **5.840**，发送价格仍是 **5.835**，假券商报已成交 **0 股**。这一例检查程序会发什么。现场成交看长桥实际返回的记录。

#### 13:42–13:52｜用授课机的 Demo 账户做现场预览

- 暂停投屏，在集成终端运行 `--account`。恢复投屏时展示 `mode`、`symbol` 和 `shares`，分别是模拟账户、标的和当前股数。指向第 44–57 行，说明脚本核验长桥返回的持仓渠道为模拟盘，再取这一只股票的总股数和港元现金。

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py --account
  ~~~

- 在编辑器顶部设 `TARGET_LOTS`，含义是买完后计划总共持有多少手。例中中国银行港股每手 1,000 股，以预览从平台读到的每手股数为准。空仓且计划买一手填 `1`，现持有一手且计划补一手填 `2`。保存文件，保留 `LIMIT_HKD = None` 后运行预览。

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py
  ~~~

- 展示预览开头的当前股数、目标股数和每手股数，再看委托股数 `quantity_shares`、每股限价 `limit_hkd` 和价款上限 `max_notional_hkd`。如需解释行情字段，`observed_ask_hkd` 是读到的卖一价，`quote_time_hkt` 是行情的香港时间，`time_in_force: Day` 表示当日有效。第 104–110 行只允许补恰好一手，出现 `SKIP` 表示已达目标，本次跳过。第 117–124 行把本单股票价款与演示风控上限 `MAX_ORDER_VALUE` 比较，同时检查同标的有无未完成订单、现金够买几股。持仓、行情或其他检查出问题时，展示原因并切到 `W11-01`。

#### 13:52–14:10｜现场最多提交一笔

- 预览通过、离 14:10 还有时间完成确认才运行下方命令。它会重新出一份预览并等本人确认。对这一次的预览核对标的、股数、每股限价和金额上限，暂停投屏，回终端输入这次给出的 `SUBMIT …`。第 244–251 行在确认后重查持仓、未完成订单、购买力和行情。若持仓已经变化，脚本会停下。

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py --submit
  ~~~

- 从本次预览记下发单前股数。程序返回后，往同一张展示页补订单尾号、委托股数、限价和当时查到的成交股数。下一节会用这些字段分清原计划和实际结果。**14:10 还没输入确认就按 Ctrl+C**。已经确认、结果不明时，留作查原单。

#### 14:10–14:20｜把已知结果和待查项留在同一页

- 已尝试发单且需要刷新本次结果时，在同一台电脑用同一 Demo 账户运行。命令优先查询本机未核对完的记录。用尾号或本次时间与备注确认是刚才这一笔。当天未尝试发单时，直接用 `W11-01`。

  ~~~bash
  uv run --project week-11 --locked python week-11/paper_demo.py --status
  ~~~

- 读查单结果时，用 `order_suffix`（订单尾号）和 `status`（平台委托状态）指认这笔单。`ordered_shares` 是委托股数，`reported_filled_shares` 是平台报告的累计成交股数。若核对限价，`requested_limit_hkd` 是程序发出的每股限价，`reported_limit_hkd` 是平台订单详情记录的每股限价。
- 把展示页写成一句：“这笔委托要买〈股数〉，平台回了〈尾号或待查〉，此时能确认的成交是〈股数或待查〉。”有尾号时可在长桥的模拟账户订单列表找同一笔。全班看的是这一条记录，账户编号和余额留在教师端。
- **收口**　“下面沿用这个买入计划。假设终端在等回信时只报了超时，这句话里还有几项能确认？下一节回到发单那一行查。”

#### 现场备用｜同一笔已跑通的模拟单

将下面这块摘到 VS Code 展示页。订单号是课堂别名，用这份记录的历史持股和现金差做核对。

~~~text
W11-01｜2026 年 12 月 3 日 14:57 · 长桥港股 Demo 实测
请求      3988.HK，买入 1,000 股，每股限价 HK$5.835，当日有效
委托详情  W11-01，Filled，提交 1,000 股，累计成交 1,000 股
成交明细  W11-01，1,000 股 × HK$5.830／股
账户记录  持仓 0 → 1,000 股，港元现金减少 HK$5,830
~~~

### 50-100 | 超时以后，怎样找回原单？

> 14:30–15:20。在同一张纸上续写一次查单记录。左边填“原单找到了吗”，右边填“这单核完了吗、原定的一手买到了吗”。学生先判，教师用两个离线实验给出反馈，写完就往下走。

#### 14:30–14:34｜遮住订单号，留下本机记录

- 从上一节的现场展示页或 W11-01 开始。遮住订单号和成交结果：“上节我们收到了这张回执。现在重放另一个结局，调用超时，屏幕上没有订单号。如果你接手这台电脑，你有什么可查？”
- 投屏 `submit_once()` 第 252–267 行。指 `save_receipt` 先保存本机记录，`submit_order` 再向券商发单，券商回信后才写回订单号。假设等回信时超时，此时本机已写下待核对（`PENDING`）、随单发送的备注和本机生成的请求编号。把这三项留在展示页，给学生看下一张题面。

#### 14:34–14:48｜超时以后，能重发吗？

投屏 [Slides 2「超时以后，能重发吗？」](#/terms/2026-fall/courses/ai-agents/weeks/week-11/slides/2)。两行都从本机待核对（`PENDING`）、尚无订单号开始。请学生推演假券商实验中的两步：先尝试再次提交，再查原单。给 3 分钟，在每行右边写“券商一共收到几次提交调用／查到订单号没有／查完后本机是什么状态”。给出三个选项：待核对（`PENDING`）、已记订单号待结案（`SUBMITTED`）、已结案（`FINAL`）。写得快的同学在代码里圈出阻止第二次发单的那一行。

| 查询分支 | 券商查询给出的证据 |
| --- | --- |
| A | 原备注唯一命中一笔买单，平台报 `New`（仍在挂单），累计成交 0 股 |
| B | 本次返回的列表中，没有这个备注 |

- 写完就在课前准备的 VS Code 集成终端（`ai-agents` 根目录）运行：

  ~~~bash
  PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" timeout
  ~~~

- 投屏最后两条结果，让每人自行订正。A 是 **1 次／假券商订单号 `offline-001`／已记订单号待结案（`SUBMITTED`）**。B 是 **1 次／待查／待核对（`PENDING`）**。回到第 235–236 行，两次重跑都先遇到了未核完的记录。再看第 151–161、168–173 行：有券商订单号就凭号查，没有就按本次备注找，唯一命中且标的、备注、数量相符才补回订单号。B 的结果只确认本次查询未匹配到，券商是否收到还要核实。
- 若有人问请求编号能否用来查，指第 260 行：`client_request_id` 随发送请求交给长桥，同一编号有 10 分钟去重窗口；我们的 `find_order()` 用订单号或备注查原单。保留 A 的 `offline-001` 在屏幕上：“我们找回了它，但它现在还挂着。”[长桥提交订单接口](https://open.longbridge.com/docs/trade/order/submit)

#### 14:48–15:05｜核对完了，买够了吗？

把 A 的编号留在表头：“如果后来查这笔单，返回下面三种结果中的一种，我们能给用户什么答复？”三行是同一笔计划买入 1,000 股的**三种可能结局**。每次都从未结案的 `SUBMITTED` 开始。先投屏第 178–182、196–203 行，再切到 [Slides 3「核对完了，买够了吗？」](#/terms/2026-fall/courses/ai-agents/weeks/week-11/slides/3)。请学生用 4 分钟给每行填两格：**本机能否写 FINAL？现有证据能否确认买够一手？** 若证据冲突，圈出冲突的两个数。

| 可能结局 | 平台委托状态 | 委托报累计成交 | 同一单的成交明细加总 | 查询持仓减发单前持仓 |
| --- | --- | ---: | ---: | ---: |
| ① | Canceled（已撤） | 0 | 0 | 0 |
| ② | Filled（已全成） | 1,000 | 600 | +600 |
| ③ | Filled（已全成） | 1,000 | 1,000 | +1,000 |

- 学生落笔后，在刚才的离线终端运行：

  ~~~bash
  PYTHONPATH=week-11 uv run --offline --project week-11 --locked python "$w11_lab_dir/w11_lab.py" close
  ~~~

- 对照三行输出，在题面旁填答案。**① FINAL，确定没买到。② SUBMITTED，能从明细核到 600 股；平台报 1,000 股，要刷新原单、明细和持仓再判断。③ FINAL，买够一手。** 回到第 202 行：对未结案的记录，平台已到终态、逐笔成交与累计相符、持仓差与成交相符，程序才结案。已结案记录重查会保留 FINAL。
- 对照真实查单字段时，`executions` 是这张单的逐笔成交，`position_delta_shares` 是持仓增量。程序用 `execution_qty_matches_status` 标出明细股数是否等于委托报告的累计成交，用 `position_delta_matches_execution` 标出持仓增量是否等于成交明细合计。
- 指③输出最后两个数：成交额（`execution_value_hkd`）5,830 港元，现金差（`observed_cash_delta_hkd`）−5,832 港元。程序仍给 `FINAL`（已结案）。对着第 185、199、202 行看，结案条件只用平台状态和股数。另查费用记录或同期流水来解释 2 港元的差额。同期若有同标的其他交易，也要单独查持仓变化的来源。

#### 15:05–15:15｜把结果说给委托你的人听

- 关掉构造情形，切回第一节的现场单。如果记录尚不全，先照实说“这笔待查”，再明确切到 W11-01 的四行实测记录。教师指一条证据说一句：“原来要买 1,000 股，每股最多付 5.835 港元。委托显示全成，明细是 1,000 股，每股实际 5.830 港元。持仓从 0 到 1,000 股，港元现金减少 5,830。”第一节要学生保留的限价和发单前持仓在这里都用上了。
- **账户价值，最多 5 分钟。** 指着“现金减少 5,830”问一句：“这能直接写成账户少了 5,830 港元资产吗？”接着指向新增的 1,000 股，买入使账户同时发生现金和股票持仓变化。若要报告整个账户值多少钱，应读同一账户在指定查询时刻、指定展示币种的净资产 `net_assets`。投屏第 51–57 行，当前脚本只取这个标的的股数与港元现金，两次快照都没有净资产字段。到这里交付这笔单的结果，估值取数留到后续课。[账户资产接口](https://open.longbridge.com/docs/trade/asset/account)

#### 15:15–15:20｜收束或提前结束

若刚才卡在超时分支，优先答“查不到能否重发”；若卡在结案条件，回到①已撤、买到 0 股。两处都已讲清就结束主课。15:30–16:20 如有学生想自己跟跑，可在准备好依赖的电脑上按[学生 Guide](#/terms/2026-fall/courses/ai-agents/weeks/week-11/guide)复跑离线实验，教师答疑；无需登录账户。
