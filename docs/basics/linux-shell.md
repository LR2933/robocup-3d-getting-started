---
title: Linux 与 Shell 入门
description: 掌握终端常用快捷键、文件系统路径、核心命令与环境变量配置，配合 MIT Missing Semester 夯实基础
stage: 阶段二 · 必备基础
duration: 1–2 小时
level: 零基础
---

# Linux 与 Shell 入门

装好 Linux 后，你会发现很多教程和开发操作都在黑框框（终端）里完成。虽然图形界面足够应付日常使用，但跑仿真服务器、查日志、操作 Git、管理 Python 环境，全都离不开 **Shell**。

## 什么是 Shell？

> “如今的计算机有多种接收命令的方式：华丽的图形界面、语音输入、AR/VR，以及近期兴起的大语言模型。这些方式在 80% 的场景下都很好用，但它们有一个根本性的局限——你无法点击一个不存在的按钮，也无法发出一条未被编程的语音指令。要充分利用计算机的所有工具，我们需要「复古」一下，回到一个古老而强大的文本界面：Shell。”
>
> —— MIT *The Missing Semester of Your CS Education*

## 先记住三个核心概念

### 1. 目录与路径

Linux 没有 C 盘、D 盘，所有文件都在一棵以 `/`（根目录）为起点的树里：

| 符号 / 路径 | 含义 | 示例 |
| --- | --- | --- |
| `/` | 根目录，整个系统的起点 | `/etc`, `/usr` |
| `~` | 当前用户的家目录（通常为 `/home/你的用户名`） | `~/rcssservermj` |
| `.` | 当前所在目录 | `./start.sh`（运行当前目录下的脚本） |
| `..` | 上一级目录 | `cd ..`（退回上一层） |

- **绝对路径**：从 `/` 开头，无论你当前在哪都能定位到，如 `/home/lr/BahiaRT-MujOCo-base`。
- **相对路径**：从当前目录出发，如 `./start.sh`、`../assets/images/`。

### 2. 终端效率快捷键

练熟这几个按键，能少敲一半命令：

| 快捷键 | 作用 |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> | Ubuntu 中快速打开终端 |
| <kbd>Tab</kbd> | 自动补全命令名、文件夹名或文件名（连按两次列出候选） |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | 终止当前正在运行的程序（如停掉服务器） |
| <kbd>Ctrl</kbd> + <kbd>R</kbd> | 反向搜索历史命令 |
| <kbd>Ctrl</kbd> + <kbd>L</kbd> | 清屏（等价于 `clear`） |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> / <kbd>V</kbd> | 终端内复制 / 粘贴（注意多了 Shift） |

### 3. 环境变量与 `~/.bashrc`

当你输入 `uv` 或 `rcssservermj` 时，Shell 会顺着环境变量 `PATH` 里列出的文件夹去寻找对应的可执行文件。如果提示 `command not found`，往往不是没装好，而是安装路径没加入 `PATH`——这时通常需要重开终端，或把路径写进 `~/.bashrc` 后执行 `source ~/.bashrc` 使其生效。

## 高频命令速查

下面这些命令覆盖了 3D 组日常 90% 的操作：

### 文件浏览与操作

```bash
pwd                     # 显示当前所在的完整路径
ls -la                  # 列出当前目录所有文件（包括隐藏文件，如 .git）
cd BahiaRT-MujOCo-base  # 进入指定目录
cd ~                    # 回到家目录
mkdir my-notes          # 新建文件夹
touch test.py           # 新建空文件
cp a.py b.py            # 复制文件（复制文件夹加 -r）
mv a.py docs/           # 移动或重命名文件
cat start.sh            # 一次性打印短文件内容
less console.log        # 分页浏览长日志（按 q 退出）
```

::: danger 使用 `rm` 要格外小心
Linux 终端里 `rm` 删除文件**不进回收站**。执行 `rm -rf 某目录` 前，先用 `pwd` 和 `ls` 看清当前位置和目标名字，千万不要手抖打成 `rm -rf /` 或 `rm -rf *`。
:::

### 检索与权限

```bash
grep -rn "field" mujococodebase/   # 在目录中递归搜索包含 field 的代码行
find . -name "*.yaml"              # 按文件名查找文件
chmod +x start_7v7.sh              # 给新建的启动脚本添加可执行权限
```

### 进程与排错

```bash
ps aux | grep python               # 查看正在运行的 python 进程
pkill -f rcssservermj              # 按名称结束残留的服务器进程
ss -tulnp | grep 60000             # 检查 60000 端口是否被占用
```

### 管道与重定向

```bash
cat start.sh | grep python         # 用 | 把前一个命令的输出传给下一个命令
uv run ./start.sh > run.log 2>&1   # 把标准输出和报错都保存到 run.log 方便排查
```

## 5 分钟动手小练习

打开终端，依次完成下面 5 步，感受一下基本流程：

1. 用 `mkdir -p ~/practice/rc3d && cd ~/practice/rc3d` 创建并进入练习目录。
2. 用 `echo 'echo "hello robocup"' > hello.sh` 写一个两行脚本。
3. 尝试运行 `./hello.sh`，观察是不是提示 `Permission denied`。
4. 用 `chmod +x hello.sh` 加上执行权限，再运行 `./hello.sh`。
5. 回到家目录 `cd ~`，用 `rm -r ~/practice` 清理刚才的练习目录。

## 进阶系统学习

想把 Shell、Vim、调试工具和命令行效率系统补齐，强烈推荐麻省理工学院的开源课程《The Missing Semester of Your CS Education》：

- **官方网址**：<https://missing.csail.mit.edu/>
- **中文版网址**：<https://missing-semester-cn.github.io/>

建议优先看这几节：**课程概览与 Shell**、**Shell 工具和脚本**、**命令行环境**、**版本控制（Git）**。课程配有文字、视频和课后练习。

![Missing Semester 中文版网站截图](../assets/images/guide/miss.webp)

<p class="img-caption">Missing Semester 中文版网站截图</p>

::: tip 下一步
熟悉终端基本操作后，请继续阅读 [Git 与 GitHub 协作](./git-github.md)，学会给代码建“存档点”。
:::
