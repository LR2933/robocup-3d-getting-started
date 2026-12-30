---
title: 编译与打包二进制球队
description: 理解为什么要将 Python 球队代码打包为二进制、PyInstaller 打包原理、逐段读懂 build_binary.sh，并完成脱离源码的本地对战自测
stage: 双轨汇合 · 仿真实战
platform: 仅 Ubuntu
duration: 20 分钟
level: 实战进阶
goal: 能用 build_binary.sh 把球队打包成独立可运行的 .tar.gz 二进制包，并完成脱离源码的本地自测
prerequisites:
  - text: 跑起第一场机器人足球
    link: /project/quick-start
  - text: 3D 仿真实战任务清单
    link: /project/task-list
---

# 编译与打包二进制球队

平时调试时，我们是在 `BahiaRT-MujOCo-base` 源码目录里用 `uv run ./start.sh` 跑球队。但到了**正式提交比赛**或者**和别的学校球队对打**时，我们通常不会直接交 `.py` 源码，而是用项目自带的 **`build_binary.sh`** 把整支球队打包成一个独立的“**二进制压缩包**”（`.tar.gz`）。

这一页带你用大白话搞懂：**为什么要打包、底层原理是什么、`build_binary.sh` 每一步干了啥，以及怎么亲手打包并验证。**

## 一、为什么要编译 / 打包成二进制？

主要有 4 个非常现实的原因：

1. **脱离环境依赖，拿到就能跑**
   比赛裁判机或其他同学的电脑里，不需要提前安装 `uv`、不需要配置 `.venv` 虚拟环境、甚至不需要装和你一模一样的 Python 和 `onnxruntime` 版本。解压后直接运行 `./start.sh` 就能连上服务器开踢。
2. **保护球队源码**
   正式比赛或跨校约友谊赛时，只需交出编译打包好的 `.tar.gz` 文件，不用把辛苦调好的 `.py` 战术源代码直接公开出去。
3. **符合比赛统一启动规范**
   自动比赛系统会按统一格式调用 `./start.sh <host> <port>` 启动球队、用 `./kill.sh` 清理进程。`build_binary.sh` 会自动帮你生成符合规范的脚本。
4. **方便“自己打自己”（以赛代练）**
   把改动前的版本打包成 `AUST_Old.tar.gz`，改动后的版本打包成 `AUST_New.tar.gz`，分别解压放进同一个 `rcssservermj` 服务器里对打，最直观地看出你的新策略有没有变强。

## 二、简单原理：编译到底在干什么？

经常听到“把代码编译成二进制”，这里用大白话分清两种情况：

### 1. 传统编译型语言（如 C / C++）
就像请一位翻译把一整本英文说明书**提前全部翻成 CPU 直接认识的 0/1 机器码**。生成的可执行文件运行飞快，不再需要源代码，也不再需要“翻译官”。

### 2. Python 的“打包成二进制”（本项目 `PyInstaller` 的原理）
Python 原本是“边读边执行”的解释型语言（详见 [零基础电脑通识](../start/computer-basics.md)）。在 `BahiaRT-MujOCo-base` 的 `pyproject.toml` 依赖清单里，已经内置了 **`PyInstaller`**，而 `build_binary.sh` 使用的正是它的 `--onefile` 单文件打包模式。

你可以把 PyInstaller 理解成 **“把菜谱、厨师和全套食材一起塞进一个便携礼盒”**，整个过程分 3 步：

1. **自动分析依赖**：从球员入口文件 `./run_player.py` 出发，顺藤摸瓜找出代码里 `import` 的全部模块和第三方库（如 `numpy`、`scipy`、`pyyaml`、`onnxruntime` 等）。
2. **转字节码并封包**：把你的 `.py` 文件转为 Python 字节码（`.pyc`），连同 Python 解释器本体、第三方库，以及脚本中用 `--add-data` 指定的 `.yaml` 关键帧和 `.onnx` 走路模型，全部打包进**一个单独的二进制可执行文件**。
3. **运行时自动引导**：在比赛机上启动这个二进制文件时，里面自带的引导程序（Bootloader）会在一瞬间把内置解释器和资源解压到系统临时目录，然后像平时一样启动球员进程连接 `60000` 端口。

