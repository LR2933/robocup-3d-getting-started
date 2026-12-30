---
title: 跑起第一场机器人足球
description: 深入理解 Python 虚拟环境与 uv，使用 uv tool 安装 rcssservermj 仿真服务器，拉取并运行 BahiaRT-MujOCo-base 底层代码
stage: 双轨汇合 · 仿真实战
platform: 仅 Ubuntu
duration: 30 分钟
level: 入门实践
goal: 在自己电脑的 MuJoCo 窗口里亲眼看到球场和上场的机器人，并学会干净地退出
prerequisites:
  - text: 装完 Ubuntu 后的第一小时
    link: /environment/ubuntu-post-install
  - text: 命令行（终端）零基础入门
    link: /learn/terminal-basics
---

# 跑起第一场机器人足球

恭喜你来到 **双轨汇合点**！这一页带你用最短路径跑通整套仿真环境，在屏幕上亲眼看到 MuJoCo 球场和活蹦乱跳的机器人。

::: info 相关仓库地址
- **仿真服务器**（虚拟球场和裁判）：<https://gitlab.com/robocup-sim/rcssservermj>
- **底层球队代码**（球员的大脑）：<https://gitlab.com/bahiart/BahiaRT-MujOCo-base>
:::

## 出发前 10 秒确认清单

打开 Ubuntu 终端（<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>），确认两件事：

- [ ] 你现在处于 **Ubuntu 系统**（不是 Windows）。
- [ ] 执行下面命令能看到 `git` 和 `curl` 的版本号（如果提示找不到，先去 [装完 Ubuntu 后的第一小时](../environment/ubuntu-post-install.md) 安装）：
  ```bash
  git --version && curl --version | head -n 1
  ```

## 1. 更新系统软件包

```bash
sudo apt update
sudo apt upgrade -y
```

> 预期效果：终端滚过一堆进度条后回到命令行提示符，没有红字报错。

## 2. 重点认识：虚拟环境与 `uv`

跑 Python 项目之前，先花 3 分钟彻底弄懂 **虚拟环境** 和 **`uv`** —— 学会它们，以后无论做课程作业还是跑实验室项目，再也不用被“装包冲突”“版本打架”折磨。

### 2.1 为什么写 Python 项目必须用“虚拟环境”？

想象一下：你电脑里同时在做两个项目——
- 课程作业需要 **NumPy 1.x**；
- RoboCup 3D 底层代码需要 **NumPy 2.x**。

如果把所有依赖包都一股脑装进系统自带的“全局 Python”里，装完新的就把旧的顶掉了，**两个项目至少得崩一个！**

**虚拟环境（Virtual Environment）** 就是给每个项目单独建一个“**独立沙盒文件夹**”（本项目里叫 `.venv`）：
- 项目 A 装什么版本都待在 A 自己的 `.venv` 里，互不打架；
- 哪天不想玩这个项目了，直接删掉文件夹就彻底干干净净，绝不污染系统！

### 2.2 为什么实验室统一推荐 `uv`？

以前用 Python，新手得分别学 `venv`（建沙盒）、`pip`（装依赖）、`pyenv`（管 Python 版本）、`pipx`（装命令行工具）四套工具。

现在我们统一只用 **`uv`** —— 它由 Rust 编写，安装依赖比传统 `pip` **快 10–100 倍**，而且**一个工具全包办**：

| `uv` 核心命令 | 它干什么用？ | 本项目哪里会用到？ |
| --- | --- | --- |
| `uv sync` | 读取 `pyproject.toml` 和 `uv.lock`，自动建好 `.venv` 并把全部依赖精准装齐 | 进入 `BahiaRT-MujOCo-base` 首次配置 |
| `uv run <命令>` | 自动借用当前项目的 `.venv` 来运行代码，不用每次手动敲激活命令 | `uv run ./start.sh` 启动球队 |
| `uv tool install <包名>` | 把独立的命令行软件装进专属隔离环境，同时让你在任何目录都能直接运行它 | `uv tool install rcsssmj` 安装仿真服务器 |
| `uv python install` | 电脑缺少合适的 Python 版本时自动下载管理 | 跨项目切换不同 Python 版本 |

### 2.3 安装并验证 `uv`

使用官方脚本安装 `uv`：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

安装完成后**把终端关掉再重新打开一个新的**（刷新 `PATH` 环境变量），输入以下命令验证：

```bash
uv --version
```

> 正常会打印类似 `uv 0.x.x` 的版本号。如果提示 `command not found`，先重开终端再试，或查 [常见问题与排错手册](../reference/troubleshooting.md)。

