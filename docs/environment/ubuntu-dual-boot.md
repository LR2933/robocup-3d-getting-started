---
title: Ubuntu 双系统安装教程
description: 在 Windows 电脑上通过 U 盘安装 Ubuntu 24.04.4 LTS 双系统的完整图文步骤与装后配置
stage: 阶段一 · 环境搭建
duration: 60–90 分钟
level: 零基础
prerequisites:
  - text: Linux 环境选型
    link: /environment/linux-overview
---

# Ubuntu 双系统安装教程

本教程介绍如何在 Windows 电脑上通过 U 盘安装 **Ubuntu 24.04.4 LTS** 双系统，包含镜像制作、磁盘压缩、BIOS 设置、安装向导逐屏核对以及装后常用配置。

::: danger 操作前必读
本教程涉及 **U 盘格式化** 和 **硬盘分区调整**。开始前请确认：
1. 电脑和 U 盘里的重要文件已经备份。
2. 笔记本全程插上电源，避免中途断电。
3. **检查 Windows BitLocker / 设备加密**：按 <kbd>Win</kbd>+<kbd>S</kbd> 搜索“设备加密”或“BitLocker”。如果处于开启状态，建议先**关闭解密**，或确认自己能查到 48 位恢复密钥（部分品牌机出厂默认开启）。
:::

## 一、制作启动盘

### 1.1 下载 Ubuntu 系统镜像

我们统一使用 Ubuntu 24.04.4 LTS 版本：

- <https://releases.ubuntu.com/noble/ubuntu-24.04.4-desktop-amd64.iso>

::: tip 下载缓慢怎么办？
官方源直连较慢时，可以直接去实验室群文件里下载学长上传好的镜像，或联系群内同学获取。
:::

### 1.2 下载制作工具

我们使用 Rufus 制作启动盘：

- <https://github.com/pbatard/rufus/releases/download/v4.14/rufus-4.14.exe>

### 1.3 写入镜像到 U 盘

准备一个至少 **8 GB** 的 U 盘（先备份里面数据，写入会清空 U 盘）。插入 U 盘并打开 Rufus，按下面三项配置：

- **设备**：选中你的 U 盘（别选错成移动硬盘）。
- **引导类型选择**：点击**选择**按钮，选中刚下载的 `ubuntu-24.04.4-desktop-amd64.iso`。
- **分区方案**：选择 **GPT**。

其余选项保持默认，点击**开始**。

![Rufus 参数配置界面](../assets/images/ubuntu-install/rufus.webp)

<p class="img-caption">Rufus 参数配置：设备选 U 盘、分区方案选 GPT</p>

弹出写入模式选择框时，选中 **写入 ISO 映像模式（推荐）**，点击确定。如果后续重启电脑无法从 U 盘引导，可以重新制作一次并改选“写入 DD 映像模式”再试。

![Rufus 选择写入 ISO 映像模式弹窗](../assets/images/ubuntu-install/rufus2.webp)

看到状态栏变成绿色“准备就绪”即表示制作成功。如果中途报错，关闭 Rufus 重新打开再试一次。

![Rufus 启动盘制作完成](../assets/images/ubuntu-install/rufus3.webp)

## 二、给 Ubuntu 腾出磁盘空间

### 2.1 查看剩余空间并决定分配大小

按下 <kbd>Win</kbd> + <kbd>E</kbd> 打开文件资源管理器（按住 <kbd>Win</kbd> 不放，再按 <kbd>E</kbd>）。

![键盘上 Win + E 按键示意](../assets/images/ubuntu-install/disk-3.webp)

点击左侧**此电脑**，查看各个盘的剩余空间。

![打开此电脑](../assets/images/ubuntu-install/disk-1.webp)

![查看各磁盘剩余空间](../assets/images/ubuntu-install/disk-2.webp)

图中示例电脑的 C 盘还剩 192 GB。建议至少给 Ubuntu 分配 **50 GB**；如果硬盘空间充裕，分配 **80–120 GB** 后期会宽裕很多。

