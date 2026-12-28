---
title: Bonus：认识 Neovim
description: 装完 Ubuntu 后的兴趣拓展彩蛋：体验 Neovim 的模式编辑魅力、毫秒级性能与 LazyVim 现代插件生态
stage: 轨道 B · 选学 Bonus
platform: 仅 Ubuntu
duration: 15 分钟（随便逛逛）
level: 兴趣拓展（选学）
goal: 知道 Neovim 为什么让程序员上瘾，并能在终端里安全打开、体验和退出它
---

# Bonus：认识 Neovim

::: info 先说明白：这是纯兴趣彩蛋（选学）！
本章节**完全不影响后续学习主线**，零基础主力编辑器依然推荐 **VS Code**。如果你装完 Ubuntu 觉得命令行挺酷，或者好奇为什么很多高手写代码几乎不摸鼠标，花 10 分钟来看看 **Neovim** 绝对值回票价！
:::

## 一、为什么程序员会对 Neovim 上瘾？

很多人第一次听说 Vim / Neovim，脑海里浮现的是“丑丑的黑白框、进得去出不来”。但真正体验过它的开发者几乎都会惊呼：**“这哪是记事本，这简直是把写代码做成了打游戏放连招！”**

它最迷人的 4 个特点：

### 1. “模式编辑”——像组合技能一样操控文本

普通编辑器里，键盘上所有字母键只会“打字”，想删一整行、跳到括号另一头、改引号里的文字，手得不断去摸方向键和鼠标。

Neovim 把键盘分成了几种模式：
- **普通模式（Normal）**：按 <kbd>Esc</kbd> 进入，此时每个字母都是**快捷指令**；
- **插入模式（Insert）**：按 <kbd>i</kbd> 进入，和平时一样正常打字；
- **可视模式（Visual）**：按 <kbd>v</kbd> 进入，像鼠标拖选文字一样高亮选中。

最爽的是它的**“动词 + 名词”连招语法**：

| 你按下的键 | 拆开读 | 瞬间发生什么 |
| --- | --- | --- |
| `dd` | delete line | 瞬间删除光标所在的整行 |
| `ci"` | **c**hange **i**nside `"` | 一键清空当前双引号里的内容并自动进入打字状态！ |
| `yy` 然后 `p` | **y**ank + **p**aste | 复制当前行，再粘贴到下一行 |
| `u` | **u**ndo | 撤销上一步（按 <kbd>Ctrl</kbd>+<kbd>R</kbd> 重做） |
| `%` | 括号瞬移 | 在 `(` 和 `)`、`{` 和 `}` 之间瞬间来回跳转 |

学顺手之后，双手几乎不用离开主键盘区，改代码行云流水。

![Neovim 实机编辑 run_player.py 代码视图，含相对行号、语法高亮与 Git 分支状态栏](../assets/images/nvim/code-view.webp)

<p class="img-caption">实机效果：用 Neovim 打开底层项目的 <code>run_player.py</code>（左下角显示当前处于 NORMAL 普通模式与 Git 分支）</p>

### 2. 毫秒级启动、内存占用极低

打开大型图形 IDE 动不动要等几秒、吃掉好几个 G 内存；Neovim 在终端里输入 `nvim 文件名` **几乎零延迟秒开**，哪怕你电脑正满载跑着 MuJoCo 仿真或强化学习训练，它也丝般顺滑。

![Neovim 启动仪表盘，显示 50.3ms 加载 25 个插件](../assets/images/nvim/dashboard.webp)

<p class="img-caption">实机效果：Neovim 启动主页，25 个插件仅耗时 50.3ms 加载完成</p>

### 3. 远程 SSH 连实验室服务器的刚需神器

以后做科研训练模型时，你会通过终端 SSH 连到实验室的 GPU 服务器上——**那里根本没有图形桌面！** 会用 Neovim 的同学直接就能在黑色终端里开文件树、搜代码、改配置，效率拉满。

### 4. 现代插件生态颜值拉满

今天的 Neovim 早就不是上世纪的简陋工具了。配上 **LazyVim** 这类现代开源配置方案，它开箱就拥有：
- 像 VS Code 一样的彩色语法高亮（Treesitter）与自动代码补全（LSP）；
- 侧边文件树（Neo-tree）与毫秒级模糊搜文件；
- 内置终端浮窗，一键呼出 **lazygit**；
- 还能装上 **Avante** 这类 AI 插件，直接在侧边栏里选文件提问、辅助读码！

