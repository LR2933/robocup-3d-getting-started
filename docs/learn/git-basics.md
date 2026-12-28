---
title: Git 与 GitHub 零基础入门
description: 用游戏存档类比理解 Git 与 GitHub，交互拆解常用命令，先掌握本地 4 件套与一键撤销，再一步步完成 SSH 连接与云端推送
stage: 轨道 A · 编程与工具入门
platform: Windows / Ubuntu 通用
duration: 45–60 分钟
level: 零基础
goal: 会用 Git 给本地代码存档、看差异和一键还原，并能通过 SSH 把项目推送到 GitHub
prerequisites:
  - text: 命令行（终端）零基础入门
    link: /learn/terminal-basics
---

# Git 与 GitHub 零基础入门

写代码最让人崩溃的一句话是：“**昨天还能跑，今天改了几行全崩了，还记不清改了哪里！**”

**Git** 就是专门治这个病的——你可以把它理解成**给代码装了一台“游戏存档机”**；而 **GitHub** 就是放在网上的**“云端存档保险箱 + 多人协作网站”**。

- **Git**（本地工具）：装在你电脑上，断网也能随时存档、对比、退回旧版本；
- **GitHub**（网站）：把你的本地存档备份到网上，换电脑、给队友看代码都方便。

## 一、安装 Git 并设置你的名字（只需做一次）

### 1. 检查或安装 Git

在终端里输入 `git --version`：
- 如果输出类似 `git version 2.43.0`，说明已经装好了，直接跳到第 2 步。
- **Ubuntu 安装**：
  ```bash
  sudo apt update && sudo apt install -y git
  ```
- **Windows 安装**：前往 <https://git-scm.com/downloads> 下载安装包，一路点 Next 默认安装即可。

### 2. 告诉 Git 你是谁

以后每次存档都会盖上你的名字和邮箱戳（邮箱建议与 GitHub 账号一致）：

```bash
git config --global user.name "你的名字或GitHub昵称"
git config --global user.email "your_email@example.com"
git config --global init.defaultBranch main
```

> 执行完一般没有文字提示，直接换行就说明设置成功了。

## 二、先看懂流转图与命令拆解

在 Git 里，你的改动会依次走过 **工作区 → 暂存区 → 本地仓库 → GitHub 远程仓库**：

<GitWorkflowDiagram />

点一下下面命令里的每一段，熟悉 Git 命令到底在说什么：

<CommandAnatomy preset="git" />

## 三、先学会“本地 4 件套”+ 一键救命

**零基础不用一开始就折腾 GitHub！** 先在本地练习目录里把下面 5 个动作练顺手，就已经获得了 80% 的保护力：

```bash
git init                      # 1. 初始化：把当前文件夹变成 Git 仓库（只需一次）
git status                    # 2. 查状态：看哪些文件改了、哪些还没存
git add .                     # 3. 挑进箱子：把当前所有改动放进“暂存区”
git commit -m "说明文字"       # 4. 拍快照存档：正式写入本地历史
git log --oneline -n 10       # 5. 翻存档记录：看最近 10 次保存
```

### 新手救命技：改乱了怎么一键还原？

- **还没 `commit` 存档，想看自己具体改了哪几行**：
  ```bash
  git diff
  ```
- **发现改崩了、想直接丢掉这个文件里刚改的内容，恢复成上一次存档的样子**：
  ```bash
  git restore 文件名
  ```

::: tip 怎样写好一条 Commit 存档说明？
写给“三天后失忆的自己”看，说清改了什么就行：
- ✅ `feat: 添加 36x55 球场类并支持参数切换`
- ✅ `fix: 修复敌方开球时前锋越界抢球犯规的问题`
- ❌ `update`、`改了点东西`、`111`
:::

## 四、连接 GitHub（云端备份与协作）

没有 GitHub 账号的话先去 <https://github.com/> 注册一个（记住用户名和邮箱）。配置好 **SSH Key**（一对加密门禁钥匙）后，以后上传代码不用每次输密码。

### 1. 生成 SSH Key

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

接下来出现的所有提示**一路按回车**即可。查看并完整复制生成的公钥（从 `ssh-ed25519` 开头一直复制到结尾邮箱）：

```bash
cat ~/.ssh/id_ed25519.pub
```

### 2. 把公钥贴到 GitHub 网页里

1. 登录 GitHub，点击右上角头像 → **Settings**。
2. 左侧栏点击 **SSH and GPG keys**。
3. 点击绿色的 **New SSH key**。
4. **Title** 随便填（如 `my-ubuntu`），把刚才复制的公钥完整粘贴到 **Key** 大框里。
5. 点击 **Add SSH key** 保存。

### 3. 测试是否连通

```bash
ssh -T git@github.com
```

首次连接时输入 `yes` 回车。看到类似 `Hi 你的用户名! You've successfully authenticated...` 就说明配置成功了！

::: warning 校园网下 22 端口一直超时怎么办？
很多校园网屏蔽了 SSH 默认的 22 端口。把下面几行写进 `~/.ssh/config` 文件，改走 443 端口：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
```

保存后再运行 `ssh -T git@github.com` 测试即可。
:::

## 五、创建仓库并第一次推送到 GitHub

1. 在 GitHub 右上角点 **+** → **New repository**。
2. 填一个英文 **Repository name**（例如 `robocup-notes`），**不要勾选**自动生成 README / `.gitignore`（保持空仓库），点 **Create repository**。
3. 在你的本地 Git 仓库目录执行（把 `your_username` 和 `your_repo` 换成你自己的）：

```bash
git remote add origin git@github.com:your_username/your_repo.git
git push -u origin main
```

刷新 GitHub 网页，看到你的文件出现在上面，就成功啦！加上 `-u` 绑定后，以后日常推送只需要输 `git push`。

## 六、进阶可选（熟悉上面之后再看）

::: details 展开查看：lazygit 可视化神器
觉得命令行记不住时，可以装终端可视化工具 **lazygit**（<https://github.com/jesseduffield/lazygit>），按空格就能暂存文件、查看差异：

![lazygit 界面截图](../assets/images/guide/lazygit.webp)

<p class="img-caption">lazygit 界面截图</p>

Ubuntu 24.04 安装步骤与常用快捷键详见 [Bonus：实用终端工具（lazygit / yazi / tmux）](../environment/bonus-terminal-tools.md)。
:::

::: details 展开查看：把拉下来的底层代码变成自己的独立仓库
如果你想把后续克隆的 `BahiaRT-MujOCo-base` 作为自己的独立仓库推到 GitHub，务必先确认当前确实在 `BahiaRT-MujOCo-base` 根目录（能看到 `pyproject.toml` 和 `start.sh`），再删除旧的 `.git` 历史并重新初始化：

```bash
# 第一步：先看清当前位置和文件！确认无误再往下执行
pwd && ls

# 第二步：清空旧的 Git 记录并重新建仓
rm -rf .git
git init
git add .
git commit -m "chore: 初始化个人 RoboCup 3D 底层代码仓库"
git branch -M main
git remote add origin git@github.com:your_username/your_repo.git
git push -u origin main
```
:::

::: tip 轨道 A 全部通关！
你已经掌握了 VS Code、Python 到面向对象、命令行和 Git！
- 如果你**还没装 Ubuntu**，请前往 **轨道 B**：[Linux 环境选型与装前准备](../environment/linux-overview.md)。
- 如果你**已经装好 Ubuntu**，直接去双轨汇合点：[跑起第一场机器人足球](../project/quick-start.md)！
:::
