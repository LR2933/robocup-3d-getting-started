# Ubuntu 双系统安装教程

本教程介绍如何在 Windows 电脑上通过 U 盘安装 **Ubuntu 24.04.4 LTS** 双系统。

::: warning 操作前提醒
涉及磁盘分区与 U 盘格式化操作，请在开始前备份电脑和 U 盘中的重要数据。
:::

## 一、制作启动盘

### 1.1 下载 Ubuntu 系统镜像

我们选择 Ubuntu 24.04.4 LTS 版本：

- <https://releases.ubuntu.com/noble/ubuntu-24.04.4-desktop-amd64.iso>

::: tip 下载缓慢怎么办？
下载缓慢时，建议直接去群里找学长发的文件，或者问学长要。
:::

### 1.2 下载制作工具

我们选择 Rufus 工具来制作启动盘：

- <https://github.com/pbatard/rufus/releases/download/v4.14/rufus-4.14.exe>

### 1.3 制作启动盘

准备一个至少 **8GB** 的 U 盘。注意备份 U 盘里的数据，因为制作启动盘会格式化 U 盘，清空 U 盘里的所有数据。

将 U 盘插入电脑，打开 Rufus：

- **设备**：选择你的 U 盘。
- **引导类型选择**：点击下面的**选择**，然后选择你下载的 Ubuntu 系统镜像。
- **分区方案**：选择 **GPT**。

其他保持默认即可，然后点击**开始**。

![Rufus 参数配置界面](../assets/images/ubuntu-install/rufus.webp)

出现以下弹窗，选择“**写入 ISO 映像模式（推荐）**”，点击确定。如果后面的步骤电脑无法从 U 盘引导启动，可以重新制作启动盘选择“写入 DD 映像模式”再试试。

![Rufus 选择写入 ISO 映像模式弹窗](../assets/images/ubuntu-install/rufus2.webp)

如下图就是制作成功了（如果出错了，重启 Rufus 试试）。

![Rufus 启动盘制作完成](../assets/images/ubuntu-install/rufus3.webp)

## 二、给 Ubuntu 腾出空间

### 2.1 确认电脑剩余空间并决定分配大小

按下 <kbd>Win</kbd> + <kbd>E</kbd> 打开资源管理器（先按 <kbd>Win</kbd> 再按 <kbd>E</kbd>，不要同时按，按 <kbd>E</kbd> 的时候 <kbd>Win</kbd> 不要松开）。

![键盘上 Win + E 按键示意](../assets/images/ubuntu-install/disk-3.webp)

找到**此电脑**，可以查看各个盘的剩余空间。

![打开此电脑](../assets/images/ubuntu-install/disk-1.webp)

![查看各磁盘剩余空间](../assets/images/ubuntu-install/disk-2.webp)

如图我的 C 盘还剩 192GB 的空间。

建议至少分配 **50GB** 给 Ubuntu，如果你有更多的剩余空间，当然越多越好，免得后期不够用。

### 2.2 腾出空间

按下 <kbd>Win</kbd> + <kbd>Q</kbd> 或 <kbd>Win</kbd> + <kbd>S</kbd> 打开 Windows 的搜索页面。

搜索“磁盘管理”，打开“**创建并格式化硬盘分区**”。

![搜索磁盘管理](../assets/images/ubuntu-install/disk-4.webp)

![打开创建并格式化硬盘分区](../assets/images/ubuntu-install/disk-5.webp)

如下图，右击要给 Ubuntu 分配空间的磁盘（如 C 盘），选择“**压缩卷**”。

![右击磁盘选择压缩卷](../assets/images/ubuntu-install/disk-6.webp)

如下图，在弹窗里输入压缩空间量。

![输入压缩空间量](../assets/images/ubuntu-install/disk-7.webp)

::: info 压缩空间比剩余空间小怎么办？
我的 C 盘明明还有 192GB 的剩余空间，但是截图里却显示可用压缩空间大小只有 47461MB，这是因为盘里有不可移动的文件挡在了中间。如果要压缩超过这个大小的空间，就需要用到例如“傲梅分区助手”等第三方工具了。
:::

选择好要压缩的空间大小后，点击“**压缩**”，就会在磁盘管理里看到一个黑色的未分配空间了。如下图，我选择了压缩 47461MB，所以我有了 46.35GB 的未分配空间。这个未分配的空间就是给 Ubuntu 安装用的。

![压缩后出现黑色未分配空间](../assets/images/ubuntu-install/disk-8.webp)

## 三、修改电脑设置

### 3.1 关闭 Windows 的休眠功能

按下 <kbd>Win</kbd> + <kbd>Q</kbd> 或 <kbd>Win</kbd> + <kbd>S</kbd> 打开 Windows 的搜索页面，搜索 **cmd**。

不要直接点“打开”，而是点击“**以管理员身份运行**”。

![以管理员身份运行命令提示符](../assets/images/ubuntu-install/cmd-9.webp)

输入命令 `powercfg /h off` 来关闭休眠功能：

```bat
powercfg /h off
```

![执行 powercfg /h off 关闭休眠功能](../assets/images/ubuntu-install/cmd-10.webp)

### 3.2 关闭安全启动

接下来我们要进入电脑的 BIOS 设置界面，关闭安全启动。不同品牌的电脑进入 BIOS 的方式和 BIOS 的界面均有所不同，以下以我的联想拯救者 R9000P 为例。

先关机电脑，等待电脑完全关机后，按下电源键开机，然后马上按住 <kbd>F2</kbd> 键不放，直到进入 BIOS 界面。

以下是我的 BIOS 界面：

![联想拯救者 BIOS 主界面](../assets/images/ubuntu-install/bios.webp)

如果有独立显卡的，需要把独显模式改成**混合模式**，安装完成后可以再改回独显模式。

然后点击**详细设置**，在**安全设置**里找到**安全启动**，选择**关闭**。其他品牌电脑可以自己找一下。

改好设置后，按下 <kbd>F10</kbd> 保存并退出 BIOS 设置界面，然后电脑会重启。在重启的过程中按住 <kbd>F12</kbd> 进入启动菜单，然后看本教程下一节的内容。

![在安全设置中关闭安全启动](../assets/images/ubuntu-install/bios2.webp)

## 四、安装 Ubuntu

在电脑启动的过程中按住 <kbd>F12</kbd> 进入启动菜单，选择从 U 盘启动。如下图，第五个选项就是我的 U 盘了，鼠标点它，或者用方向键选中它后按回车。

![启动菜单中选择 U 盘启动](../assets/images/ubuntu-install/boot-menu2.webp)

然后会出来一个选择界面，选择第一个选项“**Try or Install Ubuntu**”。

![选择 Try or Install Ubuntu](../assets/images/ubuntu-install/ubuntu.webp)

然后我们就进入了 Ubuntu 的试用界面了，接下来会弹出安装向导。如果没有弹出安装向导，就点击桌面上的 **Install Ubuntu 24.04.4 LTS**；如果出现问题了，可以多重启几次电脑试试。

最后跟着向导完成安装即可。安装过程中会有一些选项需要选择，以下是一些截图供参考：

![Ubuntu 安装向导参考截图 1](../assets/images/ubuntu-install/ubuntu2.webp)

![Ubuntu 安装向导参考截图 2](../assets/images/ubuntu-install/ubuntu3.webp)

![Ubuntu 安装向导参考截图 3](../assets/images/ubuntu-install/ubuntu4.webp)

![Ubuntu 安装向导参考截图 4](../assets/images/ubuntu-install/ubuntu5.webp)
