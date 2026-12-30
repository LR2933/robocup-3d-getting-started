---
title: 热身：5 分钟完成第一次改代码
description: 在正式做实战任务前，走完一次零风险的微改动闭环：搜索 → 修改 → 重跑验证 → git diff → git restore 一键还原
stage: 双轨汇合 · 仿真实战
platform: 仅 Ubuntu
duration: 5–10 分钟
level: 零基础热身
goal: 亲手完成一次“改底层代码 → 画面看到变化 → 一键还原”的完整闭环，彻底消除改坏代码的恐惧
prerequisites:
  - text: 跑起第一场机器人足球
    link: /project/quick-start
  - text: Git 与 GitHub 零基础入门
    link: /learn/git-basics
---

# 热身：5 分钟完成第一次改代码

很多同学跑通仿真后就愣住了：“**这么多文件夹，我到底敢不敢动？改坏了怎么办？**”

这页带你做一次 **绝对安全、5 分钟搞定** 的微改动热身，走完以后你会发现：**改球队代码其实一点也不可怕，随时都能一键撤回！**

## 第 1 步：确认起点是干净的，并用 VS Code 打开

在终端里进入底层代码目录：

```bash
cd ~/BahiaRT-MujOCo-base
git status
```

> 预期看到 `nothing to commit, working tree clean`（表示项目目前原封不动）。

接着用 VS Code 打开整个文件夹：

```bash
code .
```

## 第 2 步：打开 `start.sh`，找到默认队名那一行

在左侧文件树里点击打开 **`start.sh`**，你会看到类似下面这一行：

```bash
team=${3:-MujocoCodebase}
```

> 提示：这行意思是“如果启动命令没传第 3 个参数，就默认使用队名 `MujocoCodebase`”。（平时不改文件也能直接运行 `uv run ./start.sh localhost 60000 AUST_Test` 临时指定队名。）

## 第 3 步：只改一处小地方并保存

把 `start.sh` 里这行中的 `MujocoCodebase` 改成你自己的英文测试队名（比如 `AUST_Test`——注意**不要加中文和空格**）。

改完确认标签页上的小圆点消失（按下 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存）。

## 第 4 步：重新跑一遍，亲眼见证你的修改生效！

1. 在 **终端 1** 启动服务器：
   ```bash
   rcssservermj
   ```
2. 在 **终端 2** 启动你改过的脚本：
   ```bash
   uv run ./start.sh
   ```
3. **盯紧终端 1 和 MuJoCo 窗口**：看到新入场的球员队名变成了 **`AUST_Test`**（或者你起的名字），恭喜你——你已经亲手改动了 RoboCup 3D 球队代码！
4. 看完记得按顺序退出：`./kill.sh`，再在终端 1 按 <kbd>Ctrl</kbd> + <kbd>C</kbd>。

## 第 5 步：体验 Git 的“后悔药”神技

回到终端 2，先看看自己刚才到底动了哪一行：

```bash
git diff
```

你会看到红色减号（原来的那行）和绿色加号（你改的新行），清清楚楚！

现在试一下**一键还原**（假设你改的是 `start.sh`）：

```bash
git restore start.sh
git status
```

再回 VS Code 看一眼 `start.sh`——是不是瞬间变回原样了？

::: tip 你刚才已经掌握了资深队员每天都在做的标准循环！
以后不管改多复杂的战术、站位还是动作，永远都是这 4 步：
1. 确认起点干净（或先 `git commit` 存档）
2. 只改一个明确的小地方
3. 运行验证效果
4. 效果好就 `git commit` 留档，改崩了就 `git restore` 一秒撤回！
:::

::: tip 下一步
信心建立起来了！接下来我们用一张图和 4 步读码法带你看清整个项目骨架：[底层代码架构与读码指南](./codebase-guide.md)。
:::
