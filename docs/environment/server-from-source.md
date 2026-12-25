# 从源码安装服务器

[快速启动仿真与底层代码](../project/quick-start.md) 中安装 `rcssservermj` 服务器用的是 `pipx` 安装方式。这种安装方式简单快速，但是安装的一般都不是最新的版本，所以在这里我们介绍如何从源码安装最新版服务器。

## 1. 拉取源代码

使用以下命令拉取源代码：

```bash
git clone https://gitlab.com/robocup-sim/rcssservermj.git
```

然后当前目录下就会出现一个 `rcssservermj` 文件夹，使用以下命令切换目录到 `rcssservermj` 下：

```bash
cd rcssservermj
```

## 2. 创建虚拟环境

使用以下命令创建虚拟环境，并且指定 Python 版本是 3.12：

```bash
uv venv --python 3.12
```

## 3. 安装依赖

使用以下命令在当前虚拟环境里安装依赖：

```bash
uv pip install -r requirements.txt
```

## 4. 安装服务器

使用以下命令在当前环境里安装服务器：

```bash
uv pip install -e .
```

## 5. 启动服务器

使用以下命令启动服务器：

```bash
uv run rcssservermj
```

但是这个命令只能在 `rcssservermj` 目录下才可以用。如果不嫌麻烦，可以每次都到这个文件夹里启动；如果嫌麻烦的话，可以用下面的方法创建一个别名。

## 6. 创建别名

打开位于家目录下的 `.bashrc`（`~/.bashrc`），把下面的命令复制进去（注意 `--directory` 后面的是 `rcssservermj` 的实际位置；如果你是在家目录下 `git clone` 的，那么就可以直接复制下面的命令）：

```bash
alias rcss="uv --directory ~/rcssservermj/ run rcssservermj"
```

使用以下命令重新加载 `.bashrc`：

```bash
source ~/.bashrc
```

然后你就可以在任何地方使用 `rcss` 启动服务器了。

::: tip 更懒一点的写法
如果你觉得敲 `rcss` 还是太麻烦了，你甚至可以把 `alias rcss="uv --directory ~/rcssservermj/ run rcssservermj"` 里的 `rcss` 改成 `r`，这样你就可以在任何地方敲个 `r` 启动服务器了。
:::
