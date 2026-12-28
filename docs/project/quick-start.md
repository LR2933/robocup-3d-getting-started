---
title: 跑起第一场机器人足球
description: 在 Ubuntu 上安装 pipx 与 uv，部署 rcssservermj 仿真服务器，拉取并运行 BahiaRT-MujOCo-base 底层代码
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

## 2. 安装 `pipx` 和 `uv`

我们需要两个很方便的 Python 小工具：
- **`pipx`**：用来安装独立的命令行软件（这里用来装仿真服务器）；
- **`uv`**：用来给项目自动搭“独立沙盒”（虚拟环境）并飞快下载它需要的依赖包。

### 安装 `pipx`

```bash
sudo apt install pipx
pipx ensurepath
```

执行完 `pipx ensurepath` 后**把终端关掉再重新打开一个新的**（刷新 `PATH` 环境变量），然后验证：

```bash
pipx --version
```

> 正常会打印出一串版本号，如 `1.4.3`（不同系统版本可能略有差异）。

![使用 pipx --version 验证安装是否成功](../assets/images/guide/pipx.webp)

<p class="img-caption">pipx --version 可以用来验证是否安装成功（uv 同理）</p>

### 安装 `uv`

::: info 什么是虚拟环境？
你可以把虚拟环境理解成一个独立的“沙盒”文件夹。它让不同项目各自安装自己需要的 Python 版本和依赖包，互不打架。
:::

使用官方脚本安装 `uv`：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

安装完成后同样**关掉并重开一个终端**，输入：

```bash
uv --version
```

> 正常会打印类似 `uv 0.x.x` 的版本号。如果提示 `command not found`，先重开终端再试，或查 [常见问题与排错手册](../reference/troubleshooting.md)。

::: tip 下载依赖缓慢？
如果后面运行 `uv sync` 时下载速度很慢，可以临时指定国内清华镜像源加速：

```bash
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv sync
```
:::

## 3. 安装并启动仿真服务器（终端 1）

使用 `pipx` 安装仿真服务器：

```bash
pipx install rcsssmj
```

> 预期效果：最后显示 `done! ✨ 🌟 ✨` 并提示已安装 `rcssservermj` 命令。

**重新打开一个终端**（我们叫它 **终端 1**），启动服务器：

```bash
rcssservermj
```

> **正常预期画面**：终端 1 会显示监听 `127.0.0.1:60000`（球员连接）与 `127.0.0.1:60001`（监视画面），同时弹出 **MuJoCo** 球场窗口，顶部显示 `BeforeKickOff`。

## 4. 拉取并启动底层代码（终端 2）

**保留终端 1 不要关！** 新开一个 **终端 2**，拉取底层代码：

```bash
cd ~
git clone https://gitlab.com/bahiart/BahiaRT-MujOCo-base.git
```

![当前目录下出现 BahiaRT-MujOCo-base 文件夹即表示拉取成功](../assets/images/guide/base-code.webp)

<p class="img-caption">当前目录下出现了 BahiaRT-MujOCo-base 就是拉取成功了</p>

进入仓库目录，运行 `uv sync` 自动创建虚拟环境并安装全部依赖：

```bash
cd ~/BahiaRT-MujOCo-base
uv sync
```

> 预期效果：依赖逐个下载安装完成，仓库里会多出一个隐藏的 `.venv` 虚拟环境文件夹。

![uv sync 自动安装项目依赖](../assets/images/guide/uv-sync.webp)

<p class="img-caption">uv sync 安装依赖</p>

确认终端 1 的服务器仍在运行，在终端 2 启动球队：

```bash
uv run ./start.sh
```

> **正常预期画面**：终端 1 连续打印 `New agent connection` 与 `Player ... joined the game`，同时 MuJoCo 窗口里的球场上出现多名机器人，说明你已经成功跑通整个环境！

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
