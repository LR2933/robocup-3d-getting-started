---
title: Bonus：实用终端工具（lazygit / yazi / tmux）
description: 装完 Ubuntu 后的效率彩蛋：认识 lazygit（可视化 Git）、yazi（极速终端文件管理）与 tmux（终端分屏与后台持久化）
stage: 轨道 B · 选学 Bonus
platform: 仅 Ubuntu
duration: 15 分钟（按兴趣体验）
level: 兴趣拓展（选学）
goal: 了解 lazygit、yazi、tmux 分别解决什么开发痛点，并知道如何在 Ubuntu 上安装尝鲜
---

# Bonus：实用终端工具（lazygit / yazi / tmux）

::: info 纯兴趣彩蛋（选学）
这一页和上一篇 Neovim 一样，**完全不影响后续学习主线**。但当你开始在 Ubuntu 终端里跑仿真、管 Git、连实验室服务器时，这三件神器能把体验直接拉升一个档次——先认识它们能干嘛，哪天觉得敲命令累了再装也不迟！
:::

## 一、`lazygit` —— 终端里的可视化 Git 面板

### 它解决什么痛点？

新手用 Git 最头疼的就是记不住参数、看不清自己改了哪些文件。**lazygit** 直接在终端里给你画出一个带分栏的交互面板：左边看改动文件、分支和提交历史，右边实时看代码差异（diff），点按单个按键就能完成暂存、提交、推送和撤销！

![lazygit 界面截图](../assets/images/guide/lazygit.webp)

<p class="img-caption">lazygit 独立终端界面（搭配 Neovim 时还能直接以内嵌浮窗打开，见上一篇 <a href="./bonus-neovim">Bonus：认识 Neovim</a>）</p>

### 在 Ubuntu 24.04 安装

Ubuntu 24.04 默认源里没有最新版 `lazygit`，按官方推荐直接下载预编译二进制文件即可：

```bash
LAZYGIT_VERSION=$(curl -s "https://api.github.com/repos/jesseduffield/lazygit/releases/latest" | grep -Po '"tag_name": "v\K[^"]*')
curl -Lo lazygit.tar.gz "https://github.com/jesseduffield/lazygit/releases/latest/download/lazygit_${LAZYGIT_VERSION}_Linux_x86_64.tar.gz"
tar -xf lazygit.tar.gz lazygit
sudo install -Dm 755 lazygit /usr/local/bin/lazygit
rm -f lazygit.tar.gz lazygit

# 验证安装
lazygit --version
```

在任意 Git 仓库目录里直接输入 `lazygit` 回车就能打开，最常用的 6 个按键：

| 按键 | 作用 |
| --- | --- |
| <kbd>空格</kbd> | 暂存 / 取消暂存当前文件（相当于 `git add`） |
| <kbd>c</kbd> | 输入说明并提交本地存档（相当于 `git commit`） |
| <kbd>P</kbd>（大写） | 推送到 GitHub（相当于 `git push`） |
| <kbd>p</kbd>（小写） | 拉取最新改动（相当于 `git pull`） |
| <kbd>?</kbd> | 随时弹出当前面板的全部快捷键提示 |
| <kbd>q</kbd> | 退出 lazygit |

---

## 二、`yazi` —— 极速终端文件管理器

### 它解决什么痛点？

只用 `cd` 和 `ls` 翻深层文件夹有时挺累的。**yazi** 是用 Rust 写的终端文件管理器：三栏布局（上级目录 / 当前目录 / 右侧实时预览），按键习惯和 Neovim 一致，不仅能**秒级预览代码、文本、图片甚至 PDF**，以后 SSH 连到没有图形桌面的实验室服务器时，管文件一样像本地资源管理器一样顺手！

![yazi 三栏布局浏览 BahiaRT-MujOCo-base 的 mujococodebase 目录](../assets/images/terminal-tools/yazi.webp)

<p class="img-caption">实机效果：yazi 经典三栏布局浏览 <code>mujococodebase</code>（左栏上级目录、中栏当前目录、右栏实时预览子目录内容）</p>

### 在 Ubuntu 24.04 安装（官方 APT 源）

