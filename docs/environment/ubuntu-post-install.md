---
title: 装完 Ubuntu 后的第一小时
description: 第一次进入 Ubuntu 桌面后的必做 6 件事：认识桌面与终端、修 8 小时时差、安装 git/curl、配置中文输入法、显卡驱动与 VS Code
stage: 轨道 B · Ubuntu 环境搭建
platform: 仅 Ubuntu
duration: 30–45 分钟
level: 零基础
goal: 把刚装好的 Ubuntu 变成顺手好用的开发环境，无缝衔接轨道 A 与仿真实战
prerequisites:
  - text: Ubuntu 双系统安装教程
    link: /environment/ubuntu-dual-boot
---

# 装完 Ubuntu 后的第一小时

刚装好双系统（或者刚参加完实验室线下集中装机）第一次看到 Ubuntu 桌面，先别急着拉代码。花半小时把下面 **6 件基础小事** 一次做完，后面的每一步都会丝滑十倍。

## 1. 5 分钟认识桌面并连上网络

- **连 Wi-Fi / 校园网**：点击右上角的网络/音量/电源图标区域 → 选择 Wi-Fi 连接。
- **打开终端（黑框框）**：记住这组万用快捷键——<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>。
- **记住输密码不显示星号**：等会儿用 `sudo` 开头运行命令时，键盘输入密码屏幕上**什么都不会显示**，这是 Linux 的正常安全保护，盲打完直接按回车就行。

## 2. 修复双系统 8 小时时间差

Windows 默认把主板硬件时钟当作本地时间，Ubuntu 默认当作 UTC 时间，会导致切回 Windows 后右下角时间快或慢 8 小时。在终端执行一次：

```bash
sudo timedatectl set-local-rtc 1 --adjust-system-clock
```

> 正常执行后没有多余提示，直接换行就说明修好了。

## 3. 更新软件源并安装 `git` 和 `curl`

全新 Ubuntu 默认可能没装 `git` 和 `curl`，一次顺手全装齐：

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl
```

装完验证一下：

```bash
git --version && curl --version | head -n 1
```

> 正常会分别看到类似 `git version 2.43.0` 和 `curl 8.5.0 ...` 的版本号。

## 4. 配置中文输入法

1. 打开左下角应用菜单 → **设置** → **系统** → **区域与语言**，点击 **管理已安装的语言**，按提示补全中文语言包（期间会要求输一次开机密码）。
2. 回到 **设置** → **键盘** → **输入源** → 点击 **+** 添加 **中文（智能拼音）**。
3. **注销并重新登录**（或重启电脑）后，按 <kbd>Super</kbd>（就是 <kbd>Win</kbd> 键）+ <kbd>空格</kbd> 即可切换中英文输入法。

::: tip 写代码记得切回英文！
在终端敲命令、在 VS Code 写 Python 代码时，千万记得切到英文输入法，避免误打中文括号和引号。
:::

## 5. 检查 NVIDIA 独立显卡驱动

如果你的笔记本带 **NVIDIA 独立显卡**，这一步对后面跑 MuJoCo 画面流畅度非常关键：

1. 在应用菜单打开 **软件和更新** → 切换到 **附加驱动** 标签页。
2. 等待列表加载出来，选择带有 **(proprietary, tested)** 字样的推荐专有驱动，点击 **应用更改**。
3. 等待进度条走完后重启电脑。此前在 BIOS 里如果切过“混合模式”，装好驱动后也可以按需切回独显模式测试。

## 6. 在 Ubuntu 安装 VS Code

以后我们在 Ubuntu 里同样统一用 **VS Code** 写代码：

1. 用浏览器打开 <https://code.visualstudio.com/>，下载 **`.deb` (64 bit)** 安装包（通常默认落在 `~/Downloads` 或 `~/下载` 文件夹）。
2. 在终端执行（文件名按你实际下载的版本自动补全，敲 `code_` 后按一下 <kbd>Tab</kbd> 键即可！）：
   ```bash
   sudo apt install ~/Downloads/code_*.deb
   ```
   （如果是中文系统目录，就把 `Downloads` 换成 `下载`。）
3. 装完在终端输入 `code --version`，能打印版本号就说明成功了；以后在任何项目目录里敲 **`code .`** 就能直接用 VS Code 打开当前文件夹！
4. 别忘了参照 [安装与使用 VS Code](../learn/vscode-setup.md#二、必装的-2-个插件) 装上 **简体中文** 和 **Python** 两个插件。

::: tip 下一步怎么走？
- **如果你还没学轨道 A（Python / 终端 / Git）**：先去 [轨道 A 第一课](../learn/vscode-setup.md) 把编程基础练顺手；
- **如果你已经学完轨道 A**：恭喜双轨汇合！直接前往 [跑起第一场机器人足球](../project/quick-start.md)；
- **如果你对黑客电影里那种超帅的纯终端编辑器好奇**：可以顺手逛逛后面的选学彩蛋 —— [Bonus：认识 Neovim](./bonus-neovim.md)！
:::
