---
title: Python（三）函数、类与面向对象
description: 从打包函数过渡到类、对象、继承与组合，顺带认全读底层代码必遇到的 4 个标记，让你真正读懂 BahiaRT-MujOCo-base
stage: 轨道 A · 编程与工具入门
platform: Windows / Ubuntu 通用
duration: 45 分钟
level: 零基础 → 入门进阶
goal: 理解 def 函数、class 类、self 和继承的作用，并学会从最底下往上读 Traceback 报错
prerequisites:
  - text: Python（二）判断、循环与列表字典
    link: /learn/python-2-control
---

# Python（三）函数、类与面向对象

学完前两课，你已经能写脚本了。但当你打开真实的球队项目 `BahiaRT-MujOCo-base`，里面到处都是 `def`、`class`、`self`、`super()`——这一课就是专门把这些“吓人名词”翻成大白话，帮你打通读代码的最后一关。

## 一、函数（`def`）：把常用操作打包成按钮

前面我们算了两次“两点距离”，每次都要敲一整串平方根公式，既累又容易抄错。**函数**就是把这段计算包起来起个名字，像微波炉上的“热牛奶”按钮一样随叫随用：

```python
# def = define（定义函数）
def calc_distance(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1
    dist = (dx ** 2 + dy ** 2) ** 0.5
    return dist   # 把算出来的答案“交回去”

# 以后想算哪两点，直接喊函数名就行！
d1 = calc_distance(-2.2, 0.0, 0.0, 0.0)
d2 = calc_distance(-25.8, 0.0, 0.0, 0.0)
print(f"前锋距离球 {round(d1, 2)} 米，守门员距离球 {round(d2, 2)} 米")
```

- **参数**（括号里的 `x1, y1, x2, y2`）：你喂给函数的原材料；
- **返回值**（`return`）：函数加工完成后递给你的成品。

## 二、为什么需要“类（`class`）”和“面向对象（OOP）”？

想象一下：如果只用普通变量和函数管理 7 名球员、球场、足球、比赛状态，很快代码就会乱成一锅粥。

**面向对象编程（OOP）** 的思路特别生活化：

- **类（`class`）** = **设计图纸**（规定“球员”都有哪些数据、会干哪些动作）
- **对象 / 实例（`object`）** = **照着图纸造出来的具体个体**（1 号守门员、7 号前锋）

```python
# 概念示意（非底层真实源码）：用类设计一名球员
class Player:
    # __init__ 是“初始化方法”：每造出一个新球员，会自动跑一遍
    def __init__(self, unum, x, y):
        # self 就是“当前正在操作的这个球员自己”
        self.unum = unum
        self.x = x
        self.y = y

    # 写在类里面的函数叫“方法（Method）”——代表球员会做的动作
    def move_to(self, new_x, new_y):
        self.x = new_x
        self.y = new_y
        print(f"{self.unum} 号移动到 ({self.x}, {self.y})")

# 照着图纸造出 2 名具体球员
p1 = Player(1, -25.8, 0.0)
p7 = Player(7, -2.2, 0.0)

p7.move_to(0.0, 0.0)   # 7 号移动到 (0.0, 0.0)
print(p1.x)            # -25.8 —— p1 和 p7 各自的数据互不干扰！
```

::: info `self` 到底是什么？新手最常问！
记住一句话就够了：**在 `p7.move_to(0.0, 0.0)` 里，`self` 就是 `p7` 自己**；所以 `self.x = new_x` 改的是 `p7` 的位置，不会把 `p1` 拖走。
:::

## 三、继承与组合：读懂底层代码的两把钥匙

### 1. 继承（“守门员也是球员，只是防守规则不同”）

如果 `Goalkeeper`（守门员）大部分本领都和普通 `Player` 一样，没必要把代码复制粘贴一遍——可以让它**继承** `Player`，只改写不同的部分：

