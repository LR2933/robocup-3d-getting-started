---
title: 认识 RoboCup 3D 与学习路线
description: 了解 RoboCup 3D 仿真足球、MuJoCo 仿真服务器与底层代码的运行机制，以及四阶段入门时间规划
stage: 导学
duration: 10 分钟
level: 入门必读
---

# 认识 RoboCup 3D 与学习路线

欢迎加入安徽理工大学 RoboCup 实验室 **3D 仿真组**。这份文档帮助你先建立整体认知：我们到底在做什么、比赛程序是如何跑起来的，以及接下来几周该按什么顺序推进。

## 什么是 RoboCup 3D 仿真足球？

RoboCup 3D 仿真组（Soccer Simulation 3D）是机器人在虚拟物理世界中进行足球对抗的项目。你不需要焊电路或修电机，而是专注写程序控制多名人形机器人：看懂场上局势、判断队友和对手的位置、协调跑位、踢球、防守与跌倒起身。

当前实验室使用的是基于 **MuJoCo** 物理引擎的新一代仿真环境，由两部分组成：

| 组件 | 仓库地址 | 职责 |
| --- | --- | --- |
| `rcssservermj` | <https://gitlab.com/robocup-sim/rcssservermj> | 仿真服务器与裁判系统：负责物理计算、比赛计时、球场与规则判定，并渲染 MuJoCo 画面。 |
| `BahiaRT-MujOCo-base` | <https://gitlab.com/bahiart/BahiaRT-MujOCo-base> | 底层球员代码框架：每名上场球员都是一个独立客户端进程，接收感知数据并输出动作指令。 |

## 程序是怎么跑起来的？

仿真采用典型的 **客户端-服务器（Client-Server）** 架构，服务器与球队代码之间通过本机 TCP 端口通信：

<SimArchDiagram />

1. 先启动服务器 `rcssservermj`，它会在 `127.0.0.1:60000` 等待球员连接，在 `127.0.0.1:60001` 提供监视画面。
2. 再运行底层代码的启动脚本（例如 `./start.sh`），脚本会拉起多个球员进程，各自连上 `60000` 端口。
3. 比赛进行时，每个球员进程都在不断重复同一个闭环：**接收服务器发来的视觉/关节状态 → 更新自己眼里的球场状态 → 做出决策 → 发回动作控制指令**。

::: info 这意味着什么？
以后你改球队行为时，主要改的是 `BahiaRT-MujOCo-base` 里的代码；而 `rcssservermj` 负责提供统一的球场和物理规则。两者分开运行，也方便你以后把自己的球队和别的学校编译好的二进制球队放在同一个服务器上对打。
:::

## 四阶段学习路线

建议按以下顺序推进，每个阶段结束时都会有一个能验证的成果：

| 阶段 | 包含内容 | 预计投入 | 完成标志 |
| --- | --- | --- | --- |
| **一、环境搭建** | [Linux 环境选型](../environment/linux-overview.md)、[Ubuntu 双系统安装](../environment/ubuntu-dual-boot.md) | 2–4 小时 | 电脑能启动进入 Ubuntu 24.04 桌面 |
| **二、必备基础** | [Linux 与 Shell 入门](../basics/linux-shell.md)、[Git 与 GitHub 协作](../basics/git-github.md)、[Python 与面向对象编程](../basics/python-oop.md) | 1–2 周 | 能用终端操作文件、用 SSH 推送 GitHub、理解类与对象 |
| **三、项目实战** | [快速启动仿真](../project/quick-start.md)、[底层代码架构导读](../project/codebase-guide.md)、[常见问题与排错](../project/troubleshooting.md) | 2–3 小时 | MuJoCo 窗口显示 `BeforeKickOff` 并看到球员上场 |
| **四、实战与练习** | [3D 仿真实战任务](../tasks/task-list.md)、[OOP 专项练习：CS61A](../tasks/oop-homework.md) | 按个人节奏 | 完成 7v7 改造、守门员与比赛状态逻辑，并通过 OOP 本地自测 |

### 按基础跳读建议

- **完全零基础**：按表格从头到尾顺序学，先装好双系统，再练终端和 Git。
- **已经有 Ubuntu 系统**：跳过前两篇装机文档，直接看 [快速启动仿真与底层代码](../project/quick-start.md)。
- **Python / OOP 与项目实战可以并行**：不用等 CS61A 全部刷完才启动仿真，一边跑代码一边补基础，理解会更快。

## 实验室学习建议

1. **前期的简单任务自己动手写代码**：可以让 AI 解释报错或讲解概念，但不要让 AI 直接替你改球队代码。亲手写过一遍启动脚本、球场类和站位逻辑，后面才读得懂更复杂的模块。
2. **每完成一个小改动就 Git 提交一次**：提交信息写清“改了什么、为什么改”。改崩了随时能回退，复盘时也清楚自己做过哪些尝试。
3. **遇到报错先查日志和排错手册**：大部分新手卡点都集中在环境变量、`PATH`、端口占用、校园网连接这几类，可以先翻 [常见问题与排错手册](../project/troubleshooting.md)。

::: tip 下一步
准备好开始了吗？请先阅读 [Linux 环境选型](../environment/linux-overview.md)，确定适合自己电脑的环境方案。
:::
