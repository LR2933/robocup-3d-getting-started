---
title: 暑期作业：OOP
description: 通过 CS61A Lab06（Q1–Q3）与 Ants 项目（至 Problem 12）巩固 Python 面向对象编程核心概念
stage: 阶段四 · 任务与作业
duration: 暑期作业（8 月 16 日截止）
level: 核心作业
prerequisites:
  - text: Python 与面向对象编程
    link: /basics/python-oop
  - text: Git 与 GitHub 协作
    link: /basics/git-github
---

# 暑期作业：OOP

本作业旨在帮助你通过动手编程巩固 Python 与面向对象编程（OOP）的核心概念。完成后会直接帮助你更顺畅地读懂和改造球队底层代码。

::: danger 独立完成
请**独立完成**本作业，不要借助 AI 工具直接生成代码。遇到卡壳时先自己调试并阅读题目提示，确实想不通再向同学请教思路。
:::

## 1. CS61A - Lab06

- **作业地址**：<https://lr2933.github.io/cs61a-spring-2026/lab/lab06/index.html>
- **完成范围**：**Q1 到 Q3**。

Lab06 会用短小清晰的练习带你走一遍类定义、实例属性、类属性与方法调用。

## 2. CS61A - Ants

- **作业地址**：<https://lr2933.github.io/cs61a-spring-2026/proj/ants/index.html>
- **完成范围**：完成到 **Problem 12**。

这是一个类似《植物大战僵尸》的策略游戏（把植物换成蚂蚁，僵尸换成蜜蜂），核心考察继承、多态、方法重写以及对象之间的协作关系。项目有一定难度，建议静下心多调试几轮，收获会很大。

## 3. 本地自测小技巧

下载作业压缩包并解压后，在终端进入对应目录，可以使用课程自带的 `ok` 脚本做本地测试（无需登录学校账号，加上 `--local` 参数即可）：

```bash
# 例如测试 Lab06 的 Q1
python3 ok --local -q 1

# 例如测试 Ants 的 Problem 1
python3 ok --local -q 01
```

如果某条测试没通过，仔细看输出里的：
- **Expected**：期望的结果是什么；
- **Actual**：你的代码实际返回了什么；
- **Traceback**：出错的代码位置。

## 4. 建议的 GitHub 仓库结构

把两份作业放在同一个 GitHub 仓库里统一管理，目录保持清晰：

```text
cs61a-oop-homework/
├── README.md        # 可简单记录完成进度与踩坑笔记
├── lab06/           # CS61A Lab06（完成 Q1–Q3）
└── ants/            # CS61A Ants（完成至 Problem 12）
```

## 5. 作业提交

- **提交方式**：把代码推送到你的 GitHub 仓库，提交仓库链接。
- **截止时间**：**8 月 16 日**。如因特殊情况无法按时完成，请提前说明原因。

### 提交前检查清单

- [ ] Lab06 的 Q1–Q3 全部通过本地 `ok --local` 测试。
- [ ] Ants 的 Problem 1–12 全部通过本地 `ok --local` 测试。
- [ ] 所有改动已 `git add`、`git commit` 并 `git push` 到 GitHub。
- [ ] 浏览器打开你的 GitHub 仓库链接，确认代码文件完整可见（如为私有仓库请确保已按要求授权访问）。
