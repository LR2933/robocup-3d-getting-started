---
title: 安装与使用 VS Code
description: 下载安装零基础统一代码编辑器 VS Code，装好汉化与 Python 插件，5 分钟认全核心界面区域
stage: 轨道 A · 编程与工具入门
platform: Windows / Ubuntu 通用
duration: 15 分钟
level: 零基础
goal: 装好 VS Code 并学会用它打开文件夹、新建/保存文件、唤出内置终端与全局搜索
prerequisites:
  - text: 零基础电脑通识
    link: /start/computer-basics
---

# 安装与使用 VS Code

欢迎来到 **轨道 A（编程与工具入门）**！这一整条轨道在 **Windows 和 Ubuntu 上都完全适用**——不用等装好双系统，你现在打开电脑就能立刻动手。

写代码第一件趁手工具就是 **VS Code**（Visual Studio Code）：微软出品、免费、轻巧、全球最流行。

## 一、下载与安装

访问 VS Code 官方网站下载安装包：<https://code.visualstudio.com/>

### Windows 用户安装提示

双击下载好的 `.exe` 安装包，一路点“下一步”，**唯独在“选择附加任务”这一步，请务必把下面两个勾打上**（默认有时没全勾）：

- [x] **添加到 PATH**（装完后就能在终端里用 `code .` 直接打开当前文件夹）
- [x] **将“通过 Code 打开”操作添加到 Windows 资源管理器文件/目录上下文菜单**（以后右键任何文件夹就能一键用 VS Code 打开）

### Ubuntu 用户安装提示

如果你已经装好了 Ubuntu，在 [装完 Ubuntu 后的第一小时](../environment/ubuntu-post-install.md) 里有最省心的 `.deb` 安装命令，装好后效果和 Windows 完全一样。

## 二、必装的 2 个插件

打开 VS Code，点击最左侧竖条栏里的 **“方块”图标（扩展 / Extensions）**，快捷键是 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>：

1. 搜索 **`Chinese`** → 找到 **Chinese (Simplified) (简体中文) Language Pack** → 点击 **Install**（安装）。装完右下角会提示重启，点一下界面就变成中文了。
2. 搜索 **`Python`** → 找到微软官方（Microsoft 发布）的 **Python** 插件 → 点击 **Install**（安装）。装好后 VS Code 就能自动认出你的 Python 代码、给出彩色高亮和运行按钮。

## 三、5 分钟认全界面上的 4 块核心区域

打开 VS Code 后，平时 90% 的时间你只会用到这 4 块区域：

| 区域 | 在哪 / 快捷键 | 它是干嘛的 |
| --- | --- | --- |
| **1. 资源管理器（文件树）** | 左侧栏第一个图标 / <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd> | 像文件夹窗口一样显示你当前打开的整个项目，可以在这里新建文件、重命名。 |
| **2. 代码编辑区** | 正中间最大的一块 | 真正敲代码的地方。**特别注意：文件名标签右侧出现一个“实心小圆点”，代表这个文件改了但还没保存！** 记得随手按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存。 |
| **3. 内置终端** | <kbd>Ctrl</kbd> + <kbd>&#96;</kbd>（数字 `1` 左边的反引号键） | 直接在编辑器下方弹出命令行窗口，不用在多个软件之间切来切去。 |
| **4. 全局搜索** | 左侧放大镜 / <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> | 以后看 `BahiaRT-MujOCo-base` 上百个文件时，输入一个关键词就能瞬间找出它出现在哪个文件的第几行！ |

::: tip 一定要养成“打开文件夹”的习惯
写项目时，点击顶部菜单 **文件 → 打开文件夹**（Open Folder），把整个项目目录打开，而不是孤零零双击打开某一个 `.py` 文件。这样左侧文件树、全局搜索和终端路径才能正常工作。
:::

## 四、2 分钟热身小练习

马上动手感受一下：

1. 在桌面或 D 盘（Ubuntu 用户在主目录 `~`）新建一个文件夹，名叫 **`rc3d-practice`**（记住：**以后写代码建文件夹和文件名，尽量全用英文、数字、短横线 `-` 或下划线 `_`，不要用中文和空格**）。
2. 在 VS Code 里点 **文件 → 打开文件夹**，选中刚才的 `rc3d-practice`。
3. 弹窗问“是否信任此文件夹的作者”，点 **“是，我信任此作者”**。
4. 在左侧文件树空白处右键 → **新建文件** → 输入 `note.txt` 回车。
5. 在中间写下一句：`Hello RoboCup 3D!`，留意标签页上出现的小圆点，然后按下 <kbd>Ctrl</kbd> + <kbd>S</kbd> 保存，观察小圆点是不是消失了。

::: tip 下一步
编辑器已经就绪！接下来进入真正的编程第一课：[Python（一）第一行代码与变量](./python-1-basics.md)。
:::
