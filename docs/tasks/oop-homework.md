---
title: OOP 专项练习：CS61A
description: 通过 CS61A Lab06（Q1–Q3）与 Ants 项目（至 Problem 12）巩固 Python 面向对象编程核心概念，附本地自测与验收方法
stage: 阶段四 · 实战与练习
duration: 按个人节奏自学
level: 巩固练习
prerequisites:
  - text: Python 与面向对象编程
    link: /basics/python-oop
  - text: Git 与 GitHub 协作
    link: /basics/git-github
---

# OOP 专项练习：CS61A

这两份练习用来巩固 Python 与 **面向对象编程（OOP）** 的核心概念，练完后再去读和改球队底层代码会顺畅很多。本教程以自学为主，**没有截止日期，也不需要提交**，按自己的节奏完成并通过本地自测即可。

::: tip 独立思考建议
建议尽量自己写代码、自己跑测试定位问题，不要让 AI 直接生成完整答案。卡住时可以先让它解释报错或某条概念，再回头自己动手实现。
:::

## 1. CS61A - Lab06

- **练习地址**：<https://lr2933.github.io/cs61a-spring-2026/lab/lab06/index.html>
- **建议范围**：完成 **Q1 到 Q3**。
- **训练重点**：类定义、实例属性与类属性的区别、方法调用与状态修改。

## 2. CS61A - Ants

- **练习地址**：<https://lr2933.github.io/cs61a-spring-2026/proj/ants/index.html>
- **建议范围**：完成到 **Problem 12**。
- **训练重点**：这是一个类似《植物大战僵尸》的策略游戏（把植物换成蚂蚁、僵尸换成蜜蜂），集中训练继承、方法重写、多态以及多个对象之间的协作关系。项目有一定难度，遇到卡顿多调试几轮，理解会非常扎实。

## 3. 本地自测方式

下载练习压缩包并解压后，在终端进入对应目录，直接使用课程自带的 `ok` 工具在本地完成测试（加上 `--local` 参数即可离线运行，无需登录学校账号）：

### 解锁理解题（WWPD）

部分题目在运行前需要先完成“What Would Python Display?”问答解锁：

```bash
# 例如离线解锁 Ants 的 Problem 1
python3 ok --local -q 01 -u
```

### 运行单题与整套自测

```bash
# Lab06：测试单个问题（Q1–Q3）
python3 ok --local -q 1
python3 ok --local -q 2
python3 ok --local -q 3

# Lab06：一次性运行整份练习的全部本地测试
python3 ok --local

# Ants：测试单个问题（以 Problem 1 与 Problem 12 为例）
python3 ok --local -q 01
python3 ok --local -q 12

# Ants：查看已通过与未通过的整体情况
python3 ok --local --score
```

### 怎样看懂测试输出？

某条测试未通过时，重点看输出里这三行信息：

- **Expected**：标准答案期望返回或打印的结果；
- **Actual**：你的代码实际产生的结果；
- **Traceback**：报错发生的文件与行号（从最底下往上看最快）。

如果想在运行某条测试时打开交互式终端打印变量值排查，可以加上 `-i` 参数：

```bash
python3 ok --local -q 01 -i
```

## 4. 自我验收标准

不必担心形式，满足下面三条就算扎实过关：

- [ ] Lab06 的 **Q1–Q3** 全部通过 `python3 ok --local` 自测。
- [ ] Ants 的 **Problem 1–12** 全部通过 `python3 ok --local` 自测。
- [ ] 能用自己的话讲清楚 **类与实例、类属性与实例属性、继承与 `super()`** 各自在代码里解决了什么问题。

::: info 可选：用 GitHub 存档自己的练习
虽然不需要上交，但如果你也想顺手练一下 Git，可以把代码放进自己的个人仓库里留档复盘：

```text
cs61a-oop-practice/
├── README.md        # 记录自己的进度与踩坑笔记
├── lab06/           # CS61A Lab06（Q1–Q3）
└── ants/            # CS61A Ants（Problem 1–12）
```
:::
