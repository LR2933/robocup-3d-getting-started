# 快速启动仿真与底层代码

终于可以开始我们的项目了！

## 1. 更新系统软件包

在开始之前，我们先更新一下，确保我们的系统和 apt 软件包是最新的：

```bash
sudo apt update
sudo apt upgrade -y
```

## 2. 安装 pipx 和 uv

然后我们要先安装两个工具：**pipx** 和 **uv**。

### 安装 pipx

`pipx` 是一个专门用来管理和安装 Python 命令行应用的工具，安装命令如下：

```bash
sudo apt install pipx
```

![pipx --version 可以用来验证是否安装成功（uv 同理）](../assets/images/guide/pipx.webp)

<p class="img-caption">pipx --version 可以用来验证是否安装成功（uv 同理）</p>

### 安装 uv

`uv` 是目前 Python 领域最颠覆性的“全家桶”级包管理工具，我们用它来创建和管理虚拟环境。

::: info 什么是虚拟环境？
简单来说，虚拟环境就是一个独立、隔离的“沙盒”文件夹。它允许你在同一台电脑上，为不同的项目安装不同版本、互不干扰的 Python 包和依赖。
:::

安装命令如下：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

## 3. 安装并启动服务器

相关仓库地址：

- **服务器**：<https://gitlab.com/robocup-sim/rcssservermj>
- **底层代码**：<https://gitlab.com/bahiart/BahiaRT-MujOCo-base>

使用 `pipx` 安装服务器的命令如下：

```bash
pipx install rcsssmj
```

启动服务器的命令是（**启动前需要重新打开终端才会生效**）：

```bash
rcssservermj
```

::: tip 想使用最新版本服务器？
通过 `pipx` 安装简单快速，但通常不是最新版本。如果需要从源码安装最新版本的 `rcssservermj`，请查阅 [从源码安装服务器](../environment/server-from-source.md)。
:::

## 4. 拉取并启动底层代码

拉取底层代码的命令为：

```bash
git clone https://gitlab.com/bahiart/BahiaRT-MujOCo-base.git
```

![当前目录下出现了 BahiaRT-MujOCo-base 就是拉取成功了](../assets/images/guide/base-code.webp)

<p class="img-caption">当前目录下出现了 BahiaRT-MujOCo-base 就是拉取成功了</p>

然后我们需要为底层代码安装依赖。首先进入 `BahiaRT-MujOCo-base` 文件夹里，确保当前路径下有 `pyproject.toml` 这个文件，使用以下命令即可自动安装所有依赖：

```bash
uv sync
```

![uv sync 安装依赖](../assets/images/guide/uv-sync.webp)

<p class="img-caption">uv sync 安装依赖</p>

等待依赖安装完成后，确保服务器已经启动，在当前路径下运行以下命令即可启动底层代码：

```bash
uv run ./start.sh
```

![启动服务器和启动代码](../assets/images/guide/start.webp)

<p class="img-caption">启动服务器和启动代码</p>
