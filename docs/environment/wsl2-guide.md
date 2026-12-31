---
title: 在 Windows 11 上安装与使用 WSL2
description: 面向零基础同学的 在 Windows 11 上安装与使用 WSL2（Ubuntu 24.04 LTS）保姆级教程：前提检查、一键安装、日常管理、文件互通、VS Code 联动、网络与资源调优、C 盘迁移与常见排错
stage: 轨道 B · Ubuntu 环境搭建
platform: 仅 Windows 11
duration: 30–45 分钟
level: 零基础
goal: 在 Windows 11 上免分区装好 Ubuntu 24.04 WSL2 环境，掌握终端使用、文件互通、VS Code 远程开发、资源配置、迁移到 D 盘及常见排错
prerequisites:
  - text: Linux 环境选型与装前准备
    link: /environment/linux-overview
---

# 在 Windows 11 上安装与使用 WSL2

**WSL2**（Windows Subsystem for Linux 2，适用于 Linux 的 Windows 子系统第 2 代）是微软官方提供的神器。用大白话来说，它就像**在 Windows 11 里面“无缝嵌进”了一台轻量级 Ubuntu 电脑**——不用给硬盘分区、不用制作 U 盘启动盘、也不用重启切换系统，打开一个终端窗口就能用上真正的 Linux 内核和 Ubuntu 命令。

::: info 为什么推荐把 WSL2 当作体验 Linux 的第一站？
- **零风险上手**：不用一上来就调整硬盘分区或做 U 盘启动盘，你可以先用 WSL2 练熟 **轨道 A** 的命令行、Git、Python、`uv`，体验 **Bonus** 里的 Neovim / lazygit / yazi / tmux，也可以搭配 Windows 版 VS Code 做日常 Linux 开发。
- **什么时候再考虑装双系统？**：Windows 11 的 WSL2 支持 WSLg 图形界面和 NVIDIA GPU 透传，但图形渲染经过虚拟化层，运行 MuJoCo 3D 仿真、多球员对战或强化学习训练时仍容易掉帧卡顿。**当你熟悉 Linux、准备正式投入 RoboCup 3D 仿真实战时，再顺着下一篇 [Ubuntu 双系统安装教程](./ubuntu-dual-boot.md) 考虑装双系统。**
:::

---

## 一、安装前检查（2 分钟确认）

动手安装前，先快速确认以下 3 件事，能避开 90% 的报错：

### 1. 确认是 Windows 11（建议 22H2 及以上）

按下 <kbd>Win</kbd> + <kbd>R</kbd>，输入 `winver` 回车。在弹窗里确认系统为 **Windows 11**，且版本尽量在 **22H2 或更新版本**（旧版本可能不支持一键安装、WSLg 图形界面和镜像网络）。如果版本偏旧，建议先去 **设置 → Windows 更新** 升到最新。

### 2. 确认 CPU 虚拟化已开启

按下 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd> 打开 **任务管理器** → 点击左侧 **性能** → 选中 **CPU**，看右下角的 **虚拟化** 一栏：

