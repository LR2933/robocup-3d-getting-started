---
title: 从源码安装服务器
description: 使用 git 和 uv 从源码安装最新版 rcssservermj 仿真服务器，并配置快捷启动别名
stage: 阶段一 · 环境搭建
duration: 20 分钟
level: 进阶可选
prerequisites:
  - text: 快速启动仿真与底层代码
    link: /project/quick-start
---

# 从源码安装服务器

在 [快速启动仿真与底层代码](../project/quick-start.md) 中，我们使用 `pipx` 快速安装了 `rcssservermj`。这种方式省事，但发布的包通常落后于仓库最新提交。

如果你需要最新的服务器修复或新特性，可以按本教程从源码安装。

::: info 前置确认
开始前确保系统已安装 `git` 和 `uv`。可通过 `git --version` 和 `uv --version` 检查；如果尚未安装 `uv`，请先参考 [快速启动 · 安装 uv](../project/quick-start.md#安装-uv)。
:::

## 1. 拉取源代码

先确认自己想把仓库放在哪里（推荐放在家目录 `~` 下），然后拉取源码并进入目录：

```bash
cd ~
git clone https://gitlab.com/robocup-sim/rcssservermj.git
cd rcssservermj
```

## 2. 创建虚拟环境

指定使用 Python 3.12 创建独立的虚拟环境（如果本机还没有 Python 3.12，`uv` 会自动尝试下载）：

```bash
uv venv --python 3.12
```

## 3. 安装依赖

在当前虚拟环境中安装项目依赖：

```bash
uv pip install -r requirements.txt
```

## 4. 安装服务器

使用可编辑模式（`-e`）安装当前源码目录：

```bash
uv pip install -e .
```

::: info 什么是 `-e .`（可编辑安装）？
它不会把代码复制进虚拟环境，而是建立一个指向当前 `rcssservermj` 文件夹的链接。这样你之后只要执行 `git pull` 拉取最新代码，改动会立刻生效，通常不用重新安装。
:::

## 5. 启动服务器

```bash
uv run rcssservermj
```

默认情况下，这个命令需要在 `rcssservermj` 目录下执行。为了在任意目录都能一键启动，可以配置一个命令别名。

## 6. 创建快捷别名

打开终端配置文件（Ubuntu 默认 Bash 是 `~/.bashrc`；如果你用的是 Zsh，则编辑 `~/.zshrc`），在文件末尾加入以下一行（注意 `--directory` 指向你实际的仓库路径）：

```bash
alias rcss="uv --directory ~/rcssservermj/ run rcssservermj"
```

让配置立即生效：

```bash
# Bash 用户
source ~/.bashrc

# Zsh 用户
source ~/.zshrc
```

之后在任意目录输入 `rcss` 就能启动源码版服务器。

::: tip 小技巧
你也可以把别名改成更短的 `r`，但先确认自己没有和系统其他命令冲突（可以用 `which r` 或 `type r` 检查）。
:::

## 与 `pipx` 安装版怎么区分？

如果之前已经用 `pipx install rcsssmj` 装过服务器，两个版本是可以同时存在的，但**不要同时启动两个服务器**（都会抢占 `60000` 和 `60001` 端口）：

- 运行 `rcssservermj`：启动的是 `pipx` 安装的发行版。
- 运行 `rcss`（你刚设的别名）：启动的是 `~/rcssservermj` 源码版。

## 后续如何更新源码版？

以后官方仓库有了新提交，只需要进入目录拉取更新即可：

```bash
cd ~/rcssservermj
git pull
# 若 requirements.txt 有变动，再补充执行一次：
uv pip install -r requirements.txt
```

::: tip 下一步
服务器装好后，回到 [快速启动仿真与底层代码](../project/quick-start.md#4-拉取并启动底层代码) 拉取并运行球队底层代码。
:::
