---
title: 命令行（终端）零基础入门
description: 读懂终端提示符与盲打密码机制，交互式拆解常用命令结构，按频率分层掌握 Shell 核心命令与安全红线
stage: 轨道 A · 编程与工具入门
platform: Windows / Ubuntu 通用（Linux 为主）
duration: 45 分钟
level: 零基础
goal: 看懂终端命令的组成部分，能独立用常用命令逛文件夹、查代码、给脚本授权并清理进程
prerequisites:
  - text: 零基础电脑通识
    link: /start/computer-basics
---

# 命令行（终端）零基础入门

很多零基础同学打开终端看到黑底白字就心里发慌。其实终端就是“**用打字代替鼠标点图标**”，而且大部分时候你只用到十来个固定单词。

::: info Windows 用户怎么练这一课？
- 如果你还没装 Ubuntu，可以先读懂本页概念并在 **VS Code 内置终端**（按 <kbd>Ctrl</kbd> + <kbd>&#96;</kbd>）里体验 `pwd`、`ls`、`cd`、`mkdir`（Windows PowerShell 同样支持这几个常用命令）。
- **Windows 11 同学**也可以先照着 [在 Windows 11 上安装与使用 WSL2](../environment/wsl2-guide.md) 免分区装好 Ubuntu 24.04 子系统，直接在 Windows 里体验原汁原味的 Linux 终端。
- 等完成 **轨道 B** 进入 Ubuntu（或 WSL2）后，再把本页的 5 分钟安全练习完整敲一遍！
:::

## 一、先破除 2 个新手最容易懵的现象

### 1. 提示符 `lr@ubuntu:~/project$` 每段是什么意思？

```text
lr@ubuntu:~/project$ _
│  │       │       └─ 光标等在这里，表示“准备好了，输入命令吧”
│  │       └───────── 你当前所在的文件夹（~ 代表你的家目录）
│  └───────────────── 你的电脑名字
└──────────────────── 你当前的用户名
```

所以：**命令不是从 `$` 开始打，`$ ` 是终端自己打印的提示符号！** 复制教程命令时，千万不要把开头的 `$` 一起复制进去。

### 2. 为什么输 `sudo` 密码时屏幕什么都不显示？

在 Linux 里，当你执行 `sudo apt update` 这类需要管理员权限的命令时，终端会要求你输入开机密码——**但你敲键盘时屏幕上一个星号 `*` 也不会出现！**

这不是键盘坏了，也不是卡死了，而是 Linux 的安全设计（防止旁边人偷看你密码有几位）。**你只管盲打完密码，直接按回车就行。**

## 二、交互拆解：一条命令长什么样？

其实绝大多数命令都遵循同一个公式：**`做什么事  [可选开关]  [对谁做]`**。点一下下面命令里的每一段，看看它到底在说什么：

<CommandAnatomy preset="shell" />

## 三、第一层：每天必会的 6 个核心命令

先把这 6 个记熟，就已经够你逛遍电脑里的文件夹了：

| 命令 | 大白话作用 | 例子 |
| --- | --- | --- |
| `pwd` | 我现在在哪？（打印当前完整路径） | `pwd` |
| `ls` | 这里面有什么？ | `ls -la`（连隐藏文件如 `.git` 也显示） |
| `cd` | 走进 / 走出某个文件夹 | `cd BahiaRT-MujOCo-base`、`cd ..`、`cd ~` |
| `mkdir` | 新建文件夹 | `mkdir my-notes` |
| `cat` | 一次性查看短文件内容 | `cat start.sh` |
| `clear` | 刷屏太乱了，清一下屏 | `clear`（或直接按 <kbd>Ctrl</kbd>+<kbd>L</kbd>） |

### 顺手记住 4 个路径简写符号

| 符号 | 含义 | 示例 |
| --- | --- | --- |
| `/` | 根目录（整棵文件树的起点） | `/home/lr` |
| `~` | 你的家目录（个人专属主文件夹） | `~/rcssservermj` |
| `.` | 当前所在的文件夹 | `./start.sh`（运行当前目录下的脚本） |
| `..` | 上一级文件夹 | `cd ..`（退回上一层） |