::: info 零基础顺手记住 2 个特性
1. **产物与系统绑定**：在 Ubuntu（x86_64）上打包出的二进制包，只能拿到兼容的 Linux x86_64 电脑上运行；不能拿 Windows 打包的 `.exe` 直接去 Linux 比赛机跑。
2. **体积较大、首次启动略慢一两秒很正常**：因为一个文件里把 Python 解释器和 `onnxruntime` 等推理库全背在了身上，通常会有几十到几百 MB，启动时需要花一点时间自解压。
:::

## 三、逐段看懂 `build_binary.sh` 做了什么

打开 `BahiaRT-MujOCo-base` 根目录下的 **`build_binary.sh`**，核心其实只有 **5 步**：

1. **检查队名参数（`TEAM_NAME="$1"`）**
   - 脚本开头写了 `set -e`（任何一步出错立刻停下，避免悄无声息产出坏包）。
   - 如果运行命令时没跟队名，会直接打印用法并退出：`Usage: ./build_binary.sh <TEAM_NAME>`。
2. **调用 `pyinstaller --onefile` 打包 `./run_player.py`**
   - `--name "${TEAM_NAME,,}"`：把二进制文件名自动转成全小写（例如传入 `AUST`，生成的程序名就是 `./aust`）。
   - `--add-data './mujococodebase/skills/keyframe:mujococodebase/skills/keyframe'`：把摔倒起身等 **YAML 关键帧** 文件一起打进包里。
   - `--add-data './mujococodebase/skills/walk/*.onnx:mujococodebase/skills/walk'`：把机器人走路用的 **ONNX 模型** 一起打进包里。
3. **自动生成 `start.sh`、`kill.sh`（与临时的 `start3v3.sh`）**
   - `start.sh` 里先执行 `export OMP_NUM_THREADS=1`（防止 7 个球员进程同时抢占过多 CPU 线程造成卡顿），然后接收 `host`（默认 `localhost`）和 `port`（默认 `60000`），循环拉起 **`1..7` 号球员**。
   - `kill.sh` 里执行 `pkill -9 -e <小写队名>`，一键清理本队全部球员进程。
   - 自动给这三个脚本加上可执行权限（`chmod a+x`）。
4. **打成发布压缩包**
   - 用 `tar -czf ./build/${TEAM_NAME}.tar.gz` 把二进制程序和 `start.sh`、`kill.sh`、`start3v3.sh` 一起压成一个带顶层队名目录的压缩包。
5. **清理临时文件**
   - 自动删除中间生成的 `build/dist` 和 `build/build`，只留下干净的 **`./build/<TEAM_NAME>.tar.gz`**。

::: details 展开查看 `build_binary.sh` 关键逻辑速览
```bash
#!/bin/bash
set -e

TEAM_NAME="$1"          # 第 1 步：读取你传入的队名，如 AUST
BUILD_DIR="./build"
DIST_DIR="$BUILD_DIR/dist"
WORK_DIR="$BUILD_DIR/build"

# 第 2 步：用 PyInstaller 把入口、资源与解释器打包成单个二进制文件（名字转小写）
pyinstaller \
  --add-data './mujococodebase/skills/keyframe:mujococodebase/skills/keyframe' \
  --add-data './mujococodebase/skills/walk/*.onnx:mujococodebase/skills/walk' \
  --onefile \
  --distpath "$DIST_DIR" \
  --workpath "$WORK_DIR" \
  --noconfirm \
  --name "${TEAM_NAME,,}" \
  ./run_player.py

# 第 3 步：生成 start.sh（默认启动 1..7 号）、kill.sh 和 start3v3.sh，并 chmod a+x
# 第 4 步：tar -czf ./build/${TEAM_NAME}.tar.gz ... 打包成压缩包
# 第 5 步：删除临时的 dist/ 与 build/ 中间目录
```
:::

## 四、手把手：如何编译并做“脱离源码”本地自测

### 第 1 步：进入仓库并确认依赖与权限

```bash
cd ~/BahiaRT-MujOCo-base
uv sync
chmod +x build_binary.sh
```

### 第 2 步：用 `uv run` 执行打包脚本

```bash
uv run ./build_binary.sh AUST
```