### 2.2 压缩卷腾出“未分配空间”

按下 <kbd>Win</kbd> + <kbd>Q</kbd> 或 <kbd>Win</kbd> + <kbd>S</kbd> 打开搜索框，输入“磁盘管理”，打开 **创建并格式化硬盘分区**。

![搜索磁盘管理](../assets/images/ubuntu-install/disk-4.webp)

![打开创建并格式化硬盘分区](../assets/images/ubuntu-install/disk-5.webp)

右击准备腾出空间的磁盘分区（例如 C 盘或 D 盘），选择 **压缩卷**。

![右击磁盘选择压缩卷](../assets/images/ubuntu-install/disk-6.webp)

在弹窗中输入压缩空间量（单位是 MB，1 GB = 1024 MB，例如 80 GB 约填 `81920`）。

![输入压缩空间量](../assets/images/ubuntu-install/disk-7.webp)

::: info 可用压缩空间比剩余空间小怎么办？
示例里 C 盘虽然有 192 GB 可用，但可压缩空间只有 47461 MB，这是因为磁盘中间存在 Windows 不可移动的系统文件（如分页文件、休眠文件）。完成下一步“关闭休眠功能”后通常能释放一部分；若仍不够，可使用“傲梅分区助手”等第三方工具无损调整分区（调整前务必备份数据）。
:::

点击 **压缩** 后，磁盘管理底部会出现一块**黑色**的“未分配”区域（示例中为 46.35 GB）。**不要给它新建简单卷**，保持“未分配”状态留给 Ubuntu 安装程序使用即可。

![压缩后出现黑色未分配空间](../assets/images/ubuntu-install/disk-8.webp)

## 三、修改 Windows 与 BIOS 设置

### 3.1 关闭 Windows 休眠功能

关闭休眠可以避免双系统挂载 Windows 分区时出现只读或数据不一致的问题。

按下 <kbd>Win</kbd> + <kbd>Q</kbd> 或 <kbd>Win</kbd> + <kbd>S</kbd>，搜索 **cmd**，选择 **以管理员身份运行**（不要直接点打开）。

![以管理员身份运行命令提示符](../assets/images/ubuntu-install/cmd-9.webp)

输入以下命令并回车：

```bat
powercfg /h off
```

命令执行后通常没有文字提示，直接换行即表示成功。

![执行 powercfg /h off 关闭休眠功能](../assets/images/ubuntu-install/cmd-10.webp)

### 3.2 进入 BIOS 关闭安全启动（Secure Boot）