### 必练效率快捷键

| 快捷键 | 作用 |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> | Ubuntu 中快速打开终端 |
| <kbd>Tab</kbd> | **神技！** 自动补全命令或文件夹名（敲前两字母按一下，少打一半字还不容易拼错） |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | 紧急刹车！终止当前正在跑的程序（比如关掉仿真服务器） |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> / <kbd>V</kbd> | 终端内复制 / 粘贴（记住多了个 Shift） |
| <kbd>↑</kbd> / <kbd>↓</kbd> 方向键 | 翻找刚才敲过的上一条/下一条命令 |
| <kbd>Ctrl</kbd> + <kbd>R</kbd> | 模糊搜索以前敲过的历史命令 |

## 四、第二层：跑仿真和改代码时高频遇到的命令

这些不用死记，需要时回来查就行：

### 文件复制、移动与长日志浏览

```bash
touch test.py              # 新建一个空文件
cp a.py b.py               # 复制文件（复制整个文件夹需要加 -r）
mv a.py docs/              # 移动文件，或给文件重命名
less console.log           # 分页看很长的日志（按 q 键退出）
```

::: danger 使用 `rm` 删除命令必须万分小心！
Linux 终端里的 `rm` 删除文件**不会进回收站，删了基本找不回！**
执行 `rm -rf 某文件夹` 之前，**养成习惯先敲 `pwd` 和 `ls` 看清当前在哪、要删的是谁**，千万不要手抖打成 `rm -rf /` 或 `rm -rf *`。
:::

### 搜索代码与给脚本“运行开关”

```bash
grep -rn "field" mujococodebase/   # 递归搜索所有包含 field 的代码行
find . -name "*.yaml"              # 按文件名查找文件
chmod +x build_binary.sh           # 给打包脚本添加可执行权限
```

### 查进程、杀残留与保存日志

```bash
ps aux | grep python               # 查看正在运行的 python 进程
pkill -f rcssservermj              # 按名字关掉没退干净的仿真服务器
ss -tulnp | grep 60000             # 检查 60000 端口是不是被占用了
uv run ./start.sh > run.log 2>&1   # 把屏幕输出和报错全部保存到 run.log 方便排查
```

### 顺便认得：`PATH` 与 `command not found`

当你输入 `uv` 或 `rcssservermj` 时，Shell 会顺着一份叫 **`PATH`** 的“通讯录环境变量”去对应文件夹里找程序。如果刚装完软件提示 `command not found`，**八成不是没装上，而是当前终端没刷新！** 试着把终端完全关掉重开一次，或者执行 `source ~/.bashrc`。

## 五、5 分钟安全沙盒练习

在 Ubuntu 终端（或 VS Code 终端）里一步步敲完这 5 条，感受一下命令行的节奏：

1. `mkdir -p ~/practice/rc3d && cd ~/practice/rc3d` —— 创建并进入练习目录。
2. `echo 'echo "hello robocup"' > hello.sh` —— 生成一个最简单的小脚本。
3. `./hello.sh` —— 观察是否提示 `Permission denied`（还没开运行权限）。
4. `chmod +x hello.sh && ./hello.sh` —— 加上执行权限再跑，看到屏幕打印出 `hello robocup`！
5. `cd ~ && rm -r ~/practice` —— 回到家目录，清理刚才新建的练习文件夹。

::: details 进阶系统学习（选读）：MIT Missing Semester
如果你想把 Shell、Vim、调试和命令行效率系统补齐，可以在入门后再看麻省理工学院的经典开源课《The Missing Semester of Your CS Education》：
- **中文版**：<https://missing-semester-cn.github.io/>
- **优先推荐章节**：课程概览与 Shell、Shell 工具和脚本、命令行环境、版本控制（Git）。

![Missing Semester 中文版网站截图](../assets/images/guide/miss.webp)

<p class="img-caption">Missing Semester 中文版网站截图</p>
:::

::: tip 下一步
已经不怕黑框框了！接下来学“给代码装时光机”的神器：[Git 与 GitHub 零基础入门](./git-basics.md)。
:::