```bash
# 1. 添加 Yazi 官方签名密钥与软件源
curl -fsSL https://yazi-rs.github.io/builds/yazi-keyring.gpg | sudo tee /usr/share/keyrings/yazi-keyring.gpg >/dev/null
echo "deb [signed-by=/usr/share/keyrings/yazi-keyring.gpg] https://yazi-rs.github.io/builds/ stable main" | sudo tee /etc/apt/sources.list.d/yazi.list >/dev/null

# 2. 更新索引并安装
sudo apt update && sudo apt install -y yazi

# 3. 验证安装
yazi --version
```

> 可选增强：想让图片、压缩包、PDF 预览和模糊搜索全开，可以顺手补装依赖：
> `sudo apt install -y ffmpeg 7zip jq poppler-utils fd-find ripgrep fzf zoxide`

### 实用小技巧：退出时停留在刚才逛到的目录

把下面函数贴到 `~/.bashrc` 文件末尾，以后用 `y` 而不是 `yazi` 启动，按 `q` 退出时终端会自动切进你最后停留的文件夹：

```bash
function y() {
  local tmp="$(mktemp -t "yazi-cwd.XXXXXX")" cwd
  yazi "$@" --cwd-file="$tmp"
  if cwd="$(command cat -- "$tmp")" && [ -n "$cwd" ] && [ "$cwd" != "$PWD" ]; then
    builtin cd -- "$cwd"
  fi
  rm -f -- "$tmp"
}
```

（保存后执行一次 `source ~/.bashrc` 生效。）

常用按键：`方向键` / `hjkl` 移动、回车打开文件、`y` 复制、`x` 剪切、`p` 粘贴、`d` 删除、`q` 退出。

---

## 三、`tmux` —— 终端分屏与“断网不断跑”神器

### 它解决什么痛点？

在 RoboCup 3D 开发与后续强化学习训练里，`tmux` 专治两个痛点：

1. **一个窗口自由分屏**：左半屏跑仿真服务器 `rcssservermj`，右半屏跑 `./start.sh` 和查日志，不用在一堆终端窗口之间来回 Alt+Tab。
2. **断网不断跑（Detach / Attach）**：以后 SSH 连实验室 GPU 服务器训练机器人好几个小时，只要把训练任务放在 `tmux` 里，就算你合上电脑、宿舍断网，**程序依然在服务器后台稳稳继续跑**；第二天重连 `tmux attach` 还能接着看输出！

![tmux 单窗口分屏组合：左上终端、左下 yazi 文件管理、右侧 Neovim 编辑 decision_maker.py](../assets/images/terminal-tools/tmux-combo.webp)

<p class="img-caption">组合实战：用 tmux 在单个终端窗口内自由分屏——左上角敲命令、左下角用 yazi 逛目录、右半屏用 Neovim 编辑 <code>decision_maker.py</code></p>

### 安装与核心概念

```bash
sudo apt update && sudo apt install -y tmux
```

用 `tmux` 只需记住一个核心概念——**前缀键（Prefix）**：默认是 <kbd>Ctrl</kbd> + <kbd>B</kbd>。**先按一下 <kbd>Ctrl</kbd> + <kbd>B</kbd> 然后松开手**，再按下一个功能键。

| 命令 / 快捷键 | 作用 |
| --- | --- |
| `tmux new -s rc3d` | 新建一个名叫 `rc3d` 的会话 |
| <kbd>Ctrl</kbd>+<kbd>B</kbd> 松开再按 <kbd>%</kbd> | **左右分屏** |
| <kbd>Ctrl</kbd>+<kbd>B</kbd> 松开再按 <kbd>"</kbd> | **上下分屏** |
| <kbd>Ctrl</kbd>+<kbd>B</kbd> 松开再按 **方向键** | 在不同分屏之间切换光标 |
| <kbd>Ctrl</kbd>+<kbd>B</kbd> 松开再按 <kbd>d</kbd> | 暂时离开（Detach），会话留在后台继续运行 |
| `tmux ls` | 查看后台有哪些正在运行的会话 |
| `tmux attach -t rc3d` | 重新接回名叫 `rc3d` 的会话 |

::: tip 逛完 Bonus，回到主线！
- 如果还没学轨道 A：[安装与使用 VS Code](../learn/vscode-setup.md)
- 如果已经学完轨道 A：[跑起第一场机器人足球](../project/quick-start.md)
:::