::: tip 为什么这里一定要加 `uv run`？
因为 `pyinstaller` 安装在项目的 **`.venv` 虚拟环境**里。如果你直接敲 `./build_binary.sh AUST`（且没手动激活虚拟环境），终端很可能会报 `pyinstaller: command not found`。加上 **`uv run`** 后，`uv` 会自动借用 `.venv` 里的 `pyinstaller` 来执行脚本！
:::

**正常预期输出**（等待几十秒到一两分钟，期间终端会滚过大量 PyInstaller 日志）：

```text
Building executable with PyInstaller...
...
Creating start.sh...
Creating kill.sh...
Creating start3v3.sh...
Packing into ./build/AUST.tar.gz...
Removing build files...
Removed build files!
Generated file: ./build/AUST.tar.gz
Build completed successfully!
```

看到最后两行就说明打包成功了！

### 第 3 步：脱离源码目录真机验收（强烈建议必做！）

在**完全脱离源码和 `.venv`** 的新文件夹里测一遍，才能模拟比赛裁判机的真实环境：

```bash
# 新建独立测试目录并解压
mkdir -p ~/binary-test
cp ./build/AUST.tar.gz ~/binary-test/
cd ~/binary-test
tar -xzf AUST.tar.gz
cd AUST
ls -la
```

> 预期能看到这 4 个文件：`aust`（可执行二进制文件）、`start.sh`、`kill.sh`、`start3v3.sh`。

接着像平时一样测试运行：
1. 在 **终端 1** 启动服务器：`rcssservermj`。
2. 在 **终端 2**（当前位于 `~/binary-test/AUST`）**不用加 `uv run`**，直接运行：
   ```bash
   ./start.sh 127.0.0.1 60000
   ```
3. **检查结果**：终端 1 打印 7 名 `AUST` 球员加入比赛，MuJoCo 窗口里 7 名机器人正常站立/跑动且没有报错。
4. 测试完毕在终端 2 执行 `./kill.sh`，再去终端 1 按 <kbd>Ctrl</kbd> + <kbd>C</kbd> 关闭服务器。

### 第 4 步：顺手解锁“双队对打”（以赛代练）

以后你想验证新改动有没有变强，可以分别打包 `AUST_Old` 和 `AUST_New`，解压到两个目录后：
- 终端 1：`rcssservermj`
- 终端 2（`AUST_Old` 目录）：`./start.sh 127.0.0.1 60000`
- 终端 3（`AUST_New` 目录）：`./start.sh 127.0.0.1 60000`

两支球队就会在同一块球场上正式踢起 7v7！

## 五、打包时最容易踩的 4 个坑

1. **报错 `pyinstaller: command not found`**
   忘了在命令前加 `uv run`。正确写法是：`uv run ./build_binary.sh 你的队名`。
2. **源码能跑，但打包后运行报 `FileNotFoundError`**
   你在代码里新增了新的 `.yaml`、`.onnx` 或其他资源文件，但没在 `build_binary.sh` 的 `pyinstaller` 命令里补上对应的 `--add-data` 参数，或者代码里写死了你本机的绝对路径。
3. **切换球场参数别忘了改 `-f`**
   新版 `run_player.py` 已默认加载 **`fifa7vs7`**（`55 × 36 m`），所以 `build_binary.sh` 自动生成的 `start.sh` 无需额外传 `-f` 就能直接打 2026 7v7 比赛（`start3v3.sh` 则显式传了 `-f hl_adult`）。只有当你打算切换成 `fifa`、`hl_adult` 或自定义新球场时，才需要同步修改 `build_binary.sh` 里生成 `start.sh` 的那一行（对战验收流程见 [任务 1.6](./task-list.md#_1-6-编译打包二进制球队并与原始底版-7v7-对战验收)）。
4. **队名里带了中文或空格**
   队名参数请统一使用**纯英文、数字或下划线**（如 `AUST`、`AUST_V2`），避免 Shell 脚本拆分参数或生成的文件名出错。

::: tip 下一步
把你的球队打包好之后，就可以回到 [3D 仿真实战任务清单](./task-list.md) 挑选自选方向，用“以赛代练”持续打磨球队实力！
:::
