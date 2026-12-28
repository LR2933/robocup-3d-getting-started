---
title: 进阶选修：CS61A 与强化学习
description: 入门过关后的拔高资源库：完整保留 UC Berkeley CS61A Lab06 与 Ants 本地自测指南，以及 MIT Missing Semester 和深度强化学习课程
stage: 工具与进阶
platform: 按课程需要
duration: 自由安排
level: 进阶选修
goal: 在跑通仿真并完成基础改造后，按兴趣进一步夯实计算机素养与机器人强化学习能力
---

# 进阶选修：CS61A 与强化学习

::: info 非零基础必看！
如果你还在 **起步导读** 或 **轨道 A** 阶段，请**先跳过本页**——站内的 Python 三课已经足够帮你启动并改造球队代码。当你完成 [3D 仿真实战任务清单](../project/task-list.md) 后，如果想把内功练得更深厚，再来这里挑感兴趣的课程刷！
:::

---

## 一、OOP 专项巩固：UC Berkeley CS61A

**CS 61A**（*Structure and Interpretation of Computer Programs*）是 UC Berkeley 的经典计算机入门课，最大亮点是配套自动评测工具 `ok`，能帮你及时发现理解盲区。

官网部分视频需要校内账号，但 2024 归档版的视频链接全部指向 YouTube，B 站上也有中文字幕搬运版本：

- **官方网址**：<https://cs61a.org/>
- **2024 版本归档网址**：<https://insideempire.github.io/CS61A-Website-Archive/>
- **2025 版本镜像网址**：<https://mock-canine.github.io/CS61A_2025_Mirror/>

![CS 61A 官网截图](../assets/images/guide/cs61a.webp)

<p class="img-caption">CS 61A 官网截图</p>

### 推荐练习范围

时间有限不必全刷完，挑最能巩固面向对象编程（OOP）的两份就非常扎实：

1. **CS61A - Lab06**
   - **练习地址**：<https://lr2933.github.io/cs61a-spring-2026/lab/lab06/index.html>
   - **建议范围**：完成 **Q1 到 Q3**。
   - **训练重点**：类定义、实例属性与类属性的区别、方法调用与状态修改。

2. **CS61A - Ants**
   - **练习地址**：<https://lr2933.github.io/cs61a-spring-2026/proj/ants/index.html>
   - **建议范围**：完成到 **Problem 12**。
   - **训练重点**：类似《植物大战僵尸》的策略游戏（蚂蚁 vs 蜜蜂），集中训练继承、方法重写、多态以及多个对象之间的协作关系。

### 本地自测方式（无需账号）

下载练习压缩包并解压后，在终端进入对应目录，直接使用课程自带的 `ok` 工具离线测试（加上 **`--local`** 参数）：

```bash
# 例如离线解锁 Ants 的 Problem 1（WWPD 理解题）
python3 ok --local -q 01 -u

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

某条测试未通过时，重点看三行：**`Expected`**（标准答案期望结果）、**`Actual`**（你的代码实际结果）、**`Traceback`**（从最底下往上读文件与行号）。想进交互终端打印变量排查，可以加上 **`-i`**：

```bash
python3 ok --local -q 01 -i
```

### 自我验收标准

- [ ] Lab06 的 **Q1–Q3** 全部通过 `python3 ok --local` 自测。
- [ ] Ants 的 **Problem 1–12** 全部通过 `python3 ok --local` 自测。
- [ ] 能用自己的话讲清楚 **类与实例、类属性与实例属性、继承与 `super()`** 各自在代码里解决了什么问题。

::: details 可选：用 GitHub 存档自己的练习
```text
cs61a-oop-practice/
├── README.md        # 记录自己的进度与踩坑笔记
├── lab06/           # CS61A Lab06（Q1–Q3）
└── ants/            # CS61A Ants（Problem 1–12）
```
:::

---

## 二、命令行与工程工具补齐：MIT Missing Semester

想把 Shell、Vim/Neovim、调试工具、Git 与命令行效率系统补齐，强烈推荐麻省理工学院的开源课程《The Missing Semester of Your CS Education》：

- **官方网址**：<https://missing.csail.mit.edu/>
- **中文版网址**：<https://missing-semester-cn.github.io/>

建议优先看：**课程概览与 Shell**、**Shell 工具和脚本**、**命令行环境**、**版本控制（Git）**。

---

## 三、强化学习与机器人训练

有兴趣往机器人走路、踢球、起身训练方向深入时，可以补充强化学习与物理仿真基础，了解 **PPO**、**MuJoCo**、`stable_baseline3` 以及 **`booster_gym`**。

推荐一门偏实践的免费课程，会带你一步步动手训练虚拟环境里的智能体：

- **深度强化学习（Hugging Face）**：<https://huggingface.co/learn/deep-rl-course/unit0/introduction>
