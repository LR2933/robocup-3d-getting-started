---
title: Python（一）第一行代码与变量
description: 装好并验证 Python，用 VS Code 运行人生第一行代码，掌握变量、4 种基础数据类型与足球坐标计算
stage: 轨道 A · 编程与工具入门
platform: Windows / Ubuntu 通用
duration: 30 分钟
level: 零基础
goal: 能用 VS Code 运行 Python 文件，会用变量、计算和 f-string 打印机器人球场信息
prerequisites:
  - text: 安装与使用 VS Code
    link: /learn/vscode-setup
---

# Python（一）第一行代码与变量

RoboCup 3D 实验室的底层球员代码（`BahiaRT-MujOCo-base`）就是用 **Python** 写的。它语法像读英语句子一样直白，是最适合零基础入门的编程语言。

接下来三课，我们不用枯燥的“打印九九乘法表”，而是全程围绕 **机器人足球** 场景，把以后改球队代码真正用得到的 Python 核心一口气学扎实。

## 一、准备与验证 Python

在 VS Code 里按 <kbd>Ctrl</kbd> + <kbd>&#96;</kbd> 打开下方内置终端，测试电脑里有没有装好 Python：

- **Ubuntu 用户**：系统一般自带 Python 3，输入：
  ```bash
  python3 --version
  ```
  > 正常输出类似：`Python 3.12.3`（只要是 `3.10` 以上都完全够用）。

- **Windows 用户**：输入：
  ```bat
  python --version
  ```
  - 如果能看到 `Python 3.xx.x`，说明已经装好了。
  - 如果提示 `'python' 不是内部或外部命令` 或弹出微软商店：请前往 [Python 官网](https://www.python.org/downloads/) 下载最新 Python 3 安装包。

::: danger Windows 安装 Python 最容易踩的坑！
双击安装包打开的第一屏最底部，**务必勾选 `Add python.exe to PATH`**（添加到环境变量），然后再点 **Install Now**！装完后把 VS Code 完全关掉再重开，重新输入 `python --version` 即可正常显示版本号。
:::

## 二、运行你的第一行代码

在刚才建好的 `rc3d-practice` 文件夹里，新建一个文件叫 **`hello.py`**（注意后缀是 `.py`）。

在文件里敲入下面这行代码（**括号和双引号必须是英文半角符号！**）：

```python
print("你好，RoboCup 3D！")
```

按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存，然后点击 VS Code 右上角的 **三角形运行按钮（▶）**，或者在内置终端里输入：

```bash
# Windows 输入：
python hello.py

# Ubuntu 输入：
python3 hello.py
```

**正常预期输出**：终端里会干干净净打印出：

```text
你好，RoboCup 3D！
```

恭喜你！你已经写并运行了人生第一个 Python 程序！

## 三、变量与 4 种最常用数据类型

### 什么是变量？

你可以把**变量**想象成一个**贴着标签的收纳盒**：等号 `=` 不是数学里的“等于”，而是“**把右边的东西放进左边的盒子里**”。

```python
# 井号 # 开头的是“注释”，是写给人看的笔记，电脑会自动忽略它
team_name = "AUST"     # 字符串 str：文字，必须用英文引号包起来
player_num = 7         # 整数 int：没有小数点的数字，如球号、进球数
ball_x = 12.5          # 浮点数 float：带小数点的数字，如球场坐标（单位：米）
ball_y = -3.2
has_ball = False       # 布尔值 bool：只有 True（真）和 False（假），注意首字母大写！
```

> 起变量名的小规矩：只能用英文字母、数字和下划线 `_`，不能用数字开头，尽量起看得懂的英文名（比如 `ball_x` 一眼就知道是球的 x 坐标，别起成 `a1`）。

### 什么是 `f-string`？（超好用的拼接打印）

想把文字和变量一起漂亮地打印出来，在引号前面加一个字母 **`f`**，然后把变量名放进大括号 `{}` 里：

```python
print(f"{team_name} 队的 {player_num} 号球员看到球在 ({ball_x}, {ball_y})")
```

输出：

```text
AUST 队的 7 号球员看到球在 (12.5, -3.2)
```

## 四、用 Python 做点数学计算（距离计算）

在机器人足球里，最常干的事之一就是计算“**球员离球有多远**”。Python 自带的运算符号很直觉：

- 加 `+`、减 `-`、乘 `*`、除 `/`
- 乘方（次方）：`**`（例如 `3 ** 2` 表示 $3^2 = 9$，`** 0.5` 表示开平方根）

```python
# 7 号球员的坐标
player_x = 8.0
player_y = -1.2

# 球的坐标
ball_x = 11.0
ball_y = 2.8

# 两点距离公式：根号下 ((dx)^2 + (dy)^2)
dx = ball_x - player_x
dy = ball_y - player_y
distance = (dx ** 2 + dy ** 2) ** 0.5

print(f"7 号球员距离足球还有 {distance} 米")
```

输出：

```text
7 号球员距离足球还有 5.0 米
```

## 五、新手第 1 天最常遇到的 3 种报错

见到红色报错别慌，90% 都是下面三个小手误：

1. **`SyntaxError: invalid character '（'`** —— 混入了**中文全角标点**（比如中文括号 `（）`、中文引号 `“”`、中文冒号 `：`）。记住：**代码里除了引号里面的文字，其他符号全部切换成英文输入法！**
2. **`NameError: name 'bal_x' is not defined`** —— 变量名**拼错了**，或者**大小写写错了**（Python 里 `ball_x` 和 `Ball_x` 是两个完全不同的变量）。
3. **运行结果还是旧的 / 啥也没打印** —— 忘了按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存文件！（看一眼标签页上是不是还有个小圆点。）

## 六、3 道足球小练习（亲手敲一遍）

在 `rc3d-practice` 里新建 `practice1.py`，尝试完成下面 3 题，卡住再展开答案：

1. **球员名片**：定义 4 个变量存下守门员的信息（队名、球号 `1`、位置 `"守门员"`、站位 `x=-25.8, y=0.0`），用 `f-string` 打印一行自我介绍。
2. **球场面积计算**：2026 7v7 比赛球场长 `55.0` 米、宽 `36.0` 米，用代码算出面积并打印出来。
3. **守门员到球门中心的距离**：假设球门中心在 `(-27.5, 0.0)`，1 号守门员站在 `(-25.8, 1.5)`，算出他离球门中心有多远（进阶：试试 `round(距离, 2)` 保留两位小数）。

::: details 展开查看参考答案
```python
# 第 1 题
team = "AUST"
unum = 1
role = "守门员"
gk_x = -25.8
gk_y = 0.0
print(f"大家好，我是 {team} 队的 {unum} 号{role}，当前位置 ({gk_x}, {gk_y})")

# 第 2 题
length = 55.0
width = 36.0
area = length * width
print(f"球场面积是 {area} 平方米")

# 第 3 题
goal_x = -27.5
goal_y = 0.0
gk_x = -25.8
gk_y = 1.5
dist = ((gk_x - goal_x) ** 2 + (gk_y - goal_y) ** 2) ** 0.5
print(f"守门员离球门中心 {round(dist, 2)} 米")
```
:::

::: tip 下一步
已经能算距离、打印信息了！接下来让程序学会“看情况做决定”和“一口气管理 7 个球员”：[Python（二）判断、循环与列表字典](./python-2-control.md)。
:::
