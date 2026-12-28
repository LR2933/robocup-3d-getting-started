---
title: Python（二）判断、循环与列表字典
description: 学会用 if/elif/else 做战术判断、用列表和字典管理 7 名球员、用 for/while 循环遍历全队与理解仿真主循环
stage: 轨道 A · 编程与工具入门
platform: Windows / Ubuntu 通用
duration: 45 分钟
level: 零基础
goal: 能用条件判断与循环写出简单的“判断球在哪个半场”和“找出离球最近的球员”逻辑
prerequisites:
  - text: Python（一）第一行代码与变量
    link: /learn/python-1-basics
---

# Python（二）判断、循环与列表字典

上一课我们能让电脑存数据、算距离、打印信息。这一课要给球员加上“脑子”：学会**看情况做选择（判断）**、**把 7 名球员装在一起（列表和字典）**，以及**重复干一件枯燥活（循环）**。

## 一、条件判断：`if / elif / else`

机器人踢球本质上就是不断问问题：“球是不是在我方半场？”“我是不是 1 号守门员？”

```python
ball_x = -8.5

if ball_x < 0:
    print("球在己方半场，注意防守！")
elif ball_x > 0:
    print("球在敌方半场，准备进攻！")
else:
    print("球正好在中线上！")
```

::: warning Python 独有的铁律：缩进（4 个空格）
留意上面 `print(...)` 前面空了 **4 个空格**（按一次 <kbd>Tab</kbd> 键，VS Code 会自动帮你变成 4 个空格）。在 Python 里，**缩进不是为了好看，而是用来表示“这几行属于上面那个 `if` 管辖的”！** 千万别漏掉冒号 `:`，也别把空格对齐搞乱（否则会报 `IndentationError`）。
:::

### 常用比较与逻辑运算符

| 写法 | 含义 | 容易踩坑的地方 |
| --- | --- | --- |
| `==` | 判断两边**是否相等** | **是两个等号！** 单个 `=` 是往变量里存东西 |
| `!=` | 判断两边是否不相等 | 例如 `unum != 1`（不是守门员） |
| `<`、`<=`、`>`、`>=` | 小于、小于等于、大于、大于等于 | 球场边界检查常用 `-27.5 <= x <= 27.5` |
| `and` / `or` / `not` | 并且 / 或者 / 取反 | 比如判断球是不是在球场内 |

```python
play_mode = "opponent_kickoff"
unum = 7

if play_mode == "opponent_kickoff" and unum != 1:
    print("敌方开球中，普通球员留在己方半场等待，不要冲进去犯规！")
```

## 二、列表（`list`）：按顺序排成一队

如果一支球队有 7 名球员，总不能建 `x1, x2, x3, x4, x5, x6, x7` 一大堆散落变量。**列表**用方括号 `[]` 把一堆数据按顺序装在一起：

```python
# 7 名球员的球号
players = [1, 2, 3, 4, 5, 6, 7]

print(players[0])    # 1  —— 注意！程序员数数从 0 开始！
print(players[1])    # 2
print(len(players))  # 7  —— len() 用来查看列表里有几个元素

# 往列表末尾加一个新队员
players.append(8)
print(players)       # [1, 2, 3, 4, 5, 6, 7, 8]
```

> 记住一个顺口溜：**“索引从零开始数，长度从一开始算。”** 所以 7 个元素的列表，下标是 `0` 到 `6`。

## 三、字典（`dict`）：贴好标签的“名片”

列表只能靠“第 0 个、第 1 个”来取数据，记不住哪个位置存什么。**字典**用花括号 `{}` 存 **“名字: 值”** 成对的数据，一眼就能读懂：

```python
# 一名球员的“电子名片”
gk = {
    "unum": 1,
    "role": "守门员",
    "x": -25.8,
    "y": 0.0
}

print(gk["role"])          # 守门员
print(gk["x"])             # -25.8

# 更新守门员的位置
gk["y"] = 1.2
print(f"1 号守门员新位置：({gk['x']}, {gk['y']})")
```

> 提示：以后在项目里看到的 `.yaml` 配置文件，读进 Python 后往往就是这种字典和列表的组合！

