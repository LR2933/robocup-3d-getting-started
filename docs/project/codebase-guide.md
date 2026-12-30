---
title: 底层代码架构与读码指南
description: 理解 BahiaRT-MujOCo-base 的核心文件职责、VS Code 读码技巧、感知决策闭环与球场坐标系（含交互式 7v7 球场坐标探索器）
stage: 双轨汇合 · 仿真实战
platform: 仅 Ubuntu
duration: 20 分钟
level: 入门必读
goal: 能用 VS Code 顺藤摸瓜读懂底层代码骨架，并掌握球场 (x, y) 坐标系约定
prerequisites:
  - text: 热身：5 分钟完成第一次改代码
    link: /project/first-code-change
---

# 底层代码架构与读码指南

跑通仿真、热身改过一次代码后，下一步不是盲目复制粘贴，而是先看清 `BahiaRT-MujOCo-base` 的骨架。本页帮你梳理核心文件位置、VS Code 读码技巧，以及做球场与站位任务必备的坐标系概念。

## 一次仿真周期里发生了什么？

每名球员启动后都是一个独立进程，和服务器连上 `127.0.0.1:60000` 后，会持续循环执行下面四步：

<AgentLoopDiagram />

## 用 VS Code 顺藤摸瓜读代码的 3 个技巧

面对几十个陌生的代码文件，记住这 3 个动作比从头到尾硬啃快十倍：

1. **只看左侧目录树找入口**：先打开 `start.sh`、`run_player.py`，别一上来扎进深层子目录。
2. **善用全局搜索（<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>）**：想知道某个参数（例如球场名、队名、`play_mode`）在哪些文件里用过，直接搜关键词，所有出现位置一次列齐。
3. **按住 <kbd>Ctrl</kbd> 点击函数名或类名**：VS Code 会直接跳到它“定义的地方”，读完按 <kbd>Alt</kbd> + <kbd>←</kbd> 就能跳回刚才那一行（也可以结合 DeepSeek Harness 或 Google Antigravity 帮你逐行解释陌生代码）。

## 核心目录与文件导览

以下是后续任务中最常接触到的目录与文件（基于 `BahiaRT-MujOCo-base` 仓库结构）：

| 路径 | 通俗职责说明 | 对应任务 |
| --- | --- | --- |
| `start.sh` / `start3v3.sh` | 一键启动多名球员的脚本，参考它写 `start_7v7.sh` | 任务 1.1 |
| `kill.sh` | 一键关闭所有正在跑的球员进程 | 日常调试 |
| `build_binary.sh` | 把球队打包成比赛用二进制 `.tar.gz` 包（含 `PyInstaller`） | [编译与打包二进制球队](./build-binary.md) |
| `pyproject.toml` / `uv.lock` | `uv` 依赖清单与版本锁文件 | 环境管理 |
| `run_player.py` | 单个球员进程的“大门”，接收启动脚本传来的参数 | 任务 1.2 |
| `mujococodebase/server.py` | 负责和 `rcssservermj` 收发网络消息 | 排错/通信 |
| `mujococodebase/world/field.py` | 存放球场长宽、边界、球门位置等尺寸参数 | 任务 1.2 |
| `world.py` | 世界模型汇总：按球场名加载对应球场并记录场上信息 | 任务 1.2 |
| `decision_maker.py` | 球员“大脑”：初始站位、守门员防守与比赛状态逻辑 | 任务 1.3–1.5 |
| `.../get_up/get_up_back.yaml` | `skills/keyframe/get_up/` 下仰面跌倒起身的关节关键帧表 | 自选方向 |

## 推荐的 4 步读码顺序

顺着“程序怎么启动”这条线往下追，思路最清晰：

1. **看 `start.sh`**：它启动了几个球员进程？传给了 `run_player.py` 哪些参数（比如队名、球号、球场名）？
2. **看 `run_player.py`**：这些参数是怎么被接住的？它创建了哪些核心对象，主循环（`while`）在哪里？
3. **看 `mujococodebase/world/field.py` 和 `world.py`**：球场名字是怎么一步步传到 `world` 里并选中对应球场配置的？
4. **看 `decision_maker.py`**：球员在不同比赛状态（例如 `BeforeKickOff`、敌方开球、正常比赛）下分别走了哪段 `if/elif` 分支？守门员（1 号）和普通球员是怎么区分的？

::: tip 终端里也能秒搜代码
除了 VS Code 全局搜索，在仓库根目录直接跑这条命令也很顺手：

```bash
grep -rn "关键字" mujococodebase/ run_player.py
```
:::

## 交互式球场坐标系与站位探索器

在完成 **任务 1.2（新建 36 × 55 球场）** 和 **任务 1.3（设计 7v7 初始站位）** 前，可以先在下面这张图里直观感受球场边界、坐标原点与不同号位的参考位置。

- 可以切换 **55 × 36 m（任务 1.2 目标尺寸）** 与 **30 × 20 m（小场参考）**。
- 可以切换 **7v7 阵型** 与 **3v3 阵型**，点击球员圆点或下方号位按钮查看职责与参考坐标。
- 在电脑端移动鼠标到球场任意位置，右下角会实时显示 `(x, y)` 物理坐标。

<PitchExplorer />

::: warning 实测核对坐标约定
不同底层分支对球场长宽对应 `X/Y` 轴以及己方半场的正负号可能存在差异。写代码前请对照 `mujococodebase/world/field.py` 中现有球场的定义，并在 MuJoCo 窗口里启动一次核对 1 号守门员是否真的站在**己方**球门前。
:::

::: tip 下一步
看完代码骨架后，就可以打开 [3D 仿真实战任务清单](./task-list.md) 开始真正的球队改造啦！
:::