::: tip 下载依赖缓慢？
如果后面运行 `uv tool install` 或 `uv sync` 时下载速度很慢，可以在命令前临时加上清华镜像源加速：

```bash
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv tool install rcsssmj
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv sync
```
:::

## 3. 安装并启动仿真服务器（终端 1）

直接使用 `uv tool` 安装仿真服务器（`uv` 会自动把它隔离装好并暴露 `rcssservermj` 命令）：

```bash
uv tool install rcsssmj
```

> 预期效果：终端显示安装完成并提示已提供 `rcssservermj` 命令（如果提示找不到 `rcssservermj`，执行一次 `uv tool update-shell` 并重开终端）。

**重新打开一个终端**（我们叫它 **终端 1**），启动服务器：

```bash
rcssservermj
```

> **正常预期画面**：终端 1 会显示监听 `127.0.0.1:60000`（球员连接）与 `127.0.0.1:60001`（监视画面），同时弹出 **MuJoCo** 球场窗口，顶部显示 `BeforeKickOff`。

::: tip 电脑配置不高、画面卡顿或机器人抖动？
如果觉得实时运行跟不上导致物理行为不稳定，可以在启动服务器时加上同步慢放参数：
```bash
rcssservermj --sync --no-realtime
```
这样服务器每帧都会等所有球员发回指令再推进，比赛会慢一点但动作完全准确。
:::

## 4. 拉取并启动底层代码（终端 2）

**保留终端 1 不要关！** 新开一个 **终端 2**，拉取底层代码：

```bash
cd ~
git clone https://gitlab.com/bahiart/BahiaRT-MujOCo-base.git
```

![当前目录下出现 BahiaRT-MujOCo-base 文件夹即表示拉取成功](../assets/images/guide/base-code.webp)

<p class="img-caption">当前目录下出现了 BahiaRT-MujOCo-base 就是拉取成功了</p>

::: danger 必做修复：先删除 `pyproject.toml` 第 14 行的错误依赖！
新版 `BahiaRT-MujOCo-base` 的 `pyproject.toml` **第 14 行**误写了 `"logging (>=0.4.9.6,<0.5.0.0)",`（`logging` 已是 Python 3 内置标准库，PyPI 上那个老版本会直接导致 **`uv sync` 报错**）。

在执行 `uv sync` 前，先用 VS Code（或任意编辑器）打开 `~/BahiaRT-MujOCo-base/pyproject.toml`，**把第 14 行整行删掉并保存**，再往下继续！（确认删完后其余依赖行末尾逗号正常。）
:::

进入仓库目录，运行 `uv sync` 自动创建虚拟环境并安装全部依赖：

```bash
cd ~/BahiaRT-MujOCo-base
uv sync
```

> 预期效果：依赖逐个下载安装完成，仓库里会多出一个隐藏的 `.venv` 虚拟环境文件夹。

![uv sync 自动安装项目依赖](../assets/images/guide/uv-sync.webp)

<p class="img-caption">uv sync 安装依赖</p>

确认终端 1 的服务器仍在运行，在终端 2 启动球队（新版 `start.sh` 默认拉起 **7 名球员**，球场为 2026 7v7 `fifa7vs7`，并支持传参 `./start.sh [host] [port] [team_name]`）：

```bash
uv run ./start.sh
```

> **正常预期画面**：终端 1 连续打印 `New agent connection` 与 `Player ... joined the game`（共 7 名球员，默认队名 `MujocoCodebase`），同时 MuJoCo 窗口里的球场上出现 7 名机器人，说明你已经成功跑通整个环境！

![左侧终端运行服务器与球队代码，右侧弹出 MuJoCo 球场画面](../assets/images/guide/start.webp)

<p class="img-caption">左侧上下分别运行服务器与底层代码，右侧为 MuJoCo 球场画面</p>

## 5. 顺手用 VS Code 打开项目 & 干净退出

在终端 2 的 `BahiaRT-MujOCo-base` 目录里，可以顺手敲一句 `code .` 用 VS Code 打开整个项目文件夹看看里面长什么样！

每次调试结束，请按以下顺序关闭，避免后台残留进程占用 `60000` 端口：

1. 在终端 2（底层代码目录）运行：`./kill.sh`（结束全部球员进程）。
2. 切回终端 1 按 <kbd>Ctrl</kbd> + <kbd>C</kbd> 停止 `rcssservermj`。

::: tip 下一步
已经亲眼看到机器人站上球场了吗？先别急着做大任务！我们准备了一节超有成就感的 5 分钟热身：[热身：5 分钟完成第一次改代码](./first-code-change.md)。如果中途卡住了，直接查 [常见问题与排错手册](../reference/troubleshooting.md)。
:::