- 显示 **已启用**：可以直接进入下一步！
- 显示 **已禁用**：需要重启电脑进入 BIOS 开启 `Intel Virtualization Technology (VT-x)` 或 `AMD-V / SVM Mode`（不同品牌进 BIOS 按键见 [常见品牌笔记本快捷键参考](./linux-overview.md#常见品牌笔记本快捷键参考)）。

### 3. 确认磁盘空间与网络

- **磁盘空间**：C 盘至少预留 **15–20 GB** 可用空间（装完系统本身大约 1–2 GB，后面装 Python 包和项目会慢慢变大；如果 C 盘紧张，后文第 6.4 节会教你无损迁移到 D 盘）。
- **网络环境**：安装过程中需要联网下载 Ubuntu 镜像，建议使用稳定网络；如果电脑开着代理软件，下载失败时留意切换或关闭 TUN 模式再试。

---

## 二、一键安装 WSL2 与 Ubuntu 24.04 LTS

现在的 Windows 11 已经把 WSL2 安装简化成了一条命令，跟着下面 5 步走就行：

### 步骤 1：以管理员身份打开终端

右键点击任务栏左下角（或中间）的 **开始** 图标（快捷键 <kbd>Win</kbd> + <kbd>X</kbd>），选择 **终端管理员**。弹窗询问是否允许更改设备时，点击 **是**。

### 步骤 2：运行一键安装命令

为了和实验室双系统及比赛官方保持同版本，我们显式指定安装 **`Ubuntu-24.04`**：

```powershell
wsl --install -d Ubuntu-24.04
```

这条命令会自动帮你完成 4 件事：
1. 开启 Windows 的 **适用于 Linux 的 Windows 子系统** 和 **虚拟机平台** 可选功能；
2. 下载并安装最新版 WSL2 内核；
3. 将默认版本设为 WSL2；
4. 下载并安装 **Ubuntu 24.04 LTS** 发行版。

::: tip 下载太慢或微软商店报错怎么办？
如果命令卡在进度条不动，或者提示微软商店连接失败，可以改用 `--web-download` 直接走网页通道下载：

```powershell
wsl --install -d Ubuntu-24.04 --web-download
```

如果系统提示 WSL 内核过旧或要求先更新，可以先执行一次：

```powershell
wsl --update --web-download
```
:::

### 步骤 3：重启电脑

首次开启“虚拟机平台”功能后，**必须重启一次电脑**才能生效。

重启回到桌面后，Ubuntu 的初始化窗口通常会自动弹出并继续解压安装。如果等了一分钟没自动弹出，直接按 <kbd>Win</kbd> 键搜索并打开 **`Ubuntu 24.04`** 即可。

### 步骤 4：首次启动，创建 Linux 用户名与密码

窗口提示 `Enter new UNIX username:` 时，依次设置你的 Linux 专属账号：

1. **用户名**：使用**全小写英文字母和数字**（例如 `zhangsan`、`lr`），不要用中文、空格或大写字母。
2. **密码**：出现 `New password:` 时输入你的密码，**屏幕上不会显示任何文字或星号 `*`**——这是 Linux 的正常安全保护，只管盲打完按回车，再按提示重输一遍确认即可。

> 这个账号独立于你的 Windows 登录账号，以后在 Ubuntu 里执行 `sudo`（管理员命令）时输入的就是它。

### 步骤 5：验证已运行在 WSL2

回到 Windows 的 PowerShell（普通权限即可），运行：

```powershell
wsl -l -v
```

预期会看到类似下面的输出：

```text
  NAME            STATE           VERSION
* Ubuntu-24.04    Running         2
```

重点确认 **`VERSION` 这一列必须是 `2`**！如果显示的是 `1`，请执行下面两行把它升级到 WSL2：

```powershell
wsl --set-version Ubuntu-24.04 2
wsl --set-default-version 2
```

---

## 三、日常打开与高频管理命令

### 最顺手的日常打开方式

- **推荐方式（Windows Terminal）**：打开 Windows 11 自带的 **终端** 应用，点击顶部标签栏右侧的下拉小箭头 `⌄`，直接选择 **`Ubuntu-24.04`**。你也可以点 **设置 → 启动 → 默认配置文件** 改成 `Ubuntu-24.04`，以后一开终端就直接进 Ubuntu。
- **快捷方式**：在开始菜单搜 `Ubuntu` 打开；或者在 PowerShell、文件资源管理器地址栏里直接输入 `wsl` 并回车。

### PowerShell 常用 `wsl` 管理命令速查表

下面这些命令都在 **Windows PowerShell** 中执行（不是在 Ubuntu 里面）：

| 命令 | 作用说明 |
| --- | --- |
| `wsl` | 启动并进入默认的 Linux 发行版 |
| `wsl -d Ubuntu-24.04` | 进入指定的发行版 |
| `wsl -l -v` | 查看所有已安装发行版、运行状态与 WSL 版本 |
| `wsl -l -o` | 查看在线可以安装的发行版列表 |
| `wsl --status` | 查看当前 WSL 内核版本与默认配置信息 |
| `wsl --update` | 更新 WSL2 到最新版本 |
| `wsl --shutdown` | 彻底关闭所有运行中的 WSL 实例（改配置、释放内存、修网络异常时常用） |
| `wsl --terminate Ubuntu-24.04` | 单独停止某一个发行版 |
| `wsl --unregister Ubuntu-24.04` | **危险**：彻底删除该发行版及其虚拟硬盘里的所有文件 |

::: danger `wsl --unregister` 是高危删除操作！
执行 `wsl --unregister Ubuntu-24.04` 会直接清空该 Ubuntu 虚拟硬盘里的**全部代码和个人文件，且不会进回收站**。除非你已经确认备份完成（例如第 6.4 节迁移盘符），否则千万不要随意执行。
:::

---

## 四、Windows 与 WSL2 文件互通与命令互调

WSL2 最舒服的地方在于两套系统之间几乎没有墙，文件可以互相访问，命令也可以互相调用。

### 1. 在 Ubuntu 里访问 Windows 磁盘

Windows 的各个盘符都被自动挂载到了 Ubuntu 的 `/mnt/` 目录下：

- `C:` 盘 → `/mnt/c`
- `D:` 盘 → `/mnt/d`
- 你的 Windows 桌面 → `` `/mnt/c/Users/<你的Windows用户名>/Desktop` ``

例如想看看 D 盘里有什么文件，可以在 Ubuntu 终端里输入：

```bash
ls /mnt/d
```

### 2. 在 Windows 资源管理器里访问 Ubuntu 文件

- **点鼠标法**：按 <kbd>Win</kbd> + <kbd>E</kbd> 打开文件资源管理器，把左侧栏滑到最底部，点击 **Linux（企鹅图标）→ Ubuntu-24.04 → home → `<你的Linux用户名>`**，就能像看普通文件夹一样管理 Ubuntu 里的文件。
- **终端秒开法**：在 Ubuntu 终端里走到任意目录后，直接输入下面命令并回车：
  ```bash
  explorer.exe .
  ```
  注意后面有一个空格和一个英文句点 `.`（代表当前目录），Windows 会立刻弹出对应文件夹窗口。

### 3. 性能黄金法则（务必牢记！）

::: warning 所有代码仓库和虚拟环境，请放在 `~/` 下，不要放在 `/mnt/c` 或 `/mnt/d`！
虽然你可以在 Ubuntu 里直接 `cd /mnt/d/my-code` 写代码，但跨系统读写 `/mnt/*` 需要经过 9P 协议转换，**读写大量小文件（如 `git status`、`uv sync`、编译项目）会比原生目录慢 5–10 倍**，还很容易踩 Linux 文件权限（`chmod +x` 不生效）和换行符坑。

**正确做法**：
- 把项目代码、`.venv` 虚拟环境、工具配置统一放在 Linux 主目录 `~/` 下（比如 `~/projects/` 或 `~/rc3d-practice`）；
- `/mnt/c`、`/mnt/d` 只用来临时拷入老师发的文档、或者导出结果图片。
:::

### 4. 3 个超级好用的跨系统命令

在 Ubuntu 终端里，你可以直接调用 Windows 自带的 `.exe` 程序：

| 在 Ubuntu 中运行 | 效果 |
| --- | --- |
| `explorer.exe .` | 用 Windows 文件资源管理器打开当前 Linux 目录 |
| `code .` | 用 Windows 上的 VS Code 直接远程打开当前 Linux 目录 |
| `cat ~/.ssh/id_ed25519.pub \| clip.exe` | 把命令输出直接复制到 Windows 剪贴板（配 GitHub SSH 公钥时超省事） |

---

## 五、搭配 Windows 版 VS Code 使用 WSL2

你**不需要**在 WSL2 里再安装一个 Linux 版 VS Code。直接用 Windows 上装好的 VS Code 装一个官方插件，就能得到“**Windows 原生丝滑界面 + WSL2 内部真实 Linux 环境**”的最佳体验。

### 4 步打通联动

1. **安装官方 WSL 插件**：确认 Windows 上已装好 VS Code（参考 [安装与使用 VS Code](../learn/vscode-setup.md)）。按 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd> 打开扩展商店，搜索 **`WSL`**（认准 Microsoft 官方发布），点击 **Install** 安装。
2. **从 Ubuntu 终端一键拉起**：回到 Ubuntu（WSL2）终端，建一个练习文件夹并用 `code .` 打开：
   ```bash
   mkdir -p ~/rc3d-practice && cd ~/rc3d-practice
   code .
   ```
   第一次运行时，终端会提示正在自动下载安装轻量级的 `VS Code Server`，稍等几十秒就会自动弹出 VS Code 窗口。
3. **确认已连上 WSL2**：看 VS Code 窗口**最左下角的蓝色/彩色远程按钮**，只要上面写着 **`WSL: Ubuntu-24.04`**，就说明当前窗口已经完全接管 WSL2 了。
4. **用起来的两个小细节**：
   - 在这个窗口里按 <kbd>Ctrl</kbd> + <kbd>&#96;</kbd> 打开内置终端，它默认就是 **Ubuntu Bash**，不是 PowerShell；
   - 写 Python 代码时，打开扩展商店找到 **Python** 插件，点击 **在 WSL: Ubuntu-24.04 中安装**，就能直接用 WSL 里的 Python / `.venv` 解释器跑代码、打断点。

---

## 六、初始化配置与进阶调优

### 6.1 基础开发环境初始化

刚装好 WSL2 进到 Ubuntu 终端后，先更新软件源并装齐 `git` 和 `curl`：

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl
```

装完验证：

```bash
git --version && curl --version | head -n 1
```

::: info 对比双系统，WSL2 帮你省掉了哪 3 件事？
如果你看过 [装完 Ubuntu 后的第一小时](./ubuntu-post-install.md)，会发现 WSL2 里**不用做**下面 3 步：
1. **不用修 8 小时时差**（WSL2 自动与 Windows 同步时间）；
2. **不用单独装中文输入法**（直接在 Windows 终端/VS Code 里用你熟悉的中文输入法）；
3. **不用在 Ubuntu 里装 NVIDIA 显卡驱动**（直接复用 Windows 端的驱动，详见下文 6.3）。
:::

接下来按需安装 Python 环境管理工具 `uv`（安装完记得关闭并重开终端）：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 6.2 配置 `.wslconfig` 限制内存/CPU 与镜像网络（推荐）

默认情况下，WSL2 最多可以占用电脑 **50% 的物理内存**；而且默认的 NAT 网络模式在使用系统代理、或从 Windows 访问 WSL 本地端口时偶尔会不太顺手。我们可以在 Windows 用户主目录下放一个 `.wslconfig` 文件来做全局调优。

1. 在 **Windows PowerShell** 中运行下面命令，用记事本创建/打开配置文件：
   ```powershell
   notepad "$env:USERPROFILE\.wslconfig"
   ```
2. 粘贴以下推荐配置（可按自己电脑配置微调注释里的数值）：
   ```ini
   [wsl2]
   # 限制 WSL2 最大内存占用（例如 16GB 电脑建议设为 6GB 或 8GB）
   memory=6GB
   # 限制最多使用的 CPU 线程数（按自己电脑核心数酌情调整）
   processors=4
   # Windows 11 22H2+ 推荐：开启镜像网络，与 Windows 共享 localhost 和代理更省心
   networkingMode=mirrored
   # 自动同步 Windows 的系统代理设置
   autoProxy=true

   [experimental]
   # 空闲时逐步自动把内存回收还给 Windows
   autoMemoryReclaim=gradual
   # 启用稀疏虚拟硬盘，删除 WSL 内文件后自动收缩磁盘占用
   sparseVhd=true
   ```
3. 保存（<kbd>Ctrl</kbd> + <kbd>S</kbd>）并关闭记事本。
4. 在 PowerShell 执行一次彻底重启，等约 8 秒后再重新打开 Ubuntu 生效：
   ```powershell
   wsl --shutdown
   ```

> 若极少数校园网环境或软件在 `mirrored` 模式下出现连网异常，只需删掉 `networkingMode=mirrored` 和 `autoProxy=true` 这两行保存，再运行 `wsl --shutdown` 即可切回默认的 NAT 模式。

### 6.3 WSLg 图形界面（GUI）与 GPU / CUDA 说明

Windows 11 的 WSL2 已经**内置 WSLg**，再也不用像老教程那样折腾 VcXsrv / XLaunch 了，可以直接弹出 Linux 图形窗口。想测试一下是否正常，可以在 Ubuntu 终端运行：

```bash
sudo apt install -y x11-apps
xeyes
```

屏幕弹出跟着鼠标转的小眼睛窗口，就说明图形界面工作正常（在终端按 <kbd>Ctrl</kbd> + <kbd>C</kbd> 关闭）。

::: warning NVIDIA 独立显卡用户特别注意！
想在 WSL2 里使用 GPU / CUDA 时，**只需要在 Windows 11 中安装官方最新 NVIDIA 驱动，绝对不要在 WSL2 的 Ubuntu 里再装 Linux 版 NVIDIA 驱动！**

装完 Windows 驱动后，直接在 WSL2 终端输入：
```bash
nvidia-smi
```
只要能打印出显卡型号和显存表格，就说明 GPU 透传已经自动就绪。
:::

> 再次提醒：即使 WSLg 可以弹出 MuJoCo 窗口，如果尝试运行 `rcssservermj` 感觉掉帧或机器人抖动，可以临时加上 `--sync --no-realtime` 慢放体验；长期开发与对战仍推荐使用 [Ubuntu 双系统](./ubuntu-dual-boot.md)。

### 6.4 C 盘空间告急？把 WSL2 迁移到 D 盘（选做）

WSL2 默认把整个虚拟硬盘文件（`ext4.vhdx`）放在 C 盘 `AppData` 里，装多几个工具和项目后可能会涨到十几 GB。如果你想给 C 盘腾地方，按下面 6 步就能完整搬家到 D 盘（命令都在 **PowerShell** 中执行，第 5 步在 Ubuntu 里执行）：

1. **彻底关闭 WSL**：
   ```powershell
   wsl --shutdown
   ```
2. **新建目标目录并导出镜像备份**：
   ```powershell
   mkdir D:\WSL
   wsl --export Ubuntu-24.04 D:\WSL\ubuntu2404.tar
   ```
3. **确认导出文件无误后，注销 C 盘上的旧实例**：
   先打开资源管理器确认 `D:\WSL\ubuntu2404.tar` 已经存在且体积正常（通常几百 MB 到数 GB），再执行：
   ```powershell
   wsl --unregister Ubuntu-24.04
   ```
4. **把备份导入到 D 盘**：
   ```powershell
   wsl --import Ubuntu-24.04 D:\WSL\Ubuntu-24.04 D:\WSL\ubuntu2404.tar --version 2
   ```
5. **修复迁移后默认变成 `root` 登录的问题（高频坑点！）**：
   用 `wsl --import` 导入后，首次进入默认会是 `root` 用户。先进入 Ubuntu：
   ```powershell
   wsl -d Ubuntu-24.04
   ```
   然后把下面命令里的 `<你的Linux用户名>` 换成你原本创建的用户名并执行：
   ```bash
   printf '[user]\ndefault=<你的Linux用户名>\n' | sudo tee /etc/wsl.conf
   exit
   ```
   回到 PowerShell 执行 `wsl --shutdown`，再重新打开 `wsl`，输入 `whoami` 确认已经恢复成你的普通用户名。
6. **清理中转备份包**：
   确认你的文件、环境和软件一切正常后，就可以删掉 `D:\WSL\ubuntu2404.tar` 释放 D 盘空间了。

---

## 七、WSL2 高频报错与排错速查

### 1. 报 `WslRegisterDistribution failed with error: 0x80370102`
说明 **CPU 虚拟化未开启** 或 Windows 虚拟机服务没启动：
1. 按本文第一步检查任务管理器 → 性能 → CPU → 虚拟化是否为“已启用”（没开需进 BIOS 打开 `VT-x` / `SVM`）。
2. 在开始菜单搜索 **启用或关闭 Windows 功能**，确认勾选了 **适用于 Linux 的 Windows 子系统** 和 **虚拟机平台**。
3. 管理员打开 PowerShell 运行 `bcdedit /set hypervisorlaunchtype auto`，然后**重启电脑**。

### 2. `wsl --install` 卡住不动，或报网络超时 / `0x80072eff`
改用网页通道下载，或临时关闭代理软件的 TUN 模式后重试：
```powershell
wsl --install -d Ubuntu-24.04 --web-download
```

### 3. 打开终端出现黄字提示：`检测到 localhost 代理配置，但未镜像到 WSL`
说明 Windows 开了系统代理但 WSL2 还处在旧的 NAT 模式。按第 6.2 节在 `.wslconfig` 中加上 `networkingMode=mirrored` 和 `autoProxy=true`，保存后执行 `wsl --shutdown` 再重开即可。

### 4. 忘记了 Ubuntu 的 `sudo` 密码怎么办？
在 Windows PowerShell 中直接以 `root` 身份登录进去重置即可（把 `<你的Linux用户名>` 换成实际用户名）：
```powershell
wsl -u root -d Ubuntu-24.04
```
进到 Linux 后运行：
```bash
passwd <你的Linux用户名>
```
盲打两次新密码（屏幕不显示星号），再输入 `exit` 退出即可。

### 5. `git status` 或 `uv sync` 慢得离谱
在 Ubuntu 终端输入 `pwd` 检查当前路径：如果以 `/mnt/c` 或 `/mnt/d` 开头，说明项目放在了 Windows 磁盘上。把它移动到 Linux 主目录 `~/`（例如 `~/projects/`）下再运行，速度会立刻起飞。

### 6. 内存占用很高，或者 WSL 终端突然卡死无响应
在 Windows PowerShell 中执行一次“一键重启子系统”：
```powershell
wsl --shutdown
```
等几秒钟后重新打开 Ubuntu 终端即可恢复正常（你保存好的文件不会丢失）。

::: tip 下一步怎么走？
WSL2 环境已经就绪！接下来你可以按自己的节奏选择：
- **先在 WSL2 里练手**：去 [命令行（终端）零基础入门](../learn/terminal-basics.md) 或 [Git 与 GitHub 零基础入门](../learn/git-basics.md) 动手练习，也可以顺手体验 [Bonus：认识 Neovim](./bonus-neovim.md) 和 [Bonus：实用终端工具](./bonus-terminal-tools.md)；
- **准备全力投入仿真实战**：当你已经熟悉 Linux、需要原生 CPU/GPU 性能来跑 3D 仿真、多球员对战或强化学习训练时，继续下一篇 [Ubuntu 双系统安装教程](./ubuntu-dual-boot.md)！
:::
