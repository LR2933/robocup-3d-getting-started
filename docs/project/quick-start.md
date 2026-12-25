---
title: 快速启动仿真与底层代码
description: 安装 pipx 和 uv，部署 rcssservermj 仿真服务器，拉取并运行 BahiaRT-MujOCo-base 底层代码
stage: 阶段三 · 项目实战
duration: 30 分钟
level: 入门实践
prerequisites:
  - text: Linux 环境选型
    link: /environment/linux-overview
  - text: Linux 与 Shell 入门
    link: /basics/linux-shell
---

# 快速启动仿真与底层代码

这一页带你用最短路径跑通整套仿真环境，在屏幕上看到 MuJoCo 球场和上场的机器人。

::: info 相关仓库地址
- **仿真服务器**：<https://gitlab.com/robocup-sim/rcssservermj>
- **底层球队代码**：<https://gitlab.com/bahiart/BahiaRT-MujOCo-base>
:::

## 1. 更新系统软件包

在开始前先更新一次 `apt` 索引和系统软件包：

```bash
sudo apt update
sudo apt upgrade -y
```

## 2. 安装 pipx 和 uv

我们需要两个 Python 工具：`pipx` 用来装命令行工具（仿真服务器），`uv` 用来管理项目依赖和虚拟环境。

### 安装 pipx

```bash
sudo apt install pipx
pipx ensurepath
```

执行完 `pipx ensurepath` 后**关掉并重新打开终端**，再用 `pipx --version` 验证安装是否成功（`uv` 验证方法相同）。

![使用 pipx --version 验证安装是否成功](../assets/images/guide/pipx.webp)

<p class="img-caption">pipx --version 可以用来验证是否安装成功（uv 同理）</p>

### 安装 uv

::: info 什么是虚拟环境？
你可以把虚拟环境理解成一个独立的“沙盒”文件夹。它让不同项目各自安装自己需要的 Python 版本和依赖包，互不打架。
:::

使用官方脚本安装 `uv`：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

安装完成后同样建议**重开一个终端**，运行 `uv --version` 确认能正常识别命令。

::: tip 下载依赖缓慢？
如果后面运行 `uv sync` 时下载速度很慢，可以临时指定国内镜像源加速：

```bash
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv sync
```
:::

## 3. 安装并启动服务器

使用 `pipx` 安装仿真服务器：

```bash
pipx install rcsssmj
```

**重新打开一个终端**（称为**终端 1**），执行以下命令启动服务器：

```bash
rcssservermj
```

正常启动后，终端 1 会显示监听 `127.0.0.1:60000`（球员连接）与 `127.0.0.1:60001`（监视画面），同时弹出 **MuJoCo** 球场窗口，顶部显示 `BeforeKickOff`。

::: tip 想使用最新版本服务器？
通过 `pipx` 安装简单快速，但版本通常不是最新。如果需要最新修复或新功能，请查阅 [从源码安装服务器](../environment/server-from-source.md)。
:::

## 4. 拉取并启动底层代码

**保留终端 1 不要关**，新开一个**终端 2**，拉取底层代码：

```bash
git clone https://gitlab.com/bahiart/BahiaRT-MujOCo-base.git
```

![当前目录下出现 BahiaRT-MujOCo-base 文件夹即表示拉取成功](../assets/images/guide/base-code.webp)

<p class="img-caption">当前目录下出现了 BahiaRT-MujOCo-base 就是拉取成功了</p>

进入仓库目录，确认当前路径下有 `pyproject.toml`，执行 `uv sync` 自动创建虚拟环境并安装全部依赖：

```bash
cd BahiaRT-MujOCo-base
uv sync
```

![uv sync 自动安装项目依赖](../assets/images/guide/uv-sync.webp)

<p class="img-caption">uv sync 安装依赖</p>

依赖安装完成后，确认终端 1 的服务器仍在运行，在终端 2 执行：

```bash
uv run ./start.sh
```

看到终端 1 连续打印 `New agent connection` 与 `Player ... joined the game`，并且 MuJoCo 窗口里的球场上出现多名机器人，说明你已经成功跑通环境！

![左侧终端运行服务器与球队代码，右侧弹出 MuJoCo 球场画面](../assets/images/guide/start.webp)

<p class="img-caption">左侧上下分别运行服务器与底层代码，右侧为 MuJoCo 球场画面</p>

## 5. 如何干净地退出？

每次调试结束，建议按以下顺序关闭，避免后台残留进程占用端口：

1. 在底层代码目录运行 `./kill.sh`（结束全部球员进程）。
2. 切回终端 1 按 <kbd>Ctrl</kbd> + <kbd>C</kbd> 停止 `rcssservermj`。

::: tip 下一步
已经看到球场画面了吗？接下来推荐阅读 [底层代码架构与读码指南](./codebase-guide.md)，弄清楚项目里各文件的职责与球场坐标系，然后再开始做任务。如果中途报错，请直接查 [常见问题与排错手册](./troubleshooting.md)。
:::