![Neovim 配合 Neo-tree 侧边栏展示 BahiaRT-MujOCo-base 项目目录结构](../assets/images/nvim/file-tree.webp)

<p class="img-caption">侧边文件树（Neo-tree）：直接在终端里浏览 <code>BahiaRT-MujOCo-base</code> 完整目录结构</p>

![在 Neovim 内一键呼出 lazygit 浮窗面板](../assets/images/nvim/lazygit.webp)

<p class="img-caption">内置 lazygit 浮窗：不离开编辑器就能可视化查看提交历史、差异与分支（详见下一页 <a href="./bonus-terminal-tools">实用终端工具</a>）</p>

![Neovim 配合 Avante 插件在侧边栏直接与 AI 对话辅助读码](../assets/images/nvim/avante.webp)

<p class="img-caption">搭配 Avante AI 插件：选中当前 <code>run_player.py</code> 后直接在右侧边栏提问与协作</p>

## 二、先背会“保命退出三件套”

破除互联网流传三十年的梗——记住下面 3 步，你永远不会卡死在 Neovim 里：

1. 不管现在乱按了什么，先连按两次 <kbd>Esc</kbd> 回到普通模式；
2. 输入 **`:wq`** 再按回车 = **保存并退出**（write & quit）；
3. 如果只是随便乱敲不想保存，输入 **`:q!`** 再按回车 = **放弃改动并强制退出**。

## 三、在 Ubuntu 24.04 安装最新版 Neovim

::: warning 避坑提示：别直接 `sudo apt install neovim`！
Ubuntu 24.04 默认软件源里的 Neovim 版本较旧（`0.9.5`），而现代开箱配置 **LazyVim** 要求 **`Neovim >= 0.11.2`**。建议用官方 AppImage 一步装最新版：
:::

```bash
# 1. 下载官方最新版 AppImage
curl -LO https://github.com/neovim/neovim/releases/latest/download/nvim-linux-x86_64.appimage

# 2. 给它加上可执行权限
chmod u+x nvim-linux-x86_64.appimage

# 3. 解压并安装到系统路径（避免某些环境缺少 FUSE 报错）
sudo ./nvim-linux-x86_64.appimage --appimage-extract
sudo rm -rf /opt/nvim
sudo mv squashfs-root /opt/nvim
sudo ln -sf /opt/nvim/AppRun /usr/bin/nvim

# 4. 验证版本（确认 >= 0.11.2）
nvim --version | head -n 1
```

（装好后可以顺手 `rm nvim-linux-x86_64.appimage` 删掉安装包。）

## 四、3 条零压力尝鲜路线

### 路线 1：15 分钟官方互动闯关（最推荐）

打开终端直接敲：

```bash
nvim +Tutor
```

它会打开一份官方内置的中文/英文交互式练习文档，像打新手关卡一样带你按 `j/k/h/l` 移动、`dd` 删行、`ci` 改词，玩完 15 分钟你就懂一半了！

### 路线 2：一步体验颜值拉满的 LazyVim

想看看“现代完全体 Neovim”长什么样？直接套用官方入门模板（首次启动需要联网自动下载插件）：

```bash
# 先备份可能存在的旧配置
mv ~/.config/nvim ~/.config/nvim.bak 2>/dev/null || true

# 克隆 LazyVim 启动模板
git clone https://github.com/LazyVim/starter ~/.config/nvim
rm -rf ~/.config/nvim/.git

# 启动！首次会自动安装插件，耐心等一会儿即可
nvim
```

> 小贴士：为了让图标正常显示不变成方框，可以在网上搜索安装一款 **Nerd Font**（例如 JetBrainsMono Nerd Font）并在终端设置里选中它。

### 路线 3：舍不得 VS Code？那就“混合双打”！

在 VS Code 扩展商店里搜索 **`Vim`** 插件并安装，你就能保留 VS Code 全部熟悉的界面和插件，同时白嫖 Neovim 的“连招按键”手感——随时可以一键禁用，毫无心理负担！

::: tip 玩开心了吗？继续逛或回到主线！
- **想顺手看更多终端效率神器？** 下一页带你认识：[Bonus：实用终端工具（lazygit / yazi / tmux）](./bonus-terminal-tools.md)
- **回到学习主线**：
  - 如果还没学轨道 A：[安装与使用 VS Code](../learn/vscode-setup.md)
  - 如果已经学完轨道 A：[跑起第一场机器人足球](../project/quick-start.md)
:::
