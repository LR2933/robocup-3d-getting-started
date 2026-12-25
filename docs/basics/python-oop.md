---
title: Python 与面向对象编程（OOP）
description: 结合 UC Berkeley CS61A 课程与 RoboCup 3D 常见代码模式，快速掌握类、对象、继承与调试基础
stage: 阶段二 · 必备基础
duration: 视基础而定（可与项目并行）
level: 零基础
---

# Python 与面向对象编程（OOP）

底层球队代码（`BahiaRT-MujOCo-base`）是用 Python 写的，球场、世界模型、球员角色和策略大量依赖**面向对象编程（OOP）**。

## 推荐系统课程：CS 61A

**CS 61A**（*Structure and Interpretation of Computer Programs*，计算机程序的结构与解释）是 UC Berkeley 的计算机入门课程。它的特点是结构完整、作业扎实，并且配有自动评测工具 `ok`，能帮你及时发现理解盲区。

官网部分视频链接需要校内账号，但对应录像都能在 YouTube 找到；2024 年归档版里的视频链接全部指向 YouTube，B 站上也有中文字幕搬运版本。

- **官方网址**：<https://cs61a.org/>
- **2024 版本归档网址**：<https://insideempire.github.io/CS61A-Website-Archive/>
- **2025 版本镜像网址**：<https://mock-canine.github.io/CS61A_2025_Mirror/>

![CS 61A 官网截图](../assets/images/guide/cs61a.webp)

<p class="img-caption">CS 61A 官网截图</p>

### 重点学哪些内容？

时间有限的话，不必从头到尾刷完所有章节，优先盯紧与 3D 代码最相关的部分：

1. **函数、作用域与控制流**：读懂 `def`、参数默认值、列表/字典操作。
2. **高阶函数与递归（选学）**：培养拆解复杂问题的思维。
3. **面向对象编程（核心重点）**：类与实例、属性与方法、`__init__`、`self`、继承与方法重写。
4. **配套实践**：完成 [OOP 专项练习：CS61A](../tasks/oop-homework.md) 中的 Lab06 与 Ants 项目，并用 `python3 ok --local` 本地自测。

---

## 面向 RoboCup 3D 的 OOP 速览

下面用一个简化后的**概念示意**（非底层仓库实际源码）演示项目里最常见的四种 OOP 写法。

### 1. 类、实例与 `__init__`

当你需要在代码里表示“一块球场”或“一名球员”时，可以用 **类（class）** 定义它有哪些数据（属性）和行为（方法）：

```python
# 概念示意：用类描述球场尺寸
class Field:
    def __init__(self, length: float, width: float):
        self.length = length
        self.width = width

    def is_inside(self, x: float, y: float) -> bool:
        half_l = self.length / 2
        half_w = self.width / 2
        return -half_l <= x <= half_l and -half_w <= y <= half_w

pitch = Field(55.0, 36.0)        # 创建一个实例
print(pitch.is_inside(0.0, 0.0)) # True
```

记住：`self` 就是“当前正在操作的这个对象本身”。

### 2. 继承与方法重写

如果几种球场或角色拥有共同属性，但局部规则不同，可以让子类继承父类，并只改需要不同的部分：

```python
# 概念示意：继承 Field 并覆盖默认行为
class CustomField(Field):
    def __init__(self):
        super().__init__(length=55.0, width=36.0)
```

读 `field.py` 和 `decision_maker.py` 时，留意类定义括号里写了谁，遇到不懂的方法就去它的父类里找。

### 3. 组合（一个对象持有另一个对象）

比起深层继承，项目代码更常把大对象拆成小模块组合起来。例如“世界模型 `World`”里放着一个“球场 `Field`”和一个“球 `Ball`”，决策逻辑就能直接读取 `world.field` 或 `world.ball` 的信息。

## 读底层代码时还会高频遇到的 4 个东西

1. **类型注解**：如 `def move(target: tuple[float, float]) -> None:`，它不会影响 Python 运行，但能告诉你参数和返回值大概是什么类型。
2. **NumPy 数组**：用来存坐标、速度、关节角度等向量，支持直接加减、求距离（如 `np.linalg.norm`）。
3. **YAML 配置文件**：例如关键帧动作文件（`.yaml`），本质上是缩进清晰的键值对列表，Python 读进来后通常变成字典或列表。
4. **看懂 Traceback 报错**：Python 报错时，**从最底下往上读**——最后一行告诉你错误类型和原因（如 `KeyError`、`AttributeError`、`TypeError`），往上一两行会精准标出是哪个文件的哪一行触发的。

::: info 配套自测练习
学完 OOP 基础后，请前往 [OOP 专项练习：CS61A](../tasks/oop-homework.md) 查看练习范围与本地自测方式（CS61A Lab06 与 Ants 项目）。
:::