不同品牌电脑进入 BIOS 的快捷键见 [Linux 环境选型 · 快捷键参考](./linux-overview.md#常见品牌笔记本快捷键参考)。以下以联想拯救者 R9000P 为例：

1. 将电脑**完全关机**，插着刚做好的 U 盘。
2. 按下电源键后，立即连续按 <kbd>F2</kbd> 进入 BIOS。

![联想拯救者 BIOS 主界面](../assets/images/ubuntu-install/bios.webp)

3. **如果你有独立显卡**（如双显卡游戏本），建议先将显卡模式切为 **混合模式**，减少安装界面黑屏或花屏概率，等 Ubuntu 装好后再视情况切回。
4. 进入 **详细设置 → 安全设置**，找到 **安全启动（Secure Boot）**，设置为 **关闭（Disabled）**。

![在安全设置中关闭安全启动](../assets/images/ubuntu-install/bios2.webp)

5. 按 <kbd>F10</kbd> 保存设置并重启，重启瞬间连续按 <kbd>F12</kbd> 打开启动菜单。

## 四、安装 Ubuntu

在启动菜单中选择你的 U 盘（示例图中第五项）。可以用方向键选中后按回车，部分电脑也支持鼠标直接点击。

![启动菜单中选择 U 盘启动](../assets/images/ubuntu-install/boot-menu2.webp)

进入黑色 GRUB 引导界面后，选择第一项 **Try or Install Ubuntu** 并回车。

![选择 Try or Install Ubuntu](../assets/images/ubuntu-install/ubuntu.webp)

稍等片刻会进入 Ubuntu 试用桌面并自动弹出安装向导。如果没有自动弹出，双击桌面上的 **Install Ubuntu 24.04.4 LTS** 图标；如果卡死，重启电脑重试。

下面按截图顺序核对最关键的四个界面：

**1. 选择语言**：在列表中选择你习惯的语言（可以选择简体中文或 English），点击 **Next**。

![Ubuntu 安装向导：选择安装语言](../assets/images/ubuntu-install/ubuntu2.webp)

<p class="img-caption">步骤 1：选择安装向导语言</p>

**2. 选择安装方式**：选择 **交互式安装**，点击 **下一步**。随后几个常规步骤（键盘布局、联网、应用集合、安装第三方图形与 Wi-Fi 驱动）按默认或勾选第三方驱动即可。

![Ubuntu 安装向导：选择交互式安装](../assets/images/ubuntu-install/ubuntu3.webp)

<p class="img-caption">步骤 2：选择“交互式安装”</p>

**3. 最关键一步——安装类型**：**务必选择第一项“安装 Ubuntu 并与 Windows Boot Manager 共存”**（图中因示例机还装有 Pop!_OS，显示为同时共存）。安装程序会自动使用你刚才腾出的黑色未分配空间，保留 Windows 与现有文件。

::: danger 切勿选错
绝对不要选择“擦除磁盘并安装 Ubuntu”，否则会清空整块硬盘上的所有数据。
:::

![Ubuntu 安装向导：选择与 Windows 共存](../assets/images/ubuntu-install/ubuntu4.webp)

<p class="img-caption">步骤 3：务必选择“与 Windows Boot Manager 共存”</p>

**4. 回顾您的选择**：在开始写入前检查一下底部“分区”栏——正常情况下只会复用现有的 EFI 分区（挂载到 `/boot/efi`，不格式化），并新建一个 `ext4` 分区（挂载到 `/`）。核对无误后点击右下角绿色 **安装** 按钮，等待进度条走完并按提示重启（提示拔出 U 盘时拔掉再按回车）。

![Ubuntu 安装向导：回顾选择并确认分区后安装](../assets/images/ubuntu-install/ubuntu5.webp)

<p class="img-caption">步骤 4：核对分区信息（/boot/efi 与 ext4 /）无误后再点击“安装”</p>

## 五、安装完成后的 4 项实用配置

第一次成功进入 Ubuntu 桌面后，建议顺手做完这四件事：

### 5.1 修复双系统 8 小时时间差

Windows 默认把主板硬件时钟当作本地时间，Ubuntu 默认当作 UTC 时间，会导致切回 Windows 后时钟快或慢 8 小时。在 Ubuntu 终端（<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>）执行：

```bash
sudo timedatectl set-local-rtc 1 --adjust-system-clock
```

### 5.2 更新软件包索引

```bash
sudo apt update && sudo apt upgrade -y
```

### 5.3 配置中文输入法

打开 **设置 → 系统 → 区域与语言**，点击 **管理已安装的语言** 补全中文语言包；在 **键盘 → 输入源** 中添加 **中文（智能拼音）**，注销重新登录后即可使用。

### 5.4 检查显卡驱动

如果电脑带 NVIDIA 独立显卡，可以在应用菜单打开 **软件和更新 → 附加驱动**，选中推荐的专有驱动并应用，重启后生效。若此前在 BIOS 里切到了混合模式，装好驱动后也可以按需切回独显模式测试。

::: tip 下一步
恭喜你拥有了原生性能的 Ubuntu 开发环境！接下来可以先去学习 [Linux 与 Shell 入门](../basics/linux-shell.md)，也可以直接前往 [快速启动仿真与底层代码](../project/quick-start.md) 体验跑起机器人。
:::