## 四、循环：`for` 与 `while`

### 1. `for` 循环：把名单里每个人都过一遍

把列表和字典结合起来，就能轻松表示一支完整的小队，并用 `for` 循环一次性检查每个人：

```python
team = [
    {"unum": 1, "role": "守门员", "x": -25.8, "y": 0.0},
    {"unum": 4, "role": "后腰",   "x": -12.0, "y": 0.0},
    {"unum": 7, "role": "前锋",   "x": -2.2,  "y": 0.0},
]

ball_x = 0.0
ball_y = 0.0

for player in team:
    dist = ((player["x"] - ball_x) ** 2 + (player["y"] - ball_y) ** 2) ** 0.5
    print(f"{player['unum']} 号{player['role']} 距离球 {round(dist, 2)} 米")
```

如果只想重复固定次数（比如连续打印 7 个球员的编号），可以配合 `range()`：

```python
for num in range(1, 8):   # range(1, 8) 生成 1, 2, 3, 4, 5, 6, 7（含头不含尾！）
    print(f"正在启动第 {num} 号球员...")
```

### 2. `while` 循环：只要条件成立就一直跑

`while` 循环是理解机器人仿真最关键的积木——**每名球员启动后，本质上就在一个大 `while` 循环里不停重复“看球 → 思考 → 动作”**：

```python
step = 1
while step <= 3:
    print(f"第 {step} 帧：接收画面 -> 做决策 -> 发动作指令")
    step = step + 1
```

::: tip 遇到死循环怎么办？
如果 `while` 条件永远为真导致终端停不下来，别慌，在终端里按下 <kbd>Ctrl</kbd> + <kbd>C</kbd> 就能立刻强制终止它！
:::

## 五、3 道足球小练习（亲手敲一遍）

在 `rc3d-practice` 里新建 `practice2.py`，逐个试试：

1. **判断出界**：假设球场长 `55` 米（`x` 范围 `-27.5` 到 `+27.5`），宽 `36` 米（`y` 范围 `-18.0` 到 `+18.0`）。给出 `ball_x = 29.0, ball_y = 5.0`，用 `if/else` 判断球是否出界。
2. **区分守门员和普通球员**：用 `for` 循环遍历 `range(1, 8)`，如果是 `1` 号就打印 `"1 号：在球门附近防守"`，其他号位打印 `"X 号：正常参与跑位"`。
3. **进阶挑战：找出离球最近的球员**：在上面的 `team` 列表（包含 1、4、7 号）里，找出距离 `(ball_x=2.0, ball_y=1.0)` 最近的那个球号并打印出来。

::: details 展开查看参考答案
```python
# 第 1 题
ball_x = 29.0
ball_y = 5.0
if -27.5 <= ball_x <= 27.5 and -18.0 <= ball_y <= 18.0:
    print("球在界内")
else:
    print("球出界了！")

# 第 2 题
for num in range(1, 8):
    if num == 1:
        print(f"{num} 号：在球门附近防守")
    else:
        print(f"{num} 号：正常参与跑位")

# 第 3 题
team = [
    {"unum": 1, "role": "守门员", "x": -25.8, "y": 0.0},
    {"unum": 4, "role": "后腰",   "x": -12.0, "y": 0.0},
    {"unum": 7, "role": "前锋",   "x": -2.2,  "y": 0.0},
]
ball_x = 2.0
ball_y = 1.0

closest_unum = None
min_dist = 9999.0

for player in team:
    dist = ((player["x"] - ball_x) ** 2 + (player["y"] - ball_y) ** 2) ** 0.5
    if dist < min_dist:
        min_dist = dist
        closest_unum = player["unum"]

print(f"离球最近的是 {closest_unum} 号，距离 {round(min_dist, 2)} 米")
```
:::

::: tip 下一步
你已经能写出很有用的小逻辑了！最后一节 Python 课，我们把代码打包成“函数”和“类与对象”，让你真正看懂 `BahiaRT-MujOCo-base` 的骨架：[Python（三）函数、类与面向对象](./python-3-functions-oop.md)。
:::
