---
title: Git 与 GitHub 协作
description: 理解 Git 核心工作流与常用命令，推荐 lazygit 工具，并完成 SSH 连接 GitHub 与个人仓库首次推送
stage: 阶段二 · 必备基础
duration: 45–60 分钟
level: 零基础
prerequisites:
  - text: Linux 与 Shell 入门
    link: /basics/linux-shell
---

# Git 与 GitHub 协作

写球队代码时，最怕“昨天还能跑，今天改了几行就全崩了，还记不清改了哪”。Git 就是用来解决这个问题的。

## Git 有什么用？

- **像游戏存档一样管理代码**：每次完成一个小功能就存一次档（commit），改坏了随时能对比差异、回到历史版本。
- **像平行世界一样并行开发**：用分支（branch）测试新策略或新站位，确认没问题后再合并回主分支，不干扰队友。
- **团队协同与云端备份**：搭配 GitHub，把代码同步到远程仓库，换电脑、交作业、队友协作都很方便。

如果你刚上手觉得命令行记不住，强烈推荐配合终端可视化工具 **lazygit** 一起用：

- **lazygit**：<https://github.com/jesseduffield/lazygit>

推荐学习资源：

- [Missing Semester - 版本控制（Git）](https://missing-semester-cn.github.io/2020/version-control/)
- [Pro Git 中文版](https://git-scm.com/book/zh/v2)
- [Learn Git Branching（Git 闯关游戏）](https://learngitbranching.js.org/)

![lazygit 界面截图](../assets/images/guide/lazygit.webp)

<p class="img-caption">lazygit 界面截图</p>

---

## 一、首次使用配置身份

安装完 Git 后，先告诉它你的名字和邮箱（邮箱建议与 GitHub 账号一致），以后每次提交都会记录这两个信息：

```bash
git config --global user.name "你的名字或GitHub昵称"
git config --global user.email "your_email@example.com"
git config --global init.defaultBranch main
```

## 二、日常工作流与常用命令

Git 里的数据主要经过四个区域：

```text
工作区（你改的文件）
   │  git add
   ▼
暂存区（准备存档的改动）
   │  git commit
   ▼
本地仓库（本地历史存档点）
   │  git push
   ▼
GitHub 远程仓库（云端协作与备份）
```

平时最常用的命令只有这一组：

```bash
git status                   # 查看哪些文件改了、哪些还没暂存
git diff                     # 查看具体改了哪几行代码
git add .                    # 把当前目录所有改动加入暂存区
git commit -m "说明文字"      # 保存一个本地存档点
git log --oneline -n 10      # 查看最近 10 条提交记录
git branch                   # 查看当前所在分支
git switch -c feat-gk        # 新建并切换到名为 feat-gk 的分支
git pull                     # 拉取远程仓库最新代码
git push                     # 把本地提交推送到 GitHub
```

::: tip 怎样写好一条 Commit 提交信息？
任务清单要求每一步改动都写清楚“改了什么、为什么改”。好的提交信息应该具体、能让人一眼看懂：
- ✅ `feat: 添加 36x55 球场类并在 world.py 中支持参数切换`
- ✅ `fix: 修复敌方开球时前锋越界抢球犯规的问题`
- ❌ `update`、`改了点东西`、`111`
:::

---

## 三、通过 SSH 连接 GitHub

如果没有 GitHub 账号，请先注册一个。以下操作均在 Linux 终端中进行。

### 1. 生成 SSH Key

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

在后面的提示中一路按回车即可，生成的公钥文件位于 `~/.ssh/id_ed25519.pub`。用以下命令查看并复制全部输出：

```bash
cat ~/.ssh/id_ed25519.pub
```

### 2. 将公钥添加到 GitHub

1. 登录 GitHub，点击右上角头像，选择 **Settings**。
2. 在左侧菜单选择 **SSH and GPG keys**。
3. 点击 **New SSH key**，Title 可随意填写（如 `ubuntu-laptop`），将刚才复制的公钥完整粘贴到 **Key** 输入框中。
4. 点击 **Add SSH key** 保存。

### 3. 测试 SSH 连接

```bash
ssh -T git@github.com
```

首次连接时输入 `yes` 确认主机指纹。看到类似 `Hi [your-username]! You've successfully authenticated...` 的提示，即表示配置成功。

::: warning 校园网下 22 端口超时怎么办？
部分校园网屏蔽了 SSH 默认的 22 端口。如果执行 `ssh -T git@github.com` 长时间卡住或提示 `Connection timed out`，可以在 `~/.ssh/config` 文件中添加以下内容，改走 HTTPS 常用的 443 端口：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
```

保存后重新执行 `ssh -T git@github.com` 测试。
:::

---

## 四、推送你的项目到 GitHub

### 1. 在 GitHub 创建一个新的仓库

点击 GitHub 右上角加号 **+**，选择 **New repository**。填写 **Repository name**（例如 `robocup-3d-team`），按需要选择 Public 或 Private，**不要勾选**自动创建 README / `.gitignore`（保持空仓库），点击 **Create repository**。

### 2. 重新初始化并推送本地代码

如果你想把拉取下来的 `BahiaRT-MujOCo-base` 代码作为自己的独立仓库推送到 GitHub，先确认当前位于项目根目录（能看到 `pyproject.toml` 和 `start.sh`），再按顺序执行：

```bash
# 确认当前在项目根目录，再删除原本上游的 .git 历史
pwd && ls

# 删除旧的 Git 记录并重新初始化（执行前务必确认路径正确！）
rm -rf .git
git init
git add .
git commit -m "chore: 初始化个人 RoboCup 3D 底层代码仓库"
git branch -M main

# 将 your_username 和 your_repository_name 替换为你的 GitHub 用户名和仓库名
git remote add origin git@github.com:your_username/your_repository_name.git
git push -u origin main
```

::: info 第一次推送需要 `-u origin main`
加上 `-u` 参数后，就把本地 `main` 分支和远程 `origin/main` 关联起来了。以后日常提交只需要直接运行 `git push`。
:::

::: tip 下一步
配置好 Git 与 GitHub 后，可以继续阅读 [Python 与面向对象编程](./python-oop.md)，或者直接前往 [3D 组任务清单](../tasks/task-list.md) 开始改造项目。
:::