```python
class Goalkeeper(Player):   # 括号里写父类名，表示“继承自 Player”
    def __init__(self, x, y):
        # super() 呼叫父类帮忙完成基础初始化（球号固定为 1）
        super().__init__(unum=1, x=x, y=y)

    # 重写 move_to：限制守门员别乱跑出己方禁区
    def move_to(self, new_x, new_y):
        if new_x > -20.0:
            print("1 号守门员：不能离开禁区太远，停在 -20.0 线！", )
            new_x = -20.0
        super().move_to(new_x, new_y)

gk = Goalkeeper(-25.8, 0.0)
gk.move_to(5.0, 0.0)   # 自动被拦在 x = -20.0！
```

以后读项目代码看到 `class MyField(Field):`，就知道遇到看不懂的方法去它的父类 `Field` 里找。

### 2. 组合（“一个大对象里装着几个小对象”）

真实项目里更常见的是**组合**：例如世界模型 `world` 里装着球场 `world.field` 和足球 `world.ball`，决策代码就能直接读 `world.ball.position`、`world.field.length`，结构非常清楚。

## 四、读 `BahiaRT-MujOCo-base` 时必认的 4 个小标记

刚打开项目代码，除了刚才学的语法，你还会频繁碰到下面 4 样东西——**不用现在全学会，只要认得它们不害怕就行**：

1. **类型注解**：例如 `def is_inside(self, x: float, y: float) -> bool:`
   `: float` 和 `-> bool` 只是贴给人和编辑器的“标签”，告诉你参数应该是小数、返回值是布尔值，**不影响代码运行**。
2. **NumPy 向量运算**：你会看到 `import numpy as np`、`np.linalg.norm(...)`。简单说 `np` 是专门快速算坐标、向量加减和求距离的数学工具箱。
3. **YAML 配置文件（`.yaml`）**：例如机器人的摔倒起身动作文件 `get_up_back.yaml`，本质上是缩进整齐的键值对清单，Python 读进来就是你上节课学过的字典和列表。
4. **看懂 Traceback 报错（神技！）**：程序崩了打印一大段红字时，**千万别从第一行傻傻往下读——要从最底下往上读！**
   - **最后一行**：直接告诉你死因（比如 `KeyError` 字典里没这个键、`AttributeError` 对象没有这个属性、`TypeError` 类型对不上）；
   - **往上一两行**：精准标出是你项目里**哪个文件的第几行**触发的错误。

## 五、迷你综合小实验（检验三课成果）

新建 `practice3.py`，试着写一个简化版的 `Field`（球场类）：
- 初始化时接收 `length`（长）和 `width`（宽）；
- 写一个方法 `is_inside(self, x, y)`，判断坐标 `(x, y)` 是否在球场范围内（`x` 在 `[-length/2, length/2]`，`y` 在 `[-width/2, width/2]`），返回 `True` 或 `False`；
- 创建一个 `55.0 × 36.0` 的球场对象 `pitch`，分别测试 `(0.0, 0.0)` 和 `(30.0, 0.0)` 的返回值。

::: details 展开查看参考实现
```python
class Field:
    def __init__(self, length: float, width: float):
        self.length = length
        self.width = width

    def is_inside(self, x: float, y: float) -> bool:
        half_l = self.length / 2
        half_w = self.width / 2
        return -half_l <= x <= half_l and -half_w <= y <= half_w

pitch = Field(55.0, 36.0)
print(pitch.is_inside(0.0, 0.0))   # True
print(pitch.is_inside(30.0, 0.0))  # False
```
:::

::: info 想系统打牢 OOP？
完成上面实验后，你的 Python 基础已经足以读懂和修改后续实战任务了！如果你想挑战更系统的名校练习，可以在入门后选修 [进阶选修：CS61A 与强化学习](../reference/advanced-resources.md)（包含 Lab06 与 Ants 策略游戏）。
:::

::: tip 下一步
Python 三课通关！接下来认识工程师最核心的日常工具：[命令行（终端）零基础入门](./terminal-basics.md)。
:::
