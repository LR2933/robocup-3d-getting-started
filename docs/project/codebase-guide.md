---
title: 底层代码架构与读码指南
description: 理解 2026 新版 BahiaRT-MujOCo-base 的真实目录结构、VS Code 读码技巧、感知决策闭环与球场坐标系（含交互式 7v7 球场坐标探索器）
stage: 双轨汇合 · 仿真实战
platform: 仅 Ubuntu
duration: 20 分钟
level: 入门必读
goal: 能用 VS Code 顺藤摸瓜读懂新版底层代码骨架，并掌握 fifa7vs7 球场 (x, y) 坐标系约定
prerequisites:
  - text: 热身：5 分钟完成第一次改代码
    link: /project/first-code-change
---

# 底层代码架构与读码指南

跑通仿真、热身改过一次代码后，下一步不是盲目复制粘贴，而是先看清 **2026 新版 `BahiaRT-MujOCo-base`** 的骨架。本页帮你梳理真实的核心文件位置、VS Code 读码技巧，以及做开球站位和守门员任务必备的坐标系概念。

## 一次仿真周期里发生了什么？

每名球员启动后都是一个独立进程，和服务器连上 `127.0.0.1:60000` 后，会在 `mujococodebase/agent.py` 的主循环里持续执行下面四步：

<AgentLoopDiagram />

## 用 VS Code 顺藤摸瓜读代码的 3 个技巧

面对几十个陌生的代码文件，记住这 3 个动作比从头到尾硬啃快十倍：

1. **只看左侧目录树找入口**：先打开 `start.sh`、`run_player.py`、`mujococodebase/agent.py`，别一上来扎进深层子目录。
2. **善用全局搜索（<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>）**：想知道某个变量或状态（例如 `BEAM_POSES`、`PLAY_ON`、`our_team_players`）在哪些文件里用过，直接搜关键词，所有出现位置一次列齐。
3. **按住 <kbd>Ctrl</kbd> 点击函数名或类名**：VS Code 会直接跳到它“定义的地方”，读完按 <kbd>Alt</kbd> + <kbd>←</kbd> 就能跳回刚才那一行（也可以结合 DeepSeek Harness、Google Antigravity 或 ChatGPT App 帮你逐行解释陌生代码）。

## 核心目录与文件导览（2026 新版）

以下是后续实战任务中最常接触到的真实目录与文件：

| 路径 | 通俗职责说明 | 对应任务 |
| --- | --- | --- |
| `pyproject.toml` | `uv` 依赖清单与 Python 版本要求（**第 14 行错误的 `logging` 需删除**） | 任务 1.1 |
| `start.sh` / `start3v3.sh` | 默认启动 7v7 / 3v3 球员脚本，支持 `./start.sh [host] [port] [team_name]` | 任务 1.1 |
| `kill.sh` | 一键结束所有 `python3 run_player` 残留进程 | 日常调试 |
| `build_binary.sh` | 用 PyInstaller 打包二进制 `.tar.gz` 发布包 | 任务 1.6 / [编译指南](./build-binary.md) |
| `run_player.py` | 单个球员进程入口，解析 `-t`、`-n`、`--host`、`--port`、`-f`（默认 `fifa7vs7`） | 启动入口 |
| `mujococodebase/agent.py` | 组装 `World`、`Server`、`Robot`、`SkillsManager`、`DecisionMaker` 并驱动主循环 | 架构核心 |
| `mujococodebase/server.py` | 负责与 `rcssservermj` 进行 TCP 收发消息与 `commit_beam` | 通信 / 排错 |
| `mujococodebase/world_parser.py` | 解析服务器感知字符串，更新 `ball_pos`、`our_team_players` 等 | 感知解析 |
| `mujococodebase/world/field.py` | 球场尺寸与球门位置定义（已内置 `FIFA7vs7Field` `55 × 36 m`） | 任务 1.3 |
| `mujococodebase/world/world.py` | 世界模型汇总：球位置、队友/对手列表、跌倒判定与球场初始化 | 任务 1.4 |
| `mujococodebase/world/play_mode.py` | 比赛状态枚举 `PlayModeEnum` 与分组 `PlayModeGroupEnum` | 任务 1.2 / 1.5 |
| `mujococodebase/decision_maker.py` | 球员“大脑”：开球站位 `BEAM_POSES`、状态决策分支与 `carry_ball()` | 任务 1.2–1.5 |
| `mujococodebase/skills/` | 技能系统（`skills_manager.py`、`walk/walk.onnx`、`keyframe/get_up/`） | 自选进阶 |

## 推荐的 4 步读码顺序

顺着“程序怎么启动、每帧怎么思考”这条线往下追，思路最清晰：

1. **看 `start.sh`**：它怎么循环启动 7 个球员进程？支持传入哪些命令行参数？
2. **看 `run_player.py` 与 `mujococodebase/agent.py`**：命令行参数怎么传给 `Agent`？主循环 `while True` 里按什么顺序调用了 `receive`、`update`、`update_current_behavior`、`send`？
3. **看 `mujococodebase/world/world.py` 与 `play_mode.py`**：球场怎么初始化？比赛状态是如何归类到 `ACTIVE_BEAM`、`PASSIVE_BEAM`、`OUR_KICK`、`THEIR_KICK` 这些分组里的？
4. **看 `mujococodebase/decision_maker.py` 与 `skills/skills_manager.py`**：当前 `BEAM_POSES` 怎么查表？`update_current_behavior()` 怎么调用 `Walk`、`GetUp`、`Neutral` 技能？

::: tip 终端里也能秒搜代码
除了 VS Code 全局搜索，在仓库根目录直接跑这条命令也很顺手：

```bash
grep -rn "关键字" mujococodebase/ run_player.py
```
:::

## 交互式球场坐标系与站位探索器

在完成 **任务 1.2（区分开球双阵型）** 和 **任务 1.3（守门员防守）** 前，可以先在下面这张图里直观感受 **`fifa7vs7`（`55 × 36 m`）** 球场边界、坐标原点与不同号位的参考位置。

- 可以切换 **55 × 36 m（2026 7v7 比赛球场）** 与 **30 × 20 m（小场参考）**。
- 可以切换 **7v7 阵型** 与 **3v3 阵型**，点击球员圆点或下方号位按钮查看职责与参考坐标。
- 在电脑端移动鼠标到球场任意位置，右下角会实时显示 `(x, y)` 物理坐标。

<PitchExplorer />

::: warning 实测核对坐标约定
不同底层分支对球场长宽对应 `X/Y` 轴以及己方半场的正负号可能存在差异。写代码前请对照 `mujococodebase/world/field.py` 与 `decision_maker.py` 中 `FIFA7vs7Field` 的定义，并在 MuJoCo 窗口里启动一次核对 1 号守门员是否真的站在**己方**球门前。
:::

::: tip 下一步
看完代码骨架后，就可以打开 [3D 仿真实战任务清单](./task-list.md) 开始真正的球队改造啦！
:::
